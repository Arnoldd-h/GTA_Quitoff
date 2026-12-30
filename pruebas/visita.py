"""Compone una galería sin servidor con las capturas de distrito, rendimiento y arquitectura."""
from pathlib import Path
import json
from base64 import b64encode

base = Path(__file__).resolve().parents[1]/'output'/'playwright'
lugares=[
    ('Café del Zaguán','La Ronda','En la barra puedes pedir café pasado por $4. Recuperas hasta 25 puntos de salud.',
     [('Salón','interior-cafe'),('Entrada','puerta-cafe'),('Barra','interaccion-cafe')]),
    ('Taller de Barro','La Ronda','Pulsa E en el torno para moldear la vasija y otra vez para esmaltarla. Puedes elegir entre turquesa, cobalto y miel.',
     [('Taller','interior-taller'),('Entrada','puerta-taller'),('Esmalte','interaccion-taller')]),
    ('Galería del Arco','La Ronda','Usa E ante el cordón del fondo para cambiar el paisaje. La exposición incluye el Cotopaxi, los tejados de Quito y la cordillera.',
     [('Sala','interior-galeria'),('Entrada','puerta-galeria'),('Paisaje','interaccion-galeria')]),
    ('Ventanas y vitrinas','Arquitectura','La cerámica de los escaparates tiene volumen. Al caminar junto a un edificio, la perspectiva tras el vidrio deja ver lámparas, cuadros y cortinas. Estas viviendas se observan desde la calle.',
     [('Cerámica','detalle-escaparate'),('Balcones','detalle-cristal'),('Habitaciones','detalle-sala'),('Fachada','arquitectura-actual-alta-sanz')]),
    ('La Carolina','Parque','Las ráfagas mueven la vegetación desde las hojas hasta las sombras. Cambia el clima con C en el juego.',
     [('Viento','distrito-viento-1'),('1,5 s después','distrito-viento-2'),('Tormenta','distrito-tormenta')]),
    ('Río Amazonas','Avenida','En los cruces, cada conductor tiene en cuenta la prioridad de paso, los peatones y el espacio disponible. La lluvia aumenta la distancia de seguridad.',
     [('Avenida','distrito-avenida'),('Al volante','distrito-actual-alta-parque')])
]
def imagen(nombre):
    return 'data:image/png;base64,'+b64encode((base/(nombre+'.png')).read_bytes()).decode('ascii')
salida=base/'Visitar-Quito.html'
plantilla="""<!doctype html><html lang="es"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Quito · Del taller a la avenida</title>
<style>
*{box-sizing:border-box}body{background:#f6f3eb;color:#112747;font:16px/1.5 system-ui,sans-serif;margin:0}
main{width:min(1210px,94vw);margin:3vh auto}header,footer,nav,article{display:flex;gap:.45rem;align-items:center;flex-wrap:wrap}
header,footer{justify-content:space-between}header{padding-bottom:1em;border-bottom:1px solid #afb9bf}
b{letter-spacing:.24em;color:#103c88;font:700 23px Georgia}small,footer{font-size:13px;color:#4f5f72}
nav{margin:1rem 0}button{cursor:pointer;border:none;border-radius:5px;padding:.58em .95em;font:600 14px system-ui;color:inherit;background:#e1e7ec}
button:hover{background:#c3d5e9}button[aria-pressed=true]{background:#153e82;color:white}
button:focus-visible{outline:3px solid #c44923;outline-offset:3px}
section{display:grid;grid-template-columns:minmax(0,3fr) minmax(230px,1fr);gap:clamp(16px,3vw,44px);align-items:center}
img{width:100%;border-radius:8px;aspect-ratio:1.6;object-fit:contain;background:#13284b}
h1{font:normal clamp(30px,3.7vw,48px)/1.06 Georgia;margin:.32em 0}
aside>span{color:#964625;letter-spacing:.12em;font-size:12px;text-transform:uppercase;font-weight:bold}
p{margin:1em 0 1.8em}footer{border-top:1px solid #afb9bf;padding-top:1em;margin-top:1.35em}
@media(max-width:790px){section{grid-template-columns:1fr}button{font-size:13px}main{margin:2vh auto}p{margin:.65em 0 .9em}}
</style><main>
<header><b>QUITO</b><small>Recorrido por el juego &nbsp; / &nbsp; Capturas en Chromium</small></header>
<nav aria-label="Lugares"></nav>
<section><img alt=""><aside><span></span><h1></h1><p></p><article aria-label="Vistas del lugar"></article></aside></section>
<footer><div>Para visitar un local, abre Actividades → Interiores y elige Visitar.</div>
<div>Camina con W A S D · Interactúa con E · Sal con Esc</div></footer></main>
<script>
const lugares=DATOS, q=k=>document.querySelector(k);
function controles(caja,nombres,ver){
 const botones=nombres.map((n,i)=>{
   const b=document.createElement('button');b.textContent=n;
   b.onclick=()=>{botones.forEach((ot,j)=>ot.setAttribute('aria-pressed',i===j));ver(i)};
   return b;
 });
 caja.replaceChildren(...botones);botones[0].click();
}
controles(q('nav'),lugares.map(l=>l[0]),i=>{
 const [titulo,zona,texto,fotos]=lugares[i];
 q('h1').textContent=titulo;q('aside span').textContent=zona+'  /  '+(i+1)+' de '+lugares.length;
 q('p').textContent=texto;
 controles(q('article'),fotos.map(f=>f[0]),j=>{
  q('img').src=fotos[j][1];q('img').alt=titulo+' · '+fotos[j][0];
 });
});
</script></html>"""
datos=[[n,z,t,[[nom,imagen(f)] for nom,f in fotos]] for n,z,t,fotos in lugares]
salida.write_text(plantilla.replace('DATOS',json.dumps(datos)),encoding='utf8')
print(salida, salida.stat().st_size)
