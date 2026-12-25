"""Dibuja las texturas planas del mobiliario (senales, rotulos, lentes de semaforo) en blender/out/mobiliario_tex/.
Se ejecuta con el Python del sistema (usa PIL), no con Blender:  python blender/scripts/mobiliario_texturas.py [nombre...]

Convenio: el dibujo ocupa u = 0..0.9375 y la franja derecha (u > 0.9375) queda blanca. Lo que no lleva dibujo
(postes, dorsos) apunta a esa franja y toma su color del vertice, asi cada modelo usa un solo material."""
import sys, math, pathlib
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import numpy as np

RAIZ = pathlib.Path(__file__).resolve().parents[2]
SAL = RAIZ / "blender/out/mobiliario_tex"; SAL.mkdir(parents=True, exist_ok=True)
PX = 1400   # pixeles por metro al dibujar; luego se reduce
ROJO, NEGRO, BLANCO, AMARILLO = "#b5121b", "#141414", "#f4f4f2", "#f7b500"
VERDE_SENAL, LIMA, AZUL = "#00693e", "#b6d916", "#12489a"
FUENTES = {"ancha": "arialbd.ttf", "estrecha": "ARIALNB.TTF", "din": "bahnschrift.ttf"}


def lienzo(ancho, alto, fondo):
    im = Image.new("RGB", (int(ancho * PX), int(alto * PX)), fondo)
    return im, ImageDraw.Draw(im)


def texto(im, cx, cy, s, alto, ancho_max, color, fuente="estrecha"):
    """Escribe `s` centrado en (cx, cy), con mayusculas de `alto` pixeles y sin pasar de `ancho_max`."""
    f = ImageFont.truetype("C:/Windows/Fonts/" + FUENTES[fuente], 300)
    x0, y0, x1, y1 = f.getbbox(s)
    g = Image.new("L", (x1 - x0, y1 - y0), 0)
    ImageDraw.Draw(g).text((-x0, -y0), s, 255, font=f)
    ref = f.getbbox("H"); k = alto / (ref[3] - ref[1])
    an = min(g.width * k, ancho_max); al = g.height * k
    g = g.resize((max(1, int(an)), max(1, int(al))), Image.LANCZOS)
    im.paste(Image.new("RGB", g.size, color), (int(cx - an / 2), int(cy - al / 2)), g)


def trazo(d, puntos, grosor, color):
    """Linea gruesa con extremos redondos."""
    d.line(puntos, fill=color, width=int(grosor), joint="curve")
    r = grosor / 2
    for x, y in puntos: d.ellipse((x - r, y - r, x + r, y + r), fill=color)


def persona(d, x, pie, h, color, mira=1, quieta=False, mochila=False):
    """Pictograma propio de persona andando (o quieta), con los pies en y = pie."""
    P = lambda a, b: (x + mira * a * h, pie - b * h)
    r = 0.085 * h; cx, cy = P(0.02, 0.91); d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=color)
    if quieta:
        trazo(d, [P(0, .74), P(0, .48)], .20 * h, color)
        for s in (-1, 1):
            trazo(d, [P(s * .055, .48), P(s * .06, .04)], .095 * h, color)
            trazo(d, [P(s * .11, .76), P(s * .16, .60), P(s * .15, .44)], .065 * h, color)
        return
    trazo(d, [P(.01, .73), P(-.02, .48)], .16 * h, color)
    trazo(d, [P(-.01, .47), P(.14, .28), P(.17, .04), P(.23, .035)], .085 * h, color)
    trazo(d, [P(-.03, .47), P(-.08, .25), P(-.24, .07)], .085 * h, color)
    trazo(d, [P(.03, .74), P(.17, .60), P(.27, .62)], .06 * h, color)
    trazo(d, [P(-.02, .74), P(-.15, .60), P(-.17, .47)], .06 * h, color)
    if mochila: trazo(d, [P(-.13, .72), P(-.14, .58)], .13 * h, color)


def rombo(lado, fondo=AMARILLO):
    im, d = lienzo(lado, lado, NEGRO); W = im.width
    m = W * .045; d.polygon([(W / 2, m), (W - m, W / 2), (W / 2, W - m), (m, W / 2)], fill=fondo)
    m = W * .010
    return im, d, W


