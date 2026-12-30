// Las UV de pipeline/7_edificios.py describen cuartos de atlas (vano de 3,5 × 3,2 m).
// Los perfiles siguen los huecos de blender/scripts/fachadas_capas.py. La textura
// horneada conserva el detalle interior y sirve de nivel lejano.
import * as THREE from 'three';
import { LUZ, U } from './ciudad.js';
import { PañosBalcon, VanosConBaranda } from './barandas.js';
import { vincularOficios } from './oficios.js';

const CUPOS = [0, 1250, 2400, 3400], RADIO = [0, 36, 54, 72];
const LADOS = [-1, 1];
const piedra = new THREE.Color(0xa69986), claro = new THREE.Color(0xd9cdb7);
const hierro = new THREE.Color(0x322f2e), madera = new THREE.Color(0x6a432e);
const metal = new THREE.Color(0x4b565d), bronce = new THREE.Color(0x695447);
const cemento = new THREE.Color(0xaca9a0), cal = new THREE.Color(0xeee5d4);
const carcasa = new THREE.Color(0xc4c0b5);
const barro = new THREE.Color(0xb36342), oscuro = new THREE.Color(0x664133);
const hojas = [0x406437,0x648343,0x365733].map(c => new THREE.Color(c));
const flores = [0xbd3632,0xe9888f,0xfac047].map(c => new THREE.Color(c));
// Se comparte la lámina de acabados del muro. El índice 4 deja sin aplicar
// árido al follaje y la madera pintada.
const oficios = new Map([
  [carcasa,5],[piedra,1],[cemento,1],[barro,2],[metal,3],[bronce,3],[hierro,3],[oscuro,4],[madera,4],
  ...hojas.map(c=>[c,4]), ...flores.map(c=>[c,4]),
]);

