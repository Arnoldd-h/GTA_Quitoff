// Personas: modelos por instancias con la hoja de texturas comun. Las articulaciones (cadera, rodilla, hombro, codo, cuello) se doblan en el sombreador.
import * as THREE from 'three';
import { BASE } from './datos.js';
import { glb } from './objetos.js';
import { U } from './ciudad.js';

export const PEATONES = 8, JUGADORES = [8, 9], MODELOS = 10;   // 0 a 7 los de la calle; 8 y 9 los del jugador
const CERCA = 7, LEJOS = 16;                                    // cuantos de cada modelo se dibujan a la vez

const POSE = `
attribute vec4 anda;   // fase del paso, amplitud 0..1, carrera 0..1, inclinacion hacia delante
attribute vec4 pose;   // agachado (0..1) o en el aire (-1..0), sentado, brazo derecho (1 paraguas, 2 saludo), giro de la cabeza
attribute vec2 ropa;   // color de la prenda de arriba y de la de abajo; -1 = el del modelo
attribute vec2 uv1;
uniform float tiempo;
vec3 girX(vec3 p,float y,float a){ float c=cos(a),s=sin(a); p.y-=y; p=vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z); p.y+=y; return p; }
vec3 girY(vec3 p,float a){ float c=cos(a),s=sin(a); return vec3(c*p.x-s*p.z,p.y,c*p.z+s*p.x); }
void pierna(float f,float lado,out float cad,out float rod){
  float r=anda.z, am=anda.y, ag=max(pose.x,0.), ai=max(-pose.x,0.), s=pose.y;
  cad=am*(mix(.43,.78,r)*sin(f)+.16*r); rod=am*(mix(.10,.34,r)+mix(.85,1.55,r)*pow(max(0.,cos(f-.30)),1.6))+.03;
  cad=mix(cad+ag*.95,lado>0.?.95:-.12,ai); rod=mix(rod+ag*1.75,lado>0.?1.25:.75,ai); cad=mix(cad,1.48,s); rod=mix(rod,1.45,s);
}
vec3 posar(vec3 p,float n){   // n: 1 punto, 0 direccion (normales)
  float pt=floor(uv1.x*8.), y=position.y, fa=anda.x, ag=max(pose.x,0.), ai=max(-pose.x,0.), cl,rl,cr,rr; pierna(fa,1.,cl,rl); pierna(fa+3.14159,-1.,cr,rr);
  float al=.43*cos(cl)+.43*cos(cl-rl), ar=.43*cos(cr)+.43*cos(cr-rr), baja=(.86-max(al,ar))*(1.-pose.y)*(1.-ai)-.045*anda.z*anda.y*abs(cos(fa+.5));
  if(pt==1.||pt==2.){ float c=pt==1.?cl:cr, r=pt==1.?rl:rr; float k=(1.-smoothstep(.43,.55,y)); float pie=(1.-smoothstep(.085,.135,y)); p=girX(p,.09*n,clamp(r-c,-.5,1.05)*.85*pie*(1.-ai)); p=girX(p,.49*n,-r*k); p=girX(p,.92*n,c); }
  else {
    float tor=-sin(fa)*mix(.07,.17,anda.z)*anda.y;
    if(pt==3.||pt==4.){
      float d=pt==3.?-1.:1., f=fa+(pt==3.?3.14159:0.), h=anda.y*mix(.42,.80,anda.z)*sin(f)-.10*anda.z*anda.y, co=.16+.14*anda.y+1.35*anda.z*anda.y+.25*ag; h+=.03*sin(tiempo*1.5+instanceMatrix[3].x*3.);
      h=mix(h,.55,ai); co=mix(co,.7,ai); h=mix(h,.35,pose.y); co=mix(co,.78,pose.y);
      if(pt==4.){ float a=clamp(pose.z,0.,1.), b=clamp(pose.z-1.,0.,1.); h=mix(h,.55,a); co=mix(co,1.85,a); h=mix(h,2.55,b); co=mix(co,.45+.35*sin(tiempo*9.),b); }
      p=girX(p,1.13*n,co*(1.-smoothstep(1.07,1.19,y))); p=girX(p,1.41*n,h);
    } else {
      float w=smoothstep(1.455,1.53,y); p=girY(p,(pose.w-tor)*w); if(n>.5) p.z-=.0035*sin(tiempo*1.7+instanceMatrix[3].z*5.)*smoothstep(1.05,1.28,y)*step(y,1.42);
    }
    p=girY(p,tor*smoothstep(.95,1.35,y)); p=girX(p,.92*n,-(anda.w+ag*.42));
  }
  if(n>.5) p.y-=baja; return p;
}`;
const vertice = (h, normales) => {
  h.uniforms.tiempo = U.tiempo;
  h.vertexShader = h.vertexShader.replace('#include <common>', `#include <common>\n${POSE}`).replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed=posar(transformed,1.);');
  if (normales) h.vertexShader = h.vertexShader.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal=posar(objectNormal,0.);');
};

