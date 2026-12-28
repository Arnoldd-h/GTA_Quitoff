// Sonido del juego con Web Audio: todo sintetizado, sin archivos.
import { ganancia, filtro, saturador, bucle, ruido, tono, chasquido, rodadura } from './sintesis.js';
import { Musica } from './musica.js';
import { EMISORAS, RADIO_APAGADA } from './emisoras.js';

const DIAL = [...EMISORAS.map((e) => e.nombre), RADIO_APAGADA];
const lim = (v, a = 0, b = 1) => (v > a ? (v < b ? v : b) : a);      // NaN -> a

export class Sonido {
  constructor() {
    this.ctx = null;
    this.vol = { general: 0.8, efectos: 0.8, radio: 0.6 };
    this.emisora = 0;
    this.previos = {};
    this.ultimoGolpe = 0;
    this.pie = 0;
    this.azarCiudad = 3;
    this.vivo = typeof Audio !== 'undefined' ? new Audio() : null;
    this.vivoOk = false;
    if (this.vivo) {
      this.vivo.preload = 'none';
      this.vivo.addEventListener('playing', () => {
        this.vivoOk = true;
        if (this.busRadio && this.ctx) this._suave(this.busRadio.gain, 0, 0.25);
      });
      const respaldo = () => {
        this.vivoOk = false;
        if (this.busRadio && this.ctx) this._suave(this.busRadio.gain, this.vol.radio ** 2 * 1.4, 0.35);
      };
      this.vivo.addEventListener('error', respaldo);
      this.vivo.addEventListener('stalled', respaldo);
    }
  }

