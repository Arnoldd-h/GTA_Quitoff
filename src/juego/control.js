// Teclado, raton, mando y camara en tercera persona.
import * as THREE from 'three';
import { muelle, muelleA } from './conduccion.js';

export class Entrada {
  constructor(el) {
    this.k = new Set(); this.pul = new Set(); this.mx = this.my = this.rueda = 0; this.b = new Set(); this.activa = false; this.el = el; this.bp = []; this.alSoltar = null; this.invertir = false;
    addEventListener('keydown', (e) => { if (!this.activa || e.ctrlKey || e.metaKey) return; if (/^(Arrow|Space|Alt|Quote|Slash)/.test(e.code) || (e.code === 'Tab' && !this.libre)) e.preventDefault(); if (!e.repeat) this.pul.add(e.code); this.k.add(e.code); });
    addEventListener('keyup', (e) => this.k.delete(e.code)); addEventListener('blur', () => { this.k.clear(); this.b.clear(); });
    el.addEventListener('mousedown', (e) => { if (!this.activa) return; this.b.add(e.button); if (e.button === 1) e.preventDefault(); this.captura(); }); addEventListener('mouseup', (e) => this.b.delete(e.button));
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    addEventListener('mousemove', (e) => { if (!this.activa || !(this.presa || this.b.size) || Math.abs(e.movementX) > 400 || Math.abs(e.movementY) > 400) return; this.mx += e.movementX; this.my += e.movementY; });   // algun navegador da saltos sueltos enormes
    el.addEventListener('wheel', (e) => { if (!this.activa) return; e.preventDefault(); this.rueda += Math.sign(e.deltaY); }, { passive: false });
    // con el raton capturado, Esc lo suelta y el navegador no avisa de la tecla: se toma como pausa
    document.addEventListener('pointerlockchange', () => { const era = this.presa; this.presa = document.pointerLockElement === el; if (era && !this.presa && this.activa && this.alSoltar) this.alSoltar(); });
  }
  captura() { if (this.libre || this.presa || !this.el.requestPointerLock) return; try { const p = this.el.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch { /* sin permiso: se mira arrastrando */ } }
  /** Al cambiar de pantalla: lo que siga pulsado en el mando no cuenta hasta soltarlo. */
  soltar() { this.k.clear(); this.pul.clear(); this.b.clear(); this.mx = this.my = this.rueda = 0; this.bp = Array(17).fill(true); this.manoVieja = true; if (document.pointerLockElement) document.exitPointerLock(); }
  /** dt: segundos desde la lectura anterior; la palanca gira la camara a la misma velocidad con cualquier fluidez. */
  leer(dt = 1 / 60) {
    const k = this.k, h = (...c) => c.some((q) => k.has(q)), inv = this.invertir ? -1 : 1;
    const r = { x: (h('KeyD', 'ArrowRight') ? 1 : 0) - (h('KeyA', 'ArrowLeft') ? 1 : 0), y: (h('KeyW', 'ArrowUp') ? 1 : 0) - (h('KeyS', 'ArrowDown') ? 1 : 0), mano: h('Space'), correr: h('ShiftLeft', 'ShiftRight'), sube: h('Space', 'KeyE') ? 1 : 0, baja: h('ShiftLeft', 'ShiftRight', 'KeyQ') ? 1 : 0, bocina: h('KeyH'), atras: h('KeyX') || this.b.has(1), apunta: this.b.has(2), cx: this.mx * .0024, cy: this.my * .0021 * inv, zoom: this.rueda, analogico: false, mando: false };
    this.mx = this.my = this.rueda = 0; const m = navigator.getGamepads && [...navigator.getGamepads()].find((g) => g && g.connected);
    if (m && this.activa) {
      const z = (v) => (Math.abs(v) < .14 ? 0 : (v - Math.sign(v) * .14) / .86), b = (i) => (m.buttons[i] ? m.buttons[i].value : 0), g = b(7) - b(6), x = z(m.axes[0] || 0), ly = -z(m.axes[1] || 0), rx = z(m.axes[2] || 0), ry = z(m.axes[3] || 0);
      if (Math.abs(x) > .01) { r.x = x; r.analogico = true; } r.yPie = Math.abs(ly) > Math.abs(r.y) ? ly : r.y; if (Math.abs(g) > .03) r.y = g; r.mando = !!(x || ly || rx || ry); r.cx += rx * Math.abs(rx) * 3 * dt; r.cy += ry * Math.abs(ry) * 2 * dt * inv;   // curva: fino cerca del centro
      if (b(0) <= .5) this.manoVieja = false; r.mano = r.mano || (b(0) > .5 && !this.manoVieja) || b(5) > .5; r.correr = r.correr || b(10) > .5; r.bocina = r.bocina || b(2) > .5; r.atras = r.atras || b(11) > .5; r.ltPie = b(6) > .4; r.sube = Math.max(r.sube, b(0)); r.baja = Math.max(r.baja, b(1));
      const M = { 3: 'KeyF', 15: 'KeyR', 8: 'KeyV', 9: 'Escape', 12: 'KeyL', 13: 'KeyM', 14: 'KeyT', 1: 'KeyZ', 2: 'KeyE' }; for (const i in M) { const on = b(i) > .5; if (on && !this.bp[i]) this.pul.add(M[i]); this.bp[i] = on; }
    }
    r.pul = new Set(this.pul); this.pul.clear(); return r;
  }
}

const lerpA = (a, b, t) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * t, lim = (v, a, b) => Math.max(a, Math.min(b, v)), exp = (dt, k) => 1 - Math.exp(-dt * k);
const QUIETA = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;   // quien pide menos movimiento se queda con la camara fija
const CERCA = 0, MEDIA = 1, LEJOS = 2, PRIMERA = 3, CINE = 4, CENITAL = 5, VISTAS = ['Cercana', 'Media', 'Lejana', 'Primera persona', 'Cinemática', 'Cenital'], ZOOM_PIE = [2.2, 3.3, 5.2], MAS = [0, 1.7, 4.5, 0, 2.2, 0];
export class Camara {
  constructor(c, suelo) {
    this.c = c; this.S = suelo; this.modo = CERCA; this.cine = 0; this.i = .16; this.r = 0; this.des = 0; this.d = 6; this.t = 0; this.fov = 62; this.v = new THREE.Vector3(); this.sens = 1; this.vr = { v: 0 }; this.vy = { v: 0 }; this.ac = 0;
    this.zPie = 3.3; this.zAuto = 0; this.lado = 1; this.hom = .42; this.alto = 1.52; this.mz = 0; this.p0 = new THREE.Vector3(); this.q0 = new THREE.Quaternion(); this.quieto = 0; this.pegada = false;
  }
  /** Pasa a la vista que sigue. A pie no hay cenital. */
  siguiente(pie = false) { return VISTAS[this.pon((this.modo + 1) % (pie ? 5 : 6))]; }
  pon(m) { this.modo = m; this.cine = 0; this.zAuto = 0; if (m <= LEJOS) this.zPie = ZOOM_PIE[m]; return m; }
  /** Pasa de una vista a otra (subir a un auto, bajar) sin corte. */
  funde() { this.p0.copy(this.c.position); this.q0.copy(this.c.quaternion); this.mz = 1; }
  _alto(o, auto, dt) { if (this.ya === undefined || Math.abs(this.ya - o.y) > 1.5) { this.ya = o.y; this.vy.v = 0; } else this.ya = muelle(this.ya, o.y, this.vy, auto ? .1 : .07, dt); return this.ya; }

