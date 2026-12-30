import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { U } from './ciudad.js';
import { ENTORNO } from './acabado.js';

const madera = 0x572d22, moldura = 0xb37443, crema = 0xffe7b3, cobre = 0xde993e;
const frente = (l, x, z) => [l.x + x * Math.cos(l.giro) + z * Math.sin(l.giro), l.z - x * Math.sin(l.giro) + z * Math.cos(l.giro)];

// Cada quiosco tiene un acceso continuo desde la plaza. El suelo conserva la pendiente real.
export function murosLocal(suelo, l) {
  const y = suelo.relieve(l.x, l.z);
  function pared(x, z, a, b) {
    const p = [[-1,-1],[1,-1],[1,1],[-1,1]].flatMap(([u,v]) => frente(l,x+u*a/2,z+v*b/2));
    suelo._ponPoligono(new Float32Array(p), y - .7, y + 2.9, 'local_' + l.id, []);
  }
  if (l.s) pared(0, -.96, 1.95, .63);
  else {
    pared(0, -2.35, 4.25, .15);
    pared(0, -1.04, 3.9, .7);
    for (const i of [-1,1]) pared(2*i, -.27, .25, 4.3);
  }
}

function rotulo(l, ancho, alto) {
  const c = document.createElement('canvas');
  c.width = 768; c.height = 144;
  const g = c.getContext('2d');
  g.fillStyle = '#' + l.color.toString(16).padStart(6,'0');
  g.fillRect(0,0,768,144);
  g.lineWidth = 4; g.strokeStyle = '#ebbb6b';
  g.strokeRect(9,9,750,126);
  g.fillStyle = '#ffeec9'; g.textAlign = 'center';
  g.font = 'bold 78px Georgia, serif';
  g.fillText(l.nombre,384,97,604);
  for (const x of [52,716]) {
    g.save(); g.translate(x,72); g.rotate(Math.PI/4);
    g.fillStyle = '#f4c064'; g.fillRect(-14,-14,28,28); g.restore();
  }
  const mapa = new THREE.CanvasTexture(c);
  mapa.colorSpace = THREE.SRGBColorSpace;
  const r = new THREE.Mesh(new THREE.PlaneGeometry(ancho,ancho*144/768), new THREE.MeshBasicMaterial({map:mapa}));
  r.position.set(0, alto, l.s ? -.09 : 2.63);
  return r;
}

// Las piezas conservan su acabado al fundirse en una malla. La veta sigue la
// dimensión larga de cada poste o repisa incluso cuando el puesto está girado.
function acabadoPieza(g, color, ang) {
  const { width, height, depth } = g.parameters;
  if (color===0xffc667) return 4;
  if (color===cobre || color===0xddd4b8 || color===0xbb7345) return 2;
  if (g.type==='CylinderGeometry') return 3;
  if (ang===.26) return 5;
  if (color===madera || color===moldura) return height>Math.max(width,depth) ? 6 : 1;
  return 0;
}

