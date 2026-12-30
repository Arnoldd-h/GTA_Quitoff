"""Comprueba la compilación de juego en Chromium con WebGL2, sin usar partidas ni perfil personales.
python pruebas/arranque.py [--recorrido | --actividades | --graficos actual] [--calidad media] [--carpeta dist]
"""
import argparse
import base64
import json
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

RAIZ = Path(__file__).resolve().parents[1]
SALIDA = RAIZ/"output"/"playwright"


class Local(SimpleHTTPRequestHandler):
    def log_message(self, *args): pass
    def log_error(self, *args):
        print("HTTP",self.path,args,flush=True)


def foto(pagina, nombre):
    png = pagina.evaluate("""() => {
        J.pinta();
        return J.R.domElement.toDataURL('image/png').split(',')[1];
    }""")
    ruta = SALIDA/(nombre+'.png')
    ruta.write_bytes(base64.b64decode(png))
    assert ruta.stat().st_size > 8000, f"Captura vacía: {nombre}"


def probar(p, url, args):
    browser = p.chromium.launch(channel="chromium", headless=True, args=["--enable-webgl","--ignore-gpu-blocklist"])
    pagina = browser.new_page(viewport={"width":960,"height":600}, service_workers="block")
    errores=[]
    def error(msg):
        print('ERROR', msg[:1400], flush=True)
        errores.append(msg)
    pagina.on("pageerror", lambda e: error(str(e)))
    pagina.on("console", lambda m: error(str(m.location)+' '+m.text) if m.type=="error" else None)
    pagina.on("response", lambda r: error(str(r.status)+' '+r.url) if r.status>=400 else None)
    opciones = dict(calidad=args.calidad, distancia=450, radio="Radio apagada", volumen=dict(general=0, efectos=0, radio=0))
    pagina.add_init_script("localStorage.setItem('quito.opciones.v1', JSON.stringify("+json.dumps(opciones)+"))")
    pagina.goto(url,wait_until="domcontentloaded",timeout=60000)
    pagina.wait_for_function("window.J?.estadoJuego === 'inicio' || document.body.innerText.includes('No se pudo cargar')",timeout=150000)
    info = pagina.evaluate("""() => {
        if(J.estadoJuego!=='inicio') throw new Error(document.body.innerText);
        const gl=J.R.getContext(), ext=gl.getExtension('WEBGL_debug_renderer_info');
        return {gpu:ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL), tramos:J.ronda.T.length,
          modelos:J.gente.fig.vecinos.grupos.filter(g=>g.modelo).length, calidad:J.ui.opciones.calidad};
    }""")
    print(info,flush=True)
    assert info['tramos']==6 and info['modelos']==3
    if args.arquitectura:
        from arquitectura import serie
        serie(pagina,foto,args.arquitectura,args.calidad)
        browser.close()
        if errores: raise RuntimeError(f"{len(errores)} errores en Chromium")
        return
    if args.rendimiento or args.distrito:
        from distrito import medir, recorrido
        if args.rendimiento: medir(pagina,SALIDA,foto,args.rendimiento,args.calidad)
        if args.distrito: recorrido(pagina,SALIDA,foto)
        browser.close()
        if errores: raise RuntimeError(f"{len(errores)} errores en Chromium")
        return
    if args.graficos:
        from graficos import serie
        serie(pagina, SALIDA, foto, args.calidad, args.graficos)
        browser.close()
        if errores: raise RuntimeError(f"{len(errores)} errores en Chromium")
        return
    if args.actividades:
        from actividades import recorrido
        recorrido(pagina, SALIDA, foto)
        browser.close()
        if errores: raise RuntimeError(f"{len(errores)} errores en Chromium")
        return
    if args.recorrido:
        pagina.get_by_role('button',name='Personaje',exact=True).click()
        for k,nombre in enumerate(['Jorge','Andrés','Manuel'],10):
            pagina.get_by_role('button',name=nombre,exact=True).click()
            pagina.wait_for_function("k=>J.paneles.v?.p.k===k",arg=k)
            assert pagina.evaluate("JSON.parse(localStorage.getItem('quito.personaje.v1')).k")==k
        pagina.get_by_role('button',name='Caminar',exact=True).click()
        pagina.wait_for_function("J.paneles.v.p.amp>.75")
        assert pagina.evaluate("""() => {
            const c = document.querySelector('.iu-figura').getBoundingClientRect();
            const panel = document.querySelector('.iu-panel').getBoundingClientRect();
            return c.top>=panel.top && c.bottom<=panel.bottom;
        }"""), 'La vista del personaje queda recortada'
        pagina.screenshot(path=str(SALIDA/'selector.png'))
        pagina.keyboard.press("Escape")
    pagina.get_by_role("button", name="Jugar", exact=True).first.click(timeout=60000)
    pagina.wait_for_function("J.estadoJuego==='juego'",timeout=30000)
    pagina.evaluate("J.R.setAnimationLoop(null)")
    foto(pagina,'inicio')
    if args.recorrido:
        pagina.add_script_tag(content=(RAIZ/"pruebas"/"escena.js").read_text(encoding='utf8'))
        pagina.add_script_tag(content=(RAIZ/"pruebas"/"vecinos.js").read_text(encoding='utf8'))
        pagina.evaluate("escena({pie:true,h:11})")
        assert pagina.evaluate("""J.modo==='pie' && J.pie.k===12 &&
            J.gente.l.filter(p=>p.k===12).length===1 &&
            J.gente.fig.vecinos.grupos[2].actores.some(a=>a.raiz.visible)"""), "El personaje seleccionado no aparece al bajar"
        foto(pagina,'a-pie')
        for i, s in enumerate([20, 79, 134, 185, 228, 314, 236],1):
            hora=20 if i==7 else 12
            resultado=pagina.evaluate("([s,h])=>vista([s,0,1.63],[s+15,0,3.6],{h, fov:66})",[s,hora])
            print(s,hora,resultado,flush=True)
            foto(pagina,'ronda-'+str(i))
        assert pagina.evaluate("J.ronda.T.every(t=>t.estado===2)")
        assert pagina.evaluate("J.gente.l.some(p=>p.ronda)")
        pagina.evaluate("vista([242,0,1.42],[234,0,1.1],{h:13,clima:'nublado',fov:43})")
        for nombre,fase in [('vecinos',0),('marcha',1),('saludo',2)]:
            pagina.evaluate("f=>posarVecinos(f)",fase)
            foto(pagina,nombre)
        print(pagina.evaluate('medirVecinos()'),flush=True)
        assert pagina.evaluate("J.R.getContext().getError()===0")
    browser.close()
    if errores: raise RuntimeError(f"{len(errores)} errores en Chromium")


if __name__=='__main__':
    a=argparse.ArgumentParser()
    a.add_argument('--recorrido',action='store_true')
    a.add_argument('--actividades',action='store_true')
    a.add_argument('--graficos',choices=['antes','actual'])
    a.add_argument('--arquitectura',choices=['antes','actual'])
    a.add_argument('--rendimiento',choices=['base','actual'])
    a.add_argument('--distrito',action='store_true')
    a.add_argument('--calidad',default='media')
    a.add_argument('--carpeta',default='dist')
    args=a.parse_args()
    raiz=RAIZ/args.carpeta
    assert (raiz/'index.html').is_file(), "Ejecuta npm run build antes"
    SALIDA.mkdir(parents=True,exist_ok=True)
    with ThreadingHTTPServer(('127.0.0.1',0),partial(Local,directory=str(raiz))) as srv:
        threading.Thread(target=srv.serve_forever,daemon=True).start()
        try:
            with sync_playwright() as p: probar(p,f'http://127.0.0.1:{srv.server_port}/',args)
        finally: srv.shutdown()
    print('Arranque correcto')
