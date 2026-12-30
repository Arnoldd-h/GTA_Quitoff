// El catálogo es inmutable durante una partida. Solo guardamos identificadores y progreso.
import * as THREE from 'three';
import { actividades, comercios, COSTO_TALLER, PREMIO_SELLOS } from './actividades.js';
import { Mercado } from '../mundo/mercado.js';

const distancia = (p, q) => Math.hypot(p.x - q.x, p.z - q.z);
const valido = (v, tope) => Number.isFinite(v) && v >= 0 && v <= tope;
const puntos = (p) => [p.x, p.z];

function marcador(color) {
  const g = new THREE.CylinderGeometry(1, 1, 1, 28, 1, true);
  g.translate(0, .5, 0);
  return new THREE.Mesh(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    uniforms: { c: { value: new THREE.Color(color) } },
    vertexShader: 'varying float h; void main(){ h=position.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'uniform vec3 c; varying float h; void main(){ gl_FragColor=vec4(c,pow(1.-h,1.6)*.65); }',
  }));
}

export class Misiones {
  constructor(J) {
    this.J = J;
    this.locales = comercios(J.suelo.calle);
    this.lista = actividades(J, this.locales);
    this.mercado = new Mercado(J, this.locales);
    this.hechas = new Set();
    this.sellos = new Set();
    this.talleres = [[-900, 1250], [560, 250], [830, -2350], [-1900, 2600], [2050, -1700]].map(([x, z]) => {
      const p = J.grafo.proyecta(x, z, 400);
      return { x: p.x, y: p.y, z: p.z, tipo: 'taller' };
    });
    this.act = null;
    this.nivel = this.calor = this.visto = this.arresto = this.enfria = 0;
    this.mallas = this.talleres.map(t => {
      const q = marcador(0x39c28a);
      q.position.set(t.x, t.y + .05, t.z);
      q.scale.set(3.3, 2.4, 3.3);
      q.visible = false;
      J.escena.add(q);
      return [q, t];
    });
    this.meta = marcador(0xffc34a);
    this.meta.visible = false;
    J.escena.add(this.meta);
  }

  disponible(m) { return !m.requiere || this.hechas.has(m.requiere); }
  objetivo() { return this.act ? this.act.m.pasos[this.act.i] : null; }
  estado() {
    const a = this.act, o = this.objetivo();
    if (!o) return null;
    return { titulo: a.m.titulo + ' · ' + (a.i + 1) + '/' + a.m.pasos.length,
      objetivo: o.n + (o.pie ? ' · A pie' : ''), x: o.x, z: o.z, tiempo: a.t };
  }

  guardar() {
    const a = this.act;
    return { hechas: [...this.hechas], sellos: [...this.sellos],
      activa: a && { id: a.m.id, i: a.i, t: a.t, d0: a.d0, antes: a.antes, nivel: this.nivel } };
  }

  cargar(d) {
    if (!d) return;
    const ids = (l, fuente) => new Set(fuente.filter(m => Array.isArray(l) && l.includes(m.id)).map(m => m.id));
    this.hechas = ids(d.hechas, this.lista);
    this.sellos = ids(d.sellos, this.locales);
    const a = d.activa, m = this.lista.find(m => m.id === a?.id);
    if (!m || !this.disponible(m) || !Number.isInteger(a.i) || !m.pasos[a.i]) return;
    if (m.ritmo && (!valido(a.t, 7200) || !a.t)) return;
    const antes = m.id === 'ronda' && valido(a.antes?.hora, 24) ? a.antes : null;
    this.act = { m, i: a.i, t: m.ritmo ? a.t : null, d0: valido(a.d0, 100) ? a.d0 : 0, antes };
    if (m.fuga) this.calor = this.nivel = Number.isInteger(a.nivel) && a.nivel > 0 && a.nivel <= 5 ? a.nivel : m.fuga;
    if (antes) this.J.estados.poner('noche');
    this._preparar();
  }

