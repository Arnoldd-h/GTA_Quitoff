// HUD de juego: rellena el DOM una vez y luego solo toca lo que cambia de valor.
import { Minimapa } from './minimapa.js';
import { EMISORAS, RADIO_APAGADA } from '../audio/emisoras.js';

// Perfil del Pichincha: de izquierda (ralentí) a derecha (corte de encendido).
const PERFIL = [[0, 96], [22, 90], [40, 92], [66, 78], [88, 81], [112, 64], [130, 66], [152, 46], [170, 49], [190, 30],
  [204, 34], [222, 14], [232, 19], [244, 8], [256, 20], [270, 17], [284, 33], [300, 38]];
const ruta = (dy) => PERFIL.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y + dy}`).join('');
const vuelta = (dy) => [...PERFIL].reverse().map(([x, y]) => `L${x} ${y + dy}`).join('');
const BANDA = ruta(2) + vuelta(13) + 'Z';
const banda = (clase) => `<svg class="${clase}" viewBox="0 0 300 190" preserveAspectRatio="none" aria-hidden="true">
  <path d="${BANDA}"/><path class="iu-corte" d="${BANDA}" clip-path="url(#iu-zona-roja)"/></svg>`;

const puntas = Array.from({ length: 16 }, (_, i) => {
  const a = (i * Math.PI) / 8, r = i % 2 ? 7.4 : 10.5;
  return `${(12 + Math.sin(a) * r).toFixed(1)},${(12 - Math.cos(a) * r).toFixed(1)}`;
}).join(' ');

export const HTML_HUD = `
<div class="iu-hud" hidden>
  <svg width="0" height="0" class="iu-defs" aria-hidden="true"><clipPath id="iu-zona-roja"><rect x="246" y="0" width="54" height="190"/></clipPath></svg>
  <section class="iu-mision iu-esmalte" hidden aria-label="Misión">
    <h2 data-r="misTitulo"></h2><p data-r="misObjetivo"></p>
    <p class="iu-mision-datos"><span data-r="misDistancia"></span><strong data-r="misTiempo" hidden></strong></p>
  </section>
  <div class="iu-local iu-loza" data-r="local" hidden></div>
  <div class="iu-derecha">
    <div class="iu-hora-dinero"><span class="iu-tiempo" data-r="fps"></span><span class="iu-tiempo" data-r="tiempo"></span><span class="iu-hora" data-r="hora"></span><span class="iu-dinero" data-r="dinero"></span></div>
    <div class="iu-clima" data-r="climaPanel" role="group" aria-label="Clima">
      <button type="button" data-clima="soleado" title="Soleado" aria-label="Soleado">☀</button>
      <button type="button" data-clima="atardecer" title="Atardecer" aria-label="Atardecer">🌇</button>
      <button type="button" data-clima="niebla" title="Niebla" aria-label="Niebla">🌫</button>
      <button type="button" data-clima="tormenta" title="Tormenta" aria-label="Tormenta">⛈</button>
      <button type="button" data-clima="noche" title="Noche" aria-label="Noche">🌙</button>
      <span class="iu-clima-nombre" data-r="climaNombre"></span><kbd>C</kbd>
      <button type="button" data-heli="1" title="Pedir helicóptero (G)" aria-label="Pedir helicóptero">🚁</button><kbd>G</kbd>
    </div>
    <div class="iu-atm" data-r="atmDatos"></div>
    <div class="iu-busqueda" data-r="busqueda" role="img" hidden>${`<svg viewBox="0 0 24 24"><polygon points="${puntas}"/></svg>`.repeat(5)}</div>
    <div class="iu-mensajes" data-r="mensajes" role="status"></div>
  </div>
  <div class="iu-emisora iu-esmalte" data-r="emisora" role="status" hidden>
    <p class="iu-emisora-nombre" data-r="emNombre"></p><p data-r="emFrase"></p>
    <div class="iu-dial" aria-hidden="true"><i data-r="emAguja"></i></div>
  </div>
  <div class="iu-minimapa" data-r="caja" aria-hidden="true">
    <canvas class="iu-mini-mapa" data-r="lienzo"></canvas><canvas class="iu-mini-anillo" data-r="anillo"></canvas>
    <b class="iu-norte"><span data-r="norte">N</span></b>
  </div>
  <div class="iu-calle iu-loza" data-r="placa"><p data-r="calle"></p><p class="iu-barrio" data-r="barrio"></p></div>
  <p class="iu-dialogo iu-esmalte" data-r="dialogo" role="status" hidden><strong></strong><span></span></p>
  <p class="iu-ayuda iu-loza" data-r="ayuda" role="status" hidden></p>
  <div class="iu-tablero">
    <div class="iu-monte" data-r="monte">
      <svg viewBox="0 0 300 190" preserveAspectRatio="none" aria-hidden="true"><path class="iu-monte-cuerpo" d="${ruta(0)}L300 190L0 190Z"/></svg>
      ${banda('iu-rpm')}
      <div class="iu-rpm-luz" data-r="rpmFuera"><div data-r="rpmDentro">${banda('iu-rpm iu-rpm-viva')}</div></div>
      <span class="iu-marcha" data-r="marcha"></span>
      <span class="iu-velocidad" data-r="velocidad"></span><span class="iu-kmh">km/h</span>
    </div>
    <div class="iu-estado">
      <span>Vida</span><i class="iu-barra"><i data-r="vida"></i></i>
      <span class="iu-solo-auto" data-r="vehiculo"></span><i class="iu-barra iu-solo-auto"><i data-r="danio"></i></i>
    </div>
  </div>
  <div class="iu-ficha iu-loza" data-r="ficha" role="status" hidden><p data-r="fiPaso"></p><h2 data-r="fiNombre"></h2><p data-r="fiTexto"></p></div>
  <i class="iu-mira" data-r="mira" aria-hidden="true"></i>
  <div class="iu-titular" data-r="titular" role="status" hidden><p data-r="titTexto"></p><p data-r="titSub"></p></div>
