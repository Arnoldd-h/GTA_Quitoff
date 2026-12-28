// Iluminacion basada en imagen (IBL) dinamica a partir del cielo procedural o HDRI opcional.
import * as THREE from 'three';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { U } from './ciudad.js';
import { BASE } from './datos.js';

const VERT_CIELO = `
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const FRAG_CIELO = `
uniform float noche;
uniform vec3 horizonte, cenit, soldir, colorSol;
varying vec3 vDir;

void main() {
  vec3 r = normalize(vDir);
  float h = max(r.y, 0.0);
  vec3 c = mix(horizonte, cenit, smoothstep(0.0, 0.55, h));
  float sd = length(soldir);
  vec3 sdir = sd > 0.0001 ? soldir / sd : vec3(0.0, 1.0, 0.0);
  c += colorSol * pow(max(dot(r, sdir), 0.0), 90.0) * 1.6;
  vec3 suelo = vec3(0.16, 0.16, 0.17) * (1.0 - noche * 0.8);
  vec3 col = r.y < 0.0 ? mix(c, suelo, min(1.0, -r.y * 5.0)) : c;
  gl_FragColor = vec4(col, 1.0);
}
`;

function distColor(a, b) {
  return Math.hypot(a.r - b.r, a.g - b.g, a.b - b.b);
}

export class EntornoIBL {
  constructor(renderer, escena) {
    this.renderer = renderer;
    this.escena = escena;
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.pmrem.compileEquirectangularShader();

    this.micro = new THREE.Scene();
    this._geo = new THREE.SphereGeometry(10, 16, 12);
    this._mat = new THREE.ShaderMaterial({
      uniforms: {
        noche: U.noche,
        horizonte: U.horizonte,
        cenit: U.cenit,
        soldir: U.soldir,
        colorSol: U.colorSol,
      },
      vertexShader: VERT_CIELO,
      fragmentShader: FRAG_CIELO,
      side: THREE.BackSide,
      depthWrite: false,
      toneMapped: false,
    });
    this.micro.add(new THREE.Mesh(this._geo, this._mat));

    this.envTex = null;
    this.timer = 0;
    this.ultimoCenit = new THREE.Color();
    this.ultimoHor = new THREE.Color();
    this.ultimaNoche = -1;
    this.tieneHDR = false;
    this.objetos = [];
    this.mats = [];
    this.intensidad = 0.85;
  }

  /** Registra un objeto 3D (por ej. Personaje) para aplicar el envMap a sus materiales PBR sin interferir con MeshLambertMaterial. */
  registrar(obj) {
    if (!obj || this.objetos.includes(obj)) return;
    this.objetos.push(obj);
    obj.traverse((o) => {
      if (!o.isMesh || !o.material) return;
      const list = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of list) {
        if ((m.isMeshStandardMaterial || m.isMeshPhysicalMaterial) && !this.mats.includes(m)) this.mats.push(m);
      }
    });
    this._aplicar(true);
  }

  _aplicar(fuerza = false) {
    const tex = this.envTex ? this.envTex.texture : null;
    for (const m of this.mats) {
      if (fuerza && m.envMap !== tex) { m.envMap = tex; m.needsUpdate = true; }
      m.envMapIntensity = this.intensidad;
    }
  }

  async cargarHDR(ruta = BASE + 'env/cielo.hdr') {
    try {
      const hdr = await new HDRLoader().loadAsync(ruta);
      const rt = this.pmrem.fromEquirectangular(hdr);
      hdr.dispose();
      if (this.envTex) this.envTex.dispose();
      this.envTex = rt;
      this.tieneHDR = true;
      this._aplicar(true);
    } catch {
      this.tieneHDR = false;
      this.regenerar();
    }
  }

  regenerar() {
    if (this.tieneHDR) return;
    const rt = this.pmrem.fromScene(this.micro, 0.04);
    if (this.envTex) this.envTex.dispose();
    this.envTex = rt;
    this._aplicar(true);
    this.ultimoCenit.copy(U.cenit.value);
    this.ultimoHor.copy(U.horizonte.value);
    this.ultimaNoche = U.noche.value;
    this.timer = 0;
  }

  actualizar(dt) {
    this.intensidad = Math.max(
      0.08,
      THREE.MathUtils.lerp(0.85, 0.32, U.noche.value) - U.mojado.value * 0.15
    );
    this._aplicar();
    if (this.tieneHDR) return;

    this.timer += dt;
    if (this.timer < 4.0) return;

    const cambio =
      Math.abs(U.noche.value - this.ultimaNoche) > 0.06 ||
      distColor(U.cenit.value, this.ultimoCenit) > 0.06 ||
      distColor(U.horizonte.value, this.ultimoHor) > 0.06;

    if (cambio) this.regenerar();
  }

  dispose() {
    if (this.envTex) {
      if (this.escena && this.escena.environment === this.envTex.texture) {
        this.escena.environment = null;
      }
      this.envTex.dispose();
      this.envTex = null;
    }
    if (this.pmrem) {
      this.pmrem.dispose();
      this.pmrem = null;
    }
    if (this._geo) {
      this._geo.dispose();
      this._geo = null;
    }
    if (this._mat) {
      this._mat.dispose();
      this._mat = null;
    }
  }
}
