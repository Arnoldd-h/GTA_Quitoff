// Simulación determinista con el grafo, vehículos y reloj del juego.
// Ejecutar con node pruebas/trafico.mjs
import assert from 'node:assert/strict';
import { Grafo } from '../src/juego/grafo.js';
import { Trafico } from '../src/juego/trafico.js';
import { Vehiculo } from '../src/juego/vehiculo.js';
import { U } from '../src/mundo/ciudad.js';

const plano = { en: () => ({ y: 0 }), relieve: () => 0 };
const dt = 1 / 60;
function escenario(s = []) {
  U.tiempo.value = 2;
  U.mojado.value = 0;
  const nodos = [0, 0, 0, -220, 0, -440, -220, -220, 220, -220];
  const aristas = [[0, 1], [1, 2], [3, 1], [1, 4]].map(([a, b], i) => ({
    a, b, p: [nodos[2*a], 0, nodos[2*a+1], nodos[2*b], 0, nodos[2*b+1]],
    c: i < 2 ? 'primary' : 'tertiary', v: 60, w: 6.4, l: 2, ow: false, s: i ? [] : s,
  }));
  const G = new Grafo({ nodos, aristas, nombres: [] });
  const T = new Trafico({ l: [] }, G, plano);
  function auto(s, v, id = 0, sd = 1, siguiente = id + 1, g = 0, tipo = 'sedan') {
    const e = G.A[id], q = G.punto(e, s, sd, G.carril(e, 0), {});
    const M = { largo: tipo === 'bus' ? 11 : 4.4, ancho: 1.8, batalla: 2.6, via: 1.6 };
    const a = new Vehiculo(tipo, M, 0);
    Object.assign(a, q, { ia: 'via', e, sd, s, c: 0, v0: 1, esp: 0, cur: null, v,
      sig: { a: G.A[siguiente], d: 1, c: 0, g },
      rumbo: Math.atan2(q.dx, -q.dz), vx: q.dx * v, vz: q.dz * v });
    T.flota.l.push(a);
    return a;
  }
  function avanza(a, seg, gente = [], jugador = null) {
    for (let i = 0; i < Math.round(seg / dt); i++) T._via(a, dt, jugador, gente);
    assert.ok(Number.isFinite(a.s + a.v + a.x + a.z), 'coordenadas y velocidad finitas');
  }
  return { T, G, auto, avanza };
}

