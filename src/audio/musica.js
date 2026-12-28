// Música generativa de la radio. Nada está transcrito: cada tema sale de una semilla al azar que elige
// tono, progresión, motivos rítmicos y melodía dentro de las reglas de cada género.
import { hz, ganancia, filtro, saturador, tono, chasquido, cuerda, azar } from './sintesis.js';
import { EMISORAS } from './emisoras.js';

const ADELANTO = 0.25;        // s que se programan por adelantado
const MENOR = [0, 2, 3, 5, 7, 8, 10], ARMONICA = [0, 2, 3, 5, 7, 8, 11], PENTA = [0, 3, 5, 7, 10];
const TRIADA = { m: [0, 3, 7], M: [0, 4, 7], 7: [0, 4, 10] };

const elegir = (r, l) => l[Math.floor(r() * l.length)];
const cercana = (clases, desde) => {
  let mejor = desde, d = 99;
  for (let n = desde - 7; n <= desde + 7; n++) {
    if (clases.includes(((n % 12) + 12) % 12) && Math.abs(n - desde) < d) { d = Math.abs(n - desde); mejor = n; }
  }
  return mejor;
};

// Melodía: en el primer tiempo cae en el acorde; el resto camina por la escala. Forma A A' B A.
function melodia(r, { tonica, escala, acordes, ritmos, min, max, saltos = [-2, -1, -1, 1, 1, 2] }) {
  const clases = escala.map((g) => (g + tonica) % 12);
  const frase = (desde) => {
    let n = desde;
    const base = [elegir(r, ritmos), elegir(r, ritmos)];
    return acordes.map((ac, i) => base[i % 2].map(([paso, dur], k) => {
      if (k === 0) n = cercana(TRIADA[ac.c].map((g) => (g + ac.r + tonica) % 12), n + elegir(r, [-3, 0, 2, 4]));
      else for (let s = elegir(r, saltos), d = Math.sign(s); s !== 0; s -= d) n = cercana(clases, n + d * 2);
      if (n > max) n -= 12;
      if (n < min) n += 12;
      return { paso, dur, n };
    }));
  };
  const a = frase((min + max) / 2 | 0), b = frase(max - 5);
  const a2 = a.map((c, i) => (i < a.length - 1 ? c : [{ paso: 0, dur: 6, n: cercana([tonica % 12], c[0].n) }]));
  return [...a, ...a2, ...b, ...a2];
}

// ---------- instrumentos ----------
function quena(m, t, n, dur, g) {
  const { ctx } = m, f = hz(n);
  const cuerpo = tono(ctx, m.eco, { f, t, dur, g, onda: m.ondaQuena, ataque: 0.07, caida: 0.09 });
  cuerpo.frequency.setValueAtTime(f * 0.965, t);
  cuerpo.frequency.exponentialRampToValueAtTime(f, t + 0.07);
  if (dur > 0.35) {                                     // vibrato que entra tarde
    const l = ctx.createOscillator(), p = ganancia(ctx, 0, cuerpo.detune);
    l.frequency.value = 5.3;
    p.gain.setValueAtTime(0, t + 0.2);
    p.gain.linearRampToValueAtTime(22, t + Math.min(dur, 0.6));
    l.connect(p);
    l.start(t); l.stop(t + dur + 0.1);
  }
  chasquido(ctx, m.blanco, m.eco, { t, dur: Math.min(dur, 0.5), g: g * 0.35, f: f * 2, q: 5, ataque: 0.03 });
}

function pulsada(m, t, n, g, seg = 1.2) {
  const b = m.cuerdas.reduce((a, c) => (Math.abs(c.raiz - n) < Math.abs(a.raiz - n) ? c : a));
  const s = m.ctx.createBufferSource(), e = m.ctx.createGain();
  s.buffer = b;
  s.playbackRate.value = 2 ** ((n - b.raiz) / 12);
  e.gain.setValueAtTime(g, t);
  e.gain.exponentialRampToValueAtTime(0.001, t + seg);
  s.connect(e).connect(m.bus);
  s.start(t); s.stop(t + seg);
}

function bajo(m, t, n, dur, g, onda = 'triangle') {
  tono(m.ctx, m.bus, { f: hz(n), t, dur, g, onda, ataque: 0.008, caida: 0.05 });
  tono(m.ctx, m.bus, { f: hz(n), t, dur, g: g * 0.6, ataque: 0.008, caida: 0.05 });
}

