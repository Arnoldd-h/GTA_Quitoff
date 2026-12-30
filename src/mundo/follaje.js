// El mismo frente de aire mueve hierbas, árboles y su silueta en el mapa de sombras.
import * as THREE from 'three';
import { U } from './ciudad.js';

// Desvío de la copa en metros y flexibilidad de las hojas de cada modelo GLB.
const PERFILES = {
  arbol_urbano: [.53, .24], eucalipto: [1.12, .18], palmera: [.82, .38],
  cipres: [.34, .12], arupo: [.42, .24], arbusto: [.18, .28],
  agave: [.075, .08], seto: [.095, .16],
};
export const PLANTAS = Object.keys(PERFILES);

export const aire = {
  uTiempo: U.tiempo, uViento: U.viento, uMojado: U.mojado,
  uPrecipitacion: U.precipitacion, uCalidadFx: U.calidadFx,
  uRecorrido: { value: new THREE.Vector2() },
  uOjo: { value: new THREE.Vector2() },
};
let anterior;
export function actualizarAire(x, z) {
  const t = U.tiempo.value;
  // Integrar la velocidad evita saltos de fase al cambiar el viento o pausar el juego.
  if (t > anterior) aire.uRecorrido.value.addScaledVector(U.viento.value, Math.min(.25, t - anterior));
  if (t < anterior) aire.uRecorrido.value.set(0, 0);
  anterior = t;
  aire.uOjo.value.set(x, z);
}

export const VIENTO = `
  uniform float uTiempo, uMojado, uPrecipitacion, uCalidadFx;
  uniform vec2 uViento, uRecorrido, uOjo;

  vec2 rafaga(vec2 p) {
    vec2 q = p - uRecorrido;
    float frente = sin(dot(q, vec2(.149, .093)) - .94 * uTiempo);
    float remolino = sin(dot(q, vec2(-.31, .43)) + 1.58 * uTiempo);
    vec2 flujo = uViento / (2.7 + length(uViento));
    return flujo * (.78 + .33 * frente + .16 * remolino + .12 * uPrecipitacion)
         + vec2(-flujo.y, flujo.x) * (.18 * remolino);
  }
  // La rotación aleatoria y el ancho de cada instancia no deben girar ni alargar el viento.
  vec2 alEjeLocal(vec2 d, mat4 m) {
    vec2 x = m[0].xz, z = m[2].xz;
    return vec2(dot(d, x), dot(d, z)) * (m[1].y / max(dot(x, x), .0001));
  }
  float detalleHojas(float distancia) {
    return 1. - smoothstep(12., 30. + 18. * uCalidadFx, distancia);
  }
`;

export function animarPlanta(im, especie, lejos) {
  const { geometry: g, material: m } = im;
  const conPeso = !!g.attributes.uv1;
  g.computeBoundingBox();
  const perfil = { value: new THREE.Vector3(...PERFILES[especie], 1 / Math.max(.1, g.boundingBox.max.y)) };
  // UV1.x es la flexibilidad pintada en Blender. UV1.y distingue cada tarjeta de hojas.
  // uOjo siempre es la cámara principal, también cuando Three dibuja desde el sol.
  const doblar = `
    #ifdef USE_INSTANCING
      vec2 origen = instanceMatrix[3].xz;
      float d = length(origen - uOjo);
      float alto = clamp(position.y * uPerfil.z, 0., 1.);
      float peso = ${conPeso ? 'clamp(uv1.x, 0., 1.)' : 'alto'};
      float raiz = smoothstep(.04, .32, position.y);
      float flexion = mix(alto * alto, peso, .58) * raiz;
      vec2 empuje = vec2(0.);
      float aleteo = 0.;
      if (d < 320.) {
        empuje = rafaga(origen) * (1. - smoothstep(115., 320., d));
        ${lejos ? '' : `
        float detalle = detalleHojas(d);
        if (detalle > 0.) {
          float fase = ${conPeso ? 'uv1.y * 6.283185' : 'position.y'} + dot(origen, vec2(.61, .29));
          aleteo = sin(fase + uTiempo * 5.9 + alto * 2.1) * uPerfil.y * peso * detalle;
          empuje += (empuje + vec2(-empuje.y, empuje.x)) * aleteo;
        }`}
      }
      vec2 desvio = empuje * (uPerfil.x * flexion);
      transformed.xz += alEjeLocal(desvio, instanceMatrix);
      transformed.y -= dot(desvio, desvio) * .5 * uPerfil.z
          + flexion * uPerfil.x * (.045 * uMojado + .055 * uPrecipitacion - .4 * aleteo * length(empuje));
    #endif
  `;
  const inyectar = (material, sombra) => {
    material.customProgramCacheKey = () => `follaje_${+lejos}_${+conPeso}_${+sombra}`;
    material.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, aire, { uPerfil: perfil });
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
        ${VIENTO}
        uniform vec3 uPerfil;
        ${conPeso ? '#ifndef USE_UV1\nattribute vec2 uv1;\n#endif' : ''}
        ${sombra ? '' : 'uniform vec3 uSoldir; varying vec3 vHoja;'}`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          ${doblar}
          ${sombra ? '' : `
          #ifdef USE_INSTANCING
            // Matiz estable por ejemplar, conservado al pasar al modelo lejano.
            vec2 semilla = fract(origen * vec2(.127, .183));
            float tono = fract(dot(semilla, semilla.yx + 11.37)) - .5;
            vec3 vista = normalize(instanceMatrix[3].xyz - cameraPosition + vec3(.0, .01, .0));
            float contra = max(0., dot(vista, uSoldir));
            vHoja = vec3(tono, flexion, contra * contra * contra);
          #else
            vHoja = vec3(0.);
          #endif`}`);
      if (sombra) return;
      Object.assign(s.uniforms, { uSoldir: U.soldir, uColorSol: U.colorSol });
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        uniform float uMojado;
        uniform vec3 uColorSol;
        varying vec3 vHoja;`)
        .replace('#include <color_fragment>', `#include <color_fragment>
          diffuseColor.rgb *= (1. + vec3(.34, .12, -.16) * vHoja.x * vHoja.y)
                           * (1. - uMojado * (.12 + .14 * vHoja.y));`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          totalEmissiveRadiance += diffuseColor.rgb * uColorSol * (.42 * vHoja.y * vHoja.z);`);
      // Las tarjetas tienen normales de la copa, compartidas por ambos lados de la hoja.
      if (!lejos) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>',
        'float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;');
    };
  };
  inyectar(m, false);
  if (im.castShadow) {
    im.customDepthMaterial = new THREE.MeshDepthMaterial({
      map: m.map, alphaTest: m.alphaTest, side: m.side,
    });
    inyectar(im.customDepthMaterial, true);
  }
}
