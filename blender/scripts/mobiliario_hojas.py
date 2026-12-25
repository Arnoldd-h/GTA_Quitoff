"""Atlas de hojas 512x512 con alfa, renderizados en Blender: python blender/bl.py blender/scripts/mobiliario_hojas.py [especie...]
Columna izquierda (48 px) = corteza opaca que se repite en vertical. El resto, ramilletes: 2x2, o 2x1 en la palmera."""
import sys, pathlib; sys.path.insert(0, str(pathlib.Path(__file__).parent))
from mobiliario_base import *
R = random.Random()
CX0, CW = .1875, .90625          # inicio y ancho de cada columna, en unidades de atlas (512 px = 2)


def hoja(p, base, d, n, L, W, color, arco=.15, punta=1.0, seg=4):
    """Hoja de seis lados doblada por el nervio. d: direccion, n: cara de la hoja."""
    d = Vector(d).normalized(); n = Vector(n); n = (n - d * n.dot(d)).normalized(); l = d.cross(n); filas = []
    for i in range(seg + 1):
        t = i / seg; w = W / 2 * math.sin(math.pi * min(1, .06 + t * .94) ** punta) + .0008; c = Vector(base) + d * L * t - n * arco * L * t * t
        filas.append([c - l * w + n * w * .5, c, c + l * w + n * w * .5])
    k = [R.uniform(.82, 1.12)] * 3; k = [k[0] * .93, k[0] * 1.12, k[0]]
    p.rejilla(filas, lambda i, j: lin(color, k[j] * (.85 + .2 * i / seg)), hacia=n)

def al(a, b): return R.uniform(a, b)

def ramillete(p, cx, cz, colores, L, W, ramas=8, por_rama=7, alcance=.33, punta=.8):
    """Masa redonda: ramitas que salen del centro con hojas alternas."""
    for r in range(ramas):
        a = 2 * math.pi * (r + al(-.3, .3)) / ramas; y = al(-.12, .12); fin = alcance * al(.8, 1.1)
        dx, dz = math.cos(a), math.sin(a); p.tubo([(cx, y, cz), (cx + dx * fin, y, cz + dz * fin)], [.007, .003], "#6b5a3e", 4)
        for i in range(por_rama):
            t = (i + .6) / por_rama; lado = 1 if i % 2 else -1; b = a + lado * al(.5, 1.15) * (1 if i < por_rama - 1 else .15)
            l = L * al(.8, 1.15); q = (cx + dx * fin * t, y - al(0, .05), cz + dz * fin * t)
            hoja(p, q, (math.cos(b), al(-.5, .3), math.sin(b)), (al(-.5, .5), -1, al(-.1, .7)), l, W * al(.85, 1.1), R.choice(colores), punta=punta)

def urbano(p):
    for i in range(2):
        for j in range(2): ramillete(p, CX0 + CW * (i + .5), j + .5, ["#6f8f3c", "#5f8234", "#83a04a", "#4f7030", "#94a94e"], .185, .082, 9, 8, .30)

def arbusto(p):
    for i in range(2):
        for j in range(2): ramillete(p, CX0 + CW * (i + .5), j + .5, ["#63853a", "#4f7331", "#7b9a48", "#416329"], .115, .062, 13, 10, .35, .7)

def eucalipto(p):
    for i in range(2):
        for j in range(2):
            cx, cz = CX0 + CW * (i + .5), j + .5
            for r in range(9):
                x = cx + al(-.12, .12); xf = cx + (r - 4) * .082; y = al(-.1, .1); z0, z1 = cz + .42 - abs(r - 4) * .03, cz - al(.0, .16)
                pts = [(x + (xf - x) * t ** .7, y, z0 + (z1 - z0) * t) for t in (0, .33, .66, 1)]; p.tubo(pts, [.006, .005, .004, .002], "#8a6a4e", 4)
                for k in range(9):
                    t = (k + .5) / 9; q = (x + (xf - x) * t ** .7, y - .01, z0 + (z1 - z0) * t)
                    hoja(p, q, (al(-.65, .65), al(-.3, .1), -1), (al(-.7, .7), -1, 0), al(.2, .3), al(.032, .046), R.choice(["#8fa07c", "#7d9270", "#a3af86", "#6f8763"]), .25, .75)

