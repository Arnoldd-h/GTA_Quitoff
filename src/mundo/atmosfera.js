// La escena se dibuja una sola vez. Su profundidad permite detener los rayos en
// la primera superficie visible. El alfa de los pisos opacos codifica agua libre.
import * as THREE from 'three';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

const fragmentShader = `
varying vec2 vUv;
uniform sampler2D tDiffuse, profundidad, ruido;
uniform mat4 proy, inversa, mundo;
uniform vec3 sol, radiancia, bruma;
uniform vec2 viento;
uniform float lluvia, niebla, dorada, noche, t, humedad, ultra;
#ifdef SOMBRA
uniform highp sampler2DShadow sombra;
uniform mat4 matrizLuz;
#endif

float distanciaZ(float z) {
  return proy[3][2] / (2.*z-1.+proy[2][2]);
}
vec3 vista(vec2 uv, float z) {
  vec4 r = inversa * vec4(uv*2.-1., z*2.-1., 1.);
  return r.xyz/r.w;
}
float margen(vec2 uv) {
  vec2 borde = min(uv,1.-uv);
  return smoothstep(.008,.085,min(borde.x,borde.y));
}

// Intersección del rayo reflejado con la profundidad de los edificios y luces.
// Los reflejos que salen del encuadre se funden con el entorno del material.
vec4 refleja(vec3 origen, vec3 dir, float semilla) {
  float previo=.06, paso=.12+semilla*.055;
  vec2 uv=vec2(0.);
  for(int i=0;i<19;i++){
    if(i>=13 && ultra<.5) break;
    float avance=previo+paso;
    vec3 p=origen+dir*avance;
    if(p.z>-.25) break;
    vec4 h=proy*vec4(p,1.);
    uv=.5+.5*h.xy/h.w;
    if(min(uv.x,uv.y)<=0. || max(uv.x,uv.y)>=1.) break;
    float diferencia=-p.z-distanciaZ(texture2D(profundidad,uv).r);
    if(diferencia>0. && diferencia<paso*1.8+.16) {
      float lo=previo, hi=avance;
      for(int j=0;j<4;j++){
        float mitad=(lo+hi)*.5;
        vec3 m=origen+dir*mitad;
        vec4 s=proy*vec4(m,1.);
        vec2 u=.5+.5*s.xy/s.w;
        if(-m.z>distanciaZ(texture2D(profundidad,u).r)){ hi=mitad; uv=u; }
        else lo=mitad;
      }
      float error=abs(origen.z+dir.z*hi+distanciaZ(texture2D(profundidad,uv).r));
      float confianza=margen(uv)*(1.-smoothstep(.09,.48+.025*hi,error))*(1.-smoothstep(17.,43.,hi));
      vec3 c=texture2D(tDiffuse,uv).rgb;
      return vec4(min(c,vec3(5.)),confianza);
    }
    previo=avance;
    paso*=mix(1.48,1.29,ultra);
  }
  return vec4(0.);
}

vec3 aire(vec3 color, vec3 r, float distancia, float semilla) {
  float largo=min(distancia,94.);
  float fase=pow(max(dot(r,sol),0.),5.);
  float vapor=clamp(.09+niebla*.72+lluvia*.31+dorada*.27,0.,1.);
  float luz=0., espesor=0.;
  vec3 cam=mundo[3].xyz;
  int pasos=ultra>.5?13:8;
  // La densidad del aire se desplaza con el viento. Las cornisas recortan el
  // haz en el mismo mapa de sombras que usan los materiales sólidos.
  for(int i=0;i<13;i++){
    if(i>=pasos) break;
    float u=(float(i)+.25+.50*semilla)/float(pasos);
    vec3 p=cam+r*largo*u;
    float n=textureLod(ruido,(p.xz+p.y*vec2(.25,-.42)-viento*t*.18)*.016,2.).g;
    float dens=(.58+.86*n)*exp(-max(0.,p.y-cam.y)*.042);
    float vis=1.;
    #ifdef SOMBRA
      vec4 h=matrizLuz*vec4(p,1.);
      vec3 q=h.xyz/h.w;
      if(q.z>0. && q.z<1. && min(q.x,q.y)>0. && max(q.x,q.y)<1.)
        vis=mix(1.,texture(sombra,vec3(q.xy,q.z-.00035)),margen(q.xy));
    #endif
    espesor+=dens;
    luz+=dens*vis;
  }
  float profundidadAire=vapor*largo/float(pasos);
  float ext=1.-exp(-espesor*profundidadAire*.0025);
  vec3 nieblaLocal=bruma*mix(.46,.78,noche);
  vec3 haz=radiancia*(.06+.62*fase)*luz*profundidadAire*.007;
  return mix(color,nieblaLocal,ext)+haz;
}

void main(){
  vec4 escena=texture2D(tDiffuse,vUv);
  float z=texture2D(profundidad,vUv).r;
  vec3 p=vista(vUv,z), mundoP=(mundo*vec4(p,1.)).xyz;
  vec3 area=cross(dFdx(p),dFdy(p));
  vec3 n=area*inversesqrt(max(1.e-16,dot(area,area)));
  float up=(mat3(mundo)*n).y;
  float agua=clamp(1.-escena.a,0.,1.)*smoothstep(.65,.93,up);
  float d=length(p);
  vec3 c=escena.rgb;
  float azar=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  if(agua>.025 && humedad>.06 && d<65. && z<.999999){
    vec3 v=normalize(p);
    vec2 ondas=textureLod(ruido,mundoP.xz*.54,1.).rg-.5;
    n=normalize(n+transpose(mat3(mundo))*vec3(ondas.x,0.,ondas.y)*(.044-.024*agua));
    vec3 dir=reflect(v,n);
    vec4 r=refleja(p+n*.035,dir,azar);
    float fresnel=pow(1.-clamp(dot(-v,n),0.,1.),3.);
    float k=agua*r.a*(.34+.57*fresnel)*(1.-smoothstep(32.,65.,d));
    c=mix(c,r.rgb,k);
  }
  if(d>.6 && (noche<.98 || niebla+lluvia>.1)) {
    c=aire(c,normalize(mat3(mundo)*p),d,azar);
  }
  gl_FragColor=vec4(c,1.);
}`;

