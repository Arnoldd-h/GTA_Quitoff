// Los atlas de fachada abarcan cuatro vanos por cuatro pisos de 3,2 m.
// El alfa de cada texel distingue el cristal de la pared y los junquillos.
// El vano completo comparte una habitación, incluso cuando tiene varias hojas.
export const HABITACIONES = `
float azarVano(vec3 clave) {
  vec3 a=fract(clave*vec3(.1271,.1137,.1597));
  a+=dot(a,a.zxy+19.23);
  return fract((a.x+a.y)*a.z);
}

// Máscara antialias para cuadros, mobiliario y luminarias.
float rectVano(vec2 p,vec2 centro,vec2 radio,float aa) {
  vec2 d=abs(p-centro)-radio;
  return 1.-smoothstep(-aa,aa,max(d.x,d.y));
}

// Desde el cristal, se sigue el rayo hasta la primera pared, techo o piso.
// La coordenada U crece en sentido TF. El recorrido y las cortinas son métricos.
vec3 fondoVano(vec2 uv,vec2 pendiente,vec3 azar,float aa,bool oficina) {
  float fondo=2.7+azar.x*1.1;
  vec2 bordes=mix(uv,1.-uv,step(vec2(0.),pendiente));
  vec2 tope=bordes/max(abs(pendiente),vec2(.00001));
  float t=min(min(tope.x,tope.y),fondo);
  vec2 q=uv+pendiente*t;
  float z=t/fondo;
  bool lateral=t==tope.x;
  bool horizontal=t==tope.y;
  vec2 pared=lateral?vec2(z,q.y):q;
  vec3 pintura=mix(vec3(.88,.78,.63),vec3(.47,.65,.70),azar.z);
  vec3 ambiente;
  if(horizontal) {
    vec2 plano=vec2(q.x,z);
    if(pendiente.y>0.) {
      float lampara=rectVano(plano,vec2(.5,.45),oficina?vec2(.29,.051):vec2(.11,.083),aa);
      vec2 caida=plano-vec2(.5,.45);
      ambiente=vec3(.56,.54,.50)+vec3(1.,.92,.80)*(.29/(1.+22.*dot(caida,caida))+lampara*1.28);
    } else ambiente=vec3(.16,.105,.072)*(.82+.18*q.x);
  } else {
    float luz=.42+.46*pared.y+.12*(1.-z);
    if(lateral) luz*=.66+.24*azar.x;
    vec2 c=vec2(.30+.38*azar.y,.56);
    float marco=rectVano(pared,c,vec2(.156,.123),aa);
    float lamina=rectVano(pared,c,vec2(.135,.10),aa);
    vec2 paisaje=(pared-c)/vec2(.135,.10);
    float pico=.68-1.11*abs(paisaje.x+.30-.6*azar.z);
    float montana=1.-smoothstep(pico-aa*6.,pico+aa*6.,paisaje.y);
    vec3 cielo=mix(vec3(.29,.59,.70),vec3(.93,.50,.24),azar.y);
    vec3 cerro=mix(vec3(.066,.15,.19),vec3(.92,.85,.68),smoothstep(.24,.42,paisaje.y));
    vec3 laminaQ=mix(cielo,cerro,montana);
    laminaQ=mix(laminaQ,vec3(.036,.118,.102),1.-smoothstep(-.64,-.37,paisaje.y+.23*abs(paisaje.x)));
    ambiente=pintura*luz*(1.-.78*marco)+lamina*laminaQ;
    ambiente*=.65+.35*smoothstep(0.,.12,min(pared.x,1.-pared.x));
  }
  // Un plano de mobiliario a media profundidad. Queda oculto por las paredes.
  vec2 m=uv+pendiente*1.35;
  float mesa=rectVano(m,vec2(.5,.205),vec2(.36,.043),aa);
  float x=.28+.42*azar.z;
  float mueble;
  if(oficina || azar.x>.58){
    float equipo=rectVano(m,vec2(x,.383),vec2(.12,.084),aa);
    float peana=rectVano(m,vec2(x,.267),vec2(.016,.064),aa);
    mueble=max(peana,equipo);
  }else{
    // Lámpara de mesa con pantalla cónica. Queda tras el velo de la cortina.
    vec2 a=m-vec2(x,.424);
    float pantalla=(1.-smoothstep(.073-aa,.073+aa,abs(a.y)))*
                   (1.-smoothstep(.081-aa,.081+aa,abs(a.x)+.35*a.y));
    mueble=max(rectVano(m,vec2(x,.292),vec2(.009,.067),aa),
               rectVano(m,vec2(x,.26),vec2(.047,.015),aa));
    ambiente+=vec3(1.,.66,.32)*step(1.35,t)*(.68*pantalla+.35*exp(-36.*dot(a,a)));
  }
  ambiente*=1.-step(1.35,t)*max(.81*mesa,.82*mueble);

  // En oficinas, estores a distintas alturas. En las casas, paños laterales.
  vec2 tela=uv+pendiente*.115;
  float rasgo=1.-smoothstep(.009,.026,aa);
  float velo,pliegue;
  if(oficina) {
    velo=smoothstep(.48+.5*azar.y-aa,.48+.5*azar.y+aa,tela.y);
    pliegue=.81+.16*rasgo*cos(176.*tela.y);
  } else {
    float hueco=.085+.29*azar.x;
    velo=smoothstep(hueco-aa,hueco+aa,abs(tela.x-(.44+.12*azar.y)));
    pliegue=.87+.19*rasgo*cos(tela.x*138.);
  }
  vec3 lino=mix(vec3(.75,.56,.36),vec3(.88,.87,.80),azar.z);
  return mix(ambiente,lino*pliegue,velo*.84*step(.115,t));
}

void trasCristal(vec3 atlas,float distancia,float aa,inout vec3 base,inout vec3 emision) {
  float mascara=smoothstep(.18,.62,vid);
  if(mascara<.001 || capaF>21.5) return;
  bool local=capaF>16.5, oficina=capaF>11.5 && capaF<15.5;
  float radio=calidadFx>1.5?64.:38.;
  float detalle=calidadFx>.5 && !local ? (1.-smoothstep(.5*radio,radio,distancia))*(1.-smoothstep(.03,.09,aa)):0.;
  if(detalle<=0. && noche<.01) return;
  vec2 vano=vUvf*4.;
  vec2 id=floor(vano);
  float casa=floor(vSem+.5)+dot(floor(nwF.xz*7.+.5),vec2(11.,23.));
  // Las ventanas vecinas de un mismo piso tienden a estar ocupadas juntas.
  float grupo=azarVano(vec3(floor(id.x*.5),id.y,casa+3.));
  float individual=azarVano(vec3(id,casa+73.));
  float ocupada=step(mix(individual,grupo,.38),local?.67:(oficina?.39:.48));
  float inicio=.03+.33*grupo;
  float encendido=ocupada*smoothstep(inicio,inicio+.56,noche);
  vec3 tono=mix(vec3(1.,.65,.33),vec3(.77,.88,1.),oficina?.69+.31*grupo:.33*grupo);
  if(local && vP.z<900.) {
    float cartel=fract(grupo*47.);
    tono=cartel<.16?vec3(1.,.26,.62):cartel<.30?vec3(.22,.85,1.):tono;
  }
  vec3 luz=vec3(.16+.62*atlas.g);
  if(detalle>0.) {
    vec3 r=vP-cameraPosition;
    float frente=max(-dot(r,nwF),.001);
    vec2 pendiente=vec2(dot(r,TF),r.y)/(frente*vec2(3.5,3.2));
    vec3 azar=fract(vec3(37.21,91.17,27.81)*individual+grupo);
    vec3 sala=fondoVano(fract(vano),pendiente,azar,max(.002,aa*.58),oficina);
    // El tejido claro ya horneado en el cristal deja pasar menos luz del fondo.
    float vis=detalle*(.88-.44*smoothstep(.15,.39,atlas.r));
    base=mix(base,sala*vec3(.145,.169,.197),vis*mascara);
    luz=mix(luz,sala*(.54+.41*atlas.g),vis);
  }
  emision+=mascara*encendido*tono*luz*(.83+.8*fract(individual*57.));
}
`;

export const ILUMINAR_VANOS = `
if(noche>.01) totalEmissiveRadiance+=diffuseColor.rgb*farolas(vP,nwF)*noche*1.25;
vec2 huellaVano=4.*(abs(fx)+abs(fy));
trasCristal(tx.rgb,dc,max(huellaVano.x,huellaVano.y),diffuseColor.rgb,totalEmissiveRadiance);
`;