def circulo_rojo(d, cx, cy, r, grosor, fondo=BLANCO):
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=ROJO); r -= grosor
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=fondo)


def marco(d, W, H, color, sep, grosor, radio):
    d.rounded_rectangle((sep, sep, W - sep, H - sep), radio, outline=color, width=int(grosor))


# ---------- Senales ----------
def pare():
    im, d = lienzo(.75, .75, BLANCO); W = im.width; c = W / 2; R = (W / 2 - W * .035) / math.cos(math.pi / 8)
    d.polygon([(c + R * math.cos(math.pi / 8 + k * math.pi / 4), c + R * math.sin(math.pi / 8 + k * math.pi / 4)) for k in range(8)], fill=ROJO)
    texto(im, c, c, "PARE", W * .30, W * .80, BLANCO); return im

def ceda():
    im, d = lienzo(.9, .78, ROJO); W, H = im.size
    k = .80; cx, cy = W / 2, H / 3
    tri = [(0, 0), (W, 0), (W / 2, H)]
    d.polygon([(cx + (x - cx) * k * .92, cy + (y - cy) * k * .92) for x, y in tri], fill=BLANCO)
    texto(im, cx, H * .215, "CEDA", H * .135, W * .42, NEGRO, "ancha"); texto(im, cx, H * .375, "EL PASO", H * .105, W * .35, NEGRO, "ancha"); return im

def una_via(s):
    im, d = lienzo(.9, .32, NEGRO); W, H = im.size
    marco(d, W, H, BLANCO, H * .05, H * .025, H * .08)
    x0, x1, y = W * .07, W * .93, H / 2; a, b = H * .20, H * .36; q = W * .20
    p = [(x0, y - a), (x1 - q, y - a), (x1 - q, y - b), (x1, y), (x1 - q, y + b), (x1 - q, y + a), (x0, y + a)]
    if s < 0: p = [(W - x, yy) for x, yy in p]
    d.polygon(p, fill=BLANCO); texto(im, W / 2 - s * W * .06, y, "UNA VÍA", H * .27, W * .60, NEGRO, "ancha"); return im

def no_estacionar():
    im, d = lienzo(.6, .6, BLANCO); W = im.width; c = W / 2
    marco(d, W, W, NEGRO, W * .02, W * .012, W * .05); circulo_rojo(d, c, c, W * .43, W * .075)
    texto(im, c, c, "E", W * .46, W * .36, NEGRO, "ancha"); r = W * .385; k = math.sqrt(.5)
    d.line([(c - r * k, c - r * k), (c + r * k, c + r * k)], fill=ROJO, width=int(W * .07)); return im

def no_entre():
    im, d = lienzo(.6, .75, BLANCO); W, H = im.size; c = W / 2
    marco(d, W, H, NEGRO, W * .02, W * .012, W * .05); cy = W * .48; r = W * .42
    d.ellipse((c - r, cy - r, c + r, cy + r), fill=ROJO)
    d.rectangle((c - r * .74, cy - r * .19, c + r * .74, cy + r * .19), fill=BLANCO)
    texto(im, c, H * .865, "NO ENTRE", W * .14, W * .86, NEGRO, "ancha"); return im

def limite(n):
    im, d = lienzo(.6, .75, BLANCO); W, H = im.size; c = W / 2
    marco(d, W, H, NEGRO, W * .02, W * .012, W * .05); cy = W * .48; circulo_rojo(d, c, cy, W * .42, W * .075)
    texto(im, c, cy, str(n), W * .38, W * .56, NEGRO, "ancha"); texto(im, c, H * .865, "km/h", W * .15, W * .5, NEGRO, "ancha"); return im

def peatones():
    im, d, W = rombo(.85); persona(d, W * .5, W * .70, W * .47, NEGRO)
    for i in range(5): d.polygon([(W * (.33 + .075 * i), W * .735), (W * (.37 + .075 * i), W * .735), (W * (.36 + .075 * i), W * .775), (W * (.32 + .075 * i), W * .775)], fill=NEGRO)
    return im

