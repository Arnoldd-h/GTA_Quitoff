// Ciudad por teselas de 256 m: suelo, marcas, edificios, cables, vista lejana y montanas.
import * as THREE from 'three';
import { binario, TAM } from './datos.js';

export const U = {  // uniformes compartidos
  noche: { value: 0 }, luzM: { value: null }, luzO: { value: new THREE.Vector4(0, 0, 384, 0) }, mojado: { value: 0 }, tiempo: { value: 0 }, horizonte: { value: new THREE.Color(0xbfd3e6) }, cenit: { value: new THREE.Color(0x4a7fc0) }, soldir: { value: new THREE.Vector3(0, 1, 0) },
  facC: { value: null }, facN: { value: null }, facCg: { value: null }, facNg: { value: null }, corte: { value: new THREE.Vector3() }, sueC: { value: null }, sueN: { value: null }, desg: { value: null }, ruido: { value: null }, detal: { value: null },
  marcoI: { value: null }, marcoT: { value: null }, marcoD: { value: null }, ranura: { value: null }, cargadas: { value: null }, aerea: { value: null }, colorSol: { value: new THREE.Color(1, 1, 1) },
};

// luz de las farolas: rejilla de 384 m alrededor del jugador con intensidad y altura del pie
export const LUZ = `uniform sampler2D luzM; uniform vec4 luzO;
vec3 farolas(vec3 p, vec3 n){ vec2 q=(p.xz+n.xz*1.2-luzO.xy)/luzO.z+.5; if(q.x<.01||q.y<.01||q.x>.99||q.y>.99) return vec3(0.); vec2 l=texture2D(luzM,q).rg; float h=p.y-luzO.w-l.g/max(l.r,.002); return vec3(1.,.69,.37)*min(l.r,1.7)*smoothstep(13.,1.5,h)*smoothstep(-6.,-1.,h)*(.35+.65*clamp(n.y+.55,0.,1.)); }`;
const CIELO = LUZ + `
uniform float noche, mojado, tiempo; uniform vec3 horizonte, cenit, soldir, colorSol;
vec3 cieloEn(vec3 r){ float h=max(r.y,0.); vec3 c=mix(horizonte,cenit,smoothstep(0.,.55,h)); c+=colorSol*pow(max(dot(r,soldir),0.),90.)*1.6; return r.y<0.? mix(c,vec3(.16,.16,.17)*(1.-noche*.8),min(1.,-r.y*5.)) : c; }`;
function parchar(m, { vp = '', v = '', fp = '', mapa = '', normal = '', emite = '', fin = '', proy = '' }, clave) {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U); m.userData.s = s;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + vp).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + v).replace('#include <project_vertex>', '#include <project_vertex>\n' + proy);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + CIELO + fp).replace('#include <map_fragment>', mapa).replace('#include <normal_fragment_maps>', normal || '#include <normal_fragment_maps>')
      .replace('#include <emissivemap_fragment>', emite).replace('#include <opaque_fragment>', fin + '\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => clave; return m;
}

