// node pruebas/vegetacion.mjs — comprueba los GLB locales, la tesela de La Carolina y los materiales sin GPU.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import * as THREE from 'three';
import { U } from '../src/mundo/ciudad.js';
import { binario, Suelo } from '../src/mundo/datos.js';
import { actualizarAire, aire, PLANTAS } from '../src/mundo/follaje.js';
import { Objetos } from '../src/mundo/objetos.js';
import { Vegetacion } from '../src/mundo/vegetacion.js';
import { crearAlcorques, alcorque } from '../src/mundo/alcorques.js';
import { Grafo } from '../src/juego/grafo.js';

function preparar(material) {
  const base = material.isMeshDepthMaterial ? THREE.ShaderLib.depth : THREE.ShaderLib.lambert;
  const s = { vertexShader: base.vertexShader, fragmentShader: base.fragmentShader, uniforms: {} };
  material.onBeforeCompile(s);
  return s;
}

// Leer posición y máscara de flexión sin decodificar las texturas en Node.
async function modelo(nombre) {
  const data = await readFile(new URL('../public/assets/modelos/mobiliario/' + nombre + '.glb', import.meta.url));
  const fin = 20 + data.readUInt32LE(12);
  const glb = JSON.parse(data.toString('utf8', 20, fin));
  const prim = glb.meshes[0].primitives[0];
  const g = new THREE.BufferGeometry();
  for (const [id, clave, tam] of [['POSITION', 'position', 3], ['TEXCOORD_1', 'uv1', 2]]) {
    const ac = glb.accessors[prim.attributes[id]], v = glb.bufferViews[ac.bufferView];
    assert.equal(ac.componentType, 5126);
    assert.equal(v.byteStride ?? tam * 4, tam * 4);
    const inicio = fin + 8 + (v.byteOffset || 0) + (ac.byteOffset || 0);
    const valores = new Float32Array(data.buffer, data.byteOffset + inicio, ac.count * tam);
    g.setAttribute(clave, new THREE.BufferAttribute(valores, tam));
  }
  const mat = glb.materials[prim.material];
  const hojas = mat.alphaMode === 'MASK';
  const m = new THREE.MeshStandardMaterial({ map: hojas ? new THREE.Texture() : null,
    alphaTest: hojas ? mat.alphaCutoff ?? .5 : 0, side: mat.doubleSided ? THREE.DoubleSide : THREE.FrontSide });
  return { scene: new THREE.Mesh(g, m) };
}