const bombo = (m, t, g = 0.8) => { tono(m.ctx, m.bus, { f: 130, hasta: 44, t, dur: 0.16, g, caida: 0.1, ataque: 0.002 }); };
const caja = (m, t, g = 0.4) => {
  chasquido(m.ctx, m.blanco, m.bus, { t, dur: 0.17, g, f: 1900, q: 0.6 });
  tono(m.ctx, m.bus, { f: 210, hasta: 150, t, dur: 0.07, g: g * 0.6, onda: 'triangle' });
};
const plato = (m, t, dur = 0.05, g = 0.16) => chasquido(m.ctx, m.blanco, m.bus, { t, dur, g, f: 7500, tipo: 'highpass', q: 0.7 });
const parche = (m, t, f, g) => tono(m.ctx, m.bus, { f: f * 1.25, hasta: f, t, dur: 0.12, g, ataque: 0.002, caida: 0.1 });

// ---------- géneros ----------
// Cada uno: preparar(m, r) -> tema {bpm, pasos por compás, compases}; tocar(m, tema, compás, paso, t, seg por paso)
const andina = {
  preparar(m, r) {
    const tonica = elegir(r, [57, 59, 62, 64]);
    const pasillo = r() < 0.6;                        // pasillo en 3/4 o sanjuanito en 2/4
    const acordes = elegir(r, pasillo ? [
      [[0, 'm'], [5, 'm'], [7, '7'], [0, 'm'], [8, 'M'], [3, 'M'], [7, '7'], [0, 'm']],
      [[0, 'm'], [0, 'm'], [10, 'M'], [3, 'M'], [5, 'm'], [0, 'm'], [7, '7'], [0, 'm']],
      [[0, 'm'], [7, '7'], [7, '7'], [0, 'm'], [5, 'm'], [3, 'M'], [7, '7'], [0, 'm']],
    ] : [
      [[0, 'm'], [3, 'M'], [3, 'M'], [0, 'm'], [8, 'M'], [3, 'M'], [7, 'm'], [0, 'm']],
      [[3, 'M'], [3, 'M'], [0, 'm'], [0, 'm'], [3, 'M'], [10, 'M'], [7, 'm'], [0, 'm']],
    ]).map(([q, c]) => ({ r: q, c }));
    const ritmos = pasillo
      ? [[[0, 4], [4, 2], [6, 2], [8, 4]], [[0, 6], [6, 2], [8, 2], [10, 2]], [[2, 2], [4, 4], [8, 4]], [[0, 10]]]
      : [[[0, 2], [2, 1], [3, 1], [4, 2], [6, 2]], [[0, 3], [3, 1], [4, 4]], [[0, 1], [1, 1], [2, 2], [4, 3]], [[0, 6]]];
    return {
      bpm: pasillo ? 96 + r() * 14 : 92 + r() * 10, pasos: pasillo ? 12 : 8, pasillo, tonica, acordes, compases: 32,
      voz: melodia(r, { tonica, escala: pasillo ? ARMONICA : PENTA, acordes, ritmos, min: 69, max: 86 }),
    };
  },
  tocar(m, s, c, p, t, seg) {
    const ac = s.acordes[c % 8], raiz = s.tonica - 12 + ac.r, grave = raiz > 52 ? raiz - 12 : raiz;
    const notas = TRIADA[ac.c].map((g) => cercana([(s.tonica + ac.r + g) % 12], 60 + g));
    const rasgar = (g, sube) => (sube ? [...notas].reverse() : notas).forEach((n, i) => pulsada(m, t + i * 0.012, n, g, 0.55));
    if (s.pasillo) {                                  // bajo, silencio, acorde-acorde, acorde
      if (p === 0) pulsada(m, t, grave, 0.5, 1.4);
      if (p === 4 || p === 6) rasgar(p === 4 ? 0.2 : 0.13, p === 6);
      if (p === 8) { rasgar(0.19); if (c % 2) pulsada(m, t, grave + 7, 0.33, 0.7); }
    } else {
      if (p === 0 || p === 4) pulsada(m, t, p ? grave + 7 : grave, 0.46, 0.8);
      if (p === 2 || p === 3 || p === 6) rasgar(p === 3 ? 0.12 : 0.19, p === 3);
      if (p === 0) parche(m, t, 72, 0.42);
      if (p === 4 || p === 6) parche(m, t, 96, 0.2);
    }
    if (c >= 4) for (const x of s.voz[c]) if (x.paso === p) quena(m, t, x.n, x.dur * seg * 0.92, 0.2);
  },
};

