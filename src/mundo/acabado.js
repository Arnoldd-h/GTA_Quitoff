// Acabado de lo que se mueve o se instancia: autos y mobiliario.
// Reflejo barato del entorno (cielo con nubes, silueta de casas y calle), polvo en la parte baja y desgaste.
import * as THREE from 'three';
import { U, LUZ } from './ciudad.js';
import { FINO, OCLUIR, BRILLO, margenPared } from './superficie.js';

export const ENTORNO = `uniform sampler2D ruido; uniform vec3 horizonte, cenit, soldir, colorSol; uniform float mojado;
vec3 entorno(vec3 r, vec3 p){
  vec3 hd=mix(horizonte,vec3(dot(horizonte,vec3(.33))),.24), cd=mix(cenit,vec3(dot(cenit,vec3(.33))),.22)*.8;
  vec4 s=textureLod(ruido,normalize(r.xz+vec2(1e-4))*.17+p.xz/230.,0.); float nb=textureLod(ruido,r.xz/(abs(r.y)+.35)*.13+.4,1.).x;
  float alto=.05+.36*smoothstep(.40,.62,s.x); vec3 cielo=mix(hd,cd,smoothstep(.02,.65,r.y)); cielo=mix(cielo,hd*1.12,.55*smoothstep(.52,.70,nb)*smoothstep(.1,.4,r.y));
  vec3 casas=hd*mix(vec3(.17,.17,.18),vec3(.52,.47,.41),smoothstep(.38,.62,s.y))*(.7+1.1*max(r.y,0.)), calle=hd*.15;
  return mix(calle,mix(casas,cielo,smoothstep(alto-.035,alto+.035,r.y)),smoothstep(-.12,.0,r.y)); }

// Una lectura por panel. La lluvia deforma el reflejo de la calle a lo largo del cristal.
vec3 reflejoVidrio(vec3 p, vec3 n, vec3 vista, float distancia){
  vec2 u=vec2(dot(p.xz,normalize(vec2(n.z,-n.x)+vec2(.0001))),p.y);
  float proximidad=1.-smoothstep(7.,44.,distancia);
  vec2 distorsion=textureLod(ruido,u*vec2(1.62,.19),mix(3.,.7,proximidad)).rg-.5;
  float agua=proximidad*mojado;
  vec3 r=reflect(vista,n);
  r.y+=distorsion.y*(.018+.042*agua);
  r.xz+=vec2(n.z,-n.x)*distorsion.x*(.018+.092*agua);
  return entorno(normalize(r),p);
}`;

