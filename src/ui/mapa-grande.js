// Mapa grande del menú de pausa: arrastrar, rueda o teclas para acercar, clic o Intro para el destino.
// No tiene bucle propio: se repinta cuando algo cambia.
import { TINTA, claseDe } from './teselas.js';
import { simbolo, flecha, pintarRuta, estrella } from './marcas.js';

const PESO = { primary: 3, secondary: 2, tertiary: 1, residential: 0 };
const VISIBLE_DESDE = { 3: 0.16, 2: 0.3, 1: 0.55, 0: 1.1 };   // px/m a partir del cual se rotula cada jerarquía
const LETRA = '"Bahnschrift","DIN Alternate","Roboto Condensed","Arial Narrow",sans-serif';

export class MapaGrande {
  constructor(caja, teselas, mapa, alElegir) {
    Object.assign(this, { caja, teselas, mapa, alElegir });
    this.lienzo = caja.querySelector('canvas');
    this.ctx = this.lienzo.getContext('2d', { alpha: false });
    this.lim = mapa.limites || [-3000, -3000, 3000, 3000];
    this.cx = this.cz = 0;
    this.zoom = 0.45;                 // px CSS por metro
    this.jugador = null;
    this.destino = null;
    this.trazo = null;
    this.recorrido = null;            // calles ya recorridas
    this.marcas = [];
    this.mision = null;
    this.rotulos = this._prepararRotulos();
    this.anchos = new Map();
    this._pintar = this._pintar.bind(this);
    this._gestos();
  }

  // Para cada nombre de vía, sus tramos con punto medio, ángulo y longitud.
  _prepararRotulos() {
    const porNombre = new Map();
    for (const v of this.mapa.vias || []) {
      const peso = PESO[claseDe(v.c)];
      if (!v.n || peso === undefined || v.p.length < 4) continue;
      let mejor = 0, dato = null;
      for (let k = 0; k + 3 < v.p.length; k += 2) {
        const dx = v.p[k + 2] - v.p[k], dz = v.p[k + 3] - v.p[k + 1], l = Math.hypot(dx, dz);
        if (l > mejor) { mejor = l; dato = { x: v.p[k] + dx / 2, z: v.p[k + 1] + dz / 2, a: Math.atan2(dz, dx), l }; }
      }
      if (!dato) continue;
      if (dato.a > Math.PI / 2) dato.a -= Math.PI;
      if (dato.a <= -Math.PI / 2) dato.a += Math.PI;
      let g = porNombre.get(v.n);
      if (!g) porNombre.set(v.n, g = { n: v.n.replace(/^Avenida /, 'Av. '), peso: 0, tramos: [] });
      g.peso = Math.max(g.peso, peso);
      g.tramos.push(dato);
    }
    return [...porNombre.values()].sort((a, b) => b.peso - a.peso || b.tramos.length - a.tramos.length);
  }

  abrir(estado) {
    if (estado) {
      this.jugador = { x: estado.x, z: estado.z, rumbo: estado.rumbo };
      this.marcas = estado.marcas || [];
      this.mision = estado.mision;
      this.cx = estado.x;
      this.cz = estado.z;
    }
    this.medir();
  }

  medir() {
    const w = this.caja.clientWidth, h = this.caja.clientHeight;
    if (!w || !h) return;
    this.escala = Math.min(window.devicePixelRatio || 1, 1.5);
    this.w = w; this.h = h;
    this.lienzo.width = Math.round(w * this.escala);
    this.lienzo.height = Math.round(h * this.escala);
    this.min = Math.min(w / (this.lim[2] - this.lim[0]), h / (this.lim[3] - this.lim[1])) * 0.94;
    this._encuadrar();
    this.repintar();
  }

  repintar() {
    if (this._pendiente) return;
    this._pendiente = requestAnimationFrame(this._pintar);
  }

  _encuadrar() {
    this.zoom = Math.min(3, Math.max(this.min || 0.05, this.zoom));
    this.cx = Math.min(this.lim[2], Math.max(this.lim[0], this.cx));
    this.cz = Math.min(this.lim[3], Math.max(this.lim[1], this.cz));
  }

  acercar(factor, px = this.w / 2, py = this.h / 2) {
    const dx = px - this.w / 2, dy = py - this.h / 2, antes = this.zoom;
    this.zoom *= factor;
    this._encuadrar();
    this.cx += dx / antes - dx / this.zoom;
    this.cz += dy / antes - dy / this.zoom;
    this._encuadrar();
    this.repintar();
  }

  centrar() {
    if (this.jugador) { this.cx = this.jugador.x; this.cz = this.jugador.z; }
    this.zoom = Math.max(this.zoom, 0.45);
    this._encuadrar();
    this.repintar();
  }

