"""Medidas y formas de cada turismo. Alturas en metros; perfiles (t, d): altura relativa y cuanto se mete la chapa."""
from vehiculos_partes import *
from vehiculos_texturas import uv

PF = [(0, 0), (.36, .015), (.65, .085), (.85, .225), (.945, .455), (.982, .83), (1, 1.5)]
PT = [(0, 0), (.32, .010), (.62, .045), (.86, .165), (.955, .42), (.99, .95), (1, 1.6)]
PF_ALTO = [(0, 0), (.36, .010), (.68, .060), (.88, .180), (.965, .40), (.99, .80), (1, 1.5)]
PT_RECTA = [(0, 0), (.40, .004), (.75, .015), (.94, .070), (.988, .20), (1, .60), (1, 1.6)]
LADO = [(0, .085), (.07, .045), (.17, .022), (.44, .026), (.57, .020), (.68, .005), (.74, 0), (.78, .006), (.84, .022), (.92, .036), (1, .062)]
FRENTE = [(0, .085), (.07, .050), (.17, .012), (.44, 0), (.60, .010), (.76, .024), (.92, .062), (1, .115)]
ATRAS = [(0, .090), (.07, .055), (.17, .015), (.35, 0), (.44, .004), (.50, .030), (.68, .038), (.92, .055), (1, .085)]
TS = [0, .07, .17, .44, .57, .68, .74, .78, .84, .92, 1]


def frontal(zp0, faro=(.50, .455), alto=.10, toma=(.22, .375), xp=.47, barras=2, marco_parrilla=False, niebla=True, ambar=True):
    """Parrilla, toma de aire, faros y antiniebla. faro: (x interior relativa, retroceso y de la punta)."""
    x0, yf = faro
    L = [dict(s=(("x", 0), ("x", xp)), z0=zp0, z1=lambda u, h: h - .040, mat="plastico", centro=True, off=.007, n=5, nz=3, lod=True)]
    if marco_parrilla:
        L.insert(0, dict(s=(("x", 0), ("x", xp + .02)), z0=zp0 - .022, z1=lambda u, h: h - .020, mat="metal", centro=True, off=.003, n=5, nz=1))
    for i in range(barras):
        v = (i + .75) / (barras + .5)
        L.append(dict(s=(("x", 0), ("x", xp - .015)), z0=lambda u, h, v=v: zp0 + (h - .04 - zp0) * v - .007, z1=lambda u, h, v=v: zp0 + (h - .04 - zp0) * v + .007,
                      mat="metal", centro=True, off=.013, n=5, nz=1))
    L.append(dict(s=(("x", 0), ("x", .56)), z0=toma[0], z1=toma[1], mat="plastico", centro=True, off=.013, n=5, nz=2, lod=True))
    f0 = lambda u, h: h - .030 - alto * (1.0 - .25 * u)
    f1 = lambda u, h: h - .030 - .006 * (1 - u)
    p = lambda u: ("mix", x0, yf, u)
    L.append(dict(s=(p(0), p(1)), z0=lambda u, h: f0(u, h) - .013, z1=lambda u, h: f1(u, h) + .013, mat="plastico", off=.006, n=9, nz=2, faldon=False))
    L.append(dict(s=(p(.06), p(.74)), z0=f0, z1=f1, mat="luz_delantera", off=.014, n=6, nz=2, lod=True))
    if ambar: L.append(dict(s=(p(.78), p(.95)), z0=lambda u, h: f0(.85, h), z1=f1, mat="luz_ambar", off=.013, n=3, nz=1))
    if niebla:
        zm = (toma[0] + toma[1]) / 2 + .01
        L += [dict(s=(("x", .63), ("x", .82)), z0=zm - .05, z1=zm + .045, mat="plastico", off=.012, n=3, nz=1),
              dict(s=(("x", .675), ("x", .75)), z0=zm - .026, z1=zm + .026, mat="luz_delantera", off=.018, n=2, nz=1)]
    return L


