// Las coordenadas de cada umbral se miden desde la esquina izquierda de la
// fachada en datos/ronda.json. La distancia al eje de la calle no es constante.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const PUERTAS = [
  {
    id:'cafe', nombre:'Café del Zaguán', casa:'viejocafe', color:0x155552,
    descripcion:'Pide un café pasado en la barra por $4 y recupera hasta 25 de salud.',
    inicio:[-1734.859,2643.456], fin:[-1744.410,2632.918], centro:5.6, placa:2.78,
  },
  {
    id:'taller', nombre:'Taller de Barro', casa:'casona', color:0x973f25,
    descripcion:'Moldea una vasija en el torno y elige el color del esmalte.',
    inicio:[-1801.383,2507.294], fin:[-1795.183,2537.271], centro:9.3, placa:3.47,
  },
  {
    id:'galeria', nombre:'Galería del Arco', casa:'beige', color:0x273c61,
    descripcion:'Explora tres paisajes de los Andes en el cuadro del fondo.',
    inicio:[-1901.804,2436.693], fin:[-1922.242,2428.256], centro:10.8, placa:3.03,
  },
];
export function accesos(suelo) {
  return PUERTAS.map(l => {
    const [x,z] = l.inicio, giro=Math.atan2(z-l.fin[1],l.fin[0]-x);
    const c=Math.cos(giro), s=Math.sin(giro);
    const punto = d => {
      const X=x+l.centro*c+d*s, Z=z-l.centro*s+d*c;
      return {x:X, y:suelo.relieve(X,Z)+.1, z:Z};
    };
    return { ...l, giro, ...punto(.88), puerta:punto(0), llegada:punto(3) };
  });
}

const RADIO=.27;
function libre(a,x,z) {
  if (Math.abs(x)>a.ancho-RADIO || Math.abs(z)>a.fondo-RADIO) return false;
  for (const o of a.obstaculos) {
    const ex=Math.max(0,Math.abs(o.x-x)-o.w), ez=Math.max(0,Math.abs(o.z-z)-o.d);
    if (ex*ex+ez*ez<RADIO*RADIO) return false;
  }
  return true;
}
export function avanzar(a,dx,dz) {
  // Los pasos cortos impiden cruzar muebles estrechos al bajar los FPS.
  const n=Math.ceil(Math.hypot(dx,dz)/.085), {x,z}=a;
  for (let i=0;i<n;i++) {
    if (libre(a,a.x+dx/n,a.z)) a.x+=dx/n;
    if (libre(a,a.x,a.z+dz/n)) a.z+=dz/n;
  }
  return Math.hypot(a.x-x,a.z-z);
}

export function indicacion(a) {
  if (a.z>a.fondo-1.08 && Math.abs(a.x)<1.14) return {texto:'Pulsa E para volver a La Ronda',salida:true};
  let texto;
  if (a.local.id==='cafe' && Math.abs(a.x)<1.98 && Math.abs(a.z+1.1)<1.62)
    texto='tomar café · $4 · +25 de salud';
  if (a.local.id==='taller' && Math.hypot(a.x,a.z+.85)<1.7)
    texto=a.pasoBarro===0?'moldear la vasija':a.pasoBarro===1?'esmaltar la vasija':'cambiar el esmalte';
  if (a.local.id==='galeria' && Math.abs(a.x)<2 && a.z<-a.fondo+3.13)
    texto='ver otro paisaje';
  if (texto) return {texto:'Pulsa E para '+texto, usar:true};
  const destino={cafe:'la barra',taller:'el torno',galeria:'el cuadro del fondo'}[a.local.id];
  return {texto:'Acércate a '+destino+' · Pulsa Esc para salir'};
}

const OBRAS=['1 / 3 · La luz del Cotopaxi', '2 / 3 · Tarde sobre los tejados', '3 / 3 · Noche en la cordillera'];
const ESMALTES=[['turquesa',0x249c95], ['cobalto',0x245394], ['miel',0xdf912e]];
export function usarPieza(a) {
  if (a.local.id==='galeria') {
    a.obra=(a.obra+1)%OBRAS.length;
    a.cuadro.material.map=a.laminas[a.obra];
    return OBRAS[a.obra];
  }
  if (a.local.id==='taller') {
    if (++a.pasoBarro===1) return 'La vasija tomó forma. Aplica un esmalte con E.';
    const [nombre,color]=ESMALTES[(a.pasoBarro-2)%ESMALTES.length];
    a.vasija.material.color.set(color);
    a.vasija.material.roughness=.2;
    return 'Vasija con esmalte '+nombre;
  }
}

