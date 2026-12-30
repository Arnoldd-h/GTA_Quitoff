// Unidades del modelo de seguimiento: metros, segundos y m/s.
// La prioridad se decide por acceso. El desempate por id evita que dos coches
// que llegan juntos alternen entre ceder y arrancar en cuadros consecutivos.
import { luzSemaforo } from '../mundo/objetos.js';

const orden = { trunk: 5, primary: 4, secondary: 3, tertiary: 2, residential: 1 };
const prioridad = e => orden[e.c] ?? 0;

function distanciaRojo(v, desde, tiempo, frenada) {
  const e = v.e;
  let tope = Infinity;
  for (const q of e.s) {
    if (q[1] !== v.sd) continue;
    const parada = v.sd > 0 ? q[0] : e.len - q[0];
    const d = parada - v.s - v.rad;
    if (d < -.05 || d >= tope) continue; // si el morro ya pasó, despeja el cruce
    const luz = luzSemaforo(tiempo, q[2], q[3]);
    if (luz === 2) continue;
    // En ámbar sólo frenar si se puede detener sin una frenada de emergencia.
    if (luz === 1 && d < v.v * (.42 + v.v / (2 * frenada))) continue;
    // En un giro, la curva de enlace puede empezar antes de la línea pintada.
    tope = Math.min(d, Math.max(0, desde));
  }
  return tope;
}

