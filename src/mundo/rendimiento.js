// Cálculo de visibilidad sobre la cámara real, también en modo foto.
import * as THREE from 'three';

/** Mantiene los índices en la GPU mientras la cámara no salga del margen del último recorte. */
export class Horizonte {
  constructor() {
    this.pos = new THREE.Vector3(Infinity, 0, 0);
    this.rot = new THREE.Quaternion();
    this.frente = new THREE.Vector3();
    this.matriz = new THREE.Matrix4();
    this.f = new THREE.Frustum();
    this.version = 0;
  }

  preparar(C, alto, densidad = 0) {
    const focal = alto * Math.abs(C.projectionMatrix.elements[5]) * .5;
    const distancia = 3.1 / Math.max(densidad, 1e-6);
    // La reserva de 20 m y 8% cubre los cambios de posición, orientación y bruma.
    if (this.pos.distanceToSquared(C.position) < 16*16 &&
        Math.abs(this.rot.dot(C.quaternion)) > .99955 &&
        this.alto === alto && Math.abs(this.focal - focal) < .015 * focal && this.aspecto === C.aspect &&
        (Math.min(distancia, this.distancia) > 11000 || Math.abs(distancia-this.distancia) < distancia*.06)) return;
    C.updateMatrixWorld();
    this.f.setFromProjectionMatrix(this.matriz.multiplyMatrices(C.projectionMatrix, C.matrixWorldInverse));
    this.pos.copy(C.position);
    this.rot.copy(C.quaternion);
    C.getWorldDirection(this.frente);
    this.alto = alto;
    this.focal = focal;
    this.aspecto = C.aspect;
    this.distancia = distancia;
    this.version++;
  }

  recortar(q, cargadas) {
    if (q.version === this.version && !q.sucio) return;
    q.version = this.version;
    q.sucio = false;
    const p = this.pos, dir = this.frente, planos = this.f.planes;
    const margen = 20 + .08 * (p.distanceTo(q.c) + q.r);
    for (const plano of planos) {
      if (plano.distanceToPoint(q.c) < -q.r - margen) { q.m.visible = false; return; }
    }
    const ids = q.g.index, I = ids.array;
    const min = 4.8 / Math.max(1, this.focal);
    const d0 = Math.max(0, p.distanceTo(q.c) - q.r - 20);
    let n = 0, cambia = false;
    for (const b of q.or) {
      const t = q.tam[b];
      if (t < d0 * min) break;
      if (cargadas[q.tes[b]]) continue;
      const k = 3*b, x=q.centros[k], y=q.centros[k+1], z=q.centros[k+2];
      const dx=x-p.x, dy=y-p.y, dz=z-p.z;
      const d = dx*dir.x + dy*dir.y + dz*dir.z;
      const m = .71*t + 20 + .08*Math.sqrt(dx*dx+dy*dy+dz*dz);
      if (d < -m || d-m > this.distancia || t < (d-m)*min) continue;
      let fuera = false;
      for (let j=0; j<6; j++) {
        const a = planos[j], v = a.normal;
        if (v.x*x + v.y*y + v.z*z + a.constant < -m) { fuera = true; break; }
      }
      if (fuera) continue;
      const inicio = n++ * 30, vertice = b * 20;
      if (inicio < q.escritos && I[inicio] === vertice) continue;
      cambia = true;
      for (let j=0; j<5; j++) {
        const w = vertice + j*4, o = inicio + j*6;
        I[o] = I[o+3] = w; I[o+1] = w+1; I[o+2] = I[o+4] = w+2; I[o+5] = w+3;
      }
    }
    q.escritos = n*30;
    if (cambia) {
      ids.clearUpdateRanges();
      ids.addUpdateRange(0, q.escritos);
      ids.needsUpdate = true;
    }
    q.g.setDrawRange(0, q.escritos);
    q.m.visible = n>0;
  }
}

/** Sólo las cascadas de fondo. La sombra del jugador siempre se renueva en cada cuadro. */
export class SombraDistante {
  constructor(luz, intervalo, distancia) {
    this.s = luz.shadow;
    this.s.autoUpdate = false;
    this.intervalo = intervalo;
    this.umbral = distancia * distancia;
    this.p = new THREE.Vector3();
    this.dir = new THREE.Vector3();
    this.vista = new THREE.Quaternion();
    this.restante = 0;
  }

  actualizar(dt, foco, sol, camara, version) {
    this.restante -= dt;
    if (this.restante > 0 && this.s.map && this.version === version &&
        this.p.distanceToSquared(foco) < this.umbral && this.dir.dot(sol) > .999997 &&
        Math.abs(this.vista.dot(camara.quaternion)) > .992) return;
    this.p.copy(foco);
    this.dir.copy(sol);
    this.vista.copy(camara.quaternion);
    this.version = version;
    this.restante = this.intervalo;
    this.s.needsUpdate = true;
  }

  invalidar() { this.restante = 0; this.s.needsUpdate = true; }
}
