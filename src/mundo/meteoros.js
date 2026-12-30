// Partículas en coordenadas del mundo. Cada grupo usa una sola llamada de dibujo.
import * as THREE from 'three';
import { U, LUZ } from './ciudad.js';

const MAX_LLUVIA = 4200, MAX_HIELO = 840, MAX_POLVO = 320;

function semillas(n, segmentos) {
  const g = new THREE.BufferGeometry(), k = segmentos ? 2 : 1;
  const posiciones = new Float32Array(n * k * 3);
  // Una semilla local evita que la calidad altere el azar del tráfico o la simulación.
  let estado = 2189 + n;
  const azar = () => ((estado = Math.imul(estado, 1664525) + 1013904223 >>> 0) / 4294967296);
  for (let i = 0; i < posiciones.length; i += 3 * k) {
    const x = azar(), y = azar(), z = azar();
    posiciones[i] = x; posiciones[i+1] = y; posiciones[i+2] = z;
    if (segmentos) {
      posiciones[i+3] = x; posiciones[i+4] = y; posiciones[i+5] = z;
    }
  }
  g.setAttribute('position', new THREE.BufferAttribute(posiciones, 3));
  return g;
}

const CAIDA = `
  uniform float t, noche, lluvia, destello;
  uniform vec3 centro, aire, relativa, soldir, colorSol;
  varying float opacidad;
  varying vec3 tono;
  ${LUZ}
  void main(){
    float peso=fract(position.x*69.33+position.z*32.2);
    #ifdef HIELO
      vec3 caja=vec3(24.,15.,24.);
      float velocidad=11.8+6.8*peso;
      float arrastre=.48;
    #else
      vec3 caja=vec3(38.,24.,38.);
      float velocidad=6.4+5.2*peso;
      float arrastre=.66;
    #endif
    vec3 p=position*caja+aire*arrastre;
    p.y-=t*velocidad;
    vec3 q=mod(p-centro+caja*.5,caja)-caja*.5;
    float d=max(length(q),.01);
    // Las dos puntas de la estela comparten la misma posición de reciclaje.
    float al=(1.-smoothstep(.37,.5,length(q/caja)))*smoothstep(.48,1.6,d);
    vec3 mundo=centro+q;
    float frente=pow(max(0.,dot(q/d,soldir)),6.);
    vec3 luz=vec3(0.);
    if(noche>.01) luz=farolas(mundo,vec3(0.,1.,0.))*noche;
    vec3 ambiente=mix(vec3(.49,.60,.74),vec3(.13,.18,.29),noche);
    tono=ambiente+colorSol*frente*.75+luz*.69+vec3(.69,.8,1.)*destello;
    #ifdef HIELO
      opacidad=al*(.52+.34*peso);
      tono=tono*1.18+vec3(.20,.23,.26);
      gl_PointSize=clamp((9.+11.*peso)/d,1.3,6.);
    #else
      float punta=float(gl_VertexID%2);
      vec3 estela=relativa+vec3(0.,velocidad,0.);
      mundo+=punta*estela*mix(.014,.032,fract(position.y*73.9));
      opacidad=al*(1.-.82*punta)*(.18+.23*peso+.16*frente)*(.48+.52*lluvia);
    #endif
    gl_Position=projectionMatrix*viewMatrix*vec4(mundo,1.);
  }`;

const COLOR = `
  varying float opacidad;
  varying vec3 tono;
  void main(){
    float a=opacidad;
    vec3 c=tono;
    #ifdef HIELO
      vec2 u=gl_PointCoord*2.-1.;
      a*=1.-smoothstep(.5,1.,dot(u,u));
      c*=1.-.26*u.y;
    #endif
    gl_FragColor=vec4(c,a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

export function crearMeteoros(escena) {
  const uniforms = {
    t: U.tiempo, lluvia: U.precipitacion, noche: U.noche, soldir: U.soldir, colorSol: U.colorSol,
    luzM: U.luzM, luzO: U.luzO, destello: { value: 0 }, centro: { value: new THREE.Vector3() },
    relativa: { value: new THREE.Vector3() }, aire: { value: new THREE.Vector3() }, polvo: { value: 0 },
  };
  const material = (opts = {}) => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms,
    vertexShader: CAIDA, fragmentShader: COLOR, ...opts
  });
  const gotas = new THREE.LineSegments(semillas(MAX_LLUVIA, true), material());
  const hielo = new THREE.Points(semillas(MAX_HIELO, false), material({ defines: { HIELO: 1 } }));
  const polvo = new THREE.Points(semillas(MAX_POLVO, false), material({
    blending: THREE.AdditiveBlending,
    vertexShader: `
      uniform float t, polvo;
      uniform vec3 centro, soldir, aire, colorSol;
      varying float opacidad;
      varying vec3 tono;
      void main(){
        vec3 caja=vec3(34.,14.,34.);
        vec3 p=position*caja+aire*.14;
        p.xz+=sin(t*.45+position.yz*12.)*.35;
        p.y+=cos(t*.35+(position.x+position.z)*9.)*.25;
        vec3 q=mod(p-centro+caja*.5,caja)-caja*.5;
        float d=max(length(q),.01);
        float fase=pow(max(0.,dot(q/d,soldir)),4.);
        opacidad=(1.-smoothstep(.22,.5,length(q/caja)))*smoothstep(.75,1.8,d)
          *(.07+.32*fase)*polvo;
        tono=colorSol*vec3(1.1,1.,.89);
        gl_Position=projectionMatrix*viewMatrix*vec4(centro+q,1.);
        gl_PointSize=clamp((11.+12.*position.x)/d,1.,4.5);
      }`,
    fragmentShader: COLOR.replace('float a=opacidad;', 'float a=opacidad*(1.-smoothstep(.08,.50,length(gl_PointCoord-.5)));')
  }));
  for (const m of [gotas, hielo, polvo]) {
    m.frustumCulled = false;
    m.visible = false;
    escena.add(m);
  }
  return { gotas, hielo, polvo };
}

export function actualizarMeteoros(cielo, camara, velocidad, dt, nubosidad) {
  const { gotas, hielo, polvo, lluvia, granizo } = cielo;
  const u = gotas.material.uniforms, noche = U.noche.value, calidad = U.calidadFx.value;
  const aire = cielo.soplo.set(U.viento.value.x, 0, U.viento.value.y);
  u.aire.value.addScaledVector(aire, dt);
  u.centro.value.copy(camara.position);
  u.relativa.value.copy(velocidad).addScaledVector(aire, -.66);
  u.destello.value = cielo.rayo;
  const densidad = calidad < .5 ? .36 : calidad < 1.5 ? .62 : calidad < 2.5 ? .82 : 1;
  gotas.visible = lluvia > .015;
  if (gotas.visible) {
    const fraccion = Math.min(1, lluvia+.03) * (1-.60*granizo);
    gotas.geometry.setDrawRange(0, 2 * Math.round(MAX_LLUVIA * densidad * fraccion));
  }
  hielo.visible = lluvia > .015 && granizo > .015;
  if (hielo.visible) hielo.geometry.setDrawRange(0, Math.round(MAX_HIELO * densidad * granizo));
  polvo.visible = calidad >= 1.5 && noche < .55 && nubosidad < .4 && lluvia < .01;
  if (polvo.visible) u.polvo.value = (1-noche)*(1-nubosidad*2)*densidad;
}
