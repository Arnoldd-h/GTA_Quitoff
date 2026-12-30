// Calle La Ronda, modelada casa por casa: las fachadas y la calzada son una malla con la sombra ambiental y la luz de los faroles
// horneadas en un mapa; balcones, puertas, macetas y demas piezas repetidas van como copias, con dos niveles de detalle.
import * as THREE from 'three';
import { binario, json } from './datos.js';
import { U } from './ciudad.js';
import { FINO, BRILLO, FAROLES, margenPared } from './superficie.js';
import { ENTORNO } from './acabado.js';
import { arregloRonda } from './texturas.js';
import { subeParte } from './objetos.js';
import { vestirPieza, HABITACION, OFICIO } from './carpinteriaRonda.js';

const CERCA = 95;   // hasta donde se ven las casas completas, con sus piezas
// metros por repeticion de cada textura: cal, champeado, andesita, sillar, mamposteria, madera, teja, adoquin, losa, ladrillo, ladrillo de pared, rotulos y laja
const ESCALA = [3, 1.2, 1.6, 2.4, 2.4, 1.2, 2.4, 2.4, 2.4, 1.2, 2, 1, 2.4];

const VERT_PAR = `attribute vec4 pw, nq, tin; attribute vec2 uvr, uvl; flat varying float vK; varying vec2 vU, vL; varying vec3 vC, vP, vNw; varying float vAo, vAlt, vNo; flat varying float vSem;
#ifdef USE_INSTANCING
attribute vec4 dato; attribute vec2 dato2;   // color y sombra del sitio; luz de los faroles y semilla
#endif
vec3 aLin(vec3 c){ return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c)); }`;
const VERT = `{ float q=floor(tin.a*255.+.5), t=step(63.5,q); vK=q-64.*t; vU=uvr/1024.; vL=uvl; vC=aLin(tin.rgb); vSem=0.; float lm=step(1e-5,uvl.x+uvl.y), w=pw.w/32767.; vNo=max(nq.w,0.)*(1.-lm); vAo=mix(w,1.,lm); vAlt=mix(9.,w*16.,lm); mat4 mm=modelMatrix; vec3 no=normal;
#ifdef USE_INSTANCING
vC*=mix(vec3(1.),aLin(dato.rgb),t); vAo=w*dato.a; vNo=dato2.x; vSem=dato2.y; mm=modelMatrix*instanceMatrix;
if(vK==19.) no=normalize(no+vec3(0.,.9,0.));   // las hojas toman algo de luz de arriba
#endif
vP=(mm*vec4(transformed,1.)).xyz; vNw=mat3(mm)*no; }`;
const FRAG_PAR = FINO + FAROLES + ENTORNO + `uniform highp sampler2DArray ronC, ronN; uniform sampler2D luzR; uniform float noche, tiempo, precipitacion, calidadFx; flat varying float vK; varying vec2 vU, vL; varying vec3 vC, vP, vNw; varying float vAo, vAlt, vNo; flat varying float vSem;
const float ESC[13]=float[13](${ESCALA.map((v) => v.toFixed(2)).join(',')}); int K; vec3 nW, tW, bW; vec2 nT; float luN, charco, dcR;
${HABITACION}`;
// Las lecturas dentro de un "if" llevan sus derivadas hechas fuera; si no, el compilador hace siempre los dos lados.
const FRAG_MAPA = `K=int(vK+.5); nW=normalize(vNw); if(!gl_FrontFacing) nW=-nW; dcR=length(vP-cameraPosition); vec2 gx=dFdx(vU), gy=dFdy(vU); vec3 q0=dFdx(vP), q1=dFdy(vP), a1=cross(q1,nW), a0=cross(nW,q0); tW=a1*gx.x+a0*gy.x; bW=a1*gx.y+a0*gy.y; { float m=max(dot(tW,tW),dot(bW,bW)); float e=m>0.?inversesqrt(m):0.; tW*=e; bW*=e; }
nT=vec2(0.); luN=vNo*vNo; ocl=vAo; vec3 base=vC; charco=0.; bool pared=abs(nW.y)<.6, piso=nW.y>.9;
#ifndef PIEZA
if(vL.x+vL.y>1e-5){ vec2 l=texture2D(luzR,vL).rg; ocl=l.r; luN=l.g*l.g; }
#endif
ocl=(.74+.72*ocl)*(.50+.50*smoothstep(0.,.30,ocl));   // en una calle encalada la luz rebota mucho
if(K<13){ vec4 tx=textureGrad(ronC,vec3(vU,vK),gx,gy); base*=tx.rgb; rugo=tx.a; if(dcR<85.) nT=textureGrad(ronN,vec3(vU,vK),gx,gy).xy*2.-1.; if(K!=11) granoEn(vU*ESC[K],gx*ESC[K],gy*ESC[K],dcR,K==5?.45:K==0?.75:.9); }
else rugo=K==16?.095:K==21?.2:K==18?mix(.44,.23,mojado):.8;
if(K==5 && dcR<30. && fino>.5){
  // Las UV de la carpintería siguen el largo de la tabla.
  const vec2 veta=vec2(2.6,.24);
  float fibra=textureGrad(ruido,vU*veta,gx*veta,gy*veta).g-.5;
  float efecto=fibra*(1.-smoothstep(11.,30.,dcR));
  base*=vec3(1.,.993,.976)+efecto*vec3(.21,.29,.34);
  rugo=clamp(rugo-.18*efecto,.32,.78);
  nT.x+=.056*efecto;
}
#ifdef PIEZA
if(K<13&&K!=11){ base*=.90+.20*textureLod(ruido,vec2(vP.x+vP.z,vP.y)*.21,2.).y; base*=1.+mic.z*.28+mic.w*.14; }
if(mojado>.01&&(K<16||K==23)){ base*=1.-.30*mojado; rugo=mix(rugo,.24,mojado*.4); }
#else
vec2 um=pared?vec2(dot(vP,normalize(vec3(nW.z,0.,-nW.x)+vec3(1e-5,0.,0.))),vP.y):vP.xz, ux=pared?vec2(dot(q0,normalize(vec3(nW.z,0.,-nW.x)+vec3(1e-5,0.,0.))),q0.y):q0.xz, uy=pared?vec2(dot(q1,normalize(vec3(nW.z,0.,-nW.x)+vec3(1e-5,0.,0.))),q1.y):q1.xz;
if(pared && (K==0 || K==1 || K==3 || K==10)){
  vec4 cal=enlucido(ruido,um,ux,uy,dcR,mojado,fino*(K==1?1.:.76));
  base*=1.+cal.z;
  nT+=cal.xy;
  rugo-=cal.w*(.065+.23*mojado);
}
if(K<13&&K!=5&&K!=11||K==23){ vec4 g1=textureGrad(ruido,um/17.,ux/17.,uy/17.), g3=textureGrad(ruido,um*.9,ux*.9,uy*.9); base*=(.90+.20*g1.y)*(.94+.12*g3.y)*(1.+mic.z*.28+mic.w*.14);
  if(pared){ const vec2 e2=vec2(.45,.045); vec4 g2=textureGrad(ruido,um*e2+.3,ux*e2,uy*e2); float ch=smoothstep(.52,.74,g2.y)*smoothstep(.36,.60,g1.x)*(1.-smoothstep(.75,1.15,ocl)*.6), zo=1.-smoothstep(0.,1.15,vAlt+(g3.x-.5)*1.1); base*=mix(vec3(1.),vec3(.60,.55,.48),clamp(.34*ch+.50*zo,0.,.7)*(K==0||K==1||K==10?1.:.5)); } }
if(mojado>.01){ if(piso&&K>=2&&K<=9){ vec4 r2=textureLod(ruido,vP.xz/31.+.37,0.); charco=smoothstep(0.,.088,r2.x*.6+r2.w*.4-mix(.85,.48,mojado))*mojado*(1.-smoothstep(60.,110.,dcR)); nT*=1.-.9*charco; } float mo=mojado*(piso?1.:pared?.35*(1.-smoothstep(1.,5.,vAlt)):.8); base*=1.-.38*mo; rugo=mix(rugo,.24,max(mo*.55,charco)); }
#endif
${OFICIO}
rugo=clamp(rugo-mic.z*.1,.06,1.); diffuseColor.rgb=base;`;
const FRAG_NORMAL = `{ float lej=1.-smoothstep(45.,85.,dcR); vec2 t=nT*lej*(K==7||K==4?1.:.9)+mic.xy*.30*(1.-charco); if(calidadFx>.5 && charco>.01) t+=ondaLluvia(vP.xz,tiempo,precipitacion,dcR)*charco; vec3 n2=normalize(tW*t.x+bW*t.y+nW*sqrt(max(.12,1.-dot(t,t)))); normal=normalize((viewMatrix*vec4(n2,0.)).xyz); }`;
const FRAG_EMITE = `{ if(noche>.01){ totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.66,.33)*luN*2.38*noche*(1.+mojado*.42);
  if(K==22) totalEmissiveRadiance+=vec3(1.,.56,.24)*.045*noche; }
#ifdef PIEZA
if(K>=24 && K<=27) {
  vec2 foco=vec2(abs(vU.x)-.38,vU.y-1.94);
  float cono=.52+.75*exp(-4.*dot(foco,foco));
  if(K==25) {
    float luz=max(0.,dot(nW,normalize(vec3(.24,.87,.42))));
    cono*=.21+.86*luz;
  }
  totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.71,.42)*(.45+.83*noche)*cono;
}
#endif
if(K==17) totalEmissiveRadiance+=vec3(1.,.74,.40)*(.10+2.2*noche); }`;
const FRAG_FIN = `{ vec3 vd=normalize(vP-cameraPosition), nn=normalize((vec4(normal,0.)*viewMatrix).xyz);
float nv=clamp(dot(-vd,nn),0.,1.);
#ifdef PIEZA
vec2 pixelR=abs(dFdx(vL))+abs(dFdy(vL));
if(K==25 && dcR<32.){
  // Reflejo de las dos lámparas del expositor sobre el esmalte.
  float bandaL=dot(-vd,nn);
  float angulo=vL.x*6.2831853;
  float reflejo=sin(angulo)*.84+cos(angulo)*.54;
  float lampara=pow(clamp(reflejo,0.,1.),36.)*exp(-43.*pow(abs(vL.y-.65),2.));
  float rasante=pow(1.-clamp(bandaL,0.,1.),3.);
  outgoingLight=outgoingLight*(.54+.48*nv)+vec3(1.,.81,.57)*(.57*lampara+.085*rasante)*(.4+.6*noche);
}
if(K==16 || K==28) outgoingLight=cuartoRonda(vd,nn,pixelR)*mix(.68,1.,min(1.,ocl));
#endif
if(K==16){
  float F=.14+.76*pow(1.-nv,4.);
  outgoingLight=mix(outgoingLight,reflejoVidrio(vP,nn,vd,dcR)*mix(.35,1.,ocl),F);
} else if(K==18||K==21){
  float F=K==21?.06+.55*pow(1.-nv,4.):.14+.45*pow(1.-nv,4.);
  // Latón pulido y hierro oscuro se separan por el tinte original de la pieza.
  vec3 tinte=K==18?mix(vec3(.45,.47,.49),vec3(1.,.7,.31),smoothstep(.02,.25,vC.r-vC.b)):vec3(1.);
  vec3 reflejo=entorno(reflect(vd,nn),vP)*tinte*mix(.35,1.,ocl);
  outgoingLight=mix(outgoingLight,reflejo,F*(1.-.32*rugo));
} else if(charco>0.||mojado>.01&&K<13&&nW.y>.6){
  float F=mix(mojado*.34,1.,charco)*(.045+.86*pow(1.-nv,4.5));
  outgoingLight=mix(outgoingLight,entorno(reflect(vd,nn),vP)*mix(.35,1.,ocl),clamp(F,0.,.92));
}
if(K==19) outgoingLight+=diffuseColor.rgb*colorSol*max(0.,dot(-nn,soldir))*.30*ocl;
#ifndef PIEZA
if(calidadFx>.5 && nW.y>.85 && noche>.02 && mojado>.06 && K>=2 && K<=9 && K!=5 && K!=6)
  outgoingLight+=brilloFaroles(vP,normalize(mix(nW,nn,.43)),-vd,mix(.58*mojado,1.,charco),noche,rugo);
#endif
${BRILLO('nn', 'vd', '(K<16||K==21||K==18||K==16)?.9:0.')} }`;