for (const sd of [1, -1]) {
  const { auto, avanza } = escenario([[sd === 1 ? 120 : 100, sd, 0, 0]]);
  U.tiempo.value = 28;
  const a = auto(40, 15, 0, sd);
  avanza(a, 20);
  const falta = 120 - a.s - a.rad;
  assert.ok(a.v < .05 && a.frenando && falta > 1 && falta < 2, 'rojo en sentido ' + sd);
  U.tiempo.value = 1;
  avanza(a, 3);
  assert.ok(a.s > 120 && a.v > 2, 'despeja tras el verde');
}
{
  const { auto, avanza } = escenario([[219, 1, 0, 0]]);
  U.tiempo.value = 28;
  const a = auto(167, 11, 0, 1, 3, Math.PI / 2);
  avanza(a, 19);
  assert.ok(!a.cur && a.s < 212 && a.s > 207 && a.v < .05, 'rojo antes del giro');
  U.tiempo.value = 1;
  avanza(a, 8);
  assert.equal(a.e.id, 3, 'completa el giro');
}
{
  const { auto, avanza } = escenario([[219, 1, 0, 0]]);
  U.tiempo.value = 28;
  const a = auto(213, 0, 0, 1, 3, Math.PI / 2);
  avanza(a, 6);
  assert.ok(!a.cur && a.s === 213, 'no elude el rojo si aparece justo en el inicio del giro');
  U.tiempo.value = 2;
  avanza(a, 8);
  assert.equal(a.e.id, 3, 'sale del giro al encenderse el verde');
}
{
  for (const [s, frena] of [[78, true], [107, false]]) {
    const { auto, avanza } = escenario([[120, 1, 0, 0]]);
    U.tiempo.value = 19;
    const a = auto(s, 14);
    avanza(a, .7);
    assert.equal(a.frenando, frena, 'ámbar según distancia disponible');
  }
}
{
  const { auto, avanza, T } = escenario();
  const a = auto(50, 14), b = auto(105, 0);
  let pitidos = 0;
  T.alPitar = () => pitidos++;
  avanza(a, 22);
  const separacion = b.s - a.s - b.rad - a.rad;
  assert.ok(a.v < .05 && separacion > 1 && separacion < 2, 'fila sin empujar tras larga espera');
  assert.equal(pitidos, 0, 'sin bocina a la fila');
  T.flota.l.pop();
  avanza(a, 3);
  assert.ok(a.v > 3, 'reanuda la marcha');
}
{
  const { auto, avanza } = escenario();
  const a = auto(40, 10), b = auto(54, 0);
  b.c = 1;
  avanza(a, .2);
  assert.ok(a.v > 10, 'el vehículo detenido en otro carril no frena la fila');
  b.c = 0;
  b.x += 3;
  avanza(a, .2);
  assert.ok(a.frenando, 'en una curva sigue al vehículo de su carril aunque cambie la alineación');
}
{
  function sigue(agua, tipo) {
    const { auto, avanza, T } = escenario();
    U.mojado.value = agua;
    T.cuidado = 1 - agua * .2;
    const a = auto(40, 10, 0, 1, 1, 0, tipo);
    auto(40 + a.rad + 2.2 + 18, 10);
    avanza(a, .3);
    return a.v;
  }
  const base = sigue(0, 'sedan');
  assert.ok(sigue(1, 'sedan') < base && sigue(0, 'bus') < base, 'margen por lluvia y carga');
}
{
  const { auto, avanza } = escenario();
  const a = auto(40, 11);
  const p = { x: a.x, y: 0, z: a.z - 26, v: 0 };
  avanza(a, 21, [p]);
  assert.ok(a.v < .05 && a.z - a.rad > p.z + 1, 'espera al peatón sin forzar el paso');
  p.x += 4;
  avanza(a, 2, [p]);
  assert.ok(a.v > 2, 'reanuda cuando el peatón llega a la acera');
}
{
  function observa(rumbo, y = 0, oculto = false) {
    const { auto, avanza } = escenario();
    const a = auto(40, 11);
    avanza(a, .3, [{ x: a.x + 3, y, z: a.z - 20, v: 1.7, rumbo, oculto }]);
    return a.frenando;
  }
  assert.ok(observa(-Math.PI / 2), 'anticipa a quien entra al carril');
  assert.ok(!observa(0) && !observa(-Math.PI / 2, 5) && !observa(-Math.PI / 2, 0, true),
    'respeta aceras, pasos elevados e interiores');
}
{
  const { T, G } = escenario();
  const via = G.A[2];
  assert.equal(T._estacionamiento(via), 0, 'sin aparcar en la vía estrecha de dos sentidos');
  const unica = { ...via, ow: true, car: 2 };
  assert.equal(T._carriles(unica), 1, 'deja libre el carril de paso junto a aparcados');
  assert.equal(T._carriles({ ...unica, c: 'primary' }), 2, 'la avenida usa ambos carriles');
}
for (const invertido of [false, true]) {
  const { auto, T } = escenario();
  const a = auto(185, 10), b = auto(185, 10, 2);
  const orden = invertido ? [b, a] : [a, b];
  let minima = Infinity;
  for (let i = 0; i < 12 / dt; i++) {
    for (const v of orden) T._via(v, dt, null, []);
    minima = Math.min(minima, Math.hypot(a.x - b.x, a.z - b.z));
    assert.ok(b.x <= 0 || a.z < -220, 'la vía principal pasa primero');
  }
  assert.ok(minima > 4.4 && a.e.id === 1 && b.e.id === 3, 'ambos despejan el cruce, distancia ' + minima);
}
console.log('Tráfico verificado en semáforos, giros, filas, lluvia, peatones, estacionamiento y cruces.');
