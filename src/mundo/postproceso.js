// PostProceso: pipeline cinematográfico escalable por calidad (Bajo / Medio / Alto / Ultra).
// Incluye Bloom sutil, Color Grading, viñeta imperceptible y salida ACES + sRGB en una sola pasada de color.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { Atmosfera } from './atmosfera.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

import { VELOZ } from './cine.js';

const GRADING_SHADER = {
  uniforms: {
    tDiffuse: { value: null },
    contraste: { value: 1.04 },
    saturacion: { value: 1.08 },
    vineta: { value: 0.16 },
    noche: { value: 0.0 },
    nitidez: { value: 0.0 },
    lluvia: { value: 0.0 },
    dorada: { value: 0.0 },
    niebla: { value: 0.0 },
    resolucion: { value: new THREE.Vector2(1280, 720) },
    vel: { value: 0 },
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
    uniform float contraste, saturacion, vineta, noche, nitidez, lluvia, dorada, niebla, vel;
    uniform vec2 resolucion;
    varying vec2 vUv;

    ${VELOZ}
    float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

    void main() {
      vec4 tex = texture2D(tDiffuse, vUv);
      vec3 c = veloz(tDiffuse, vUv, tex.rgb, vel);

      // Recuperar detalles del atlas sin crear contornos claros alrededor de los faroles.
      if (nitidez > 0.001) {
        vec2 px = 1. / max(resolucion, vec2(1.0));
        float l0 = lum(c);
        float lAvg = 0.25 * (
          lum(texture2D(tDiffuse, vUv + vec2(px.x, 0.0)).rgb) +
          lum(texture2D(tDiffuse, vUv - vec2(px.x, 0.0)).rgb) +
          lum(texture2D(tDiffuse, vUv + vec2(0.0, px.y)).rgb) +
          lum(texture2D(tDiffuse, vUv - vec2(0.0, px.y)).rgb)
        );
        float detalle = (l0 - lAvg) / (.045 + l0 + lAvg);
        c *= 1. + clamp(detalle * nitidez,-.12,.12) * (1.-smoothstep(.7,2.,l0));
      }

      // Adaptación suave y balance de blancos antes de ACES. El hombro de la
      // curva conserva los rótulos luminosos y los pigmentos de las paredes.
      float l = max(0.,lum(c));
      float gris = clamp(lluvia*.70+niebla*.26,0.,1.);
      float sombras = 1.-smoothstep(.02,.34,l);
      float luces = smoothstep(.38,2.6,l);
      c *= mix(vec3(1.),vec3(.94,1.,1.065),sombras*(.4+.42*noche));
      c *= mix(vec3(1.),vec3(1.07,1.013,.93),dorada*(1.-sombras));
      c *= mix(vec3(1.),vec3(.95,1.005,1.065),gris*.64);
      c *= (1.+.13*sombras)*(1.-luces*(.04+.11*noche));
      c = mix(vec3(lum(c)), c, saturacion-.09*gris-.035*noche);
      c *= mix(1.,contraste,smoothstep(.06,.45,l))-.04*sombras;
      c = max(c, vec3(0.0));

      // Viñeta casi imperceptible en bordes
      vec2 d = vUv - 0.5;
      float vig = 1.0 - dot(d, d) * vineta * 1.35;
      c *= clamp(vig, 0.72, 1.0);

      gl_FragColor = vec4(c, tex.a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `,
};

export class PostProceso {
  constructor(renderer, escena, camara, calidad, cielo) {
    this.R = renderer;
    this.E = escena;
    this.C = camara;
    this.calidad = calidad;
    this.activo = false;

    const tam = renderer.getDrawingBufferSize(new THREE.Vector2());
    // Sólo la primera pasada necesita profundidad y antialiasing geométrico.
    this.composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(tam.x, tam.y, { type: THREE.HalfFloatType, depthBuffer: false }));
    this.aire = new Atmosfera(escena, camara);
    this.aire.cielo = cielo;
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(512, 512), 0.18, 0.6, 0.94);
    this.gradePass = new ShaderPass(GRADING_SHADER);
    this.gradePass.material.depthTest = this.gradePass.material.depthWrite = false;

    this.composer.addPass(this.aire);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(this.gradePass);

    this.configurar(calidad);
  }

  configurar(calidad) {
    this.calidad = calidad;
    // Baja y Media renderizan directo para máximos FPS; Alta y Ultra activan pipeline cinematográfico
    this.activo = calidad === 'alta' || calidad === 'ultra';
    this.bloomPass.enabled = calidad === 'alta' || calidad === 'ultra';
    this.gradePass.uniforms.nitidez.value = calidad === 'ultra' ? .72 : .52;
    this.gradePass.uniforms.contraste.value = 1.02;
    this.gradePass.uniforms.saturacion.value = 1.0;   // la viveza ya la pone el tono de cine.js
  }

  medir(w, h, pr) {
    this.composer.setPixelRatio(pr);
    this.composer.setSize(w, h);
    this.bloomPass.setSize(Math.max(1, Math.floor(w * pr * 0.65)), Math.max(1, Math.floor(h * pr * 0.65)));
    this.gradePass.uniforms.resolucion.value.set(w * pr, h * pr);
  }

  render(noche = 0, lluvia = 0, vel = 0) {
    if (!this.activo) return this.R.render(this.E, this.C);
    const u = this.gradePass.uniforms, cielo = this.aire.cielo;
    u.noche.value = noche;
    u.lluvia.value = lluvia;
    u.niebla.value = Math.min(1, cielo.niebla);
    u.dorada.value = cielo.domo.material.uniforms.dorada.value;
    u.vel.value = vel;
    this.bloomPass.strength = (this.calidad === 'ultra' ? .22 : .18) + .065*noche + .035*lluvia;
    this.bloomPass.threshold = 1.18 - .42*noche;
    this.composer.render();
  }

  dispose() {
    this.aire.dispose();
    this.gradePass.dispose();
    this.bloomPass.dispose();
    this.composer.dispose();
  }
}
