import { defineConfig } from 'vite';
// base relativa para poder abrir la version compilada desde cualquier carpeta servida
export default defineConfig({ base: './', server: { port: 5180, strictPort: true, watch: { ignored: ['**/datos/**', '**/blender/**', '**/pipeline/**', '**/public/assets/**'] } }, preview: { port: 5181 }, build: { chunkSizeWarningLimit: 1500, target: 'es2022' } });
