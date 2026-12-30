// Volúmenes ya presentes en 7_edificios.py, vestidos sólo en las azoteas cercanas.
// Las casetas de 3 x 4 m, los depósitos y las cumbreras se reconocen por su geometría.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const Y=new T.Vector3(0,1,0);

export function leerAzoteas(m) {
  const p=m.geometry.attributes.position.data.array, esc=m.scale.x, origen=m.position;
  const piezas=[], aristas=new Set();
  const punto=i=>new T.Vector3(p[i]*esc+origen.x,p[i+1]*esc+origen.y,p[i+2]*esc+origen.z);
  function sumar(tipo,centro,radio,direccion,talla) {
    const matriz=new T.Matrix4().compose(centro,direccion,talla);
    piezas.push({tipo,centro,radio,matriz});
  }
  for(let i=0;i+11<p.length;i+=4){
    if(p[i+3]===22){
      // En cada faldón la arista superior tiene dos extremos a la misma altura.
      if(p[i+7]!==22 || p[i+11]!==22)continue;
      for(let k=0;k<3;k++){
        const a=i+4*k,b=i+4*((k+1)%3),c=i+4*((k+2)%3);
        if(p[a+1]!==p[b+1] || (p[a+1]-p[c+1])*esc<.25)continue;
        const u=punto(a), v=punto(b), largo=u.distanceTo(v);
        if(largo<.55 || largo>75) continue;
        const key=[p[a]+p[b],p[a+2]+p[b+2],p[a+1],Math.round(largo*10)].join('/');
        if(aristas.has(key))continue;
        aristas.add(key);
        const q=new T.Quaternion().setFromUnitVectors(Y,v.clone().sub(u).normalize());
        const medio=u.lerp(v,.5); medio.y+=.024;
        sumar('teja',medio,largo*.5+.2,q,new T.Vector3(1,largo+.032,1));
      }
      i+=8;
      continue;
    }
    // Cada unidad de servicio contiene cuatro muros y una tapa de cuatro vértices.
    if(p[i+3]!==16 || i+79>=p.length || p[i+67]!==23 || p[i+79]!==23 ||
       p[i+19]!==16 || p[i+35]!==16 || p[i+51]!==16) continue;
    const alto=(p[i+9]-p[i+1])*esc;
    if(Math.abs(alto-2.5)>.04 && Math.abs(alto-1.2)>.04) continue;
    const a=punto(i+64), b=punto(i+68), c=punto(i+72);
    const w=a.distanceTo(b), d=b.distanceTo(c);
    const caseta=Math.abs(w-3)<.05 && Math.abs(d-4)<.05 && alto>2;
    const tanque=Math.abs(w-1.24)<.05 && Math.abs(d-1.24)<.05 && alto<1.3;
    if(!caseta && !tanque)continue;
    const giro=Math.atan2(b.z-a.z,b.x-a.x);
    const q=new T.Quaternion().setFromAxisAngle(Y,-giro);
    const centro=a.lerp(c,.5);
    // El tanque antiguo está construido con dos cajas cruzadas. Se cubren ambas con una sola pieza.
    if(tanque && piezas.at(-1)?.tipo==='tanque' && piezas.at(-1).centro.distanceToSquared(centro)<.01){
      i+=76;continue;
    }
    sumar(caseta?'caseta':'tanque',centro,caseta?4:2,q,new T.Vector3(1,1,1));
    i+=76;
  }
  return piezas;
}

function equipos(tipo){
  const piezas=[];
  function pon(g,x,y,z,color,ry=0) {
    g.rotateY(ry); g.translate(x,y,z);
    const rgb=new T.Color(color), n=g.attributes.position.count, c=new Float32Array(n*3);
    for(let i=0;i<n;i++)rgb.toArray(c,i*3);
    g.setAttribute('color',new T.BufferAttribute(c,3)); piezas.push(g);
  }
  const caja=(x,y,z,w,h,d,color)=>pon(new T.BoxGeometry(w,h,d),x,y,z,color);
  const tubo=(x,y,z,r,h,color)=>pon(new T.CylinderGeometry(r,r,h,16),x,y,z,color);
  const zinc=0x7c8784, sombra=0x353431, piedra=0xc4b5a0, acero=0x4c5556;
  if(tipo==='caseta'){
    caja(0,.054,0,3.28,.17,4.28,piedra);
    caja(0,-.065,0,3.10,.08,4.10,sombra);
    caja(-.45,-1.42,2.03,1.15,2.14,.09,sombra);
    caja(-.45,-1.42,2.09,1,2.01,.06,0x416362);
    caja(-.08,-1.52,2.15,.06,.24,.07,0xcaab71);
    caja(-.45,-.36,2.26,1.43,.1,.59,zinc);
    for(const signo of [-1,1]){
      caja(1.525*signo,-.79,.46,.076,.86,1.46,sombra);
      for(let j=0;j<7;j++)caja(1.58*signo,-.46-j*.105,.46,.12,.042,1.36,zinc);
    }
    // Extractor, canaleta y conducto sobre la losa.
    caja(.55,.38,-.61,1.25,.54,1.41,acero);
    caja(.55,.68,-.61,1.31,.09,1.48,zinc);
    tubo(.55,.744,-.61,.489,.048,sombra);
    for(let j=-4;j<=4;j++)caja(.55,.783,-.61+j*.103,2*Math.sqrt(.24-(j*.103)**2),.038,.032,zinc);
    tubo(-.88,.67,-1.33,.13,1.08,acero);
    tubo(-.88,1.18,-1.33,.198,.08,zinc);
    tubo(1.34,-1.19,2.083,.048,2.44,acero);
    for(let j=0;j<3;j++)caja(1.34,-.36-.88*j,2.07,.156,.05,.17,zinc);
  } else {
    tubo(0,-.56,0,.899,1.24,0x314959);
    for(let j=0;j<5;j++)tubo(0,-.13-.22*j,0,.932,.052,0x253a48);
    pon(new T.CylinderGeometry(.49,.9,.19,16),0,.144,0,0x405563);
    tubo(0,.28,0,.44,.13,0x202e36);
    tubo(.98,-1.04,0,.049,2.02,0x717878);
    caja(.90,-.1,0,.25,.084,.088,zinc);
  }
  const g=mergeGeometries(piezas);
  for (const p of piezas) p.dispose();
  return g;
}