export function actualizarSala(a,dt,hora) {
  const dia=THREE.MathUtils.smoothstep(Math.cos((hora-12)*Math.PI/12),-.1,.38);
  a.luzDia.intensity=.42+1.18*dia;
  a.ambiente.intensity=1.24+.69*dia;
  if (a.ventana) a.ventana.material.color.setScalar(.18+dia*.82);
  if (a.vasija) {
    const escala=a.vasija.scale;
    escala.y=THREE.MathUtils.damp(escala.y,a.pasoBarro?1:.32,4,dt);
    escala.x=escala.z=1.22-.22*escala.y;
    a.vasija.rotation.y+=dt*1.5;
  }
}

// Los lienzos sólo se crean al acercarse a la puerta o visitar una sala.
function lienzo(w,h,pintar) {
  if (typeof document==='undefined') return new THREE.Texture();
  const tela=document.createElement('canvas');
  tela.width=w; tela.height=h;
  pintar(tela.getContext('2d'),w,h);
  const t=new THREE.CanvasTexture(tela);
  t.colorSpace=THREE.SRGBColorSpace;
  t.wrapS=t.wrapT=THREE.RepeatWrapping;
  t.anisotropy=4;
  return t;
}

function panel(padre,mapa,x,y,z,w,h,giro=0,doble=false) {
  const mat = new THREE.MeshBasicMaterial({map:mapa,side:doble?THREE.DoubleSide:THREE.FrontSide});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);
  m.position.set(x,y,z); m.rotation.y=giro;
  padre.add(m);
  return m;
}

function rotulo(lineas,fondo,ancho=768,alto=192) {
  return lienzo(ancho,alto,(g,w,h)=>{
    g.fillStyle=fondo; g.fillRect(0,0,w,h);
    g.strokeStyle='#dba864'; g.lineWidth=5; g.strokeRect(10,10,w-20,h-20);
    g.lineWidth=1.5; g.strokeRect(18,18,w-36,h-36);
    g.textAlign='center'; g.textBaseline='middle';
    const paso=(h-52)/lineas.length;
    lineas.forEach((t,i)=>{
      g.fillStyle=i?'#efcb86':'#fff0c5';
      g.font=i?'bold '+Math.round(paso*.51)+'px sans-serif':'bold '+Math.round(paso*.92)+'px Georgia, serif';
      g.fillText(t,w/2,26+paso*(i+.55),w-76);
    });
  });
}

export function senal(l) {
  const g=new THREE.Group(), color='#'+l.color.toString(16);
  const borde=new THREE.MeshStandardMaterial({color:0x694326,roughness:.48});
  const viga=(x,y,z,w,h,d)=>{
    const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),borde);
    m.position.set(x,y,z); g.add(m);
  };
  // El rótulo se lee de frente, la banderola sobresale para el peatón que
  // desciende por la calle y muestra el mismo símbolo en ambas direcciones.
  g.position.set(l.puerta.x,l.puerta.y,l.puerta.z); g.rotation.y=l.giro;
  viga(0,l.placa,.195,2.06,.53,.12);
  panel(g,rotulo([l.nombre,'ABIERTO   ·   ENTRA A PIE'],color),0,l.placa,.258,2,.49);
  const x=l.id==='taller'?1.39:1.04;
  viga(x,2.88,.53,.042,.05,1.05);
  viga(x,2.48,.65,.044,.72,.7);
  const icono=lienzo(256,256,(p,w,h)=>{
    p.fillStyle=color; p.fillRect(0,0,w,h);
    p.strokeStyle=p.fillStyle='#efca84'; p.lineWidth=6;
    p.beginPath(); p.arc(128,128,110,0,Math.PI*2); p.stroke();
    p.lineCap='round'; p.lineWidth=10;
    if (l.id==='cafe') {
      p.beginPath(); p.arc(162,127,22,-Math.PI*.65,Math.PI*.63); p.stroke();
      p.beginPath(); p.arc(115,115,52,0,Math.PI); p.fill();
      p.beginPath(); p.moveTo(66,182); p.lineTo(166,182);
      for(const u of [98,132]) { p.moveTo(u,94); p.bezierCurveTo(u+23,74,u-23,69,u,49); }
      p.stroke();
    } else if(l.id==='taller') {
      p.beginPath(); p.moveTo(93,60); p.bezierCurveTo(141,113,16,117,94,195);
      p.lineTo(162,195); p.bezierCurveTo(240,117,115,113,163,60); p.fill();
      p.strokeStyle=color; p.beginPath(); p.arc(128,-37,172,1.14,2); p.stroke();
    } else {
      p.beginPath(); p.arc(161,82,22,0,Math.PI*2); p.fill();
      p.beginPath(); p.moveTo(50,170); p.lineTo(103,89); p.lineTo(165,170);
      p.moveTo(147,149); p.lineTo(173,120); p.lineTo(209,170); p.closePath(); p.fill();
    }
  });
  for (const s of [-1,1]) panel(g,icono,x+s*.024,2.48,.65,.67,.67,s*Math.PI/2);
  return g;
}


