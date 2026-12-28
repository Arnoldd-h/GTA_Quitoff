// Fachada de la interfaz: une HUD, menús, mapa y opciones. Es lo único que importa el juego.
import './interfaz.css';
import { Teselas } from './teselas.js';
import { Hud, HTML_HUD } from './hud.js';
import { Menu } from './menu.js';
import { MapaGrande } from './mapa-grande.js';
import { panorama, CUMBRES } from './horizonte.js';
import { leerOpciones, guardarOpciones } from './opciones.js';

const nada = () => {};

const azulejos = `<div class="iu-azulejos" role="img" aria-label="Quito">${[...'QUITO'].map((l) => `
  <svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" class="iu-az-fondo"/>
  <g class="iu-az-dibujo"><path d="M0 26A26 26 0 0 0 26 0M100 26A26 26 0 0 1 74 0M0 74A26 26 0 0 1 26 100M100 74A26 26 0 0 0 74 100"/>
  <path d="M0 15A15 15 0 0 0 15 0M100 15A15 15 0 0 1 85 0M0 85A15 15 0 0 1 15 100M100 85A15 15 0 0 0 85 100"/></g>
  <text x="50" y="71">${l}</text></svg>`).join('')}</div>`;

function htmlCarga() {
  const p = panorama(1600, 260);
  const dibujo = `<svg viewBox="0 0 1600 260" preserveAspectRatio="none" aria-hidden="true"><path class="iu-pan-relleno" d="${p.relleno}"/><path class="iu-pan-nieve" d="${p.nieve}"/><path class="iu-pan-linea" d="${p.linea}"/></svg>`;
  return `<div class="iu-carga" hidden>
    ${azulejos}<p class="iu-lema">Del Panecillo a La Carolina</p>
    <div class="iu-panorama" role="progressbar" aria-label="Carga" aria-valuemin="0" aria-valuemax="100">
      <div class="iu-pan-tenue">${dibujo}</div>
      <div class="iu-pan-fuera"><div>${dibujo}</div></div>
      ${p.nombres.map((c) => `<span style="left:${(c.x / 16).toFixed(2)}%;bottom:${(100 - c.y / 2.6).toFixed(1)}%">${c.n}</span>`).join('')}
    </div>
    <p class="iu-carga-texto"><span></span><b></b></p></div>`;
}

const HTML_MENU = `<div class="iu-menu" role="dialog" aria-modal="true" hidden>
  <svg class="iu-ladera" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
    <path class="iu-ladera-cuerpo" d="M-20 400L46 368L88 376L150 322L186 334L232 282L262 296L300 262L322 280L352 270L402 326L436 332L486 392L528 404L566 456L620 476L664 540L716 566L764 628L832 660L900 716L984 738L1060 762L1130 756L1186 738L1236 700L1284 646L1318 606L1336 598L1352 604L1392 652L1440 704L1492 742L1546 760L1620 766L1620 920L-20 920Z"/>
    <path class="iu-pan-nieve" d="M1262 671L1284 646L1318 606L1336 598L1352 604L1392 652L1412 674L1394 668L1378 684L1360 664L1344 682L1326 662L1308 680L1290 664Z"/></svg>
  <span class="iu-cumbre iu-cumbre-pichincha">Pichincha</span><span class="iu-cumbre iu-cumbre-cotopaxi">Cotopaxi</span>
  <header>${azulejos}<p class="iu-lema">Del Panecillo a La Carolina</p></header>
  <nav class="iu-entradas" aria-label="Menú"></nav>
  <ul class="iu-leyenda" aria-label="Símbolos del mapa" hidden></ul>
  <div class="iu-panel"></div></div>`;

