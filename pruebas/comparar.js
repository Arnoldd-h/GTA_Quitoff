// Repite las vistas del juego que salen en docs/index.html (solo desarrollo).
// Con "npm run dev" y el juego en la pantalla de inicio, en la consola del navegador:
//   await import('/pruebas/comparar.js');
//   await comparar('basilica');              una vista, o varias: comparar('basilica', 'catedral')
//   await comparar();                        todas
// Descarga cada vista en sus dos tamaños, con el nombre que usa la página. Se copian a docs/pagina/juego/.
// Los puntos de cámara están en docs/pagina/camaras.json. Al terminar, recarga la página para volver a jugar.
const RAD = Math.PI / 180, espera = (ms) => new Promise((r) => setTimeout(r, ms));
let camaras = null, zona = '';

function prepara() {
  const jugar = [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Jugar');
  if (jugar && J.estadoJuego === 'inicio') jugar.click();
  Object.assign(J, { estadoJuego: 'juego', simula: { x: 0, y: 0 }, guardar() {}, sinPolicia: true, sinEscala: true, escala: 1, horaFija: true });
  J.clima.modo = 'despejado';
  J.exp.guardar = () => {};
  Object.assign(J.cielo, { lluvia: 0, nubes: .28, niebla: 0, granizo: 0 });
  J.R.setAnimationLoop(null);
}

// Carga con todo el detalle la zona que sale en la foto
async function carga(x, z, radio) {
  J.flota.l = J.flota.l.filter((v) => !v.quieto);
  if (zona === `${x},${z},${radio}`) return;
  J.reaparecer(x, z);
  const f = J.foco();
  for (let i = 0; i < 900; i++) {
    J.tic(1 / 30, false);
    if (J.ciudad.listo(f.x, f.z, radio) && !J.ciudad.pendientes) break;
    await espera(8);
  }
  for (let i = 0; i < 40; i++) J.tic(1 / 30, false);
  zona = `${x},${z},${radio}`;
}

// Un trole parado en el andén, para repetir la foto de la parada
function ponTrole(x, z, rumbo) {
  const v = new J.auto.constructor('trole', J.flota.m.trole, 0xffffff), s = Math.sin(rumbo * RAD), c = -Math.cos(rumbo * RAD), b = 4;
  const y1 = J.suelo.en(x + s * b, z + c * b, 99).y, y2 = J.suelo.en(x - s * b, z - c * b, 99).y;
  Object.assign(v, { x, z, y: (y1 + y2) / 2, rumbo: rumbo * RAD, cab: Math.atan2(y1 - y2, 2 * b), quieto: true });
  J.flota.l.push(v);
}

// Pone la cámara donde estaba quien tomó la foto y pinta un cuadro
async function pinta(c, ancho) {
  const C = J.C, f = c.foco || [c.x, c.z, 350], alto = Math.round(ancho / c.proporcion);
  J.trafico.densidad = J.gente.densidad = c.vida || 0;
  J.cielo.hora = c.hora;
  await carga(...f);
  if (c.trole) ponTrole(...c.trole);
  if (c.vida) for (let i = 0; i < 150; i++) J.tic(1 / 30, false);
  J.cielo.hora = c.hora;
  J.R.setPixelRatio(1);
  J.R.setSize(ancho, alto, false);
  Object.assign(C, { aspect: ancho / alto, fov: c.fov, near: c.near || .25 });
  if (c.cy) C.setViewOffset(ancho, alto, 0, -c.cy * alto, ancho, alto); else C.clearViewOffset();
  C.position.set(c.x, c.y ?? J.suelo.relieve(c.x, c.z) + (c.h ?? 1.6), c.z);
  C.rotation.set(c.p * RAD, -c.r * RAD, (c.a || 0) * RAD);
  C.updateProjectionMatrix();
  C.updateMatrixWorld(true);
  J.hitos.actualizar(C.position); J.obj.recorta(C); J.ciudad._lejanas(C); J.gente.dibujar(C);
  if (c.alto) for (const h of J.hitos.l) if (h.b) { h.a.visible = true; h.b.visible = false; }
  J.flota.dibujar(C.position, J.auto, 0);
  J.auto.g.visible = false;
  J.cielo.actualizar(J.foco(), C, C.position.clone().set(0, 0, 0), 0);
  J.pinta();
  return J.R.domElement;
}

export async function vista(clave) {
  camaras ??= await (await fetch('/docs/pagina/camaras.json')).json();
  const c = camaras[clave], anchos = c.proporcion >= 1 ? [1600, 800] : [1200, 640], salida = [];
  const lienzo = await pinta(c, anchos[0] * 1.5), copia = document.createElement('canvas'), g = copia.getContext('2d');
  for (const w of anchos) {
    copia.width = w;
    copia.height = Math.round(w / c.proporcion);
    g.imageSmoothingQuality = 'high';
    J.pinta();
    g.drawImage(lienzo, 0, 0, copia.width, copia.height);
    salida.push([`${clave}-${w}.webp`, await new Promise((r) => copia.toBlob(r, 'image/webp', .78))]);
  }
  return salida;
}

export async function comparar(...claves) {
  prepara();
  camaras ??= await (await fetch('/docs/pagina/camaras.json')).json();
  if (!claves.length) claves = Object.keys(camaras).filter((k) => k !== '_ayuda');
  for (const k of claves) {
    for (const [nombre, archivo] of await vista(k)) {
      const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(archivo), download: nombre });
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      await espera(300);   // el navegador descarta descargas demasiado seguidas
    }
  }
  return `${claves.length} vistas listas`;
}
window.comparar = comparar;
