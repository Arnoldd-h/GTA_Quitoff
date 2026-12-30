import * as THREE from 'three';
import { Suelo, json } from './mundo/datos.js';
import { Ciudad, materiales, U } from './mundo/ciudad.js';
import { cargarTexturas } from './mundo/texturas.js';
import { Cielo } from './mundo/cielo.js';
import { DistantTerrain } from './mundo/distantTerrain.js';
import { PostProceso } from './mundo/postproceso.js';
import { SistemaTela } from './mundo/tela.js';
import { Vegetacion } from './mundo/vegetacion.js';
import { WeatherSystem } from './mundo/clima.js';
import { ClimaTools } from './mundo/climatools.js';
import { EntornoIBL } from './mundo/entorno.js';
import { Objetos, Placas } from './mundo/objetos.js';
import { Hitos } from './mundo/hitos.js';
import { Azoteas } from './mundo/azoteas.js';
import { RelieveEdificios } from './mundo/relieveEdificios.js';
import { Ronda } from './mundo/ronda.js';
import { Bordes, escalar } from './mundo/bordes.js';
import { sombrasSuaves } from './mundo/superficie.js';
import { estiloCine, desenfoque } from './mundo/cine.js';
import { Pisadas } from './mundo/acabado.js';
import { Explora } from './juego/explora.js';
import { Grafo } from './juego/grafo.js';
import { Flota, Vehiculo, FICHAS } from './juego/vehiculo.js';
import { MarcasRuedas } from './juego/huellas.js';
import { Trafico } from './juego/trafico.js';
import { Peatones } from './juego/peatones.js';
import { Personaje3D } from './juego/personaje3d.js';
import { Entrada, Camara } from './juego/control.js';
import { andar, puerta, sitio } from './juego/personaje.js';
import { Trole } from './juego/trole.js';
import { Vida } from './juego/vida.js';
import { Interiores } from './juego/interiores.js';
import { Bancas } from './juego/bancas.js';
import { Palomas } from './juego/palomas.js';
import { Aves } from './mundo/aves.js';
import { Perros } from './juego/perros.js';
import { Canes } from './mundo/canes.js';
import { Charlas } from './juego/charlas.js';
import { Paseos } from './juego/lugares.js';
import { Foto } from './juego/foto.js';
import { Garaje } from './juego/garaje.js';
import { Partidas } from './juego/partidas.js';
import { MODELOS } from './mundo/figura.js';
import { PRIMERO } from './mundo/vecinos.js';
import { Paneles } from './ui/paneles.js';
import { mandar, recuerda, intermedia, restaura } from './juego/conduccion.js';
import { Clima, intensidad } from './juego/clima.js';
import { Misiones } from './juego/misiones.js';
import { Interfaz } from './ui/interfaz.js';
import { Sonido } from './audio/sonido.js';

const lienzo = document.getElementById('lienzo'), capa = document.getElementById('ui'), PASO = 1 / 60, norm = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const J = { dinero: 120, vida: 100, modo: 'auto', auto: null, pie: null, estadoJuego: 'carga', luces: null, escala: 1, trazo: null, destino: null }; window.J = J;
const CALMO = matchMedia('(prefers-reduced-motion: reduce)');

