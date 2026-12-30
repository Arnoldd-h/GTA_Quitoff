// Menú principal y menú de pausa: misma pieza, distinta lista de entradas.
import { EMISORAS, RADIO_APAGADA } from '../audio/emisoras.js';
import { simbolo } from './marcas.js';

// Mapa de mandos (disposición estándar del navegador). El juego debe usar el mismo.
export const CONTROLES = [
  ['Conducir o caminar', ['W', 'A', 'S', 'D'], 'Palanca izquierda; RT acelera, LT frena'],
  ['Mirar alrededor', ['Ratón'], 'Palanca derecha'],
  ['Acercar o alejar la cámara', ['Rueda'], ''],
  ['Freno de mano o saltar', ['Espacio'], 'A o RB'],
  ['Correr', ['Mayús'], 'Pulsar palanca izquierda'],
  ['Caminar despacio (sí o no)', ['Bloq Mayús'], 'Palanca a medias'],
  ['Agacharse', ['Z'], 'B'],
  ['Mirar sobre el hombro, a pie', ['Botón derecho'], 'LT'],
  ['Cambiar de hombro, a pie', ['Q'], ''],
  ['Mirar atrás', ['X'], 'Pulsar palanca derecha'],
  ['Entrar, salir, conversar, entregar o comprar', ['E'], 'X'],
  ['Modo foto', ['P'], ''],
  ['Subir o bajar del vehículo', ['F'], 'Y'],
  ['Pedir un helicóptero', ['G'], ''],
  ['Helicóptero: subir', ['Espacio', 'E'], 'A'],
  ['Helicóptero: bajar', ['Mayús', 'Q'], 'B'],
  ['Bocina', ['H'], 'X, en vehículo'],
  ['Cambiar de emisora', ['R'], 'Cruceta derecha'],
  ['Cambiar de cámara', ['V'], 'Vista (Back)'],
  ['Cambiar el clima', ['C'], ''],
  ['Luces', ['L'], 'Cruceta arriba'],
  ['Abrir el mapa', ['M'], 'Cruceta abajo'],
  ['Guía a un barrio nuevo', ['N'], 'Menú, Barrios'],
  ['Reaparecer en la vía', ['T'], 'Cruceta izquierda'],
  ['Pausa', ['Esc'], 'Menú (Start)'],
];

const pct = (v) => `${Math.round(v * 100)} %`;
const HORAS = [['dinamica', 'Avanza sola'], [6.25, 'Amanecer, 6:15'], [9, 'Mañana, 9:00'], [12.5, 'Mediodía, 12:30'],
  [16, 'Tarde, 16:00'], [18.1, 'Atardecer, 18:06'], [21, 'Noche, 21:00'], [2, 'Madrugada, 2:00']];

const CLIMAS = [['dinamico', 'Cambia solo'], ['despejado', 'Despejado'], ['nublado', 'Nublado'], ['llovizna', 'Llovizna'], ['lluvia', 'Lluvia'], ['tormenta', 'Tormenta'], ['niebla', 'Niebla']];
const EPOCAS = [['real', 'La fecha de hoy'], ...['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'].map((m, i) => [i, m])];

const CAMPOS = [
  { t: 'Imagen' },
  { k: 'calidad', n: 'Calidad gráfica', op: [['baja', 'Baja'], ['media', 'Media'], ['alta', 'Alta'], ['ultra', 'Ultra']], nota: 'Media equilibra detalle y fluidez. Alta añade texturas 2K para los vecinos, luz volumétrica y reflejos en el piso mojado. Ultra amplía las sombras y afina los reflejos. Reinicia el juego para cargar las texturas del nuevo nivel.' },
  { k: 'distancia', n: 'Distancia de dibujado', min: 400, max: 1500, paso: 50, ver: (v) => `${v} m`, lento: true },
  { k: 'sombras', n: 'Sombras', si: true },
  { k: 'cuadros', n: 'Mostrar cuadros por segundo', si: true },
  { t: 'Ciudad' },
  { k: 'trafico', n: 'Tráfico', min: 0, max: 1, paso: 0.05, ver: pct, lento: true },
  { k: 'hora', n: 'Hora del día', lista: HORAS },
  { k: 'clima', n: 'Clima', lista: CLIMAS },
  { k: 'epoca', n: 'Época del año', lista: EPOCAS },
  { t: 'Sonido' },
  { k: 'volumen.general', n: 'Volumen general', min: 0, max: 1, paso: 0.05, ver: pct },
  { k: 'volumen.efectos', n: 'Efectos', min: 0, max: 1, paso: 0.05, ver: pct },
  { k: 'volumen.radio', n: 'Radio', min: 0, max: 1, paso: 0.05, ver: pct },
  { k: 'radio', n: 'Emisora', lista: [...EMISORAS.map((e) => [e.nombre, `${e.nombre} (${e.genero.toLowerCase()})`]), [RADIO_APAGADA, RADIO_APAGADA]] },
  { t: 'Manejo' },
  { k: 'sensibilidad', n: 'Sensibilidad de la dirección', min: 0.2, max: 2, paso: 0.1, ver: pct },
  { k: 'raton', n: 'Sensibilidad de la cámara', min: 0.2, max: 2, paso: 0.1, ver: pct },
  { k: 'invertir', n: 'Invertir el eje vertical', si: true },
  { k: 'camara', n: 'Cámara', op: [['cercana', 'Cercana'], ['media', 'Media'], ['lejana', 'Lejana'], ['interior', 'Interior']] },
];

