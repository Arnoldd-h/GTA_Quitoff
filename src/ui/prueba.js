// Página de prueba: un auto simulado recorre calles reales y cada función tiene su botón.
import { Interfaz } from './interfaz.js';
import { Sonido } from '../audio/sonido.js';

const $ = (id) => document.getElementById(id);
const mapa = await (await fetch('/assets/ciudad/mapa.json')).json();
const registro = [];
const anotar = (n) => (...a) => { registro.push([n, ...a]); $('salida').textContent = registro.slice(-4).map((r) => JSON.stringify(r)).join('\n'); };

const sonido = new Sonido();
const ui = new Interfaz($('capa'), mapa, {
  alCambiarOpcion: (k, v) => { anotar('opcion')(k, v); if (k === 'volumen') sonido.volumen(v); if (k === 'radio') sonido.radio(v); },
  alEmpezar: () => { anotar('empezar')(); sonido.iniciar(); },
  alReanudar: anotar('reanudar'), alPonerDestino: anotar('destino'), alReaparecer: anotar('reaparecer'),
});
$('capa').addEventListener('interfaz:sonido', (e) => sonido.ui(e.detail));

// ---------- recorrido por el grafo de calles ----------
const nodos = new Map();
const llave = (x, z) => `${Math.round(x)},${Math.round(z)}`;
for (const v of mapa.vias) {
  if (/steps|pedestrian|service/.test(v.c)) continue;
  const n = v.p.length;
  for (const [a, dir] of [[llave(v.p[0], v.p[1]), 1], [llave(v.p[n - 2], v.p[n - 1]), -1]]) {
    if (dir < 0 && v.ow) continue;
    if (!nodos.has(a)) nodos.set(a, []);
    nodos.get(a).push({ v, dir });
  }
}
const puntosDe = ({ v, dir }) => {
  const s = [];
  for (let i = 0; i < v.p.length; i += 2) s.push([v.p[i], v.p[i + 1]]);
  return dir > 0 ? s : s.reverse();
};
const camino = [];                 // {x, z, calle}
const semilla = mapa.vias.find((v) => v.n === (new URLSearchParams(location.search).get('calle') || 'Avenida Río Amazonas'));
let tramo = { v: semilla, dir: 1 }, visto = new Map();
function alargar() {
  const p = puntosDe(tramo);
  for (const [x, z] of p) camino.push({ x, z, calle: tramo.v.n });
  const [fx, fz] = p.at(-1);
  const salidas = (nodos.get(llave(fx, fz)) || []).filter((s) => s.v !== tramo.v);
  if (!salidas.length) { tramo = { v: mapa.vias.filter((v) => /primary|secondary/.test(v.c))[visto.size * 37 % 700], dir: 1 }; visto.set(tramo.v, 9); return; }
  const nota = (s) => (visto.get(s.v) || 0) * 5 - (s.v.n === tramo.v.n ? 2 : 0) - (/primary|secondary|tertiary/.test(s.v.c) ? 1 : 0);
  salidas.sort((a, b) => nota(a) - nota(b));
  tramo = salidas[0];
  visto.set(tramo.v, (visto.get(tramo.v) || 0) + 1);
}
while (camino.length < 400) alargar();

const estado = {
  modo: 'auto', pausa: false, vehiculo: 'Sedán', velocidad: 0, marcha: 1, rpm: 0.2, acelerador: 0, derrape: 0,
  vida: 82, danio: 24, dinero: 1250, busqueda: 0, x: camino[0].x, z: camino[0].z, rumbo: 0, calle: '', barrio: '', hora: 17.6, lluvia: 0,
  mision: null, marcas: [], fps: 60,
};
const t0 = { s: 0, i: 0, t: 0 };
function simular(dt) {
  t0.t += dt;
  const auto = estado.modo === 'auto';
  estado.acelerador = 0.5 + 0.5 * Math.sin(t0.t * 0.35);
  estado.velocidad = auto ? 38 + 34 * Math.sin(t0.t * 0.35 - 0.5) : 5;
  estado.marcha = Math.min(6, 1 + Math.floor(estado.velocidad / 16));
  estado.rpm = 0.25 + 0.7 * ((estado.velocidad % 16) / 16);
  let paso = (estado.velocidad / 3.6) * dt;
  while (paso > 0) {
    const a = camino[t0.i], b = camino[t0.i + 1], l = Math.hypot(b.x - a.x, b.z - a.z);
    if (t0.s + paso < l) { t0.s += paso; paso = 0; } else { paso -= l - t0.s; t0.s = 0; t0.i++; if (camino.length - t0.i < 200) alargar(); continue; }
    estado.x = a.x + ((b.x - a.x) * t0.s) / l;
    estado.z = a.z + ((b.z - a.z) * t0.s) / l;
    let giro = Math.atan2(b.x - a.x, -(b.z - a.z)) - estado.rumbo;
    giro = Math.atan2(Math.sin(giro), Math.cos(giro));
    estado.rumbo += giro * Math.min(1, dt * 5);
    estado.derrape = Math.min(1, Math.abs(giro) * 0.6);
    estado.calle = (b.calle || '').replace(/^Avenida /, 'Av. ');
  }
  let mejor = Infinity;
  for (const b of mapa.barrios) { const d = Math.hypot(b.x - estado.x, b.z - estado.z); if (d < mejor) { mejor = d; estado.barrio = b.n; } }
  estado.hora = (estado.hora + dt / 60) % 24;
  if (estado.mision?.tiempo) estado.mision.tiempo = Math.max(0, estado.mision.tiempo - dt);
}
const adelante = (n) => camino[Math.min(camino.length - 1, t0.i + n)];
const rutaDemo = () => camino.slice(t0.i + 1, t0.i + 60).flatMap((p) => [p.x, p.z]);