async function iniciar() {
  sombrasSuaves(); const cine = estiloCine(), mapa = J.mapa = await json('ciudad/mapa.json'); let op;
  const ui = J.ui = new Interfaz(capa, mapa, { alCambiarOpcion: (k, v) => opcion(k, v), alEmpezar: () => jugar(), alReanudar: () => jugar(), alPonerDestino: (d) => { J.destino = d; J.trD = 0; if (!d && !J.mis.act) J.trazo = null; }, alReaparecer: () => reaparecer(), alBarrio: (i, viaja) => { const b = J.exp.B.find((q) => q.i === i); if (!b) return; if (viaja) { const d = J.exp.llegada(b); J.ui.irA(null); reaparecer(d.x, d.z); } else J.exp.guia(b); }, alCambiarClima: (id) => ponClima(J.estados.manual && J.estados.estadoActual().id === id ? 'auto' : id), alListar: () => J.exp.lista(), alPanel: (id, s) => { if (J.paneles) id && s ? J.paneles.abre(id, s) : J.paneles.cierra(); } }); op = ui.opciones; ui.carga(.02, 'Trazando las calles');
  const son = J.son = new Sonido(); capa.addEventListener('interfaz:sonido', (e) => son.ui(e.detail));
  const R = J.R = new THREE.WebGLRenderer({ canvas: lienzo, antialias: false, powerPreference: 'high-performance' }); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; J.cine = cine; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.12; R.info.autoReset = false;   // los bordes los suavizan bordes.js (Media) o el compositor (Alta y Ultra)
  lienzo.addEventListener('webglcontextlost', (e) => { e.preventDefault(); ui.mensaje('La gráfica se reinició. Recarga la página para seguir.', { tipo: 'alerta', ms: 20000 }); });
  const E = J.escena = new THREE.Scene(), C = J.C = new THREE.PerspectiveCamera(62, 1, .25, 100000); C.rotation.order = 'YXZ';
  U.calidadFx.value = { baja: 0, media: 1, alta: 2, ultra: 3 }[op.calidad] ?? 1;
  const suelo = J.suelo = await new Suelo().cargar(); ui.carga(.08, 'Levantando el relieve'); const tr = await json('ciudad/trafico.json'); const grafo = J.grafo = new Grafo(tr); suelo.grafo = grafo; await cargarTexturas(R, op.calidad, Math.min(/alta|ultra/.test(op.calidad) ? 8 : 4, R.capabilities.getMaxAnisotropy()), (p) => ui.carga(.08 + p * .3, 'Pintando fachadas'));
  const obj = J.obj = new Objetos(E, suelo), ciudad = J.ciudad = new Ciudad(E, suelo, obj, materiales()); await ciudad.vistaLejana();
  J.relieveEdificios = new RelieveEdificios(E, suelo);
  J.azoteas = new Azoteas(E);
  J.cotopaxi = new DistantTerrain(E); await J.cotopaxi.cargar(); ui.carga(.42, 'Plantando árboles y semáforos'); await obj.cargar(tr.tipos, (p) => ui.carga(.42 + p * .12)); J.placas = new Placas(E, obj); await J.placas.cargar();
  const hitos = J.hitos = new Hitos(E, suelo); await hitos.cargar(R, mapa.hitos, (p) => ui.carga(.54 + p * .14, 'Subiendo la Virgen al Panecillo')); J.ronda = new Ronda(E, suelo, obj); await J.ronda.cargar(R, op.calidad, Math.min(/alta|ultra/.test(op.calidad) ? 8 : 4, R.capabilities.getMaxAnisotropy())); const flota = J.flota = new Flota(E); await flota.cargar((p) => ui.carga(.68 + p * .1, 'Encendiendo motores')); const gente = J.gente = new Peatones(E, grafo, suelo); await gente.cargar((p) => ui.carga(.78 + p * .05, 'Despertando a la gente'));
  J.cielo = new Cielo(E, op.sombras); J.clima = new Clima(); J.estados = new WeatherSystem(J.cielo); J.climaTools = new ClimaTools(); J.tela = new SistemaTela(E, obj); J.veg = new Vegetacion(E, suelo); await J.veg.cargar(op.calidad); J.huellas = new MarcasRuedas(E); J.trafico = new Trafico(flota, grafo, suelo); J.entrada = new Entrada(lienzo); J.entrada.alSoltar = () => {
    if (J.estadoJuego !== 'juego') return;
    // Chromium consume Esc al liberar el ratón. Debe equivaler a salir por la puerta.
    if (J.interiores?.act && document.hasFocus() && !document.hidden) {
      J.entrada.soltar(); J.interiores.salir(); return;
    }
    pausar();
  }; J.cam = new Camara(C, suelo); J.mis = new Misiones(J); J.exp = new Explora(J); J.trole = new Trole(J); J.interiores = new Interiores(J); J.vida2 = new Vida(J); J.bancas = new Bancas(J); J.palomas = new Palomas(J); J.aves = new Aves(E); J.perros = new Perros(J); J.charlas = new Charlas(J); J.canes = new Canes(E); await J.canes.cargar(); J.pisadas = new Pisadas(E, suelo); J.paseos = new Paseos(J); J.garaje = new Garaje(J); J.partidas = new Partidas(J); J.foto = new Foto(J, { tiempo, medir }); J.paneles = new Paneles(J, () => ui.volver()); J.sonTrole = (v, q) => { if (v) { const f = J.foco(); son.puertasTrole(q === 'abre', Math.hypot(v.x - f.x, v.z - f.z)); } };
  J.persona = { k: 8, ropa: [-1, -1] }; try { const q = JSON.parse(localStorage.getItem('quito.personaje.v1')); if (q && Number.isInteger(q.k) && q.k >= 0 && q.k < MODELOS && Array.isArray(q.ropa) && q.ropa.length === 2 && q.ropa.every(Number.isInteger)) J.persona = { k: q.k, ropa: q.ropa, cuerpo3d: q.k < PRIMERO && q.cuerpo3d === true }; } catch { /* el de siempre */ } ui.mapaGrande.recorrido = J.exp.trazo;
  J.gente.reservarModelo(J.persona.k);
  if (J.persona.cuerpo3d) await J.ponCuerpo(true);
  J.faros = new THREE.SpotLight(0xfff0d0, 0, 62, .52, .55, 1.1); J.faros.castShadow = false; E.add(J.faros, J.faros.target);
  J.trafico.alPitar = (v) => { const f = J.foco(); if (Math.hypot(v.x - f.x, v.z - f.z) < 45) { son.bocina(true); setTimeout(() => { if (!J.bocina) son.bocina(false); }, 260); } };
  const partida = ponPartida(); J.garaje.anota(J.auto); ui.aplicarOpciones(); J.mis.cargar(partida?.actividades); tiempo(0, true); medir(); addEventListener('resize', medir); ciudad.prisa = true; const f = J.foco(); while (!ciudad.listo(f.x, f.z, 300)) { ciudad.actualizar(f.x, f.z); ui.carga(.84 + .14 * Math.min(1, ciudad.t.size / 14), 'Acercándonos a la Plaza Grande'); await new Promise((r) => setTimeout(r, 16)); }
  J.vida2.actualizar(0, f); J.trafico.inicio = gente.inicio = J.trole.inicio = J.palomas.inicio = true; J.perros.inicio = true; J.palomas.actualizar(.05, f); J.perros.actualizar(.05, f); J.palomas.inicio = J.perros.inicio = false; J.trole.actualizar(.05, f, null); J.trole.inicio = false; for (let i = 0; i < 50; i++) { J.trafico.actualizar(.05, J.auto, f, null, obj, gente.l, f); gente.actualizar(.05, f, null, [], () => {}); } J.trafico.inicio = gente.inicio = false; ciudad.prisa = false; asentar();
  if (partida?.pie === true && Number.isFinite(partida.r) && Math.hypot(partida.x-f.x,partida.z-f.z) < 180 &&
      !suelo.chocaMuros(partida.x,partida.z,.32,suelo.relieve(partida.x,partida.z)+.5)) J.aPie(partida, null, partida.r);
  J.mis.mercado.actualizar(J.foco());
  J.estadoJuego = 'inicio'; J.t = performance.now(); ui.mostrarInicio(); R.setAnimationLoop(cuadro);
}
function medir() { const w = innerWidth, h = innerHeight, q = J.ui.opciones.calidad, pr = Math.min(devicePixelRatio, q === 'ultra' ? 2 : q === 'alta' ? 1.5 : 1) * (q === 'baja' ? .75 : 1) * J.escala; J.R.setPixelRatio(pr); J.R.setSize(w, h, false); J.C.aspect = w / h; J.C.updateProjectionMatrix(); J.post?.medir(w, h, pr); }
function opcion(k, v) {
  if (!J.cielo) return; if (k === 'distancia') { J.ciudad.radio = v; arboles(); } else if (k === 'sombras') { J.cielo.sombras(v); } else if (k === 'trafico') { J.trafico.densidad = v * 1.4; J.gente.densidad = .3 + v; } else if (k === 'hora') { J.estados.poner('auto'); if (v !== 'dinamica') J.cielo.hora = v; J.horaFija = v !== 'dinamica'; } else if (k === 'clima') { J.estados.poner('auto'); J.clima.modo = v; } else if (k === 'epoca') J.clima.ponEpoca(v); else if (k === 'volumen') J.son.volumen(v); else if (k === 'radio') J.son.radio(v); else if (k === 'sensibilidad') J.sens = v; else if (k === 'raton') J.cam.sens = v; else if (k === 'invertir') J.entrada.invertir = v; else if (k === 'cuadros') J.ui.hud.cuadros = v; else if (k === 'camara') { const m = { cercana: 0, media: 1, lejana: 2, interior: 3 }[v]; if (J.viaje) J.trole.modo0 = m; else J.cam.pon(m); }
  else if (k === 'calidad') {
    const fx = v === 'alta' || v === 'ultra'; U.calidadFx.value = { baja: 0, media: 1, alta: 2, ultra: 3 }[v]; capa.classList.toggle('iu-sin-desenfoque', !fx);   // el vidrio esmerilado obliga a desenfocar el cuadro entero cada vez
    J.cielo.configurarCascadas(v); J.tela.configurar(v); J.veg.configurar(v); J.ciudad.radioSombra = v === 'ultra' ? 240 : v === 'alta' ? 180 : 130; arboles();
    if (fx) { if (J.post) J.post.configurar(v); else J.post = new PostProceso(J.R, J.escena, J.C, v, J.cielo); } else if (J.post) { J.post.dispose(); J.post = null; } J.R.toneMapping = J.post && J.cine ? THREE.CustomToneMapping : THREE.ACESFilmicToneMapping; if (v === 'media') J.bordes ??= new Bordes(J.R);
    else if (J.bordes) { J.bordes.dispose(); J.bordes = null; }
    medir(); if (J.calidad0 && J.calidad0 !== v) J.ui.mensaje('Las texturas nuevas se cargan al reiniciar el juego', { tipo: 'info', ms: 4000 }); J.calidad0 = J.calidad0 || v;
  }
}
/** Hasta donde se plantan arboles: en Alta y Ultra, 850 m o mas; en una grafica integrada, algo mas cerca. */
function arboles() { const { calidad: q, distancia: d } = J.ui.opciones; J.obj.radioArbol = /alta|ultra/.test(q) ? Math.min(950, Math.max(700, d * .9)) : Math.min(520, d * .75); }
/** Clima elegido con C o con los botones: 'auto' vuelve al tiempo historico. */
function ponClima(id) { const w = J.estados.poner(id); if (!w.manual && J.horaFija) J.cielo.hora = J.ui.opciones.hora; J.ui.mensaje(w.manual ? `Clima: ${w.nombre}` : 'Clima: cambia solo', { tipo: 'info', ms: 1400 }); }
function otroClima() { const e = J.estados, l = e.estados; ponClima(!e.manual ? l[0].id : e.indice + 1 < l.length ? l[e.indice + 1].id : 'auto'); }
J.foco = () => (J.modo === 'auto' ? J.auto : J.pie); J.camInfo = () => ({ x: J.C.position.x, z: J.C.position.z, r: J.C.rotation.y });
J.guardar = () => { try { const f = J.foco(), a = J.auto || J.ultimo; localStorage.setItem('quito.partida.v1', JSON.stringify({ dinero: J.dinero, x: f.x, z: f.z, r: f.rumbo, tipo: a ? a.tipo : null, color: a ? a.color : 0, hora: J.cielo.hora, clima: J.clima.guardado(), vida: J.vida, danio: a?.danio || 0, pie: J.modo === 'pie' && !J.viaje, actividades: J.mis.guardar() })); J.exp && J.exp.guardar(); } catch { /* sin almacenamiento */ } };
function ponPartida() { let p = null; try { p = JSON.parse(localStorage.getItem('quito.partida.v1')); } catch { /* partida danada */ } if (!p || !(Math.abs(p.x) < 1e5 && Math.abs(p.z) < 1e5)) p = null; const o = J.grafo.proyecta(p ? p.x : -1500, p ? p.z : 2075, 200) || J.grafo.proyecta(-1500, 2075, 500); const a = Math.atan2(o.dx, -o.dz), c = J.grafo.carril(o.a, 0); J.auto = J.flota.crear(p && Object.hasOwn(FICHAS, p.tipo) ? p.tipo : 'sedan', o.x - o.dz * c, o.y, o.z + o.dx * c, a, p && p.color ? p.color : 0x8c1c20); if (p) { J.dinero = Number.isSafeInteger(p.dinero) && p.dinero >= 0 ? p.dinero : 120;
    J.cielo.hora = Number.isFinite(p.hora) && p.hora >= 0 && p.hora < 24 ? p.hora : 9.5;
    if (Number.isFinite(p.vida) && p.vida > 0 && p.vida <= 100) J.vida = p.vida;
    if (Number.isFinite(p.danio) && p.danio >= 0 && p.danio <= 100) J.auto.danio = p.danio;
     J.clima.lee(p.clima); } J.cam.r = a;
  for (const [x, z, r, c] of [[1365, -1980, .4, 0x123c8c], [-1725, 2825, -.8, 0xd3202c], [-145, 1760, 1.2, 0x1f7a4d]]) { const h = J.flota.crear('helicoptero', x, J.suelo.relieve(x, z) + .15, z, r, c); h.abandonado = true; h.ia = 'quieto'; }   // La Carolina, El Panecillo e Itchimbia
  return p;
}
/** Trae un helicoptero a donde esta el jugador, ya dentro. */
function pideHelicoptero() {
  const m = (s, tipo = 'info', ms = 4200) => J.ui.mensaje(s, { tipo, ms }), v0 = J.auto; if (v0 && v0.F.heli) return m('Helicóptero: Espacio sube, Mayús baja, W A S D para volar y F para bajarte');
  if (J.viaje) return m('Bájate primero del trole', 'alerta'); const f = J.foco(), g = J.suelo.en(f.x, f.z, f.y + 1); if (g.tipo === 't' && g.tramo) return m('Aquí dentro no cabe un helicóptero', 'alerta');
  if (J.asiento) J.bancas.suelta(); if (J.charlas.act) J.charlas.termina(); J.sube = null; J.vida2.acc = null; const y = g.y, r = f.rumbo || 0;
  if (v0) { v0.x -= Math.cos(r) * 4.2; v0.z -= Math.sin(r) * 4.2; if (J.suelo.chocaMuros(v0.x, v0.z, v0.r, y + .4)) J.flota.quitar(v0); else { v0.y = J.suelo.en(v0.x, v0.z, y + 1.5).y; v0.vx = v0.vz = v0.giro = 0; deja(v0); } }
  else { J.gente.l = J.gente.l.filter((p) => p !== J.pie); J.pie = null; }
  if (J.heliPedido && J.flota.l.includes(J.heliPedido)) J.flota.quitar(J.heliPedido);   // solo hay uno de encargo
  const h = J.heliPedido = J.auto = J.flota.crear('helicoptero', f.x, y, f.z, r, 0x123c8c); h.abandonado = false; h.ia = null; h.rpmRotor = .75; J.modo = 'auto'; J.cam.funde(); J.cam.r = r; J.cam.des = 0; J.cam.i = .16; J.cam.ya = undefined; J.son.puerta(); m(J.garaje.anota(h) ? 'Helicóptero listo y anotado en tu garaje. Espacio sube, Mayús baja' : 'Helicóptero listo. Espacio sube, Mayús baja', 'exito');
}
J.invocarHelicoptero = pideHelicoptero;
/** Deja estacionado el vehiculo del que se baja el jugador. */
function deja(v) { v.abandonado = true; v.volante = v.gas = 0; v.freno = 1; if (v.F.heli) { v.ia = 'quieto'; v.subir = v.bajar = 0; } else { v.ia = 'golpe'; v.tg = 1e9; J.trafico.autos.push(v); } J.ultimo = { tipo: v.tipo, color: v.color, danio: v.danio }; }
// Llegada peatonal desde Actividades o desde una partida guardada.
J.aPie = (q, mira, r = 0) => {
  const y = J.suelo.en(q.x, q.z, J.suelo.relieve(q.x, q.z) + 2).y;
  const rumbo = mira ? Math.atan2(mira.x - q.x, q.z - mira.z) : r;
  const p = J.gente.crear(q.x, y, q.z, rumbo, J.persona.k);
  Object.assign(p, { ropa: J.persona.ropa, paraguas: 0, est: 'jugador', fijo: true });
  deja(J.auto); J.pie = p; J.auto = null; J.modo = 'pie';
  if (J.cam.modo === 5) J.cam.pon(1);
  Object.assign(J.cam, { r: rumbo, i: .16, d: 2, des: 0, ya: undefined });
  J.vida2.acc = null; J.vida2.ta = 0;
};
function asentar() { const v = J.auto; for (let i = 0; i < 40; i++) v.paso(PASO, J.suelo, 0); v.vx = v.vz = v.giro = 0; }
function jugar() { J.son.iniciar(); if (J.estadoJuego === 'inicio') { J.son.volumen(J.ui.opciones.volumen); J.son.radio(J.ui.opciones.radio); if (!J.mis.act && !J.pie) J.ui.titular('Quito', 'Esc abre Actividades · N te guía a un barrio nuevo · G llama un helicóptero'); if (J.clima.modo === 'dinamico') J.ui.mensaje(J.clima.parte(), { tipo: 'info', ms: 9000 }); } J.estadoJuego = 'juego'; J.entrada.activa = true; J.entrada.soltar(); J.t = performance.now(); lienzo.focus(); J.entrada.captura(); }
function pausar() { J.interiores.salir(); J.estadoJuego = 'pausa'; J.bocina = false; J.son.bocina(false); J.entrada.activa = false; J.entrada.soltar(); J.guardar(); J.ui.pausa(true); }
J.ponPersona = () => { J.gente.reservarModelo(J.persona.k); try { localStorage.setItem('quito.personaje.v1', JSON.stringify(J.persona)); } catch { /* sin almacenamiento */ } if (J.pie) { J.pie.k = J.persona.k; J.pie.ropa = J.persona.ropa; } };
function reaparecer(x, z) { if (J.interiores?.act) J.interiores.salir(); if (J.viaje) J.trole.baja(true); if (J.asiento) J.bancas.suelta(); if (J.charlas.act) J.charlas.termina(); J.sube = null; J.vida2.acc = null; const f = J.foco(), o = J.grafo.proyecta(x ?? f.x, z ?? f.z, 600, x === undefined ? f.y : null) || J.grafo.proyecta(-1500, 2075, 500); if (J.modo !== 'auto') { J.auto = J.flota.crear(J.ultimo ? J.ultimo.tipo : 'sedan', 0, 0, 0, 0, J.ultimo ? J.ultimo.color : undefined); J.modo = 'auto'; J.gente.l = J.gente.l.filter((p) => p !== J.pie); J.pie = null; } const v = J.auto, c = J.grafo.carril(o.a, 0); v.x = o.x - o.dz * c; v.z = o.z + o.dx * c; v.y = o.y + .1; v.rumbo = Math.atan2(o.dx, -o.dz); v.vx = v.vz = v.vy = v.giro = 0; v.danio = Math.min(v.danio, 60); J.cam.r = v.rumbo; J.cam.des = 0; J.cam.i = .16; J.ciudad.prisa = true; J.espera = 3; }
J.reaparecer = reaparecer;
J.arrestado = () => { const c = Math.min(J.dinero, Math.round(40 + J.dinero * .1)); J.dinero -= c; J.mis.limpia(); J.ui.titular('ARRESTADO', c ? `Multa: $${c}` : 'Sales de la comisaría'); J.vida = 100; reaparecer(-1330, 2010); J.guardar(); };
function borde() { const t = performance.now(); if (t - (J.tBorde || -1e9) < 9000) return; J.tBorde = t; J.ui.mensaje('Aquí termina la zona modelada. Da la vuelta', { tipo: 'alerta', ms: 4000 }); }
function herido() { const c = Math.min(J.dinero, 80); J.dinero -= c; if (J.mis.act) J.mis.fin(false, 'Quedaste fuera de combate'); J.mis.limpia(); J.vida = 100; if (J.auto) J.auto.danio = 0; J.ui.titular('AL HOSPITAL', c ? `Cuenta médica: $${c}` : 'Ya estás bien'); reaparecer(-560, 1330); J.guardar(); }
function subirBajar() {
  if (J.asiento) return J.bancas.levanta();
  J.vida2.acc = null;
  if (J.modo === 'auto') { const v = J.auto; if (v.F.heli && v.aire) { J.ui.mensaje('Aterriza primero: Mayús baja', { tipo: 'info', ms: 2200 }); return; } if (v.vel > 5) return; const q = sitio(J, v); if (!q) { J.ui.mensaje(v.F.heli && v.y > J.suelo.relieve(v.x, v.z) + 2 ? 'Desde la azotea no hay por dónde bajar. Aterriza en la calle' : 'No hay espacio para bajar', { tipo: 'alerta', ms: 2000 }); return; } const p = J.gente.crear(q.x, v.y + .1, q.z, v.rumbo, J.persona.k); p.ropa = J.persona.ropa; p.paraguas = 0; p.est = 'jugador'; p.fijo = true; J.cam.funde(); J.pie = p; deja(v); if (J.cam.modo === 5) J.cam.pon(1); J.auto = null; J.modo = 'pie'; J.cam.d = 2; J.cam.r = v.rumbo; J.cam.i = .16; J.son.puerta(); return; }
  const p = J.pie; let m = null, md = 4.2; for (const v of J.flota.l) { const d = Math.hypot(v.x - p.x, v.z - p.z) - v.r * .6; if (d < md && Math.abs(v.y - p.y) < 2.5 && v.vel < 7 && v.ia !== 'linea') { md = d; m = v; } } if (!m) { J.sube = null; return; } if (!(J.sube && J.sube.ya) && m.vel < 1.5) { const q = puerta(m, p); if (Math.hypot(q.x - p.x, q.z - p.z) > .5) { J.sube = { v: m, t: 0 }; return; } } if (J.sube) { m = J.sube.v; J.sube = null; if (m.muerto) return; } J.cam.funde(); const ocupado = m.ia === 'via' || m.ia === 'policia' || (m.ia === 'golpe' && !m.abandonado); J.trafico.soltar(m); if (ocupado) { const s = Math.cos(m.rumbo), c = Math.sin(m.rumbo), q = J.gente.crear(m.x - s * (m.r + .8), m.y, m.z - c * (m.r + .8), m.rumbo - 1.57); q.est = 'huye'; q.t = 6; J.gente.asustar(m.x, m.z, 14); if (m.tipo === 'patrullero') J.mis.delito(2, 'Robaste un patrullero'); else if (J.trafico.autos.some((a) => /patrullero/.test(a.tipo) && Math.hypot(a.x - m.x, a.z - m.z) < 80) || Math.random() < .35) J.mis.delito(1, 'Robaste un vehículo'); } J.gente.l.splice(J.gente.l.indexOf(p), 1); J.pie = null; J.auto = m; m.ia = null; m.freno = 0; if (m.F.heli) m.abandonado = false; J.modo = 'auto'; J.cam.r = m.rumbo; J.cam.des = 0; J.cam.i = .16; J.son.puerta(); J.ui.mensaje(J.garaje.anota(m) ? `${m.F.nombre}: nuevo en tu garaje` : m.F.nombre, { tipo: 'info', ms: 2600 }); if (m.tipo === 'taxi' && J.mis.hechas.has('ronda') && !J.mis.act) J.ui.mensaje('Empieza el turno de taxi en Actividades', { tipo: 'info', ms: 4000 });
}
function mundo(dt, e) { // un paso fijo de simulacion
  const v = J.auto; J.tGolpe = Math.max(0, (J.tGolpe || 0) - dt); if (v) { const roto = v.danio >= 100 ? .22 : 1; mandar(v, e, dt, { roto, sens: J.sens }); if (J.espera > 0) { v.gas = v.pedal = 0; v.freno = 1; } if (v.F.heli) { v.subir = J.espera > 0 ? 0 : (e.sube || 0) * roto; v.bajar = J.espera > 0 ? 0 : e.baja || 0; }
    const n = v.vel > 18 && !v.F.heli ? 2 : 1; for (let i = 0; i < n; i++) { v.paso(dt / n, J.suelo, U.mojado.value, J.climaTools.datos); v.chocar(J.suelo, J.obj, (k, s) => { J.son.golpe(Math.min(1, .25 + s * .02)); if (k.startsWith('semaforo')) J.mis.delito(.3); }); }   // a mas de 65 km/h, dos medios pasos: no se salta un muro fino
    const M = J.mapa.limites; const bx = Math.max(M[0] + 15, Math.min(M[2] - 15, v.x)), bz = Math.max(M[1] + 15, Math.min(M[3] - 15, v.z)); if (bx !== v.x || bz !== v.z) { if (bx !== v.x) v.vx = 0; if (bz !== v.z) v.vz = 0; v.x = bx; v.z = bz; borde(); } } else if (J.viaje) { const w = J.viaje.v, p = J.pie; p.x = w.x; p.y = w.y; p.z = w.z; p.rumbo = w.rumbo; p.vx = w.vx; p.vz = w.vz; p.v = w.vel; } else if (J.asiento) J.bancas.paso(dt, e); else { andar(J, J.pie, e, dt); if (J.sube && J.sube.ya) subirBajar(); }
  const l = J.flota.l; for (const h of l) if (h.F.heli && h !== v && (h.aire || h.rpmRotor > .01)) h.paso(dt, J.suelo, 0);   // el que se deja encendido se posa y para el rotor
  for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) { const a = l[i], b = l[j]; if (((a.ia === 'via' || a.ia === 'linea') && (b.ia === 'via' || b.ia === 'linea')) || (a.duerme && b.duerme)) continue; const dx = a.x - b.x, dz = a.z - b.z; const D = a.rad + b.rad; if (dx > D || dx < -D || dz > D || dz < -D) continue; const g = Vehiculo.entre(a, b); if (g > .8) { J.trafico.golpeado(a); J.trafico.golpeado(b); if (a === v || b === v) { const o = a === v ? b : a; if (o.tipo === 'patrullero' && g > 5) J.mis.delito(.5, 'Chocaste a la policía'); else if (o.ia !== 'quieto' && g > 7) J.mis.delito(.35); if (g > 5) J.gente.asustar(v.x, v.z, 18); } } }
}
function cuadro(ahora) { const dt = Math.min(.1, Math.max(.001, (ahora - J.t) / 1000)); J.t = ahora; tic(dt); }
let acu = 0;
function tic(dt, dibuja = true) {
  let medio = null; const juego = J.estadoJuego === 'juego'; if (juego) {
    const e = J.simula ? { x: 0, y: 0, cx: 0, cy: 0, pul: new Set(), ...J.simula } : J.entrada.leer(dt), P = e.pul;
    if (J.interiores.act) {
      if (P.has('KeyM')) return pausar();
      J.interiores.paso(dt, e);
      if (J.interiores.act) return dentro(dt, dibuja);
      J.vida2.ta = J.tn = 0;
      P.clear();
    }
    if (P.has('Escape') || P.has('KeyM')) return pausar(); if (P.has('KeyP')) { J.foto.entra(); return; } if (P.has('KeyF')) { if (J.viaje) J.vida2.acc && J.vida2.acc.hacer && J.vida2.acc.hacer(); else subirBajar(); } if (!P.has('KeyF') && P.has('KeyE') && J.vida2.acc && J.vida2.acc.hacer) { const h = J.vida2.acc.hacer; J.vida2.acc = null; h(); if (J.interiores.act) return dentro(dt, dibuja); } if (J.modo === 'pie' && !J.viaje) { const p = J.pie; if (P.has('KeyZ') && !J.asiento) p.agachado = !p.agachado; if (P.has('CapsLock')) p.despacio = !p.despacio; if (P.has('KeyQ')) J.cam.lado = -J.cam.lado; if (e.correr) p.agachado = false; p.saludo = Math.max(0, (p.saludo || 0) - dt); p.brazo += ((p.saludo > 0 ? 2 : 0) - p.brazo) * Math.min(1, dt * 8); } if (P.has('KeyV')) J.ui.mensaje(`Cámara: ${J.cam.siguiente(J.modo === 'pie' && !J.viaje)}`, { tipo: 'info', ms: 1200 }); if (P.has('KeyC')) otroClima(); if (P.has('KeyG')) pideHelicoptero(); if (P.has('KeyR') && J.modo === 'auto') J.ui.emisora(J.son.radio(true)); if (P.has('KeyL')) J.luces = !(J.luces ?? U.noche.value > .3); if (P.has('KeyT')) reaparecer(); if (P.has('KeyN')) J.exp.guia(); const boc = !!e.bocina && J.modo === 'auto'; if (boc !== !!J.bocina) { J.bocina = boc; J.son.bocina(boc); if (boc) { const f = J.foco(); J.gente.asustar(f.x, f.z, 9); J.palomas.asusta(f.x, f.z, 16); J.perros.asusta(f.x, f.z, 10); } }
    J.espera = J.espera > 0 ? (J.ciudad.listo(J.foco().x, J.foco().z, 150) ? 0 : J.espera - dt) : 0; if (!J.espera) J.ciudad.prisa = false; acu += dt; let n = 0; while (acu >= PASO && n < 6) { n++; recuerda(J.auto || J.pie); mundo(PASO, e); acu -= PASO; } if (acu >= PASO) acu = 0; medio = intermedia(J.auto || J.pie, acu / PASO); const f = J.foco(), cam = J.camInfo();
    J.trafico.actualizar(dt, J.auto, f, cam, J.obj, J.pie ? [...J.gente.l] : J.gente.l, { x: f.x, z: f.z, y: f.y, vx: f.vx, vz: f.vz, quieto: J.modo === 'pie' || f.vel < 2 }); J.trole.actualizar(dt, f, cam); J.vida2.actualizar(dt, f); J.bancas.actualizar(dt, f); J.charlas.actualizar(dt, f); J.perros.actualizar(dt, f, J.flota.l); J.palomas.actualizar(dt, f, { autos: J.flota.l, perros: J.perros.l }); J.paseos.actualizar(dt, f); J.gente.actualizar(dt, f, cam, J.flota.l, (p, v) => { if (p === J.pie) return; if (v === J.auto) { J.son.golpe(.5); J.mis.delito(1, 'Atropellaste a una persona'); J.gente.asustar(p.x, p.z, 25); } }); J.mis.actualizar(dt); J.exp.actualizar(dt, f); J.cam.actualizar(dt, J.viaje ? J.viaje.v : f, e); if (J.pie && !J.viaje) J.pie.pegado = J.cam.pegada;
    if (J.auto && J.auto.golpe > .02) { const g = J.auto.golpe; J.auto.golpe = 0; J.son.golpe(g); J.cam.temblor = g * .6; if (g > .45) J.vida -= (g - .45) * 28; } for (const v of J.flota.l) if (v !== J.auto) v.golpe = 0; if (J.vida <= 0) herido(); else if (J.vida < 100 && !J.mis.nivel) J.vida = Math.min(100, J.vida + dt * 1.2);
    tiempo(dt);
    interfaz(dt, f);
  } else if (J.estadoJuego === 'inicio') { const f = J.foco(); J.giroI = (J.giroI || 0) + dt * .07; const a = J.giroI, libre = 13 * J.suelo.rayo(f.x, f.z, f.x + Math.sin(a) * 13, f.z + Math.cos(a) * 13, f.y + 1.8) - .8, d = J.dI = Math.max(3.6, Math.min(libre, (J.dI ?? 13) + (13 - (J.dI ?? 13)) * Math.min(1, dt * .8))); const x = f.x + Math.sin(a) * d, z = f.z + Math.cos(a) * d; J.C.position.set(x, Math.max(f.y + 3.2, J.suelo.relieve(x, z) + 1.6), z); J.C.lookAt(f.x, f.y + 1.3, f.z); J.trafico.actualizar(dt, J.auto, f, J.camInfo(), J.obj, J.gente.l, f); J.gente.actualizar(dt, f, J.camInfo(), [], () => {}); }
  else if (J.estadoJuego === 'foto') J.foto.actualizar(dt, J.simula ? { x: 0, y: 0, cx: 0, cy: 0, zoom: 0, pul: new Set(), ...J.simula } : J.entrada.leer(dt));
  if (J.estadoJuego === 'pausa' && !J.simula) return; const f = J.foco(); J.ciudad.actualizar(f.x, f.z, f.vx || 0, f.vz || 0); J.obj.actualizar(f.x, f.z, dt, J.C); J.tela.actualizar(f.x, f.z, dt); J.veg.actualizar(f.x, f.y, f.z, J.C.position, J.auto ? (f.F.heli ? (f.rpmRotor > .4 ? 6.2 : 2.6) : 2.4) : .9); J.placas.actualizar(f.x, f.z); J.hitos.actualizar(J.C.position); J.ronda.actualizar(J.C); J.interiores.actualizar(f); const fi = J.estadoJuego === 'foto' ? 0 : dt; J.flota.dibujar(J.C.position, J.auto || (J.viaje && J.viaje.v), fi); J.huellas.actualizar(fi, J.flota.l, U.mojado.value, U.viento.value); cuerpo(fi); J.gente.dibujar(J.C); J.aves.dibujar(J.palomas.l); J.canes.dibujar(J.perros.l); pisadas(); faros(f); J.cielo.actualizar(f, J.C, velo.set(f.vx || 0, 0, f.vz || 0), dt); J.cotopaxi.actualizar(J.C, J.cielo.sol, U.noche.value); if (dibuja) { J.pinta(); ritmo(dt); } restaura(medio);
}
const velo = new THREE.Vector3(); J.tic = tic;
/** Quien esta de pie en el suelo, para la oclusion bajo los pies. */
function pisadas() {
  const l = []; for (const p of J.gente.l) if (!p.oculto && !p.pegado && !p.banca && !(p.sienta > .3) && !(p.salto > .15) && p.est !== 'cae') l.push({ x: p.x, y: p.y, z: p.z, rumbo: p.rumbo, a: .72, b: .62 + .3 * (p.amp || 0) }); for (const p of J.perros.l) l.push({ x: p.x, y: p.y, z: p.z, rumbo: p.rumbo, a: .5 * p.talla, b: 1.05 * p.talla }); J.pisadas.dibujar(l, J.C);
}
/** Cuerpo articulado en lugar de la figura, si se eligio en Personaje. Agachado, sentado o en primera persona se queda la figura, que tiene esas posturas. */
function cuerpo(dt) { const p = J.pie, c = J.cuerpo; if (!c) return; const si = J.persona.cuerpo3d && !!p && !J.viaje && !J.asiento && !p.pegado && !p.oculto && !(p.agacha > .3 && !p.salto) && !p.apunta; c.actualizar(dt, p, !si); if (p) p.sinFigura = si; if (si) J.entorno.actualizar(dt); }
J.ponCuerpo = async (si) => { J.persona.cuerpo3d = si; if (si && !J.cuerpo) { const c = await new Personaje3D(J.escena).cargar(); J.entorno = new EntornoIBL(J.R, J.escena); await J.entorno.cargarHDR(); J.entorno.registrar(c.raiz); J.cuerpo = c; } J.ponPersona(); };
/** Dibuja la escena: en Media suaviza los bordes y anade resplandor; en Alta y Ultra pasa por el compositor (brillo, rayos de sol, color). */
J.pinta = () => {
  J.R.info.reset();
  if (J.interiores.act) return J.interiores.pintar();
  J.ciudad.recorta(J.C, lienzo.height);
  J.veg.recorta(J.C);
  J.relieveEdificios.recorta(J.C, J.ciudad.t, U.calidadFx.value);
  J.azoteas.recorta(J.C, J.ciudad.t, U.calidadFx.value, U.cargadas.value?.version);
  const v = J.auto && J.estadoJuego === 'juego' && !CALMO.matches ? desenfoque(J.auto.vel) : 0, n = U.noche.value, ll = J.cielo.lluvia; if (J.post) J.post.render(n, ll, v); else { J.R.render(J.escena, J.C); if (J.bordes) J.bordes.aplica(J.C, U.soldir.value, U.colorSol.value, n, ll, v); } };
