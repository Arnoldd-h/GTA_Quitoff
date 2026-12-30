// Acabados del conjunto de piezas de La Ronda. Las medidas locales vienen del
// hueco modelado en puertas.sculta y ventanas.sculta. +Z apunta a la calle.
// Añadimos el relieve una vez por prototipo, manteniendo sus dos mallas de copias.
const VIDRIO=16, BOMBILLA=17, METAL=18, OSCURO=22;
const FONDO=24, CERAMICA=25, NOGAL=26, TEJIDO=27, CUARTO=28;

function hueco(g,nombre,paso) {
  // uvl queda libre en las piezas, porque su luz horneada se lee de dato2.
  // Aquí guarda coordenadas continuas en el hueco completo, incluso cuando
  // hay varios cristales separados por travesaños o un montante curvo.
  const {position:p,tin,uvl:l}=g.attributes;
  let iz=Infinity, de=-Infinity, inf=Infinity, sup=-Infinity;
  const azul=nombre.startsWith('ventana_azul_');
  const esFondo=azul || nombre==='tienda';
  const c=tin.array;
  for(let i=0;i<p.count;i++){
    const j=i*4+3, t=c[j]&63;
    if(esFondo && t===OSCURO && p.getZ(i)*paso<-.87 && g.attributes.normal.getZ(i)>.99){
      c[j]=azul?CUARTO:FONDO;
    }
    if(!((c[j]&63)===VIDRIO || c[j]===CUARTO))continue;
    iz=Math.min(iz,p.getX(i)); de=Math.max(de,p.getX(i));
    inf=Math.min(inf,p.getY(i)); sup=Math.max(sup,p.getY(i));
  }
  if(iz>=de || inf>=sup)return;
  for(let i=0;i<p.count;i++){
    const t=c[4*i+3]&63;
    if(t===VIDRIO || t===CUARTO)l.setXY(i,(p.getX(i)-iz)/(de-iz),(p.getY(i)-inf)/(sup-inf));
  }
}

function ampliacion() {
  const p=[], n=[], u=[], c=[], i=[], tornoUV=[];
  function cara(color,k,A,B,C,D) {
    const j=p.length/4, x=B[0]-A[0],y=B[1]-A[1],z=B[2]-A[2];
    const a=C[0]-A[0],b=C[1]-A[1],d=C[2]-A[2],nx=y*d-z*b,ny=z*a-x*d,nz=x*b-y*a;
    const s=127/(Math.hypot(nx,ny,nz)||1);
    for(const q of [A,B,C,D]){
      p.push(...q,31200);
      tornoUV.push(0,0);
      n.push(Math.round(s*nx), Math.round(s*ny), Math.round(s*nz),0);
      u.push(Math.round(q[0]*1024),Math.round(q[1]*1024));
      c.push(color>>16,(color>>8)&255,color&255,k);
    }
    i.push(j,j+1,j+2,j,j+2,j+3);
  }
  // Caras expuestas de un listón adosado a la pared o a la carpintería.
  function liston(x,y,z,w,h,f,color,k) {
    const a=x-w/2,b=x+w/2,r=y-h/2,t=y+h/2,d=z-f;
    const A=[a,r,z],B=[b,r,z],C=[b,t,z],D=[a,t,z];
    const E=[a,r,d],F=[b,r,d],G=[b,t,d],H=[a,t,d];
    cara(color,k,A,B,C,D);
    cara(color,k,B,F,G,C); cara(color,k,E,A,D,H);
    cara(color,k,D,C,G,H); cara(color,k,E,F,B,A);
  }
  // Perfil de revolución en Y. Cada franja admite un esmalte distinto.
  function torno(x,y,z,perfil,r,colores,k,lados) {
    function v(l,j) {
      const a=2*Math.PI*j/lados;
      return [x+r*perfil[l][0]*Math.cos(a),y+r*perfil[l][1],z+r*perfil[l][0]*Math.sin(a)];
    }
    for(let l=0;l<perfil.length-1;l++)for(let j=0;j<lados;j++) {
      cara(colores[l]??colores[0],k,v(l,j),v(l+1,j),v(l+1,j+1),v(l,j+1));
      if(k!==CERAMICA)continue;
      for(let vtx=0;vtx<4;vtx++){
        const fila=l+(vtx===1 || vtx===2?1:0), vuelta=(j+(vtx>1?1:0))/lados;
        const t=tornoUV.length-8+vtx*2;
        tornoUV[t]=Math.round(vuelta*65535);
        tornoUV[t+1]=Math.round(perfil[fila][1]/1.68*65535);
        // Continuidad de la normal alrededor de la panza. El borde del
        // cuello y la boca conservan el quiebre de la pasta cocida.
        if(l>=3)continue;
        const a=perfil[Math.max(0,fila-1)],b=perfil[Math.min(fila+1,3,perfil.length-1)];
        const dy=b[1]-a[1], dr=b[0]-a[0], s=127/Math.hypot(dy,dr);
        const eje=n.length-16+vtx*4, angulo=vuelta*2*Math.PI;
        n[eje]=Math.round(s*dy*Math.cos(angulo));
        n[eje+1]=Math.round(-s*dr);
        n[eje+2]=Math.round(s*dy*Math.sin(angulo));
      }
    }
  }
  function unir(g,paso) {
    const nv=g.attributes.position.count;
    for(let j=0;j<p.length;j++)if((j&3)!==3)p[j]=Math.round(p[j]/paso);
    function suma(attr,datos) {
      const a=attr.array,b=new a.constructor(a.length+datos.length);
      b.set(a); b.set(datos,a.length); attr.array=b; attr.count=b.length/attr.itemSize;
    }
    // position y pw referencian un mismo atributo, al igual que normal y nq.
    suma(g.attributes.position,p); suma(g.attributes.normal,n); suma(g.attributes.tin,c);
    suma(g.attributes.uvr,u); suma(g.attributes.uvl,tornoUV);
    suma(g.index,i.map(t=>t+nv));
  }
  return { liston, torno, unir };
}

