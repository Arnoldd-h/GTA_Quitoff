// Opciones del jugador: valores por defecto, validación y guardado en localStorage.
import { EMISORAS, RADIO_APAGADA } from '../audio/emisoras.js';

const CLAVE = 'quito.opciones.v1';

// Pensadas para un portátil modesto (i7-8550U, GeForce MX130).
export const POR_DEFECTO = {
  calidad: 'media',
  distancia: 700,
  sombras: true,
  trafico: 0.5,
  hora: 'dinamica',
  clima: 'dinamico',
  epoca: 'real',
  volumen: { general: 0.8, efectos: 0.8, radio: 0.6 },
  radio: EMISORAS[0].nombre,
  sensibilidad: 1,
  raton: 1,
  invertir: false,
  cuadros: false,
  camara: 'media',
};

const entre = (min, max) => (v) => typeof v === 'number' && v >= min && v <= max;
const uno = (...lista) => (v) => lista.includes(v);
const booleano = (v) => typeof v === 'boolean';

const VALIDA = {
  calidad: uno('baja', 'media', 'alta', 'ultra'),
  distancia: entre(400, 1500),
  sombras: booleano,
  trafico: entre(0, 1),
  hora: (v) => v === 'dinamica' || entre(0, 24)(v),
  clima: uno('dinamico', 'despejado', 'nublado', 'llovizna', 'lluvia', 'tormenta', 'niebla'),
  epoca: uno('real', 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
  volumen: (v) => !!v && ['general', 'efectos', 'radio'].every((k) => entre(0, 1)(v[k])),
  radio: uno(RADIO_APAGADA, ...EMISORAS.map((e) => e.nombre)),
  sensibilidad: entre(0.2, 2),
  raton: entre(0.2, 2),
  invertir: booleano,
  cuadros: booleano,
  camara: uno('cercana', 'media', 'lejana', 'interior'),
};

export function leerOpciones() {
  const opciones = structuredClone(POR_DEFECTO);
  try {
    const guardadas = JSON.parse(localStorage.getItem(CLAVE)) || {};
    if (guardadas.lluvia === true && !guardadas.clima) guardadas.clima = 'lluvia';                       // opciones de antes del clima histórico
    if (guardadas.raton === undefined) { guardadas.raton = guardadas.sensibilidad; delete guardadas.sensibilidad; }   // «sensibilidad» movía la cámara
    for (const k in VALIDA) if (VALIDA[k](guardadas[k])) opciones[k] = guardadas[k];
  } catch { /* sin localStorage o dato corrupto: valores por defecto */ }
  return opciones;
}

export function guardarOpciones(opciones) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(opciones));
  } catch { /* modo privado o cuota llena: la partida sigue con lo elegido */ }
}
