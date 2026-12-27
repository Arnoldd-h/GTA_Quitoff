// Mide cuanto tarda un cuadro entero (logica, dibujo y grafica) en tres lugares fijos. Con el juego en la pantalla de inicio, en la consola:
//   await import('/pruebas/fluidez.js'); await fluidez()
// Para comparar dos versiones: una sola pagina abierta a la vez y en orden A-B-B-A; las cifras de momentos distintos no se pueden comparar.
const LUGARES = { centro: [-1500, 2075], carolina: [1300, -1500], agosto: [400, -1000] }, espera = (ms) => new Promise((r) => setTimeout(r, ms));
window.fluidez = async (n = 60) => {
  const g = J.R.getContext(), px = new Uint8Array(4), sal = {}; J.guardar = J.exp.guardar = () => {}; const b = [...document.querySelectorAll('button')].find((q) => q.textContent.trim() === 'Jugar'); if (b && J.estadoJuego === 'inicio') b.click();
  J.R.setAnimationLoop(null); Object.assign(J, { sinPolicia: true, sinEscala: true, horaFija: true, estadoJuego: 'juego', simula: { x: 0, y: 0 } }); J.cielo.hora = 10; J.clima.modo = 'despejado'; J.R.setPixelRatio(1); J.R.setSize(1024, 768, false);
  for (const k in LUGARES) {
    J.reaparecer(...LUGARES[k]); for (let i = 0; i < 700; i++) { J.tic(1 / 30, false); if (i > 60 && J.ciudad.listo(J.foco().x, J.foco().z, 600) && !J.ciudad.pendientes) break; if (i % 6 === 5) await espera(8); } for (let i = 0; i < 120; i++) J.tic(1 / 30, false);
    const t = []; for (let i = 0; i < n + 8; i++) { const a = performance.now(); J.cam.r += .004; J.tic(1 / 60, true); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); if (i > 7) t.push(performance.now() - a); if (i % 20 === 19) await espera(0); }
    t.sort((x, y) => x - y); sal[k] = { mediana: +t[n >> 1].toFixed(1), peor10: +t[Math.floor(n * .9)].toFixed(1), triangulos: J.R.info.render.triangles, ordenes: J.R.info.render.calls };
  } return sal;
};
