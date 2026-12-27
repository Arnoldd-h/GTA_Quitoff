// El jugador a pie con la ciudad real: barandas, bajar del auto, camara, choque con la gente y mando. Uso: node pruebas/personaje.mjs
import fs from 'node:fs'; import * as THREE from 'three'; const B = new URL('../public/', import.meta.url), D = 1 / 60;
globalThis.fetch = async (r) => { const u = new URL(r, B); if (!fs.existsSync(u)) return { ok: false, headers: new Map() }; const b = fs.readFileSync(u); return { ok: true, headers: new Map([['content-type', '']]), arrayBuffer: async () => b.buffer.slice(b.byteOffset, b.byteOffset + b.length), json: async () => JSON.parse(b) }; };
let semilla = 7; Math.random = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
const { Suelo, binario } = await import('../src/mundo/datos.js'), { andar, sitio } = await import('../src/juego/personaje.js'), { Camara, Entrada } = await import('../src/juego/control.js');
let fallos = 0; const ok = (n, c, d = '') => { console.log(c ? '  bien ' : '  FALLA', n, d); if (!c) fallos++; };
const S = await new Suelo().cargar(), quieto = { x: 0, y: 0, cx: 0, cy: 0, zoom: 0 };
const persona = (x, y, z, r = 0) => ({ x, y, z, rumbo: r, k: 8, v: 0, fase: 0, est: 'jugador', vx: 0, vz: 0, amp: 0, corre: 0, inc: 0, agacha: 0, sienta: 0, brazo: 0, cabeza: 0, cab: 0 });
const juego = (gente = []) => ({ suelo: S, cam: { r: 0 }, obj: { cerca() {} }, flota: { l: [] }, gente: { l: gente }, mapa: { limites: [-1e5, -1e5, 1e5, 1e5] }, son: { paso() {}, golpe() {} } });
const anda = (J, p, e, n) => { let d = 0; for (let k = 0; k < n; k++) { const x = p.x, z = p.z; andar(J, p, { ...quieto, ...e }, D); p.y += (S.en(p.x, p.z, p.y + .4).y - p.y) * 14 * D; d += Math.hypot(p.x - x, p.z - z); } return d; };

// barandas de puentes y trincheras: en diagonal se resbala, y desde el borde se puede volver
let n = 0, clavado = 0, borde = 0, preso = 0, baja = 0, cae = 0, sin = 0;
for (const t of S.desniv) for (let i = 0, p = t.p; i < p.length / 3 - 1; i++) {
  const dx = p[i * 3 + 3] - p[i * 3], dz = p[i * 3 + 5] - p[i * 3 + 2], L = Math.hypot(dx, dz); if (L < 3) continue; const x = p[i * 3] + dx / 2, z = p[i * 3 + 2] + dz / 2, y = (p[i * 3 + 1] + p[i * 3 + 4]) / 2, dh = S.relieve(x, z) - y, w = t.l ? (t.l[i] + t.l[i + 1]) / 2 : t.a, nx = -dz / L, nz = dx / L, r = Math.atan2(dx, -dz);
  if (dh > 1 || dh < -1.6) for (const g of [.1, .5]) { const l = -(w - .95 - g), v = { M: { largo: 4.4 }, r: .9, x: x + nx * l, z: z + nz * l, y, rumbo: r }; if (S.en(v.x, v.z, y + .3).tramo !== t) continue; baja++; const q = sitio(juego(), v); if (!q) sin++; else if (Math.abs(S.en(q.x, q.z, y + .5).y - y) > 1) cae++; }
  if (i % 6 !== 1 || w < 2 || !(dh > 1.2 || dh < -2) || S.en(x, z, y + .3).tramo !== t) continue;
  { const J = juego(), q = persona(x - nx * (w - .9), y + .1, z - nz * (w - .9)); J.cam.r = Math.atan2(dx / L - nx * .5, -(dz / L - nz * .5)); n++; if (anda(J, q, { y: 1 }, 120) < 2) clavado++; }
  const x0 = x - nx * (w - .2), z0 = z - nz * (w - .2), s = S.en(x0, z0, y + .3); if (s.tramo !== t) continue; const e = S.relieve(x0, z0) - s.y; if (!(e > .6 || e < -1.25)) continue; borde++; let m = 0; for (let a = 0; a < 8 && m < .3; a++) { const J = juego(), q = persona(x0, y + .05, z0); J.cam.r = a * Math.PI / 4; anda(J, q, { y: 1, correr: true }, 90); m = Math.max(m, Math.hypot(q.x - x0, q.z - z0)); } if (m < .3) preso++;
}
ok('no se clava en las barandas', n > 200 && !clavado, `${clavado} de ${n}`); ok('sale del borde de un puente', borde > 200 && !preso, `${preso} de ${borde}`); ok('al bajar del auto queda en la misma calzada', baja > 3000 && !cae && sin < 20, `${cae} caidas y ${sin} sin sitio, de ${baja}`);