def escolar():
    im, d = lienzo(.75, .75, NEGRO); W = im.width; m = W * .03
    d.polygon([(W / 2, m), (W - m, W * .40), (W - m, W - m), (m, W - m), (m, W * .40)], fill=LIMA)
    persona(d, W * .35, W * .90, W * .52, NEGRO, mochila=True); persona(d, W * .67, W * .90, W * .44, NEGRO, mochila=True); return im

def curva():
    im, d, W = rombo(.85); g = W * .085; cx, cy, r = W * .60, W * .52, W * .16
    arco = [(cx - r * math.cos(t), cy - r * math.sin(t)) for t in [i * math.pi / 2 / 12 for i in range(13)]]
    d.line([(W * .44, W * .76)] + arco + [(W * .62, cy - r)], fill=NEGRO, width=int(g), joint="curve")
    y = cy - r; d.polygon([(W * .60, y - W * .10), (W * .76, y), (W * .60, y + W * .10)], fill=NEGRO); return im

def radar():
    im, d = lienzo(.6, .8, BLANCO); W, H = im.size
    marco(d, W, H, NEGRO, W * .02, W * .012, W * .05)
    d.rounded_rectangle((W * .16, H * .13, W * .66, H * .37), W * .04, fill=NEGRO)
    d.polygon([(W * .66, H * .20), (W * .80, H * .14), (W * .80, H * .36), (W * .66, H * .30)], fill=NEGRO)
    d.ellipse((W * .24, H * .175, W * .40, H * .295), fill=BLANCO); d.ellipse((W * .28, H * .205, W * .36, H * .265), fill=NEGRO)
    d.rectangle((W * .37, H * .37, W * .45, H * .45), fill=NEGRO); d.rectangle((W * .28, H * .44, W * .54, H * .47), fill=NEGRO)
    for i, s in enumerate(("CONTROL DE", "VELOCIDAD", "POR CÁMARA")): texto(im, W / 2, H * (.59 + .135 * i), s, W * .125, W * .86, NEGRO, "ancha")
    return im


# ---------- Rotulos ----------
def rotulo(ancho, alto, fondo, lineas, color=BLANCO, borde=None):
    """lineas: (texto, centro y 0..1, alto 0..1)."""
    im, d = lienzo(ancho, alto, fondo); W, H = im.size
    if borde: marco(d, W, H, borde, H * .04, H * .02, H * .05)
    for s, y, a in lineas: texto(im, W / 2, H * y, s, H * a, W * .86, color)
    return im

def panel_parada():
    im = rotulo(.8, 1.2, "#f3efe4", [("PARADA", .10, .06), ("QUITO", .93, .035)], AZUL); d = ImageDraw.Draw(im); W, H = im.size
    d.rectangle((0, H * .17, W, H * .19), fill="#c8202b"); d.rectangle((0, H * .19, W, H * .21), fill=AZUL)
    rng = np.random.default_rng(4)   # plano de rutas inventado
    for c in ("#c8202b", AZUL, "#2f8f4e"):
        p = [(W * .15, H * rng.uniform(.3, .8))]
        for i in range(5): p.append((W * (.15 + .14 * (i + 1)), H * rng.uniform(.28, .84)))
        trazo(d, p, W * .018, c)
        for x, y in p: d.ellipse((x - W * .02, y - W * .02, x + W * .02, y + W * .02), fill="white", outline=NEGRO, width=6)
    return im

AZUL_TROLE = "#1c4a8c"
def _trolebus(d, x, y, h, color, fondo):
    """Pictograma: trolebus de frente con sus dos perchas; (x, y) es la esquina superior izquierda y h el alto."""
    a = h * .62; e = max(1, int(h * .05)); R = lambda x0, y0, x1, y1, r, c: d.rounded_rectangle((x + x0 * a, y + y0 * h, x + x1 * a, y + y1 * h), radius=r * h, fill=c)
    for q in (.34, .66): d.line((x + q * a, y + h * .22, x + (q - .06) * a, y), fill=color, width=e)
    R(0, .2, 1, .88, .09, color); R(.1, .37, .9, .62, .03, fondo); R(.22, .25, .78, .31, .02, fondo); R(.08, .86, .28, 1, .02, color); R(.72, .86, .92, 1, .02, color)
    for q in (.2, .8): r = h * .045; d.ellipse((x + q * a - r, y + .74 * h - r, x + q * a + r, y + .74 * h + r), fill=fondo)

