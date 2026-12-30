import * as THREE from 'three';
import { BASE } from './datos.js';
import { U, LUZ } from './ciudad.js';

// Las tres mallas y sus copias en el selector comparten los mismos atlas. Las
// coordenadas de los PNG de Blender coinciden con las del GLB (origen arriba).
export async function prepararVecino(mat, ruta) {
  const calidad = U.calidadFx.value;
  if (calidad > 0 && typeof document !== 'undefined') {
    const loader = new THREE.TextureLoader();
    const cargar = async (canal, srgb = false) => {
      try {
        const t = await loader.loadAsync(BASE + 'modelos/' + ruta + '_' + canal + '.png');
        t.flipY = false;
        t.anisotropy = canal === 'pbr' ? 2 : 6;
        t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
        return t;
      } catch {
        console.warn('Atlas no disponible, se usará el material de reserva', ruta, canal);
        return null;
      }
    };
    const [pbr, color, normal] = await Promise.all([
      cargar('pbr'), calidad >= 2 ? cargar('color2k', true) : null, calidad >= 2 ? cargar('normal2k') : null,
    ]);
    if (pbr) {
      mat.roughnessMap = pbr;
      mat.roughness = 1;
    }
    if (color) mat.map = color;
    if (normal) mat.normalMap = normal;
  }
  if (mat.map) mat.map.anisotropy = calidad >= 2 ? 6 : 4;
  if (mat.normalMap) mat.normalMap.anisotropy = calidad >= 2 ? 4 : 2;
  mat.normalScale.setScalar(calidad > 0 ? .82 : .65);
  mat.onBeforeCompile = h => vestir(h, true);
  mat.customProgramCacheKey = () => 'vecino-atlas-2';
}

// En los GLB el rojo identifica la piel, el verde es la rugosidad lineal y el
// azul diferencia ojos, cuero, pelo y tela. Three ya leyó la muestra para GGX.
const zonasVecino = `
  #ifdef USE_ROUGHNESSMAP
    vec3 tejido = texelRoughness.rgb;
  #else
    vec3 tejido = vec3(0.,.82,1.);
  #endif
  float piel = smoothstep(.2,.8,tejido.r);
  float tela = smoothstep(.74,.95,tejido.b);
  float pelo = smoothstep(.33,.5,tejido.b)*(1.-smoothstep(.63,.77,tejido.b));
  float ojo = (1.-smoothstep(.11,.26,tejido.g))*(1.-piel);
  float rugosidadPersona = roughnessFactor;
`;

// La hoja de los diez peatones es una cuadrícula de 4 × 4 y sus colores
// proceden de cada vértice. No exige tres texturas adicionales por personaje.
const zonasBase = `
  vec2 casilla = floor(vMapUv*4.);
  float pelo = float(casilla.y==0. && casilla.x==3.);
  float piel = float(casilla.y==0. || (casilla.y==3. && casilla.x==1.))-pelo;
  float tela = 1.-piel-pelo, ojo = 0.;
  float rugosidadPersona = .85*tela + .55*piel + .46*pelo;
`;

const superficie = `
  // El selector no lleva niebla ni clima, aunque comparta material con la calle.
  float humedadPersona = 0.;
  #ifdef USE_FOG
    vec3 mundoNormal = (vec4(normal,0.)*viewMatrix).xyz;
    humedadPersona = mojado*(.48+.52*smoothstep(-.25,.8,mundoNormal.y));
    diffuseColor.rgb *= 1.-humedadPersona*(.22*tela+.13*pelo+.035*piel);
    rugosidadPersona *= 1.-humedadPersona*(.37+.12*pelo-.21*piel);
  #endif
  #if defined(USE_NORMALMAP_TANGENTSPACE) && defined(USE_MAP)
    // La trama sigue las UV de la prenda al flexionar codos y rodillas.
    // El filtro por huella evita moiré al alejar la cámara.
    vec2 hilo = vMapUv*vec2(590.,735.);
    vec2 anchoHilo = fwidth(hilo);
    float pesoHilo = tela*(1.-smoothstep(.16,.49,max(anchoHilo.x,anchoHilo.y)));
    if (calidadFx>.5 && pesoHilo>.001) {
      vec2 trama = sin(hilo*6.2831853);
      float fibra = trama.x*trama.y*pesoHilo;
      normal = normalize(normal + tbn*vec3(trama*.052*pesoHilo,0.));
      diffuseColor.rgb *= 1.+fibra*.065;
      rugosidadPersona += fibra*.035;
    }
  #endif
`;

