// Marcas de neumáticos (quemada de llanta al acelerar fuerte, frenado brusco y derrape) + humo de llantas.
import * as THREE from 'three';

const MAX_MARCAS = 1400;
const MAX_HUMO = 220;

export class MarcasRuedas {
  constructor(escena) {
    this.escena = escena;
    this.idxM = 0;
    this.llenoM = false;
    this.idxH = 0;
    this._timerH = 0;

    // 1. Marcas de caucho sobre el asfalto (InstancedMesh con color por instancia para opacidad/intensidad)
    const gM = new THREE.PlaneGeometry(0.24, 0.95);
    gM.rotateX(-Math.PI / 2);
    const mM = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -8,
    });
    this.marcas = new THREE.InstancedMesh(gM, mM, MAX_MARCAS);
    this.marcas.count = 0;
    this.marcas.frustumCulled = false;
    this.marcas.renderOrder = 2;
    this.marcas.setColorAt(0, new THREE.Color(0x111111));
    escena.add(this.marcas);

    // 2. Humo de llantas (Points con gradiente radial suave)
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 2, 32, 32, 31);
    gr.addColorStop(0, 'rgba(235,238,242,0.72)');
    gr.addColorStop(0.5, 'rgba(215,220,226,0.34)');
    gr.addColorStop(1, 'rgba(200,205,212,0)');
    x.fillStyle = gr; x.fillRect(0, 0, 64, 64);

    this.posH = new Float32Array(MAX_HUMO * 3);
    this.velH = new Float32Array(MAX_HUMO * 3);
    this.vidaH = new Float32Array(MAX_HUMO);
    const gH = new THREE.BufferGeometry();
    gH.setAttribute('position', new THREE.BufferAttribute(this.posH, 3).setUsage(THREE.DynamicDrawUsage));
    this.humo = new THREE.Points(gH, new THREE.PointsMaterial({
      map: new THREE.CanvasTexture(c),
      size: 1.85,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    }));
    this.humo.frustumCulled = false;
    this.humo.renderOrder = 4;
    escena.add(this.humo);

    this._M = new THREE.Matrix4();
    this._Q = new THREE.Quaternion();
    this._E = new THREE.Euler(0, 0, 0, 'YXZ');
    this._P = new THREE.Vector3();
    this._S = new THREE.Vector3(1, 1, 1);
    this._C = new THREE.Color();
  }

  _ponMarca(x, y, z, rumbo, largo, intensidad) {
    const i = this.idxM;
    this.idxM = (this.idxM + 1) % MAX_MARCAS;
    if (this.idxM === 0) this.llenoM = true;
    this._E.set(0, -rumbo, 0);
    this._M.compose(
      this._P.set(x, y + 0.035, z),
      this._Q.setFromEuler(this._E),
      this._S.set(1, 1, Math.max(0.45, Math.min(2.6, largo)))
    );
    this.marcas.setMatrixAt(i, this._M);
    const tono = 0.07 + (1 - Math.min(1, intensidad)) * 0.24;
    this.marcas.setColorAt(i, this._C.setRGB(tono, tono, tono));
    this.marcas.count = this.llenoM ? MAX_MARCAS : this.idxM;
    this.marcas.instanceMatrix.needsUpdate = true;
    if (this.marcas.instanceColor) this.marcas.instanceColor.needsUpdate = true;
  }

  _ponHumo(x, y, z, vx, vz) {
    const i = this.idxH;
    this.idxH = (this.idxH + 1) % MAX_HUMO;
    this.posH[i * 3] = x + (Math.random() - 0.5) * 0.22;
    this.posH[i * 3 + 1] = y + 0.16;
    this.posH[i * 3 + 2] = z + (Math.random() - 0.5) * 0.22;
    this.velH[i * 3] = vx * 0.18 + (Math.random() - 0.5) * 0.8;
    this.velH[i * 3 + 1] = 0.9 + Math.random() * 0.9;
    this.velH[i * 3 + 2] = vz * 0.18 + (Math.random() - 0.5) * 0.8;
    this.vidaH[i] = 1.0;
  }

  actualizar(dt, flota, mojado = 0, viento = null) {
    this._timerH += dt;
    const emiteHumo = this._timerH >= 0.032;
    if (emiteHumo) this._timerH = 0;

    for (const v of flota) {
      if (v.aire || v.duerme) continue;
      const derr = v.derrape || 0;
      const pat = v.patina || 0;
      const bloq = v.bloqueo || 0;
      const maxI = Math.max(derr, pat, bloq);
      if (maxI < 0.16) continue;

      const s = Math.sin(v.rumbo), c = Math.cos(v.rumbo);
      const ejes = v.M.ejes; // [rxFront, zFront, rxRear, zRear]
      const largo = Math.max(0.5, v.vel * dt * 1.45);
      const ang = v.vel > 1.5 ? Math.atan2(v.vx, -v.vz) : v.rumbo;
      const humoF = Math.max(0, (maxI - 0.22) * (1 - mojado * 0.75));

      // Eje trasero (derrape, freno de mano, aceleración fuerte)
      for (const lado of [-1, 1]) {
        const lx = ejes[2] * lado, lz = ejes[3];
        const wx = v.x + c * lx - s * lz;
        const wz = v.z + s * lx + c * lz;
        const lx0 = v._hx ? v._hx[lado + 1] : null, lz0 = v._hz ? v._hz[lado + 1] : null;
        if (lx0 == null || (wx - lx0) ** 2 + (wz - lz0) ** 2 > 0.14) {
          this._ponMarca(wx, v.y, wz, ang, largo, maxI * (1 - mojado * 0.45));
          v._hx = v._hx || []; v._hz = v._hz || [];
          v._hx[lado + 1] = wx; v._hz[lado + 1] = wz;
        }
        if (emiteHumo && humoF > 0.08) this._ponHumo(wx, v.y, wz, v.vx, v.vz);
      }

      // Eje delantero (solo en frenado brusco / bloqueo)
      if (bloq > 0.25 && v.vel > 4) {
        for (const lado of [-1, 1]) {
          const lx = ejes[0] * lado, lz = ejes[1];
          const wx = v.x + c * lx - s * lz;
          const wz = v.z + s * lx + c * lz;
          this._ponMarca(wx, v.y, wz, ang, largo, bloq * 0.9);
          if (emiteHumo && humoF > 0.15) this._ponHumo(wx, v.y, wz, v.vx, v.vz);
        }
      }
    }

    // Actualiza partículas de humo activas
    let vivos = false;
    const vxW = viento ? viento.x * 0.35 : 0.3, vzW = viento ? viento.y * 0.35 : 0.15;
    for (let i = 0; i < MAX_HUMO; i++) {
      if (this.vidaH[i] <= 0) {
        this.posH[i * 3 + 1] = -9999;
        continue;
      }
      vivos = true;
      this.vidaH[i] -= dt * 1.15;
      this.velH[i * 3] += (vxW - this.velH[i * 3]) * dt * 1.5;
      this.velH[i * 3 + 2] += (vzW - this.velH[i * 3 + 2]) * dt * 1.5;
      this.posH[i * 3] += this.velH[i * 3] * dt;
      this.posH[i * 3 + 1] += this.velH[i * 3 + 1] * dt;
      this.posH[i * 3 + 2] += this.velH[i * 3 + 2] * dt;
    }
    this.humo.visible = vivos;
    if (vivos) this.humo.geometry.attributes.position.needsUpdate = true;
  }
}
