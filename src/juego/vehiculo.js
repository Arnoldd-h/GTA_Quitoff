// Vehiculos: fichas, modelos (cerca / lejos por instancias) y fisica arcade con deslizamiento.
import * as THREE from 'three';
import { glb, subeParte } from '../mundo/objetos.js';
import { json } from '../mundo/datos.js';
import { U } from '../mundo/ciudad.js';
import { acabadoAuto, sombraContacto } from '../mundo/acabado.js';

// ace m/s2 (2x fuerza de motor), vmax m/s, mu agarre, masa t
export const FICHAS = {
  sedan: { nombre: 'Sedán', ace: 10.8, vmax: 62, mu: 1.42, masa: 1.1 }, hatchback: { nombre: 'Hatchback', ace: 11.6, vmax: 60, mu: 1.46, masa: 1 }, suv: { nombre: 'SUV', ace: 10.4, vmax: 58, mu: 1.35, masa: 1.7, campo: 1 },
  camioneta: { nombre: 'Camioneta doble cabina', ace: 10.0, vmax: 56, mu: 1.32, masa: 1.9, campo: 1 }, taxi: { nombre: 'Taxi', ace: 11.2, vmax: 62, mu: 1.42, masa: 1.1 }, patrullero: { nombre: 'Patrullero', ace: 15.2, vmax: 70, mu: 1.60, masa: 1.5 },
  deportivo: { nombre: 'Deportivo', ace: 19.6, vmax: 74, mu: 1.78, masa: 1.2 }, moto: { nombre: 'Moto', ace: 17.2, vmax: 68, mu: 1.52, masa: .35, moto: 1 }, bus: { nombre: 'Bus urbano', ace: 5.2, vmax: 36, mu: 1.18, masa: 9 }, trole: { nombre: 'Trolebús', ace: 4.8, vmax: 34, mu: 1.18, masa: 14 }, camion: { nombre: 'Camión de reparto', ace: 6.4, vmax: 44, mu: 1.20, masa: 4.5 },
  helicoptero: { nombre: 'Helicóptero', ace: 18.5, vmax: 72, mu: 1.4, masa: 2.4, heli: 1 },
};
const COLORES = [0xe9eaec, 0xe9eaec, 0xc9ccd0, 0x9da2a8, 0x4b5056, 0x17191c, 0x17191c, 0x8c1c20, 0x1d3a66, 0x33567a, 0x6b2a1e, 0xb8b09a, 0x24443a, 0xc2571c];
export const colorAlAzar = () => COLORES[Math.floor(Math.random() * COLORES.length)];

