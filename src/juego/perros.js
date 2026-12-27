// Perros callejeros: pasean por las veredas, olfatean, descansan, esquivan los autos y siguen un rato a quien los acaricia. El dibujo esta en mundo/canes.js
const TOPE = 3, LEJOS = 120, norm = (a) => Math.atan2(Math.sin(a), Math.cos(a)), azar = (a, b) => a + Math.random() * (b - a), q = {};
export const PELAJES = 6;

export class Perros {
  constructor(J) { this.J = J; this.l = []; this.t = 0; this.tl = 12; }
  _nuevo(f) {
    const { grafo: G, suelo: S, gente } = this.J, as = G.cercanas(f.x, f.z, 90).filter((a) => a.len > 20 && !/trunk|busway|primary/.test(a.c)); if (!as.length) return;
    const a = as[Math.floor(Math.random() * as.length)], sd = Math.random() < .5 ? 1 : -1, s = Math.random() * a.len, lat = azar(.6, 1.3); if (G.anden(a, s, sd, 2)) return; G.punto(a, s, sd, a.w / 2 + lat, q); const d = Math.hypot(q.x - f.x, q.z - f.z);
    if (d < 24 || d > 100 || Math.abs(S.relieve(q.x, q.z) - q.y) > .4 || S.chocaMuros(q.x, q.z, .35, q.y + .3) || (!this.inicio && gente.fig.seVe({ x: q.x, y: q.y, z: q.z }))) return;
    this.l.push({ x: q.x, y: q.y + .15, z: q.z, rumbo: Math.atan2(q.dx, -q.dz), e: a, s, sd, lat, est: 'pasea', t: azar(4, 14), v: 0, vq: azar(1.1, 1.8), fase: azar(0, 6), amp: 0, cola: .15, sienta: 0, huele: 0, cabeza: 0, pelo: Math.floor(Math.random() * PELAJES), talla: azar(.86, 1.12), corre: 0 });
  }
  /** Calle por la que seguira. Si dobla hacia su lado, gira antes del cruce para no salir de la vereda. */
  _siguiente(o) {
    const G = this.J.grafo, n = o.sd > 0 ? o.e.b : o.e.a, l = G.sal[n].filter(([e]) => G.A[e].len > 14 && !/trunk|primary/.test(G.A[e].c)), [i, d] = l.length ? l[Math.floor(Math.random() * l.length)] : [o.e.id, -o.sd], e = G.A[i]; G.punto(o.e, o.e.len - .1, o.sd, 0, q); const ux = q.dx, uz = q.dz; G.punto(e, .1, d, 0, q); const giro = ux * q.dz - uz * q.dx;
    return giro > .35 ? { e, d, antes: Math.min(o.e.len * .4, (e.w / 2 + o.lat) / giro), s: Math.min(e.len * .4, (o.e.w / 2 + o.lat) / giro) } : { e, d, antes: .5, s: .5 };
  }
  /** Perro que se deja acariciar desde donde esta p, o null. */
  cerca(p) { if ((p.v || 0) > 2.6) return null; let m = null, md = 1.9; for (const o of this.l) { const d = Math.hypot(o.x - p.x, o.z - p.z); if (d < md && o.est !== 'huye' && o.est !== 'mimo' && Math.abs(o.y - p.y) < 1) { md = d; m = o; } } return m; }
  acaricia(o) { o.est = 'mimo'; o.t = 2.8; }
  /** Un ruido fuerte lo hace salir corriendo. */
  asusta(x, z, r) { for (const o of this.l) if (Math.hypot(o.x - x, o.z - z) < r) this._huye(o, Math.atan2(o.x - x, -(o.z - z)), 2.2); }
  _huye(o, rumbo, t) { o.est = 'huye'; o.t = t; o.dir = rumbo; }
  /** Vuelve a la vereda mas cercana y sigue con lo suyo. */
  _vuelve(o) { const k = this.J.grafo.proyecta(o.x, o.z, 60, o.y); if (k) { o.e = k.a; o.sd = k.lat > 0 ? 1 : -1; o.s = o.sd > 0 ? k.s : k.a.len - k.s; o.sig = null; } o.est = 'pasea'; o.t = azar(6, 16); }