export function materiales() {
  const suelo = parchar(new THREE.MeshLambertMaterial(), {
    vp: 'attribute float capa; uniform sampler2D ranura; varying float vCapa, vRan; varying vec3 vP, vNw; varying vec2 vLo;',
    v: 'vCapa=capa; vP=(modelMatrix*vec4(transformed,1.)).xyz; vNw=normal; vLo=transformed.xz*.01; vRan=texelFetch(ranura,ivec2(floor(modelMatrix[3].xz/256.+.5))+ivec2(13,15),0).r*255.;',
    fp: `uniform highp sampler2DArray sueC, sueN, marcoT, marcoD; uniform highp usampler2DArray marcoI; uniform sampler2D desg, ruido; varying float vCapa, vRan; varying vec3 vP, vNw; varying vec2 vLo;
      vec3 Tw, Bw; vec2 uvS, gx, gy; float capaS, brillo, fuN, charco;
      float h1(float n){ return fract(sin(n)*43758.5453); } vec2 h2(vec2 p){ return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453); }
      float escS(float c){ return c<1.5?4.: c<2.5?2.6: c<3.5?4.: c<4.5?6.: c<5.5?3.5: c<6.5?2.8: c<7.5?3.: c<8.5?9.: c<11.5?5.: c<12.5?2.4:5.; }
      void tramo(uint k,int sl,inout float m,inout vec4 A,inout vec4 B,inout int j){ if(k==0u) return; int i=int(k)-1; vec4 a=texelFetch(marcoT,ivec3(i,0,sl),0), b=texelFetch(marcoT,ivec3(i,1,sl),0); vec2 q=vLo-a.xy; float al=dot(q,a.zw), la=q.y*a.z-q.x*a.w, d=length(vec2(max(max(-al,al-b.x),0.),la))-b.y; if(d<m){ m=d; A=a; B=vec4(al+b.z,la,b.y,b.w); j=i; } }`,
    mapa: `capaS=floor(vCapa+.5); vec3 nw=normalize(vNw); bool pared=abs(nw.y)<.5, hex=capaS>11.5&&capaS<12.5, via=capaS<2.5||hex; float dc=length(vP-cameraPosition); vec2 px=dFdx(vP.xz), py=dFdy(vP.xz); vec3 Tp=normalize(vec3(nw.z,0.,-nw.x)+vec3(1e-5,0.,0.)); vec2 uw=vec2(dot(vP,Tp),vP.y), wx=dFdx(uw), wy=dFdy(uw);
      vec4 rz=texture(ruido,vP.xz/90.); vec2 um; if(pared){ Tw=Tp; Bw=vec3(0.,1.,0.); um=uw; gx=wx; gy=wy; } else { Tw=vec3(1.,0.,0.); Bw=vec3(0.,0.,-1.); um=vec2(vP.x,-vP.z); gx=vec2(px.x,-px.y); gy=vec2(py.x,-py.y); }
      if(capaS==7.&&!pared){ Tw=vec3(.6756,0.,-.7373); Bw=vec3(-.7373,0.,-.6756); um=vec2(dot(vP,Tw),dot(vP,Bw)); gx=vec2(dot(px,Tw.xz),dot(px,Bw.xz)); gy=vec2(dot(py,Tw.xz),dot(py,Bw.xz)); }   // losas de plaza giradas como las calles del Centro
      float de=2., dp=3., hay=0., libre=0., cruce=99., sem=.5; vec4 mz=vec4(0.); vec2 tx_=gx, ty_=gy;
      if(vRan>.5&&dc<170.&&capaS<9.5||vRan>.5&&dc<170.&&capaS>11.5){ int sl=int(vRan-.5); vec2 dd=textureLod(marcoD,vec3((vLo+1.)/258.,float(sl)),0.).rg; de=dd.r*4.-2.; dp=dd.g*3.;
        uvec2 k=texelFetch(marcoI,ivec3(clamp(ivec2(floor(vLo)),ivec2(0),ivec2(255)),sl),0).xy;
        if(k.x>0u&&(capaS<4.5||hex)){ float m=1e9; vec4 A=vec4(0.); int j=0; tramo(k.x,sl,m,A,mz,j); tramo(k.y,sl,m,A,mz,j); vec4 c=texelFetch(marcoT,ivec3(j,2,sl),0); hay=1.; sem=c.z; cruce=min(mz.x-c.x,c.y-mz.x); libre=clamp(cruce/6.,0.,1.);
          vec3 T=vec3(-A.w,0.,A.z), B=vec3(A.z,0.,A.w); tx_=vec2(dot(px,T.xz),dot(px,B.xz)); ty_=vec2(dot(py,T.xz),dot(py,B.xz));
          if(!pared&&capaS>1.5){ um=vec2(via?mz.y:mz.y-sign(mz.y)*mz.z,mz.x); Tw=T; Bw=B; gx=tx_; gy=ty_; } } }
      float e=escS(capaS), tono=1.; bool bord=capaS==3.&&(pared||de<.175&&hay>.5); uvS=um/e;
      if(bord) uvS=pared?vec2(um.x/4.,.04+fract(vP.y)*.045):vec2(.04+max(de,0.)*.25,mz.x/4.);
      else if(capaS==3.){ vec2 id=floor(um), h=h2(id+floor(sem*97.)), k=floor(h*4.); if(k.x==2.&&k.y==2.&&fract(h.x*91.7)>.35) k.x=3.; uvS=(um-id+k)/4.; tono=.92+.16*fract(h.x*7.3+h.y); }
      else if(capaS==4.){ vec2 id=floor(um/3.), h=h2(id+floor(sem*97.)); uvS=(um/3.-id+floor(h*2.))/2.; tono=.93+.14*fract(h.x*7.3+h.y); }
      gx/=e; gy/=e; vec3 co=textureGrad(sueC,vec3(uvS,capaS),gx,gy).rgb*tono; fuN=.85; float seco=capaS<1.5?.05:.02;
      if(capaS==5.||capaS==6.){ mat2 g2=mat2(.289,.229,-.229,.289); if(dc<150.) co=mix(co,textureGrad(sueC,vec3(g2*uvS+.3,capaS),g2*gx,g2*gy).rgb,(.30+.40*smoothstep(.42,.58,rz.z))*(1.-smoothstep(100.,150.,dc))); co*=.72+.56*rz.x; co=mix(co,co*vec3(1.35,1.12,.72),smoothstep(.45,.72,rz.y)*.65); co*=.86+.28*rz.w; }
      else co*=.86+.28*rz.y;
      float cerca=1.-smoothstep(105.,165.,dc);
      if(hay>.5&&via&&de<.05){
        float s=mz.x, t=mz.y, hw=mz.z, ca=mz.w, q=(fract((t+hw)/ca)-.5)*ca, ro=exp(-pow((abs(q)-.78)/.27,2.)), oil=exp(-q*q/.2), f=cerca*libre*(.35+1.1*rz.y); vec4 d=textureGrad(desg,vec2(t,s)/8.+sem*vec2(3.7,1.3),tx_/8.,ty_/8.);
        if(capaS<1.5){ co*=mix(1.,.80+.42*sem,cerca*libre);
          float z=floor(s/17.), hh=h1(z*12.99+sem*78.2+sign(t)*3.1); if(hh<.36){ float an=.7+1.3*h1(hh*17.3), lar=1.6+6.5*h1(hh*91.7); vec2 r=abs(vec2(t-sign(t)*hw*(.22+.5*h1(hh*33.)),s-(z+.5)*17.-(h1(hh*53.1)-.5)*8.))-vec2(an,lar)*.5; float m=max(r.x,r.y)+(d.a-.5)*.05, w=.012+dc*.0012; co=mix(co,co*(h1(hh*7.)<.75?.66:1.14),(1.-smoothstep(-w,w,m))*.9*cerca); co*=1.-.40*(1.-smoothstep(.008,.016+w,abs(m)))*cerca; fuN*=m<0.?.6:1.; }
          float gr=d.r*smoothstep(.47,.66,rz.z+(capaS<.5?-.05:.03)); co*=1.-.55*gr*cerca; float se=d.g*step(.62,h1(floor(s/31.)+sem*91.)); co=mix(co,vec3(.02),.72*se*cerca); co*=1.-.30*d.b*(.35+.65*oil)*cerca; co*=1.+(.09*ro-.17*oil)*f; seco+=.035*ro*f+.05*se; }
        else { co*=1.+(.10*ro-.13*oil)*f; co*=1.-.22*d.b*cerca; }
        float cu=smoothstep(-.75,-.02,de)*cerca; co=mix(co,vec3(.17,.15,.125)*(.55+.9*d.a),cu*.55*smoothstep(.25,.75,d.a*.6+rz.z*.5)); co*=1.-.34*exp(min(de,0.)*11.)*cerca; }
      if(bord){ co=co*1.04; float lado=sign(mz.y), am=step(h1(floor(sem*911.)+lado*7.),.62)*(1.-smoothstep(9.,9.15,cruce))*hay*step(-1.5,cruce); float gas=smoothstep(.30,.52,texture(desg,vec2(um.x+um.y,vP.y*3.+vP.x)*.35).a+.12*rz.z); co=mix(co,vec3(.60,.39,.03)*(.75+.5*rz.z),am*gas*.88); if(!pared) co*=1.-.5*smoothstep(.150,.170,de)*cerca; else co*=.92; }
      else if(!via&&hay>.5&&capaS==3.) co*=1.-.16*exp(-max(de-.17,0.)*7.)*cerca;
      if(!pared){ float b=exp(-dp*2.6)*cerca; co=mix(co,co*vec3(.70,.64,.55),clamp(b*1.4*(.35+rz.z),0.,1.)); co*=1.-.40*b; }
      charco=0.; bool duro=capaS<4.5||capaS==7.||capaS>11.5; if(mojado>.01&&duro&&!pared){ vec4 r2=texture(ruido,vP.xz/31.+.37); charco=smoothstep(0.,.022,r2.x*.6+r2.w*.4+(via&&hay>.5?.13*smoothstep(-1.2,-.1,de):0.)-mix(.86,.60,smoothstep(.9960,.9994,nw.y)))*mojado*cerca; fuN*=1.-.93*charco; co*=1.-.28*charco; }   // charcos solo en lo llano y junto al bordillo
      brillo=mojado*(duro?.34:.08); brillo=mix(brillo,1.,charco); if(capaS==10.) brillo=1.; co*=1.-.42*mojado*(capaS>9.5&&capaS<11.5?0.:1.); brillo=max(brillo,seco); diffuseColor.rgb*=co;`,
    normal: `{ float dl=length(vP-cameraPosition), lej=1.-smoothstep(80.,125.,dl); vec2 t=vec2(0.); if(lej>0.) t=(textureGrad(sueN,vec3(uvS,capaS),gx,gy).xy*2.-1.)*fuN*lej*(1.-mojado*.5*step(capaS,4.5));   // de lejos el relieve del suelo no se distingue
      if(bord) t*=.6; if(capaS==10.){ vec2 o1=texture(ruido,vP.xz/13.+tiempo*vec2(.010,.006)).xy-.5, o2=texture(ruido,vP.zx/5.1-tiempo*vec2(.013,-.009)).zw-.5, o3=texture(ruido,vP.xz/1.9+tiempo*vec2(-.03,.02)).wx-.5; float dc=length(vP-cameraPosition); t=(o1*.10+o2*.16+o3*.30*exp(-dc*.03))*.55/(1.+dc*.012); }
      vec3 n2=normalize(Tw*t.x+Bw*t.y+nw*sqrt(max(.12,1.-dot(t,t)))); normal=normalize((viewMatrix*vec4(n2,0.)).xyz); }`,
    emite: 'if(capaS==11.) totalEmissiveRadiance+=vec3(1.,.88,.62)*1.5; if(noche>.01) totalEmissiveRadiance+=diffuseColor.rgb*farolas(vP,nw)*noche*(1.+mojado)*1.5;',
    fin: `{ vec3 vd=normalize(vP-cameraPosition); vec3 nn=normalize(mix(nw,normalize((vec4(normal,0.)*viewMatrix).xyz),capaS==10.?1.:.25)); float f=pow(1.-max(dot(-vd,nn),0.),4.5); vec3 rf=reflect(vd,nn); outgoingLight=mix(outgoingLight,cieloEn(rf)*(capaS==10.?1.:mix(.26,.95,smoothstep(.06,.52,rf.y))),clamp(brillo*(.045+.86*f),0.,.92)); }`,   // en la calle, a ras de suelo se reflejan las casas, no el cielo
  }, 'suelo4');
  const pared = (cerca) => {
    const m = parchar(new THREE.MeshLambertMaterial(), {
      vp: 'attribute float capa, semilla; attribute vec2 uvf; attribute vec4 tinte; uniform vec3 corte; uniform float esCerca; varying float vCapa, vSem, vIx; varying vec2 vUvf; varying vec3 vTin, vP, vNw;', v: 'vCapa=capa; vIx=corte.z<.5?capa:esCerca>.5?capa-corte.x:capa<corte.x?capa:capa-corte.y; vSem=semilla; vUvf=uvf/512.; vTin=tinte.rgb; vP=(modelMatrix*vec4(transformed,1.)).xyz; vNw=normal;',
      fp: 'uniform highp sampler2DArray facC, facN; uniform sampler2D ruido; varying float vCapa, vSem, vIx; varying vec2 vUvf; varying vec3 vTin, vP, vNw; float vid; vec2 nm; float capaF; vec3 nwF, TF;',
      mapa: `capaF=floor(vCapa+.5); vec3 uvc=vec3(vUvf,floor(vIx+.5)); vec4 tx=texture(facC,uvc); nm=texture(facN,uvc).rg*2.-1.; vid=clamp(1.-2.*tx.a,0.,1.); vec3 tn=vTin*vTin*(.305306011*vTin+.682171111)+vTin*.012522878;
        nwF=normalize(vNw); TF=abs(nwF.y)>.97?vec3(1.,0.,0.):normalize(vec3(nwF.z,0.,-nwF.x)); bool techo=capaF>21.5; vec4 rz=texture(ruido,techo?vP.xz/53.:vec2(dot(vP,TF),vP.y*1.6)/41.+vSem*.137);
        if(capaF==22.){ float ed=fract(vSem*7.13); tn=mix(vec3(.47,.355,.30),vec3(.33,.30,.26),ed*ed)*(.82+.36*fract(vSem*3.71)); tn=mix(tn,tn*vec3(.62,.70,.60),smoothstep(.50,.85,rz.x*.55+rz.w*.35+ed*.25)*.75); }   // teja: barro que envejece, con musgo
        vec3 co=tx.rgb*mix(vec3(1.),tn,techo?1.:clamp(2.*tx.a-1.,0.,1.))*1.04; co*=mix(techo?.78+.44*rz.y:.87+.26*rz.y,1.,vid);
        if(capaF>16.5&&capaF<21.5){ float al=fract(vUvf.y*4.)*3.2; co*=mix(vec3(.60,.55,.48),vec3(1.),smoothstep(-.10,.85,al+(rz.z-.5)*.9)); } diffuseColor.rgb*=co;`,
      normal: `{ vec3 B=abs(nwF.y)>.97?vec3(0.,0.,-1.):normalize(cross(nwF,TF)); vec2 t=nm; if(capaF==22.) t.x=-t.x; normal=normalize((viewMatrix*vec4(normalize(TF*t.x+B*t.y+nwF*sqrt(max(.15,1.-dot(t,t)))),0.)).xyz); }`,
      emite: `if(noche>.01) totalEmissiveRadiance+=diffuseColor.rgb*farolas(vP,nwF)*noche*1.25; if(noche>.01&&vid>.3){ vec2 id=floor(vUvf*4.)+vec2(vSem*3.7,capaF); float h=fract(sin(dot(id,vec2(12.9898,78.233)))*43758.5453); float on=step(h,capaF>16.5?.55:.34); vec3 lz=mix(vec3(1.,.72,.38),vec3(.85,.93,1.),step(.72,fract(h*17.))); totalEmissiveRadiance+=lz*on*vid*noche*(.35+.65*fract(h*91.))*max(tx.g,.25)*1.5; }`,
      fin: `if(vid>.05){ vec3 vd=normalize(vP-cameraPosition); vec3 nn=normalize((vec4(normal,0.)*viewMatrix).xyz); float f=.16+.84*pow(1.-max(dot(-vd,nn),0.),3.); outgoingLight=mix(outgoingLight,cieloEn(reflect(vd,nn)),vid*f*(capaF>16.5?.38:.8)); }`,
    }, 'fachada2'), f = m.onBeforeCompile;
    m.onBeforeCompile = (s) => {
      f(s);   // la pared se da sombra a si misma: necesita mas margen que la calle o los autos para no salir rayada
      s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin.replaceAll('directionalLightShadow.shadowBias', '(directionalLightShadow.shadowBias-4.8e-4)'));
      s.vertexShader = s.vertexShader.replace('#include <shadowmap_vertex>', THREE.ShaderChunk.shadowmap_vertex.replaceAll('directionalLightShadows[ i ].shadowNormalBias', '(directionalLightShadows[ i ].shadowNormalBias+.09)'));
      s.uniforms.esCerca = { value: cerca ? 1 : 0 }; if (cerca) { s.uniforms.facC = U.facCg; s.uniforms.facN = U.facNg; } }; return m;
  }, fach = pared(false), fachG = pared(true);
  fach.shadowSide = fachG.shadowSide = THREE.DoubleSide;   // la sombra usa tambien la cara al sol: sin esto se cuela luz donde se juntan dos edificios
  const marcas = parchar(new THREE.MeshLambertMaterial({ polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }), {
    vp: 'attribute float capa; varying float vCapa; varying vec3 vP;', v: 'vCapa=capa; vP=(modelMatrix*vec4(transformed,1.)).xyz;', fp: 'uniform highp sampler2DArray sueC; uniform sampler2D ruido, desg; varying float vCapa; varying vec3 vP;',
    mapa: `vec3 as=texture(sueC,vec3(vP.x*.25,-vP.z*.25,0.)).rgb; float w=texture(desg,vP.xz*.17).a, z=texture(ruido,vP.xz/90.).z; float g=smoothstep(.16,.36,w*.75+z*.35-as.g*1.1); if(g<.12) discard; diffuseColor.rgb=mix(as*.9,mix(vec3(.66),vec3(.72,.43,.035),step(.5,vCapa))*(.72+.5*w),g*.94)*(1.-.3*mojado);`,
    emite: 'if(noche>.01) totalEmissiveRadiance+=diffuseColor.rgb*farolas(vP,vec3(0.,1.,0.))*noche*1.4;',
  }, 'marcas2');
  marcas.normalMap = null;
  const tapas = parchar(new THREE.MeshLambertMaterial({ polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2, alphaTest: .45 }), {
    vp: 'attribute float capa; varying vec2 vAt; varying vec3 vP;', v: '{ float q=floor(capa*.25+.01), e=capa-4.*q; vec2 c=vec2(e>.5&&e<2.5?1.:0.,e>1.5?1.:0.)*.97+.015; vAt=vec2((mod(q,4.)+c.x)*.25,1.-(floor(q*.25)+1.-c.y)*.25); } vP=(modelMatrix*vec4(transformed,1.)).xyz;',
    fp: 'uniform sampler2D detal; varying vec2 vAt; varying vec3 vP;', mapa: 'diffuseColor=texture(detal,vAt); diffuseColor.rgb*=1.-.35*mojado;', emite: 'if(noche>.01) totalEmissiveRadiance+=diffuseColor.rgb*farolas(vP,vec3(0.,1.,0.))*noche*1.4;',
  }, 'tapas');
  const lejana = parchar(new THREE.MeshLambertMaterial({ flatShading: true }), {
    vp: 'uniform sampler2D cargadas; attribute float tes; attribute vec4 tinte; varying vec3 vTin; varying float vSem; varying vec3 vP;', v: 'vTin=tinte.rgb; vSem=tinte.a; vP=(modelMatrix*vec4(transformed,1.)).xyz;',
    proy: 'int tt=int(tes+.5); if(texelFetch(cargadas,ivec2(tt%25,tt/25),0).r>.5) gl_Position=vec4(2.,2.,2.,1.);', fp: 'varying vec3 vTin; varying float vSem; varying vec3 vP;',
    mapa: 'vec3 tn=vTin*vTin; float pis=.82+.18*step(.45,fract(vP.y/3.2)); diffuseColor.rgb*=tn*(vSem>.998?1.:pis);',
    emite: `if(noche>.01&&vSem<.998){ vec2 id=floor(vec2(vP.x+vP.z,vP.y)/vec2(3.5,3.2)); float h=fract(sin(dot(id,vec2(12.9898,78.233))+vSem*31.)*43758.5453); totalEmissiveRadiance+=mix(vec3(1.,.7,.36),vec3(.9,.95,1.),step(.75,fract(h*13.)))*step(h,.2)*noche*.55; }`,
  }, 'lejana');
  const aereo = parchar(new THREE.MeshLambertMaterial(), {
    vp: 'uniform sampler2D cargadas; varying vec3 vP;', v: 'vP=(modelMatrix*vec4(transformed,1.)).xyz;', fp: 'uniform sampler2D cargadas, aerea; varying vec3 vP;',
    mapa: `ivec2 tt=ivec2(floor(vP.xz/256.))+ivec2(13,15); if(tt.x>=0&&tt.y>=0&&tt.x<25&&tt.y<30&&texelFetch(cargadas,tt,0).r>.5) discard; vec2 ua=(vP.xz+vec2(3328.,3840.))/vec2(6400.,7680.); diffuseColor.rgb*=texture(aerea,vec2(ua.x,1.-ua.y)).rgb;`,
  }, 'aereo');
  const monte = parchar(new THREE.MeshLambertMaterial(), {
    vp: 'varying vec3 vP, vNw;', v: 'vP=transformed; vNw=normal;', fp: `varying vec3 vP, vNw; float hs(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float ru(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); } float urb;`,
    mapa: `{ float h=vP.y, pn=normalize(vNw).y, r=ru(vP.xz*.004)*.5+ru(vP.xz*.017)*.3+ru(vP.xz*.06)*.2; vec3 bosque=vec3(.075,.105,.045), pasto=vec3(.17,.19,.075), paramo=vec3(.24,.2,.1), roca=vec3(.17,.155,.145);
      vec3 c=mix(bosque,pasto,smoothstep(.35,.65,r)); c=mix(c,paramo,smoothstep(650.,1050.,h+r*200.)); c=mix(c,roca,smoothstep(1350.,1700.,h+r*250.)); c=mix(c,roca,smoothstep(.8,.62,pn)*.55);
      urb=smoothstep(190.,60.,h+r*110.)*smoothstep(.9,.97,pn)*smoothstep(-650.,-250.,h)*smoothstep(16000.,9000.,abs(vP.x)+abs(vP.z)*.35); float q=hs(floor(vP.xz/26.)); vec3 ciu=mix(vec3(.3,.27,.25),vec3(.5,.36,.29),q)*(.65+.6*hs(floor(vP.xz/9.))); c=mix(c,ciu,urb*(.45+.5*step(.25,q))); diffuseColor.rgb=c; }`,
    emite: 'if(noche>.01){ float l=step(.9,hs(floor(vP.xz/15.))); totalEmissiveRadiance+=vec3(1.,.72,.4)*l*urb*noche*.6; }',
  }, 'monte');
  return { suelo, fach, fachG, marcas, tapas, lejana, aereo, monte, cable: new THREE.LineBasicMaterial({ color: 0x16181b, transparent: true, opacity: .75 }) };
}

