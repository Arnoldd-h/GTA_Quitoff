// Quita de los .blend la carpeta personal del equipo que Blender guarda por dentro. Uso: node blender/scripts/limpiar_rutas.mjs archivo.blend ...
// La ruta esta en un campo de texto de largo fijo: se pone "//" y se rellena con ceros, sin mover nada mas.
import fs from 'node:fs'; import zlib from 'node:zlib';
const MAGIA = Buffer.from([0x28, 0xB5, 0x2F, 0xFD]);
function abre(b) { if (!b.subarray(0, 4).equals(MAGIA)) return b; const o = []; let i = 0; while (i < b.length && b.subarray(i, i + 4).equals(MAGIA)) { let j = b.indexOf(MAGIA, i + 4); for (;;) { const e = j < 0 ? b.length : j; try { o.push(zlib.zstdDecompressSync(b.subarray(i, e))); i = e; break; } catch (x) { if (j < 0) throw x; j = b.indexOf(MAGIA, j + 4); } } } return Buffer.concat(o); }
for (const f of process.argv.slice(2)) {
  const b = abre(fs.readFileSync(f)); if (b.subarray(0, 7).toString() !== 'BLENDER') { console.log(f, 'no es un .blend'); process.exitCode = 1; continue; }
  let n = 0; for (const p of ['C:\\Users\\', 'C:/Users/']) for (let i = b.indexOf(p); i >= 0; i = b.indexOf(p, i + 2)) { const fin = b.indexOf(0, i); b.fill(0, i, fin); b.write('//', i); n++; }
  if (n) fs.writeFileSync(f, zlib.zstdCompressSync(b, { params: { [zlib.constants.ZSTD_c_compressionLevel]: 15 } })); console.log(f, n, 'rutas quitadas', fs.statSync(f).size);
}
