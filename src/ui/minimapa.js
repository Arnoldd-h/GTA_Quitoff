// Minimapa que gira con el rumbo. Cada cuadro solo copia teselas y símbolos ya dibujados.
import { TINTA } from './teselas.js';
import { simbolo, flecha, pintarRuta } from './marcas.js';
import { dibujarAnillo } from './horizonte.js';

const DESPLAZADO = 0.3;      // el jugador va por debajo del centro: se ve más lo que viene

export class Minimapa {
  constructor({ caja, lienzo, anillo, norte }, teselas, hitos) {
    Object.assign(this, { caja, lienzo, anillo, norte, teselas, hitos });
    this.ctx = lienzo.getContext('2d', { alpha: false });
    this.metros = 230;       // radio visible
    this.px = 0;
  }

  medir() {                  // solo al cambiar el tamaño de la ventana
    const lado = this.caja.clientWidth;
    if (!lado) return;
    const escala = Math.min(window.devicePixelRatio || 1, 1.5);
    const mapa = this.lienzo.clientWidth;
    this.px = Math.round(mapa * escala);
    this.escala = escala;
    this.lienzo.width = this.lienzo.height = this.px;
    dibujarAnillo(this.anillo, Math.round(lado * escala), this.px / 2);
    this.radioNorte = mapa / 2;
    this.icono = Math.round(17 * escala * Math.max(1, mapa / 170));
  }

  dibujar(e, t, dt, destino, trazo) {
    if (!this.px) return;
    const { ctx, px } = this, r = px / 2;
    const meta = e.modo === 'pie' ? 140 : 190 + Math.min(e.velocidad, 130) * 1.3;
    this.metros += (meta - this.metros) * Math.min(1, dt * 1.5);
    const zoom = r / this.metros;
    const cos = Math.cos(e.rumbo), sen = -Math.sin(e.rumbo);
    const jx = r, jy = r * (1 + DESPLAZADO);
    const { x, z } = e;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = TINTA.suelo;
    ctx.fillRect(0, 0, px, px);
    ctx.setTransform(zoom * cos, zoom * sen, -zoom * sen, zoom * cos,
      jx - (x * cos - z * sen) * zoom, jy - (x * sen + z * cos) * zoom);
    const d = this.teselas.densidad(zoom);
    // Centro del círculo en el mundo; con holgura para que la tesela esté lista antes de verse.
    const cx = x + Math.sin(e.rumbo) * this.metros * DESPLAZADO, cz = z - Math.cos(e.rumbo) * this.metros * DESPLAZADO;
    const alcance = this.metros * 1.12;
    this.teselas.pintar(ctx, cx - alcance, cz - alcance, cx + alcance, cz + alcance, d);
    if (trazo) pintarRuta(ctx, trazo, zoom, 5 * this.escala);
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    const poner = (tipo, mx, mz, pegado) => {
      const dx = mx - x, dz = mz - z;
      let sx = (dx * cos - dz * sen) * zoom, sy = (dx * sen + dz * cos) * zoom;
      const k = r * DESPLAZADO, limite = r - this.icono * 0.62;
      const lejos = sx * sx + (sy + k) * (sy + k);
      if (lejos > limite * limite) {
        if (!pegado) return;
        // corta la línea jugador -> marca con el borde del círculo
        const a = sx * sx + sy * sy, b = sy * k, c = k * k - limite * limite;
        const s = (-b + Math.sqrt(b * b - a * c)) / a;
        sx *= s; sy *= s;
      }
      const m = this.icono;
      ctx.drawImage(simbolo(tipo, m), Math.round(jx + sx - m / 2), Math.round(jy + sy - m / 2));
    };
    for (let i = 0; i < this.hitos.length; i++) poner('hito', this.hitos[i].x, this.hitos[i].z, false);
    if (e.marcas) {
      const destello = (t * 3 | 0) % 2;
      for (let i = 0; i < e.marcas.length; i++) {
        const m = e.marcas[i];
        poner(m.tipo === 'policia' && destello ? 'policia2' : m.tipo, m.x, m.z, m.tipo === 'mision');
      }
    }
    if (e.mision && Number.isFinite(e.mision.x)) poner('mision', e.mision.x, e.mision.z, true);
    if (destino) poner('destino', destino.x, destino.z, true);
    ctx.setTransform(1, 0, 0, 1, jx, jy);
    flecha(ctx, 9.5 * this.escala);

    // El anillo y la N giran en el compositor, sin repintar.
    this.anillo.style.transform = `rotate(${(-e.rumbo).toFixed(4)}rad)`;
    this.norte.style.transform = `translate(${(Math.sin(-e.rumbo) * this.radioNorte).toFixed(1)}px,${(-Math.cos(e.rumbo) * this.radioNorte).toFixed(1)}px)`;
  }
}
