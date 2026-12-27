// Clima de Quito: dias secos y de lluvia en rachas, temporadas y horas sacadas de datos historicos (clima-datos.js).
import { MESES, MEMORIA, FORMA_T, FORMA_NUBES } from './clima-datos.js';

const DIA = 864e5, lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), suave = (a, b, v) => { const t = lim((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const NOMBRE_MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'], SEMANA = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
/** Tiempos fijos que se pueden elegir en Opciones. mm = milimetros por hora. */
const FIJOS = {
  despejado: { mm: 0, nubes: .28, niebla: 0 }, nublado: { mm: 0, nubes: .86, niebla: 0 }, llovizna: { mm: .9, nubes: .86, niebla: .06 }, lluvia: { mm: 6, nubes: .95, niebla: 0 },
  tormenta: { mm: 17, nubes: 1, niebla: 0, tormenta: 1, racha: 26 }, niebla: { mm: 0, nubes: .75, niebla: 1 },
};
const PHI = Math.pow(Math.max(.05, MEMORIA), 1 / 30);   // la anomalia cambia despacio: de un mes al siguiente conserva MEMORIA

const deHora = (tabla, h) => { h = ((h % 24) + 24) % 24; const i = Math.floor(h), f = h - i; return tabla[i] + (tabla[(i + 1) % 24] - tabla[i]) * f; };
/** Forma de un aguacero, 0..1: entra rapido y se va despacio. Su area es .451 de la duracion. */
const golpe = (u) => (u <= 0 || u >= 1 ? 0 : u < .25 ? suave(0, .25, u) : Math.pow(1 - (u - .25) / .75, 1.3));

export class Clima {
  constructor({ fecha = new Date(), azar = Math.random } = {}) {
    this.az = azar; this.modo = 'dinamico'; this.epoca = 'real'; this.n = Math.floor(Date.UTC(fecha.getFullYear(), fecha.getMonth(), fecha.getDate()) / DIA);
    this.reinicia();
  }
  /** Vuelve a sortear los dias. `z` = temporada: por encima de 0, mas lluviosa de lo normal. */
  reinicia() { this.z = this._normal(); let d = null; for (let i = -6; i < 0; i++) d = this._plan(this.n + i, d); this.ayer = d; this.hoy = this._plan(this.n, d); this.manana = this._plan(this.n + 1, this.hoy); }
  _normal() { return Math.sqrt(-2 * Math.log(1 - this.az())) * Math.cos(2 * Math.PI * this.az()); }
  _exp(m) { return -Math.log(1 - this.az()) * m; }
  _mes(n) { return this.epoca === 'real' ? new Date(n * DIA).getUTCMonth() : this.epoca; }
  /** Valores del mes, mezclados con los del vecino para que el paso entre meses no sea un escalon. */
  _norma(n) {
    const m = this._mes(n), A = MESES[m]; if (this.epoca !== 'real') return { ...A, m, p: A.dias / 30.4 };
    const f = (new Date(n * DIA).getUTCDate() - 15.5) / 30.4, B = MESES[(m + (f < 0 ? 11 : 1)) % 12], k = Math.abs(f), x = (a, b) => a + (b - a) * k;
    return { m, p: x(A.dias, B.dias) / 30.4, mm: x(A.mm, B.mm), dias: x(A.dias, B.dias), tmin: x(A.tmin, B.tmin), tmax: x(A.tmax, B.tmax), racha: x(A.racha, B.racha), nubes: [x(A.nubes[0], B.nubes[0]), x(A.nubes[1], B.nubes[1])], fresco: x(A.fresco, B.fresco), niebla: x(A.niebla, B.niebla), horas: A.horas, viento: A.viento };
  }
  _hora(horas) { let r = this.az() * horas.reduce((a, b) => a + b, 0); for (let i = 0; i < 24; i++) if ((r -= horas[i]) <= 0) return i + this.az(); return 15; }
  _plan(n, antes) {
    const N = this._norma(n); this.z = this.z * PHI + this._normal() * Math.sqrt(1 - PHI * PHI);
    const o = Math.log(N.p / (1 - N.p)) + this.z * .45, p = 1 / (1 + Math.exp(-o)), racha = Math.max(0, N.racha), llueve = this.az() < (!antes ? p : antes.llueve ? p + racha * (1 - p) : p * (1 - racha));
    const d = { n, llueve, mm: 0, ev: [], niebla: 0, z: this.z, racha: antes && antes.llueve === llueve ? antes.racha + 1 : 1 };
    const cae = (mm, h) => { const dur = lim(.6 + this._exp(1.1) + mm / 9, .6, 6), pico = mm / (dur * .451), h0 = h - dur * .35, t = pico > 9 && h > 11 && h < 21; d.mm += mm; d.ev.push({ h0, h1: h0 + dur, pico, t, g: t && pico > 14 && this.az() < .35 }); };
    if (llueve) { const media = N.mm / N.dias, mm = 1 + this._exp(Math.max(.5, media - 1)) * Math.exp(.25 * this.z - .03), dos = mm > 8 && this.az() < .4; cae(dos ? mm * .65 : mm, this._hora(N.horas)); if (dos) cae(mm * .35, this._hora(N.horas)); }
    else if (this.az() < N.p * .35) cae(.2 + this.az() * .6, this._hora(N.horas));   // garua que no llega a 1 mm: no cuenta como dia de lluvia
    d.nubes = lim(N.nubes[llueve ? 1 : 0] + this._normal() * .1, .1, 1); if (this.az() < N.niebla * (antes && antes.llueve ? 1.3 : .7)) d.niebla = .45 + this.az() * .55;
    const v = this._normal(); d.tmin = +(N.tmin + v * .9 + (llueve ? .4 : -.3)).toFixed(1); d.tmax = +(N.tmax + v * 1.1 + N.fresco * (llueve ? N.p - 1 : N.p)).toFixed(1); d.aire = .7 + this.az() * .65; d.mes = N.m; return d;
  }
  siguienteDia() { this.n++; this.ayer = this.hoy; this.hoy = this.manana; this.manana = this._plan(this.n + 1, this.hoy); }
  /** Cambia la epoca del año: 'real' o un mes, 0..11. */
  ponEpoca(e) { if (e === this.epoca) return; this.epoca = e; this.reinicia(); }

  /** Lluvia en mm/h a una hora de hoy (puede pasar de 24), contando lo que venga de ayer o de mañana. */
  lluviaEn(h, r) { let mm = 0; for (const [d, k] of [[this.ayer, 24], [this.hoy, 0], [this.manana, -24]]) for (const e of d.ev) { const u = (h + k - e.h0) / (e.h1 - e.h0), q = e.pico * golpe(u); mm += q; if (r && q > .3 && e.t) r.tormenta = Math.max(r.tormenta, suave(3, 9, q)); if (r && e.g && u > .2 && u < .42) r.granizo = Math.max(r.granizo, suave(.2, .25, u) * suave(.42, .37, u)); } return mm; }
  /** Tiempo a una hora: {mm, nubes, niebla, viento, temp, tormenta, granizo}. */
  en(h) {
    const d = this.hoy, r = { mm: 0, nubes: 0, niebla: 0, viento: 0, temp: 0, tormenta: 0, granizo: 0 }, F = this.modo !== 'dinamico' && FIJOS[this.modo], N = MESES[d.mes];
    r.viento = deHora(N.viento, h) * d.aire;
    if (F) { r.mm = F.mm; r.nubes = F.nubes; r.niebla = F.niebla; r.tormenta = F.tormenta || 0; r.viento += F.racha || 0; } else {
      r.mm = this.lluviaEn(h, r); const cerca = Math.max(r.mm, this.lluviaEn(h + .6) * .8, this.lluviaEn(h - .5) * .5);   // el cielo se cierra antes de llover
      const f = h / 24, a = suave(.25, 0, f) * .5, b = suave(.75, 1, f) * .5, base = d.nubes * (1 - a - b) + this.ayer.nubes * a + this.manana.nubes * b; r.nubes = lim(base + deHora(FORMA_NUBES, h) - (d.llueve ? .22 : .30)); r.nubes += (1 - r.nubes) * suave(0, 2.2, cerca);
      r.niebla = Math.max(d.niebla * suave(3.8, 5.6, h) * suave(9, 7, h), .12 * suave(0, 6, r.mm)); r.viento += 22 * r.tormenta;
    }
    const q = deHora(FORMA_T, h), max = h < 6 ? this.ayer.tmax : d.tmax, min = h > 13 ? this.manana.tmin : d.tmin;
    r.temp = min + (max - min) * q - Math.min(3.5, r.mm * .5) * (.4 + .6 * q) - r.granizo; return r;
  }

  /** Nombre corto de lo que se ve. */
  static nombre(r, noche) { return r.granizo > .3 ? 'Granizo' : r.tormenta > .35 && r.mm > 2 ? 'Tormenta' : r.mm > 1.8 ? 'Lluvia' : r.mm > .15 ? 'Llovizna' : r.niebla > .3 ? 'Niebla' : r.nubes > .74 ? 'Nublado' : r.nubes > .42 ? 'Nubes y claros' : noche ? 'Despejado' : 'Soleado'; }
  /** Rotulo del tablero: el tiempo de ahora o, si esta por cambiar, lo que viene. */
  rotulo(h, r, noche) { const s = Clima.nombre(r, noche); if (this.modo !== 'dinamico' || r.mm > .15) return s; const v = this.lluviaEn(h + .75); return v > .4 ? (v > 9 ? 'Se acerca tormenta' : 'Se acerca lluvia') : s; }
  fecha(n = this.n) { const f = new Date(n * DIA); return this.epoca === 'real' ? `${SEMANA[f.getUTCDay()]} ${f.getUTCDate()} de ${NOMBRE_MES[f.getUTCMonth()]}` : `${SEMANA[f.getUTCDay()]} de ${NOMBRE_MES[this.epoca]}`; }
  /** Pronostico del dia con su tendencia. */
  parte(d = this.hoy) {
    const e = d.ev.reduce((a, b) => (!a || b.pico > a.pico ? b : a), null), c = e && (e.h0 + e.h1) / 2, cuando = !e ? '' : c < 6 ? 'de madrugada' : c < 12 ? 'por la mañana' : c < 18.5 ? 'por la tarde' : 'por la noche';
    const que = d.llueve ? `${e.g ? 'Tormenta con granizo' : e.t ? 'Tormenta' : 'Lluvia'} ${cuando}` : e ? `Seco, con algo de garúa ${cuando}` : d.niebla ? 'Niebla al amanecer y día seco' : 'Sin lluvia';
    const t = d.racha > 2 ? `${d.racha} días seguidos ${d.llueve ? 'con lluvia' : 'sin lluvia'}` : d.z > 1 ? 'Temporada más lluviosa de lo normal' : d.z < -1 ? 'Temporada más seca de lo normal' : '';
    return `${this.fecha(d.n)}: de ${Math.round(d.tmin)} a ${Math.round(d.tmax)} °C. ${que}.${t ? ` ${t}.` : ''}`;
  }

  guardado() { const { n, z, ayer, hoy, manana, epoca } = this; return { n, z, ayer, hoy, manana, epoca }; }
  /** Recupera una partida; si el dato no sirve, se queda con lo sorteado. */
  lee(g) { const bien = (d) => d && Number.isFinite(d.n) && Number.isFinite(d.tmin) && Number.isFinite(d.tmax) && Number.isFinite(d.nubes) && MESES[d.mes] && Array.isArray(d.ev) && d.ev.every((e) => e && Number.isFinite(e.pico) && e.h1 > e.h0); if (!g || !Number.isFinite(g.n) || !Number.isFinite(g.z) || ![g.ayer, g.hoy, g.manana].every(bien)) return false; Object.assign(this, { n: g.n, z: g.z, ayer: g.ayer, hoy: g.hoy, manana: g.manana, epoca: g.epoca === 'real' || MESES[g.epoca] ? g.epoca : 'real' }); return true; }
}
/** Milimetros por hora -> intensidad visual 0..1 */
export const intensidad = (mm) => (mm <= .05 ? 0 : 1 - Math.exp(-mm / 4));
