// Sirve la version compilada (dist/) solo en este equipo y abre el navegador. Uso: node jugar.mjs [puerto] [--no-abrir]
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url';

const aqui = path.dirname(fileURLToPath(import.meta.url)), raiz = [path.join(aqui, 'dist'), aqui].find((d) => fs.existsSync(path.join(d, 'index.html')) && fs.existsSync(path.join(d, 'assets')));
if (!raiz) { console.error('No encuentro la carpeta "dist". Compila el juego con:  npm run build'); process.exit(1); }
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.glb': 'model/gltf-binary', '.bin': 'application/octet-stream', '.woff2': 'font/woff2', '.ico': 'image/x-icon' };
const servidor = http.createServer((q, r) => {
  let p; try { p = path.normalize(path.join(raiz, decodeURIComponent(new URL(q.url, 'http://x').pathname))); } catch { r.writeHead(400).end(); return; }
  if (p !== raiz && !p.startsWith(raiz + path.sep)) { r.writeHead(403).end(); return; }
  fs.stat(p, (e, s) => {
    if (!e && s.isDirectory()) { p = path.join(p, 'index.html'); try { s = fs.statSync(p); } catch { s = null; } }
    if (e || !s) { r.writeHead(404).end('No existe'); return; }
    r.writeHead(200, { 'Content-Type': MIME[path.extname(p).toLowerCase()] || 'application/octet-stream', 'Content-Length': s.size, 'Cache-Control': 'no-cache' }); if (q.method === 'HEAD') r.end(); else fs.createReadStream(p).on('error', () => r.destroy()).pipe(r);
  });
});
const pedido = Number(process.argv[2]) || 5190; let puerto = pedido;
servidor.on('error', (e) => { if (e.code === 'EADDRINUSE' && puerto < pedido + 20) servidor.listen(++puerto, '127.0.0.1'); else { console.error('No se pudo iniciar:', e.message); process.exit(1); } });
servidor.on('listening', () => {
  const url = `http://localhost:${puerto}/`; console.log(`\n  Quito: mundo abierto\n  ${url}\n\n  Deja esta ventana abierta mientras juegas. Para salir, cierrala.\n`);
  if (!process.argv.includes('--no-abrir')) { const [c, a] = process.platform === 'win32' ? ['cmd', ['/c', 'start', '', url]] : process.platform === 'darwin' ? ['open', [url]] : ['xdg-open', [url]]; spawn(c, a, { stdio: 'ignore', detached: true }).on('error', () => {}).unref(); }
});
servidor.listen(puerto, '127.0.0.1');