function parchar(m, uni, clave) {
  m.onBeforeCompile = (s) => {
    for (const q of ['horizonte', 'cenit', 'soldir', 'colorSol', 'ruido', 'mojado', 'noche', 'focosCercanos', 'tiempo', 'precipitacion', 'calidadFx', 'supe', 'micro', 'fino']) s.uniforms[q] = U[q]; Object.assign(s.uniforms, uni); margenPared(s);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + VERT_PAR).replace('#include <project_vertex>', '#include <project_vertex>\n' + VERT);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + FRAG_PAR).replace('#include <map_fragment>', FRAG_MAPA).replace('#include <normal_fragment_maps>', FRAG_NORMAL).replace('#include <emissivemap_fragment>', FRAG_EMITE)
      .replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse*=ocl; reflectedLight.directDiffuse*=mix(1.,ocl,.18);').replace('#include <opaque_fragment>', FRAG_FIN + `
      #include <opaque_fragment>
      #ifndef PIEZA
        if(calidadFx>1.5 && nW.y>.85 && K>=2 && K<=9 && K!=5 && K!=6)
          gl_FragColor.a=1.-mix(.44*mojado,.96,charco)*clamp(1.15-rugo*.46,.36,1.);
      #endif
      `);
  };
  m.customProgramCacheKey = () => 'ronda' + clave; return m;
}
function geometria(a, i) {
  const g = new THREE.BufferGeometry(), p = new THREE.BufferAttribute(a.p, 4); g.setAttribute('position', p); g.setAttribute('pw', p); const n = new THREE.BufferAttribute(a.n, 4, true); g.setAttribute('normal', n); g.setAttribute('nq', n); g.setAttribute('uvr', new THREE.BufferAttribute(a.u, 2)); g.setAttribute('tin', new THREE.BufferAttribute(a.c, 4, true)); g.setAttribute('uvl', new THREE.BufferAttribute(a.l || new Uint16Array(a.p.length / 2), 2, true)); g.setIndex(new THREE.BufferAttribute(i, 1)); return g;
}

/** Mismo contrato para el juego y la comprobación previa a compilar. */
export function validarIndice(d) {
  const lista = (a, n = 1) => Array.isArray(a) && a.length >= n;
  if (d?.version !== 2 || !lista(d.eje, 2) || !lista(d.bordes, 2) || !lista(d.perfil, 2) ||
      !lista(d.calles) || !d.calles.every(([a, b, p]) => a < b && lista(p, 3)) ||
      !lista(d.tramos) || !d.tramos.every(t => /^[1-9]\d*$/.test(t.k) && t.radio > 0 && Number.isFinite(t.x + t.z)) ||
      new Set(d.tramos.map(t => t.k)).size !== d.tramos.length ||
      !lista(d.casas) || !lista(d.faroles) || d.medias?.length !== ESCALA.length)
    throw new Error('Índice de La Ronda incompleto o antiguo. Ejecuta npm run ronda:empaquetar.');
}

/** Perfil propio de la calle: llana de lado a lado, a diferencia del relieve de 8 m, y con empalme suave en las puntas de cada cuadra. */
export class Calle {
  constructor(d) {
    Object.assign(this, { eje: d.eje, s0: d.s0, B: d.bordes, cuadras: d.calles, P: d.perfil }); this.ac = [0]; for (let i = 1; i < d.eje.length; i++) this.ac.push(this.ac[i - 1] + Math.hypot(d.eje[i][0] - d.eje[i - 1][0], d.eje[i][1] - d.eje[i - 1][1]));
    const c = d.calles.flatMap((q) => q[2]), X = c.map((p) => p[0]), Z = c.map((p) => p[1]); this.x0 = Math.min(...X) - 1; this.x1 = Math.max(...X) + 1; this.z0 = Math.min(...Z) - 1; this.z1 = Math.max(...Z) + 1; this.paso = d.perfil[1][0] - d.perfil[0][0];
  }
  /** Posición a lo largo de la calle. Suaviza los cambios de dirección para los peatones. */
  punto(s, lateral = 0) {
    const l = s + this.s0;
    let i = 0;
    while (i < this.ac.length - 2 && this.ac[i+1] < l) i++;
    const [x,z] = this.eje[i], [x1,z1] = this.eje[i+1];
    const longitud = this.ac[i+1] - this.ac[i];
    const dx = (x1-x)/longitud, dz = (z1-z)/longitud;
    const px = x + dx*(l-this.ac[i]), pz = z + dz*(l-this.ac[i]);
    if (!lateral) return { x:px, z:pz };
    const a = this.punto(s-1), b = this.punto(s+1);
    const escala = lateral / Math.hypot(b.x-a.x,b.z-a.z);
    return { x:px-(b.z-a.z)*escala, z:pz+(b.x-a.x)*escala };
  }
  /** Altura en (x, z); y es la del relieve, que manda fuera de la calle y en los empalmes. */
  altura(x, z, y) {
    const E = this.eje; let m = 1e9, s = 0, t = 0; for (let i = 0; i < E.length - 1; i++) { const ax = E[i][0], az = E[i][1], dx = E[i + 1][0] - ax, dz = E[i + 1][1] - az, L = Math.hypot(dx, dz), u = Math.min(1, Math.max(0, ((x - ax) * dx + (z - az) * dz) / (L * L))), ex = x - ax - dx * u, ez = z - az - dz * u, d = ex * ex + ez * ez; if (d < m) { m = d; s = this.ac[i] + u * L - this.s0; t = (ez * dx - ex * dz) / L; } }
    if (m > 90) return y; const c = this.cuadras.find((q) => s > q[0] && s < q[1]); if (!c) return y; const [a, b] = c, B = this.B, k = Math.min(B.length - 2, Math.max(0, Math.floor((s - B[0][0]) / (B[1][0] - B[0][0])))), f = Math.min(1, Math.max(0, (s - B[k][0]) / (B[k + 1][0] - B[k][0]))), tn = B[k][1] + (B[k + 1][1] - B[k][1]) * f, ts = B[k][2] + (B[k + 1][2] - B[k][2]) * f; if (t > tn + .4 || t < ts - .4) return y;
    const P = this.P, j = Math.min(P.length - 2, Math.max(0, Math.floor((s - P[0][0]) / this.paso))), h = P[j][1] + (P[j + 1][1] - P[j][1]) * (s - P[j][0]) / this.paso, sm = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); }, w = sm((s - a) / 4.5) * (1 - sm((s - b + 4.5) / 4.5)); return h * w + (y + .15) * (1 - w);
  }
}

export class Ronda {
  constructor(escena, suelo, obj) { Object.assign(this, { escena, suelo, obj }); this.G = new THREE.Group(); this.G.name = 'ronda'; escena.add(this.G); this.uni = { ronC: { value: null }, ronN: { value: null } }; this.T = []; this._v = new THREE.Vector3(1e9, 0, 0); this._q = new THREE.Quaternion(); }
  /** Lo que hace falta desde el principio: perfil, muros para chocar, luz de los faroles y la version lejana. */
  async cargar(R, calidad, aniso) {
    const d = await json('ronda/indice.json');
    validarIndice(d);
    Object.assign(this, { R, calidad, aniso }); this.suelo.calle = new Calle(d); this.medias = d.medias;
    d.casas.forEach((c, i) => this.suelo._ponPoligono(new Float32Array(c.p), -40, c.alto, 'ronda_' + i, [])); this.obj.luces = (this.obj.luces || []).concat(d.faroles.map(([x, y, z, r, i]) => ({ x, y, z, r, i, h: r > 9 ? 5 : 3 }))); this.obj.sucio = true;
    const m = arregloRonda.medio(d.medias); this.uni.ronC.value = m.c; this.uni.ronN.value = m.n; const negro = new THREE.DataTexture(new Uint8Array([255, 0, 0, 255]), 1, 1); negro.needsUpdate = true; this.matL = parchar(new THREE.MeshLambertMaterial({ name: 'ronda' }), { ...this.uni, luzR: { value: negro } }, 'c');
    this.T = await Promise.all(d.tramos.map(async (t) => {
      const l = await binario(`ronda/lejos${t.k}.bin`);
      if (!l) throw new Error('Falta la geometría lejana de La Ronda, tramo ' + t.k);
      const lejos = this._malla(l, this.matL);
      lejos.name = 'ronda_lejos' + t.k;
      lejos.castShadow = true;
      return { ...t, estado: 0, lejos };
    }));
    this.d = d;
  }
  _malla(a, m) { const g = geometria(a, a.i), e = a.extra, o = new THREE.Mesh(g, m); o.scale.setScalar(e.paso); o.position.set(...e.centro); g.computeBoundingSphere(); o.receiveShadow = true; o.renderOrder = -2; o.updateMatrixWorld(true); o.matrixAutoUpdate = false; this.G.add(o); return o; }
  /** Casas y texturas de un tramo: se piden al acercarse. La biblioteca de piezas y las texturas son las mismas para todos. */
  async _traer(T) {
    T.estado = 1; if (!this._comun) this._comun = Promise.all([binario('ronda/piezas.bin'), arregloRonda(this.R, this.calidad, this.aniso)]).then(([p, x]) => { if (x) { this.uni.ronC.value = x.c; this.uni.ronN.value = x.n; } return p; });
    const [t, p] = await Promise.all([binario(`ronda/tramo${T.k}.bin`), this._comun]);
    if (!t || !p) throw new Error('Faltan mallas del tramo ' + T.k);
    T.mat = parchar(new THREE.MeshLambertMaterial({ name: 'ronda' }), { ...this.uni, luzR: { value: arregloRonda.luz(this.R, t.luz, t.plano, t.extra.lado) } }, 'c'); T.casas = this._malla(t, T.mat); T.casas.name = 'ronda_casas' + T.k; T.casas.castShadow = true; T.casas.visible = false; this._copias(T, t, p); T.estado = 2; this._v.set(1e9, 0, 0);
  }
  /** Una malla de copias por pieza y nivel de detalle. (BatchedMesh lo haria con una sola, pero en Windows cada copia acaba siendo una llamada.) */
  _copias(T, t, p) {
    if (!this.piezas) { this.piezas = new THREE.Group(); this.piezas.name = 'ronda_piezas'; this.G.add(this.piezas); this.co = new Map(); this.matP = parchar(new THREE.MeshLambertMaterial({ name: 'ronda_piezas' }), this.uni, 'p'); this.matP.defines = { PIEZA: 1 }; }
    const L = p.extra.piezas, n = t.ip.length, M = new THREE.Matrix4(), S = new THREE.Matrix4().makeScale(p.extra.paso, p.extra.paso, p.extra.paso), [cx, cy, cz] = t.extra.centro, nuevas = new Set(); T.copias = [];
    for (let i = 0; i < n; i++) {
      const k = t.ip[i], q = L[k][9], o = i * 12, a = t.im; M.set(a[o], a[o + 1], a[o + 2], a[o + 3] + cx, a[o + 4], a[o + 5], a[o + 6], a[o + 7] + cy, a[o + 8], a[o + 9], a[o + 10], a[o + 11] + cz, 0, 0, 0, 1); const c = new THREE.Vector3(q[0], q[1], q[2]).applyMatrix4(M); M.multiply(S);
      if (!this.co.has(k)) this.co.set(k, { l: [], im: null }); const g = this.co.get(k); nuevas.add(k); g.l.push({ T, m: M.toArray(), d: [...t.ik.subarray(i * 4, i * 4 + 4)], e: [t.ino[i], Math.floor(Math.abs(Math.sin(c.x * 12.9898 + c.z * 78.233 + c.y * 3.1) * 43758.5453) % 1 * 255)], x: c.x, y: c.y, z: c.z, r: q[3] });
    }
    for (const k of nuevas) {      // Reservar las copias de los seis tramos en la primera aparición de cada pieza.
      const g = this.co.get(k), q = L[k];
      if (g.im) continue;
      const N = p.extra.cupos[k];
      g.im = [0, 1].map((l) => {
        const v0 = q[1 + l * 4], nv = q[2 + l * 4], i0 = q[3 + l * 4], ni = q[4 + l * 4], ix = nv < 65536 ? new Uint16Array(ni) : new Uint32Array(ni); for (let j = 0; j < ni; j++) ix[j] = p.i[i0 + j] - v0; const ge = geometria({ p: p.p.slice(v0 * 4, (v0 + nv) * 4), n: p.n.slice(v0 * 4, (v0 + nv) * 4), u: p.u.slice(v0 * 2, (v0 + nv) * 2), c: p.c.slice(v0 * 4, (v0 + nv) * 4) }, ix);
        vestirPieza(ge,q[0],l,p.extra.paso);
        ge.setAttribute('dato', new THREE.InstancedBufferAttribute(new Uint8Array(N * 4), 4, true).setUsage(THREE.DynamicDrawUsage)); ge.setAttribute('dato2', new THREE.InstancedBufferAttribute(new Uint8Array(N * 2), 2, true).setUsage(THREE.DynamicDrawUsage)); const im = new THREE.InstancedMesh(ge, this.matP, N); im.name = q[0] + l; im.count = 0; im.visible = false; im.frustumCulled = false; im.castShadow = l === 0; im.receiveShadow = true; im.renderOrder = -2; im.matrixAutoUpdate = false; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.piezas.add(im); return im;
      });
    }
  }
  /** Reparte las copias entre el detalle de cerca y el de lejos y deja fuera lo que no entra en el cuadro (con margen, por su sombra). */
  _reparte(C) {
    const p = C.position, F = this._F || (this._F = new THREE.Frustum()), V = this._V || (this._V = new THREE.Matrix4()), B = this._B || (this._B = new THREE.Sphere()); C.updateMatrixWorld(); F.setFromProjectionMatrix(V.multiplyMatrices(C.projectionMatrix, C.matrixWorldInverse));
    for (const g of this.co.values()) {
      const n = [0, 0]; for (const c of g.l) {
        if (!c.T.cerca) continue; const e = Math.hypot(c.x - p.x, c.y - p.y, c.z - p.z); if (e > 25 + c.r * 70) continue; B.center.set(c.x, c.y, c.z); B.radius = c.r + 1.6 + e * .04; if (!F.intersectsSphere(B)) continue;
        const l = e < 10 + c.r * 14 ? 0 : 1, im = g.im[l], i = n[l]++; im.instanceMatrix.array.set(c.m, i * 16); im.geometry.attributes.dato.array.set(c.d, i * 4); im.geometry.attributes.dato2.array.set(c.e, i * 2);
      }
      for (const l of [0, 1]) { const im = g.im[l]; im.count = n[l]; im.visible = n[l] > 0; if (n[l]) for (const a of [im.instanceMatrix, im.geometry.attributes.dato, im.geometry.attributes.dato2]) subeParte(a, n[l]); }
    }
  }
  actualizar(C) {
    if (!this.d) return;
    const p = C.position;
    let cambia = false, hay = false, siguiente = null, minimo = 330;
    for (const T of this.T) {
      const d = Math.max(0, Math.hypot(p.x - T.x, p.z - T.z) - T.radio * .8);
      if (T.estado === 0 && d < minimo) { siguiente = T; minimo = d; }
      if (T.estado !== 2) continue;
      const cerca = Math.hypot(d, Math.max(0, p.y - 45)) < CERCA + (T.cerca ? 6 : 0); if (cerca !== T.cerca) { T.cerca = cerca; cambia = true; } T.casas.visible = cerca; T.lejos.visible = !cerca; hay ||= cerca;
    }
    if (siguiente && !this.T.some(t => t.estado === 1)) {
      this._traer(siguiente).catch(error => {
        siguiente.estado = -1;
        console.warn('La Ronda conserva la malla lejana del tramo ' + siguiente.k, error);
      });
    }
    if (!this.piezas) return; this.piezas.visible = hay; if (!cambia && (!hay || this._v.distanceToSquared(p) < .5 && Math.abs(this._q.dot(C.quaternion)) > .99995 && this._f === C.fov)) return; this._v.copy(p); this._q.copy(C.quaternion); this._f = C.fov; this._reparte(C);
  }
}
