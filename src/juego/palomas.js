// Palomas de las plazas: bandadas que picotean, levantan vuelo si algo las asusta y se acercan a quien descansa en una banca. El dibujo esta en mundo/aves.js
const PLAZA = 7, BANDADAS = 3, LEJOS = 125, azar = (a, b) => a + Math.random() * (b - a);

export class Palomas {
  constructor(J) { this.J = J; this.b = []; this.l = []; this.t = 0; this.quieto = 0; }
  _suelo(x, z, y) { return this.J.suelo.en(x, z, (y ?? this.J.suelo.relieve(x, z)) + .8).y; }
  /** Hay sitio para una bandada: piedra de plaza alrededor, sin muros. */
  _cabe(x, z, r = 3.4) { const S = this.J.suelo; for (const [a, c] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) if (S.clase(x + a, z + c) !== PLAZA) return false; return !S.chocaMuros(x, z, r, S.relieve(x, z) + .4); }
  _nueva(f) {
    const a = azar(0, 6.283), d = azar(26, 88), x = f.x + Math.sin(a) * d, z = f.z + Math.cos(a) * d; if (!this._cabe(x, z) || this.b.some((q) => Math.hypot(q.x - x, q.z - z) < 24)) return;
    const y = this._suelo(x, z); if (!this.inicio && d < 60 && this.J.gente.fig.seVe({ x, y, z })) return;   // no aparecen a la vista
    const b = { x, z, r: 3.2, calma: 0 }; this.b.push(b); for (let i = 0, n = 7 + Math.floor(Math.random() * 6); i < n; i++) { const g = azar(0, 6.283), e = Math.sqrt(Math.random()) * b.r, p = { b, x: x + Math.sin(g) * e, y: 0, z: z + Math.cos(g) * e, rumbo: azar(0, 6.283), pica: 0, abre: 0, fase: azar(0, 6), v: 0, t: azar(0, 2), come: Math.random() < .6, tx: 0, tz: 0, vuela: null, tono: Math.floor(Math.random() * 6) }; p.tx = p.x; p.tz = p.z; p.y = this._suelo(p.x, p.z); this.l.push(p); }
  }
  /** Toda la bandada levanta vuelo hacia (x,z); con fuera, se marcha. */
  _vuela(b, x, z, fuera) {
    const J = this.J, f = J.pie || J.auto || b; if (J.son) J.son.aleteo(Math.hypot(b.x - f.x, b.z - f.z)); b.calma = 3; b.x = x; b.z = z; const T = azar(4.2, 5.4), alto = azar(6, 10), lado = azar(-9, 9);
    for (const p of this.l) { if (p.b !== b) continue; const g = azar(0, 6.283), e = Math.sqrt(Math.random()) * b.r, x1 = x + Math.sin(g) * e, z1 = z + Math.cos(g) * e; p.come = false; p.vuela = { t: -azar(0, .32), T: T + azar(-.3, .7), x0: p.x, y0: p.y, z0: p.z, x1, z1, y1: fuera ? p.y + 26 : this._suelo(x1, z1), alto: fuera ? 4 : alto + azar(-1, 1), lado: lado + azar(-1.5, 1.5), fuera }; }
  }
  _espanta(b, x, z) {   // busca otro rincon de la plaza lejos de lo que asusto; si no hay, vuelve al mismo
    const S = this.J.suelo, y = S.relieve(b.x, b.z) + 5; for (let i = 0; i < 24; i++) { const a = azar(0, 6.283), d = azar(14, 46), nx = b.x + Math.sin(a) * d, nz = b.z + Math.cos(a) * d; if (Math.hypot(nx - x, nz - z) > 13 && this._cabe(nx, nz) && S.rayo(b.x, b.z, nx, nz, y) >= 1) return this._vuela(b, nx, nz); }
    this._vuela(b, b.x, b.z);
  }
  /** Un ruido fuerte en (x,z) espanta a las que esten a menos de r metros. */
  asusta(x, z, r) { for (const b of this.b) if (!this._volando(b) && Math.hypot(b.x - x, b.z - z) < r + b.r) this._espanta(b, x, z); }
  _volando(b) { return this.l.some((p) => p.b === b && p.vuela); }