/** Avanza el reloj y lleva el cielo, el trafico y la gente hacia el tiempo que toca. Una hora del juego dura un minuto. */
function tiempo(dt, ya = false) {
  const cie = J.cielo, es = J.estados; es.actualizar(ya ? 10 : dt);
  if (es.manual) {   // elegido con C: la hora, la lluvia y la luz las lleva WeatherSystem
    const a = es.actual, luz = a.flash > 0; cie.nubes = a.nubosidad; cie.niebla = Math.sqrt(a.niebla / .0115); cie.granizo = 0; J.clim = null; if (luz && !J.luzRayo) { const km = .5 + Math.random() ** 1.5 * 5; if (!CALMO.matches) cie.relampago(1.1 / (.8 + km)); J.son.trueno(km); } J.luzRayo = luz;
  } else {
    const cl = J.clima, h0 = cie.hora; if (!J.horaFija) { cie.hora = (h0 + dt / 60) % 24; if (cie.hora < h0) cl.siguienteDia(); if (h0 < 6 && cie.hora >= 6 && cl.modo === 'dinamico') J.ui.mensaje(cl.parte(), { tipo: 'info', ms: 9000 }); }
    else { J.diaFijo = (J.diaFijo || 0) + dt / 1440; if (J.diaFijo >= 1) { J.diaFijo = 0; cl.siguienteDia(); } }   // con la hora fija tambien pasan los dias
    const r = J.clim = cl.en(cie.hora), k = ya ? 1 : 1 - Math.exp(-dt * .3), va = (q, v) => { cie[q] += (v - cie[q]) * k; }; va('lluvia', intensidad(r.mm)); if (r.mm < .05 && cie.lluvia < .004) cie.lluvia = 0; va('nubes', r.nubes); va('niebla', r.niebla); va('granizo', r.granizo); va('viento', r.viento); J.temp = ya ? r.temp : J.temp + (r.temp - J.temp) * k;
    J.tRayo = (J.tRayo ?? 8) - dt * (r.tormenta > .3 ? 1 : 0); if (J.tRayo <= 0 && cie.lluvia > .3) { J.tRayo = 9 + Math.random() * 22; const km = .5 + Math.random() ** 1.5 * 5; if (!CALMO.matches) cie.relampago(1.1 / (.8 + km)); J.son.trueno(km); }
    es.actual.nubosidad = cie.nubes; es.actual.niebla = Math.max(.000036, .0115 * cie.niebla * cie.niebla);   // de aqui parte el siguiente cambio a mano
  }
  const d = J.climaTools.actualizar(ya ? 0 : dt, J.foco().y, cie.hora, cie.lluvia, cie.clima, es.manual ? null : { temp: J.temp, viento: cie.viento }); cie.atm = d; U.viento.value.set(d.vientoX, d.vientoZ); if (es.manual) { J.temp = d.tempC; cie.viento = d.vientoVel * 3.6; }
  J.trafico.cuidado = 1 - .22 * Math.max(cie.lluvia, cie.niebla); J.gente.lluvia = cie.lluvia; J.flota.penumbra = Math.max(cie.niebla, cie.lluvia > .5 ? .5 : 0);
}
function faros(f) { const on = J.modo === 'auto' && (J.luces ?? (U.noche.value > .3 || J.cielo.lluvia > .6 || J.cielo.niebla > .3)); const L = J.faros; L.intensity = on ? 90 : 0; if (!on) return; const s = Math.sin(f.rumbo), c = -Math.cos(f.rumbo), a = f.M.largo / 2; L.position.set(f.x + s * a, f.y + .8, f.z + c * a); L.target.position.set(f.x + s * (a + 22), f.y + Math.tan(f.cab) * 22 - .6, f.z + c * (a + 22)); }
function ritmo(dt) { // resolucion adaptable
  if (J.sinEscala) return; J.md = (J.md ?? dt) * .95 + dt * .05; if (document.hidden) return; const e = escalar(J.esc || (J.esc = { e: J.escala }), J.md, dt); if (e !== J.escala) { J.escala = e; medir(); }
}
// Conserva la posición exterior, el reloj y la simulación de la calle durante la visita.
// La escena pequeña tiene cámara propia y no necesita dibujar la ciudad ni sus sombras.
function dentro(dt, dibuja) {
  J.ay = null; J.tn = 0;
  const s = J.est;
  if (s) {
    s.interior = J.interiores.act.local.nombre;
    s.dinero = J.dinero; s.vida = J.vida;
    J.ui.actualizar(s, dt);
    J.son.actualizar({ ...s, velocidad: 0, lluvia: .12 * J.cielo.lluvia, viento: 0, granizo: 0 }, dt);
  }
  if (dibuja) J.pinta();
}
function interfaz(dt, f) {
  J.tn = (J.tn || 0) - dt; if (J.tn <= 0) { J.tn = .35; const p = J.grafo.proyecta(f.x, f.z, 28, f.y); if (p && p.a.nombre) J.calle = p.a.nombre.replace(/^Avenida /, 'Av. '); const b = J.exp.en(f.x, f.z); J.barrio = b ? `${b.n}, ${J.exp.pct(b)} % recorrido` : 'Quito'; J.mar = J.mis.marcas();
    for (const l of J.interiores.locales) J.mar.push({ x:l.x, z:l.z, tipo:'interior' });
    let ay = null; if (J.vida2.acc) ay = J.vida2.acc.texto; else if (J.auto && J.auto.danio >= 100) ay = 'Motor averiado: busca un taller o cambia de auto'; if (ay !== J.ay) { J.ay = ay; J.ui.ayuda(ay); } }
  if (J.destino && !J.mis.act) { J.trD = (J.trD || 0) - dt; if (J.trD <= 0) { J.trD = 3; const r = J.grafo.ruta(f.x, f.z, J.destino.x, J.destino.z, f.y); J.ui.ruta(r && r.pts); } }
  const v = J.auto, s = J.est || (J.est = {}); Object.assign(s, { interior: null, modo: J.modo, pausa: false, vehiculo: v ? v.F.nombre : '', velocidad: v ? v.vel * 3.6 : f.v * 3.6, viaje: !!J.viaje, marcha: v ? (v.vel < .4 && !v.gas ? 'N' : v.marcha) : 'N', rpm: v ? v.rpm : 0, acelerador: v ? Math.abs(v.gas) : 0, derrape: v ? v.derrape : 0, pisa: v && !v.aire ? v.pisa : null, mojado: U.mojado.value, vida: Math.max(0, J.vida), danio: v ? v.danio : 0, dinero: J.dinero, busqueda: J.mis.nivel, x: f.x, z: f.z, rumbo: ((f.rumbo % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI), calle: J.calle || '', barrio: J.barrio, hora: J.cielo.hora, lluvia: J.cielo.lluvia, viento: J.cielo.viento, granizo: J.cielo.granizo, temp: J.climaTools.datos.tempC, atm: J.climaTools.datos, climaId: J.estados.manual ? J.estados.estadoActual().id : null, climaNombre: J.estados.manual ? '' : 'Dinámico', apunta: !!(J.pie && J.pie.apunta && !J.viaje), tiempo: J.estados.manual ? J.estados.estadoActual().nombre : J.clim ? J.clima.rotulo(J.cielo.hora, J.clim, U.noche.value > .5) : '', mision: J.mis.estado(), marcas: J.mar || [], fps: J.md ? 1 / J.md : 0 }); J.ui.actualizar(s, dt); J.son.actualizar(s, dt);
}
addEventListener('visibilitychange', () => { if (document.hidden && J.estadoJuego === 'juego' && !J.simula) pausar(); }); addEventListener('beforeunload', () => { if (J.estadoJuego === 'foto') J.foto.sale(); if (J.estadoJuego !== 'carga') J.guardar(); });
iniciar().catch((e) => { console.error(e); if (J.ui) J.ui.carga(0, 'No se pudo cargar la ciudad. Recarga la página; si sigue igual, abre el juego con Jugar.bat.'); });