const acabado = `
  {
    vec3 v = normalize(vViewPosition);
    float borde = pow(1.-clamp(dot(normal,v),0.,1.),3.);
    vec3 ambiente = reflectedLight.indirectDiffuse;
    vec3 directa = reflectedLight.directDiffuse;
    vec3 brillo = vec3(0.);
    #if NUM_DIR_LIGHTS > 0
      vec3 l = directionalLights[0].direction;
      vec3 h = normalize(v+l+vec3(.00001));
      float nl = dot(normal,l), nh = clamp(dot(normal,h),0.,1.);
      vec3 sol = directionalLights[0].color;
      float vis = clamp(directa.g/max(.0001,diffuseColor.g*sol.g*.31831*max(.08,nl)),0.,1.);
      // Dispersión cálida en el borde de la sombra de la cara y de las manos.
      float paso = smoothstep(-.35,.13,nl)*(1.-smoothstep(.13,.61,nl));
      outgoingLight += piel*paso*(ambiente*.26+directa*.23)*vec3(1.,.43,.29);
      // Brillo longitudinal del cabello. La dirección de caída se proyecta en
      // el plano tangente y se filtra la zona superior donde no está definida.
      if (pelo>.01) {
        vec3 gravedad = mat3(viewMatrix)*vec3(0.,-1.,0.);
        vec3 fibra = gravedad-normal*dot(normal,gravedad);
        float a = dot(normalize(fibra+vec3(.0001)),h);
        float reflejo = pow(max(0.,1.-a*a),36.)*smoothstep(.04,.5,dot(fibra,fibra));
        brillo += pelo*reflejo*(.034+.026*humedadPersona);
      }
      #ifdef LAMBERT
        // Los peatones por instancias conservan su pasada Lambert económica.
        float exponente = min(96.,max(4.,2./pow(max(.24,rugosidadPersona),4.)-2.));
        brillo += vec3((.034*piel+.008*tela+.014*pelo)*pow(nh,exponente));
      #endif
      outgoingLight += brillo*sol*vis*smoothstep(.0,.34,nl);
    #endif
    vec3 relleno = vec3(.26,.32,.44);
    #ifdef USE_FOG
      relleno = mix(horizonte,cenit,.32);
      if(noche>.01) {
        vec3 nw = normalize((vec4(normal,0.)*viewMatrix).xyz);
        vec3 posicion = cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
        vec3 farol = farolas(posicion,nw)*noche;
        outgoingLight += diffuseColor.rgb*farol*1.32;
        relleno += farol*.46;
      }
    #endif
    // Rebote del entorno y pelusa rasante. La piel evita el reflejo de la tela.
    outgoingLight += ambiente*(.16*piel+.058*tela) + piel*relleno*vec3(.011,.007,.006);
    outgoingLight += borde*(ambiente+directa)*tela*.26;
    outgoingLight += relleno*(.023*ojo + borde*(.036*piel+.065*pelo+.018*tela+.038*humedadPersona));
  }
`;

export function vestir(h, vecino) {
  for (const k of ['luzM', 'luzO', 'noche', 'mojado', 'calidadFx', 'horizonte', 'cenit']) h.uniforms[k] = U[k];
  h.fragmentShader = h.fragmentShader.replace('#include <common>',
    '#include <common>\nuniform float noche, mojado, calidadFx; uniform vec3 horizonte, cenit;\n' + LUZ)
    .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' +
      (vecino ? zonasVecino : zonasBase) + superficie +
      (vecino ? 'roughnessFactor=clamp(rugosidadPersona,.095,1.);\n' : ''))
    .replace('#include <opaque_fragment>', acabado + '\n#include <opaque_fragment>');
}
