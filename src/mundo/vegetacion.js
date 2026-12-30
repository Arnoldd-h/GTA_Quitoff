// Vegetacion 3D en GPU hasta 1 km (1000 m) a la redonda mediante 3 anillos LOD concéntricos
// guiada por ortofoto satelital de Quito (assets/ciudad/bioma_sat.png).
//   Anillo 0 (0..88 m):     briznas 3D individuales curvas + matorral/helechos/sigse cercanos
//   Anillo 1 (76..340 m):   matas densas de media distancia asentadas a la pendiente
//   Anillo 2 (310..1000 m): manto 3D de pradera/pajonal/ladera hasta 1 km a la redonda (ideal también desde el helicóptero)
import * as THREE from 'three';
import { BASE } from './datos.js';
import { U, LUZ } from './ciudad.js';
import { subeParte } from './objetos.js';
import { aire, actualizarAire, VIENTO } from './follaje.js';

const PRESETS = {
  baja: {
    cerca: { max: 3500,  rMin: 0,   rMax: 58,   paso: 1.50, escXZ: 1.0,  escY: 1.0, umbralMov: 7 },
    medio: { max: 4000,  rMin: 48,  rMax: 260,  paso: 5.50, escXZ: 3.1,  escY: 1.35, umbralMov: 24 },
    lejos: { max: 5000,  rMin: 240, rMax: 1000, paso: 18.0, escXZ: 8.8,  escY: 1.85, umbralMov: 75 },
    mato:  { max: 0 },
  },
  media: {
    cerca: { max: 9000,  rMin: 0,   rMax: 72,   paso: 1.15, escXZ: 1.0,  escY: 1.0, umbralMov: 7 },
    medio: { max: 10000, rMin: 62,  rMax: 320,  paso: 4.30, escXZ: 2.8,  escY: 1.35, umbralMov: 24 },
    lejos: { max: 11000, rMin: 295, rMax: 1000, paso: 13.8, escXZ: 7.4,  escY: 1.80, umbralMov: 70 },
    mato:  { max: 1100 },
  },
  alta: {
    cerca: { max: 15500, rMin: 0,   rMax: 84,   paso: 0.98, escXZ: 1.05, escY: 1.02, umbralMov: 7 },
    medio: { max: 15500, rMin: 72,  rMax: 350,  paso: 3.75, escXZ: 2.6,  escY: 1.38, umbralMov: 24 },
    lejos: { max: 16500, rMin: 320, rMax: 1000, paso: 11.4, escXZ: 6.6,  escY: 1.80, umbralMov: 68 },
    mato:  { max: 2000 },
  },
  ultra: {
    cerca: { max: 22000, rMin: 0,   rMax: 92,   paso: 0.88, escXZ: 1.08, escY: 1.05, umbralMov: 6.5 },
    medio: { max: 20000, rMin: 80,  rMax: 370,  paso: 3.45, escXZ: 2.5,  escY: 1.40, umbralMov: 22 },
    lejos: { max: 22000, rMin: 340, rMax: 1000, paso: 9.90, escXZ: 6.0,  escY: 1.82, umbralMov: 64 },
    mato:  { max: 3000 },
  },
};

