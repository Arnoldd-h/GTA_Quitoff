// Mobiliario, senales, arboles y semaforos: una InstancedMesh por tipo, rellenada con lo cercano.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { BASE, TAM } from './datos.js';
import { U } from './ciudad.js';
import { desgaste, aguaPileta } from './acabado.js';
import { PLANTAS as VIENTO, animarPlanta } from './follaje.js';
import { crearAlcorques, alcorque } from './alcorques.js';

/** Sube a la grafica solo los n primeros elementos de un atributo, no todo lo reservado. */
export function subeParte(a, n) { a.clearUpdateRanges(); if (n > 0) { a.addUpdateRange(0, n * a.itemSize); a.needsUpdate = true; } }
/** Cuanto se alarga la sombra de algo de 1 m de alto segun la altura del sol, con tope. */
export const largoSombra = () => { const d = U.soldir.value; return Math.min(6, Math.hypot(d.x, d.z) / Math.max(.07, d.y)); };
const SOMBRA = 105;   // hasta donde llega el mapa de sombras (cielo.js: 95 m a cada lado) con un poco de margen

export const gltf = new GLTFLoader();
export async function glb(r) { try { return await gltf.loadAsync(BASE + 'modelos/' + r); } catch { return null; } }
export const CICLO = 46;
/** 0 rojo, 1 ambar, 2 verde. Misma cuenta que el sombreador. */
export function luzSemaforo(t, g, f) { const c = (t + (g % 8000) * 7.31 + f * CICLO / 2) % CICLO; return c < CICLO / 2 - 5 ? 2 : c < CICLO / 2 - 2 ? 1 : 0; }
const LEJOS = { arbol_urbano: 85, eucalipto: 100, palmera: 90, cipres: 80, arupo: 80 }, DIST = { farola: 420, farol_colonial: 200, poste_electrico: 300, semaforo_brazo: 330, semaforo_poste: 220, parada_bus: 330, parada_trole: 420, parada_trole_c: 360, metro_boca: 400, valla_publicitaria: 450, kiosco: 260, puesto_comida: 220, arbusto: 130, agave: 110, senal_guia: 400 };

// focos: desplazamiento sobre el eje x, altura, radio e intensidad (sh: sin destello)
const LUCES = { farola: [{ x: 2.1, y: 8.9, r: 17, i: 1 }], farol_colonial: [{ x: 0, y: 3.05, r: 11, i: .95 }], poste_electrico: [{ x: 0, y: 7.7, r: 14, i: .6 }], parada_trole: [-6, 0, 6].map((x) => ({ x, y: 3.2, r: 12, i: .8, sh: 1 })), parada_trole_c: [-3, 3].map((x) => ({ x, y: 3.2, r: 10, i: .8, sh: 1 })) };
const TROLE = (k) => k.startsWith('parada_trole');   // dato extra de cada estacion: nombre (5 bits) y pendiente de la calle (11 bits, en 1/5000)