const cumbia = {
  preparar(m, r) {
    const tonica = elegir(r, [57, 60, 62, 55]);
    const acordes = elegir(r, [
      [[0, 'm'], [0, 'm'], [7, '7'], [7, '7'], [7, '7'], [7, '7'], [0, 'm'], [0, 'm']],
      [[0, 'm'], [10, 'M'], [8, 'M'], [7, '7'], [0, 'm'], [10, 'M'], [7, '7'], [0, 'm']],
      [[0, 'm'], [5, 'm'], [7, '7'], [0, 'm'], [3, 'M'], [10, 'M'], [7, '7'], [0, 'm']],
    ]).map(([q, c]) => ({ r: q, c }));
    const ritmos = [[[0, 2], [2, 2], [4, 3], [8, 2], [10, 2], [12, 3]], [[2, 2], [4, 2], [6, 2], [10, 2], [12, 2], [14, 2]],
      [[0, 3], [3, 3], [6, 2], [8, 4]], [[0, 6], [8, 2], [10, 4]]];
    return { bpm: 90 + r() * 12, pasos: 16, tonica, acordes, compases: 32, voz: melodia(r, { tonica, escala: ARMONICA, acordes, ritmos, min: 67, max: 84 }) };
  },
  tocar(m, s, c, p, t) {
    const ac = s.acordes[c % 8], raiz = s.tonica + ac.r, grave = raiz - 24 + (raiz - 24 < 34 ? 12 : 0), q = p % 8;
    chasquido(m.ctx, m.blanco, m.bus, { t, dur: p % 4 === 0 ? 0.11 : 0.035, g: p % 4 === 0 ? 0.13 : p % 2 ? 0.04 : 0.09, f: 5200, q: 1.2 });   // güira
    if (q === 0) bajo(m, t, grave, 0.3, 0.4);
    if (q === 4) bajo(m, t, grave + 7, 0.14, 0.34);
    if (q === 6) bajo(m, t, grave + (ac.c === 'm' ? 3 : 4), 0.14, 0.32);
    if (p % 4 === 0) bombo(m, t, q === 0 ? 0.5 : 0.3);
    if (q === 4 || q === 6) parche(m, t, q === 4 ? 230 : 180, 0.24);
    if (p === 15 && c % 4 === 3) parche(m, t, 320, 0.26);
    if (p % 4 === 2) for (const g of TRIADA[ac.c]) {     // acordeón a contratiempo
      tono(m.ctx, m.fuelle, { f: hz(cercana([(raiz + g) % 12], 62 + g)), t, dur: 0.11, g: 0.055, onda: 'sawtooth', ataque: 0.012, caida: 0.05 });
    }
    if (c >= 4) for (const x of s.voz[c]) if (x.paso === p) {
      const dur = x.dur * (60 / s.bpm / 4) * 0.85;
      for (const d of [-7, 7]) tono(m.ctx, m.fuelle, { f: hz(x.n), t, dur, g: 0.085, onda: 'square', desafino: d, ataque: 0.02, caida: 0.05 });
    }
  },
};

const rock = {
  preparar(m, r) {
    const tonica = elegir(r, [40, 42, 45, 38]);
    const acordes = elegir(r, [[0, 8, 10, 0, 0, 8, 5, 7], [0, 0, 5, 3, 0, 0, 10, 8], [0, 3, 10, 5, 0, 3, 8, 7]]).map((q) => ({ r: q, c: 'm' }));
    const ritmos = [[[0, 3], [3, 3], [6, 2], [8, 6]], [[0, 2], [2, 2], [4, 4], [10, 2], [12, 4]], [[4, 2], [6, 2], [8, 8]], [[0, 12]]];
    const golpes = elegir(r, [[0, 3, 6, 8, 11, 14], [0, 2, 4, 6, 8, 10, 12, 14], [0, 6, 7, 8, 14]]);
    const bombos = elegir(r, [[0, 6, 8], [0, 7, 10], [0, 3, 8, 10]]);
    return { bpm: 118 + r() * 34, pasos: 16, tonica, acordes, golpes, bombos, compases: 32,
      voz: melodia(r, { tonica: tonica + 24, escala: PENTA, acordes, ritmos, min: 62, max: 81 }) };
  },
  tocar(m, s, c, p, t, seg) {
    const raiz = s.tonica + s.acordes[c % 8].r - (s.acordes[c % 8].r > 7 ? 12 : 0), coro = c >= 16;
    if (s.bombos.includes(p)) bombo(m, t, 0.75);
    if (p === 4 || p === 12) caja(m, t, 0.5);
    if (p % 2 === 0) plato(m, t, coro ? 0.16 : 0.05, coro ? 0.13 : 0.11);
    if (p === 0 && c % 8 === 0) plato(m, t, 1.3, 0.26);
    if (c % 8 === 7 && p >= 12) caja(m, t, 0.3 + (p - 12) * 0.06);
    if (p % 2 === 0) bajo(m, t, raiz - 12 + (raiz - 12 < 28 ? 12 : 0), seg * 1.7, 0.2, 'sawtooth');
    if (coro ? p % 8 === 0 : s.golpes.includes(p)) {
      const dur = coro ? seg * 7.5 : seg * 1.5;
      for (const [n, d] of [[0, -6], [0, 6], [7, 4], [12, -4]]) tono(m.ctx, m.valvulas, { f: hz(raiz + 12 + n), t, dur, g: 0.17, onda: 'sawtooth', desafino: d, ataque: 0.004, caida: 0.03 });
    }
    if (c >= 8) for (const x of s.voz[c]) if (x.paso === p) {
      const o = tono(m.ctx, m.solista, { f: hz(x.n), t, dur: x.dur * seg * 0.95, g: 0.3, onda: 'sawtooth', ataque: 0.01, caida: 0.06 });
      if (x.dur > 3) { o.detune.setValueAtTime(-90, t); o.detune.linearRampToValueAtTime(0, t + 0.12); }
    }
  },
};

