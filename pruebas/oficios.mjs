// Pruebas de materiales y detalle por distancia en las teselas de Quito.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import * as T from 'three';
import { limitesMuro, placasMaterial } from '../src/mundo/oficios.js';
import { leerAzoteas, Azoteas } from '../src/mundo/azoteas.js';
import { binario } from '../src/mundo/datos.js';

const placas=placasMaterial(), {width,height,depth,data}=placas.image;
assert.deepEqual([width,height,depth],[256,256,4]);
assert.equal(placas.wrapS, T.RepeatWrapping);
assert.equal(placas.wrapT, T.RepeatWrapping);
assert.ok(placas.generateMipmaps);
assert.deepEqual(data,placasMaterial().image.data,'la semilla de los materiales debe ser estable');
const aspereza=[];
for(let k=0;k<4;k++){
  const N=width*height, min=[255,255,255,255], max=[0,0,0,0];
  let suma=0;
  for(let i=k*N*4;i<(k+1)*N*4;i+=4){
    for(let j=0;j<4;j++){
      min[j]=Math.min(min[j],data[i+j]);
      max[j]=Math.max(max[j],data[i+j]);
    }
    suma+=data[i+3];
    assert.ok(Math.hypot(data[i]-127.5,data[i+1]-127.5)<128);
  }
  assert.ok(max.every((v,j)=>v-min[j]>3),'todos los canales deben contener detalle');
  aspereza.push(suma/N);
}
assert.ok(aspereza.slice(0,3).every(a=>a>aspereza[3]+50),'el zinc es menos rugoso');

const eMuro={ep:new Int16Array([0,0,0,2,300,0,400,2,300,235,400,2,0,235,0,2]),en:new Int8Array(16)};
assert.deepEqual([...limitesMuro(eMuro).array],[0,500,0,235,500,0,0,235,500,0,235,0,0,500,235,0]);
for(let i=3;i<16;i+=4)eMuro.ep[i]=22;
assert.ok(!limitesMuro(eMuro).array.some(Boolean),'sin zócalos en un tejado');

const anterior=globalThis.fetch;
globalThis.fetch=async p=>new Response(await readFile(new URL('../public/'+p,import.meta.url)));
const teselas=new Map(), totales={teja:0,tanque:0,caseta:0};
for(const [ix,iz] of [[-7,8],[-8,8],[-8,9],[-7,9],[1,-4],[4,-10]]){
  const key=ix+'_'+iz, e=await binario('ciudad/t/e_'+key+'.bin');
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.InterleavedBufferAttribute(new T.InterleavedBuffer(e.ep,4),3,0));
  g.computeBoundingSphere();
  const m=new T.Mesh(g);
  m.position.set(ix*256,e.extra.y,iz*256);
  m.scale.setScalar(1/(e.extra.esc||100));
  m.updateMatrixWorld();
  const bordes=limitesMuro(e);
  assert.equal(bordes.count,g.attributes.position.count);
  assert.ok(bordes.array.some(Boolean));
  const elementos=leerAzoteas(m);
  const vistos=new Set();
  for(const el of elementos){
    const centro=el.centro.toArray().map(v=>v.toFixed(1)).join('/');
    if(el.tipo==='tanque'){
      assert.ok(!vistos.has(centro),'depósito duplicado');
      vistos.add(centro);
    }
    assert.ok(el.matriz.elements.every(Number.isFinite));
    assert.ok(el.radio>0 && el.radio<40);
    totales[el.tipo]++;
  }
  teselas.set(key,{edif:m});
}
globalThis.fetch=anterior;
assert.ok(Object.values(totales).every(Boolean));
const camara=new T.PerspectiveCamera(53,1.6,.25,20000), grupo=new T.Scene();
camara.position.set(-1772,62,2276);
camara.lookAt(-1802,30,2308);
const detalles=new Azoteas(grupo), lotes=Object.values(detalles.lotes);
assert.equal(grupo.children.length,3);
detalles.recorta(camara,teselas,2,1);
assert.ok(detalles.lotes.teja.visible && detalles.lotes.caseta.visible);
for(const m of lotes){
  assert.ok(m.count<=m.instanceMatrix.count);
  assert.ok(m.geometry.attributes.position.array.every(Number.isFinite));
}
const cambios=()=>lotes.map(m=>m.instanceMatrix.version);
const fijos=cambios();
detalles.recorta(camara,teselas,2,1);
assert.deepEqual(cambios(),fijos,'la cámara inmóvil no debe volver a subir las matrices');
detalles.recorta(camara,new Map(),2,2);
assert.ok(lotes.every(m=>!m.visible && !m.count),'descarga de teselas incluso sin mover la cámara');
detalles.recorta(camara,teselas,3,3);
assert.ok(lotes.some(m=>m.visible));
detalles.recorta(camara,teselas,0,3);
assert.ok(lotes.every(m=>!m.visible && !m.count));
console.log('Cuatro materiales, muros, recorte y azoteas en seis sectores',totales);