  // La salida desde el panel incluye el traslado. En la calle basta con hablar con Luz.
  empezar(m, trasladar = false) {
    const J = this.J;
    if (!this.lista.includes(m) || this.act) return 'Ya hay una actividad en curso.';
    if (!this.disponible(m)) return 'Completa Una noche en La Ronda para desbloquear este trabajo.';
    if (this.nivel) return 'Primero despista a la policía.';
    if (m.fuga && J.sinPolicia) return 'Activa la policía para iniciar esta misión.';
    if (trasladar) {
      J.reaparecer(m.x, m.z);
      if (m.tipo || J.auto.F.heli) J.garaje.trabajo(m.tipo || 'sedan');
      if (m.id === 'ronda') J.aPie(J.suelo.calle.punto(184), m.pasos[0]);
    }
    J.paseos.deja();
    J.ui.irA(null);
    const a = this.act = { m, i: 0, d0: J.auto?.danio || 0, t: null };
    if (m.id === 'ronda') {
      a.antes = { hora: J.cielo.hora, clima: J.estados.manual ? J.estados.estadoActual().id : 'auto' };
      J.estados.poner('noche');
    }
    if (m.fuga) this.calor = this.nivel = m.fuga;
    if (m.ritmo) a.t = this._tiempo(J.foco().x, J.foco().z, m.id === 'taxi' ? m.pasos.slice(0, 2) : m.pasos, m.ritmo);
    this._preparar();
    J.ui.titular(m.titulo, m.pasos[0].n);
    J.son.ui('mision');
    J.guardar();
    return null;
  }

  _preparar() {
    const J = this.J, a = this.act, o = this.objetivo();
    this.tr = 0;
    this.meta.visible = false;
    J.vida2.ta = 0;
    J.vida2.acc = null;
    if (a.m.tipo === 'taxi' && !(a.i % 2)) a.pea = this._pasajero(o, a.i / 2, true);
  }

  // El pasajero espera junto a la calzada y continúa a pie al llegar.
  _pasajero(o, carrera, espera) {
    const J = this.J, p = J.grafo.proyecta(o.x, o.z, 20);
    if (!p) return null;
    for (const lado of [1, -1]) {
      const lat = .78, s = lado > 0 ? p.s : p.a.len - p.s, q = {};
      J.grafo.punto(p.a, s, lado, p.a.w / 2 + lat, q);
      if (J.suelo.chocaMuros(q.x, q.z, .33, q.y + .5)) continue;
      const rumbo = espera ? Math.atan2(o.x - q.x, q.z - o.z) : Math.atan2(q.dx, -q.dz);
      const persona = J.gente.crear(q.x, q.y + .15, q.z, rumbo, [1, 5, 2][carrera]);
      persona.ropa = [[0x325688,0x463729],[0x3c6251,0x283545],[0xa44529,0x30354a]][carrera];
      return Object.assign(persona, espera ? { est: 'espera', fijo: true } : { est: 'camina', e: p.a, sd: lado, s, lat });
    }
    return null;
  }

  _soltar() {
    const p = this.act?.pea;
    if (!p) return;
    this.J.gente.quitar(p);
    this.act.pea = null;
  }

  _avanza() {
    const J = this.J, a = this.act, o = this.objetivo(), m = a.m;
    this._soltar();
    a.i++;
    if (m.id === 'taxi') {
      J.son.puerta();
      if (!(a.i % 2)) {
        this._pasajero(o, a.i / 2 - 1, false);
        J.dinero += m.pago;
        if (a.i < m.pasos.length) {
          a.t = this._tiempo(J.auto.x, J.auto.z, m.pasos.slice(a.i, a.i + 2), m.ritmo);
          J.ui.mensaje('Carrera pagada · +$' + m.pago, { tipo: 'dinero', ms: 3500 });
        }
      }
    }
    if (a.i === m.pasos.length) return this.fin(true);
    this._preparar();
    J.son.ui('punto');
    if (m.id !== 'taxi' || a.i % 2) J.ui.mensaje(o.aviso || this.objetivo().n, { tipo: 'exito', ms: 5000 });
    J.guardar();
  }

