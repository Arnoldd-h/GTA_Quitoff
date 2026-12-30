// La gente de la calle: pasea, espera el trole, vende, saluda, huye o se cae. El dibujo esta en mundo/figura.js
import { Figuras, andares, PEATONES } from '../mundo/figura.js';
import { PRIMERO, VECINOS } from '../mundo/vecinos.js';
const q = {}, norm = (a) => Math.atan2(Math.sin(a), Math.cos(a)), azar = (l) => l[Math.floor(Math.random() * l.length)];
const ARRIBA = [-1, -1, 0x8b2f36, 0x2f4f7a, 0x4a6b4f, 0xc9a24a, 0xd8d4c8, 0x3a3d45, 0x7a4a6d, 0x2d6e73, 0xb8623a], ABAJO = [-1, -1, 0x2b3140, 0x3a4a63, 0x4a4038, 0x23262b, 0x6b6257], TELAS = [0x1d2430, 0x1d2430, 0x8c2430, 0x24476e, 0x2f6b4a, 0xc99a2e, 0x6d3f73];
const FRASES = ['Buenas, vecino.', 'Qué frío, ¿no?', 'Siga nomás.', 'Buen día.', 'Achachay, qué viento.', 'Vaya con cuidado.', 'De una.'];

export class Peatones {
  constructor(escena, grafo, suelo) { Object.assign(this, { escena, G: grafo, S: suelo }); this.l = []; this.max = 46; this.t = 0; this.densidad = .7; this.pulso = 1; this.lluvia = 0; this.fig = new Figuras(escena); }
  cargar(avance) { return this.fig.cargar(avance); }
  crear(x, y, z, r, k = Math.floor(Math.random() * PEATONES)) { const p = { x, y, z, rumbo: r, k, v: 0, vq: .95 + Math.random() * .7, fase: Math.random() * 6, est: 'camina', t: 0, cab: 0, vx: 0, vz: 0, amp: 0, corre: 0, inc: 0, agacha: 0, sienta: 0, brazo: 0, cabeza: 0, ropa: [azar(ARRIBA), azar(ABAJO)], paraguas: Math.random() < .62 ? azar(TELAS) : 0 }; this.l.push(p); return p; }
  reservarModelo(k) {
    this.reservado = k;
    if (k < PRIMERO) return;
    // Si ya estaba en la calle, conservar su trayecto sin duplicar al jugador.
    for (const p of this.l) if (p.est !== 'jugador' && p.k === k) p.k = 5;
  }
  quitar(p) { const i = this.l.indexOf(p); if (i >= 0) this.l.splice(i, 1); }
  // El grafo de coches no recorre la calle peatonal. Cada paseo se limita a una
  // cuadra, lejos de los bolardos y sin atravesar el cruce de Guayaquil.
  _ronda(f, tope) {
    const c = this.S.calle;
    if (!c || f.x < c.x0-60 || f.x > c.x1+60 || f.z < c.z0-60 || f.z > c.z1+60) return;
    const existentes = this.l.filter(p => p.ronda);
    if (existentes.length >= Math.min(8,Math.ceil(tope*.25))) return;
    const opciones = [];
    for (const [a,b] of c.cuadras) for (let s=a+11;s<b-6;s+=18) {
      const lado = Math.round((s-a-11)/18)%2 ? -.85 : .85;
      const {x,z} = c.punto(s,lado);
      const d = Math.hypot(x-f.x,z-f.z);
      if (d>96 || d<10 || this.l.some(p=>Math.hypot(x-p.x,z-p.z)<7)) continue;
      const y = this.S.relieve(x,z);
      if (this.S.chocaMuros(x,z,.36,y+.5)) continue;
      opciones.push({x,y,z,s,lado,min:a+5,max:b-5,d});
    }
    if (!opciones.length) return;
    const ruta = opciones.sort((a,b)=>a.d-b.d)[0];
    ruta.dir = ruta.lado>0 ? 1 : -1;
    const q = c.punto(ruta.s+ruta.dir,ruta.lado);
    const id = VECINOS.findIndex((_,i)=>PRIMERO+i !== this.reservado && !this.l.some(p=>p.k===PRIMERO+i));
    const p = this.crear(ruta.x,ruta.y,ruta.z,Math.atan2(q.x-ruta.x, ruta.z-q.z),id<0 ? undefined : PRIMERO+id);
    p.ronda = ruta;
    return p;
  }
  _pasear(p,dt) {
    const c = this.S.calle, r = p.ronda;
    p.v += (p.vq*(1+.3*this.lluvia)-p.v)*Math.min(1,4*dt);
    if (r.s>=r.max || r.s<=r.min) r.dir = r.s>=r.max ? -1 : 1;
    const q = c.punto(r.s+r.dir*.45,r.lado);
    const dx=q.x-p.x, dz=q.z-p.z, d=Math.hypot(dx,dz);
    if (d<.85) r.s+=r.dir*p.v*dt;
    if (d<.01) return;
    p.rumbo+=norm(Math.atan2(dx,-dz)-p.rumbo)*Math.min(1,dt*8);
    const v = Math.min(d,p.v*dt)/d;
    p.x+=dx*v; p.z+=dz*v;
    const h = this.S.chocaMuros(p.x,p.z,.32,p.y+.4);
    if (h) { p.x+=h.nx*h.prof; p.z+=h.nz*h.prof; r.dir*=-1; }
  }
  _nuevo(f, cam) {
    const as = this.G.cercanas(f.x, f.z, 95).filter((a) => a.len > 12 && !/trunk|busway/.test(a.c) && a.p[1] < 1e8); if (!as.length) return;
    const a = azar(as), d = Math.random() < .5 ? 1 : -1, s = Math.random() * a.len; this.G.punto(a, s, d, a.w / 2 + .9, q); if (this.G.anden(a, s, d, 1)) return;
    const D = Math.hypot(q.x - f.x, q.z - f.z); if (D > 120 || (D < 40 && !this.inicio) || Math.abs(this.S.relieve(q.x, q.z) - q.y) > .4 || this.S.chocaMuros(q.x, q.z, .3, q.y + .3)) return;
    if (cam && D < 80) { const fx = -Math.sin(cam.r), fz = -Math.cos(cam.r); if (((q.x - cam.x) * fx + (q.z - cam.z) * fz) / D > .4 && !this.inicio) return; }
    // Como máximo un ejemplar de cada vecino en el grupo de caminantes.
    const id = PRIMERO + Math.floor(Math.random() * VECINOS.length);
    const k = Math.random() < .22 && id !== this.reservado && !this.l.some(p => p.k === id) ? id : undefined;
    const p = this.crear(q.x, q.y + .15, q.z, Math.atan2(q.dx, -q.dz), k); Object.assign(p, { e: a, sd: d, s, lat: .55 + Math.random() * .7 }); return p;
  }
  asustar(x, z, r) { for (const p of this.l) if ((p.est === 'camina' || p.est === 'saluda' || p.est === 'sentado' || p.est === 'charla' || p.est === 'platica') && Math.hypot(p.x - x, p.z - z) < r) { p.par = null; if (p.banca) { p.banca = null; p.py = undefined; } p.est = 'huye'; p.t = 3 + Math.random() * 3; p.rumbo = Math.atan2(p.x - x, -(p.z - z)) + (Math.random() - .5); } }
  /** Se detiene, mira al jugador y levanta la mano. Devuelve lo que dice. */
  saluda(p, f) { p.antes = p.est; p.est = 'saluda'; p.t = 2.6; p.mira = Math.atan2(f.x - p.x, -(f.z - p.z)); return azar(FRASES); }

