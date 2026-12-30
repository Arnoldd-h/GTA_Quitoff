"""Recorrido de los puntos de interacción en la compilación real. npm run actividades."""
def recorrido(p, salida, foto):
    def boton(nombre): return p.get_by_role('button',name=nombre,exact=True).first
    def simular():
        p.evaluate("""() => {
            J.R.setAnimationLoop(null);
            J.entrada.captura=()=>{};
            J.sinPolicia=true;
            J.trafico.densidad=0;
            J.simula={}; J.sinEscala=true;
            window.avanza = async (n=20) => {
                for(let i=0;i<n;i++) {
                    J.tic(1/30,false);
                    if(i%6===0) await new Promise(ok=>setTimeout(ok,18));
                }
                J.pinta();
                return [J.mis.act?.i,J.vida2.acc?.texto,J.dinero,J.modo,J.auto?.tipo];
            };
            window.esperaZona = async (ronda=false) => {
                let n=0;
                while(n++<420){
                    J.tic(1/30,false);
                    const f=J.foco();
                    if(n>40 && J.ciudad.listo(f.x,f.z,220) && (!ronda ||
                       J.ronda.T.filter(q=>q.estado===2).length>=4))break;
                    await new Promise(ok=>setTimeout(ok,30));
                }
                return avanza(15);
            };
            window.camina = async (o) => {
              const f=J.pie;
              for(let n=0;n<100;n++) {
                const dx=o.x-f.x,dz=o.z-f.z;
                if(Math.hypot(dx,dz)<.85)break;
                J.cam.r=Math.atan2(dx,-dz);
                J.simula={y:1};
                J.tic(1/30,false);
              }
              J.simula={}; J.vida2.ta=0;
              return avanza(12);
            };
            window.recorrer = async (camino) => {
              // Simula las mismas entradas que el teclado. No cambia las coordenadas del jugador.
              const f=J.pie;
              for(const p of camino) {
                const o=typeof p==='number' ? J.suelo.calle.punto(p) : p;
                let i=0;
                while(Math.hypot(f.x-o.x,f.z-o.z)>1.15 && i++<530) {
                  J.cam.r=Math.atan2(o.x-f.x,f.z-o.z);
                  J.simula={y:1,correr:true};
                  J.tic(1/20,false);
                  if(i%28===0) await new Promise(ok=>setTimeout(ok,8));
                }
                if(i>=530)throw Error('Paso obstruido '+JSON.stringify([f.x,f.z,o]));
              }
              J.simula={}; J.vida2.ta=0;
              return avanza(18);
            };
            window.pulsa = k => {
                J.simula={pul:new Set([k])}; J.tic(1/30,false); J.simula={};
            };
            window.situa = (o, d=0) => {
                const f=J.foco(), a=o.giro || 0;
                f.x=o.x+Math.sin(a)*d; f.z=o.z+Math.cos(a)*d;
                f.y=J.suelo.en(f.x,f.z,J.suelo.relieve(f.x,f.z)+2).y+.03;
                J.cam.r=f.rumbo=-a; J.cam.ya=undefined; J.vida2.ta=0;
                f.vx=f.vz=f.vy=0;
                J.ciudad.prisa=true;
            };
        }""")
    simular()
    boton('Actividades').click()
    assert p.locator('[data-mision=taxi]').count()==0
    p.screenshot(path=str(salida/'actividades.png'))
    p.locator('[data-mision=ronda]').click()
    print('Llegada',p.evaluate('esperaZona(true)'),flush=True)
    assert p.evaluate("J.modo==='pie' && J.estados.estadoActual().id==='noche'")
    foto(p,'encargo')
    def objetivo(i):
        assert p.evaluate('J.mis.act.i')==i
        datos=p.evaluate('async()=>{situa(J.mis.objetivo());return await avanza(10)}')
        print('Objetivo',i,datos,flush=True)
        if datos[0]==i:
            assert datos[1] and 'Pulsa E' in datos[1], datos
            p.evaluate("pulsa('KeyE')")
            assert p.evaluate('J.mis.act?.i')!=i
    print('Acercamiento',p.evaluate('camina(J.mis.objetivo())'),flush=True)
    assert p.evaluate("J.vida2.acc?.texto.includes('Luz')")
    p.evaluate("pulsa('KeyE')")
    assert p.evaluate("J.mis.act.i===1")
    p.evaluate('J.partidas.guarda(1)')
    p.reload(wait_until='domcontentloaded')
    p.wait_for_function("window.J?.estadoJuego === 'inicio'",timeout=150000)
    simular()
    assert p.evaluate("J.mis.act.i===1 && J.modo==='pie' && J.estados.estadoActual().id==='noche'")
    boton('Jugar').click()
    p.evaluate('esperaZona(true)')
    ida=p.evaluate('recorrer([196,211,218,{x:-1758,z:2410},J.mis.objetivo()])')
    print('A pie hasta Santo Domingo',ida,flush=True)
    assert ida[0]==1 and 'recoger el chocolate' in (ida[1] or '')
    p.evaluate("pulsa('KeyE')")
    assert p.evaluate("J.mis.act.i===2")
    vuelta=p.evaluate('recorrer([{x:-1740,z:2401},{x:-1758,z:2410},218,240,260,J.mis.locales[2]])')
    print('A pie hasta El Horno',vuelta,flush=True)
    assert vuelta[0]==3 and 'entregar el pedido' in (vuelta[1] or '')
    p.evaluate("pulsa('KeyE')")
    assert p.evaluate("!J.mis.act && J.dinero===240 && J.mis.hechas.has('ronda') && !J.estados.manual")
    for id in ['domingo','grande','francisco','ejido','mariscal','carolina']:
        print(id,p.evaluate("""async id=>{
          const l=J.mis.locales.find(q=>q.id===id);
          J.cielo.hora=12;J.horaFija=true;J.clima.modo='despejado';
          situa(l,6);return await esperaZona();
        }""",id),flush=True)
        foto(p,'puesto-'+id)
        datos=p.evaluate("""async id=>{
          const l=J.mis.locales.find(q=>q.id===id);return await camina(l);
        }""",id)
        assert 'comprar' in (datos[1] or ''), datos
        if id=='francisco': foto(p,'interior-francisco')
        p.evaluate("pulsa('KeyE')")
        assert p.evaluate("id=>J.mis.sellos.has(id)",id)
    for id,n,pago in [('taxi',6,135),('reparto',3,180),('patrimonio',4,300)]:
        antes=p.evaluate('J.dinero')
        p.evaluate("pulsa('Escape')")
        boton('Actividades').click()
        p.locator('[data-mision='+id+']').click()
        if id=='patrimonio':
            p.evaluate("J.aPie(J.mis.objetivo(),null)")
        for i in range(n): objetivo(i)
        assert p.evaluate("!J.mis.act && J.dinero")==antes+pago
    p.evaluate("pulsa('Escape')")
    boton('Actividades').click()
    p.get_by_role("button",name="Pasaporte · 6/8").click()
    p.screenshot(path=str(salida/'pasaporte.png'))
    p.get_by_role("button",name="Ir al local").first.click()
    assert p.evaluate("J.modo==='pie' && J.estadoJuego==='juego'")
    assert p.evaluate("J.R.getContext().getError()===0")
    print('Historia, recarga, compras, taxi, moto y corredor verificados',flush=True)
