// El mapa de calles se rasteriza una vez en teselas de lienzo y luego solo se copia.
// Hay varias densidades (px por metro, potencias de 2) y como mucho MAX_VIVAS lienzos en memoria.
const LADO = 512;          // px por tesela
const MARGEN = 1;          // px repetidos en el borde: evita juntas al girar el mapa
const MAX_VIVAS = 24;

export const TINTA = {
  suelo: '#0c2a66', parque: '#1d6a55', agua: '#2b93c4',
  mayor: '#ffffff', media: '#cfdcf6', menor: '#94b0e4', barrio: '#5c80c8', servicio: '#2f5299',
  borde: '#081d4a',
};

// orden de pintado, color, ancho mínimo en px y densidad desde la que se ve
const CLASES = {
  service: { orden: 0, color: TINTA.servicio, min: 0.7, desde: 0.25 },
  steps: { orden: 1, color: TINTA.menor, min: 0.8, desde: 0.5, guion: true },
  pedestrian: { orden: 2, color: TINTA.barrio, min: 0.8, desde: 0.25 },
  residential: { orden: 3, color: TINTA.barrio, min: 0.6, desde: 0 },
  tertiary: { orden: 4, color: TINTA.menor, min: 1, desde: 0 },
  secondary: { orden: 5, color: TINTA.media, min: 1.5, desde: 0 },
  primary: { orden: 6, color: TINTA.mayor, min: 2.1, desde: 0 },
};
const EQUIVALE = {
  living_street: 'residential', unclassified: 'residential', trunk: 'primary',
  primary_link: 'secondary', trunk_link: 'secondary', secondary_link: 'tertiary', tertiary_link: 'tertiary',
};
export const claseDe = (c) => CLASES[c] ? c : EQUIVALE[c] || 'service';

function cajas(lista) {
  const c = new Float32Array(lista.length * 4);
  lista.forEach(({ p }, i) => {
    let x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
    for (let k = 0; k < p.length; k += 2) {
      if (p[k] < x0) x0 = p[k];
      if (p[k] > x1) x1 = p[k];
      if (p[k + 1] < z0) z0 = p[k + 1];
      if (p[k + 1] > z1) z1 = p[k + 1];
    }
    c.set([x0, z0, x1, z1], i * 4);
  });
  return c;
}

function trazar(ctx, p) {
  ctx.moveTo(p[0], p[1]);
  for (let k = 2; k < p.length; k += 2) ctx.lineTo(p[k], p[k + 1]);
}

export class Teselas {
  constructor(mapa) {
    this.vias = mapa.vias || [];
    this.parques = mapa.parques || [];
    this.cajasVias = cajas(this.vias);
    this.cajasParques = cajas(this.parques);
    this.vivas = new Map();
    this.cola = [];
    this.reloj = 0;
    this.creadas = 0;
    this.msCreando = 0;
    this._procesar = this._procesar.bind(this);
    this._esperando = false;
  }

  // Densidad de tesela adecuada para un zoom en px reales por metro.
  densidad(zoom) {
    return Math.min(2, Math.max(1 / 16, 2 ** Math.ceil(Math.log2(zoom * 0.72))));
  }

  // Pinta las teselas que tocan el rectángulo de mundo. ctx ya lleva la transformación mundo -> pantalla.
  // Las que faltan se crean en ratos libres (o ya, hasta agotar `presupuesto` ms). Devuelve cuántas faltan.
  pintar(ctx, x0, z0, x1, z1, densidad, presupuesto = 0) {
    const tam = (LADO - 2 * MARGEN) / densidad;
    const borde = MARGEN / densidad;
    const i1 = Math.floor(x1 / tam), j1 = Math.floor(z1 / tam);
    const inicio = presupuesto ? performance.now() : 0;
    let faltan = 0;
    this.reloj++;
    for (let j = Math.floor(z0 / tam); j <= j1; j++) {
      for (let i = Math.floor(x0 / tam); i <= i1; i++) {
        const clave = (Math.log2(densidad) + 8) * 1e6 + (i + 500) * 1000 + (j + 500);
        let t = this.vivas.get(clave);
        if (!t) {
          if (presupuesto && performance.now() - inicio < presupuesto) t = this._crear(clave, densidad, i, j, tam);
          else {
            faltan++;
            if (!presupuesto) this._pedir(clave, densidad, i, j, tam);
            continue;
          }
        }
        t.uso = this.reloj;
        ctx.drawImage(t.lienzo, i * tam - borde, j * tam - borde, tam + 2 * borde, tam + 2 * borde);
      }
    }
    return faltan;
  }

