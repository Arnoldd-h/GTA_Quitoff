// La espera de carga tiene que terminar con cualquier distancia de dibujado y en cualquier punto de la ciudad. Uso: node pruebas/carga.mjs
const { Ciudad } = await import('../src/mundo/ciudad.js'); let fallos = 0; const ok = (n, c, d = '') => { console.log(c ? '  bien ' : '  FALLA', n, d); if (!c) fallos++; };
const P = Ciudad.prototype, TAM = 256, clave = (i, j) => i + ',' + j;
/** Ciudad de mentira con todo lo que el juego pide a esa distancia ya montado. */
function llena(x, z, radio) { const c = Object.assign(Object.create(P), { radio, t: new Map() }); for (let i = -13; i <= 11; i++) for (let j = -15; j <= 14; j++) if (c.dist(i, j, x, z) <= radio) c.t.set(clave(i, j), { ix: i, iz: j, lista: true }); return c; }
let colgados = 0, prontos = 0, n = 0, donde = '';
for (const radio of [400, 450, 700, 1500]) for (const r of [150, 300]) for (let x = -3300; x <= 3000; x += 37) for (let z = -3800; z <= 3800; z += 41) {
  n++; const c = llena(x, z, radio); if (!c.listo(x, z, r)) { colgados++; donde = donde || `${x},${z} a ${radio} m`; }
  const k = clave(Math.floor(x / TAM), Math.floor(z / TAM)); if (c.t.has(k)) { c.t.get(k).lista = false; if (c.listo(x, z, r)) prontos++; }
}
ok('termina de cargar en todas partes', colgados === 0, `${n} casos${colgados ? `, ${colgados} se quedan esperando; el primero en ${donde}` : ''}`); ok('no se adelanta si falta la tesela donde estas', prontos === 0, prontos || '');
console.log(fallos ? `\n${fallos} FALLOS` : '\nTodo bien'); process.exit(fallos ? 1 : 0);