const escena = new THREE.Scene(), objetos = new Objetos(escena, {});
const arboles = ['arbol_urbano', 'eucalipto', 'palmera', 'cipres', 'arupo'];
const amplitudes = {};
for (const especie of PLANTAS) {
  for (const lejos of arboles.includes(especie) ? [0, 1] : [0]) {
    const glb = await modelo(especie + (lejos ? '_lejos' : ''));
    const [malla] = objetos._inst(glb, especie, lejos);
    const { position, uv1 } = malla.geometry.attributes;
    assert.equal(position.count, uv1.count);
    let raices = 0, puntas = 0;
    for (let i = 0; i < position.count; i++) {
      const peso = uv1.getX(i), y = position.getY(i);
      assert.ok(peso >= 0 && peso <= 1);
      if (y <= .04) {
        if (arboles.includes(especie)) assert.equal(peso, 0);
        raices++;
      } else if (peso > .55) puntas++;
    }
    assert.ok(raices && puntas, especie);
    const s = preparar(malla.material);
    assert.equal(s.uniforms.uViento, U.viento);
    assert.equal(s.uniforms.uMojado, U.mojado);
    assert.equal(s.uniforms.uPrecipitacion, U.precipitacion);
    assert.match(s.vertexShader, /smoothstep\(\.04, \.32, position\.y\)/);
    assert.match(s.vertexShader, /alEjeLocal\(desvio, instanceMatrix\)/);
    if (lejos) {
      assert.equal(malla.castShadow, false);
      assert.equal(malla.customDepthMaterial, undefined);
      assert.doesNotMatch(s.vertexShader, /sin\(fase/);
      assert.equal(s.uniforms.uPerfil.value.x, amplitudes[especie]);
      continue;
    }
    amplitudes[especie] = s.uniforms.uPerfil.value.x;
    const dep = malla.customDepthMaterial, sombra = preparar(dep);
    assert.equal(dep.map, malla.material.map);
    assert.equal(dep.alphaTest, malla.material.alphaTest);
    assert.equal(sombra.uniforms.uPerfil, s.uniforms.uPerfil);
    assert.equal(sombra.uniforms.uOjo, s.uniforms.uOjo);
    const flexion = (v) => v.match(/vec2 origen = [\s\S]+?#endif/)[0];
    assert.equal(flexion(sombra.vertexShader), flexion(s.vertexShader));
  }
}
assert.ok(amplitudes.eucalipto > amplitudes.cipres && amplitudes.palmera > amplitudes.agave);

// Con el reloj detenido el frente de viento no viaja. Girar el viento no altera lo ya recorrido.
U.viento.value.set(2, -1);
U.tiempo.value = 0;
actualizarAire(85, 20);
U.tiempo.value = .125;
actualizarAire(85, 20);
U.viento.value.set(0, 1);
actualizarAire(82, 21);
assert.deepEqual(aire.uRecorrido.value.toArray(), [.25, -.125]);
U.tiempo.value += .125;
actualizarAire(82, 21);
assert.deepEqual(aire.uRecorrido.value.toArray(), [.25, 0]);
assert.deepEqual(aire.uOjo.value.toArray(), [82, 21]);

const fetchReal = globalThis.fetch;
globalThis.fetch = async (ruta) => new Response(await readFile(new URL('../public/' + ruta, import.meta.url)));
const suelo = await new Suelo().cargar();
for (let ix = 3; ix <= 5; ix++) for (let iz = -9; iz <= -7; iz++) {
  suelo.ponClases(ix, iz, (await binario(`ciudad/t/s_${ix}_${iz}.bin`)).cl);
}
suelo.grafo = new Grafo(await (await fetch('assets/ciudad/trafico.json')).json());
const borde = crearAlcorques();
const calle = suelo.grafo.proyecta(1365,-1980,200);
const x0 = 1171.1, z0 = -2016.6;
const matriz = alcorque(suelo,x0,z0,suelo.relieve(x0,z0));
assert.ok(matriz && matriz.elements.every(Number.isFinite),'árbol de la mediana de la avenida Río Amazonas');
assert.equal(alcorque(suelo,calle.x,calle.z,calle.y),null,'sin piedras en los carriles');
assert.equal(alcorque(suelo,x0,z0,suelo.relieve(x0,z0)+3),null,'sin piedras flotantes en puentes');
assert.equal(borde.geometry.attributes.position.count, borde.geometry.attributes.color.count);
const testAcera={
  clase:()=>3, relieve:(x,z)=>2+x*.1+z*.08,
  grafo:{proyecta:(x,z)=>({lat:x,a:{w:6}})}
};
assert.equal(alcorque(testAcera,3.4,0,2.5),null,'un árbol junto al bordillo no invade el carril');
const reducido=alcorque(testAcera,3.61,0,2.5).elements;
assert.ok(reducido[0]*.86<.61 && reducido[0]>.5);
assert.ok(Math.abs(reducido[13]-2.511)<1e-6 && Math.abs(reducido[1]/reducido[0]-.1)<1e-6);
assert.equal(alcorque({...testAcera,clase:()=>5},3.61,0,2.5),null,'pasto libre de bordes de piedra');
globalThis.fetch = fetchReal;
// Sustituye sólo el lápiz 2D usado para pintar la textura. Las mallas son las reales de Three.
globalThis.document = { createElement: () => ({ getContext: () => new Proxy({}, { get: () => () => {} }) }) };
const veg = new Vegetacion(escena, suelo);
delete globalThis.document;
const mato = preparar(veg.mato.material);
assert.match(mato.vertexShader, /vec2\(cx, 1\.0 - cy\) \+ clamp\(uv/);
assert.match(preparar(veg.pastoCerca.material).vertexShader, /radial/);
assert.doesNotMatch(preparar(veg.pastoMedio.material).vertexShader, /radial/);
assert.doesNotMatch(preparar(veg.pastoLejos.material).vertexShader, /rafaga/);

const cfg = { rMin: 0, rMax: 22, paso: 1, max: 1600, escXZ: 1, escY: 1 };
function poblar(malla = veg.pastoCerca) {
  const generador = veg._poblarAnillo(malla, cfg, 1205, -2020, malla === veg.pastoCerca);
  while (!generador.next().done) { /* consumir todas las filas */ }
}
let previo;
for (const calidad of ['baja', 'media', 'alta', 'ultra']) {
  veg.configurar(calidad);
  poblar();
  assert.ok(veg.pastoCerca.count > 80 && veg.pastoCerca.count < cfg.max);
  assert.equal(veg.mato.count > 0, calidad !== 'baja');
  for (const m of [veg.pastoCerca, veg.mato]) {
    const a = m.instanceMatrix.array;
    for (let i = 0; i < m.count * 16; i += 16) {
      const x = a[i + 12], y = a[i + 13], z = a[i + 14];
      assert.ok([5, 6].includes(suelo.clase(x, z)));
      assert.ok(!suelo.ocupa(x, z) && Math.abs(suelo.relieve(x, z) - y) < .5);
    }
  }
  const matrices = veg.pastoCerca.instanceMatrix.array.slice(0, veg.pastoCerca.count * 16);
  if (previo) assert.deepEqual(matrices, previo);
  previo = matrices;
}
// Sin tesela, únicamente el anillo lejano con ortofoto válida puede plantar.
veg.suelo = { clase: () => -1, ocupa: () => false, relieve: () => 0 };
poblar(veg.pastoLejos);
assert.equal(veg.pastoLejos.count, 0);
veg.biomaData = new Uint8Array([255, 0, 0, 0]);
veg.biomaW = veg.biomaH = 1;
poblar();
assert.equal(veg.pastoCerca.count + veg.mato.count, 0);
poblar(veg.pastoLejos);
assert.ok(veg.pastoLejos.count > 0);

// Cargar los anillos en Alta con suelo real. No se utiliza la ortofoto fuera de estas nueve teselas.
veg.suelo = suelo; veg.biomaData = null;
veg.configurar('alta');
const X = 1205, Z = -2020, Y = suelo.relieve(X, Z) + 1.0;
const camara = new THREE.PerspectiveCamera(54, 16 / 9, .1, 2000);
camara.position.set(X, Y, Z);
for (let i = 0; i < 800 && (veg._obra || veg._viejo.some(Boolean)); i++) {
  veg.actualizar(X, Y, Z, camara.position, .9);
}
assert.ok(!veg._obra && !veg._viejo.some(Boolean));
const fuentes = veg.grupo.children.map(m => ({
  m, n: m.count, a: m.instanceMatrix.array.slice(0, m.count * 16),
  color: m.instanceColor.array.slice(0, m.count * 3),
  celda: m.geometry.attributes.aCelda?.array.slice(0, m.count),
}));
const triangulos = () => fuentes.reduce((n, { m }) => n + m.count * m.geometry.index.count / 3, 0);
const total = triangulos();
function comprobarRecorte() {
  veg.recorta(camara);
  const frustum = new THREE.Frustum().setFromProjectionMatrix(
    new THREE.Matrix4().multiplyMatrices(camara.projectionMatrix, camara.matrixWorldInverse));
  const margen = new THREE.Sphere(new THREE.Vector3(), .85);
  for (const { m, n, a, color, celda } of fuentes) {
    assert.equal(m.userData.total, n);
    let j = 0;
    for (let i = 0; i < n; i++) {
      margen.center.fromArray(a, i * 16 + 12);
      const x = m.instanceMatrix.array[j * 16 + 12], z = m.instanceMatrix.array[j * 16 + 14];
      if (j >= m.count || x !== margen.center.x || z !== margen.center.z) {
        assert.ok(!frustum.intersectsSphere(margen), 'Se omitió vegetación dentro del encuadre');
        continue;
      }
      for (let k = 0; k < 16; k++) assert.equal(m.instanceMatrix.array[j * 16 + k], a[i * 16 + k]);
      for (let k = 0; k < 3; k++) assert.equal(m.instanceColor.array[j * 3 + k], color[i * 3 + k]);
      if (celda) assert.equal(veg.aCelda.array[j], celda[i]);
      j++;
    }
    assert.equal(j, m.count);
  }
}
camara.lookAt(1214.2, suelo.relieve(1214.2, -2031.8) + 2, -2031.8);
comprobarRecorte();
const visibles = triangulos();
assert.ok(visibles > 0 && visibles < total * .7);
const versiones = () => fuentes.map(({ m }) => [m.instanceMatrix.version, m.instanceColor.version]);
const iniciales = versiones();
veg.recorta(camara);
assert.deepEqual(versiones(), iniciales, 'La cámara quieta no debe recargar las instancias');
// Girar durante una siembra parcial no debe revelar datos sin terminar.
const parcial = veg._poblarAnillo(veg.pastoCerca, cfg, X - 15, Z + 15, true);
for (let i = 0; i < 4; i++) assert.equal(parcial.next().done, false);
for (const [dx, dy, dz] of [[0, .1, 1], [-1, -.1, 0], [1, 0, .2], [0, 1, 0]]) {
  camara.lookAt(X + dx, Y + dy, Z + dz);
  comprobarRecorte();
}
parcial.return();
// La tesela sur llega a 484 m del centro. A 1500 m, el semiencuadre vertical supera 760 m.
camara.position.set(X, Y + 1500, Z);
camara.lookAt(X, Y, Z);
comprobarRecorte();
assert.equal(triangulos(), total, 'Se deben recuperar todos los lotes al verlos de nuevo');
console.log('Vegetación correcta en 8 especies, 5 modelos lejanos, sombras, ráfagas y 4 calidades en La Carolina.');
console.log(`Recorte en Alta con nueve teselas: ${visibles} de ${total} triángulos de hierba y matorral.`);

if (process.argv.includes('--medir')) {
  camara.position.set(X, Y, Z);
  const tiempos = [];
  for (let i = -80; i < 360; i++) {
    const a = i * Math.PI / 180;
    camara.lookAt(X + Math.sin(a), Y + .05, Z + Math.cos(a));
    const t = performance.now();
    veg.recorta(camara);
    if (i >= 0) tiempos.push(performance.now() - t);
  }
  tiempos.sort((a, b) => a - b);
  console.log(`Recorte CPU, giro de 360° en Node: mediana ${tiempos[180].toFixed(3)} ms, p95 ${tiempos[342].toFixed(3)} ms.`);
}
