"""Serie reproducible de escenas en Chromium con lecturas sincronizadas de la GPU."""
from arranque import RAIZ

def serie(p, salida, foto, calidad, version):
    prefijo='luz-'+version+'-'+calidad+'-'
    p.get_by_role('button',name='Jugar',exact=True).first.click()
    p.evaluate("""() => {
        J.R.setAnimationLoop(null); J.sinEscala=true; J.escala=1;
        dispatchEvent(new Event('resize'));
        J.trafico.densidad=0; J.gente.densidad=0;
    }""")
    for js in ['escena','vecinos']:
        p.add_script_tag(content=(RAIZ/'pruebas'/(js+'.js')).read_text(encoding='utf8'))
    p.evaluate("""() => {
      const gl=J.R.getContext();
      window.gpu=()=>{
        const pix=new Uint8Array(4);
        const dibuja=()=>{J.pinta();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pix)};
        dibuja();
        const t=performance.now();
        for(let i=0;i<4;i++)dibuja();
        const ms=(performance.now()-t)/4;
        if(gl.getError()!==gl.NO_ERROR) throw Error('Error de WebGL en la captura');
        return {ms:+ms.toFixed(1),ancho:gl.drawingBufferWidth,dibujos:J.R.info.render.calls};
      };
      window.ambiente=(hora,lluvia,niebla,nubes,mojado)=>{
        const c=J.cielo;
        Object.assign(c,{hora,lluvia,niebla,nubes,rayo:0,deriva:0.22});
        J.obj.actualizar(J.foco().x,J.foco().z,.25,J.C);
        const u=c.domo.material.uniforms;
        u.mojado.value=mojado;u.tiempo.value=32;
        c.actualizar(J.foco(),J.C,{x:0,y:0,z:0,set(){return this},length(){return 0}},0);
        J.obj.actualizar(J.foco().x,J.foco().z,.25,J.C);
        J.pinta();
      }
    }""")
    def toma(nombre):
        foto(p,prefijo+nombre)
        print(nombre,p.evaluate('gpu()'),flush=True)
    p.evaluate('escena({x:-1574,z:1984,h:16,clima:"despejado"})')
    p.evaluate("""() => {
       const c=J.C, y=J.suelo.relieve(-1593,1995);
       c.position.set(-1593,y+1.9,1995);
       c.lookAt(-1612,y+6.4,1968);c.updateMatrixWorld(true);
       J.obj.recorta(c); J.gente.dibujar(c);
       ambiente(16,0,.04,.32,0)
    }""")
    toma('plaza')
    p.evaluate('vista([79,0,1.62],[95,.3,4.6],{h:12,fov:66})')
    p.evaluate('ambiente(12,0,.03,.3,0)')
    toma('cal')
    p.evaluate('vista([242,0,1.42],[234,0,1.1],{h:13,clima:"nublado",fov:43})')
    p.evaluate('ambiente(13,0,.15,.83,0);posarVecinos(0)')
    if version=='actual':
        resoluciones=p.evaluate("""J.gente.fig.vecinos.grupos.map(({modelo})=>{
          const m=modelo.getObjectByName('lod0').material;
          return [m.map.image.width,m.normalMap.image.width,m.roughnessMap?.image.width||0];
        })""")
        tam=2048 if calidad in ['alta','ultra'] else 1024
        assert resoluciones==[[tam,tam,0 if calidad=='baja' else 512]]*3, resoluciones
        print('Atlas en la GPU',resoluciones,flush=True)
    toma('ropa')
    p.evaluate('J.C.fov=26;J.C.updateProjectionMatrix();posarVecinos(0,2.25)')
    toma('retrato')
    p.evaluate('vista([236,0,1.6],[252,.2,3.1],{h:17.35,fov:65})')
    p.evaluate('ambiente(17.38,0,.35,.3,.18)')
    toma('sol')
    p.evaluate('ambiente(17.6,.84,.44,.99,1)')
    toma('lluvia')
    p.evaluate('vista([236,0,1.6],[252,.2,3.1],{h:20,fov:65})')
    p.evaluate('ambiente(20,0,.10,.45,.02)')
    toma('noche')
    p.evaluate('ambiente(20,.45,.29,.91,1)')
    toma('mojado')
    p.evaluate('J.cielo.granizo=1;ambiente(15,1,.49,1,1)')
    toma('granizo')
    p.evaluate('J.cielo.granizo=0;J.cielo.sombras(false);ambiente(7,0,.95,.77,.35)')
    toma('niebla')
    p.evaluate('J.cielo.sombras(true);ambiente(12,0,.08,.1,0)')
    assert p.evaluate("J.R.getContext().getError()===0")
    if version=='actual' and calidad=='alta':
        for q in ['baja','media','ultra','alta']:
            resultado=p.evaluate("""async q=>{
                J.ui.opcion('calidad',q);
                ambiente(17.1,.51,.23,.64,.95);
                const hdr=q==='alta'||q==='ultra';
                if (hdr!==!!J.post || (q==='media')!==!!J.bordes) throw Error('Perfil '+q);
                if (hdr && !J.post.aire.material.defines.SOMBRA) throw Error('Faltan sombras volumétricas');
                if (hdr && J.post.aire.uniforms.profundidad.value!==J.post.aire.hdr.depthTexture) throw Error('Falta profundidad');
                return gpu();
            }""",q)
            print('Cambio a',q,resultado,flush=True)
    print('Serie visual correcta',prefijo,flush=True)