  _elegir(px, py) {
    let x = this.cx + (px - this.w / 2) / this.zoom, z = this.cz + (py - this.h / 2) / this.zoom, nombre = null;
    const cerca = (p, r) => p && Math.hypot(p.x - x, p.z - z) * this.zoom < r;
    if (cerca(this.destino, 14)) return this.alElegir(null);
    for (const h of this.mapa.hitos || []) if (cerca(h, 16)) { ({ x, z } = h); nombre = h.n; break; }
    this.alElegir({ x: Math.round(x * 10) / 10, z: Math.round(z * 10) / 10 }, nombre);
  }

  _gestos() {
    const c = this.lienzo;
    let toque = null;
    c.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      toque = { x: e.offsetX, y: e.offsetY, cx: this.cx, cz: this.cz, movido: false };
      c.setPointerCapture(e.pointerId);
    });
    c.addEventListener('pointermove', (e) => {
      if (!toque) return;
      const dx = e.offsetX - toque.x, dy = e.offsetY - toque.y;
      if (!toque.movido && Math.hypot(dx, dy) < 5) return;
      toque.movido = true;
      c.classList.add('iu-arrastrando');
      this.cx = toque.cx - dx / this.zoom;
      this.cz = toque.cz - dy / this.zoom;
      this._encuadrar();
      this.repintar();
    });
    const soltar = (e) => {
      if (toque && !toque.movido && e.type === 'pointerup') this._elegir(e.offsetX, e.offsetY);
      toque = null;
      c.classList.remove('iu-arrastrando');
    };
    c.addEventListener('pointerup', soltar);
    c.addEventListener('pointercancel', soltar);
    c.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.acercar(Math.exp(-Math.max(-160, Math.min(160, e.deltaY)) * 0.0022), e.offsetX, e.offsetY);
    }, { passive: false });
    c.addEventListener('focus', () => this.repintar());
    c.addEventListener('blur', () => this.repintar());
  }

  // Teclas con el mapa enfocado. Devuelve true si la usó.
  tecla(k) {
    const paso = 90 / this.zoom;
    const mover = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k];
    if (mover) { this.cx += mover[0] * paso; this.cz += mover[1] * paso; this._encuadrar(); this.repintar(); }
    else if (k === '+' || k === '=') this.acercar(1.35);
    else if (k === '-') this.acercar(1 / 1.35);
    else if (k === 'Enter' || k === ' ') this._elegir(this.w / 2, this.h / 2);
    else return false;
    return true;
  }

  _medirTexto(fuente, texto) {
    const k = fuente + texto;
    let a = this.anchos.get(k);
    if (a === undefined) { this.ctx.font = fuente; this.anchos.set(k, a = this.ctx.measureText(texto).width); }
    return a;
  }

  _pintar() {
    this._pendiente = 0;
    if (!this.w) return;
    const { ctx, w, h, escala: s, zoom } = this;
    const real = zoom * s;
    const x0 = this.cx - w / 2 / zoom, z0 = this.cz - h / 2 / zoom, x1 = x0 + w / zoom, z1 = z0 + h / zoom;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = TINTA.suelo;
    ctx.fillRect(0, 0, this.lienzo.width, this.lienzo.height);
    ctx.setTransform(real, 0, 0, real, -x0 * real, -z0 * real);
    let d = this.teselas.densidad(real);
    const lado = () => 510 / d;                        // que quepa en las 24 teselas vivas
    while ((Math.ceil((x1 - x0) / lado()) + 1) * (Math.ceil((z1 - z0) / lado()) + 1) > 24) d /= 2;
    if (this.teselas.pintar(ctx, x0, z0, x1, z1, d, 10)) this.repintar();
    if (this.recorrido) { ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = '#4fd08c'; ctx.lineWidth = Math.max(5, 3 * s / real); ctx.stroke(this.recorrido); }
    if (this.trazo) pintarRuta(ctx, this.trazo, zoom * s, 5.5 * s);

    ctx.setTransform(s, 0, 0, s, 0, 0);
    const X = (x) => (x - x0) * zoom, Y = (z) => (z - z0) * zoom;
    const ocupado = [];
    const libre = (x, y, a, b) => {
      for (const o of ocupado) if (Math.abs(o[0] - x) < o[2] + a && Math.abs(o[1] - y) < o[3] + b) return false;
      ocupado.push([x, y, a, b]);
      return true;
    };
    const texto = (t, x, y, fuente, color, halo, grueso) => {
      ctx.font = fuente;
      ctx.lineWidth = grueso;
      ctx.strokeStyle = halo;
      ctx.strokeText(t, x, y);
      ctx.fillStyle = color;
      ctx.fillText(t, x, y);
    };
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';

    // Hitos: primero reservan sitio, se pintan al final para quedar encima.
    const hitos = [];
    const fHito = `600 14px ${LETRA}`;
    for (const o of this.mapa.hitos || []) {
      const x = X(o.x), y = Y(o.z);
      if (x < -200 || y < -20 || x > w + 200 || y > h + 20) continue;
      const a = this._medirTexto(fHito, o.n);
      ocupado.push([x, y, 11, 11]);
      const derecha = zoom > 0.14 && libre(x + 15 + a / 2, y, a / 2, 9);
      const izquierda = !derecha && zoom > 0.14 && libre(x - 15 - a / 2, y, a / 2, 9);
      hitos.push([o, x, y, derecha ? 15 : izquierda ? -15 - a : 0]);
    }
    // Barrios
    ctx.textAlign = 'center';
    const fBarrio = `italic 600 ${Math.round(Math.min(24, 14 + zoom * 9))}px Constantia,Georgia,serif`;
    if (zoom > 0.1 && zoom < 1.6) for (const b of this.mapa.barrios || []) {
      const x = X(b.x), y = Y(b.z);
      if (x < 0 || y < 0 || x > w || y > h) continue;
      if (libre(x, y, this._medirTexto(fBarrio, b.n) / 2 + 4, 12)) texto(b.n, x, y, fBarrio, '#a9e3cf', TINTA.borde, 4);
    }
    // Calles: por nombre, el tramo más largo de cada zona de la pantalla
    for (const g of this.rotulos) {
      if (zoom < VISIBLE_DESDE[g.peso]) continue;
      const f = `600 ${g.peso === 3 ? 13 : 12}px ${LETRA}`;
      let ancho = 0, puestos = null;
      const vistos = g.tramos.filter((t) => t.x > x0 && t.x < x1 && t.z > z0 && t.z < z1).sort((a, b) => b.l - a.l);
      for (const t of vistos) {
        ancho ||= this._medirTexto(f, g.n);
        if (g.peso < 2 && t.l * zoom < ancho * 0.8) break;
        const x = X(t.x), y = Y(t.z);
        if (puestos?.some((p) => Math.hypot(p[0] - x, p[1] - y) < 520)) continue;
        const cx = Math.abs(Math.cos(t.a)) * ancho / 2 + 5, cy = Math.abs(Math.sin(t.a)) * ancho / 2 + 6;
        if (!libre(x, y, cx, cy)) continue;
        (puestos ||= []).push([x, y]);
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(t.a);
        texto(g.n, 0, 0, f, '#ffffff', TINTA.borde, 4);
        ctx.restore();
        if (puestos.length > 2) break;
      }
    }
    ctx.textAlign = 'left';
    const icono = (tipo, x, y, m = 22) => ctx.drawImage(simbolo(tipo, Math.round(m * s)), x - m / 2, y - m / 2, m, m);
    for (const [o, x, y, lado] of hitos) {
      icono('hito', x, y);
      if (lado) texto(o.n, x + lado, y, fHito, '#ffffff', TINTA.borde, 5);
    }
    for (const m of this.marcas) icono(m.tipo, X(m.x), Y(m.z));
    if (this.mision && Number.isFinite(this.mision.x)) icono('mision', X(this.mision.x), Y(this.mision.z), 26);
    if (this.destino) icono('destino', X(this.destino.x) + 8, Y(this.destino.z) - 12, 30);
    if (this.jugador) {
      ctx.save();
      ctx.translate(X(this.jugador.x), Y(this.jugador.z));
      ctx.rotate(this.jugador.rumbo);
      flecha(ctx, 13);
      ctx.restore();
    }
    if (document.activeElement === this.lienzo && this.lienzo.matches(':focus-visible')) {   // mira para teclado
      ctx.strokeStyle = '#ffc61a';
      ctx.lineWidth = 2.5;
      estrella(ctx, w / 2, h / 2, 17);
      ctx.stroke();
      ctx.fillStyle = '#ffc61a';
      ctx.fillRect(w / 2 - 1.5, h / 2 - 1.5, 3, 3);
    }
    this._escala();
  }

  _escala() {                         // regla: 100 m, 200 m, 500 m, 1 km, 2 km
    const m = [100, 200, 500, 1000, 2000].find((v) => v * this.zoom > 70) || 2000;
    if (m === this._m && Math.abs(this.zoom - (this._z || 0)) < 0.002) return;
    this._m = m; this._z = this.zoom;
    const regla = this.caja.querySelector('.iu-regla');
    regla.style.width = `${m * this.zoom}px`;
    regla.textContent = m < 1000 ? `${m} m` : `${m / 1000} km`;
  }
}