  _pedir(clave, densidad, i, j, tam) {
    if (this.cola.some((c) => c[0] === clave)) return;
    this.cola.push([clave, densidad, i, j, tam]);
    this._programar();
  }

  _programar() {
    if (this._esperando || !this.cola.length) return;
    this._esperando = true;
    if (window.requestIdleCallback) requestIdleCallback(this._procesar, { timeout: 120 });
    else setTimeout(this._procesar, 16);
  }

  _procesar() {
    this._esperando = false;
    const c = this.cola.shift();          // una por turno, para no notar el tirón
    if (c && !this.vivas.has(c[0])) this._crear(...c);
    this._programar();
  }

  _crear(clave, densidad, i, j, tam) {
    const antes = performance.now();
    let lienzo;
    if (this.vivas.size >= MAX_VIVAS) {   // recicla la que hace más tiempo que no se ve
      let vieja = null, claveVieja;
      for (const [k, t] of this.vivas) if (!vieja || t.uso < vieja.uso) { vieja = t; claveVieja = k; }
      this.vivas.delete(claveVieja);
      lienzo = vieja.lienzo;
    } else {
      lienzo = document.createElement('canvas');
      lienzo.width = lienzo.height = LADO;
    }
    this._rasterizar(lienzo.getContext('2d', { alpha: false }), densidad, i * tam, j * tam, tam);
    const tesela = { lienzo, uso: this.reloj };
    this.vivas.set(clave, tesela);
    this.creadas++;
    this.msCreando += performance.now() - antes;
    return tesela;
  }

  _rasterizar(ctx, d, x, z, tam) {
    const holgura = 24;
    const toca = (c, i) => c[i * 4] < x + tam + holgura && c[i * 4 + 2] > x - holgura
      && c[i * 4 + 1] < z + tam + holgura && c[i * 4 + 3] > z - holgura;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = TINTA.suelo;
    ctx.fillRect(0, 0, LADO, LADO);
    ctx.setTransform(d, 0, 0, d, MARGEN - x * d, MARGEN - z * d);
    ctx.lineJoin = 'round';

    for (const tipo of ['verde', 'agua']) {
      ctx.beginPath();
      for (let i = 0; i < this.parques.length; i++) {
        if (this.parques[i].k !== tipo || !toca(this.cajasParques, i)) continue;
        trazar(ctx, this.parques[i].p);
        ctx.closePath();
      }
      ctx.fillStyle = tipo === 'agua' ? TINTA.agua : TINTA.parque;
      ctx.fill();
    }

    // Agrupa por clase, ancho y túnel: un solo stroke por grupo.
    const grupos = new Map();
    for (let i = 0; i < this.vias.length; i++) {
      if (!toca(this.cajasVias, i)) continue;
      const v = this.vias[i];
      const clase = CLASES[claseDe(v.c)];
      if (d < clase.desde) continue;
      const k = clase.orden * 1e4 + Math.round(v.a * 10) * 2 + (v.tun ? 1 : 0);
      let g = grupos.get(k);
      if (!g) grupos.set(k, g = { k, clase, ancho: Math.max(v.a, clase.min / d), tun: v.tun, vias: [] });
      g.vias.push(v);
    }
    const orden = [...grupos.values()].sort((a, b) => a.k - b.k);
    const pasada = (g, color, ancho) => {
      ctx.beginPath();
      for (const v of g.vias) trazar(ctx, v.p);
      ctx.strokeStyle = color;
      ctx.lineWidth = ancho;
      ctx.lineCap = g.tun || g.clase.guion ? 'butt' : 'round';
      ctx.setLineDash(g.tun ? [10, 7] : g.clase.guion ? [2.4, 1.6] : []);
      ctx.stroke();
    };
    if (d >= 0.25) for (const g of orden) if (g.clase.orden > 3 && !g.tun) pasada(g, TINTA.borde, g.ancho + 2.4 / d);
    for (const g of orden) pasada(g, g.clase.color, g.ancho);
    ctx.setLineDash([]);
  }
}