  actualizar(dt, f, { autos = [], perros = [] } = {}) {
    const J = this.J, h = J.cielo.hora, buena = h > 6 && h < 18.6 && J.cielo.lluvia < .35; this.t -= dt;
    if (this.t <= 0) {
      this.t = .25; if (buena && this.b.length < BANDADAS) for (let i = 0, n = this.inicio ? 60 : 3; i < n && this.b.length < BANDADAS; i++) this._nueva(f);
      for (const b of [...this.b]) { if (Math.hypot(b.x - f.x, b.z - f.z) > LEJOS) { this._quita(b); continue; } if (!buena && !this._volando(b)) this._vuela(b, b.x + azar(-40, 40), b.z + azar(-40, 40), true); }
    }
    // a quien descansa un rato en una banca se le acercan a ver si cae algo
    this.quieto = J.asiento && J.asiento.t >= 1 ? this.quieto + dt : 0; if (this.quieto > 7 && buena) { const s = J.asiento.s, x = s.x + Math.sin(s.rumbo) * 2.3, z = s.z - Math.cos(s.rumbo) * 2.3; let m = null, md = 60; for (const b of this.b) { const d = Math.hypot(b.x - x, b.z - z); if (d < md) { md = d; m = b; } } this.quieto = 0; if (m && md > 1.5 && !this._volando(m) && !J.suelo.chocaMuros(x, z, 1, s.y + .4)) { m.r = 1.7; this._vuela(m, x, z); } }
    const v = f.M ? 0 : f.v || 0, radio = v > 4 ? 7 : v > 2.2 ? 4.5 : 0;
    for (const b of this.b) {
      b.calma -= dt; if (this._volando(b)) continue; const cuerpo = (x, z, r) => this.l.some((p) => p.b === b && Math.hypot(p.x - x, p.z - z) < r); if (radio && Math.hypot(b.x - f.x, b.z - f.z) < radio + b.r + 2 && cuerpo(f.x, f.z, radio)) { b.r = 3.2; this._espanta(b, f.x, f.z); continue; }
      const c = perros.find((q) => q.v > .8 && Math.hypot(b.x - q.x, b.z - q.z) < b.r + 3 && cuerpo(q.x, q.z, 2.4)); if (c) { b.r = 3.2; this._espanta(b, c.x, c.z); continue; }
      const a = autos.find((q) => q.vel > 2 && Math.hypot(b.x - q.x, b.z - q.z) < 5 + b.r + q.vel * .35); if (a) { b.r = 3.2; this._espanta(b, a.x, a.z); }
    }
    for (let i = this.l.length; i--;) { const p = this.l[i]; if (p.vuela) { if (this._aire(p, dt)) this.l.splice(i, 1); } else this._anda(p, dt, f, v); }
    this.b = this.b.filter((b) => this.l.some((p) => p.b === b));
  }
  _quita(b) { this.b = this.b.filter((q) => q !== b); this.l = this.l.filter((p) => p.b !== b); }
  /** Un tramo de vuelo en arco. Devuelve true si ya se fue del todo. */
  _aire(p, dt) {
    const q = p.vuela; q.t += dt; if (q.t < 0) return false; const k = Math.min(1, q.t / q.T), s = k * k * (3 - 2 * k), c = Math.sin(Math.PI * k), dx = q.x1 - q.x0, dz = q.z1 - q.z0, D = Math.hypot(dx, dz) || 1, x = q.x0 + dx * s - dz / D * c * q.lado, z = q.z0 + dz * s + dx / D * c * q.lado, vx = x - p.x, vz = z - p.z;
    if (Math.hypot(vx, vz) > .02 * dt) p.rumbo = Math.atan2(vx, -vz); p.x = x; p.z = z; p.y = q.y0 + (q.y1 - q.y0) * s + q.alto * Math.sin(Math.PI * Math.min(1, k ** .7)); p.pica = 0; p.abre = Math.min(1, q.t * 6, (q.T - q.t) * 5 + .05); p.fase += dt * (k < .35 ? 44 : 30);
    if (k < 1) return false; if (q.fuera) return true; p.vuela = null; p.abre = 0; p.tx = p.x; p.tz = p.z; p.y = q.y1; p.t = azar(.2, 1); return false;
  }
  _anda(p, dt, f, v) {
    const b = p.b, dx0 = p.x - f.x, dz0 = p.z - f.z, d0 = Math.hypot(dx0, dz0); if (v > .4 && d0 < 1.5 && d0 > .01) { p.tx = p.x + dx0 / d0 * 1.6; p.tz = p.z + dz0 / d0 * 1.6; p.come = false; p.t = .8; p.v = 1.3; }   // se aparta de quien pasa andando
    p.t -= dt; if (p.t <= 0) { p.come = !p.come; p.t = p.come ? azar(1, 3.4) : azar(.6, 2); if (!p.come) { const g = azar(0, 6.283), e = Math.sqrt(Math.random()) * b.r; p.tx = b.x + Math.sin(g) * e; p.tz = b.z + Math.cos(g) * e; p.v = azar(.25, .55); } }
    if (p.come) { p.fase += dt * 7; p.pica = Math.max(0, Math.sin(p.fase)) ** .6; return; } p.pica *= 1 - Math.min(1, dt * 9); const dx = p.tx - p.x, dz = p.tz - p.z, D = Math.hypot(dx, dz); if (D < .05) return; const r = Math.atan2(dx, -dz); p.rumbo += Math.atan2(Math.sin(r - p.rumbo), Math.cos(r - p.rumbo)) * Math.min(1, dt * 8); const m = Math.min(D, p.v * dt); p.x += dx / D * m; p.z += dz / D * m; p.y = this._suelo(p.x, p.z, p.y);
  }
}
