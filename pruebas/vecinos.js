// Sólo para pruebas de la compilación. Se utiliza después de vista() con la cámara en La Ronda.
window.posarVecinos = function(fase, distancia = 3.65) {
  const F = J.gente.fig, C = J.C, d = C.getWorldDirection(C.position.clone());
  d.y = 0; d.normalize();
  const r = Math.atan2(-d.x,d.z);
  F.empieza(C);
  for (let i=0;i<3;i++) {
    const x=C.position.x+d.x*distancia+d.z*(i-1)*1.12, z=C.position.z+d.z*distancia-d.x*(i-1)*1.12;
    F.pon({ x, z, y:J.suelo.relieve(x,z), k:10+i, fase:1+i, rumbo:r+(fase===1?.8:0),
      amp:fase===1?1:0, brazo:fase===2?2:0, cabeza:(i-1)*.18 },true);
  }
  F.termina();
  J.pinta();
};
window.medirVecinos = async function() {
  const gl = J.R.getContext(), datos=[];
  const sincronizar = () => gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
  for(const distancia of [3.65,17,36]) {
    posarVecinos(0,distancia);
    sincronizar();
    const actores=J.gente.fig.vecinos.grupos.map(g=>g.actores[0]);
    const nivel=actores[0].lod.findIndex(m=>m.visible);
    const triangulos=actores.reduce((s,a)=>s+a.lod[nivel].geometry.index.count/3,0);
    const t=performance.now();
    for(let i=0;i<8;i++) posarVecinos(i%2,distancia);
    sincronizar();
    datos.push({distancia,nivel,triangulos,msEscena:+((performance.now()-t)/8).toFixed(1)});
  }
  if(datos.map(d=>d.nivel).join()!=='0,1,2') throw Error('Selección de nivel incorrecta');
  return datos;
};
