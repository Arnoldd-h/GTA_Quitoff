// Suavizado de bordes despues de dibujar (tipo FXAA) y efectos de lente de la calidad media. En una grafica integrada cuesta una fraccion del multimuestreo de 4x, que se queda para la calidad alta.
import * as THREE from 'three';
import { GRADO, VELOZ, solEnPantalla } from './cine.js';
export class Bordes {
  constructor(R) {
    this.R = R; this.t = null; this.v = new THREE.Vector2(); this.C = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    this.m = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, uniforms: { t: { value: null }, p: { value: new THREE.Vector2() }, vel: { value: 0 }, lluvia: { value: 0 }, noche: { value: 0 }, solVis: { value: 0 }, solUV: { value: new THREE.Vector2() }, colorSol: { value: new THREE.Color() } }, vertexShader: 'void main(){ gl_Position=vec4(position.xy,0.,1.); }',
      fragmentShader: `uniform sampler2D t; uniform vec2 p, solUV; uniform float vel, noche, solVis, lluvia; uniform vec3 colorSol; const vec3 L=vec3(.299,.587,.114); vec3 en(vec2 q){ return textureLod(t,q,0.).rgb; }
        ${VELOZ}
        ${GRADO}
        vec3 liso(vec2 u){ vec3 c=en(u); float m=dot(c,L), a=dot(en(u+vec2(-.5,-.5)*p),L), b=dot(en(u+vec2(.5,-.5)*p),L), d=dot(en(u+vec2(-.5,.5)*p),L), e=dot(en(u+vec2(.5,.5)*p),L);
          float lo=min(m,min(min(a,b),min(d,e))), hi=max(m,max(max(a,b),max(d,e))); if(hi-lo<max(.04,hi*.13)) {
            float detalle=m-.25*(a+b+d+e);
            return max(vec3(0.),c+clamp(detalle*.46,-.024,.024));
          }   // zona lisa: se deja como esta
          vec2 r=vec2((d+e)-(a+b),(a+d)-(b+e)); r/=min(abs(r.x),abs(r.y))+max((a+b+d+e)*.03,.008); r=clamp(r,-7.,7.)*p;   // direccion del borde
          vec3 x=.5*(en(u-r/6.)+en(u+r/6.)), y=.5*x+.25*(en(u-r*.5)+en(u+r*.5)); float l=dot(y,L); return l<lo||l>hi?x:y; }
        /* resplandor: los niveles reducidos de la propia imagen ya son el desenfoque; cuatro lecturas por nivel borran los cuadros */
        vec3 brillo(vec2 u,float n,float um){ vec2 o=p*exp2(n)*.5; vec3 s=textureLod(t,u+o,n).rgb+textureLod(t,u-o,n).rgb+textureLod(t,u+vec2(o.x,-o.y),n).rgb+textureLod(t,u+vec2(-o.x,o.y),n).rgb; s*=.25; float l=max(s.r,max(s.g,s.b)); return s*max(0.,l-um)/max(l,.01); }
        void main(){ vec2 u=gl_FragCoord.xy*p; vec3 c=veloz(t,u,liso(u),vel); vec3 lin=grado(pow(max(c,vec3(0.)),vec3(2.2)));
          lin*=mix(vec3(1.),vec3(.96,1.008,1.074),lluvia);
          lin=mix(lin,vec3(dot(lin,L)),.092*lluvia);
          c=pow(lin,vec3(.4545)); float um=mix(.745,.42,noche); vec3 b=brillo(u,3.,um)*.55+brillo(u,5.,um*.92)*.75;
          if(solVis>.01){ vec2 d=(u-solUV)*.085, q=u; float s=0., w=1.; for(int i=0;i<8;i++){ q-=d; vec2 z=abs(q-.5); if(max(z.x,z.y)<.5) s+=w*smoothstep(.62,.98,dot(textureLod(t,q,3.).rgb,L)); w*=.86; } b+=colorSol*s*.030*solVis; }
          c=1.-(1.-c)*(1.-min(b,vec3(.9))); vec2 v=u-.5; c*=1.-dot(v,v)*.30; gl_FragColor=vec4(c,1.); }` });
    this.E = new THREE.Scene(); const q = new THREE.Mesh(g, this.m); q.frustumCulled = false; this.E.add(q);
  }
  dispose() { this.t?.dispose(); this.m.dispose(); this.E.children[0].geometry.dispose(); }
  /** Suaviza los bordes y añade resplandor, rayos de sol y desenfoque por velocidad. */
  aplica(C, soldir, colorSol, noche = 0, lluvia = 0, vel = 0) {
    const { R, v } = this, U = this.m.uniforms; R.getDrawingBufferSize(v); if (!this.t || this.t.image.width !== v.x || this.t.image.height !== v.y) { if (this.t) this.t.dispose(); const t = this.t = new THREE.FramebufferTexture(v.x, v.y); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = false; U.t.value = t; U.p.value.set(1 / v.x, 1 / v.y); }
    U.lluvia.value = lluvia; U.vel.value = vel; U.noche.value = noche; U.solVis.value = C ? solEnPantalla(C, soldir, U.solUV.value, noche, lluvia) : 0; if (colorSol) U.colorSol.value.copy(colorSol);
    R.copyFramebufferToTexture(this.t); { const g = R.getContext(); R.state.activeTexture(g.TEXTURE0); R.state.bindTexture(g.TEXTURE_2D, R.properties.get(this.t).__webglTexture); g.generateMipmap(g.TEXTURE_2D); R.state.unbindTexture(); }   // three reserva los niveles reducidos de esta textura, pero no los calcula
    const a = R.autoClear, s = R.shadowMap.autoUpdate; R.autoClear = R.shadowMap.autoUpdate = false; R.render(this.E, this.C); R.autoClear = a; R.shadowMap.autoUpdate = s;
  }
}
/**
 * Escala de resolucion segun la media de segundos por cuadro. Hasta el 80 % apenas se nota y se usa para acercarse a 45 cuadros por segundo; mas abajo, solo si no llega a 27.
 * Si al subir vuelve a quedarse corto, recuerda ese tope un rato para no ir y venir. s = {e, t, tope, tt, subio}
 */
export function escalar(s, media, dt) {
  s.t = (s.t || 0) + dt; s.tt = Math.max(0, (s.tt || 0) - dt); s.subio = Math.max(0, (s.subio || 0) - dt); if (!s.tt) s.tope = 1; if (s.t < 2.5) return s.e; s.t = 0; const r = (v) => Math.round(v * 20) / 20; let e = s.e;
  if (media > .037 && e > .6) e = Math.max(.6, r(e - .1)); else if (media > .0225 && e > .8) e = r(e - .05); else if (media < .0182 && e < s.tope) { s.subio = 9; s.e = r(e + .05); return s.e; }
  if (e < s.e && s.subio > 0) { s.tope = e; s.tt = 120; } s.e = e; return e;
}
