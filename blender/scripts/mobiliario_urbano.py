"""Farolas, paradas y mobiliario: python blender/bl.py blender/scripts/mobiliario_urbano.py [tipo...]"""
import sys, pathlib; sys.path.insert(0, str(pathlib.Path(__file__).parent))
from mobiliario_base import *
CARA = lambda x0, z0, x1, z1, y: [(x0, y, z0), (x1, y, z0), (x1, y, z1), (x0, y, z1)]
LADO = lambda y0, z0, y1, z1, x: [(x, y0, z0), (x, y1, z0), (x, y1, z1), (x, y0, z1)]
UV = [(0, 0), (1, 0), (1, 1), (0, 1)]; UVF = [(u * .9375, v) for u, v in UV]          # cara completa / dibujo sin la franja blanca
AZUL, ROJO, VERDE, CREMA, MADERA = "#1c4a8c", "#b8231d", "#1f5a3a", "#e9e2d0", "#8a5f3b"
sierra = lambda j, n: abs((j / n * 2 + .5) % 2 - 1)      # u de ida y vuelta, sin costura
def mob(tex=None, rug=.6): return material("mobiliario", TEX / f"{tex}.png" if tex else None, rug=rug)
def mineral(tex, rug=.9): return material(tex, TEX / f"{tex}.jpg", rug=rug, repetir=True)

def farola():
    p = Pieza(suelo=.8); c = "#868d90"
    p.caja((0, 0, .06), (.42, .42, .12), HORMIGON, sin="-z"); p.cil((0, 0, .1), (0, 0, .9), .115, c, .105, 12, (False, True)); p.cil((0, 0, .88), (0, 0, 8.3), .088, c, .055, 12, (False, False))
    p.tubo([(0, 0, 8.25), (.18, 0, 8.72), (.7, 0, 8.98), (1.75, 0, 9.08)], [.055, .05, .042, .036], c, 6); p.caja((-.0, -.112, .62), (.10, .02, .26), ACERO)
    f = [[(1.6, -.05, 9.03), (1.6, .05, 9.03), (1.6, .05, 9.12), (1.6, -.05, 9.12)], [(1.85, -.15, 8.99), (1.85, .15, 8.99), (1.85, .13, 9.13), (1.85, -.13, 9.13)], [(2.38, -.13, 9.01), (2.38, .13, 9.01), (2.38, .11, 9.09), (2.38, -.11, 9.09)]]
    p.rejilla(f, "#5d6467", True, False, centro=(1.98, 0, 9.06)); p.cara(f[2], "#5d6467", hacia=(1, 0, 0))
    p.cara([(1.87, -.12, 8.985), (2.34, -.105, 9.0), (2.34, .105, 9.0), (1.87, .12, 8.985)], "#ffffff", mat=1, hacia=(0, 0, -1))
    for s in (-1, 1): p.cara([(1.87, s * .122, 8.983), (2.34, s * .107, 8.998), (2.34, s * .107, 9.03), (1.87, s * .122, 9.02)], "#ffffff", mat=1, hacia=(0, s, 0))   # canto: se ve encendida desde lejos
    p.cara([(2.345, -.105, 8.998), (2.345, .105, 8.998), (2.345, .105, 9.03), (2.345, -.105, 9.03)], "#ffffff", mat=1, hacia=(1, 0, 0))
    return p, [mob(), m_luz()], dict(alto=9.13, radio=.2, rompible=True, luz=(2.1, 0, 8.95))

def farol_colonial():
    p = Pieza(suelo=.3); c, d = "#1f2322", "#2b302e"
    p.torno([(.21, 0), (.21, .10), (.17, .14), (.15, .42), (.17, .46), (.10, .56), (.075, .80), (.095, .84), (.055, .90), (.042, 2.45), (.075, 2.52), (.05, 2.58), (.05, 2.66), (.10, 2.74), (.13, 2.78)], c, 8)
    for s in (-1, 1): p.tubo([(s * .03, 0, 2.30), (s * .22, 0, 2.36), (s * .26, 0, 2.44), (s * .19, 0, 2.47)], .013, d, 4)
    p.torno([(.13, 2.78), (.15, 2.80), (.235, 3.24)], "#ffffff", 6, False, 1)
    for k in range(6):
        a = k * math.pi / 3; ca, sa = math.cos(a), math.sin(a); p.cil((.152 * ca, .152 * sa, 2.79), (.24 * ca, .24 * sa, 3.25), .011, c, n=4, tapas=(False, False))
    p.torno([(.155, 2.775), (.16, 2.805)], c, 6, False); p.torno([(.25, 3.235), (.275, 3.25), (.265, 3.28), (.12, 3.42), (.07, 3.44), (.07, 3.50), (.02, 3.54), (.028, 3.58), (0, 3.64)], c, 6, False)
    p.cara([(.25 * math.cos(k * math.pi / 3), .25 * math.sin(k * math.pi / 3), 3.236) for k in range(6)], c, hacia=(0, 0, -1))
    return p, [mob(rug=.45), m_luz()], dict(alto=3.64, radio=.22, rompible=True, luz=(0, 0, 3.05))

def poste_electrico():
    """Hormigon de 11 m. Las crucetas van en X; la linea de cables corre en Y."""
    p = Pieza(suelo=.6); zs = [0, 2.5, 5, 7.5, 11]; r = [.19, .172, .155, .137, .11]; n = 8
    p.tubo([(0, 0, z) for z in zs], r, "#c9c4b8", n, (False, True), 1, uv=lambda i, j: (sierra(j, n) * .6, zs[i] * .5)); cab = []
    for z, w, nn in ((10.55, 2.2, 3), (9.75, 1.6, 2)):
        p.caja((0, -.15, z), (w, .09, .11), "#7a6a58"); 
        for s in (-1, 1): p.cil((s * w * .33, -.15, z), (0, -.10, z - .5), .016, ACERO, n=4, tapas=(False, False))
        for k in range(nn):
            x = (-.5 + k / (nn - 1)) * (w - .2); p.torno([(.018, z + .05), (.05, z + .09), (.032, z + .13), (.05, z + .16), (.028, z + .22), (0, z + .23)], "#7c3f2a", 6, x=x, y=-.15); cab.append((x, -.15, z + .2, .011))
    p.cil((.42, .02, 7.55), (.42, .02, 8.45), .27, "#8b9296", n=10); p.torno([(.285, 8.43), (.285, 8.47), (0, 8.53)], "#737a7e", 10, x=.42, y=.02); p.caja((.13, .02, 8.0), (.12, .16, .5), ACERO)
    for k in (-1, 0, 1): p.torno([(.02, 8.48), (.045, 8.55), (.025, 8.62), (.04, 8.68), (0, 8.74)], "#7c3f2a", 5, x=.42 + k * .15, y=.02); p.tubo([(.42 + k * .15, .02, 8.73), (.36 + k * .4, -.05, 9.3), (k * .7, -.12, 9.8)], .009, NEGRO, 3, (False, False))
    for s in (-1, 1): p.caja((.42 + s * .29, .02, 8.0), (.05, .34, .55), "#7b8286")
    for x, z in ((-.19, 7.0), (.19, 6.75), (-.19, 6.5)): cab.append((x, 0, z, .022))   # manojos de telecomunicaciones
    p.caja((0, 0, 6.75), (.46, .06, .08), ACERO); p.caja((-.28, -.02, 6.1), (.24, .16, .42), "#4a4f52")
    ro = [(.24 * math.cos(a), -.19, 5.55 + .24 * math.sin(a)) for a in [k * math.pi / 5 for k in range(11)]]; p.tubo(ro, .03, NEGRO, 4, (False, False))   # rollo de cable sobrante
    for x, y, z, g in cab:
        for s in (-1, 1): p.tubo([(x, y, z), (x, y + s * .5, z - .03), (x, y + s * 1.1, z - .08)], [g, g, g * .6], NEGRO, 3, (False, False))
    p.caja((0, -.17, 1.9), (.16, .02, .22), "#e8c21c")
    return p, [mob(), mineral("hormigon")], dict(alto=11.0, radio=.24, rompible=False, cables=[c[:3] for c in cab])

