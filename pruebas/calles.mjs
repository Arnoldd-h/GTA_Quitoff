// Revisa que ninguna calle este tapada por un edificio o por mobiliario solido. Uso: node pruebas/calles.mjs [-v]
import fs from 'node:fs'; const B = new URL('../public/', import.meta.url);
globalThis.fetch = async (r) => { const u = new URL(r, B); if (!fs.existsSync(u)) return { ok: false, headers: new Map() }; const b = fs.readFileSync(u); return { ok: true, headers: new Map([['content-type', '']]), arrayBuffer: async () => b.buffer.slice(b.byteOffset, b.byteOffset + b.length), json: async () => JSON.parse(b) }; };
const { Suelo, binario, json } = await import('../src/mundo/datos.js'); const { Grafo } = await import('../src/juego/grafo.js');
const S = await new Suelo().cargar(), tr = await json('ciudad/trafico.json'), G = new Grafo(tr); let ne = 0; const obst = new Map();
for (let i = -13; i <= 11; i++) for (let j = -15; j <= 14; j++) {
  const e = await binario(`ciudad/t/e_${i}_${j}.bin`); if (e) { S.ponEdificios(i, j, e.cp, e.cn, e.cy); ne += e.cn.length; }
}
const mapa = await json('ciudad/mapa.json'), inf = await json('modelos/hitos/hitos_info.json'); for (const h of mapa.hitos) { const q = inf[h.k]; if (!q) continue; const y = S.relieve(h.x, h.z); for (const p of q.colision) S._ponPoligono(new Float32Array(p.map((c, i) => c + (i % 2 ? h.z : h.x))), y - 8, y + q.alto, 'h_' + h.k, []); }
const malas = new Map(), o = {}; let pts = 0, tap = 0;
for (const a of G.A) { const dirs = a.ow ? [1] : [1, -1]; for (let s = 1; s < a.len; s += 1.5) { let todo = true, alg = 0, n = 0; for (const d of dirs) for (let k = 0; k < a.car; k++) { G.punto(a, s, d, G.carril(a, k), o); n++; pts++; const h = S.chocaMuros(o.x, o.z, .9, o.y + .35); if (h) { alg++; tap++; } else todo = false; } if (!alg) continue; G.punto(a, s, 1, 0, o); const c = S.chocaMuros(o.x, o.z, .9, o.y + .35); const m = malas.get(a.id) || { n: a.nombre || '(sin nombre)', c: a.c, id: a.id, tot: 0, parc: 0, x: Math.round(o.x), z: Math.round(o.z), w: a.w }; if (todo && c) m.tot++; else m.parc++; malas.set(a.id, m); } }
const L = [...malas.values()], T = L.filter((m) => m.tot).sort((a, b) => b.tot - a.tot); console.log(`${ne} edificios, ${G.A.length} tramos, ${pts} puntos de carril: ${tap} tocan un muro. Tramos cerrados: ${T.length}; con un carril estrecho: ${L.length - T.length}`);
const cl = {}; for (const m of T) cl[m.c] = (cl[m.c] || 0) + 1; console.log(JSON.stringify(cl)); for (const m of T.slice(0, process.argv[2] === '-v' ? 400 : 45)) console.log(`${m.tot * 1.5} m`, m.n, m.c, `[${m.x},${m.z}] ancho ${m.w} id ${m.id}`);
process.exit(T.length ? 1 : 0);
