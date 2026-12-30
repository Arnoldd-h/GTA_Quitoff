// Cielo, sol ecuatorial, noche, nubes, niebla y lluvia.
import * as THREE from 'three';
import { SombraDistante } from './rendimiento.js';
import { U } from './ciudad.js';
import { crearMeteoros, actualizarMeteoros } from './meteoros.js';

const C = (h) => new THREE.Color(h);
// hora: cenit, horizonte, sol, intensidad del sol, ambiente cielo, ambiente suelo, intensidad ambiente
const K = [
  [0, C(0x060a1c), C(0x2b2450), C(0x9db4f0), .55, C(0x4c5c90), C(0x2c2828), 1.35], [5.4, C(0x0e1740), C(0x4a3a6c), C(0x9db4f0), .5, C(0x5a629e), C(0x322a34), 1.4],
  [6.2, C(0x35579a), C(0xffa27c), C(0xffa066), 1.7, C(0xae9ccc), C(0x5c4640), 1.75], [7.5, C(0x2f74c4), C(0xf0dcc4), C(0xffd9a4), 3, C(0xb8cdea), C(0x75695a), 1.55],
  [12, C(0x1d66c4), C(0xbfe0f2), C(0xfff3dc), 3.7, C(0xb8d6f6), C(0x80745e), 1.45], [16, C(0x2a70c0), C(0xe6e0cf), C(0xffe2b0), 3.3, C(0xb8cdea), C(0x7c6c56), 1.5],
  [17.3, C(0x3a68ae), C(0xffc88c), C(0xffb868), 3, C(0xc8b9b8), C(0x7a6450), 1.65], [18, C(0x3d4a92), C(0xff8a5c), C(0xff8446), 1.9, C(0xbca6ac), C(0x6a5044), 1.7],
  [18.5, C(0x262a68), C(0xc85a80), C(0xb08cc8), .6, C(0x7c74a4), C(0x3c3236), 1.5], [19.2, C(0x0b1130), C(0x40306a), C(0x9db4f0), .55, C(0x545c9c), C(0x302832), 1.45], [24, C(0x060a1c), C(0x2b2450), C(0x9db4f0), .55, C(0x4e5a98), C(0x2e2730), 1.4],
];

const paso = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

// Cinco escalas de ruido periódico preparadas una sola vez. El canal rojo
// representa el espesor de la capa baja y el verde da el detalle de los bordes.
function campoNubes() {
  const n = 256, datos = new Uint8Array(n*n*2);
  let semilla = 971;
  for (let canal = 0; canal < 2; canal++) {
    const f = new Float32Array(n*n);
    for (let nivel = 0; nivel < 5; nivel++) {
      const lado = (4 << canal) << nivel, bordes = lado-1;
      const r = new Float32Array(lado*lado);
      for (let j = 0; j < r.length; j++) {
        semilla = (Math.imul(semilla, 1664525) + 1013904223) >>> 0;
        r[j] = semilla / 4294967296;
      }
      const peso = .5 / (1 << nivel);
      for (let y = 0; y < n; y++) {
        const v = y*lado/n, j = Math.floor(v), b = paso(0,1,v-j), siguiente = (j+1)&bordes;
        for (let x = 0; x < n; x++) {
          const u = x*lado/n, i = Math.floor(u), a = paso(0,1,u-i), otro = (i+1)&bordes;
          const lo = r[j*lado+i]*(1-a)+r[j*lado+otro]*a;
          const hi = r[siguiente*lado+i]*(1-a)+r[siguiente*lado+otro]*a;
          f[y*n+x] += (lo*(1-b)+hi*b)*peso;
        }
      }
    }
    for (let j = 0; j < f.length; j++) datos[2*j+canal] = Math.round(f[j]*255);
  }
  const mapa = new THREE.DataTexture(datos,n,n,THREE.RGFormat);
  mapa.wrapS = mapa.wrapT = THREE.RepeatWrapping;
  mapa.minFilter = THREE.LinearMipmapLinearFilter;
  mapa.magFilter = THREE.LinearFilter;
  mapa.generateMipmaps = mapa.needsUpdate = true;
  const muestra = (x,y) => datos[2*((x&(n-1))+(y&(n-1))*n)]/255;
  // La luz directa consulta el mismo campo que cubre el disco solar.
  function densidad(x,y) {
    const u=x*n-.5, v=y*n-.5, i=Math.floor(u), j=Math.floor(v), a=u-i, b=v-j;
    return (muestra(i,j)*(1-a)+muestra(i+1,j)*a)*(1-b)
         + (muestra(i,j+1)*(1-a)+muestra(i+1,j+1)*a)*b;
  }
  return { mapa, densidad };
}