/** Material de una pieza de vehiculo. rueda: la pieza gira, asi que su altura propia no dice donde esta el suelo. */
const TIPO = {        // f0 reflejo de frente, fg reflejo rasante, suc polvo
  vidrio: { f0: .10, fg: .85, e: 3.2, suc: .10 }, pintura: { f0: .115, fg: .84, e: 3.4, suc: .30 }, metal: { f0: .34, fg: .5, e: 3, suc: .25 },
  plastico: { f0: .02, fg: .22, e: 4, suc: .5 }, faro: { f0: .10, fg: .6, e: 3, suc: .1 }, cola: { f0: .06, fg: .5, e: 3, suc: .15 }, mate: { f0: 0, fg: 0, e: 1, suc: .45 },
};
export function acabadoAuto(r, N, { rueda = false } = {}) {
  const k = N === 'vidrio' ? 'vidrio' : /^(pintura|franja|lod)/.test(N) ? 'pintura' : N === 'metal' ? 'metal' : N === 'plastico' || N === 'rotulos' || N === 'luz_ambar' ? 'plastico' : N === 'luz_delantera' ? 'faro' : N === 'luz_trasera' ? 'cola' : 'mate', t = TIPO[k], f = (v) => v.toFixed(3);
  r.onBeforeCompile = (h) => {
    for (const q of ['horizonte', 'cenit', 'soldir', 'colorSol', 'noche', 'luzM', 'luzO', 'ruido', 'mojado']) h.uniforms[q] = U[q];
    h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vPw, vLo;').replace('#include <project_vertex>', '#include <project_vertex>\n{ vec4 q=vec4(transformed,1.); vLo=transformed;\n#ifdef USE_INSTANCING\nq=instanceMatrix*q;\n#endif\nvPw=(modelMatrix*q).xyz; }');
    h.fragmentShader = h.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vPw, vLo; uniform float noche; ${LUZ}\n${ENTORNO}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      vec4 rs=texture(ruido,vec2(vLo.z+vLo.x*.7,vLo.y*1.3)*.21+.13); vec4 rf=texture(ruido,vec2(vLo.z-vLo.x,vLo.y)*1.7);
      float suc=${rueda ? '(.35+.65*rs.x)' : '(1.-smoothstep(.16,.78,vLo.y+(rs.x-.5)*.8))*(.5+.5*rf.y)'}*${f(t.suc)}*(1.-.7*mojado);
      ${k === 'faro' ? 'float qf=abs(fract(vLo.x*10.)-.5)*2.; diffuseColor.rgb*=mix(vec3(.20,.21,.23),vec3(1.),smoothstep(.2,.8,qf)*.75+.25*smoothstep(.45,.55,fract(vLo.y*26.)));' : k === 'cola' ? 'vec2 qc=abs(fract(vLo.xy*vec2(24.,30.))-.5)*2.; diffuseColor.rgb*=.55+.55*(1.-smoothstep(.5,1.35,qc.x+qc.y))+.25*step(.5,fract(vLo.y*7.5));' : ''}
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.25,.215,.17),suc);`)
      .replace('#include <opaque_fragment>', `{ vec3 vd=normalize(vPw-cameraPosition), n=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 la=noche>.01?farolas(vPw,n)*noche:vec3(0.); outgoingLight+=diffuseColor.rgb*la*1.3;
      ${rueda ? '' : 'outgoingLight*=mix(.42,1.,smoothstep(.10,.60,vLo.y+max(n.y,0.)*.5));'}
      ${t.f0 ? `float nv=max(dot(-vd,n),0.); ${k === 'pintura' ? 'outgoingLight*=mix(.52,1.16,smoothstep(.05,.85,nv)); { float dl=distance(vPw,cameraPosition); if(dl<16.) outgoingLight*=1.+(texture(ruido,(vLo.xz+vLo.y*vec2(.71,1.37))*41.).x-.5)*.55*nv*nv*(1.-smoothstep(7.,16.,dl)); }' : ''} vec3 r=reflect(vd,n); float F=(${f(t.f0)}+${f(t.fg)}*pow(1.-nv,${f(t.e)}))*(1.-suc*1.2); vec3 en=entorno(r,vPw)+la*.3; ${k === 'metal' ? 'en*=mix(vec3(1.),diffuseColor.rgb*1.2,.6);' : ''} float so=max(dot(r,soldir),0.); outgoingLight=mix(outgoingLight,en,min(F,.9))+colorSol*(${k === 'pintura' || k === 'vidrio' ? 'pow(so,900.)*5.5+pow(so,70.)*.20' : 'pow(so,420.)*2.2+pow(so,36.)*.10'})*(1.-suc)${k === 'plastico' ? '*.25' : ''};` : ''} }\n#include <opaque_fragment>`);
  };
  r.customProgramCacheKey = () => `auto3${k}${rueda ? 'r' : ''}`; return r;
}

/** Sombra de contacto: oscurece la calle justo debajo de cada auto, tambien donde ya no llega el mapa de sombras. */
export function sombraContacto(max) {
  const W = 64, H = 128, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), im = x.createImageData(W, H), sm = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const u = Math.abs((i + .5) / W * 2 - 1), v = Math.abs((j + .5) / H * 2 - 1), d = Math.hypot(Math.max(0, u - .55) / .45, Math.max(0, v - .72) / .28); im.data.set([0, 0, 0, 255 * (1 - sm(0, 1, d)) * (.80 + .20 * sm(.35, .7, u))], (j * W + i) * 4); }
  x.putImageData(im, 0, 0); const g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); g.setAttribute('ejes', new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4));   // x, z de las ruedas de delante y de las de atras
  const m = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color: 0x000000, map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -12, opacity: .72 }), max);
  m.material.onBeforeCompile = (h) => {   // mas oscuro justo donde apoya cada neumatico
    h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 ejes; varying vec4 vEj; varying vec2 vPl;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvEj=ejes; vPl=position.xz*vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz));');
    h.fragmentShader = h.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vEj; varying vec2 vPl;').replace('#include <map_fragment>', '#include <map_fragment>\n{ vec2 p=vec2(abs(vPl.x),vPl.y), a=(p-vEj.xy)/vec2(.25,.32), b=(p-vEj.zw)/vec2(.25,.32); diffuseColor.a=max(diffuseColor.a,.95*max(exp(-dot(a,a)),exp(-dot(b,b)))); }');
  }; m.material.customProgramCacheKey = () => 'contacto'; m.count = 0; m.frustumCulled = false; m.renderOrder = 2; return m;
}