  _camina(p, dt, autos) {
    const G = this.G; p.v += (p.vq * (1 + .55 * this.lluvia) - p.v) * Math.min(1, dt * 4); p.s += p.v * dt;   // con lluvia, mas prisa
    if (p.s > p.e.len - 1) { const n = p.sd > 0 ? p.e.b : p.e.a, o = G.sal[n].filter(([e]) => G.A[e].len > 6 && !/trunk/.test(G.A[e].c)); if (o.length > 1 && Math.random() < .7) { const [e, dd] = azar(o); p.e = G.A[e]; p.sd = dd; } else p.sd = -p.sd; p.s = 1; }
    const an = G.anden(p.e, p.s, p.sd); if (an && !an[3]) { p.sd = -p.sd; p.s = p.e.len - p.s; }
    G.punto(p.e, p.s, p.sd, an && an[3] ? an[3] + (p.lat - .9) * .5 : p.e.w / 2 + p.lat, q); const dx = q.x - p.x, dz = q.z - p.z, D = Math.hypot(dx, dz);
    if (D > .02) { const v = Math.min(D / dt, p.v * 1.5); p.x += dx / D * v * dt; p.z += dz / D * v * dt; const r = D > .25 ? Math.atan2(dx, -dz) : Math.atan2(q.dx, -q.dz); p.rumbo += norm(r - p.rumbo) * Math.min(1, dt * 7); if (D > (an ? 1.2 : 6)) p.s -= p.v * dt; }
    for (const v of autos) { if (v.vel < 5) continue; const rx = p.x - v.x, rz = p.z - v.z, l = Math.hypot(rx, rz); if (l < 7 + v.vel * .35 && (rx * v.vx + rz * v.vz) / (l * v.vel) > .93 && v.ia !== 'via') { p.est = 'huye'; p.t = 2; const g = Math.sign(-rx * v.vz + rz * v.vx) || 1; p.rumbo = Math.atan2(-v.vz * g, -v.vx * g); } }
  }
  _huye(p, dt) {
    p.ronda = null;
    p.v += (4.6 - p.v) * Math.min(1, dt * 6); p.x += Math.sin(p.rumbo) * p.v * dt; p.z -= Math.cos(p.rumbo) * p.v * dt; p.t -= dt; const h = this.S.chocaMuros(p.x, p.z, .3, p.y + .3); if (h) { p.x += h.nx * h.prof; p.z += h.nz * h.prof; p.rumbo += 1.2; }
    if (p.t <= 0) { const o = this.G.proyecta(p.x, p.z, 40, p.y); if (o) { p.lat ??= .6 + Math.random() * .6; p.e = o.a; p.sd = o.lat > 0 ? 1 : -1; p.s = p.sd > 0 ? o.s : o.a.len - o.s; } p.est = p.e ? 'camina' : 'quieto'; }
  }
  _cae(p, dt) {
    p.t += dt; p.x += p.vx * dt; p.z += p.vz * dt; const h = this.S.chocaMuros(p.x, p.z, .35, p.y + .3); if (h) { p.x += h.nx * h.prof; p.z += h.nz * h.prof; p.vx *= .3; p.vz *= .3; }
    p.vx *= 1 - 2.6 * dt; p.vz *= 1 - 2.6 * dt; p.cab += ((p.t > 9 ? 0 : 1.5) - p.cab) * Math.min(1, dt * (p.t > 9 ? 3 : 9)); p.v = 0; if (p.t > 10.5) { p.cab = 0; p.est = 'huye'; p.t = 4; }
  }
  actualizar(dt, f, cam, autos, alAtropellar) {
    this.t -= dt; if (this.t <= 0) { this.t = .12; const n = this.inicio ? 8 : 1; let hay = 0; for (const p of this.l) if (!p.fijo) hay++; const tope = this.max * Math.min(1, this.densidad * this.pulso) * (1 - .55 * this.lluvia); if (this._ronda(f, tope)) hay++;
      for (let i = 0; i < n; i++) if (hay + i < tope) this._nuevo(f, cam);
      if (hay > tope + 3 && this.fig._F) { const i = this.l.findIndex((p) => p.est === 'camina' && !p.fijo && Math.hypot(p.x - f.x, p.z - f.z) > 45 && !this.fig.seVe(p)); if (i >= 0) this.l.splice(i, 1); } }   // al caer la noche o la lluvia se van retirando, fuera de la vista
    const moja = this.lluvia > .12;
    for (let i = this.l.length; i--;) {
      const p = this.l[i], d = Math.hypot(p.x - f.x, p.z - f.z), yo = p.est === 'jugador'; if (d > 135 && !p.fijo) { this.l.splice(i, 1); continue; }
      if (p.sinPar > 0) p.sinPar -= dt;
      if (p.emp > 0) this._empujado(p, dt); else if (p.est === 'camina' && p.ronda) this._pasear(p, dt); else if (p.est === 'camina' && p.e) this._camina(p, dt, autos); else if (p.est === 'huye') this._huye(p, dt); else if (p.est === 'cae') this._cae(p, dt);
      else if (p.est === 'saluda') { p.v *= 1 - Math.min(1, 6 * dt); p.t -= dt; if (!p.banca) p.rumbo += norm(p.mira - p.rumbo) * Math.min(1, dt * 6); if (p.t <= 0) p.est = p.antes; }
      else if (p.est === 'charla' || p.est === 'platica') { p.v *= 1 - Math.min(1, 6 * dt); if (!p.banca) p.rumbo += norm(p.mira - p.rumbo) * Math.min(1, dt * 6); if (p.est === 'platica') { p.t -= dt; if (p.t <= 0 || !p.par || p.par.par !== p) { p.est = 'camina'; p.par = null; p.sinPar = 45; } } }
      else if (p.est === 'va') { const dx = p.tx - p.x, dz = p.tz - p.z, D = Math.hypot(dx, dz); p.v += (1.5 - p.v) * Math.min(1, dt * 5); if (D < .25) { if (p.alLlegar) p.alLlegar(p); } else { p.rumbo += norm(Math.atan2(dx, -dz) - p.rumbo) * Math.min(1, dt * 8); p.x += dx / D * Math.min(D, p.v * dt); p.z += dz / D * Math.min(D, p.v * dt); } }
      else if (!yo) p.v *= 1 - Math.min(1, 5 * dt);
      if (p.py !== undefined) p.y += (p.py - p.y) * Math.min(1, dt * 8); else if (!p.enTrole) p.y += (this.S.en(p.x, p.z, p.y + .4).y - p.y) * Math.min(1, dt * 14);
      if (!yo) {
        andares(p, dt); p.sienta += ((p.banca ? 1 : 0) - p.sienta) * Math.min(1, dt * 5); p.abre = moja && !!p.paraguas && (p.est === 'camina' || p.est === 'quieto' || p.est === 'saluda'); const b = p.abre ? 1 : p.est === 'saluda' && p.t < 2.2 ? 2 : 0; p.brazo += (b - p.brazo) * Math.min(1, dt * 6); this._gestos(p, dt);
        const mira = d < 7 && (p.est === 'camina' || p.est === 'vende' || p.est === 'espera' || p.est === 'sentado') ? Math.max(-1, Math.min(1, norm(Math.atan2(f.x - p.x, -(f.z - p.z)) - p.rumbo))) : 0; p.cabeza += ((Math.abs(mira) < .99 ? mira * .75 : 0) - p.cabeza) * Math.min(1, dt * 3);   // miran a quien pasa cerca
      }
      if (p.est !== 'cae' && !p.enTrole && p.py === undefined) for (const v of autos) {
        const rx = p.x - v.x, rz = p.z - v.z; if (rx * rx + rz * rz > 60 || Math.abs(p.y - v.y) > 1.6) continue; const s = Math.sin(v.rumbo), co = Math.cos(v.rumbo), a = rx * s - rz * co, l = rx * co + rz * s; if (Math.abs(a) >= v.M.largo / 2 + .2 || Math.abs(l) >= v.r + .2) continue;
        if (v.vel > 2.5) { if (yo) { alAtropellar(p, v); continue; } p.est = 'cae'; p.t = 0; p.vx = v.vx * .8; p.vz = v.vz * .8; p.rumbo = v.rumbo + Math.PI; alAtropellar(p, v); } else if (!yo) { const g = Math.sign(l) || 1; p.x += co * g * .05; p.z += s * g * .05; }
      }
    }
    this._capsulas();
  }
  /** Lo que hace con las manos: mira el telefono a ratos, gesticula al hablar y se descoyunta al caer. */
  _gestos(p, dt) {
    if (p.tu === undefined) { p.usa = p.k !== 6 && Math.random() < .34; p.tu = Math.random() * 14; p.mirando = p.usa && Math.random() < .5; }
    if (p.usa && (p.tu -= dt) < 0) { p.mirando = !p.mirando; p.tu = p.mirando ? 7 + Math.random() * 12 : 10 + Math.random() * 22; }
    const habla = p.est === 'charla' || p.est === 'platica', tel = !habla && p.mirando && !p.abre && !(p.brazo > .1) && !(p.emp > 0) && (p.est === 'camina' || p.est === 'espera' || p.est === 'quieto'), k = Math.min(1, dt * 5);
    p.tel = (p.tel || 0) + ((tel ? 1 : 0) - (p.tel || 0)) * k; p.con = (p.con || 0) + ((habla ? 1 : 0) - (p.con || 0)) * k; p.gesto = p.con > .02 ? 1.001 + p.con * .999 : p.tel > .02 ? p.tel : 0; p.suelto = (p.suelto || 0) + ((p.est === 'cae' && p.t < 9 ? 1 : 0) - (p.suelto || 0)) * Math.min(1, dt * 7);
  }
  /** Tras un empujon: resbala, pierde el paso y se aparta de las paredes. */
  _empujado(p, dt) {
    p.emp -= dt; p.x += p.pvx * dt; p.z += p.pvz * dt; const k = Math.exp(-dt * 6.5); p.pvx *= k; p.pvz *= k; p.v *= Math.exp(-dt * 5);
    const h = this.S.chocaMuros(p.x, p.z, .32, p.y + .3); if (h) { p.x += h.nx * h.prof; p.z += h.nz * h.prof; p.pvx *= .2; p.pvz *= .2; }
  }
  /** Nadie atraviesa a nadie: capsulas de 34 cm. El jugador empuja; quien esta sentado, conversa o atiende un puesto no se mueve. */
  _capsulas() {
    const L = this.l.filter((p) => !p.oculto && !p.enTrole && p.est !== 'cae' && p.py === undefined && !p.banca), R = .68, libre = (p) => !p.fijo && (p.est === 'camina' || p.est === 'huye' || p.est === 'quieto');
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
      const a = L[i], b = L[j], dx = b.x - a.x, dz = b.z - a.z; if (dx > R || dx < -R || dz > R || dz < -R || Math.abs(a.y - b.y) > 1.65) continue; const d = Math.hypot(dx, dz); if (d >= R) continue;
      const nx = d > 1e-4 ? dx / d : Math.cos(i * 1.7), nz = d > 1e-4 ? dz / d : Math.sin(i * 1.7), ja = a.est === 'jugador', jb = b.est === 'jugador';
      if (ja || jb) {   // al jugador ya lo aparta personaje.js
        const y = ja ? a : b, p = ja ? b : a, s = ja ? 1 : -1; if (!libre(p) || p.emp > 0 || !(y.v > .5)) continue; const f = Math.min(3.8, Math.max(.8, y.v * .65)); p.pvx = nx * s * f; p.pvz = nz * s * f; p.emp = .5 + Math.min(.6, y.v * .1); if (p.lat !== undefined) p.lat = Math.max(.35, Math.min(1.85, p.lat + (Math.random() < .5 ? -.35 : .35))); continue;
      }
      const la = libre(a), lb = libre(b), m = R - d; if (!la && !lb) continue; const w = la && lb ? .5 : la ? 1 : 0; a.x -= nx * m * w; a.z -= nz * m * w; b.x += nx * m * (1 - w); b.z += nz * m * (1 - w);
    }
  }
  /** Pone en pantalla a quien se ve desde la camara; aparte del movimiento, para que tambien valga con el mundo quieto del modo foto. */
  dibujar(C) {
    const F = this.fig, { x, z } = C.position; F.empieza(C);
    for (const p of this.l) if (!p.oculto && !p.pegado && !p.sinFigura && F.seVe(p)) F.pon(p, p.est === 'jugador' || Math.hypot(p.x - x, p.z - z) < 20);
    F.termina();
  }
}
