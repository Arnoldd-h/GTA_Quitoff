// Conversaciones cortas: con el jugador, segun el momento, y entre la gente que se cruza. En los dialogos, lo que empieza por > lo dice el jugador.
import { VECINOS } from '../mundo/vecinos.js';
const QUIEN = ['Oficinista', 'Estudiante', 'Mochilero', 'Vecina', 'Vendedor', 'Vecino', 'Guardia', 'Deportista', 'Vecino', 'Vecina', ...VECINOS], TOPE = 4.6, azar = (l) => l[Math.floor(Math.random() * l.length)];
const HORAS = ['las doce', 'la una', 'las dos', 'las tres', 'las cuatro', 'las cinco', 'las seis', 'las siete', 'las ocho', 'las nueve', 'las diez', 'las once'];
/** si(c) decide si el tema viene al caso y puede dejar datos en c para las frases; w = cuanto pesa al elegir; fin(c) corre si se llega al final. */
export const TEMAS = [
  { id: 'lluvia', w: 4, si: (c) => c.J.cielo.lluvia > .12, d: [
    ['Achachay, y yo sin paraguas.', '>¿Pasará rápido?', 'A veces sí. Póngase bajo un alero y espere un ratito.'],
    ['Así es Quito: sol en la mañana y aguacero en la tarde.', '>Ya me di cuenta.', 'Lleve siempre una chompa, por si acaso.'],
    ['Cuidado al cruzar, que con la lluvia los carros no frenan igual.', '>Gracias, voy con calma.', 'Eso. Más vale llegar tarde que mojado y golpeado.']] },
  { id: 'pronostico', w: 3, si: (c) => { const k = c.J.clima, e = c.J.cielo.lluvia < .05 && k.modo === 'dinamico' && k.hoy.ev.find((q) => q.h0 > c.h + .4 && q.h0 < c.h + 7); if (!e) return false; c.hora = HORAS[Math.round(e.h0) % 12]; return true; }, d: [
    [(c) => `¿Ya vio esas nubes? Dicen que llueve a eso de ${c.hora}.`, '>Entonces mejor me apuro.', 'Vaya nomás, que todavía alcanza.'],
    ['Me duele la rodilla. Eso es que va a llover.', '>¿Y a qué hora será?', (c) => `Póngale a eso de ${c.hora}. Esta rodilla no falla.`]] },
  { id: 'frio', w: 2, si: (c) => { c.temp = Math.round(c.J.temp); return c.temp < 12 && c.J.cielo.lluvia < .12; }, d: [
    [(c) => `Achachay, ${c.temp} grados.`, '>Sí, hace un frío...', 'Un morocho caliente y se le pasa.']] },
  { id: 'calor', w: 2, si: (c) => { c.temp = Math.round(c.J.temp); return c.temp > 21; }, d: [
    ['Qué sol tan fuerte. Aquí arriba quema más.', '>¿Por la altura?', 'Claro, estamos a más de 2.800 metros. Póngase gorra.']] },
  { id: 'noche', w: 3, si: (c) => c.h > 22 || c.h < 5, d: [
    ['¿Y usted qué hace por aquí a estas horas?', '>Conociendo la ciudad.', 'De noche se ve linda, con las luces en las lomas. Vaya con cuidado.'],
    ['A esta hora ya no hay ni un alma.', '>Se está tranquilo.', 'Demasiado. Yo ya me voy a dormir.']] },
  { id: 'pico', w: 2, si: (c) => (c.h > 6.8 && c.h < 8.8) || (c.h > 17 && c.h < 19), d: [
    ['Mire ese tráfico. A esta hora es más rápido a pie.', '>Por eso bajé del auto.', 'Bien hecho. O tome el trole, que tiene su carril.'],
    ['Otra vez tarde. Siempre me digo que salgo más temprano.', '>¿Y va muy lejos?', 'No, pero con este tráfico todo queda lejos.']] },
  { id: 'almuerzo', w: 2, si: (c) => c.h > 12 && c.h < 14.2, d: [
    ['¿Ya almorzó? Hay unos almuerzos buenísimos por aquí.', '>¿Qué me recomienda?', 'Un locro de papas con queso y aguacate. Con eso aguanta la tarde.'],
    ['Con esta hambre, hoy me como hasta el ají.', '>¿Y qué va a pedir?', 'Seco de pollo, con bastante arroz.']] },
  { id: 'trole', w: 3, si: (c) => { const t = c.J.trole.cerca(c.J.pie); if (!t) return false; c.parada = t.p.n; c.min = Math.max(1, Math.round(c.J.trole.falta(t.p) / 60)); return true; }, d: [
    ['¿Usted también espera el trole?', '>Sí, ¿sabe si demora?', (c) => (c.min < 2 ? 'Ya mismo llega. Esté atento a la puerta.' : `Unos ${c.min} minutos, si el tráfico ayuda.`)],
    [(c) => `En ${c.parada} siempre sube bastante gente.`, '>¿Y hasta dónde va?', 'De La Y a Recoleta y de regreso. Cruza media ciudad.']] },
  { id: 'perro', w: 5, si: (c) => c.J.perros.l.some((q) => q.est === 'sigue'), d: [
    ['¡Qué lindo perrito! ¿Es suyo?', '>Me viene siguiendo desde hace rato.', 'Entonces ya le adoptó. Aquí los perros escogen a su gente.'],
    ['Ese perro ya es famoso en el barrio.', '>¿Y cómo se llama?', 'Cada quien le dice distinto. Él hace caso al que tiene pan.']] },
  { id: 'palomas', w: 3, si: (c) => c.J.palomas.l.some((q) => Math.hypot(q.x - c.p.x, q.z - c.p.z) < 14), d: [
    ['Vengo todos los días a ver las palomas.', '>¿No se asustan?', 'Si camina despacio, ni se mueven. Y si se sienta un rato, se le acercan.']] },
  { id: 'guia', w: 3, si: (c) => { let m = null, md = 700; for (const h of c.J.mapa.hitos) { const d = Math.hypot(h.x - c.p.x, h.z - c.p.z); if (d < md && d > 70 && !c.J.foto.vistos.has(h.k)) { md = d; m = h; } } if (!m || c.J.destino) return false; c.hito = m; c.lugar = m.n; return true; }, d: [
    ['¿Está paseando? Por aquí cerca hay algo que tiene que ver.', '>¿Qué me recomienda?', (c) => `${c.lugar}. Llévese una foto de recuerdo.`, '>¡Vamos para allá!'],
    ['Se nota que no es de por aquí. ¿Le ayudo en algo?', '>Busco un lugar bonito para una foto.', (c) => `Entonces vaya a ver esto: ${c.lugar}.`, '>Buena idea, voy.']],
    fin: (c) => { const h = c.hito, o = c.J.grafo.proyecta(h.x, h.z, 260) || h; c.J.ui.irA({ x: o.x, z: o.z }, h.n); } },
  { id: 'estudio', w: 2, si: (c) => c.p.k === 1, d: [
    ['Tengo examen mañana y no he leído nada.', '>¿Y qué hace aquí?', 'Tomando aire. Ya me voy a la biblioteca. En serio.']] },
  { id: 'guardia', w: 2, si: (c) => c.p.k === 6, d: [
    ['Buenas. Todo tranquilo por aquí.', '>Me alegro. ¿Mucho trabajo?', 'Estar de pie, nomás. Y cuidar que nadie se lleve las macetas.']] },
  { id: 'deporte', w: 2, si: (c) => c.p.k === 7, d: [
    ['Cinco kilómetros llevo. A esta altura cuentan el doble.', '>¿Y no se cansa?', 'Los primeros meses sí. Después el cuerpo se acostumbra.']] },
  { id: 'ciudad', w: 1.5, si: () => true, d: [
    ['¿Sabe cómo ubicarse en Quito? Mire las montañas.', '>¿Y cómo es eso?', 'El Pichincha siempre queda al occidente. Con eso ya no se pierde.'],
    ['Esta ciudad es larga y angosta, como un choclo.', '>¿Y a lo ancho?', 'A lo ancho todo es subida. Por eso tenemos buenas piernas.'],
    ['Uno se queja del tráfico, pero mire qué cielo.', '>Está precioso.', 'Y eso que no ha visto un atardecer desde el Panecillo.']] },
  { id: 'comida', w: 1.5, si: () => true, d: [
    ['Dicen que la mejor empanada de viento es la que sale quemando.', '>¿Con azúcar?', 'Con azúcar y un café. No hay otra forma.'],
    ['Mi abuela hacía unas humitas... como esas ya no hay.', '>¿Cuál era el secreto?', 'Choclo tierno y paciencia. Y no contarle a nadie el secreto.']] },
];
const RETAZOS = [['¿Y al final fuiste?', 'Fui, pero ya habían cerrado.'], ['Dile que me llame, ¿no?', 'Ya le dije. Dos veces.'], ['Te juro que lo dejé aquí.', 'Siempre dices lo mismo.'], ['¿Cuánto te cobró?', 'Ni te cuento, que te enojas.'], ['Mañana sí empiezo.', 'Eso dijiste el lunes.'], ['¿Nos tomamos un cafecito?', 'Uno rápido, que se me va el bus.'], ['El sábado hay minga en el barrio.', 'Entonces yo llevo la pala.']];