export class Objetos {
  constructor(escena, suelo) { Object.assign(this, { escena, suelo }); this.tes = new Map(); this.tipos = []; this.radioArbol = 850; this.px = 1e9; this.sucio = false; this.volando = []; this.G = new THREE.Group(); escena.add(this.G); }
  async cargar(nombres, avance) {
    this.alcorques = crearAlcorques();
    this.G.add(this.alcorques);
    this.vallas = await new THREE.TextureLoader().loadAsync(BASE + 'vallas/vallas.jpg').catch(() => null); this.rotulos = await new THREE.TextureLoader().loadAsync(BASE + 'vallas/paradas.png').catch(() => null); for (const t of [this.vallas, this.rotulos]) if (t) { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; }
    this.info = await fetch(BASE + 'modelos/mobiliario/mobiliario.json').then((r) => r.json()).catch(() => ({})); let n = 0;
    this.tipos = await Promise.all(nombres.map(async (k) => {
      const [a, b] = await Promise.all([glb(`mobiliario/${k}.glb`), LEJOS[k] ? glb(`mobiliario/${k}_lejos.glb`) : null]); avance && avance(++n / nombres.length);
      const T = { k, inf: this.info[k] || {}, cerca: this._inst(a, k, 0), lejos: this._inst(b, k, 1), d: DIST[k] || 150, trole: TROLE(k) }; T.cand = [this._candidatos(T.cerca), this._candidatos(T.lejos)]; return T;
    }));
    // luz de farolas: rejilla (intensidad, intensidad*altura) que leen suelo, fachadas y autos, mas un destello en cada foco
    const n0 = 256; this.lz = new Uint16Array(n0 * n0 * 2); this.lf = new Float32Array(n0 * n0 * 2); this.lt = new THREE.DataTexture(this.lz, n0, n0, THREE.RGFormat, THREE.HalfFloatType); this.lt.minFilter = this.lt.magFilter = THREE.LinearFilter; this.lt.needsUpdate = true; U.luzM.value = this.lt;
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,240,214,1)'); gr.addColorStop(.12, 'rgba(255,206,140,.75)'); gr.addColorStop(.4, 'rgba(255,170,80,.16)'); gr.addColorStop(1, 'rgba(255,160,70,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(900 * 3), 3).setUsage(THREE.DynamicDrawUsage)); this.halo = new THREE.Points(g, new THREE.PointsMaterial({ map: new THREE.CanvasTexture(c), size: 2.35, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0, fog: false })); this.halo.frustumCulled = false; this.halo.renderOrder = 3; this.G.add(this.halo);
  }
  _inst(g, k, lejos) {
    if (!g) return null; const L = [], esp = k.startsWith('semaforo_brazo');
    g.scene.updateMatrixWorld(true);
    g.scene.traverse((o) => {
      if (!o.isMesh) return; const ge = o.geometry.clone().applyMatrix4(o.matrixWorld);
      if (esp) { // brazo hacia la calzada: espejo en x
        for (const q of ['position', 'normal']) { const a = ge.attributes[q]; for (let i = 0; i < a.count; i++) a.setX(i, -a.getX(i)); } const I = ge.index; if (I) for (let i = 0; i < I.count; i += 3) { const t = I.getX(i); I.setX(i, I.getX(i + 1)); I.setX(i + 1, t); }
      }
      const s = o.material, m = new THREE.MeshLambertMaterial({ color: s.color, map: s.map, vertexColors: !!ge.attributes.color, side: s.side, alphaTest: s.alphaTest || (s.transparent || lejos ? .5 : 0), emissive: s.emissive, emissiveMap: s.emissiveMap, emissiveIntensity: s.emissiveIntensity }), v = VIENTO.includes(k), sem = k.startsWith('semaforo') && ge.attributes.uv1, foco = s.name === 'luz_farola'; m.name = s.name; if (s.name === 'vidrio') { m.transparent = true; m.depthWrite = false; m.alphaTest = 0; m.color.multiplyScalar(.55); }
      if (k === 'valla_publicitaria' && s.name === 'placa_texto' && this.vallas) {   // ocho anuncios en un atlas de 2 x 4: a cada valla le toca uno segun donde esta
        const p = ge.attributes.position, w = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { w[i * 2] = (p.getX(i) + 4) / 8; w[i * 2 + 1] = (p.getY(i) - 5) / 4; } ge.setAttribute('uv', new THREE.BufferAttribute(w, 2)); m.map = this.vallas; m.color.set(0xffffff); m.vertexColors = false;
        m.onBeforeCompile = (h) => { h.uniforms.noche = U.noche; h.vertexShader = h.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n{ float c=floor(fract(sin(dot(floor(instanceMatrix[3].xz),vec2(12.9898,78.233)))*43758.5453)*7.999); vec2 a=clamp(uv,.004,.996); vMapUv=vec2((mod(c,2.)+a.x)*.5,1.-(floor(c*.5)+1.-a.y)*.25); }'); h.fragmentShader = h.fragmentShader.replace('#include <common>', '#include <common>\nuniform float noche;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*noche*.75;'); }; m.customProgramCacheKey = () => 'valla';
      }
      const rot = s.name === 'rotulo_parada' && this.rotulos;
      if (rot) {   // cada estacion toma del atlas la celda con su nombre; las caras con v > 1.5 apuntan a un sitio fijo
        const u = ge.attributes.uv; for (let i = 0; i < u.count; i++) u.setY(i, 1 - u.getY(i)); m.map = this.rotulos; m.vertexColors = false;
        m.onBeforeCompile = (h) => { h.uniforms.noche = U.noche; h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\nattribute float ext;').replace('#include <uv_vertex>', '#include <uv_vertex>\nif(uv.y<1.5){ vec2 a=clamp(uv,.003,.997); vMapUv=vec2((mod(ext,2.)+a.x)*.5,1.-(floor(ext*.5)+1.-a.y)/16.); } else vMapUv=vec2(uv.x,uv.y-2.);'); h.fragmentShader = h.fragmentShader.replace('#include <common>', '#include <common>\nuniform float noche;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*noche*.8;'); }; m.customProgramCacheKey = () => 'rotulo';
      } else if (TROLE(k) && s.name === 'mobiliario') {   // por dentro, iluminada de noche: uv.x dice cuanta luz le llega a cada cara
        m.onBeforeCompile = (h) => { h.uniforms.noche = U.noche; h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\nvarying float vDen;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvDen=uv.x;'); h.fragmentShader = h.fragmentShader.replace('#include <common>', '#include <common>\nuniform float noche; varying float vDen;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.93,.8)*noche*vDen*.75;'); }; m.customProgramCacheKey = () => 'estacion';
      } else if (TROLE(k) && s.name === 'vidrio') { m.onBeforeCompile = (h) => { h.uniforms.noche = U.noche; h.fragmentShader = h.fragmentShader.replace('#include <common>', '#include <common>\nuniform float noche;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=vec3(1.,.84,.58)*noche*.55;'); }; m.customProgramCacheKey = () => 'vitrina'; }
      if (foco) { m.emissive.set(0xffc583); this.foco = this.foco || []; this.foco.push(m); }
      if (sem) m.onBeforeCompile = (h) => {
        Object.assign(h.uniforms, { tiempo: U.tiempo, noche: U.noche });
        h.vertexShader = h.vertexShader.replace('#include <common>', `#include <common>\nuniform float tiempo; attribute vec2 uv1; attribute float ext; varying float vLu; varying float vEst;`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvLu=uv1.x; float gs=floor(ext/2.); float fa=ext-gs*2.; ${k === 'semaforo_poste' ? 'fa=1.-fa;' : ''} float cc=mod(tiempo+mod(gs,8000.)*7.31+fa*${CICLO / 2}.0,${CICLO}.0); vEst=cc<${CICLO / 2 - 5}.0?2.:cc<${CICLO / 2 - 2}.0?${k === 'semaforo_poste' ? '(fract(tiempo*1.6)<.5?2.:3.)' : '1.'}:0.;`);
        h.fragmentShader = h.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vLu; varying float vEst; uniform float noche;').replace('#include <emissivemap_fragment>', `if(vLu<.75){ float q=floor(vLu*4.); vec3 c=q<.5?vec3(1.,.06,.03):q<1.5?vec3(1.,.55,.02):vec3(.05,1.,.42); float on=abs(q-vEst)<.5?1.:0.; diffuseColor.rgb=c*.09; totalEmissiveRadiance=c*on*3.8; }`);
      }; m.customProgramCacheKey = () => `obj${v ? 1 : 0}${sem ? k : 0}${lejos}${ge.attributes.uv1 ? 1 : 0}`; if (s.name === 'agua') aguaPileta(m); else if (!v && !lejos && !foco) desgaste(m, s.name);
      const cap = lejos ? 9000 : v ? 900 : k === 'poste_electrico' || k === 'farola' ? 500 : 180, im = new THREE.InstancedMesh(ge, m, cap); im.count = 0; im.frustumCulled = false; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.castShadow = !lejos && !/senal|placa/.test(k); im.receiveShadow = !lejos && !v;
      if (v) animarPlanta(im, k, lejos);
      if (sem || rot) { im.ext = new THREE.InstancedBufferAttribute(new Float32Array(cap), 1); ge.setAttribute('ext', im.ext); } im.renderOrder = -1; this.G.add(im); L.push(im);
    }); return L;
  }
  /** Lista de lo que hay alrededor, de la que cada cuadro se elige lo que se ve. Las mallas de un mismo tipo comparten matrices y dato extra. */
  _candidatos(l) {
    if (!l || !l.length) return null; const cap = l[0].instanceMatrix.count, c = { l, n: 0, m: new Float32Array(cap * 16), e: null, alto: 0, r: 0, sombra: l.some((q) => q.castShadow), ns: 0 }, b = new THREE.Box3();
    for (const q of l) { q.geometry.computeBoundingBox(); b.union(q.geometry.boundingBox); } c.y = (b.min.y + b.max.y) / 2; c.alto = Math.max(0, b.max.y); c.r = Math.hypot(Math.max(-b.min.x, b.max.x), (b.max.y - b.min.y) / 2, Math.max(-b.min.z, b.max.z));
    const m0 = l[0].instanceMatrix, x0 = l.find((q) => q.ext); if (x0) c.e = new Float32Array(cap);
    for (const q of l) { q.instanceMatrix = m0; if (q.ext) { q.ext = x0.ext; q.geometry.setAttribute('ext', x0.ext); } q.onBeforeShadow = () => { c.total = q.count; q.count = c.ns; }; q.onAfterShadow = () => { q.count = c.total; }; } return c;
  }
  /** Deja en cada malla lo que entra en el cuadro o le da sombra. Lo que puede dar sombra va primero, y el mapa de sombras solo dibuja esa parte. */
  recorta(C) {
    C.updateMatrixWorld(); const F = this._F || (this._F = new THREE.Frustum()), V = this._V || (this._V = new THREE.Matrix4()), B = this._B || (this._B = new THREE.Sphere()), p = C.position, ls = largoSombra(), x0 = this.px, z0 = this.pz; F.setFromProjectionMatrix(V.multiplyMatrices(C.projectionMatrix, C.matrixWorldInverse));
    for (const T of this.tipos) for (const c of T.cand) {
      if (!c) continue; const D = c.l[0].instanceMatrix.array, X = c.e && c.l.find((q) => q.ext).ext.array; let k = 0; c.ns = 0;
      for (let paso = c.sombra ? 0 : 1; paso < 2; paso++) {
        for (let i = 0; i < c.n; i++) {
          const o = i * 16, x = c.m[o + 12], z = c.m[o + 14], e = c.m[o + 5], da = c.sombra && Math.hypot(x - x0, z - z0) < SOMBRA; if (da === (paso === 1)) continue;
          B.center.set(x, c.m[o + 13] + c.y * e, z); B.radius = c.r * e + 1.5 + Math.hypot(x - p.x, z - p.z) * .03 + (da ? c.alto * e * ls : 0); if (!F.intersectsSphere(B)) continue;
          for (let j = 0; j < 16; j++) D[k * 16 + j] = c.m[o + j]; if (X) X[k] = c.e[i]; k++;
        } if (paso === 0) c.ns = k;
      }
      subeParte(c.l[0].instanceMatrix, k); if (X) subeParte(c.l.find((q) => q.ext).ext, k); for (const q of c.l) { q.count = k; q.visible = k > 0; }
    }
    this._cx = p.x; this._cy = p.y; this._cz = p.z; (this._cq || (this._cq = new THREE.Quaternion())).copy(C.quaternion); this._cf = C.projectionMatrix.elements[5]; this._ca = C.projectionMatrix.elements[0];
  }
  _movio(C) { const p = C.position, e = C.projectionMatrix.elements; return !this._cq || Math.abs(p.x - this._cx) + Math.abs(p.y - this._cy) + Math.abs(p.z - this._cz) > .7 || Math.abs(this._cq.dot(C.quaternion)) < .99997 || Math.abs(e[5] - this._cf) > .02 || Math.abs(e[0] - this._ca) > .02; }
  pon(ix, iz, o) { this.tes.set(ix + ',' + iz, { ix, iz, p: o.op, t: o.ot, x: o.ox, n: o.ot.length, roto: new Uint8Array(o.ot.length), placas: o.extra.placas || [] }); this.sucio = true; }
  quita(ix, iz) { this.tes.delete(ix + ',' + iz); this.sucio = true; }
  /** Apoya cada cosa en el suelo real y, en ladera, hunde un poco la base para que ningun borde quede al aire. Lo que esta sobre un puente o en un desnivel se deja donde esta. */
  _asienta(T) {
    const S = this.suelo; for (let i = 0; i < T.n; i++) {
      const k = this.tipos[T.t[i]]; if (k.trole) continue; const o = i * 5, x = T.p[o], z = T.p[o + 2], r = S.relieve(x, z), c = S.clase(x, z), y = r + (c < 3 && c >= 0 || c === 12 ? 0 : .15); if (Math.abs(T.p[o + 1] - y) > 1.2) continue;
      const pend = Math.hypot(S.relieve(x + 1.2, z) - r, S.relieve(x, z + 1.2) - r) / 1.2, ancho = /arbusto|agave|seto/.test(k.k) ? .65 : /kiosco|puesto|parada|contenedor|pileta|banca/.test(k.k) ? .75 : k.k in LEJOS ? .36 : .14; T.p[o + 1] = y - Math.min(.48, pend * ancho * T.p[o + 4] + .015);
    }
  }
  _rellena(x, z) {
    const bordes = this.alcorques;
    bordes.count = 0;
    const N = this.tipos.map(() => [0, 0]), M = this._m || (this._m = new Float32Array(16)); let nh = 0; const H = this.halo.geometry, HP = H.attributes.position.array, fr = this.radioArbol, lf = this.lf, ox = Math.round(x / 1.5) * 1.5, oz = Math.round(z / 1.5) * 1.5; lf.fill(0); this.y0 = this.suelo.relieve(x, z);
    for (const T of this.tes.values()) {
      if (!T.limpio) { T.limpio = true; for (let i = 0; i < T.n; i++) if (VIENTO.includes(this.tipos[T.t[i]].k)) { const c = this.suelo.clase(T.p[i * 5], T.p[i * 5 + 2]); if (c === 9 || c === 10 || this.suelo.ocupa(T.p[i * 5], T.p[i * 5 + 2])) T.roto[i] = 1; } this._asienta(T); }   // ni arboles en el agua, ni en las canchas, ni sobre una calle hundida
      const cx = Math.max(T.ix * TAM - x, 0, x - (T.ix + 1) * TAM), cz = Math.max(T.iz * TAM - z, 0, z - (T.iz + 1) * TAM); if (cx * cx + cz * cz > fr * fr) continue;
      for (let i = 0; i < T.n; i++) {
        if (T.roto[i]) continue; const o = i * 5, px = T.p[o], pz = T.p[o + 2], d = Math.hypot(px - x, pz - z), k = this.tipos[T.t[i]], lim = LEJOS[k.k]; if (d > (lim ? fr : k.d)) continue;
        if (lim && d < 94 && bordes.count < bordes.instanceMatrix.count) {
          const sitios = T.alcorques ??= new Map();
          if (!sitios.has(i)) sitios.set(i,alcorque(this.suelo,px,pz,T.p[o+1]));
          const base = sitios.get(i);
          if (base) bordes.setMatrixAt(bordes.count++,base);
        }
        const lista = lim && d > lim && k.lejos ? k.lejos : k.cerca, q = lista === k.lejos ? 1 : 0; if (!lista) continue; const c = N[T.t[i]][q], e = T.p[o + 4], r = T.p[o + 3], co = Math.cos(r) * e, si = Math.sin(r) * e;
        M[0] = co; M[2] = -si; M[5] = e; M[8] = si; M[10] = co; M[12] = px; M[13] = T.p[o + 1]; M[14] = pz; M[15] = 1; let puesto = false, ext = T.x[i]; M[1] = 0; if (k.trole) { M[1] = ((ext >> 5) - 1024) / 5000 * e; ext &= 31; }
        const ca = k.cand[q]; if (c < lista[0].instanceMatrix.count) { ca.m.set(M, c * 16); if (ca.e) ca.e[c] = ext; puesto = true; } if (puesto) N[T.t[i]][q]++;
        const lus = LUCES[k.k]; if (lus && d < 420) for (const lu of lus) {
          const hx = px + Math.cos(r) * lu.x, hz = pz - Math.sin(r) * lu.x, y = T.p[o + 1]; if (nh < 900 && !lu.sh) { HP[nh * 3] = hx; HP[nh * 3 + 1] = y + lu.y * e; HP[nh * 3 + 2] = hz; nh++; }
          const u = (hx - ox) / 1.5 + 128, w = (hz - oz) / 1.5 + 128, R = lu.r / 1.5; if (u > R && w > R && u < 255 - R && w < 255 - R) for (let j = Math.ceil(w - R); j <= w + R; j++) for (let i2 = Math.ceil(u - R); i2 <= u + R; i2++) { const q2 = ((i2 - u) ** 2 + (j - w) ** 2) / (R * R); if (q2 < 1) { const I = lu.i * (1 - q2) * (1 - q2), m = (j * 256 + i2) * 2; lf[m] += I; lf[m + 1] += I * (y - this.y0); } }
        }
      }
    }
    for (const f of this.luces || []) {   // faroles que no son mobiliario: los de La Ronda. y es la del foco; h, su altura sobre el suelo
      if (Math.hypot(f.x - x, f.z - z) > 260) continue; if (nh < 900) { HP[nh * 3] = f.x; HP[nh * 3 + 1] = f.y; HP[nh * 3 + 2] = f.z; nh++; } const u = (f.x - ox) / 1.5 + 128, w = (f.z - oz) / 1.5 + 128, R = f.r / 1.5;
      if (u > R && w > R && u < 255 - R && w < 255 - R) for (let j = Math.ceil(w - R); j <= w + R; j++) for (let i = Math.ceil(u - R); i <= u + R; i++) { const q = ((i - u) ** 2 + (j - w) ** 2) / (R * R); if (q < 1) { const I = f.i * (1 - q) * (1 - q), m = (j * 256 + i) * 2; lf[m] += I; lf[m + 1] += I * (f.y - f.h - this.y0); } }
    }
    bordes.visible = bordes.count > 0;
    if (bordes.visible) { subeParte(bordes.instanceMatrix,bordes.count); bordes.computeBoundingSphere(); }
    this.tipos.forEach((k, i) => k.cand.forEach((c, q) => { if (c) c.n = N[i][q]; })); this._cq = null; H.setDrawRange(0, nh); H.attributes.position.needsUpdate = true; for (let i = 0; i < lf.length; i++) this.lz[i] = lf[i] ? THREE.DataUtils.toHalfFloat(lf[i]) : 0; this.lt.needsUpdate = true; U.luzO.value.set(ox + .75, oz + .75, 384, this.y0);
  }
  _focos(x,z) {
    const luz = U.focosCercanos.value, g = this.halo.geometry, p = g.attributes.position.array;
    const candidatos = [];
    for (let i=0;i<g.drawRange.count*3 && i<p.length;i+=3) {
      const d = (p[i]-x)**2+(p[i+2]-z)**2;
      if (d < 48*48) candidatos.push({i,d});
    }
    candidatos.sort((a,b) => a.d-b.d);
    for (let j=0;j<luz.length;j++) {
      const l=candidatos[j];
      if (!l) { luz[j].set(0,0,0,0); continue; }
      luz[j].set(p[l.i],p[l.i+1],p[l.i+2],1-THREE.MathUtils.smoothstep(l.d,24*24,48*48));
    }
  }
  actualizar(x, z, dt, C) {
    if ((this.sucio && (this._e = (this._e || 0) + 1) % 8 === 0) || Math.hypot(x - this.px, z - this.pz) > 16) { this.px = x; this.pz = z; this.sucio = false; this._rellena(x, z); }
    if (C && this._movio(C)) this.recorta(C);
    const n = U.noche.value;
    this.tFocos = (this.tFocos || 0)-dt;
    if (n>.02 && U.calidadFx.value>.5 && U.mojado.value>.04 && this.tFocos<=0) {
      this._focos(x,z);
      this.tFocos=.22;
    }
    this.halo.material.opacity = n * (.39 + .18 * U.mojado.value);
    this.halo.material.size = 2.15 + .75 * U.mojado.value; this.halo.visible = n > .02; if (this.foco) for (const f of this.foco) f.emissiveIntensity = n * 3.2;
    for (let i = this.volando.length; i--;) {
      const v = this.volando[i]; v.t += dt;
      if (v.arbol) {
        // Caída física articulada desde la base del tronco en dirección del impacto + rebote al tocar el suelo
        if (v.ang < 1.48 || v.vang !== 0) {
          v.vang += (1.15 + Math.sin(Math.max(0.08, v.ang)) * 5.2) * dt;
          v.ang += v.vang * dt;
          if (v.ang >= 1.48) {
            v.ang = 1.48;
            v.vang = Math.abs(v.vang) > 0.45 ? -v.vang * 0.24 : 0;
          }
          v.g.setRotationFromAxisAngle(v.eje, v.ang);
          v.g.rotateY(v.ry);
        }
        // Desplazamiento leve del tocón arrancado en los primeros instantes
        if (v.t < 0.45) {
          v.g.position.x += v.v.x * dt * (1 - v.t / 0.45);
          v.g.position.z += v.v.z * dt * (1 - v.t / 0.45);
          v.g.position.y = this.suelo.relieve(v.g.position.x, v.g.position.z);
        }
        if (v.hojas) {
          const ph = v.hojas.geometry.attributes.position.array, vh = v.velH;
          for (let j = 0; j < vh.length; j += 3) {
            vh[j + 1] -= 5.4 * dt;
            ph[j] += vh[j] * dt; ph[j + 1] = Math.max(v.g.position.y + 0.05, ph[j + 1] + vh[j + 1] * dt); ph[j + 2] += vh[j + 2] * dt;
            if (ph[j + 1] <= v.g.position.y + 0.06) { vh[j] *= 0.85; vh[j + 2] *= 0.85; vh[j + 1] = 0; }
          }
          v.hojas.geometry.attributes.position.needsUpdate = true;
        }
        if (v.t > 14) {
          this.escena.remove(v.g);
          if (v.hojas) { this.escena.remove(v.hojas); v.hojas.geometry.dispose(); v.hojas.material.dispose(); }
          this.volando.splice(i, 1);
        }
        continue;
      }
      v.v.y -= 9.8 * dt; v.g.position.addScaledVector(v.v, dt); v.g.rotation.x += v.w.x * dt; v.g.rotation.z += v.w.z * dt;
      const y = this.suelo.relieve(v.g.position.x, v.g.position.z) + .1;
      if (v.g.position.y < y) { v.g.position.y = y; v.v.multiplyScalar(.35); v.v.y = Math.abs(v.v.y) * .3; v.w.multiplyScalar(.5); }
      if (v.t > 6) { this.escena.remove(v.g); this.volando.splice(i, 1); }
    }
  }
  /** Objetos solidos cerca de un punto. cb(tesela, indice, tipo, x, y, z, radio) ; si devuelve true se rompe y sale volando con v */
  cerca(x, z, r, cb) {
    for (let a = Math.floor((x - r - 14) / TAM); a <= Math.floor((x + r + 14) / TAM); a++) for (let b = Math.floor((z - r - 14) / TAM); b <= Math.floor((z + r + 14) / TAM); b++) {
      const T = this.tes.get(a + ',' + b); if (!T) continue;
      for (let i = 0; i < T.n; i++) { if (T.roto[i]) continue; const px = T.p[i * 5], pz = T.p[i * 5 + 2], dx = px - x, dz = pz - z; if (dx > 32 || dx < -32 || dz > 32 || dz < -32) continue; const k = this.tipos[T.t[i]], bx = k.inf.caja; if (bx) { const co = Math.cos(T.p[i * 5 + 3]), si = Math.sin(T.p[i * 5 + 3]), e = T.p[i * 5 + 4], lx = Math.max(bx[0] * e, Math.min(bx[2] * e, -dx * co + dz * si)), lz = Math.max(bx[1] * e, Math.min(bx[3] * e, -dx * si - dz * co)), qx = px + lx * co + lz * si, qz = pz - lx * si + lz * co; if ((qx - x) ** 2 + (qz - z) ** 2 < (r + .1) ** 2) cb(T, i, k, qx, T.p[i * 5 + 1], qz, .1); continue; } const q = k.inf.radio_colision ?? .2; if (!q || dx * dx + dz * dz > (r + q) * (r + q)) continue; cb(T, i, k, px, T.p[i * 5 + 1], pz, q); }
    }
  }
  romper(T, i, k, vx, vy, vz) {
    T.roto[i] = 1;
    const g = new THREE.Group();
    if (k.cerca) for (const im of k.cerca) {
      const mesh = new THREE.Mesh(im.geometry, im.ext ? new THREE.MeshLambertMaterial({ color: 0x444444 }) : im.material);
      mesh.castShadow = true; mesh.receiveShadow = true;
      g.add(mesh);
    }
    const o = i * 5, px = T.p[o], py = T.p[o + 1], pz = T.p[o + 2], ry = T.p[o + 3], esc = T.p[o + 4] || 1;
    g.position.set(px, py, pz); g.rotation.y = ry; g.scale.setScalar(esc);
    this.escena.add(g);
    const esArbol = k.k in LEJOS;
    if (esArbol) {
      const vl = Math.hypot(vx, vz) || 1;
      // Eje horizontal perpendicular a la dirección del golpe para que el árbol caiga hacia adelante
      const eje = new THREE.Vector3(vz / vl, 0, -vx / vl).normalize();
      // Ráfaga de hojas y astillas desprendidas al impacto
      const nh = 36, ph = new Float32Array(nh * 3), vh = new Float32Array(nh * 3);
      for (let j = 0; j < nh; j++) {
        const h0 = 1.2 + Math.random() * ((k.inf.alto || 6) * 0.65) * esc;
        ph[j * 3] = px + (Math.random() - 0.5) * 1.6;
        ph[j * 3 + 1] = py + h0;
        ph[j * 3 + 2] = pz + (Math.random() - 0.5) * 1.6;
        vh[j * 3] = vx * 0.32 + (Math.random() - 0.5) * 4.5;
        vh[j * 3 + 1] = 1.0 + Math.random() * 2.8;
        vh[j * 3 + 2] = vz * 0.32 + (Math.random() - 0.5) * 4.5;
      }
      const gh = new THREE.BufferGeometry();
      gh.setAttribute('position', new THREE.BufferAttribute(ph, 3).setUsage(THREE.DynamicDrawUsage));
      const hojas = new THREE.Points(gh, new THREE.PointsMaterial({ color: 0x3f6e2c, size: 0.34, transparent: true, opacity: 0.9 }));
      hojas.frustumCulled = false;
      this.escena.add(hojas);
      this.volando.push({ g, t: 0, arbol: true, eje, ry, ang: 0.06, vang: Math.min(2.6, 0.75 + vl * 0.08), v: new THREE.Vector3(vx * 0.14, 0, vz * 0.14), hojas, velH: vh });
    } else {
      this.volando.push({ g, t: 0, v: new THREE.Vector3(vx, vy, vz), w: new THREE.Vector3((Math.random() - .5) * 8, 0, (Math.random() - .5) * 8) });
    }
    this.sucio = true; this._e = 7;
  }
}
// Placas con el nombre real de cada calle: las 24 mas cercanas, con lienzo propio reutilizado.
export class Placas {
  constructor(escena, objetos) { Object.assign(this, { escena, objetos }); this.l = []; this.px = 1e9; this.cache = new Map(); }
  async cargar() { this.m = await glb('mobiliario/placa_calle.glb'); }
  _textura(a, b) {
    const k = a + '|' + b; let t = this.cache.get(k); if (t) return t; if (this.cache.size > 90) { const [q, v] = this.cache.entries().next().value; v.dispose(); this.cache.delete(q); }
    const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d'); [a, b].forEach((n, i) => { x.fillStyle = '#10437c'; x.fillRect(0, i * 128, 512, 128); x.strokeStyle = '#fff'; x.lineWidth = 5; x.strokeRect(9, i * 128 + 9, 494, 110); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; let s = 62; const s2 = n.replace(/^Avenida /, 'Av. '); do x.font = `600 ${s}px "Segoe UI",Arial,sans-serif`; while (x.measureText(s2).width > 466 && --s > 20); x.fillText(s2, 256, i * 128 + 67); });
    t = new THREE.CanvasTexture(c); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; this.cache.set(k, t); return t;
  }
  actualizar(x, z) {
    if (!this.m || Math.hypot(x - this.px, z - this.pz) < 14) return; this.px = x; this.pz = z; const c = []; for (const T of this.objetos.tes.values()) for (const p of T.placas) { const d = Math.hypot(p[0] - x, p[2] - z); if (d < 130) c.push([d, p]); } c.sort((a, b) => a[0] - b[0]);
    for (let i = 0; i < 24; i++) { let g = this.l[i]; if (i >= c.length) { if (g) g.visible = false; continue; } if (!g) { g = this.m.scene.clone(true); g.traverse((o) => { if (o.isMesh) { const s = o.material; o.material = new THREE.MeshLambertMaterial({ color: s.color, map: s.map, vertexColors: !!o.geometry.attributes.color, side: s.side }); if (/placa_texto/.test(s.name)) { g.userData.cara = o.material; o.material.color.set(0xffffff); } } }); this.l[i] = g; this.escena.add(g); } const p = c[i][1]; const clP = this.objetos.suelo.clase(p[0], p[2]); const pyP = this.objetos.suelo.relieve(p[0], p[2]) + ((clP >= 0 && clP < 3) || clP === 12 ? 0 : 0.14); g.visible = true; g.position.set(p[0], pyP, p[2]); g.rotation.y = p[3]; if (g.userData.cara) { const t = this._textura(p[4], p[5]); if (g.userData.cara.map !== t) { const n = !g.userData.cara.map; g.userData.cara.map = t; if (n) g.userData.cara.needsUpdate = true; } } }
  }
}
