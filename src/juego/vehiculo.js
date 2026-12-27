// Vehiculos: fichas, modelos (cerca / lejos por instancias) y fisica arcade con deslizamiento.
import * as THREE from 'three';
import { glb, subeParte } from '../mundo/objetos.js';
import { json } from '../mundo/datos.js';
import { U } from '../mundo/ciudad.js';
import { acabadoAuto, sombraContacto } from '../mundo/acabado.js';

// ace m/s2, vmax m/s, mu agarre, masa t
export const FICHAS = {
  sedan: { nombre: 'Sedán', ace: 5.4, vmax: 46, mu: 1.12, masa: 1.1 }, hatchback: { nombre: 'Hatchback', ace: 5.8, vmax: 45, mu: 1.16, masa: 1 }, suv: { nombre: 'SUV', ace: 5.2, vmax: 45, mu: 1.05, masa: 1.7, campo: 1 },
  camioneta: { nombre: 'Camioneta doble cabina', ace: 5, vmax: 43, mu: 1.02, masa: 1.9, campo: 1 }, taxi: { nombre: 'Taxi', ace: 5.6, vmax: 46, mu: 1.12, masa: 1.1 }, patrullero: { nombre: 'Patrullero', ace: 7.6, vmax: 56, mu: 1.25, masa: 1.5 },
  deportivo: { nombre: 'Deportivo', ace: 9.8, vmax: 70, mu: 1.42, masa: 1.2 }, moto: { nombre: 'Moto', ace: 8.6, vmax: 52, mu: 1.2, masa: .35, moto: 1 }, bus: { nombre: 'Bus urbano', ace: 2.6, vmax: 27, mu: .95, masa: 9 }, trole: { nombre: 'Trolebús', ace: 2.4, vmax: 25, mu: .95, masa: 14 }, camion: { nombre: 'Camión de reparto', ace: 3.2, vmax: 32, mu: .95, masa: 4.5 },
};
const COLORES = [0xe9eaec, 0xe9eaec, 0xc9ccd0, 0x9da2a8, 0x4b5056, 0x17191c, 0x17191c, 0x8c1c20, 0x1d3a66, 0x33567a, 0x6b2a1e, 0xb8b09a, 0x24443a, 0xc2571c];
export const colorAlAzar = () => COLORES[Math.floor(Math.random() * COLORES.length)];

