// Manejo fluido: suaviza lo que llega del teclado y dibuja los vehiculos entre dos pasos de la fisica.
const norm = (a) => Math.atan2(Math.sin(a), Math.cos(a));

/** Muelle con amortiguacion critica: lleva x hacia `meta` sin tirones ni rebote. s = {v} guarda la velocidad; ts = retraso en segundos. */
export function muelle(x, meta, s, ts, dt) {
  const w = 2 / ts, q = w * dt, e = 1 / (1 + q + .48 * q * q + .235 * q * q * q), d = x - meta, t = (s.v + w * d) * dt;
  s.v = (s.v - w * t) * e;
  return meta + (d + t) * e;
}
/** Igual, para angulos: va por el camino corto. */
export const muelleA = (x, meta, s, ts, dt) => muelle(x, x + norm(meta - x), s, ts, dt);

const RETENCION = .35;   // s que el auto se queda parado al frenar del todo antes de meter reversa
/** Pasa la entrada del jugador a volante, gas y freno. Se llama en cada paso fijo. e = Entrada.leer() */
export function mandar(v, e, dt, { roto = 1, sens = 1 } = {}) {
  const av = Math.abs(v.vf);
  // pedales: el teclado solo da todo o nada, asi que el pie entra poco a poco; el mando ya es gradual
  const pide = e.y > 0 ? e.y * roto : e.y, g = v.pedal || 0;
  if (e.analogico) v.pedal = pide;
  else if (pide * g < 0) v.pedal = 0;
  else { const r = Math.abs(pide) < Math.abs(g) ? 9 : pide < 0 ? 7 : 4.5; v.pedal = g + Math.max(-r * dt, Math.min(r * dt, pide - g)); }
  v.gas = v.pedal; v.freno = 0; v.mano = !!e.mano;
  if (e.y >= 0) v.retiene = 0;
  else if (v.vf > 1) v.retiene = RETENCION;
  else if (v.retiene > 0) { v.retiene -= dt; v.gas = 0; v.freno = 1; }
  // volante: mas rapido al soltar o contravolantear, mas calmado cuanto mas rapido va
  const s = v.sv || (v.sv = { v: 0 }), vuelve = Math.abs(e.x) < Math.abs(v.volante) || e.x * v.volante < 0;
  const ts = e.analogico ? .05 : (vuelve ? .1 : .13 + Math.min(.11, av * .0028)) / sens;
  v.volante = Math.max(-1, Math.min(1, muelle(v.volante, e.x, s, ts, dt)));
}

const CLAVES = ['x', 'y', 'z', 'rumbo', 'cab', 'alab', 'bx', 'bz', 'by', 'dir', 'salto'];
/** Guarda la postura antes de un paso de la fisica. */
export function recuerda(o) { const a = o.ant || (o.ant = {}); for (const k of CLAVES) a[k] = o[k]; }
/** Pone el objeto en la postura intermedia (f = parte del paso que ya paso) para dibujarlo. Devuelve lo que necesita `restaura`, o null. */
export function intermedia(o, f) {
  const a = o && o.ant; if (!a || Math.abs(a.x - o.x) + Math.abs(a.z - o.z) + Math.abs(a.y - o.y) > 4) return null;   // sin paso previo, o acaba de reaparecer en otro sitio
  const m = { o, real: {}, puesto: {} };
  for (const k of CLAVES) { if (o[k] === undefined) continue; m.real[k] = o[k]; const d = o[k] - a[k]; o[k] = m.puesto[k] = a[k] + (k === 'rumbo' ? norm(d) : d) * f; }
  return m;
}
/** Vuelve a la postura real y conserva lo que se haya movido entre medias (un empujon, por ejemplo). */
export function restaura(m) { if (m) for (const k in m.real) m.o[k] = m.real[k] + (m.o[k] - m.puesto[k]); }