// Marcas y suelo cercano van sin indices: con vertices compartidos, la Intel UHD 620 dibuja a veces estirado o negro el triangulo que pasa por debajo de la camara
const sueltos = (a, I, n = 4) => { const o = new a.constructor(I.length * n); let k = 0; for (let i = 0; i < I.length; i++) for (let j = I[i] * n, f = j + n; j < f;) o[k++] = a[j++]; return o; };
function entrelazado(g, arr, partes) {
  const b = new THREE.InterleavedBuffer(arr, partes.reduce((s, p) => s + p[1], 0)); let o = 0; for (const [n, k, norm] of partes) { if (n) g.setAttribute(n, new THREE.InterleavedBufferAttribute(b, k, o, !!norm)); o += k; }
}

/** Marco de calle (orientacion, bordillo, paredes, tapas) de las teselas cercanas: una ranura de textura por tesela. */
class Marcos {
  constructor() {
    const n = this.n = 20, W = 1024, t3 = (a, w, h, f, t, i, filtro) => { const x = new THREE.DataArrayTexture(a, w, h, n); x.format = f; x.type = t; x.internalFormat = i; x.minFilter = x.magFilter = filtro; x.generateMipmaps = false; x.unpackAlignment = 1; x.needsUpdate = true; return x; };
    this.I = t3(new Uint16Array(256 * 256 * 2 * n), 256, 256, THREE.RGIntegerFormat, THREE.UnsignedShortType, 'RG16UI', THREE.NearestFilter); this.T = t3(new Float32Array(W * 3 * 4 * n), W, 3, THREE.RGBAFormat, THREE.FloatType, 'RGBA32F', THREE.NearestFilter); this.D = t3(new Uint8Array(258 * 258 * 2 * n), 258, 258, THREE.RGFormat, THREE.UnsignedByteType, 'RG8', THREE.LinearFilter);
    this.mask = new Uint8Array(25 * 30); this.R = new THREE.DataTexture(this.mask, 25, 30, THREE.RedFormat); this.R.unpackAlignment = 1; this.R.needsUpdate = true; this.libres = [...Array(n).keys()]; Object.assign(U.marcoI, { value: this.I }); U.marcoT.value = this.T; U.marcoD.value = this.D; U.ranura.value = this.R; this.W = W;
  }
  async pon(C, T) {
    T.mk = 1; const m = await binario(`ciudad/t/m_${T.ix}_${T.iz}.bin`); if (!T.g || T.mk !== 1) return; if (!m || !this.libres.length) { T.mk = m ? 0 : 3; return; }
    const r = T.ran = this.libres.pop(), K = Math.min(this.W, m.s.length / 12), t = this.T.image.data, o = r * this.W * 12; T.mk = 2; this.I.image.data.set(m.i, r * 256 * 256 * 2); this.D.image.data.set(m.d, r * 258 * 258 * 2);
    for (let k = 0; k < K; k++) for (let f = 0; f < 3; f++) for (let c = 0; c < 4; c++) t[o + (f * this.W + k) * 4 + c] = m.s[k * 12 + f * 4 + c];
    for (const x of [this.I, this.T, this.D]) { x.addLayerUpdate(r); x.needsUpdate = true; } this.mask[(T.iz + 15) * 25 + T.ix + 13] = r + 1; this.R.needsUpdate = true;
    if (m.q) { const g = new THREE.BufferGeometry(), n = m.q.length / 16, I = new Uint16Array(n * 6), N = new Int8Array(m.q.length); for (let i = 0; i < n; i++) I.set([i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3], i * 6); for (let i = 1; i < N.length; i += 4) N[i] = 127; entrelazado(g, m.q, [['position', 3], ['capa', 1]]); entrelazado(g, N, [['normal', 3, true], [null, 1]]); g.setIndex(new THREE.BufferAttribute(I, 1)); T.tapas = C._malla(T, g, C.mats.tapas, m.extra.y); T.tapas.receiveShadow = true; T.tapas.renderOrder = 1; }
  }
  quita(T) { if (T.mk === 2) { this.libres.push(T.ran); this.mask[(T.iz + 15) * 25 + T.ix + 13] = 0; this.R.needsUpdate = true; if (T.tapas) { T.g.remove(T.tapas); T.tapas.geometry.dispose(); T.tapas = null; } } T.mk = 0; }
}