  actualizar(dt, f, autos = []) {
    const J = this.J, S = J.suelo; this.t -= dt; if (this.t <= 0) { this.t = .5; for (let i = 0, n = this.inicio ? 20 : 2; i < n && this.l.length < TOPE; i++) this._nuevo(f); this.l = this.l.filter((o) => Math.hypot(o.x - f.x, o.z - f.z) < LEJOS); }
    this.tl -= dt; if (this.tl <= 0) { this.tl = azar(14, 45); const o = this.l[Math.floor(Math.random() * this.l.length)]; if (o && o.est !== 'huye') { J.son.ladrido(Math.hypot(o.x - f.x, o.z - f.z), o.talla); o.ladra = .5; } }
    for (const o of this.l) {
      const pie = J.modo === 'pie' && !J.viaje ? J.pie : null, dx = pie ? pie.x - o.x : 0, dz = pie ? pie.z - o.z : 0, dp = pie ? Math.hypot(dx, dz) : 1e9; let meta = 0, a = o.rumbo, sienta = 0, huele = 0, cola = .15, giro = 7; o.t -= dt;
      if (o.est === 'pasea') {
        const G = J.grafo; meta = o.vq; o.s += o.v * dt; if (!o.sig) o.sig = this._siguiente(o); if (o.s > o.e.len - o.sig.antes) { const g = o.sig; o.e = g.e; o.sd = g.d; o.s = g.s; o.sig = null; }
        const an = G.anden(o.e, o.s, o.sd, 1); if (an) { o.sd = -o.sd; o.s = o.e.len - o.s; o.sig = null; } G.punto(o.e, o.s, o.sd, o.e.w / 2 + o.lat, q); const x = q.x + q.dx * .5 - o.x, z = q.z + q.dz * .5 - o.z, D = Math.hypot(x, z); a = Math.atan2(x, -z); if (D > 1.6) { o.s -= o.v * dt; meta = Math.max(meta, 2.6); }
        if (o.t <= 0 && D < 1.6 && o.s > 8 && o.s < o.e.len - 8) {   // descansa a media cuadra, no en la esquina
          o.est = Math.random() < .6 ? 'huele' : 'sentado'; o.t = o.est === 'huele' ? azar(2, 4.5) : azar(6, 15); }
      } else if (o.est === 'huele') { huele = 1; cola = .3; if (o.t <= 0) { o.est = 'pasea'; o.t = azar(7, 20); } }
      else if (o.est === 'sentado') { sienta = 1; if (o.t <= 0) { o.est = 'pasea'; o.t = azar(9, 24); } }
      else if (o.est === 'mimo') { cola = 1; sienta = o.t < 2.2 ? 1 : 0; if (pie) { a = Math.atan2(dx, -dz); if (pie.v < .4) { pie.cae = Math.max(pie.cae || 0, .9); pie.rumbo += norm(a + Math.PI - pie.rumbo) * Math.min(1, dt * 6); } } if (o.t <= 0) { o.est = 'sigue'; o.t = 70; o.para = 0; } }
      else if (o.est === 'sigue') { cola = .65; if (!pie || o.t <= 0 || dp > 45) this._vuelve(o); else { a = Math.atan2(dx, -dz); meta = dp > 1.9 ? Math.min(6.6, .8 + (dp - 1.6) * 1.7) : 0; o.para = meta || pie.v > .3 ? 0 : (o.para || 0) + dt; sienta = o.para > 2.5 ? 1 : 0; } }
      else if (o.est === 'huye') { meta = 6.4; a = o.dir; giro = 13; cola = 0; if (o.t <= 0) this._vuelve(o); }
      // si un auto viene hacia el, salta a un lado
      for (const v of autos) {
        if (v.vel < 1.5 || Math.abs(v.y - o.y) > 2) continue; const ux = v.vx / v.vel, uz = v.vz / v.vel, rx = o.x - v.x, rz = o.z - v.z, ad = rx * ux + rz * uz, la = -rx * uz + rz * ux; if (ad < -v.M.largo / 2 - .4 || ad > 6 + v.vel * .75 || Math.abs(la) > v.r + 1) continue; const g = la < 0 ? -1 : 1; if (o.est !== 'huye' || o.t < .3) this._huye(o, Math.atan2(-uz * g, -ux * g), .8);
        if (Math.abs(ad) < v.M.largo / 2 + .35 && Math.abs(la) < v.r + .3) { const m = (v.r + .3 - Math.abs(la)) * g; o.x -= uz * m; o.z += ux * m; }   // nunca lo atropellan
      }
      if (sienta && o.v > .3) meta = 0; o.v += (meta - o.v) * Math.min(1, dt * (o.est === 'huye' ? 9 : 5)); if (o.v < .03) o.v = 0; o.rumbo += norm(a - o.rumbo) * Math.min(1, dt * giro);
      o.x += Math.sin(o.rumbo) * o.v * dt; o.z -= Math.cos(o.rumbo) * o.v * dt; const h = S.chocaMuros(o.x, o.z, .3, o.y + .3); if (h) { o.x += h.nx * h.prof; o.z += h.nz * h.prof; if (o.est === 'huye') o.dir += dt * 5; } o.y += (S.en(o.x, o.z, o.y + .4).y - o.y) * Math.min(1, dt * 14);
      // postura
      const mira = dp < 7 && o.est !== 'huye' && !huele ? norm(Math.atan2(dx, -dz) - o.rumbo) : 0; if (dp < 5 && pie && pie.v < 2.6) cola = Math.max(cola, .45); const k = (n, w, r) => { o[n] += (w - o[n]) * Math.min(1, dt * r); };
      k('corre', Math.max(0, Math.min(1, (o.v - 2.4) / 2.4)), 6); k('amp', Math.min(1, o.v / .7), 9); k('sienta', o.v < .4 ? sienta : 0, 4); k('huele', huele, 4); k('cola', cola, 4); k('cabeza', Math.abs(mira) < 1.6 ? Math.max(-.9, Math.min(.9, mira)) : 0, 4); o.ladra = Math.max(0, (o.ladra || 0) - dt); o.fase += o.v * dt * (8.6 - 3.4 * o.corre) / o.talla;
    }
  }
}
