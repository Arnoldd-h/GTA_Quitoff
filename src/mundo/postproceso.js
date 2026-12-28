// PostProceso: pipeline cinematográfico escalable por calidad (Bajo / Medio / Alto / Ultra).
// Incluye Bloom sutil, Color Grading, viñeta imperceptible y OutputPass (ACES + sRGB).
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const GRADING_SHADER = {
  uniforms: {
    tDiffuse: { value: null },
    contraste: { value: 1.04 },
    saturacion: { value: 1.08 },
    vineta: { value: 0.16 },
    noche: { value: 0.0 },
    microAO: { value: 0.0 },
    volum: { value: 0.0 },
    solUV: { value: new THREE.Vector2(0.5, 0.5) },
    solVis: { value: 0.0 },
    colorSol: { value: new THREE.Color(1, 0.94, 0.84) },
    mojado: { value: 0.0 },
    ssr: { value: 0.0 },
    resolucion: { value: new THREE.Vector2(1280, 720) },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float contraste, saturacion, vineta, noche, microAO, volum, solVis, mojado, ssr;
    uniform vec2 resolucion, solUV;
    uniform vec3 colorSol;
    varying vec2 vUv;

    float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

    void main() {
      vec4 tex = texture2D(tDiffuse, vUv);
      vec3 c = tex.rgb;

      // Micro-oclusión de cavidad por contraste local (solo Ultra, muy rápido)
      if (microAO > 0.001) {
        vec2 px = 1.6 / max(resolucion, vec2(1.0));
        float l0 = lum(c);
        float lAvg = 0.25 * (
          lum(texture2D(tDiffuse, vUv + vec2(px.x, 0.0)).rgb) +
          lum(texture2D(tDiffuse, vUv - vec2(px.x, 0.0)).rgb) +
          lum(texture2D(tDiffuse, vUv + vec2(0.0, px.y)).rgb) +
          lum(texture2D(tDiffuse, vUv - vec2(0.0, px.y)).rgb)
        );
        float occ = clamp((lAvg - l0) * 1.4, 0.0, 0.24) * microAO;
        c *= (1.0 - occ);
      }

      // Reflejo en pantalla sutil (SSR ligero) sobre pavimento mojado en zona inferior
      if (ssr > 0.001 && mojado > 0.08 && vUv.y < 0.44) {
        float w = (1.0 - smoothstep(0.22, 0.44, vUv.y)) * mojado * ssr;
        vec2 rUv = vec2(vUv.x, clamp(vUv.y + 0.14 + (0.44 - vUv.y) * 0.65, 0.02, 0.98));
        vec3 refl = 0.5 * (texture2D(tDiffuse, rUv).rgb + texture2D(tDiffuse, rUv + vec2(0.0, 0.03)).rgb);
        float lRef = smoothstep(0.32, 0.95, lum(refl));
        c += refl * lRef * w * 0.24;
      }

      // Niebla volumétrica ligera / rayos crepusculares (God rays) en espacio de pantalla
      if (volum > 0.001 && solVis > 0.005) {
        vec2 delta = (vUv - solUV) * (0.62 / 10.0);
        vec2 p = vUv;
        float peso = 1.0;
        float haz = 0.0;
        for (int i = 0; i < 10; i++) {
          p -= delta;
          vec3 s = texture2D(tDiffuse, clamp(p, 0.002, 0.998)).rgb;
          float b = smoothstep(0.58, 1.35, lum(s));
          haz += b * peso;
          peso *= 0.86;
        }
        c += colorSol * (haz / 10.0) * 0.34 * volum * solVis;
      }

      // Color grading sutil (contraste y saturación equilibrados)
      float l = lum(c);
      c = mix(vec3(l), c, mix(saturacion, saturacion * 0.94, noche));
      c = (c - 0.18) * contraste + 0.18;
      c = max(c, vec3(0.0));

      // Viñeta casi imperceptible en bordes
      vec2 d = vUv - 0.5;
      float vig = 1.0 - dot(d, d) * vineta * 1.35;
      c *= clamp(vig, 0.72, 1.0);

      gl_FragColor = vec4(c, tex.a);
    }
  `,
};

export class PostProceso {
  constructor(renderer, escena, camara, calidad = 'media') {
    this.R = renderer;
    this.E = escena;
    this.C = camara;
    this.calidad = calidad;
    this.activo = false;

    const tam = renderer.getDrawingBufferSize(new THREE.Vector2());
    this.composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(tam.x, tam.y, { type: THREE.HalfFloatType, samples: 4 }));   // sin muestras propias se perderia el suavizado de bordes del lienzo
    this.renderPass = new RenderPass(escena, camara);
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(512, 512), 0.18, 0.35, 0.94);
    this.gradePass = new ShaderPass(GRADING_SHADER);
    this.outputPass = new OutputPass();

    this.composer.addPass(this.renderPass);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(this.gradePass);
    this.composer.addPass(this.outputPass);

    this.configurar(calidad);
  }

  configurar(calidad) {
    this.calidad = calidad;
    // Baja y Media renderizan directo para máximos FPS; Alta y Ultra activan pipeline cinematográfico
    this.activo = calidad === 'alta' || calidad === 'ultra';
    this.bloomPass.enabled = calidad === 'alta' || calidad === 'ultra';
    this.bloomPass.strength = calidad === 'ultra' ? 0.16 : 0.12;
    this.bloomPass.threshold = calidad === 'ultra' ? 1.02 : 1.08;
    this.gradePass.uniforms.microAO.value = calidad === 'ultra' ? 0.85 : 0.0;
    this.gradePass.uniforms.volum.value = calidad === 'ultra' ? 1.0 : calidad === 'alta' ? 0.35 : 0.0;
    this.gradePass.uniforms.ssr.value = calidad === 'ultra' ? 1.0 : 0.0;
    this.gradePass.uniforms.contraste.value = calidad === 'ultra' ? 1.06 : 1.03;
    this.gradePass.uniforms.saturacion.value = calidad === 'ultra' ? 1.10 : 1.06;
  }

  medir(w, h, pr) {
    this.composer.setPixelRatio(pr);
    this.composer.setSize(w, h);
    this.bloomPass.setSize(Math.max(1, Math.floor(w * 0.5)), Math.max(1, Math.floor(h * 0.5)));
    this.gradePass.uniforms.resolucion.value.set(w * pr, h * pr);
  }

  render(noche = 0, lluvia = 0, mojado = 0, soldir = null, colorSol = null) {
    if (!this.activo) {
      this.R.render(this.E, this.C);
      return;
    }
    const u = this.gradePass.uniforms;
    u.noche.value = noche;
    u.mojado.value = mojado;
    if (soldir && this.gradePass.uniforms.volum.value > 0.001 && noche < 0.85) {
      const sv = this._sv || (this._sv = new THREE.Vector3());
      const camDir = this._cd || (this._cd = new THREE.Vector3());
      this.C.getWorldDirection(camDir);
      const facing = camDir.dot(soldir);
      if (facing > 0.15) {
        sv.copy(this.C.position).addScaledVector(soldir, 1000).project(this.C);
        u.solUV.value.set(sv.x * 0.5 + 0.5, sv.y * 0.5 + 0.5);
        const enPantalla = Math.max(0, 1 - Math.hypot(Math.max(0, Math.abs(sv.x) - 0.85), Math.max(0, Math.abs(sv.y) - 0.85)) * 1.4);
        u.solVis.value = Math.min(1, (facing - 0.15) * 1.8) * enPantalla * (1 - noche) * (1 - lluvia * 0.72);
      } else {
        u.solVis.value = 0;
      }
      if (colorSol) u.colorSol.value.copy(colorSol);
    } else {
      u.solVis.value = 0;
    }
    this.composer.render();
  }

  dispose() {
    this.bloomPass.dispose();
    this.composer.dispose();
  }
}
