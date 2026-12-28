// Sistema de clima dinámico con transiciones suaves y tormenta eléctrica.
import * as THREE from 'three';

/** Estados de clima predefinidos en orden de ciclo. */
export const ESTADOS_CLIMA = [
  {
    id: 'soleado',
    nombre: 'Soleado',
    icono: '☀',
    hora: 11.5,
    lluvia: 0,
    niebla: 0.000028,
    nubosidad: 0.15,
    solMult: 1.15,
    ambMult: 1.05,
    tormenta: 0,
    tinteNiebla: null,
    pesoTinte: 0,
  },
  {
    id: 'atardecer',
    nombre: 'Nublado / Atardecer',
    icono: '🌇',
    hora: 17.65,
    lluvia: 0,
    niebla: 0.00028,
    nubosidad: 0.62,
    solMult: 0.78,
    ambMult: 0.95,
    tormenta: 0,
    tinteNiebla: 0xd99b6c,
    pesoTinte: 0.35,
  },
  {
    id: 'niebla',
    nombre: 'Niebla densa',
    icono: '🌫',
    hora: 8.2,
    lluvia: 0,
    niebla: 0.00520,
    nubosidad: 0.85,
    solMult: 0.32,
    ambMult: 1.15,
    tormenta: 0,
    tinteNiebla: 0xc8d2da,
    pesoTinte: 0.72,
  },
  {
    id: 'tormenta',
    nombre: 'Lluvia / Tormenta',
    icono: '⛈',
    hora: 15.5,
    lluvia: 1.0,
    niebla: 0.00145,
    nubosidad: 1.0,
    solMult: 0.18,
    ambMult: 0.72,
    tormenta: 1,
    tinteNiebla: 0x4a5564,
    pesoTinte: 0.55,
  },
  {
    id: 'noche',
    nombre: 'Noche',
    icono: '🌙',
    hora: 22.5,
    lluvia: 0,
    niebla: 0.00024,
    nubosidad: 0.25,
    solMult: 0.55,
    ambMult: 0.90,
    tormenta: 0,
    tinteNiebla: 0x0d1629,
    pesoTinte: 0.45,
  },
];

export class WeatherSystem {
  /**
   * @param {import('./cielo.js').Cielo} cielo Instancia de Cielo a controlar.
   */
  constructor(cielo) {
    this.cielo = cielo;
    this.estados = ESTADOS_CLIMA;
    this.indice = 0;
    this.manual = false;

    this._tinteNiebla = new THREE.Color(0xc4d9ea);
    this._colorObjetivo = new THREE.Color();

    const lluviaInicial = cielo?.lluvia ?? 0;
    this.actual = {
      lluvia: lluviaInicial,
      niebla: 0.00011,
      nubosidad: 0.35,
      solMult: 1,
      ambMult: 1,
      tormenta: lluviaInicial > 0.5 ? 1 : 0,
      pesoTinte: 0,
      flash: 0,
    };

    // Temporizador y estado de relámpagos para tormenta
    this._rayoTimer = this._proximoRayo();
    this._rayoActivo = false;
    this._rayoEdad = 0;

    if (this.cielo) {
      this.cielo.flash = 0;
      this.cielo.clima = {
        lluvia: this.actual.lluvia,
        niebla: this.actual.niebla,
        nubosidad: this.actual.nubosidad,
        solMult: this.actual.solMult,
        ambMult: this.actual.ambMult,
        tinteNiebla: this._tinteNiebla,
        pesoTinte: this.actual.pesoTinte,
        flash: 0,
        activo: this.manual,
      };
    }
  }

  /** Devuelve un intervalo aleatorio entre 4 y 11 segundos para el próximo rayo. */
  _proximoRayo() {
    return 4 + Math.random() * 7;
  }

  /** Activa el modo manual con el clima indicado (o el índice actual si no se pasa id). */
  activar(id) {
    if (id === undefined) {
      this.manual = true;
      this._sincronizarCielo();
      return this.estadoActual();
    }
    return this.poner(id);
  }

  /** Selecciona un clima por su id ('soleado', 'atardecer', 'niebla', 'tormenta', 'noche' o 'auto'). */
  poner(id) {
    if (id === 'auto' || id === null || id === false) {
      this.manual = false;
      this._sincronizarCielo();
      return this.estadoActual();
    }

    const idx = this.estados.findIndex((e) => e.id === id);
    if (idx !== -1) {
      this.indice = idx;
      this.manual = true;
      this._sincronizarCielo();
    }
    return this.estadoActual();
  }

  /** Avanza al siguiente clima en la lista y activa el control manual. */
  siguiente() {
    this.indice = (this.indice + 1) % this.estados.length;
    this.manual = true;
    this._sincronizarCielo();
    return this.estadoActual();
  }