export class Ciudad {
  constructor(escena, suelo, objetos, mats) {
    Object.assign(this, { escena, suelo, objetos, mats }); this.t = new Map(); this.cola = 0; this.radio = 700; this.grupo = new THREE.Group(); escena.add(this.grupo);
    this.mask = new Uint8Array(25 * 30); const tx = new THREE.DataTexture(this.mask, 25, 30, THREE.RedFormat); tx.needsUpdate = true; U.cargadas.value = tx; this.listas = []; this.marcos = new Marcos();
  }
  async vistaLejana() {
    const [l, e] = await Promise.all([binario('ciudad/lejana.bin'), binario('ciudad/lejos.bin')]), S = this.suelo, M = this.mats;
    for (const [ini, cnt] of l.extra.grupos) {
      const g = new THREE.BufferGeometry(); entrelazado(g, l.p.slice(ini * 80, (ini + cnt) * 80), [['position', 3], ['tes', 1]]); g.setAttribute('tinte', new THREE.BufferAttribute(l.c.slice(ini * 80, (ini + cnt) * 80), 4, true));
      // cada caja, de mayor a menor: de lejos basta con dibujar las primeras
      const X = l.p, tam = new Float32Array(cnt), tes = new Int16Array(cnt), or = new Uint32Array(cnt); for (let q = 0; q < cnt; q++) { let a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9]; const o = (ini + q) * 80; for (let v = 0; v < 20; v++) for (let j = 0; j < 3; j++) { const w = X[o + v * 4 + j]; if (w < a[j]) a[j] = w; if (w > b[j]) b[j] = w; } tam[q] = Math.max(b[1] - a[1], Math.hypot(b[0] - a[0], b[2] - a[2])) * l.extra.esc; tes[q] = X[o + 3]; or[q] = q; } or.sort((a, b) => tam[b] - tam[a]);
      g.setIndex(new THREE.BufferAttribute(new Uint32Array(cnt * 30), 1).setUsage(THREE.DynamicDrawUsage));
      const m = new THREE.Mesh(g, M.lejana); m.visible = false; g.computeBoundingSphere(); (this.cajas || (this.cajas = [])).push({ m, g, tam, tes, or, toca: new Set(tes), n: 0, corte: new Float32Array(cnt), sucio: true, c: g.boundingSphere.center.clone().multiplyScalar(l.extra.esc), r: g.boundingSphere.radius * l.extra.esc }); m.renderOrder = 2; m.scale.setScalar(l.extra.esc); m.matrixAutoUpdate = false; m.updateMatrix(); this.escena.add(m);
    }
    M.lejana.side = THREE.DoubleSide;
    const P = 32, K = 40;   // malla aerea por bloques de 1280 m
    for (let bx = 0; bx < 5; bx++) for (let bz = 0; bz < 6; bz++) {
      const g = new THREE.PlaneGeometry(P * K, P * K, K, K); g.rotateX(-Math.PI / 2); g.translate(-3328 + P * K * (bx + .5), 0, -3840 + P * K * (bz + .5)); const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) p.setY(i, S.relieve(p.getX(i), p.getZ(i)) - .7); g.computeVertexNormals(); const m = new THREE.Mesh(g, M.aereo); m.renderOrder = 3; m.matrixAutoUpdate = false; this.escena.add(m);
    }
    const n = e.extra.n, L = e.extra.lado, g = new THREE.PlaneGeometry(L, L, n - 1, n - 1); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), d = Math.max(-3328 - x, x - 3072, -3840 - z, z - 3840); p.setY(i, d < 0 ? S.relieve(x, z) - 60 : d < 300 ? Math.min(e.h[i], S.relieve(x, z)) - 4 : e.h[i]); } g.computeVertexNormals();
    const K2 = 6, paso = (n - 1) / K2, I = g.index.array, C2 = Array.from({ length: K2 * K2 }, () => []); for (let q = 0; q < (n - 1) * (n - 1); q++) { const cx = Math.min(K2 - 1, Math.floor(q % (n - 1) / paso)), cz = Math.min(K2 - 1, Math.floor(Math.floor(q / (n - 1)) / paso)); for (let j = 0; j < 6; j++) C2[cz * K2 + cx].push(I[q * 6 + j]); }   // el anillo de montañas, en 36 trozos: solo se dibujan los de delante
    for (const l2 of C2) { const h = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'uv']) h.setAttribute(k, g.attributes[k]); h.setIndex(new THREE.BufferAttribute(new Uint32Array(l2), 1)); const b = new THREE.Box3(), v = new THREE.Vector3(); for (const i of l2) b.expandByPoint(v.fromBufferAttribute(p, i)); h.boundingBox = b; h.boundingSphere = b.getBoundingSphere(new THREE.Sphere()); const m = new THREE.Mesh(h, M.monte); m.renderOrder = 4; m.matrixAutoUpdate = false; this.escena.add(m); }
  }
  /** Cajas de la ciudad lejana que hacen falta: ni las de las teselas ya montadas ni las que medirian menos de cinco pixeles. */
  _lejanas(C) {
    let hechas = 0; const f = innerHeight / 2 / Math.tan(C.fov * Math.PI / 360) / 5; for (const q of this.cajas) {
      if (q.sucio && hechas < 2) { hechas++; q.sucio = false; const I = q.g.index.array; let n = 0; for (const b of q.or) { if (this.mask[q.tes[b]]) continue; const v = b * 20; for (let k = 0; k < 5; k++) { const w = v + k * 4, o = n * 30 + k * 6; I[o] = I[o + 3] = w; I[o + 1] = w + 1; I[o + 2] = I[o + 4] = w + 2; I[o + 5] = w + 3; } q.corte[n++] = q.tam[b]; } q.n = n; q.g.index.clearUpdateRanges(); if (n) { q.g.index.addUpdateRange(0, n * 30); q.g.index.needsUpdate = true; } }
      const d = Math.max(1, Math.hypot(C.position.x - q.c.x, C.position.y - q.c.y, C.position.z - q.c.z) - q.r), min = d / f; let a = 0, b = q.n; while (a < b) { const m = (a + b) >> 1; q.corte[m] >= min ? a = m + 1 : b = m; } q.g.setDrawRange(0, a * 30); q.m.visible = a > 0;
    }
  }
  _tocaCajas(ix, iz) { const t = (iz + 15) * 25 + ix + 13; for (const q of this.cajas || []) if (q.toca.has(t)) q.sucio = true; }
  async _carga(ix, iz, T) {
    const n = `${ix}_${iz}.bin`, [s, e, o] = await Promise.all([binario('ciudad/t/s_' + n), binario('ciudad/t/e_' + n), binario('ciudad/t/o_' + n)]); this.cola--; if (this.t.get(ix + ',' + iz) !== T) return; this.listas.push([T, s, e, o]);
  }
  _malla(T, g, m, y, esc = 100) { const q = new THREE.Mesh(g, m); q.position.set(T.ix * TAM, y, T.iz * TAM); q.scale.setScalar(1 / esc); q.matrixAutoUpdate = false; q.updateMatrix(); q.updateMatrixWorld(); g.computeBoundingSphere(); T.g.add(q); return q; }
  _monta(T, s, e, o) {
    const { ix, iz } = T, M = this.mats, G = T.g = new THREE.Group(), malla = (g, m, y, esc) => this._malla(T, g, m, y, esc);
    if (s) {
      if (ix < -10 || ix > -4 || iz < 5 || iz > 10) for (let i = 3; i < s.sp.length; i += 4) if (s.sp[i] === 2) s.sp[i] = 12;   // fuera del Centro el adoquin es hexagonal
      let g = new THREE.BufferGeometry(); entrelazado(g, s.sp, [['position', 3], ['capa', 1]]); entrelazado(g, s.sn, [['normal', 3, true], [null, 1]]); g.setIndex(new THREE.BufferAttribute(s.si, 1)); T.suelo = malla(g, M.suelo, s.extra.y); T.suelo.receiveShadow = true; T.ss = s;
      if (s.mp) { g = new THREE.BufferGeometry(); const mp = sueltos(s.mp, s.mi); entrelazado(g, mp, [['position', 3], ['capa', 1]]); const nn = new Int8Array(mp.length); for (let i = 1; i < nn.length; i += 4) nn[i] = 127; entrelazado(g, nn, [['normal', 3, true], [null, 1]]); T.marcas = malla(g, M.marcas, s.extra.y); T.marcas.receiveShadow = true; T.marcas.renderOrder = 1; }
      this.suelo.ponClases(ix, iz, s.cl); this.suelo._c = null;
    }
    if (e) {
      const g = new THREE.BufferGeometry(); entrelazado(g, e.ep, [['position', 3], ['capa', 1]]); entrelazado(g, e.en, [['normal', 3, true], ['semilla', 1]]); g.setAttribute('uvf', new THREE.BufferAttribute(e.eu, 2)); g.setAttribute('tinte', new THREE.BufferAttribute(e.ec, 4, true)); let mt = M.fach;
      if (U.corte.value.z) { const { x: c0, y: nc } = U.corte.value, I = e.ei, n = I.length, A = new I.constructor(n); let a = 0, b = n; for (let i = 0; i < n; i += 3) { const c = e.ep[I[i] * 4 + 3], q = c >= c0 && c < c0 + nc ? (b -= 3) : (a += 3) - 3; A[q] = I[i]; A[q + 1] = I[i + 1]; A[q + 2] = I[i + 2]; } e.ei = A; g.addGroup(0, a, 0); g.addGroup(a, n - a, 1); mt = [M.fach, M.fachG]; }   // lo que se ve de cerca usa las texturas grandes
      g.setIndex(new THREE.BufferAttribute(e.ei, 1)); T.edif = malla(g, mt, e.extra.y, e.extra.esc || 100); T.edif.castShadow = T.edif.receiveShadow = true; T.edif.renderOrder = -2;   /* primero lo que tapa */ this.suelo.ponEdificios(ix, iz, e.cp, e.cn, e.cy);
    }
    if (o) {
      if (o.cb) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(o.cb, 3)); T.cable = new THREE.LineSegments(g, M.cable); T.cable.matrixAutoUpdate = false; G.add(T.cable); }
      this.objetos.pon(ix, iz, o);
    }
    this.grupo.add(G); T.lista = true; if (ix >= -13 && ix < 12 && iz >= -15 && iz < 15) { this.mask[(iz + 15) * 25 + ix + 13] = 255; U.cargadas.value.needsUpdate = true; this._tocaCajas(ix, iz); }
  }
  /** El suelo cercano se cambia por una copia sin indices (ver sueltos). 60 m cubren de sobra: ningun triangulo pasa de 16 m y la camara va a menos de 15 m del jugador. */
  _suelta(T, d) {
    const q = T.suelo, s = T.ss; if (!q) return;
    if (d < 60 && !T.lejos) { const g = new THREE.BufferGeometry(); entrelazado(g, sueltos(s.sp, s.si), [['position', 3], ['capa', 1]]); entrelazado(g, sueltos(s.sn, s.si), [['normal', 3, true], [null, 1]]); g.boundingSphere = q.geometry.boundingSphere; T.lejos = q.geometry; q.geometry = g; }
    else if (d > 90 && T.lejos) { q.geometry.dispose(); q.geometry = T.lejos; T.lejos = null; }
  }
  _quita(k, T) {
    this.t.delete(k); if (!T.g) return; if (T.lejos) T.lejos.dispose(); this.marcos.quita(T); this.grupo.remove(T.g); T.g.traverse((q) => q.geometry && q.geometry.dispose()); this.suelo.quitaClases(T.ix, T.iz); this.suelo._c = null; this.suelo.quitaEdificios(T.ix, T.iz); this.objetos.quita(T.ix, T.iz);
    this.mask[(T.iz + 15) * 25 + T.ix + 13] = 0; U.cargadas.value.needsUpdate = true; this._tocaCajas(T.ix, T.iz);
  }
  dist(ix, iz, x, z) { const dx = Math.max(ix * TAM - x, 0, x - (ix + 1) * TAM), dz = Math.max(iz * TAM - z, 0, z - (iz + 1) * TAM); return Math.hypot(dx, dz); }
  /** Llamar cada cuadro. Monta como mucho una tesela por cuadro. */
  actualizar(x, z, vx = 0, vz = 0, C) {
    if (C && this.cajas) this._lejanas(C); const ya = performance.now(); let monta = this.prisa ? 6 : 1;
    while (this.listas.length && monta--) { this.listas.sort((a, b) => this.dist(a[0].ix, a[0].iz, x, z) - this.dist(b[0].ix, b[0].iz, x, z)); const a = this.listas.shift(); if (this.t.get(a[0].ix + ',' + a[0].iz) === a[0]) this._monta(...a); }
    if (ya - (this._ult || 0) < 160) return; this._ult = ya; const R = this.radio, px = x + vx * 3, pz = z + vz * 3, falta = [];
    for (let i = Math.max(-13, Math.floor((x - R) / TAM)); i <= Math.min(11, Math.floor((x + R) / TAM)); i++) for (let j = Math.max(-15, Math.floor((z - R) / TAM)); j <= Math.min(14, Math.floor((z + R) / TAM)); j++) {
      if (this.dist(i, j, x, z) > R) continue; const k = i + ',' + j; if (!this.t.has(k)) falta.push([this.dist(i, j, px, pz), i, j, k]);
    }
    falta.sort((a, b) => a[0] - b[0]); for (const [, i, j, k] of falta) { if (this.cola >= (this.prisa ? 8 : 4)) break; const T = { ix: i, iz: j }; this.t.set(k, T); this.cola++; this._carga(i, j, T); }
    this.pendientes = falta.length + this.cola + this.listas.length;
    for (const [k, T] of this.t) { const d = this.dist(T.ix, T.iz, x, z); if (d > R + 140) { this._quita(k, T); continue; } this._suelta(T, d); if (T.marcas) T.marcas.visible = d < 380; if (T.cable) T.cable.visible = d < 170; if (T.edif) T.edif.castShadow = d < 130; if (T.lista) { if (d < 270 && !T.mk) this.marcos.pon(this, T); else if (d > 340 && T.mk === 2) this.marcos.quita(T); if (T.tapas) T.tapas.visible = d < 110; } }
  }
  /** Montado todo lo que hay a menos de r metros. Lo que queda mas alla de la distancia de dibujado no se pide nunca, asi que no se espera. */
  listo(x, z, r = 260) { r = Math.min(r, this.radio); for (let i = Math.floor((x - r) / TAM); i <= Math.floor((x + r) / TAM); i++) for (let j = Math.floor((z - r) / TAM); j <= Math.floor((z + r) / TAM); j++) if (i >= -13 && i < 12 && j >= -15 && j < 15 && this.dist(i, j, x, z) <= r && !(this.t.get(i + ',' + j) || {}).lista) return false; return true; }
}
