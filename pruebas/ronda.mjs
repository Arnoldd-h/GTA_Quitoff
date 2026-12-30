// Contrato del paquete real, sin GPU. Usa los mismos lectores, terreno y mallas que el juego.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import * as THREE from 'three';
import { binario, json, Suelo } from '../src/mundo/datos.js';
import { Ronda, validarIndice } from '../src/mundo/ronda.js';
import { Peatones } from '../src/juego/peatones.js';

const base = new URL('../public/', import.meta.url);
globalThis.fetch = async ruta => new Response(await fs.readFile(new URL(ruta, base)));
const d = await json('ronda/indice.json');
const fuente = JSON.parse(await fs.readFile(new URL('../datos/ronda.json', import.meta.url)));
validarIndice(d);
assert.throws(() => validarIndice({ ...d, calles: undefined }), /Índice/);
assert.deepEqual(d.tramos.map(t => t.k), Object.keys(fuente.tramos));
assert.equal(d.tramos.length,6);
assert.deepEqual(d.casas.filter(c=>c.k!=='arco').map(c=>c.k).sort(), Object.keys(fuente.casas).sort());
assert.equal(d.casas.length,41);
assert.equal(d.casas.filter(c=>c.k==='arco').length,2);
assert.ok(d.faroles.every(l=>l.every(Number.isFinite) && l[3]>0 && l[4]>0));
for(let i=0;i<13;i++) {
  const a = await binario('tex/r'+String(i).padStart(2,'0')+'.bin');
  assert.equal(a.c.length,1398128);
  assert.equal(a.n.length,a.c.length);
}
const suelo = await new Suelo().cargar();
for (const x of [-8,-7]) for (const z of [9,10]) {
  const a = await binario(`ciudad/t/e_${x}_${z}.bin`);
  suelo.ponEdificios(x,z,a.cp,a.cn,a.cy);
  suelo.ponClases(x,z,(await binario(`ciudad/t/s_${x}_${z}.bin`)).cl);
}
const r = new Ronda(new THREE.Scene(),suelo,{});
await r.cargar({extensions:{get:()=>null}}, 'media', 1);
const cam = new THREE.PerspectiveCamera();
let copias=0;
for(const t of r.T) {
  await r._traer(t);
  assert.equal(t.estado,2);
  for(const m of [t.casas,t.lejos]) {
    const g=m.geometry;
    assert.ok(Number.isFinite(g.boundingSphere.radius) && g.boundingSphere.radius>0);
    assert.ok(g.index.count>0 && g.index.array.every(i=>i<g.attributes.position.count));
  }
  assert.ok(t.mat.isMaterial);
  const luz = (await binario('ronda/tramo'+t.k+'.bin')).plano;
  assert.ok(luz.some((v,i)=>i%2 && v>15), 'sin luz en '+t.k);
  copias += [...r.co.values()].reduce((s,g)=>s+g.l.filter(a=>a.T===t).length,0);
}
for(const g of r.co.values()) {
  assert.equal(g.l.length, g.im[0].instanceMatrix.count);
  assert.equal(g.l.length, g.im[1].instanceMatrix.count);
}
for (const t of r.T) {
  cam.position.set(t.x,12,t.z);
  r.actualizar(cam);
  assert.ok(t.casas.visible && !t.lejos.visible && r.piezas.visible);
}
cam.position.set(0,100,0);
r.actualizar(cam);
assert.ok(!r.piezas.visible && r.T.every(t=>!t.casas.visible && t.lejos.visible));
const c = suelo.calle;
let error=0, n=0, salto=0;
const bloqueos=[],dobles=[];
for(const [a,b] of c.cuadras) {
  let previo;
  for(let s=a+.25; s<b; s+=.25) {
    const l=s+c.s0, i=c.ac.findIndex(x=>x>=l)-1, u=(l-c.ac[i])/(c.ac[i+1]-c.ac[i]);
    const [x,z]=c.eje[i].map((x,k)=>x+(c.eje[i+1][k]-x)*u);
    const y=suelo.relieve(x,z), piso=suelo.en(x,z,y+.1).y;
    if (previo!==undefined) salto=Math.max(salto, Math.abs(y-previo));
    previo=y;
    if (Math.abs(y-piso)>.025) dobles.push(s);
    if (suelo.chocaMuros(x,z,.31,y+.7)) bloqueos.push(s);
    if(s>=a+4.5 && s<=b-4.5) {
      const i=(s-d.perfil[0][0])/(d.perfil[1][0]-d.perfil[0][0]), k=Math.floor(i);
      const previsto=d.perfil[k][1]+(i-k)*(d.perfil[k+1][1]-d.perfil[k][1]);
      error=Math.max(error, Math.abs(previsto-y));
    }
    n++;
  }
}
console.log({tramos:r.T.length,casas:39,faroles:d.faroles.length,copias,n,error,salto,dobles:dobles.length,bloqueos:bloqueos.slice(0,8)});
assert.ok(error<.01 && salto<.13 && !dobles.length && !bloqueos.length);
// Cada cuadra debe admitir caminantes en ambos sentidos incluso con las casas genéricas cargadas.
for(const [a,b] of c.cuadras) {
  const gente = new Peatones(new THREE.Scene(),null,suelo);
  gente.reservarModelo(12);
  const foco = c.punto((a+b)/2);
  for(let i=0;i<4;i++) assert.ok(gente._ronda(foco,24));
  assert.ok(!gente.l.some(p=>p.k===12));
  for(const p of gente.l) {
    const inicio=p.ronda.dir;
    let giro=false;
    for(let i=0;i<2000;i++) {
      gente._pasear(p,.1);
      p.y=suelo.relieve(p.x,p.z);
      assert.ok(Number.isFinite(p.y+p.x+p.z+p.rumbo));
      assert.ok(!suelo.chocaMuros(p.x,p.z,.27,p.y+.4));
      if (p.ronda.dir!==inicio) giro=true;
    }
    assert.ok(giro,'No gira al final');
  }
}