/** Oclusion bajo los pies: una mancha suave por persona o perro, inclinada como el suelo. Los une a la calle tambien a la sombra. */
export class Pisadas {
  constructor(escena, suelo, max = 60) {
    const n = 64, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'), g = x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); g.addColorStop(0, 'rgba(0,0,0,.95)'); g.addColorStop(.35, 'rgba(0,0,0,.72)'); g.addColorStop(.7, 'rgba(0,0,0,.22)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, n, n);
    const p = new THREE.PlaneGeometry(1, 1); p.rotateX(-Math.PI / 2); this.S = suelo; this.im = new THREE.InstancedMesh(p, new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, opacity: .85, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -10 }), max); this.im.count = 0; this.im.frustumCulled = false; this.im.renderOrder = 2; escena.add(this.im);
    this.M = new THREE.Matrix4(); this.X = new THREE.Vector3(); this.Y = new THREE.Vector3(); this.Z = new THREE.Vector3();
  }
  /** l: [{x, y, z, rumbo, a, b}] con ancho y largo en metros; C: camara. Solo lo que esta a menos de 45 m. */
  dibujar(l, C) {
    let n = 0; const { im, M, X, Y, Z, S } = this, q = C.position; for (const p of l) {
      if (n >= im.instanceMatrix.count) break; if (Math.hypot(p.x - q.x, p.z - q.z) > 45) continue; const h = S.relieve(p.x, p.z), gx = (S.relieve(p.x + .5, p.z) - h) * 2, gz = (S.relieve(p.x, p.z + .5) - h) * 2, s = Math.sin(p.rumbo), c = -Math.cos(p.rumbo);
      Z.set(s, gx * s + gz * c, c); X.set(c, gx * c - gz * s, -s); Y.set(-gx, 1, -gz).normalize(); M.makeBasis(X.multiplyScalar(p.a), Y, Z.multiplyScalar(p.b)); M.setPosition(p.x, p.y + .015, p.z); im.setMatrixAt(n++, M);
    } im.count = n; im.visible = n > 0; if (n) im.instanceMatrix.needsUpdate = true;
  }
}