// Texturas compartidas en las tres salas. No se requieren descargas ni cambios
// en los atlas de la calle. Un ruido repetible conserva el dibujo entre visitas.
let texturas;
function materiales() {
  if (texturas) return texturas;
  let semilla=13;
  const rnd=()=>((semilla=Math.imul(semilla,1664525)+1013904223>>>0)/4294967296);
  const grano=(g,w,h,n)=>{
    for(let i=0;i<n;i++) {
      g.fillStyle=rnd()<.5?'#4d190518':'#fff8cf29';
      g.fillRect(rnd()*w,rnd()*h,rnd()*3+1,rnd()*2+1);
    }
  };
  const madera=lienzo(512,256,(g,w,h)=>{
    g.fillStyle='#f8e3ca'; g.fillRect(0,0,w,h);
    for(let i=0;i<350;i++){
      const y=rnd()*h;
      g.beginPath(); g.moveTo(0,y);
      g.bezierCurveTo(100,y+rnd()*10,390,y-rnd()*14,w,y);
      g.strokeStyle=i%3?'#63300f1b':'#fffce232'; g.lineWidth=rnd()*2; g.stroke();
    }
    grano(g,w,h,3700);
  });
  const cal=lienzo(256,256,(g,w,h)=>{
    g.fillStyle='#fbf8f4'; g.fillRect(0,0,w,h);
    grano(g,w,h,12000);
  });
  const baldosa=lienzo(256,256,(g,w,h)=>{
    g.fillStyle='#836a55'; g.fillRect(0,0,w,h);
    g.fillStyle='#eedaba'; g.fillRect(3,3,w-6,h-6);
    g.translate(128,128);
    for(let i=0;i<4;i++){
      g.rotate(Math.PI/2);
      g.fillStyle='#265451'; g.beginPath(); g.arc(128,128,86,Math.PI,1.5*Math.PI); g.lineTo(128,128); g.fill();
      g.fillStyle='#bb6539'; g.beginPath(); g.arc(128,128,43,Math.PI,1.5*Math.PI); g.lineTo(128,128); g.fill();
      g.beginPath(); g.moveTo(0,-26); g.quadraticCurveTo(-54,-68,0,-109); g.quadraticCurveTo(54,-68,0,-26); g.fill();
      g.fillStyle='#5c8581'; g.beginPath(); g.ellipse(46,46,31,10,Math.PI/4,0,Math.PI*2); g.fill();
    }
    g.fillStyle='#24514e'; g.beginPath(); g.arc(0,0,30,0,Math.PI*2); g.fill();
    g.translate(-128,-128); grano(g,w,h,6400);
  });
  const halo=lienzo(128,128,(g,w,h)=>{
    const r=g.createRadialGradient(64,64,2,64,64,64);
    r.addColorStop(0,'#fff'); r.addColorStop(.32,'#ffffff60'); r.addColorStop(1,'#ffffff00');
    g.fillStyle=r; g.fillRect(0,0,w,h);
  });
  const tipos={
    mate:{roughness:.88}, metal:{roughness:.28,metalness:.48}, esmalte:{roughness:.21},
    cal:{map:cal,bumpMap:cal,bumpScale:.034,roughness:.94},
    madera:{map:madera,bumpMap:madera,bumpScale:.026,roughness:.51},
    baldosa:{map:baldosa,bumpMap:baldosa,bumpScale:.017,roughness:.46},
  };
  texturas={halo};
  for (const [k,m] of Object.entries(tipos))
    texturas[k]=new THREE.MeshStandardMaterial({...m,vertexColors:true});
  texturas.bombilla=new THREE.MeshBasicMaterial({vertexColors:true});
  texturas.sombra=new THREE.MeshBasicMaterial({map:halo,vertexColors:true,transparent:true,depthWrite:false,opacity:.73});
  return texturas;
}

// Agrupar toda la parte estática por material mantiene bajo el número de dibujos,
// también cuando se decoran las estanterías con decenas de piezas pequeñas.
function tallerGeometria(a) {
  const lotes=new Map(), mat=materiales();
  function pieza(g,x,y,z,color,tipo='mate') {
    g.translate(x,y,z);
    const n=g.attributes.position.count, v=new Float32Array(n*3), c=new THREE.Color(color);
    for(let i=0;i<n;i++) c.toArray(v,i*3);
    g.setAttribute('color',new THREE.BufferAttribute(v,3));
    if(!lotes.has(tipo)) lotes.set(tipo,[]);
    lotes.get(tipo).push(g);
  }
  function caja(x,y,z,w,h,d,color,tipo='mate',ry=0,rz=0) {
    const g=new THREE.BoxGeometry(w,h,d);
    if (tipo==='madera'||tipo==='cal'||tipo==='baldosa') {
      const {normal,uv}=g.attributes, paso=tipo==='baldosa'? .54:tipo==='cal'?1.7:1.22;
      for(let i=0;i<uv.count;i++) {
        const u=uv.getX(i)*(normal.getX(i)?d:w), v=uv.getY(i)*(normal.getY(i)?d:h);
        if (tipo==='madera' && h>w && h>d) uv.setXY(i,v/paso,u/paso);
        else uv.setXY(i,u/paso,v/paso);
      }
    }
    pieza(g.rotateZ(rz).rotateY(ry),x,y,z,color,tipo);
  }
  function cilindro(x,y,z,r,h,color,tipo='mate',base=r) {
    pieza(new THREE.CylinderGeometry(r,base,h,24),x,y,z,color,tipo);
  }
  function sombra(x,z,w,d,y=.009) {
    pieza(new THREE.PlaneGeometry(w,d).rotateX(-Math.PI/2),x,y,z,0x271309,'sombra');
  }
  function solido(x,z,w,d) {
    a.obstaculos.push({x,z,w:w/2,d:d/2});
    sombra(x,z,w*1.6+.24,d*1.65+.24);
  }
  function terminar() {
    for (const [k,lista] of lotes) {
      const grupo=new THREE.Mesh(mergeGeometries(lista),mat[k]);
      grupo.name=k;
      a.escena.add(grupo);
      for(const g of lista) g.dispose();
    }
  }
  return {pieza,caja,cilindro,sombra,solido,terminar};
}