export class Atmosfera extends ShaderPass {
  constructor(escena, camara) {
    super({
      uniforms: {
        tDiffuse: {value:null}, profundidad:{value:null}, sombra:{value:null}, ruido:{value:null},
        proy:{value:camara.projectionMatrix}, inversa:{value:camara.projectionMatrixInverse}, mundo:{value:camara.matrixWorld},
        matrizLuz:{value:new THREE.Matrix4()}, sol:{value:new THREE.Vector3()}, radiancia:{value:new THREE.Color()},
        bruma:{value:new THREE.Color()}, viento:{value:new THREE.Vector2()},
        lluvia:{value:0}, niebla:{value:0}, dorada:{value:0}, noche:{value:0}, t:{value:0}, humedad:{value:0}, ultra:{value:0},
      },
      vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader
    });
    this.escena=escena;
    this.camara=camara;
    this.hdr=new THREE.WebGLRenderTarget(1,1,{
      type:THREE.HalfFloatType, depthTexture:new THREE.DepthTexture(1,1,THREE.UnsignedIntType),
      samples:4
    });
    this.material.depthTest=this.material.depthWrite=false;
  }

  setSize(w,h){ this.hdr.setSize(w,h); }

  render(renderer, destino, lectura, dt, mascara) {
    renderer.setRenderTarget(this.hdr);
    renderer.render(this.escena,this.camara);
    const c=this.cielo, u=this.uniforms, sol=c.sol, sombra=sol.shadow;
    const hay=!!(sol.castShadow && sombra.map?.depthTexture?.compareFunction);
    if(hay !== !!this.material.defines.SOMBRA){
      if(hay) this.material.defines.SOMBRA=1;
      else delete this.material.defines.SOMBRA;
      this.material.needsUpdate=true;
    }
    if(hay) {
      u.matrizLuz.value=sombra.matrix;
      u.sombra.value=sombra.map.depthTexture;
    }
    const a=c.domo.material.uniforms;
    u.profundidad.value=this.hdr.depthTexture;
    u.mundo.value=this.camara.matrixWorld;
    u.proy.value=this.camara.projectionMatrix;
    u.inversa.value=this.camara.projectionMatrixInverse;
    u.bruma.value=this.escena.fog.color;
    u.viento.value=a.viento.value;
    u.ruido.value=a.ruido.value;
    u.sol.value=a.soldir.value;
    u.radiancia.value.copy(a.colorSol.value).multiplyScalar(Math.min(1, sol.intensity*.55));
    u.t.value=a.tiempo.value;
    u.noche.value=a.noche.value;
    u.niebla.value=Math.min(1,c.niebla);
    u.lluvia.value=c.lluvia;
    u.dorada.value=a.dorada.value;
    u.humedad.value=a.mojado.value;
    u.ultra.value=a.calidadFx.value>2.5?1:0;
    super.render(renderer,destino,this.hdr,dt,mascara);
  }

  dispose(){ this.hdr.dispose(); super.dispose(); }
}