def trasera(z0, z1, x0=.52, yr=.42, baja=(.24, .33), cromo=None, reversa=True):
    """Pilotos que abrazan la esquina, paragolpes bajo y adorno."""
    f = lambda e: e if callable(e) else (lambda u, h: e)
    a, b = f(z0), f(z1)
    p = lambda u: ("mixt", x0, yr, u)
    L = [dict(s=(p(0), p(1)), z0=lambda u, h: a(u, h) - .012, z1=lambda u, h: b(u, h) + .012, mat="plastico", off=.006, n=9, nz=2, atras=True, faldon=False),
         dict(s=(p(.05), p(.95)), z0=a, z1=b, mat="luz_trasera", off=.014, n=7, nz=2, lod=True, atras=True),
         dict(s=(("x", 0), ("x", .60)), z0=baja[0], z1=baja[1], mat="plastico", centro=True, off=.012, n=5, nz=1, atras=True),
         dict(s=(("x", .66), ("x", .82)), z0=baja[1] + .03, z1=baja[1] + .06, mat="luz_trasera", off=.010, n=3, nz=1, atras=True)]
    if reversa:
        m = lambda u, h: a(.3, h) * .62 + b(.3, h) * .38
        L.append(dict(s=(p(.10), p(.42)), z0=lambda u, h: m(u, h) - .014, z1=lambda u, h: m(u, h) + .014, mat="metal", off=.019, n=3, nz=1, atras=True))
    if cromo: L.append(dict(s=(("x", 0), ("x", cromo[0])), z0=cromo[1], z1=cromo[1] + .022, mat="metal", centro=True, off=.010, n=4, nz=1, atras=True))
    return L


def moldura(ancho=1.13, mat="plastico"):
    """Aletas de plastico negro alrededor de los pasos de rueda."""
    def f(M, c, p, cab):
        for k, (yc, R, H) in enumerate(c.arcos):
            filas = []
            for i in range(13):
                a = math.pi * i / 12
                e = lambda g: (yc + g * R * math.copysign(abs(math.cos(a)) ** (2 / c.N), math.cos(a)), c.zs + g * H * math.sin(a))
                (y0, z0), (y1, z1) = e(1.0), e(ancho)
                s0, s1 = c.s_y(y0), c.s_y(y1)
                filas.append([c.P(s0, z0, -.03), c.P(s0, z0, .016), c.P(s1, z1, .013), c.P(s1, z1, -.004)])
            bm = nueva(); rejilla(bm, filas, mat); espejar(bm)
            M.sumar(mirar(bm, lambda q: (q.x, 0, 0)), 50, nombre="moldura")
    return f


def barras_techo(z, x, y0, y1):
    def f(M, c, p, cab):
        for sg in (1, -1):
            M.sumar(tubo([(sg * x, y0, z - .05), (sg * x, y0 - .10, z), (sg * x, y1 + .10, z), (sg * x, y1, z - .05)], .016, 5, "metal"), nombre="barras")
    return f


# ---------------------------------------------------------------- extras propios
def letrero_taxi(M, c, p, cab):
    z = p["cabina"]["techo"][1][1] + p["cabina"]["corona_techo"] + .075
    M.sumar(caja((0, -.32, z), (.56, .20, .15), "pintura_fija", .018, forma=lambda v: (v.x * (1 - .12 * (v.z + .5)), v.y * (1 - .35 * (v.z + .5)), v.z)), nombre="letrero")
    inc = math.atan(.20 * .175 / .15)
    for sg in (1, -1):
        M.sumar(cartel((0, -.32 + sg * .0865, z), (-sg, 0, 0), (0, -sg * math.sin(inc), math.cos(inc)), .44, .115, uv("letrero")), nombre="letrero")


def rotulos_puerta(y0, y1, z0, z1, zona, n=9, off=.007, nz=2):
    def f(M, c, p, cab):
        M.sumar(parche(c, lin(c.s_y(y0), c.s_y(y1), n), z0, z1, "rotulos", off, nz, uv=uv(zona), faldon=False), nombre="rotulos")
    return f