function artesania({liston,torno},cerca) {
  // El hueco original mide 1,84 m libres y 98 cm de fondo. El expositor ocupa
  // 76 cm y acaba 22 cm detrás del umbral, sin alterar la acera.
  const palo=0x703f27, laton=0xd3a250, crema=0xffe9b1;
  const esmaltes=[0x378479,0xa7412c,0xe8c48c,0x345883,0xbc612b];
  const jarra=[[.51,0],[.96,.53],[.95,.98],[.46,1.48],[.54,1.68],[.36,1.68],[.25,1.46]];
  const florero=[[.58,0],[.94,.32],[1,.74],[.31,1.28],[.35,1.68],[.22,1.68],[.19,1.4]];
  function vasija(x,y,z,r,k) {
    const cuerpo=k%2?florero:jarra;
    const molde=cerca?cuerpo:[cuerpo[0],cuerpo[2],cuerpo[4]];
    torno(x,y,z,molde,r,[esmaltes[k],esmaltes[k],esmaltes[k],crema,laton,0x452417],CERAMICA,cerca?8:5);
  }
  for(const lado of [-1,1])liston(.725*lado,1.39,-.69,.071,1.24,.27,palo,NOGAL);
  for(let j=0;j<3;j++) {
    const y=.83+.41*j;
    liston(0,y,-.66,1.62,.052,.3,palo,NOGAL);
    liston(0,y-.008,-.656,1.6,.012,.006,laton,METAL);
    for(let i=0;i<5;i++){
      const r=.115+.035*((2*i+j)%3)*.5;
      vasija((i-2)*.268,y+.026,-.812,r,(3*j+i)%esmaltes.length);
    }
  }
  liston(0,.371,-.245,1.67,.758,.315,palo,NOGAL);
  liston(0,.77,-.22,1.75,.063,.39,0xad7648,NOGAL);
  liston(0,.463,-.24,1.5,.436,.01,0xdc9d64,TEJIDO);
  vasija(-.41,.802,-.415,.17,4);
  vasija(.33,.802,-.405,.135,0);
  for(const lado of [-1,1]){
    liston(.38*lado,2.17,-.465,.015,.272,.016,palo,NOGAL);
    torno(.38*lado,1.992,-.475,[[1,0],[.36,.72],[.26,.95]],.162,[0xac6527,laton],METAL,cerca?10:6);
    torno(.38*lado,1.966,-.475,[[.06,0],[1,.19],[1,.29]],.143,[crema],BOMBILLA,cerca?10:6);
  }
}

