// Texturas de la ciudad. Si la grafica admite BC7 se suben comprimidas y con sus mips hechos (4 veces menos memoria); si no, JPG/PNG.
import * as THREE from 'three';
import { binario, BASE } from './datos.js';
import { U } from './ciudad.js';

const NF = 26, NS = 14, C0 = 16, NC = 6;   // capas 16..21 (medianera y plantas bajas) se ven de cerca: van aparte, al doble de resolucion
const LADO = { ultra: { lejos: 2048, cerca: 2048, normal: 1024, suelo: 1024 }, alta: { lejos: 2048, cerca: 2048, normal: 1024, suelo: 1024 }, media: { lejos: 1024, cerca: 2048, normal: 1024, suelo: 1024 }, baja: { lejos: 512, cerca: 1024, normal: 512, suelo: 512 } };
const num = (i) => String(i).padStart(2, '0');

function pon(t, aniso, srgb) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = aniso; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; }
/** Arreglo comprimido vacio: se reserva entero y luego se sube capa a capa, sin tener todo en memoria a la vez. */
function vacio(R, n, capas, formato, aniso, srgb) {
  const m = []; for (let l = n; l >= 1; l >>= 1) m.push({ data: null, width: l, height: l });
  const t = pon(new THREE.CompressedArrayTexture(m, n, n, capas, formato), aniso, srgb); t.source.dataReady = false; t.needsUpdate = true; R.initTexture(t); return t;
}
function sube(R, t, capa, datos, lado) {   // datos: niveles seguidos empezando en "lado"
  const gl = R.getContext(), n = t.image.width, f = t.userData.gl; let o = 0; R.state.bindTexture(gl.TEXTURE_2D_ARRAY, R.properties.get(t).__webglTexture);
  for (let l = lado; l >= 1 && o < datos.length; l >>= 1) { const b = Math.max(1, l >> 2) ** 2 * 16; if (l <= n) gl.compressedTexSubImage3D(gl.TEXTURE_2D_ARRAY, Math.log2(n / l), 0, 0, capa, l, l, 1, f, datos.subarray(o, o + b)); o += b; }
}
async function porTandas(l, k, f) { let i = 0; await Promise.all(Array.from({ length: k }, async () => { while (i < l.length) await f(l[i++]); })); }
async function suelta(n, aniso, repite = true) {
  const d = await binario(`tex/${n}.bin`); if (!d) return null; const t = pon(new THREE.DataTexture(d.p, d.extra.lado, d.extra.lado, THREE.RGBAFormat), aniso); t.generateMipmaps = true; if (!repite) t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t;
}

async function comprimidas(R, q, aniso, avance, bc7, bc5) {
  const L = LADO[q] || LADO.media, N = NF + NS; let k = 0; const paso = () => avance(++k / N), srgb = bc7.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT, dos = bc5.COMPRESSED_RED_GREEN_RGTC2_EXT;
  const g0 = L.cerca > 1024 ? await binario(`tex/f${num(C0 + 1)}_g.bin`) : null, cerca = g0 ? L.cerca : Math.min(1024, L.cerca), g1 = L.lejos > 1024 ? await binario('tex/f00_g.bin') : null, lejos = g1 ? L.lejos : Math.min(1024, L.lejos);
  const color = (n, c, a) => { const t = vacio(R, n, c, THREE.RGBA_BPTC_Format, a, true); t.userData.gl = srgb; return t; }, norm = (n, c, a) => { const t = vacio(R, n, c, THREE.RED_GREEN_RGTC2_Format, a, false); t.userData.gl = dos; return t; };
  U.facC.value = color(lejos, C0 + NF - C0 - NC, aniso); U.facN.value = norm(Math.min(L.normal, lejos), NF - NC, 2); U.facCg.value = color(cerca, NC, aniso); U.facNg.value = norm(Math.min(L.normal, cerca), NC, 2); U.sueC.value = color(L.suelo, NS, aniso); U.sueN.value = norm(L.suelo, NS, Math.min(4, aniso));
  await porTandas([...Array(NF).keys()], 3, async (i) => {
    const pb = i >= C0 && i < C0 + NC, c = pb ? i - C0 : i < C0 ? i : i - NC, tc = pb ? U.facCg.value : U.facC.value, tn = pb ? U.facNg.value : U.facN.value, a = await binario(`tex/f${num(i)}.bin`); if (a) { sube(R, tc, c, a.c, 1024); sube(R, tn, c, a.n, 1024); }
    if (tc.image.width > 1024) { const g = pb && i === C0 + 1 && g0 ? g0 : await binario(`tex/f${num(i)}_g.bin`); if (g) sube(R, tc, c, g.c, 2048); } paso();
  });
  await porTandas([...Array(NS).keys()], 3, async (i) => { const a = await binario(`tex/s${num(i)}.bin`); if (a) { sube(R, U.sueC.value, i, a.c, 1024); sube(R, U.sueN.value, i, a.n, 1024); } paso(); });
  U.corte.value.set(C0, NC, 1); return true;
}

