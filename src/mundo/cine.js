// Aspecto cinematografico comun a todas las calidades: tono de pelicula, bruma dorada hacia el sol y efectos de lente.
// La bruma va dentro de cada material; el etalonaje, en la pasada final (bordes.js en Media, OutputPass en Alta y Ultra). En Baja no hay pasada final ni etalonaje.
import * as THREE from 'three';

/** Etalonaje de pelicula sobre el color ya tonemapeado, en lineal. Se aplica una vez por pixel, en la pasada final, y no en cada material. */
export const GRADO = `vec3 grado( vec3 c ) {
  c = pow( c, vec3( .93 ) );                                                                   // abre las sombras sin lavar los negros
  float l = dot( c, vec3( .2126, .7152, .0722 ) ), s = max( c.r, max( c.g, c.b ) ) - min( c.r, min( c.g, c.b ) );
  c = mix( vec3( l ), c, 1. + .17 * ( 1. - smoothstep( .10, .55, s ) ) );                      // viveza: sube lo apagado y respeta lo que ya es intenso
  float v = smoothstep( .10, .42, c.g - c.b ) * smoothstep( -.14, .03, c.g - c.r ); c = mix( c, l * vec3( .97, 1.03, .86 ), v * .34 );   // los verdes, hacia el oliva: el pasto al sol no es de neon
  c *= mix( vec3( .93, 1.005, 1.055 ), vec3( 1.045, 1., .945 ), smoothstep( .015, .42, l ) );   // sombras hacia el turquesa y luces hacia el ambar
  return clamp( c, 0., 1. );
}`;
// Luz del sol dispersada en el aire. Solo crece mirando hacia el sol, de modo que los montes del lado contrario siguen nitidos.
const BRUMA = `#if defined( LAMBERT ) && NUM_DIR_LIGHTS > 0
{ float hd = length( vViewPosition ), hs = max( dot( -vViewPosition / max( hd, 1e-3 ), directionalLights[ 0 ].direction ), 0. ), h2 = hs * hs, h8 = h2 * h2 * h2 * h2;
  outgoingLight += directionalLights[ 0 ].color * ( 1. - exp( -hd * .0016 ) ) * ( .035 * h2 + .17 * h8 ); }
#endif
`;

/** Cambia los trozos comunes de three antes de compilar ningun material. Devuelve false si three cambio y no se pudo. */
export function estiloCine() {
  const C = THREE.ShaderChunk, a = 'vec3 CustomToneMapping( vec3 color ) { return color; }'; if (!C.tonemapping_pars_fragment.includes(a)) return false;
  C.tonemapping_pars_fragment = C.tonemapping_pars_fragment.replace(a, `${GRADO}\nvec3 CustomToneMapping( vec3 color ) { return grado( ACESFilmicToneMapping( color ) ); }`); C.opaque_fragment = BRUMA + C.opaque_fragment; return true;
}

/** Desenfoque radial de velocidad: limpio en el centro, donde va el auto, y creciente hacia los bordes. */
export const VELOZ = `vec3 veloz( sampler2D t, vec2 u, vec3 c, float v ) {
  vec2 d = u - vec2( .5, .46 ); float w = smoothstep( .20, .62, length( d ) ) * v; if ( w < .01 ) return c; d *= .042 * w;
  float j = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( .06711056, .00583715 ) ) ) ) - .5; vec3 s = c; for ( int i = 1; i < 5; i ++ ) s += textureLod( t, u - d * ( float( i ) + j ) * .5, 0. ).rgb; return s * .2;
}`;

const p = new THREE.Vector3(), q = new THREE.Vector3();
/** Donde cae el sol en la pantalla (uv) y cuanto cuentan sus rayos, de 0 a 1. */
export function solEnPantalla(C, soldir, uv, noche = 0, lluvia = 0) {
  C.getWorldDirection(q); const f = q.dot(soldir); if (f < .15 || noche > .85) return 0; p.copy(C.position).addScaledVector(soldir, 1000).project(C); uv.set(p.x * .5 + .5, p.y * .5 + .5);
  return Math.min(1, (f - .15) * 1.8) * Math.max(0, 1 - Math.hypot(Math.max(0, Math.abs(p.x) - .85), Math.max(0, Math.abs(p.y) - .85)) * 1.4) * (1 - noche) * (1 - .72 * lluvia);
}
/** Cuanto desenfoque pide la velocidad (m/s): nada por debajo de 50 km/h y todo a 170. */
export const desenfoque = (v) => Math.min(1, Math.max(0, (v - 14) / 33));
