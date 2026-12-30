// Ritmo de la ciudad: horas pico, madrugada, vendedores en los puestos y lo que se puede hacer con la tecla E.
import { puerta } from './personaje.js';
const TRAFICO = [[0, .25], [2, .12], [4.5, .16], [6, .7], [7.3, 1.35], [9, 1], [12, 1.08], [13.5, 1.15], [15.5, 1], [17.3, 1.35], [18.8, 1.35], [20, .9], [22, .5], [24, .25]];
const GENTE = [[0, .12], [3, .04], [5.5, .22], [7.3, 1.1], [10, .9], [12.5, 1.3], [15, 1], [17.5, 1.3], [19, 1], [21, .5], [23, .2], [24, .12]];
const curva = (l, h) => { let i = 0; while (i < l.length - 2 && l[i + 1][0] <= h) i++; const [a, b] = [l[i], l[i + 1]]; return a[1] + (b[1] - a[1]) * (h - a[0]) / (b[0] - a[0]); };
const MENU = ['Espumilla de guayaba', 'Empanada de viento', 'Mote con chicharrón', 'Colada morada', 'Choclo con queso', 'Humita', 'Morocho caliente', 'Higos con queso'];

export class Vida {
  constructor(J) { this.J = J; this.t = 0; this.ta = 0; this.puestos = new Map(); this.acc = null; }
  actualizar(dt, f) {
    const J = this.J, h = J.cielo.hora; J.trafico.pulso = curva(TRAFICO, h); J.gente.pulso = curva(GENTE, h); this.t -= dt; if (this.t <= 0) { this.t = 1.1; this._vendedores(f, h); }
    this.ta -= dt; if (this.ta <= 0) { this.ta = .15; this.acc = this._accion(f); }
  }
  /** Un vendedor detras de cada puesto de comida cercano, de 6:30 a 21:00. */
  _vendedores(f, h) {
    const J = this.J, G = J.gente, abierto = h > 6.5 && h < 21; for (const [k, p] of this.puestos) if (!abierto || !G.l.includes(p) || Math.hypot(p.x - f.x, p.z - f.z) > 100) { G.quitar(p); this.puestos.delete(k); }
    if (!abierto) return; for (const [id, T] of J.obj.tes) for (let i = 0; i < T.n; i++) {
      if (this.puestos.size > 7) return; const t = J.obj.tipos[T.t[i]]; if (t.k !== 'puesto_comida' || T.roto[i]) continue; const o = i * 5, x = T.p[o], z = T.p[o + 2]; if (Math.hypot(x - f.x, z - f.z) > 85) continue; const k = id + ':' + i; if (this.puestos.has(k)) continue;
      const r = T.p[o + 3], px = x - Math.sin(r) * 1.05, pz = z - Math.cos(r) * 1.05; if (J.suelo.chocaMuros(px, pz, .3, T.p[o + 1] + .3)) continue; const p = G.crear(px, T.p[o + 1] + .1, pz, Math.atan2(Math.sin(r), -Math.cos(r)), Math.random() < .6 ? 4 : 3); p.est = 'vende'; p.puesto = MENU[Math.floor(Math.random() * MENU.length)]; this.puestos.set(k, p);
    }
  }
  /** Lo que haria la tecla E (o F) aqui: {texto, hacer}. */
  _accion(f) {
    const J = this.J; if (J.viaje) { const w = J.viaje, p = J.trole.proxima(w.v); return w.pide ? { texto: `Bajas en ${p.n}`, hacer: () => { w.pide = false; } } : { texto: w.v.unidad.t > 0 ? `Pulsa E para bajar en ${p.n}` : `Pulsa E para bajar en la próxima: ${p.n}`, hacer: () => { w.pide = true; J.ui.mensaje(`Bajas en ${p.n}`, { tipo: 'info', ms: 2500 }); } }; }
    if (J.asiento) return J.asiento.sale ? null : { texto: 'Muévete o pulsa E para levantarte', hacer: () => J.bancas.levanta() };
    const actividad = J.mis.accion(f);
    if (actividad) return actividad;
    if (J.modo !== 'pie' || J.sube) return null; if (J.charlas.act) return { texto: J.charlas.ultima ? 'Pulsa E para despedirte' : 'Pulsa E para seguir', hacer: () => J.charlas.sigue() }; const p = J.pie, t = J.trole.cerca(p);
    const puertaLocal = J.interiores?.accion(f);
    if (puertaLocal) {
      if (J.mis.nivel) return { texto: 'Despista a la policía antes de entrar' };
      if (J.mis.act?.t != null) return { texto: 'Termina el encargo a tiempo antes de entrar' };
      return puertaLocal;
    }
    if (t && t.u) return { texto: `Pulsa E para subir al trole. Próxima: ${J.trole.par[(t.p.i + 1) % J.trole.par.length].n}`, hacer: () => { if (J.trole.sube(t.u) !== false) J.ui.mensaje('Pulsa C para cambiar de vista y E para bajar', { tipo: 'info', ms: 5000 }); } };
    let m = null, md = 2.6; for (const q of J.gente.l) { if (q === p || q.oculto || !['camina', 'quieto', 'vende', 'espera', 'sentado'].includes(q.est)) continue; const d = Math.hypot(q.x - p.x, q.z - p.z); if (d < md) { md = d; m = q; } }
    if (m && m.est === 'vende') return { texto: `Pulsa E para comprar: ${m.puesto.toLowerCase()}`, hacer: () => { const di = J.gente.saluda(m, p); J.vida = Math.min(100, J.vida + 25); J.son.ui('compra'); J.ui.mensaje(`${m.puesto}. ${di}`, { tipo: 'exito', ms: 3000 }); } };
    const can = J.perros.cerca(p); if (can && can.est !== 'sigue' && (!m || Math.hypot(can.x - p.x, can.z - p.z) < md)) return { texto: 'Pulsa E para acariciar al perro', hacer: () => { J.perros.acaricia(can); J.ui.mensaje('Le caíste bien: te seguirá un rato', { tipo: 'info', ms: 3500 }); } };
    const b = J.bancas.libre(p); if (b && (!m || Math.hypot(b.x - p.x, b.z - p.z) < md)) return { texto: 'Pulsa E para sentarte', hacer: () => J.bancas.sienta(b) };
    let v = null, vd = 4.2; for (const q of J.flota.l) { if (q.ia === 'linea') continue; const d = Math.hypot(q.x - p.x, q.z - p.z) - q.r * .6; if (d < vd && q.vel < 7 && Math.abs(q.y - p.y) < 2.5) { vd = d; v = q; } } if (v) { const d = puerta(v, p); if (!m || Math.hypot(d.x - p.x, d.z - p.z) < md) return { texto: 'Pulsa F para subir', hacer: null }; }
    if (m) return { texto: 'Pulsa E para conversar', hacer: () => { p.saludo = 1.2; J.charlas.empieza(m); } };
    if (t) { const s = J.trole.falta(t.p); return { texto: `Parada ${t.p.n}. El trole llega en ${s < 50 ? 'menos de un minuto' : `${Math.round(s / 60) || 1} min`}`, hacer: null }; } return null;
  }
}
