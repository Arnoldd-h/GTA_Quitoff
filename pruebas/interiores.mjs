// Caminata completa, sin WebGL, sobre las fachadas y colisiones del juego.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import * as THREE from 'three';
import { binario, json, Suelo } from '../src/mundo/datos.js';
import { Calle } from '../src/mundo/ronda.js';
import { Interiores } from '../src/juego/interiores.js';
import { avanzar, indicacion } from '../src/mundo/interiores.js';

const base=new URL('../public/',import.meta.url);
globalThis.fetch=async ruta => new Response(await fs.readFile(new URL(ruta,base)));
const datos=await json('ronda/indice.json');
const fuente=JSON.parse(await fs.readFile(new URL('../datos/ronda.json',import.meta.url)));
const suelo=await new Suelo().cargar();
for (const x of [-8,-7]) for (const z of [9,10]) {
  const a=await binario(`ciudad/t/e_${x}_${z}.bin`);
  suelo.ponEdificios(x,z,a.cp,a.cn,a.cy);
  suelo.ponClases(x,z,(await binario(`ciudad/t/s_${x}_${z}.bin`)).cl);
}
suelo.calle=new Calle(datos);
datos.casas.forEach((c,i)=>suelo._ponPoligono(new Float32Array(c.p),-40,c.alto,'ronda_'+i,[]));

const nada=()=>{};
const J={
  suelo, escena:new THREE.Scene(), foco(){return this.pie}, pie:null,
  cielo:{hora:14}, vida2:{}, ui:{mensaje:nada,titular:nada,ayuda:nada}, son:{puerta:nada,ui:nada},
  dinero:4, vida:89, guardados:0, guardar(){this.guardados++},
};
const I=new Interiores(J);
assert.equal(I.locales.length,3);
assert.equal(I.salas.size,0);
assert.equal(I.senales.size,0);
const tecla=k=>I.paso(.016,{pul:new Set([k])});
const caminar=y=>{for(let i=0;i<68;i++) I.paso(.05,{yPie:y})};

for(const l of I.locales) {
  assert.ok(l.descripcion);
  const c=fuente.casas[l.casa];
  assert.deepEqual(l.inicio,c.izq);
  assert.deepEqual(l.fin,c.der);
  assert.equal(I.accion(l),null,'no se entra desde el auto');
  for(let i=0;i<=10;i++) {
    const x=l.x+(l.llegada.x-l.x)*i/10,z=l.z+(l.llegada.z-l.z)*i/10;
    assert.ok(!suelo.chocaMuros(x,z,.31,suelo.relieve(x,z)+.7),l.id+' bloqueado en '+x+', '+z);
  }
  I.actualizar(l.llegada);
  assert.ok(I.senales.get(l.id).visible);
  J.pie={...l.llegada};
  assert.equal(I.accion(J.pie),null);
  Object.assign(J.pie,{x:l.x,y:l.y,z:l.z});
  const oferta=I.accion(J.pie);
  assert.ok(oferta.texto.includes(l.nombre));
  J.mis={nivel:1};
  assert.equal(oferta.hacer(),false);
  J.mis={act:{t:20}};
  assert.equal(oferta.hacer(),false);
  J.mis={};
  assert.ok(oferta.hacer());
  const a=I.act;
  assert.equal(a.local,l);
  assert.ok(Math.abs(a.camara.position.y-1.58)<.01);
  assert.equal(I.accion(J.pie),null);
  a.escena.traverse(m=>{
    if(!m.isMesh) return;
    m.geometry.computeBoundingSphere();
    assert.ok(Number.isFinite(m.geometry.boundingSphere.radius));
    assert.ok(m.material.isMaterial);
  });
  // Un mismo avance llega al objeto de interés y se detiene ante un mueble
  // o un muro. Ningún salto de tiempo puede atravesarlo.
  caminar(1);
  assert.ok(indicacion(a).usar,l.id);
  if(l.id!=='galeria') assert.ok(a.z>-1,l.id);
  else assert.ok(a.z>-a.fondo+2,'el cordón preserva la distancia al cuadro');
  tecla('KeyE');
  if(l.id==='cafe') {
    assert.equal(J.vida,100);
    assert.equal(J.dinero,0);
    tecla('KeyE');
    assert.equal(J.guardados,1);
    assert.equal(J.dinero,0);
  }
  if(l.id==='taller') {
    assert.equal(a.pasoBarro,1);
    I.paso(.4,{});
    assert.ok(a.vasija.scale.y>.8);
    tecla('KeyE');
    const color=a.vasija.material.color.getHex();
    tecla('KeyE');
    assert.notEqual(a.vasija.material.color.getHex(),color);
  }
  if(l.id==='galeria') {
    assert.equal(a.cuadro.material.map,a.laminas[1]);
    tecla('KeyE'); tecla('KeyE');
    assert.equal(a.cuadro.material.map,a.laminas[0]);
  }
  caminar(-1);
  assert.ok(indicacion(a).salida);
  tecla('KeyE');
  assert.equal(I.act,null);
  assert.equal(l.x,J.pie.x);
  assert.equal(l.z,J.pie.z);
  I.accion(J.pie).hacer();
  assert.equal(I.act,a);
  avanzar(a,22,0);
  assert.ok(a.x>0&&a.x<a.ancho);
  tecla('Escape');
  assert.equal(I.act,null);
  I.salir();
  J.pie=null;
}
I.actualizar({x:0,z:0});
assert.ok([...I.senales.values()].every(v=>!v.visible));
console.log('Interiores de La Ronda · tres accesos, colisiones, interacciones y regreso verificados.');