const NOGAL=0x8a502e, OSCURO=0x502f25, ORO=0xe9b766, CREMA=0xffebcc, ARCILLA=0xbc5834;
const LADOS=[-1,1], PI=Math.PI;
export function sala(local) {
  const a={
    local, escena:new THREE.Scene(), camara:new THREE.PerspectiveCamera(69,1,.045,28),
    ancho:local.id==='galeria'?4:3.62, fondo:local.id==='cafe'?3.96:4.26, obstaculos:[],
    ambiente:new THREE.HemisphereLight(0xfff1de,0xb3896a,1.65),
    luzDia:new THREE.DirectionalLight(0xcbe2ff,1.35),
  };
  a.luzDia.position.set(-4,5,2);
  a.escena.add(a.luzDia,a.ambiente);
  const g=tallerGeometria(a);
  edificio(a,g);
  if(local.id==='cafe') cafeteria(a,g);
  if(local.id==='taller') alfareria(a,g);
  if(local.id==='galeria') galeria(a,g);
  g.terminar();
  return a;
}

function luz(a,x,y,z,potencia,color=0xffc585) {
  const foco=new THREE.PointLight(color,potencia,8);
  foco.position.set(x,y,z); a.escena.add(foco);
}

function edificio(a,g) {
  const {ancho:w,fondo:d,local:l}=a, {caja,cilindro,pieza}=g;
  const cafe=l.id==='cafe', galeria=l.id==='galeria';
  const pared=galeria?0xe1dccc:cafe?0xffe1b6:0xf1bc87;
  const color=l.color;
  // Losa, entarimado o azulejo hidráulico y vigas de madera vista.
  caja(0,-.065,0,2*w,.12,2*d,cafe?0xffffff:OSCURO,cafe?'baldosa':'mate');
  if(!cafe) for(let n=0;n<32;n++) {
    caja(0,-.025,(n-15.5)*d/16,2*w,.05,d/16-.006,
      [0xbc8352,0xb6794b,0xbd8456,0xc38957,0xb87b4b][n%5],'madera');
  }
  caja(0,3.76,0,2*w,.12,2*d,CREMA,'cal');
  for (let i=-3;i<=3;i++) caja(0,3.56,i*1.16,2*w,.3,.18,OSCURO,'madera');
  for(const s of LADOS) {
    caja(s*(w+.06),1.86,0,.12,3.72,2*d,pared,'cal');
    caja(0,1.86,s*(d+.06),2*w,3.72,.12,pared,'cal');
    for(const [y,h,p,c] of [[.44,.88,.047,color],[.078,.156,.08,OSCURO],[.91,.076,.084,NOGAL],[.857,.016,.052,ORO],[3.32,.12,.112,OSCURO]]) {
      caja(s*(w-p/2),y,0,p,h,2*d,c,'madera');
      caja(0,y,s*(d-p/2),2*w,h,p,c,'madera');
    }
    for(let i=-4;i<=4;i++) {
      caja(s*(w-.059),.5,i*d/5,.026,.7,.046,color);
      caja(i*w/5,.5,s*(d-.059),.046,.7,.026,color);
    }
    // El vano de salida siempre queda a la espalda de quien entra.
    caja(.696*s,1.27,d-.107,.148,2.54,.19,NOGAL,'madera');
    caja(.31*s,1.2,d-.099,.617,2.39,.1,OSCURO,'madera');
    for(const y of [.57,1.76]) {
      caja(.31*s,y,d-.158,.49,.97,.032,NOGAL,'madera');
      caja(.31*s,y,d-.18,.42,.88,.023,OSCURO,'madera');
    }
    pieza(new THREE.SphereGeometry(.045,12,8),.091*s,1.08,d-.216,ORO,'metal');
  }
  caja(0,2.45,d-.1,1.68,.18,.22,NOGAL,'madera');
  panel(a.escena,rotulo(['SALIDA'],'#1b413e'),0,2.79,d-.035,1.15,.29,PI);
  // Ventana al patio. Los travesaños y el alféizar se proyectan hacia la sala.
  const v=1.08;
  a.ventana=panel(a.escena,paisaje(0),-w+.025,1.92,v,2.54,1.76,PI/2);
  for(const u of [-1.27,-.42,.42,1.27]) caja(-w+.066,1.92,v+u,.12,1.86,.062,NOGAL,'madera');
  for(const y of [1,2.27,2.84]) caja(-w+.075,y,v,y===1? .27:.12,.095,2.74,NOGAL,'madera');
  // Lámparas opalinas con pantalla metálica, aro y halo tenue.
  for(const s of LADOS) {
    const x=s*(galeria?2.25:1.52), z=galeria?-1.65:-.95;
    cilindro(x,3.22,z,.012,.96,OSCURO,'metal');
    cilindro(x,2.8,z,.071,.22,color,'metal',.31);
    cilindro(x,2.68,z,.315,.024,ORO,'metal');
    pieza(new THREE.SphereGeometry(.12,16,8),x,2.66,z,0xffebae,'bombilla');
    const brillo=new THREE.Sprite(new THREE.SpriteMaterial({map:materiales().halo,color:0xffbd6e,
      opacity:.38,blending:THREE.AdditiveBlending,depthWrite:false}));
    brillo.position.set(x,2.56,z); brillo.scale.setScalar(1.27); a.escena.add(brillo);
    luz(a,x,2.51,z,galeria?10:8.5);
  }
  luz(a,0,3,2.6,5.4);
  maceta(g,w-.58,d-.63);
}