function material() {
  const m = new THREE.MeshLambertMaterial({name:'Relieve de fachadas', vertexColors:true});
  m.onBeforeCompile = s => {
    for (const k of ['noche','luzM','luzO','ruido','mojado']) s.uniforms[k] = U[k];
    vincularOficios(s);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute float oficio;
      varying vec2 vPieza;
      varying vec3 vLocal;
      varying vec3 vDetalle, vOrientacion;`)
      .replace('#include <project_vertex>', `#include <project_vertex>
      vPieza=vec2(oficio,position.y+.5);
      vLocal=position;
      vDetalle = (instanceMatrix * vec4(transformed,1.)).xyz;
      vOrientacion = normalize(mat3(instanceMatrix)*normal);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      ${LUZ}
      varying vec3 vDetalle, vOrientacion;
      varying vec2 vPieza;
      varying vec3 vLocal;
      uniform sampler2D ruido;
      uniform float noche, mojado;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      bool planaQ = abs(vOrientacion.y)>.5;
      vec3 tQ = planaQ ? vec3(1.,0.,0.) : vec3(vOrientacion.z,0.,-vOrientacion.x);
      vec3 bQ = planaQ ? vec3(0.,0.,1.) : vec3(0.,1.,0.);
      vec2 uDetalle=vec2(dot(vDetalle,tQ),dot(vDetalle,bQ));
      vec2 poro = texture2D(ruido, uDetalle*.28).xy;
      diffuseColor.rgb *= (.895+.2*poro.x+.09*(poro.y-.5))*(1.-mojado*(.06+.18*max(vOrientacion.y,0.)));
      float pesoQ = (1.-smoothstep(15.,39.,length(vDetalle-cameraPosition)))*(1.-step(3.5,vPieza.x));
      vec2 duQ=dFdx(uDetalle),dvQ=dFdy(uDetalle),nmQ=vec2(0.);
      if(pesoQ>.005){
        vec4 matQ=textureGrad(materiaQ,vec3(uDetalle,vPieza.x),duQ,dvQ);
        float bordeQ=planaQ?0.:(1.-smoothstep(.0,.22,vPieza.y+.16*(poro.x-.5)));
        diffuseColor.rgb*=1.+pesoQ*((matQ.b-.5)*.66-bordeQ*(.11+mojado*.12));
        nmQ=(matQ.rg*2.-1.)*.45*pesoQ;
      }
      // Rejilla y ventilación de la condensadora, sólo en su cara frontal.
      if(vPieza.x>4.5 && vLocal.z>.499){
        vec2 p=vec2((vLocal.x+.1)*.8,vLocal.y*.55);
        float r=length(p), aa=max(length(duQ)+length(dvQ),.003)*.47;
        float contorno=1.-smoothstep(.228-aa,.228+aa,r);
        float filtro=1.-smoothstep(.011,.042,aa);
        float aro=1.-smoothstep(.004,.012,abs(fract((r+.028)/.058)-.5)*.058);
        float eje=1.-smoothstep(.004,.013,min(abs(p.x),abs(p.y)));
        float parrilla=mix(.29,.10+.47*max(aro,eje),filtro);
        vec2 rejilla=abs(vLocal.xy-vec2(.35,0.));
        float lateral=(1.-smoothstep(.075,.103,rejilla.x))*(1.-smoothstep(.29,.34,rejilla.y));
        diffuseColor.rgb*=mix(1.,parrilla,contorno)*(1.-lateral*(.32+.23*filtro*cos(vLocal.y*60.)));
      }`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      normal=normalize(normal+mat3(viewMatrix)*(nmQ.x*tQ+nmQ.y*bQ));`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      if(noche>.01) totalEmissiveRadiance+=diffuseColor.rgb*farolas(vDetalle,vOrientacion)*noche*1.25;`);
  };
  return m;
}

// Los cuadriláteros se guardan con cuatro vértices consecutivos aunque el
// cargador reordene sus índices para dibujar primero los materiales de cerca.
export function leerFachadas(malla) {
  const {position:p, normal, capa, uvf, semilla, tinte} = malla.geometry.attributes;
  const o=malla.position, e=malla.scale.x, muros=[];
  for (let i=0; i+3<p.count; i++) {
    const k=capa.getX(i);
    // Medianeras, torres de servicio, cubiertas y bases no tienen vanos.
    if (k===16 || k>21 || k<0 || capa.getX(i+3)!==k) continue;
    if (p.getY(i)!==p.getY(i+1) || p.getY(i+2)!==p.getY(i+3) ||
        p.getX(i)!==p.getX(i+3) || p.getZ(i)!==p.getZ(i+3) ||
        p.getX(i+1)!==p.getX(i+2) || p.getZ(i+1)!==p.getZ(i+2)) continue;
    const dx=(p.getX(i+1)-p.getX(i))*e, dz=(p.getZ(i+1)-p.getZ(i))*e;
    const ancho=Math.hypot(dx,dz), alto=(p.getY(i+2)-p.getY(i))*e;
    const columnas=Math.round((uvf.getX(i+1)-uvf.getX(i))/128);
    const pisos=Math.round((uvf.getY(i+2)-uvf.getY(i))/128);
    if (columnas<1 || pisos<1 || ancho<1.58 || alto<2) continue;
    const tintePared=new THREE.Color().setRGB(tinte.getX(i),tinte.getY(i),tinte.getZ(i),THREE.SRGBColorSpace);
    const m = {
      k, ancho, alto, columnas, pisos, vano:ancho/columnas, piso:alto/pisos,
      u: Math.round(uvf.getX(i)/128), v: Math.round(uvf.getY(i)/128),
      sem: Math.abs(semilla.getX(i)), nx:normal.getX(i), nz:normal.getZ(i), color:tintePared.lerp(cal,.35),
      x:o.x+p.getX(i)*e, y:o.y+p.getY(i)*e, z:o.z+p.getZ(i)*e,
      tx:dx/ancho, tz:dz/ancho, radio:.5*Math.hypot(ancho,alto),
    };
    muros.push(m);
    i+=3;
  }
  return muros;
}

// Letra de cada módulo de planta baja, en el orden de las dos láminas.
// P portón, Z zaguán, T tienda, V ventana, D puerta, G garaje, J jardín, M muro.
const COLONIAL = ['PTVD','TZDT','VPVT','DTPT'];
const CASA = ['GDMG','MJGD','DGJM','JMDG'];

/** Un lote para todos los edificios. Las sombras sólo incluyen las piezas con vuelo. */
export class RelieveEdificios {
  constructor(escena, suelo) {
    this.suelo=suelo;
    this.vanos=new VanosConBaranda();
    U.barandasQ.value=this.vanos.mapa;
    this.cache=new WeakMap();
    this.p=new THREE.Vector3(Infinity,0,0);
    this.q=new THREE.Quaternion();
    this.frustum=new THREE.Frustum();
    this.matriz=new THREE.Matrix4();
    this.esfera=new THREE.Sphere();
    this.candidatos=[];
    const g = new THREE.BoxGeometry(), pos=g.attributes.position, tonos=[];
    for (let i=0;i<pos.count;i++) {
      const luz=.89+.12*pos.getY(i)+.10*pos.getZ(i);
      tonos.push(luz,luz,luz);
    }
    g.setAttribute('color',new THREE.Float32BufferAttribute(tonos,3));
    g.setAttribute('oficio',new THREE.InstancedBufferAttribute(new Uint8Array(CUPOS[3]),1).setUsage(THREE.DynamicDrawUsage));
    const m = this.lote = new THREE.InstancedMesh(g,material(),CUPOS[3]);
    m.name='Aleros y balcones';
    this.panos=new PañosBalcon(U);
    m.add(this.panos);
    m.visible=false; m.count=0;
    m.castShadow=m.receiveShadow=true;
    m.frustumCulled=false; m.matrixAutoUpdate=false;
    m.setColorAt(0,claro);
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    m.instanceColor.setUsage(THREE.DynamicDrawUsage);
    m.onBeforeShadow=()=>{ m.count=this.solidos; };
    m.onAfterShadow=()=>{ m.count=this.total; };
    escena.add(m);
  }

  // Ejes locales de un vano. El canto posterior se hunde ligeramente para que
  // no haya rendijas por el redondeo del modelo a centímetros.
  _pieza(x,y,w,h,d,color,frente=0,angulo=0) {
    const m=this.lote;
    if (m.count>=this.max) return;
    const i=m.count++, a=m.instanceMatrix.array, k=i*16, {tx,tz}=this.f;
    const cs=Math.cos(angulo), sn=Math.sin(angulo);
    const u=x*this.sx, v=y*this.sy, z=frente+d*.5-.006;
    const bx=w*cs*this.sx, by=w*sn*this.sy, cx=-h*sn*this.sx, cy=h*cs*this.sy;
    a[k]=tx*bx; a[k+1]=by; a[k+2]=tz*bx;
    a[k+4]=tx*cx; a[k+5]=cy; a[k+6]=tz*cx;
    a[k+8]=-tz*d; a[k+10]=tx*d;
    a[k+12]=this.x+tx*u-tz*z; a[k+13]=this.y+v; a[k+14]=this.z+tz*u+tx*z;
    m.geometry.attributes.oficio.array[i]=oficios.get(color)??(this.f.k===8?1:0);
    m.setColorAt(i,color);
  }

  _maceta(x,y,z) {
    this._pieza(x,y+.083,.57,.166,.18,barro,z);
    this._pieza(x,y+.174,.61,.046,.21,oscuro,z-.015);
    const tono=flores[(this.f.sem+this.i+this.j)%3];
    for (let n=-1;n<=1;n++) {
      this._pieza(x+n*.18,y+.27,.12,.245,.115,hojas[n+1],z+.04,-n*.53);
      this._pieza(x+n*.205,y+.388-.04*Math.abs(n),.091,.084,.094,tono,z+.047,n*.36);
    }
  }

  _balcon(k, fino) {
    const antiguo=k===0, macizo=k===8;
    const w=antiguo?2:macizo?3.24:3, d=antiguo?.55:macizo?.52:.60;
    const c=antiguo?piedra:this.f.color, baranda=antiguo?hierro:metal;
    if (!fino) {
      this._pieza(0,antiguo?.18:.105,w,antiguo?.18:.19,d,c);
      if (macizo) this._pieza(0,.63,w,.9,.15,c,d-.15);
      for (const lado of LADOS) {
        if (antiguo) this._pieza(lado*.71,.015,.16,.20,.33,piedra);
        else if (macizo) this._pieza(lado*(w/2-.07),.63,.14,.89,d-.13,c);
      }
      return;
    }
    this._pieza(0,antiguo?.236:.154,w+.035,.059,d+.027,antiguo?claro:cal);
    const base=macizo?1.08:antiguo?.27:.2;
    this._pieza(0,1.18,w,.051,.059,baranda,d-.04);
    if (macizo) for (const y of [.34,.58,.82]) this._pieza(0,y,w-.18,.143,.043,cemento,d-.006);
    else this._pieza(0,base+.11,w,.035,.04,baranda,d-.04);
    const n=antiguo?10:4;
    for(let i=0;i<=n;i++) {
      this._pieza((i/n-.5)*(w-.073),(1.18+base)/2,antiguo?.025:.038,1.18-base,.038,baranda,d-.034);
    }
    for(const lado of LADOS) this._pieza(lado*(w/2-.04),1.18,.051,.052,d,baranda);
    if (!macizo && this.lote.count<this.max) {
      this.vanos.marcar(this.f,this.col,this.piso);
      this.panos.agregar(this.f,this.x,this.y,this.z,antiguo,w,base,d-.023);
    }
    if (!macizo && this.planta) this._maceta(this.i%2?.49:-.49,base,.07);
  }

  _ventana(x,ancho,base,dintel,material,vuelo,fino) {
    if (!fino) {
      this._pieza(x,dintel+.07,ancho+.34,.139,vuelo,material);
      if (base>.5) this._pieza(x,base-.055,ancho+.29,.107,vuelo+.041,material);
      return;
    }
    const viejo=this.f.k<4 || this.f.k===17;
    const j=viejo?.129:.064;
    for (const l of LADOS) this._pieza(x+l*(ancho+j)*.5,(base+dintel)*.5,j,dintel-base,.063,material);
    if (viejo) this._pieza(x,dintel+.175,ancho+.46,.07,vuelo+.04,claro);
    if (base>.5 && this.planta && this.arriba && ancho>1.3 && vuelo>.12) this._maceta(x+.16,base,.014);
  }

  _portal(fino) {
    const {i,j}=this, tipo=COLONIAL[j][i];
    if (tipo==='P' || tipo==='Z') {
      const r=tipo==='P'?1.10:1, cy=tipo==='P'?1.70:1.75;
      if (!fino) {
        for (const l of LADOS) {
          this._pieza(l*(r+.135),cy*.5,.264,cy,.073,piedra);
          this._pieza(l*(r+.135),cy-.06,.35,.12,.114,claro);
        }
      } else for(let n=0;n<11;n++) {
        const a=Math.PI*(n+.5)/11;
        this._pieza((r+.136)*Math.cos(a),cy+(r+.136)*Math.sin(a),.255,(r+.126)*.278,n===5?.13:.095,n===5?claro:piedra,0,a);
      }
    } else {
      const ventana=tipo==='V';
      this._ventana(0,ventana?1.04:tipo==='D'?1.1:1.36,ventana?.95:.12,ventana?2.45:2.4,piedra,.103,fino);
    }
  }

  _climatizacion(x,y,ancho=.8,alto=.55) {
    if (!this.arriba) return;
    this._pieza(x,y,ancho,alto,.34,carcasa);
    for(const lado of LADOS)this._pieza(x+lado*.28,y-alto*.5-.025,.048,.058,.365,metal);
    this._pieza(x+ancho*.5+.046,y-.12,.044,.33,.10,cemento);
  }

  _vano(fino) {
    const {k,color}=this.f, {i,j}=this;
    if (k===17) return this._portal(fino);
    if(!fino){
      // Las posiciones corresponden a las instalaciones de fachadas_capas.py.
      if(k===9 && (3*i+j)%7===0)this._climatizacion(.05,.525);
      if(k===8 && i%2 && (i+j)%5===0)this._climatizacion(.475,.67,.75,.50);
      if(k===14 && (2*i+3*j)%7===1)this._climatizacion(-.15,1.545);
      if((k===4 && i===2) || (k===5 && i===1)){
        const x=k===4?-1.47:-1.75;
        this._pieza(x,1.6,.093,3.203,.113,cemento);
        for(const y of [.66,2.67])this._pieza(x,y,.145,.047,.148,metal);
      }
    }
    if (k===20) {
      const t=CASA[j][i];
      if (t==='G') this._ventana(0,2.8,.04,2.45,cemento,this.libre?.29:.095,fino);
      if (t==='D') this._ventana(0,1.1,.15,2.35,barro,this.libre?.43:.10,fino);
      if (t==='J') this._ventana(0,1.6,1.15,2.4,claro,.085,fino);
      return;
    }
    if (k===18 || k===19 || k===21) {
      if (!fino && k===21) this._pieza(0,3.12,3.5,.083,.244,metal);
      else if (fino) this._pieza(-1.607,1.21,.20,2.38,.068,k===21?metal:cemento);
      return;
    }
    if (k===0) {
      this._ventana(0,1.2,.26,2.52,piedra,.107,fino);
      if (this.arriba) this._balcon(k,fino);
    } else if (k===1 || k===2) {
      this._ventana(0,1.1,k===1?.95:.72,k===1?2.45:2.36,k===1?claro:cal,.122,fino);
      if (k===2 && fino) this._pieza(-1.61,1.47,.198,2.22,.096,cal);
    } else if (k===3) {
      if ((j%2 && !(i%2)) || (j===2 && i===1)) this._ventana(0,.72,1.25,2.2,piedra,.081,fino);
    } else if (k===4 || k===7) {
      const chico=k===4 && ((i===2 && j===1) || (i===0 && j===3));
      const alto=k===7 && !((i+j)%4);
      this._ventana(0,chico?.60:alto?1:k===4?1.56:1.6,chico?1.5:alto?.2:1,chico?2.1:2.2,cemento,.079,fino);
      if (fino) this._pieza(-1.581,1.72,.235,2.94,.075,cemento);
    } else if (k===5 || k===6) {
      const ancho=k===6?2.5:i===2?1.24:1.76;
      this._ventana(0,ancho,k===6?.92:.98,k===6?2.42:2.22,color,this.arriba?.16:.067,fino);
      if (k===6 && !fino && this.libre) this._pieza(0,2.68,3.08,.12,.495,cal);
      if (k===5 && fino && this.arriba) {
        for (const y of [.969,2.268]) this._pieza(0,y,ancho+.102,.038,.207,hierro);
        for (const l of LADOS) this._pieza(l*(ancho/2+.025),1.62,.035,1.32,.047,hierro,.16);
      }
    } else if (k===8 || k===10) {
      if (!(i%2) && this.arriba) this._balcon(k,fino);
      else if(i%2) this._ventana(k===8?0:-.325,k===8?2.1:1.35,k===8?1.05:.85,k===8?2.42:2.6,color,.095,fino);
      if (fino && k===10 && i%2) for(let n=0;n<8;n++) this._pieza(.706,.964+n*.213,.68,.062,.116,madera);
    } else if (k===9) {
      this._ventana(0,3,1,2.5,cemento,.104,fino);
    } else if (k===11) {
      const x=[-.55,0,.45,-.1][(j+2*i)%4], w=[1.24,2.3,1.24,1.7][(i+j)%4];
      if (!fino) this._pieza(x,.29,w+.13,.06,.116,metal);
      if (fino) for(const l of LADOS) this._pieza(x+l*(w/2+.029),1.52,.059,2.46,.079,metal);
    } else if (k>=12 && k<=15 && fino) {
      const n=k===12?3:k===14?1:2;
      for(let l=0;l<n;l++) {
        const w=k===15?.28:k===14?.31:k===12?.055:.095;
        this._pieza(-1.75+3.5*l/n+(l===0?w*.5:0),1.6,w,3.2,k===13?.189:.113,k===12?metal:k===13?bronce:cemento);
      }
    }
  }

  _frente(f,cam,fino,radio) {
    this.f=f;
    this.sx=f.vano/3.5; this.sy=f.piso/3.2;
    const {k}=f;
    for (let piso=0;piso<f.pisos;piso++) {
      this.y=f.y+piso*f.piso;
      this.j=(f.v+piso)%4;
      if (Math.abs(this.y-cam.y)>radio) continue;
      if (!fino) {
        this.x=f.x+f.tx*f.ancho*.5; this.z=f.z+f.tz*f.ancho*.5;
        const alto=k===4 || k===7 ? .105 : k===12 ? .95 : k===13 ? .80 : k===14 ? 1.16 : k===15 ? .36 : 3.116;
        const color=k<4 || k===17?claro:k===12?metal:k===13?bronce:k===4||k===7||k===14||k===15?cemento:f.color;
        const w=f.columnas*3.5;
        this._pieza(0,alto,w,.109,.147,color);
        if(k<=2 || k===17) this._pieza(0,alto-.088,w,.068,.088,piedra);
      }
      for(let col=0;col<f.columnas;col++){
        if (this.lote.count>=this.max) return;
        const x=f.x+f.tx*(col+.5)*f.vano, z=f.z+f.tz*(col+.5)*f.vano;
        const d2=(cam.x-x)**2+(cam.z-z)**2+(cam.y-this.y)**2;
        if(d2>radio*radio)continue;
        this.esfera.center.set(x,this.y+f.piso*.5,z);
        this.esfera.radius=f.vano*.5+3+.078*Math.sqrt(d2);
        if(!this.frustum.intersectsSphere(this.esfera)) continue;
        this.x=x; this.z=z;
        this.col=col; this.piso=piso;
        this.i=(f.u+col)%4;
        const altura=this.y-this.suelo.relieve(x-f.tz*.52,z+f.tx*.52);
        this.arriba=altura>2.55;
        this.libre=altura+this.sy*2.35>2.38;
        this.planta=d2<500 && (col+2*piso+f.sem)%4===0;
        this._vano(fino);
      }
    }
  }

  recorta(camara,teselas,calidad) {
    const lote=this.lote, p=camara.position, radio=RADIO[calidad];
    if (!radio) { lote.visible=false; this.nivel=0; return; }
    if (this.nivel===calidad && this.p.distanceToSquared(p)<.64 && this.cambios===this.suelo.cambios &&
        this.n===teselas.size && this.aspecto===camara.aspect && Math.abs(this.fov-camara.fov)<1 &&
        Math.abs(this.q.dot(camara.quaternion))>.99955) return;
    this.n=teselas.size; this.cambios=this.suelo.cambios; this.nivel=calidad; this.max=CUPOS[calidad];
    this.p.copy(p); this.q.copy(camara.quaternion); this.aspecto=camara.aspect; this.fov=camara.fov;
    camara.updateMatrixWorld();
    this.frustum.setFromProjectionMatrix(this.matriz.multiplyMatrices(camara.projectionMatrix,camara.matrixWorldInverse));
    this.candidatos.length=0;
    for(const t of teselas.values()) {
      const m=t.edif;
      if(!m || !m.visible) continue;
      const esfera=m.geometry.boundingSphere;
      if(esfera && this.esfera.copy(esfera).applyMatrix4(m.matrixWorld).distanceToPoint(p)>radio+2)continue;
      let muros=this.cache.get(m);
      if (!muros) {
        muros=leerFachadas(m);
        this.cache.set(m,muros);
      }
      for (const f of muros) {
        const dx=p.x-f.x, dz=p.z-f.z, normal=dz*f.tx-dx*f.tz;
        if (normal<-.9 || normal>radio)continue;
        const u=dx*f.tx+dz*f.tz, v=p.y-f.y;
        const d2=normal**2+Math.max(-u,u-f.ancho,0)**2+Math.max(-v,v-f.alto,0)**2;
        if(d2>radio*radio)continue;
        this.esfera.center.set(f.x+f.tx*f.ancho*.5,f.y+f.alto*.5,f.z+f.tz*f.ancho*.5);
        this.esfera.radius=f.radio+2+radio*.08;
        if(!this.frustum.intersectsSphere(this.esfera))continue;
        f.d2=d2;
        this.candidatos.push(f);
      }
    }
    this.candidatos.sort((a,b)=>a.d2-b.d2);
    lote.count=0;
    this.panos.count=0;
    this.vanos.iniciar();
    for (const fino of [false,true]) {
      const d=fino?radio*.58:radio;
      for(const f of this.candidatos) {
        if(lote.count>=this.max || f.d2>d*d) break;
        this._frente(f,p,fino,d);
      }
      if (!fino) this.solidos=lote.count;
    }
    this.vanos.terminar();
    this.panos.actualizar();
    this.total=lote.count;
    lote.visible=lote.count>0;
    if (lote.visible) for (const a of [lote.instanceMatrix,lote.instanceColor,lote.geometry.attributes.oficio]) {
      a.clearUpdateRanges();
      a.addUpdateRange(0,lote.count*a.itemSize);
      a.needsUpdate=true;
    }
  }

  dispose() {
    if(U.barandasQ.value===this.vanos.mapa)U.barandasQ.value=null;
    this.vanos.mapa.dispose();
    this.panos.dispose();
    this.lote.removeFromParent();
    this.lote.geometry.dispose();
    this.lote.material.dispose();
    this.lote.dispose();
  }
}