</div>`;

const ICONO = { info: 'i', exito: '✓', alerta: '!', dinero: '$' };
const miles = (n) => String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+$)/g, '.');
export const distancia = (m) => (m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(1).replace('.', ',')} km`);
const dos = (n) => (n < 10 ? '0' : '') + n;

export class Hud {
  constructor(raiz, teselas, mapa, onClima) {
    this.raiz = raiz;
    const r = this.r = {};
    raiz.querySelectorAll('[data-r]').forEach((n) => { r[n.dataset.r] = n; });
    this.panelMision = raiz.querySelector('.iu-mision');
    this.climaBotones = [...r.climaPanel.querySelectorAll('button[data-clima]')];
    r.climaPanel.addEventListener('click', (ev) => {
      const btnH = ev.target.closest('button[data-heli]');
      if (btnH) { btnH.blur(); window.J?.invocarHelicoptero?.(); return; }
      const btn = ev.target.closest('button[data-clima]');
      if (!btn) return;
      const id = btn.dataset.clima;
      btn.blur();
      onClima?.(id);
    });
    this.mini = new Minimapa(r, teselas, mapa.hitos || []);
    this.v = {};                 // últimos valores escritos
    this.t = 0;
    this.lento = 0;
    this.plazos = {};
  }

  ver(si) {
    if (this.raiz.hidden === !si) return;
    this.raiz.hidden = !si;
    if (si) this.mini.medir();
  }

  _cambia(clave, valor) {
    if (this.v[clave] === valor) return false;
    this.v[clave] = valor;
    return true;
  }

  _texto(clave, valor) {
    if (this._cambia(clave, valor)) this.r[clave].textContent = valor;
  }

  _escala(clave, valor) {          // 0..1 en pasos de 1/200
    const p = Math.round(Math.max(0, Math.min(1, valor)) * 200) / 200;
    if (this._cambia(clave, p)) this.r[clave].style.transform = `scaleX(${p})`;
  }

