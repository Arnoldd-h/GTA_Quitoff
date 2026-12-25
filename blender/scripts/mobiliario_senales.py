"""Senales de transito, placas de calle y semaforos: python blender/bl.py blender/scripts/mobiliario_senales.py [tipo...]"""
import sys, pathlib; sys.path.insert(0, str(pathlib.Path(__file__).parent))
from mobiliario_base import *

# contornos normalizados (0..1, con v hacia arriba)
B = .055
OCT = [(.5 + .5412 * math.cos(math.pi / 8 + k * math.pi / 4), .5 + .5412 * math.sin(math.pi / 8 + k * math.pi / 4)) for k in range(8)]
TRI = [(.04, 1), (.96, 1), (1, .95), (.53, .01), (.47, .01), (0, .95)]
ROMBO = [(.5, .012), (.53, .02), (.98, .47), (.98, .53), (.53, .98), (.47, .98), (.02, .53), (.02, .47), (.47, .02)][1:]
PENTA = [(0, 0), (1, 0), (1, .60), (.5, 1), (0, .60)]
def rect(b=B, k=1.0): return [(b, 0), (1 - b, 0), (1, b * k), (1, 1 - b * k), (1 - b, 1), (b, 1), (0, 1 - b * k), (0, b * k)]

# tipo: (contorno, ancho, alto, altura del borde inferior)
SENALES = {"senal_pare": (OCT, .75, .75, 1.95), "senal_ceda": (TRI, .90, .78, 1.92), "senal_una_via_d": (rect(.03, 2.8), .90, .32, 2.25), "senal_una_via_i": (rect(.03, 2.8), .90, .32, 2.25),
    "senal_no_estacionar": (rect(), .60, .60, 2.05), "senal_no_entre": (rect(.055, .8), .60, .75, 1.95), "senal_50": (rect(.055, .8), .60, .75, 1.95), "senal_30": (rect(.055, .8), .60, .75, 1.95),
    "senal_peatones": (ROMBO, .85, .85, 1.85), "senal_escolar": (PENTA, .75, .75, 1.95), "senal_curva": (ROMBO, .85, .85, 1.85), "senal_radar": (rect(.055, .75), .75, 1.0, 1.75)}

def senal(n):
    cont, w, h, z0 = SENALES[n]; p = Pieza(suelo=.5); alto = z0 + h - .06
    p.caja((0, 0, .012), (.18, .18, .025), ACERO, sin="-z"); p.cil((0, 0, .02), (0, 0, alto), .028, GALVA, n=6, tapas=(False, True))
    p.placa([((u - .5) * w, v * h) for u, v in cont], 0, z0, -.052, [(u * .9375, v) for u, v in cont])
    for z in ((z0 + h * .55, z0 + h * .85) if n == "senal_ceda" else (z0 + h * .28, z0 + h * .72)): p.caja((0, -.022, z), (min(.34, w * .4), .022, .035), ACERO, sin="-y")
    ob = p.objeto(n, [material("senal", TEX / f"{n}.png", rug=.55)]); return p, ob, dict(alto=z0 + h, radio=.12, rompible=True)

def placa_calle(n):
    """Dos placas en cruz. UV0 = 0..1 legible por las dos caras. UV1 'placa': u = 0.25 la que corre en X, 0.75 la que corre en Y."""
    p = Pieza(suelo=.5, uv2=(.5, .5)); p.caja((0, 0, .012), (.18, .18, .025), ACERO, sin="-z"); p.cil((0, 0, .02), (0, 0, 2.86), .03, GALVA, n=6, tapas=(False, True))
    p.torno([(.0, 2.85), (.045, 2.87), (.045, 2.90), (.0, 2.94)], ACERO, 6)
    for rz, z, u in ((0, 2.38, .25), (90, 2.62, .75)):
        with p.en(rz=rz):
            W, H, g = .95, .21, .012; q = [(-W / 2, z), (W / 2, z), (W / 2, z + H), (-W / 2, z + H)]; uv = [(0, 0), (1, 0), (1, 1), (0, 1)]
            p.cara([(x, -g - .032, k) for x, k in q], "#ffffff", uv, 1, (0, -1, 0), (u, .5)); p.cara([(x, .032 + g, k) for x, k in q], "#ffffff", [(1 - a, b) for a, b in uv], 1, (0, 1, 0), (u, .5))
            p.caja((0, 0, z + H / 2), (W + .02, .064 + 2 * g - .006, H + .02), "#c9cdcf")
    ob = p.objeto(n, [material("mobiliario", rug=.55), m_placa()], "placa"); return p, ob, dict(alto=2.94, radio=.12, rompible=True)