// ---- reserva sin compresion
async function pixeles(ruta, n) {
  const r = await fetch(BASE + ruta); if (!r.ok || (r.headers.get('content-type') || '').includes('html')) return null;
  const b = await createImageBitmap(await r.blob(), { resizeWidth: n, resizeHeight: n, resizeQuality: 'high', premultiplyAlpha: 'none', colorSpaceConversion: 'none', imageOrientation: 'flipY' });
  const c = pixeles.c || (pixeles.c = document.createElement('canvas')); c.width = c.height = n; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(b, 0, 0); b.close(); return x.getImageData(0, 0, n, n).data;
}
function arreglo(datos, n, capas, srgb, aniso) { const t = pon(new THREE.DataArrayTexture(datos, n, n, capas), aniso, srgb); t.format = THREE.RGBAFormat; t.generateMipmaps = true; t.needsUpdate = true; t.onUpdate = () => { t.source.data.data = null; t.onUpdate = null; }; return t; }
async function sueltas(q, aniso, avance) {
  const n = (q === 'alta' || q === 'ultra') ? 1024 : q === 'media' ? 512 : 256, m = Math.min(n, 512), P = n * n * 4, Q = m * m * 4, C = new Uint8Array(P * NF), N = new Uint8Array(Q * NF).fill(128);
  for (let i = 0; i < NF; i++) {
    const f = 'fachadas/f' + num(i), c = await pixeles(f + '_color.jpg', n); if (c) C.set(c, P * i); const k = await pixeles(f + '_mascara.png', n), a = P * i; for (let j = 0; j < P; j += 4) C[a + j + 3] = k ? 127.5 + (k[j] - k[j + 1]) * .5 : 255;
    const o = await pixeles(f + '_normal.jpg', m); if (o) N.set(o, Q * i); avance((i + 1) / (NF + NS));
  }
  U.facC.value = U.facCg.value = arreglo(C, n, NF, true, aniso); U.facN.value = U.facNg.value = arreglo(N, m, NF, false, 2); const S = new Uint8Array(Q * NS), T = new Uint8Array(Q * NS).fill(128);
  for (let i = 0; i < NS; i++) { const f = 'suelo/s' + num(i), c = await pixeles(f + '_color.jpg', m), o = await pixeles(f + '_normal.jpg', m); if (c) S.set(c, Q * i); if (o) T.set(o, Q * i); avance((NF + i + 1) / (NF + NS)); }
  U.sueC.value = arreglo(S, m, NS, true, aniso); U.sueN.value = arreglo(T, m, NS, false, aniso); U.corte.value.set(0, 0, 0);
}
/** Rugosidad y oclusion (40 capas de 512) y grano de cerca. Sin compresion BC5, o en calidad baja, se queda con valores planos. */
async function superficie(R, calidad, aniso, bc5) {
  const d = calidad !== 'baja' && bc5 ? await binario('tex/superficie.bin') : null; U.micro.value = calidad !== 'baja' ? await suelta('micro', aniso) : null; U.fino.value = d && U.micro.value ? 1 : 0;
  if (!d) { U.supe.value = arreglo(new Uint8Array(4 * 40).fill(255), 1, 40, false, 1); return; }
  const { lado, capas, bytes } = d.extra, t = U.supe.value = vacio(R, lado, capas, THREE.RED_GREEN_RGTC2_Format, 2, false); t.userData.gl = bc5.COMPRESSED_RED_GREEN_RGTC2_EXT; for (let i = 0; i < capas; i++) sube(R, t, i, d.s.subarray(i * bytes, (i + 1) * bytes), lado);
}
export async function cargarTexturas(R, calidad, aniso, avance) {
  const e = R.extensions, bc7 = e.get('EXT_texture_compression_bptc'), bc5 = e.get('EXT_texture_compression_rgtc');
  const x = Promise.all([suelta('desgaste', aniso), suelta('ruido', 2), suelta('detalles', aniso, false), new THREE.TextureLoader().loadAsync(BASE + 'suelo/aerea.jpg')]);
  if (bc7 && bc5 && !cargarTexturas.sinComprimir) await comprimidas(R, calidad, aniso, avance, bc7, bc5); else await sueltas(calidad, aniso, avance);
  await superficie(R, calidad, Math.min(4, aniso), cargarTexturas.sinComprimir ? null : bc5);
  const [d, r, t, a] = await x; U.desg.value = d; U.ruido.value = r; U.detal.value = t; if (t) t.colorSpace = THREE.SRGBColorSpace; a.colorSpace = THREE.SRGBColorSpace; a.anisotropy = 4; U.aerea.value = a;
}