  actualizar(e, dt, destino, trazo) {
    this.t += dt;
    if (this._cambia('interior', e.interior || null)) {
      this.raiz.classList.toggle('iu-interior', !!e.interior);
      this.r.local.hidden = !e.interior;
      this._texto('local', e.interior || '');
      this.lento = 0;
    }
    if (!e.interior) this.mini.dibujar(e, this.t, dt, destino, trazo);

    const { r } = this;
    if (this._cambia('modo', e.modo)) this.raiz.classList.toggle('iu-a-pie', e.modo === 'pie');
    if (e.modo === 'auto') {
      this._texto('velocidad', Math.round(Math.abs(e.velocidad)));
      this._texto('marcha', e.marcha);
      const rpm = Math.round(Math.max(0, Math.min(1, e.rpm)) * 250) / 250;
      if (this._cambia('rpm', rpm)) {       // ventana que se abre: dos transformaciones, cero repintado
        r.rpmFuera.style.transform = `translateX(${(rpm - 1) * 100}%)`;
        r.rpmDentro.style.transform = `translateX(${(1 - rpm) * 100}%)`;
      }
    }

    if (this._cambia('mira', !!e.apunta)) r.mira.classList.toggle('iu-visible', !!e.apunta);
    if (this._cambia('climaId', e.climaId ?? null)) { this.climaBotones.forEach((b) => { b.classList.toggle('iu-activo', b.dataset.clima === e.climaId); b.setAttribute('aria-pressed', String(b.dataset.clima === e.climaId)); }); }
    if (e.climaNombre != null) this._texto('climaNombre', e.climaNombre);

    this.lento -= dt;
    if (this.lento > 0) return;
    this.lento = 0.12;                      // el resto, unas 8 veces por segundo
    this._escala('vida', e.vida / 100);
    this._escala('danio', 1 - e.danio / 100);
    if (this._cambia('vidaBaja', e.vida < 30)) r.vida.classList.toggle('iu-bajo', e.vida < 30);
    if (this._cambia('danioAlto', e.danio > 70)) r.danio.classList.toggle('iu-bajo', e.danio > 70);
    this._texto('vehiculo', e.vehiculo || 'Auto');
    if (e.atm) {
      const a = e.atm;
      this._texto('atmDatos', `${a.tempC.toFixed(1)} °C · ρ ${a.densidadAire.toFixed(2)} kg/m³ · ${Math.round(a.presionHPa)} hPa · ${Math.round(a.altitud)} m`);
    }
    const minutos = Math.floor((((e.hora % 24) + 24) % 24) * 60);
    if (this._cambia('minutos', minutos)) this._texto('hora', `${dos(Math.floor(minutos / 60))}:${dos(minutos % 60)}`);
    this._texto('fps', this.cuadros && e.fps ? `${Math.round(e.fps)} c/s` : '');
    this._texto('tiempo', e.tiempo ? `${e.tiempo}, ${Math.round(e.temp)} °C` : '');
    if (this._cambia('monto', e.dinero)) this._texto('dinero', e.dinero == null ? '' : `${e.dinero < 0 ? '−' : ''}$${miles(e.dinero)}`);
    if (this._cambia('nivel', e.busqueda | 0)) {
      const n = this.v.nivel;
      r.busqueda.hidden = !n;
      r.busqueda.setAttribute('aria-label', `Nivel de búsqueda ${n} de 5`);
      [...r.busqueda.children].forEach((s, i) => s.classList.toggle('iu-activa', i < n));
    }
    this._mision(e);
    this._calle(e);
  }

  _mision(e) {
    const m = e.mision;
    if (this._cambia('hayMision', !!m)) this.panelMision.hidden = !m;
    if (!m) return;
    this._texto('misTitulo', m.titulo || '');
    this._texto('misObjetivo', m.objetivo || '');
    this._texto('misDistancia', Number.isFinite(m.x) ? `A ${distancia(Math.hypot(m.x - e.x, m.z - e.z))}` : '');
    const hay = m.tiempo !== null && m.tiempo !== undefined;
    if (this._cambia('hayTiempo', hay)) this.r.misTiempo.hidden = !hay;
    if (!hay) { this.panelMision.classList.remove('iu-apuro'); return; }
    const s = Math.max(0, Math.ceil(m.tiempo));
    this._texto('misTiempo', `${Math.floor(s / 60)}:${dos(s % 60)}`);
    if (this._cambia('apuro', s <= 10)) this.panelMision.classList.toggle('iu-apuro', s <= 10);
  }

