"""Pinta las dos hojas que comparten todos los personajes: public/assets/modelos/peatones/piel_color.jpg y piel_normal.jpg
Uso: python blender/scripts/peatones_texturas.py [carpeta para una copia PNG]
La hoja de color no lleva el color de la prenda, solo su detalle: el juego la multiplica por 2 y por el color de cada cara (0.5 = sin cambio).
16 celdas de 512 px en 4 x 4 (ver CELDAS en peatones.py). En las de cuerpo, u da la vuelta (0.5 = delante) y v va de abajo arriba."""
import sys, pathlib, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import gaussian_filter, map_coordinates
DEST = pathlib.Path(__file__).resolve().parents[2] / "public" / "assets" / "modelos" / "peatones"
N = 512; R = np.random.default_rng(1534)
Y, X = np.mgrid[0:N, 0:N].astype(np.float32); U = (X + .5) / N; V = 1 - (Y + .5) / N   # V: 0 abajo, 1 arriba
def ruido(sx, sy=None):
    a = gaussian_filter(R.standard_normal((N, N)).astype(np.float32), (sy or sx, sx), mode="wrap"); return a / a.std()
def g(u, v, su, sv): return np.exp(-((U - u) / su) ** 2 - ((V - v) / sv) ** 2)
def paso(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def linea(d, w): return np.exp(-(d / w) ** 2)                       # d: distancia en celdas
def rgb(l): return np.repeat(l[..., None], 3, 2)
def costura(d, w=.004): """Surco con pespunte a los lados."""; return -linea(d, w) * 1.0 + .35 * linea(np.abs(d) - w * 3, w)
def puntada(d, eje, w=.0022, paso_=.016, lado=.012): return linea(np.abs(d) - lado, w) * (np.mod(eje, paso_) < paso_ * .62)
def pliegues(zonas):
    """Arrugas de tela: (u, v, su, sv, angulo, frecuencia, fuerza)."""
    h = np.zeros((N, N), np.float32); wx, wy = ruido(38) * .018, ruido(38) * .018
    for u, v, su, sv, an, fr, k in zonas:
        a = np.radians(an); t = (U + wx - u) * np.sin(a) + (V + wy - v) * np.cos(a); s = np.sin(t * fr * 2 * np.pi + ruido(60) * .5); h += np.sign(s) * np.abs(s) ** 1.4 * k * g(u, v, su, sv)
    return h
def tela(h, trama=.02, tono=.5, contraste=.10):
    """Luz falsa muy suave a partir del relieve, para que se lea aun sin sol."""
    gy, gx = np.gradient(gaussian_filter(h, 1.2)); l = tono + contraste * h - 1.1 * gy * .9 + ruido(1.0) * trama + ruido(24) * .018; return l
C, H = {}, {}

# ------------------------------------------------ caras: angulo A en grados (0 = delante) y altura Z en metros
A = (U - .5) * 360; Z = 1.497 + V * .221
def ga(a, z, sa, sz): return np.exp(-((A - a) / sa) ** 2 - ((Z - z) / sz) ** 2)
def cara(tipo):
    l = np.full((N, N), .5, np.float32) + ruido(1.2) * .012 + ruido(5) * .010 + ruido(26) * .012; t = np.zeros((N, N, 3), np.float32); h = ruido(1.4) * .10
    for s in (1, -1):
        l -= .115 * ga(23 * s, 1.632, 11, .0075) + .05 * ga(23 * s, 1.612, 12, .006) + .06 * ga(11 * s, 1.626, 4, .012)     # cuencas y lagrimal
        l += .045 * ga(24 * s, 1.600, 14, .010); l -= .05 * ga(44 * s, 1.575, 15, .018)                                       # pomulo y sombra de la mejilla
        t[..., 0] += .045 * ga(34 * s, 1.588, 15, .013); t[..., 2] -= .012 * ga(34 * s, 1.588, 15, .013)
        l -= .075 * np.exp(-((A * s - (12 + (1.588 - Z) * 380)) / 2.6) ** 2) * ga(17 * s, 1.569, 14, .014)                    # surco de la nariz a la boca
        l -= .10 * ga(88 * s, 1.617, 5, .020); l += .05 * ga(82 * s, 1.617, 4, .018)                                          # oreja
        l -= .16 * ga(4.6 * s, 1.5795, 2.0, .0022)                                                                           # orificios de la nariz
    l += .045 * ga(0, 1.607, 3.2, .022) + .03 * ga(0, 1.675, 26, .016); l -= .09 * ga(0, 1.5715, 6, .004) + .10 * ga(0, 1.5425, 11, .0042); l += .035 * ga(0, 1.528, 9, .008)
    l -= .13 * paso(1.518, 1.497, Z); l -= .05 * paso(60, 110, np.abs(A)); l -= .06 * paso(1.690, 1.706, Z)
    t[..., 0] += .025 * ga(0, 1.590, 6, .009)
    if tipo == "h":
        b = (paso(1.578, 1.556, Z) * paso(82, 60, np.abs(A)) + .8 * ga(0, 1.567, 13, .004)) * (1 - .9 * ga(0, 1.552, 13, .0062)); p = np.clip(ruido(.8) * .5 + .4, 0, 1)
        l -= .055 * b + .055 * b * p; t[..., 2] += .012 * b
    if tipo == "m": l += .015; t[..., 0] += .02 * (ga(34, 1.590, 13, .011) + ga(-34, 1.590, 13, .011)); l -= .05 * (ga(23, 1.6315, 10, .004) + ga(-23, 1.6315, 10, .004))
    if tipo == "v":
        for z in (1.662, 1.671, 1.680): d = Z - z - .0016 * np.sin(A * .13); w = np.exp(-(d / .0011) ** 2) * paso(38, 22, np.abs(A)); l -= .07 * w; h -= w
        for s in (1, -1):
            for q in (-1, 0, 1): d = (Z - 1.622) - q * .22e-3 * (A * s - 36) * 1.0; w = np.exp(-(d / .0009) ** 2) * paso(35, 39, A * s) * paso(56, 45, A * s); l -= .075 * w; h -= w
            l -= .07 * ga(23 * s, 1.609, 9, .0025); w = np.exp(-((A * s - (13 + (1.588 - Z) * 420)) / 2.0) ** 2) * ga(19 * s, 1.566, 14, .018); l -= .07 * w; h -= w
    return rgb(l) + t, h
C[0], H[0] = cara("h"); C[1], H[1] = cara("m"); C[2], H[2] = cara("v")

# ------------------------------------------------ pelo: mechones de arriba abajo
o = np.cumsum(ruido(2.2, 60), 1) * .02; m = np.sin((U + ruido(30, 90) * .010) * 2 * np.pi * 34 + o) * .5 + ruido(1.0, 34) * .55 + ruido(3.2, 70) * .5
l = .47 + .085 * m + .10 * linea(V - .66 + ruido(20) * .02, .10) * (1 + .5 * m); C[3], H[3] = rgb(l) * np.array([1.03, 1, .95], np.float32), m * .8
# ------------------------------------------------ torso
ax = [(.25, .70, .07, .20, 52, 8, .8), (.75, .70, .07, .20, -52, 8, .8), (.38, .22, .16, .14, 14, 10, .6), (.62, .22, .16, .14, -14, 10, .6), (.0, .4, .12, .3, 20, 8, .6), (1., .4, .12, .3, -20, 8, .6), (.5, .45, .2, .25, 80, 5, .3)]
h = pliegues(ax); l = tela(h, .012); hilo = np.sin(X * np.pi / 2) * np.sin(Y * np.pi / 2)
for s in (.25, .75): h += costura(U - s, .003) * .5; l -= .05 * linea(U - s, .004)
e = linea(V - .955, .012); h += e * .8; l += .03 * e - .06 * linea(V - .938, .004) - .07 * linea(V - .03, .004); C[4], H[4] = rgb(l + hilo * .006), h + hilo * .06
# chaqueta: cremallera, canesu, bolsillos, bajo elastico
h = pliegues(ax) * 1.15; l = tela(h, .010); d = np.abs(U - .5)
di = (np.mod(V, .013) < .0065); z = (d < .006); l = np.where(z, np.where(di, .72, .28), l); h = np.where(z, np.where(di, 1.2, -.5), h); l -= .12 * linea(d - .011, .003); h += .9 * linea(d - .024, .010); l += .05 * puntada(U - .5, V, lado=.034)
q = V - .735 + .05 * d; h += costura(q); l -= .08 * linea(q, .003); l += .06 * puntada(q, U)
for s in (1, -1):
    c = .5 + s * .115; t = (V - .33) - s * (U - c) * 1.5; dentro = (np.abs(V - .33) < .085); l -= .16 * linea((U - c) + s * (V - .33) * .42, .0035) * dentro; h -= 1.2 * linea((U - c) + s * (V - .33) * .42, .005) * dentro; l += .05 * linea(np.abs((U - c) + s * (V - .33) * .42) - .011, .002) * dentro
b = V < .085; can = np.sin(U * 2 * np.pi * 70); l = np.where(b, .45 + .06 * can, l) - .10 * linea(V - .085, .004); h = np.where(b, can * .8, h); C[5], H[5] = rgb(l), h
# punto: ochos y elastico
f = 46; q = np.mod(X * f / N, 1) - .5; p = np.mod(Y * f * 1.1 / N + np.abs(q) * 1.1, 1); pt = np.sin(p * np.pi) * (1 - np.abs(q) * 1.2); h = pt * 1.1 + pliegues(ax) * .7; l = .42 + .15 * pt + .07 * pliegues(ax[:4]) + ruido(1) * .012
tr = np.zeros_like(U)
for c in (.40, .60):
    for ph in (0, np.pi): tr = np.maximum(tr, linea(U - c - .016 * np.sin(V * 2 * np.pi * 9 + ph), .011) * (.75 + .25 * np.cos(V * 2 * np.pi * 9 + ph)))
l += .11 * tr; h += 2.2 * tr; b = (V < .10) | (V > .93); can = np.sin(U * 2 * np.pi * 60); l = np.where(b, .46 + .08 * can, l); h = np.where(b, can * 1.2, h); C[6], H[6] = rgb(l), h
# ------------------------------------------------ piernas: rodilla a v = .48
def pierna(k):
    return pliegues([(.5, .46, .22, .07, 8, 13, .7 * k), (.02, .50, .2, .09, 6, 14, .9 * k), (.98, .50, .2, .09, -6, 14, .9 * k), (.5, .92, .3, .08, 30, 9, .8 * k), (.5, .07, .5, .07, 5, 15, 1.0 * k), (.3, .75, .15, .2, 35, 5, .4 * k), (.7, .72, .15, .2, -35, 5, .4 * k)])
h = pierna(1.1); sarga = np.sin((X + Y) * np.pi / 2.5); l = tela(h, .022, .47, .11) + sarga * .014 + .13 * g(.5, .66, .13, .20) + .09 * g(.5, .42, .11, .07) + .06 * g(0, .75, .16, .14) + .06 * g(1, .75, .16, .14) + ruido(1, 9) * .014
for s in (.25, .75): l -= .09 * linea(U - s, .004); h += costura(U - s); l += .10 * puntada(U - s, V)
l += .12 * linea(V - .035, .003) * (np.mod(U, .02) < .012) - .10 * linea(V - .026, .004) + .05 * (V < .02); c = rgb(l); c *= np.array([1, 1, 1.02], np.float32); C[7], H[7] = c, h + sarga * .16
h = pierna(.8); l = tela(h, .008, .5, .09) + hilo * .004; r = linea(U - .5, .006); l += .07 * r - .04 * linea(U - .513, .008); h += 1.4 * r; l -= .06 * linea(U - .25, .003) + .06 * linea(U - .75, .003) + .06 * linea(V - .03, .004); C[8], H[8] = rgb(l), h
# manga: codo a v = .42, puño abajo
h = pliegues([(.5, .42, .5, .10, 10, 13, 1.1), (.1, .44, .2, .08, -14, 15, 1.), (.5, .13, .5, .08, 6, 14, .9), (.5, .82, .4, .10, 26, 8, .7)]); l = tela(h, .010, .5, .10); b = V < .055; l = np.where(b, .46, l) - .12 * linea(V - .055, .004); h = np.where(b, .4, h); h += costura(U - .02) * .5; l -= .05 * linea(U - .02, .004); C[9], H[9] = rgb(l), h
# ------------------------------------------------ calzado: u .5 = empeine, 0 y 1 = suela; v = talon a punta
l = .52 + ruido(2) * .012 + ruido(14) * .03; h = ruido(2.) * .1; b = np.abs(U - .5); l += .10 * g(.5, .86, .10, .06); s = paso(.325, .335, b); l = l * (1 - s) + s * .20; h -= 1.5 * linea(b - .325, .006); l -= .12 * linea(V - .70 + b * .3, .004); h -= linea(V - .70 + b * .3, .005)
for v in np.linspace(.42, .60, 4): w = linea(V - v, .008) * (b < .085); l -= .16 * w; h += 1.4 * w
C[10], H[10] = rgb(l), h
l = .50 + ruido(1) * .015; mal = np.sin(X * np.pi / 4) * np.sin(Y * np.pi / 4); l += .05 * mal * (V > .3); h = mal * .5; c = rgb(l); s = b > .315; c[s] = np.array([.93, .92, .88]); h[s] = .6 + .6 * np.sin(V[s] * 2 * np.pi * 40); c[linea(b - .315, .005) > .5] = .22
for q in (0, 1, 2): d = (V - .34 - q * .05) - (b - .1) * .55; w = (np.abs(d) < .011) & (b > .11) & (b < .30); c[w] = .88; h[w] += 1
for v in np.linspace(.40, .64, 6): w = (np.abs(V - v - .06 * np.abs(U - .5)) < .009) & (b < .095); c[w] = .95; h[w] += 1.6
w = (V > .88) & (b < .315); c[w] = c[w] * .8 + .16; C[11], H[11] = c, h
# ------------------------------------------------ tejido andino: listas y rombos, en claro y oscuro
l = .50 + .035 * np.sin(X * np.pi / 2) + .035 * np.sin(Y * np.pi / 3) + ruido(1.) * .02; h = np.sin(X * np.pi / 2) * .4 + np.sin(Y * np.pi / 3) * .4 + pliegues([(.3, .4, .2, .5, 84, 7, .8), (.7, .4, .2, .5, 96, 7, .8), (0, .4, .15, .5, 88, 8, .8), (1, .4, .15, .5, 92, 8, .8)]) * 1.2; l += .06 * h * .4
for v in (.16, .72): t = np.abs(np.mod(U * 18, 1) - .5) * 2; r = np.abs((V - v) / .035); w = (r + t < 1); l = np.where(w, .74, l); l = np.where((r + t < .5), .30, l); l = np.where((r > 1.25) & (r < 1.5), .72, l)
l -= .12 * ((V < .02) & (np.mod(U, .012) < .005)); C[12], H[12] = rgb(l), h
# ------------------------------------------------ piel lisa: brazos, manos (los dedos, en la mitad baja) y piernas
l = .50 + ruido(1.2) * .012 + ruido(9) * .014 + ruido(34) * .014; h = ruido(1.4) * .12; de = np.abs(np.mod(U * 8 + .0, 1) - .5); w = linea(de - .5, .07) * paso(.55, .40, V); l -= .13 * w; h -= 1.6 * w; w = linea(V - .30, .012) + linea(V - .17, .010); l -= .035 * w; t = np.zeros((N, N, 3), np.float32); t[..., 0] = .03 * paso(.5, .1, V); C[13], H[13] = rgb(l) + t, h
# ------------------------------------------------ rasgos: ojo, labios, ceja (a color; la cara lleva 0.5 en lineal)
def rasgos():
    K = 4; im = Image.new("RGB", (N * K, N * K), (128, 128, 128)); d = ImageDraw.Draw(im); M = 256 * K; f = lambda *p: [int(q * M) for q in p]
    d.rectangle(f(0, 0, 1, 1), fill=(176, 170, 164)); d.ellipse(f(.30, .06, .74, .94), fill=(30, 18, 12)); d.ellipse(f(.32, .09, .72, .91), fill=(66, 37, 20))
    for i in range(60): a = i / 60 * 2 * np.pi; d.line(f(.52, .5, .52 + .19 * np.cos(a), .5 + .39 * np.sin(a)), fill=(96, 58, 30) if i % 2 else (52, 28, 15), width=K)
    d.ellipse(f(.44, .33, .60, .67), fill=(6, 5, 5)); d.ellipse(f(.55, .22, .63, .36), fill=(250, 250, 250)); d.rectangle(f(0, 0, 1, .13), fill=(28, 18, 14)); d.rectangle(f(0, .13, 1, .24), fill=(104, 92, 84)); d.polygon(f(0, .3, .10, .5, 0, .7), fill=(168, 104, 92))
    return (np.asarray(im.filter(ImageFilter.GaussianBlur(K * 1.6)).resize((N, N), Image.LANCZOS), np.float32) / 255) ** 2.2   # el juego lee la hoja en lineal
c = rasgos(); u2 = np.mod(U * 2, 1); v2 = np.mod(V * 2, 1); s = (U > .5) & (V > .5); la = .52 + .05 * np.sin(u2 * 2 * np.pi * 16) * 1. - .26 * linea(v2 - .5, .06) + .12 * linea(v2 - .27, .12); c[s] = rgb(la)[s]; s = V < .5; ce = .46 + .10 * np.sin((u2 * 1.0 + v2 * .25) * 2 * np.pi * 26) + ruido(1.) * .04; c[s] = rgb(ce)[s]; C[14], H[14] = c, np.zeros((N, N), np.float32)
# ------------------------------------------------ lona y fieltro: mochila, sombreros, gorras, correas
tr = np.sin(X * np.pi / 2) * np.sin(Y * np.pi / 2); l = .50 + .035 * tr + ruido(1.2) * .018 + ruido(28) * .03; h = tr * .5
for s in (.12, .88): l += .10 * puntada(V - s, U); h += costura(V - s) * .6; l -= .05 * linea(V - s, .003)
C[15], H[15] = rgb(l), h

FUERZA = {0: .32, 1: .22, 2: .8, 3: 1.6, 6: 1.5, 13: .35, 14: 0}
col = np.zeros((N * 4, N * 4, 3), np.float32); nor = np.zeros_like(col)
for i in range(16):
    r, k = divmod(i, 4); hh = gaussian_filter(H[i], .8); gy, gx = np.gradient(hh); q = FUERZA.get(i, 1.3) * 1.5; n = np.stack([-gx * q, gy * q, np.ones_like(hh)], 2); n /= np.linalg.norm(n, axis=2, keepdims=True)
    col[r * N:r * N + N, k * N:k * N + N] = C[i]; nor[r * N:r * N + N, k * N:k * N + N] = n * .5 + .5
im = Image.fromarray((np.clip(col, 0, 1) * 255 + .5).astype(np.uint8)); im.save(DEST / "piel_color.jpg", quality=88, subsampling=0)
nm = Image.fromarray((np.clip(nor, 0, 1) * 255 + .5).astype(np.uint8)).resize((1024, 1024), Image.BOX); nm.save(DEST / "piel_normal.jpg", quality=88, subsampling=0)
if len(sys.argv) > 1: p = pathlib.Path(sys.argv[1]); im.resize((1280, 1280)).save(p / "piel_color.png"); nm.save(p / "piel_normal.png")
print("medias", [round(float(C[i].mean()), 2) for i in range(16)], [f"{f.name} {f.stat().st_size // 1024} KB" for f in DEST.glob("piel*")])
