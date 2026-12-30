// El atlas original ya incluye el pasamanos y sus postes. Sólo se descubre el
// fondo en los vanos que han recibido una baranda 3D completa en este cuadro.
// Una celda por vano, cuatro orientaciones por estilo, 32 KiB en total.
import * as T from 'three';

export class VanosConBaranda {
  constructor() {
    this.datos=new Uint8Array(256*128);
    this.mapa=new T.DataTexture(this.datos,256,128,T.RedFormat);
    this.mapa.needsUpdate=true;
    this.contenido=false;
  }

  iniciar(){
    this.anterior=this.contenido;
    if(this.anterior)this.datos.fill(0);
    this.contenido=false;
  }

  marcar(f,col,piso){
    const x=(f.sem%16)*16+((f.u+col)&15), y=(f.sem>>4)*16+((f.v+piso)&15);
    const cara=Math.abs(f.nx)>Math.abs(f.nz)?(f.nx>0?0:1):(f.nz>0?2:3);
    this.datos[x+256*y]|=1<<(cara+(f.k===10?4:0));
    this.contenido=true;
  }

  terminar(){
    if(this.contenido || this.anterior)this.mapa.needsUpdate=true;
  }
}

// Un plano entre postes. El barrote de sección cuadrada y los pasamanos
// proyectan su propio contorno. Sólo las volutas pequeñas se resuelven en el plano.
export class PañosBalcon extends T.InstancedMesh {
  constructor(uniformes) {
    const g=new T.PlaneGeometry(1,1), n=288;
    const distintivo=new T.InstancedBufferAttribute(new Uint8Array(n),1);
    g.setAttribute('colonial',distintivo.setUsage(T.DynamicDrawUsage));
    const m=new T.MeshBasicMaterial({name:'Forja y vidrio',transparent:true,depthWrite:false});
    m.onBeforeCompile=s=>{
      for(const a of ['horizonte','cenit','mojado','noche','soldir','colorSol'])s.uniforms[a]=uniformes[a];
      s.vertexShader=`
        attribute float colonial;
        varying vec3 vHoja, vMirada, vNormalB;
      `+s.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        vHoja=vec3(position.xy+.5,colonial);
        vMirada=cameraPosition-(instanceMatrix*vec4(position,1.)).xyz;
        vNormalB=instanceMatrix[2].xyz;
      `);
      s.fragmentShader=`
        uniform vec3 horizonte, cenit, soldir, colorSol;
        uniform float mojado, noche;
        varying vec3 vHoja, vMirada, vNormalB;
      `+s.fragmentShader.replace('#include <map_fragment>',`
        vec2 uvb=vHoja.xy;
        vec2 bordeB=fwidth(uvb);
        vec3 V=normalize(vMirada), N=normalize(vNormalB);
        if(vHoja.z>.5){
          // Un aro entre cada par de barrotes y dos rizos en la parte baja.
          vec2 q=vec2(fract(uvb.x*10.)-.5,uvb.y*4.64);
          float aro=abs(length(q-vec2(0.,4.11))-.374)-.054;
          float linea=abs(q.y-3.655)-.047;
          float rizo=abs(length(q-vec2(0.,1.08))-.434)-.041;
          float d=min(min(aro,linea),rizo);
          float aa=clamp(max(bordeB.x*10.,bordeB.y*4.64)*.57,.012,.61);
          float alfa=(1.-smoothstep(-aa,aa,d))*(1.-smoothstep(.34,.61,aa));
          if(alfa<.01)discard;
          diffuseColor=vec4(vec3(.032,.027,.024)*(.66+.27*max(dot(N,soldir),0.)-.47*noche),alfa);
        }else{
          vec3 reflejo=reflect(-V,N);
          float rasante=pow(1.-clamp(dot(V,N),0.,1.),4.);
          vec3 cielo=mix(horizonte,cenit,smoothstep(.01,.67,reflejo.y));
          float glint=pow(max(0.,dot(reflejo,soldir)),112.);
          float canto=1.-smoothstep(.006,.011+bordeB.y,abs(uvb.y-.98));
          vec3 color=mix(vec3(.026,.083,.094),cielo,.42+.47*rasante);
          color+=colorSol*glint*.94+vec3(.045,.088,.081)*canto;
          diffuseColor=vec4(color,.137+.33*rasante+.08*mojado+.21*canto);
        }
      `);
    };
    super(g,m,n);
    this.instanceMatrix.setUsage(T.DynamicDrawUsage);
    this.visible=false; this.count=0;
    this.frustumCulled=false;
    this.name='Vidrio y volutas de balcones';
    this.transformacion=new T.Matrix4();
  }

  agregar(f,x,y,z,antiguo,ancho,base,fondo) {
    if(this.count>=this.instanceMatrix.count)return;
    const tx=f.tx,tz=f.tz, w=(ancho-.073)*f.vano/3.5, h=(1.18-base)*f.piso/3.2;
    const i=this.count++;
    this.setMatrixAt(i,this.transformacion.set(
      tx*w, 0, -tz, x-tz*fondo,
      0,    h, 0,   y+base*f.piso/3.2+h*.5,
      tz*w, 0, tx,  z+tx*fondo,
      0,    0, 0,   1
    ));
    this.geometry.attributes.colonial.setX(i,antiguo?1:0);
  }

  actualizar() {
    this.visible=this.count>0;
    if(!this.visible)return;
    for(const a of [this.instanceMatrix,this.geometry.attributes.colonial]){
      a.clearUpdateRanges(); a.addUpdateRange(0,this.count*a.itemSize); a.needsUpdate=true;
    }
  }

  dispose(){
    this.geometry.dispose(); this.material.dispose(); super.dispose();
  }
}

// Prolongar las hojas de la ventana hacia abajo antes de leer los tres mapas.
// Las macetas y el pasamanos de cerca ya ocupan su sitio en la losa.
export const FONDO_BALCON=`
  if(calidadFx>.5 && (capaF==0. || capaF==10.) && dc<46.){
    vec2 modulo=4.*vUvf;
    vec2 pB=(fract(modulo)-vec2(.5,0.))*vec2(3.5,3.2);
    bool moderno=capaF==10.;
    if(abs(pB.x)<(moderno?1.52:1.02) && pB.y<1.265 && pB.y>(moderno?.184:.256)){
      int sem=int(abs(vSem)+.5);
      ivec2 celda=ivec2(sem%16,sem/16)*16+(ivec2(floor(modulo))&ivec2(15));
      int bits=int(texelFetch(barandasQ,celda,0).r*255.+.5);
      int cara=abs(vNw.x)>abs(vNw.z)?(vNw.x>0.?0:1):(vNw.z>0.?2:3);
      if((bits&(1<<(cara+(moderno?4:0))))!=0){
        float desde=moderno?1.265:1.313;
        uvc.y+=(desde-pB.y)*(moderno?2.:1.62)/12.8;
      }
    }
  }`;