  _calle(e) {
    const calle = e.calle || '', barrio = e.barrio || '';
    const nueva = this._cambia('nomCalle', calle), otro = this._cambia('nomBarrio', barrio);
    if (!(nueva || otro) || !(calle || barrio)) return;
    this.r.calle.textContent = calle || barrio;
    this.r.barrio.textContent = calle ? barrio : '';
    this._mostrarUnRato('placa', 5000);
  }

  // Clase 'iu-visible' durante un rato; vuelve a contar si se llama otra vez.
  _mostrarUnRato(clave, ms, alAcabar) {
    const n = this.r[clave];
    clearTimeout(this.plazos[clave]);
    n.hidden = false;
    requestAnimationFrame(() => n.classList.add('iu-visible'));
    this.plazos[clave] = setTimeout(() => {
      n.classList.remove('iu-visible');
      if (alAcabar) this.plazos[clave] = setTimeout(alAcabar, 350);
    }, ms);
  }

  mensaje(texto, { tipo = 'info', ms = 4000 } = {}) {
    const lista = this.r.mensajes;
    const n = document.createElement('p');
    n.className = `iu-mensaje iu-${ICONO[tipo] ? tipo : 'info'}`;
    const i = document.createElement('b');
    i.textContent = ICONO[tipo] || 'i';
    i.setAttribute('aria-hidden', 'true');
    n.append(i, document.createTextNode(texto));
    lista.append(n);
    while (lista.children.length > 4) lista.firstChild.remove();
    setTimeout(() => {
      n.classList.add('iu-sale');
      setTimeout(() => n.remove(), 250);
    }, ms);
  }

  titular(texto, subtitulo = '') {
    this.r.titTexto.textContent = texto;
    this.r.titSub.textContent = subtitulo;
    this._mostrarUnRato('titular', 4200, () => { this.r.titular.hidden = true; });
  }

  ficha(nombre, texto, paso, ms = 9000) {
    this.r.fiPaso.textContent = paso;
    this.r.fiNombre.textContent = nombre;
    this.r.fiTexto.textContent = texto;
    this._mostrarUnRato('ficha', ms, () => { this.r.ficha.hidden = true; });
  }

  /** Frase de una conversación, con el nombre de quien habla; sin texto, se quita. */
  dialogo(nombre, texto) {
    const n = this.r.dialogo;
    n.hidden = !texto;
    if (!texto) return;
    n.firstChild.textContent = nombre;
    n.lastChild.textContent = texto;
  }

  ayuda(texto) {
    if (!this._cambia('txtAyuda', texto || null)) return;
    const n = this.r.ayuda;
    n.hidden = !texto;
    n.textContent = '';
    if (!texto) return;
    // "Pulsa F para subir": la tecla se dibuja como tecla.
    const m = /^(.*?\b(?:Pulsa|Mantén|Presiona|Usa)\s+)([A-ZÑ]|Espacio|Esc|Mayús|Intro|Tab)(?![\p{L}])(.*)$/u.exec(texto);
    if (!m) { n.textContent = texto; return; }
    const tecla = document.createElement('kbd');
    tecla.textContent = m[2];
    n.append(m[1], tecla, m[3]);
  }

  emisora(nombre) {
    const em = EMISORAS.find((x) => x.nombre === nombre);
    const { r } = this;
    r.emNombre.textContent = em ? em.nombre : RADIO_APAGADA;
    r.emFrase.textContent = em ? em.frases[Math.floor(Math.random() * em.frases.length)] : '';
    r.emisora.classList.toggle('iu-muda', !em);
    if (em) r.emAguja.style.left = `${((em.frecuencia - 88) / 20) * 100}%`;
    this._mostrarUnRato('emisora', em ? 5200 : 1800, () => { r.emisora.hidden = true; });
  }
}
