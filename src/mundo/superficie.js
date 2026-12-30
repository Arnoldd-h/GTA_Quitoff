// Acabado fino de las superficies: microrrelieve de ruido, brillo segun la rugosidad, oclusion ambiental y sombras de borde suave.
import * as THREE from 'three';

/** Declaraciones comunes. rugo y ocl salen de los mapas; mic es el grano de cerca (xy normal, z altura, w motas). */
export const FINO = `uniform highp sampler2DArray supe; uniform sampler2D micro; uniform float fino; float rugo=.85, ocl=1.; vec4 mic=vec4(0.);
/* grano a la escala de los milimetros; se apaga entre 9 y 20 m, donde ya no llega a un pixel */
void granoEn(vec2 u, vec2 ux, vec2 uy, float d, float k){ float f=fino*k*(1.-smoothstep(9.,20.,d)); if(f<=.004) return; vec4 a=textureGrad(micro,u*1.9,ux*1.9,uy*1.9)-.5, b=textureGrad(micro,u.yx*.47+.37,ux.yx*.47,uy.yx*.47)-.5; mic=vec4(a.xy*2.+b.yx,a.z+b.z*.8,a.w+b.w)*f; }
/* brillo del sol sobre una superficie rugosa (GGX, F0 = 4 %). luz = cuanto sol llega, ya con la sombra */
vec3 brilloSol(vec3 n, vec3 v, vec3 l, vec3 luz, float r){
  vec3 h=normalize(l+v+vec3(.00001));
  float a=max(.024,r*r), a2=a*a;
  float nh=clamp(dot(n,h),0.,1.), vh=clamp(dot(v,h),0.,1.);
  float nv=max(dot(n,v),.025), nl=max(dot(n,l),.001);
  float d=nh*nh*(a2-1.)+1.;
  float D=.31831*a2/max(d*d,1e-7), F=.04+.96*pow(1.-vh,5.);
  float V=.5/max(nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2),.0002);
  return luz*min(F*D*V,3.5)*smoothstep(0.,.045,nl);
}

// Los impactos nacen en el mundo. Se atenúan antes de ocupar menos de un píxel.
vec2 ondaLluvia(vec2 p, float tiempoL, float intensidad, float distancia){
  if(intensidad<.04 || distancia>18.)return vec2(0.);
  vec2 q=p*1.86, cel=floor(q);
  vec3 r=fract(cel.xyx*vec3(.1031,.11369,.13787));
  r+=dot(r,r.yzx+19.19);
  vec3 h=fract((r.xxy+r.yzz)*r.zyx);
  vec2 v=fract(q)-.5-(h.xy-.5)*.32;
  float d=length(v), f=fract(tiempoL*(1.32+.7*h.x)+h.z*9.);
  float u=d-.315*f, onda=sin(85.*u)*exp(-850.*u*u);
  return v/max(d,.01)*onda*(1.-f)*.115*intensidad*(1.-smoothstep(7.,18.,distancia));
}

// Capas de cal y humedad vertical en metros, independientes de la repetición de las UV.
vec4 enlucido(sampler2D mapa, vec2 u, vec2 dx, vec2 dy, float d, float agua, float fuerza){
  float cerca=(1.-smoothstep(13.,40.,d))*fuerza;
  if(cerca<.003)return vec4(0.);
  vec2 a=vec2(1.75,.14);
  vec3 pa=textureGrad(mapa,u*a,dx*a,dy*a).xyz-.5;
  vec3 pb=textureGrad(mapa,u*2.61+vec2(.17,.63),dx*2.61,dy*2.61).xyz-.5;
  float veta=smoothstep(.035,.29,pa.x+.19*pb.z);
  return vec4(pb.xy*.10+pa.yz*.045,pb.z*.20-veta*(.047+agua*.20),veta)*cerca;
}`;
// En Media los reflejos de los faroles se mantienen aunque el foco quede fuera
// de pantalla. En HDR se suman al color del entorno y al reflejo de la escena.
export const FAROLES = `uniform vec4 focosCercanos[6];
vec3 brilloFaroles(vec3 p, vec3 n, vec3 v, float agua, float intensidad, float r){
  if(intensidad<.01 || agua<.03) return vec3(0.);
  float F=.045+.68*pow(1.-clamp(dot(n,v),0.,1.),4.);
  vec3 reflejado=reflect(-v,n);
  float suma=0., ex=mix(175.,26.,clamp(r+.18*(1.-agua),0.,1.));
  for(int i=0;i<6;i++){
    vec4 l=focosCercanos[i];
    vec3 d=l.xyz-p;
    float d2=dot(d,d)+.001;
    vec3 dir=d*inversesqrt(d2);
    float alineado=max(0.,dot(dir,reflejado));
    float a=pow(alineado,ex)*max(dot(n,dir),0.);
    suma+=l.w*a/(1.+.024*d2);
  }
  return vec3(1.,.60,.245)*suma*intensidad*agua*(.75+5.5*F);
}`;
/** Va en lugar de aomap_fragment: la oclusion apaga la luz ambiental y, menos, la directa. */
export const OCLUIR = '#include <aomap_fragment>\nreflectedLight.indirectDiffuse*=ocl; reflectedLight.directDiffuse*=mix(1.,ocl,.4);';
/** Una pared grande se da sombra a si misma: pide mas margen que la calle o los autos para no salir rayada. */
export function margenPared(s) {
  s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin.replaceAll('directionalLightShadow.shadowBias', '(directionalLightShadow.shadowBias-4.8e-4)'));
  s.vertexShader = s.vertexShader.replace('#include <shadowmap_vertex>', THREE.ShaderChunk.shadowmap_vertex.replaceAll('directionalLightShadows[ i ].shadowNormalBias', '(directionalLightShadows[ i ].shadowNormalBias+.09)'));
}
/** Suma el brillo del sol a outgoingLight. n: normal en el mundo, vd: de la camara al punto, k: expresion que lo atenua. */
export const BRILLO = (n, vd, k) => `
#if NUM_DIR_LIGHTS > 0
if(fino>0.){ vec3 cs=directionalLights[0].color; float ll=clamp(reflectedLight.directDiffuse.g/max(diffuseColor.g*cs.g*.3183,1e-4),0.,1.); if(ll>.01) outgoingLight+=brilloSol(${n},-(${vd}),soldir,cs*ll,rugo)*(${k})*mix(1.,ocl,.6); }
#endif
`;