def atlas_paradas():
    """Rotulos de las estaciones del trolebus: 20 celdas de 512 x 64 con los nombres (en el orden de pipeline/paradas.py), letreros fijos y plano de la linea."""
    sys.path.insert(0, str(RAIZ / "pipeline")); from paradas import NOMBRES
    k = 4; im = Image.new("RGB", (1024 * k, 1024 * k), AZUL_TROLE); d = ImageDraw.Draw(im); W, H = 512 * k, 64 * k
    for i, n in enumerate(NOMBRES + ["TROLEBÚS"] * (20 - len(NOMBRES))):
        x, y = i % 2 * W, i // 2 * H; d.rectangle((x, y + H * .03, x + W, y + H * .075), fill="#e2b21c"); d.rectangle((x, y + H * .925, x + W, y + H * .97), fill="#e2b21c")
        _trolebus(d, x + W * .025, y + H * .17, H * .66, BLANCO, AZUL_TROLE); texto(im, x + W * .54, y + H * .5, n, H * .50, W * .84, BLANCO)
    for i, (n, c, f) in enumerate((("ENTRADA", BLANCO, AZUL_TROLE), ("TROLEBÚS", BLANCO, AZUL_TROLE), ("ESPERE DETRÁS DE LA LÍNEA AMARILLA", NEGRO, "#e2b21c"), ("SALIDA", BLANCO, AZUL_TROLE))):
        x, y = i % 2 * W, (10 + i // 2) * H; d.rectangle((x, y, x + W, y + H), fill=f); texto(im, x + W * .5, y + H * .5, n, H * .56, W * .92, c)
    # plano de la linea, de norte a sur
    y0 = 12 * H; A = 1024 * k; B = 4 * H; d.rectangle((0, y0, A, y0 + B), fill="#f3efe4"); d.rectangle((0, y0, A, y0 + B * .17), fill=AZUL_TROLE); _trolebus(d, A * .012, y0 + B * .025, B * .12, BLANCO, AZUL_TROLE)
    texto(im, A * .5, y0 + B * .088, "LÍNEA DEL TROLEBÚS  ·  NORTE – SUR", B * .085, A * .8, BLANCO); yl = y0 + B * .80; n = len(NOMBRES); xs = [A * (.045 + .875 * i / (n - 1)) for i in range(n)]; trazo(d, [(xs[0], yl), (xs[-1], yl)], B * .035, "#c8202b")
    f = ImageFont.truetype("C:/Windows/Fonts/" + FUENTES["estrecha"], int(B * .072))
    for x, q in zip(xs, NOMBRES):
        r = B * .026; d.ellipse((x - r, yl - r, x + r, yl + r), fill="white", outline=NEGRO, width=int(B * .008)); w, h = f.getbbox(q)[2:]; g = Image.new("L", (w + 8, h + 8), 0); ImageDraw.Draw(g).text((4, 4), q, 255, font=f); g = g.rotate(48, expand=True, resample=Image.BICUBIC); im.paste(Image.new("RGB", g.size, "#1b2a3c"), (int(x - B * .02), int(yl - B * .05 - g.height)), g)
    d.rectangle((0, y0 + B - H * .08, A, y0 + B), fill="#e2b21c"); return im

def menu():
    im = rotulo(1.2, .5, "#c5281c", [("COMIDA QUITEÑA", .22, .17), ("HORNADO · MOTE · MOROCHO", .55, .115), ("EMPANADAS DE VIENTO", .80, .115)], "#fff3cf"); return im

def cabecera_kiosco():
    return rotulo(2.0, .4, "#14532d", [("PERIÓDICOS · DULCES", .5, .38)], "#fff3cf", "#fff3cf")

def lentes():
    """2x2: lente LED, peaton quieto, peaton andando y blanco. Se multiplica por el color del vertice."""
    im = Image.new("RGB", (1024, 1024), "white"); d = ImageDraw.Draw(im)
    d.rectangle((0, 0, 511, 511), fill="#b9b9b9")
    for i in range(16):
        for j in range(16):
            x, y = 16 + 32 * j, 16 + 32 * i; d.ellipse((x - 12, y - 12, x + 12, y + 12), fill="white")
    for x0, y0, q in ((512, 0, True), (0, 512, False)):
        d.rectangle((x0, y0, x0 + 511, y0 + 511), fill="#1c1c1c"); persona(d, x0 + 256, y0 + 470, 430, "white", quieta=q)
    return im.resize((256, 256), Image.LANCZOS)

def piedra(tex, tam=256, lo=.62, hi=1.0):
    """Reduce una textura CC0 a gris claro repetible para usarla con color por vertice."""
    im = Image.open(RAIZ / f"datos/tex/{tex}/Color.jpg").convert("L").resize((tam, tam), Image.LANCZOS)
    a = np.asarray(im, float); p0, p1 = np.percentile(a, (2, 98)); a = np.clip((a - p0) / (p1 - p0), 0, 1) * (hi - lo) + lo
    return Image.fromarray((a * 255).astype("uint8")).convert("RGB")


# nombre: (funcion, ancho px, alto px); con franja blanca salvo las marcadas en ENTERAS
LISTA = {
    "senal_pare": (pare, 256, 256), "senal_ceda": (ceda, 256, 256), "senal_una_via_d": (lambda: una_via(1), 512, 256),
    "senal_una_via_i": (lambda: una_via(-1), 512, 256), "senal_no_estacionar": (no_estacionar, 256, 256), "senal_no_entre": (no_entre, 256, 256),
    "senal_50": (lambda: limite(50), 256, 256), "senal_30": (lambda: limite(30), 256, 256), "senal_peatones": (peatones, 256, 256),
    "senal_escolar": (escolar, 256, 256), "senal_curva": (curva, 256, 256), "senal_radar": (radar, 256, 256),
    "parada_bus": (panel_parada, 256, 256), "puesto_comida": (menu, 256, 128), "kiosco": (cabecera_kiosco, 256, 64),
    "metro": (lambda: rotulo(1.0, .4, "#c8202b", [("METRO", .5, .52)]), 256, 128),
    "cabina": (lambda: rotulo(.9, .22, AZUL, [("TELÉFONO", .5, .5)]), 256, 64),
    "buzon": (lambda: rotulo(.4, .2, "#f2c200", [("CORREO", .5, .55)], "#0d1c33"), 256, 128),
    "bicicletas": (lambda: rotulo(.5, .8, "#1f7a4d", [("BICI", .16, .13), ("QUITO", .34, .08), ("24 h", .85, .09)]), 256, 256),
    "contenedor_basura": (lambda: rotulo(.8, .3, "#f4f4f2", [("BASURA", .5, .5)], "#14532d"), 128, 64),
    "paradas": (atlas_paradas, 1024, 1024),
    "lentes": (lentes, 256, 256), "piedra": (lambda: piedra("Rock030"), 256, 256), "hormigon": (lambda: piedra("Concrete034", 256, .78), 256, 256),
}
ENTERAS = {"lentes", "piedra", "hormigon", "paradas"}

if __name__ == "__main__":
    for n in sys.argv[1:] or LISTA:
        f, w, h = LISTA[n]; im = f()
        if n in ENTERAS: im = im.resize((w, h), Image.LANCZOS)
        else:
            fin = Image.new("RGB", (w, h), "white"); fin.paste(im.resize((int(w * .9375), h), Image.LANCZOS), (0, 0)); im = fin
        if n == "paradas": im.quantize(128, dither=Image.Dither.NONE).save(RAIZ / "public/assets/vallas/paradas.png", optimize=True)   # la usa el juego directamente
        elif n in ("piedra", "hormigon"): im.save(SAL / f"{n}.jpg", quality=85)
        else: im.save(SAL / f"{n}.png", optimize=True)
    print("texturas:", len(sys.argv[1:] or LISTA))
