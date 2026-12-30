// Un solo lote para los bordes de piedra de los árboles en parterres y aceras.
import * as THREE from 'three';

function borde() {
  const p=[], c=[], color=new THREE.Color();
  const punto=(a,r,h)=>[r*Math.cos(a),h,r*Math.sin(a)];
  const cara=(t,a,b,d)=>{
    p.push(...a,...b,...d);
    color.set(t);
    for(let i=0;i<3;i++) c.push(color.r,color.g,color.b);
  };
  const perfil=[[.86,-.17],[.86,.12],[.81,.166],[.66,.166],[.63,.13],[.63,.078]];
  for(let i=0;i<16;i++) {
    const a=i*Math.PI/8, b=a+Math.PI/8;
    const piedra=[0xc5bba8,0xb5aa94,0xada799,0xbeb6a3][i%4];
    for(let j=0;j<perfil.length-1;j++){
      const x=punto(a,...perfil[j]), y=punto(b,...perfil[j]);
      const u=punto(a,...perfil[j+1]), v=punto(b,...perfil[j+1]);
      const t=j===0?0x857e72:j===4?0x63594b:piedra;
      cara(t,x,u,v); cara(t,x,v,y);
    }
    cara(i%2?0x594c34:0x51442f,[0,.078,0],punto(b,.63,.078),punto(a,.63,.078));
    // Hierba baja en el perímetro interior.
    for(let k=0;k<3;k++){
      const q=a+.11*k, r=.44+.08*Math.sin(i*7+k*2), h=.18+.076*Math.cos(i*2+k*3);
      cara(k===1?0x758137:0x536a31,punto(q-.08,r,.075),punto(q+.09,r+.11,h),punto(q+.08,r,.075));
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
  g.computeVertexNormals();
  return g;
}

export function crearAlcorques() {
  const m = new THREE.InstancedMesh(borde(),new THREE.MeshLambertMaterial({
    name:'piedra y tierra',vertexColors:true,side:THREE.DoubleSide
  }),128);
  m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  m.count=0;
  m.receiveShadow=true;
  m.visible=false;
  return m;
}

// La superficie de la cartografía se extiende a veces más allá del ancho real de la vía.
// Comprueba el borde del grafo para no añadir piedras dentro de un carril.
export function alcorque(suelo,x,z,y) {
  const c=suelo.clase(x,z);
  if(c<0 || c>3 || !suelo.grafo) return null;
  const acera=c===3, h=suelo.relieve(x,z)+(acera?.15:0);
  if(Math.abs(y-h)>.6) return null;
  const p=suelo.grafo.proyecta(x,z,16,h);
  if(!p) return null;
  const libre=Math.abs(p.lat)-p.a.w*.5;
  if(libre<(acera?.53:.92))return null;
  // Un brocal bajo en las veredas. Ajustar el diámetro al borde de la calzada.
  const escala=acera?Math.min(.76,(libre-.08)/.86):1;
  const dx=(suelo.relieve(x+.8,z)-suelo.relieve(x-.8,z))/1.6;
  const dz=(suelo.relieve(x,z+.8)-suelo.relieve(x,z-.8))/1.6;
  return new THREE.Matrix4().set(escala,0,0,x, dx*escala,acera?.62:1,dz*escala,h, 0,0,escala,z, 0,0,0,1);
}