export class Flota {
  constructor(escena) { this.escena = escena; this.m = {}; this.l = []; this.pint = new Map(); this.G = new THREE.Group(); escena.add(this.G); }
  async cargar(avance) {
    const inf = await json('modelos/vehiculos/vehiculos.json').catch(() => ({})); let n = 0; const ks = Object.keys(FICHAS); this.freno = acabadoAuto(new THREE.MeshLambertMaterial({ color: 0x8a0a0a, emissive: 0xff1a0a, emissiveIntensity: 1.6 }), 'luz_trasera'); this.cola = acabadoAuto(new THREE.MeshLambertMaterial({ color: 0x8a0a0a, emissive: 0xff1a0a, emissiveIntensity: .1 }), 'luz_trasera'); this.faro = acabadoAuto(new THREE.MeshLambertMaterial({ color: 0xdfe4e8, emissive: 0xfff2d0, emissiveIntensity: .1 }), 'luz_delantera'); this.polR = new THREE.MeshBasicMaterial({ color: 0x550000 }); this.polA = new THREE.MeshBasicMaterial({ color: 0x000055 });
    await Promise.all(ks.map(async (k) => {
      const heli = k === 'helicoptero', g = heli ? this._crearGlbHelicoptero() : await glb(`vehiculos/${k}.glb`); avance && avance(++n / ks.length); if (!g) return; const s = g.scene, l1 = s.getObjectByName('lod1'); if (l1) l1.parent.remove(l1); s.updateMatrixWorld(true);
      s.traverse((o) => { if (!o.isMesh) return; const m = o.material, N = m.name; o.castShadow = heli && !m.transparent; o.receiveShadow = false;   /* la sombra la da el modelo sencillo; el helicoptero no tiene */
        o.material = N === 'luz_trasera' ? this.cola : N === 'luz_delantera' ? this.faro : N === 'luz_policia_roja' ? this.polR : N === 'luz_policia_azul' ? this.polA : this._mat(m, !!o.geometry.attributes.color, /^rueda/.test(o.name) || /^rueda/.test(o.parent.name)); });
      let inst = null; if (l1) { let me = null; l1.updateMatrixWorld(true); l1.traverse((o) => { if (o.isMesh) me = me || o; }); if (me) { const ge = me.geometry.clone().applyMatrix4(me.matrixWorld); inst = new THREE.InstancedMesh(ge, acabadoAuto(new THREE.MeshLambertMaterial({ vertexColors: !!ge.attributes.color }), 'lod'), 70); inst.count = 0; inst.frustumCulled = false; inst.castShadow = true; inst.ns = 0; const im = inst; im.onBeforeShadow = () => { im.nv = im.count; im.count = im.ns; }; im.onAfterShadow = () => { im.count = im.nv; }; inst.setColorAt(0, new THREE.Color(1, 1, 1)); this.G.add(inst); } }
      const b = new THREE.Box3().setFromObject(s), z = b.getSize(new THREE.Vector3()), i = inf[k] || (heli ? { largo: 8.2, ancho: 2.6, alto: 3.1, batalla: 4 } : {}), rp = (...n) => { const o = n.map((q) => s.getObjectByName(q)).find(Boolean); return o ? o.position : null; }, rd = rp('rueda_DD', 'rueda_D'), rt = rp('rueda_TD', 'rueda_T'); this.m[k] = { s, inst, ejes: rd && rt ? [Math.abs(rd.x), rd.z, Math.abs(rt.x), rt.z] : [z.x * .4, -z.z * .3, z.x * .4, z.z * .3], largo: i.largo || z.z, ancho: i.ancho || z.x, alto: i.alto || z.y, batalla: i.batalla || z.z * .6, via: i.via || z.x * .8, radio: i.radio_rueda || .32, faros: i.faros || [[-.6, .7, -z.z / 2], [.6, .7, -z.z / 2]], asiento: i.asiento || [-.35, .9, 0] };
    }));
  }
  _crearGlbHelicoptero() {
    const scene = new THREE.Group();
    const carroceria = new THREE.Group();
    carroceria.name = 'carroceria';

    const mPint = new THREE.MeshLambertMaterial({ name: 'pintura', color: 0x123c8c });
    const mMetal = new THREE.MeshLambertMaterial({ name: 'metal', color: 0x262a30 });
    const mAlu = new THREE.MeshLambertMaterial({ name: 'metal', color: 0x8e96a0 });
    const mVidrio = new THREE.MeshLambertMaterial({ name: 'vidrio', color: 0x0c1013 });
    const mFaro = new THREE.MeshLambertMaterial({ name: 'luz_delantera', color: 0xdfe4e8 });
    const mCola = new THREE.MeshLambertMaterial({ name: 'luz_trasera', color: 0x8a0a0a });

    // Patines de aterrizaje asentados exactamente en y = 0.00 sobre el piso
    for (const sx of [-0.92, 0.92]) {
      const tubo = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 3.35, 10), mMetal);
      tubo.rotation.x = Math.PI / 2;
      tubo.position.set(sx, 0.048, -0.15);
      const punta = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.48, 8), mMetal);
      punta.rotation.x = Math.PI / 2 - 0.48;
      punta.position.set(sx, 0.15, -1.98);
      carroceria.add(tubo, punta);
      for (const sz of [-0.95, 0.65]) {
        const pata = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.68, 8), mMetal);
        pata.rotation.z = sx * 0.34;
        pata.position.set(sx * 0.84, 0.35, sz);
        carroceria.add(pata);
      }
    }

    // Fuselaje aerodinámico (cabina + carenado de turbina superior)
    const cabGeo = new THREE.SphereGeometry(1, 18, 14);
    cabGeo.scale(1.06, 0.92, 2.15);
    const cabina = new THREE.Mesh(cabGeo, mPint);
    cabina.position.set(0, 1.38, -0.25);
    carroceria.add(cabina);

    // Parabrisas panorámico curvo
    const vidGeo = new THREE.SphereGeometry(1.015, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56);
    vidGeo.scale(1.01, 0.84, 1.55);
    const parabrisas = new THREE.Mesh(vidGeo, mVidrio);
    parabrisas.rotation.x = -0.78;
    parabrisas.position.set(0, 1.48, -0.82);
    carroceria.add(parabrisas);

    // Carenado de turbina y mástil del rotor
    const turbGeo = new THREE.CylinderGeometry(0.38, 0.52, 1.85, 12);
    turbGeo.rotateX(Math.PI / 2);
    const turbina = new THREE.Mesh(turbGeo, mPint);
    turbina.position.set(0, 2.24, 0.25);
    const escape = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.45, 10).rotateX(Math.PI / 2), mMetal);
    escape.position.set(0, 2.24, 1.22);
    const mastil = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.52, 10), mAlu);
    mastil.position.set(0, 2.66, 0.05);
    carroceria.add(turbina, escape, mastil);

    // Botalón de cola, deriva vertical y estabilizadores horizontales
    const colaGeo = new THREE.CylinderGeometry(0.14, 0.36, 4.35, 10);
    colaGeo.rotateX(Math.PI / 2);
    const botalon = new THREE.Mesh(colaGeo, mPint);
    botalon.position.set(0, 1.66, 3.35);

    const deriva = new THREE.Mesh(new THREE.BoxGeometry(0.10, 1.42, 0.72), mPint);
    deriva.position.set(0, 2.02, 5.32);
    deriva.rotation.x = 0.28;

    const estH = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.07, 0.36), mPint);
    estH.position.set(0, 1.68, 4.45);
    carroceria.add(botalon, deriva, estH);

    // Faro frontal de búsqueda + baliza trasera
    const foco = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), mFaro);
    foco.position.set(0, 0.86, -2.18);
    const baliza = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), mCola);
    baliza.position.set(0, 2.72, 5.48);
    carroceria.add(foco, baliza);

    // Rotor principal de 4 palas + disco translúcido de alta velocidad
    const rotorP = new THREE.Group();
    rotorP.name = 'rotor_principal';
    rotorP.position.set(0, 2.88, 0.05);
    const buje = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.14, 10), mMetal);
    rotorP.add(buje);
    for (let i = 0; i < 4; i++) {
      const pala = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.028, 4.35), mMetal);
      const ang = (i * Math.PI) / 2;
      pala.position.set(Math.sin(ang) * 2.25, 0, Math.cos(ang) * 2.25);
      pala.rotation.y = ang;
      rotorP.add(pala);
    }
    const disco = new THREE.Mesh(
      new THREE.CircleGeometry(4.45, 28).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ name: 'disco_rotor', color: 0xbfd0e2, transparent: true, opacity: 0.0, side: THREE.DoubleSide, depthWrite: false }),
    );
    disco.name = 'disco_rotor';
    disco.position.y = 0.02;
    rotorP.add(disco);
    carroceria.add(rotorP);

    // Rotor de cola
    const rotorC = new THREE.Group();
    rotorC.name = 'rotor_cola';
    rotorC.position.set(0.12, 2.12, 5.42);
    for (let i = 0; i < 2; i++) {
      const pCola = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.95, 0.11), mAlu);
      pCola.rotation.x = (i * Math.PI) / 2;
      rotorC.add(pCola);
    }
    carroceria.add(rotorC);

    scene.add(carroceria);
    return { scene };
  }
  _mat(m, vc, rueda) {
    if (m.name === 'disco_rotor') return m;
    const N = m.name, r = new THREE.MeshLambertMaterial({ name: N, color: m.color, map: m.map, vertexColors: vc, side: m.side, transparent: N === 'vidrio' ? false : m.transparent, opacity: N === 'vidrio' ? 1 : m.opacity, alphaTest: m.alphaTest }); if (N === 'vidrio') r.color.set(0x0c1013); return acabadoAuto(r, N, { rueda });
  }
  _conos() { const c = document.createElement('canvas'); c.width = 64; c.height = 128; const x = c.getContext('2d'), im = x.createImageData(64, 128); for (let j = 0; j < 128; j++) for (let i = 0; i < 64; i++) { const v = 1 - j / 127, u = (i - 31.5) / 32, a = .32 + v * .62, b = Math.max(0, 1 - (u / a) ** 2) ** 1.5 * Math.min(1, v * 9) * (1 - v) ** 1.35; im.data.set([255, 238, 205, 255 * b], (j * 64 + i) * 4); } x.putImageData(im, 0, 0); const g = new THREE.PlaneGeometry(6.4, 15); g.rotateX(-Math.PI / 2); g.translate(0, 0, -7.5); const m = this.conos = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -14, opacity: .5 }), 40); m.count = 0; m.frustumCulled = false; m.renderOrder = 3; this.G.add(m); }
  tipos() { return Object.keys(this.m); }
  _modelo(v) {
    const M = this.m[v.tipo], s = M.s.clone(true); let pint = this.pint.get(v.color + v.tipo); s.traverse((o) => { if (o.isMesh && o.material.name === 'pintura') { if (!pint) { pint = o.material.clone(); pint.onBeforeCompile = o.material.onBeforeCompile; pint.customProgramCacheKey = o.material.customProgramCacheKey; pint.color.set(v.color); this.pint.set(v.color + v.tipo, pint); } o.material = pint; } });
    s.rotation.order = 'YXZ'; v.luces = []; s.traverse((o) => { if (o.isMesh && o.material === this.cola) v.luces.push(o); }); v.ruedas = ['rueda_DI', 'rueda_DD', 'rueda_TI', 'rueda_TD', 'rueda_D', 'rueda_T'].map((n) => s.getObjectByName(n)).filter(Boolean); v.ruedas.forEach((r) => { r.rotation.order = 'YXZ'; }); v.cuerpo = s.getObjectByName('carroceria'); if (v.cuerpo) v.cy0 = v.cuerpo.position.y;
    v.rotorP = s.getObjectByName('rotor_principal'); v.rotorC = s.getObjectByName('rotor_cola'); v.discoR = s.getObjectByName('disco_rotor'); if (v.discoR) v.discoR.material = v.discoR.material.clone();
    return s;
  }
  crear(tipo, x, y, z, rumbo, color = colorAlAzar()) { if (!this.m[tipo]) tipo = this.tipos()[0]; const v = new Vehiculo(tipo, this.m[tipo], color); v.x = x; v.y = y; v.z = z; v.rumbo = rumbo; this.l.push(v); return v; }
  quitar(v) { const i = this.l.indexOf(v); if (i >= 0) this.l.splice(i, 1); if (v.g) this.G.remove(v.g); v.g = null; v.muerto = true; }
  _manubrio(cam, jug) {
    const show = jug && jug.F.moto && cam && Math.hypot(cam.x - jug.x, cam.z - jug.z) < 0.75;
    if (!show) { if (this.manubrio) this.manubrio.visible = false; return; }
    if (!this.manubrio) {
      const g = new THREE.Group();
      const mAlu = new THREE.MeshStandardMaterial({ color: 0x2c3036, roughness: 0.35, metalness: 0.75 });
      const mGoma = new THREE.MeshStandardMaterial({ color: 0x181a1e, roughness: 0.85, metalness: 0.05 });
      const mGuante = new THREE.MeshStandardMaterial({ color: 0x23211f, roughness: 0.82, metalness: 0.04 });
      const barra = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.62, 10), mAlu);
      barra.rotation.z = Math.PI / 2;
      g.add(barra);
      for (const s of [-1, 1]) {
        const puno = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.14, 10), mGoma);
        puno.rotation.z = Math.PI / 2; puno.position.set(s * 0.25, 0, 0);
        const guante = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.06, 6, 10), mGuante);
        guante.rotation.z = Math.PI / 2; guante.position.set(s * 0.24, 0.008, 0.025);
        g.add(puno, guante);
      }
      const c = document.createElement('canvas'); c.width = 128; c.height = 80;
      const ctx = c.getContext('2d'), tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
      const caja = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.072, 0.022), mGoma);
      caja.position.set(0, 0.032, -0.02); caja.rotation.x = -0.45;
      const pant = new THREE.Mesh(new THREE.PlaneGeometry(0.092, 0.056), new THREE.MeshBasicMaterial({ map: tx }));
      pant.position.set(0, 0, 0.012); caja.add(pant);
      g.add(caja);
      g.userData = { ctx, tx, ult: -1 };
      this.manubrio = g;
      this.G.add(g);
    }
    const g = this.manubrio; g.visible = true;
    const s = Math.sin(jug.rumbo), k = -Math.cos(jug.rumbo), a = jug.M.largo * 0.24;
    g.position.set(jug.x + s * a, jug.y + jug.M.alto * 0.68 + jug.by, jug.z + k * a);
    g.rotation.order = 'YXZ';
    g.rotation.set(jug.cab * 0.5, -jug.rumbo - jug.dir * 0.45, -jug.alab * 0.7 + jug.bz * 0.5);
    const kmh = Math.round(jug.vel * 3.6);
    if (kmh !== g.userData.ult) {
      g.userData.ult = kmh;
      const { ctx, tx } = g.userData;
      ctx.fillStyle = '#0e1624'; ctx.fillRect(0, 0, 128, 80);
      ctx.fillStyle = '#e8f4ff'; ctx.font = 'bold 42px monospace'; ctx.textAlign = 'center';
      ctx.fillText(String(kmh), 54, 48);
      ctx.font = '14px sans-serif'; ctx.fillStyle = '#89b4fa'; ctx.fillText('km/h', 102, 48);
      ctx.fillStyle = '#38bdf8'; ctx.fillRect(14, 62, Math.min(100, kmh * 0.5), 6);
      tx.needsUpdate = true;
    }
  }
  dibujar(cam, jug, dt) {   // jug: el que lleva al jugador, al volante o de pasajero
    const n = {}, som = {}, M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(0, 0, 0, 'YXZ'), P = new THREE.Vector3(), S = new THREE.Vector3(1, 1, 1), C = new THREE.Color(), no = Math.max(U.noche.value, (this.penumbra || 0) * .55); this.cola.emissiveIntensity = .08 + no * .55; this.faro.emissiveIntensity = .15 + no * 2.2; const t = performance.now() % 700 < 350; this.polR.color.setHex(t ? 0xff2020 : 0x330000); this.polA.color.setHex(t ? 0x000033 : 0x2850ff);
    if (!this.conos) this._conos(); if (!this.contacto) this.G.add(this.contacto = sombraContacto(120)); this._manubrio(cam, jug); let nc = 0, ns = 0; const hay = no > .25, S2 = new THREE.Vector3();
    for (const v of this.l) {
      const d = Math.hypot(v.x - cam.x, v.z - cam.z, v.y - cam.y), cerca = d < (v.F.heli ? 420 : (v.g && v.g.visible ? 50 : 42)) || v === jug; if (hay && v !== jug && d < 130 && nc < 40 && v.ia !== 'quieto' && !v.abandonado) { E.set(v.cab, -v.rumbo, -v.alab); const a = v.M.largo / 2; this.conos.setMatrixAt(nc++, M.compose(P.set(v.x + Math.sin(v.rumbo) * a, v.y + .12, v.z - Math.cos(v.rumbo) * a), Q.setFromEuler(E), S)); }
      if (d < 170 && !v.aire && ns < 120) { E.set(v.cab, -v.rumbo, -v.alab); this.contacto.geometry.attributes.ejes.setXYZW(ns, ...v.M.ejes); this.contacto.setMatrixAt(ns++, M.compose(P.set(v.x, v.y + .03, v.z), Q.setFromEuler(E), S2.set(v.M.ancho * 1.30, 1, v.M.largo * 1.10))); }
      if (v !== jug && d < v.M.largo + 1) { const s = Math.sin(v.rumbo), c = Math.cos(v.rumbo), rx = cam.x - v.x, rz = cam.z - v.z; if (Math.abs(rx * s - rz * c) < v.M.largo / 2 + .35 && Math.abs(rx * c + rz * s) < v.M.ancho / 2 + .35 && cam.y - v.y < v.M.alto + .3) { if (v.g) v.g.visible = false; continue; } }   // la camara quedo dentro de otro vehiculo: no taparla
      if (cerca) { if (!v.g) { v.g = this._modelo(v); this.G.add(v.g); } v.g.visible = true; v.g.position.set(v.x, v.y, v.z); v.g.rotation.set(v.cab, -v.rumbo, -v.alab); if (v.cuerpo) { v.cuerpo.rotation.set(v.bx, 0, v.bz); v.cuerpo.position.y = v.cy0 + v.by; } if (v.rotorP) { const wRot = (v.rpmRotor || 0) * 34; v.rotorP.rotation.y += wRot * dt; if (v.rotorC) v.rotorC.rotation.x += wRot * 1.8 * dt; if (v.discoR) v.discoR.material.opacity = Math.max(0, ((v.rpmRotor || 0) - 0.35) * 0.36); } v.rod -= v.vf * dt / v.M.radio; const dl = v.ruedas.length > 2 ? 2 : 1; v.ruedas.forEach((r, i) => { r.rotation.set(v.rod, i < dl ? -v.dir : 0, 0); }); for (const l of v.luces) l.material = v.frenando ? this.freno : this.cola; if (v.M.inst) (som[v.tipo] || (som[v.tipo] = [])).push(v); continue; }
      if (v.g) v.g.visible = false; const I = v.M.inst; if (!I || d > 700) continue; const k = n[v.tipo] || 0; if (k >= 70) continue; E.set(v.cab, -v.rumbo, -v.alab); I.setMatrixAt(k, M.compose(P.set(v.x, v.y, v.z), Q.setFromEuler(E), S)); I.setColorAt(k, C.set(v.color)); n[v.tipo] = k + 1;
    }
    this.contacto.count = ns; if (ns) this.contacto.instanceMatrix.needsUpdate = this.contacto.geometry.attributes.ejes.needsUpdate = true;
    this.conos.count = nc; if (nc) { this.conos.instanceMatrix.needsUpdate = true; this.conos.material.opacity = no * .5; }
    for (const k in this.m) { const I = this.m[k].inst; if (!I) continue; let q = n[k] || 0; I.count = q; for (const v of som[k] || []) if (q < 70) { E.set(v.cab + v.bx, -v.rumbo, -v.alab + v.bz); I.setMatrixAt(q++, M.compose(P.set(v.x, v.y + v.by, v.z), Q.setFromEuler(E), S)); } I.ns = q; I.visible = q > 0; if (q) { subeParte(I.instanceMatrix, q); if (I.count) subeParte(I.instanceColor, I.count); } }   // detras de los lejanos, los cercanos: solo los ve el mapa de sombras
  }
}