def arupo(p):
    for i in range(2):
        for j in range(2):
            cx, cz = CX0 + CW * (i + .5), j + .5
            ramillete(p, cx, cz, ["#7f9a55", "#6d8a48"], .13, .055, 6, 3, .28)
            for r in range(13):
                a = al(0, 6.283); d = .33 * math.sqrt(al(0, 1)); x0, z0 = cx + d * math.cos(a), cz + d * math.sin(a) + .05
                for k in range(15):
                    x, z, y = x0 + al(-.055, .055), z0 - al(-.05, .13), -.12 - al(0, .1); col = R.choice(["#f2a3c7", "#ec8fba", "#f7bdd6", "#e07aa9", "#fbd3e4"]); g = al(0, 6.28)
                    for m in range(4): hoja(p, (x, y, z), (math.cos(g + m * 1.571), al(-.3, .3), math.sin(g + m * 1.571)), (al(-.3, .3), -1, al(-.3, .3)), al(.036, .052), .015, col, seg=2)

def palmera(p):
    for i in range(2):
        cx = CX0 + CW * (i + .5); p.tubo([(cx, 0, .0), (cx, 0, 1.0), (cx, 0, 1.93)], [.020, .012, .003], "#a3a45c", 4)
        for k in range(60):
            t = (k + .5) / 60; z = .05 + 1.86 * t; L = .47 * min(1, (t * 6 + .25)) * (1 - t ** 3 * .72) * al(.9, 1.05)
            for s in (-1, 1):
                a = math.radians(24 + 34 * t + al(-4, 4)); hoja(p, (cx, -.01, z), (s * math.cos(a), al(-.12, .02), math.sin(a)), (0, -1, al(-.4, .4)), L, .034, R.choice(["#6f8a3c", "#5f7d35", "#7f9945", "#55702f"]), .05, .55, 3)

def cipres(p):
    for i in range(2):
        for j in range(2):
            cx, cz = CX0 + CW * (i + .5), j + .5
            for r in range(26):
                a = math.radians(90 + (r - 12.5) * 6.2 + al(-4, 4)); L = al(.55, .86) * (1 - abs(r - 12.5) * .028); y = al(-.15, .1); b = (cx + (r - 12.5) * .012, cz - .44)
                for k in range(15):
                    t = (k + .5) / 15; q = (b[0] + math.cos(a) * L * t, y, b[1] + math.sin(a) * L * t); s = 1 if k % 2 else -1
                    hoja(p, q, (math.cos(a + s * al(.3, .7)), al(-.3, .1), math.sin(a + s * al(.3, .7))), (al(-.4, .4), -1, 0), al(.09, .15) * (1.15 - .5 * t), .030, R.choice(["#5b7a48", "#4c6b3d", "#6b8a52", "#3f5c35"]), .1, .7, 2)

ESPECIES = {"urbano": urbano, "arbusto": arbusto, "eucalipto": eucalipto, "arupo": arupo, "palmera": palmera, "cipres": cipres}

def corteza(sp):
    """48x512, gris claro repetible en vertical; el color lo pone el vertice."""
    g = np.random.default_rng(3); a = np.zeros((512, 48))
    for ky, kx, am in ((4, 12, .5), (10, 24, .35), (40, 48, .22)) if sp != "eucalipto" else ((3, 5, .6), (6, 16, .25), (60, 40, .08)):
        b = g.random((ky, kx)); b = np.vstack([b, b[:1]]); y = np.linspace(0, ky, 512, endpoint=False); i = y.astype(int); f = (y - i)[:, None]
        c = b[i] * (1 - f) + b[i + 1] * f; x = np.linspace(0, kx - 1.001, 48); m = x.astype(int); h = x - m; a += am * (c[:, m] * (1 - h) + c[:, np.minimum(m + 1, kx - 1)] * h)
    if sp == "palmera":  # anillos de las hojas cortadas
        y = (np.arange(512)[:, None] / 512 * 12 + np.abs(np.linspace(-1, 1, 48)) * .5) % 1; a = a * .4 + .6 * (1 - y)
    a = (a - a.min()) / (a.max() - a.min()); return .55 + .45 * a

for sp in args() or ESPECIES:
    limpiar(); R.seed(7); p = Pieza(); ESPECIES[sp](p)
    p.objeto("hojas", [material("hoja", rug=.8, doble=True)])
    a = render_alfa(OUT / "mobiliario_tex" / f"_r_{sp}.png", 512, 512, (1, 0, 1), 2, 32); a[:, :48, 3] = 0
    a[..., 3] = np.clip(a[..., 3] * 1.15, 0, 1)
    c = dilatar(a); c[:, :48, :3] = corteza(sp)[..., None]; c[:, :48, 3] = 1; c[:, 48:52, 3] = 0
    guardar_png(TEX / f"hojas_{sp}.png", c); (TEX / f"_r_{sp}.png").unlink()
    print(sp, "tris del ramillete", p.tris(), "cobertura", round(float((a[:, 48:, 3] > .5).mean()), 2))