  fin(ok, por) {
    const J = this.J, a = this.act;
    if (!a || (ok && !a.m.fuga && a.i !== a.m.pasos.length)) return;
    this._soltar();
    this.act = null;
    this.meta.visible = false;
    J.vida2.acc = null;
    J.vida2.ta = 0;
    J.trD = 0;
    J.ui.ruta(null);
    J.trazo = null;
    if (a.antes && J.estados.manual && J.estados.estadoActual().id === 'noche') {
      J.estados.poner('auto');
      J.cielo.hora = a.antes.hora;
      if (typeof a.antes.clima === 'string') J.estados.poner(a.antes.clima);
    }
    if (!ok && !por && a.m.fuga) this.limpia();
    if (ok) {
      const m = a.m, primera = !this.hechas.has(m.id);
      this.hechas.add(m.id);
      if (m.id !== 'taxi') J.dinero += m.pago;
      J.ui.titular('MISIÓN CUMPLIDA', m.id === 'taxi' ? 'Tres carreras · $' + (m.pago * 3) + ' en total' : m.titulo + ' · +$' + m.pago);
      if (primera && m.id === 'ronda') J.ui.mensaje('Taxi y reparto disponibles en Actividades', { tipo: 'exito', ms: 6500 });
      J.son.ui('exito');
    } else {
      J.ui.titular(por ? 'MISIÓN FALLIDA' : 'ACTIVIDAD CANCELADA', por || a.m.titulo);
      if (por) J.son.ui('fallo');
    }
    J.guardar();
  }

  _cerca(f, o, radio) {
    if (distancia(f, o) > radio) return false;
    const s = this.J.suelo;
    const y = o.y ?? s.en(o.x, o.z, s.relieve(o.x, o.z) + 3).y;
    return Math.abs(f.y - y) < 2.7;
  }

  _compra(l) {
    const J = this.J;
    if (J.dinero < l.precio) return J.ui.mensaje('Saldo insuficiente', { tipo: 'alerta' });
    J.dinero -= l.precio;
    const nuevo = !this.sellos.has(l.id);
    this.sellos.add(l.id);
    J.vida = Math.min(100, J.vida + 25);
    const premio = nuevo && this.sellos.size === this.locales.length;
    if (premio) J.dinero += PREMIO_SELLOS;
    const detalle = premio ? ' · Pasaporte completo +$' + PREMIO_SELLOS : nuevo ? ' · Sello ' + this.sellos.size + '/' + this.locales.length : '';
    J.ui.mensaje(l.nombre + ' · −$' + l.precio + detalle, { tipo: 'dinero', ms: 4000 });
    J.son.ui(premio ? 'exito' : 'compra');
    J.guardar();
  }

  _reparar() {
    const J = this.J;
    if (J.dinero < COSTO_TALLER) return J.ui.mensaje('El taller cobra $' + COSTO_TALLER + '. Saldo insuficiente.', { tipo: 'alerta' });
    J.dinero -= COSTO_TALLER;
    J.auto.danio = 0;
    if (this.act?.m.cuida) this.act.d0 = 0;
    J.vida = 100;
    if (this.nivel && this.nivel <= 2) this.limpia();
    J.ui.mensaje('Vehículo reparado · −$' + COSTO_TALLER, { tipo: 'dinero' });
    J.son.ui('compra');
    J.guardar();
  }