export class Cielo {
  constructor(escena, sombras = true) {
    this.escena = escena; this.hora = 9.5; this.lluvia = 0; this.nubes = .28; this.niebla = 0; this.granizo = 0; this.viento = 5; this.rayo = 0; this.gris = new THREE.Color(); this.soplo = new THREE.Vector3(); this.sol = new THREE.DirectionalLight(0xffffff, 3); this.amb = new THREE.HemisphereLight(0xffffff, 0x777777, 1.4); escena.add(this.sol, this.sol.target, this.amb);
    const s = this.sol.shadow; s.mapSize.set(2048, 2048); s.camera.near = 10; s.camera.far = 700; this.medio = 95; Object.assign(s.camera, { left: -95, right: 95, top: 95, bottom: -95 }); s.bias = -.00012; s.normalBias = .03;   /* margen corto (8 cm): la sombra nace pegada al objeto. Las fachadas usan uno mayor, ver ciudad.js */
    // cascadas media y lejana, solo en Alta y Ultra; el relevo entre ellas se hace en superficie.js
    const otra = (medio, bias, normal) => { const l = new THREE.DirectionalLight(0xffffff, 0), q = l.shadow; q.mapSize.set(1024, 1024); Object.assign(q.camera, { near: 10, far: 700, left: -medio, right: medio, top: medio, bottom: -medio }); q.bias = bias; q.normalBias = normal; l.visible = false; escena.add(l, l.target); return l; };
    this.solMed = otra(115, -.00025, .08); this.solLej = otra(240, -.00045, .15); this.cascadas = 1;
    this.sombraMedia = new SombraDistante(this.solMed, .105, 3);
    this.sombraLejana = new SombraDistante(this.solLej, .205, 6);
    this.sombras(sombras); this.azulNoche = new THREE.Color(0x4a5c88);
    escena.fog = new THREE.FogExp2(0xc4d9ea, .000045); this.cen = new THREE.Color(); this.hor = new THREE.Color(); this.tmp = new THREE.Vector3();
    this.campo = campoNubes();
    this.aire = new THREE.Vector2();
    const m = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,   /* al fondo (z = w): se pinta lo ultimo y solo donde no hay nada delante */ uniforms: { ...U, dorada: { value: 0 }, lluvia: { value: 0 }, nubes: { value: .28 }, niebla: { value: 0 }, rayo: { value: 0 }, deriva: { value: 0 }, bruma: { value: new THREE.Color() }, luna: { value: new THREE.Vector3(.3, .7, .4).normalize() } },
      vertexShader: 'varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }',
      fragmentShader: `varying vec3 d; uniform float noche,lluvia,nubes,niebla,rayo,deriva,dorada,calidadFx; uniform vec3 bruma,horizonte,cenit,soldir,colorSol,luna;
        float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float r1(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
        uniform sampler2D campo;
        uniform vec2 posicionNubes;
        float fb(vec2 p){ return texture2D(campo,p*.25).r; }
        float rp(vec2 p,float n){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); float a=mod(i.x,n), b=mod(i.x+1.,n); return mix(mix(h1(vec2(a,i.y)),h1(vec2(b,i.y)),f.x),mix(h1(vec2(a,i.y+1.)),h1(vec2(b,i.y+1.)),f.x),f.y); }
        float fp(vec2 p,float n){ return texture2D(campo,vec2(p.x*3./n,p.y*.125)).g; }
        void main(){ vec3 r=normalize(d); float h=max(r.y,0.); vec3 c=mix(horizonte,cenit,pow(smoothstep(0.,.75,h),.62)); float s=max(dot(r,soldir),0.), haciaSol=dot(normalize(r.xz+vec2(1e-5)),normalize(soldir.xz+vec2(1e-5)))*.5+.5;
          if(dorada>.01){ float altura=(h-.20)/.15,ban=exp(-altura*altura); c=mix(c,mix(vec3(.62,.30,.60),vec3(1.05,.40,.42),haciaSol),ban*dorada*.62); c=mix(c,vec3(1.25,.60,.20),exp(-h*11.)*haciaSol*haciaSol*dorada*.75); }   // franja rosa y horizonte encendido del lado del sol
          c+=colorSol*(pow(s,900.)*14.+pow(s,90.)*.32+pow(s,14.)*.20+pow(s,4.)*.06)*(1.-lluvia)*(1.-noche); c+=vec3(.9,.93,1.)*noche*(smoothstep(.9994,.9997,dot(r,luna))*1.1+pow(max(dot(r,luna),0.),300.)*.12)*(1.-lluvia);
          if(noche>.05){ vec3 q=floor(r*130.); float e=fract(sin(dot(q,vec3(127.1,311.7,74.7)))*43758.5453); if(e>.985){ float br=fract(e*991.), ds=length(r-normalize(q+.5)); c+=mix(vec3(1.,.86,.70),vec3(.78,.88,1.),fract(e*577.))*(1.-smoothstep(.0003,.0011+.0012*br*br,ds))*(.25+1.1*br*br)*noche*(1.-lluvia)*smoothstep(.02,.3,h); } }
          if(r.y>.01){
            vec2 eje=r.xz/(r.y+.13);
            vec2 u=eje*1.15+posicionNubes;
            float n=fb(u), cu=mix(.64,.14,nubes);
            float a=smoothstep(cu,cu+.26,n)*smoothstep(.01,.16,r.y);
            float l=fb(u+soldir.xz*.16);
            float so=clamp(.57+(n-l)*2.35+.35*(.5-n),0.,1.);
            if(calidadFx>.5){
              // Cirros altos. Su deriva es más lenta que la del banco de nubes bajo.
              vec2 cirro=eje*vec2(.24,.87)+posicionNubes*.11;
              float fino=texture2D(campo,cirro+vec2(0.,fb(u*1.3)*.09)).g;
              float velo=smoothstep(.53,.76,fino)*smoothstep(.07,.4,h)*(1.-lluvia);
              c=mix(c,horizonte*.63+colorSol*.41,velo*.32);
            }
            vec3 bl=mix(cenit*.62+horizonte*.36,horizonte*.42+colorSol*.68,so);
            bl=mix(bl,mix(vec3(.50,.30,.52),vec3(1.5,.62,.40),so*(.35+.65*haciaSol)),dorada*.8);
            bl=mix(bl,vec3(.34,.38,.46)*(.70+.54*so),lluvia*.88);
            bl=mix(bl,vec3(.026,.031,.058)*(.82+.48*so),noche*.96);
            // Los bordes delgados dejan pasar el contraluz. La zona densa apaga el sol.
            float borde=(1.-smoothstep(cu+.09,cu+.31,n))*pow(s,9.);
            bl+=colorSol*borde*(.65+.38*dorada);
            c=mix(c,bl,a*.986);
            if(rayo>.01) c+=vec3(.75,.82,1.)*rayo*(.35+1.3*a*fb(u*2.3+3.));
          }
          /* cumulos de base plana sobre las montanas: masas altas con el borde encendido. x da la vuelta al horizonte (24 celdas de 15 grados) y se repite sin costura */
          if(calidadFx>.5&&h<.46&&r.y>.015){ float az=atan(r.x,-r.z), x=az*3.8197+deriva*2.4, ma=rp(vec2(x*.25,3.5),6.), top=.05+(.13+.17*nubes)*smoothstep(.34,.86,ma);
            if(ma>.32&&h<top+.17){ vec2 w=vec2(x,h*3.9); float n=fp(w,24.), dif=sin(atan(soldir.x,-soldir.z)-az), n2=fp(w+vec2(dif*.16,.13+.12*soldir.y),24.);
              float bor=(top-h)*4.2+(n-.47)*1.75, de=smoothstep(.0,.13,bor)*smoothstep(.030,.060,h+(n-.5)*.03)*smoothstep(.32,.44,ma), lu=clamp(.50+(n-n2)*2.6+(h/top-.55)*.42,0.,1.);
              vec3 som=mix(cenit*.40+horizonte*.46,vec3(.42,.27,.48),dorada*.8), cla=mix(mix(horizonte*.42+colorSol*.60,vec3(dot(horizonte*.42+colorSol*.60,vec3(.33))),.55),mix(vec3(.95,.48,.52),vec3(1.7,.82,.44),haciaSol),dorada*.85); vec3 cu2=mix(som,cla,lu)+colorSol*pow(s,8.)*(1.-smoothstep(0.,.35,bor))*.45;
              cu2=mix(cu2,horizonte,.50*(1.-smoothstep(.03,.18,h))); cu2=mix(cu2,vec3(.045,.05,.10),noche*.90); c=mix(c,cu2,de*.94*(1.-lluvia)*(1.-niebla)); } }
          c=mix(c,bruma,niebla*(1.-smoothstep(.0,.75,r.y)));
          gl_FragColor=vec4(c,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    m.uniforms.campo = { value: this.campo.mapa };
    m.uniforms.posicionNubes = { value: new THREE.Vector2() };
    this.domo = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), m); this.domo.frustumCulled = false; this.domo.renderOrder = 9; escena.add(this.domo);
    Object.assign(this, crearMeteoros(escena));
  }
  sombras(v) {
    this.sombraMedia.invalidar(); this.sombraLejana.invalidar();
    this.conSombras = v; this.sol.castShadow = v; for (const [l, n] of [[this.solMed, 2], [this.solLej, 3]]) { l.castShadow = l.visible = v && this.cascadas >= n; }
    const med = v && this.cascadas > 1 ? this.cerca : 95, c = this.sol.shadow.camera; this.medio = med; this.sol.shadow.radius = 95 / med; Object.assign(c, { left: -med, right: med, top: med, bottom: -med }); c.updateProjectionMatrix();   // la penumbra mide lo mismo con el mapa mas cerrado
  }
  /** Cuantos mapas de sombra hay y con que detalle: uno en Baja y Media, dos en Alta y tres en Ultra. */
  configurarCascadas(calidad) {
    this.cascadas = calidad === 'ultra' ? 3 : calidad === 'alta' ? 2 : 1; this.cerca = calidad === 'ultra' ? 28 : 36;
    const n = calidad === 'ultra' || calidad === 'alta' ? 2048 : calidad === 'media' ? 1536 : 1024, s = this.sol.shadow; if (s.mapSize.x !== n) { s.mapSize.set(n, n); if (s.map) { s.map.dispose(); s.map = null; } }
    this.sombras(this.conSombras);
  }
  /** Relampago: ilumina el cielo y la calle un instante. f = 0..1 */
  relampago(f) { this.rayo = Math.max(this.rayo, f); }
  actualizar(foco, camara, vel, dt) {
    const h = ((this.hora % 24) + 24) % 24; let i = 0; while (i < K.length - 2 && K[i + 1][0] <= h) i++; const a = K[i], b = K[i + 1], f = (h - a[0]) / (b[0] - a[0]), cl = this.clima, fijo = !!(cl && cl.activo), ll = this.lluvia, L = fijo ? ll : Math.min(1, Math.max(ll, .8 * paso(.62, .98, this.nubes), .7 * this.niebla)), m = (x, y) => x + (y - x) * f;
    this.cen.copy(a[1]).lerp(b[1], f); this.hor.copy(a[2]).lerp(b[2], f); const no = h < 5.6 || h > 18.7 ? 1 : h < 6.4 ? 1 - (h - 5.6) / .8 : h > 17.9 ? (h - 17.9) / .8 : 0; const gris = (.42 - .37 * no);
    this.cen.lerp(this.gris.setRGB(gris * .8, gris * .87, gris), L * .85); this.hor.lerp(this.gris.setRGB(gris * 1.15, gris * 1.2, gris * 1.27), L * .85);
    // sol ecuatorial: sale por el este, pasa casi por el cenit
    const ang = (h - 6.15) / 12 * Math.PI, dia = Math.sin(ang), d = this.tmp; if (dia > .02) d.set(Math.cos(ang), Math.max(dia, .07), .24).normalize(); else d.set(.35, .75, .42).normalize();
    this.sol.color.copy(a[3]).lerp(b[3], f); this.sol.intensity = m(a[4], b[4]) * (1 - .8 * L);
    // nubes sueltas que tapan el sol a ratos
    const T = this.deriva = (this.deriva || 0) + dt * (.0016 + .00028 * this.viento);
    this.aire.addScaledVector(U.viento.value, dt);
    const offset = this.domo.material.uniforms.posicionNubes.value;
    offset.set((camara.position.x-this.aire.x)*.0017,(camara.position.z-this.aire.y)*.0017);
    const esc = 1.15 / (d.y+.13);
    const opacidad = this.campo.densidad((d.x*esc+offset.x)*.25,(d.z*esc+offset.y)*.25);
    const cu = .64-.5*this.nubes;
    const tapa = paso(cu,cu+.26,opacidad) * (1-L) * paso(.01,.16,d.y) * (1-no);
    this.sol.intensity *= 1-.56*tapa;
    if (fijo) this.sol.intensity *= cl.solMult;
    this.rayo *= Math.exp(-dt * 6); this.amb.color.copy(a[5]).lerp(b[5], f); this.amb.groundColor.copy(a[6]).lerp(b[6], f); this.amb.intensity = m(a[7], b[7]) * (1 - .12 * L) * (fijo ? cl.ambMult : 1) + this.rayo * (1.3 + 1.4 * no); if (no > .5) this.amb.color.lerp(this.azulNoche, .25);
    // la sombra avanza por pasos de texel para que no tiemble
    const sigue = (l, medio) => { const q = medio * 2 / l.shadow.mapSize.x; l.target.position.set(Math.round(foco.x / q) * q, Math.round(foco.y), Math.round(foco.z / q) * q); l.position.copy(l.target.position).addScaledVector(d, 320); }; sigue(this.sol, this.medio);
    for (const [l, m, plan] of [[this.solMed, 115, this.sombraMedia], [this.solLej, 240, this.sombraLejana]]) if (l.visible) {
      plan.actualizar(dt, foco, d, camara, U.cargadas.value?.version);
      if (l.shadow.needsUpdate) sigue(l, m);
      l.color.copy(this.sol.color); l.intensity = this.sol.intensity;
    }
    U.precipitacion.value = ll;
    U.noche.value = no; U.soldir.value.copy(d); U.horizonte.value.copy(this.hor); U.cenit.value.copy(this.cen); U.colorSol.value.copy(this.sol.color).multiplyScalar(no > .5 ? 0 : (1 - L) * (1 - .6 * tapa)); U.tiempo.value += dt; const ob = Math.min(1, ll * 2.2 + this.niebla * .12), sube = ob > U.mojado.value; U.mojado.value += (ob - U.mojado.value) * Math.min(1, dt * (sube ? (fijo ? .16 : .04) + .12 * ll : .010 + .026 * (1 - no) * (1 - L) + .0006 * this.viento));   // con sol y viento se seca antes
    this.escena.fog.color.copy(this.hor).lerp(this.cen, .22); const hum = this.atm && this.atm.humedad > 80 ? (this.atm.humedad - 80) / 20 * .00014 : 0, base = .000036 + .00028 * L + .0005 * ll + .00002 * no;   // aire limpio: deja ver el Cotopaxi
    if (fijo && cl.pesoTinte > 0) this.escena.fog.color.lerp(cl.tinteNiebla, cl.pesoTinte); this.escena.fog.density = (fijo ? Math.max(cl.niebla, base) : base + .0115 * this.niebla * this.niebla) + hum; const D = this.domo.material.uniforms; D.lluvia.value = L; D.dorada.value = Math.max(paso(16.5, 17.7, h) * (1 - paso(18.3, 19, h)), paso(5.5, 6.1, h) * (1 - paso(6.7, 7.7, h))) * (1 - L); D.nubes.value = this.nubes; D.niebla.value = Math.min(1, this.niebla * 1.2); D.rayo.value = this.rayo; D.deriva.value = T; D.bruma.value.copy(this.escena.fog.color); this.domo.position.copy(camara.position);
    actualizarMeteoros(this, camara, vel, dt, L);
  }
}
