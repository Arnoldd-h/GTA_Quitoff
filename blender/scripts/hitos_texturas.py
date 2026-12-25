"""Texturas de los hitos (casi blancas: el color lo pone el vertice). Sin argumentos salen a 512 px para Blender; con "1024", los maestros PNG del juego en datos/hitos1k.
 Parte de las CC0 de datos/tex y dibuja
encima juntas de sillar o tejas curvas. Se ejecuta con el Python del sistema: python blender/scripts/hitos_texturas.py"""
import numpy as np, json, pathlib, sys
from PIL import Image
R = pathlib.Path(__file__).resolve().parents[2]; T = R/"datos"/"tex"; S = R/"blender"/"out"/"hitos_tex"; S.mkdir(parents=True, exist_ok=True)
N = int(sys.argv[1]) if len(sys.argv)>1 else 512; Z = N/512; G = N>512; S = R/"datos"/"hitos1k" if G else S; S.mkdir(parents=True, exist_ok=True); rng = np.random.default_rng(7)
def lee(n, que="Color"): return np.asarray(Image.open(T/n/f"{que}.jpg").convert("RGB").resize((N,N), Image.LANCZOS)).astype(float)/255
def gris(a): return a.mean(2)
def media(a, m, contraste=1.0):
    """Lleva la media a m y escala el contraste, conservando algo de tono."""
    return np.clip((a-a.mean((0,1)))*contraste + m, 0, 1)
def normal(h, fuerza):
    """Normal GL a partir de alturas repetibles (fila 0 = arriba)."""
    dx = (np.roll(h,-1,1)-np.roll(h,1,1))*fuerza; dy = (np.roll(h,1,0)-np.roll(h,-1,0))*-fuerza
    n = np.dstack([-dx, dy, np.ones_like(h)]); n /= np.linalg.norm(n, axis=2, keepdims=True); return n*.5+.5
def suma_normal(a, b):
    a, b = a*2-1, b*2-1; n = np.dstack([a[...,0]+b[...,0], a[...,1]+b[...,1], a[...,2]*b[...,2]]); n /= np.linalg.norm(n,axis=2,keepdims=True); return n*.5+.5
info = {}
def guarda(n, color, norm):
    if G: Image.fromarray((np.clip(color,0,1)*255).astype(np.uint8)).save(S/f"{n}_c.png"); Image.fromarray((np.clip(norm if norm is not None else np.dstack([np.full((N,N),q) for q in (.5,.5,1.)]),0,1)*255).astype(np.uint8)).save(S/f"{n}_n.png")
    else: Image.fromarray((np.clip(color,0,1)*255).astype(np.uint8)).save(S/f"{n}_c.jpg", quality=80)
    if norm is not None and not G: Image.fromarray((np.clip(norm,0,1)*255).astype(np.uint8)).save(S/f"{n}_n.jpg", quality=78)
    lin = np.where(color<=.04045, color/12.92, ((color+.055)/1.055)**2.4); info[n] = [round(float(v),3) for v in lin.mean((0,1))]
y, x = np.mgrid[0:N,0:N]
# Enlucido y hormigon
guarda("muro", media(lee("Plaster001"), .90, 1.0), lee("Plaster001","NormalGL"))
guarda("hormigon", media(lee("Concrete034"), .84, 1.2), lee("Concrete034","NormalGL"))
guarda("pizarra", media(lee("RoofingTiles003"), .74, 1.7), lee("RoofingTiles003","NormalGL"))
guarda("cesped", lee("Grass001"), None)
# Sillares: 8 hiladas x 4 piezas con junta matada
f, c = 8, 4; hy = N//f; hx = N//c; fila = y//hy; xx = (x + (fila%2)*hx//2) % N; col = xx//hx
tono = rng.normal(0, .045, (f,c))[fila, col]
d = np.minimum(np.minimum(y%hy, hy-1-y%hy), np.minimum(xx%hx, hx-1-xx%hx)).astype(float)
j = np.clip((d-Z)/3.5/Z, 0, 1)
det = media(lee("Concrete034"), .84, 1.5) + (gris(lee("Rock030"))-gris(lee("Rock030")).mean())[...,None]*.55
guarda("sillar", (det+tono[...,None])*(.74+.26*j[...,None]), suma_normal(normal(j, 1.6*Z), lee("Rock030","NormalGL")*.6+np.array([.5,.5,1])*.4))
# Teja curva: 10 canales x 6 hileras, solape a mitad
cx, cy = 10, 6; u = (x/N*cx) % 1; v = (y/N*cy) % 1
lomo = np.sqrt(np.clip(1-((u-.5)/.5)**2, 0, 1)); alt = lomo*(.72+.28*v)   # cada teja sube hacia su borde inferior
borde = np.clip((1-v)*9, 0, 1)
tj = rng.normal(0, .07, (cy,cx))[(y*cy//N), (x*cx//N)]; ti = rng.normal(0, .03, (cy,cx,3))[(y*cy//N), (x*cx//N)]
base = .80 + tj + (gris(lee("Rock030"))-.3)*.35
ct = (base*(.38+.62*lomo**.8)*(.62+.38*borde))[...,None] + ti
guarda("teja", ct*1.08, normal(alt, 14*Z))
print(info)
if G: sys.exit()
json.dump(info, open(S/"medias.json","w"))
m = Image.new("RGB",(5*200,400))
for i,n in enumerate(("muro","hormigon","pizarra","sillar","teja")):
    for k,q in enumerate("cn"): m.paste(Image.open(S/f"{n}_{q}.jpg").resize((200,200)),(i*200,k*200))
m.save(S/"_hoja.png")
