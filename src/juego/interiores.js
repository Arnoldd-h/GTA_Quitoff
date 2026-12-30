import { accesos, senal, sala, actualizarSala, usarPieza, avanzar, indicacion } from '../mundo/interiores.js';

// La persona permanece en la acera en el mundo exterior. El paseo interior usa
// coordenadas locales para no interferir con el tráfico, el mapa ni las partidas.
export class Interiores {
  constructor(J) {
    this.J = J;
    this.locales = accesos(J.suelo);
    this.act = null;
    this.salas = new Map();
    this.senales = new Map();
  }

  actualizar(f) {
    for (const l of this.locales) {
      const cerca = Math.hypot(f.x-l.x, f.z-l.z) < 77;
      if (cerca && !this.senales.has(l.id)) {
        const s = senal(l);
        this.J.escena.add(s);
        this.senales.set(l.id, s);
      }
      const s = this.senales.get(l.id);
      if (s) s.visible = cerca;
    }
  }

  _cerca(f) {
    const J = this.J;
    if (!J.pie || J.sube || J.asiento || J.viaje || J.charlas?.act) return null;
    return this.locales.find(l => Math.abs(f.y-l.y)<1.6 && Math.hypot(f.x-l.x,f.z-l.z)<1.35);
  }

  accion(f) {
    if (this.act) return null;
    const l = this._cerca(f);
    if (l) return { texto: 'Pulsa E para entrar · ' + l.nombre, hacer: () => this.entrar(l) };
    return null;
  }

  entrar(l) {
    const J = this.J;
    // La oferta de Vida puede haberse mostrado antes de iniciarse la persecución.
    if (J.mis?.nivel || J.mis?.act?.t != null) return false;
    if (this.act || !l || this._cerca(J.foco()) !== l) return false;
    if (!this.salas.has(l.id)) this.salas.set(l.id,sala(l));
    const a = this.act = this.salas.get(l.id);
    Object.assign(a,{x:0, z:a.fondo-1.18, r:0, i:.085, fase:0, balance:0, aviso:null});
    Object.assign(J.pie,{vx:0,vz:0,ux:0,uz:0,v:0});
    J.vida2.acc = null;
    J.ay = null;
    J.son.puerta();
    J.ui.titular(l.nombre, l.descripcion);
    this.paso(0,{});
    return true;
  }

  salir() {
    if (!this.act) return;
    const J=this.J;
    this.act=null;
    J.vida2.ta=0;
    J.vida2.acc=null;
    J.ay=null;
    J.ui.ayuda(null);
    J.son.puerta();
  }

  _usar() {
    const a=this.act, J=this.J;
    if (a.local.id==='cafe') {
      if (J.dinero<4) {
        J.ui.mensaje('El café cuesta $4. Saldo insuficiente.',{tipo:'alerta',ms:2600});
        return;
      }
      J.dinero-=4;
      const vida=J.vida;
      J.vida=Math.min(100,J.vida+25);
      J.son.ui('compra');
      J.ui.mensaje('Café pasado · −$4' + (vida<100?' · +'+Math.round(J.vida-vida)+' de salud':''),{tipo:'dinero',ms:3000});
      J.guardar();
    } else {
      const aviso=usarPieza(a);
      if (aviso) {
        J.son.ui('punto');
        J.ui.mensaje(aviso,{tipo:'info',ms:3900});
      }
    }
  }

  paso(dt,e) {
    const J=this.J, a=this.act;
    if (!a) return;
    if (e.pul?.has('Escape') || e.pul?.has('KeyM')) return this.salir();
    const sens=J.cam?.sens || 1;
    a.r+=(e.cx||0)*sens;
    a.i=Math.max(-1.22,Math.min(1.33,a.i+(e.cy||0)*sens));
    const x=e.x||0, z=e.yPie??e.y??0, m=Math.hypot(x,z), c=Math.cos(a.r), s=Math.sin(a.r);
    const d=Math.min(dt,.1)*(e.correr?3.9:2.25)/Math.max(1,m);
    const recorrido=avanzar(a,(x*c+z*s)*d,(x*s-z*c)*d);
    a.fase+=recorrido*5.2;
    a.balance+=(Math.min(1,recorrido/Math.max(dt,.001))-a.balance)*Math.min(1,dt*13);
    a.camara.rotation.set(-a.i,-a.r,0,'YXZ');
    a.camara.position.set(a.x,1.58+Math.sin(a.fase)*.016*a.balance,a.z);
    actualizarSala(a,dt,J.cielo.hora);
    let t=indicacion(a);
    if (e.pul?.has('KeyE')) {
      if (t.salida) return this.salir();
      if (t.usar) { this._usar(); t=indicacion(a); }
    }
    if (t.texto!==a.aviso) { a.aviso=t.texto; J.ui.ayuda(a.aviso); }
  }

  pintar() {
    const a=this.act;
    if (!a) return;
    const R=this.J.R, canvas=R.domElement, aspecto=canvas.width/Math.max(1,canvas.height);
    if (a.camara.aspect!==aspecto) {
      a.camara.aspect=aspecto;
      a.camara.updateProjectionMatrix();
    }
    R.render(a.escena,a.camara);
  }
}