export class Flota {
  constructor(escena) { this.escena = escena; this.m = {}; this.l = []; this.pint = new Map(); this.G = new THREE.Group(); escena.add(this.G); }
  async cargar(avance) {
    const inf = await json('modelos/vehiculos/vehiculos.json').catch(() => ({})); let n = 0; const ks = Object.keys(FICHAS); this.freno = acabadoAuto(new THREE.MeshLambertMaterial({ color: 0x8a0a0a, emissive: 0xff1a0a, emissiveIntensity: 1.6 }), 'luz_trasera'); this.cola = acabadoAuto(new THREE.MeshLambertMaterial({ color: 0x8a0a0a, emissive: 0xff1a0a, emissiveIntensity: .1 }), 'luz_trasera'); this.faro = acabadoAuto(new THREE.MeshLambertMaterial({ color: 0xdfe4e8, emissive: 0xfff2d0, emissiveIntensity: .1 }), 'luz_delantera'); this.polR = new THREE.MeshBasicMaterial({ color: 0x550000 }); this.polA = new THREE.MeshBasicMaterial({ color: 0x000055 });
    await Promise.all(ks.map(async (k) => {
      const g = await glb(`vehiculos/${k}.glb`); avance && avance(++n / ks.length); if (!g) return; const s = g.scene, l1 = s.getObjectByName('lod1'); if (l1) l1.parent.remove(l1); s.updateMatrixWorld(true);
      s.traverse((o) => { if (!o.isMesh) return; const m = o.material, N = m.name; o.castShadow = false; o.receiveShadow = false;   /* la sombra la da el modelo sencillo */
        o.material = N === 'luz_trasera' ? this.cola : N === 'luz_delantera' ? this.faro : N === 'luz_policia_roja' ? this.polR : N === 'luz_policia_azul' ? this.polA : this._mat(m, !!o.geometry.attributes.color, /^rueda/.test(o.name) || /^rueda/.test(o.parent.name)); });
      let inst = null; if (l1) { let me = null; l1.updateMatrixWorld(true); l1.traverse((o) => { if (o.isMesh) me = me || o; }); if (me) { const ge = me.geometry.clone().applyMatrix4(me.matrixWorld); inst = new THREE.InstancedMesh(ge, acabadoAuto(new THREE.MeshLambertMaterial({ vertexColors: !!ge.attributes.color }), 'lod'), 70); inst.count = 0; inst.frustumCulled = false; inst.castShadow = true; inst.ns = 0; const im = inst; im.onBeforeShadow = () => { im.nv = im.count; im.count = im.ns; }; im.onAfterShadow = () => { im.count = im.nv; }; inst.setColorAt(0, new THREE.Color(1, 1, 1)); this.G.add(inst); } }
      const b = new THREE.Box3().setFromObject(s), z = b.getSize(new THREE.Vector3()), i = inf[k] || {}, rp = (...n) => { const o = n.map((q) => s.getObjectByName(q)).find(Boolean); return o ? o.position : null; }, rd = rp('rueda_DD', 'rueda_D'), rt = rp('rueda_TD', 'rueda_T'); this.m[k] = { s, inst, ejes: rd && rt ? [Math.abs(rd.x), rd.z, Math.abs(rt.x), rt.z] : [z.x * .4, -z.z * .3, z.x * .4, z.z * .3], largo: i.largo || z.z, ancho: i.ancho || z.x, alto: i.alto || z.y, batalla: i.batalla || z.z * .6, via: i.via || z.x * .8, radio: i.radio_rueda || .32, faros: i.faros || [[-.6, .7, -z.z / 2], [.6, .7, -z.z / 2]], asiento: i.asiento || [-.35, .9, 0] };
    }));
  }
  _mat(m, vc, rueda) {
    const N = m.name, r = new THREE.MeshLambertMaterial({ name: N, color: m.color, map: m.map, vertexColors: vc, side: m.side, transparent: N === 'vidrio' ? false : m.transparent, opacity: N === 'vidrio' ? 1 : m.opacity, alphaTest: m.alphaTest }); if (N === 'vidrio') r.color.set(0x0c1013); return acabadoAuto(r, N, { rueda });
  }
  _conos() { const c = document.createElement('canvas'); c.width = 64; c.height = 128; const x = c.getContext('2d'), im = x.createImageData(64, 128); for (let j = 0; j < 128; j++) for (let i = 0; i < 64; i++) { const v = 1 - j / 127, u = (i - 31.5) / 32, a = .32 + v * .62, b = Math.max(0, 1 - (u / a) ** 2) ** 1.5 * Math.min(1, v * 9) * (1 - v) ** 1.35; im.data.set([255, 238, 205, 255 * b], (j * 64 + i) * 4); } x.putImageData(im, 0, 0); const g = new THREE.PlaneGeometry(6.4, 15); g.rotateX(-Math.PI / 2); g.translate(0, 0, -7.5); const m = this.conos = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -14, opacity: .5 }), 40); m.count = 0; m.frustumCulled = false; m.renderOrder = 3; this.G.add(m); }
  tipos() { return Object.keys(this.m); }
  _modelo(v) {
    const M = this.m[v.tipo], s = M.s.clone(true); let pint = this.pint.get(v.color + v.tipo); s.traverse((o) => { if (o.isMesh && o.material.name === 'pintura') { if (!pint) { pint = o.material.clone(); pint.onBeforeCompile = o.material.onBeforeCompile; pint.customProgramCacheKey = o.material.customProgramCacheKey; pint.color.set(v.color); this.pint.set(v.color + v.tipo, pint); } o.material = pint; } });
    s.rotation.order = 'YXZ'; v.luces = []; s.traverse((o) => { if (o.isMesh && o.material === this.cola) v.luces.push(o); }); v.ruedas = ['rueda_DI', 'rueda_DD', 'rueda_TI', 'rueda_TD', 'rueda_D', 'rueda_T'].map((n) => s.getObjectByName(n)).filter(Boolean); v.ruedas.forEach((r) => { r.rotation.order = 'YXZ'; }); v.cuerpo = s.getObjectByName('carroceria'); if (v.cuerpo) v.cy0 = v.cuerpo.position.y; return s;
  }
  crear(tipo, x, y, z, rumbo, color = colorAlAzar()) { if (!this.m[tipo]) tipo = this.tipos()[0]; const v = new Vehiculo(tipo, this.m[tipo], color); v.x = x; v.y = y; v.z = z; v.rumbo = rumbo; this.l.push(v); return v; }
  quitar(v) { const i = this.l.indexOf(v); if (i >= 0) this.l.splice(i, 1); if (v.g) this.G.remove(v.g); v.g = null; v.muerto = true; }
  dibujar(cam, jug, dt) {   // jug: el que lleva al jugador, al volante o de pasajero
    const n = {}, som = {}, M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(0, 0, 0, 'YXZ'), P = new THREE.Vector3(), S = new THREE.Vector3(1, 1, 1), C = new THREE.Color(), no = Math.max(U.noche.value, (this.penumbra || 0) * .55); this.cola.emissiveIntensity = .08 + no * .55; this.faro.emissiveIntensity = .15 + no * 2.2; const t = performance.now() % 700 < 350; this.polR.color.setHex(t ? 0xff2020 : 0x330000); this.polA.color.setHex(t ? 0x000033 : 0x2850ff);
    if (!this.conos) this._conos(); if (!this.contacto) this.G.add(this.contacto = sombraContacto(120)); let nc = 0, ns = 0; const hay = no > .25, S2 = new THREE.Vector3();
    for (const v of this.l) {
      const d = Math.hypot(v.x - cam.x, v.z - cam.z, v.y - cam.y), cerca = d < (v.g && v.g.visible ? 50 : 42) || v === jug; if (hay && v !== jug && d < 130 && nc < 40 && v.ia !== 'quieto' && !v.abandonado) { E.set(v.cab, -v.rumbo, -v.alab); const a = v.M.largo / 2; this.conos.setMatrixAt(nc++, M.compose(P.set(v.x + Math.sin(v.rumbo) * a, v.y + .12, v.z - Math.cos(v.rumbo) * a), Q.setFromEuler(E), S)); }
      if (d < 170 && !v.aire && ns < 120) { E.set(v.cab, -v.rumbo, -v.alab); this.contacto.geometry.attributes.ejes.setXYZW(ns, ...v.M.ejes); this.contacto.setMatrixAt(ns++, M.compose(P.set(v.x, v.y + .03, v.z), Q.setFromEuler(E), S2.set(v.M.ancho * 1.30, 1, v.M.largo * 1.10))); }
      if (v !== jug && d < v.M.largo + 1) { const s = Math.sin(v.rumbo), c = Math.cos(v.rumbo), rx = cam.x - v.x, rz = cam.z - v.z; if (Math.abs(rx * s - rz * c) < v.M.largo / 2 + .35 && Math.abs(rx * c + rz * s) < v.M.ancho / 2 + .35 && cam.y - v.y < v.M.alto + .3) { if (v.g) v.g.visible = false; continue; } }   // la camara quedo dentro de otro vehiculo: no taparla
      if (cerca) { if (!v.g) { v.g = this._modelo(v); this.G.add(v.g); } v.g.visible = true; v.g.position.set(v.x, v.y, v.z); v.g.rotation.set(v.cab, -v.rumbo, -v.alab); if (v.cuerpo) { v.cuerpo.rotation.set(v.bx, 0, v.bz); v.cuerpo.position.y = v.cy0 + v.by; } v.rod -= v.vf * dt / v.M.radio; const dl = v.ruedas.length > 2 ? 2 : 1; v.ruedas.forEach((r, i) => { r.rotation.set(v.rod, i < dl ? -v.dir : 0, 0); }); for (const l of v.luces) l.material = v.frenando ? this.freno : this.cola; if (v.M.inst) (som[v.tipo] || (som[v.tipo] = [])).push(v); continue; }
      if (v.g) v.g.visible = false; const I = v.M.inst; if (!I || d > 700) continue; const k = n[v.tipo] || 0; if (k >= 70) continue; E.set(v.cab, -v.rumbo, -v.alab); I.setMatrixAt(k, M.compose(P.set(v.x, v.y, v.z), Q.setFromEuler(E), S)); I.setColorAt(k, C.set(v.color)); n[v.tipo] = k + 1;
    }
    this.contacto.count = ns; if (ns) this.contacto.instanceMatrix.needsUpdate = this.contacto.geometry.attributes.ejes.needsUpdate = true;
    this.conos.count = nc; if (nc) { this.conos.instanceMatrix.needsUpdate = true; this.conos.material.opacity = no * .5; }
    for (const k in this.m) { const I = this.m[k].inst; if (!I) continue; let q = n[k] || 0; I.count = q; for (const v of som[k] || []) if (q < 70) { E.set(v.cab + v.bx, -v.rumbo, -v.alab + v.bz); I.setMatrixAt(q++, M.compose(P.set(v.x, v.y + v.by, v.z), Q.setFromEuler(E), S)); } I.ns = q; I.visible = q > 0; if (q) { subeParte(I.instanceMatrix, q); if (I.count) subeParte(I.instanceColor, I.count); } }   // detras de los lejanos, los cercanos: solo los ve el mapa de sombras
  }
}