function materialPuesto() {
  const material = new THREE.MeshStandardMaterial({vertexColors:true});
  material.onBeforeCompile = h => {
    for (const k of ['horizonte','cenit','soldir','colorSol','ruido','mojado','noche','calidadFx']) h.uniforms[k] = U[k];
    h.vertexShader = h.vertexShader.replace('#include <common>', `#include <common>
      attribute float acabado;
      flat varying float vTipo;
      varying vec3 vLocal;
    `).replace('#include <begin_vertex>', `#include <begin_vertex>
      vLocal=position; vTipo=acabado;`);
    h.fragmentShader = h.fragmentShader.replace('#include <common>', `#include <common>
      ${ENTORNO}
      uniform float noche, calidadFx;
      flat varying float vTipo;
      varying vec3 vLocal;
    `).replace('#include <color_fragment>', `#include <color_fragment>
      vec3 colorPieza=diffuseColor.rgb;
      bool maderaP=vTipo==1. || vTipo==6.;
      vec2 tablas=vec2(vLocal.x+vLocal.z,vLocal.y);
      if(vTipo==6.) tablas=tablas.yx;
      vec2 escalaP=maderaP?vec2(.31,4.65):vec2(1.45);
      vec2 geta=dFdx(tablas)*escalaP, getb=dFdy(tablas)*escalaP;
      float cerca=1.-smoothstep(9.,32.,length(vViewPosition));
      vec3 relieve=vec3(0.);
      if(cerca>.001 && calidadFx>.5)
        relieve=(textureGrad(ruido,tablas*escalaP,geta,getb).xyz-.5)*cerca;
      float fibra=relieve.r*.82+relieve.b*.18;
      float aguaLocal=mojado*smoothstep(1.96,2.42,max(abs(vLocal.z),abs(vLocal.x)));
      diffuseColor.rgb*=max(.55,1.+fibra*(maderaP?.52:.16)-aguaLocal*.24);
    `).replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
      float rugo=vTipo==2. ? .34 : vTipo==3. ? .24 : maderaP ? .54 : vTipo==5. ? .88 : .69;
      roughnessFactor=clamp(rugo-fibra*.17-aguaLocal*.23,.15,.96);
    `).replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
      metalnessFactor=vTipo==2. ? .74 : 0.;
    `).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      vec3 dx=dFdx(-vViewPosition), dy=dFdy(-vViewPosition);
      vec3 tt=cross(dy,normal), bb=cross(normal,dx);
      float alto=fibra*(maderaP?.0011:.0005), det=dot(tt,dx);
      vec3 pendiente=tt*dFdx(alto)+bb*dFdy(alto);
      if(abs(det)>1.e-8) normal=normalize(normal-pendiente/det);
    `).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      float bajo=1.-smoothstep(.95,2.75,abs(vLocal.z));
      totalEmissiveRadiance+=diffuseColor.rgb*vec3(.27,.185,.102)*(.22+noche*(.56+.75*bajo));
      if(vTipo==4.) totalEmissiveRadiance+=vec3(3.65,2.18,.81)*noche;
    `).replace('#include <opaque_fragment>', `
      if(vTipo==2. || vTipo==3.){
        vec3 v=normalize((vec4(vViewPosition,0.)*viewMatrix).xyz);
        vec3 n=normalize((vec4(normal,0.)*viewMatrix).xyz);
        vec3 ambiente=entorno(reflect(-v,n),cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz);
        float f=pow(1.-clamp(dot(n,v),0.,1.),4.);
        outgoingLight+=ambiente*(vTipo==2.?colorPieza*.65:vec3(.035+.24*f));
      }
      #include <opaque_fragment>`);
  };
  material.customProgramCacheKey=()=>'mercado-pbr1';
  return material;
}