/** Desgaste del mobiliario urbano: suciedad que sube del suelo, chorreado, roce en las aristas altas y algo de brillo. */
export function desgaste(m, clave) {
  const antes = m.onBeforeCompile, previo = m.customProgramCacheKey ? m.customProgramCacheKey() : '', vid = m.name === 'vidrio';
  m.onBeforeCompile = (h, R) => {
    antes && antes.call(m, h, R); for (const q of ['horizonte', 'cenit', 'soldir', 'colorSol', 'ruido', 'mojado']) h.uniforms[q] = U[q];
    h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vPm, vLm;').replace('#include <project_vertex>', '#include <project_vertex>\n{ vec4 q=vec4(transformed,1.); vLm=transformed;\n#ifdef USE_INSTANCING\nq=instanceMatrix*q;\n#endif\nvPm=(modelMatrix*q).xyz; }');
    h.fragmentShader = h.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vPm, vLm; ${ENTORNO}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      bool pla=abs((vec4(vNormal,0.)*viewMatrix).y)>.7; vec2 um=pla?vPm.xz:vec2(vPm.x+vPm.z,vPm.y); vec4 g1=texture(ruido,um*vec2(.33,.21)), g2=texture(ruido,um*(pla?vec2(.9):vec2(2.3,.35))+.31), g3=texture(ruido,um*3.1);
      float sum=(1.-smoothstep(.0,.75,vLm.y-(g1.x-.5)*.9))*.5+.30*smoothstep(.50,.72,g2.y)*smoothstep(.35,.6,g1.z)+.16*smoothstep(.45,.7,g3.x);
      diffuseColor.rgb=mix(diffuseColor.rgb*(.90+.22*g3.y),vec3(.15,.13,.105),clamp(sum,0.,.7)${vid ? '*.35' : ''});`)
      .replace('#include <opaque_fragment>', `{ vec3 vd=normalize(vPm-cameraPosition), n=normalize((vec4(normal,0.)*viewMatrix).xyz); float nv=max(dot(-vd,n),0.), F=(${vid ? '.16+.75' : '.03+.30'}*pow(1.-nv,${vid ? '3.' : '4.'}))*(1.-clamp(sum*1.4,0.,.9)); vec3 r=reflect(vd,n); ${vid ? 'diffuseColor.a=clamp(.20+F*1.1+sum*.5,0.,.95);' : ''} outgoingLight=mix(outgoingLight,entorno(r,vPm),F)+colorSol*pow(max(dot(r,soldir),0.),60.)*${vid ? '.8' : '.14'}; }\n#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => `des${clave}${vid ? 'v' : ''}${previo}`; return m;
}

/** Patina de los edificios emblematicos: chorreado bajo cornisas, zocalo sucio, manchas grandes y tablas claveteadas en las puertas.
 *  y: cota del suelo, alto: altura del edificio, relieve: fragmento GLSL para el mapa de normales comprimido. */
const RUGOSO = { muro: .88, sillar: .78, hormigon: .80, teja: .86, pizarra: .58, metal: .42, liso: .66 }, GRANO = { muro: .85, sillar: 1, hormigon: .8, liso: .3 };
const FUERZA = { muro: .6, sillar: .75, hormigon: 1, teja: .5, pizarra: .5, liso: .45, metal: .3, lod1: .5, cesped: 0 };
export function patina(m, { y, alto, relieve = '' }) {
  const f = (FUERZA[m.name] ?? .5).toFixed(2), base = { value: new THREE.Vector2(y, alto) };
  m.onBeforeCompile = (h) => {
    h.uniforms.noche = U.noche; h.uniforms.ruido = U.ruido; h.uniforms.base = base; margenPared(h); for (const q of ['supe', 'micro', 'fino', 'soldir', 'mojado']) h.uniforms[q] = U[q]; if (relieve) h.fragmentShader = h.fragmentShader.replace('#include <normal_fragment_maps>', relieve);
    h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vPm, vNm;').replace('#include <project_vertex>', '#include <project_vertex>\nvPm=(modelMatrix*vec4(transformed,1.)).xyz; vNm=(modelMatrix*vec4(normal,0.)).xyz;');
    h.fragmentShader = h.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D ruido; uniform float noche, mojado; uniform vec2 base; uniform vec3 soldir; varying vec3 vPm, vNm; vec3 tG=vec3(0.), bG=vec3(0.);\n' + FINO)
      .replace('#include <aomap_fragment>', OCLUIR)
      .replace('#include <opaque_fragment>', `{ vec3 vd=normalize(vPm-cameraPosition), nn=normalize((vec4(normal,0.)*viewMatrix).xyz); ${BRILLO('nn', 'vd', '1.')} }\n#include <opaque_fragment>`)
      .replace('#include <emissivemap_fragment>', `normal=normalize(normal+(viewMatrix*vec4(tG*mic.x+bG*mic.y,0.)).xyz*.42);\n#include <emissivemap_fragment>`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      { vec3 nm=normalize(vNm); bool pla=abs(nm.y)>.7; vec2 um=pla?vPm.xz:vec2(dot(vPm.xz,normalize(vec2(nm.z,-nm.x)+vec2(1e-5,0.))),vPm.y); float ap=vPm.y-base.x; bool mad=false; rugo=${(RUGOSO[m.name] ?? .8).toFixed(2)}; tG=pla?vec3(1.,0.,0.):normalize(vec3(nm.z,0.,-nm.x)+vec3(1e-5,0.,0.)); bG=pla?vec3(0.,0.,1.):vec3(0.,1.,0.); { float d=length(vPm-cameraPosition); granoEn(um,dFdx(um),dFdy(um),d,${(GRANO[m.name] ?? 0).toFixed(2)}); if(!pla) ocl=mix(.62,1.,smoothstep(0.,1.4,ap)); }
      vec4 g1=texture(ruido,um/19.), g2=texture(ruido,um*vec2(.42,.04)+.3), g3=texture(ruido,um*.83);
      #if defined(USE_COLOR)||defined(USE_COLOR_ALPHA)
      ${m.name === 'muro' ? `mad=vColor.r<.16&&vColor.r>.012&&vColor.r>vColor.g*1.55&&vColor.g>vColor.b*1.25&&!pla;
      if(mad){ float tb=um.x/.21, id=floor(tb), ju=abs(fract(tb)-.5)*2., oc=clamp(vColor.r/.085,.22,1.25), lod=clamp(length(vPm-cameraPosition)/45.,0.,1.); vec4 v=texture(ruido,vec2(um.x*2.7+id*.37,um.y*.19)), v2=texture(ruido,vec2(um.x*9.,um.y*.42+id*.21));
        vec3 c=mix(vec3(.050,.021,.010),vec3(.165,.077,.034),smoothstep(.3,.7,v.x*.55+v2.y*.45))*(.85+.3*fract(id*.618)); c*=mix(mix(.30,1.,(1.-smoothstep(.88,1.,ju))),.9,lod); float tr=abs(fract(um.y/.92)-.5)*2.; c*=mix(mix(.42,1.,(1.-smoothstep(.955,1.,tr))),.95,lod);
        vec2 q=(fract(vec2(tb*.5+.25,um.y/.46+.25))-.5)*vec2(.42,.46); float cl=(1.-smoothstep(.026,.036,length(q))); c=mix(c,vec3(.17,.125,.065)*(1.+q.y*22.),cl*(1.-lod)); diffuseColor.rgb=c*oc; }` : ''}
      #endif
      // La junta y el zócalo retienen más agua que una pared lisa bajo una cornisa.
      float exposicion=max(nm.y,smoothstep(.40,.69,g2.g)*.48+.20*(1.-smoothstep(.15,2.1,ap)));
      float hum=clamp(mojado*exposicion,0.,1.);
      float grano=(g3.b-.5)*(.12*${f});
      rugo=clamp(mix(mad?.56:rugo,.26,hum*.76)-grano-mic.z*.09,.13,1.);
      diffuseColor.rgb*=(1.+mic.z*.32+mic.w*.17+grano)*(1.-hum*(mad?.32:.24));
      if(!mad){ float ch=pla?0.:smoothstep(.50,.72,g2.y)*smoothstep(.38,.60,g1.x), zo=(1.-smoothstep(0.,2.4,ap+(g3.x-.5)*2.2)); diffuseColor.rgb*=mix(1.,(.86+.28*g1.y)*(.92+.16*g3.y),${f}); diffuseColor.rgb*=mix(vec3(1.),vec3(.56,.52,.46),clamp(.50*ch+.62*zo+.22*smoothstep(.52,.72,g3.z)*smoothstep(.45,.6,g1.z),0.,.85)*${f}); } }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n{ float va=clamp((vPm.y-base.x)/base.y,0.,1.); totalEmissiveRadiance+=diffuseColor.rgb*mix(vec3(1.,.66,.3),vec3(1.,.86,.62),va)*noche*(${m.name === 'muro' ? '.62-.32*va' : '1.05-.55*va'})*(1.-.75*max(normalize(vNm).y,0.)); }`);
  };
  m.customProgramCacheKey = () => `patina${m.name}${relieve ? 1 : 0}`; return m;
}

/** Vidrio de los hitos: oscuro de frente, refleja cielo y casas al sesgo y se enciende un poco de noche. */
export function vidrioHito(m) {
  m.onBeforeCompile = (h) => {
    for (const q of ['horizonte', 'cenit', 'soldir', 'colorSol', 'ruido', 'mojado', 'noche']) h.uniforms[q] = U[q];
    h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vPm;').replace('#include <project_vertex>', '#include <project_vertex>\nvPm=(modelMatrix*vec4(transformed,1.)).xyz;');
    h.fragmentShader = h.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vPm; uniform float noche; ${ENTORNO}`)
      .replace('#include <opaque_fragment>', `{ vec3 vd=normalize(vPm-cameraPosition), n=normalize((vec4(normal,0.)*viewMatrix).xyz); float nv=clamp(abs(dot(vd,n)),0.,1.);
        float F=.155+.77*pow(1.-nv,4.);
        vec3 r=reflejoVidrio(vPm,n,vd,length(vPm-cameraPosition));
        float destello=pow(clamp(dot(reflect(vd,n),soldir),0.,1.),220.);
        vec3 interior=outgoingLight*.65+vec3(1.,.72,.40)*noche*.17;
        outgoingLight=mix(interior,r,F)+colorSol*destello*(1.25-.55*mojado);
        diffuseColor.a=max(diffuseColor.a,F); }\n#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'vidriohito'; return m;
}

/** Agua de las piletas: hilos que caen y olas de Gerstner dinamicas afectadas por el viento. */
export function aguaPileta(m) {
  m.transparent = true; m.depthWrite = false; m.alphaTest = 0; m.color.set(0xffffff); m.vertexColors = false;
  m.onBeforeCompile = (h) => {
    for (const q of ['horizonte', 'cenit', 'soldir', 'colorSol', 'ruido', 'mojado', 'tiempo', 'viento']) h.uniforms[q] = U[q];
    h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vPm, vLm, vNm;').replace('#include <project_vertex>', '#include <project_vertex>\n{ vec4 q=vec4(transformed,1.); vLm=transformed; vNm=normal;\n#ifdef USE_INSTANCING\nq=instanceMatrix*q;\n#endif\nvPm=(modelMatrix*q).xyz; }');
    h.fragmentShader = h.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vPm, vLm, vNm; uniform float tiempo; uniform vec2 viento; ${ENTORNO}`)
      .replace('#include <opaque_fragment>', `{ vec3 vd=normalize(vPm-cameraPosition); if(abs(normalize(vNm).y)>.8){ vec2 wd=normalize(viento+vec2(.4,.2)), wp=vPm.xz; float vm=min(length(viento)+.8,8.); float p1=dot(wd,wp)*3.2-tiempo*3.6, p2=dot(normalize(vec2(-wd.y,wd.x)+wd*.4),wp)*5.7-tiempo*4.9, p3=dot(normalize(wd+vec2(.6,-.3)),wp)*8.3-tiempo*6.2; float a=.05+.015*vm; vec2 g=wd*cos(p1)*a+normalize(vec2(-wd.y,wd.x)+wd*.4)*cos(p2)*a*.65+normalize(wd+vec2(.6,-.3))*cos(p3)*a*.35; vec3 n=normalize(vec3(-g.x*1.6,1.,-g.y*1.6)), r=reflect(vd,n); float F=.14+.82*pow(1.-max(dot(-vd,n),0.),3.); float espuma=smoothstep(.75,1.2,sin(p1)+sin(p2)*.6)*clamp(vm*.06,0.,.35); outgoingLight=mix(outgoingLight*vec3(.13,.22,.24),entorno(r,vPm),F)+colorSol*pow(max(dot(r,soldir),0.),120.)*1.1+vec3(.88,.94,1.)*espuma; diffuseColor.a=.64+.34*F; }
      else { float e=texture(ruido,vec2(atan(vLm.x,vLm.z)*2.3,vLm.y*.42+tiempo*.75)).x, d=texture(ruido,vec2(atan(vLm.x,vLm.z)*7.1,vLm.y*1.3+tiempo*2.1)).y; outgoingLight*=.95+.35*d; diffuseColor.a=.10+.62*smoothstep(.40,.72,e*.6+d*.4); } }\n#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'aguapileta_gerstner'; return m;
}