// ---------- medición ----------
function medir(cuadros = 600) {
  const t = [], s = [];
  for (let i = 0; i < cuadros; i++) {
    simular(1 / 60);
    const a = performance.now();
    ui.actualizar(estado, 1 / 60);
    const b = performance.now();
    sonido.actualizar(estado, 1 / 60);
    t.push(b - a); s.push(performance.now() - b);
  }
  const res = (v) => { v.sort((x, y) => x - y); return { media: +(v.reduce((x, y) => x + y) / v.length).toFixed(3), p95: +v[Math.floor(v.length * 0.95)].toFixed(3), max: +v.at(-1).toFixed(3) }; };
  return { cuadros, interfaz: res(t), sonido: res(s) };
}
let corriendo = true, muestras = null;
function medirReal(cuadros = 600) {      // en cuadros de verdad, con el simulador en marcha
  return new Promise((listo) => { muestras = { t: [], n: cuadros, listo }; });
}
let antes = performance.now();
function cuadro(ahora) {
  const dt = Math.min(0.05, (ahora - antes) / 1000);
  antes = ahora;
  if (corriendo && !ui.menu.abierto) {
    simular(dt);
    const a = performance.now();
    ui.actualizar(estado, dt);
    const b = performance.now();
    sonido.actualizar(estado, dt);
    if (muestras) {
      muestras.t.push(b - a);
      if (muestras.t.length >= muestras.n) {
        const v = muestras.t.sort((x, y) => x - y);
        muestras.listo({ cuadros: v.length, media: +(v.reduce((x, y) => x + y) / v.length).toFixed(3), p95: +v[Math.floor(v.length * 0.95)].toFixed(3), max: +v.at(-1).toFixed(3) });
        muestras = null;
      }
    }
  }
  requestAnimationFrame(cuadro);
}
requestAnimationFrame(cuadro);

const marcasDemo = () => ['policia', 'taxi', 'taller', 'policia', 'mision'].map((tipo, i) => {
  const p = adelante(6 + i * 7);
  return { x: p.x + (i % 2 ? 40 : -30), z: p.z + 25 * (i - 2), tipo };
});
const pruebas = {
  'Carga 45 %': () => ui.carga(0.45, 'Trazando 7.593 calles'),
  'Carga 100 %': () => ui.carga(1, 'Lista'),
  'Inicio': () => ui.mostrarInicio(),
  'Pausa': () => ui.pausa(true),
  'Quitar pausa': () => ui.pausa(false),
  'Info': () => ui.mensaje('Guardaste la partida en el taller de La Floresta', { tipo: 'info' }),
  'Éxito': () => ui.mensaje('Entregaste los quesos a tiempo', { tipo: 'exito' }),
  'Alerta': () => ui.mensaje('Te vio una patrulla', { tipo: 'alerta' }),
  'Dinero': () => { estado.dinero += 25; ui.mensaje('Ganaste $25 por la carrera', { tipo: 'dinero' }); },
  'Titular': () => ui.titular('MISIÓN CUMPLIDA', 'Llevaste el pan de Guambra a San Blas. Ganas $80'),
  'Arrestado': () => ui.titular('ARRESTADO', 'Pagaste $50 de multa y recuperas el auto en el patio'),
  'Ruta': () => ui.ruta(rutaDemo()),
  'Sin ruta': () => ui.ruta(null),
  'Ayuda': () => ui.ayuda('Pulsa F para subir'),
  'Sin ayuda': () => ui.ayuda(null),
  'Radio': () => ui.emisora(sonido.radio(true)),
  'Misión': () => { const p = adelante(40); estado.mision = { titulo: 'Colada morada en camino', objetivo: 'Lleva la olla a la Plaza de Santo Domingo sin derramarla', x: p.x, z: p.z, tiempo: 95 }; },
  'Apuro': () => { pruebas['Misión'](); estado.mision.tiempo = 9; },
  'Sin misión': () => { estado.mision = null; },
  'Marcas': () => { estado.marcas = estado.marcas.length ? [] : marcasDemo(); },
  'Búsqueda': () => { estado.busqueda = (estado.busqueda + 1) % 6; },
  'A pie / auto': () => { estado.modo = estado.modo === 'auto' ? 'pie' : 'auto'; },
  'Mal estado': () => { estado.vida = 18; estado.danio = 85; },
  'Lluvia': () => { estado.lluvia = estado.lluvia ? 0 : 1; },
  'Noche / día': () => { document.body.dataset.fondo = document.body.dataset.fondo === 'dia' ? 'noche' : 'dia'; },
  'Iniciar sonido': () => sonido.iniciar(),
  'Golpe': () => sonido.golpe(0.8),
  'Bocina': () => { sonido.bocina(true); setTimeout(() => sonido.bocina(false), 500); },
  'Sirena': () => { sonido.sirena(true, 60); setTimeout(() => sonido.sirena(false, 60), 3000); },
  'Paso': () => sonido.paso(),
  'Puerta': () => sonido.puerta(),
  'Detener': () => { corriendo = !corriendo; },
  'Medir': async () => anotar('medida')(await medirReal()),
};
for (const n in pruebas) {
  const b = document.createElement('button');
  b.textContent = n;
  b.onclick = pruebas[n];
  $('botones').append(b);
}
window.prueba = { ui, sonido, estado, pruebas, medir, medirReal, simular, registro, mapa };
ui.pausa(false);
ui.hud.ver(true);