export class Interfaz {
  constructor(contenedor, mapa, retornos = {}) {
    const f = this.f = { alCambiarOpcion: nada, alEmpezar: nada, alReanudar: nada, alPonerDestino: nada, alReaparecer: nada, alBarrio: nada, alPanel: nada, alCambiarClima: nada, alListar: () => null, ...retornos };
    this.opciones = leerOpciones();
    this.destino = null;
    this.trazo = null;
    this.estado = null;

    this.raiz = document.createElement('div');
    this.raiz.className = 'iu';
    this.raiz.lang = 'es';
    this.raiz.innerHTML = HTML_HUD + HTML_MENU + htmlCarga();
    contenedor.append(this.raiz);

    this.teselas = new Teselas(mapa);
    this.hud = new Hud(this.raiz.querySelector('.iu-hud'), this.teselas, mapa, (id) => f.alCambiarClima(id));
    const sonar = (tipo) => contenedor.dispatchEvent(new CustomEvent('interfaz:sonido', { detail: tipo }));
    this.menu = new Menu(this.raiz.querySelector('.iu-menu'), this.opciones, {
      alSonar: sonar,
      mapaGrande: (caja) => new MapaGrande(caja, this.teselas, mapa, (d, nombre) => this._ponerDestino(d, nombre)),
      alCambiar: (clave, valor) => this.opcion(clave, valor),
      alListar: () => f.alListar(),
      alPanel: (id, seccion) => f.alPanel(id, seccion),
      alBarrio: (i, viaja) => { const inicio = this.menu.modo === 'inicio'; this._cerrarMenu(); f.alBarrio(i, viaja); inicio ? f.alEmpezar() : f.alReanudar(); },
      alAccion: (id) => {
        if (id === 'jugar') { this._cerrarMenu(); f.alEmpezar(); }
        else { this._cerrarMenu(); if (id === 'reaparecer') f.alReaparecer(); f.alReanudar(); }
      },
    });
    this.mapaGrande = this.menu.mapaGrande;
    this._botonesMapa();

    this.pantallaCarga = this.raiz.querySelector('.iu-carga');
    const fuera = this.pantallaCarga.querySelector('.iu-pan-fuera');
    this.refCarga = {
      barra: this.pantallaCarga.querySelector('.iu-panorama'), fuera, dentro: fuera.firstElementChild,
      nombres: [...this.pantallaCarga.querySelectorAll('.iu-panorama span')],
      texto: this.pantallaCarga.querySelector('.iu-carga-texto span'), pct: this.pantallaCarga.querySelector('.iu-carga-texto b'),
    };
    this._alMedir = () => { this.hud.mini.medir(); if (this.menu.vista === 'mapa' && this.menu.abierto) this.mapaGrande.medir(); };
    window.addEventListener('resize', this._alMedir);
  }

  // ---------- pantallas ----------
  carga(progreso, texto) {
    const p = Math.max(0, Math.min(1, progreso || 0)), r = this.refCarga;
    this.pantallaCarga.hidden = false;
    r.fuera.style.transform = `translateX(${(p - 1) * 100}%)`;
    r.dentro.style.transform = `translateX(${(1 - p) * 100}%)`;
    r.nombres.forEach((n, i) => n.classList.toggle('iu-visible', p * 360 >= CUMBRES[i].g));
    r.barra.setAttribute('aria-valuenow', Math.round(p * 100));
    r.pct.textContent = `${Math.round(p * 100)} %`;
    if (texto !== undefined) r.texto.textContent = texto;
  }

  mostrarInicio() {
    this.pantallaCarga.hidden = true;
    this.hud.ver(false);
    this.menu.abrir('inicio');
  }

  pausa(activa) {
    if (activa === (this.menu.modo === 'pausa')) return;
    if (!activa) return this._cerrarMenu();
    this.hud.ver(false);
    this.menu.abrir('pausa', this.estado);
    this._textoMapa();
  }

  _cerrarMenu() {
    this.menu.cerrar();
    this.pantallaCarga.hidden = true;
    this.hud.ver(true);
  }

  // ---------- cada cuadro ----------
  actualizar(estado, dt) {
    this.estado = estado;
    if (this.menu.abierto || !this.pantallaCarga.hidden) return;
    if (this.hud.raiz.hidden) this.hud.ver(true);
    this.hud.actualizar(estado, dt, this.destino, this.trazo);
    if (this.destino && Math.hypot(this.destino.x - estado.x, this.destino.z - estado.z) < 18) this._ponerDestino(null);
  }

