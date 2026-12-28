// Igual que fluidez.js, pero en marcha y con la logica aparte del dibujo; sirve tambien pegado en la consola de una version compilada. await ritmo()
// Para comparar dos versiones: A-B-B-A en la misma pestaña. Las cifras de momentos distintos no se pueden comparar.
window.ritmo = async (n = 60) => {
  const espera = (ms) => new Promise((r) => setTimeout(r, ms)), g = J.R.getContext(), px = new Uint8Array(4), sal = { calidad: J.ui.opciones.calidad }; J.guardar = J.exp.guardar = () => {}; const b = [...document.querySelectorAll('button')].find((q) => q.textContent.trim() === 'Jugar'); if (b && J.estadoJuego === 'inicio') b.click(); if (J.son.vivo) J.son.vivo.muted = true;
  J.R.setAnimationLoop(null); Object.assign(J, { sinPolicia: true, sinEscala: true, horaFija: true, estadoJuego: 'juego', simula: { x: 0, y: 0 } }); J.cielo.hora = 10; J.clima.modo = 'despejado'; J.R.setPixelRatio(1); J.R.setSize(1024, 768, false);
  for (const [k, x, z, r] of [['centro', -1500, 2075, 0], ['carolina', 1300, -1500, 0], ['agosto', 400, -1000, 0]]) {
    J.reaparecer(x, z); for (let i = 0; i < 700; i++) { J.tic(1 / 30, false); if (i > 60 && J.ciudad.listo(J.foco().x, J.foco().z, 600) && !J.ciudad.pendientes) break; if (i % 6 === 5) await espera(8); } for (let i = 0; i < 120; i++) J.tic(1 / 30, false);
    const t = [], c = []; for (let i = 0; i < n + 8; i++) { J.simula = { x: 0, y: i % 50 < 40 ? .4 : 0 }; J.cam.r = r + i * .02; const a = performance.now(); J.tic(1 / 60, false); const m = performance.now(); J.pinta(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); if (i > 7) { t.push(performance.now() - a); c.push(m - a); } if (i % 20 === 19) await espera(0); }
    J.simula = { x: 0, y: 0 }; t.sort((p, q) => p - q); c.sort((p, q) => p - q); sal[k] = { cuadro: +t[n >> 1].toFixed(1), peor10: +t[Math.floor(n * .9)].toFixed(1), logica: +c[n >> 1].toFixed(1), logica10: +c[Math.floor(n * .9)].toFixed(1), triangulos: J.R.info.render.triangles };
  } return JSON.stringify(sal);
};
