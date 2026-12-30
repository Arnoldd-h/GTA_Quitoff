// Acabados de Quito. Canales RG de normal tangente, B de albedo relativo y
// A de rugosidad. El patrón fino se repite en metros, las manchas largas en la fachada.
import * as THREE from 'three';

const LADO=256;
const limita=x=>Math.max(0,Math.min(1,x));

export function placasMaterial() {
  const n=LADO, N=n*n, tonos=new Uint8Array(N*4*4);
  const h=new Float32Array(N), color=new Float32Array(N), aspereza=new Float32Array(N);
  let estado=247199;
  const azar=()=>((estado=Math.imul(estado,1664525)+1013904223)>>>0)/4294967296;
  function campo(pasos) {
    const a=Float32Array.from({length:pasos*pasos},()=>azar()-.5);
    const r=new Float32Array(N);
    for(let j=0,k=0;j<n;j++){
      const y=j*pasos/n, f=y-Math.floor(y), v=f*f*(3-2*f);
      const p=Math.floor(y)*pasos, q=((Math.floor(y)+1)%pasos)*pasos;
      for(let i=0;i<n;i++,k++){
        const x=i*pasos/n, b=Math.floor(x), c=(b+1)%pasos,t=x-b, u=t*t*(3-2*t);
        r[k]=(a[p+b]*(1-u)+a[p+c]*u)*(1-v)+(a[q+b]*(1-u)+a[q+c]*u)*v;
      }
    }
    return r;
  }
  // Ruido periódico de cuatro escalas. La pintura se erosiona en los mismos
  // puntos en que se ve el árido del fondo y cambia la respuesta de la luz.
  const a=campo(4), b=campo(13), c=campo(49), d=campo(116);
  for(let capa=0;capa<4;capa++){
    for(let i=0;i<N;i++){
      const grano=azar()-.5, mota=azar(), fondo=a[i]+b[i]*.57+c[i]*.28+d[i]*.15;
      if(capa===0){ // Cal sobre estuco, islas de pintura y pequeñas picaduras.
        const roto=limita((fondo+grano*.09-.385)*17), poro=mota>.985?.28:0;
        h[i]=c[i]*.074+d[i]*.093+grano*.075-roto*.29-poro;
        color[i]=.55+.28*fondo+.13*grano-.33*roto-poro;
        aspereza[i]=.71+.19*roto+.16*d[i];
      } else if(capa===1){ // Hormigón colado. Poros y pequeñas improntas del encofrado.
        const poro=limita((-c[i]-.5*d[i]-.4*grano-.43)*12), veta=.5*b[i]+.46*d[i];
        h[i]=c[i]*.15+veta*.14+grano*.19-.29*poro;
        color[i]=.5+.38*veta+.3*fondo+.28*grano-.31*poro;
        aspereza[i]=.74+.18*c[i]+.13*poro;
      } else if(capa===2){ // Pasta cocida de ladrillo y teja. Las juntas ya están en las UV originales.
        const inclusion=mota>.962?.29:mota<.031?-.24:0;
        h[i]=.12*c[i]+.18*d[i]+.18*grano+.34*inclusion;
        color[i]=.48+.31*fondo+.17*c[i]+.34*grano+inclusion;
        aspereza[i]=.78-.28*b[i]+.17*d[i];
      } else { // Zinc con marcas en sentido de laminación.
        const hebra=c[i%n]+d[i%n]*.4, oxido=limita((fondo-.4+grano*.14)*10);
        h[i]=hebra*.028+.02*grano+oxido*.08;
        color[i]=.57+hebra*.28+.11*d[i]-.27*oxido;
        aspereza[i]=.32+.19*hebra+.47*oxido;
      }
    }
    for(let y=0;y<n;y++) for(let x=0;x<n;x++){
      const i=y*n+x,k=4*(capa*N+i);
      const dx=h[y*n+(x+n-1)%n]-h[y*n+(x+1)%n];
      const dy=h[(i+N-n)%N]-h[(i+n)%N];
      const s=.5/Math.sqrt(1+dx*dx+dy*dy);
      tonos[k]=Math.round(255*(.5+s*dx)); tonos[k+1]=Math.round(255*(.5+s*dy));
      tonos[k+2]=Math.round(255*limita(color[i])); tonos[k+3]=Math.round(255*limita(aspereza[i]));
    }
  }
  const m=new THREE.DataArrayTexture(tonos,n,n,4);
  m.wrapS=m.wrapT=THREE.RepeatWrapping;
  m.minFilter=THREE.LinearMipmapLinearFilter;
  m.magFilter=THREE.LinearFilter;
  m.generateMipmaps=true;
  m.needsUpdate=true;
  return m;
}

// Los muros se empaquetan como cuadriláteros verticales en 7_edificios.py.
// Interpolar distancias a los cuatro bordes mantiene las escorrentías en la pieza
// correcta incluso cuando la fachada está rotada o corta varias filas del atlas.
export function limitesMuro(e) {
  const p=e.ep, b=new Uint16Array(p.length);
  for(let i=0;i+15<p.length;i+=4) {
    if(p[i+3]>21 || e.en[i+1]!==0 || p[i+1]!==p[i+5] || p[i+9]!==p[i+13] ||
       p[i+9]<=p[i+1] || p[i]!==p[i+12] || p[i+2]!==p[i+14] ||
       p[i+4]!==p[i+8] || p[i+6]!==p[i+10] || p[i+3]!==p[i+15]) continue;
    const ancho=Math.round(Math.hypot(p[i]-p[i+4],p[i+2]-p[i+6])), alto=p[i+9]-p[i+1];
    b[i+1]=b[i+13]=ancho;
    b[i+4]=b[i+8]=ancho;
    b[i+3]=b[i+7]=alto;
    b[i+10]=b[i+14]=alto;
    i+=12;
  }
  return new THREE.BufferAttribute(b,4);
}

