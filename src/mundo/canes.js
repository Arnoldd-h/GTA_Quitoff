// Dibujo de los perros: un modelo por instancias con las articulaciones en el sombreador, como las personas. El color del vertice no es un color: r = mancha, g = zona blanca, b = nariz y ojos.
import * as THREE from 'three';
import { glb } from './objetos.js';
import { U } from './ciudad.js';
const TOPE = 6, C = (h) => new THREE.Color(h);
const PELO = [[0xb98a55, 0x5d4128, .8], [0x2a2624, 0x2a2624, .9], [0xd9c7a4, 0xb58f5e, .5], [0x7a5636, 0x2b2420, .35], [0xe8e2d6, 0x6b4a30, 1], [0x8d8a86, 0x4a4745, .6]].map(([a, b, w]) => [C(a), C(b), w]);
const POSE = `
attribute vec2 uv1; attribute vec4 gesto; attribute vec4 gesto2; attribute vec3 pelo; attribute vec3 mancha;   // gesto: fase, amplitud, cola, sentado ; gesto2: olfatea, giro de cabeza, carrera, blanco
uniform float tiempo; varying vec3 vPelo;
vec3 gX(vec3 p,float y,float z,float a){ float c=cos(a),s=sin(a); p.y-=y; p.z-=z; p=vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z); p.y+=y; p.z+=z; return p; }
vec3 gY(vec3 p,float z,float a){ float c=cos(a),s=sin(a); p.z-=z; p=vec3(c*p.x-s*p.z,p.y,c*p.z+s*p.x); p.z+=z; return p; }
vec3 can(vec3 p,float n){   // n: 1 punto, 0 direccion
  float pt=floor(uv1.x*8.), f=gesto.x, am=gesto.y, se=gesto.w, co=gesto2.z, y=position.y, in_=se*.62;
  if(pt==1.||pt==2.){ float g=f+(pt==1.?0.:3.14159); float a=am*(mix(.36,.62,co)*sin(g)), r=am*mix(.55,1.1,co)*pow(max(0.,cos(g)),1.5); p=gX(p,.22*n,-.20*n,-r*(1.-smoothstep(.19,.27,y))); p=gX(p,.42*n,-.20*n,a+se*.10); }
  else if(pt==3.||pt==4.){
    float g=f+(pt==3.?3.14159:0.)+co*.7, a=am*(mix(.34,.66,co)*sin(g)), r=am*mix(.45,1.0,co)*pow(max(0.,cos(g)),1.5); a=mix(a,1.5,se); r=mix(-r*.6,-2.1,se);
    p=gX(p,.27*n,.21*n,r*(1.-smoothstep(.24,.31,y))); p=gX(p,.43*n,.23*n,a); if(n>.5){ vec3 h=gX(vec3(0.,.43,.23),.42,-.20,in_); p.y+=h.y-.43; p.z+=h.z-.23; }
  } else {
    if(pt==5.){ p=gX(p,.47*n,.33*n,-.45*gesto.z+.25*co); p=gY(p,.33*n,sin(tiempo*15.)*gesto.z*.75); }
    if(pt==6.){ p=gY(p,-.30*n,gesto2.y*(1.-gesto2.x)); p=gX(p,.47*n,-.25*n,-1.72*gesto2.x+in_*-.75+am*.05*sin(f*2.)+.05*sin(tiempo*1.4)*(1.-am)); }
    p=gX(p,.42*n,-.20*n,in_+co*am*.10*sin(f)); if(n>.5) p.y+=am*(.012+.03*co)*sin(f*2.+.6);
  }
  return p;
}`;
const vertice = (h, normales) => {
  h.uniforms.tiempo = U.tiempo; h.vertexShader = h.vertexShader.replace('#include <common>', `#include <common>\n${POSE}`).replace('#include <begin_vertex>', '#include <begin_vertex>\nvPelo=position; transformed=can(transformed,1.);');
  if (normales) h.vertexShader = h.vertexShader.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal=can(objectNormal,0.);').replace('#include <color_vertex>', '#include <color_vertex>\n{ vec3 z=color.rgb; vec3 c=mix(pelo,mancha,z.r); c=mix(c,vec3(.78,.74,.68),z.g*gesto2.w); vColor.rgb=mix(c,vec3(.012),z.b); }');
};
export class Canes {
  constructor(escena) { this.escena = escena; this.im = null; this.M = new THREE.Matrix4(); this.Q = new THREE.Quaternion(); this.E = new THREE.Euler(0, 0, 0, 'YXZ'); this.P = new THREE.Vector3(); this.S = new THREE.Vector3(); }
  async cargar() {
    const g = await glb('animales/perro.glb'); if (!g) return; g.scene.updateMatrixWorld(true); let o = null; g.scene.traverse((k) => { if (k.isMesh) o = o || k; }); const ge = o.geometry.clone().applyMatrix4(o.matrixWorld), m = new THREE.MeshLambertMaterial({ vertexColors: true });
    m.onBeforeCompile = (h) => { vertice(h, true); h.fragmentShader = h.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vPelo; float hP(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }
float nP(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(hP(i),hP(i+vec3(1,0,0)),f.x),mix(hP(i+vec3(0,1,0)),hP(i+vec3(1,1,0)),f.x),f.y),mix(mix(hP(i+vec3(0,0,1)),hP(i+vec3(1,0,1)),f.x),mix(hP(i+vec3(0,1,1)),hP(i+vec3(1,1,1)),f.x),f.y),f.z); }`)
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb*=.66+.42*nP(vPelo*vec3(210.,120.,46.))+.24*nP(vPelo*vec3(38.,30.,17.));'); }; m.customProgramCacheKey = () => 'perro';   // mechones a lo largo del cuerpo
    const d = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); d.onBeforeCompile = (h) => vertice(h, false); d.customProgramCacheKey = () => 'perro-sombra';
    const im = this.im = new THREE.InstancedMesh(ge, m, TOPE); for (const [k, t] of [['gesto', 4], ['gesto2', 4], ['pelo', 3], ['mancha', 3]]) { im[k] = new THREE.InstancedBufferAttribute(new Float32Array(TOPE * t), t).setUsage(THREE.DynamicDrawUsage); ge.setAttribute(k, im[k]); }
    im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.count = 0; im.visible = false; im.frustumCulled = false; im.castShadow = true; im.customDepthMaterial = d; this.escena.add(im);
  }
  dibujar(l) {
    const im = this.im; if (!im) return; const n = Math.min(TOPE, l.length); im.count = n; im.visible = n > 0; if (!n) return;
    for (let i = 0; i < n; i++) { const p = l[i], [a, b, w] = PELO[p.pelo]; im.setMatrixAt(i, this.M.compose(this.P.set(p.x, p.y, p.z), this.Q.setFromEuler(this.E.set(0, -p.rumbo, 0)), this.S.setScalar(p.talla))); im.gesto.setXYZW(i, p.fase, p.amp, p.cola, p.sienta); im.gesto2.setXYZW(i, p.huele - (p.ladra > .2 ? .18 : 0), p.cabeza, p.corre, w); im.pelo.setXYZ(i, a.r, a.g, a.b); im.mancha.setXYZ(i, b.r, b.g, b.b); }
    for (const k of [im.instanceMatrix, im.gesto, im.gesto2, im.pelo, im.mancha]) k.needsUpdate = true;
  }
}