// Prueba de audio sin altavoces: desvía la salida a un analizador y mide nivel, pico y brillo.
window.prueba.medirAudio = async () => {
  sonido.iniciar();
  const { ctx } = sonido;
  const an = ctx.createAnalyser(), mudo = ctx.createGain();
  an.fftSize = 32768; mudo.gain.value = 0;
  sonido.salida.disconnect(); sonido.salida.connect(an); an.connect(mudo).connect(ctx.destination);
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));
  const x = new Float32Array(32768), f = new Float32Array(16384);
  const leer = async (veces = 1) => {
    let suma = 0, pico = 0, num = 0, den = 0;
    for (let v = 0; v < veces; v++) {
      if (v) await espera(700);
      an.getFloatTimeDomainData(x); an.getFloatFrequencyData(f);
      for (const s of x) { suma += s * s; pico = Math.max(pico, Math.abs(s)); }
      f.forEach((db, i) => { const p = 10 ** (db / 10); if (Number.isFinite(p)) { num += p * i; den += p; } });
    }
    return { rms: +Math.sqrt(suma / x.length / veces).toFixed(4), pico: +pico.toFixed(3), centroHz: Math.round((num / den) * ctx.sampleRate / 32768) };
  };
  corriendo = false;
  const base = { ...estado, modo: 'auto', velocidad: 0, rpm: 0, acelerador: 0, derrape: 0, lluvia: 0, pausa: false };
  const con = async (cambios) => {
    for (let i = 0; i < 50; i++) { sonido.actualizar({ ...base, ...cambios }, 0.016); await espera(20); }
    return leer();
  };
  const r = { estadoCtx: ctx.state };
  sonido.radio('Radio apagada');
  await espera(900);
  r.ralenti = await con({});
  r.corte = await con({ rpm: 1, acelerador: 1, velocidad: 60 });
  r.derrape = await con({ rpm: 0.5, velocidad: 60, derrape: 1 });
  r.viento130 = await con({ rpm: 0.5, velocidad: 130 });
  r.aPie = await con({ modo: 'pie' });
  r.aPieLluvia = await con({ modo: 'pie', lluvia: 1 });
  await espera(1200);
  r.pausaCalla = await leer();
  for (const [n, fn, ms] of [['golpeFuerte', () => sonido.golpe(1), 500], ['golpeLeve', () => sonido.golpe(0.2), 400], ['paso', () => sonido.paso(), 300], ['puerta', () => sonido.puerta(), 400], ['ui', () => sonido.ui('exito'), 500]]) { fn(); await espera(ms); r[n] = await leer(); await espera(800); }
  sonido.bocina(true); await espera(800); r.bocina = await leer(); sonido.bocina(false); await espera(900); r.bocinaFin = await leer();
  sonido.sirena(true, 10); await espera(900); r.sirena10 = await leer(); sonido.sirena(true, 250); await espera(1500); r.sirena250 = await leer(); sonido.sirena(false); await espera(1500); r.sirenaFin = await leer();
  for (let i = 0; i < 4; i++) { const n = sonido.radio(true); await espera(3500); r[n] = await leer(6); }
  r.apagada = sonido.radio(true); await espera(1200); r.radioFin = await leer();
  sonido.radio('Radio Chagra 98.1');
  corriendo = true;
  return r;
};