let placas;
export function vincularOficios(shader) {
  shader.uniforms.materiaQ={value:placas??=placasMaterial()};
  shader.vertexShader=shader.vertexShader
    .replace('#include <common>','#include <common>\nattribute vec4 distQ; varying vec4 vBordeQ;')
    .replace('#include <begin_vertex>','#include <begin_vertex>\nvBordeQ=distQ*modelMatrix[0][0];');
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>',
    '#include <common>\nuniform highp sampler2DArray materiaQ; varying vec4 vBordeQ;');
}

export const ACABADO_Q = `
  // Se evita introducir una segunda trama de juntas sobre el atlas horneado.
  float masaQ=(1.-panel)*smoothstep(.08,.47,rugo);
  float detalleQ=(1.-smoothstep(18.,55.,dc))*masaQ;
  if(calidadFx>.5 && detalleQ>.005){
    bool zincQ=capaF==24.;
    bool arcillaQ=capaF==22. || ((capaF==4. || capaF==9.) && tx.r>tx.b*1.24);
    float tipoQ=zincQ?3.:arcillaQ?2.:((capaF>=12. && capaF<=16.) || capaF==7. || capaF>22.)?1.:0.;
    float escalaQ=tipoQ==2.?1.26:tipoQ==3.?.56:.89;
    vec2 dirQ=techo?vUvf*6.:u;
    dirQ=dirQ*escalaQ+fract(vSem*vec2(.6759,.2468));
    vec4 matQ=textureGrad(materiaQ,vec3(dirQ,tipoQ),escalaQ*(techo?fx*6.:ux),escalaQ*(techo?fy*6.:uy));
    float pigmentoQ=matQ.b-.5;
    float fuerzaQ=detalleQ*(.77+.23*step(1.5,calidadFx));
    nm+=(matQ.rg*2.-1.)*fuerzaQ*(techo?.53:.43);
    co*=1.+fuerzaQ*pigmentoQ*vec3(.46,.52,.57);
    rugo=mix(rugo,matQ.a,fuerzaQ*(1.-.75*aguaF)*.57);
    ocl*=1.-fuerzaQ*smoothstep(.13,.46,-pigmentoQ)*.20;
  }
  if(calidadFx>.5 && dc<105. && masaQ>.035){
    float pesoQ=(1.-smoothstep(54.,105.,dc))*masaQ;
    // Temperatura de cocción por pieza, ceniza y musgo en el canal de la cubierta.
    if(capaF==22.){
      vec2 baldosa=vUvf*vec2(24.,16.);
      float granoQ=fbmH(floor(baldosa)+vSem);
      float arcilla=1.-smoothstep(.012,.042,max(length(fx),length(fy)));
      float junta=(1.-smoothstep(.01,.17,abs(fract(baldosa.x)-.03)))*arcilla;
      float musgo=smoothstep(.52,.75,rz.y*.6+rz.x*.4)*(.35+.65*junta);
      co*=mix(vec3(1.),mix(vec3(1.06,.93,.83),vec3(.94,1.,1.03),granoQ)*
        (1.-.17*junta)*mix(vec3(1.),vec3(.63,.81,.66),musgo),pesoQ*arcilla);
      rugo=mix(rugo,.88,.27*musgo*pesoQ);
    }else if(!techo && vBordeQ.z+vBordeQ.w>.08){
      float margen=min(vBordeQ.x,vBordeQ.y);
      float arriba=vBordeQ.w;
      float bajo=vBordeQ.z;
      float fachadaQ=fract(vSem*.7139);
      float trazo=textureGrad(ruido,u*vec2(.23,.013)+vSem*.082,ux*vec2(.23,.013),uy*vec2(.23,.013)).r;
      float rastro=smoothstep(.43,.76,trazo+.18*(rz.w-.5));
      float linea=(1.-smoothstep(0.,.18,margen))*.078;
      float gota=exp(-arriba*(1.3+fachadaQ))*(.098+.26*rastro);
      // Un zócalo y una medianera admiten salitre. El resto conserva el color de la planta.
      float zocalo=(capaF>=16.?1.:0.)*(1.-smoothstep(.07,.62,bajo+.21*(trazo-.5)));
      float humedad=zocalo*(.15+.26*rastro)+gota;
      vec3 calQ=mix(vec3(.988,.972,.94),vec3(1.036,1.027,1.015),fachadaQ);
      vec3 marcaQ=calQ*(1.+linea-humedad*(.69+.43*mojado)*vec3(1.03,.94,.82));
      co*=mix(vec3(1.),marcaQ,pesoQ);
      ocl*=1.-pesoQ*(.13*exp(-arriba*9.)+.08*zocalo);
      rugo=mix(rugo,.46,pesoQ*humedad*mojado);
    }
  }`;