def senal_guia(n):
    """Panel verde de avenida sobre dos postes; la cara (3.6 x 1.8 m) lleva placa_texto."""
    p = Pieza(suelo=.6); W, H, z = 3.6, 1.8, 2.5; uv = [(0, 0), (1, 0), (1, 1), (0, 1)]
    for x in (-1.2, 1.2):
        p.caja((x, 0, .08), (.42, .42, .16), HORMIGON, sin="-z"); p.caja((x, 0, (z + H - .1) / 2 + .08), (.12, .16, z + H - .26), GALVA, sin="-z")
        for sx in (-1, 1): p.caja((x + sx * .09, 0, .2), (.05, .14, .1), ACERO, sin="-z")
    p.caja((0, -.13, z + H / 2), (W + .10, .05, H + .10), "#e9ecea"); p.cara([(-W / 2, -.158, z), (W / 2, -.158, z), (W / 2, -.158, z + H), (-W / 2, -.158, z + H)], "#ffffff", uv, 1, (0, -1, 0))
    p.cara([(-W / 2 - .05, -.104, z - .05), (W / 2 + .05, -.104, z - .05), (W / 2 + .05, -.104, z + H + .05), (-W / 2 - .05, -.104, z + H + .05)], "#7d8487", hacia=(0, 1, 0))
    for k in (.2, .5, .8): p.caja((0, -.09, z + H * k), (W, .05, .07), ACERO, sin="-y")
    ob = p.objeto(n, [material("mobiliario", rug=.6), m_placa()]); return p, ob, dict(alto=z + H + .05, radio=.3, rompible=False, caja=(-1.42, -.21, 1.42, .21))

# ---------- Semaforos. UV1 'lampara': u = 0.125 roja, 0.375 ambar, 0.625 verde, 0.875 resto ----------
RESTO = (.875, .5); LUCES = {"roja": ("#e0201a", (.125, .5)), "ambar": ("#f0a010", (.375, .5)), "verde": ("#16c060", (.625, .5))}

def lente(p, z, r, luz, y, dibujo=(0, .5), n=10, cuadrada=False):
    """Lente en el plano y, mirando a -Y. dibujo: esquina del cuadrante en lentes.png (0.5 de lado)."""
    col, u2 = LUCES[luz]; pts = [(-1, -1), (1, -1), (1, 1), (-1, 1)] if cuadrada else [(math.cos(2 * math.pi * (i + .5) / n), math.sin(2 * math.pi * (i + .5) / n)) for i in range(n)]
    p.cara([(a * r, y, z + b * r) for a, b in pts], col, [(dibujo[0] + .25 + a * .24, dibujo[1] + .25 + b * .24) for a, b in pts], 0, (0, -1, 0), u2)

def visera(p, z, r, y, largo=.17, n=6):
    """Media cana sobre la lente, visible por los dos lados."""
    a = [math.radians(-25 + 230 * i / n) for i in range(n + 1)]
    f = [[(r * math.cos(t), y, z + r * math.sin(t)) for t in a], [(r * math.cos(t), y - largo * (.55 + .45 * max(0, math.sin(t))), z + r * math.sin(t)) for t in a]]
    p.rejilla(f, NEGRO, centro=(0, y - largo / 2, z)); k = len(p.f); p.rejilla(f, "#0e0f10", centro=(0, y - largo / 2, z)); p._voltear(k)

def cabezal(p, z, k=1.0):
    """Cabezal de tres luces centrado en z, delante de y = 0."""
    p.caja((0, 0, z), (.34 * k, .20 * k, 1.02 * k), NEGRO); w, h = .28 * k, .62 * k
    for m, y, c in ((.03, -.052, "#e8b41c"), (0, -.058, "#17181a")): p.cara([(-w - m, y * k, z - h - m), (w + m, y * k, z - h - m), (w + m, y * k, z + h + m), (-w - m, y * k, z + h + m)], c, hacia=(0, -1, 0))
    m = .03; p.cara([(-w - m, -.05 * k, z - h - m), (w + m, -.05 * k, z - h - m), (w + m, -.05 * k, z + h + m), (-w - m, -.05 * k, z + h + m)], "#3a3c3f", hacia=(0, 1, 0))
    for i, l in enumerate(("roja", "ambar", "verde")):
        zz = z + (1 - i) * .325 * k; lente(p, zz, .125 * k, l, -.104 * k); visera(p, zz, .142 * k, -.10 * k, .2 * k)