const HERRAJES={
  puerta_dos:[.58,.86,1.565,2.255],
  puerta_angosta:[.492,.795,1.63,2.33],
  puerta_tablas:[.695,.26,1.62,2.32],
  puerta_tres:[.817,.79,1.565,2.215]
};
function herreria({liston},nombre) {
  const [semiancho,...filas]=HERRAJES[nombre];
  for(const s of [-1,1])for(const y of filas){
    const x=semiancho-.026;
    liston(s*(x-.103),y,.011,.219,.044,.015,0x625141,METAL);
    liston(s*(x-.019),y,.014,.038,.096,.017,0x50443c,METAL);
    liston(s*(x-.195),y,.014,.037,.061,.017,0x594635,METAL);
    for(const u of [.019,.112,.195])
      liston(s*(x-u),y,.02,.015,.015,.01,0xcd9951,METAL);
  }
}

export function vestirPieza(g,nombre,nivel,paso) {
  if(/^(puerta|ventana|tienda)/.test(nombre))hueco(g,nombre,paso);
  if(nombre==='tienda' || (nivel===0 && Object.hasOwn(HERRAJES,nombre))){
    const a=ampliacion();
    if(nombre==='tienda')artesania(a,nivel===0);
    else herreria(a,nombre);
    a.unir(g,paso);
  }
}

// El vidrio comparte una habitación completa por vano. Las molduras, los
// junquillos y las rejas originales cubren el cálculo de interior por profundidad.
export const HABITACION = `
#ifdef PIEZA
vec3 cuartoRonda(vec3 mirada, vec3 cara, vec2 anchoPixel){
  float luz = smoothstep(.08+.62*vSem,.27+.62*vSem,noche)*step(vSem,.78);
  vec3 lampara = mix(vec3(1.,.46,.16),vec3(1.,.79,.48),fract(vSem*11.7));
  vec3 tono = mix(vec3(.087,.068,.052),vec3(.046,.075,.081),fract(vSem*16.4));
  vec3 media = mix(tono,vec3(.015,.018,.025),noche)+lampara*(.19+.29*vSem)*luz;
  float detalle = (1.-smoothstep(24.,46.,dcR))*step(.5,calidadFx);
  if(detalle<.001) return media;

  vec2 u=clamp(vL,vec2(0.),vec2(1.));
  // Hasta la primera pared, techo o suelo. La tela está a menor profundidad.
  vec2 ray=vec2(dot(mirada,tW),dot(mirada,bW))*vec2(.78,.59)/max(.14,dot(-mirada,cara));
  vec2 tramo=(.5+sign(ray)*(.5-u))/max(abs(ray),vec2(.0001));
  float top=min(tramo.x,tramo.y), fondo=min(.82,top);
  vec2 p=u+ray*fondo;
  float borr=clamp(max(anchoPixel.x,anchoPixel.y)*.83,.003,.09);
  float techo=smoothstep(.988-borr,1.,p.y);
  float costado=1.-smoothstep(.0,.024+borr,min(p.x,1.-p.x));
  float occlusion=.64+.36*smoothstep(.0,.18,min(min(p.x,1.-p.x),p.y));
  vec3 pared=media*(.74+.34*p.y)*occlusion;
  pared*=1.-.33*costado+.61*techo;
  pared*=.46+.54*smoothstep(.055,.115,p.y);

  // Pantalla de una lámpara suspendida. Parte de la habitación queda en penumbra.
  float xx=.24+.52*fract(vSem*17.9);
  vec2 a=u+ray*.40-vec2(xx,.68);
  float seta=abs(a.x)-(.087-.44*a.y);
  float pantalla=(1.-smoothstep(.042,.042+borr,abs(a.y)))*(1.-smoothstep(0.,borr,seta));
  float cable=(1.-smoothstep(.004,.004+borr,abs(a.x)))*step(.04,a.y);
  float libre=smoothstep(.38,.43,fondo);
  pared*=1.-.59*cable*libre;
  pared+=lampara*luz*.43*exp(-18.*dot(a,a))*libre;
  pared=mix(pared,(media*.72+lampara*(.07+luz*1.08)),pantalla*libre);

  // Dos hojas de lino con recogida desigual y un dobladillo bordado.
  vec2 c=u+ray*.068;
  float ancho=.12+.25*fract(13.1*vSem)+.11*pow(abs(2.*c.y-1.),2.);
  float eje=abs(c.x-.5-.057*sin(vSem*38.));
  float lino=smoothstep(.5-ancho-borr,.5-ancho+borr,eje)*smoothstep(.035,.08,c.y);
  float ond=sin(eje*109.+2.*c.y+4.*ancho);
  float banda=1.-smoothstep(.012,.012+borr,abs(c.y-.107));
  vec3 tela=mix(vec3(1.,.76,.53),vec3(.80,.83,.76),fract(vSem*23.));
  tela*=.028+.145*(1.-noche)+.46*luz;
  tela*=mix(vec3(1.),lampara,.72*luz);
  tela*=(1.+.27*ond*(1.-smoothstep(.008,.032,borr))-.39*banda);
  pared=mix(pared,tela,lino*.91);
  float borde=min(min(u.x,1.-u.x),min(u.y,1.-u.y));
  pared*=.45+.55*smoothstep(.0,.075,borde);
  return mix(media,pared,detalle);
}
#endif
`;

