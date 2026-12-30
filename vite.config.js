import { defineConfig } from 'vite';
import { existsSync } from 'node:fs';
const cotopaxi = ['dem.png','tex.jpg'].every(f =>
  existsSync(new URL('./public/assets/terrain/cotopaxi_' + f, import.meta.url)));
// base relativa para poder abrir la version compilada desde cualquier carpeta servida
export default defineConfig({ define: { __COTOPAXI__: JSON.stringify(cotopaxi) }, base: './', server: { port: 5180, strictPort: true, watch: { ignored: ['**/datos/**', '**/blender/**', '**/pipeline/**', '**/public/assets/**'] } }, preview: { port: 5181 }, build: { chunkSizeWarningLimit: 1500, target: 'es2022' } });