// Litografías originales. Se reutilizan como vista del patio y en la galería.
const laminas=[];
function paisaje(k) {
  if(laminas[k]) return laminas[k];
  return laminas[k]=lienzo(896,512,(p,w,h)=>{
    const [alto,bajo,sol,fondo,medio,cerca]=[
      ['#38899b','#f9dab2','#ffe2a5','#83a2ab','#376f73','#193f47'],
      ['#a33950','#ffb46d','#ffd18a','#995257','#733d52','#2d2a44'],
      ['#101f41','#768fad','#f0e2bb','#435a89','#253b61','#152441']
    ][k];
    const cielo=p.createLinearGradient(0,0,0,325);
    cielo.addColorStop(0,alto); cielo.addColorStop(1,bajo);
    p.fillStyle=cielo; p.fillRect(0,0,w,h);
    function poligono(color,puntos) {
      p.fillStyle=color; p.beginPath();
      for(const [x,y] of puntos) p.lineTo(x,y);
      p.closePath(); p.fill();
    }
    if(k===2) {
      p.fillStyle=sol;
      for(let i=0;i<100;i++) p.fillRect(i*249%w,i*i*57%198,2,2);
    }
    p.fillStyle=sol; p.beginPath(); p.arc(k===1?268:673,123,k===2?54:81,0,2*PI); p.fill();
    for(let i=0;i<12;i++) {
      p.fillStyle='#ffebcb5c'; p.beginPath();
      p.ellipse(i*317%w,38+(i*37)%164,57+i*3,1.4+i*.3,0,0,PI*2); p.fill();
    }
    for(let j=0;j<3;j++){
      const puntos=[[0,h]];
      for(let x=0;x<=w;x+=8) {
        let y=232+j*90+52*Math.sin(x*.009+j*2+k)+21*Math.cos(x*.025+j)+4*Math.sin(x*.17);
        if(!k&&!j) y=Math.min(y,101+Math.max(0,Math.abs(x-394)-29)*.52+3*Math.sin(x*.091));
        puntos.push([x,y]);
      }
      poligono([fondo,medio,cerca][j],[...puntos,[w,h]]);
      if(!j&&!k) poligono('#fff5da',[[245,164],[365,103],[421,99],[535,163],[452,141],[468,174],[391,124],[337,170],[346,132],[293,183],[311,144]]);
      if(j===1 && k===1) {
        for(let i=0;i<30;i++){
          const x=i*32,y=291+Math.sin(i*13)*24;
          p.fillStyle=i%3?'#dd926a':'#f8c397'; p.fillRect(x,y,31,97);
          poligono(cerca,[[x-4,y],[x+16,y-16],[x+35,y]]);
          p.fillStyle=medio; p.fillRect(x+6,y+9,8,14); p.fillRect(x+19,y+9,8,14);
        }
        for(const x of [490,544]) {
          p.fillStyle='#ffcf94'; p.fillRect(x,235,33,176);
          poligono(cerca,[[x-5,236],[x+16,174],[x+38,236]]);
          p.fillStyle=medio; p.fillRect(x+9,245,14,18);
        }
      }
    }
    if(k===2){
      p.fillStyle='#ffc373';
      for(let i=0;i<200;i++) p.fillRect(i*151%w,421+34*Math.sin(i*151%w*.012)+i*31%43,3,2);
    }
    // Hojas de penca en primer plano.
    for(let i=0;i<3;i++) {
      const x=[55,168,806][i];
      for(let j=-4;j<5;j++){
        const r=1.25-j*j*.021, y=h-(78+17*i)*r;
        poligono('#102d36',[[x,h],[x+j*24-14,y+45],[x+j*24,y],[x+j*24+15,y+52],[x+13,h]]);
      }
    }
    p.fillStyle='#fbe8ad0e';
    for(let i=0;i<11500;i++) p.fillRect((i*101.11)%w,(i*i*.23)%h,3,2);
  });
}