export const OFICIO = `
#ifdef PIEZA
if(K==5 && dcR<25. && calidadFx>.5) {
  // Fibras largas, juntas de tablones y claros del barniz en las aristas.
  vec2 rate=vec2(5.3,.38);
  float vetas=textureGrad(ruido,(vU+vec2(vSem))*rate,gx*rate,gy*rate).g;
  float fin=1.-smoothstep(.006,.02,max(abs(gx.x),abs(gy.x)));
  float linea=vU.x*8.6+.035*(vetas-.5);
  float veta=sin((linea+vetas*.09)*46.);
  float lam=fract(floor(linea)*.618+vSem);
  float brillo=(.23*lam+.14*vetas-.14+.068*fin*veta)*(1.-smoothstep(12.,25.,dcR));
  base*=1.+brillo;
  base+=vC*vec3(.048,.035,.021)+vec3(.006,.0035,.0018);
  nT.x+=.035*fin*veta;
  rugo=clamp(rugo-.22*brillo,.26,.79);
}
if(K==19) {
  if(vC.r>vC.g) {
    // El pigmento se conserva en los dos niveles de cada maceta.
    vec3 flor=mix(vec3(.92,.045,.058),vec3(1.,.17,.39),fract(vSem*11.2));
    base=mix(flor,vec3(.97,.73,.49),step(.83,vSem));
  } else base*=mix(vec3(.64,.87,.63),vec3(1.17,1.28,.91),vSem);
}
if(K==24) {
  float sombra=.66+.34*smoothstep(.62,1.73,vU.y);
  base=vec3(.21,.117,.063)*sombra;
}
if(K==25) {
  base=mix(base,base.bgr*.75,step(.55,fract(vSem*8.6))*smoothstep(.055,.18,abs(base.r-base.b)));
  float nitidez=1.-smoothstep(.008,.034,max(length(gx),length(gy)));
  // Bandas torneadas y pigmento bajo la cubierta de esmalte.
  vec2 greca=abs(fract(vec2(11.*vL.x,3.6*vL.y))-.5);
  float banda=1.-smoothstep(.091,.118,abs(vL.y-.415));
  float dibujo=1.-smoothstep(.056,.13,abs(greca.x+greca.y-.33));
  float filo=1.-smoothstep(.016,.043,abs(abs(vL.y-.415)-.134));
  vec3 tinte=mix(vec3(.83,.61,.25),vec3(.92,.83,.61),vSem);
  base=mix(base,tinte,nitidez*(.68*filo+banda*(.07+.72*dibujo)));
  base*=.54+.55*smoothstep(.06,.79,vL.y);
  rugo=.22+.036*nitidez*sin(127.*vL.y);
}
if(K==26){
  vec2 escala=vec2(.82,18.);
  float veta=textureGrad(ruido,vU*escala,gx*escala,gy*escala).g;
  base*=.49+.49*veta;
}
if(K==27) {
  // Tapiz tejido en rombos sobre el mostrador.
  vec2 hilo=abs(fract(vU*vec2(4.,4.6))-.5);
  float rombo=hilo.x+hilo.y;
  vec3 hiloA=mix(vec3(.029,.168,.155),vec3(.36,.042,.021),step(.5,vSem));
  base=mix(hiloA,vec3(.81,.48,.21),smoothstep(.28,.34,rombo)-smoothstep(.51,.56,rombo));
  base=mix(base,vec3(.89,.78,.55),1.-smoothstep(.10,.16,rombo));
}
#endif
`;
