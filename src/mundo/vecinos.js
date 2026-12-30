// Los índices 0–9 se conservan para partidas antiguas. Cada vecino comparte mallas,
// material y atlas entre la vista del menú y la calle, pero tiene su propia pose.
import * as THREE from 'three';
import { clone } from 'three/addons/utils/SkeletonUtils.js';
import { glb } from './objetos.js';
import { U } from './ciudad.js';
import { prepararVecino } from './materialPersonaje.js';

export const PRIMERO = 10;
export const VECINOS = ['Jorge', 'Andrés', 'Manuel'];
const archivos = new Map();
const mezclar = THREE.MathUtils.lerp;
const limite = x => Math.max(0, Math.min(1, x));

// En p02 tres vértices de piel asoman por la costura del hombro izquierdo.
// Comprobar la posición de reposo evita tocar otra zona si se regenera la malla.
function ajustarHombroAndres(geometria) {
  const { position: p, normal: n } = geometria.attributes;
  const hombro = [
    [5036, -.18392, 1.41259, -.07195],
    [5037, -.22126, 1.42107, -.03616],
    [5039, -.19893, 1.45036, -.04095],
  ];
  if (!hombro.every(([i,x,y,z]) => i < p.count &&
      Math.hypot(p.getX(i)-x, p.getY(i)-y, p.getZ(i)-z) < .00005)) return;
  for (const [i] of hombro) {
    p.setXYZ(i, p.getX(i)-.008*n.getX(i), p.getY(i)-.008*n.getY(i), p.getZ(i)-.008*n.getZ(i));
  }
  p.needsUpdate = true;
}

function recurso(i) {
  if (!archivos.has(i)) {
    const ruta = 'peatones/p' + String(i + 1).padStart(2, '0');
    archivos.set(i, glb(ruta + '.glb').then(async g => {
      if (!g) {
        console.warn('No se pudo abrir ' + ruta + '. Se conserva el peatón básico.');
        return null;
      }
      const cerca = g.scene.getObjectByName('lod0');
      if (i === 1) ajustarHombroAndres(cerca.geometry);
      await prepararVecino(cerca.material, ruta);
      return g.scene;
    }));
  }
  return archivos.get(i);
}

const delta = new THREE.Quaternion(), euler = new THREE.Euler();
class Actor {
  constructor(origen, escena) {
    this.raiz = clone(origen);
    this.raiz.updateMatrixWorld(true);
    this.lod = [0, 1, 2].map(i => this.raiz.getObjectByName('lod' + i));
    this.huesos = {};
    for (const m of this.lod) {
      m.receiveShadow = true;
      m.frustumCulled = false; // Figuras ya hizo la prueba de visibilidad.
    }
    for (const b of this.lod[0].skeleton.bones) {
      const base = b.getWorldQuaternion(new THREE.Quaternion()).normalize();
      this.huesos[b.name] = { b, reposo: b.quaternion.clone().normalize(), base, inversa: base.clone().invert() };
    }
    const altura = nombre => this.huesos[nombre].b.getWorldPosition(new THREE.Vector3()).y;
    this.muslo = altura('thigh_l') - altura('calf_l');
    this.pantorrilla = altura('calf_l') - altura('foot_l');
    this.cadera = altura('thigh_l');
    this.mano = new THREE.Vector3();
    escena.add(this.raiz);
  }

  girar(nombre, x, y = 0, z = 0) {
    const { b, reposo, base, inversa } = this.huesos[nombre];
    // Ejes del juego a ejes locales del hueso, sin acumular errores entre fotogramas.
    delta.setFromEuler(euler.set(x, y, z, 'YXZ'));
    b.quaternion.copy(reposo).multiply(inversa).multiply(delta).multiply(base).normalize();
  }

