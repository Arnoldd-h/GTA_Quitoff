// Partidas: tres ranuras en el navegador y copia del progreso en un archivo.
const TODO = ['quito.partida.v1', 'quito.explora.v1', 'quito.garaje.v1', 'quito.album.v1', 'quito.paseos.v1', 'quito.personaje.v1'], RANURA = (i) => `quito.ranura.${i}`, MARCA = 'quito-mundo-abierto';
const num = (v) => typeof v === 'number' && Math.abs(v) < 1e5, obj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
// forma minima de cada dato: un archivo ajeno o roto no debe dejar el juego sin arrancar
const FORMA = { 'quito.partida.v1': (p) => obj(p) && num(p.x) && num(p.z) && (p.hora == null || (p.hora >= 0 && p.hora <= 24)), 'quito.explora.v1': (e) => obj(e) && typeof e.v === 'string' && Array.isArray(e.b), 'quito.garaje.v1': obj, 'quito.album.v1': Array.isArray, 'quito.paseos.v1': Array.isArray, 'quito.personaje.v1': obj };
export class Partidas {
  constructor(J) { this.J = J; }
  _foto() { const J = this.J; J.guardar(); const d = {}; for (const k of TODO) { const v = localStorage.getItem(k); if (v !== null) d[k] = v; } return { juego: MARCA, version: 1, fecha: Date.now(), resumen: { barrio: J.barrio || '', pct: J.exp.pct(), barrios: J.exp.vistos.size, lugares: J.foto.vistos.size, autos: Object.keys(J.garaje.l).length, dinero: J.dinero, misiones: J.mis?.hechas.size || 0, activa: J.mis?.act?.m.titulo || null }, datos: d }; }
  _vale(p) { return !!p && p.juego === MARCA && p.version === 1 && obj(p.datos) && obj(p.resumen) && Object.entries(p.datos).every(([k, v]) => { if (!Object.hasOwn(FORMA, k) || typeof v !== 'string' || v.length > 2e5) return false; try { return FORMA[k](JSON.parse(v)); } catch { return false; } }) && 'quito.partida.v1' in p.datos; }
  lista() { return [1, 2, 3].map((i) => { try { const p = JSON.parse(localStorage.getItem(RANURA(i))); return this._vale(p) ? p : null; } catch { return null; } }); }
  guarda(i) { localStorage.setItem(RANURA(i), JSON.stringify(this._foto())); }
  /** Pone los datos de una partida y recarga el juego. Si no caben, deja todo como estaba. */
  _pon(p) {
    const J = this.J, antes = TODO.map((k) => [k, localStorage.getItem(k)]), pon = (k, v) => (v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v));
    try { for (const k of TODO) pon(k, p.datos[k]); } catch { for (const k of TODO) localStorage.removeItem(k); for (const [k, v] of antes) pon(k, v); throw new Error('No hay espacio en el navegador. Tu partida sigue como estaba.'); }
    J.guardar = J.exp.guardar = () => {}; location.reload();
  }
  carga(i) { const p = this.lista()[i - 1]; if (p) this._pon(p); }
  exporta() { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(this._foto())], { type: 'application/json' })); a.download = `quito-partida-${new Date().toISOString().slice(0, 10)}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
  async importa(archivo) { if (archivo.size > 2e6) throw new Error('El archivo es demasiado grande para ser una partida'); let p = null; try { p = JSON.parse(await archivo.text()); } catch { /* no es JSON */ } if (!this._vale(p)) throw new Error('Ese archivo no es una partida de este juego'); return () => this._pon(p); }
}