function cuerpoVasija(r,h,tipo=0) {
  const perfil=[
    [0,0],[.54,0],[.61,.06],[.91,.27],[1,.5],[.95,.64],
    [tipo? .88:.74,.8],[tipo? .9:.49,.92],[tipo?1:.58,.98],
    [tipo?1:.58,1],[tipo? .9:.48,1],[tipo? .8:.43,.92],[.65,.61],[0,.57]
  ];
  return new THREE.LatheGeometry(perfil.map(([x,y])=>new THREE.Vector2(x*r,y*h)),24);
}
function vasija(g,x,y,z,r,h,c,tipo=0) {
  g.pieza(cuerpoVasija(r,h,tipo),x,y,z,c,'esmalte');
  g.cilindro(x,y+h*.49,z,r*1.008,h*.048,CREMA,'esmalte');
  g.cilindro(x,y+h*.4,z,r*.983,h*.023,ORO,'metal');
}
function maceta(g,x,z) {
  g.solido(x,z,.51,.51);
  vasija(g,x,0,z,.29,.62,ARCILLA,1);
  g.cilindro(x,.58,z,.25,.025,OSCURO);
  for(let j=0;j<16;j++) {
    const p=new THREE.SphereGeometry(.064,9,8);
    const largo=1.78+j%5*.44;
    p.scale(1,largo*1.94,.31).translate(0,.12*largo,0).rotateZ(.18+(j%4)*.33).rotateY(j*2.4);
    g.pieza(p,x,.59,z,[0x498047,0x46653b,0x739949][j%3]);
  }
}


function taza(g,x,y,z,c=CREMA) {
  g.cilindro(x,y+.012,z,.105,.018,c,'esmalte');
  g.cilindro(x,y+.073,z,.071,.102,c,'esmalte',.049);
  g.cilindro(x,y+.126,z,.065,.006,0x472413,'esmalte');
  g.pieza(new THREE.TorusGeometry(.036,.009,7,15),x+.069,y+.076,z,c,'esmalte');
}