function hash2(x, z) {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

// La siembra dura varios cuadros. Mientras se construye la siguiente, la cámara puede
// girar sobre la anterior. Los dos juegos de buffers se intercambian al terminar.
function prepararSiembra(malla) {
  const n = malla.instanceMatrix.count;
  const siembra = malla._copia || (malla._copia = {
    m: new Float32Array(16 * n), c: new Float32Array(3 * n),
    e: malla.geometry.attributes.aCelda ? new Float32Array(n) : null, lotes: [],
  });
  siembra.nLotes = 0;
  return siembra;
}

// Los lotes cuadrados contiguos permiten copiar tramos completos sin volver a recorrer
// cada brizna en cada cuadro. El margen cubre ancho, pendiente y flexión.
function agruparCelda(s, inicio, fin, margen, altura) {
  if (inicio === fin) return;
  const a = s.m;
  let minX = Infinity, minY = Infinity, minZ = Infinity;
  let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
  for (let o = 16 * inicio + 12; o < 16 * fin; o += 16) {
    minX = Math.min(minX, a[o]); maxX = Math.max(maxX, a[o]);
    minY = Math.min(minY, a[o + 1]); maxY = Math.max(maxY, a[o + 1]);
    minZ = Math.min(minZ, a[o + 2]); maxZ = Math.max(maxZ, a[o + 2]);
  }
  const j = s.nLotes++;
  const lote = s.lotes[j] || (s.lotes[j] = { caja: new THREE.Box3() });
  lote.caja.min.set(minX - margen, minY - margen * .55, minZ - margen);
  lote.caja.max.set(maxX + margen, maxY + altura + margen * .55, maxZ + margen);
  lote.hasta = fin;
}

function recortarMalla(malla, frustum, nueva = false) {
  const s = malla._base;
  if (!s) return;
  let cambio = nueva;
  for (let i = 0; i < s.nLotes; i++) {
    const lote = s.lotes[i], visible = !frustum || frustum.intersectsBox(lote.caja);
    if (visible !== lote.visible) { cambio = true; lote.visible = visible; }
  }
  if (!cambio) return;
  const matrices = malla.instanceMatrix, colores = malla.instanceColor, celdas = malla.geometry.attributes.aCelda;
  let n = 0, inicio = 0;
  for (let i = 0; i < s.nLotes; i++) {
    const lote = s.lotes[i];
    if (!lote.visible) { inicio = lote.hasta; continue; }
    if (i + 1 < s.nLotes && s.lotes[i + 1].visible) continue;
    const fin = lote.hasta;
    matrices.array.set(s.m.subarray(inicio * 16, fin * 16), n * 16);
    colores.array.set(s.c.subarray(inicio * 3, fin * 3), n * 3);
    if (celdas) celdas.array.set(s.e.subarray(inicio, fin), n);
    n += fin - inicio;
  }
  malla.count = n; malla.visible = n > 0;
  subeParte(matrices, n); subeParte(colores, n);
  if (celdas) subeParte(celdas, n);
}

function publicarSiembra(malla, n, frustum) {
  const anterior = malla._base;
  malla._base = malla._copia; malla._copia = anterior;
  malla.userData.total = n;
  recortarMalla(malla, frustum, true);
}

/** Mata 3D cercana: 5 hojas curvas orgánicas (25 triángulos) */
function crearGeometriaPasto(hojas = 5, nivelesIntermedios = 2, radioCluster = 0.11) {
  const pos = [], nor = [], uvs = [], idx = [];
  for (let b = 0; b < hojas; b++) {
    const ang = (b / hojas) * Math.PI * 2 + b * 0.67;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const distBase = b === 0 ? 0.01 : radioCluster * (0.65 + (b % 3) * 0.28);
    const ox = ca * distBase, oz = sa * distBase;
    const curva = 0.16 + (b % 3) * 0.075;
    const alto = 0.78 + ((b * 37) % 11) / 11 * 0.36;
    const ancho = (hojas <= 3 ? 0.085 : 0.054) + (b % 2) * 0.015;
    const tx = -sa, tz = ca;

    const base = pos.length / 3;
    const niveles = nivelesIntermedios === 2
      ? [[0.0, 1.0, 0.0], [0.34, 0.78, 0.22], [0.68, 0.46, 0.62]]
      : [[0.0, 1.0, 0.0], [0.52, 0.62, 0.42]];

    for (const [t, wf, cf] of niveles) {
      const y = t * alto;
      const r = curva * cf;
      const cx = ox + ca * r, cz = oz + sa * r;
      const w = ancho * wf;
      pos.push(cx - tx * w, y, cz - tz * w);
      pos.push(cx + tx * w, y, cz + tz * w);
      nor.push(ca * 0.32 - tx * 0.22, 0.90, sa * 0.32 - tz * 0.22);
      nor.push(ca * 0.32 + tx * 0.22, 0.90, sa * 0.32 + tz * 0.22);
      uvs.push(0, t, 1, t);
    }
    const tipIdx = pos.length / 3;
    pos.push(ox + ca * curva * 1.12, alto, oz + sa * curva * 1.12);
    nor.push(ca * 0.38, 0.92, sa * 0.38);
    uvs.push(0.5, 1.0);

    for (let s = 0; s < niveles.length - 1; s++) {
      const k = base + s * 2;
      idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
    const last = base + (niveles.length - 1) * 2;
    idx.push(last, last + 1, tipIdx);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(idx);
  return g;
}

function crearAtlasMatorral() {
  const S = 256, M = S / 2;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const x = c.getContext('2d');
  x.clearRect(0, 0, S, S);

  const celda = (cx, cy, tipo) => {
    x.save();
    x.beginPath();
    x.rect(cx, cy, M, M);
    x.clip();
    const bx = cx + M * 0.5, by = cy + M * 0.98;

    if (tipo === 0) {
      for (let i = 0; i < 26; i++) {
        const a = -Math.PI * 0.5 + (hash2(i, 1.3) - 0.5) * 1.32;
        const L = M * (0.40 + hash2(i, 4.7) * 0.46);
        const ex = bx + Math.cos(a) * L, ey = by + Math.sin(a) * L;
        x.strokeStyle = `rgb(${110 + (i % 4) * 14},${146 + (i % 5) * 14},${74 + (i % 3) * 10})`;
        x.lineWidth = 2.2;
        x.beginPath(); x.moveTo(bx + (hash2(i, 9.1) - 0.5) * 14, by);
        x.quadraticCurveTo((bx + ex) * 0.5 + (hash2(i, 2.2) - 0.5) * 12, (by + ey) * 0.5, ex, ey);
        x.stroke();
        for (let k = 2; k <= 6; k++) {
          const t = k / 6.5;
          const lx = bx + (ex - bx) * t, ly = by + (ey - by) * t;
          x.fillStyle = `rgb(${132 + ((i + k) % 5) * 17},${174 + ((i + k) % 4) * 15},${84 + (k % 3) * 12})`;
          x.beginPath();
          x.ellipse(lx, ly, 7.0 * (1 - t * 0.35), 3.0, a + (k % 2 ? 0.55 : -0.55), 0, Math.PI * 2);
          x.fill();
        }
      }
    } else if (tipo === 1) {
      for (let i = 0; i < 32; i++) {
        const spread = (i / 31 - 0.5) * 1.42;
        const L = M * (0.48 + hash2(i, 3.1) * 0.44);
        const ex = bx + Math.sin(spread) * L * 0.68, ey = by - Math.cos(spread * 0.7) * L;
        x.strokeStyle = `rgb(${172 + (i % 4) * 16},${170 + (i % 4) * 14},${102 + (i % 3) * 12})`;
        x.lineWidth = 2.0;
        x.beginPath(); x.moveTo(bx + spread * 9, by);
        x.quadraticCurveTo(bx + spread * L * 0.24, by - L * 0.62, ex, ey);
        x.stroke();
        if (i % 3 === 0) {
          x.fillStyle = 'rgba(232, 224, 182, 0.92)';
          x.beginPath();
          x.ellipse(ex, ey, 3.1, 10.0, spread * 0.65, 0, Math.PI * 2);
          x.fill();
        }
      }
    } else if (tipo === 2) {
      for (let i = 0; i < 11; i++) {
        const spread = (i / 10 - 0.5) * 1.35;
        const L = M * (0.46 + hash2(i, 6.4) * 0.42);
        const ex = bx + Math.sin(spread) * L * 0.65, ey = by - Math.cos(spread * 0.75) * L;
        x.strokeStyle = 'rgb(94, 144, 72)';
        x.lineWidth = 2.0;
        x.beginPath(); x.moveTo(bx, by); x.quadraticCurveTo(bx + spread * 14, by - L * 0.55, ex, ey); x.stroke();
        for (let k = 2; k <= 9; k++) {
          const t = k / 9.5;
          const lx = bx + (ex - bx) * t, ly = by + (ey - by) * t;
          const sz = (1 - t * 0.65) * 9.0;
          x.fillStyle = `rgb(${110 + (k % 3) * 16},${166 + (k % 4) * 14},${82 + (k % 2) * 12})`;
          for (const sgn of [-1, 1]) {
            x.beginPath();
            x.ellipse(lx + sgn * sz * 0.55, ly, sz, 2.4, spread + sgn * 0.45, 0, Math.PI * 2);
            x.fill();
          }
        }
      }
    } else {
      for (let i = 0; i < 26; i++) {
        const spread = (hash2(i, 8.2) - 0.5) * 1.35;
        const L = M * (0.38 + hash2(i, 5.5) * 0.44);
        const ex = bx + Math.sin(spread) * L * 0.62, ey = by - Math.cos(spread * 0.7) * L;
        x.strokeStyle = `rgb(${116 + (i % 4) * 14},${166 + (i % 4) * 15},${76})`;
        x.lineWidth = 2.3;
        x.beginPath(); x.moveTo(bx + spread * 10, by); x.quadraticCurveTo(bx + spread * 16, by - L * 0.5, ex, ey); x.stroke();
        if (i % 3 === 0) {
          x.fillStyle = i % 6 === 0 ? 'rgb(250, 214, 56)' : 'rgb(244, 242, 224)';
          x.beginPath(); x.arc(ex, ey, 4.0, 0, Math.PI * 2); x.fill();
        }
      }
    }
    x.restore();
  };

  celda(0, 0, 0); celda(M, 0, 1); celda(0, M, 2); celda(M, M, 3);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function crearGeometriaMatorral() {
  const g = new THREE.BufferGeometry();
  const pos = [], nor = [], uvs = [], idx = [];
  for (let p = 0; p < 3; p++) {
    const a = (p / 3) * Math.PI;
    const ca = Math.cos(a) * 0.46, sa = Math.sin(a) * 0.46;
    const b = pos.length / 3;
    // Un pliegue central mantiene el tallo erguido aunque se doble la punta.
    for (const h of [0, .48, 1]) {
      const r = 1 + .08 * h;
      pos.push(-ca * r, h, -sa * r, ca * r, h, sa * r);
      nor.push(0, 1, 0, 0, 1, 0);
      uvs.push(0, h, 1, h);
    }
    for (const i of [b, b + 2]) idx.push(i, i + 1, i + 3, i, i + 3, i + 2);
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(idx);
  return g;
}

export class Vegetacion {
  constructor(escena, suelo) {
    this.escena = escena;
    this.suelo = suelo;
    this.calidad = 'alta';
    this.biomaData = null;
    this.biomaW = 0;
    this.biomaH = 0;

    this.centroCerca = { x: 1e9, z: 1e9 };
    this.centroMedio = { x: 1e9, z: 1e9 };
    this.centroLejos = { x: 1e9, z: 1e9 };
    this._nTes = -1;
    this._viejo = [true, true, true];

    this.uFoco = { value: new THREE.Vector4(0, 0, 0, 1.5) };
    this.uRangos = {
      cerca: { value: new THREE.Vector2(0, 84) },
      medio: { value: new THREE.Vector2(72, 350) },
      lejos: { value: new THREE.Vector2(320, 1000) },
    };

    this.grupo = new THREE.Group();
    this.grupo.name = 'vegetacion_3d_1km';
    escena.add(this.grupo);

    this._crearMallas();
  }

  _crearMaterial({ clave, uRango, esMatorral = false, mapa = null }) {
    const cerca = uRango === this.uRangos.cerca;
    const lejos = uRango === this.uRangos.lejos;
    const mat = new THREE.MeshLambertMaterial({
      color: 0xffffff,
      map: mapa,
      alphaTest: esMatorral ? 0.40 : 0,
      side: THREE.DoubleSide,
    });

    mat.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, aire, {
        uNoche: U.noche,
        uSoldir: U.soldir,
        uColorSol: U.colorSol,
        uHorizonte: U.horizonte,
        uFoco: this.uFoco,
        uRango,
        luzM: U.luzM,
        luzO: U.luzO,
      });

      s.vertexShader = s.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
           ${lejos ? '' : VIENTO}
           uniform vec2 uRango;
           uniform vec4 uFoco;
           ${esMatorral ? 'attribute float aCelda;' : ''}
           varying float vAlt, vSombraRaiz, vBruma;
           varying vec3 vPosW;`
        )
        .replace(
          '#include <uv_vertex>',
          `#include <uv_vertex>
           ${esMatorral ? `{
             float cx = mod(aCelda, 2.0);
             float cy = floor(aCelda * 0.5);
             // CanvasTexture se invierte en Y al subirla. La fila de arriba ocupa v=.5..1.
             vMapUv = (vec2(cx, 1.0 - cy) + clamp(uv, 0.01, 0.99)) * 0.5;
           }` : ''}`
        )
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
           vec3 iPos = instanceMatrix[3].xyz;
           float dCam = length(iPos.xz - cameraPosition.xz);
           float fadeIn = uRango.x > 1.0 ? smoothstep(uRango.x * 0.86, uRango.x * 1.12, dCam) : 1.0;
           float fadeOut = 1.0 - smoothstep(uRango.y * 0.80, uRango.y, dCam);
           float escDist = fadeIn * fadeOut;
           transformed *= escDist;

           ${lejos ? '' : `
           if (dCam < 220. && uv.y > 0.) {
             float flex = uv.y * uv.y;
             vec2 empuje = rafaga(iPos.xz) * ${esMatorral ? '.32' : '.48'};
             ${cerca ? `
             float detalle = detalleHojas(dCam);
             if (detalle > 0.) {
               // La altura normalizada identifica cada hoja y es igual en sus dos bordes.
               float hoja = ${esMatorral ? 'aCelda * 2.73' : 'position.y / uv.y * 19.'};
               float pulso = sin(dot(iPos.xz, vec2(1.1, .9)) + hoja + uTiempo * 6.4);
               empuje *= 1. + pulso * (.23 + .15 * uPrecipitacion) * detalle;
             }
             // Presión radial de pies y ruedas. El rotor añade una componente tangencial.
             vec2 df = iPos.xz - uFoco.xz;
             float distF = length(df);
             float dyF = abs(iPos.y - uFoco.y);
             if (distF < uFoco.w && dyF < uFoco.w * 1.8) {
               float emp = (1. - distF / uFoco.w) * (1. - dyF / (uFoco.w * 1.8));
               vec2 radial = df / max(distF, .02);
               if (uFoco.w > 4.) {
                 radial += vec2(-radial.y, radial.x) * (.42 + .17 * sin(8. * uTiempo - 3. * distF));
               }
               empuje = mix(empuje, radial * .82, emp * emp);
               transformed.y *= 1. - emp * emp * .57 * uv.y;
             }` : 'flex *= 1. - smoothstep(95., 220., dCam);'}
             transformed.xz += alEjeLocal(empuje * flex * escDist, instanceMatrix);
             transformed.y *= 1. - flex * (.47 * dot(empuje, empuje) + .055 * uMojado + .05 * uPrecipitacion);
           }
           `}

           vAlt = uv.y;
           vSombraRaiz = mix(0.38, 1.16, smoothstep(0.0, 0.88, uv.y));
           vBruma = smoothstep(220.0, 1000.0, dCam) * 0.26;
           vPosW = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;`
        );

      s.fragmentShader = s.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
           ${LUZ}
           uniform float uMojado, uNoche;
           uniform vec3 uSoldir, uColorSol, uHorizonte;
           varying float vAlt, vSombraRaiz, vBruma;
           varying vec3 vPosW;`
        )
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
           diffuseColor.rgb *= vSombraRaiz * (1.0 - 0.26 * uMojado);`
        )
        .replace(
          '#include <emissivemap_fragment>',
          `#include <emissivemap_fragment>
           vec3 vd = normalize(vPosW - cameraPosition);
           float contra = pow(max(dot(vd, uSoldir), 0.0), 3.2) * (1.0 - uNoche);
           totalEmissiveRadiance += diffuseColor.rgb * uColorSol * contra * vAlt * 0.48;
           if (uNoche > 0.01) {
             totalEmissiveRadiance += diffuseColor.rgb * farolas(vPosW, vec3(0.0, 1.0, 0.0)) * uNoche * 1.35;
           }`
        )
        .replace(
          '#include <opaque_fragment>',
          `outgoingLight = mix(outgoingLight, uHorizonte, vBruma * (1.0 - uNoche * 0.65));
           #include <opaque_fragment>`
        );
    };
    mat.customProgramCacheKey = () => clave;
    return mat;
  }

  _crearInstanced(geo, mat, max, recibeSombra) {
    const im = new THREE.InstancedMesh(geo, mat, max);
    im.count = 0;
    im.userData.total = 0;
    im.frustumCulled = false;
    im.receiveShadow = recibeSombra;
    im.castShadow = false;
    im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    im.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3);
    im.instanceColor.setUsage(THREE.DynamicDrawUsage);
    return im;
  }

  _crearMallas() {
    const u = PRESETS.ultra;
    // Anillo 0: 5 hojas curvas detalladas
    this.pastoCerca = this._crearInstanced(
      crearGeometriaPasto(5, 2, 0.11),
      this._crearMaterial({ clave: 'veg_cerca_v2', uRango: this.uRangos.cerca }),
      u.cerca.max,
      true,
    );
    // Anillo 1: 4 hojas medianas más anchas
    this.pastoMedio = this._crearInstanced(
      crearGeometriaPasto(4, 1, 0.24),
      this._crearMaterial({ clave: 'veg_medio_v2', uRango: this.uRangos.medio }),
      u.medio.max,
      true,
    );
    // Anillo 2 (hasta 1000 m): 3 hojas amplias de bajo poligonaje para cubrir 1 km a 60 FPS
    this.pastoLejos = this._crearInstanced(
      crearGeometriaPasto(3, 1, 0.34),
      this._crearMaterial({ clave: 'veg_lejos_v2', uRango: this.uRangos.lejos }),
      u.lejos.max,
      false,
    );

    const geoM = crearGeometriaMatorral();
    this.mato = this._crearInstanced(
      geoM,
      this._crearMaterial({ clave: 'veg_mato_v2', uRango: this.uRangos.cerca, esMatorral: true, mapa: crearAtlasMatorral() }),
      u.mato.max,
      true,
    );
    this.aCelda = new THREE.InstancedBufferAttribute(new Float32Array(u.mato.max), 1);
    this.aCelda.setUsage(THREE.DynamicDrawUsage);
    geoM.setAttribute('aCelda', this.aCelda);

    this.pasto = this.pastoCerca; // alias compatible
    this.grupo.add(this.pastoCerca, this.pastoMedio, this.pastoLejos, this.mato);
  }

  async cargar(calidad = 'alta') {
    this.configurar(calidad);
    try {
      const r = await fetch(`${BASE}ciudad/bioma_sat.png`);
      if (r.ok && !(r.headers.get('content-type') || '').includes('html')) {
        const bmp = await createImageBitmap(await r.blob());
        const c = document.createElement('canvas');
        c.width = bmp.width; c.height = bmp.height;
        const ctx = c.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(bmp, 0, 0);
        bmp.close();
        this.biomaW = c.width;
        this.biomaH = c.height;
        this.biomaData = ctx.getImageData(0, 0, c.width, c.height).data;
      }
    } catch { /* fallback procedural */ }
    return this;
  }

  configurar(calidad) {
    this.calidad = PRESETS[calidad] ? calidad : 'alta';
    const p = PRESETS[this.calidad];
    this.uRangos.cerca.value.set(p.cerca.rMin, p.cerca.rMax);
    this.uRangos.medio.value.set(p.medio.rMin, p.medio.rMax);
    this.uRangos.lejos.value.set(p.lejos.rMin, p.lejos.rMax);
    this.centroCerca.x = this.centroMedio.x = this.centroLejos.x = 1e9; this._obra = null;
  }

  _biomaEn(x, z, capa, pend) {
    if (this.biomaData) {
      const u = Math.max(0, Math.min(0.999, (x + 3328) / 6400));
      const v = Math.max(0, Math.min(0.999, (z + 3840) / 7680));
      const i = ((Math.floor(v * this.biomaH) * this.biomaW) + Math.floor(u * this.biomaW)) * 4;
      const d = this.biomaData;
      return [d[i] / 255, d[i + 1] / 255, d[i + 2] / 255, d[i + 3] / 255];
    }
    const esParque = capa === 5 ? 1 : 0.25;
    const esLadera = capa === 6 ? 0.75 : 0.20;
    return [esParque, esLadera * Math.min(1, pend * 1.8), esLadera * 0.5, Math.min(1, pend * 1.4)];
  }

  /** Generador: se reparte entre cuadros (ver actualizar) y escribe en copias, que pasan a la malla al terminar. Rellena un anillo LOD de pasto (y opcionalmente el matorral cercano) asentando y alineando cada mata a la pendiente del piso. */
  *_poblarAnillo(malla, cfg, cx, cz, poblarMato = false) {
    const S = this.suelo;
    const { rMin, rMax, paso, max, escXZ: multXZ, escY: multY } = cfg;
    const pasto = prepararSiembra(malla), mato = poblarMato ? prepararSiembra(this.mato) : null;
    const { m: mp, c: cp } = pasto;
    const cfgM = PRESETS[this.calidad].mato;
    const { m: mm, c: cm, e: cel } = mato || {};

    let np = 0, nm = 0;
    const i0 = Math.floor((cx - rMax) / paso), i1 = Math.ceil((cx + rMax) / paso);
    const j0 = Math.floor((cz - rMax) / paso), j1 = Math.ceil((cz + rMax) / paso);
    const r2Min = rMin * rMin * 0.75, r2Max = rMax * rMax;
    const eN = Math.max(1.5, paso * 0.45);
    const margen = Math.max(2.5, 1.25 * multXZ + multY);

    const lado = 8;
    let bloque = 0;
    for (let z = j0; z <= j1; z += lado) for (let x = i0; x <= i1; x += lado) {
      if ((bloque++ & 3) === 0) yield;  // ceder cada 256 candidatos, también en zonas sin vegetación
      const inicioPasto = np, inicioMato = nm;
      const finX = Math.min(x + lado, i1 + 1), finZ = Math.min(z + lado, j1 + 1);
      for (let j = z; j < finZ; j++) for (let i = x; i < finX; i++) {
        if (np >= max && (!poblarMato || nm >= cfgM.max)) break;
        const hA = hash2(i * 1.13, j * 1.71);
        const hB = hash2(j * 2.31, i * 0.97);
        const wx = (i + 0.14 + hA * 0.72) * paso;
        const wz = (j + 0.14 + hB * 0.72) * paso;
        if (wx < -3318 || wx > 3062 || wz < -3830 || wz > 3830) continue;

        const dx = wx - cx, dz = wz - cz;
        const d2 = dx * dx + dz * dz;
        if (d2 < r2Min || d2 > r2Max) continue;

        const capa = S.clase(wx, wz);
        if (capa < 0 && (malla !== this.pastoLejos || !this.biomaData)) continue;
        // Si la tesela s_ está cargada (capa >= 0), exigir estrictamente césped (5) o bosque/ladera (6).
        // Más allá del radio de teselas cargadas (capa === -1, 700..1000 m), usar la ortofoto satelital real (bioma_sat.png)!
        if (capa >= 0 && capa !== 5 && capa !== 6) continue;

        if (S.ocupa(wx, wz)) continue;
        const yC = S.relieve(wx, wz);
        const dyX = S.relieve(wx + eN, wz) - yC;
        const dyZ = S.relieve(wx, wz + eN) - yC;
        const pend = Math.hypot(dyX, dyZ) / eN;
        if (pend > 1.28) continue; // pared vertical de peña/acantilado queda en roca de cangahua

        const [bKikuyo, bMato, bBosque, bPajonal] = this._biomaEn(wx, wz, capa < 0 ? 6 : capa, pend);
        if (capa < 0) {
          // Fuera de teselas cargadas (700..1000 m): plantar solo donde el satélite confirma cobertura vegetal real
          const cobSat = bKikuyo + bMato + bBosque + bPajonal * 0.75;
          if (cobSat < 0.36) continue;
        }

        const densSat = Math.max(capa === 5 ? 0.84 : (capa === 6 ? 0.48 : 0.38), bKikuyo + bMato * 0.95 + bBosque * 0.92 + bPajonal * 0.68);
        if (hash2(i * 3.77 + 5.1, j * 2.19 + 1.7) > densSat) continue;

        // Asiento exacto sobre el piso (+0.15 m de malla de suelo natural) con empotramiento proporcional al radio y pendiente
        const rHuella = 0.24 * multXZ;
        const yBase = yC + 0.13 - Math.min(1.35, pend * rHuella * 0.55 + 0.02);

        const ang = hA * Math.PI * 2;
        const co = Math.cos(ang), si = Math.sin(ang);

        let cr, cg, cb, escXZ, escY;
        if (bBosque > 0.45 && capa !== 5) {
          cr = 0.15 + hB * 0.06; cg = 0.29 + hA * 0.10; cb = 0.11 + hB * 0.04;
          escXZ = (0.86 + hB * 0.52) * multXZ; escY = (0.40 + hA * 0.34) * multY;
        } else if (bPajonal > 0.42 || pend > 0.60) {
          cr = 0.33 + hA * 0.13; cg = 0.35 + hB * 0.11; cb = 0.14 + hA * 0.05;
          escXZ = (0.90 + hA * 0.52) * multXZ; escY = (0.46 + hB * 0.40) * multY;
        } else if (bMato > 0.38 && capa !== 5) {
          cr = 0.20 + hA * 0.08; cg = 0.35 + hB * 0.11; cb = 0.12 + hA * 0.05;
          escXZ = (0.92 + hB * 0.50) * multXZ; escY = (0.42 + hA * 0.38) * multY;
        } else {
          cr = 0.21 + hA * 0.08; cg = 0.40 + hB * 0.12; cb = 0.13 + hA * 0.05;
          escXZ = (0.80 + hB * 0.40) * multXZ; escY = (0.25 + hA * 0.20) * multY;
        }
        const fPend = pend > 0.82 ? Math.max(0.48, 1 - (pend - 0.82) * 1.1) : 1;
        escY *= fPend;

        // Inclinar la base de la mata siguiendo parcialmente la pendiente del terreno para que nunca sobresalga un borde al aire
        const tiltX = Math.max(-0.55, Math.min(0.55, dyX / eN)) * 0.65;
        const tiltZ = Math.max(-0.55, Math.min(0.55, dyZ / eN)) * 0.65;

        if (np < max) {
          const o = np * 16;
          mp[o]     = co * escXZ;  mp[o + 1] = (co * tiltX - si * tiltZ) * escXZ; mp[o + 2]  = -si * escXZ; mp[o + 3]  = 0;
          mp[o + 4] = -tiltX * escY * 0.35; mp[o + 5] = escY;                     mp[o + 6]  = -tiltZ * escY * 0.35; mp[o + 7] = 0;
          mp[o + 8] = si * escXZ;  mp[o + 9] = (si * tiltX + co * tiltZ) * escXZ; mp[o + 10] = co * escXZ;  mp[o + 11] = 0;
          mp[o + 12] = wx;         mp[o + 13] = yBase;                            mp[o + 14] = wz;          mp[o + 15] = 1;
          cp[np * 3] = cr; cp[np * 3 + 1] = cg; cp[np * 3 + 2] = cb;
          np++;
        }

        if (poblarMato && nm < cfgM.max) {
          const probMato = capa === 6
            ? 0.10 + bMato * 0.22 + bBosque * 0.15 + bPajonal * 0.13
            : 0.02 + bMato * 0.05;
          if (hash2(i * 5.91, j * 4.13) < probMato) {
            // Verificar margen de 0.55 m para que el arbusto nunca invada bordillos ni asfalto
            const c1 = S.clase(wx + 0.55, wz), c2 = S.clase(wx - 0.55, wz), c3 = S.clase(wx, wz + 0.55), c4 = S.clase(wx, wz - 0.55);
            if ((c1 === 5 || c1 === 6) && (c2 === 5 || c2 === 6) && (c3 === 5 || c3 === 6) && (c4 === 5 || c4 === 6)) {
              const tipoCelda = bBosque > 0.45 ? 2 : (bPajonal > 0.38 || pend > 0.58) ? 1 : capa === 5 ? 3 : 0;
              const esM = tipoCelda === 3 ? (0.44 + hA * 0.26) : (0.74 + hB * 0.62);
              const eyM = (tipoCelda === 3 ? (0.34 + hB * 0.22) : (0.64 + hA * 0.60)) * fPend;
              const yMato = yC + 0.10 - Math.min(0.45, pend * esM * 0.45 + 0.03);
              const o = nm * 16;
              mm[o]     = co * esM; mm[o + 1] = (co * tiltX - si * tiltZ) * esM; mm[o + 2]  = -si * esM; mm[o + 3]  = 0;
              mm[o + 4] = 0;        mm[o + 5] = eyM;                             mm[o + 6]  = 0;         mm[o + 7]  = 0;
              mm[o + 8] = si * esM; mm[o + 9] = (si * tiltX + co * tiltZ) * esM; mm[o + 10] = co * esM;  mm[o + 11] = 0;
              mm[o + 12] = wx;      mm[o + 13] = yMato;                          mm[o + 14] = wz;        mm[o + 15] = 1;
              cm[nm * 3] = Math.min(1, cr * 2.1);
              cm[nm * 3 + 1] = Math.min(1, cg * 1.9);
              cm[nm * 3 + 2] = Math.min(1, cb * 2.0);
              cel[nm] = tipoCelda;
              nm++;
            }
          }
        }
      }
      agruparCelda(pasto, inicioPasto, np, margen, 1.2 * multY);
      if (mato) agruparCelda(mato, inicioMato, nm, 2.5, 1.4);
    }

    publicarSiembra(malla, np, this._frustum);
    if (poblarMato) publicarSiembra(this.mato, nm, this._frustum);
  }

  /** Recorta los tres anillos y el matorral antes del dibujo. El pasto solo recibe sombras. */
  recorta(camara) {
    camara.updateMatrixWorld();
    aire.uOjo.value.set(camara.position.x, camara.position.z);
    const vp = this._vp || (this._vp = new THREE.Matrix4());
    vp.multiplyMatrices(camara.projectionMatrix, camara.matrixWorldInverse);
    if (this._vpAnterior?.equals(vp)) return;
    (this._vpAnterior ||= new THREE.Matrix4()).copy(vp);
    const frustum = this._frustum || (this._frustum = new THREE.Frustum());
    frustum.setFromProjectionMatrix(vp, camara.coordinateSystem, camara.reversedDepth);
    for (const malla of this.grupo.children) recortarMalla(malla, frustum);
  }

  actualizar(fx, fy, fz, camPos, radioFoco = 1.6) {
    actualizarAire(camPos?.x ?? fx, camPos?.z ?? fz);
    this.uFoco.value.set(fx, fy, fz, radioFoco);
    const cx = camPos ? (fx * 0.65 + camPos.x * 0.35) : fx;
    const cz = camPos ? (fz * 0.65 + camPos.z * 0.35) : fz;
    const cfg = PRESETS[this.calidad];
    if (this.suelo.cambios !== this._nTes) { this._nTes = this.suelo.cambios; this._viejo = [true, true, true]; }   // llego o se fue una tesela: hay suelo nuevo que mirar
    const ya = performance.now(), v = this._viejo, T = this._hora || (this._hora = [-1e9, -1e9, -1e9]), anillos = [[this.pastoCerca, cfg.cerca, this.centroCerca, 400], [this.pastoMedio, cfg.medio, this.centroMedio, 900], [this.pastoLejos, cfg.lejos, this.centroLejos, 1800]];
    if (this._obra) { while (performance.now() - ya < 1.5) if (this._obra.next().done) { this._obra = null; break; } return; }   // milisegundo y medio por cuadro
    for (let i = 0; i < 3; i++) {   // de cerca a lejos, de uno en uno
      const [malla, c, o, ms] = anillos[i]; if (!(Math.hypot(cx - o.x, cz - o.z) > c.umbralMov || (v[i] && ya - T[i] > ms))) continue;
      o.x = cx; o.z = cz; v[i] = false; T[i] = ya; this._obra = this._poblarAnillo(malla, c, cx, cz, i === 0); return;
    }
  }
}
