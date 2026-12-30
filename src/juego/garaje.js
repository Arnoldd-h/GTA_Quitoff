// Garaje: los vehiculos que has manejado quedan guardados con su color y se pueden sacar cuando quieras.
import { FICHAS } from './vehiculo.js';
const CLAVE = 'quito.garaje.v1'; export const TIPOS = Object.keys(FICHAS).filter((k) => k !== 'trole'), SIN_COLOR = /taxi|patrullero|bus|trole/;
export const COLORES = [0xe9eaec, 0x9da2a8, 0x17191c, 0x8c1c20, 0x1d3a66, 0x24443a, 0xc2571c, 0xd9a326, 0x5a2d62];
export class Garaje {
  constructor(J) { this.J = J; this.l = {}; try { const g = JSON.parse(localStorage.getItem(CLAVE)) || {}; for (const k of TIPOS) if (Number.isFinite(g[k])) this.l[k] = g[k]; } catch { /* vacio */ } }
  _guarda() { try { localStorage.setItem(CLAVE, JSON.stringify(this.l)); } catch { /* sin almacenamiento */ } }
  /** Anota el vehiculo que se acaba de manejar. Devuelve true si es nuevo. */
  anota(v) { if (!v || v.tipo in this.l || !TIPOS.includes(v.tipo)) return false; this.l[v.tipo] = v.color; this._guarda(); return true; }
  pinta(tipo, color) { if (!(tipo in this.l) || SIN_COLOR.test(tipo)) return; this.l[tipo] = color; this._guarda(); const J = this.J, v = J.auto; if (v && v.tipo === tipo) { v.color = color; if (v.g) { J.flota.G.remove(v.g); v.g = null; } } else if (J.ultimo && J.ultimo.tipo === tipo) J.ultimo.color = color; }
  _cambia(tipo, v) { const J = this.J, n = J.flota.crear(tipo, v.x, v.y + .1, v.z, v.rumbo, this.l[tipo]); if (v.tipo === tipo) n.danio = v.danio; J.flota.quitar(v); J.auto = n; J.cam.ya = undefined; return n; }
  /** Los turnos incluyen el vehículo. Queda disponible para recuperarlo desde el garaje. */
  trabajo(tipo) {
    const J = this.J;
    const v = this._cambia(tipo, J.auto);
    v.danio = 0;
    this.anota(v);
    J.reaparecer();
  }
  /** Cambia el vehiculo actual por uno del garaje; a pie, lo deja en la calle mas cercana contigo dentro. */
  saca(tipo) { const J = this.J; if (!(tipo in this.l)) return 'Todavía no lo tienes'; if (J.mis.nivel) return 'Primero despista a la policía'; if (J.viaje) J.trole.baja(true); if (J.modo !== 'auto') J.reaparecer(); this._cambia(tipo, J.auto); J.reaparecer(); return null; }
}
