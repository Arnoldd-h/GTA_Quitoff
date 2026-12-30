// Trafico: autos que siguen carriles, respetan semaforos y distancias; autos estacionados; policia en persecucion.
import { Vehiculo, colorAlAzar } from './vehiculo.js';
import { conducir } from './conduccionUrbana.js';
import { U } from '../mundo/ciudad.js';

const PESOS = [['sedan', 22], ['hatchback', 17], ['suv', 16], ['taxi', 17], ['camioneta', 12], ['moto', 7], ['camion', 4], ['patrullero', 2]];
const elige = (l) => { let s = 0; for (const q of l) s += q[1]; let r = Math.random() * s; for (const q of l) if ((r -= q[1]) <= 0) return q[0]; return l[0][0]; };
const q1 = {}, q2 = {}, norm = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export class Trafico {
  constructor(flota, grafo, suelo) { Object.assign(this, { flota, G: grafo, S: suelo }); this.autos = []; this.quietos = []; this.max = 26; this.maxQ = 26; this.t = 0; this.densidad = .7; this.pits = 0; this.usados = new Map(); }
  // En una calle estrecha de doble sentido no cabe una fila de autos junto
  // al bordillo. En un solo sentido se puede reservar el último carril.
  _estacionamiento(a) {
    if (a.len < 34 || a.w < 6 || /trunk|primary|busway/.test(a.c)) return 0;
    if (a.w / 2 - 1.05 - this.G.carril(a, a.car - 1) >= 1.95) return 1;
    return a.ow && a.car > 1 ? 2 : 0;
  }
  _carriles(a) { return a.car - (this._estacionamiento(a) === 2 ? 1 : 0); }
  _nuevo(jx, jz, cam, lejosMin, lejosMax) {
    const as = this.G.cercanas(jx, jz, lejosMax).filter((a) => a.len > 22 && !(a.p[1] > 1e8)); if (!as.length) return; const pes = { trunk: 6, primary: 6, secondary: 5, tertiary: 3.5, residential: 1, unclassified: 1, living_street: .3, busway: 0 };
    for (let k = 0; k < 14; k++) {
      const a = as[Math.floor(Math.random() * as.length)]; if (Math.random() * 6 > (pes[a.c] ?? .6)) continue; const dir = a.ow || Math.random() < .5 ? 1 : -1, c = Math.floor(Math.random() * this._carriles(a)), s = 5 + Math.random() * (a.len - 10); this.G.punto(a, s, dir, this.G.carril(a, c), q1); const d = Math.hypot(q1.x - jx, q1.z - jz); if (d < lejosMin || d > lejosMax) continue;
      if (d < 140 && cam) { const fx = -Math.sin(cam.r), fz = -Math.cos(cam.r); if (((q1.x - cam.x) * fx + (q1.z - cam.z) * fz) / d > .35) continue; }
      if (this.flota.l.some((v) => Math.hypot(v.x - q1.x, v.z - q1.z) < 13)) continue; let t = elige(PESOS); if (/primary|secondary|trunk/.test(a.c) && Math.random() < .12) t = 'bus'; if (!this.flota.m[t]) t = 'sedan';
      const v = this.flota.crear(t, q1.x, q1.y, q1.z, Math.atan2(q1.dx, -q1.dz), t === 'taxi' ? 0xffffff : colorAlAzar()); Object.assign(v, { ia: 'via', e: a, sd: dir, s, c, v0: .8 + Math.random() * .25, esp: 0, sig: null, cur: null }); v.v = Math.min(a.v * .6, 7); v.vx = Math.sin(v.rumbo) * v.v; v.vz = -Math.cos(v.rumbo) * v.v; this.autos.push(v); return v;
    }
  }
  _estaciona(jx, jz) {
    const as = this.G.cercanas(jx, jz, 170); for (const a of as) { if (!this._estacionamiento(a)) continue; const n = Math.floor((a.len - 24) / 9); for (let i = 0; i < n; i++) { const k = a.id * 64 + i; if (this.usados.has(k)) continue; const h = Math.abs(Math.sin(k * 12.9898) * 43758.5453) % 1; if (h > .2 * this.densidad + .04) continue; if (this.quietos.length >= this.maxQ) return; const s = 13 + i * 9; if (this.G.anden(a, s, 1, 3)) continue; this.G.punto(a, s, 1, a.w / 2 - 1.05, q1); const d = Math.hypot(q1.x - jx, q1.z - jz); if (d > 165 || d < 45 || Math.abs(q1.y - this.S.relieve(q1.x, q1.z)) > .3) continue; if (this.flota.l.some((v) => Math.hypot(v.x - q1.x, v.z - q1.z) < 6)) continue; const ts = ['sedan', 'hatchback', 'suv', 'camioneta', 'sedan', 'taxi', 'moto', 'deportivo']; const t = ts[Math.floor(h * 97777) % (h * 1e4 % 1 < .06 ? 8 : 6)]; const v = this.flota.crear(t, q1.x, q1.y, q1.z, Math.atan2(q1.dx, -q1.dz)); v.ia = 'quieto'; v.k = k; v.duerme = false; this.usados.set(k, 1); this.quietos.push(v); } }
  }
  soltar(v) { this.autos = this.autos.filter((q) => q !== v); this.quietos = this.quietos.filter((q) => q !== v); v.ia = null; }
  _siguiente(v) { const n = v.sd > 0 ? v.e.b : v.e.a, o = this.G.sal[n].filter(([e, d]) => !(e === v.e.id && d === -v.sd) && this.G.A[e].len > 3); if (!o.length) return null; this.G.punto(v.e, v.e.len, v.sd, 0, q1); const ang = o.map(([e, d]) => { this.G.punto(this.G.A[e], 0, d, 0, q2); return norm(Math.atan2(q2.dx, -q2.dz) - Math.atan2(q1.dx, -q1.dz)); }), w = o.map(([e, d], i) => { const a = this.G.A[e], g = Math.abs(ang[i]); return (g > 2.4 ? .02 : g < .5 ? 5 : 1.4) * (/primary|secondary|trunk/.test(a.c) ? 2.4 : a.c === 'tertiary' ? 1.6 : .7) * (v.F.masa > 4 && a.w < 7 ? .05 : 1) * (this.G.sal[d > 0 ? a.b : a.a].some(([k, z]) => k !== e || z === d) ? 1 : .02); }); let s = w.reduce((x, y) => x + y, 0) * Math.random(), i = 0; while (i < w.length - 1 && (s -= w[i]) > 0) i++; const a = this.G.A[o[i][0]], ultimo = this._carriles(a) - 1; return { a, d: o[i][1], c: ang[i] > .5 ? ultimo : ang[i] < -.5 ? 0 : Math.min(v.c, ultimo), g: ang[i] }; }
  _via(v, dt, jug, gente) {
    const e = v.e;
    if (v.sig == null) v.sig = this._siguiente(v) || 0;
    const dob = v.sig ? Math.abs(v.sig.g) : 3;
    const ra = Math.min(e.len * .45, dob > .5 ? 7 + e.w * .25 : 4);
    const a = conducir(this, v, dt, jug, gente, dob, ra, U.tiempo.value, U.mojado.value);
    let ox, oz; if (v.cur) { const k = v.cur; k.u += v.v * dt / k.L; const u = Math.min(1, k.u), w = 1 - u; ox = w * w * k.p[0] + 2 * w * u * k.p[2] + u * u * k.p[4]; oz = w * w * k.p[1] + 2 * w * u * k.p[3] + u * u * k.p[5]; const tx = w * (k.p[2] - k.p[0]) + u * (k.p[4] - k.p[2]), tz = w * (k.p[3] - k.p[1]) + u * (k.p[5] - k.p[3]); v._r = Math.atan2(tx, -tz); v._y = k.y0 + (k.y1 - k.y0) * u; if (u >= 1) { v.e = v.sig.a; v.sd = v.sig.d; v.c = v.sig.c; v.s = k.s1; v.sig = null; v.cur = null; } } else {
      v.s += v.v * dt; if (v.sig && v.v > 0 && v.s >= e.len - ra) { const n = v.sig, rb = Math.min(n.a.len * .45, dob > .5 ? 7 + n.a.w * .25 : 4), A = this.G.punto(e, v.s, v.sd, this.G.carril(e, v.c), {}), B = this.G.punto(n.a, rb, n.d, this.G.carril(n.a, n.c), {}); const de = A.dx * B.dz - A.dz * B.dx; let mx = (A.x + B.x) / 2, mz = (A.z + B.z) / 2; if (Math.abs(de) > .25) { const t = ((B.x - A.x) * B.dz - (B.z - A.z) * B.dx) / de; if (t > 0 && t < 40) { mx = A.x + A.dx * t; mz = A.z + A.dz * t; } } v.cur = { p: [A.x, A.z, mx, mz, B.x, B.z], L: Math.max(2, (Math.hypot(mx - A.x, mz - A.z) + Math.hypot(B.x - mx, B.z - mz) + Math.hypot(B.x - A.x, B.z - A.z)) / 2), u: 0, y0: A.y, y1: B.y, s1: rb }; ox = A.x; oz = A.z; v._r = Math.atan2(A.dx, -A.dz); v._y = A.y; } else { if (v.s >= e.len - 2 && !v.sig) { v.fin = 1; } this.G.punto(e, v.s, v.sd, this.G.carril(e, v.c), q1); ox = q1.x; oz = q1.z; v._r = Math.atan2(q1.dx, -q1.dz); v._y = q1.y; }
    }
    const k = v.mezcla > 0 ? (v.mezcla -= dt, .06) : 1; const nx = v.x + (ox - v.x) * k, nz = v.z + (oz - v.z) * k; v.x = nx; v.z = nz; const dr = norm(v._r - v.rumbo); v.dir = Math.max(-.5, Math.min(.5, dr * 1.6)); v.rumbo += dr * Math.min(1, dt * (3 + v.v * .7)); v.vx = Math.sin(v.rumbo) * v.v; v.vz = -Math.cos(v.rumbo) * v.v; v.vf = v.v; v.giro = 0;
    const b = v.M.batalla / 2, fx = Math.sin(v.rumbo), fz = -Math.cos(v.rumbo), h1 = this.S.en(v.x + fx * b, v.z + fz * b, v._y + .4).y, h2 = this.S.en(v.x - fx * b, v.z - fz * b, v._y + .4).y, w = v.M.via / 2, h3 = this.S.en(v.x - fz * w, v.z + fx * w, v._y + .4).y, h4 = this.S.en(v.x + fz * w, v.z - fx * w, v._y + .4).y; const q = Math.min(1, dt * 12); v.y += ((h1 + h2) / 2 - v.y) * (Math.abs((h1 + h2) / 2 - v.y) > 1 ? 1 : q); v.cab += (Math.atan2(h1 - h2, 2 * b) - v.cab) * q; v.alab += (Math.atan2(h4 - h3, 2 * w) - v.alab) * q; v.bx += (Math.max(-.05, Math.min(.05, a * .008)) - v.bx) * Math.min(1, dt * 5);
  }
  /** Conduccion con fisica completa hacia el jugador (policia). */
  _persigue(v, dt, O, meta) {
    v.tr = (v.tr || 0) - dt; const d = Math.hypot(meta.x - v.x, meta.z - v.z); if (v.tr <= 0) { v.tr = 1.6 + Math.random(); v.libre = d < 45 || (d < 90 && this.S.rayo(v.x, v.z, meta.x, meta.z, v.y + 1) > .97); v.ruta = v.libre ? null : this.G.ruta(v.x, v.z, meta.x, meta.z, v.y); v.ri = 0; }
    let tx = meta.x + (meta.vx || 0) * Math.min(1.2, d / 30), tz = meta.z + (meta.vz || 0) * Math.min(1.2, d / 30), cerr = 0; if (v.ruta) { const p = v.ruta.pts, ade = 7 + v.vel * .55; while (v.ri < p.length - 2 && Math.hypot(p[v.ri] - v.x, p[v.ri + 1] - v.z) < ade) v.ri += 2; tx = p[v.ri]; tz = p[v.ri + 1]; if (v.ri < p.length - 4) { const a1 = Math.atan2(tx - v.x, -(tz - v.z)), a2 = Math.atan2(p[v.ri + 2] - tx, -(p[v.ri + 3] - tz)); cerr = Math.abs(norm(a2 - a1)); } }
    const er = norm(Math.atan2(tx - v.x, -(tz - v.z)) - v.rumbo), ae = Math.abs(er), vm = Math.max(6, (ae > 1 ? 7 : ae > .4 ? 15 : 34) * (1 - Math.min(.6, cerr * .5))); if (v.atras > 0) { v.atras -= dt; v.gas = -1; v.volante = -Math.sign(er); } else { v.volante = Math.max(-1, Math.min(1, er * 2.1)); v.gas = meta.quieto && d < 9 ? (v.vf > 1 ? -1 : 0) : v.vf < vm ? 1 : v.vf > vm + 5 ? -1 : 0; if (v.vel < 1 && v.gas > 0) { v.ata = (v.ata || 0) + dt; if (v.ata > 1.4) { v.atras = 1.2; v.ata = 0; } } else v.ata = 0; } v.freno = meta.quieto && d < 8 ? 1 : 0; v.mano = false; v.paso(dt, this.S, U.mojado.value); v.chocar(this.S, O);
  }
  golpeado(v) { if (v.ia === 'via') { v.ia = 'golpe'; v.tg = 3.5 + Math.random() * 2; } else if (v.ia === 'quieto') v.duerme = false; }
  actualizar(dt, jug, foco, cam, O, gente, meta) {
    this.fx = foco.x; this.fz = foco.z; this.t -= dt; const mx = Math.round(this.max * Math.min(1.7, this.densidad * (this.pulso ?? 1))); if (this.t <= 0) { this.t = .25; if (this.autos.length < mx) for (let i = 0; i < (this.autos.length < mx / 2 ? 4 : 1); i++) this._nuevo(foco.x, foco.z, cam, this.inicio ? 25 : 70, 270); this._estaciona(foco.x, foco.z); }
    for (const l of [this.autos, this.quietos]) for (let i = l.length; i--;) { const v = l[i], d = Math.hypot(v.x - foco.x, v.z - foco.z); if (d > (v.ia === 'quieto' ? 200 : v.ia === 'policia' ? 420 : 310) || v.fin || (v.ia === 'golpe' && d > 130)) { l.splice(i, 1); if (v.k !== undefined) this.usados.delete(v.k); this.flota.quitar(v); } }
    for (const v of this.autos) {
      if (v.ia === 'via') this._via(v, dt, jug, gente); else if (v.ia === 'policia') this._persigue(v, dt, O, meta); else if (v.ia === 'golpe') { v.gas = 0; v.freno = 1; v.volante = 0; v.paso(dt, this.S, U.mojado.value); v.chocar(this.S, O); v.tg -= dt; if (v.tg < 0 && v.vel < 1 && v.danio < 55 && !v.abandonado) { const p = this.G.proyecta(v.x, v.z, 12, v.y); if (p && p.a.len > 12) { const a = Math.atan2(p.dx, -p.dz), al = Math.abs(norm(a - v.rumbo)), d = al < 1.2 ? 1 : al > 1.94 && !p.a.ow ? -1 : 0; if (d) { v.ia = 'via'; v.e = p.a; v.sd = d; v.s = Math.min(p.a.len - 3, d > 0 ? p.s : p.a.len - p.s); v.c = Math.min(v.c || 0, this._carriles(p.a) - 1); v.sig = null; v.cur = null; v.v = v.acelVia = v.esp = v.ciego = 0; v.mezcla = 1.6; } } } }
    }
    for (const v of this.quietos) { if (v.duerme && v.vel < .05) continue; v.gas = 0; v.freno = 1; v.volante = 0; v.paso(dt, this.S, 0); v.chocar(this.S, O); if (v.vel < .03) { v.vx = v.vz = v.giro = 0; v.duerme = true; } }
  }
}
