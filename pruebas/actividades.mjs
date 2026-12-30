// Comprueba los lugares contra las mallas y el grafo reales. No necesita navegador.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import * as THREE from 'three';
import { binario, json, Suelo } from '../src/mundo/datos.js';
import { Calle } from '../src/mundo/ronda.js';
import { Grafo } from '../src/juego/grafo.js';
import { Misiones } from '../src/juego/misiones.js';
import { PREMIO_SELLOS, COSTO_TALLER } from '../src/juego/actividades.js';
const base = new URL('../public/', import.meta.url);
globalThis.fetch = async r => new Response(await fs.readFile(new URL(r, base)));
const suelo = await new Suelo().cargar();
suelo.calle = new Calle(await json('ronda/indice.json'));
const grafo = new Grafo(await json('ciudad/trafico.json'));
const mapa = await json('ciudad/mapa.json'), inf = await json('modelos/hitos/hitos_info.json');
for (const h of mapa.hitos) {
  const q=inf[h.k];
  if (!q) continue;
  const y=suelo.relieve(h.x,h.z);
  for (const p of q.colision) suelo._ponPoligono(new Float32Array(p.map((v,i)=>v+(i%2?h.z:h.x))),y-8,y+q.alto,'h_'+h.k,[]);
}
const nada = () => {};
const J = { escena:new THREE.Scene(), mapa, grafo, suelo, vida2:{}, charlas:{}, gente:{l:[],quitar(p){this.l.splice(this.l.indexOf(p),1);},crear(x,y,z) {
  const p={x,y,z}; this.l.push(p); return p;
}}, trafico:{autos:[]}, ui:{mensaje:nada,titular:nada,irA:nada,ruta:nada}, son:{ui:nada,puerta:nada,sirena:nada},
  paseos:{deja:nada}, estados:{poner:nada}, cielo:{hora:11}, vida:72, dinero:0, guardar(){this.ultimo=M.guardar();}, foco(){return this.auto || this.pie;} };
const M=J.mis=new Misiones(J);
M.mercado.actualizar=nada;
const cargados=new Set();
for (const l of M.locales) {
  for(const d of [-7,7]) for(const b of [-7,7]) {
    const x=Math.floor((l.x+d)/256), z=Math.floor((l.z+b)/256);
    const k=x+'_'+z;
    if (cargados.has(k)) continue;
    cargados.add(k);
    const e=await binario('ciudad/t/e_'+k+'.bin');
    suelo.ponEdificios(x,z,e.cp,e.cn,e.cy);
    suelo.ponClases(x,z,(await binario('ciudad/t/s_'+k+'.bin')).cl);
  }
  // Un jugador puede entrar caminando hasta el mostrador y el puesto queda fuera de los carriles.
  for (let d=0;d<=(l.s?1.5:5);d+=.25) {
    const x=l.x+Math.sin(l.giro)*d, z=l.z+Math.cos(l.giro)*d;
    assert.ok(!suelo.chocaMuros(x,z,.35,suelo.relieve(x,z)+.45),l.nombre+' acceso a '+d+' m');
  }
  const t=l.s?1.61:1.75;
  assert.ok(!suelo.chocaMuros(l.x-t*Math.sin(l.giro),l.z-t*Math.cos(l.giro),.26,suelo.relieve(l.x,l.z)+.45),l.nombre+' sin sitio para atender');
  const p=grafo.proyecta(l.x,l.z,260);
  assert.ok(Math.hypot(l.x-p.x,l.z-p.z)>p.a.w/2+3,l.nombre+' en la calzada');
}
const tarea=id=>M.lista.find(q=>q.id===id);
for(const m of M.lista.filter(m=>m.ritmo)) {
  let p=m, total=0;
  for(const q of m.pasos) {
    const r=grafo.ruta(p.x,p.z,q.x,q.z);
    assert.ok(r && r.pts.length>=4 && Number.isFinite(r.len),m.titulo+' sin ruta a '+q.n);
    total+=r.len;
    p=q;
  }
  console.log(m.titulo,Math.round(total),'m');
}

