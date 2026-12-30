"""Pruebas del barrio sobre WebGL real. Miden trabajo dibujado y latencia en la misma cámara."""
from pathlib import Path
import json

RAIZ = Path(__file__).resolve().parents[1]


def medir(p, salida, foto, version, calidad):
    p.get_by_role('button',name='Jugar',exact=True).first.click()
    p.evaluate("""() => {
      J.R.setAnimationLoop(null); J.sinEscala=true; J.escala=1; dispatchEvent(new Event('resize'));
      J.trafico.densidad=0; J.gente.densidad=0;
      // Punto flotante reproducible para las llamadas a Math.random de la simulación.
      let semilla=22037;
      Math.random=()=>((semilla=Math.imul(semilla,1664525)+1013904223>>>0)/4294967296);
    }""")
    p.add_script_tag(content=(RAIZ/'pruebas'/'escena.js').read_text(encoding='utf8'))
    p.evaluate("""() => {
      window.muestra=()=>{
        const R=J.R,gl=R.getContext(),pix=new Uint8Array(4),tiempos=[],grupos={};
        const fin=()=>gl.readPixels(1,1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pix);
        J.pinta();fin();
        const old=R.renderBufferDirect;
        R.renderBufferDirect=function(c,s,g,m,o,...rest){
          const t=R.info.render.triangles;
          old.call(this,c,s,g,m,o,...rest);
          const d=R.info.render.triangles-t;
          if(d<1000)return;
          const k=(m.isMeshDepthMaterial?'sombra ':'')+(o.name||o.material?.name||
            Object.keys(g.attributes).slice(0,4).join(','));
          grupos[k]=(grupos[k]||0)+d;
        };
        try{J.pinta();fin()}finally{R.renderBufferDirect=old}
        for(let i=0;i<9;i++){
          const t=performance.now();J.pinta();fin();tiempos.push(performance.now()-t)
        }
        tiempos.sort((a,b)=>a-b);
        const normales={triangulos:R.info.render.triangles,dibujos:R.info.render.calls};
        const conSombras=[];
        for(let i=0;i<5;i++){
          J.cielo.solMed.shadow.needsUpdate=J.cielo.solLej.shadow.needsUpdate=true;
          const t=performance.now();J.pinta();fin();conSombras.push(performance.now()-t);
        }
        conSombras.sort((a,b)=>a-b);
        if(gl.getError())throw Error('Error WebGL');
        return {ancho:gl.drawingBufferWidth,alto:gl.drawingBufferHeight,ms:+tiempos[4].toFixed(2),
          ...normales,renovacion:{ms:+conSombras[2].toFixed(2),triangulos:R.info.render.triangles,dibujos:R.info.render.calls},
          detalle:Object.entries(grupos).sort((a,b)=>b[1]-a[1]).slice(0,12)};
      };
    }""")
    resumen={}
    for nombre,posicion in [
        ('plaza','escena({x:-1574,z:1984,h:12,clima:"despejado",r:.3})'),
        ('parque','escena({x:1365,z:-1980,h:15,clima:"despejado",r:.7})'),
        ('calle','vista([236,0,1.6],[252,.2,3.1],{h:17.35,fov:65})')
    ]:
        p.evaluate(posicion)
        r=resumen[nombre]=p.evaluate('muestra()')
        print(nombre,r,flush=True)
        assert r['dibujos']>20 and r['triangulos']>10000
        foto(p,'distrito-'+version+'-'+calidad+'-'+nombre)
    (salida/('rendimiento-'+version+'-'+calidad+'.json')).write_text(json.dumps(resumen,indent=2),encoding='utf8')
    if version=='actual':
        # El coste anterior se midió sin tráfico, como en la referencia.
        # El siguiente recorrido vuelve a habilitar la simulación urbana.
        p.evaluate("J.trafico.densidad=1.28; J.gente.densidad=1; J.trafico.inicio=true")
        p.evaluate('escena({x:1365,z:-1980,h:17.25,clima:"despejado"})')
        moviles=p.evaluate("""()=>{
          J.trafico.inicio=false;
          for(let n=0;n<135;n++)J.tic(1/30,false);
          const autos=J.trafico.autos.filter(v=>v.ia==='via');
          if(!autos.every(v=>Number.isFinite(v.x+v.y+v.z+v.v)&&v.v>=0))throw Error('Movimiento no válido');
          const c=J.C,f=J.foco();
          c.position.set(f.x-4.6,f.y+4.75,f.z+9);
          c.lookAt(f.x+4,f.y+1.65,f.z-16); c.updateMatrixWorld(true);
          J.obj.recorta(c); J.gente.dibujar(c);
          return {circulando:autos.length,enMarcha:autos.filter(v=>v.v>1).length,
            alcorques:J.obj.alcorques?.count};
        }""")
        print('Avenida Río Amazonas',moviles,flush=True)
        assert moviles['circulando']>2 and moviles['enMarcha'] and moviles['alcorques']
        foto(p,'distrito-avenida')
        vegetacion(p,foto)


