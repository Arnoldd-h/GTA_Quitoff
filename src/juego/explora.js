// Exploracion libre de toda la ciudad: calles recorridas, barrios conocidos y viaje a cualquier barrio.
const CLAVE = 'quito.explora.v1';
export class Explora {
  constructor(J) {
    this.J = J; this.B = J.mapa.barrios.map((b, i) => { const p = b.p, c = [1e9, 1e9, -1e9, -1e9]; for (let k = 0; k < p.length; k += 2) { c[0] = Math.min(c[0], p[k]); c[1] = Math.min(c[1], p[k + 1]); c[2] = Math.max(c[2], p[k]); c[3] = Math.max(c[3], p[k + 1]); } return { i, n: b.n, x: b.x, z: b.z, p, c, total: 0, hecho: 0, calles: [] }; });
    const L = J.mapa.limites, A = J.grafo.A, o = {}; this.v = new Uint8Array(A.length); this.trazo = new Path2D(); this.total = 0; this.hecho = 0; this.t = 0; this.act = null; this.dud = 0; this.vistos = new Set(); this.juntos = new Set(); this.dichos = new Set(); this.firma = Math.round(A.reduce((s, a) => s + a.len, 0));
    // solo cuentan las calles a las que se puede llegar desde el centro y volver
    const N = J.grafo.sal.length, ent = Array.from({ length: N }, () => []), sal = J.grafo.sal, fin = (id, d) => (d > 0 ? A[id].b : A[id].a), llena = (red) => { const u = new Uint8Array(N), c = J.grafo.proyecta(-1500, 2075, 300), l = [c.a.a]; u[c.a.a] = 1; while (l.length) for (const q of red(l.pop())) if (!u[q]) { u[q] = 1; l.push(q); } return u; };
    sal.forEach((l, n) => l.forEach(([id, d]) => ent[fin(id, d)].push(n))); const ida = llena((n) => sal[n].map(([id, d]) => fin(id, d))), vuelta = llena((n) => ent[n]), une = (n) => ida[n] && vuelta[n];
    for (const a of A) { J.grafo.punto(a, a.len / 2, 1, 0, o); a.bar = null; if (a.c === 'service' || !une(a.a) || !une(a.b) || o.x < L[0] || o.x > L[2] || o.z < L[1] || o.z > L[3]) continue; const b = this.en(o.x, o.z); if (!b) continue; a.bar = b; b.total += a.len; b.calles.push(a); this.total += a.len; }
    this.B = this.B.filter((b) => b.total > 250); this._leer();
  }
  /** Barrio de un punto: el poligono mas pequeno que lo contiene o, si no hay, el barrio mas cercano. */
  en(x, z) {
    let m = null, md = 1500; for (const b of this.B) { const p = b.p; if (p.length) { const c = b.c; if (x >= c[0] && x <= c[2] && z >= c[1] && z <= c[3]) { let d = false; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) if ((p[i + 1] > z) !== (p[j + 1] > z) && x < (p[j] - p[i]) * (z - p[i + 1]) / (p[j + 1] - p[i + 1]) + p[i]) d = !d; if (d) return b; } let q = 1e9; for (let i = 0; i < p.length; i += 2) q = Math.min(q, Math.hypot(p[i] - x, p[i + 1] - z)); q += 120; if (q < md) { md = q; m = b; } } else { const q = Math.hypot(b.x - x, b.z - z); if (q < md) { md = q; m = b; } } } return m;
  }
  pct(b) { const s = b || this, q = s.total ? s.hecho / s.total * 100 : 0; return q > 0 && q < 1 ? 1 : Math.floor(q + .5); }
  _marca(a) { if (this.v[a.id] || !a.bar) return false; this.v[a.id] = 1; a.bar.hecho += a.len; this.hecho += a.len; const p = a.p; this.trazo.moveTo(p[0], p[2]); for (let i = 1; i < a.n; i++) this.trazo.lineTo(p[i * 3], p[i * 3 + 2]); return true; }
  /** Pone la guia hacia un barrio; sin argumento, hacia el barrio sin conocer mas cercano. */
  guia(b) {
    const J = this.J, f = J.foco(); if (!b) { if (!J.destino) this.dichos = new Set(); let m = 1e9; for (const q of this.B) { if (this.vistos.has(q.i) || q === this.act || this.dichos.has(q)) continue; const d = Math.hypot(q.x - f.x, q.z - f.z); if (d < m) { m = d; b = q; } } if (!b) { for (const q of this.B) if (q !== this.act && (!b || this.pct(q) < this.pct(b))) b = q; } this.dichos.add(b); } // con la guia puesta, otra N propone el siguiente
    const d = this.llegada(b); J.ui.irA(d, b.n); J.ui.mensaje(`Rumbo a ${b.n}`, { tipo: 'info', ms: 3500 }); return d;
  }
  /** Punto de la red vial donde se entra a un barrio: la calle suya mas cercana a su centro. */
  llegada(b) { if (b.ll) return b.ll; let m = 1e9; const o = {}; for (const a of b.calles) { if (a.len < 30) continue; this.J.grafo.punto(a, a.len / 2, 1, 0, o); const d = Math.hypot(o.x - b.x, o.z - b.z) + (a.enlace || a.c === 'trunk' ? 150 : 0) + (Math.abs(o.y - this.J.suelo.relieve(o.x, o.z)) > 1 ? 500 : 0); if (d < m) { m = d; b.ll = { x: o.x, z: o.z }; } } return b.ll || (b.ll = { x: b.x, z: b.z }); }
  actualizar(dt, f) {
    this.t -= dt; if (this.t > 0) return; this.t = .25; const J = this.J, p = J.grafo.proyecta(f.x, f.z, J.modo === 'pie' ? 16 : 11, f.y); const v = Math.hypot(f.vx || 0, f.vz || 0); if (p && v > .5 && Math.abs(f.vx * p.dx + f.vz * p.dz) > .85 * v) this._marca(p.a); // cruzar una calle no es recorrerla
    const b = this.en(f.x, f.z); if (b !== this.act) { this.dud = b === this.cand ? this.dud + 1 : 0; this.cand = b; if (this.dud > 5 || !this.act) { const ini = !this.act; this.act = b; this.dud = 0; if (b && !this.vistos.has(b.i)) { this.vistos.add(b.i); const s = `${this.vistos.size} de ${this.B.length}`; if (ini) J.ui.mensaje(`${b.n}, barrio ${s}`, { tipo: 'info', ms: 5000 }); else J.ui.titular(b.n, `Barrio ${s}`); } } } else this.dud = 0;
    for (const h of J.mapa.hitos) { const d = Math.hypot(h.x - f.x, h.z - f.z); if (d < 70 && !this.juntos.has(h.k)) { this.juntos.add(h.k); J.ui.mensaje(h.n, { tipo: 'exito', ms: 4500 }); } else if (d > 160) this.juntos.delete(h.k); }
  }
  guardar() { try { let s = ''; for (let i = 0; i < this.v.length; i += 8) { let q = 0; for (let k = 0; k < 8; k++) if (this.v[i + k]) q |= 1 << k; s += String.fromCharCode(q); } localStorage.setItem(CLAVE, JSON.stringify({ n: this.v.length, f: this.firma, v: btoa(s), b: [...this.vistos].map((i) => this.J.mapa.barrios[i].n) })); } catch { /* sin almacenamiento */ } }
  _leer() { try { const g = JSON.parse(localStorage.getItem(CLAVE)); if (!g || g.n !== this.v.length || (g.f ?? this.firma) !== this.firma) return; const s = atob(g.v), A = this.J.grafo.A; for (let i = 0; i < A.length; i++) if (s.charCodeAt(i >> 3) >> (i & 7) & 1) this._marca(A[i]); for (const b of this.B) if (g.b.includes(b.n)) this.vistos.add(b.i); } catch { /* partida nueva */ } }
  /** Datos para el menu. */
  lista() { const f = this.J.foco(); return { pct: this.pct(), km: this.hecho / 1000, kmTotal: this.total / 1000, conocidos: this.vistos.size, barrios: this.B.map((b) => ({ i: b.i, n: b.n, pct: this.pct(b), km: b.total / 1000, d: Math.hypot(b.x - f.x, b.z - f.z), aqui: b === this.act })).sort((a, b) => a.d - b.d) }; }
}