function campo(c) {
  if (c.t) return `<h3>${c.t}</h3>`;
  const id = `iu-op-${c.k.replace('.', '-')}`;
  if (c.op) {
    return `<fieldset class="iu-campo"><legend>${c.n}</legend><div class="iu-segmentos">${c.op.map(([v, n]) =>
      `<label><input type="radio" name="${id}" data-k="${c.k}" value="${v}"><span>${n}</span></label>`).join('')}</div>${c.nota ? `<small>${c.nota}</small>` : ''}</fieldset>`;
  }
  let control;
  if (c.si) control = `<input type="checkbox" role="switch" id="${id}" data-k="${c.k}">`;
  else if (c.lista) control = `<select id="${id}" data-k="${c.k}">${c.lista.map(([v, n]) => `<option value="${v}">${n}</option>`).join('')}</select>`;
  else control = `<input type="range" id="${id}" data-k="${c.k}" min="${c.min}" max="${c.max}" step="${c.paso}"><output for="${id}"></output>`;
  return `<div class="iu-campo"><label for="${id}">${c.n}</label><div>${control}</div></div>`;
}

const tecla = (t) => `<kbd>${t}</kbd>`;
const PANELES = {
  mapa: `<div class="iu-mapa"><canvas tabindex="0" role="application" aria-label="Mapa de Quito. Flechas para moverte, más y menos para acercar, Intro para poner el destino en la mira."></canvas>
    <div class="iu-mapa-botones"><button type="button" data-m="mas" aria-label="Acercar">+</button><button type="button" data-m="menos" aria-label="Alejar">−</button>
      <button type="button" data-m="centrar">Volver a mi posición</button><button type="button" data-m="quitar" hidden>Quitar destino</button></div>
    <p class="iu-mapa-pie"><span class="iu-regla"></span><span data-m="texto"></span></p></div>`,
  barrios: `<h2>Explora la ciudad</h2><p class="iu-exp-total"></p><ul class="iu-barrios"></ul>`,
  controles: `<h2>Controles</h2><table class="iu-controles"><thead><tr><th scope="col">Acción</th><th scope="col">Teclado</th><th scope="col">Mando</th></tr></thead><tbody>${
    CONTROLES.map(([n, t, m], i) => `<tr><th scope="row">${n}</th><td>${t.map(tecla).join('')}${i ? '' : ' o flechas'}</td><td>${m}</td></tr>`).join('')}</tbody></table>`,
  actividades: '', paseos: '', personaje: '', garaje: '', album: '', partidas: '',
  opciones: `<h2>Opciones</h2><form class="iu-opciones">${CAMPOS.map(campo).join('')}</form>`,
  creditos: `<h2>Créditos</h2><div class="iu-creditos">
    <p>Quito a escala real, del Panecillo a La Carolina, hecho para recorrerse manejando.</p>
    <dl><dt>Calles, edificios y barrios</dt><dd>© colaboradores de OpenStreetMap (ODbL)</dd>
    <dt>Edificios añadidos</dt><dd>Microsoft Global ML Building Footprints (ODbL)</dd>
    <dt>Relieve</dt><dd>AWS Terrain Tiles / SRTM</dd>
    <dt>Texturas</dt><dd>ambientCG (CC0)</dd>
    <dt>Motor gráfico</dt><dd>Three.js, licencia MIT</dd>
    <dt>Música y sonido</dt><dd>Los efectos se generan mientras juegas. Las emisoras son radios reales de Ecuador que se escuchan en vivo por internet; sin conexión suena música generada por el juego. Las frases de los locutores son inventadas.</dd>
    <dt>Color de laderas y vegetación</dt><dd>Imágenes satelitales Esri World Imagery (Esri, Maxar, Earthstar Geographics)</dd></dl>
    <p>Los personajes y los rótulos comerciales son ficticios.</p></div>`,
};

