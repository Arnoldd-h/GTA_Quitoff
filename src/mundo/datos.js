// Carga de datos y fisica del suelo: relieve, desniveles (puentes, trincheras, tuneles), superficies y colisiones.
export const TAM = 256;
export const BASE = 'assets/';
const TIPOS = { i8: Int8Array, u8: Uint8Array, i16: Int16Array, u16: Uint16Array, i32: Int32Array, u32: Uint32Array, f32: Float32Array };

export async function binario(ruta) {
  const r = await fetch(BASE + ruta);
  if (!r.ok || (r.headers.get('content-type') || '').includes('html')) return null;
  let b = await r.arrayBuffer();
  const m = new Uint8Array(b, 0, 2);
  // algunos servidores ya entregan el gzip descomprimido
  if (m[0] === 0x1f && m[1] === 0x8b) b = await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const n = new DataView(b).getUint32(0, true), c = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), s = { extra: c.extra || {} };
  for (const k in c) if (k !== 'extra') { const [t, , o, l] = c[k]; s[k] = new TIPOS[t](b, 4 + n + o, l); }
  return s;
}
export const json = async (r) => (await fetch(BASE + r)).json();

const CELDA_D = 24, CELDA_M = 16, clave = (i, j) => (i + 2048) * 4096 + (j + 2048);

