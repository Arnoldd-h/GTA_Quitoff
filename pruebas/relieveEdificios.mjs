// Las pruebas cargan teselas y atributos con las mismas UV e índices que el motor.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import * as THREE from 'three';
import { Ciudad, U } from '../src/mundo/ciudad.js';
import { Suelo, binario } from '../src/mundo/datos.js';
import { leerFachadas, RelieveEdificios } from '../src/mundo/relieveEdificios.js';

const camara = new THREE.PerspectiveCamera(62,1.6,.25,100000);
const escena = new THREE.Scene(), teselas = new Map();
const fetchAnterior = globalThis.fetch;
globalThis.fetch = async ruta => new Response(await readFile(new URL('../public/'+ruta,import.meta.url)));
const suelo = await new Suelo().cargar();
const ciudad = Object.assign(Object.create(Ciudad.prototype), {
  suelo, mats:{fach:new THREE.MeshBasicMaterial(), fachG:new THREE.MeshBasicMaterial()},
  mask:new Uint8Array(750), grupo:new THREE.Group()
});
const version = U.corte.value.clone();
U.corte.value.set(17,5,1);
U.cargadas.value = new THREE.DataTexture(ciudad.mask,25,30,THREE.RedFormat);
let numMuros=0;
const capas = new Set();
for (const [ix,iz] of [[-7,7],[-7,8],[-8,7],[1,-4],[1,-5],[2,-4],[3,-4],[4,-10]]) {
  const key=ix+'_'+iz, T={ix,iz}, e=await binario('ciudad/t/e_'+key+'.bin');
  ciudad._monta(T,null,e,null);
  teselas.set(key,T);
  assert.equal(T.edif.geometry.groups.length,2);
  const muros=leerFachadas(T.edif);
  let n=0;
  for (let i=3; i<e.ep.length;i+=4) if (e.ep[i]!==16 && e.ep[i]<22) n++;
  assert.equal(muros.length,n/4,'se respetan todos los vanos sin incluir medianeras');
  for(const f of muros) {
    assert.ok(f.columnas>0 && f.pisos>0 && f.vano>1 && f.piso>2);
    assert.ok(f.u>=0 && f.u<4 && f.v>=0 && f.v<4);
    assert.ok(f.k!==16 && f.k<22);
    capas.add(f.k);
  }
  numMuros+=muros.length;
}
U.corte.value.copy(version);
globalThis.fetch=fetchAnterior;
const relieve = new RelieveEdificios(escena,suelo), lote=relieve.lote;
const shader={...THREE.ShaderLib.lambert,uniforms:{}};
lote.material.onBeforeCompile(shader);
assert.match(shader.vertexShader,/instanceMatrix \* vec4\(transformed/);
assert.match(shader.fragmentShader,/farolas\(vDetalle/);
assert.match(shader.fragmentShader,/textureGrad\(materiaQ/);
assert.match(shader.fragmentShader,/normalize\(normal\+mat3\(viewMatrix\)/);
assert.ok(shader.uniforms.materiaQ.value.isDataArrayTexture);
assert.equal(shader.uniforms.luzM,U.luzM);
assert.equal(escena.children.length,1);

const vistas = [
  [0,[-1700.56,34.29,1897.66],[-1689.55,36.66,1894.68]],
  [1,[-1546.73,25.38,1831.97],[-1544,28.3,1843.03]],
  [4,[354.09,-2.53,-1016.85],[343.78,.07,-1012]],
  [5,[374.33,-2.57,-1006.55],[364.01,-.01,-1001.7]],
  [8,[492.82,-8.69,-953.56],[502.29,-6.7,-959.9]],
  [9,[1165.29,-3.58,-2382.02],[1165.93,.91,-2371.84]],
  [10,[271.23,-4.13,-962.82],[281.77,-1.89,-967.15]],
  [12,[508.65,-9.65,-846.12],[510.75,-7.12,-857.33]],
  [15,[767.52,-18.53,-957.15],[769.17,-15.66,-945.87]],
];
const vector=new THREE.Vector3(), matriz=new THREE.Matrix4();
const recortar=n=>relieve.recorta(camara,teselas,n);
for(const [k,origen,obj] of vistas) {
  camara.position.set(...origen);
  camara.lookAt(...obj);
  recortar(0);
  assert.equal(lote.visible,false);
  let conteos=[];
  for (const [i,cupo] of [[1,1250],[2,2400],[3,3400]]) {
    recortar(i);
    assert.ok(lote.visible && lote.count>0 && lote.count<=cupo);
    assert.ok(relieve.candidatos.some(m=>m.k===k));
    assert.ok(relieve.solidos>0 && relieve.solidos<=lote.count);
    if (k===10 || k===0) {
      const pa=relieve.panos;
      assert.ok(pa.visible && pa.count && pa.count<=pa.instanceMatrix.count);
      const ids=pa.geometry.attributes.colonial.array.slice(0,pa.count);
      assert.ok(ids.includes(k===0?1:0),'al menos una baranda del estilo de la fachada');
      assert.ok(relieve.vanos.datos.some(v=>v & (k===0?15:240)));
      for(let j=0;j<pa.count;j++){
        pa.getMatrixAt(j,matriz);
        assert.ok(matriz.determinant()>0);
      }
    }
    const version=lote.instanceMatrix.version;
    recortar(i);
    assert.equal(lote.instanceMatrix.version,version,'cámara fija sin subidas repetidas');
    assert.equal(lote.instanceMatrix.updateRanges[0].count,lote.count*16);
    assert.equal(lote.instanceColor.updateRanges[0].count,lote.count*3);
    const oficio=lote.geometry.attributes.oficio;
    assert.equal(oficio.updateRanges[0].count,lote.count);
    if(k===9)assert.ok(oficio.array.slice(0,lote.count).includes(5),'falta la condensadora');
    for (let j=0;j<lote.count;j++) {
      assert.ok(oficio.getX(j)<=5,'el índice 5 corresponde al equipo de climatización');
      lote.getMatrixAt(j,matriz);
      assert.ok(matriz.determinant()>0 && matriz.elements.every(Number.isFinite));
      vector.setFromMatrixPosition(matriz);
      const fondo=Math.hypot(matriz.elements[8],matriz.elements[10]);
      if(fondo>.25) {
        const bajo=vector.y-Math.abs(matriz.elements[5])*.5;
        assert.ok(bajo>suelo.relieve(vector.x,vector.z)+2.1,'paso bajo aleros y balcones');
      }
    }
    const total=lote.count;
    lote.onBeforeShadow();
    assert.equal(lote.count,relieve.solidos);
    lote.onAfterShadow();
    assert.equal(lote.count,total);
    conteos.push(total);
  }
  if (process.argv.includes('--medir')) console.log('Capa',k,'piezas en Media, Alta y Ultra',...conteos);
}
if (process.argv.includes('--medir')) {
  const t=[];
  for(let i=0;i<180;i++) {
    camara.rotation.y=i*Math.PI/30;
    const ini=performance.now();
    recortar(2);
    if(i>=30)t.push(performance.now()-ini);
  }
  t.sort((a,b)=>a-b);
  console.log('Giro en Alta, mediana y p95 en ms',t[75].toFixed(2),t[142].toFixed(2));
}
camara.position.set(0,1500,0);
recortar(3);
assert.equal(lote.count,0);
assert.equal(relieve.panos.visible,false);
assert.ok(!relieve.vanos.datos.some(Boolean));
assert.equal(lote.visible,false);
relieve.dispose();
assert.equal(escena.children.length,0);
console.log(numMuros,'fachadas de',capas.size,'capas, nueve cámaras y cuatro perfiles correctos.');
