// Bancas: el jugador se sienta con E y la gente las usa de dia. Un asiento es {id, x, y, z, rumbo, T, i}; y = el piso de la banca.
const TABLA = .465, CADERA = .92, MUSLO = .08, ALCANCE = 1.7, norm = (a) => Math.atan2(Math.sin(a), Math.cos(a));
/** Altura del origen de la persona para que la cadera quede sobre la tabla. */
const alto = (s) => s.y + TABLA + MUSLO - CADERA;

export class Bancas {
  constructor(J) { this.J = J; this.gente = new Map(); this.t = 0; }
  /** Los dos sitios de la banca i de una tesela. El frente mira hacia (sen r, cos r). */
  asientos(id, i) {
    const T = this.J.obj.tes.get(id), o = i * 5, r = T.p[o + 3], s = Math.sin(r), c = Math.cos(r);
    return [-.45, .45].map((l, k) => ({ id: `${id}:${i}:${k}`, x: T.p[o] + c * l - s * .04, y: T.p[o + 1], z: T.p[o + 2] - s * l - c * .04, rumbo: Math.atan2(s, -c), T, i }));
  }
  *_cerca(f, R) { const J = this.J; for (const [id, T] of J.obj.tes) for (let i = 0; i < T.n; i++) if (J.obj.tipos[T.t[i]].k === 'banca' && !T.roto[i] && Math.hypot(T.p[i * 5] - f.x, T.p[i * 5 + 2] - f.z) < R) yield* this.asientos(id, i); }
  /** Asiento libre mas cercano al alcance de p, o null. */
  libre(p) {
    let m = null, md = ALCANCE; for (const s of this._cerca(p, ALCANCE + 1)) { const d = Math.hypot(s.x - p.x, s.z - p.z); if (d < md && Math.abs(s.y - p.y) < 1 && !this.gente.has(s.id) && !(this.J.asiento && this.J.asiento.s.id === s.id)) { md = d; m = s; } } return m;
  }

  // ---------- el jugador
  sienta(s) { const p = this.J.pie; this.J.asiento = { s, t: 0, sale: false, x: p.x, z: p.z, r: p.rumbo }; p.agachado = false; p.ux = p.uz = 0; }
  /** Un paso fijo con el jugador sentado, sentandose o levantandose. */
  paso(dt, e) {
    const J = this.J, a = J.asiento, p = J.pie, s = a.s; if (!a.sale && a.t >= 1 && (Math.hypot(e.x, e.yPie ?? e.y) > .3 || e.mano) || s.T.roto[s.i]) this.levanta();
    a.t = Math.max(0, Math.min(1, a.t + (a.sale ? -1 : 1) * dt / .55)); const k = a.t * a.t * (3 - 2 * a.t); p.x = a.x + (s.x - a.x) * k; p.z = a.z + (s.z - a.z) * k; p.rumbo = a.r + norm(s.rumbo - a.r) * k; p.sienta = k; p.py = s.y + (alto(s) - s.y) * k; p.v = p.vx = p.vz = p.ux = p.uz = 0; p.amp = (p.amp || 0) * .85; p.corre = (p.corre || 0) * .85; p.inc = (p.inc || 0) * .85; p.agacha = (p.agacha || 0) * .85; p.apunta = false;
    const mira = norm(J.cam.r - p.rumbo); p.cabeza = (p.cabeza || 0) + ((Math.abs(mira) < 1.9 ? Math.max(-1.05, Math.min(1.05, mira)) * .8 : 0) - (p.cabeza || 0)) * Math.min(1, dt * 7); if (a.sale && a.t <= 0) this.suelta();
  }
  /** Se levanta hacia el frente o, si no cabe, hacia un lado. */
  levanta() {
    const a = this.J.asiento; if (!a || a.sale) return; const s = a.s, S = this.J.suelo; a.sale = true; a.r = s.rumbo;
    for (const g of [0, 1.2, -1.2, 2.2, -2.2]) { const x = s.x + Math.sin(s.rumbo + g) * .75, z = s.z - Math.cos(s.rumbo + g) * .75; if (S.chocaMuros(x, z, .32, s.y + .4)) continue; a.x = x; a.z = z; return; }
  }
  suelta() { const p = this.J.pie; this.J.asiento = null; if (p) { p.sienta = 0; p.py = undefined; } }

  // ---------- la gente
  /** Reparte gente por las bancas cercanas segun la hora; con lluvia o de noche se levanta. */
  actualizar(dt, f) {
    this.t -= dt; if (this.t > 0) return; this.t = .9; const J = this.J, G = J.gente, h = J.cielo.hora, buena = h > 7 && h < 19.5 && J.cielo.lluvia < .15;
    for (const [id, p] of this.gente) {
      const s = p.banca; if (!G.l.includes(p)) { this.gente.delete(id); continue; } const d = Math.hypot(p.x - f.x, p.z - f.z); if (s && s.T.roto[s.i]) p.est = 'huye'; else if (!buena && d < 105 && G.fig.seVe(p)) { p.est = 'huye'; p.t = .2; }   // a la vista, se levanta y se va andando
      if (p.est !== 'sentado' && p.est !== 'saluda' && p.est !== 'charla') { p.banca = null; p.py = undefined; p.t = p.t || 2; this.gente.delete(id); } else if (!buena || d > 105) { G.quitar(p); this.gente.delete(id); }
    }
    if (!buena || this.gente.size >= 12) return; const l = []; for (const s of this._cerca(f, 90)) if (!this.gente.has(s.id) && !(J.asiento && J.asiento.s.id === s.id) && azarFijo(s.id, Math.floor(h * 2)) < .42) l.push(s);
    const s = l[Math.floor(Math.random() * l.length)]; if (!s) return; const p = G.crear(s.x, alto(s), s.z, s.rumbo); if (Math.hypot(s.x - f.x, s.z - f.z) < 45 && !G.inicio && G.fig.seVe(p)) { G.quitar(p); return; }   // nadie aparece a la vista
    Object.assign(p, { est: 'sentado', banca: s, sienta: 1, py: alto(s) }); this.gente.set(s.id, p);
  }
}
/** Numero fijo de 0 a 1 para cada asiento y media hora: siempre los mismos ocupados. */
function azarFijo(id, h) { let n = 2166136261 ^ h; for (let i = 0; i < id.length; i++) n = Math.imul(n ^ id.charCodeAt(i), 16777619); n ^= n >>> 13; n = Math.imul(n, 0x5bd1e995); return ((n ^ n >>> 15) >>> 0) / 4294967296; }