  // Tras el primer gesto del usuario. Llamarlo otra vez no hace daño.
  iniciar() {
    if (this.ctx) { this.ctx.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    const ctx = this.ctx = new C({ latencyHint: 'interactive' });
    ctx.resume();
    const tope = ctx.createDynamicsCompressor();
    tope.threshold.value = -14; tope.ratio.value = 8; tope.attack.value = 0.004; tope.release.value = 0.2;
    tope.connect(ctx.destination);
    this.salida = tope;
    this.maestro = ganancia(ctx, 0, tope);
    this.busEfectos = ganancia(ctx, 1, this.maestro);
    this.busRadio = ganancia(ctx, 1, this.maestro);
    this.busVivo = ganancia(ctx, 0, this.busEfectos);        // bucles: callan si el juego se detiene
    this.blanco = ruido(ctx, 2);
    this.rosa = ruido(ctx, 4, true);
    this._motor();
    this._ambiente();
    this.musica = new Musica(ctx, this.busRadio, this.blanco);
    this._volumen();
    this._sintonizar();
    this.reloj = setInterval(() => {
      this.musica.avanzar();
      if (performance.now() - this.ultimo > 300) this._suave(this.busVivo.gain, 0, 0.08);   // juego en pausa
    }, 50);
  }

  _motor() {
    const { ctx } = this;
    // Orden 0,5 a 6 de un cuatro cilindros: las explosiones mandan, los medios órdenes dan aspereza.
    const real = new Float32Array(13), imag = new Float32Array([0, 0.12, 0.3, 0.1, 1, 0.14, 0.34, 0.1, 0.62, 0.08, 0.2, 0.06, 0.34]);
    const onda = ctx.createPeriodicWave(real, imag);
    this.mFiltro = filtro(ctx, 'lowpass', 500, 0.8);
    this.mGan = ganancia(ctx, 0, this.busVivo);
    this.mFiltro.connect(this.mGan);
    const sat = saturador(ctx, 2.2, this.mFiltro);
    this.mOsc = [0, 9].map((d) => {
      const o = ctx.createOscillator();
      o.setPeriodicWave(onda);
      o.detune.value = d;
      o.frequency.value = 7;
      o.connect(ganancia(ctx, 0.5, sat));
      o.start();
      return o;
    });
    const temblor = bucle(ctx, this.rosa, null);             // irregularidad de la marcha
    temblor.entrada.playbackRate.value = 0.05;
    temblor.entrada.connect(temblor.g);
    temblor.g.gain.value = 45;
    this.mOsc.forEach((o) => temblor.g.connect(o.detune));
    this.admision = this._capa(this.blanco, 'bandpass', 700, 0.9);
    this.rodadura = this._capa(this.rosa, 'lowpass', 320, 0.5);
    this.adoquin = this._capa(this.rosa, 'lowpass', 260, 1.1, 0.9);        // retumba al ritmo de las juntas
    this.juntas = ctx.createOscillator();
    this.juntas.type = 'triangle';
    this.juntas.frequency.value = 8;
    this.vibra = ganancia(ctx, 0, this.adoquin.g);
    this.juntas.connect(this.vibra);
    this.juntas.start();
    this.campo = this._capa(this.rosa, 'bandpass', 900, 0.5, 2.1);
    this.salpica = this._capa(this.blanco, 'highpass', 2400, 0.4, 1.2);
    this.chirrido = this._capa(this.blanco, 'bandpass', 1050, 11);
    this.chirrido2 = this._capa(this.blanco, 'bandpass', 1630, 14, 0.7);
    this.viento = this._capa(this.rosa, 'bandpass', 500, 0.6, 1.3);
  }

  _ambiente() {
    this.lluvia = this._capa(this.blanco, 'bandpass', 2600, 0.35, 0.3);
    this.gotas = this._capa(this.rosa, 'lowpass', 420, 1.2, 2);
    this.ciudad = this._capa(this.rosa, 'lowpass', 260, 0.6, 2.7);
  }

  _capa(buffer, tipo, f, q, desfase = 0) {
    const filtrado = filtro(this.ctx, tipo, f, q);
    const b = bucle(this.ctx, buffer, this.busVivo, desfase);
    b.entrada.connect(filtrado).connect(b.g);
    return { f: filtrado.frequency, g: b.g.gain };
  }

  // Solo programa si el valor cambió de verdad: así cada cuadro cuesta casi nada.
  _suave(param, v, tau = 0.05) {
    const previo = param._meta;
    if (previo !== undefined && Math.abs(previo - v) <= Math.abs(previo) * 0.004 + 1e-5) return;
    param._meta = v;
    param.setTargetAtTime(v, this.ctx.currentTime, tau);
  }

  actualizar(e, dt) {
    this.ultimo = performance.now();
    if (!this.ctx || this.ctx.state !== 'running') return;
    this._suave(this.busVivo.gain, e.pausa ? 0 : 1, 0.08);
    if (e.pausa) return;
    const auto = e.modo === 'auto', p = this.previos;
    const v = Math.abs(e.velocidad) || 0, rpm = lim(e.rpm), gas = lim(e.acelerador);

    if (e.vehiculo !== p.vehiculo) {
      p.vehiculo = e.vehiculo;
      const n = e.vehiculo || '';
      this.esHeli = /helic/i.test(n);
      this.tamano = this.esHeli ? 0.36 : /bus|cami|trole|volquet/i.test(n) ? 0.58 : /moto/i.test(n) ? 1.45 : /deport/i.test(n) ? 1.12 : 1;
    }
    if (auto && this.esHeli) {
      // Pulso rítmico de palas de rotor (12..23 Hz) + silbido de turbina
      const f = 11 + rpm * 12.5;
      for (const o of this.mOsc) this._suave(o.frequency, f, 0.04);
      this._suave(this.mFiltro.frequency, 190 + rpm * 520 + gas * 240, 0.06);
      this._suave(this.mGan.gain, 0.14 + rpm * 0.22 + gas * 0.08, 0.05);
      this._suave(this.admision.f, 1150 + rpm * 1650, 0.08);
      this._suave(this.admision.g, 0.02 + rpm * 0.065, 0.08);
      this._suave(this.chirrido.g, 0, 0.05);
      this._suave(this.chirrido2.g, 0, 0.05);
    } else if (auto) {
      // 850 a 6.500 rpm. La onda lleva 4 periodos de explosión por ciclo: f = rpm / 60 / 2.
      const f = ((850 + rpm * 5650) / 120) * this.tamano;
      for (const o of this.mOsc) this._suave(o.frequency, f, 0.03);
      this._suave(this.mFiltro.frequency, 260 + rpm * 1500 + gas * 1700, 0.05);
      if (e.marcha !== p.marcha) { p.marcha = e.marcha; p.cambio = 0.13; }        // corte al cambiar de marcha
      p.cambio = Math.max(0, (p.cambio || 0) - dt);
      this._suave(this.mGan.gain, (0.1 + gas * 0.15 + rpm * 0.08) * (p.cambio ? 0.45 : 1), 0.04);
      this._suave(this.admision.f, 380 + rpm * 1500, 0.06);
      this._suave(this.admision.g, gas * (0.02 + rpm * 0.07), 0.06);
      const patina = lim((e.derrape - 0.25) / 0.75) * lim(v / 12) * (e.pisa ? e.pisa.filter((c) => c < 4 || c > 6).length / 4 : 0);   // en césped o tierra no chirría
      this._suave(this.chirrido.g, patina * 0.75, 0.04);
      this._suave(this.chirrido2.g, patina * patina * 0.5, 0.04);
      this._suave(this.chirrido.f, 930 + v * 2.6, 0.08);
      this._suave(this.chirrido2.f, 1500 + v * 3.4, 0.08);
    } else {
      for (const c of [this.admision, this.chirrido, this.chirrido2]) this._suave(c.g, 0);
      this._suave(this.mGan.gain, 0, 0.12);
    }
    const s = rodadura(auto ? e.pisa : null, v, lim(e.mojado));
    this._suave(this.rodadura.g, s.liso * 0.3, 0.1);
    this._suave(this.adoquin.g, s.adoquin * 0.42, 0.08);
    this._suave(this.vibra.gain, s.adoquin * 0.34, 0.08);
    this._suave(this.juntas.frequency, s.juntas, 0.06);
    this._suave(this.adoquin.f, 190 + v * 3.2, 0.1);
    this._suave(this.campo.g, s.campo * 0.34, 0.1);
    this._suave(this.campo.f, 650 + v * 9, 0.1);
    this._suave(this.salpica.g, s.agua * 0.1, 0.15);
    this._suave(this.viento.g, lim((v - 25) / 130) ** 1.6 * 0.6 + 0.012 + lim(((e.viento || 0) - 6) / 40) * (auto ? 0.1 : 0.22), 0.15);
    this._suave(this.viento.f, 320 + v * 6, 0.15);
    const agua = lim(e.lluvia);
    const hielo = lim(e.granizo);
    this._suave(this.lluvia.f, 2600 + hielo * 1900, 0.4);
    this._suave(this.lluvia.g, agua * (auto ? 0.055 : 0.12) * (1 + hielo * 1.4), 0.4);
    this._suave(this.gotas.g, agua * (auto ? 0.42 : 0.12), 0.4);               // repique en el techo
    const dia = lim(1 - Math.abs(e.hora - 13.5) / 9);
    this._suave(this.ciudad.g, 0.07 + dia * 0.13, 0.5);

    this.azarCiudad -= dt;
    if (this.azarCiudad <= 0) this._sucesoLejano(e, dia, agua);
  }

  // Pitos, perros, pájaros, grillos y campanas a lo lejos.
  _sucesoLejano(e, dia, agua) {
    const { ctx } = this, t = ctx.currentTime + 0.02, r = Math.random();
    this.azarCiudad = 2 + Math.random() * 7;
    const lado = ctx.createStereoPanner();
    lado.pan.value = Math.random() * 1.6 - 0.8;
    const lejos = filtro(ctx, 'lowpass', 1500, 0.3, lado);
    lado.connect(this.busVivo);
    setTimeout(() => lado.disconnect(), 6000);
    if (r < 0.1 && e.hora % 1 < 0.12) {
      for (let i = 0; i < 3; i++) for (const [k, g] of [[1, 0.04], [2.4, 0.024], [3.9, 0.012]]) tono(ctx, lejos, { f: 392 * k, t: t + i * 1.3, dur: 0.05, g, caida: 1.6 });
    } else if (r < 0.2 + dia * 0.4) {
      const f = 330 + Math.random() * 160, n = 1 + Math.floor(Math.random() * 3);
      for (let i = 0; i < n; i++) for (const k of [1, 1.26]) tono(ctx, lejos, { f: f * k, t: t + i * 0.24, dur: 0.13, g: 0.018, onda: 'sawtooth', caida: 0.04 });
    } else if (dia > 0.35 && agua < 0.2) {
      for (let i = 0; i < 4; i++) { const f = 2500 + Math.random() * 1700; tono(ctx, lado, { f, hasta: f * (0.8 + Math.random() * 0.5), t: t + i * 0.16, dur: 0.07, g: 0.011, caida: 0.03 }); }
    } else if (r < 0.75) {
      for (let i = 0; i < 2 + r * 4; i++) tono(ctx, lejos, { f: 480, hasta: 210, t: t + i * 0.42, dur: 0.1, g: 0.04, onda: 'sawtooth', caida: 0.05 });
    } else if (agua < 0.2) for (let i = 0; i < 9; i++) tono(ctx, lado, { f: 4300, t: t + i * 0.075, dur: 0.03, g: 0.006, caida: 0.015 });
  }

  // ---------- sucesos ----------
  _listo() { return this.ctx && this.ctx.state === 'running'; }

  golpe(fuerza) {
    const k = lim(fuerza);
    if (!this._listo() || k < 0.03 || performance.now() - this.ultimoGolpe < 70) return;
    this.ultimoGolpe = performance.now();
    const { ctx, busEfectos: b, blanco } = this, t = ctx.currentTime;
    tono(ctx, b, { f: 120 + 50 * k, hasta: 38, t, dur: 0.12 + 0.16 * k, g: 0.25 + 0.6 * k, ataque: 0.002, caida: 0.1 });
    chasquido(ctx, blanco, b, { t, dur: 0.12 + 0.25 * k, g: 0.2 + 0.7 * k, f: 700 + 1600 * k, hasta: 260, q: 0.7, tipo: 'lowpass' });
    if (k > 0.25) for (const f of [310, 523, 871, 1290]) tono(ctx, b, { f: f * (0.9 + Math.random() * 0.2), t, dur: 0.03, g: 0.07 * k, onda: 'square', caida: 0.1 + 0.25 * k });   // chapa
    if (k > 0.6) for (let i = 0; i < 9; i++) chasquido(ctx, blanco, b, { t: t + 0.04 + Math.random() * 0.4, dur: 0.05, g: 0.16 * k, f: 4200 + Math.random() * 3800, q: 9 });   // vidrios
  }

  // Trueno a `km` de distancia: cuanto más lejos, más tarde, más grave y más largo.
  trueno(km) {
    if (!this._listo()) return;
    const { ctx, rosa, blanco, busVivo: b } = this, t = ctx.currentTime + km / 0.343, cerca = 1 / (1 + km * 0.7);
    if (km < 1.6) chasquido(ctx, blanco, b, { t, dur: 0.35, g: 0.5 * cerca, f: 2400, hasta: 300, q: 0.5, tipo: 'lowpass' });
    const n = 5 + Math.round(km);
    for (let i = 0; i < n; i++) chasquido(ctx, rosa, b, { t: t + i * (0.22 + Math.random() * 0.2), dur: 0.55, ataque: 0.06, g: 1.5 * cerca * (1 - i / (n + 2)) * (0.6 + Math.random() * 0.6), f: 420 * cerca + 90, hasta: 70, q: 0.6, tipo: 'lowpass' });
  }

  bocina(activa) {
    if (!activa) {
      if (!this.pito) return;
      const { g, osc } = this.pito, t = this.ctx.currentTime;
      g.gain.cancelScheduledValues(t);
      g.gain.setTargetAtTime(0, t, 0.018);
      osc.forEach((o) => o.stop(t + 0.15));
      this.pito = null;
      return;
    }
    if (this.pito || !this._listo()) return;
    const { ctx } = this, g = ganancia(ctx, 0, this.busVivo), f = filtro(ctx, 'bandpass', 1300, 0.55, g);
    const base = 395 * (this.tamano < 0.7 ? 0.55 : 1);
    const osc = [1, 1.26].map((k) => {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = base * k;
      o.connect(f);
      o.start();
      return o;
    });
    g.gain.setTargetAtTime(0.3, ctx.currentTime, 0.012);
    this.pito = { g, osc };
  }

  sirena(activa, distancia = 0) {
    if (!activa) {
      if (!this.ulular) return;
      const { g, osc } = this.ulular, t = this.ctx.currentTime;
      g.gain.cancelScheduledValues(t);
      g.gain.setTargetAtTime(0, t, 0.12);
      osc.forEach((o) => o.stop(t + 0.8));
      this.ulular = null;
      return;
    }
    if (!this._listo()) return;
    const { ctx } = this;
    if (!this.ulular) {
      const g = ganancia(ctx, 0, this.busVivo), aire = filtro(ctx, 'lowpass', 3000, 0.4, g);
      const o = ctx.createOscillator(), vaiven = ctx.createOscillator();
      o.type = 'square';
      o.frequency.value = 940;
      vaiven.type = 'triangle';
      vaiven.frequency.value = 0.42;
      vaiven.connect(ganancia(ctx, 370, o.frequency));
      o.connect(ganancia(ctx, 0.5, aire));
      o.start(); vaiven.start();
      this.ulular = { g, aire, osc: [o, vaiven] };
    }
    const d = Math.max(0, distancia);
    this._suave(this.ulular.g.gain, 0.62 / (1 + (d / 45) ** 1.5), 0.15);
    this._suave(this.ulular.aire.frequency, 500 + 3200 / (1 + d / 90), 0.15);
  }

  paso(k = 1) {
    if (!this._listo()) return;
    const t = this.ctx.currentTime;
    this.pie ^= 1;
    chasquido(this.ctx, this.blanco, this.busEfectos, { t, dur: 0.06, g: 0.42 * k, f: this.pie ? 620 : 540, q: 0.9 });
    chasquido(this.ctx, this.blanco, this.busEfectos, { t: t + 0.045, dur: 0.04, g: 0.16 * k, f: 1900, q: 0.8 });
  }

  // Palomas que levantan vuelo: una rafaga de aletazos que se apaga. d = distancia en metros
  aleteo(d) {
    if (!this._listo() || d > 45) return;
    const { ctx, blanco, busEfectos: b } = this, t = ctx.currentTime, g = 0.34 / (1 + d / 7);
    for (let i = 0; i < 22; i++) { const k = i / 22; chasquido(ctx, blanco, b, { t: t + k * 1.3 + Math.random() * 0.05, dur: 0.05, ataque: 0.008, g: g * (1 - k) ** 1.4 * (0.5 + Math.random() * 0.5), f: 700 + Math.random() * 900, q: 0.7 }); }
  }

  // Dos ladridos cortos; un perro grande ladra mas grave. d = distancia en metros
  ladrido(d, talla = 1) {
    if (!this._listo() || d > 90) return;
    const { ctx, blanco, busEfectos: b } = this, t0 = ctx.currentTime, g = 0.3 / (1 + d / 10), f = 430 / talla;
    for (const q of [0, 0.24 + Math.random() * 0.1]) {
      tono(ctx, b, { f, hasta: f * 0.55, t: t0 + q, dur: 0.11, g: g * 0.8, onda: 'sawtooth', caida: 0.07 });
      chasquido(ctx, blanco, b, { t: t0 + q, dur: 0.1, ataque: 0.01, g, f: f * 2.6, hasta: f * 1.5, q: 1.6 });
    }
  }

  // Puertas del trole: soplido de aire y dos notas. d = distancia en metros
  puertasTrole(abre, d) {
    if (!this._listo() || d > 60) return;
    const { ctx, blanco, busEfectos: b } = this, t = ctx.currentTime, g = 1 / (1 + d / 9);
    chasquido(ctx, blanco, b, { t, dur: 0.55, ataque: 0.04, g: 0.3 * g, f: abre ? 3400 : 1500, hasta: abre ? 1100 : 3000, q: 0.8 });
    for (const [f, q] of abre ? [[659, 0], [523, 0.22]] : [[523, 0], [523, 0.2]]) tono(ctx, b, { f, t: t + 0.15 + q, dur: 0.12, g: 0.09 * g, caida: 0.15 });
  }

  puerta() {
    if (!this._listo()) return;
    const { ctx, busEfectos: b, blanco } = this, t = ctx.currentTime;
    chasquido(ctx, blanco, b, { t, dur: 0.02, g: 0.22, f: 2600, q: 2 });
    tono(ctx, b, { f: 135, hasta: 52, t: t + 0.09, dur: 0.12, g: 0.55, ataque: 0.002, caida: 0.07 });
    chasquido(ctx, blanco, b, { t: t + 0.09, dur: 0.1, g: 0.4, f: 520, q: 0.8, tipo: 'lowpass' });
    chasquido(ctx, blanco, b, { t: t + 0.13, dur: 0.02, g: 0.12, f: 3100, q: 3 });
  }

  // 'mover' | 'aceptar' | 'atras' | 'info' | 'exito' | 'alerta' | 'dinero'
  ui(tipo) {
    if (!this._listo()) return;
    const NOTAS = {
      mover: [[660, 0, 0.02, 0.035]], aceptar: [[523, 0, 0.04, 0.09], [784, 0.06, 0.07, 0.09]], atras: [[523, 0, 0.04, 0.08], [392, 0.06, 0.06, 0.08]],
      info: [[698, 0, 0.08, 0.08]], exito: [[523, 0, 0.09, 0.1], [659, 0.1, 0.09, 0.1], [880, 0.2, 0.22, 0.1]],
      alerta: [[311, 0, 0.11, 0.13], [294, 0.16, 0.16, 0.13]], dinero: [[1175, 0, 0.03, 0.08], [1568, 0.07, 0.2, 0.08]],
    };
    const t = this.ctx.currentTime;
    for (const [f, d, dur, g] of NOTAS[tipo] || NOTAS.info) tono(this.ctx, this.busEfectos, { f, t: t + d, dur, g, onda: 'triangle', caida: 0.07 });
  }

  // ---------- radio y volumen ----------
  // radio() o radio(true): siguiente. radio('nombre'): esa. radio(false): solo consulta. Devuelve el nombre.
  radio(siguiente = true) {
    if (typeof siguiente === 'string') this.emisora = Math.max(0, DIAL.indexOf(siguiente));
    else if (siguiente) this.emisora = (this.emisora + 1) % DIAL.length;
    this._sintonizar();
    return DIAL[this.emisora];
  }

  _sintonizar() {
    const idx = this.emisora < EMISORAS.length ? this.emisora : -1;
    const em = idx >= 0 ? EMISORAS[idx] : null;
    this.vivoOk = false;
    if (this.vivo) {
      this.vivo.pause();
      if (em?.url && this.ctx) {   // antes de pulsar Jugar no se conecta a nada
        this.vivo.src = em.url;
        this._volVivo();
        this.vivo.play().catch(() => {});
      } else {
        this.vivo.removeAttribute('src');
        this.vivo.load();
      }
    }
    if (this.musica) this.musica.sintonizar(idx);
    this._volumen();
  }

  _volVivo() {
    if (!this.vivo) return;
    const v = Math.max(0, Math.min(1, (this.vol.general ** 2) * (this.vol.radio ** 2) * 1.15));
    this.vivo.volume = v;
  }

  volumen(v = {}) {
    for (const k in this.vol) if (Number.isFinite(v[k])) this.vol[k] = lim(v[k]);
    this._volumen();
    this._volVivo();
  }

  _volumen() {
    if (!this.ctx) return;
    const { general, efectos, radio } = this.vol;               // curva cuadrática: más natural al oído
    this._suave(this.maestro.gain, general ** 2 * 1.3, 0.04);
    this._suave(this.busEfectos.gain, efectos ** 2, 0.04);
    this._suave(this.busRadio.gain, this.vivoOk ? 0 : radio ** 2 * 1.4, 0.08);
  }
}