def parada_bus():
    """Marquesina de 4.2 x 1.6 m, abierta hacia -Y."""
    p = Pieza(suelo=.3); g = "#3b4348"
    p.caja((0, 0, .04), (4.2, 1.6, .08), "#b3aea4", sin="-z")
    for x in (-1.95, 0, 1.95): p.caja((x, .62, 1.28), (.08, .08, 2.42), g, sin="-z +z")
    for x in (-1.95, 1.95): p.caja((x, -.45, 1.26), (.07, .07, 2.36), g, sin="-z +z")
    n = 6; ys = [-.85 + 1.7 * i / n for i in range(n + 1)]; zt = [2.44 + .16 * math.sin(math.pi * (.25 + .6 * i / n)) for i in range(n + 1)]
    for dz, h, c in ((.05, (0, 0, 1), ROJO), (0, (0, 0, -1), "#d9dcdc")): p.rejilla([[(x, y, z + dz) for y, z in zip(ys, zt)] for x in (-2.15, 2.15)], c, hacia=h)
    for x, s in ((-2.15, -1), (2.15, 1)): p.rejilla([[(x, y, z + d) for y, z in zip(ys, zt)] for d in (0, .05)], ROJO, suave=False, hacia=(s, 0, 0))
    p.caja((0, -.87, zt[0] + .01), (4.32, .05, .17), CREMA); p.caja((0, .86, zt[-1] + .02), (4.32, .04, .10), ROJO)
    for z in (.42, 2.05): p.caja((0, .62, z), (3.9, .05, .05), g)
    for x0, x1 in ((-1.9, -.05), (.05, 1.9)): p.cara(CARA(x0, .45, x1, 2.02, .62), mat=1, hacia=(0, -1, 0))
    p.cara(LADO(-.41, .45, .58, 2.02, -1.95), mat=1, hacia=(-1, 0, 0)); p.caja((-1.95, .08, .42), (.05, 1.0, .05), g); p.caja((-1.95, .08, 2.05), (.05, 1.0, .05), g)
    for k in range(3): p.caja((-.55, .28 + k * .13, .50), (2.3, .11, .04), MADERA)
    for x in (-1.4, .3): p.caja((x, .41, .28), (.06, .36, .40), g, sin="-z")
    p.caja((1.95, .08, 1.16), (.16, 1.02, 1.62), g)         # mupi lateral con el plano por las dos caras
    for s in (-1, 1): p.cara(LADO(-.36, .42, .52, 1.90, 1.95 + s * .085) if s > 0 else LADO(.52, .42, -.36, 1.90, 1.95 + s * .085), "#ffffff", UVF, hacia=(s, 0, 0))
    p.caja((.95, .585, 1.35), (.66, .03, .92), g); p.cara(CARA(.65, .92, 1.25, 1.78, .565), "#ffffff", UVF, hacia=(0, -1, 0))
    p.cil((-2.35, -.62, 0), (-2.35, -.62, 2.75), .03, GALVA, n=6); p.caja((-2.35, -.66, 2.45), (.50, .03, .50), AZUL)
    z = 2.38; p.caja((-2.35, -.68, 2.49), (.30, .02, .20), "#f4f4f2"); p.caja((-2.35, -.692, 2.53), (.25, .01, .07), AZUL)
    for s in (-1, 1): p.caja((-2.35 + s * .09, -.68, 2.365), (.05, .02, .05), "#f4f4f2")
    return p, [mob("parada_bus"), m_vidrio()], dict(alto=2.75, radio=.8, rompible=False, caja=(-2.4, -.8, 2.15, .8))