const G = 9.81;
export class Vehiculo {
  constructor(tipo, M, color) {
    Object.assign(this, { tipo, M, F: FICHAS[tipo], color: /taxi|patrullero|bus|trole/.test(tipo) ? 0xffffff : color, x: 0, y: 0, z: 0, rumbo: 0, vx: 0, vz: 0, vy: 0, giro: 0, dir: 0, cab: 0, alab: 0, bx: 0, bz: 0, by: 0, vbx: 0, vbz: 0, vby: 0, rod: 0, vf: 0, vl: 0, ax: 0, gas: 0, freno: 0, mano: false, volante: 0, frenando: false, derrape: 0, aire: false, danio: 0, golpe: 0, marcha: 1, rpm: .15 });
    const n = Math.max(2, Math.round(M.largo / M.ancho)), r = M.ancho / 2, m = M.largo / 2 - r; this.circ = Array.from({ length: n }, (_, i) => -m + 2 * m * i / (n - 1)); this.r = r; this.rad = M.largo / 2;
  }
  get vel() { return Math.hypot(this.vx, this.vz); }
  /** Un paso fijo. S = Suelo, mojado 0..1 */
  paso(dt, S, mojado) {
    const F = this.F, s = Math.sin(this.rumbo), c = Math.cos(this.rumbo), fx = s, fz = -c, dx = c, dz = s, b = this.M.batalla / 2, w = this.M.via / 2; let vf = this.vx * fx + this.vz * fz, vl = this.vx * dx + this.vz * dz; const av = Math.abs(vf);
    // suelo bajo las cuatro ruedas
    const h = this._h || (this._h = [0, 0, 0, 0]), pisa = this.pisa || (this.pisa = [0, 0, 0, 0]); let capa = 0; const yr = this.y + .25; for (let i = 0; i < 4; i++) { const a = i < 2 ? b : -b, l = i % 2 ? w : -w, r = S.en(this.x + fx * a + dx * l, this.z + fz * a + dz * l, yr); h[i] = r.y; pisa[i] = r.capa; if (r.capa > capa) capa = r.capa; } this.capa = capa;
    const obj = (h[0] + h[1] + h[2] + h[3]) / 4, pc = Math.atan2((h[0] + h[1] - h[2] - h[3]) / 2, b * 2), pa = Math.atan2((h[0] + h[2] - h[1] - h[3]) / 2, w * 2);
    const vyS = vf * Math.tan(pc) - vl * Math.tan(pa); this.vy -= G * dt; let y = this.y + this.vy * dt; if (y <= obj + .02 || (!this.aire && y < obj + .1 && this.vy < vyS + 1)) { const cae = vyS - this.vy; if (this.aire && cae > 3) { this.vby -= Math.min(cae, 9) * .35; this.golpe = Math.max(this.golpe, (cae - 5) * .06); } const e = obj - this.y; this.by -= Math.abs(e - vyS * dt) > .03 ? (e - vyS * dt) * .8 : 0; y = obj; this.vy = vyS; this.aire = false; } else this.aire = true; this.y = y;
    const k = this.aire ? .02 : .3; this.cab += (pc - this.cab) * k; this.alab += (pa - this.alab) * k;
    // direccion
    const dm = (F.moto ? .5 : .6) / (1 + Math.pow(av / 13, 1.35)) + .035, obd = this.volante * dm; this.dir += Math.max(-3.2 * dt, Math.min(3.2 * dt, obd - this.dir));
    const campo = capa >= 4 && capa !== 7 && capa !== 9 ? (F.campo ? .82 : .64) : capa === 2 ? .94 : 1, mu = F.mu * campo * (1 - .24 * mojado) * G; let a = 0; this.frenando = false; const piso = !this.aire;
    if (piso) {
      const g = this.gas, pend = Math.sin(this.cab) * G, sube = (q) => (Math.min(5, Math.max(0, q)) + 1.7) * Math.max(0, 1 - av / 8); /* a poca velocidad siempre puede con la cuesta */ if (g > 0) { if (vf < -.6) { a += 9; this.frenando = true; } else a += g * Math.max(sube(pend), F.ace * Math.min(1, .55 + 7 / (av + 6)) * (1 - Math.pow(av / F.vmax, 2.4))); } else if (g < 0) { if (vf > .6) { a -= 10.5 * -g * Math.min(1, campo + .1) * (1 - .2 * mojado); this.frenando = true; } else a -= -g * Math.max(sube(-pend), F.ace * .55 * Math.max(0, 1 - av / 9)); }
      if (this.freno) { a -= Math.sign(vf) * Math.min(av / dt, 9 * this.freno); this.frenando = true; } if (this.mano) { a -= Math.sign(vf) * Math.min(av / dt, 4.6); this.frenando = true; }
      a -= Math.sin(this.cab) * G; a -= Math.sign(vf) * Math.min(av / dt, .22 + vf * vf * .00042 + (campo < .9 ? 1.1 + av * .06 : 0)); if (Math.abs(g) < .02 && av < .8 && (this.freno || this.mano || Math.abs(this.cab) < .16)) { a = 0; vf *= .8; } const lim = mu * 1.02; a = Math.max(-lim, Math.min(lim, a));
      // neumaticos
      const ve = Math.max(av, 2.2), sg = vf >= 0 ? 1 : -1, af = Math.atan2(vl + this.giro * b, ve) - this.dir * sg, ar = Math.atan2(vl - this.giro * b, ve), cu = (q, m) => { const t = q / .085; return -m * t / Math.sqrt(1 + t * t) * (1 - .16 * Math.min(1, Math.abs(q) / .6)); }, usa = Math.min(.55, Math.abs(a) / (mu * 1.5)), mt = mu * (this.mano ? .42 : 1 - usa * .5), Ff = cu(af, mu * (1 - usa * .3)) / 2, Fr = cu(ar, mt) / 2, cd = Math.cos(this.dir);
      let al = Ff * cd + Fr; const I = b * b * 1.25; let gg = (Ff * cd * b - Fr * b) / I; const nv = vl + al * dt, ng = this.giro + gg * dt; const q = Math.min(1, Math.max(0, (av - 2) / 3.5)), gk = vf * Math.tan(this.dir) / (2 * b); this.giro = gk + (ng - gk) * q; vl = vl * (1 - q) * .6 + nv * q; this.giro *= 1 - .6 * dt; a -= Ff * Math.sin(this.dir) * sg * q * .6; this.derrape = av > 3 || Math.abs(vl) > 2 ? Math.min(1, Math.max(0, (Math.abs(vl - this.giro * b) - 1.7) / 5) + (this.mano && av > 5 ? .35 : 0)) : 0; this.al = al;
      vf += a * dt; vl += Math.sin(this.alab) * G * dt * .25;
    } else { this.al = 0; this.derrape = 0; }
    this.ax = a; this.vf = vf; this.vl = vl; this.rumbo += this.giro * dt; const s2 = Math.sin(this.rumbo), c2 = Math.cos(this.rumbo), m = this.giro * dt; // la velocidad se conserva en el mundo
    this.vx = s * vf + c * vl; this.vz = -c * vf + s * vl; this.x += this.vx * dt; this.z += this.vz * dt; void s2; void c2; void m;
    // balanceo de la carroceria
    const mo = (p, v, o, kk, cc) => (v + ((o - p) * kk - v * cc) * dt); this.vbx = mo(this.bx, this.vbx, piso ? Math.max(-.06, Math.min(.07, a * .0062)) : 0, 90, 11); this.bx += this.vbx * dt; const inc = F.moto ? Math.max(-.7, Math.min(.7, -(this.al || 0) * .062)) : Math.max(-.075, Math.min(.075, (this.al || 0) * .0066)); this.vbz = mo(this.bz, this.vbz, inc, 90, 11); this.bz += this.vbz * dt; this.vby = mo(this.by, this.vby, 0, 150, 13); this.by = Math.max(-.12, Math.min(.12, this.by + this.vby * dt));
    // caja de cambios (solo para sonido y tablero)
    const R = [0, .13, .27, .44, .64, .84, 1.05], vr = av / F.vmax; if (vf < -.5) { this.marcha = 'R'; this.rpm = Math.min(1, .2 + av / 9 * .7); } else { let q = typeof this.marcha === 'number' ? this.marcha : 1; if (vr > R[q] * .97 && q < 6) q++; else if (q > 1 && vr < R[q - 1] * .78) q--; this.marcha = q; const o = .22 + .75 * Math.min(1, vr / R[q]); this.rpm += (Math.max(.14, av < 1 ? .14 + Math.max(0, this.gas) * .5 : o) - this.rpm) * Math.min(1, dt * 9); }
  }
  impulso(nx, nz, px, pz, vn, masaOtra) { // choque con normal n en el punto relativo p
    const m = this.F.masa, I = m * this.M.batalla * this.M.batalla * .36, rn = px * nz - pz * nx, j = -(1.22) * vn / (1 / m + rn * rn / I + (masaOtra ? 1 / masaOtra : 0)); this.vx += nx * j / m; this.vz += nz * j / m; this.giro += Math.max(-3, Math.min(3, rn * j / I)); this.giro = Math.max(-4, Math.min(4, this.giro)); return j;
  }
  velEn(px, pz) { return [this.vx - this.giro * pz, this.vz + this.giro * px]; }
  chocar(S, O, alRomper) { // muros, barreras y mobiliario
    const s = Math.sin(this.rumbo), c = Math.cos(this.rumbo); let g = 0; const res = (nx, nz, pr, px, pz) => { this.x += nx * pr; this.z += nz * pr; const [vx, vz] = this.velEn(px, pz), vn = vx * nx + vz * nz; if (vn < 0) { this.impulso(nx, nz, px, pz, vn); this.vx *= .985; this.vz *= .985; g = Math.max(g, -vn); } };
    for (const a of this.circ) { const px = s * a, pz = -c * a, h = S.chocaMuros(this.x + px, this.z + pz, this.r, this.y + .3); if (h) res(h.nx, h.nz, Math.min(h.prof, 1.2), px - h.nx * this.r, pz - h.nz * this.r); const e = S.en(this.x + px, this.z + pz, this.y + .3); if (e.tramo) { const l = e.lim - this.r - .05, q = Math.abs(e.lat) - l; if (q > 0) { const sg = Math.sign(e.lat), nx = -e.nx * sg, nz = -e.nz * sg, fx = this.x + px - nx * (this.r + q + .7), fz = this.z + pz - nz * (this.r + q + .7), y0 = e.y, o = S.en(fx, fz, y0 + .3); if (o.y - y0 > .55 || y0 - o.y > 1.25) res(nx, nz, Math.min(q, .6), px - nx * this.r, pz - nz * this.r); } } }
    O.cerca(this.x, this.z, this.rad + .4, (T, i, k, ox, oy, oz, q) => { if (Math.abs(oy - this.y) > 2.5) return; const rx = ox - this.x, rz = oz - this.z, lf = rx * s - rz * c, ll = rx * c + rz * s, cf = Math.max(-this.rad, Math.min(this.rad, lf)), cl = Math.max(-this.r, Math.min(this.r, ll)); let ex = lf - cf, ey = ll - cl, d = Math.hypot(ex, ey); if (d >= q) return; const v = this.vel; if (k.inf.rompible && v > 2.2) { O.romper(T, i, k, this.vx * .9 + (Math.random() - .5) * 3, 2.5 + v * .12, this.vz * .9 + (Math.random() - .5) * 3); this.vx *= .95; this.vz *= .95; g = Math.max(g, Math.min(v * .25, 4)); alRomper && alRomper(k.k, v); return; } if (d < 1e-3) { ex = lf >= 0 ? 1 : -1; ey = 0; d = 1; } const nx = -(ex * s + ey * c) / d, nz = -(-ex * c + ey * s) / d; res(nx, nz, Math.min(.5, q - (d === 1 ? 0 : d)), cf * s + cl * c, -cf * c + cl * s); });
    if (g > 1.5) { this.golpe = Math.max(this.golpe, Math.min(1, g / 14)); this.danio = Math.min(100, this.danio + Math.max(0, g - 3) * 1.5); } return g;
  }
  static entre(A, B) { // dos vehiculos ; devuelve velocidad de impacto
    const D = Math.hypot(A.x - B.x, A.z - B.z); if (D > A.rad + B.rad || Math.abs(A.y - B.y) > 2.2) return 0; const sa = Math.sin(A.rumbo), ca = Math.cos(A.rumbo), sb = Math.sin(B.rumbo), cb = Math.cos(B.rumbo), R = A.r + B.r; let m = 0, bx, bz, qx, qz, nx, nz; for (const a of A.circ) for (const b of B.circ) { const ax = A.x + sa * a, az = A.z - ca * a, ex = ax - (B.x + sb * b), ez = az - (B.z - cb * b), d = Math.hypot(ex, ez), p = R - d; if (p > m) { m = p; nx = ex / (d || 1); nz = ez / (d || 1); bx = sa * a - nx * A.r; bz = -ca * a - nz * A.r; qx = sb * b + nx * B.r; qz = -cb * b + nz * B.r; } } if (!m) return 0;
    const ma = A.F.masa, mb = B.F.masa, t = ma + mb; A.x += nx * m * mb / t; A.z += nz * m * mb / t; B.x -= nx * m * ma / t; B.z -= nz * m * ma / t; const va = A.velEn(bx, bz), vb = B.velEn(qx, qz), vn = (va[0] - vb[0]) * nx + (va[1] - vb[1]) * nz; if (vn >= 0) return 0; const j = -1.18 * vn / (1 / ma + 1 / mb), IA = ma * A.M.batalla ** 2 * .4, IB = mb * B.M.batalla ** 2 * .4; A.vx += nx * j / ma; A.vz += nz * j / ma; B.vx -= nx * j / mb; B.vz -= nz * j / mb; A.giro = Math.max(-4, Math.min(4, A.giro + (bx * nz - bz * nx) * j / IA)); B.giro = Math.max(-4, Math.min(4, B.giro - (qx * nz - qz * nx) * j / IB)); const g = -vn; for (const v of [A, B]) { v.golpe = Math.max(v.golpe, Math.min(1, g / 14)); v.danio = Math.min(100, v.danio + Math.max(0, g - 3) * 1.4 * (t - v.F.masa) / t); } return g;
  }
}
