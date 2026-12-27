// Dibujo de las palomas: una sola malla por instancias. Las alas se pliegan y baten, y la cabeza picotea, en el sombreador de vertices.
import * as THREE from 'three';
const TOPE = 40, TONOS = [0xffffff, 0xe4e8ee, 0xb9bec6, 0xf3e6d6, 0x8b8f97, 0xffffff], C = (h) => new THREE.Color(h);
/** Paloma de 33 cm mirando a -z. El atributo pluma vale 0 en el cuerpo y +-(0..1) a lo largo de cada ala; parte = 1 en cabeza y cuello, 2 en las patas. */
function geometria() {
  const P = [], K = [], W = [], Q = [], tri = (a, b, c, col, pl = [0, 0, 0], pa = [0, 0, 0]) => { P.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) { const k = Array.isArray(col) ? col[i] : col; K.push(k.r, k.g, k.b); W.push(pl[i]); Q.push(pa[i]); } };
  const gris = C(0x6f7884), claro = C(0x9aa2ac), cuello = C(0x35524e), oscuro = C(0x3b4048), pico = C(0x2a2622), pata = C(0xb0443a);
  const A = [[.165, .012, .135, claro, 0], [.07, .046, .125, claro, 0], [-.03, .066, .125, gris, 0], [-.088, .050, .145, cuello, 0], [-.112, .029, .185, cuello, 1], [-.124, .031, .212, oscuro, 1], [-.150, .021, .213, oscuro, 1], [-.180, .003, .204, pico, 1]], n = 7, an = A.map(([z, r, y]) => Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI; return [Math.sin(a) * r, y + Math.cos(a) * r * 1.02, z]; }));
  for (let j = 0; j < A.length - 1; j++) for (let i = 0; i < n; i++) { const k = (i + 1) % n, a = an[j][i], b = an[j][k], c = an[j + 1][k], d = an[j + 1][i], p = A[j][4], q = A[j + 1][4], u = A[j][3], v = A[j + 1][3]; tri(a, b, c, [u, u, v], [0, 0, 0], [p, p, q]); tri(a, c, d, [u, v, v], [0, 0, 0], [p, q, q]); }
  tri([-.018, .14, .12], [.018, .14, .12], [.036, .128, .25], [gris, gris, oscuro]); tri([-.018, .14, .12], [.036, .128, .25], [-.036, .128, .25], [gris, oscuro, oscuro]);
  for (const s of [-1, 1]) {
    tri([s * .024, .085, .0], [s * .030, .085, .012], [s * .026, 0, .002], pata, [0, 0, 0], [2, 2, 2]); tri([s * .026, .004, -.028], [s * .036, .004, .012], [s * .016, .004, .012], pata, [0, 0, 0], [2, 2, 2]);
    const R = [[.040, -.062, .075, claro], [.155, -.085, .062, claro], [.225, -.060, .060, gris], [.330, .000, .030, oscuro]]; for (let j = 0; j < 3; j++) { const [x, a, b, u] = R[j], [X, d, e, v] = R[j + 1], w = s * (x - .04) / .29, z = s * (X - .04) / .29, y = .158; tri([s * x, y, a], [s * x, y, b], [s * X, y, e], [u, u, v], [w || s * 1e-3, w || s * 1e-3, z]); tri([s * x, y, a], [s * X, y, e], [s * X, y, d], [u, v, v], [w || s * 1e-3, z, z]); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); g.setAttribute('pluma', new THREE.Float32BufferAttribute(W, 1)); g.setAttribute('parte', new THREE.Float32BufferAttribute(Q, 1)); g.computeVertexNormals(); return g;
}
const mueve = (h) => {
  h.vertexShader = h.vertexShader.replace('#include <common>', `#include <common>
attribute float pluma, parte; attribute vec3 gesto;   // gesto: ala abierta 0..1, fase del aleteo, picoteo 0..1
vec3 ave(vec3 p){
  if(pluma!=0.){ float s=abs(pluma), l=sign(pluma), an=(sin(gesto.y)*.95+.12)*(.55+.6*s), x=abs(p.x)-.04; vec3 ab=vec3(l*(.04+x*cos(an)),p.y+x*sin(an),p.z), ce=vec3(l*(.058+.010*s),.152-.022*s-(p.z>0.?.030:.0),mix(p.z,.02,.25)+.10*s); return mix(ce,ab,gesto.x); }
  if(parte>1.5){ p.y=mix(p.y,.075+p.y*.25,gesto.x); p.z+=.06*gesto.x; return p; }
  float a=gesto.z*(.45+.95*parte), c=cos(a), s=sin(a); vec2 o=vec2(.11,-.02); p.yz-=o; p.yz=vec2(c*p.y+s*p.z,c*p.z-s*p.y); p.yz+=o; return p;
}`).replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed=ave(transformed);');
};

export class Aves {
  constructor(escena) {
    const g = geometria(), m = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }); m.onBeforeCompile = mueve; m.customProgramCacheKey = () => 'paloma'; const im = this.im = new THREE.InstancedMesh(g, m, TOPE);
    this.gesto = new THREE.InstancedBufferAttribute(new Float32Array(TOPE * 3), 3).setUsage(THREE.DynamicDrawUsage); g.setAttribute('gesto', this.gesto); im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.setColorAt(0, C(0xffffff)); im.count = 0; im.visible = false; im.frustumCulled = false; im.castShadow = true;
    const d = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }); d.onBeforeCompile = mueve; d.customProgramCacheKey = () => 'paloma-sombra'; im.customDepthMaterial = d; escena.add(im); this.M = new THREE.Matrix4(); this.Q = new THREE.Quaternion(); this.E = new THREE.Euler(0, 0, 0, 'YXZ'); this.P = new THREE.Vector3(); this.S = new THREE.Vector3(1, 1, 1); this.K = TONOS.map(C);
  }
  dibujar(l) {
    const im = this.im, n = Math.min(TOPE, l.length); im.count = n; im.visible = n > 0; if (!n) return;
    for (let i = 0; i < n; i++) { const p = l[i]; im.setMatrixAt(i, this.M.compose(this.P.set(p.x, p.y, p.z), this.Q.setFromEuler(this.E.set(p.abre * .22, -p.rumbo, 0)), this.S)); im.setColorAt(i, this.K[p.tono]); this.gesto.setXYZ(i, p.abre, p.fase, p.pica); }
    im.instanceMatrix.needsUpdate = im.instanceColor.needsUpdate = this.gesto.needsUpdate = true;
  }
}