/**
 * Filtro de sombras con penumbra variable. Cinco lecturas separadas medio metro: si todas coinciden, el punto esta de lleno al sol o a la sombra y se termina ahi.
 * En los bordes se mira si lo que tapa esta a mas de 4 m o de 14 m del suelo, y cuanto mas lejos, mas ancho es el disco de las ocho lecturas finales.
 * Cerca del limite del mapa la sombra se desvanece en vez de cortarse.
 */
const DISCO = 'const vec2 DISCO[8]=vec2[8](vec2(0.2500,0.0000),vec2(-0.3193,0.2925),vec2(0.0489,-0.5569),vec2(0.4024,0.5249),vec2(-0.7385,-0.1306),vec2(0.6996,-0.4450),vec2(-0.2340,0.8705),vec2(-0.4463,-0.8593));';   // espiral de Vogel
/**
 * Cascadas: con varias luces de sol (cerca, media, lejana) cada una alumbra solo su franja, asi que la suma es siempre un sol entero con su sombra a cualquier distancia.
 * Repartir la intensidad entre las tres dejaria las sombras lejanas a medias. Con una sola luz el codigo queda como estaba.
 */
function cascadas() {
  const C = THREE.ShaderChunk, a = 'vDirectionalShadowCoord[ i ] ) : 1.0;', p = 'shadowmap_pars_fragment'; if (!C.lights_fragment_begin.includes(a)) return false;
  // Dentro de la cascada anterior el peso de la segunda es cero. Evita repetir
  // las lecturas PCF de ambas sombras para cada píxel cercano al jugador.
  const inicio = 'directionalLightShadow = directionalLightShadows[ i ];';
  C.lights_fragment_begin = C.lights_fragment_begin.replace(inicio, `${inicio}
    #if NUM_DIR_LIGHT_SHADOWS > 1 && UNROLLED_LOOP_INDEX > 0
      directLight.visible = directLight.visible && consultaSol(vDirectionalShadowCoord[ UNROLLED_LOOP_INDEX - 1 ]);
    #endif`);
  C.lights_fragment_begin = C.lights_fragment_begin.replace(a, `${a}
		#if NUM_DIR_LIGHTS > 1
		#if UNROLLED_LOOP_INDEX > 0
		directLight.color *= receiveShadow ? 1.-dentroSol(vDirectionalShadowCoord[ UNROLLED_LOOP_INDEX - 1 ]) : 0.;
		#endif
		#if UNROLLED_LOOP_INDEX < NUM_DIR_LIGHTS - 1
		directLight.color *= receiveShadow ? dentroSol(vDirectionalShadowCoord[ i ]) : 1.;
		#endif
		#endif`);
  C[p] += '\n#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 1\nbool consultaSol(vec4 q){ vec2 b=abs(q.xy/q.w-.5)*2.; return q.z>q.w || max(b.x,b.y)>.70; }\nfloat dentroSol(vec4 q){ vec3 c=q.xyz/q.w; vec2 b=abs(c.xy-.5)*2.; return c.z>1.?0.:1.-smoothstep(.74,.82,max(b.x,b.y)); }\n#endif\n'; return true;   // el relevo termina antes de que getShadow desvanezca la sombra
}
export function sombrasSuaves() {
  const C = THREE.ShaderChunk, k = 'shadowmap_pars_fragment', a = C[k].indexOf('float getShadow( sampler2DShadow shadowMap'); if (a < 0) return false; let i = C[k].indexOf('{', a), n = 0, b = i; do { const q = C[k][b++]; if (q === '{') n++; else if (q === '}') n--; } while (n);
  C[k] = C[k].slice(0, a) + DISCO + `
  float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
    vec3 c=shadowCoord.xyz/shadowCoord.w; c.z+=shadowBias;
    // plano del receptor: cada lectura se compara con la altura que tendria la propia superficie ahi, para que un disco ancho no raye las paredes al sesgo
    vec3 ex=dFdx(c), ey=dFdy(c); float de=ex.x*ey.y-ex.y*ey.x; vec2 gr=abs(de)>1e-12?vec2(ey.y*ex.z-ex.y*ey.z,ex.x*ey.z-ey.x*ex.z)/de:vec2(0.); gr=clamp(gr,-1.6,1.6);
    vec2 bo=abs(c.xy-.5)*2.; float lim=max(bo.x,bo.y); if(lim>=1.||c.z>1.) return 1.;
    vec2 t=shadowRadius/shadowMapSize; float an=interleavedGradientNoise(gl_FragCoord.xy)*6.2831853; vec2 e=vec2(cos(an),sin(an)), q=e*t*3.4, p=vec2(-e.y,e.x)*t*2.2;
    float dq=dot(gr,q), dp_=dot(gr,p), s=texture(shadowMap,c)+texture(shadowMap,vec3(c.xy+q,c.z+min(dq,0.)))+texture(shadowMap,vec3(c.xy-q,c.z+min(-dq,0.)))+texture(shadowMap,vec3(c.xy+p,c.z+min(dp_,0.)))+texture(shadowMap,vec3(c.xy-p,c.z+min(-dp_,0.)));
    if(s>.001&&s<4.999){
      float z1=c.z-.0058, z2=c.z-.0203, le=2.-.5*(texture(shadowMap,vec3(c.xy+q,z1))+texture(shadowMap,vec3(c.xy-q,z1))+texture(shadowMap,vec3(c.xy+p,z2))+texture(shadowMap,vec3(c.xy-p,z2))), r=mix(1.05,3.9,clamp(le*.75,0.,1.)); s=0.;
      float ca=cos(an*.3), sa=sin(an*.3); mat2 gi=mat2(ca,sa,-sa,ca)*r; for(int j=0;j<8;j++) { vec2 o=gi*DISCO[j]*t; s+=texture(shadowMap,vec3(c.xy+o,c.z+min(dot(gr,o),0.))); } s/=8.;
    } else s*=.2;
    return mix(1.,mix(s,1.,smoothstep(.84,.99,lim)),shadowIntensity);
  }` + C[k].slice(b); return cascadas();
}
