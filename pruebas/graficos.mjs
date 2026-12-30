// Verificación del material empaquetado y de las transiciones del clima, sin GPU.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import * as THREE from 'three';
import { Cielo } from '../src/mundo/cielo.js';
import { U } from '../src/mundo/ciudad.js';
import { Atmosfera } from '../src/mundo/atmosfera.js';
import { VECINOS } from '../src/mundo/vecinos.js';

const directorio=new URL('../public/assets/modelos/peatones/',import.meta.url);
for(let i=1;i<=VECINOS.length;i++) {
  for(const [mapa,lado] of [['color2k',2048],['normal2k',2048],['pbr',512]]) {
    const id='p'+String(i).padStart(2,'0')+'_'+mapa+'.png';
    const png=await fs.readFile(new URL(id,directorio));
    assert.equal(png.toString('ascii',1,4),'PNG',id);
    assert.equal(png.toString('ascii',12,16),'IHDR',id);
    assert.equal(png.readUInt32BE(16),lado,id);
    assert.equal(png.readUInt32BE(20),lado,id);
    assert.equal(png[24],8,id);
    if(mapa==='color2k') assert.equal(png[25],6,'Se requiere canal alfa en '+id);
    assert.equal(png.toString('ascii',png.length-8,png.length-4),'IEND',id);
  }
}

const escena=new THREE.Scene(), C=new THREE.PerspectiveCamera(65,1,.25,100000);
const cielo=new Cielo(escena,true), aire=new Atmosfera(escena,C);
aire.setSize(773,517);
assert.equal(aire.hdr.width,773);
assert.equal(aire.hdr.height,517);
assert.ok(aire.hdr.depthTexture.isDepthTexture);
aire.dispose();
const f=new THREE.Vector3(-1800,12,2475), v=new THREE.Vector3(1,0,0);
C.position.copy(f);
for(const [i,perfil] of ['baja','media','alta','ultra'].entries()) {
  U.calidadFx.value=i;
  cielo.configurarCascadas(perfil);
  for(let t=0;t<240;t++) {
    cielo.hora=t/10;
    cielo.nubes=t/240;
    cielo.lluvia=t<60 ? 0 : (t-60)/180;
    cielo.granizo=t>200 ? 1 : 0;
    cielo.actualizar(f,C,v,.1);
    assert.equal(U.precipitacion.value,cielo.lluvia);
    assert.ok(U.mojado.value>=0 && U.mojado.value<=1);
    assert.ok(Number.isFinite(cielo.sol.intensity) && cielo.sol.intensity>=0);
    assert.equal(cielo.hielo.visible,cielo.granizo===1);
    for(const m of [cielo.gotas,cielo.hielo]) if(m.visible) {
      assert.ok(m.geometry.drawRange.count>0 && m.geometry.drawRange.count<=m.geometry.attributes.position.count);
    }
  }
}
console.log('Atlas 2K y PBR, profundidad HDR y 960 actualizaciones de clima en cuatro perfiles correctos.');
