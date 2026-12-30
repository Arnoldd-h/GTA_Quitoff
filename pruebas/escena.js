// Pone el juego en una escena fija para comparar capturas. En la consola: await import('/pruebas/escena.js'); await escena({ x: 400, z: -1000, h: 17.6 })
// h hora, pie a pie, r e i giro e inclinacion de la camara, des giro alrededor del auto, modo vista (0 a 5), clima, y fuerza = velocidad fingida en m/s para ver el desenfoque
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
window.escena = async (o = {}) => {
  for (let i = 0; i < 80 && !(window.J && J.estadoJuego && J.estadoJuego !== 'carga'); i++) await espera(400);
  J.guardar = J.exp.guardar = () => {}; J.R.setAnimationLoop(null); const b = [...document.querySelectorAll('button')].find((q) => q.textContent.trim() === 'Jugar'); if (b && J.estadoJuego === 'inicio') b.click(); if (document.exitPointerLock) document.exitPointerLock();
  J.son.volumen({ general: 0, efectos: 0, radio: 0 }); if (J.son.vivo) J.son.vivo.muted = true; document.getElementById('ui').style.opacity = o.ui ? 1 : 0;
  Object.assign(J, { sinPolicia: true, sinEscala: true, horaFija: true, estadoJuego: 'juego', simula: { x: 0, y: 0 } }); J.estados.poner('auto'); J.clima.modo = o.clima || 'despejado'; if (o.h !== undefined) J.cielo.hora = o.h; if (o.x !== undefined) J.reaparecer(o.x, o.z);
  if (o.pie !== undefined && !!o.pie !== (J.modo === 'pie')) { if (o.pie) { J.simula = { x: 0, y: 0, pul: new Set(['KeyF']) }; J.tic(1 / 30, false); J.simula = { x: 0, y: 0 }; } else J.reaparecer(); }
  for (let i = 0; i < 260; i++) { J.tic(1 / 30, false); if (i % 6 === 5) await espera(6); if (i > 90 && J.ciudad.listo(J.foco().x, J.foco().z, 600) && !J.ciudad.pendientes) break; }
  if (o.modo !== undefined) J.cam.pon(o.modo); for (const k of ['r', 'i', 'des']) if (o[k] !== undefined) J.cam[k] = o[k]; for (let i = 0; i < 40; i++) { J.cam.t = 1e3; J.tic(1 / 30, false); }
  J.cam.t = 1e3; if (o.fuerza && J.auto) { const v = J.auto; v.vx = Math.sin(v.rumbo) * o.fuerza; v.vz = -Math.cos(v.rumbo) * o.fuerza; } J.tic(1 / 60); const f = J.foco(); return `${J.modo} ${f.x | 0} ${f.z | 0} rumbo ${f.rumbo.toFixed(2)} ${J.ui.opciones.calidad}`;
};
/** Camara suelta en La Ronda: s metros por la calle, t hacia el norte, h sobre el suelo; mira al segundo punto. await vista([230,-2.4,1.65],[243,2.2,4.2],{ h: 10, fov: 62 }) */
window.vista = async (a, b, o = {}) => {
  const c = J.suelo.calle, pt = (s, t, h) => { const d = s + c.s0; let i = 0; while (i < c.eje.length - 2 && c.ac[i + 1] < d) i++; const [x0, z0] = c.eje[i], [x1, z1] = c.eje[i + 1], L = c.ac[i + 1] - c.ac[i], dx = (x1 - x0) / L, dz = (z1 - z0) / L, x = x0 + dx * (d - c.ac[i]) - dz * t, z = z0 + dz * (d - c.ac[i]) + dx * t; return [x, J.suelo.relieve(x, z) + h, z]; };
  const A = pt(...a), B = pt(...b), f0 = J.foco(); if (Math.hypot(f0.x - A[0], f0.z - A[2]) > 60 || o.h !== undefined || o.clima || !vista.ya) { await escena({ x: A[0], z: A[2], h: o.h ?? 10, clima: o.clima, pie: o.pie }); vista.ya = true; }
  for (let i = 0; i < 200 && J.ronda.T.some((t) => t.estado !== 2 && t.estado !== -1 && Math.hypot(t.x - A[0], t.z - A[2]) < t.radio + 90); i++) { J.C.position.set(...A); J.ronda.actualizar(J.C); await espera(100); }
  J.C.fov = o.fov || 62; J.C.updateProjectionMatrix(); J.C.position.set(...A); J.C.lookAt(...B); J.C.updateMatrixWorld(true); J.ronda._v.set(1e9, 0, 0); J.ronda.actualizar(J.C); J.gente.dibujar(J.C); J.obj.recorta(J.C); const f = J.foco(); J.cielo.actualizar({ x: A[0], y: A[1], z: A[2] }, J.C, { x: 0, y: 0, z: 0, set() { return this; }, length: () => 0 }, 0); J.pinta(); return `${J.ronda.T.filter((t) => t.cerca).map((t) => t.k)} ${J.R.info.render.calls} dibujos ${J.R.info.render.triangles} triangulos`;
};
/** Color medio que sale en pantalla mirando de frente un punto de la pared. lado: 1 norte, -1 sur. Para calibrar los colores con las fotos. */
window.colorPared = async (s, lado, h, o = {}) => {
  await vista([s, lado * (o.d ?? -.6), h], [s, lado * 3.6, h], { fov: 30, ...o }); const n = 40, c = document.createElement('canvas'), R = J.R.domElement; c.width = c.height = n; const x = c.getContext('2d', { willReadFrequently: true }); J.pinta(); x.drawImage(R, R.width / 2 - n / 2, R.height / 2 - n / 2, n, n, 0, 0, n, n); const d = x.getImageData(0, 0, n, n).data, m = [0, 0, 0]; for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 3; k++) m[k] += d[i + k]; return m.map((v) => Math.round(v / (n * n)));
};
/** Ajusta una pintura de La Ronda hasta que en pantalla se vea como en la foto. l: [[nombre, hex actual, s, lado, h, [r,g,b] de la foto]]; k: brillo del blanco en pantalla frente al de la foto. Devuelve los colores nuevos. */
window.calibra = async (l, vueltas = 4, blanco = null) => {
  const TT = J.ronda.T.filter((t) => t.casas), A = TT[0].casas.geometry.attributes.tin, lin = (v) => (v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4), srg = (v) => (v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055), M = J.ronda.medias, sal = {}; let k = blanco;
  for (const [n, hex, s, lado, h, foto, capa = 0] of l) {
    const med = M[capa].reduce((a, v) => a + lin(v / 255), 0) / 3, ent = [1, 3, 5].map((i) => lin(parseInt(hex.slice(i, i + 2), 16) / 255)), pone = (e) => e.map((v) => Math.round(srg(Math.min(1, v / med)) * 255)); let q = pone(ent), I = []; for (let i = 0; i < A.count; i++) if ((A.array[i * 4 + 3] & 63) === capa && q.every((v, j) => Math.abs(A.array[i * 4 + j] - v) < 3)) I.push(i); if (!I.length) { sal[n] = 'sin vertices ' + q; continue; }
    let e = [...ent], m; for (let v = 0; v <= vueltas; v++) { m = await colorPared(s, lado, h); if (n === 'cal' && k === null) { k = lin(m[1] / 255) / lin(foto[1] / 255); break; } if (v === vueltas) break; e = e.map((x, i) => Math.max(.004, x * (lin(foto[i] / 255) * k / Math.max(.002, lin(m[i] / 255))) ** .62)); { const t = Math.max(...e) / (.80 * Math.min(1, med / .82)); if (t > 1) e = e.map((x) => x / t); } q = pone(e); for (const i of I) for (let j = 0; j < 3; j++) A.array[i * 4 + j] = q[j]; A.needsUpdate = true; }
    sal[n] = { hex: '#' + e.map((v) => Math.round(srg(v) * 255).toString(16).padStart(2, '0')).join(''), pantalla: m, meta: foto.map((v) => Math.round(srg(Math.min(1, lin(v / 255) * (k ?? 1))) * 255)) };
  } return { k, sal };
};
/** Manda la imagen actual al receptor local de capturas (blender/trabajo/ronda/recibe.py), a w x h pixeles. */
window.captura = async (nombre, w = 1280, h = 800, dibuja = () => J.pinta()) => {
  const C = J.C, v = [innerWidth, innerHeight, C.aspect], R = J.R; R.setPixelRatio(1); R.setSize(w, h, false); J.post?.medir(w, h, 1); C.aspect = w / h; C.updateProjectionMatrix(); dibuja(); const b = await new Promise((r) => R.domElement.toBlob(r, 'image/jpeg', .93)); dispatchEvent(new Event('resize'));
  await fetch(`http://localhost:5199/${nombre}`, { method: 'POST', body: b, headers: { 'content-type': 'image/jpeg' } }); return `${nombre} ${(b.size / 1024) | 0} KB`;
};
/** Varias vistas seguidas: { nombre: [[s,t,h],[s,t,h],opciones] } */
window.vistas = async (V) => { const r = []; for (const k in V) { r.push(await vista(...V[k]) + ' ' + await captura(k)); } return r; };
