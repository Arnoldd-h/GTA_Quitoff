// Suavizado de bordes despues de dibujar (tipo FXAA). En una grafica integrada cuesta una fraccion del multimuestreo de 4x, que se queda para la calidad alta.
import * as THREE from 'three';
export class Bordes {
  constructor(R) {
    this.R = R; this.t = null; this.v = new THREE.Vector2(); this.C = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    this.m = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, uniforms: { t: { value: null }, p: { value: new THREE.Vector2() } }, vertexShader: 'void main(){ gl_Position=vec4(position.xy,0.,1.); }',
      fragmentShader: `uniform sampler2D t; uniform vec2 p; const vec3 L=vec3(.299,.587,.114); vec3 en(vec2 q){ return textureLod(t,q,0.).rgb; }
        void main(){ vec2 u=gl_FragCoord.xy*p; vec3 c=en(u); float m=dot(c,L), a=dot(en(u+vec2(-.5,-.5)*p),L), b=dot(en(u+vec2(.5,-.5)*p),L), d=dot(en(u+vec2(-.5,.5)*p),L), e=dot(en(u+vec2(.5,.5)*p),L);
          float lo=min(m,min(min(a,b),min(d,e))), hi=max(m,max(max(a,b),max(d,e))); if(hi-lo<max(.035,hi*.11)){ gl_FragColor=vec4(c,1.); return; }   // zona lisa: se deja como esta
          vec2 r=vec2((d+e)-(a+b),(a+d)-(b+e)); r/=min(abs(r.x),abs(r.y))+max((a+b+d+e)*.03,.008); r=clamp(r,-7.,7.)*p;   // direccion del borde
          vec3 x=.5*(en(u-r/6.)+en(u+r/6.)), y=.5*x+.25*(en(u-r*.5)+en(u+r*.5)); float l=dot(y,L); gl_FragColor=vec4(l<lo||l>hi?x:y,1.); }` });
    this.E = new THREE.Scene(); const q = new THREE.Mesh(g, this.m); q.frustumCulled = false; this.E.add(q);
  }
  /** Copia lo que hay en el lienzo y lo vuelve a pintar con los bordes suavizados. */
  aplica() {
    const { R, v } = this; R.getDrawingBufferSize(v); if (!this.t || this.t.image.width !== v.x || this.t.image.height !== v.y) { if (this.t) this.t.dispose(); const t = this.t = new THREE.FramebufferTexture(v.x, v.y); t.minFilter = t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; this.m.uniforms.t.value = t; this.m.uniforms.p.value.set(1 / v.x, 1 / v.y); }
    R.copyFramebufferToTexture(this.t); const a = R.autoClear, s = R.shadowMap.autoUpdate; R.autoClear = R.shadowMap.autoUpdate = false; R.render(this.E, this.C); R.autoClear = a; R.shadowMap.autoUpdate = s;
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