  // ---------- avisos ----------
  mensaje(texto, opciones) { this.hud.mensaje(texto, opciones); }
  titular(texto, subtitulo) { this.hud.titular(texto, subtitulo); }
  ayuda(texto) { this.hud.ayuda(texto); }
  dialogo(nombre, texto) { this.hud.dialogo(nombre, texto); }
  ficha(nombre, texto, paso, ms) {         // en modo foto el tablero está oculto: se enseña solo la ficha
    this.hud.ficha(nombre, texto, paso, ms);
    this._prestado('.iu-ficha', ms);
  }
  aviso(texto, bien = true) { this.hud.mensaje(texto, { tipo: bien ? 'exito' : 'alerta', ms: 2600 }); this._prestado('.iu-mensajes', 2600); }
  _prestado(sel, ms) {
    if (!this.hud.raiz.hidden) return;
    const P = this.prestados || (this.prestados = new Map());
    let q = P.get(sel);
    if (!q) {
      const n = this.hud.raiz.querySelector(sel), capa = this.raiz.querySelector('.iu-foto');
      if (!n || !capa) return;
      P.set(sel, q = { n, sitio: n.parentNode, tras: n.nextSibling });
      capa.append(n);
    }
    clearTimeout(q.t);
    q.t = setTimeout(() => this.devolver(sel), ms + 500);
  }
  /** Devuelve al tablero lo que se prestó al modo foto. */
  devolver(sel) {
    for (const [k, q] of this.prestados || []) if (!sel || k === sel) { clearTimeout(q.t); q.sitio.insertBefore(q.n, q.tras && q.tras.parentNode === q.sitio ? q.tras : null); this.prestados.delete(k); }
  }
  /** Cierra el menú y vuelve al juego, o lo empieza si aún no había empezado. */
  volver() { const inicio = this.menu.modo === 'inicio'; this._cerrarMenu(); inicio ? this.f.alEmpezar() : this.f.alReanudar(); }
  emisora(nombre) {                       // rótulo de radio con frase del locutor; recuerda la elección
    this.hud.emisora(nombre);
    this.opciones.radio = nombre;
    guardarOpciones(this.opciones);
    this.menu.refrescar();
  }

  ruta(puntos) {
    this.trazo = null;
    if (puntos && puntos.length >= 4) {
      this.trazo = new Path2D();
      this.trazo.moveTo(puntos[0], puntos[1]);
      for (let i = 2; i < puntos.length; i += 2) this.trazo.lineTo(puntos[i], puntos[i + 1]);
    }
    this.mapaGrande.trazo = this.trazo;
    if (this.menu.abierto) this.mapaGrande.repintar();
  }

  // ---------- opciones ----------
  opcion(clave, valor) {                  // cambia, guarda y avisa al juego
    this.opciones[clave] = valor;
    guardarOpciones(this.opciones);
    this.menu.refrescar();
    this.f.alCambiarOpcion(clave, valor);
  }

  aplicarOpciones() {                     // emite todas: útil una vez, al arrancar
    for (const k in this.opciones) this.f.alCambiarOpcion(k, this.opciones[k]);
  }

  // ---------- destino ----------
  _ponerDestino(d, nombre) {
    this.destino = this.mapaGrande.destino = d;
    this.nombreDestino = nombre || null;
    if (!d) this.ruta(null);
    this.f.alPonerDestino(d);
    if (this.menu.abierto) { this._textoMapa(); this.mapaGrande.repintar(); }
  }

  irA(d, nombre) { this._ponerDestino(d, nombre); }

  _botonesMapa() {
    const s = this.menu.secciones.mapa, m = this.mapaGrande;
    this.refMapa = { quitar: s.querySelector('[data-m=quitar]'), texto: s.querySelector('[data-m=texto]') };
    const hacer = { mas: () => m.acercar(1.35), menos: () => m.acercar(1 / 1.35), centrar: () => m.centrar(), quitar: () => { this._ponerDestino(null); m.lienzo.focus(); } };
    s.querySelector('.iu-mapa-botones').addEventListener('click', (e) => hacer[e.target.dataset.m]?.());
  }

  _textoMapa() {
    const { quitar, texto } = this.refMapa, d = this.destino;
    quitar.hidden = !d;
    texto.textContent = d ? `Destino: ${this.nombreDestino || 'punto en el mapa'}. Haz clic en el banderín para quitarlo.`
      : 'Haz clic en el mapa para poner un destino. Arrastra para moverte y usa la rueda para acercar.';
  }
}
