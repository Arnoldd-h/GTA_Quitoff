// Lee el GLB de producción. En Node se comprueban los PNG y se omite su subida a GPU.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import * as THREE from 'three';
import { gltf } from '../src/mundo/objetos.js';
import { Vecinos, VECINOS, PRIMERO } from '../src/mundo/vecinos.js';

const base = new URL('../public/',import.meta.url);
const archivos = new Map();
for(let i=0; i<VECINOS.length; i++) {
  const ruta='assets/modelos/peatones/p'+String(i+1).padStart(2,'0')+'.glb';
  const b=await fs.readFile(new URL(ruta,base));
  assert.equal(b.toString('ascii',0,4),'glTF');
  assert.equal(b.readUInt32LE(8),b.length);
  const fin=20+b.readUInt32LE(12), doc=JSON.parse(b.subarray(20,fin).toString());
  assert.equal(doc.materials.length,1);
  assert.equal(doc.skins.length,1);
  assert.equal(doc.skins[0].joints.length,53);
  assert.ok(doc.animations[0].channels.length>=10);
  assert.equal(doc.images.length,2);
  for(const img of doc.images) {
    const v=doc.bufferViews[img.bufferView], pos=fin+8+(v.byteOffset||0);
    assert.equal(b.toString('ascii',pos+1,pos+4),'PNG');
    assert.equal(b.readUInt32BE(pos+16),1024);
    assert.equal(b.readUInt32BE(pos+20),1024);
    assert.ok(pos+v.byteLength<=b.length);
  }
  assert.equal(doc.materials[0].alphaMode,'MASK');
  delete doc.materials[0].normalTexture;
  delete doc.materials[0].pbrMetallicRoughness.baseColorTexture;
  delete doc.images;
  delete doc.textures;
  const texto=Buffer.from(JSON.stringify(doc));
  assert.ok(texto.length<=fin-20);
  b.fill(32,20,fin);
  texto.copy(b,20);
  const g=await gltf.parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'');
  g.scene.updateMatrixWorld(true);
  const tris=[];
  for(const [k,max] of [15500,4000,1000].entries()) {
    const m=g.scene.getObjectByName('lod'+k);
    assert.ok(m?.isSkinnedMesh);
    const a=m.geometry.attributes;
    assert.ok(a.uv.array.every(v=>Number.isFinite(v) && v>=-.001 && v<=1.001));
    assert.ok(a.skinIndex.array.every(v=>v<53));
    for(let v=0;v<a.skinWeight.count;v++) {
      const w=new THREE.Vector4().fromBufferAttribute(a.skinWeight,v);
      assert.ok(Math.abs(w.x+w.y+w.z+w.w-1)<.0001);
    }
    m.computeBoundingBox();
    const caja=m.boundingBox.clone().applyMatrix4(m.matrixWorld);
    assert.ok(Math.abs(caja.min.y)<.035 && caja.max.y>1.45 && caja.max.y<2.05, JSON.stringify(caja));
    const n=m.geometry.index.count/3;
    assert.ok(n<=max && n>max*.75);
    tris.push(n);
    m.material.map=new THREE.Texture();
  }
  archivos.set(ruta,g);
  console.log(VECINOS[i],tris.join(' / '),'triángulos');
}
gltf.loadAsync=async ruta=>archivos.get(ruta);
const E=new THREE.Scene(), F=new Vecinos(E), C=new THREE.PerspectiveCamera();
await F.cargar();
const uno={k:PRIMERO,x:0,y:0,z:-3,rumbo:0,fase:0,amp:0};
F.empezar(C);
const a=F.poner(uno), b=F.poner({...uno,amp:1,fase:1.2});
F.terminar();
assert.notEqual(a.huesos.thigh_l.b,b.huesos.thigh_l.b);
assert.ok(a.huesos.thigh_l.b.quaternion.angleTo(b.huesos.thigh_l.b.quaternion)>.25);
const pie=actor=>actor.huesos.foot_l.b.getWorldPosition(new THREE.Vector3());
assert.ok(pie(b).z < pie(a).z-.05, 'La pierna de avance debe ir hacia -Z');
for(const [i,z] of [-2,-18,-38].entries()) {
  F.empezar(C);
  const actor=F.poner({...uno,z});
  F.terminar();
  assert.deepEqual(actor.lod.map(m=>m.visible),[0,1,2].map(k=>i===k));
  assert.ok(!b.raiz.visible);
  assert.ok(actor.huesos.thigh_l.b.quaternion.angleTo(actor.huesos.thigh_l.reposo)<1e-5);
}
console.log('Esqueletos independientes, avance, reposo y cambio de nivel correctos');