  poner(p, nivel) {
    this.raiz.visible = true;
    for (let i = 0; i < 3; i++) {
      this.lod[i].visible = i === nivel;
      this.lod[i].castShadow = nivel < 2;
    }
    const f = p.fase || 0, a = p.amp || 0, r = p.corre || 0, t = U.tiempo.value;
    const sent = p.sienta || 0, ag = limite(p.agacha || 0), aire = limite(-p.agacha || 0);
    const cae = p.suelto || 0, brazo = p.brazo || 0, gesto = p.gesto || 0;
    const quieto = (1 - a) * (1 - sent), respiracion = Math.sin(t * 1.85 + f) * quieto;
    const torsion = .10 * a * Math.sin(f);
    let apoyo = 0;
    for (const lado of ['l', 'r']) {
      const izq = lado === 'l', signo = izq ? 1 : -1, fase = izq ? f : f + Math.PI;
      const paso = a * Math.sin(fase);
      let c = (.43 + .35*r)*paso + .15*r*a + .87*ag;
      let k = a*(.09 + .22*r + (.84+.73*r)*Math.max(0,Math.cos(fase-.30))**1.6) + 1.65*ag;
      c = mezclar(mezclar(c, izq ? .96 : -.13, aire), 1.50, sent);
      k = mezclar(mezclar(k, izq ? 1.28 : .70, aire), 1.49, sent);
      c = mezclar(c, izq ? .58 : -.14, cae);
      k = mezclar(k, izq ? 1.10 : .45, cae);
      apoyo = Math.max(apoyo, this.muslo*Math.cos(c) + this.pantorrilla*Math.cos(c-k));
      this.girar('thigh_'+lado,c);
      this.girar('calf_'+lado,-k);
      this.girar('foot_'+lado,Math.min(.88,k-c)*(1-.7*aire));

      let h = -paso*(.40+.39*r) - .12*r*a + .02*respiracion;
      let co = (.16+1.04*r)*a + .28*ag + .30*aire;
      h = mezclar(h,.43,sent);
      co = mezclar(co,.51,sent);
      if (!izq) {
        const tel = gesto <= 1 ? gesto : 0;
        h = mezclar(h, .39, tel);
        co = mezclar(co, 1.78, tel);
        h = mezclar(mezclar(h,.58,limite(brazo)),2.48,limite(brazo-1));
        co = mezclar(mezclar(co,1.45,limite(brazo)),.27+.25*Math.sin(8*t),limite(brazo-1));
      }
      const habla = limite(gesto-1) * (.52+.48*Math.sin(t*2.1+signo));
      this.girar('upperarm_'+lado, mezclar(h,.42,habla), 0, signo*(.10-.54*cae));
      this.girar('lowerarm_'+lado, mezclar(co,1.17,habla));
    }
    const baja = (this.muslo+this.pantorrilla-apoyo)*(1-sent)*(1-aire)*(1-cae);
    this.girar('spine_01', -(p.inc || 0) - .38*ag, torsion, -(p.lad || 0));
    this.girar('spine_03', .013*respiracion, 0, .012*quieto*Math.sin(t*.6+f));
    this.girar('head', .20*ag - (gesto<=1 ? .33*gesto : 0), (p.cabeza||0)-torsion);
    this.raiz.position.set(p.x,p.y+(p.salto||0)-baja+.16*Math.sin(p.cab||0)+sent*(.92-this.cadera),p.z);
    this.raiz.rotation.set(p.cab||0,-p.rumbo,0,'YXZ');
    if (p.abre || (gesto > .85 && gesto <= 1)) {
      this.mano.set(0,.07,0);
      this.huesos.hand_r.b.localToWorld(this.mano);
    }
  }
}

export class Vecinos {
  constructor(escena) {
    this.escena = escena;
    this.grupos = VECINOS.map(() => ({ actores: [], n: 0 }));
  }
  async cargar() {
    await Promise.all(this.grupos.map(async (g, i) => { g.modelo = await recurso(i); }));
  }
  empezar(camara) {
    this.camara = camara;
    for (const g of this.grupos) g.n = 0;
  }
  poner(p) {
    const g = this.grupos[p.k - PRIMERO];
    if (!g?.modelo) return null;
    const d = this.camara ? this.camara.position.distanceTo(p) : 0;
    const i = g.n++;
    const actor = g.actores[i] ??= new Actor(g.modelo, this.escena);
    const radio = U.calidadFx.value === 0 ? 6 : 11;
    actor.poner(p, d < radio ? 0 : d < 28 ? 1 : 2);
    return actor;
  }
  terminar() {
    for (const g of this.grupos)
      for (let i=g.n; i<g.actores.length; i++) g.actores[i].raiz.visible = false;
  }
}