const electronica = {
  preparar(m, r) {
    const tonica = elegir(r, [45, 47, 43, 48]);
    const acordes = elegir(r, [[0, 0, 8, 8, 3, 3, 10, 10], [0, 0, 5, 5, 8, 8, 7, 7], [0, 0, 3, 3, 10, 10, 5, 5]]).map((q) => ({ r: q, c: [0, 5, 7].includes(q) ? 'm' : 'M' }));
    const arpegio = Array.from({ length: 16 }, () => (r() < 0.72 ? Math.floor(r() * 6) : -1));
    return { bpm: 116 + r() * 10, pasos: 16, tonica, acordes, arpegio, compases: 32,
      voz: melodia(r, { tonica: tonica + 24, escala: MENOR, acordes, ritmos: [[[0, 6], [6, 6]], [[4, 4], [10, 6]], [[0, 14]]], min: 67, max: 82 }) };
  },
  tocar(m, s, c, p, t, seg) {
    const ac = s.acordes[c % 8], raiz = s.tonica + ac.r - (ac.r > 6 ? 12 : 0), tono3 = TRIADA[ac.c];
    const lleno = c >= 4 && !(c >= 16 && c < 20);       // respiro a mitad de tema
    if (lleno && p % 4 === 0) {
      bombo(m, t, 0.8);
      m.bombeo.gain.setValueAtTime(0.35, t);            // el bombo empuja a los demás
      m.bombeo.gain.linearRampToValueAtTime(1, t + seg * 3);
    }
    if (lleno && p % 4 === 2) plato(m, t, 0.07, 0.13);
    if (lleno && (p === 4 || p === 12)) chasquido(m.ctx, m.blanco, m.eco, { t, dur: 0.14, g: 0.2, f: 1500, q: 0.8 });
    if (p % 4 === 2 || p === 15) tono(m.ctx, m.bombeo, { f: hz(raiz - 12 + (raiz < 42 ? 12 : 0)), t, dur: seg * 1.2, g: 0.3, onda: 'triangle', caida: 0.05 });
    const a = s.arpegio[p];
    if (a >= 0) {
      m.barrido.frequency.setTargetAtTime(700 + 2300 * (0.5 - 0.5 * Math.cos((c * 16 + p) / 512 * Math.PI * 4)), t, 0.1);
      tono(m.ctx, m.barrido, { f: hz(raiz + 12 + tono3[a % 3] + 12 * (a / 3 | 0)), t, dur: seg * 0.55, g: 0.13, onda: 'sawtooth', caida: 0.07 });
    }
    if (p === 0 && c % 2 === 0) for (const g of tono3) for (const d of [-9, 9]) {
      tono(m.ctx, m.niebla, { f: hz(raiz + 12 + g), t, dur: seg * 30, g: 0.06, onda: 'sawtooth', desafino: d, ataque: 0.7, caida: 0.6 });
    }
    if (c >= 8) for (const x of s.voz[c]) if (x.paso === p) tono(m.ctx, m.eco, { f: hz(x.n), t, dur: x.dur * seg, g: 0.1, onda: 'triangle', ataque: 0.03, caida: 0.25 });
  },
};

