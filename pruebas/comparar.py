"""Crea una comparación autónoma con los PNG de dos versiones del juego."""
from base64 import b64encode
from pathlib import Path
import json
import sys

salida = Path(__file__).resolve().parents[1] / 'output' / 'playwright'
escenas = [
    ('mojado','Lluvia nocturna','Observa el reflejo de balcones y faroles en el adoquín mojado.'),
    ('retrato','Retrato','Compara las sombras de la cara, los cuadros de la camisa y la trama de la chaqueta.'),
    ('cal','Fachadas','Fíjate en la cal, los marcos de madera y los detalles de piedra.'),
    ('plaza','Plaza Grande','Observa las nubes altas, los ventanales y las sombras en la plaza.'),
    ('ropa','Personajes','Compara el acabado y el volumen de las prendas de los tres vecinos.'),
    ('sol','Atardecer','Observa la luz cálida en los tejados y el aire hacia el fondo de la calle.'),
    ('lluvia','Pavimento','Fíjate en las zonas húmedas y en la deformación del reflejo.'),
    ('noche','Faroles','Compara el brillo de las lámparas y el detalle alrededor de las ventanas.')
]

arquitectura='--arquitectura' in sys.argv
if arquitectura:
    escenas=[
        ('viviendas','Viviendas','Fíjate en cómo sobresalen las losas, las barandas de vidrio y las celosías de madera.'),
        ('portales','La Ronda','Compara los escaparates de cerámica, los textiles y las lámparas dentro de cada local.'),
        ('chile','Calle Chile','Observa los balcones de hierro, sus ménsulas y las molduras de las puertas.'),
        ('luces','Anochecer','Las lámparas se encienden por habitación. Las cortinas dejan ver parte del mobiliario.'),
        ('balcones','Hormigón','Mira el relieve del antepecho, las franjas de hormigón y la sombra que dejan sobre la pared.'),
        ('barro','Ladrillo','Compara las columnas, las juntas del ladrillo y el marco de cada ventana.'),
        ('casas','Casas','Observa los dinteles sobre los portones, los alféizares y la humedad al pie del muro.'),
        ('cubiertas','Azoteas','Busca el extractor sobre la caseta y sigue las cumbreras de barro hasta el patio.'),
        ('bolivar','Bolívar','Fíjate en los remates de piedra y en cómo cambia el perfil de los balcones hacia la esquina.'),
        ('sanz','Ventanales','Mira los reflejos y los estores, a distinta altura en cada piso.'),
        ('oficinas','Oficinas','Las franjas horizontales y los montantes dan profundidad a la fachada.'),
        ('gonzalez','De noche','Observa el techo, los cuadros y las cortinas tras las ventanas iluminadas.'),
        ('madera','Carpintería','Busca los herrajes en la madera y las variaciones del vidrio.'),
        ('geranios','Geranios','Compara el color de las flores y las ventanas bajo los aleros al final de la tarde.')
    ]

def png(estado,nombre):
    prefijo='arquitectura-' if arquitectura else 'luz-'
    ruta=salida / (prefijo+estado+'-alta-'+nombre+'.png')
    return 'data:image/png;base64,' + b64encode(ruta.read_bytes()).decode()

datos=[[n,t,png('antes',k),png('actual',k)] for k,n,t in escenas]
plantilla="""<!doctype html>
<html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Quito · Comparativa gráfica</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#0a1824;color:#fbf7e8;font:16px/1.35 system-ui,sans-serif}
main{width:min(1060px,94%);margin:2.6vh auto}header,footer,nav{display:flex;align-items:center;gap:.55rem;flex-wrap:wrap}
h1{font:normal clamp(27px,4vw,40px) Georgia;margin:0 auto 0 0}header span,footer{font-size:13px;color:#abbfcd}
button{font:inherit;font-size:14px;border:1px solid #405365;border-radius:6px;color:inherit;padding:.5em .72em;cursor:pointer;background:#122637}
button:hover{border-color:#ffcc62}button[aria-pressed=true]{background:#ffd26c;color:#142638;font-weight:600;border-color:transparent}
nav{margin:16px 0}.visor{position:relative;aspect-ratio:8/5;width:100%;background:#122637;overflow:hidden;border-radius:9px;--corte:45%}
img{width:100%;height:100%;display:block;position:absolute;inset:0}#original{clip-path:inset(0 calc(100% - var(--corte)) 0 0)}
.visor span{position:absolute;top:12px;font-size:13px;font-weight:600;letter-spacing:.02em;border-radius:4px;color:white;background:#081525cc;padding:.35em .78em}
#regla{position:absolute;left:var(--corte);top:0;height:100%;width:2px;background:white;box-shadow:0 0 6px #152839}
#regla:after{content:'‹   ›';position:absolute;transform:translate(-50%,-50%);top:50%;width:40px;text-align:center;border-radius:30px;background:#fff;color:#0c2139;font:bold 22px/40px system-ui}
input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:ew-resize;margin:0;touch-action:pan-y}
.visor:focus-within{outline:2px solid #ffd26c}footer{justify-content:space-between;margin-top:12px}p{margin:.75rem 0 0}
@media(max-width:650px){nav{gap:.32rem}button{font-size:12px}header span{display:block}#regla:after{width:30px;line-height:30px}}
</style>
<main><header><h1>Quito · Antes y después</h1><span>Calidad Alta &nbsp; / &nbsp; 960 × 600 &nbsp; / &nbsp; WebGL 2</span></header>
<nav aria-label="Escenas"></nav>
<div class="visor"><img id="actual" alt="Versión actual"><img id="original" alt="Versión anterior">
<span style="left:12px">Antes</span><span style="right:12px">Ahora</span><div id="regla"></div>
<input aria-label="Porcentaje visible de la versión anterior" type="range" min="0" max="100" value="45"></div>
<p aria-live="polite"></p><footer><div>Arrastra la línea o usa las flechas para comparar.</div><div>Capturas del juego. Los peatones pueden variar.</div></footer></main>
<script>
const serie=DATOS, q=s=>document.querySelector(s), elegir=i=>{
 const [n,t,antes,despues]=serie[i];
 q('p').textContent=t;q('#original').src=antes;q('#actual').src=despues;
 document.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
};
serie.forEach(([n],i)=>{const b=document.createElement('button');b.textContent=n;b.onclick=()=>elegir(i);q('nav').appendChild(b)});
q('input').oninput=e=>q('.visor').style.setProperty('--corte',e.target.value+'%');elegir(0);
</script></html>"""
if arquitectura:
    plantilla=plantilla.replace('Quito · Comparativa gráfica','Quito · Arquitectura').replace(
        'Quito · Antes y después','Casas y edificios de Quito').replace(
        'Los peatones pueden variar.','Misma cámara y hora. El tráfico puede variar.')
destino=salida / ('Arquitectura-Quito.html' if arquitectura else 'Comparar-Quito.html')
destino.write_text(plantilla.replace('DATOS',json.dumps(datos)),encoding='utf8')
print(destino, destino.stat().st_size)
