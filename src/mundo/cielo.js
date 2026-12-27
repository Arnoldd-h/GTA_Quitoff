// Cielo, sol ecuatorial, noche, nubes, niebla y lluvia.
import * as THREE from 'three';
import { U } from './ciudad.js';

const C = (h) => new THREE.Color(h);
// hora: cenit, horizonte, sol, intensidad del sol, ambiente cielo, ambiente suelo, intensidad ambiente
const K = [
  [0, C(0x070c18), C(0x20283c), C(0x9db4e6), .5, C(0x4a5c88), C(0x2a2724), 1.25], [5.4, C(0x0c1630), C(0x343a54), C(0x9db4e6), .45, C(0x50628e), C(0x2c2926), 1.25],
  [6.2, C(0x35557f), C(0xe8a877), C(0xffb070), 1.1, C(0x8f9fc0), C(0x4a4038), 1.2], [7.5, C(0x3f78b8), C(0xcfdbe4), C(0xffe2bd), 2.5, C(0xb4cbe6), C(0x6a6458), 1.45],
  [12, C(0x2f6fbd), C(0xc4d9ea), C(0xfff6e6), 3.2, C(0xbdd6f0), C(0x77705f), 1.5], [16.8, C(0x3a74b4), C(0xd6dce0), C(0xffe6c0), 2.6, C(0xb4cbe6), C(0x6f6656), 1.4],
  [18.0, C(0x344a78), C(0xf09a5c), C(0xff9850), 1.2, C(0x9a93b0), C(0x4c4038), 1.15], [18.8, C(0x121d3a), C(0x54465e), C(0x9db4e6), .45, C(0x52608a), C(0x2c2926), 1.25], [24, C(0x070c18), C(0x20283c), C(0x9db4e6), .5, C(0x4a5c88), C(0x2a2724), 1.25],
];

const paso = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