  actualizar(dt, o, e) {
    const auto = !!o.M, c = this.c, viaje = auto && o.pasajero, mueve = Math.abs(e.cx) + Math.abs(e.cy) > 1e-4; let fov = 62; this.pegada = false;
    if (mueve) { this.t = 1.6; const heli = auto && o.F.heli; this.i = lim(this.i + e.cy * this.sens, heli ? -.55 : auto ? -.25 : this.modo === PRIMERA ? -1.2 : -.85, heli ? 1.28 : 1.2); } else this.t -= dt;
    if (viaje) fov = this._viaje(dt, o, e, c); else if (auto) fov = this._auto(dt, o, e, c, mueve); else fov = this._pie(dt, o, e, c);
    if (this.mz > 0) { this.mz = Math.max(0, this.mz - dt / .55); const t = this.mz * this.mz * (3 - 2 * this.mz); c.position.lerp(this.p0, t); c.quaternion.slerp(this.q0, t); }
    if (this.temblor > 0) { this.temblor -= dt; c.position.x += (Math.random() - .5) * this.temblor * .35; c.position.y += (Math.random() - .5) * this.temblor * .35; }
    if (!QUIETA) this._pulso(dt, o, e, auto, viaje);
    this.fov += (fov - this.fov) * exp(dt, e.apunta && !auto ? 11 : 5); if (Math.abs(c.fov - this.fov) > .05) { c.fov = this.fov; c.updateProjectionMatrix(); }
  }
  /** Camara en mano: respira parada, acompana el paso, se ladea en las curvas y vibra con la velocidad o el campo. */
  _pulso(dt, o, e, auto, viaje) {
    const c = this.c, t = this.tp = (this.tp || 0) + dt, foto = this.modo === CENITAL, ap = !auto && o.apunta; if (foto) return; let al = 0, dy = 0, m = ap ? .35 : 1;
    if (viaje) m = .5; else if (auto) {
      const v = o.vel, u = lim((v - 24) / 30, 0, 1) * .55 + (o.capa > 3 && !o.aire && !o.F.heli ? lim(v / 14, 0, 1) * .8 : 0); if (this.modo !== PRIMERA) al = lim((o.giro || 0) * lim(v / 14, 0, 1) * .034, -.045, .045);
      dy = u * .016 * (Math.sin(t * 47) + Math.sin(t * 31 + 1.7) * .7); m = .55;
    } else { const a = (o.amp || 0) * (o.salto > 0 ? 0 : 1) * m, r = o.corre || 0; dy = -Math.abs(Math.sin(o.fase || 0)) * a * (.012 + .030 * r); al = Math.sin(o.fase || 0) * a * (.0022 + .0050 * r) + (o.lad || 0) * .09; }
    this.la = (this.la || 0) + (al - (this.la || 0)) * exp(dt, 7); c.position.y += dy;
    c.rotateX(m * .0021 * (Math.sin(t * .83) + .6 * Math.sin(t * 1.71 + 2))); c.rotateY(m * .0024 * (Math.sin(t * .61 + 1) + .6 * Math.sin(t * 1.37))); c.rotateZ(-this.la);
  }
  /** A pie: el raton gira la camara alrededor del hombro; el personaje no la arrastra. */
  _pie(dt, o, e, c) {
    this.r += e.cx * this.sens * (o.apunta ? .6 : 1); if (e.zoom) this.zPie = lim(this.zPie * (1 + e.zoom * .12), 1.5, 6);
    if (e.mando && !Math.abs(e.cx) && o.v > 1) { this.quieto += dt; if (this.quieto > 1.2) this.r = lerpA(this.r, o.rumbo, exp(dt, .7) * Math.abs(Math.sin(o.rumbo - this.r))); } else this.quieto = 0;   // con mando, se recoloca sola
    const r = this.r + (e.atras ? Math.PI : 0), ci = Math.cos(this.i), fx = Math.sin(r), fz = -Math.cos(r), ap = o.apunta;
    if (this.modo === CINE) { this.cine = 1; if (o.v < .3 && this.t <= 0) this.r += dt * .18; this._orbita(dt, o, c, r, 6.5, 1.62, 0); return 50; }   // gira sola solo si estas quieto: andando, los mandos no cambian de rumbo
    this.alto += ((ap ? 1.6 : 1.52) - .42 * Math.max(0, o.agacha || 0) - .1 * (o.sienta || 0) - this.alto) * exp(dt, 9); this.hom += ((ap ? .52 : .40) * this.lado - this.hom) * exp(dt, 8);
    if (this.modo === PRIMERA) { c.position.set(o.x, this._alto(o, false, dt) + this.alto + .1 + (o.salto || 0), o.z); c.rotation.set(-this.i, -r, 0, 'YXZ'); this.pegada = true; return ap ? 46 : 72 + 4 * (o.corre || 0); }
    const y = this._alto(o, false, dt) + this.alto + (o.salto || 0) * .8, dis = ap ? 1.35 : this.zPie + .5 * (o.corre || 0), ys = y + Math.sin(this.i) * dis * .5;
    const libre = (h) => { const q = h * Math.min(1, this.S.rayo(o.x, o.z, o.x - fz * h * 1.6, o.z + fx * h * 1.6, y)), x = o.x - fz * q, z = o.z + fx * q; return [q, this.S.rayo(x, z, x - fx * dis * ci, z - fz * dis * ci, ys)]; };
    let [h, li] = libre(this.hom); if (li * dis < 1.6) for (const p of [0, -this.hom]) { const o2 = libre(p); if (o2[1] > li + .12) [h, li] = o2; }   // en veredas estrechas pasa por encima del otro hombro
    const t0 = this.hs ?? h; this.hs = h * t0 >= 0 && Math.abs(h) < Math.abs(t0) ? h : t0 + (h - t0) * exp(dt, 9); h = this.hs;   // hacia el cuerpo va de golpe: ahi hay una pared
    const ox = o.x - fz * h, oz = o.z + fx * h, D = dis * ci; li = this.S.rayo(ox, oz, ox - fx * D, oz - fz * D, ys);
    if (li < 1) { let b = Math.min(1, li + 1 / Math.max(1, Math.ceil(D / .6))); for (let k = 0; k < 4; k++) { const m = (li + b) / 2; if (this.S.chocaMuros(ox - fx * D * m, oz - fz * D * m, .25, ys)) b = m; else li = m; } }   // el rayo va a saltos de 60 cm: se afina el punto exacto
    const dd = Math.max(.05, dis * li); this.d += (dd - this.d) * (dd < this.d && li < 1 ? 1 : exp(dt, ap ? 10 : 5));
    let cx = ox - fx * this.d * ci, cz = oz - fz * this.d * ci, cy = y + this.d * Math.sin(this.i); const s = this.S.en(cx, cz, o.y + 2.2), tun = s.tipo === 't' && s.tramo; cy = Math.max(cy, s.y + .28); if (tun) cy = Math.min(cy, o.y + 4.2);
    c.position.set(cx, cy, cz); c.rotation.set(-this.i, -r, 0, 'YXZ'); this.pegada = this.d < .85; return ap ? 46 : 62 + 7 * (o.corre || 0);
  }
  _auto(dt, o, e, c, mueve) {
    const vel = o.vel, atras = o.vf < -2; if (mueve) this.des -= e.cx * this.sens; if (e.zoom) this.zAuto = lim(this.zAuto + e.zoom * .7, -1.6, 7);
    if (this.t < 0 && (vel > 1.5 || e.mando)) { this.des = lerpA(this.des, 0, exp(dt, 3)); this.i += (.16 - this.i) * exp(dt, 2); }   // parado, la vista se queda donde la dejaste
    const dirV = vel > 4 && !atras ? Math.atan2(o.vx, -o.vz) : o.rumbo; this.r = muelleA(this.r, lerpA(o.rumbo, dirV, .45) + (atras ? Math.PI : o.giro * .07), this.vr, atras ? .42 : .24, dt); this.ac += (lim(o.ax || 0, -9, 6) - this.ac) * exp(dt, 3.5);
    if (this.modo === PRIMERA) {   // en la moto, detras del manubrio; en el helicoptero, dentro de la cabina
      const s = Math.sin(o.rumbo), k = -Math.cos(o.rumbo), F = o.F, a = F.heli ? 1.15 : F.moto ? -o.M.largo * .04 : o.M.largo * .16, h = F.heli ? 1.62 : F.moto ? o.M.alto * .85 : o.M.alto * .86; c.position.set(o.x + s * a, o.y + h + o.by + Math.sin(o.cab) * a, o.z + k * a);
      c.rotation.set(o.cab + o.bx * .5 - (this.i - .16) * .6 - (F.moto ? .16 : 0), -(o.rumbo - this.des + (e.atras ? Math.PI : 0)), -o.alab * .7 + o.bz * .5, 'YXZ'); return 70 + vel * .2;
    }
    if (this.modo === CENITAL) { const h = 46 + vel * .9 + this.zAuto * 5; c.position.set(o.x, o.y + h, o.z + .01); c.up.set(0, 0, -1); c.lookAt(o.x, o.y, o.z); c.up.set(0, 1, 0); return 50; }
    const heli = o.F.heli, cine = this.modo === CINE; if (cine && this.t <= 0) this.cine += dt * .18;
    this._orbita(dt, o, c, this.r - this.des + (e.atras ? Math.PI : 0) + (cine ? this.cine : 0), (heli ? [9.5, 13.5, 20, 0, 16][this.modo] : 2.6 + o.M.largo * .82 + MAS[this.modo]) + vel * .035 + this.ac * .05 + this.zAuto, heli ? 2.6 : .75 + o.M.alto * .5, cine ? 0 : 2 + vel * .06); return cine ? 50 : 62 + Math.min(21, vel * .36);
  }
  _orbita(dt, o, c, r, dis, al, ade) {
    const fx = Math.sin(r), fz = -Math.cos(r), ty = this._alto(o, true, dt) + al, co = Math.cos(this.i), si = Math.sin(this.i + (this.modo === LEJOS ? .05 : 0)), tunel = this.S.en(o.x, o.z, o.y + .5).tipo === 't' && this.S.r.tramo;
    const li = this.S.rayo(o.x, o.z, o.x - fx * dis * co, o.z - fz * dis * co, ty + si * dis * .5), dd = Math.max(.7, dis * li - .25); this.d += (dd - this.d) * (dd < this.d ? (li < 1 ? 1 : exp(dt, 7)) : exp(dt, 3));
    const cx = o.x - fx * this.d * co, cz = o.z - fz * this.d * co; let cy = Math.max(ty + this.d * si, this.S.en(cx, cz, o.y + 2.5).y + .35); if (tunel) cy = Math.min(cy, o.y + 4.2);
    c.position.set(cx, cy, cz); this.v.set(o.x + fx * ade, ty + .25, o.z + fz * ade); c.lookAt(this.v);
  }
  /** De pasajero: junto a la ventana (se mira con el raton) o desde fuera. */
  _viaje(dt, o, e, c) {
    this.des -= e.cx * this.sens; if (e.zoom) this.zAuto = lim(this.zAuto + e.zoom * .7, -1.6, 7);
    if (this.modo === CERCA || this.modo === MEDIA || this.modo === PRIMERA) { const s = Math.sin(o.rumbo), k = Math.cos(o.rumbo), a = -1.2, l = o.M.ancho * .37 * o.pasajero.lado; c.position.set(o.x + s * a + k * l, o.y + 2.08 + Math.sin(o.cab) * a, o.z - k * a + s * l); c.rotation.set(o.cab - (this.i - .16), -(o.rumbo - this.des), -o.alab * .5, 'YXZ'); return 68; }
    this.r = o.rumbo; if (this.modo === CENITAL) { c.position.set(o.x, o.y + 70 + this.zAuto * 6, o.z + .01); c.up.set(0, 0, -1); c.lookAt(o.x, o.y, o.z); c.up.set(0, 1, 0); return 50; }
    if (this.modo === CINE && this.t <= 0) this.cine += dt * .18; this._orbita(dt, o, c, this.r - this.des + this.cine, 13 + this.zAuto, 2.6, this.modo === CINE ? 0 : 1); return 62;
  }
}