  // Se vuelve a comprobar el contexto al pulsar E, por si el jugador ya se movió.
  accion(f) {
    const J = this.J;
    if (J.sube || J.viaje || J.asiento || J.charlas.act) return null;
    const confirmar = (texto, ejecutar) => ({
      texto: 'Pulsa E para ' + texto,
      hacer: () => {
        if (this.accion(J.foco())?.texto !== 'Pulsa E para ' + texto) return;
        ejecutar();
        J.vida2.ta = 0;
      },
    });
    const a = this.act, o = this.objetivo();
    if (o?.pie && J.auto && this._cerca(f, o, 12)) return { texto: 'Baja con F y acércate al mostrador' };
    if (o?.accion && this._cerca(f, o, o.pie ? 2.1 : 7)) {
      if (!o.pie) {
        if (!J.auto || J.auto.F.heli || (a.m.tipo && a.m.tipo !== J.auto.tipo))
          return { texto: a.m.tipo ? 'Usa el vehículo de trabajo desde Garaje' : 'Sube a un vehículo de carretera' };
        if (J.auto.vel > 1.5) return { texto: 'Detente en el punto señalado' };
      }
      const paso = a.i;
      return confirmar(o.accion, () => { if (a === this.act && a.i === paso) this._avanza(); });
    }
    if (J.auto) {
      if (J.auto.vel < 1.5 && (J.auto.danio >= 3 || (this.nivel && this.nivel <= 2)) && this.talleres.some(t => this._cerca(f, t, 4)))
        return confirmar('reparar el vehículo · $' + COSTO_TALLER, () => this._reparar());
      return null;
    }
    const l = this.locales.find(q => this._cerca(f, q, 2.1));
    if (!l) return null;
    if (l.id === 'luz' && !a && !this.hechas.has('ronda')) return confirmar('hablar con Luz · Una noche en La Ronda', () => {
      const error = this.empezar(this.lista.find(m => m.id === 'ronda'));
      if (error) J.ui.mensaje(error, { tipo: 'alerta' });
      else this._avanza();
    });
    return confirmar('comprar ' + l.producto + ' · $' + l.precio, () => this._compra(l));
  }

  marcas() {
    const r = this.locales.map(l => ({ x: l.x, z: l.z, tipo: 'comercio' }));
    if (!this.act && !this.hechas.has('ronda')) r.push({ ...this.lista[0].pasos[0], tipo: 'mision' });
    for (const t of this.talleres) r.push(t);
    for (const v of this.J.trafico.autos) if (v.ia === 'policia') r.push({ x: v.x, z: v.z, tipo: 'policia' });
    return r;
  }

  _ruta(f, o) {
    const J = this.J;
    // El centro de La Ronda es peatonal. El grafo de vehículos acaba en Guayaquil.
    if (J.pie && this.act.m.id === 'ronda') {
      const c = J.suelo.calle;
      const eje = [c.punto(189), c.punto(209), c.punto(218), { x: -1758, z: 2410 }, this.locales[1]];
      if (this.act.i === 2) eje.reverse();
      if (this.act.i === 3) eje.splice(0, eje.length, c.punto(219), c.punto(241), c.punto(267));
      if (this.act.i === 0) eje.splice(1);
      let mejor = 25, i = -1;
      for (let k = 0; k < eje.length; k++) {
        const p = eje[k], q = eje[k + 1] || p, x = q.x - p.x, z = q.z - p.z;
        const t = Math.max(0, Math.min(1, ((f.x - p.x) * x + (f.z - p.z) * z) / (x * x + z * z || 1)));
        const d = Math.hypot(f.x - p.x - x * t, f.z - p.z - z * t);
        if (d < mejor) { mejor = d; i = k; }
      }
      if (i >= 0) {
        const fin = this.act.i === 2 ? 3 : eje.length;
        J.trazo = null;
        return J.ui.ruta([...puntos(f), ...eje.slice(i + 1, fin).flatMap(puntos), ...puntos(o)]);
      }
    }
    if (o.pie && J.pie && distancia(f, o) < 34) {
      J.trazo = null;
      return J.ui.ruta([...puntos(f), ...puntos(o)]);
    }
    const r = J.grafo.ruta(f.x, f.z, o.x, o.z, f.y);
    J.trazo = r;
    J.ui.ruta(r && (o.pie ? [...r.pts, ...puntos(o)] : r.pts));
  }