def recorrido(p,salida,foto):
    def boton(nombre): return p.get_by_role('button',name=nombre,exact=True).first
    def tecla(k):
        p.keyboard.press(k)
        p.evaluate("J.tic(1/30,false)")
    p.evaluate("""() => {
      J.R.setAnimationLoop(null); J.sinEscala=true; J.escala=1; dispatchEvent(new Event('resize'));
      J.entrada.captura=()=>{};
      window.prepara=async()=>{
        for(let n=0;n<460;n++){
          J.tic(1/30,false);
          if(n>45 && J.ciudad.listo(J.pie.x,J.pie.z,180)
              && J.ronda.T.filter(t=>t.estado===2).length>=4)break;
          await new Promise(ok=>setTimeout(ok,24));
        }
        J.pinta();
        return [J.modo,J.pie.x,J.pie.z];
      };
      window.avanzar=(dir,cuadros,criterio=()=>false)=>{
        J.simula={y:dir};
        for(let n=0;n<cuadros && !criterio(); n++)J.tic(1/30,false);
        J.simula=null;
        for(let n=0; n<10;n++)J.tic(1/30,false);
        J.pinta();
      };
    }""")
    for i,identificador in enumerate(['cafe','taller','galeria']):
        if i: tecla('Escape')
        boton('Actividades').click()
        boton('Interiores').click()
        if not i:
            p.screenshot(path=str(salida/'distrito-menu.png'))
        p.get_by_role('button',name='Visitar',exact=True).nth(i).click()
        print(identificador,p.evaluate('prepara()'),flush=True)
        foto(p,'puerta-'+identificador)
        p.evaluate("avanzar(1,55,()=>J.vida2.acc?.texto.includes('entrar'))")
        accion=p.evaluate("J.vida2.acc?.texto")
        assert accion and 'entrar' in accion,(identificador,accion,p.evaluate('[J.pie.x,J.pie.z]'))
        anterior=p.evaluate("[J.pie.x,J.pie.z,J.dinero]")
        tecla('e')
        assert p.evaluate('J.interiores.act?.local.id')==identificador
        assert p.locator('.iu-minimapa').is_hidden()
        foto(p,'interior-'+identificador)
        assert p.evaluate('J.R.info.render.calls')<65
        p.evaluate("avanzar(1,160,()=>J.interiores.act.aviso.startsWith('Pulsa E para'))")
        print('Acción',p.evaluate("J.interiores.act.aviso"),flush=True)
        if not i: p.evaluate("J.vida=65")
        tecla('e')
        if not i:
            assert p.evaluate('J.dinero')==anterior[2]-4 and p.evaluate('J.vida')==90
            assert p.evaluate("JSON.parse(localStorage.getItem('quito.partida.v1')).dinero===J.dinero")
        elif i==1:
            tecla('e')
            assert p.evaluate('J.interiores.act.pasoBarro')==2
        else:
            assert p.evaluate('J.interiores.act.obra')==1
        p.evaluate('avanzar(0,30)')
        foto(p,'interaccion-'+identificador)
        if i==1:
            tecla('Escape')
        else:
            p.evaluate('avanzar(-1,165)')
            tecla('e')
        assert p.evaluate("!J.interiores.act && J.estadoJuego==='juego' && J.modo==='pie'")
        assert p.evaluate('([x,z])=>Math.hypot(J.pie.x-x,J.pie.z-z)<.1',anterior)
        assert p.locator('.iu-minimapa').is_visible()
        assert p.evaluate('J.R.getContext().getError()===0')
    print('Tres interiores, accesos a pie, compra, torno, exposición y retorno correctos',flush=True)
    p.add_script_tag(content=(RAIZ/'pruebas'/'escena.js').read_text(encoding='utf8'))
    vegetacion(p,foto)


def vegetacion(p,foto):
    salida=RAIZ/'output'/'playwright'
    p.evaluate('escena({x:1210,z:-2025,h:15,clima:"despejado"})')
    p.evaluate("""() => {
        J.aPie({x:1210,z:-2025},{x:1214.2,z:-2031.8});
        for(let n=0;n<110;n++) J.tic(1/30,false);
        const f=J.pie, c=J.C;
        f.oculto=true;
        c.position.set(1210,J.suelo.relieve(1210,-2025)+1.22,-2025);
        c.lookAt(1214.2,J.suelo.relieve(1214.2,-2031.8)+2.5,-2031.8);
        c.updateMatrixWorld(true);
        J.veg.actualizar(f.x,f.y,f.z,c.position,.9); J.obj.recorta(c); J.gente.dibujar(c);
        J.cielo.actualizar(f,c,{x:0,y:0,z:0},0);
        const u=J.cielo.domo.material.uniforms;
        u.viento.value.set(9,1);
        J.pinta();
    }""")
    plantas=p.evaluate("J.veg.grupo.children.map(m=>[m.userData.total,m.count])")
    print('Plantas totales y visibles',plantas,flush=True)
    assert sum(q[0] for q in plantas)>sum(q[1] for q in plantas)>0
    foto(p,'distrito-viento-1')
    p.evaluate("J.cielo.domo.material.uniforms.tiempo.value+=1.5")
    foto(p,'distrito-viento-2')
    assert (salida/'distrito-viento-1.png').read_bytes()!=(salida/'distrito-viento-2.png').read_bytes()
    p.evaluate("""() => {
        J.estados.poner('tormenta');
        const c=J.C, pos=c.position.clone(),rot=c.quaternion.clone();
        for(let n=0;n<195;n++)J.tic(1/30,false);
        c.position.copy(pos); c.quaternion.copy(rot); c.updateMatrixWorld(true);
        J.obj.recorta(c);
    }""")
    foto(p,'distrito-tormenta')
    assert p.evaluate("J.cielo.lluvia>.2 && J.R.getContext().getError()===0")
    print('Viento, tormenta y recorte de vegetación correctos',flush=True)