function lote(tipo,N){
  const barro=tipo==='teja';
  const g=barro?new T.CylinderGeometry(.158,.158,1,9):equipos(tipo);
  const mat=new T.MeshLambertMaterial({name:'azotea_'+tipo,color:barro?0xa85b38:0xffffff,vertexColors:!barro});
  if(barro){
    mat.onBeforeCompile=s=>{
      s.vertexShader='varying float vCurso;\n'+s.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\nvCurso=(position.y+.5)*length(instanceMatrix[1].xyz)*2.55;');
      s.fragmentShader='varying float vCurso;\n'+s.fragmentShader.replace('#include <map_fragment>',`
        float u=fract(vCurso), nitido=1.-smoothstep(.08,.62,fwidth(vCurso));
        float tono=fract(sin(floor(vCurso)*84.913)*342.32)-.5;
        diffuseColor.rgb*=1.+nitido*(.31*tono-.34*(1.-smoothstep(.0,.105,u))+.1*smoothstep(.75,1.,u));`);
    };
    mat.customProgramCacheKey=()=>'cumbrera1';
  }
  const m=new T.InstancedMesh(g,mat,N);
  m.count=0; m.visible=false; m.frustumCulled=false; m.receiveShadow=true;
  m.castShadow=!barro;
  m.instanceMatrix.setUsage(T.DynamicDrawUsage);
  return m;
}

export class Azoteas {
  constructor(escena){
    this.cache=new WeakMap();
    this.lotes={caseta:lote('caseta',56),tanque:lote('tanque',52),teja:lote('teja',580)};
    this.ojo=new T.Vector3(Infinity,0,0);
    this.giro=new T.Quaternion();
    this.frustum=new T.Frustum();
    this.matriz=new T.Matrix4();
    this.esfera=new T.Sphere();
    escena.add(...Object.values(this.lotes));
  }

  recorta(C,teselas,nivel,revision) {
    const p=C.position;
    if(this.nivel===nivel && this.rev===revision && this.ojo.distanceToSquared(p)<.49 &&
       Math.abs(this.giro.dot(C.quaternion))>.99993 && this.fov===C.fov && this.aspecto===C.aspect)return;
    this.ojo.copy(p); this.giro.copy(C.quaternion); this.rev=revision;
    this.fov=C.fov; this.aspecto=C.aspect; this.nivel=nivel;
    const radio=[0,52,88,118][nivel];
    const lotes=this.lotes;
    for(const m of Object.values(lotes)) {m.count=0; m.visible=false;}
    if(!radio)return;
    C.updateMatrixWorld();
    this.frustum.setFromProjectionMatrix(this.matriz.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse));
    for(const t of teselas.values()){
      const m=t.edif;
      if(!m)continue;
      this.esfera.copy(m.geometry.boundingSphere).applyMatrix4(m.matrixWorld);
      if(this.esfera.distanceToPoint(p)>radio) continue;
      let elementos=this.cache.get(m);
      if(!elementos){elementos=leerAzoteas(m);this.cache.set(m,elementos);}
      for(const e of elementos){
        const l=lotes[e.tipo];
        if(l.count>=l.instanceMatrix.count || e.centro.y-p.y>27 || e.centro.distanceToSquared(p)>(radio+e.radio)**2)continue;
        this.esfera.center.copy(e.centro);
        this.esfera.radius=e.radio+4;
        if(this.frustum.intersectsSphere(this.esfera))l.setMatrixAt(l.count++,e.matriz);
      }
    }
    for(const m of Object.values(lotes)) if(m.count){
      m.visible=true;
      m.instanceMatrix.clearUpdateRanges();
      m.instanceMatrix.addUpdateRange(0,m.count*16);
      m.instanceMatrix.needsUpdate=true;
    }
  }
}