function cafeteria(a,g) {
  const {caja,cilindro,solido}=g, d=a.fondo, verde=a.local.color;
  // Barra de listones, mármol claro y pasamanos de latón.
  solido(0,-1.1,3.61,.91);
  caja(0,.51,-1.1,3.44,1.02,.79,verde,'madera');
  for(let j=-11;j<=11;j++) caja(j*.144,.54,-.684,.124,.85,.045,0x24665f,'madera');
  caja(0,1.03,-1.1,3.63,.094,.92,CREMA,'cal');
  caja(0,.968,-1.1,3.53,.042,.88,ORO,'metal');
  caja(0,.092,-1.1,3.54,.18,.845,OSCURO,'madera');
  caja(0,.25,-.56,3.33,.037,.038,ORO,'metal');
  for (const s of LADOS) caja(1.54*s,.25,-.617,.042,.038,.15,ORO,'metal');
  panel(a.escena,rotulo(['Café pasado   ·   $4'],'#173d37'),0,.62,-.648,1.32,.33);
  // Cafetera, mandos, taza y vasos apilados.
  caja(-1.12,1.26,-1.2,.78,.35,.4,0xa63424,'metal');
  caja(-1.12,1.52,-1.14,.84,.23,.51,0xc34532,'metal');
  caja(-1.12,1.653,-1.14,.82,.035,.51,ORO,'metal');
  caja(-1.12,1.109,-.898,.78,.06,.31,0x919390,'metal');
  for(const x of [-1.31,-.94]){
    cilindro(x,1.373,-.928,.053,.09,OSCURO,'metal');
    g.pieza(new THREE.SphereGeometry(.036,10,7),x,1.525,-.87,ORO,'metal');
    taza(g,x,1.133,-.869);
    for(let n=0;n<3;n++) cilindro(x,1.726+n*.067,-1.12,.065,.11,CREMA,'esmalte',.08);
  }
  taza(g,-.21,1.08,-.87); taza(g,.12,1.08,-.9,verde);
  for(const x of [.78,1.08,1.38]){
    cilindro(x,1.214,-1.3,.115,.27,0x704227,'esmalte');
    cilindro(x,1.362,-1.3,.124,.038,ORO,'metal');
    cilindro(x,1.22,-1.3,.116,.075,CREMA);
  }
  panel(a.escena,rotulo(['Café del Zaguán','LA  RONDA   ·   QUITO'],'#184941'),0,2.18,-d+.045,3.04,.76);
  for (const s of LADOS) {
    const x=2.38*s, z=1.33;
    // Dos tableros de nogal con sillas de respaldo calado.
    cilindro(x,.79,z,.56,.074,NOGAL,'madera');
    cilindro(x,.747,z,.548,.02,ORO,'metal');
    cilindro(x,.393,z,.064,.73,OSCURO,'metal');
    cilindro(x,.05,z,.19,.089,OSCURO,'metal',.35);
    solido(x,z,1.04,1.04);
    taza(g,x+.3,.828,z); vasija(g,x,.828,z,.081,.195,verde);
    for (const k of LADOS) {
      const q=z+k*.78;
      solido(x,q,.49,.49);
      caja(x,.447,q,.49,.082,.49,0xb7643c,'madera');
      for(const j of LADOS) {
        caja(x+j*.2,.22,q-k*.2,.052,.44,.052,NOGAL,'madera');
        caja(x+j*.2,.483,q+k*.2,.052,.966,.052,NOGAL,'madera');
      }
      for(const y of [.69,.812,.93]) caja(x,y,q+k*.2,.46,.089,.054,NOGAL,'madera');
    }
    const v=s*2.42;
    solido(v,-d+.23,1.4,.5);
    caja(v,.47,-d+.26,1.4,.92,.5,verde,'madera');
    for(let j=0;j<3;j++) {
      const y=.96+j*.54;
      caja(v,y,-d+.25,1.49,.065,.46,NOGAL,'madera');
      for(let i=-2;i<=2;i++) vasija(g,v+i*.262,y+.033,-d+.25,.097,.21+(i*i+2*j)%3*.044,
        [CREMA,0x38877f,ARCILLA][(i+j+2)%3],j%2);
    }
  }
  maceta(g,-2.92,-1.83);
  panel(a.escena,paisaje(1),a.ancho-.06,1.89,1.34,2.45,1.4,-PI/2);
}


function alfareria(a,g) {
  const {caja,cilindro,solido}=g, d=a.fondo, z=-.85;
  const paleta=[0x29686b,0xbd602f,0xf4d89c,0x334d73,0xda9647];
  // Torno de pie con volante inferior, plato de metal y barro animado.
  solido(0,z,1.1,1.1);
  for (const s of LADOS) for (const k of LADOS) caja(.34*s,.424,z+.34*k,.11,.848,.11,OSCURO,'madera');
  cilindro(0,.454,z,.083,.91,0x453b37,'metal');
  cilindro(0,.162,z,.39,.095,NOGAL,'madera');
  caja(0,.875,z,.975,.102,.975,NOGAL,'madera');
  cilindro(0,.925,z,.408,.105,0x494e50,'metal');
  cilindro(0,.981,z,.35,.024,ORO,'metal');
  a.pasoBarro=0;
  a.vasija=new THREE.Mesh(cuerpoVasija(.227,.54),new THREE.MeshStandardMaterial({color:ARCILLA,roughness:.84}));
  a.vasija.scale.y=.32; a.vasija.position.set(0,1,z); a.escena.add(a.vasija);
  // Dos baldas escalonadas con piezas de formas y esmaltes alternados.
  for(const s of LADOS){
    const x=s*2.14;
    solido(x,-d+.34,2.25,.67);
    for(const k of LADOS) caja(x+k*1.08,1.26,-d+.34,.088,2.52,.62,NOGAL,'madera');
    for(let j=0;j<5;j++) {
      const y=.21+j*.555;
      caja(x,y,-d+.34,2.23,.082,.62,NOGAL,'madera');
      for(let i=0;i<5;i++){
        const estilo=(i+j+s+1)%5;
        vasija(g,x+(i-2)*.422,y+.041,-d+.363,.16+.019*(i%2),.31+estilo*.029,paleta[estilo],(j+i)%2);
      }
    }
    for(let i=0;i<2;i++) {
      const q=x+s*i*.713;
      solido(q,-d+1.23,.69,.69);
      vasija(g,q,0,-d+1.23,.357,i? .687:1.034,paleta[i?1:3],i);
    }
  }
  // El horno abovedado tiene hiladas de ladrillo y una boca de hierro encendida.
  const f=-d+.86;
  solido(0,f,1.87,1.715);
  cilindro(0,1.85,f,.25,3.56,0x743329,'cal',.36);
  cilindro(0,.739,f,.93,1.478,0x9c4932,'cal');
  g.pieza(new THREE.SphereGeometry(.94,28,16,0,2*PI,0,PI/2).scale(1,.895,1),0,1.473,f,0xb25934,'cal');
  for(let i=0;i<8;i++) cilindro(0,.16+i*.175,f,.938,.018,0x6d3624);
  caja(0,.842,f+.93,1.006,.834,.123,0x382420,'metal');
  caja(0,.816,f+1,.869,.657,.024,0x863426,'cal');
  for(let k=-2;k<=2;k++) caja(k*.145,.811,f+1.021,.064,.438,.018,0xff9339,'bombilla');
  caja(0,.375,f+.961,1.101,.104,.302,OSCURO,'cal');
  caja(0,1.287,f+.961,1.101,.091,.302,OSCURO,'cal');
  // El saliente frontal del horno queda fuera del cilindro principal.
  solido(0,f+.929,1.1,.327);
  luz(a,0,.93,f+1.17,2.48,0xff7636);
  panel(a.escena,rotulo(['Taller de Barro','TORNO   ·   ESMALTE   ·   HORNO'],'#933c24'),a.ancho-.06,2,1.18,2.59,.65,-PI/2);
  // Mesa lateral para secar piezas.
  solido(2.91,1.12,.878,2.86);
  caja(2.91,.937,1.12,.878,.1,2.86,NOGAL,'madera');
  for(const s of LADOS) for (const k of LADOS) caja(2.91+.33*s,.456,1.12+1.296*k,.112,.912,.112,OSCURO,'madera');
  for(let j=0;j<5;j++) vasija(g,2.86,.987,j*.532+.042,.213,.324+j*.024,paleta[j],j%2);
  maceta(g,-2.94,3.49);
}