export class Charlas {
  constructor(J) { this.J = J; this.act = null; this.ultimo = null; this.tp = 2; this.eco = null; }
  /** Empieza a hablar con p del tema que mejor venga al caso; no repite el ultimo. */
  empieza(p) {
    if (this.act) this.termina(); this.eco = null; const J = this.J, l = []; let W = 0; for (const t of TEMAS) { if (t.id === this.ultimo) continue; const c = { J, p, h: J.cielo.hora }; if (t.si(c)) { W += t.w; l.push([W, t, c]); } }
    const r = Math.random() * W, [, t, c] = l.find((q) => q[0] >= r); this.ultimo = t.id; p.antes = p.est; p.est = 'charla'; p.par = null; this.act = { p, t, c, l: azar(t.d), i: -1, s: 0 }; this.sigue();
  }
  /** Pasa a la frase siguiente o se despide. */
  sigue() {
    const a = this.act; if (!a) return; a.s = 0; if (++a.i >= a.l.length) { this.termina(); if (a.t.fin) a.t.fin(a.c); return; }
    const q = a.l[a.i], s = typeof q === 'string' ? q : q(a.c), yo = s[0] === '>'; this.J.ui.dialogo(yo ? 'Tú' : QUIEN[a.p.k], yo ? s.slice(1) : s);
  }
  get ultima() { return !!this.act && this.act.i >= this.act.l.length - 1; }
  termina() { const a = this.act; this.act = null; if (a && a.p.est === 'charla') a.p.est = a.p.antes; this.J.ui.dialogo(null, ''); }