// IDM con distancia entre parachoques, carga y adherencia. Mantiene el coche
// detenido ante un obstáculo mientras siga presente, por larga que sea la espera.
export function conducir(T, v, dt, jug, gente, giro, radio, tiempo, agua) {
  const e = v.e, resta = e.len - v.s, antes = resta - radio;
  const pesado = v.F.masa > 3, vel = v.v;
  const visibilidad = T.cuidado ?? 1;
  const precaucion = Math.max(agua, Math.min(1, (1 - visibilidad) * 4));
  const libre = (pesado ? 1.45 : 2.35) * (1 - .15 * agua);
  const suave = (pesado ? 2.75 : 3.25) * (1 - .24 * agua);
  const reaccion = (pesado ? 1.64 : 1.32) + .57 * precaucion;
  const alcance = 8 + vel * (reaccion + vel / (2 * suave));
  const dx = Math.sin(v.rumbo), dz = -Math.cos(v.rumbo);
  let lim = e.v * Math.min(1, v.v0) * (e.c === 'residential' ? .85 : 1) * (1 - .14 * agua) * visibilidad;
  let hueco = Infinity, lider = 0, bloquea = null;
  if (!v.cur) {
    if (giro > .5) lim = Math.min(lim, Math.sqrt(20 + 5 * Math.max(0, antes)));
    hueco = distanciaRojo(v, antes, tiempo, suave);
    if (!v.sig) {
      hueco = Math.min(hueco, resta - v.rad - 1);
      if (vel < .5 && resta < 12) {
        v.ciego = (v.ciego || 0) + dt;
        if (v.ciego > 3 && Math.hypot(v.x - T.fx, v.z - T.fz) > 45) v.fin = 1;
      }
    }
  } else if (giro > .5) lim = Math.min(lim, giro > .9 ? 5.2 : 6.5);

  const nodo = v.sd > 0 ? e.b : e.a;
  const observa = v.sig && !v.cur && antes >= 0 && antes < 7 + vel * 2.5;
  const radioBusca = alcance + v.rad + 8;
  for (const o of T.flota.l) {
    if (o === v || Math.abs(o.y - v.y) > 2.8) continue;
    const x = o.x - v.x, z = o.z - v.z;
    const misma = o.ia === 'via' && o.e === e && !o.cur && !v.cur;
    let d, avance;
    if (misma) {
      // En las curvas un coche que va delante puede quedar fuera del cono visual.
      if (o.sd !== v.sd || o.c !== v.c || o.s <= v.s) continue;
      d = o.s - v.s - v.rad - o.rad;
      avance = o.v;
    } else {
      if (Math.abs(x) > radioBusca || Math.abs(z) > radioBusca) continue;
      const f = x * dx + z * dz, lat = -x * dz + z * dx;
      const vx = o.vx || 0, vz = o.vz || 0;
      avance = vx * dx + vz * dz;
      const lateral = -vx * dz + vz * dx;
      // Los flujos transversales comparten un solo nodo, salvo en pasos elevados.
      // Prever el cruce antes de que el otro vehículo ocupe nuestro carril.
      if (observa && o.ia === 'via' && o.e !== e && (o.sd > 0 ? o.e.b : o.e.a) === nodo &&
          Math.abs(lateral) > .7 && Math.abs(lateral) > Math.abs(avance) && lat * lateral < 0) {
        const entra = resta / Math.max(vel, 3);
        const otro = (o.e.len - o.s) / Math.max(o.v, 1);
        const preferente = o.cur || prioridad(o.e) > prioridad(e) ||
          (prioridad(o.e) === prioridad(e) && o.e.id < e.id);
        if (preferente && otro < 3.5 && Math.abs(entra - otro) < 1.65 && antes < hueco) {
          hueco = antes; lider = 0; bloquea = null;
        }
      }
      if (f <= 0 || f > radioBusca) continue;
      const ancho = v.r + o.r + (o === jug ? .23 : .08);
      if (Math.abs(lat) >= ancho + (v.cur ? .23 : 0)) continue;
      if (o.ia === 'quieto' && Math.abs(lat) > ancho - .3) continue;
      if (Math.abs(lateral) > 1 && Math.abs(lateral) > Math.abs(avance)) {
        // Si ya habrá salido cuando lleguemos, no frenar a mitad del cruce.
        const falta = (f - v.rad - o.r) / Math.max(vel, 1);
        if (Math.abs(lat + lateral * Math.max(0, falta)) > o.rad + v.r + .65) continue;
        d = f - v.rad - o.r;
      } else d = f - v.rad - o.rad;
    }
    if (d < alcance && d < hueco) { hueco = d; lider = Math.max(0, avance); bloquea = o; }
  }

  for (const p of gente) {
    if (p.oculto || p.enTrole || p.banca || Math.abs(p.y - v.y) > 2.5) continue;
    const x = p.x - v.x, z = p.z - v.z;
    const f = x * dx + z * dz;
    if (f <= 0 || f > alcance + v.rad) continue;
    const lat = -x * dz + z * dx, ancho = v.r + .46;
    let librePeaton = f - v.rad - .5;
    if (Math.abs(lat) > ancho) {
      // Anticipa la entrada en el carril sin detenerse ante un peatón que
      // espera en la acera o camina paralelo al tráfico.
      if (Math.abs(lat) > ancho + 7 || !(p.v > .15 || p.vx || p.vz)) continue;
      const movil = p.vx || p.vz;
      const vx = movil ? (p.vx || 0) : Math.sin(p.rumbo) * p.v;
      const vz = movil ? (p.vz || 0) : -Math.cos(p.rumbo) * p.v;
      const lateral = -vx * dz + vz * dx;
      if (lat * lateral >= 0 || Math.abs(lateral) < .28) continue;
      const entrada = (Math.abs(lat) - ancho) / Math.abs(lateral);
      const salida = entrada + 2 * ancho / Math.abs(lateral);
      const paso = librePeaton / Math.max(vel - vx * dx - vz * dz, 2);
      if (entrada > 2.6 || entrada > paso + .55 || salida < paso - .4) continue;
      librePeaton += Math.min(0, vx * dx + vz * dz) * entrada;
    }
    if (librePeaton < hueco) { hueco = librePeaton; lider = 0; bloquea = null; }
  }

  let a = libre * (1 - Math.pow(vel / Math.max(1, lim), 4));
  if (hueco < Infinity) {
    const cierre = vel * (vel - lider) / (2 * Math.sqrt(libre * suave));
    const deseado = (pesado ? 1.85 : 1.35) + Math.max(0, vel * reaccion + cierre);
    a -= libre * (deseado / Math.max(.2, hueco)) ** 2;
  }
  const anterior = v.acelVia ?? 0;
  // Suaviza el arranque y la frenada normal. Un obstáculo próximo tiene prioridad.
  if (hueco > 1.5 + vel * (.6 + vel / 8)) a = Math.max(a, anterior - dt * 6);
  a = Math.max(-8.8, Math.min(a, libre, anterior + dt * 4));
  const tope = Math.max(0, hueco - .22) / Math.max(.001, dt) + lider;
  v.v = Math.min(tope, Math.max(0, vel + a * dt));
  v.acelVia = v.v < .02 ? 0 : a;
  v.frenando = a < -.55 || (v.v < .25 && hueco < 3);
  if (v.v < .25 && bloquea === jug && jug) {
    v.esp += dt;
    if (v.esp >= 5 && !v.pito) { v.pito = 5; T.alPitar?.(v); }
  } else v.esp = 0;
  if (v.pito) v.pito = Math.max(0, v.pito - dt);
  return a;
}