function galeria(a,g) {
  const {caja,solido,cilindro}=g, w=a.ancho, d=a.fondo;
  a.obra=0; a.laminas=OBRAS.map((_,i)=>paisaje(i));
  function marco(x,z,ancho,k,ry) {
    const h=ancho*4/7, s=Math.sin(ry), c=Math.cos(ry);
    for (const [m,p,color,tipo] of [[.32,.045,OSCURO,'madera'],[.26,.062,ORO,'metal'],[.17,.077,CREMA,'cal']])
      caja(x+p*s,1.99,z+p*c,ancho+m,h+m,.043,color,tipo,ry);
    return panel(a.escena,a.laminas[k],x+.104*s,1.99,z+.104*c,ancho,h,ry);
  }
  a.cuadro=marco(0,-d,3.07,0,0);
  panel(a.escena,rotulo(['Galería del Arco'],'#203457'),0,3.142,-d+.04,1.38,.314);
  // Un cordón de terciopelo conserva la distancia de observación al avanzar.
  const z=-d+1.98;
  solido(0,z,3.36,.25);
  for(const x of [-1.55,0,1.55]) {
    cilindro(x,.037,z,.094,.074,ORO,'metal',.131);
    cilindro(x,.431,z,.019,.841,ORO,'metal');
    g.pieza(new THREE.SphereGeometry(.052,12,7),x,.862,z,ORO,'metal');
  }
  for(const s of LADOS) {
    const curva=new THREE.QuadraticBezierCurve3(new THREE.Vector3(0,.795,z),
      new THREE.Vector3(s*.775,.322,z),new THREE.Vector3(s*1.55,.795,z));
    g.pieza(new THREE.TubeGeometry(curva,16,.023,8,false),0,0,0,0x942734);
  }
  marco(w,1.64,2.38,1,-PI/2);
  marco(w,-1.69,2.38,2,-PI/2);
  marco(-w,-1.69,2.38,1,PI/2);
  for(const s of LADOS) {
    const x=2.77*s;
    // Pedestales con piezas de latón bruñido y esmalte.
    solido(x,-d+1.04,.84,.84);
    caja(x,.524,-d+1.04,.771,1.048,.771,CREMA,'cal');
    caja(x,.052,-d+1.04,.849,.104,.849,ORO,'metal');
    caja(x,1.075,-d+1.04,.849,.054,.849,ORO,'metal');
    for(let j=0;j<3;j++) {
      const aro=new THREE.TorusGeometry(.441-.088*j,.044,8,36);
      aro.rotateX(.21*j).rotateY(.62*j*s);
      g.pieza(aro,x,1.58,-d+1.04,j%2?0x2d887e:0xe5b064,j%2?'esmalte':'metal');
    }
    g.pieza(new THREE.SphereGeometry(.14,16,12),x,1.58,-d+1.04,0xdc753d,'esmalte');
    // Los bancos dejan un pasillo despejado hacia la obra principal.
    const b=1.59*s;
    solido(b,.59,.65,2.16);
    for(const q of LADOS) caja(b,.226,.59+.88*q,.53,.453,.123,OSCURO,'madera');
    caja(b,.434,.59,.65,.091,2.16,NOGAL,'madera');
    caja(b,.502,.59,.628,.061,2.116,0x96412e,'cal');
  }
  maceta(g,-w+.59,d-.585);
  luz(a,0,2.84,-d+1.099,4.43);
}