const coloca=(p,tipo=null)=>{
  const a={x:p.x,z:p.z,y:p.y??suelo.en(p.x,p.z,suelo.relieve(p.x,p.z)+3).y,vel:0,danio:0,F:{},tipo};
  J.auto=tipo?a:null; J.pie=tipo?null:a;
};
const haz=()=>{const a=M.accion(J.foco()); assert.ok(a?.hacer,M.objetivo()?.n);a.hacer();};
const paso=(tipo=null)=>{coloca(M.objetivo(),tipo);haz();};
const ronda=tarea('ronda');
coloca(ronda);
assert.ok(M.empezar(tarea('taxi')) && !M.act);
assert.ok(M.empezar(tarea('reparto')) && !M.act);
assert.equal(M.empezar(ronda),null);
assert.ok(M.empezar(tarea('norte')));
coloca(M.objetivo(),'sedan');
assert.ok(!M.accion(J.auto)?.hacer);
coloca(M.objetivo());
J.pie.y+=5;
assert.ok(!M.accion(J.pie));
paso();
assert.equal(J.ultimo.activa.i,1);
M.fin(false);
assert.equal(J.dinero,0);
M.cargar({activa:{id:'ronda',i:44},hechas:['desconocida'],sellos:['fantasma']});
assert.ok(!M.act && !M.hechas.size && !M.sellos.size);
M.cargar({activa:{id:'ronda',i:1}});
paso();
coloca(M.objetivo());
M.actualizar(.1);
assert.equal(M.act.i,3);
paso();
M.fin(true);
assert.equal(J.dinero,120);
assert.ok(M.disponible(tarea('taxi')));
for (const l of M.locales) {coloca(l);haz();}
const restante=120+PREMIO_SELLOS-M.locales.reduce((s,l)=>s+l.precio,0);
assert.equal(J.dinero,restante);
assert.equal(M.sellos.size,8);
haz();
assert.equal(J.dinero,restante-M.locales.at(-1).precio);
J.dinero=0;
haz();
assert.equal(J.dinero,0);
coloca(M.talleres[0],'sedan');
J.auto.danio=75;
haz();
assert.equal(J.auto.danio,75);
J.dinero=100;
M.actualizar(.1);
assert.equal(J.dinero,100);
haz();
assert.equal(J.auto.danio,0);
assert.equal(J.dinero,100-COSTO_TALLER);
const baseTaxi=J.dinero;
assert.equal(M.empezar(tarea('taxi')),null);
coloca(M.objetivo(),'sedan');
assert.ok(!M.accion(J.auto).hacer);
coloca(M.objetivo(),'taxi');
J.auto.vel=12;
assert.ok(!M.accion(J.auto).hacer);
paso('taxi');
assert.equal(J.gente.l.length,0);
paso('taxi');
assert.equal(J.dinero,baseTaxi+45);
const foto=structuredClone(J.ultimo);
M.fin(false);
M.cargar(foto);
assert.equal(M.act.i,2);
assert.equal(M.act.t,foto.activa.t);
for(let i=0;i<4;i++) paso('taxi');
assert.equal(J.dinero,baseTaxi+135);
assert.equal(J.gente.l.filter(p=>p.fijo).length,0);
assert.ok(J.gente.l.some(p=>p.est==='camina'));
assert.equal(M.empezar(tarea('reparto')),null);
paso('moto');
M.actualizar(M.act.t+1);
assert.ok(!M.act && !M.hechas.has('reparto'));
assert.equal(J.dinero,baseTaxi+135);
assert.equal(M.empezar(tarea('reparto')),null);
for(let i=0;i<3;i++) paso('moto');
assert.equal(J.dinero,baseTaxi+315);
M.cargar({activa:{id:'taxi',i:3,t:-100},hechas:['ronda']});
assert.ok(!M.act);
const previo=J.dinero;
coloca(tarea('encomienda'),'sedan');
assert.equal(M.empezar(tarea('encomienda')),null);
J.auto.danio=46;
M.actualizar(.1);
assert.ok(!M.act && !M.hechas.has('encomienda') && J.dinero===previo);
for (const id of ['encomienda','carolina','norte','patrimonio']) {
  const m=tarea(id), dinero=J.dinero;
  coloca(m,'sedan');
  assert.equal(M.empezar(m),null);
  for (const o of m.pasos) {
    assert.equal(M.objetivo(),o);
    coloca(o,o.pie?null:'sedan');
    if(o.accion) haz(); else M.actualizar(.1);
  }
  assert.ok(!M.act && M.hechas.has(id));
  assert.equal(J.dinero,dinero+m.pago);
}
const fuga=tarea('tunel');
coloca(fuga,'sedan');
assert.equal(M.empezar(fuga),null);
assert.equal(M.nivel,2);
M.fin(false);
assert.equal(M.nivel,0);
const antes=J.dinero;
M.empezar(fuga);
M.limpia();
M.actualizar(.1);
assert.equal(J.dinero,antes+fuga.pago);
assert.equal(J.ultimo.activa,null);
console.log('Accesos, pagos, guardado, caducidad, sellos, taller y ocho actividades correctos.');