let hojas = null;
async function cargarHojas() {
  if (hojas) return hojas; const L = new THREE.TextureLoader();
  hojas = await Promise.all(['color', 'normal'].map((n) => L.loadAsync(`${BASE}modelos/peatones/piel_${n}.jpg`).then((t) => { t.flipY = false; t.anisotropy = 4; t.colorSpace = THREE.NoColorSpace; return t; }, () => null))); return hojas;
}
/** Material de persona. La hoja guarda el detalle de la tela y la piel; el color sale del vertice o de la ropa elegida. */
function material(color, normal) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, map: color, normalMap: normal, side: THREE.DoubleSide }); if (normal) m.normalScale.set(.8, .8);
  m.onBeforeCompile = (h) => {
    vertice(h, true);
    h.vertexShader = h.vertexShader.replace('#include <color_vertex>', `#include <color_vertex>
{ float q=uv1.y<.4?ropa.x:uv1.y>.6?ropa.y:-1.; if(q>=0.){ vec3 t=vec3(floor(q/65536.),floor(mod(q,65536.)/256.),mod(q,256.))/255.; vColor.rgb=pow(t,vec3(2.2))*(.55+.45*smoothstep(0.,.02,dot(vColor.rgb,vec3(.33)))); } }`);
    h.fragmentShader = h.fragmentShader.replace('#include <map_fragment>', color ? 'diffuseColor.rgb*=texture2D(map,vMapUv).rgb*2.;' : '');
  }; m.customProgramCacheKey = () => `persona${color ? 1 : 0}${normal ? 1 : 0}`; return m;
}

