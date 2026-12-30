// DistantTerrain: cordillera sur y cono nevado del Volcán Cotopaxi en el horizonte de Quito.
// Soporta cargar heightmap real (assets/terrain/cotopaxi_dem.png) y textura satelital
// (assets/terrain/cotopaxi_tex.jpg); si no existen, genera un relieve procedural realista.
import * as THREE from 'three';
import { BASE } from './datos.js';
import { U } from './ciudad.js';

function ruido2(x, y) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}
function ruidoSuave(x, y) {
  const ix = Math.floor(x), iy = Math.floor(y);
  const fx = x - ix, fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  const a = ruido2(ix, iy), b = ruido2(ix + 1, iy);
  const c = ruido2(ix, iy + 1), d = ruido2(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}
function fbm(x, y, oct = 5) {
  let s = 0, a = 0.5, f = 1;
  for (let i = 0; i < oct; i++) {
    s += a * ruidoSuave(x * f, y * f);
    f *= 2.04;
    a *= 0.5;
  }
  return s;
}

export class DistantTerrain {
  constructor(escena) {
    this.escena = escena;
    this.malla = null;
    this.grupo = new THREE.Group();
    this.grupo.name = 'distant_terrain_cotopaxi';
    escena.add(this.grupo);
    this.cargado = false;
  }

  async cargar() {
    const loader = new THREE.TextureLoader();
    const demUrl = `${BASE}terrain/cotopaxi_dem.png`;
    const texUrl = `${BASE}terrain/cotopaxi_tex.jpg`;

    const [dem, tex] = __COTOPAXI__ ? await Promise.all([
      loader.loadAsync(demUrl).catch(() => null),
      loader.loadAsync(texUrl).catch(() => null),
    ]) : [null,null];

    if (dem && tex) {
      tex.colorSpace = THREE.SRGBColorSpace;
      this._crearMalla(dem, tex, 14500, -1400, true);
    } else {
      const proc = this._generarProcedural();
      this._crearMalla(proc.dem, proc.tex, 12800, -1400, false);
    }
    this.cargado = true;
    return this;
  }

  _generarProcedural() {
    const W = 256, H = 192;
    const cDem = document.createElement('canvas'); cDem.width = W; cDem.height = H;
    const xDem = cDem.getContext('2d'), imDem = xDem.createImageData(W, H);
    const cTex = document.createElement('canvas'); cTex.width = W; cTex.height = H;
    const xTex = cTex.getContext('2d'), imTex = xTex.createImageData(W, H);

    // Coordenadas normalizadas: Cotopaxi ligeramente al este-sureste en el horizonte sur
    const cx = 0.54, cy = 0.42;

    for (let j = 0; j < H; j++) {
      const v = j / (H - 1);
      for (let i = 0; i < W; i++) {
        const u = i / (W - 1);
        const dx = (u - cx) * 1.45, dy = (v - cy) * 1.05;
        const r = Math.hypot(dx, dy);
        const ang = Math.atan2(dy, dx);

        // Cono estratovolcánico del Cotopaxi con leve cráter truncado y laderas estriadas
        const estria = (fbm(ang * 4.5 + 1.3, r * 14.0, 3) - 0.5) * 0.08 * Math.min(1, r * 4);
        const cono = Math.max(0, 1 - Math.pow(r / 0.28, 1.15));
        let hCone = Math.pow(cono, 1.42) * 0.96 + estria * cono;
        if (r < 0.028) hCone -= (0.028 - r) * 1.8; // ligero cráter en la cumbre

        // Cordillera de los Andes (Rumiñahui, Pasochoa, Illinizas flanqueando el horizonte)
        const cord = fbm(u * 6.5 + 2.1, v * 4.2 + 0.7, 5);
        const lomaDer = Math.exp(-Math.pow((u - 0.24) / 0.16, 2) - Math.pow((v - 0.52) / 0.22, 2)) * 0.48;
        const lomaIzq = Math.exp(-Math.pow((u - 0.80) / 0.18, 2) - Math.pow((v - 0.48) / 0.24, 2)) * 0.44;
        const falda = Math.sin(v * Math.PI) * Math.sin(u * Math.PI);
        const hBase = (0.14 + cord * 0.28 + lomaDer + lomaIzq) * Math.pow(falda, 0.55);

        const h = Math.max(0, Math.min(1, Math.max(hBase, hCone + hBase * 0.28)));
        const hByte = Math.round(h * 255);
        const k = (j * W + i) * 4;
        imDem.data[k] = imDem.data[k + 1] = imDem.data[k + 2] = hByte;
        imDem.data[k + 3] = 255;

        // Textura satelital: páramo verde-oliva -> roca volcánica gris/parda -> nieve/glaciar blanco-azulado
        const ruidoNie = fbm(u * 22.0, v * 22.0, 3);
        const nieve = hCone > 0.36 ? Math.max(0, Math.min(1, (h - 0.54 + (ruidoNie - 0.5) * 0.11 + estria * 0.6) / 0.13)) : 0;
        const roca = Math.max(0, Math.min(1, (h - 0.30 + (ruidoNie - 0.5) * 0.08) / 0.16));

        // Colores base (en sRGB antes de perspectiva atmosférica por FogExp2)
        let cr = 56 + cord * 38, cg = 68 + cord * 32, cb = 52 + cord * 18; // páramo / bosque andino
        cr = cr * (1 - roca) + (98 + ruidoNie * 26) * roca;
        cg = cg * (1 - roca) + (92 + ruidoNie * 22) * roca;
        cb = cb * (1 - roca) + (96 + ruidoNie * 24) * roca;
        cr = cr * (1 - nieve) + 238 * nieve;
        cg = cg * (1 - nieve) + 244 * nieve;
        cb = cb * (1 - nieve) + 252 * nieve;

        imTex.data[k] = Math.min(255, Math.max(0, Math.round(cr)));
        imTex.data[k + 1] = Math.min(255, Math.max(0, Math.round(cg)));
        imTex.data[k + 2] = Math.min(255, Math.max(0, Math.round(cb)));
        imTex.data[k + 3] = 255;
      }
    }

    xDem.putImageData(imDem, 0, 0);
    xTex.putImageData(imTex, 0, 0);

    const dem = new THREE.CanvasTexture(cDem);
    const tex = new THREE.CanvasTexture(cTex);
    tex.colorSpace = THREE.SRGBColorSpace;
    dem.anisotropy = 4;
    tex.anisotropy = 4;
    return { dem, tex };
  }

  _crearMalla(dem, tex, escAltura, baseY, esReal) {
    // Ubicado al sur (+Z) a distancia realista en el horizonte visible desde Quito
    const ancho = esReal ? 86000 : 78000;
    const fondo = esReal ? 52000 : 46000;
    const geo = new THREE.PlaneGeometry(ancho, fondo, 192, 128);
    geo.rotateX(-Math.PI / 2);

    const mat = new THREE.MeshStandardMaterial({
      map: tex,
      displacementMap: dem,
      displacementScale: escAltura,
      roughness: 0.94,
      metalness: 0.02,
      emissive: 0x0b1528,
      emissiveIntensity: 0,
      fog: true,
      envMapIntensity: 0.25,
    });

    // Perspectiva atmosférica azulada suave que respeta el ciclo día/noche
    mat.onBeforeCompile = (s) => {
      s.uniforms.uNoche = U.noche;
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform float uNoche;')
        .replace(
          '#include <fog_fragment>',
          `#include <fog_fragment>
           #ifdef USE_FOG
             float dHor = clamp(vFogDepth / 68000.0, 0.0, 1.0);
             vec3 azulDia = vec3(0.58, 0.72, 0.90) * (1.0 - uNoche * 0.90);
             vec3 tinteAndes = mix(fogColor, azulDia, 0.35 * (1.0 - uNoche * 0.75));
             gl_FragColor.rgb = mix(gl_FragColor.rgb, tinteAndes, dHor * 0.42);
           #endif`
        );
    };
    mat.customProgramCacheKey = () => 'cotopaxi_andes';

    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(6000, baseY, 44000);
    mesh.frustumCulled = false;
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    mesh.renderOrder = 6;
    this.malla = mesh;
    this.grupo.add(mesh);
  }

  actualizar(camara, sol, noche) {
    if (!this.malla) return;
    // La nieve responde con suavidad al ciclo día/noche y mantiene silueta azulada
    this.malla.material.emissiveIntensity = noche * 0.35;
    if (camara) {
      // Mantiene el horizonte lejano centrado en X relativo leve para efecto paralaje real
      this.malla.position.x = 6000 + camara.position.x * 0.05;
    }
    void sol;
  }

  dispose() {
    if (!this.malla) return;
    this.malla.geometry.dispose();
    this.malla.material.map?.dispose();
    this.malla.material.displacementMap?.dispose();
    this.malla.material.dispose();
    this.grupo.remove(this.malla);
    this.malla = null;
  }
}