def barra_policia(M, c, p, cab):
    k = p["cabina"]
    z, y = k["techo"][1][1] + k["corona_techo"] + .035, k["techo"][1][0] - .02
    M.sumar(caja((0, y, z), (1.18, .30, .05), "plastico", .015), nombre="barra")
    f = lambda v: (v.x, v.y * (1 - .25 * (v.z + .5)), v.z)
    M.sumar(caja((-.36, y, z + .070), (.42, .27, .10), "luz_policia_roja", .025, forma=f), nombre="barra")
    M.sumar(caja((.36, y, z + .070), (.42, .27, .10), "luz_policia_azul", .025, forma=f), nombre="barra")
    M.sumar(caja((0, y, z + .060), (.28, .24, .08), "metal", .02, forma=f), nombre="barra")
    yf = p["largo"] / 2 + .05
    for sg in (1, -1):
        M.sumar(tubo([(sg * .30, yf - .14, .45), (sg * .30, yf, .52), (sg * .27, yf, 1.0), (sg * .20, yf, 1.06), (0, yf, 1.07)], .026, 5, "plastico"), 70, nombre="barra")
    M.sumar(tubo([(-.30, yf, .72), (.30, yf, .72)], .022, 6, "plastico"), 70, nombre="barra")


def barra_lod(M, k):
    z, y = k["techo"][1][1] + k["corona_techo"] + .08, k["techo"][1][0] - .02
    M.sumar(caja((-.3, y, z), (.58, .28, .13), "luz_policia_roja")); M.sumar(caja((.3, y, z), (.58, .28, .13), "luz_policia_azul"))


def deportivo_extra(M, c, p, cab):
    L = p["largo"] / 2
    for sg in (1, -1):
        M.sumar(caja((sg * .62, -L + .20, .985), (.035, .12, .13), "plastico"), nombre="aleron")
        M.sumar(mirar(torno([(-L - .012, .042), (-L + .2, .042)], 10, "metal", (sg * .52, 0, .24), "y"), lambda q, sg=sg: (q.x - sg * .52, 0, q.z - .24)), nombre="escape")
        M.sumar(caja((sg * .52, -L + .06, .24), (.10, .01, .10), "plastico"), nombre="escape")
    M.sumar(caja((0, -L + .17, 1.06), (1.50, .24, .028), "pintura", .010, forma=lambda v: (v.x, v.y - .10 * abs(v.x * 2) ** 2, v.z)), nombre="aleron")
    for x in (-.36, -.12, .12, .36): M.sumar(caja((x, -L + .125, .20), (.014, .16, .10), "plastico"), nombre="aleron")
    M.sumar(parche(c, lin(c.s_y(-.60), c.s_y(-.84), 4), .42, lambda u, s: .60 + .10 * u, "plastico", .010, 1), nombre="toma")


def camioneta_extra(M, c, p, cab):
    L = p["largo"] / 2
    # paragolpes trasero y costuras de la compuerta
    M.sumar(caja((0, -L - .03, .50), (1.56, .16, .17), "metal", .025), nombre="paragolpes")
    M.sumar(caja((0, -L + .012, 1.03), (.24, .03, .06), "plastico"), nombre="compuerta")
    for sg in (1, -1): M.sumar(caja((sg * .74, -L + .022, .90), (.009, .03, .50), "plastico"), nombre="compuerta")


