// Red vial dirigida: carriles, semaforos, busqueda de calles y rutas.
export class Grafo {
  constructor(j) {
    this.nom = j.nombres; const N = j.nodos.length / 2; this.nx = new Float32Array(N); this.nz = new Float32Array(N); for (let i = 0; i < N; i++) { this.nx[i] = j.nodos[i * 2]; this.nz[i] = j.nodos[i * 2 + 1]; }
    this.sal = Array.from({ length: N }, () => []); this.celdas = new Map();
    this.A = j.aristas.map((e, id) => {
      const n = e.p.length / 3, L = new Float32Array(n); let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9;
      for (let i = 0; i < n; i++) { const x = e.p[i * 3], z = e.p[i * 3 + 2]; if (x < minX) minX = x; if (x > maxX) maxX = x; if (z < minZ) minZ = z; if (z > maxZ) maxZ = z; if (i) L[i] = L[i - 1] + Math.hypot(x - e.p[i * 3 - 3], z - e.p[i * 3 - 1]); }
      const a = { id, a: e.a, b: e.b, nombre: this.nom[e.n], c: e.c.replace('_link', ''), enlace: e.c.endsWith('_link'), w: e.w, l: e.l, ow: e.ow, v: e.v / 3.6, p: e.p, L, len: L[n - 1], s: e.s || [], n, an: e.an || null, minX, maxX, minZ, maxZ }; a.car = a.ow ? Math.max(1, a.l) : Math.max(1, Math.floor(a.l / 2));
      this.sal[e.a].push([id, 1]); if (!a.ow) this.sal[e.b].push([id, -1]);
      for (let s = 0; s <= a.len + 60; s += 60) { const q = this.punto(a, Math.min(s, a.len), 1, 0, {}), k = Math.floor(q.x / 128) + ',' + Math.floor(q.z / 128); let l = this.celdas.get(k); if (!l) this.celdas.set(k, l = []); if (!l.includes(a)) l.push(a); } return a;
    });
  }
  /** Punto a distancia s (en el sentido dir) con desvio lateral a la derecha del avance. */
  punto(a, s, dir, lat, o) {
    let q = dir > 0 ? s : a.len - s; q = Math.max(0, Math.min(a.len, q)); let lo = 0, hi = a.n - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; a.L[m] <= q ? lo = m : hi = m; }
    const p = a.p, d = Math.max(1e-4, a.L[hi] - a.L[lo]), t = (q - a.L[lo]) / d, dx = (p[hi * 3] - p[lo * 3]) / d * dir, dz = (p[hi * 3 + 2] - p[lo * 3 + 2]) / d * dir; o.x = p[lo * 3] + (p[hi * 3] - p[lo * 3]) * t - dz * lat; o.y = p[lo * 3 + 1] + (p[hi * 3 + 1] - p[lo * 3 + 1]) * t; o.z = p[lo * 3 + 2] + (p[hi * 3 + 2] - p[lo * 3 + 2]) * t + dx * lat; o.dx = dx; o.dz = dz; return o;
  }
  /** Anden que ocupa la acera del lado `dir` a la distancia s (en ese sentido): [s0, s1, lado, desvio] o undefined. s0 y s1 van de a hacia b; desvio = distancia al eje para rodearlo, 0 si no hay paso */
  anden(a, s, dir, m = 0) { if (a.an) { const q = dir > 0 ? s : a.len - s; for (const k of a.an) if (k[2] === dir && q > k[0] - m && q < k[1] + m) return k; } }
  carril(a, k) { const W = a.w - .5; return a.ow ? -W / 2 + W * (k + .5) / a.car : W / 2 * (k + .5) / a.car; }
  cercanas(x, z, r) { const s = new Set(); for (let i = Math.floor((x - r) / 128); i <= Math.floor((x + r) / 128); i++) for (let j = Math.floor((z - r) / 128); j <= Math.floor((z + r) / 128); j++) for (const a of this.celdas.get(i + ',' + j) || []) s.add(a); return [...s]; }
  /** Arista mas cercana: {a, s, lat, d, x, y, z, dx, dz} con s y lat en el sentido a->b */
  proyecta(x, z, r = 60, y = null) {
    let m = null, md = r; for (const a of this.cercanas(x, z, r + 60)) { const p = a.p; for (let i = 0; i < a.n - 1; i++) { const ax = p[i * 3], az = p[i * 3 + 2], dx = p[i * 3 + 3] - ax, dz = p[i * 3 + 5] - az, l2 = dx * dx + dz * dz + 1e-6; let t = ((x - ax) * dx + (z - az) * dz) / l2; t = t < 0 ? 0 : t > 1 ? 1 : t; const qx = ax + dx * t, qz = az + dz * t; let d = Math.hypot(x - qx, z - qz); const yy = p[i * 3 + 1] + (p[i * 3 + 4] - p[i * 3 + 1]) * t; if (y !== null) d += Math.max(0, Math.abs(yy - y) - 2.5) * 4; if (d < md) { md = d; const l = Math.sqrt(l2); m = { a, s: a.L[i] + l * t, lat: (-(x - qx) * dz + (z - qz) * dx) / l, d, x: qx, y: yy, z: qz, dx: dx / l, dz: dz / l }; } } } return m;
  }
  /** A* por tiempo de viaje. Devuelve {pts:[x,z..], aristas:[[a,dir]..], len} o null */
  ruta(x0, z0, x1, z1, y0 = null) {
    const I = this.proyecta(x0, z0, 160, y0), F = this.proyecta(x1, z1, 260); if (!I || !F) return null; const g = new Map(), de = new Map(), h = (n) => Math.hypot(this.nx[n] - x1, this.nz[n] - z1) / 16, H = [], pon = (f, n) => { H.push([f, n]); let i = H.length - 1; while (i) { const q = (i - 1) >> 1; if (H[q][0] <= H[i][0]) break; [H[q], H[i]] = [H[i], H[q]]; i = q; } }, saca = () => { const r = H[0], u = H.pop(); if (H.length) { H[0] = u; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= H.length) break; if (c + 1 < H.length && H[c + 1][0] < H[c][0]) c++; if (H[i][0] <= H[c][0]) break; [H[c], H[i]] = [H[i], H[c]]; i = c; } } return r; };
    const ini = (n, c, d) => { if (!g.has(n) || c < g.get(n)) { g.set(n, c); de.set(n, [-1, I.a.id, d]); pon(c + h(n), n); } }; ini(I.a.b, (I.a.len - I.s) / I.a.v, 1); if (!I.a.ow) ini(I.a.a, I.s / I.a.v, -1); const meta = new Map([[F.a.a, 1]]); if (!F.a.ow) meta.set(F.a.b, -1); if (I.a === F.a && (F.s >= I.s || !I.a.ow)) return { pts: [x0, z0, F.x, F.z], aristas: [[I.a, F.s >= I.s ? 1 : -1]], len: Math.abs(F.s - I.s) };
    const hecho = new Set(); let fin = -1; while (H.length) { const [, n] = saca(); if (hecho.has(n)) continue; hecho.add(n); if (meta.has(n)) { fin = n; break; } for (const [e, d] of this.sal[n]) { const a = this.A[e], m = d > 0 ? a.b : a.a, c = g.get(n) + a.len / a.v + 1.5; if (c < (g.get(m) ?? 1e9)) { g.set(m, c); de.set(m, [n, e, d]); pon(c + h(m), m); } } } if (fin < 0) return null;
    const ar = []; let n = fin; while (n >= 0) { const [p, e, d] = de.get(n); ar.push([this.A[e], d]); n = p; } ar.reverse(); ar.push([F.a, meta.get(fin)]); const pts = [], o = {}; let len = 0; ar.forEach(([a, d], i) => { let s0 = 0, s1 = a.len; if (i === 0) s0 = d > 0 ? I.s : a.len - I.s; if (i === ar.length - 1) s1 = d > 0 ? F.s : a.len - F.s; for (let k = d > 0 ? 0 : a.n - 1; k >= 0 && k < a.n; k += d) { const q = d > 0 ? a.L[k] : a.len - a.L[k]; if (q >= s0 && q <= s1) pts.push(a.p[k * 3], a.p[k * 3 + 2]); } len += Math.max(0, s1 - s0); }); this.punto(F.a, F.s, 1, 0, o); pts.unshift(I.x, I.z); pts.push(o.x, o.z); return { pts, aristas: ar, len };
  }
}