const G = 9.81;
// Umbral de momento lineal (masa [t] * vel [m/s] = t·m/s) para romper cada tipo de árbol
const UMBRAL_ARBOL = { arupo: 12, cipres: 16, arbol_urbano: 22, palmera: 32, eucalipto: 42 };
// 10 momentos precalculados [razon >= momento/umbral, % de frenado/pérdida de impulso al romper]
const MOMENTOS_10 = [
  [1.00, 0.82], [1.20, 0.72], [1.45, 0.62], [1.75, 0.52], [2.10, 0.44],
  [2.50, 0.36], [3.00, 0.29], [3.60, 0.23], [4.30, 0.17], [5.20, 0.12],
];
function pctMomento(ratio) {
  let pct = MOMENTOS_10[0][1];
  for (let i = 1; i < 10; i++) if (ratio >= MOMENTOS_10[i][0]) pct = MOMENTOS_10[i][1]; else break;
  return pct;
}
export class Vehiculo {
  constructor(tipo, M, color) {
    Object.assign(this, { tipo, M, F: FICHAS[tipo], color: /taxi|patrullero|bus|trole/.test(tipo) ? 0xffffff : color, x: 0, y: 0, z: 0, rumbo: 0, vx: 0, vz: 0, vy: 0, giro: 0, dir: 0, cab: 0, alab: 0, bx: 0, bz: 0, by: 0, vbx: 0, vbz: 0, vby: 0, rod: 0, vf: 0, vl: 0, ax: 0, gas: 0, freno: 0, mano: false, volante: 0, frenando: false, derrape: 0, patina: 0, bloqueo: 0, aire: false, danio: 0, golpe: 0, marcha: 1, rpm: .15 });
    const n = Math.max(2, Math.round(M.largo / M.ancho)), r = M.ancho / 2, m = M.largo / 2 - r; this.circ = Array.from({ length: n }, (_, i) => -m + 2 * m * i / (n - 1)); this.r = r; this.rad = M.largo / 2;
  }
  get vel() { return this.F.heli ? Math.hypot(this.vx, this.vz, this.vy * 0.5) : Math.hypot(this.vx, this.vz); }
  pasoHeli(dt, S, atm = null) {
    const F = this.F, s = Math.sin(this.rumbo), c = Math.cos(this.rumbo), fx = s, fz = -c, dx = c, dz = s;
    const pilotado = !this.abandonado && !this.ia;
    const eSuelo = S.en(this.x, this.z, this.y + 1.5);
    const yTecho = S.techoEn ? S.techoEn(this.x, this.z) : -1e9;
    const yPiso = (yTecho > eSuelo.y && this.y >= yTecho - 1.2) ? yTecho : eSuelo.y;
    const altSuelo = this.y - yPiso;

    // Turbina y rotor principal (0 en reposo, 1 en vuelo)
    const metaRpm = pilotado ? (this.aire || this.subir > 0 || Math.abs(this.gas) > 0.05 ? 1.0 : 0.48) : 0.0;
    this.rpmRotor = (this.rpmRotor || 0) + (metaRpm - (this.rpmRotor || 0)) * Math.min(1, dt * (metaRpm > (this.rpmRotor || 0) ? 1.8 : 0.7));

    const col = (this.subir || 0) - (this.bajar || 0);
    if (!pilotado && !this.aire) {
      this.y = yPiso; this.vy = 0; this.vx *= 0.85; this.vz *= 0.85;
      this.cab *= 0.9; this.alab *= 0.9; this.derrape = this.patina = this.bloqueo = 0;
      this.marcha = 'H'; this.rpm = this.rpmRotor; return;
    }

    if (this.rpmRotor > 0.52 || this.aire) {
      if (col > 0.05) {
        const vyObj = 17.5 * col;
        this.vy += (vyObj - this.vy) * Math.min(1, dt * 3.1);
      } else if (col < -0.05) {
        // Amortiguación suave automática cerca del suelo (efecto suelo) para aterrizajes limpios
        const frenoSuelo = altSuelo < 16 ? 0.2 + 0.8 * Math.max(0, altSuelo / 16) : 1.0;
        const vyObj = -14.5 * (-col) * frenoSuelo;
        this.vy += (vyObj - this.vy) * Math.min(1, dt * 3.2);
      } else if (!this.aire && pilotado && this.gas > 0.15) {
        // Despegue asistido suave al acelerar con W desde el suelo
        this.vy += (4.8 - this.vy) * Math.min(1, dt * 3.5);
      } else if (this.aire) {
        // Auto-hover: mantiene altitud suavemente al soltar subir/bajar
        const vyHover = altSuelo < 2.2 && pilotado && this.gas > 0.15 ? 2.4 : 0;
        this.vy += (vyHover - this.vy) * Math.min(1, dt * 3.6);
      }
    } else {
      this.vy -= G * dt;
    }

    // Techo máximo de vuelo (~4200 msnm = +1400 m sobre cota base 2800 m)
    if (this.y > 1300 && this.vy > 0) this.vy = Math.min(this.vy, Math.max(0, (1400 - this.y) * 0.3));

    let ny = this.y + this.vy * dt;
    if (ny <= yPiso + 0.02 && col <= 0.05 && !(pilotado && this.gas > 0.15 && this.rpmRotor > 0.52)) {
      if (this.aire && this.vy < -8.5) {
        this.golpe = Math.max(this.golpe, Math.min(1, (-this.vy - 8) / 14));
        this.danio = Math.min(100, this.danio + (-this.vy - 8) * 1.6);
      }
      ny = yPiso;
      this.vy = 0;
      this.aire = false;
    } else {
      this.aire = ny > yPiso + 0.04;
    }
    this.y = ny;

    if (this.aire) {
      // Cíclico longitudinal (W/S) y guiñada + alabeo coordinado (A/D)
      let vf = this.vx * fx + this.vz * fz;
      let vl = this.vx * dx + this.vz * dz;
      const gas = pilotado ? this.gas : 0;
      const vol = pilotado ? this.volante : 0;

      const giroObj = vol * (1.65 / (1 + Math.abs(vf) / 48));
      this.giro += (giroObj - this.giro) * Math.min(1, dt * 4.2);
      this.rumbo += this.giro * dt;

      const accF = gas * F.ace * (1 - Math.pow(Math.min(1, Math.abs(vf) / F.vmax), 2.2));
      vf += accF * dt;
      vf *= Math.exp(-dt * (Math.abs(gas) < 0.05 ? 0.55 : 0.16));
      vl *= Math.exp(-dt * 1.85);

      // Deriva atmosférica suave del viento real de Quito (ClimaTools)
      if (atm) {
        vf += (atm.vientoX * fx + atm.vientoZ * fz) * 0.03 * dt;
        vl += (atm.vientoX * dx + atm.vientoZ * dz) * 0.04 * dt;
      }

      const ns = Math.sin(this.rumbo), nc = Math.cos(this.rumbo);
      this.vx = ns * vf + nc * vl;
      this.vz = -nc * vf + ns * vl;
      this.x += this.vx * dt;
      this.z += this.vz * dt;
      this.vf = vf; this.vl = vl;

      // Inclinación visual realista del helicóptero al avanzar y girar
      const cabObj = -gas * 0.26 - Math.max(-0.08, Math.min(0.08, vf * 0.002));
      const alabObj = -vol * (0.28 + Math.min(0.18, Math.abs(vf) / 70));
      this.cab += (cabObj - this.cab) * Math.min(1, dt * 5.0);
      this.alab += (alabObj - this.alab) * Math.min(1, dt * 5.2);
    } else {
      this.vx *= Math.exp(-dt * 6); this.vz *= Math.exp(-dt * 6);
      this.vf = 0; this.vl = 0; this.giro *= Math.exp(-dt * 8);
      this.cab += (0 - this.cab) * Math.min(1, dt * 7);
      this.alab += (0 - this.alab) * Math.min(1, dt * 7);
    }

    this.derrape = 0; this.patina = 0; this.bloqueo = 0;
    this.marcha = this.aire ? 'V' : 'H';
    this.rpm = Math.min(1, Math.max(0.15, (this.rpmRotor || 0) * (0.68 + 0.32 * Math.max(Math.abs(col), Math.abs(this.gas)))));
  }
  /** Un paso fijo. S = Suelo, mojado 0..1, atm = ClimaTools.datos (opcional) */
  paso(dt, S, mojado, atm = null) {
    if (this.F.heli) { this.pasoHeli(dt, S, atm); return; }
    const F = this.F, s = Math.sin(this.rumbo), c = Math.cos(this.rumbo), fx = s, fz = -c, dx = c, dz = s, b = this.M.batalla / 2, w = this.M.via / 2; let vf = this.vx * fx + this.vz * fz, vl = this.vx * dx + this.vz * dz; const av = Math.abs(vf);
    const densRel = atm ? atm.densidadRel : .74;
    // suelo bajo las cuatro ruedas
    const h = this._h || (this._h = [0, 0, 0, 0]), pisa = this.pisa || (this.pisa = [0, 0, 0, 0]); let capa = 0; const yr = this.y + .25; for (let i = 0; i < 4; i++) { const a = i < 2 ? b : -b, l = i % 2 ? w : -w, r = S.en(this.x + fx * a + dx * l, this.z + fz * a + dz * l, yr); h[i] = r.y; pisa[i] = r.capa; if (r.capa > capa) capa = r.capa; } this.capa = capa;
    let obj = (h[0] + h[1] + h[2] + h[3]) / 4; const pc = Math.atan2((h[0] + h[1] - h[2] - h[3]) / 2, b * 2);
    if (capa === 10) obj -= .26; // hundimiento parcial de ruedas al entrar en lagunas/agua
    let pa = Math.atan2((h[0] + h[2] - h[1] - h[3]) / 2, w * 2);
    if (capa <= 2) pa = Math.max(-.06, Math.min(.06, pa)); // limita balanceo lateral en calzadas segun normativa (<= 6%)
    const vyS = vf * Math.tan(pc) - vl * Math.tan(pa); this.vy -= G * dt; let y = this.y + this.vy * dt; if (y <= obj + .02 || (!this.aire && y < obj + .1 && this.vy < vyS + 1)) { const cae = vyS - this.vy; if (this.aire && cae > 3) { this.vby -= Math.min(cae, 9) * .35; this.golpe = Math.max(this.golpe, (cae - 5) * .06); } const e = obj - this.y; this.by -= Math.abs(e - vyS * dt) > .07 ? (e - vyS * dt) * .35 : 0; y = obj; this.vy = vyS; this.aire = false; } else this.aire = true; this.y = y;
    const k = this.aire ? .02 : .22; this.cab += (pc - this.cab) * k; this.alab += (pa - this.alab) * k;
    // direccion (estable a alta velocidad para evitar derrape involuntario)
    const dm = (F.moto ? .48 : .56) / (1 + Math.pow(av / 10.5, 1.45)) + .022, obd = this.volante * dm; this.dir += Math.max(-3.2 * dt, Math.min(3.2 * dt, obd - this.dir));
    const campo = capa >= 4 && capa !== 7 && capa !== 9 ? (F.campo ? .84 : .68) : capa === 2 ? .95 : 1, mu = F.mu * campo * (1 - .22 * mojado) * G; let a = 0; this.frenando = false; const piso = !this.aire;
    if (piso) {
      // correccion leve de temperatura/densidad del aire + resistencia aerodinamica real por densidad
      const factorAire = atm ? Math.max(.92, Math.min(1.06, .95 + (densRel - .73) * .35)) : 1;
      const g = this.gas, pend = Math.sin(this.cab) * G, sube = (q) => (Math.min(5, Math.max(0, q)) + 2.4) * Math.max(0, 1 - av / 12); /* a poca velocidad siempre puede con la cuesta */ if (g > 0) { if (vf < -.6) { a += 10.5; this.frenando = true; } else a += g * Math.max(sube(pend), F.ace * factorAire * Math.min(1, .62 + 8 / (av + 7)) * (1 - Math.pow(av / F.vmax, 2.4))); } else if (g < 0) { if (vf > .6) { a -= 12 * -g * Math.min(1, campo + .1) * (1 - .2 * mojado); this.frenando = true; } else a -= -g * Math.max(sube(-pend), F.ace * .55 * Math.max(0, 1 - av / 12)); }
      if (this.freno) { a -= Math.sign(vf) * Math.min(av / dt, 10.5 * this.freno); this.frenando = true; } if (this.mano) { a -= Math.sign(vf) * Math.min(av / dt, 5.0); this.frenando = true; }
      a -= Math.sin(this.cab) * G; a -= Math.sign(vf) * Math.min(av / dt, .20 + vf * vf * .00048 * (densRel / .74) + (campo < .9 ? 1.0 + av * .05 : 0)); if (Math.abs(g) < .02 && av < .8 && (this.freno || this.mano || Math.abs(this.cab) < .16)) { a = 0; vf *= .8; } const lim = mu * 1.02; a = Math.max(-lim, Math.min(lim, a));
      // transferencia de peso longitudinal (carga frontal al frenar, trasera al acelerar)
      const trans = Math.max(-.22, Math.min(.22, (this.ax || 0) / (G * 2.2)));
      const cargaD = 1 - trans, cargaT = 1 + trans;
      // curva progresiva de agarre (pico en ~7 deg y deslizamiento realista sin patinar sobre hielo)
      const ve = Math.max(av, 2.2), sg = vf >= 0 ? 1 : -1;
      const af = Math.atan2(vl + this.giro * b, ve) - this.dir * sg, ar = Math.atan2(vl - this.giro * b, ve);
      const cu = (ang, m) => { const s = ang / .115; return -m * Math.sin(1.42 * Math.atan(s)) * (1 - .08 * Math.min(1, Math.abs(ang) / .6)); };
      // patinaje de llantas al acelerar fuerte desde parado o frenar bruscamente
      const par = Math.max(0, this.gas) * F.ace;
      const pat = this.gas > .72 && av < 16 ? Math.min(1, (par - mu * .58) / (mu * .55) * (1 - av / 18)) : 0;
      const bloq = this.frenando && av > 6.5 && (Math.abs(a) > mu * .68 || this.mano) ? Math.min(1, (av - 5) / 14) : 0;
      this.patina = Math.max(0, pat); this.bloqueo = Math.max(0, bloq);
      const usa = Math.min(.36, Math.abs(a) / (mu * 2.1));
      const muD = mu * cargaD * (1 - usa * .18), muT = mu * cargaT * (this.mano ? .34 : 1 - usa * .26 - pat * .24);
      const Ff = cu(af, muD) / 2, Fr = cu(ar, muT) / 2, cd = Math.cos(this.dir);
      let al = Ff * cd + Fr; const I = b * b * 1.25; let gg = (Ff * cd * b - Fr * b) / I;
      const nv = vl + al * dt, ng = this.giro + gg * dt; const q = Math.min(1, Math.max(0, (av - 2) / 3.5)), gk = vf * Math.tan(this.dir) / (2 * b);
      this.giro = gk + (ng - gk) * q; vl = vl * (1 - q) * .6 + nv * q;
      this.giro *= 1 - (this.mano ? .42 : 1.35) * dt;
      if (!this.mano && av > 4) vl *= Math.max(0, 1 - dt * (2.2 - Math.min(1.4, Math.abs(ar) * 1.5)));
      a -= Ff * Math.sin(this.dir) * sg * q * .45;
      const derLat = av > 3 || Math.abs(vl) > 1.8 ? Math.min(1, Math.max(0, (Math.abs(vl - this.giro * b) - 1.65) / 4.2) + (this.mano && av > 5 ? .38 : 0)) : 0;
      this.derrape = Math.max(derLat, pat * .75, bloq * .65); this.al = al;
      vf += a * dt; if (capa > 2) vl += Math.sin(this.alab) * G * dt * .12;
      if (atm && av > 8) { const vLat = atm.vientoX * dx + atm.vientoZ * dz; vl += vLat * .018 * (densRel / .74) * Math.min(1, av / 35) * dt; }
    } else { this.al = 0; this.derrape = 0; this.patina = 0; this.bloqueo = 0; }
    this.ax = a; this.vf = vf; this.vl = vl; this.rumbo += this.giro * dt; const s2 = Math.sin(this.rumbo), c2 = Math.cos(this.rumbo), m = this.giro * dt; // la velocidad se conserva en el mundo
    this.vx = s * vf + c * vl; this.vz = -c * vf + s * vl; this.x += this.vx * dt; this.z += this.vz * dt; void s2; void c2; void m;
    // balanceo de la carroceria: muelles blandos con amortiguacion cerca de la critica, para que cargue peso sin quedarse rebotando (amortiguado para evitar vibraciones al acelerar)
    const mo = (p, v, o, kk, cc) => (v + ((o - p) * kk - v * cc) * dt); this.vbx = mo(this.bx, this.vbx, piso ? Math.max(-.058, Math.min(.068, a * .0064)) : 0, 64, 11); this.bx += this.vbx * dt; const inc = F.moto ? Math.max(-.7, Math.min(.7, -(this.al || 0) * .062)) : Math.max(-.098, Math.min(.098, (this.al || 0) * .0088)); this.vbz = mo(this.bz, this.vbz, inc, F.moto ? 90 : 60, F.moto ? 14 : 10.6); this.bz += this.vbz * dt; this.vby = mo(this.by, this.vby, 0, 150, 17); this.by = Math.max(-.10, Math.min(.10, this.by + this.vby * dt));
    // caja de cambios (solo para sonido y tablero)
    const R = [0, .13, .27, .44, .64, .84, 1.05], vr = av / F.vmax; if (vf < -.5) { this.marcha = 'R'; this.rpm = Math.min(1, .2 + av / 9 * .7); } else { let q = typeof this.marcha === 'number' ? this.marcha : 1; if (vr > R[q] * .97 && q < 6) q++; else if (q > 1 && vr < R[q - 1] * .78) q--; this.marcha = q; const o = .22 + .75 * Math.min(1, vr / R[q]); this.rpm += (Math.max(.14, av < 1 ? .14 + Math.max(0, this.gas) * .5 : o) - this.rpm) * Math.min(1, dt * 9); }
  }
  impulso(nx, nz, px, pz, vn, masaOtra, rest = 1.06) { // choque con normal n en el punto relativo p
    const m = this.F.masa, I = m * this.M.batalla * this.M.batalla * .42, rn = px * nz - pz * nx, j = -rest * vn / (1 / m + rn * rn / I + (masaOtra ? 1 / masaOtra : 0)); this.vx += nx * j / m; this.vz += nz * j / m; this.giro += Math.max(-1.8, Math.min(1.8, rn * j / I)); this.giro = Math.max(-3.2, Math.min(3.2, this.giro)); return j;
  }
  velEn(px, pz) { return [this.vx - this.giro * pz, this.vz + this.giro * px]; }
  chocar(S, O, alRomper) { // muros, barreras y mobiliario (un solo impulso por muro para evitar rebotes dobles)
    if (this.F.heli) {
      const h = S.chocaMuros(this.x, this.z, 2.2, this.y + 0.45);
      if (h) {
        this.x += h.nx * h.prof; this.z += h.nz * h.prof;
        const vn = this.vx * h.nx + this.vz * h.nz;
        if (vn < 0) {
          this.vx -= h.nx * vn * 1.35; this.vz -= h.nz * vn * 1.35;
          const g = -vn;
          if (g > 2.5) { this.golpe = Math.max(this.golpe, Math.min(1, g / 16)); this.danio = Math.min(100, this.danio + (g - 2.5) * 1.1); }
          return g;
        }
      }
      return 0;
    }
    const s = Math.sin(this.rumbo), c = Math.cos(this.rumbo); let g = 0;
    const res = (nx, nz, pr, px, pz) => { this.x += nx * pr; this.z += nz * pr; const [vx, vz] = this.velEn(px, pz), vn = vx * nx + vz * nz; if (vn < 0) { this.impulso(nx, nz, px, pz, vn, 0, 1.06); this.vx *= .96; this.vz *= .96; g = Math.max(g, -vn); } };
    let mejorM = null;
    for (const a of this.circ) {
      const px = s * a, pz = -c * a, h = S.chocaMuros(this.x + px, this.z + pz, this.r, this.y + .3);
      if (h && (!mejorM || h.prof > mejorM.pr)) mejorM = { nx: h.nx, nz: h.nz, pr: Math.min(h.prof, 1.5), px: px - h.nx * this.r, pz: pz - h.nz * this.r };
      const e = S.en(this.x + px, this.z + pz, this.y + .3);
      if (e.tramo) { const l = e.lim - this.r - .05, q = Math.abs(e.lat) - l; if (q > 0) { const sg = Math.sign(e.lat), nx = -e.nx * sg, nz = -e.nz * sg, fx = this.x + px - nx * (this.r + q + .7), fz = this.z + pz - nz * (this.r + q + .7), y0 = e.y, o = S.en(fx, fz, y0 + .3), oy = (e.tipo === 'z' || e.tipo === 't') ? Math.max(o.y, S.relieve(fx, fz)) : o.y; if (oy - y0 > .65 || y0 - o.y > 1.35) res(nx, nz, Math.min(q, .6), px - nx * this.r, pz - nz * this.r); } }
    }
    if (mejorM) res(mejorM.nx, mejorM.nz, mejorM.pr, mejorM.px, mejorM.pz);
    O.cerca(this.x, this.z, this.rad + .4, (T, i, k, ox, oy, oz, q) => { if (Math.abs(oy - this.y) > 2.5) return; const rx = ox - this.x, rz = oz - this.z, lf = rx * s - rz * c, ll = rx * c + rz * s, cf = Math.max(-this.rad, Math.min(this.rad, lf)), cl = Math.max(-this.r, Math.min(this.r, ll)); let ex = lf - cf, ey = ll - cl, d = Math.hypot(ex, ey); if (d >= q) return; const v = this.vel, umb = UMBRAL_ARBOL[k.k]; if (umb) { const mom = this.F.masa * v; if (mom >= umb) { const pct = pctMomento(mom / umb), keep = 1 - pct; O.romper(T, i, k, this.vx * .85 + (Math.random() - .5) * 3, 2.2 + v * .10, this.vz * .85 + (Math.random() - .5) * 3); this.vx *= keep; this.vz *= keep; g = Math.max(g, Math.min(v * pct * .75, 10)); alRomper && alRomper(k.k, v); return; } } else if (k.inf.rompible && v > 2.2) { O.romper(T, i, k, this.vx * .9 + (Math.random() - .5) * 3, 2.5 + v * .12, this.vz * .9 + (Math.random() - .5) * 3); this.vx *= .95; this.vz *= .95; g = Math.max(g, Math.min(v * .25, 4)); alRomper && alRomper(k.k, v); return; } if (d < 1e-3) { ex = lf >= 0 ? 1 : -1; ey = 0; d = 1; } const nx = -(ex * s + ey * c) / d, nz = -(-ex * c + ey * s) / d; res(nx, nz, Math.min(.5, q - (d === 1 ? 0 : d)), cf * s + cl * c, -cf * c + cl * s); });
    if (g > 1.5) { this.golpe = Math.max(this.golpe, Math.min(1, g / 14)); this.danio = Math.min(100, this.danio + Math.max(0, g - 3) * 1.5); } return g;
  }
  static entre(A, B) { // dos vehiculos ; devuelve velocidad de impacto
    const D = Math.hypot(A.x - B.x, A.z - B.z); if (D > A.rad + B.rad || Math.abs(A.y - B.y) > 2.2) return 0; const sa = Math.sin(A.rumbo), ca = Math.cos(A.rumbo), sb = Math.sin(B.rumbo), cb = Math.cos(B.rumbo), R = A.r + B.r; let m = 0, bx, bz, qx, qz, nx, nz; for (const a of A.circ) for (const b of B.circ) { const ax = A.x + sa * a, az = A.z - ca * a, ex = ax - (B.x + sb * b), ez = az - (B.z - cb * b), d = Math.hypot(ex, ez), p = R - d; if (p > m) { m = p; nx = ex / (d || 1); nz = ez / (d || 1); bx = sa * a - nx * A.r; bz = -ca * a - nz * A.r; qx = sb * b + nx * B.r; qz = -cb * b + nz * B.r; } } if (!m) return 0;
    const ma = A.F.masa, mb = B.F.masa, t = ma + mb; m = Math.min(m, 1.2); A.x += nx * m * mb / t; A.z += nz * m * mb / t; B.x -= nx * m * ma / t; B.z -= nz * m * ma / t; const va = A.velEn(bx, bz), vb = B.velEn(qx, qz), vn = (va[0] - vb[0]) * nx + (va[1] - vb[1]) * nz; if (vn >= 0) return 0; const j = -1.08 * vn / (1 / ma + 1 / mb), IA = ma * A.M.batalla ** 2 * .45, IB = mb * B.M.batalla ** 2 * .45; A.vx += nx * j / ma; A.vz += nz * j / ma; B.vx -= nx * j / mb; B.vz -= nz * j / mb; A.giro = Math.max(-3.2, Math.min(3.2, A.giro + Math.max(-1.6, Math.min(1.6, (bx * nz - bz * nx) * j / IA)))); B.giro = Math.max(-3.2, Math.min(3.2, B.giro - Math.max(-1.6, Math.min(1.6, (qx * nz - qz * nx) * j / IB)))); const g = -vn; for (const v of [A, B]) { v.golpe = Math.max(v.golpe, Math.min(1, g / 14)); v.danio = Math.min(100, v.danio + Math.max(0, g - 3) * 1.4 * (t - v.F.masa) / t); } return g;
  }
}