SEDAN = dict(
    largo=4.36, ancho=1.70, zs=.19, r=.310, hueco=.050, w=.200, rl=.208, via=1.475, yd=1.36, yt=-1.17,
    planta_f=PF, planta_t=PT, lado=LADO, frente=FRENTE, atras=ATRAS, ts=TS,
    cinta=[(2.18, .745), (1.95, .790), (1.55, .865), (1.0, .925), (.6, .945), (-.4, .970), (-1.2, 1.010), (-1.8, 1.025), (-2.18, 1.0)],
    costuras=[.675, -.205, -.88], ys=[.25, -.55, 1.95], nervio=.014, t_bajo=.07,
    cabina=dict(yA=.74, yA0=1.02, yC=-1.44, yC0=-1.68, yRA=.12, yR0=.26, yRC=-.94, yRC0=-1.06, inset=.045,
                corona_base=.055, corona_tras=.030, corona_techo=.060,
                techo=[(.12, 1.365), (-.2, 1.415), (-.5, 1.420), (-.94, 1.380)], x_techo=[(.12, .535), (-.4, .565), (-.94, .540)],
                lados=[(.74, .12, "a"), (.61, .05, "V1"), (.25, -.05, "V1"), (-.155, -.18, "n"), (-.255, -.25, "V2"), (-.60, -.50, "V2"),
                       (-.90, -.72, "b"), (-1.0, -.765, "V3"), (-1.18, -.82, "b"), (-1.44, -.94, "T")],
                lados_lod=[(.74, .12, "V1"), (-.20, -.2, "V2"), (-1.44, -.94, "T")]),
    parches=frontal(.555, alto=.115) + trasera(.735, lambda u, h: h - .040 - .03 * u, cromo=(.47, .895)),
    manijas=[(-.07, .835), (-.80, .850)], retrovisor=(.54, 1.045), placa_f=.470, placa_t=.70, z_faro=.665,
    interior=dict(y1=-.10, y2=-.88, z=.47),
)

HATCHBACK = dict(SEDAN,
    largo=3.96, ancho=1.69, yd=1.165, yt=-1.325, llanta=dict(radios=7, doble=False),
    cinta=[(1.98, .755), (1.75, .805), (1.35, .885), (.8, .940), (.4, .955), (-.5, .985), (-1.3, 1.035), (-1.98, 1.045)],
    atras=[(0, .090), (.07, .055), (.17, .012), (.35, 0), (.44, .006), (.50, .035), (.68, .042), (.92, .055), (1, .070)],
    costuras=[.480, -.385, -1.03], ys=[.05, -.72, 1.75],
    cabina=dict(yA=.545, yA0=.83, yC=-1.72, yC0=-1.86, yRA=-.05, yR0=.09, yRC=-1.50, yRC0=-1.66, inset=.045,
                corona_base=.055, corona_tras=.02, corona_techo=.055,
                techo=[(-.05, 1.395), (-.4, 1.450), (-.9, 1.455), (-1.5, 1.405)], x_techo=[(-.05, .54), (-.6, .57), (-1.5, .535)],
                lados=[(.545, -.05, "a"), (.42, -.12, "V1"), (.07, -.22, "V1"), (-.335, -.35, "n"), (-.435, -.42, "V2"), (-.75, -.70, "V2"),
                       (-1.05, -.99, "b"), (-1.14, -1.06, "V3"), (-1.38, -1.26, "b"), (-1.72, -1.50, "T")],
                lados_lod=[(.545, -.05, "V1"), (-.38, -.38, "V2"), (-1.72, -1.50, "T")]),
    parches=frontal(.610, faro=(.44, .62), alto=.135, toma=(.24, .43), xp=.40, barras=1) + trasera(.72, lambda u, h: h - .035, x0=.62, yr=.30),
    manijas=[(-.25, .845), (-.95, .862)], retrovisor=(.345, 1.055), placa_f=.50, placa_t=.80, z_faro=.67,
    interior=dict(y1=-.28, y2=-1.05, z=.47),
)

