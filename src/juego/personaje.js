// El jugador a pie: trota por defecto, corre con Mayús, camina con Bloq Mayús, se agacha con Z y mira sobre el hombro con el boton derecho.
import { muelleA } from './conduccion.js';
import { andares } from '../mundo/figura.js';
const norm = (a) => Math.atan2(Math.sin(a), Math.cos(a)), lim = (v, a, b) => Math.max(a, Math.min(b, v));
export const PASO = { camina: 1.5, trota: 3.1, corre: 6.2, agachado: 1.3, apunta: 1.7 };

/** Un paso fijo de simulacion. J = juego, p = persona, e = Entrada.leer() */
export function andar(J, p, e, dt) {
  const S = J.suelo; let x = e.x, y = e.yPie ?? e.y; const g0 = p.giroV || (p.giroV = { v: 0 }), aire = p.salto > 0; p.apunta = !!(e.apunta || e.ltPie) && !J.sube;
  let a = J.cam.r + Math.atan2(x, y), L = Math.min(1, Math.hypot(x, y)), tope = p.agachado ? PASO.agachado : p.apunta ? PASO.apunta : e.correr ? PASO.corre : p.despacio ? PASO.camina : PASO.trota;
  if (J.sube) { // va solo hasta la puerta
    const v = J.sube.v, q = puerta(v, p), dx = q.x - p.x, dz = q.z - p.z, D = Math.hypot(dx, dz); J.sube.t += dt; if (L > .3 && J.sube.t > .25) J.sube = null; else if (D < .3) { J.sube.ya = true; L = 0; } else if (J.sube.t > 1.7) { if (D < 2.5) J.sube.ya = true; else J.sube = null; L = 0; } else { a = Math.atan2(dx, -dz); L = 1; tope = PASO.trota; }
  }
  // velocidad con inercia: arranca y frena en unos pasos, y afloja para dar la vuelta
  const ux = p.ux || 0, uz = p.uz || 0, ac = aire ? 2.5 : L > .1 ? 13 : 17; let mx = 0, mz = 0;
  if (L > .1) {
    const d = norm(a - p.rumbo); if (!p.apunta) p.rumbo = muelleA(p.rumbo, a, g0, aire ? .4 : .07 + p.v * .014, dt);
    const dir = p.apunta ? a : p.rumbo, k = p.apunta ? 1 : Math.max(.15, Math.cos(Math.min(1.5, Math.abs(d) * .8))), pend = (S.relieve(p.x + Math.sin(dir), p.z - Math.cos(dir)) - S.relieve(p.x, p.z)), v = tope * L * k * (1 - lim(pend, -.1, .5) * .8); mx = Math.sin(dir) * v; mz = -Math.cos(dir) * v;
  } else g0.v *= .8;
  if (p.apunta) p.rumbo = muelleA(p.rumbo, J.cam.r, g0, .09, dt);
  const ex = mx - ux, ez = mz - uz, E = Math.hypot(ex, ez), f = E > 0 ? Math.min(1, ac * dt / E) : 0; p.ux = ux + ex * f; p.uz = uz + ez * f; const x0 = p.x, z0 = p.z; p.x += p.ux * dt; p.z += p.uz * dt;
  for (const o of J.gente.l) {   // la gente se aparta un poco; la pared, que va despues, manda
    if (o === p || o.oculto || o.enTrole || o.est === 'cae' || Math.abs(o.y - p.y) > 1.2) continue; const dx = p.x - o.x, dz = p.z - o.z, d = Math.hypot(dx, dz); if (d > .55 || d < 1e-3) continue;
    const m = .55 - d; p.x += dx / d * m * .7; p.z += dz / d * m * .7; if (o.py === undefined) { o.x -= dx / d * m * .3; o.z -= dz / d * m * .3; }
  }
  for (let k = 0; k < 2; k++) { const h = S.chocaMuros(p.x, p.z, .32, p.y + .3); if (h) { p.x += h.nx * h.prof; p.z += h.nz * h.prof; } }
  J.obj.cerca(p.x, p.z, .3, (T, i, k, ox, oy, oz, q) => { const dx = p.x - ox, dz = p.z - oz, d = Math.hypot(dx, dz) || .01, m = q + .3 - d; if (m > 0 && oy - p.y < 1.6) { p.x += dx / d * m; p.z += dz / d * m; } });
  for (const v of J.flota.l) autos(J, p, v);
  const g = S.en(p.x, p.z, p.y + .5); if (g.tramo) { const q = Math.abs(g.lat) - (g.lim - .4), dh = S.relieve(p.x, p.z) - g.y; if (q > 0 && (dh > .6 || dh < -1.25)) { const m = Math.min(q, .12) * Math.sign(g.lat); p.x -= g.nx * m; p.z -= g.nz * m; } }   // baranda: empuja hacia dentro y deja resbalar
  const M = J.mapa.limites; p.x = lim(p.x, M[0] + 5, M[2] - 5); p.z = lim(p.z, M[1] + 5, M[3] - 5);
  // lo que de verdad se movio: contra una pared deja de dar zancadas
  const rx = (p.x - x0) / dt, rz = (p.z - z0) / dt, real = Math.min(Math.hypot(rx, rz), Math.hypot(p.ux, p.uz)); if (Math.hypot(rx, rz) < 12) { p.ux += (rx - p.ux) * .5; p.uz += (rz - p.uz) * .5; } p.v = real; p.vx = p.ux; p.vz = p.uz;
  // salto
  if (e.mano && !p.sv && !aire && !(p.descansa > 0)) { p.sv = 4.6; p.agachado = false; } p.descansa = Math.max(0, (p.descansa || 0) - dt);
  if (p.sv || p.salto > 0) { p.sv = (p.sv || 0) - 12.5 * dt; p.salto = Math.max(0, (p.salto || 0) + p.sv * dt); if (p.salto === 0) { p.sv = 0; p.descansa = .16; p.cae = .45; J.son.paso(); } }
  p.cae = Math.max(0, (p.cae || 0) - dt * 2.4); const ag = p.salto > 0 ? -Math.min(1, p.salto * 3) : Math.max(p.agachado ? 1 : 0, p.cae); p.agacha += (ag - p.agacha) * Math.min(1, dt * (p.salto > 0 ? 14 : 10));
  // postura
  const fr = p.ux * Math.sin(p.rumbo) - p.uz * Math.cos(p.rumbo); andares(p, dt, real, fr < -.2 ? -1 : 1); const mira = norm(J.cam.r - p.rumbo); p.cabeza += ((Math.abs(mira) < 1.9 ? lim(mira, -1.05, 1.05) * .8 : 0) - p.cabeza) * Math.min(1, dt * 7);
  const q = Math.floor(p.fase / Math.PI); if (q !== p.uf && p.v > .8 && !p.salto) { p.uf = q; J.son.paso(p.agachado ? .35 : p.v > 4 ? 1.25 : .8); }
}
function autos(J, p, v) {
  const rx = p.x - v.x, rz = p.z - v.z; if (rx * rx + rz * rz > 130 || Math.abs(v.y - p.y) > 2 || (p.salto || 0) > v.M.alto) return; const s = Math.sin(v.rumbo), c = Math.cos(v.rumbo), a = rx * s - rz * c, l = rx * c + rz * s, A = v.M.largo / 2 + .3, B = v.r + .3; if (Math.abs(a) >= A || Math.abs(l) >= B) return;
  if (v.vel > 4 && !(J.tGolpe > 0)) { J.vida -= v.vel * 3.2; J.tGolpe = 1; J.son.golpe(.7); J.cam.temblor = .4; }
  if (B - Math.abs(l) < A - Math.abs(a)) { const g = (B - Math.abs(l)) * Math.sign(l || 1); p.x += c * g; p.z += s * g; } else { const g = (A - Math.abs(a)) * Math.sign(a || 1); p.x += s * g; p.z -= c * g; }
}
/** Punto de la calle junto a la puerta mas cercana del auto. */
export function puerta(v, p) { const s = Math.sin(v.rumbo), c = Math.cos(v.rumbo), l = v.r + .42, lado = (p.x - v.x) * c + (p.z - v.z) * s > 0 ? 1 : -1, a = v.M.largo * .04; return { x: v.x + s * a + c * l * lado, z: v.z - c * a + s * l * lado, lado }; }
/** Lugar libre junto al auto para bajar: ni dentro de un muro, ni fuera del puente, ni encima de otro vehiculo. */
export function sitio(J, v) {
  const S = J.suelo, s = Math.sin(v.rumbo), c = Math.cos(v.rumbo), A = v.M.largo / 2 + .6, L = v.r + .55;
  for (const [a, l] of [[0, -L], [0, L], [-A, 0], [A, 0]]) {
    const x = v.x + s * a + c * l, z = v.z - c * a + s * l; if (S.chocaMuros(x, z, .32, v.y + .4)) continue; const g = S.en(x, z, v.y + .5); if (Math.abs(g.y - v.y) > .9) continue;
    if (g.tramo && Math.abs(g.lat) > g.lim - .4) { const d = S.relieve(x, z) - g.y; if (d > .6 || d < -1.25) continue; }
    if (J.flota.l.some((o) => { if (o === v || Math.abs(o.y - v.y) > 2) return false; const dx = x - o.x, dz = z - o.z, so = Math.sin(o.rumbo), co = Math.cos(o.rumbo); return Math.abs(dx * so - dz * co) < o.M.largo / 2 + .3 && Math.abs(dx * co + dz * so) < o.r + .3; })) continue;
    return { x, z };
  } return null;
}