const GENEROS = [andina, cumbia, rock, electronica];

// ---------- reproductor ----------
export class Musica {
  constructor(ctx, salida, blanco) {
    Object.assign(this, { ctx, salida, blanco });
    this.actual = -1;
    this.m = null;
  }

  // Mesa de la emisora: cada una se monta al sintonizarla y se desmonta al salir.
  _mesa(i) {
    const { ctx } = this;
    const bus = ganancia(ctx, 0, this.salida);
    const m = { ctx, bus, blanco: this.blanco };
    m.eco = ganancia(ctx, 1, bus);                       // seco + dos repeticiones suaves
    const retardo = ctx.createDelay(1), vuelta = ganancia(ctx, 0.32, retardo);
    retardo.delayTime.value = i === 3 ? 0.37 : 0.19;
    m.eco.connect(filtro(ctx, 'lowpass', 2600, 0.5, vuelta));
    retardo.connect(vuelta);
    retardo.connect(ganancia(ctx, 0.55, bus));
    if (i === 0) {
      this.cuerdas ||= [40, 47, 54, 60, 66].map((n) => cuerda(ctx, n, 1.5, 0.45));
      m.cuerdas = this.cuerdas;
      m.ondaQuena = ctx.createPeriodicWave(new Float32Array([0, 0, 0, 0, 0]), new Float32Array([0, 1, 0.22, 0.3, 0.05]));
    }
    if (i === 1) m.fuelle = filtro(ctx, 'lowpass', 2300, 0.8, m.eco);
    if (i === 2) {
      m.valvulas = saturador(ctx, 5, filtro(ctx, 'lowpass', 3000, 0.9, filtro(ctx, 'highpass', 90, 0.5, ganancia(ctx, 0.36, bus))));
      m.solista = saturador(ctx, 3, filtro(ctx, 'lowpass', 3400, 1, ganancia(ctx, 0.27, m.eco)));
    }
    if (i === 3) {
      m.bombeo = ganancia(ctx, 1, bus);
      m.barrido = filtro(ctx, 'lowpass', 900, 6, ganancia(ctx, 1.9, m.bombeo));
      m.barrido.connect(ganancia(ctx, 0.4, m.eco));
      m.niebla = filtro(ctx, 'lowpass', 850, 0.7, m.bombeo);
    }
    return m;
  }

  sintonizar(i) {
    if (i === this.actual) return;
    const t = this.ctx.currentTime;
    if (this.m) {
      const viejo = this.m.bus;
      viejo.gain.cancelScheduledValues(t);
      viejo.gain.setTargetAtTime(0, t, 0.05);
      setTimeout(() => viejo.disconnect(), 700);
    }
    this.actual = i;
    this.m = null;
    chasquido(this.ctx, this.blanco, this.salida, { t, dur: 0.32, g: 0.16, f: 900, hasta: 3800, q: 1.5, ataque: 0.03 });   // estática al girar el dial
    if (i < 0) return;
    const g = this.genero = EMISORAS[i]?.estilo ?? (i % GENEROS.length);
    this.m = this._mesa(g);
    this.m.bus.gain.setValueAtTime(0, t);
    this.m.bus.gain.linearRampToValueAtTime([0.95, 0.72, 0.62, 0.72][g], t + 0.5);
    this._tema(t + 0.3);
    // La emisora ya estaba sonando: se entra a mitad del tema.
    this.compas = 4 * Math.floor(1 + Math.random() * 5);
  }

  _tema(t) {
    this.tema = GENEROS[this.genero].preparar(this.m, azar(Math.random() * 2 ** 32));
    this.compas = this.paso = 0;
    this.proximo = t;
  }

  // Se llama cada pocos ms: programa lo que suena en el próximo cuarto de segundo.
  avanzar() {
    if (this.actual < 0 || !this.m) return;
    const ahora = this.ctx.currentTime;
    if (this.proximo < ahora - 0.3) this.proximo = ahora + 0.05;       // pestaña dormida: no se amontona
    while (this.proximo < ahora + ADELANTO) {
      const seg = 60 / this.tema.bpm / 4;
      GENEROS[this.genero].tocar(this.m, this.tema, this.compas, this.paso, this.proximo, seg);
      this.proximo += seg;
      if (++this.paso === this.tema.pasos) {
        this.paso = 0;
        if (++this.compas === this.tema.compases) this._tema(this.proximo + 1.1);
      }
    }
  }
}
