"""Verifica el aspecto de fachadas desde la calle y los tejados con las mismas cámaras en ambas compilaciones."""
from pathlib import Path

# Ojo y objetivo absolutos, hora solar y campo vertical.
CALLES = [
    ('chile', [-1700.56,34.29,1897.66], [-1689.55,36.66,1894.68], 10.3,62),
    ('bolivar', [-1763.77,25.45,2288], [-1774.75,28.66,2291.07], 15.5,60),
    ('cubiertas', [-1772,62,2276], [-1802,30,2308], 16.4,53),
    ('barro', [354.09,-2.53,-1016.85], [343.78,.07,-1012], 15.2,62),
    ('casas', [374.33,-2.57,-1006.55], [364.01,-.01,-1001.7], 16.1,58),
    ('balcones', [492.82,-8.69,-953.56], [502.29,-6.7,-959.9], 10.7,58),
    ('viviendas', [271.23,-4.13,-962.82], [281.77,-1.89,-967.15], 13.2,59),
    ('luces', [271.23,-4.13,-962.82], [281.77,-1.89,-967.15], 18.6,58),
    ('oficinas', [508.65,-9.65,-846.12], [510.75,-7.12,-857.33], 18.2,59),
    ('sanz', [1165.29,-3.58,-2382.02], [1165.93,.91,-2371.84], 14.8,52),
    ('gonzalez', [1148.54,-1.99,-2416.63], [1138.37,3.05,-2416.72], 20,55)
]
RONDA = [
    ('portales',[258,-1.6,2],[258,3.7,3.55],18.55,72),
    ('madera',[85,-1.45,2.05],[84,3.4,3.5],11.2,68),
    ('geranios',[141,-1,2.1],[137,3.2,4.45],17.7,66)
]


def serie(p, foto, estado, calidad):
    p.get_by_role('button',name='Jugar',exact=True).first.click()
    p.evaluate("""() => {
      J.R.setAnimationLoop(null);J.sinEscala=true;J.escala=1;dispatchEvent(new Event('resize'));
      J.trafico.densidad=J.gente.densidad=0;
      let seed=725; Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
    }""")
    p.add_script_tag(content=(Path(__file__).parent/'escena.js').read_text(encoding='utf8'))
    p.evaluate("""() => {
      window.fachada=async([a,b,h,fov])=>{
        await escena({x:a[0],z:a[2],h,clima:'despejado'});
        const C=J.C;
        C.fov=fov; C.updateProjectionMatrix(); C.position.set(...a); C.lookAt(...b); C.updateMatrixWorld(true);
        J.obj.recorta(C);J.ronda.actualizar(C);J.gente.dibujar(C);J.hitos.actualizar(C.position);
        J.cielo.actualizar(C.position,C,{x:0,y:0,z:0},0);
        J.pinta();
      };
    }""")
    for camaras,funcion in [(CALLES,'datos=>fachada(datos)'),(RONDA,'([a,b,h,fov])=>vista(a,b,{h,fov})')]:
        for nombre,a,b,h,fov in camaras:
            p.evaluate(funcion,[a,b,h,fov])
            foto(p,'arquitectura-'+estado+'-'+calidad+'-'+nombre)
            info=p.evaluate("""() => {
              const r=J.R.info.render;
              return [r.calls, r.triangles, J.R.getContext().getError(), J.relieveEdificios?.lote.count,
                      J.azoteas?.lotes.caseta.count,J.azoteas?.lotes.tanque.count,J.azoteas?.lotes.teja.count];
            }""")
            print(nombre,info,flush=True)
            assert info[0]>15 and info[1]>8000 and not info[2],info
            if estado=='actual' and calidad!='baja':
                if nombre=='chile':
                    assert info[3]>10,info
                if nombre=='cubiertas' and calidad in ('alta','ultra'):
                    assert info[4] and info[6],info
    if estado=='actual' and calidad=='alta':
        # Un primer plano sin tráfico, para ver el cristal y los cambios de perspectiva.
        p.evaluate('vista([258,-.6,1.53],[258,3.9,1.30],{h:18.7,fov:45})')
        foto(p,'detalle-escaparate')
        p.evaluate('fachada([[1147.74,2.6,-2412.65],[1138.37,3.05,-2416.72],20,37])')
        foto(p,'detalle-sala')
        p.evaluate('fachada([[271.23,.22,-962.82],[281.77,.64,-967.15],18.7,42])')
        foto(p,'detalle-cristal')
        for q in ('baja','media','ultra','alta'):
            visible,barandas,casetas,error=p.evaluate("""q=>{
                J.ui.opcion('calidad',q);J.pinta();
                const a=J.relieveEdificios;
                return [a.lote.visible,a.lote.visible && a.panos.count,J.azoteas.lotes.caseta.count,J.R.getContext().getError()];
            }""",q)
            print('Perfil',q,visible,barandas,casetas,error,flush=True)
            assert visible==(q!='baja') and bool(barandas)==visible and not error
            if q=='baja': assert not casetas
    print('Serie de arquitectura correcta',calidad,estado,flush=True)