// camara: girar junto a las fachadas del Centro
for (let i = Math.floor(-1800 / 256); i <= Math.floor(-1200 / 256); i++) for (let j = Math.floor(1775 / 256); j <= Math.floor(2375 / 256); j++) { const e = await binario(`ciudad/t/e_${i}_${j}.bin`), s = await binario(`ciudad/t/s_${i}_${j}.bin`); if (s && s.cl) { S.ponClases(i, j, s.cl); S._c = null; } if (e) S.ponEdificios(i, j, e.cp, e.cn, e.cy); }
let cu = 0, dentro = 0, saltos = 0; for (let k = 0; k < 700; k++) {
  const x = -1700 + Math.random() * 400, z = 1900 + Math.random() * 350, y = S.relieve(x, z) + .15; if (S.chocaMuros(x, z, .32, y + .3) || !S.chocaMuros(x, z, 2, y + .3)) continue; const c = new THREE.PerspectiveCamera(62, 1.78, .25, 100), K = new Camara(c, S), p = persona(x, y, z); K.r = Math.random() * 6.28; for (let i = 0; i < 60; i++) K.actualizar(D, p, quieto);
  let d = K.d; for (let i = 0; i < 180; i++) { K.actualizar(D, p, { ...quieto, cx: 1.2 * D }); cu++; if (Math.abs(K.d - d) > .65) saltos++; d = K.d; if (S.chocaMuros(c.position.x, c.position.z, .01, c.position.y)) dentro++; }
}
ok('la camara no entra en las paredes', cu > 8000 && !dentro, `${dentro} de ${cu} cuadros`); ok('la camara no pega saltos', saltos <= cu * .001, `${saltos} de ${cu} cuadros`);

// la gente estorba, pero no encierra
{ const x = -1500, z = 2075, y = S.relieve(x, z), q = { ...persona(x, y, z - 1.5), est: 'quieto' }, J = juego([q]), p = persona(x + .1, y, z); J.gente.l.push(p); let m = 9; for (let k = 0; k < 90; k++) { anda(J, p, { y: 1 }, 1); m = Math.min(m, Math.hypot(p.x - q.x, p.z - q.z)); } ok('no atraviesa a la gente', m > .3 && p.z < z - 2, `minimo ${m.toFixed(2)} m`); }

// mando
globalThis.addEventListener = () => {}; globalThis.document = { addEventListener() {} }; const pad = { connected: true, axes: [0, -1, 1, 0], buttons: Array.from({ length: 17 }, () => ({ value: 0 })) }; Object.defineProperty(globalThis, 'navigator', { value: { getGamepads: () => [pad] }, configurable: true });
const E = new Entrada({ addEventListener() {} }); E.activa = true; const giro = [30, 60, 144].map((f) => { let g = 0; for (let i = 0; i < f; i++) g += E.leer(1 / f).cx; return g; }); ok('la palanca gira igual con cualquier fluidez', Math.max(...giro) - Math.min(...giro) < .01, giro.map((g) => g.toFixed(2)).join(' '));
pad.buttons[6].value = 1; const r = E.leer(D); ok('apuntar con el mando no hace retroceder', r.ltPie && r.yPie > .9 && r.y < 0, `a pie ${r.yPie}, en auto ${r.y}`);
E.soltar(); pad.buttons[6].value = 0; pad.buttons[0].value = pad.buttons[1].value = 1; const r1 = E.leer(D); pad.buttons[0].value = pad.buttons[1].value = 0; E.leer(D); pad.buttons[0].value = pad.buttons[1].value = 1; const r2 = E.leer(D); ok('el boton que cierra un menu no actua en el juego', !r1.mano && !r1.pul.size && r2.mano && r2.pul.has('KeyZ'));
{ const v = { x: 40, y: 0, z: 0, rumbo: 0, M: { largo: 4.4 }, r: .9 }, x = -1500, z = 2075, y = S.relieve(x, z), J = juego(), p = persona(x, y, z); v.x = x; v.z = z - 20; J.sube = { v, t: 0 }; anda(J, p, { y: 0 }, 60); v.z = z - 60; anda(J, p, { y: 0 }, 60); ok('si el auto se va, deja de seguirlo', J.sube === null); }
console.log(fallos ? `\n${fallos} FALLOS` : '\nTodo bien'); process.exit(fallos ? 1 : 0);