export class Figuras {
  constructor(escena) { this.escena = escena; this.m = []; this.n = []; this._M = new THREE.Matrix4(); this._E = new THREE.Euler(0, 0, 0, 'YXZ'); this._Q = new THREE.Quaternion(); this._P = new THREE.Vector3(); this._S = new THREE.Vector3(1, 1, 1); }
  async cargar(avance) {
    const [color, normal] = await cargarHojas(); let n = 0; const fino = material(color, normal), simple = material(color, null), prof = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }); prof.onBeforeCompile = (h) => vertice(h, false); prof.customProgramCacheKey = () => 'persona-sombra';
    this.m = await Promise.all(Array.from({ length: MODELOS }, async (_, i) => {
      const g = await glb(`peatones/peaton_${i}.glb`); avance && avance(++n / MODELOS); if (!g) return null; g.scene.updateMatrixWorld(true); const una = (nombre, mat, cap) => {
        const o = g.scene.getObjectByName(nombre); if (!o) return null; const ge = o.geometry.clone().applyMatrix4(o.matrixWorld), im = new THREE.InstancedMesh(ge, mat, cap); im.count = 0; im.frustumCulled = false; im.castShadow = true; im.customDepthMaterial = prof;
        for (const [k, t] of [['anda', 4], ['pose', 4], ['ropa', 2]]) { im[k] = new THREE.InstancedBufferAttribute(new Float32Array(cap * t), t).setUsage(THREE.DynamicDrawUsage); ge.setAttribute(k, im[k]); } im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.escena.add(im); return im; };
      return [una('lod0', fino, CERCA), una('lod1', simple, LEJOS)];
    }));
    this._paraguas(); this.empieza();
  }
  _paraguas() {   // tela de ocho paños, varilla y mango
    const t = new THREE.ConeGeometry(.56, .24, 8, 1, true); t.translate(0, .12, 0); const v = new THREE.CylinderGeometry(.008, .008, .86, 5); v.translate(0, -.24, 0); const pon = (g, c) => { const q = g.toNonIndexed(), n = q.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const s = c || (Math.floor(i / 6) % 2 ? 1 : .8); a.set([s, s, s], i * 3); } q.setAttribute('color', new THREE.BufferAttribute(a, 3)); q.deleteAttribute('uv'); return q; };
    const A = pon(t), B = pon(v, .12), g = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'color']) { const x = new Float32Array(A.attributes[k].array.length + B.attributes[k].array.length); x.set(A.attributes[k].array); x.set(B.attributes[k].array, A.attributes[k].array.length); g.setAttribute(k, new THREE.BufferAttribute(x, 3)); }
    const im = this.par = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), 40); im.setColorAt(0, new THREE.Color(1, 1, 1)); im.count = 0; im.frustumCulled = false; im.castShadow = true; this.escena.add(im);
  }
  /** Con camara, prepara el descarte de quien queda fuera de cuadro. */
  empieza(C) {
    if (C) { C.updateMatrixWorld(); (this._F || (this._F = new THREE.Frustum())).setFromProjectionMatrix(this._V = (this._V || new THREE.Matrix4()).multiplyMatrices(C.projectionMatrix, C.matrixWorldInverse)); }
    const d = U.soldir.value; this._R = Math.min(14, 2 + 1.8 * Math.hypot(d.x, d.z) / Math.max(.07, d.y)); this.n = this.m.map(() => [0, 0]); this.np = 0;
  }
  /** El radio deja sitio a la sombra: quien esta justo fuera del cuadro todavia la proyecta dentro, y con el sol bajo es larga. */
  seVe(p) { if (!this._F) return false; const B = this._B || (this._B = new THREE.Sphere(new THREE.Vector3(), 4)); B.center.set(p.x, p.y + 1, p.z); B.radius = this._R; return this._F.intersectsSphere(B); }
  /** Pone una persona en este cuadro. p: x y z rumbo k fase amp corre inc agacha sienta brazo cabeza cab ropa ; cerca: con todo el detalle */
  pon(p, cerca) {
    const L = this.m[p.k]; if (!L) return; let q = cerca && this.n[p.k][0] < CERCA ? 0 : 1; if (!L[q]) q = 1 - q; const im = L[q], i = this.n[p.k][q]; if (!im || i >= im.instanceMatrix.count) return; this.n[p.k][q]++;
    const { _M: M, _E: E, _Q: Q, _P: P, _S: S } = this; E.set(p.cab || 0, -p.rumbo, 0); Q.setFromEuler(E); im.setMatrixAt(i, M.compose(P.set(p.x, p.y + (p.salto || 0) + Math.sin(Math.min(1.5, p.cab || 0)) * .16, p.z), Q, S));
    im.anda.setXYZW(i, p.fase, p.amp || 0, p.corre || 0, p.inc || 0); im.pose.setXYZW(i, p.agacha || 0, p.sienta || 0, p.brazo || 0, p.cabeza || 0); im.ropa.setXY(i, p.ropa ? p.ropa[0] : -1, p.ropa ? p.ropa[1] : -1);
    if (p.abre && p.brazo > .4 && this.np < 40) { const s = Math.sin(p.rumbo), c = Math.cos(p.rumbo), a = .30, l = .17; E.set(-.12, -p.rumbo, 0); this.par.setMatrixAt(this.np, M.compose(P.set(p.x + s * a + c * l, p.y + 1.86, p.z - c * a + s * l), Q.setFromEuler(E), S)); this.par.setColorAt(this.np++, this._C || (this._C = new THREE.Color())); this.par.instanceColor.setXYZ(this.np - 1, (p.paraguas >> 16 & 255) / 255, (p.paraguas >> 8 & 255) / 255, (p.paraguas & 255) / 255); }
  }
  termina() { this.m.forEach((L, k) => L && L.forEach((im, q) => { if (!im) return; im.count = this.n[k][q]; if (im.count) for (const a of [im.instanceMatrix, im.anda, im.pose, im.ropa]) a.needsUpdate = true; })); if (this.par) { this.par.count = this.np; if (this.np) this.par.instanceMatrix.needsUpdate = this.par.instanceColor.needsUpdate = true; } }
}
/** Lleva la postura de caminar o correr segun la velocidad. Lo usan los peatones y el jugador. */
export function andares(p, dt, v = p.v, sentido = 1) {
  const r = Math.max(0, Math.min(1, (v - 2.7) / 2.4)), k = Math.min(1, dt * 9); p.corre = (p.corre || 0) + (r - (p.corre || 0)) * k; p.amp = (p.amp || 0) + (Math.min(1, v / .9) - (p.amp || 0)) * k; p.fase += sentido * v * dt * (4.1 - 1.6 * p.corre); p.inc = (p.inc || 0) + (.03 * p.amp + .16 * p.corre * p.amp - (p.inc || 0)) * k;
}