  actualizar(dt) {
    const J = this.J, f = J.foco(), vel = J.auto?.vel || 0;
    this.mercado.actualizar(f);
    for (const [q, m] of this.mallas) q.visible = distancia(m, f) < 250;
    this._policia(dt, f, vel);
    const a = this.act;
    if (!a) return;
    if (a.t !== null && !J.espera && (a.t -= dt) <= 0) return this.fin(false, 'Se acabó el tiempo');
    if (a.m.cuida && J.auto && J.auto.danio - a.d0 > a.m.cuida) return this.fin(false, 'El paquete llegó destrozado');
    if (a.m.fuga) {
      if (!this.nivel) this.fin(true);
      return;
    }
    const o = this.objetivo(), d = distancia(f, o);
    const y = o.y ?? J.suelo.en(o.x, o.z, J.suelo.relieve(o.x, o.z) + 3).y;
    const radio = o.pie ? 1.35 : 4.6;
    this.meta.visible = d < 550;
    this.meta.position.set(o.x, y + .04, o.z);
    this.meta.scale.set(radio, d > 60 ? 28 : o.pie ? 1.15 : 4, radio);
    this.tr -= dt;
    if (this.tr <= 0 || this.modoRuta !== J.modo) {
      this.tr = J.pie ? 1.2 : 3;
      this.modoRuta = J.modo;
      this._ruta(f, o);
    }
    if (!o.accion && this._cerca(f, o, o.radio || 8) && (o.libre || (J.auto && !J.auto.F.heli))) this._avanza();
  }

  delito(n, motivo) { if (this.J.sinPolicia) return; const a = this.nivel; this.calor = Math.min(5.5, Math.max(this.calor, Math.floor(this.calor)) + n); this.nivel = Math.min(5, Math.floor(this.calor)); this.enfria = 0; if (this.nivel > a) this.J.ui.mensaje(motivo || 'La policía te busca', { tipo: 'alerta', ms: 3500 }); }
  /** Segundos para recorrer unos puntos por calles reales, a una media de ms metros por segundo. */
  _tiempo(x, z, pts, ms) { let L = 0; const y = this.J.foco().y; pts.forEach((p, i) => { const r = this.J.grafo.ruta(x, z, p.x, p.z, i ? null : y); L += r ? r.len : Math.hypot(p.x - x, p.z - z) * 1.5; x = p.x; z = p.z; }); return Math.round((L / ms + 12 + pts.length * 5) / 5) * 5; }
  limpia() { this.nivel = 0; this.calor = 0; this.enfria = 0; this.arresto = 0; for (const v of this.J.trafico.autos) if (v.ia === 'policia') { v.ia = 'golpe'; v.tg = .5; } }
  _policia(dt, f, vel) {
    const J = this.J, T = J.trafico, pol = T.autos.filter((v) => v.ia === 'policia'); if (!this.nivel) { J.son.sirena(false, 0); return; } const quiero = Math.min(4, this.nivel); let ve = false, dm = 1e9; for (const v of pol) { const d = Math.hypot(v.x - f.x, v.z - f.z); dm = Math.min(dm, d); if (d < 85 && Math.abs(v.y - f.y) < 8 && J.suelo.rayo(v.x, v.z, f.x, f.z, f.y + 1.2) > .95) ve = true; }
    this.tp = (this.tp || 0) - dt; if (pol.length < quiero && this.tp <= 0) { this.tp = 2.5; const cam = J.camInfo(); for (const c of T.autos) if (c.ia === 'via' && c.tipo === 'patrullero') { c.ia = 'policia'; break; } if (T.autos.filter((v) => v.ia === 'policia').length < quiero) for (let k = 0; k < 6; k++) { const v = T._nuevo(f.x, f.z, cam, 90, 210); if (!v) continue; const o = [v.x, v.y, v.z, v.rumbo]; T.autos.splice(T.autos.indexOf(v), 1); J.flota.quitar(v); const p = J.flota.crear('patrullero', ...o); p.ia = 'policia'; T.autos.push(p); break; } }
    J.son.sirena(dm < 260, dm); if (ve) this.enfria = 0; else { this.enfria += dt; if (this.enfria > 9 + this.nivel * 5) { this.nivel--; this.calor = this.nivel; this.enfria = 0; if (!this.nivel) { this.limpia(); J.ui.mensaje('Perdiste a la policía', { tipo: 'exito', ms: 3000 }); } } }
    if (dm < 8 && vel < 1.8) { this.arresto += dt; if (this.arresto > 3.4) { this.arresto = 0; if (this.act) this.fin(false, 'Te arrestaron'); J.arrestado(); } } else this.arresto = Math.max(0, this.arresto - dt * 2);
  }
}
