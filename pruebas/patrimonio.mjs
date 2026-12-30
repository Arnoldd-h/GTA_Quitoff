// Ejercita las piezas reales y sus dos niveles sin cambiar los binarios del juego.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import * as THREE from 'three';
import { binario, Suelo } from '../src/mundo/datos.js';
import { Ronda } from '../src/mundo/ronda.js';

globalThis.fetch=async path=>new Response(await readFile(new URL('../public/'+path,import.meta.url)));
const r=new Ronda(new THREE.Scene(),await new Suelo().cargar(),{});
await r.cargar({extensions:{get:()=>null}},'media',1);
const p=await binario('ronda/piezas.bin'), piezas=p.extra.piezas;
for(const t of r.T) await r._traer(t);

const total=[0,0], cristales=[0,0], tiendas=[0,0], cuartos=[0,0];
let bisagras=0;
for(const [k,lote] of r.co) {
  const origen=piezas[k], nombre=origen[0];
  for(const [lod,m] of lote.im.entries()){
    const g=m.geometry, {position:v,normal:n,tin,uvl,uvr}=g.attributes;
    const nv=origen[2+lod*4], ni=origen[4+lod*4];
    assert.ok(g.index.count>=ni && g.index.array.every(x=>x<v.count));
    for(const a of [n,tin,uvl,uvr]) assert.equal(a.count,v.count,nombre);
    assert.equal(g.attributes.nq,n); assert.equal(g.attributes.pw,v);
    assert.equal(m.material,r.matP);
    const vid=[],azul=[],esmalte=[],tipos=new Set();
    for(let i=0;i<v.count;i++) {
      const tipo=tin.array[4*i+3]&63;
      tipos.add(tipo);
      if(tipo===16) vid.push(i);
      if(tipo===28) azul.push(i);
      if(tipo===25) esmalte.push(i);
      if(i<nv)continue;
      const [x,y,z]=[v.getX(i),v.getY(i),v.getZ(i)].map(x=>x*p.extra.paso);
      assert.ok(Math.abs(Math.hypot(n.getX(i),n.getY(i),n.getZ(i))-1)<.012,'normal fuera de rango');
      if(nombre==='tienda'){
        assert.ok(Math.abs(x)<.92 && y>-.01 && y<2.32 && z>=-.98 && z<=-.21,'la vitrina excede su hueco');
      }else{
        assert.ok(z<.025 && z>=-.02,'herraje fuera de la hoja');
      }
    }
    for(const indices of [vid,azul]) if(indices.length){
      const us=indices.map(i=>uvl.getX(i)), vs=indices.map(i=>uvl.getY(i));
      assert.deepEqual([Math.min(...us),Math.max(...us),Math.min(...vs),Math.max(...vs)],[0,1,0,1],nombre);
    }
    if(vid.length) cristales[lod]+=lote.l.length;
    if(azul.length) cuartos[lod]+=lote.l.length;
    if(nombre==='tienda') {
      for(const t of [17,24,25,26,27])assert.ok(tipos.has(t),'sin material '+t);
      assert.ok(esmalte.some(i=>uvl.getY(i)===1) && esmalte.some(i=>uvl.getX(i)===1));
      tiendas[lod]+=lote.l.length;
    }else if(g.index.count>ni) {
      assert.equal(lod,0);
      bisagras+=lote.l.length;
    }
    total[lod]+=(g.index.count-ni)/3;
  }
}
assert.deepEqual(cristales,[248,248]);
assert.deepEqual(tiendas,[10,10]);
assert.deepEqual(cuartos,[14,14]);
assert.equal(bisagras,88);
assert.ok(total[0]>total[1] && total[0]<3500 && total[1]<900);
const shader={...THREE.ShaderLib.lambert,uniforms:{}};
r.matP.onBeforeCompile(shader);
assert.match(shader.fragmentShader,/cuartoRonda\(vd,nn,pixelR\)/);
assert.match(shader.fragmentShader,/totalEmissiveRadiance\+=diffuseColor.rgb/);
console.log('Piezas patrimoniales correctas.', {cristales,tiendas,cuartos,bisagras,triangulosExtraPorBiblioteca:total});
