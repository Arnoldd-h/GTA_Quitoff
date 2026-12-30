"""Comprueba los dos recorridos descargables en Chromium sin conexión."""
from pathlib import Path
from playwright.sync_api import sync_playwright

carpeta=Path(__file__).resolve().parents[1]/'output'/'playwright'


def comprobar(pagina):
    pagina.evaluate('Promise.all([...document.images].map(i=>i.decode()))')
    assert pagina.evaluate('Array.from(document.images).every(i=>i.naturalWidth===960 && i.naturalHeight===600)')
    assert pagina.evaluate('document.documentElement.scrollWidth<=innerWidth')


def abrir(pagina,nombre):
    pagina.goto((carpeta/nombre).as_uri(),timeout=90000)
    pagina.wait_for_selector('nav button')


def probar(pagina):
    abrir(pagina,'Arquitectura-Quito.html')
    escenas=pagina.locator('nav button')
    assert escenas.count()==14
    for numero in range(escenas.count()):
        escenas.nth(numero).click()
        comprobar(pagina)
        assert escenas.nth(numero).get_attribute('aria-pressed')=='true'
        assert pagina.evaluate("document.querySelector('#actual').src!==document.querySelector('#original').src")
    escenas.first.click()
    comprobar(pagina)
    corte=pagina.get_by_role('slider')
    corte.press('ArrowRight')
    assert corte.input_value()=='46'
    assert pagina.locator('.visor').evaluate("e=>e.style.getPropertyValue('--corte')")=='46%'
    corte.press('ArrowLeft')
    escenas.first.focus()
    pagina.screenshot(path=str(carpeta/'arquitectura.png'),full_page=True)
    pagina.set_viewport_size({'width':375,'height':800})
    escenas.last.click()
    comprobar(pagina)
    print('Comparación de 14 pares de imágenes y control por teclado correctos.',flush=True)
    pagina.set_viewport_size({'width':1100,'height':915})
    abrir(pagina,'Visitar-Quito.html')
    assert escenas.count()==6
    vistas=0
    for numero in range(escenas.count()):
        escenas.nth(numero).click()
        fotos=pagina.locator('article button')
        for j in range(fotos.count()):
            fotos.nth(j).click()
            comprobar(pagina)
            assert fotos.nth(j).get_attribute('aria-pressed')=='true'
            vistas+=1
    assert vistas==18
    pagina.set_viewport_size({'width':375,'height':800})
    escenas.first.click()
    comprobar(pagina)
    print('Recorrido de 18 imágenes y diseño para móvil correctos.',flush=True)


if __name__=='__main__':
    with sync_playwright() as w:
        b=w.chromium.launch(channel='chromium',headless=True)
        p=b.new_page(viewport={'width':1100,'height':915},offline=True)
        errores=[]
        p.on('pageerror',lambda err:errores.append(str(err)))
        try:
            probar(p)
            assert not errores,errores
        finally:
            b.close()
