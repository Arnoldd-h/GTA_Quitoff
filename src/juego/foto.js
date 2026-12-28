// Modo foto: camara libre con el juego detenido, hora y clima a eleccion, y album guardado en el navegador.
import * as THREE from 'three';
import { FICHAS_LUGAR } from './lugares.js';
import { U } from '../mundo/ciudad.js';
const CLAVE = 'quito.album.v1', TOPE = 60, lim = (v, a, b) => Math.max(a, Math.min(b, v));
const FILTROS = [['', 'Sin filtro'], ['sepia(.55) contrast(1.05) saturate(.9)', 'Postal antigua'], ['grayscale(1) contrast(1.15)', 'Blanco y negro'], ['saturate(1.35) contrast(1.06)', 'Colores vivos'], ['saturate(.85) hue-rotate(-8deg) brightness(1.04)', 'Frío de páramo']];
const CLIMAS = [['', 'El de ahora'], ['despejado', 'Despejado'], ['nublado', 'Nublado'], ['llovizna', 'Llovizna'], ['lluvia', 'Lluvia'], ['tormenta', 'Tormenta'], ['niebla', 'Niebla']];

export class Foto {
  constructor(J, { tiempo, medir }) {
    this.J = J; this.tiempo = tiempo; this.medir = medir; this.vistos = new Set(); try { for (const k of JSON.parse(localStorage.getItem(CLAVE)) || []) if (k in FICHAS_LUGAR) this.vistos.add(k); } catch { /* album nuevo */ }
    this.v = new THREE.Vector3(); const c = this.caja = document.createElement('div'); c.className = 'iu-foto'; c.hidden = true;
    const op = (l) => l.map(([v, n]) => `<option value="${v}">${n}</option>`).join('');
    c.innerHTML = `<div class="iu-foto-marco"></div><form class="iu-foto-panel iu-esmalte" aria-label="Modo foto"><label>Hora<input type="range" name="hora" min="0" max="23.9" step="0.1"></label><label>Clima<select name="clima">${op(CLIMAS)}</select></label><label>Zoom<input type="range" name="fov" min="14" max="95" step="1"></label><label>Inclinación<input type="range" name="giro" min="-30" max="30" step="1"></label><label>Filtro<select name="filtro">${op(FILTROS)}</select></label><button type="button" data-a="foto">Tomar foto</button><button type="button" data-a="sale">Salir</button><p>Arrastra para mirar. W A S D para moverte, Q y E para bajar y subir. Intro toma la foto.</p></form>`;
    J.ui.raiz.append(c); this.f = c.querySelector('form'); this.f.addEventListener('submit', (e) => { e.preventDefault(); this.dispara(); }); this.f.addEventListener('input', () => this._lee()); this.f.addEventListener('click', (e) => { const a = e.target.dataset.a; if (a === 'foto') this.dispara(); else if (a === 'sale') this.sale(); });
    // las teclas que usa el panel no mueven la camara; y las letras mueven la camara, no la lista desplegada
    this.f.addEventListener('keydown', (e) => { const q = e.target.tagName; if (/^(Arrow|Home|End|Page|Tab|Space)/.test(e.code) || (e.code === 'Enter' && q !== 'INPUT')) e.stopPropagation(); else if (q === 'SELECT' && /^Key/.test(e.code)) e.preventDefault(); });
  }
  entra() {
    const J = this.J, C = J.C; if (J.estadoJuego !== 'juego') return; J.estadoJuego = 'foto'; J.bocina = false; J.son.bocina(false); J.entrada.soltar(); J.entrada.libre = true; J.ui.hud.ver(false); this.caja.classList.remove('iu-destello'); this.caja.hidden = false; const e = new THREE.Euler().setFromQuaternion(C.quaternion, 'YXZ');
    this.p = C.position.clone(); this.r = -e.y; this.i = e.x; this.giro = 0; this.fov = C.fov; this.antes = { fijo: J.estados.manual ? J.estados.estadoActual().id : null, hora: J.cielo.hora, modo: J.clima.modo, mojado: U.mojado.value, cielo: ['lluvia', 'nubes', 'niebla', 'granizo', 'viento'].map((k) => [k, J.cielo[k]]) }; const f = this.f.elements; f.hora.value = J.cielo.hora; f.clima.value = ''; f.fov.value = C.fov; f.giro.value = 0; if (J.pie) J.pie.pegado = false; this._lee();
  }
  _lee() { const J = this.J, f = this.f.elements, h = +f.hora.value, m = f.clima.value || this.antes.modo; this.fov = +f.fov.value; this.giro = +f.giro.value * Math.PI / 180; if (Math.abs(h - J.cielo.hora) > .04 || m !== J.clima.modo) { J.estados.poner('auto'); J.cielo.hora = h; J.clima.modo = m; this.tiempo(0, true); } J.R.domElement.style.filter = f.filtro.value; }
  sale() { const J = this.J, a = this.antes; if (J.estadoJuego !== 'foto') return; J.cielo.hora = a.hora; J.clima.modo = a.modo; if (a.fijo) J.estados.poner(a.fijo); this.tiempo(0, true); for (const [k, v] of a.cielo) J.cielo[k] = v; U.mojado.value = a.mojado; J.ui.devolver(); J.R.domElement.style.filter = ''; this.caja.hidden = true; J.entrada.libre = false; J.entrada.soltar(); J.C.fov = J.cam.fov; J.C.updateProjectionMatrix(); J.ui.hud.ver(true); J.estadoJuego = 'juego'; J.t = performance.now(); J.R.domElement.focus(); J.entrada.captura(); }
  actualizar(dt, e) {
    const J = this.J, C = J.C, P = e.pul; if (P.has('Escape') || P.has('KeyP')) return this.sale(); if (P.has('Enter') || P.has('NumpadEnter')) this.dispara(); const k = this.fov / 62; this.r += e.cx * k; this.i = lim(this.i - e.cy * k, -1.5, 1.5); if (e.zoom) { this.fov = lim(this.fov * (1 + e.zoom * .08), 14, 95); this.f.elements.fov.value = this.fov; }
    const v = (e.correr ? 26 : 7) * dt, s = Math.sin(this.r), c = -Math.cos(this.r), h = J.entrada.k, y = e.yPie ?? e.y, q = this.p, x0 = q.x, z0 = q.z; q.x += (s * y - c * e.x) * v; q.z += (c * y + s * e.x) * v; q.y += Math.sin(this.i) * y * v + ((h.has('KeyE') ? 1 : 0) - (h.has('KeyQ') ? 1 : 0)) * v;
    const f = J.foco(), D = Math.hypot(q.x - f.x, q.z - f.z); if (D > 260) { q.x = x0; q.z = z0; } const h1 = J.suelo.chocaMuros(q.x, q.z, .3, q.y - .4); if (h1) { const h0 = J.suelo.chocaMuros(x0, z0, .3, q.y - .4); if (!h0 || h1.prof > h0.prof) { q.x = x0; q.z = z0; } } q.y = lim(q.y, J.suelo.en(q.x, q.z, q.y + .5).y + .25, J.suelo.relieve(q.x, q.z) + 180);
    C.position.copy(q); C.rotation.set(this.i, -this.r, this.giro, 'YXZ'); if (Math.abs(C.fov - this.fov) > .01) { C.fov = this.fov; C.updateProjectionMatrix(); }
  }
  /** Lugar modelado que se ve bien en la foto, o null. */
  lugar() {
    const J = this.J, C = J.C; C.updateMatrixWorld(); let m = null, mp = 0; for (const t of J.hitos.l) {
      const y = J.suelo.relieve(t.h.x, t.h.z) + t.alto * .5, d = Math.hypot(t.h.x - C.position.x, t.h.z - C.position.z), v = this.v.set(t.h.x, y, t.h.z).project(C); if (v.z > 1 || Math.abs(v.x) > .85 || Math.abs(v.y) > 1.15) continue;
      const tam = Math.max(t.alto, (t.radio || 10) * .8) / Math.max(1, d) / (2 * Math.tan(C.fov * Math.PI / 360)); if (tam < .12) continue; if (d > Math.max(1600, J.ciudad.radio) || !this._ve(t, d)) continue; const p = tam * (1 - Math.abs(v.x) * .5); if (p > mp) { mp = p; m = t.h; }
    } return m;
  }
  /** Mira si alguna de nueve partes del lugar queda a la vista, sin casas ni lomas por delante. */
  _ve(t, d) {
    const S = this.J.suelo, p = this.J.C.position, R = t.radio || 10, y0 = S.relieve(t.h.x, t.h.z), n = Math.ceil(d / 1.5), fin = 1 - (R * 1.3 + 8) / d;
    for (const a of [.5, .75, .95]) for (const l of [0, -.5, .5]) {
      const X = t.h.x - (t.h.z - p.z) / d * l * R, Z = t.h.z + (t.h.x - p.x) / d * l * R, Y = y0 + t.alto * a; let ok = true;
      for (let i = 1; ok && i <= n && i / n < fin; i++) { const s = i / n, x = p.x + (X - p.x) * s, z = p.z + (Z - p.z) * s, y = p.y + (Y - p.y) * s; if (S.relieve(x, z) > y || S.chocaMuros(x, z, .05, y)) ok = false; }
      if (ok) return true;
    } return false;
  }
  async dispara() {
    if (this.ocupado || this.J.estadoJuego !== 'foto') return; this.ocupado = true; const J = this.J, R = J.R; try {
      const W = 1920, H = Math.round(W * innerHeight / innerWidth); R.setPixelRatio(1); R.setSize(W, H, false); if (J.post) J.post.medir(W, H, 1); J.pinta(); const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.filter = this.f.elements.filtro.value || 'none'; x.drawImage(R.domElement, 0, 0); const h = this.lugar(), titulo = h ? h.n : [J.calle, J.exp.en(J.C.position.x, J.C.position.z)?.n].filter(Boolean).join(', ') || 'Quito'; this.medir(); J.pinta(); this.caja.classList.remove('iu-destello'); void this.caja.offsetWidth; this.caja.classList.add('iu-destello'); J.son.puerta();
      const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', .9)), nuevo = h && !this.vistos.has(h.k); if (h) { this.vistos.add(h.k); try { localStorage.setItem(CLAVE, JSON.stringify([...this.vistos])); } catch { /* sin almacenamiento */ } }
      const r = blob ? await guarda({ fecha: Date.now(), lugar: h ? h.k : null, titulo, blob }).catch(() => null) : null, bien = r === null ? 'No se pudo guardar la foto en el navegador' : r ? `Foto guardada. El álbum está lleno (${TOPE}): se borró la más antigua` : 'Foto guardada en el álbum'; if (nuevo) J.ui.ficha(h.n, FICHAS_LUGAR[h.k], `Lugar ${this.vistos.size} de ${J.mapa.hitos.length}`, 9000); if (!nuevo || r !== false) J.ui.aviso(bien, r !== null);
    } finally { this.ocupado = false; }
  }
}
// ---------- album en IndexedDB
let bd = null;
const abre = () => bd || (bd = new Promise((ok, mal) => { const r = indexedDB.open('quito-fotos', 1); r.onupgradeneeded = () => r.result.createObjectStore('f', { keyPath: 'id', autoIncrement: true }); r.onsuccess = () => ok(r.result); r.onerror = () => { bd = null; mal(r.error); }; }));
const pide = async (modo, fn) => { const d = await abre(); return new Promise((ok, mal) => { const t = d.transaction('f', modo), r = fn(t.objectStore('f')); t.oncomplete = () => ok(r && r.result); t.onerror = t.onabort = () => mal(t.error); }); };
export const fotos = async () => ((await pide('readonly', (s) => s.getAll())) || []).reverse();
export const borra = (id) => pide('readwrite', (s) => s.delete(id));
/** Devuelve true si tuvo que borrar fotos antiguas para hacer sitio. */
async function guarda(f) { const l = (await fotos()).slice(TOPE - 1); await pide('readwrite', (s) => s.add(f)); for (const q of l) await borra(q.id); return l.length > 0; }