  actualizar(dt, f) {
    const J = this.J, a = this.act, pie = J.modo === 'pie' && !J.viaje ? J.pie : null;
    if (a) { a.s += dt; if (!pie || a.p.est !== 'charla' || !J.gente.l.includes(a.p) || Math.hypot(a.p.x - pie.x, a.p.z - pie.z) > TOPE || a.s > 16) this.termina(); else { const r = a.p.mira = Math.atan2(pie.x - a.p.x, -(pie.z - a.p.z)); if (!J.asiento && pie.v < .3) { const g = r + Math.PI - pie.rumbo; pie.rumbo += Math.atan2(Math.sin(g), Math.cos(g)) * Math.min(1, dt * 6); } } }
    // retazos de lo que hablan otros, al pasar a su lado
    if (this.eco) { const e = this.eco; e.t -= dt; if (e.t <= 0) { const q = e.l.shift(); if (q) { J.ui.dialogo(...q); e.t = 3.2; } else { this.eco = null; J.ui.dialogo(null, ''); } } }
    else if (pie && !this.act) for (const p of J.gente.l) if (p.est === 'platica' && p.par && !p.oido && !p.par.oido && Math.hypot(p.x - pie.x, p.z - pie.z) < 4.2) { p.oido = p.par.oido = true; const [x, y] = azar(RETAZOS); this.eco = { t: 0, l: [[QUIEN[p.k], x], [QUIEN[p.par.k], y]] }; break; }
    this.tp -= dt; if (this.tp > 0) return; this.tp = .8; if (J.cielo.lluvia > .12) return;
    const l = J.gente.l.filter((p) => p.est === 'camina' && !p.fijo && !(p.sinPar > 0)); for (let i = 0; i < l.length; i++) for (let k = i + 1; k < l.length; k++) {
      const p = l[i], q = l[k], d = Math.hypot(p.x - q.x, p.z - q.z); if (d > 2.3 || d < .55 || Math.abs(p.y - q.y) > .6 || p.par || q.par || Math.random() > .3) continue; const t = 9 + Math.random() * 12;
      for (const [u, w] of [[p, q], [q, p]]) { u.est = 'platica'; u.par = w; u.t = t; u.oido = false; u.mira = Math.atan2(w.x - u.x, -(w.z - u.z)); }
    }
  }
}