export class Cielo {
  constructor(escena, sombras = true) {
    this.escena = escena; this.hora = 9.5; this.lluvia = 0; this.nubes = .28; this.niebla = 0; this.granizo = 0; this.viento = 5; this.rayo = 0; this.gris = new THREE.Color(); this.soplo = new THREE.Vector3(); this.sol = new THREE.DirectionalLight(0xffffff, 3); this.amb = new THREE.HemisphereLight(0xffffff, 0x777777, 1.4); escena.add(this.sol, this.sol.target, this.amb);
    const s = this.sol.shadow; s.mapSize.set(2048, 2048); s.camera.near = 10; s.camera.far = 700; this.medio = 95; Object.assign(s.camera, { left: -95, right: 95, top: 95, bottom: -95 }); s.bias = -.00012; s.normalBias = .03;   /* margen corto (8 cm): la sombra nace pegada al objeto. Las fachadas usan uno mayor, ver ciudad.js */ this.sombras(sombras);
    escena.fog = new THREE.FogExp2(0xc4d9ea, .00016); this.cen = new THREE.Color(); this.hor = new THREE.Color(); this.tmp = new THREE.Vector3();
    const m = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,   /* al fondo (z = w): se pinta lo ultimo y solo donde no hay nada delante */ uniforms: { ...U, lluvia: { value: 0 }, nubes: { value: .28 }, niebla: { value: 0 }, rayo: { value: 0 }, deriva: { value: 0 }, bruma: { value: new THREE.Color() }, luna: { value: new THREE.Vector3(.3, .7, .4).normalize() } },
      vertexShader: 'varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }',
      fragmentShader: `varying vec3 d; uniform float noche,lluvia,nubes,niebla,rayo,deriva; uniform vec3 bruma,horizonte,cenit,soldir,colorSol,luna;
        float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float r1(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
        float fb(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*r1(p); p=p*2.03+17.; a*=.5; } return s; }
        void main(){ vec3 r=normalize(d); float h=max(r.y,0.); vec3 c=mix(horizonte,cenit,pow(smoothstep(0.,.75,h),.62)); float s=max(dot(r,soldir),0.);
          c+=colorSol*(pow(s,900.)*14.+pow(s,24.)*.16+pow(s,4.)*.05)*(1.-lluvia)*(1.-noche); c+=vec3(.9,.93,1.)*noche*(smoothstep(.9994,.9997,dot(r,luna))*1.1+pow(max(dot(r,luna),0.),300.)*.12)*(1.-lluvia);
          if(noche>.05){ vec3 q=floor(r*130.); float e=fract(sin(dot(q,vec3(127.1,311.7,74.7)))*43758.5453); if(e>.985){ float br=fract(e*991.), ds=length(r-normalize(q+.5)); c+=mix(vec3(1.,.86,.70),vec3(.78,.88,1.),fract(e*577.))*smoothstep(.0011+.0012*br*br,.0003,ds)*(.25+1.1*br*br)*noche*(1.-lluvia)*smoothstep(.02,.3,h); } }
          if(r.y>.01){ vec2 u=r.xz/(r.y+.13)*1.15+deriva; float n=fb(u); float cu=mix(.64,.14,nubes); float a=smoothstep(cu,cu+.26,n)*smoothstep(.01,.16,r.y); float l=fb(u+soldir.xz*.16); float so=clamp(.62+(n-l)*2.2,0.,1.);
            vec3 bl=mix(cenit*.75+horizonte*.35,horizonte*.35+colorSol*.62,so); bl=mix(bl,vec3(.36,.39,.43)*(1.-noche*.88),lluvia*.85); bl=mix(bl,vec3(.05,.06,.09),noche*.9); c=mix(c,bl,a*.92); if(rayo>.01) c+=vec3(.75,.82,1.)*rayo*(.35+1.3*a*fb(u*2.3+3.)); }
          c=mix(c,bruma,niebla*smoothstep(.75,.0,r.y));
          gl_FragColor=vec4(c,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.domo = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), m); this.domo.frustumCulled = false; this.domo.renderOrder = 9; escena.add(this.domo);
    const n = 2600, p = new Float32Array(n * 6), g = new THREE.BufferGeometry(); for (let i = 0; i < n; i++) { const x = Math.random(), y = Math.random(), z = Math.random(); p.set([x, y, z, x, y, z], i * 6); } g.setAttribute('position', new THREE.BufferAttribute(p, 3)); const e = new Float32Array(n * 2); for (let i = 0; i < n; i++) e[i * 2 + 1] = 1; g.setAttribute('ext', new THREE.BufferAttribute(e, 1));
    this.gotas = new THREE.LineSegments(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: U.tiempo, c: { value: new THREE.Vector3() }, v: { value: new THREE.Vector3() }, o: { value: new THREE.Vector3() }, gr: { value: 0 }, a: { value: 0 } },
      vertexShader: 'attribute float ext; uniform float t,gr; uniform vec3 c,v,o; varying float al; void main(){ vec3 L=vec3(46.,26.,46.); vec3 p=position*L+o; p.y-=t*21.*(.8+.4*fract(position.x*91.)); vec3 e=ext*mix(vec3(0.,.62,0.)+v*.022,vec3(0.,.07,0.),step(fract(position.z*57.),gr*.7)); vec3 q=mod(p-c+L*.5,L)-L*.5+c+e; al=1.-ext*.8; gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }',
      fragmentShader: 'uniform float a; varying float al; void main(){ gl_FragColor=vec4(.72,.78,.86,a*al*.34); }' }));
    this.gotas.frustumCulled = false; this.gotas.visible = false; escena.add(this.gotas);
  }
  /** Relampago: ilumina el cielo y la calle un instante. f = 0..1 */
  relampago(f) { this.rayo = Math.max(this.rayo, f); }
  sombras(v) { this.sol.castShadow = v; }
  actualizar(foco, camara, vel, dt) {
    const h = ((this.hora % 24) + 24) % 24; let i = 0; while (i < K.length - 2 && K[i + 1][0] <= h) i++; const a = K[i], b = K[i + 1], f = (h - a[0]) / (b[0] - a[0]), ll = this.lluvia, L = Math.min(1, Math.max(ll, .8 * paso(.62, .98, this.nubes), .7 * this.niebla)), m = (x, y) => x + (y - x) * f;
    this.cen.copy(a[1]).lerp(b[1], f); this.hor.copy(a[2]).lerp(b[2], f); const no = h < 5.6 || h > 18.7 ? 1 : h < 6.4 ? 1 - (h - 5.6) / .8 : h > 17.9 ? (h - 17.9) / .8 : 0; const gris = (.42 - .37 * no);
    this.cen.lerp(this.gris.setRGB(gris * .8, gris * .87, gris), L * .85); this.hor.lerp(this.gris.setRGB(gris * 1.15, gris * 1.2, gris * 1.27), L * .85);
    // sol ecuatorial: sale por el este, pasa casi por el cenit
    const ang = (h - 6.15) / 12 * Math.PI, dia = Math.sin(ang), d = this.tmp; if (dia > .02) d.set(Math.cos(ang), Math.max(dia, .07), .24).normalize(); else d.set(.35, .75, .42).normalize();
    this.sol.color.copy(a[3]).lerp(b[3], f); this.sol.intensity = m(a[4], b[4]) * (1 - .8 * L);
    // nubes sueltas que tapan el sol a ratos
    const T = this.deriva = (this.deriva || 0) + dt * (.0016 + .00028 * this.viento), on = .5 + .28 * Math.sin(T * 19) + .22 * Math.sin(T * 47 + 1.3), tapa = paso(1 - this.nubes - .16, 1 - this.nubes + .16, on) * (1 - L) * paso(.2, .45, this.nubes); this.sol.intensity *= 1 - .55 * tapa;
    this.rayo *= Math.exp(-dt * 6); this.amb.color.copy(a[5]).lerp(b[5], f); this.amb.groundColor.copy(a[6]).lerp(b[6], f); this.amb.intensity = m(a[7], b[7]) * (1 - .12 * L) + this.rayo * (1.3 + 1.4 * no);
    // la sombra avanza por pasos de texel para que no tiemble
    const q = this.medio * 2 / 1024; this.sol.target.position.set(Math.round(foco.x / q) * q, Math.round(foco.y), Math.round(foco.z / q) * q); this.sol.position.copy(this.sol.target.position).addScaledVector(d, 320);
    U.noche.value = no; U.soldir.value.copy(d); U.horizonte.value.copy(this.hor); U.cenit.value.copy(this.cen); U.colorSol.value.copy(this.sol.color).multiplyScalar(no > .5 ? 0 : (1 - L) * (1 - .6 * tapa)); U.tiempo.value += dt; const ob = Math.min(1, ll * 2.2 + this.niebla * .12), sube = ob > U.mojado.value; U.mojado.value += (ob - U.mojado.value) * Math.min(1, dt * (sube ? .04 + .12 * ll : .010 + .026 * (1 - no) * (1 - L) + .0006 * this.viento));   // con sol y viento se seca antes
    this.escena.fog.color.copy(this.hor).lerp(this.cen, .22); this.escena.fog.density = .00011 + .00028 * L + .0005 * ll + .0115 * this.niebla * this.niebla + .00003 * no; const D = this.domo.material.uniforms; D.lluvia.value = L; D.nubes.value = this.nubes; D.niebla.value = Math.min(1, this.niebla * 1.2); D.rayo.value = this.rayo; D.deriva.value = T; D.bruma.value.copy(this.escena.fog.color); this.domo.position.copy(camara.position);
    this.gotas.visible = ll > .04; if (this.gotas.visible) { const u = this.gotas.material.uniforms, w = this.soplo.set(-this.viento * .16, 0, this.viento * .07); u.c.value.copy(camara.position); u.v.value.copy(vel).sub(w); u.o.value.addScaledVector(w, dt); u.a.value = .35 + .65 * ll; u.gr.value = this.granizo; this.gotas.geometry.setDrawRange(0, 2 * Math.round(2600 * Math.min(1, .12 + ll))); }
  }
}
