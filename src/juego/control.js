// Teclado, mando y camara.
import * as THREE from 'three';
import { muelle, muelleA } from './conduccion.js';
export class Entrada {
  constructor(el) {
    this.k = new Set(); this.pul = new Set(); this.mx = 0; this.my = 0; this.activa = false; this.mando = null; this.bp = [];
    addEventListener('keydown', (e) => { if (!this.activa || e.ctrlKey || e.metaKey) return; if (/^(Arrow|Space|Tab)/.test(e.code)) e.preventDefault(); if (!e.repeat) this.pul.add(e.code); this.k.add(e.code); }); addEventListener('keyup', (e) => this.k.delete(e.code)); addEventListener('blur', () => this.k.clear());
    el.addEventListener('mousedown', () => { if (this.activa) { this.arr = true; const p = el.requestPointerLock && el.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } }); addEventListener('mouseup', () => { this.arr = false; }); addEventListener('mousemove', (e) => { if (this.activa && (this.arr || document.pointerLockElement === el)) { this.mx += e.movementX; this.my += e.movementY; } });
  }
  soltar() { this.k.clear(); this.pul.clear(); document.pointerLockElement && document.exitPointerLock(); }
  leer() {
    const k = this.k, h = (...c) => c.some((q) => k.has(q)), r = { x: (h('KeyD', 'ArrowRight') ? 1 : 0) - (h('KeyA', 'ArrowLeft') ? 1 : 0), y: (h('KeyW', 'ArrowUp') ? 1 : 0) - (h('KeyS', 'ArrowDown') ? 1 : 0), mano: h('Space'), correr: h('ShiftLeft', 'ShiftRight'), bocina: h('KeyH'), cx: this.mx * .0024, cy: this.my * .002, analogico: false }; this.mx = this.my = 0;
    const m = navigator.getGamepads && [...navigator.getGamepads()].find((g) => g && g.connected); if (m && this.activa) { const z = (v) => (Math.abs(v) < .14 ? 0 : (v - Math.sign(v) * .14) / .86), b = (i) => (m.buttons[i] ? m.buttons[i].value : 0), g = b(7) - b(6), x = z(m.axes[0] || 0), ly = -z(m.axes[1] || 0); if (Math.abs(x) > .01) { r.x = x; r.analogico = true; } if (Math.abs(g) > .03) r.y = g; r.py = ly; r.cx += z(m.axes[2] || 0) * .045; r.cy += z(m.axes[3] || 0) * .03; r.mano = r.mano || b(0) > .5 || b(5) > .5; r.correr = r.correr || b(10) > .5; r.bocina = r.bocina || b(2) > .5; const M = { 3: 'KeyF', 15: 'KeyR', 8: 'KeyC', 9: 'Escape', 12: 'KeyL', 13: 'KeyM', 14: 'KeyT' }; for (const i in M) { const on = b(i) > .5; if (on && !this.bp[i]) this.pul.add(M[i]); this.bp[i] = on; } } r.pul = new Set(this.pul); this.pul.clear(); return r;
  }
}
const lerpA = (a, b, t) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * t;
export class Camara {
  constructor(c, suelo) { this.c = c; this.S = suelo; this.modo = 0; this.g = 0; this.i = .16; this.r = 0; this.des = 0; this.d = 6; this.t = 0; this.fov = 62; this.v = new THREE.Vector3(); this.sens = 1; this.vr = { v: 0 }; this.vy = { v: 0 }; this.ac = 0; }
  siguiente() { this.modo = (this.modo + 1) % 4; return ['Persecución', 'Persecución lejana', 'Capó', 'Cenital'][this.modo]; }
  /** Altura del auto sin los saltos de bordillos y baches; se reinicia si cambia de sitio. */
  _alto(o, auto, dt) { if (!auto || this.ya === undefined || Math.abs(this.ya - o.y) > 1.5) { this.ya = o.y; this.vy.v = 0; } else this.ya = muelle(this.ya, o.y, this.vy, .1, dt); return this.ya; }
  actualizar(dt, o, e) {
    const auto = !!o.M, c = this.c; if (Math.abs(e.cx) + Math.abs(e.cy) > 1e-4) { this.t = 1.6; this.des -= e.cx * this.sens; this.i = Math.max(-.25, Math.min(1.1, this.i + e.cy * this.sens)); } else this.t -= dt; const vel = auto ? o.vel : 0, atras = auto && o.vf < -2;
    if (auto) { if (this.t < 0) { this.des *= Math.exp(-dt * 3); this.i += (.16 - this.i) * Math.min(1, dt * 2); } const dirV = vel > 4 && !atras ? Math.atan2(o.vx, -o.vz) : o.rumbo; this.r = muelleA(this.r, lerpA(o.rumbo, dirV, .45) + (atras ? Math.PI : o.giro * .07), this.vr, atras ? .42 : .24, dt); this.ac += (Math.max(-9, Math.min(6, o.ax || 0)) - this.ac) * Math.min(1, dt * 3.5); } else { this.r -= 0; }
    const rr = auto ? this.r - this.des : (this.r = this.r - this.des, this.des = 0, this.r); const fx = Math.sin(rr), fz = -Math.cos(rr); this.dirPie = this.r; let fov = 62 + Math.min(16, vel * .3);
    if (auto && this.modo === 2) { const s = Math.sin(o.rumbo), k = -Math.cos(o.rumbo), a = o.M.largo * .16; c.position.set(o.x + s * a, o.y + o.M.alto * .86 + o.by + Math.sin(o.cab) * a, o.z + k * a); c.rotation.order = 'YXZ'; c.rotation.set(o.cab + o.bx * .5 - (this.i - .16) * .6, -(o.rumbo - this.des), -o.alab * .7 + o.bz * .5); fov = 70 + vel * .2; } else if (this.modo === 3) { const h = 46 + vel * .9; c.position.set(o.x, o.y + h, o.z + .01); c.up.set(0, 0, -1); c.lookAt(o.x, o.y, o.z); c.up.set(0, 1, 0); fov = 50; } else {
      const L = auto ? o.M.largo : 0, dis = auto ? 2.6 + L * .82 + (this.modo ? 4.5 : (this.extra || 0) * 1.7) + vel * .035 + this.ac * .05 : 3.3, al = auto ? .75 + o.M.alto * .5 : 1.52, ty = this._alto(o, auto, dt) + al + (auto ? 0 : (o.salto || 0)); const co = Math.cos(this.i), si = Math.sin(this.i + (this.modo ? .05 : 0)), ox = o.x + (auto ? 0 : -fz * .38), oz = o.z + (auto ? 0 : fx * .38); const tunel = this.S.en(o.x, o.z, o.y + .5).tipo === 't' && this.S.r.tramo; const li = this.S.rayo(ox, oz, ox - fx * dis * co, oz - fz * dis * co, ty + si * dis * .5); const dd = Math.max(.7, dis * li - .25); this.d += (dd - this.d) * (dd < this.d ? (li < 1 ? 1 : 1 - Math.exp(-dt * 7)) : 1 - Math.exp(-dt * 3)); let cx = ox - fx * this.d * co, cz = oz - fz * this.d * co, cy = ty + this.d * si; const y0 = this.S.en(cx, cz, o.y + 2.5).y + .35; cy = Math.max(cy, y0); if (tunel) cy = Math.min(cy, o.y + 4.2);
      c.position.set(cx, cy, cz); this.v.set(ox + fx * (auto ? 2 + vel * .06 : 2), ty + (auto ? .25 : .1), oz + fz * (auto ? 2 + vel * .06 : 2)); c.lookAt(this.v);
    }
    if (this.temblor > 0) { this.temblor -= dt; c.position.x += (Math.random() - .5) * this.temblor * .35; c.position.y += (Math.random() - .5) * this.temblor * .35; } this.fov += (fov - this.fov) * Math.min(1, dt * 4); if (Math.abs(c.fov - this.fov) > .05) { c.fov = this.fov; c.updateProjectionMatrix(); }
  }
}
