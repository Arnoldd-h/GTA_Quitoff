// El recorte debe conservar las fachadas visibles y el escalonado de sombras
// debe reaccionar al cargar otra zona, al variar la hora y al mover la cámara.
import assert from 'node:assert/strict';
import * as T from 'three';
import { Horizonte, SombraDistante } from '../src/mundo/rendimiento.js';

const C = new T.PerspectiveCamera(60, 1.6, .25, 100000);
const g = new T.BufferGeometry();
g.setIndex(new T.BufferAttribute(new Uint32Array(4 * 30), 1));
const q = {
  c:new T.Vector3(), r:2100, g, m:{}, escritos:0, sucio:true,
  tam:[30,25,18,1], tes:[1,2,3,4], or:[0,1,2,3],
  centros:[0,0,-600, 0,0,600, 1200,0,-400, 0,0,-2000]
};
const mask = new Uint8Array(5), h = new Horizonte();
const ver = (bruma=0) => { h.preparar(C, 600, bruma); h.recortar(q,mask); };
ver();
assert.equal(g.drawRange.count,30);
assert.equal(g.index.array[0],0);
const v = g.index.version, primera = h.version;
C.position.x=5;
ver();
assert.equal(primera,h.version);
assert.equal(v,g.index.version);
C.fov = 60.1; C.updateProjectionMatrix(); ver();
assert.equal(primera,h.version,'pequeños cambios de FOV al conducir conservan los índices');
C.fov = 55; C.updateProjectionMatrix(); ver();
assert.ok(h.version > primera);
C.rotation.y = Math.PI;
ver();
assert.equal(g.drawRange.count,30);
assert.equal(g.index.array[0],20);
mask[2]=255; q.sucio=true; ver();
assert.equal(g.drawRange.count,0);
mask[2]=0; q.sucio=true; ver();
assert.equal(g.drawRange.count,30);
ver(.011);
assert.equal(q.m.visible,false);
ver();
assert.equal(q.m.visible,true);
C.rotation.y=0;
C.fov=2; C.updateProjectionMatrix(); ver();
assert.equal(g.drawRange.count,60,'el zoom devuelve la silueta pequeña');
assert.equal(g.index.array[30],60);
C.position.z=10000; ver();
assert.equal(q.m.visible,true);

const luz = new T.DirectionalLight();
const s = luz.shadow, plan = new SombraDistante(luz,.1,3);
const p = new T.Vector3(0,1,0), sol = new T.Vector3(0,1,0);
function actualizar(dt,version=1) {
  s.needsUpdate=false;
  plan.actualizar(dt,p,sol,C,version);
  return s.needsUpdate;
}
assert.equal(s.autoUpdate,false);
assert.ok(actualizar(.01));
s.map = {};
assert.equal(actualizar(.02),false);
assert.ok(actualizar(.09));
assert.equal(actualizar(.03),false);
p.x+=10;
assert.ok(actualizar(.01));
sol.set(.6,.8,0);
assert.ok(actualizar(.01));
C.rotation.y+=1;
assert.ok(actualizar(.01));
assert.ok(actualizar(.01,2));
assert.equal(actualizar(.01,2),false);
plan.invalidar();
assert.ok(actualizar(0,2));
console.log('Horizonte, zoom, visibilidad, áreas cargadas y sombras escalonadas correctos.');