def _estacion(L, W, nb, abre, rampa):
    """Estacion del trolebus: anden de L x W a 0.9 m, puertas hacia -Y y entrada por +X. Lo que baja de z = 0 queda enterrado: en
    cuesta (el juego inclina la pieza) y sobre calzada o vereda siempre toca el suelo. uv.x del material principal = luz interior
    que recibe de noche. Rotulos: uv 0..1 = celda con el nombre (la elige el juego); v + 2 = sitio fijo del atlas (paradas.png)."""
    p = Pieza(blanco=(0, 0), suelo=.4); g, H, B, h = "#39434a", .9, -.8, L / 2; D, Q = (1, 0), (.12, 0); yp, yt, Wr, X = -(W / 2 - .18), W / 2 - .12, W + .9, h + .35
    # anden
    p.caja((0, 0, (H + B) / 2), (L, W, H - B), "#b9b4a8", sin="-z +z"); p.cara([(-h, -W / 2, H), (h, -W / 2, H), (h, W / 2, H), (-h, W / 2, H)], "#a7a297", D, hacia=(0, 0, 1))
    p.caja((0, -W / 2 - .02, H - .06), (L, .05, .12), "#e2b21c"); p.caja((0, 0, (.2 + B) / 2), (L + .1, W + .1, .2 - B), "#8c887e", sin="-z")
    for s in (-1, 1): p.cara(CARA(-h, .42, h, .62, s * (W / 2 + .008)), AZUL, hacia=(0, s, 0))
    # isleta con bordillo amarillo: donde el anden va sobre el asfalto del carril propio, lo separa de los autos y da apoyo al pie de la rampa
    I, xa, xb, xc, ya, yb = .13, -h - .35, h + .35, h + (6.2 if rampa else 2.7), W / 2 + .35, 1.25 if rampa else 1.1
    for z0, z1, c, q in ((I - .2, I, "#d8a91c", "-z +z"), (B, I - .2, "#8c887e", "-z +z")):
        p.caja(((xa + xb) / 2, 0, (z0 + z1) / 2), (xb - xa, 2 * ya, z1 - z0), c, sin=q); p.caja(((xb + xc) / 2, 0, (z0 + z1) / 2), (xc - xb, 2 * yb, z1 - z0), c, sin=q + " -x")
    for x0, x1, y in ((xa, xb, ya), (xb, xc, yb)): p.cara([(x0, -y, I), (x1, -y, I), (x1, y, I), (x0, y, I)], "#aaa598", hacia=(0, 0, 1))
    # entrada: rampa con barandas o escalinata
    if rampa:
        m, a = 5 / H, .95; x1 = h + m * (H - B); p.cara([(h, -a, H), (x1, -a, B), (x1, a, B), (h, a, H)], "#a39e93", hacia=(0, 0, 1)); p.cara([(h, -a, H + .004), (h + .3, -a, H - .3 / m + .004), (h + .3, a, H - .3 / m + .004), (h, a, H + .004)], "#e2b21c", hacia=(0, 0, 1))
        for y, s in ((-a, -1), (a, 1)):
            p.cara([(h, y, B), (x1, y, B), (h, y, H)], "#9c978c", hacia=(0, s, 0)); p.cara([(h, y, H), (h + 5, y, 0), (h + 5, y - s * .1, .1), (h, y - s * .1, H + .1)], "#8c887e", hacia=(0, s * .5, 1))
            for d in (.55, 1.0): p.tubo([(h - .05, y, H + d), (h + 4.9, y, d + .02)], .024, GALVA, 5)
            for t in (.02, .35, .68, .98): p.cil((h + 5 * t, y, H * (1 - t) - .02), (h + 5 * t, y, H * (1 - t) + 1.0), .022, GALVA, n=5, tapas=(False, False))
    else:
        a = .8
        for k in range(1, 10): z = H - .18 * k; p.caja((h + .3 * k - .15, 0, (z + B - .1) / 2), (.3, 2 * a, z - B + .1), "#aaa599", sin="-z -x"); p.cara([(h + .3 * k - .05, -a, z + .004), (h + .3 * k, -a, z + .004), (h + .3 * k, a, z + .004), (h + .3 * k - .05, a, z + .004)], "#e2b21c", hacia=(0, 0, 1))
        for y in (-a + .04, a - .04):
            p.tubo([(h - .05, y, H + 1.0), (h + 1.45, y, 1.03)], .024, GALVA, 5)
            for t in (.02, .5, .97): p.cil((h + 1.5 * t, y, H * (1 - t) - .16), (h + 1.5 * t, y, H * (1 - t) + 1.0), .022, GALVA, n=5, tapas=(False, False))
    # estructura y vidrios
    paso = (L - .2) / nb
    for k in range(nb + 1):
        for y in (yp, yt): p.caja((-h + .1 + k * paso, y, H + 1.32), (.12, .12, 2.64), g, sin="-z +z", uv=(.5, 0))
    for k in range(nb):
        a, b = -h + .16 + k * paso, -h + .04 + (k + 1) * paso; m = (a + b) / 2
        p.cara(CARA(a, H + .5, b, H + 2.2, yt), mat=1, hacia=(0, 1, 0)); p.caja((m, yt, H + .25), (b - a, .06, .5), AZUL, sin="-z -y", uv=Q); p.cara(CARA(a, H, b, H + .5, yt - .03), "#cfd3d2", D, hacia=(0, -1, 0))
        if k in abre:   # puertas: bastidor alto, dos hojas
            for x in (a + .03, m, b - .03): p.caja((x, yp, H + 1.1), (.05, .07, 2.2), "#c9cdcf", sin="-z +z", uv=Q)
            p.cara(CARA(a, H + .04, b, H + 2.2, yp), mat=1, hacia=(0, -1, 0)); p.caja((m, yp - .02, H + .02), (b - a, .10, .04), "#e2b21c", sin="-z")
        else: p.cara(CARA(a, H + .5, b, H + 2.2, yp), mat=1, hacia=(0, -1, 0)); p.caja((m, yp, H + .25), (b - a, .06, .5), AZUL, sin="-z +y", uv=Q); p.cara(CARA(a, H, b, H + .5, yp + .03), "#cfd3d2", D, hacia=(0, 1, 0))
    for y in (yp, yt): p.caja((0, y, H + 2.24), (L - .1, .10, .10), g, uv=(.5, 0))
    p.cara(LADO(yp + .06, H + .5, yt - .06, H + 2.2, -h + .1), mat=1, hacia=(-1, 0, 0)); p.caja((-h + .1, (yp + yt) / 2, H + .25), (.08, yt - yp - .1, .5), AZUL, sin="-z +x", uv=Q); p.cara(LADO(yp + .06, H, yt - .06, H + .5, -h + .14), "#cfd3d2", D, hacia=(1, 0, 0))
    # cubierta: boveda baja, alero y lamparas
    n = 6; f = .087 * Wr; ys = [-Wr / 2 + Wr * i / n for i in range(n + 1)]; zt = [H + 2.70 + f * math.sin(math.pi * i / n) for i in range(n + 1)]
    p.rejilla([[(x, y, z) for y, z in zip(ys, zt)] for x in (-X, X)], "#c6cbcd", hacia=(0, 0, 1)); p.cara([(-X, -Wr / 2, H + 2.52), (X, -Wr / 2, H + 2.52), (X, Wr / 2, H + 2.52), (-X, Wr / 2, H + 2.52)], "#dfe2e2", D, hacia=(0, 0, -1))
    for s in (-1, 1): p.cara([(s * X, y, z) for y, z in zip(ys, zt)], "#aab0b3", hacia=(s, 0, 0)); p.caja((0, s * (Wr / 2 - .03), H + 2.49), (2 * X, .06, .52), AZUL, uv=Q); p.caja((s * (X - .03), 0, H + 2.49), (.06, Wr - .12, .52), AZUL, uv=Q)
    nl = 5 if L > 15 else 3
    for k in range(nl): p.caja((-h + (k + .5) * L / nl, 0, H + 2.49), (L / nl * .62, .16, .06), "#ffffff", mat=2, sin="+z")
    # rotulos con el nombre: largos, y en las dos puntas para quien llega por la avenida
    for x in ((-L / 4, L / 4) if L > 15 else (0,)):
        p.cara(CARA(x - 1.8, H + 2.265, x + 1.8, H + 2.715, -Wr / 2 - .012), "#ffffff", UV, 3, (0, -1, 0)); p.cara(CARA(x + 1.8, H + 2.265, x - 1.8, H + 2.715, Wr / 2 + .012), "#ffffff", UV, 3, (0, 1, 0))
    w = min(1.8, Wr / 2 - .12); a = w / 8
    for s in (-1, 1): p.cara(LADO(-s * w, H + 2.49 - a, s * w, H + 2.49 + a, s * (X + .012)), "#ffffff", UV, 3, (s, 0, 0))
    fijo = lambda u0, v0, u1, v1: [(u0, v0 + 2), (u1, v0 + 2), (u1, v1 + 2), (u0, v1 + 2)]; ENT, PLA = fijo(0, 1 - 11 / 16, .5, 1 - 10 / 16), fijo(0, 0, 1, .25)
    p.caja((h - .1, 0, H + 2.06), (.05, 1.68, .24), AZUL, uv=Q); p.cara(LADO(-.8, H + 1.96, .8, H + 2.16, h - .07), "#ffffff", ENT, 3, (1, 0, 0))
    c = -h + .1 + paso * (nb // 2 - (.5 if nb % 2 == 0 else 0)) + (0 if nb % 2 == 0 else paso / 2); w = min(1.1, paso / 2 - .12)   # plano de la linea, por dentro y hacia la calle
    p.cara(CARA(c + w, H + 1.0, c - w, H + 1.0 + w / 2, yt + .03), "#ffffff", PLA, 3, (0, 1, 0)); p.cara(CARA(c - w, H + 1.0, c + w, H + 1.0 + w / 2, yt - .03), "#ffffff", PLA, 3, (0, -1, 0))
    # interior: bancas, torniquetes y caseta de recaudacion
    for x in ([-7.4, -3.7, 3.4] if L > 15 else [-3.4, 1.2]): p.caja((x, yt - .42, H + .45), (1.7, .40, .06), MADERA, uv=(.8, 0)); p.caja((x, yt - .42, H + .22), (1.3, .08, .42), g, sin="-z +z", uv=(.8, 0))
    for y in ((-.62, 0, .62) if W > 2.5 else (-.45, .35)): p.caja((h - .8, y, H + .5), (.9, .16, 1.0), "#7d8589", sin="-z", uv=(.8, 0)); p.caja((h - .8, y, H + 1.02), (.94, .2, .04), "#c9cdcf", uv=(.8, 0))
    if L > 15:
        x, y = h - 2.35, yt - .62; p.caja((x, y, H + .55), (1.1, 1.05, 1.1), "#d9dcdc", sin="-z", uv=(.8, 0)); p.caja((x, y, H + 2.12), (1.16, 1.11, .12), AZUL, uv=(.8, 0))
        for q, r in ((-.5, -.48), (.5, -.48), (-.5, .48), (.5, .48)): p.caja((x + q, y + r, H + 1.58), (.06, .06, .98), g, sin="-z +z", uv=(.8, 0))
    return p, [mob(), m_vidrio(), m_luz(), material("rotulo_parada", rug=.5)], dict(alto=H + 2.70 + f, radio=1.6, rompible=False, caja=(-h - .05, -W / 2 - .05, h + (5 if rampa else 1.5), W / 2 + .05))

def parada_trole():
    """La de las avenidas: 20 x 3 m y rampa de 5 m."""
    return _estacion(20.0, 3.0, 8, (1, 3, 5, 7), True)

def parada_trole_c():
    """La corta, para las veredas del Centro: 12 x 2.2 m y cinco gradas."""
    return _estacion(12.0, 2.2, 5, (1, 3), False)

def metro_boca():
    """Entrada con marquesina. El terreno no se perfora: dos peldanos suben y los siguientes bajan a un fondo negro."""
    p = Pieza(suelo=.3); W, y0, y1 = 3.6, -3.2, 3.2; c, g = "#c3beb3", "#3a4247"; w = W / 2
    for x in (-w, w): p.caja((x, .3, .60), (.26, 5.8, 1.2), c, sin="-z"); p.caja((x, .3, 1.22), (.32, 5.86, .06), "#8f8a80")
    p.caja((0, y1, 1.35), (W + .26, .26, 2.7), c, sin="-z")
    for k, z in enumerate((.17, .34)): p.caja((0, y0 + .2 + k * .34, z / 2), (W - .26, .36, z), "#a8a398", sin="-z"); p.caja((0, y0 + .04 + k * .34, z + .004), (W - .26, .05, .01), "#e2b21c", sin="-z")
    p.cara([(-w + .13, y0 + .7, .34), (w - .13, y0 + .7, .34), (w - .13, y0 + 1.5, .34), (-w + .13, y0 + 1.5, .34)], "#a8a398", hacia=(0, 0, 1))
    y, z = y0 + 1.5, .34; tonos = ("#8e897f", "#6b675f", "#494640", "#2c2a27")
    for k, t in enumerate(tonos):       # bajada que se pierde en negro
        z2 = z - .08; p.cara([(-w + .13, y, z), (w - .13, y, z), (w - .13, y, z2), (-w + .13, y, z2)], t, hacia=(0, 1, 0)); p.cara([(-w + .13, y, z2), (w - .13, y, z2), (w - .13, y + .5, z2), (-w + .13, y + .5, z2)], t, hacia=(0, 0, 1)); y += .5; z = z2
    p.cara(CARA(-w + .13, 0, w - .13, 2.3, y), "#0c0c0d", hacia=(0, -1, 0)); p.caja((0, y - .06, 2.42), (W - .26, .14, .5), g)
    for s in (-1, 1): p.cara(LADO(y0 + 1.5, .02, y, 1.2, s * (w - .135)), "#3a3834", hacia=(-s, 0, 0)); p.tubo([(s * (w - .28), y0 + .3, 1.15), (s * (w - .28), y0 + 1.5, 1.25), (s * (w - .28), y - .1, .95)], .025, GALVA, 5)
    p.tubo([(0, y0 + .4, .34), (0, y0 + .4, 1.22), (0, y0 + 1.5, 1.22), (0, y - .1, .92)], .025, GALVA, 5)
    for yy in (-2.5, -.4, 1.6):
        for s in (-1, 1): p.caja((s * w, yy, 2.0), (.09, .09, 1.55), g, sin="-z +z")
    for s in (-1, 1): p.cara(LADO(-2.46, 1.27, 3.07, 2.62, s * w), mat=1, hacia=(s, 0, 0))
    f = lambda yy: 2.78 + .10 * (y1 - yy) / 6.8
    t = [(-3.75, f(-3.75)), (y1 + .3, f(y1 + .3))]
    for d, h, k in ((.14, 1, "#7d8488"), (0, -1, "#d8dbdb")): p.cara([(-w - .35, t[0][0], t[0][1] + d), (w + .35, t[0][0], t[0][1] + d), (w + .35, t[1][0], t[1][1] + d), (-w - .35, t[1][0], t[1][1] + d)], k, hacia=(0, 0, h))
    for s in (-1, 1): p.cara([(s * (w + .35), t[0][0], t[0][1]), (s * (w + .35), t[1][0], t[1][1]), (s * (w + .35), t[1][0], t[1][1] + .14), (s * (w + .35), t[0][0], t[0][1] + .14)], ROJO, hacia=(s, 0, 0)); yy, zz = t[(s + 1) // 2]; p.cara(CARA(-w - .35, zz, w + .35, zz + .14, yy), ROJO, hacia=(0, s, 0))
    p.caja((0, -3.62, 2.62), (1.7, .10, .52), g); p.cara(CARA(-.68, 2.40, .68, 2.84, -3.68), "#ffffff", UVF, hacia=(0, -1, 0))
    x = w + .85; p.caja((x, -2.9, .08), (.9, .5, .16), "#8f8a80", sin="-z"); p.caja((x, -2.9, 1.86), (.72, .20, 3.5), g)      # totem
    for s in (-1, 1): p.cara([(x - s * -.34, -2.9 + s * .105, 2.9), (x + s * -.34, -2.9 + s * .105, 2.9), (x + s * -.34, -2.9 + s * .105, 3.5), (x - s * -.34, -2.9 + s * .105, 3.5)] , "#ffffff", UVF, hacia=(0, s, 0)); p.caja((x, -2.9 + s * .10, 1.6), (.50, .02, 1.7), "#e6e8e8"); [p.caja((x, -2.9 + s * .112, 1.25 + k * .22), (.34 - .06 * (k % 3), .006, .07), t) for k, t in enumerate((AZUL, ROJO, VERDE, "#8d9396"))]
    return p, [mob("metro"), m_vidrio()], dict(alto=3.61, radio=1.9, rompible=False, caja=(-2.0, -3.3, 3.1, 3.35))

def banca():
    p = Pieza(suelo=.15); c = "#23282a"
    for x in (-.72, .72):
        p.tubo([(x, -.24, 0), (x, -.20, .40), (x, .16, .42), (x, .27, .88)], .024, c, 5); p.tubo([(x, .30, 0), (x, .16, .42)], .024, c, 5); p.tubo([(x, -.21, .40), (x, -.24, .62), (x, .20, .64)], .018, c, 4)
    for k in range(4): p.caja((0, -.17 + k * .105, .445), (1.8, .085, .035), MADERA)
    for k in range(3):
        with p.en(y=.19 + k * .042, z=.56 + k * .125, rx=-17): p.caja((0, 0, 0), (1.8, .03, .09), MADERA)
    return p, [mob(rug=.7)], dict(alto=.88, radio=.4, rompible=True, caja=(-.9, -.26, .9, .32))

def basurero():
    p = Pieza(suelo=.2); p.cil((0, .24, 0), (0, .24, 1.12), .03, "#3a4043", n=6); p.caja((0, .24, .01), (.18, .18, .02), ACERO, sin="-z"); p.caja((0, .2, .8), (.08, .1, .3), "#3a4043")
    p.torno([(.15, .30), (.19, .34), (.215, .92), (.235, .93), (.235, .97), (.21, .97)], [VERDE, VERDE, "#2a7049", "#2a7049", "#2a7049", "#17402a"], 12); p.torno([(.205, .96), (.17, .62), (0, .6)], "#101312", 12); p.cara([(.15 * math.cos(k * math.pi / 6), .15 * math.sin(k * math.pi / 6), .30) for k in range(12)], "#17402a", hacia=(0, 0, -1))
    p._voltear(len(p.f) - 25)   # el interior mira hacia dentro
    for k in range(3): p.caja((0, -.207 - k * .0, .55 + k * .1), (.18, .012, .03), "#e8e6da")
    p.torno([(.245, 1.12), (.22, 1.16), (0, 1.20)], "#2a7049", 12); p.cara([(.245 * math.cos(k * math.pi / 6), .245 * math.sin(k * math.pi / 6), 1.12) for k in range(12)], "#17402a", hacia=(0, 0, -1))
    return p, [mob()], dict(alto=1.2, radio=.28, rompible=True)

def contenedor_basura():
    p = Pieza(suelo=.3); c, d = "#3d4b45", "#2c3733"; W, D = 1.85, 1.15
    f = lambda z, w, dd: [(-w, -dd, z), (w, -dd, z), (w, dd, z), (-w, dd, z)]
    p.rejilla([f(.18, W * .44, D * .40), f(1.18, W * .5, D * .5)], c, True, False, centro=(0, 0, .7)); p.cara(f(.18, W * .44, D * .40), d, hacia=(0, 0, -1)); p.caja((0, 0, 1.20), (W + .08, D + .08, .07), d)
    n = 5; a = [math.pi * i / n for i in range(n + 1)]; q = [(-(D / 2 + .02) * math.cos(t), 1.23 + .33 * math.sin(t)) for t in a]
    p.rejilla([[(x, y, z) for y, z in q] for x in (-W / 2 - .02, W / 2 + .02)], "#4a5a53", hacia=(0, 0, 1))
    for s in (-1, 1): p.cara([(s * (W / 2 + .02), y, z) for y, z in q], "#43524b", hacia=(s, 0, 0)); p.caja((s * (W / 2 + .05), 0, 1.05), (.10, .30, .12), ACERO); p.caja((s * .55, -D / 2 - .02, .75), (.07, .07, .85), d, sin="+y"); p.caja((s * .35, -.60, 1.36), (.28, .04, .05), NEGRO)
    for x in (-.68, .68):
        for y in (-.36, .36): p.cil((x - .04, y, .09), (x + .04, y, .09), .09, GOMA, n=8); p.caja((x, y, .17), (.12, .10, .06), ACERO)
    p.cara(CARA(-.42, .72, .42, 1.02, -.576), "#ffffff", UVF, hacia=(0, -1, 0)); p.caja((0, -.555, .87), (.88, .03, .34), d)
    for s in (-1, 1): p.caja((s * .82, -.545, 1.05), (.12, .03, .10), "#e9e4d2")
    return p, [mob("contenedor_basura")], dict(alto=1.56, radio=.85, rompible=True, caja=(-.95, -.62, .95, .62))

def hidrante():
    p = Pieza(suelo=.12); c, a = "#c22a1e", "#e0b21c"
    p.torno([(.17, 0), (.17, .04), (.105, .06), (.105, .46), (.14, .48), (.14, .53), (.12, .56), (.10, .65), (.05, .71), (.035, .72), (.035, .77), (0, .775)], [c] * 6 + [a] * 6, 12)
    for s in (-1, 1): p.cil((s * .08, 0, .40), (s * .19, 0, .40), .048, c, n=8); p.cil((s * .185, 0, .40), (s * .215, 0, .40), .06, a, n=6)
    p.cil((0, -.08, .36), (0, -.18, .36), .065, c, n=8); p.cil((0, -.175, .36), (0, -.215, .36), .08, a, n=6)
    return p, [mob(rug=.45)], dict(alto=.78, radio=.2, rompible=True)

def bolardo():
    p = Pieza(suelo=.1); c = "#24292b"; p.torno([(.12, 0), (.12, .05), (.075, .08), (.068, .62), (.085, .64), (.085, .67), (.066, .69)], c, 12); p.torno([(.072, .50), (.071, .58)], "#e8c21c", 12, x=0); p.torno([(.066, .69), (.088, .76), (.075, .84), (.035, .885), (0, .89)], c, 12)
    return p, [mob(rug=.45)], dict(alto=.89, radio=.13, rompible=True)

def cono():
    p = Pieza(); o, b = "#f05a14", "#f4f2ea"; p.caja((0, 0, .02), (.38, .38, .04), "#d64c0f", sin="-z")
    r = lambda z: .135 - .1 * (z - .04) / .68
    for z0, z1, c in ((.04, .28, o), (.28, .40, b), (.40, .50, o), (.50, .59, b), (.59, .72, o)): p.torno([(r(z0), z0), (r(z1), z1)], c, 14)
    p.cara([(r(.72) * math.cos(k * math.pi / 7), r(.72) * math.sin(k * math.pi / 7), .72) for k in range(14)], "#5c2408", hacia=(0, 0, 1))
    return p, [mob()], dict(alto=.72, radio=.2, rompible=True)

def barrera():
    """Caballete de obra de 2 m con dos tablas rayadas."""
    p = Pieza(suelo=.1); o, b = "#ee5a14", "#f4f2ea"
    for x in (-.85, .85):
        for s in (-1, 1): p.tubo([(x, s * .30, 0), (x, s * .025, 1.12)], .025, "#d8d4c8", 4)
        p.caja((x, 0, .28), (.04, .46, .05), "#d8d4c8")
    for z, y in ((.98, .062), (.58, .16)):
        for s in (-1, 1):
            yy = s * (y + .012); n = 10; h, w, k = .22, 2.0, .11
            for i in range(-1, n + 1):
                q = [(-w / 2 + i * w / n - k + kk, z + dz) for kk, dz in ((0, -h / 2), (w / n, -h / 2), (w / n + 2 * k, h / 2), (2 * k, h / 2))]; q = [(max(-w / 2, min(w / 2, x)), t) for x, t in q]
                if q[0][0] == q[1][0] and q[2][0] == q[3][0]: continue
                p.cara([(x, yy, t) for x, t in q], o if i % 2 else b, hacia=(0, s, 0))
        p.caja((0, 0, z + h / 2 + .004), (2.0, 2 * y + .026, .012), o) if z > .9 else [p.caja((0, s * y, z), (2.0, .022, .22), o, sin="-y +y") for s in (-1, 1)]
    for x in (-.8, .8): p.cil((x, 0, 1.10), (x, 0, 1.17), .04, NEGRO, n=6); p.torno([(.055, 1.17), (.06, 1.24), (.04, 1.30), (0, 1.32)], "#f0a818", 8, x=x)
    return p, [mob()], dict(alto=1.32, radio=.4, rompible=True, caja=(-1.0, -.32, 1.0, .32))

def valla_publicitaria():
    """Monoposte: cara de 8 x 4 m a 5 m del suelo."""
    p = Pieza(suelo=1.0); g = "#70777a"; z, W, H = 5.0, 8.0, 4.0
    p.caja((0, .2, .15), (1.3, 1.3, .3), HORMIGON, sin="-z"); p.cil((0, .2, .25), (0, .2, 8.6), .36, g, .30, 12); p.torno([(.55, .30), (.55, .36), (.36, .38)], ACERO, 12, y=.2)
    p.caja((0, -.32, z + H / 2), (W + .24, .16, H + .24), "#33393c"); p.cara(CARA(-W / 2, z, W / 2, z + H, -.405), "#ffffff", UV, 1, (0, -1, 0))
    for k in (.9, 3.1): p.caja((0, -.12, z + k), (W, .24, .22), ACERO)
    for x in (-3.4, -1.7, 1.7, 3.4): p.caja((x, -.18, z + 2), (.12, .12, 3.9), ACERO); 
    for s in (-1, 1): p.cil((0, .2, z + .4), (s * 3.2, -.15, z + .9), .06, g, n=5, tapas=(False, False)); p.cil((0, .2, z + 2.6), (s * 3.2, -.15, z + 3.1), .06, g, n=5, tapas=(False, False))
    p.caja((0, -.85, z - .22), (W, .75, .05), "#5b6265"); p.tubo([(-W / 2, -1.2, z + .35), (W / 2, -1.2, z + .35)], .02, GALVA, 4)
    for x in (-4, -2, 0, 2, 4): p.cil((x * .995, -1.2, z - .2), (x * .995, -1.2, z + .35), .02, GALVA, n=4, tapas=(False, False))
    for x in (-3, -1, 1, 3): p.tubo([(x, -1.1, z - .2), (x, -1.5, z - .05)], .025, g, 4); p.caja((x, -1.55, z), (.34, .16, .14), "#2c3133")
    for k in range(16): p.cil((-.16, .56 - k * .002, .8 + k * .27), (.16, .56 - k * .002, .8 + k * .27), .014, GALVA, n=3, tapas=(False, False))
    return p, [mob(), m_placa()], dict(alto=9.12, radio=.45, rompible=False)

def kiosco():
    p = Pieza(suelo=.3); c, d = VERDE, "#163f29"; W, D = 2.3, 1.7; w, h = W / 2, D / 2
    p.caja((0, 0, .06), (W + .1, D + .1, .12), HORMIGON, sin="-z"); p.caja((0, h - .03, 1.27), (W, .06, 2.3), c)
    for s in (-1, 1):
        p.caja((s * (w - .03), 0, 1.27), (.06, D, 2.3), c); p.caja((s * (w + .005), 0, 1.27), (.03, .08, 2.3), d)
        for k in range(3):   # revistas colgadas
            for j in range(4): p.cara(LADO(-.62 + j * .33, .95 + k * .42, -.38 + j * .33, 1.27 + k * .42, s * (w + .024)), ("#d8412f", "#f0b429", "#2f79b5", "#e9e2d0", "#7a3f8f", "#3c9a68")[(j * 5 + k * 2) % 6], hacia=(s, 0, 0))
    p.caja((0, -h + .03, .55), (W, .06, .9), c); p.caja((0, -h - .12, 1.02), (W, .42, .05), "#b9bdbd"); p.caja((0, -h + .03, 2.32), (W, .06, .2), c)
    for x in (-w + .06, w - .06): p.caja((x, -h + .03, 1.62), (.12, .06, 1.2), c)
    p.cara(CARA(-w + .1, 1.05, w - .1, 2.25, .1), "#1c1d1b", hacia=(0, -1, 0)); cols = ("#d8412f", "#f0b429", "#2f79b5", "#e9e2d0", "#3c9a68", "#e77f2c")
    for k in range(3):
        p.caja((0, 0, 1.30 + k * .32), (W - .3, .2, .02), "#6d5a44")
        for j in range(8): p.caja((-.86 + j * .245, -.03, 1.40 + k * .32), (.17, .1, .18), cols[(j * 3 + k) % 6], sin="-z +y")
    for j in range(6): p.caja((-.85 + j * .33, -h - .14, 1.07), (.24, .26, .05), cols[(j * 5 + 1) % 6], sin="-z")
    n = 8
    for j in range(n): x0, x1 = -w + W * j / n, -w + W * (j + 1) / n; col = "#e9e2d0" if j % 2 else ROJO; p.cara([(x0, -h, 2.36), (x1, -h, 2.36), (x1, -h - .75, 2.08), (x0, -h - .75, 2.08)], col, hacia=(0, 0, 1), doble=True); p.cara(CARA(x0, 1.96, x1, 2.08, -h - .75), col, hacia=(0, -1, 0), doble=True)
    p.caja((0, -.02, 2.45), (W + .2, D + .2, .08), d); p.rejilla([[(-w - .1, -h - .1, 2.49), (w + .1, -h - .1, 2.49), (w + .1, h + .1, 2.49), (-w - .1, h + .1, 2.49)], [(-.3, -.15, 2.78), (.3, -.15, 2.78), (.3, .15, 2.78), (-.3, .15, 2.78)]], c, True, False, centro=(0, 0, 2.5)); p.cara([(-.3, -.15, 2.78), (.3, -.15, 2.78), (.3, .15, 2.78), (-.3, .15, 2.78)], c, hacia=(0, 0, 1))
    p.caja((0, -h - .02, 2.62), (1.7, .06, .34), d); p.cara(CARA(-.82, 2.47, .82, 2.77, -h - .055), "#ffffff", UVF, hacia=(0, -1, 0))
    return p, [mob("kiosco")], dict(alto=2.79, radio=1.05, rompible=False, caja=(-1.2, -1.0, 1.2, .9))

def puesto_comida():
    """Carrito con sombrilla; el vendedor quedaria en +Y."""
    p = Pieza(suelo=.1); m, r = "#c9ced0", "#c5281c"
    p.caja((0, 0, .66), (1.35, .70, .52), r); p.caja((0, 0, .94), (1.45, .80, .05), m); p.caja((0, 0, .42), (1.3, .64, .05), "#4a4f52")
    p.cara(CARA(-.60, .45, .60, .89, -.354), "#ffffff", UVF, hacia=(0, -1, 0))
    for x in (-.45, .45):
        for s in (-1, 1):
            y = s * .36; p.cil((x, y - .03, .24), (x, y + .03, .24), .24, GOMA, n=12); p.cil((x, y + s * .032, .24), (x, y + s * .036, .24), .15, m, n=8, tapas=(False, True))
    p.tubo([(.70, -.28, .88), (1.02, -.28, .96), (1.02, .28, .96), (.70, .28, .88)], .018, m, 5)
    p.torno([(.17, .96), (.19, 1.0), (.19, 1.20), (.205, 1.21)], "#aab0b3", 12, x=-.42); p.torno([(.205, 1.21), (.12, 1.27), (.02, 1.29), (0, 1.32)], "#c6cbcd", 12, x=-.42); p.torno([(.12, .96), (.14, 1.08), (.12, 1.09), (0, 1.075)], "#8a5a2c", 10, x=.02, y=.12)
    for k, c in enumerate(("#e8b23a", "#d9822b", "#efe3c0")): p.caja((.42, -.22 + k * .2, 1.0), (.42, .16, .07), m); p.torno([(.075, 1.02), (.05, 1.08), (0, 1.095)], c, 7, x=.34, y=-.22 + k * .2); p.torno([(.075, 1.02), (.05, 1.075), (0, 1.09)], c, 7, x=.50, y=-.22 + k * .2)
    for k, c in enumerate(("#d3271c", "#e6b81e")): p.torno([(.032, .965), (.032, 1.10), (.010, 1.14), (.008, 1.17), (0, 1.175)], c, 7, x=.0 + k * .09, y=-.28)
    x, y = .12, .12; p.cil((x, y, .95), (x, y, 2.48), .02, "#d9d5c8", n=6); n = 8; cs = ("#d3271c", "#f3ead2")
    a = lambda k: (2 * math.pi * k / n + .39)
    for k in range(n):
        P0, P1 = [[(x + q * math.cos(a(i)), y + q * math.sin(a(i)), z) for q, z in ((0, 2.52), (.62, 2.36), (1.12, 2.08), (1.13, 1.96))] for i in (k, k + 1)]
        for i in range(3): q = [P0[i], P1[i], P1[i + 1], P0[i + 1]] if i else [P0[0], P1[1], P0[1]]; h = (math.cos(a(k + .5)), math.sin(a(k + .5)), 1.2); p.cara(q, cs[k % 2], hacia=h); p.cara(q, lin(cs[k % 2], .5), hacia=[-v for v in h])
        p.cil((x + .02, y, 2.1), tuple(P0[2]), .006, "#8d8a80", n=3, tapas=(False, False))
    p.torno([(.03, 2.50), (.02, 2.56), (0, 2.6)], "#d9d5c8", 6, x=x, y=y); p.cil((-.95, -.05, 0), (-.95, -.05, .42), .13, "#e6b81e", .15, 8); p.cil((-.98, .42, 0), (-.98, .42, .42), .13, "#2f79b5", .15, 8)   # banquitos
    return p, [mob("puesto_comida")], dict(alto=2.6, radio=.8, rompible=True)

def cabina():
    p = Pieza(suelo=.3); c, w = AZUL, .45
    p.caja((0, 0, .05), (.96, .96, .10), "#8f8a80", sin="-z"); p.caja((0, 0, 2.28), (1.0, 1.0, .10), c); p.caja((0, 0, 2.12), (.96, .96, .24), c); p.torno([(.70, 2.33), (.52, 2.41), (0, 2.44)], c, 4, False, fase=math.pi / 4)
    for sx in (-1, 1):
        for sy in (-1, 1): p.caja((sx * w, sy * w, 1.05), (.07, .07, 1.95), c, sin="-z +z")
    for s in (-1, 1): p.caja((s * w, 0, .32), (.04, .83, .44), c); p.cara(LADO(-.41, .54, .41, 2.0, s * w), mat=1, hacia=(s, 0, 0)); p.caja((s * w, 0, 1.25), (.03, .83, .04), c)
    p.caja((0, w, 1.05), (.83, .04, 1.95), "#2b3f63"); p.caja((0, -w, .16), (.83, .04, .12), c); p.cara(CARA(-.41, .22, .41, 2.0, -w), mat=1, hacia=(0, -1, 0)); p.caja((.0, -w - .01, 1.1), (.03, .05, 1.76), c); p.caja((.08, -w - .04, 1.1), (.03, .04, .3), GALVA)
    p.caja((0, .34, 1.35), (.34, .16, .50), "#b9bdbd"); p.caja((.03, .255, 1.46), (.20, .02, .12), "#26323a"); p.caja((.03, .255, 1.28), (.14, .02, .16), "#3d4447"); p.caja((-.12, .24, 1.38), (.05, .06, .26), NEGRO); p.caja((0, .33, .98), (.55, .20, .03), "#b9bdbd")
    p.tubo([(-.12, .24, 1.25), (-.10, .22, 1.02), (.02, .24, 1.06), (.05, .26, 1.18)], .008, NEGRO, 3, (False, False))
    for s in (-1, 1): p.cara(CARA(-.42 * -s, 2.02, .42 * -s, 2.22, s * .485), "#ffffff", UVF, hacia=(0, s, 0)); p.cara(LADO(-.42 * s, 2.02, .42 * s, 2.22, s * .485), "#ffffff", UVF, hacia=(s, 0, 0))
    return p, [mob("cabina"), m_vidrio()], dict(alto=2.44, radio=.55, rompible=True)

def buzon():
    p = Pieza(suelo=.2); a, y = "#f2c200", AZUL; p.caja((0, 0, .02), (.34, .34, .04), ACERO, sin="-z"); p.caja((0, 0, .34), (.10, .10, .62), "#3a4043", sin="-z +z")
    n = 10; W, D = .46, .38; q = [(-D / 2, .62), (D / 2, .62)] + [(D / 2 * math.cos(math.pi * i / n), 1.18 + .19 * math.sin(math.pi * i / n)) for i in range(n + 1)]
    f = [[(x, yy, z) for yy, z in q] for x in (-W / 2, W / 2)]; p.rejilla(f, a, True, False, centro=(0, 0, 1.0)); [p.cara(f[i], "#d9ae00", hacia=(s, 0, 0)) for i, s in ((0, -1), (1, 1))]
    for s in (-1, 1): p.caja((s * (W / 2 + .008), 0, .92), (.025, D * .8, .05), y)
    p.caja((0, 0, .66), (W + .03, D + .03, .06), y); p.caja((0, -.195, 1.16), (.32, .03, .06), "#20262a"); p.caja((0, -.205, 1.205), (.36, .05, .03), y); p.cara(CARA(-.19, .86, .19, 1.05, -.193), "#ffffff", UVF, hacia=(0, -1, 0)); p.cil((.12, -.19, .78), (.12, -.20, .78), .018, GALVA, n=8)
    return p, [mob("buzon", .45)], dict(alto=1.37, radio=.28, rompible=True)

def bicicleta(p, color):
    """Bicicleta de unos 1.7 m mirando a +Y, unos 200 triangulos."""
    r, R0 = .33, .285; ej = ((0, -.52, .33), (0, .55, .33))
    for _, cy, cz in ej:
        n = 14; f = [[(0, cy + q * math.cos(2 * math.pi * j / n), cz + q * math.sin(2 * math.pi * j / n)) for j in range(n)] for q in (R0, r)]
        for s in (-1, 1): p.rejilla([[(s * .016, y, z) for _, y, z in f[0]], [(s * .016, y, z) for _, y, z in f[1]]], GOMA, True, False, hacia=(s, 0, 0))
        p.rejilla([[(d, y, z) for _, y, z in f[1]] for d in (-.016, .016)], GOMA, True, False, centro=(0, cy, cz))
        for k in range(4): a = k * math.pi / 4; p.cara([(0, cy + R0 * math.cos(a + d), cz + R0 * math.sin(a + d)) for d in (0, .03, math.pi, math.pi + .03)], "#9aa0a3", hacia=(1, 0, 0), doble=True)
    t = lambda a, b, g=.018, c=color: p.cil(a, b, g, c, n=4, tapas=(False, False))
    pe, si, di = (0, -.08, .30), (0, -.22, .78), (0, .40, .80); t(ej[0], pe); t(pe, si); t(ej[0], si, .012); t(pe, di, .022); t((0, -.20, .70), (0, .39, .74)); t(ej[1], di); t(di, (0, .36, .98)); t((-.26, .32, 1.0), (.26, .32, 1.0), .014, NEGRO); t(si, (0, -.24, .90), .014, ACERO)
    p.caja((0, -.25, .92), (.14, .24, .05), NEGRO); p.caja((0, -.62, .69), (.13, .34, .03), color); p.caja((0, .50, .82), (.28, .20, .18), "#7d8386", sin="+z"); p.caja((0, -.08, .30), (.24, .06, .05), ACERO)

def bicicletas():
    """Estacion de 4.2 m: totem y cuatro bicicletas ancladas a un riel."""
    p = Pieza(suelo=.12); v = "#1f7a4d"
    p.caja((.35, .85, .04), (3.4, .22, .08), "#6d7477", sin="-z")
    for k in range(4):
        x = -.95 + k * .85; p.caja((x + .16, .85, .42), (.12, .18, .72), "#d9dcdc", sin="-z"); p.caja((x + .16, .85, .80), (.15, .21, .06), v)
        if k != 4:
            with p.en(x=x, y=.18): bicicleta(p, ("#2f9a63", "#2f9a63", "#e8e6da", "#2f9a63")[k])
    p.caja((-1.85, .75, .05), (.8, .5, .10), "#8f8a80", sin="-z"); p.caja((-1.85, .75, 1.12), (.60, .18, 2.05), "#2b3236"); p.cara(CARA(-2.12, 1.15, -1.58, 2.08, .655), "#ffffff", UVF, hacia=(0, -1, 0)); p.caja((-1.85, .65, .85), (.36, .05, .26), "#a9c7d4"); p.caja((-1.85, .75, 2.17), (.66, .24, .06), v)
    return p, [mob("bicicletas")], dict(alto=2.2, radio=1.0, rompible=True, caja=(-2.25, -.75, 2.05, 1.0))

def baranda():
    """Tramo de 2 m en X; se repite sin huecos (postes a +-0.5)."""
    p = Pieza(suelo=.1); c = "#5f6a6e"
    for x in (-.5, .5): p.caja((x, 0, .52), (.06, .06, 1.04), c, sin="-z"); p.caja((x, 0, .012), (.15, .15, .024), ACERO, sin="-z"); p.torno([(.042, 1.04), (.042, 1.07), (0, 1.10)], c, 6, x=x)
    p.tubo([(-1, 0, 1.0), (1, 0, 1.0)], .028, c, 6, (False, False)); 
    for z in (.14, .84): p.caja((0, 0, z), (2, .035, .04), c, sin="-x +x")
    for k in range(16):
        x = -.94 + k * .125 + .003
        if abs(abs(x) - .5) > .05: p.cil((x, 0, .14), (x, 0, .84), .010, c, n=3, tapas=(False, False))
    return p, [mob(rug=.5)], dict(alto=1.1, radio=.2, rompible=True, caja=(-1.0, -.08, 1.0, .08))

def pileta():
    """Fuente colonial de piedra: pilon octogonal, columna y dos tazas."""
    p = Pieza(suelo=.25); c, d = "#c4b8a4", "#a3978480"[:7]; f8 = math.pi / 8
    def pi(perfil, n, suave=False, col=c, k=2, fase=0.0):
        L = [0]
        for a, b in zip(perfil, perfil[1:]): L.append(L[-1] + math.dist(a, b))
        p.torno(perfil, col, n, suave, 0, uv=lambda i, j: (sierra(j, n) * k * max(.3, perfil[i][0]), L[i] * .6), fase=fase)
    pi([(2.25, 0), (2.25, .16), (2.05, .18), (1.9, .18)], 8, col=d, fase=f8); pi([(1.95, .16), (1.95, .30), (1.82, .36), (1.82, .68), (1.98, .74), (1.98, .84), (1.66, .84)], 8, fase=f8); pi([(1.66, .60), (1.66, .84)], 8, fase=f8); p._voltear(len(p.f) - 8)   # cara interior
    p.torno([(1.67, .64), (0, .641)], "#ffffff", 8, False, 1, fase=f8); p._voltear(len(p.f) - 8) if (p.v[p.f[-8][1]] - p.v[p.f[-8][0]]).cross(p.v[p.f[-8][2]] - p.v[p.f[-8][0]]).z < 0 else None
    pi([(.42, .4), (.42, .78), (.30, .84), (.20, .98), (.17, 1.2), (.24, 1.38), (.17, 1.48), (.22, 1.56)], 10, True, d)
    pi([(.22, 1.55), (.55, 1.62), (.88, 1.80), (.92, 1.86), (.86, 1.87), (.70, 1.78)], 14, True); pi([(.20, 1.76), (.12, 1.9), (.11, 2.12), (.17, 2.24), (.10, 2.30)], 10, True, d)
    pi([(.10, 2.29), (.30, 2.34), (.46, 2.46), (.48, 2.51), (.43, 2.52), (.34, 2.46)], 12, True); pi([(.10, 2.44), (.07, 2.56), (.13, 2.68), (.12, 2.78), (.04, 2.90), (0, 2.98)], 8, True)
    for r, z, n in ((.87, 1.83, 14), (.44, 2.49, 12)): p.cara([(r * math.cos(2 * math.pi * k / n), r * math.sin(2 * math.pi * k / n), z) for k in range(n)], "#ffffff", mat=1, hacia=(0, 0, 1))
    for n, r0, r1, z0, z1 in ((8, .90, 1.02, 1.85, .64), (6, .47, .56, 2.50, 1.83)):   # hilos de agua
        for k in range(n):
            a = 2 * math.pi * (k + .5) / n; ca, sa = math.cos(a), math.sin(a); p.tubo([(r0 * ca, r0 * sa, z0), (r1 * .985 * ca, r1 * .985 * sa, z0 - .16), (r1 * ca, r1 * sa, z1)], [.022, .018, .024], "#ffffff", 4, (False, False), 1)
    return p, [mineral("piedra"), material("agua", color="#8fb3b5", rug=.06)], dict(alto=2.98, radio=2.1, rompible=False)

NOMBRES = "farola farol_colonial poste_electrico parada_bus parada_trole parada_trole_c metro_boca banca basurero contenedor_basura hidrante bolardo cono barrera valla_publicitaria kiosco puesto_comida cabina buzon bicicletas baranda pileta".split()
if __name__ == "__main__":
    for n in args() or NOMBRES:
        limpiar(); p, mats, d = globals()[n](); exportar(p.objeto(n, mats), n); ficha(n, tris=p.tris(), **d); print(n, p.tris())
        bpy.ops.wm.save_as_mainfile(filepath=str(OUT / f"mob_{n}.blend"), compress=True)