BLANCO_LENTES = (.75, .25)
def m_semaforo(): return material("semaforo", TEX / "lentes.png", rug=.45)

def semaforo_brazo(n):
    p = Pieza(BLANCO_LENTES, RESTO, .6); c = "#7d8386"
    p.caja((0, 0, .02), (.46, .46, .04), ACERO, sin="-z"); p.caja((0, 0, .19), (.28, .28, .30), c, sin="-z")
    p.cil((0, 0, .3), (0, 0, 6.0), .105, c, .075, 8, (False, True)); p.torno([(.085, 5.98), (.085, 6.03), (0, 6.08)], ACERO, 8)
    p.tubo([(.05, 0, 5.55), (1.2, 0, 5.80), (2.8, 0, 5.93), (4.5, 0, 5.95)], [.062, .055, .046, .036], c, 6, (False, True))
    p.cil((.05, 0, 5.05), (1.15, 0, 5.77), .022, c, n=5, tapas=(False, False)); p.caja((.0, 0, 5.55), (.26, .26, .22), ACERO)
    p.caja((-.17, 0, 1.45), (.16, .24, .42), "#5c6265")   # caja de control
    with p.en(x=4.2): p.cil((0, 0, 5.93), (0, 0, 5.66), .025, ACERO, n=5, tapas=(False, False)); p.caja((0, 0, 5.935), (.10, .11, .11), ACERO); cabezal(p, 5.12, 1.05)
    with p.en(y=-.26):
        cabezal(p, 3.05, .92)
        for z in (2.72, 3.38): p.caja((0, .13, z), (.05, .14, .05), ACERO, sin="-y +y")
    ob = p.objeto(n, [m_semaforo()], "lampara"); return p, ob, dict(alto=6.08, radio=.25, rompible=False)

def semaforo_poste(n):
    p = Pieza(BLANCO_LENTES, RESTO, .5); c = "#7d8386"
    p.caja((0, 0, .02), (.30, .30, .04), ACERO, sin="-z"); p.cil((0, 0, .03), (0, 0, 2.95), .05, c, n=8, tapas=(False, True)); p.torno([(.058, 2.94), (.058, 2.97), (0, 3.0)], ACERO, 8)
    with p.en(y=-.17):
        p.caja((0, 0, 2.52), (.32, .18, .66), NEGRO)
        for z, l, q in ((2.675, "roja", (.5, .5)), (2.365, "verde", (0, 0))):
            lente(p, z, .125, l, -.093, q, cuadrada=True); r = .145
            f = [[(-r, -.09, z - r * .6), (-r, -.09, z + r), (r, -.09, z + r), (r, -.09, z - r * .6)], [(-r, -.13, z - r * .6), (-r, -.24, z + r), (r, -.24, z + r), (r, -.13, z - r * .6)]]
            p.rejilla(f, NEGRO, suave=False, centro=(0, -.15, z)); k = len(p.f); p.rejilla(f, "#0e0f10", suave=False, centro=(0, -.15, z)); p._voltear(k)
        for z in (2.32, 2.72): p.caja((0, .10, z), (.05, .08, .05), ACERO, sin="-y +y")
    p.caja((0, -.075, 1.12), (.11, .06, .19), "#e8b41c")
    with p.en(y=-.105, z=1.12, rx=90): p.torno([(.032, 0), (.032, .015), (0, .02)], "#d8dadb", 8)   # pulsador
    ob = p.objeto(n, [m_semaforo()], "lampara"); return p, ob, dict(alto=3.0, radio=.15, rompible=True)

HACER = {**{n: senal for n in SENALES}, "placa_calle": placa_calle, "senal_guia": senal_guia, "semaforo_brazo": semaforo_brazo, "semaforo_poste": semaforo_poste}
if __name__ == "__main__":
    for n in args() or HACER:
        limpiar(); p, ob, d = HACER[n](n); exportar(ob, n); ficha(n, tris=p.tris(), **d); print(n, p.tris())
        bpy.ops.wm.save_as_mainfile(filepath=str(OUT / f"mob_{n}.blend"), compress=True)