/** Texturas repetibles de los edificios emblematicos (muro, sillar, teja...), una sola copia para todos: {muro: {c, n}, ...} */
export async function texturasHitos(R, nombres) {
  const e = R.extensions, comp = e.get('EXT_texture_compression_bptc') && e.get('EXT_texture_compression_rgtc') && !cargarTexturas.sinComprimir, sal = {};
  const plana = (d, f, srgb) => { const m = []; let o = 0; for (let l = 1024; l >= 1; l >>= 1) { const b = Math.max(1, l >> 2) ** 2 * 16; m.push({ data: d.subarray(o, o + b), width: l, height: l }); o += b; } return pon(new THREE.CompressedTexture(m, 1024, 1024, f), 4, srgb); };
  await Promise.all(nombres.map(async (n) => {
    const a = comp ? await binario(`tex/h_${n}.bin`) : null; let c, m;
    if (a) { c = plana(a.c, THREE.RGBA_BPTC_Format, true); m = plana(a.n, THREE.RED_GREEN_RGTC2_Format, false); } else { const l = new THREE.TextureLoader(), [x, y] = await Promise.all(['c', 'n'].map((q) => l.loadAsync(`${BASE}hitos/${n}_${q}.jpg`).catch(() => null))); if (!x) return; c = pon(x, 4, true); m = y && pon(y, 4, false); }
    for (const t of [c, m]) if (t) { t.repeat.set(1, -1); t.needsUpdate = true; } sal[n] = { c, n: m };   // en glTF la v crece hacia abajo
  })); return sal;
}

/** Las 13 capas de La Ronda (cal, sillar, teja, adoquin...): color con la rugosidad en el alfa y normal. null si la grafica no admite la compresion: se queda el color medio. */
export async function arregloRonda(R, calidad, aniso) {
  const e = R.extensions, bc7 = e.get('EXT_texture_compression_bptc'), bc5 = e.get('EXT_texture_compression_rgtc'), n = calidad === 'baja' ? 512 : 1024, N = 13; if (!bc7 || !bc5 || cargarTexturas.sinComprimir) return null;
  const c = vacio(R, n, N, THREE.RGBA_BPTC_Format, aniso, true), m = vacio(R, n, N, THREE.RED_GREEN_RGTC2_Format, Math.min(4, aniso), false); c.userData.gl = bc7.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT; m.userData.gl = bc5.COMPRESSED_RED_GREEN_RGTC2_EXT; let bien = true;
  await porTandas([...Array(N).keys()], 3, async (i) => { const a = await binario(`tex/r${num(i)}.bin`); if (!a) { bien = false; return; } sube(R, c, i, a.c, 1024); sube(R, m, i, a.n, 1024); }); return bien ? { c, n: m } : null;
}
/** Un solo texel por capa con su color medio, para la version lejana y mientras llegan las texturas. */
arregloRonda.medio = (l) => { const C = new Uint8Array(l.length * 4), M = new Uint8Array(l.length * 4).fill(128); l.forEach((q, i) => C.set([q[0], q[1], q[2], 215], i * 4)); return { c: arreglo(C, 1, l.length, true, 1), n: arreglo(M, 1, l.length, false, 1) }; };
/** Mapa de luz: r sombra ambiental, g luz de los faroles. */
arregloRonda.luz = (R, datos, plano, lado) => {
  const m = [], bc5 = R.extensions.get('EXT_texture_compression_rgtc') && !cargarTexturas.sinComprimir; let o = 0, l = bc5 ? lado : lado / 2, t; for (; l >= 1; l >>= 1) { const b = bc5 ? Math.max(1, l >> 2) ** 2 * 16 : l * l * 2; m.push({ data: (bc5 ? datos : plano).subarray(o, o + b), width: l, height: l }); o += b; }
  if (bc5) t = new THREE.CompressedTexture(m, lado, lado, THREE.RED_GREEN_RGTC2_Format); else { t = new THREE.DataTexture(m[0].data, lado / 2, lado / 2, THREE.RGFormat); t.generateMipmaps = true; } t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.needsUpdate = true; return t;
};