SUV = dict(SEDAN,
    largo=4.46, ancho=1.84, zs=.255, r=.352, hueco=.060, w=.225, rl=.235, via=1.585, yd=1.345, yt=-1.305,
    planta_f=PF_ALTO, planta_t=PT, llanta=dict(radios=5, doble=False),
    cinta=[(2.23, .930), (2.0, .980), (1.6, 1.040), (1.0, 1.085), (.6, 1.10), (-.5, 1.12), (-1.4, 1.155), (-2.0, 1.17), (-2.23, 1.15)],
    atras=[(0, .080), (.07, .045), (.17, .010), (.35, 0), (.44, .006), (.50, .040), (.68, .045), (.92, .055), (1, .070)],
    costuras=[.600, -.330, -1.02], ys=[.13, -.70, 2.0], t_bajo=.17,
    cabina=dict(yA=.665, yA0=.95, yC=-1.98, yC0=-2.10, yRA=.07, yR0=.20, yRC=-1.74, yRC0=-1.90, inset=.05,
                corona_base=.050, corona_tras=.02, corona_techo=.060, piso=.45,
                techo=[(.07, 1.555), (-.3, 1.610), (-1.0, 1.620), (-1.74, 1.560)], x_techo=[(.07, .60), (-.6, .635), (-1.74, .600)],
                lados=[(.665, .07, "a"), (.54, 0, "V1"), (.18, -.10, "V1"), (-.28, -.31, "n"), (-.38, -.38, "V2"), (-.75, -.72, "V2"),
                       (-1.08, -1.03, "n"), (-1.17, -1.11, "V3"), (-1.62, -1.46, "b"), (-1.98, -1.74, "T")],
                lados_lod=[(.665, .07, "V1"), (-.33, -.33, "V2"), (-1.98, -1.74, "T")]),
    parches=frontal(.655, faro=(.54, .52), alto=.105, toma=(.33, .50), xp=.50, barras=2, marco_parrilla=True) + trasera(.86, lambda u, h: h - .035, x0=.55, yr=.42, baja=(.31, .47), cromo=(.5, 1.03)),
    manijas=[(-.19, .985), (-.93, 1.0)], retrovisor=(.465, 1.205), t_retro=(.20, .10, .16), placa_f=.585, placa_t=.88, z_faro=.85,
    interior=dict(y1=-.20, y2=-1.02, z=.64, x=.40), extras=[moldura(), barras_techo(1.695, .56, -.15, -1.62)],
)

CAMIONETA = dict(SEDAN,
    largo=5.24, ancho=1.84, zs=.36, r=.375, hueco=.065, w=.235, rl=.225, via=1.565, yd=1.69, yt=-1.40, cajon=.835,
    planta_f=PF_ALTO, planta_t=PT_RECTA, llanta=dict(radios=6, doble=False),
    cinta=[(2.62, 1.005), (2.35, 1.055), (1.9, 1.105), (1.3, 1.140), (.9, 1.150), (0, 1.165), (-.85, 1.180), (-2.62, 1.185)],
    lado=[(0, .070), (.07, .040), (.17, .020), (.30, .016), (.44, .020), (.57, .014), (.68, .003), (.74, 0), (.78, .005), (.84, .015), (.92, .025), (1, .045)],
    atras=[(0, .05), (.07, .03), (.17, .02), (1, .02)],
    costuras=[.965, .115, -.655, -.835], ys=[2.35, -2.2], t_bajo=.07, tx=(1, .7, .35, 0),
    cabina=dict(yA=1.03, yA0=1.31, yC=-.77, yC0=-.80, yRA=.47, yR0=.60, yRC=-.62, yRC0=-.655, inset=.055,
                corona_base=.055, corona_tras=.0, corona_techo=.055, piso=.55, panza_t=.005,
                techo=[(.47, 1.655), (.1, 1.710), (-.35, 1.715), (-.62, 1.685)], x_techo=[(.47, .60), (-.1, .63), (-.62, .615)],
                lados=[(1.03, .47, "a"), (.90, .39, "V1"), (.55, .29, "V1"), (.165, .13, "n"), (.065, .06, "V2"), (-.28, -.25, "V2"), (-.62, -.52, "b"), (-.77, -.62, "T")],
                lados_lod=[(1.03, .47, "V1"), (.115, .10, "V2"), (-.77, -.62, "T")]),
    parches=frontal(.735, faro=(.56, .42), alto=.150, toma=(.44, .58), xp=.52, barras=2, marco_parrilla=True)
        + trasera(.80, 1.13, x0=.855, yr=.20, baja=(.41, .44), reversa=False),
    manijas=[(.24, 1.045), (-.56, 1.060)], retrovisor=(.84, 1.265), t_retro=(.21, .10, .19), placa_f=.665, placa_t=.70, z_faro=.91,
    interior=dict(y1=.22, y2=-.42, z=.73, x=.40), extras=[camioneta_extra, moldura(1.10)],
)

