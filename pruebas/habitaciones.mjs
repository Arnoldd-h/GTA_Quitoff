// Comprueba el contrato entre las mallas empaquetadas y el shader de ventanas.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import * as THREE from 'three';
import { binario } from '../src/mundo/datos.js';
import { materiales, U } from '../src/mundo/ciudad.js';
import { HABITACIONES, ILUMINAR_VANOS } from '../src/mundo/habitaciones.js';

const M = materiales();
const lambert = THREE.ShaderLib.lambert;
for (const [mat, color] of [[M.fach,U.facC], [M.fachG,U.facCg]]) {
  const s = { uniforms:{}, fragmentShader:lambert.fragmentShader, vertexShader:lambert.vertexShader };
  mat.onBeforeCompile(s);
  const f = s.fragmentShader;
  assert.equal(s.uniforms.facC,color);
  assert.ok(f.includes(HABITACIONES));
  assert.equal(f.split(ILUMINAR_VANOS).length,2);
  assert.ok(f.indexOf(ILUMINAR_VANOS) < f.indexOf('#include <lights_lambert_fragment>'));
  assert.ok(f.includes('vid=clamp(1.-2.*tx.a,0.,1.)'));
  for (const id of ['fx','fy','dc','tx']) {
    assert.match(f.slice(0,f.indexOf(ILUMINAR_VANOS)),new RegExp('\\b'+id+'\\s*='));
  }
}
assert.doesNotMatch(HABITACIONES,/\b(?:texture\w*|dFdx|dFdy|fwidth)\s*\(/);

const antes = globalThis.fetch;
let e;
try {
  globalThis.fetch = async ruta => new Response(await readFile(new URL('../public/'+ruta,import.meta.url)));
  e = await binario('ciudad/t/e_4_-10.bin');
} finally { globalThis.fetch=antes; }

// Dos fachadas distintas en la misma tesela al norte de La Carolina.
const casos = [
  { capa:9, semilla:37, vanos:5, pisos:4, centro:[1165.93,-2371.84] },
  { capa:11, semilla:117, vanos:8, pisos:9, centro:[1138.37,-2416.72] }
];
const { ep:p, en:n, eu:u, extra:{esc} } = e;
for (const c of casos) {
  let comprobado = false;
  for (let i=0; i+15<p.length; i+=4) {
    if (p[i+3]!==c.capa || n[i+3]!==c.semilla || n[i+1]!==0) continue;
    const x=4*256+(p[i]+p[i+4])/(2*esc), z=-10*256+(p[i+2]+p[i+6])/(2*esc);
    if (Math.hypot(x-c.centro[0],z-c.centro[1])>.02) continue;
    // El vector tangente del material debe seguir U creciente en ese paño.
    const dx=p[i+4]-p[i], dz=p[i+6]-p[i+2], k=i/2;
    assert.ok((dx*n[i+2]-dz*n[i])/(127*Math.hypot(dx,dz))>.99);
    assert.equal((u[k+2]-u[k])/128,c.vanos);
    assert.equal((u[k+5]-u[k+1])/128,c.pisos);
    assert.ok(Math.abs((p[i+9]-p[i+1])/esc - c.pisos*3.2)<.02);
    comprobado=true;
    break;
  }
  assert.ok(comprobado,'Falta la fachada de control de capa '+c.capa);
}
console.log('Materiales de ventanas y coordenadas reales de dos fachadas correctos.');