export class Suelo {
  async cargar() {
    const [r, d] = await Promise.all([binario('ciudad/relieve.bin'), json('ciudad/desniveles.json')]);
    Object.assign(this, r.extra); this.H = r.h;
    this.clases = new Map();  // superficies por tesela
    this.muros = new Map();   // aristas de edificios por celda de 16 m
    this.desniv = d; this.cajon = new Map();
    d.forEach((t, k) => {
      const p = t.p;
      for (let i = 0; i < p.length / 3 - 1; i++) {
        const x0 = Math.min(p[i * 3], p[i * 3 + 3]) - t.a, x1 = Math.max(p[i * 3], p[i * 3 + 3]) + t.a, z0 = Math.min(p[i * 3 + 2], p[i * 3 + 5]) - t.a, z1 = Math.max(p[i * 3 + 2], p[i * 3 + 5]) + t.a;
        for (let a = Math.floor(x0 / CELDA_D); a <= Math.floor(x1 / CELDA_D); a++) for (let b = Math.floor(z0 / CELDA_D); b <= Math.floor(z1 / CELDA_D); b++) {
          const c = clave(a, b); let l = this.cajon.get(c); if (!l) this.cajon.set(c, l = []); l.push(k, i);
        }
      }
    });
    return this;
  }
  /** Cota del suelo natural. Dentro de una calle modelada (ronda.js) manda su propio perfil, llano de lado a lado. */
  relieve(x, z) { const c = this.calle, y = this._relieve(x, z); return c && x > c.x0 && x < c.x1 && z > c.z0 && z < c.z1 ? c.altura(x, z, y) : y; }
  _relieve(x, z) {
    const u = (x - this.x0) / this.celda, v = (z - this.z0) / this.celda;
    const i = Math.min(Math.max(Math.floor(u), 0), this.nx - 2), j = Math.min(Math.max(Math.floor(v), 0), this.nz - 2), a = u - i, b = v - j, n = this.nx, H = this.H;
    const p = H[j * n + i], q = H[j * n + i + 1], r = H[(j + 1) * n + i], t = H[(j + 1) * n + i + 1];
    return a >= b ? p + (q - p) * a + (t - q) * b : p + (t - r) * a + (r - p) * b;
  }
  ponClases(ix, iz, c) { this.clases.set(ix + ',' + iz, c); this.cambios = (this.cambios || 0) + 1; }
  quitaClases(ix, iz) { this.clases.delete(ix + ',' + iz); this.cambios++; }
  // 0-2 calzada, 3 acera, 4 lote, 5 cesped, 6 tierra, 7 plaza, 9 cancha, 10 agua ; -1 sin datos
  clase(x, z) {
    const ix = Math.floor(x / TAM), iz = Math.floor(z / TAM);
    if (ix !== this._ix || iz !== this._iz || !this._c) { this._ix = ix; this._iz = iz; this._c = this.clases.get(ix + ',' + iz); }
    return this._c ? this._c[Math.floor(z - iz * TAM) * TAM + Math.floor(x - ix * TAM)] : -1;
  }
  /** Altura transitable mas alta que no quede mas de `sube` por encima de y. Devuelve this.r = {y, capa, tramo, lat, i} */
  en(x, z, y, sube = 1.3) {
    const r = this.r || (this.r = {}), c = this.clase(x, z); let yt = this.relieve(x, z); if (c > 2) yt += .15;
    r.y = -1e9; r.tramo = null; r.capa = c < 0 ? 6 : c; let corte = false, ut = null, ui = 0, uy = 0, ud = 0, us = 0, un = 0, um = 0;
    const l = this.cajon.get(clave(Math.floor(x / CELDA_D), Math.floor(z / CELDA_D)));
    if (l) for (let m = 0; m < l.length; m += 2) {
      const t = this.desniv[l[m]], i = l[m + 1], p = t.p, ax = p[i * 3], az = p[i * 3 + 2], dx = p[i * 3 + 3] - ax, dz = p[i * 3 + 5] - az, L2 = dx * dx + dz * dz;
      let s = ((x - ax) * dx + (z - az) * dz) / L2;
      if (s < -.12 || s > 1.12) {   // esquina de fuera de una union en angulo, que no cubre ninguno de los dos tramos: vale si lo demas que hay esta en otro nivel
        const j = s < 0 ? i : i + 1; if (j === 0 || j === p.length / 3 - 1) continue; const ex = x - p[j * 3], ez = z - p[j * 3 + 2], e = ex * ex + ez * ez, la = ex * -dz + ez * dx, w = la < 0 ? t.l : t.r, li = w ? w[j] : t.a, h = p[j * 3 + 1];
        if (e < li * li && h <= y + sube && (!ut || h > uy)) { ut = t; ui = i; uy = h; us = li; ud = Math.sqrt(e); un = ex / (ud || 1); um = ez / (ud || 1); } continue;
      }
      s = Math.min(1, Math.max(0, s));
      const L = Math.sqrt(L2), lat = ((x - ax) * -dz + (z - az) * dx) / L, w = lat < 0 ? t.l : t.r, lim = w ? w[i] + (w[i + 1] - w[i]) * s : t.a; if (Math.abs(lat) > lim) continue;
      const yy = p[i * 3 + 1] + (p[i * 3 + 4] - p[i * 3 + 1]) * s;
      if (t.k[i + 1] === 'z') corte = true;
      if (yy <= y + sube && yy > r.y) { r.y = yy; r.tramo = t; r.lat = lat; r.lim = lim; r.nx = -dz / L; r.nz = dx / L; r.i = i; r.tipo = t.k[i + 1]; r.capa = 0; }
    }
    if (ut && uy > r.y + 1.3 && !this._cubre(ut, l, x, z)) { r.y = uy; r.tramo = ut; r.lat = ud; r.lim = us; r.nx = un; r.nz = um; r.i = ui; r.tipo = ut.k[ui + 1]; r.capa = 0; if (r.tipo === 'z') corte = true; }   // el costado se mide desde el vertice
    if (!corte && yt <= y + sube && yt > r.y) { r.y = yt; r.tramo = null; r.capa = c < 0 ? 6 : c; }
    if (r.y < -1e8) { if (corte && l) { r.y = y; } else { r.y = yt; } r.tramo = null; }
    return r;
  }
  /** true si a ras de suelo hay una calle hundida o un puente bajo: ahi no puede crecer nada. */
  ocupa(x, z) { if (!this.cajon.has(clave(Math.floor(x / CELDA_D), Math.floor(z / CELDA_D)))) return false; const y = this.relieve(x, z), q = this.en(x, z, y + 3); return !!q.tramo && (q.tipo === 'z' || q.y > y - .5); }
  /** true si algun tramo de t pasa por el punto, a la altura que sea. */
  _cubre(t, l, x, z) {
    for (let m = 0; m < l.length; m += 2) {
      if (this.desniv[l[m]] !== t) continue; const i = l[m + 1], p = t.p, ax = p[i * 3], az = p[i * 3 + 2], dx = p[i * 3 + 3] - ax, dz = p[i * 3 + 5] - az, L2 = dx * dx + dz * dz; let s = ((x - ax) * dx + (z - az) * dz) / L2; if (s < -.12 || s > 1.12) continue;
      s = Math.min(1, Math.max(0, s)); const lat = ((x - ax) * -dz + (z - az) * dx) / Math.sqrt(L2), w = lat < 0 ? t.l : t.r; if (Math.abs(lat) <= (w ? w[i] + (w[i + 1] - w[i]) * s : t.a)) return true;
    }
    return false;
  }
  // --- edificios
  ponEdificios(ix, iz, cp, cn, cy) {
    const x0 = ix * TAM, z0 = iz * TAM, id = ix + ',' + iz, usadas = []; let o = 0;
    for (let e = 0; e < cn.length; e++) {
      const n = cn[e], P = new Float32Array(n * 2); for (let i = 0; i < n * 2; i += 2) { P[i] = x0 + cp[o + i] / 10; P[i + 1] = z0 + cp[o + i + 1] / 10; } o += n * 2;
      this._ponPoligono(P, cy[e * 2], cy[e * 2 + 1], id, usadas);
    }
    (this._usadas || (this._usadas = new Map())).set(id, usadas);
  }
  _ponPoligono(P, y0, y1, id, usadas) {
    let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (let i = 0; i < P.length; i += 2) { a = Math.min(a, P[i]); c = Math.max(c, P[i]); b = Math.min(b, P[i + 1]); d = Math.max(d, P[i + 1]); }
    const E = { P, y0, y1, id, a, b, c, d };
    for (let i = Math.floor(a / CELDA_M); i <= Math.floor(c / CELDA_M); i++) for (let j = Math.floor(b / CELDA_M); j <= Math.floor(d / CELDA_M); j++) {
      const k = clave(i, j); let l = this.muros.get(k); if (!l) this.muros.set(k, l = []); l.push(E); usadas.push(k);
    }
  }
  quitaEdificios(ix, iz) {
    const id = ix + ',' + iz, u = this._usadas && this._usadas.get(id); if (!u) return;
    for (const k of u) { const l = this.muros.get(k); if (!l) continue; const f = l.filter((e) => e.id !== id); f.length ? this.muros.set(k, f) : this.muros.delete(k); }
    this._usadas.delete(id);
  }
  /** Empuja un circulo fuera de los edificios. Devuelve null o {nx,nz,prof} acumulado. */
  chocaMuros(x, z, r, y) {
    let nx = 0, nz = 0, prof = 0; const vistos = [];
    for (let i = Math.floor((x - r) / CELDA_M); i <= Math.floor((x + r) / CELDA_M); i++) for (let j = Math.floor((z - r) / CELDA_M); j <= Math.floor((z + r) / CELDA_M); j++) {
      const l = this.muros.get(clave(i, j)); if (!l) continue;
      for (const e of l) {
        if (y > e.y1 - .3 || y + 1.5 < e.y0 || x < e.a - r || x > e.c + r || z < e.b - r || z > e.d + r || vistos.includes(e)) continue;
        vistos.push(e); const P = e.P, n = P.length; let md = 1e9, mx = 0, mz = 0, dentro = false;
        for (let k = 0, q = n - 2; k < n; q = k, k += 2) {
          const ax = P[q], az = P[q + 1], bx = P[k], bz = P[k + 1], dx = bx - ax, dz = bz - az; let s = ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz + 1e-9); s = s < 0 ? 0 : s > 1 ? 1 : s;
          const px = ax + dx * s - x, pz = az + dz * s - z, d = px * px + pz * pz; if (d < md) { md = d; mx = px; mz = pz; }
          if ((bz > z) !== (az > z) && x < (ax - bx) * (z - bz) / (az - bz) + bx) dentro = !dentro;
        }
        md = Math.sqrt(md); const p = dentro ? md + r : r - md; if (p <= 0 || md < 1e-5) continue;
        const s = dentro ? 1 : -1, ux = mx / md * s, uz = mz / md * s; if (p > prof) { prof = p; nx = ux; nz = uz; }
      }
    }
    return prof > 0 ? { nx, nz, prof } : null;
  }
  /** Cota de azotea si (x, z) cae dentro de la huella de un edificio cargado (para aterrizar el helicoptero en edificios). */
  techoEn(x, z) {
    let maxT = -1e9;
    const l = this.muros.get(clave(Math.floor(x / CELDA_M), Math.floor(z / CELDA_M)));
    if (!l) return maxT;
    for (const e of l) {
      if (x < e.a || x > e.c || z < e.b || z > e.d || e.y1 <= maxT) continue;
      const P = e.P, n = P.length; let dentro = false;
      for (let k = 0, q = n - 2; k < n; q = k, k += 2) {
        const ax = P[q], az = P[q + 1], bx = P[k], bz = P[k + 1];
        if ((bz > z) !== (az > z) && x < (ax - bx) * (z - bz) / (az - bz) + bx) dentro = !dentro;
      }
      if (dentro) maxT = e.y1;
    }
    return maxT;
  }
  /** true si hay un edificio entre dos puntos (para la camara y la vista de la policia). Devuelve fraccion libre 0..1 */
  rayo(x0, z0, x1, z1, y) {
    const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.ceil(L / .6));
    for (let i = 1; i <= n; i++) { const t = i / n; if (this.chocaMuros(x0 + (x1 - x0) * t, z0 + (z1 - z0) * t, .25, y)) return (i - 1) / n; }
    return 1;
  }
}