const ENTRADAS = {
  inicio: [['jugar', 'Jugar'], ['actividades', 'Actividades'], ['barrios', 'Barrios'], ['paseos', 'Paseos'], ['personaje', 'Personaje'], ['garaje', 'Garaje'], ['album', 'Álbum'], ['partidas', 'Partidas'], ['controles', 'Controles'], ['opciones', 'Opciones'], ['creditos', 'Créditos']],
  pausa: [['reanudar', 'Reanudar'], ['mapa', 'Mapa'], ['actividades', 'Actividades'], ['barrios', 'Barrios'], ['paseos', 'Paseos'], ['personaje', 'Personaje'], ['garaje', 'Garaje'],
    ['album', 'Álbum'], ['partidas', 'Partidas'], ['reaparecer', 'Reaparecer en la vía'],
    ['controles', 'Controles'], ['opciones', 'Opciones'], ['creditos', 'Créditos']],
};
const LEYENDA = [['destino', 'Tu destino'], ['mision', 'Objetivo'], ['comercio', 'Comercio'], ['policia', 'Patrulla'], ['taller', 'Taller'], ['hito', 'Lugar destacado'], ['recorrida', 'Calle recorrida']];
const ES_PANEL = (id) => id in PANELES;

export class Menu {
  constructor(raiz, opciones, { alAccion, alCambiar, alSonar, mapaGrande, alListar, alBarrio, alPanel }) {
    Object.assign(this, { raiz, opciones, alAccion, alSonar, alListar, alPanel });
    this.modo = null;
    this.nav = raiz.querySelector('.iu-entradas');
    this.panel = raiz.querySelector('.iu-panel');
    this.secciones = {};
    for (const id in PANELES) {
      const s = document.createElement('section');
      s.className = `iu-seccion iu-seccion-${id}`;
      s.hidden = true;
      s.innerHTML = PANELES[id];
      this.panel.append(s);
      this.secciones[id] = s;
    }
    this.mapaGrande = mapaGrande(this.secciones.mapa.querySelector('.iu-mapa'));
    this.leyenda = raiz.querySelector('.iu-leyenda');
    this.leyenda.append(...LEYENDA.map(([tipo, n]) => {
      const li = document.createElement('li');
      const copia = document.createElement('canvas');
      copia.width = copia.height = 40;
      const c = copia.getContext('2d');
      if (tipo === 'recorrida') { c.strokeStyle = '#4fd08c'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(6, 20); c.lineTo(34, 20); c.stroke(); } else c.drawImage(simbolo(tipo, 40), 0, 0);
      li.append(copia, n);
      return li;
    }));
    this._formulario(alCambiar);
    this.secciones.barrios.addEventListener('click', (e) => { const b = e.target.closest('button[data-i]'); if (b) { alSonar('aceptar'); alBarrio(+b.dataset.i, b.dataset.v === '1'); } });

    this.nav.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (b) this.elegir(b.dataset.id);
    });
    this.nav.addEventListener('focusin', () => alSonar('mover'));
    // Con el menú abierto las teclas son suyas: el juego no las ve.
    window.addEventListener('keydown', (e) => this._tecla(e), true);
  }

  get abierto() { return this.modo !== null; }

  abrir(modo, estado) {
    this.modo = modo;
    this.abiertoEn = performance.now();
    this.raiz.hidden = false;
    this.raiz.dataset.modo = modo;
    this.raiz.setAttribute('aria-label', modo === 'inicio' ? 'Menú principal' : 'Juego en pausa');
    this.nav.replaceChildren(...ENTRADAS[modo].map(([id, n]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.id = id;
      b.textContent = n;
      return b;
    }));
    this.mostrar(modo === 'pausa' ? 'mapa' : null);
    if (modo === 'pausa') this.mapaGrande.abrir(estado);
    this.nav.firstElementChild.focus({ preventScroll: true });
    this._mando();
  }

  cerrar() {
    if (!this.abierto) return;
    this.modo = null;
    this.alPanel(null);
    this.raiz.hidden = true;
    clearInterval(this.sondeo);
    if (this.raiz.contains(document.activeElement)) document.activeElement.blur();
  }

  mostrar(id) {
    this.vista = id;
    this.panel.hidden = !id;
    this.raiz.classList.toggle('iu-con-panel', !!id);
    for (const k in this.secciones) this.secciones[k].hidden = k !== id;
    for (const b of this.nav.children) {
      if (ES_PANEL(b.dataset.id)) b.setAttribute('aria-expanded', b.dataset.id === id);
    }
    this.leyenda.hidden = id !== 'mapa';
    if (id === 'mapa') this.mapaGrande.medir();
    if (id === 'barrios') this._barrios();
    this.alPanel(id, this.secciones[id]);
    this.panel.scrollTop = 0;
  }

  // Barrios de toda la zona, del más cercano al más lejano.
  _barrios() {
    const d = this.alListar();
    if (!d) return;
    const s = this.secciones.barrios, num = (v, k = 0) => v.toFixed(k).replace('.', ',');
    s.querySelector('.iu-exp-total').textContent = `Has recorrido ${num(d.km, 1)} de ${num(d.kmTotal)} km de calles (${d.pct} %) y conoces ${d.conocidos} de ${d.barrios.length} barrios.`;
    s.querySelector('.iu-barrios').replaceChildren(...d.barrios.map((b) => {
      const li = document.createElement('li');
      li.innerHTML = '<div><strong></strong><span></span></div><i class="iu-exp-barra"><i></i></i>';
      li.querySelector('strong').textContent = b.n;
      li.querySelector('span').textContent = `${b.aqui ? 'Estás aquí' : `a ${b.d < 1000 ? `${Math.round(b.d / 50) * 50} m` : `${num(b.d / 1000, 1)} km`}`}, ${b.pct} % de ${num(b.km, 1)} km`;
      li.querySelector('.iu-exp-barra i').style.width = `${b.pct}%`;
      for (const [v, t] of [['0', 'Guiarme'], ['1', 'Viajar']]) { const q = document.createElement('button'); q.type = 'button'; q.dataset.i = b.i; q.dataset.v = v; q.textContent = t; q.setAttribute('aria-label', `${t}: ${b.n}`); li.append(q); }
      return li;
    }));
  }

  elegir(id) {
    this.alSonar('aceptar');
    if (!ES_PANEL(id)) return this.alAccion(id);
    this.mostrar(this.vista === id && this.modo === 'inicio' ? null : id);
  }

  _atras() {
    this.alSonar('atras');
    if (this.panel.contains(document.activeElement)) {
      (this.nav.querySelector(`[data-id="${this.vista}"]`) || this.nav.firstElementChild).focus();
    } else if (this.modo === 'pausa') this.alAccion('reanudar');
    else if (this.vista) this.mostrar(null);
  }

  _enfocables() {
    return [...this.raiz.querySelectorAll('button,select,input,a[href],canvas[tabindex]')].filter((n) => n.offsetParent && !(n.type === 'radio' && !n.checked));   // de cada grupo, solo la opción marcada
  }

  _tecla(e) {
    if (!this.abierto || e.timeStamp <= this.abiertoEn) return;   // la misma pulsación que abrió el menú no lo cierra
    e.stopImmediatePropagation();
    const activo = document.activeElement, enNav = this.nav.contains(activo), k = e.key;
    if (k === 'Escape') { e.preventDefault(); this._atras(); return; }
    if ((k === 'm' || k === 'M') && this.modo === 'pausa' && !e.repeat) { e.preventDefault(); this.alAccion('reanudar'); return; }
    if (activo === this.mapaGrande.lienzo && this.mapaGrande.tecla(k)) { e.preventDefault(); return; }
    if (k === 'Tab') {                                            // el foco no sale del menú
      const f = this._enfocables(), i = f.indexOf(activo);
      if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f.at(e.shiftKey ? -1 : 0)?.focus(); }
      return;
    }
    if (enNav && (k === 'ArrowDown' || k === 'ArrowUp')) { e.preventDefault(); this._mover(k === 'ArrowDown' ? 1 : -1); }
    else if (enNav && k === 'ArrowRight' && this.vista) { e.preventDefault(); this._entrar(); }
    else if (!enNav && !this.panel.contains(activo) && k.startsWith('Arrow')) { e.preventDefault(); this.nav.firstElementChild.focus(); }
  }

  _mover(paso) {
    const b = [...this.nav.children], i = b.indexOf(document.activeElement);
    b[(i + paso + b.length) % b.length].focus();
  }

  _entrar() {
    this._enfocables().find((n) => this.panel.contains(n))?.focus();
  }

  // Cruceta o palanca para moverse, A para elegir, B para volver.
  _mando() {
    clearInterval(this.sondeo);
    let antes = null;
    this.sondeo = setInterval(() => {
      const p = navigator.getGamepads?.().find((g) => g && g.connected);
      if (!p) return;
      const y = p.axes[1] || 0, x = p.axes[0] || 0, b = (i) => !!p.buttons[i]?.pressed;
      const ya = { arriba: b(12) || y < -0.6, abajo: b(13) || y > 0.6, izq: b(14) || x < -0.6, der: b(15) || x > 0.6, a: b(0), b: b(1) };
      const pulsa = (k) => antes && ya[k] && !antes[k];
      const enNav = this.nav.contains(document.activeElement), n = document.activeElement;
      if (pulsa('b')) this._atras();
      else if (pulsa('a')) { if (n === this.mapaGrande.lienzo) this.mapaGrande.tecla('Enter'); else n?.click?.(); }
      else if (n === this.mapaGrande.lienzo) {
        for (const [k, t] of [['arriba', 'ArrowUp'], ['abajo', 'ArrowDown'], ['izq', 'ArrowLeft'], ['der', 'ArrowRight']]) if (ya[k]) this.mapaGrande.tecla(t);
      } else if (pulsa('abajo') || pulsa('arriba')) {
        const paso = ya.abajo ? 1 : -1;
        if (enNav || !this.panel.contains(n)) this._mover(paso);
        else { const f = this._enfocables().filter((q) => this.panel.contains(q)); f[Math.max(0, Math.min(f.length - 1, f.indexOf(n) + paso))]?.focus(); }
      } else if (pulsa('der') || pulsa('izq')) {
        if (enNav) { if (ya.der && this.vista) this._entrar(); }
        else if (n.type === 'range') { ya.der ? n.stepUp() : n.stepDown(); n.dispatchEvent(new Event('input', { bubbles: true })); n.dispatchEvent(new Event('change', { bubbles: true })); }
        else if (n.tagName === 'SELECT') { n.selectedIndex = Math.max(0, Math.min(n.length - 1, n.selectedIndex + (ya.der ? 1 : -1))); n.dispatchEvent(new Event('change', { bubbles: true })); }
        else if (ya.izq) this._atras();
      }
      antes = ya;
    }, 70);
  }

  _formulario(alCambiar) {
    const f = this.secciones.opciones.querySelector('form');
    f.addEventListener('submit', (e) => e.preventDefault());
    const definicion = Object.fromEntries(CAMPOS.filter((c) => c.k).map((c) => [c.k, c]));
    const leer = (n) => {
      const c = definicion[n.dataset.k];
      if (c.si) return n.checked;
      if (c.op) return n.value;
      if (c.lista) return n.value !== '' && !Number.isNaN(+n.value) ? +n.value : n.value;
      return +n.value;
    };
    const salida = (n, c) => {
      if (!c.ver) return;
      n.nextElementSibling.textContent = c.ver(+n.value);
      n.style.setProperty('--lleno', `${((n.value - c.min) / (c.max - c.min)) * 100}%`);
    };
    const alTocar = (e) => {
      const n = e.target, c = definicion[n.dataset.k];
      if (!c) return;
      salida(n, c);
      const rango = !!c.ver;
      if (rango && (c.lento ? e.type === 'input' : e.type === 'change')) return;   // lo caro, solo al soltar
      if (!rango && e.type === 'input') return;
      const [k, sub] = c.k.split('.');
      alCambiar(k, sub ? { ...this.opciones[k], [sub]: leer(n) } : leer(n));
    };
    f.addEventListener('input', alTocar);
    f.addEventListener('change', alTocar);
    this.refrescar = () => {
      for (const n of f.querySelectorAll('[data-k]')) {
        const c = definicion[n.dataset.k], [k, sub] = c.k.split('.');
        const v = sub ? this.opciones[k][sub] : this.opciones[k];
        if (c.si) n.checked = v;
        else if (c.op) n.checked = n.value === v;
        else n.value = v;
        salida(n, c);
      }
    };
    this.refrescar();
  }
}
