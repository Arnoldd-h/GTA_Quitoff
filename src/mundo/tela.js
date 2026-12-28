// SistemaTela: simulación ligera de tela (pendones/banderines y toldos) en vertex shader.
// Reacciona en tiempo real al vector de viento de ClimaTools (U.viento) y a la lluvia/tormenta.
import * as THREE from 'three';
import { U } from './ciudad.js';
import { TAM } from './datos.js';

const MAX_TELAS = 48;
const COLORES_TELA = [
  0x123c8c, // azul cobalto Quito
  0xd3202c, // rojo carmesí Quito
  0xe6b422, // amarillo ocre/dorado
  0xf2efe6, // lino crema
  0x236a4a, // verde andino
  0x7c2e41, // vino colonial
];

export class SistemaTela {
  constructor(escena, objetos) {
    this.escena = escena;
    this.objetos = objetos;
    this.activo = false;
    this.conSombras = false;
    this.px = 1e9;
    this.pz = 1e9;
    this._t = 0;

    // Geometría subdividida para ondas suaves de tela; anclada en el borde superior (uv.y = 1)
    const geo = new THREE.PlaneGeometry(1.15, 1.55, 8, 12);
    geo.translate(0, -0.775, 0);

    const mat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.88,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });

    mat.onBeforeCompile = (s) => {
      s.uniforms.uTiempo = U.tiempo;
      s.uniforms.uViento = U.viento;
      s.uniforms.uMojado = U.mojado;
      s.uniforms.uNoche = U.noche;

      s.vertexShader = s.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
           uniform float uTiempo, uMojado;
           uniform vec2 uViento;
           varying float vPliegue;
           varying vec2 vTelaUv;`
        )
        .replace(
          '#include <beginnormal_vertex>',
          `#include <beginnormal_vertex>
           float pinN = 1.0 - uv.y;
           float phN = instanceMatrix[3].x * 0.27 + instanceMatrix[3].z * 0.19;
           float vMagN = length(uViento) + 0.8;
           float freqN = 2.6 + min(vMagN, 12.0) * 0.28;
           float wSlope = cos(uTiempo * freqN - pinN * 4.2 + phN) * (0.14 + vMagN * 0.032) * pinN;
           objectNormal = normalize(vec3(objectNormal.x + wSlope * 0.45, objectNormal.y, objectNormal.z + wSlope));`
        )
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
           vTelaUv = uv;
           // Distancia al anclaje superior (0 en la barra, 1 en el borde inferior libre)
           float pin = 1.0 - uv.y;
           float peso = pin * pin;
           float ph = instanceMatrix[3].x * 0.27 + instanceMatrix[3].z * 0.19;
           vec2 dirL = vec2(instanceMatrix[0].x, instanceMatrix[0].z);
           vec2 nrmL = vec2(instanceMatrix[2].x, instanceMatrix[2].z);
           float vMag = length(uViento) + 0.7;
           float vientoLon = dot(uViento, dirL) / (length(dirL) + 1e-4);
           float vientoNor = dot(uViento, nrmL) / (length(nrmL) + 1e-4);
           float freq = 2.6 + min(vMag, 12.0) * 0.28;
           float emp = (0.28 + vMag * 0.065) * (1.0 - 0.35 * uMojado);
           float onda1 = sin(uTiempo * freq - pin * 4.2 + ph + uv.x * 1.8) * emp;
           float onda2 = sin(uTiempo * (freq * 1.9) - pin * 7.8 + uv.x * 3.1 + ph * 2.1) * emp * 0.32;
           float empuje = clamp(vientoNor * 0.055, -0.45, 0.45) + 0.08 * clamp(vMag * 0.12, 0.0, 1.0);
           transformed.z += (empuje + onda1 + onda2) * peso;
           transformed.x += clamp(vientoLon * 0.032, -0.22, 0.22) * peso + sin(uTiempo * 1.9 + ph) * 0.02 * pin;
           // Sutil acortamiento por gravedad al ondear para conservar longitud física
           transformed.y += abs(transformed.z) * 0.16 * pin;
           vPliegue = clamp(0.5 + (onda1 + onda2) * 1.4, 0.0, 1.0);`
        );

      s.fragmentShader = s.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
           uniform float uMojado, uNoche;
           varying float vPliegue;
           varying vec2 vTelaUv;`
        )
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
           // Trama sutil de tejido + franja decorativa inferior + oscurecimiento al mojarse
           float trama = 0.94 + 0.06 * sin(vTelaUv.x * 120.0) * sin(vTelaUv.y * 160.0);
           float borde = smoothstep(0.08, 0.11, vTelaUv.y) * (1.0 - smoothstep(0.11, 0.14, vTelaUv.y));
           diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.95, 0.85, 0.45), borde * 0.55);
           diffuseColor.rgb *= trama * (0.86 + 0.24 * vPliegue) * (1.0 - 0.35 * uMojado);`
        );
    };
    mat.customProgramCacheKey = () => 'tela_viento_v1';

    this.malla = new THREE.InstancedMesh(geo, mat, MAX_TELAS);
    this.malla.count = 0;
    this.malla.frustumCulled = false;
    this.malla.visible = false;
    this.malla.castShadow = false;
    this.malla.receiveShadow = true;
    this.escena.add(this.malla);

    this._M = new THREE.Matrix4();
    this._Q = new THREE.Quaternion();
    this._E = new THREE.Euler(0, 0, 0, 'YXZ');
    this._P = new THREE.Vector3();
    this._S = new THREE.Vector3(1, 1, 1);
    this._C = new THREE.Color();
  }

  configurar(calidad) {
    this.activo = calidad === 'alta' || calidad === 'ultra';
    this.conSombras = calidad === 'ultra';
    this.malla.visible = this.activo && this.malla.count > 0;
    this.malla.castShadow = this.conSombras;
    if (this.activo) {
      this.px = 1e9;
    }
  }

  _reubicar(x, z) {
    if (!this.objetos?.tes) return;
    const candidatos = [];
    for (const T of this.objetos.tes.values()) {
      const cx = Math.max(T.ix * TAM - x, 0, x - (T.ix + 1) * TAM);
      const cz = Math.max(T.iz * TAM - z, 0, z - (T.iz + 1) * TAM);
      if (cx * cx + cz * cz > 165 * 165) continue;
      for (let i = 0; i < T.n; i++) {
        if (T.roto[i]) continue;
        const tipo = this.objetos.tipos[T.t[i]];
        if (!tipo) continue;
        const esPoste = tipo.k === 'farola' || tipo.k === 'poste_electrico' || tipo.k === 'farol_colonial';
        if (!esPoste) continue;
        const o = i * 5;
        const px = T.p[o], py = T.p[o + 1], pz = T.p[o + 2], r = T.p[o + 3], e = T.p[o + 4];
        const d2 = (px - x) * (px - x) + (pz - z) * (pz - z);
        if (d2 > 155 * 155) continue;
        candidatos.push({ d2, px, py, pz, r, e, k: tipo.k });
      }
    }
    candidatos.sort((a, b) => a.d2 - b.d2);

    const n = Math.min(MAX_TELAS, candidatos.length);
    for (let i = 0; i < n; i++) {
      const c = candidatos[i];
      const h = c.k === 'farol_colonial' ? 2.55 : 5.4;
      const off = 0.65;
      const sx = c.k === 'farol_colonial' ? 0.55 : 0.85;
      const sy = c.k === 'farol_colonial' ? 0.72 : 1.05;
      const ox = c.px + Math.cos(c.r) * off;
      const oz = c.pz - Math.sin(c.r) * off;
      this._E.set(0, c.r + (i % 2 ? 0 : Math.PI), 0);
      this._Q.setFromEuler(this._E);
      this._M.compose(this._P.set(ox, c.py + h * c.e, oz), this._Q, this._S.set(sx, sy, 1));
      this.malla.setMatrixAt(i, this._M);
      const col = COLORES_TELA[Math.abs(Math.floor(c.px * 13 + c.pz * 7)) % COLORES_TELA.length];
      this.malla.setColorAt(i, this._C.setHex(col));
    }
    this.malla.count = n;
    this.malla.instanceMatrix.needsUpdate = true;
    if (this.malla.instanceColor) this.malla.instanceColor.needsUpdate = true;
    this.malla.visible = this.activo && n > 0;
  }

  actualizar(x, z, dt) {
    if (!this.activo) {
      this.malla.visible = false;
      return;
    }
    this._t += dt;
    if (Math.hypot(x - this.px, z - this.pz) > 28 || this._t > 3.5) {
      this.px = x;
      this.pz = z;
      this._t = 0;
      this._reubicar(x, z);
    }
  }

  dispose() {
    this.malla.geometry.dispose();
    this.malla.material.dispose();
    this.escena.remove(this.malla);
  }
}
