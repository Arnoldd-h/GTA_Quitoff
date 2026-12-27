// Linea del trolebus: unidades que recorren La Y - Recoleta por su carril, paran en cada anden y llevan pasajeros, el jugador incluido.
import { LINEA, PARADAS, LUCES, CEDE } from './trole-datos.js';
import { luzSemaforo } from '../mundo/objetos.js';
import { U } from '../mundo/ciudad.js';
const N = LINEA.length / 2, UNIDADES = 9, ESPERA = 9, CRUCERO = 10.5, CERCA = 250, LEJOS = 330, LARGO = 18.3, norm = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export class Trole {
  constructor(J) {
    this.J = J; this.S = new Float32Array(N + 1); for (let i = 0; i < N; i++) { const k = (i + 1) % N; this.S[i + 1] = this.S[i] + Math.hypot(LINEA[k * 2] - LINEA[i * 2], LINEA[k * 2 + 1] - LINEA[i * 2 + 1]); } this.L = this.S[N];
    this.par = PARADAS.map(([n, i, puerta, x, y, z, r, largo], k) => ({ k, n, d: this.S[i], puerta, x, y, z, r, largo, gente: [] })).sort((a, b) => a.d - b.d); this.par.forEach((p, i) => { p.i = i; });
    this.luces = LUCES.map(([i, g, f]) => ({ d: this.S[i], g, f })).sort((a, b) => a.d - b.d);
    this.cede = CEDE.map(([a, b, c, d]) => ({ t: [[this.S[a], this.S[b]], [this.S[c], this.S[d]]], s: 0, l: [] }));   // donde no caben dos que se cruzan: sentido que pasa y unidades con el turno
    // altura de la calzada a lo largo de la linea, siguiendola sin saltar entre un paso subterraneo y la calle de encima
    this.H = new Float32Array(N); const o = {}; let y = J.suelo.relieve(LINEA[0], LINEA[1]); for (let d = 0, k = 0; k < N; d += .75) { this.punto(d, o); y = J.suelo.en(o.x, o.z, y + 1.2).y; while (k < N && this.S[k] <= d) this.H[k++] = y; }
    this.u = Array.from({ length: UNIDADES }, (_, i) => { const d = this.L * i / UNIDADES; return { i, d, v: CRUCERO * .7, t: 0, sig: this._sig(d), veh: null }; }); this.tg = 0;
  }
  _sig(d) { for (const p of this.par) if (p.d > d + 1) return p.i; return 0; }
  _falta(a, b) { return ((b - a) % this.L + this.L) % this.L; }
  /** Metros libres hasta la cola del trole que va delante. */
  _delante(u) { let m = 1e9; for (const o of this.u) { if (o === u) continue; const d = this._falta(u.d, o.d); if (d < m && (d > .01 || o.i < u.i)) m = d; } return m - LARGO - 3; }
  /** Metros hasta donde debe esperar porque en el tramo estrecho que viene pasa otro trole en sentido contrario. El turno es del sentido que llega antes. */
  _turno(u, dp) {
    let m = 1e9; const en = (o, [a, b]) => { const p = this._falta(o.d, a); return this._falta(o.d, b) < p ? 0 : p; };   // 0 dentro; si no, lo que falta para entrar
    for (const z of this.cede) {
      if (z.l.length) z.l = z.l.filter((o) => this.u.includes(o) && en(o, z.t[z.s]) < 45); if (z.l.includes(u)) continue;
      for (let j = 0; j < 2; j++) { const d = en(u, z.t[j]); if (d > 45) continue; if (z.l.length && z.s !== j) m = Math.min(m, d); else if (d < u.v * u.v / 2 + 6 && d < dp + .5) { z.s = j; z.l.push(u); } }
    }
    return m;
  }
  /** La unidad sigue mas adelante, sin caer encima de otra. */
  _salta(u) { const L = this.L; u.d = (u.d + 900) % L; for (let k = 0; k < 40 && this.u.some((o) => o !== u && Math.min(this._falta(u.d, o.d), this._falta(o.d, u.d)) < 60); k++) u.d = (u.d + 80) % L; u.sig = this._sig(u.d); u.t = 0; }
  /** Punto de la linea a la distancia d, con la altura de la calzada. */
  punto(d, o) { d = ((d % this.L) + this.L) % this.L; let lo = 0, hi = N; while (hi - lo > 1) { const m = (lo + hi) >> 1; this.S[m] <= d ? lo = m : hi = m; } const k = (lo + 1) % N, t = (d - this.S[lo]) / (this.S[lo + 1] - this.S[lo]); o.x = LINEA[lo * 2] + (LINEA[k * 2] - LINEA[lo * 2]) * t; o.z = LINEA[lo * 2 + 1] + (LINEA[k * 2 + 1] - LINEA[lo * 2 + 1]) * t; o.y = this.H[lo] + (this.H[k] - this.H[lo]) * t; return o; }

  _monta(u, foco, cam) {
    const J = this.J, o = this.punto(u.d, {}), d = Math.hypot(o.x - foco.x, o.z - foco.z); const ya = this.inicio || J.espera > 0; if (d > CERCA || (d < 75 && !ya)) return; if (J.flota.l.some((v) => Math.hypot(v.x - o.x, v.z - o.z) < 16)) return;
    if (cam && d < 140 && !ya && ((o.x - cam.x) * -Math.sin(cam.r) + (o.z - cam.z) * -Math.cos(cam.r)) / d > .35) return; const v = u.veh = J.flota.crear('trole', o.x, 0, o.z, 0); v.ia = 'linea'; v.unidad = u; v.v = u.v; this._coloca(u, v, 0, true);
  }
  /** Ejes sobre la linea: el morro y la cola la siguen, asi entra bien en las curvas. */
  _coloca(u, v, dt, ya) {
    const S = this.J.suelo, b = v.M.batalla / 2, A = this.punto(u.d + b, this._a || (this._a = {})), B = this.punto(u.d - b, this._b || (this._b = {})), x = (A.x + B.x) / 2, z = (A.z + B.z) / 2, r = Math.atan2(A.x - B.x, -(A.z - B.z));
    if (ya) { v.y = (A.y + B.y) / 2; v.rumbo = r; }
    const ya1 = S.en(A.x, A.z, A.y + .3).y, yb = S.en(B.x, B.z, B.y + .3).y, q = ya ? 1 : Math.min(1, dt * 9), qy = ya ? 1 : Math.min(1, dt * 4.5); u.pend = Math.abs(ya1 - yb) / (2 * b); v.vx = Math.sin(r) * u.v; v.vz = -Math.cos(r) * u.v; v.x = x; v.z = z; v.dir = norm(r - v.rumbo) * 3 + (v.dir || 0) * .6; v.dir = Math.max(-.5, Math.min(.5, v.dir)); v.rumbo += norm(r - v.rumbo) * q; if (!ya) v.y += Math.tan(v.cab) * u.v * dt; v.y += ((ya1 + yb) / 2 - v.y) * qy; v.cab += (Math.max(-.24, Math.min(.24, Math.atan2(ya1 - yb, 2 * b))) - v.cab) * qy; v.vf = v.v = u.v; v.giro = 0;
  }
  _limite(u, v, jug, gente) {   // velocidad segun parada, semaforo, curva y lo que haya delante
    const J = this.J, p = this.par[u.sig], dp = this._falta(u.d, p.d); let lim = CRUCERO; const freno = (d, a = 1.1) => { lim = Math.min(lim, Math.sqrt(2 * a * Math.max(0, d)) + (d > .15 ? .22 : 0)); }; if (dp < 80) freno(dp); const td = this._delante(u), tu = this._turno(u, dp); if (td < 60) freno(td); if (tu < 60) freno(tu - 1);
    const a = this.punto(u.d + 9, {}), b = this.punto(u.d + 18, {}), c = this.punto(u.d + 27, {}), g = Math.abs(norm(Math.atan2(b.x - a.x, -(b.z - a.z)) - Math.atan2(c.x - b.x, -(c.z - b.z)))); lim = Math.min(lim, 11.5 / (1 + g * 4)); const g0 = Math.abs(norm(Math.atan2(a.x - v.x, -(a.z - v.z)) - v.rumbo)); lim = Math.min(lim, 10.5 / (1 + g0 * 3), 11.5 / (1 + (u.pend || 0) * 5));
    let rojo = false; for (const l of this.luces) { const d = this._falta(u.d + v.M.largo / 2, l.d); if (d > 45) continue; const q = luzSemaforo(U.tiempo.value, l.g, l.f); if (q === 0 || (q === 1 && d > u.v * u.v / 5 + 2)) { rojo = true; freno(d - 1.3, 1.5); } } const libre = lim;   // lo que permiten parada, trole de delante y semaforo
    const s = Math.sin(v.rumbo), k = -Math.cos(v.rumbo), al = 9 + u.v * 2; let tope = 1e9, quien = null;
    // con otro trole manda la distancia por la linea: en una curva, dos que se cruzan se verian de frente y no saldrian nunca
    for (const o of J.flota.l) { if (o === v || o.ia === 'linea' || Math.abs(o.y - v.y) > 3) continue; const rx = o.x - v.x, rz = o.z - v.z; if (rx * rx + rz * rz > 1600) continue; const f = rx * s + rz * k, l = Math.abs(-rx * k + rz * s); if (f > 0 && f < al + o.rad + v.rad && l < o.r + v.r - .1 && !(o.ia === 'quieto' && l > o.r + v.r - .5)) { const h = f - o.rad - v.rad; if (h < tope) { tope = h; quien = o; } } }
    for (const o of gente) { if (o.enTrole || o.py !== undefined || o.est === 'cae') continue; const rx = o.x - v.x, rz = o.z - v.z; if (rx * rx + rz * rz > 900 || Math.abs(o.y - v.y) > 3) continue; const f = rx * s + rz * k, l = Math.abs(-rx * k + rz * s); if (f > 0 && f < al + v.rad && l < v.r + .35) { const h = f - v.rad - .8; if (h < tope) { tope = h; quien = o; } } }
    if (quien) freno(tope - 1.5, 2); u.pito = Math.max(0, (u.pito || 0) - J.dtTrole); u.emp = Math.max(0, (u.emp || 0) - J.dtTrole);
    if (quien && u.v < .3 && !rojo) { u.ata = (u.ata || 0) + J.dtTrole; if (u.ata > 4 && !u.pito) { u.pito = 6; J.trafico.alPitar && J.trafico.alPitar(v); } } else if (!u.emp) u.ata = 0;
    if (u.ata > 9 && quien && quien !== jug && quien.est !== 'jugador') { u.emp = 7; u.ata = 0; } if (u.emp && !rojo && quien && quien !== jug && quien.est !== 'jugador') lim = Math.max(lim, Math.min(1.4, libre));   // tras esperar, aparta despacio lo que quedo en su carril
    return lim;
  }
  actualizar(dt, foco, cam) {
    const J = this.J; J.dtTrole = dt;
    for (const u of this.u) {
      let v = u.veh; if (v && (v.muerto || v.ia !== 'linea')) { u.veh = null; this._salta(u); v = null; }   // se lo llevaron o lo quito el trafico: sigue otro mas adelante
      if (u.t > 0) { u.t -= dt; u.v = 0; if (v) { v.frenando = true; this._embarque(u, v, this.par[u.sig], dt); } if (u.t <= 0) { u.sig = (u.sig + 1) % this.par.length; J.sonTrole && J.sonTrole(v, 'cierra'); } }
      else {
        const lim = v ? this._limite(u, v, J.auto, J.gente.l) : Math.min(CRUCERO * .8, Math.sqrt(2.2 * this._falta(u.d, this.par[u.sig].d)) + .3, Math.sqrt(2.2 * Math.max(0, Math.min(this._delante(u), this._turno(u, this._falta(u.d, this.par[u.sig].d)))))), a = Math.max(-3.2, Math.min(1.15, (lim - u.v) * 2.2)); u.v = Math.max(0, u.v + a * dt); if (v) { v.frenando = a < -.6; v.bx += (Math.max(-.02, Math.min(.02, a * .008)) - v.bx) * Math.min(1, dt * 3); }
        const dp = this._falta(u.d, this.par[u.sig].d); if (dp < .35 || dp > this.L - 6) { u.t = ESPERA; u.nuevo = true; u.v = 0; J.sonTrole && J.sonTrole(v, 'abre'); } else u.d = (u.d + Math.min(u.v * dt, dp)) % this.L;
      }
      if (v) { this._coloca(u, v, dt); if (Math.hypot(v.x - foco.x, v.z - foco.z) > LEJOS && !v.pasajero) { J.flota.quitar(v); u.veh = null; } } else this._monta(u, foco, cam);
    }
    this._andenes(dt, foco);
    const w = J.viaje; if (w) { const v = w.v; if (v.muerto || v.ia !== 'linea') this.baja(true); else if (w.pide && v.unidad.t > 0 && v.unidad.t < ESPERA - .8) this.baja(); }
  }
  // ---------- gente en los andenes
  _sitio(p, a, l, o) { const c = Math.cos(p.r), s = Math.sin(p.r); o.x = p.x + a * c + l * s; o.z = p.z - a * s + l * c; return o; }
  _andenes(dt, foco) {
    this.tg -= dt; if (this.tg > 0) return; this.tg = .6; const G = this.J.gente, q = {};
    for (const p of this.par) {
      const d = Math.hypot(p.x - foco.x, p.z - foco.z); p.gente = p.gente.filter((g) => { if (g.est === 'huye') g.py = undefined; return g.est !== 'huye' && G.l.includes(g); }); if (d > 125) { for (const g of p.gente) G.quitar(g); p.gente = []; continue; }
      const n = Math.round((p.largo > 15 ? 6 : 4) * Math.min(1.3, G.pulso)); if (d < 118 && p.gente.length < n && (Math.random() < .12 || this.inicio)) { const a = (Math.random() - .5) * (p.largo - 3); if (p.gente.some((g) => Math.abs(g.sa - a) < .7)) continue; this._sitio(p, a, -.1 + Math.random() * .45, q); const g = G.crear(q.x, p.y + .9, q.z, Math.atan2(Math.sin(p.r), -Math.cos(p.r)) + (Math.random() - .5) * 1.2); g.est = 'espera'; g.py = p.y + .9; g.sa = a; p.gente.push(g); }
    }
  }
  _embarque(u, v, p, dt) {
    if (!u.nuevo || u.t > ESPERA - 1.2) return; u.nuevo = false; if (u.t < 4) return; const G = this.J.gente, q = {}, pu = [-6.5, -1, 5.5];   // suben casi todos los que esperan y bajan unos pocos
    for (const g of p.gente) { if (Math.random() < .2) continue; const a = pu.reduce((m, k) => (Math.abs(k - g.sa) < Math.abs(m - g.sa) ? k : m), pu[0]); this._sitio(p, Math.max(-p.largo / 2 + .8, Math.min(p.largo / 2 - .8, a)), p.largo > 15 ? 2 : 1.6, q); g.est = 'va'; g.tx = q.x; g.tz = q.z; g.alLlegar = (o) => G.quitar(o); }
    if (Math.hypot(p.x - this.J.foco().x, p.z - this.J.foco().z) < 110) for (let i = 0, n = 1 + Math.floor(Math.random() * 3); i < n; i++) { const a = pu[i % 3] * p.largo / 20; this._sitio(p, a, 1.5, q); const g = G.crear(q.x, p.y + .9, q.z, 0); this._sitio(p, p.largo / 2 + .6, 0, q); g.est = 'va'; g.py = p.y + .9; g.tx = q.x; g.tz = q.z; g.alLlegar = (o) => { const e = this.J.grafo.proyecta(o.x, o.z, 30); o.py = undefined; if (e) { Object.assign(o, { e: e.a, sd: e.lat > 0 ? 1 : -1, lat: .8, est: 'camina', alLlegar: null }); o.s = o.sd > 0 ? e.s : e.a.len - e.s; } else o.est = 'quieto'; }; }
  }
  // ---------- el jugador
  /** Trole detenido con las puertas abiertas a mano, o anden cercano. */
  cerca(f) { let m = null, md = 9; for (const p of this.par) { const dx = f.x - p.x, dz = f.z - p.z, c = Math.cos(p.r), s = Math.sin(p.r), d = Math.hypot(Math.max(0, Math.abs(dx * c - dz * s) - p.largo / 2), dx * s + dz * c); if (d < md && Math.abs(f.y - p.y) < 3) { md = d; m = p; } } if (!m) return null; const u = this.u.find((q) => q.veh && q.t > .4 && this.par[q.sig] === m); return { p: m, u }; }
  falta(p) { let m = 1e9; for (const u of this.u) { const d = this._falta(u.d, p.d); let n = 0; for (let i = u.sig; this.par[i] !== p && n < 40; i = (i + 1) % this.par.length) n++; m = Math.min(m, d / 8.3 + n * (ESPERA + 3)); } return m; }
  sube(u) { const J = this.J, p = J.pie; if (J.modo === 'auto' || !p || J.viaje || !u.veh || u.t <= 0) return false; J.viaje = { v: u.veh, pide: false, desde: this.par[u.sig].n }; u.veh.pasajero = { lado: -this.par[u.sig].puerta }; p.enTrole = true; p.oculto = true; p.apunta = false; p.salto = p.sv = 0; p.fijo = true; J.cam.funde(); J.cam.des = u.veh.pasajero.lado > 0 ? -1.05 : 1.05; J.cam.i = .16; this.modo0 = J.cam.modo; J.cam.modo = 0; }
  /** Baja en la parada. `echa`: baja donde este, porque el trole ya no sigue o el jugador se va a otro sitio. */
  baja(echa) {
    const J = this.J, w = J.viaje, p = J.pie, u = w.v.unidad, e = this.par[u.sig], q = {}; J.viaje = null; w.v.pasajero = null; J.cam.modo = this.modo0 || 0; p.enTrole = p.oculto = false; p.py = undefined;
    if (echa) { const v = w.v, s = Math.sin(v.rumbo), c = Math.cos(v.rumbo), l = [v.r + .6, -v.r - .6].find((k) => !J.suelo.chocaMuros(v.x + c * k, v.z + s * k, .35, v.y + .4)) || 0; p.x = v.x + c * l; p.z = v.z + s * l; p.y = v.y + .1; p.rumbo = v.rumbo; } else { this._sitio(e, e.largo / 2 + (e.largo > 15 ? 6.6 : 2.6), 0, q); if (J.suelo.chocaMuros(q.x, q.z, .4, e.y + .5)) this._sitio(e, 0, -2.6, q); p.x = q.x; p.z = q.z; p.y = J.suelo.en(q.x, q.z, e.y + 1).y; p.rumbo = Math.atan2(Math.cos(e.r), Math.sin(e.r)); }
    p.ux = p.uz = p.v = 0; p.ant = null; J.cam.r = p.rumbo; J.cam.i = .16; J.cam.ya = undefined; J.cam.funde(); return e;
  }
  proxima(v) { return this.par[v.unidad.sig]; }
}