TAXI = dict(SEDAN, pintura="pintura_fija", colores=dict(pintura_fija=(.93, .50, .008)), llanta=dict(estilo="acero"),
            extras=[letrero_taxi, rotulos_puerta(.965, -.80, .665, .755, "cuadros", 24, .008, 1), rotulos_puerta(.42, .14, .40, .64, "numero", 4)])

PATRULLERO = dict(CAMIONETA, pintura="pintura_fija", colores=dict(pintura_fija=(.86, .87, .88), franja=(.045, .34, .68)),
                  bandas=[(None, None, .17, .57, "franja")], bandas_lod=[(None, None, 0, .45, "franja")],
                  extras=[camioneta_extra, barra_policia, rotulos_puerta(.86, -.62, .855, .985, "texto", 14, .009, 1)], extras_lod=[barra_lod])

DEPORTIVO = dict(SEDAN,
    largo=4.42, ancho=1.87, zs=.135, r=.338, hueco=.040, w=.255, rl=.250, via=1.590, yd=1.33, yt=-1.24, aleta=.030, llanta=dict(radios=5, doble=True),
    planta_f=[(0, 0), (.36, .025), (.65, .115), (.85, .285), (.945, .55), (.985, .90), (1, 1.6)],
    cinta=[(2.21, .600), (1.95, .665), (1.55, .775), (1.25, .815), (.9, .820), (.5, .825), (-.3, .850), (-1.1, .925), (-1.7, .945), (-2.21, .915)],
    lado=[(0, .10), (.07, .055), (.17, .030), (.30, .038), (.44, .045), (.57, .035), (.68, .010), (.74, 0), (.78, .004), (.84, .018), (.92, .036), (1, .075)],
    costuras=[.610, -.545], ys=[.20, -.15, 1.95], nervio=.020, t_bajo=.17,
    cabina=dict(yA=.67, yA0=1.03, yC=-1.60, yC0=-1.84, yRA=-.10, yR0=.05, yRC=-.76, yRC0=-.90, inset=.085,
                corona_base=.060, corona_tras=.045, corona_techo=.048, piso=.26,
                techo=[(-.10, 1.150), (-.4, 1.195), (-.76, 1.165)], x_techo=[(-.1, .505), (-.4, .52), (-.76, .49)],
                lados=[(.67, -.10, "a"), (.51, -.17, "V1"), (.10, -.30, "V1"), (-.44, -.45, "b"), (-.56, -.52, "V2"), (-.95, -.67, "b"), (-1.60, -.76, "T")],
                lados_lod=[(.67, -.10, "V1"), (-.5, -.48, "V2"), (-1.60, -.76, "T")]),
    parches=frontal(.545, faro=(.52, .62), alto=.075, toma=(.19, .37), xp=.01, barras=0, niebla=False)[1:]
        + trasera(.735, lambda u, h: h - .055, x0=.20, yr=.36, baja=(.17, .33), reversa=False),
    manijas=[(-.42, .735)], retrovisor=(.44, .945), t_retro=(.18, .085, .115), placa_f=.43, placa_t=.56, z_faro=.60,
    interior=dict(y1=-.22, z=.33, x=.38), escape=False, extras=[deportivo_extra], mat_manija="plastico",
)
COCHES = dict(sedan=SEDAN, hatchback=HATCHBACK, suv=SUV, camioneta=CAMIONETA, taxi=TAXI, patrullero=PATRULLERO, deportivo=DEPORTIVO)