// Se funden las piezas de cada local en una sola malla coloreada, más el rótulo.
function arquitectura(l) {
  const partes = [], grupo = new THREE.Group();
  const pieza = (g, x, y, z, color, ang = 0) => {
    const a = new Float32Array(3 * g.attributes.position.count), c = new THREE.Color(color);
    for (let i = 0; i < a.length; i += 3) c.toArray(a, i);
    g.setAttribute('color', new THREE.BufferAttribute(a, 3));
    const tipo = new Uint8Array(g.attributes.position.count).fill(acabadoPieza(g,color,ang));
    g.setAttribute('acabado', new THREE.BufferAttribute(tipo,1));
    g.rotateX(ang); g.translate(x, y, z); partes.push(g);
  };
  const caja = (x,y,z,w,h,d,c,r) => pieza(new THREE.BoxGeometry(w,h,d),x,y,z,c,r);
  const vaso = (x,y,z,r,h,c,k=.8) => pieza(new THREE.CylinderGeometry(r, r*k, h, 10),x,y,z,c);
  const bola = (x,y,z,r,c) => pieza(new THREE.SphereGeometry(r,8,6),x,y,z,c);
  const chico = !!l.s, w = chico ? .98 : 2.05, z = chico ? -.96 : -1.04;
  const tinta = l.color, borde = chico ? -.13 : 2.53, techo = chico ? 2.52 : 3.15;
  const papel = l.id === 'grande' || l.id === 'ejido', ceramica = l.id === 'francisco';
  caja(0,.34,z,w*1.9,1.12,.54,tinta);
  caja(0,.94,z,w*2,.1,.7,madera);
  caja(0,.998,z,w*2,.025,.7,moldura);
  for (const y of [.2,.8]) caja(0,y,z+.28,w*1.91,.055,.04,cobre);
  for (let i=-3; i<=3; i++) caja(i*w*.25,.49,z+.28,.035,.54,.04,moldura);
  for (const i of [-1,1]) {
    const x = i * (w-.045);
    caja(x,1.16,chico ? -.96 : 1.79,.13,3.25,.13,madera);
    caja(x,2.31,chico ? -.96 : 1.79,.22,.12,.22,cobre);
    if (!chico) {
      caja(x,1.21,-2.3,.16,3.5,.16,madera);
      caja(x,.3,-.26,.11,1.45,4.1,tinta);
      for (const y of [1.02,2.54]) caja(x,y,-.26,.16,.11,4.1,moldura);
      for (let k=0;k<5;k++) caja(x,1.77,-1.64+k*.68,.05,1.5,.055,madera);
      caja(x*.87,2.12,1.65,.08,.52,.08,madera);
      vaso(x*.87,1.92,1.65,.145,.27,0xffc667,1);
      for (const y of [1.76,2.08]) vaso(x*.87,y,1.65,.165,.055,madera);
      // Macetas vidriadas, follaje y flores en el umbral.
      vaso(x*.93,.13,2.12,.22,.52,0xa74b30);
      vaso(x*.93,.4,2.12,.245,.08,moldura,1);
      for (let k=0;k<7;k++) {
        const t = k*2.4, a=x*.93+.15*Math.sin(t), b=2.12+.15*Math.cos(t);
        bola(a,.5+.03*k,b,.11,0x3b753b);
        bola(a,.6+.03*k,b,.06,k%2 ? 0xffb423 : 0xe74350);
      }
    }
  }
  if (!chico) {
    caja(0,1.16,-2.34,4.1,3.5,.16,0xeac694);
    caja(0,2.85,0,4.47,.19,4.94,madera);
    // Cornisa estriada, perfil de cobre y cabios de madera.
    for (let k=-8;k<=8;k++) {
      for (const i of [-1,1]) caja(k*.263,3.216,i*1.21,.061,.058,2.55,0xaf5438,i*.198);
    }
    for (const i of [-1,1]) {
      caja(0,3.14,i*1.21,4.53,.12,2.55,i===1?0x853829:0x663323,i*.198);
      caja(i*1.72,1.43,-2.19,.08,2.1,.18,madera);
    }
    caja(0,3.41,0,4.6,.1,.2,moldura);
    for (const y of [1.15,1.69,2.23]) {
      caja(0,y,-2.1,3.52,.06,.32,madera);
      for (let i=-5;i<=5;i++) {
        const c = [crema,tinta,cobre,0x558a87,0xb84a2b][(i+5)%5];
        if (papel) {
          caja(i*.295,y+.19,-2.07,.24,.32,.04,madera);
          caja(i*.295,y+.19,-2.04,.205,.28,.03,c);
          caja(i*.295,y+.19,-2.02,.146,.18,.02,crema);
        } else {
          vaso(i*.292,y+.14,-2.05,.09,.21,c,ceramica ? 1.3 : .85);
          vaso(i*.292,y+.27,-2.05,ceramica ? .065 : .09,.055,ceramica ? c : cobre);
        }
      }
    }
  }
  if (!chico) {
    // Carpintería y paños rehundidos del mostrador.
    for (const i of [-1,0,1]) {
      caja(i*1.14,.51,z+.31,1.085,.51,.036,madera);
      caja(i*1.14,.51,z+.34,1.012,.44,.03,moldura);
      caja(i*1.14,.51,z+.36,.935,.37,.025,tinta);
      for (let j=-1;j<=1;j++) {
        const emblema = new THREE.BoxGeometry(.16,.16,.03);
        emblema.rotateZ(Math.PI/4);
        pieza(emblema,i*1.14+j*.27,.51,z+.39,j ? crema : cobre);
      }
    }
  }
  const franjas = chico ? 11 : 17, ancho = (w*2+.36)/franjas;
  for (let k=0;k<franjas;k++) {
    const x = (k-(franjas-1)/2)*ancho, color = k%2 ? crema : tinta;
    caja(x,techo-.18,borde-.69,ancho+.003,.052,1.46,color,.26);
    caja(x,techo-.44,borde,ancho,.22,.04,color);
  }
  const h = chico ? 2.39 : 2.93;
  caja(0,h,borde-.04,w*1.63,.31*w,.08,madera);
  grupo.add(rotulo(l,w*1.58,h));
  for (const i of [-1,1]) {
    const x = i*w*.59;
    if (l.id==='mariscal' || l.id==='domingo') {
      // Molinillo, cafetera y tazas de esmalte.
      const metal = l.id==='mariscal' ? 0xddd4b8 : 0xbb7345;
      vaso(x,1.22,z,.16,.42,metal,1.13);
      vaso(x,1.47,z,.18,.09,madera,.85);
      bola(x,1.55,z,.052,cobre);
      caja(x+i*.17,1.3,z,.19,.075,.08,madera);
      for(const lado of [-1,1]) {
        vaso(x+lado*.33,1.04,z,.135,.032,crema);
        vaso(x+lado*.33,1.14,z,.095,.17,crema);
        vaso(x+lado*.33,1.23,z,.074,.01,0x482515);
      }
    } else if (papel) {
      for (let k=0;k<7;k++) caja(x,1.04+.05*k,z,.56,.045,.36,k%2 ? tinta : crema);
    } else if (ceramica) {
      for (const k of [-.32,0,.32]) {
        const color = k ? 0xb45333 : 0x217e8c;
        vaso(x+k,1.15,z,.145,.28,color,.6);
        vaso(x+k,1.35,z,.085,.13,color,1.7);
        vaso(x+k,1.43,z,.1,.04,cobre,1);
      }
    } else {
      caja(x,1.066,z,w*.56,.11,.4,moldura);
      for (let k=0;k<6;k++) bola(x+(k%3-1)*w*.16,1.18,z+(k<3?-.09:.09),.092,
        l.id==='carolina' ? [0x93244d,0xf09216,0x85bd3b][k%3] : l.id==='horno' ? 0xe8a451 : 0x6e3821);
    }
  }
  const g = mergeGeometries(partes);
  const m = new THREE.Mesh(g,materialPuesto());
  m.castShadow = m.receiveShadow = true;
  grupo.add(m);
  grupo.name = l.nombre;
  grupo.rotation.y = l.giro;
  return grupo;
}

export class Mercado {
  constructor(J, locales) {
    this.J = J;
    this.puestos = locales.map((l,i) => {
      murosLocal(J.suelo, l);
      return { l, modelo: [3,4,5,1,3,5,1,4][i] };
    });
  }
  actualizar(f) {
    const J = this.J;
    for (const p of this.puestos) {
      const l = p.l, d = Math.hypot(f.x - l.x, f.z - l.z);
      if (d < 175 && !p.g) {
        p.g = arquitectura(l);
        J.escena.add(p.g);
      }
      if (p.persona && d > 105) {
        J.gente.quitar(p.persona);
        p.persona = null;
      }
      if (!p.g) continue;
      p.g.visible = d < 175;
      if (!p.g.visible) continue;
      const y = J.suelo.en(l.x,l.z,J.suelo.relieve(l.x,l.z)+2).y;
      p.g.position.set(l.x,y,l.z);
      if (d < 80 && !p.persona) {
        const [x,z] = frente(l,0,l.s ? -1.61 : -1.75);
        p.persona = J.gente.crear(x,y,z,Math.PI-l.giro,p.modelo);
        Object.assign(p.persona,{ fijo:true, est:'atiende', paraguas:0 });
      }
    }
  }
}