  /** Devuelve el descriptor resumido del clima actual. */
  estadoActual() {
    const e = this.estados[this.indice];
    return {
      id: e.id,
      nombre: e.nombre,
      icono: e.icono,
      manual: this.manual,
    };
  }

  /** Actualiza la interpolación del clima, la hora del cielo y los relámpagos. */
  actualizar(dt = 0) {
    if (!this.cielo) return;

    const paso = Math.max(0, Number.isFinite(dt) ? dt : 0);
    const alpha = 1 - Math.exp(-paso * 1.4);

    if (this.manual) {
      const objetivo = this.estados[this.indice];

      // Interpolación circular más corta en el reloj de 24 horas
      const hActual = ((this.cielo.hora % 24) + 24) % 24;
      const diff = (((objetivo.hora - hActual + 12) % 24) + 24) % 24 - 12;
      this.cielo.hora = (((hActual + diff * alpha) % 24) + 24) % 24;

      const pesoPrevio = this.actual.pesoTinte;
      this.actual.lluvia += (objetivo.lluvia - this.actual.lluvia) * alpha;
      this.actual.niebla += (objetivo.niebla - this.actual.niebla) * alpha;
      this.actual.nubosidad += (objetivo.nubosidad - this.actual.nubosidad) * alpha;
      this.actual.solMult += (objetivo.solMult - this.actual.solMult) * alpha;
      this.actual.ambMult += (objetivo.ambMult - this.actual.ambMult) * alpha;
      this.actual.tormenta += (objetivo.tormenta - this.actual.tormenta) * alpha;
      this.actual.pesoTinte += (objetivo.pesoTinte - this.actual.pesoTinte) * alpha;

      if (objetivo.tinteNiebla != null) {
        this._colorObjetivo.setHex(objetivo.tinteNiebla);
        if (pesoPrevio < 0.01) {
          this._tinteNiebla.copy(this._colorObjetivo);
        } else {
          this._tinteNiebla.lerp(this._colorObjetivo, alpha);
        }
      }

      this.cielo.lluvia = this.actual.lluvia;
    } else {
      // Modo automático: mantiene valores neutros y sincroniza con la lluvia externa si existe
      const lluviaCielo = this.cielo.lluvia ?? 0;
      const enTormenta = lluviaCielo > 0.5 ? 1 : 0;

      this.actual.lluvia = lluviaCielo;
      this.actual.niebla += (0.00011 - this.actual.niebla) * alpha;
      this.actual.nubosidad += (0.35 - this.actual.nubosidad) * alpha;
      this.actual.solMult += (1 - this.actual.solMult) * alpha;
      this.actual.ambMult += (1 - this.actual.ambMult) * alpha;
      this.actual.tormenta += (enTormenta - this.actual.tormenta) * alpha;
      this.actual.pesoTinte += (0 - this.actual.pesoTinte) * alpha;
    }

    this._actualizarRelampago(paso);
    this._sincronizarCielo();
  }

  /** Gestiona el pulso doble rápido de los relámpagos cuando hay tormenta. */
  _actualizarRelampago(dt) {
    if (this.actual.tormenta <= 0.5) {
      this._rayoActivo = false;
      this._rayoEdad = 0;
      this._rayoTimer = this._proximoRayo();
      this.actual.flash = 0;
      return;
    }

    this._rayoTimer -= dt;
    if (this._rayoTimer <= 0) {
      this._rayoActivo = true;
      this._rayoEdad = 0;
      this._rayoTimer = this._proximoRayo();
    }

    if (!this._rayoActivo) {
      this.actual.flash = 0;
      return;
    }

    this._rayoEdad += dt;
    const t = this._rayoEdad;

    // Pulso 1 (0..0.10s) y pulso 2 (0.10s..0.38s, decae en ~0.28s)
    if (t < 0.10) {
      this.actual.flash = Math.pow(1 - t / 0.10, 2);
    } else if (t < 0.38) {
      this.actual.flash = Math.pow(1 - (t - 0.10) / 0.28, 2.4);
    } else {
      this.actual.flash = 0;
      this._rayoActivo = false;
    }
  }

  /** Copia el estado interpolado al objeto `cielo.clima` y `cielo.flash`. */
  _sincronizarCielo() {
    if (!this.cielo) return;

    this.cielo.flash = this.actual.flash;

    if (!this.cielo.clima) {
      this.cielo.clima = {};
    }
    const c = this.cielo.clima;
    c.lluvia = this.actual.lluvia;
    c.niebla = this.actual.niebla;
    c.nubosidad = this.actual.nubosidad;
    c.solMult = this.actual.solMult;
    c.ambMult = this.actual.ambMult;
    c.tinteNiebla = this._tinteNiebla;
    c.pesoTinte = this.actual.pesoTinte;
    c.flash = this.actual.flash;
    c.activo = this.manual;
  }
}
