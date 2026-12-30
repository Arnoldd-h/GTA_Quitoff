// Secuencial para mantener bajo el consumo de memoria de las pruebas de ciudad.
import { readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const directorio = new URL('./',import.meta.url);
const lista = readdirSync(directorio).filter(f=>f.endsWith('.mjs') && f!=='todas.mjs');
const fallos = [];
for(const f of lista) {
  console.log('\n'+f);
  const r = spawnSync(process.execPath,[fileURLToPath(new URL(f,directorio))],{stdio:'inherit'});
  if(r.status !== 0) fallos.push(f);
}
console.log(lista.length+' comprobaciones, '+fallos.length+' fallos',...fallos);
if(fallos.length) process.exitCode=1;
