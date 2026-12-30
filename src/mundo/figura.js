// Personas: modelos por instancias con la hoja de texturas comun. Las articulaciones (cadera, rodilla, hombro, codo, cuello) se doblan en el sombreador.
import * as THREE from 'three';
import { BASE } from './datos.js';
import { glb } from './objetos.js';
import { U } from './ciudad.js';
import { vestir } from './materialPersonaje.js';

import { Vecinos, PRIMERO, VECINOS } from './vecinos.js';
export const PEATONES = 8, JUGADORES = [8, 9], MODELOS = PRIMERO + VECINOS.length;   // 0 a 7 los de la calle; 8 y 9 los del jugador
const CERCA = 7, LEJOS = 16;                                    // cuantos de cada modelo se dibujan a la vez

const POSE = `
attribute vec4 anda;   // fase del paso, amplitud 0..1, carrera 0..1, inclinacion hacia delante
attribute vec4 pose;   // agachado (0..1) o en el aire (-1..0), sentado, brazo derecho (1 paraguas, 2 saludo), giro de la cabeza
attribute vec2 ropa;   // color de la prenda de arriba y de la de abajo; -1 = el del modelo
attribute vec2 uv1;
attribute vec4 vivo;   // inclinacion lateral al girar, soltura del andar (-1..1), gesto (0..1 telefono, 1..2 conversa), cuerpo suelto al caer
uniform float tiempo;
vec3 girZ(vec3 p,vec2 o,float a){ float c=cos(a),s=sin(a); p.xy-=o; p=vec3(c*p.x-s*p.y,s*p.x+c*p.y,p.z); p.xy+=o; return p; }
vec3 girX(vec3 p,float y,float a){ float c=cos(a),s=sin(a); p.y-=y; p=vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z); p.y+=y; return p; }
vec3 girY(vec3 p,float a){ float c=cos(a),s=sin(a); return vec3(c*p.x-s*p.z,p.y,c*p.z+s*p.x); }
void pierna(float f,float lado,out float cad,out float rod){
  float r=anda.z, am=anda.y, ag=max(pose.x,0.), ai=max(-pose.x,0.), s=pose.y;
  cad=am*(mix(.43,.78,r)*sin(f)+.16*r); rod=am*(mix(.10,.34,r)+mix(.85,1.55,r)*pow(max(0.,cos(f-.30)),1.6))+.03;
  cad*=1.+.14*vivo.y; cad=mix(cad,lado>0.?.62:-.18,vivo.w); rod=mix(rod,lado>0.?1.15:.45,vivo.w);
  cad=mix(cad+ag*.95,lado>0.?.95:-.12,ai); rod=mix(rod+ag*1.75,lado>0.?1.25:.75,ai); cad=mix(cad,1.48,s); rod=mix(rod,1.45,s);
}
vec3 posar(vec3 p,float n){   // n: 1 punto, 0 direccion (normales)
  float pt=floor(uv1.x*8.), y=position.y, fa=anda.x, ag=max(pose.x,0.), ai=max(-pose.x,0.), cl,rl,cr,rr; pierna(fa,1.,cl,rl); pierna(fa+3.14159,-1.,cr,rr);
  float al=.43*cos(cl)+.43*cos(cl-rl), ar=.43*cos(cr)+.43*cos(cr-rr), baja=(.86-max(al,ar))*(1.-pose.y)*(1.-ai)-.045*anda.z*anda.y*abs(cos(fa+.5));
  float sem=vivo.y*43., quieto=(1.-anda.y)*(1.-pose.y)*(1.-ai)*(1.-vivo.w), libre=(1.-pose.y)*(1.-ai);
  // la cadera viaja sobre el pie que apoya; parado, el peso pasa despacio de una pierna a la otra
  float peso=sin(tiempo*.42+sem)*.75+sin(tiempo*.19+sem*1.7)*.45, cad2=cos(fa)*anda.y*mix(.024,.012,anda.z)*(1.+.7*vivo.y)*libre+peso*.017*quieto;
  if(pt==1.||pt==2.){ float c=pt==1.?cl:cr, r=pt==1.?rl:rr; float k=(1.-smoothstep(.43,.55,y)); float pie=(1.-smoothstep(.085,.135,y)); p=girX(p,.09*n,clamp(r-c,-.5,1.05)*.85*pie*(1.-ai)); p=girX(p,.49*n,-r*k); p=girX(p,.92*n,c); if(n>.5) p.x+=cad2*smoothstep(.02,.92,y); }
  else {
    float tor=-sin(fa)*mix(.07,.17,anda.z)*anda.y;
    if(pt==3.||pt==4.){
      float d=pt==3.?-1.:1., f=fa+(pt==3.?3.14159:0.), h=anda.y*mix(.42,.80,anda.z)*sin(f)-.10*anda.z*anda.y, co=.16+.14*anda.y+1.35*anda.z*anda.y+.25*ag+anda.y*.20*(1.+.5*vivo.y)*max(0.,sin(f-.55)); h*=1.+.22*vivo.y; h+=.03*sin(tiempo*1.5+instanceMatrix[3].x*3.);
      h=mix(h,.55,ai); co=mix(co,.7,ai); h=mix(h,.35,pose.y); co=mix(co,.78,pose.y);
      if(pt==4.){ float a=clamp(pose.z,0.,1.), b=clamp(pose.z-1.,0.,1.); h=mix(h,.55,a); co=mix(co,1.85,a); h=mix(h,2.55,b); co=mix(co,.45+.35*sin(tiempo*9.),b); }
      float tel=clamp(1.-abs(vivo.z-.98),0.,1.)*step(vivo.z,1.001), con=clamp(vivo.z-1.,0.,1.);
      if(pt==4.){ h=mix(h,.25,tel); co=mix(co,1.95,tel); }
      if(con>0.){ float g1=sin(tiempo*2.3+sem+(pt==4.?0.:1.9))*.5+.5, g2=sin(tiempo*3.7+sem*1.3)*.5+.5, mano=con*(pt==4.?1.:.62)*smoothstep(-.2,.5,sin(tiempo*.63+sem+(pt==4.?0.:2.1))); h=mix(h,.22+.34*g1,mano); co=mix(co,1.15+.55*g2,mano); }
      h=mix(h,pt==4.?1.5:-.45,vivo.w); co=mix(co,pt==4.?.9:.5,vivo.w);
      float abre=d*(.035+.05*anda.z*anda.y+.03*max(vivo.y,0.)*anda.y+.10*con+.75*vivo.w);
      p=girX(p,1.13*n,co*(1.-smoothstep(1.07,1.19,y))); p=girX(p,1.41*n,h); p=girZ(p,vec2(d*.19,1.40)*n,abre*(1.-pose.y));
    } else {
      float w=smoothstep(1.455,1.53,y); p=girX(p,1.47*n,(-.42*clamp(1.-abs(vivo.z-.98),0.,1.)*step(vivo.z,1.001)+anda.y*.030*cos(fa*2.+.6)+clamp(vivo.z-1.,0.,1.)*.05*sin(tiempo*2.9+sem))*w); p=girY(p,(pose.w-tor+quieto*.16*sin(tiempo*.31+sem*2.1)*step(abs(pose.w),.02))*w); p=girZ(p,vec2(0.,1.47)*n,(vivo.x*.6+clamp(vivo.z-1.,0.,1.)*.05*sin(tiempo*1.7+sem))*w); if(n>.5) p.z-=.0035*sin(tiempo*1.7+instanceMatrix[3].z*5.)*smoothstep(1.05,1.28,y)*step(y,1.42);
    }
    p=girY(p,tor*smoothstep(.95,1.35,y)); p=girX(p,.92*n,-(anda.w+ag*.42)); p=girZ(p,vec2(0.,.95)*n,cad2*(quieto>.5?1.9:-1.3)*smoothstep(.95,1.3,y)); if(n>.5) p.x+=cad2;
  }
  p=girZ(p,vec2(0.),-vivo.x*libre); if(n>.5) p.y-=baja; return p;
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
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, map: color, normalMap: normal, side: THREE.DoubleSide }); if (normal) m.normalScale.set(1, 1);
  m.onBeforeCompile = (h) => {
    vertice(h, true);
    h.vertexShader = h.vertexShader.replace('#include <color_vertex>', `#include <color_vertex>
{ float q=uv1.y<.4?ropa.x:uv1.y>.6?ropa.y:-1.; if(q>=0.){ vec3 t=vec3(floor(q/65536.),floor(mod(q,65536.)/256.),mod(q,256.))/255.; vColor.rgb=pow(t,vec3(2.2))*(.55+.45*smoothstep(0.,.02,dot(vColor.rgb,vec3(.33)))); } }`);
    h.fragmentShader = h.fragmentShader.replace('#include <map_fragment>', color ? 'diffuseColor.rgb*=texture2D(map,vMapUv).rgb*2.;' : ''); if (!color) return;
    vestir(h, false);
  }; m.customProgramCacheKey = () => `persona3${color ? 1 : 0}${normal ? 1 : 0}`; return m;
}

export class Figuras {
  constructor(escena) { this.escena = escena; this.m = []; this.n = []; this._M = new THREE.Matrix4(); this._E = new THREE.Euler(0, 0, 0, 'YXZ'); this._Q = new THREE.Quaternion(); this._P = new THREE.Vector3(); this._S = new THREE.Vector3(1, 1, 1); }
  async cargar(avance) {
    this.vecinos = new Vecinos(this.escena);
    const detalles = this.vecinos.cargar();
    const [color, normal] = await cargarHojas(); let n = 0; const fino = material(color, normal), simple = material(color, null), prof = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }); prof.onBeforeCompile = (h) => vertice(h, false); prof.customProgramCacheKey = () => 'persona-sombra';
    this.m = await Promise.all(Array.from({ length: PRIMERO }, async (_, i) => {
      const g = await glb(`peatones/peaton_${i}.glb`); avance && avance(++n / MODELOS); if (!g) return null; g.scene.updateMatrixWorld(true); const una = (nombre, mat, cap) => {
        const o = g.scene.getObjectByName(nombre); if (!o) return null; const ge = o.geometry.clone().applyMatrix4(o.matrixWorld), im = new THREE.InstancedMesh(ge, mat, cap); im.count = 0; im.frustumCulled = false; im.castShadow = im.receiveShadow = true; im.customDepthMaterial = prof;
        for (const [k, t] of [['anda', 4], ['pose', 4], ['ropa', 2], ['vivo', 4]]) { im[k] = new THREE.InstancedBufferAttribute(new Float32Array(cap * t), t).setUsage(THREE.DynamicDrawUsage); ge.setAttribute(k, im[k]); } im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.escena.add(im); return im; };
      return [una('lod0', fino, CERCA), una('lod1', simple, LEJOS)];
    }));
    await detalles;
    avance?.(1);
    this._paraguas(); this._telefonos(); this.empieza();
  }
  _paraguas() {   // tela de ocho paños, varilla y mango
    const t = new THREE.ConeGeometry(.56, .24, 8, 1, true); t.translate(0, .12, 0); const v = new THREE.CylinderGeometry(.008, .008, .86, 5); v.translate(0, -.24, 0); const pon = (g, c) => { const q = g.toNonIndexed(), n = q.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const s = c || (Math.floor(i / 6) % 2 ? 1 : .8); a.set([s, s, s], i * 3); } q.setAttribute('color', new THREE.BufferAttribute(a, 3)); q.deleteAttribute('uv'); return q; };
    const A = pon(t), B = pon(v, .12), g = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'color']) { const x = new Float32Array(A.attributes[k].array.length + B.attributes[k].array.length); x.set(A.attributes[k].array); x.set(B.attributes[k].array, A.attributes[k].array.length); g.setAttribute(k, new THREE.BufferAttribute(x, 3)); }
    const im = this.par = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), 40); im.setColorAt(0, new THREE.Color(1, 1, 1)); im.count = 0; im.frustumCulled = false; im.castShadow = true; this.escena.add(im);
  }
  _telefonos() {   // caja oscura con la pantalla encendida hacia quien la mira
    const g = new THREE.BoxGeometry(.074, .152, .010), a = new Float32Array(72); for (let i = 0; i < 24; i++) a.set(i >= 16 && i < 20 ? [.50, .68, .95] : [.012, .012, .015], i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3));
    const im = this.tel = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ vertexColors: true }), 24); im.count = 0; im.frustumCulled = false; this.escena.add(im);
  }
  /** Con camara, prepara el descarte de quien queda fuera de cuadro. */
  empieza(C) {
    this.vecinos?.empezar(C);
    if (C) { C.updateMatrixWorld(); (this._F || (this._F = new THREE.Frustum())).setFromProjectionMatrix(this._V = (this._V || new THREE.Matrix4()).multiplyMatrices(C.projectionMatrix, C.matrixWorldInverse)); }
    const d = U.soldir.value; this._R = Math.min(14, 2 + 1.8 * Math.hypot(d.x, d.z) / Math.max(.07, d.y)); this.n = this.m.map(() => [0, 0]); this.np = this.nt = 0;
  }
  /** El radio deja sitio a la sombra: quien esta justo fuera del cuadro todavia la proyecta dentro, y con el sol bajo es larga. */
  seVe(p) { if (!this._F) return false; const B = this._B || (this._B = new THREE.Sphere(new THREE.Vector3(), 4)); B.center.set(p.x, p.y + 1, p.z); B.radius = this._R; return this._F.intersectsSphere(B); }
  /** Pone una persona en este cuadro. p: x y z rumbo k fase amp corre inc agacha sienta brazo cabeza cab ropa ; cerca: con todo el detalle */
  pon(p, cerca) {
    const actor = p.k >= PRIMERO && this.vecinos?.poner(p);
    if (actor) return this._accesorios(p, cerca, actor.mano);
    const k = p.k >= PRIMERO ? 5 : p.k;
    const L = this.m[k]; if (!L) return; let q = cerca && this.n[k][0] < CERCA ? 0 : 1; if (!L[q]) q = 1 - q; const im = L[q], i = this.n[k][q]; if (!im || i >= im.instanceMatrix.count) return; this.n[k][q]++;
    const { _M: M, _E: E, _Q: Q, _P: P, _S: S } = this; E.set(p.cab || 0, -p.rumbo, 0); Q.setFromEuler(E); im.setMatrixAt(i, M.compose(P.set(p.x, p.y + (p.salto || 0) + Math.sin(Math.min(1.5, p.cab || 0)) * .16, p.z), Q, S));
    im.anda.setXYZW(i, p.fase, p.amp || 0, p.corre || 0, p.inc || 0); im.pose.setXYZW(i, p.agacha || 0, p.sienta || 0, p.brazo || 0, p.cabeza || 0); im.ropa.setXY(i, p.ropa ? p.ropa[0] : -1, p.ropa ? p.ropa[1] : -1); im.vivo.setXYZW(i, p.lad || 0, p.soltura ??= p.est === 'jugador' ? .25 : Math.random() * 1.7 - .8, p.gesto || 0, p.suelto || 0);
    this._accesorios(p, cerca);
  }
  _accesorios(p, cerca, mano) {
    const { _M: M, _E: E, _Q: Q, _P: P, _S: S } = this;
    if (p.gesto > .85 && p.gesto <= 1 && cerca && this.nt < 24) { const s = Math.sin(p.rumbo), c = Math.cos(p.rumbo); E.set(-.62, -p.rumbo, 0); this.tel.setMatrixAt(this.nt++, M.compose(mano ? P.set(mano.x, mano.y+.04, mano.z) : P.set(p.x + s * .37 + c * .20, p.y + 1.36, p.z - c * .37 + s * .20), Q.setFromEuler(E), S)); }
    if (p.abre && p.brazo > .4 && this.np < 40) { const s = Math.sin(p.rumbo), c = Math.cos(p.rumbo), a = .30, l = .17; E.set(-.12, -p.rumbo, 0); this.par.setMatrixAt(this.np, M.compose(mano ? P.set(mano.x+s*.07, mano.y+.63, mano.z-c*.07) : P.set(p.x + s * a + c * l, p.y + 1.86, p.z - c * a + s * l), Q.setFromEuler(E), S)); this.par.setColorAt(this.np++, this._C || (this._C = new THREE.Color())); this.par.instanceColor.setXYZ(this.np - 1, (p.paraguas >> 16 & 255) / 255, (p.paraguas >> 8 & 255) / 255, (p.paraguas & 255) / 255); }
  }
  termina() {
    this.vecinos?.terminar();
    if (this.tel) { this.tel.count = this.nt; if (this.nt) this.tel.instanceMatrix.needsUpdate = true; } this.m.forEach((L, k) => L && L.forEach((im, q) => { if (!im) return; im.count = this.n[k][q]; if (im.count) for (const a of [im.instanceMatrix, im.anda, im.pose, im.ropa, im.vivo]) a.needsUpdate = true; })); if (this.par) { this.par.count = this.np; if (this.np) this.par.instanceMatrix.needsUpdate = this.par.instanceColor.needsUpdate = true; } }
}
/** Lleva la postura de caminar o correr segun la velocidad. Lo usan los peatones y el jugador. */
export function andares(p, dt, v = p.v, sentido = 1) {
  const r = Math.max(0, Math.min(1, (v - 2.7) / 2.4)), k = Math.min(1, dt * 9); p.corre = (p.corre || 0) + (r - (p.corre || 0)) * k; p.amp = (p.amp || 0) + (Math.min(1, v / .9) - (p.amp || 0)) * k; p.fase += sentido * v * dt * (4.1 - 1.6 * p.corre);
  const q = dt > 0 ? 1 / dt : 0, ac = Math.max(-9, Math.min(9, (v - (p.va ?? v)) * q)) * sentido, gi = p.ra === undefined ? 0 : Math.max(-6, Math.min(6, Math.atan2(Math.sin(p.rumbo - p.ra), Math.cos(p.rumbo - p.ra)) * q)); if (dt > 0) { p.va = v; p.ra = p.rumbo; }   // se echa adelante al arrancar, atras al frenar y hacia dentro en las curvas
  p.inc = (p.inc || 0) + (.03 * p.amp + .16 * p.corre * p.amp + ac * .016 - (p.inc || 0)) * k; p.lad = (p.lad || 0) + (Math.max(-.2, Math.min(.2, gi * v * .013)) - (p.lad || 0)) * Math.min(1, dt * 6);
}
