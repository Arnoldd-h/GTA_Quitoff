"""Modela los personajes y exporta public/assets/modelos/peatones/peaton_N.glb : 0 a 7 peatones, 8 y 9 los del jugador.
Uso: python blender/bl.py blender/scripts/peatones.py 0 1 2 ...
Dos mallas: lod0 (de cerca) y lod1 (de lejos). UVMap apunta a la hoja de peatones_texturas.py; el color de cada cara la tiñe.
Segundo mapa "parte": u = (parte+.5)/8 ; v = .5 fijo, .75 prenda de arriba y .25 prenda de abajo (el juego les cambia el color).
Mira hacia +Y. Cada pieza pertenece a una sola parte: 0 tronco y cabeza, 1 pierna izq., 2 pierna der., 3 brazo izq., 4 brazo der."""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, bmesh
from mathutils import Vector
from vehiculos_base import RAIZ, OUT, limpiar, material_vertices, exportar, objeto, triangulos, lin, curva

DEST = os.path.join(RAIZ, "public", "assets", "modelos", "peatones")


def color(h):
    """Hexadecimal sRGB a lineal."""
    f = lambda v: v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4
    return tuple(f(int(h[i:i + 2], 16) / 255) for i in (0, 2, 4)) + (1,)


CELDAS = dict(zip(("cara_h", "cara_m", "cara_v", "pelo", "camiseta", "chaqueta", "punto", "jean", "pantalon", "manga", "zapato", "zapatilla", "andino", "piel", "rasgos", "lona"), range(16)))
MITAD = "bcbcbc"   # 0.5 en lineal: la textura sale con su propio color


class Cuerpo:
    def __init__(self, fino=True):
        self.fino = fino; self.celda = "lona"; self.tinte = .5; self.no_tinte = ()
        self.bm = bmesh.new()
        self.bm.loops.layers.uv.new("UVMap"); self.bm.loops.layers.uv.new("parte")
        self.bm.loops.layers.float_color.new("Color")

    def cara(self, vs, col, parte, uvs=None):
        f = self.bm.faces.new(vs); f.smooth = True
        L = self.bm.loops.layers; t, uv, c = L.uv["UVMap"], L.uv["parte"], L.float_color["Color"]
        q = CELDAS["piel" if self.tinte != .5 and col in self.no_tinte else self.celda]; cx, cy = q % 4, 3 - q // 4; m = .004
        tin = .5 if col in self.no_tinte else self.tinte
        for i, l in enumerate(f.loops):
            u, v = uvs[i] if uvs else (.5, .5)
            l[t].uv = ((cx + m + (1 - 2 * m) * min(1, max(0, u))) / 4, (cy + m + (1 - 2 * m) * min(1, max(0, v))) / 4)
            l[uv].uv = ((parte + .5) / 8, tin); l[c] = color(col)
        return f

    def loft(self, anillos, n, col, parte, eje="z", e=2, giro=0, tapas=(True, True), filtro=None, corte=60, forma=None, fijo=False, rango=None):
        """anillos: (cx, cy, cz, r1, r2), de abajo arriba (eje z) o de atras adelante (eje y).
        col: hexadecimal, lista por tramo, o funcion (tramo, k). fijo: sin afinar (cajas, alas de sombrero).
        De cerca se afina: el doble de anillos y mas lados. La costura queda detras (o abajo, si va por el eje y)."""
        n0, g0, R = n, giro, 1
        if self.fino and not fijo and len(anillos) > 2:
            R = 2; I = [curva(list(enumerate(q))) for q in zip(*anillos)]; anillos = [tuple(f(i / R) for f in I) for i in range((len(anillos) - 1) * R + 1)]
        if not forma and e == 2:
            if self.fino: n = max(8, round(n * 1.7))
            giro = -math.pi / 2
        V, A = [], []
        for cx, cy, cz, a, b in anillos:
            fila = []
            for k in range(n):
                if forma:
                    fila.append(self.bm.verts.new((cx + a * forma[k][0], cy + b * forma[k][1], cz))); continue
                w = giro + 2 * math.pi * k / n
                p = lambda t: math.copysign(abs(t) ** (2 / e), t)
                u, v = a * p(math.cos(w)), b * p(math.sin(w))
                fila.append(self.bm.verts.new((cx + u, cy + v, cz) if eje == "z" else (cx + u, cy, cz + v)))
            V.append(fila)
        if forma: A = [(math.atan2(q[1], q[0]) / (2 * math.pi) + .25) % 1 for q in forma]; A = [(a, a + (A[(k + 1) % n] - a) % 1) for k, a in enumerate(A)]
        else: A = [((giro / (2 * math.pi) + .25 + k / n) % 1 if giro != -math.pi / 2 else k / n,) * 2 for k in range(n)]; A = [(a, a + 1 / n) for a, _ in A]
        largo = [q[2] if eje == "z" else q[1] for q in anillos]; l0, l1 = rango or (min(largo), max(largo)); T = [(q - l0) / max(1e-6, l1 - l0) for q in largo]
        C = col if callable(col) else (lambda i, k: col[min(i, len(col) - 1)]) if isinstance(col, (list, tuple)) else (lambda i, k: col)
        medio = lambda k: giro + 2 * math.pi * (k + .5) / n
        viejo = lambda k: k if forma else int(((medio(k) - g0) % (2 * math.pi)) / (2 * math.pi) * n0) % n0
        fs, m = [], len(V)
        for i in range(m - 1):
            for k in range(n):
                if filtro and not filtro(i // R, medio(k)): continue
                q = [V[i][k], V[i][(k + 1) % n], V[i + 1][(k + 1) % n], V[i + 1][k]]; a, b = A[k]; t = [(a, T[i]), (b, T[i]), (b, T[i + 1]), (a, T[i + 1])]
                fs.append(self.cara(q if eje == "z" else q[::-1], C(i // R, viejo(k)), parte, t if eje == "z" else t[::-1]))
        if tapas[0]: fs.append(self.cara(V[0][::-1] if eje == "z" else V[0], C(0, 0), parte, [(.5, .1)] * n))
        if tapas[1]: fs.append(self.cara(V[-1] if eje == "z" else V[-1][::-1], C((m - 2) // R, 0), parte, [(.5, .9)] * n))
        self._cortes(fs, corte)
        return anillos

    def _cortes(self, fs, ang):
        self.bm.normal_update()
        for e in {e for f in fs for e in f.edges}:
            e.smooth = len(e.link_faces) == 2 and e.calc_face_angle(0) < math.radians(ang)

    def panel(self, filas, col, parte, hacia=(0, 1, 0), rect=(0, 0, 1, 1)):
        """Trozo de tela o rasgo de la cara: cuadros sueltos que miran hacia 'hacia'."""
        V = [[self.bm.verts.new(p) for p in f] for f in filas]
        fs = []
        for i in range(len(V) - 1):
            for j in range(len(V[0]) - 1):
                q = [V[i][j], V[i + 1][j], V[i + 1][j + 1], V[i][j + 1]]
                n = (q[1].co - q[0].co).cross(q[2].co - q[0].co); a, b = len(V) - 1, len(V[0]) - 1; r = rect
                t = [(r[0] + (r[2] - r[0]) * y / b, r[1] + (r[3] - r[1]) * x / a) for x, y in ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1))]
                fs.append(self.cara(q if n.dot(Vector(hacia)) > 0 else q[::-1], col(i, j) if callable(col) else col, parte, t if n.dot(Vector(hacia)) > 0 else t[::-1]))
        self._cortes(fs, 60)

    def cuna(self, pts, caras, col, parte):
        V = [self.bm.verts.new(p) for p in pts]
        self._cortes([self.cara([V[i] for i in f], col, parte) for f in caras], 40)

    def caja(self, c, t, col, parte, afina=.12):
        x, y, z = c; a, b, h = t[0] / 2, t[1] / 2, t[2] / 2
        self.loft([(x, y, z - h, a, b), (x, y, z + h * .55, a, b), (x, y, z + h, a * (1 - afina * 2), b * (1 - afina * 2))], 8, col, parte, e=4, giro=math.pi / 8, corte=50, fijo=True)


# ---------------------------------------------------------------- formas base
CABEZA = [(1.497, .030, .034, .046), (1.522, .052, .056, .030), (1.562, .066, .078, .014), (1.605, .073, .090, .006),
          (1.650, .076, .096, .001), (1.690, .068, .086, -.004), (1.718, .040, .050, -.006)]
TRONCO = dict(
    h=[(.845, .150, .100, 0), (.92, .168, .120, -.006), (1.02, .152, .108, 0), (1.15, .156, .112, .006), (1.28, .178, .124, .010), (1.375, .186, .112, .002), (1.440, .142, .080, -.006), (1.478, .062, .058, -.008)],
    m=[(.845, .158, .106, -.004), (.92, .180, .127, -.010), (1.03, .136, .098, 0), (1.12, .130, .096, .004), (1.255, .152, .124, .018), (1.368, .162, .100, .004), (1.436, .124, .072, -.006), (1.478, .052, .050, -.008)])
HOMBRO = dict(h=.190, m=.167)
fr = [curva([(z, r[q]) for z, *r in CABEZA]) for q in range(3)]


def cara_y(x, z):
    """y de la superficie de la cara (faceta frontal) en la x y altura dadas."""
    rx, ry, cy = (f(z) for f in fr)
    return cy + ry * math.sqrt(max(0, 1 - (x / rx) ** 2))


def cabeza(C, p):
    piel = p["piel"]; cara = "cara_" + p.get("cara", p["sexo"])
    C.celda = "piel"; C.loft([(0, -.012, 1.435, .060, .058), (0, -.006, 1.480, .049, .051), (0, .002, 1.540, .047, .052)], 8, piel, 0, tapas=(False, False))
    C.celda = cara; m = .96 if p["sexo"] == "m" else 1
    C.loft([(0, cy, z, rx * (m if z < 1.60 else 1), ry) for z, rx, ry, cy in CABEZA], 10, piel, 0, tapas=(True, True), rango=(1.497, 1.718))
    y = lambda x, z, o=.0025: (x, cara_y(x, z) + o, z)
    # nariz: puente, dorso, punta y base
    N = [(1.638, .0065, .0005), (1.622, .0072, .0065), (1.606, .0088, .0125), (1.593, .0125, .0195), (1.585, .0150, .0185), (1.5795, .0135, .004)]; an = p.get("nariz", 1)
    P = [[(x * w * an, cara_y(x * w, z) + (o * (1 - abs(x) ** 1.6) if abs(x) < 1 else -.0015), z) for x in (-1, -.6, 0, .6, 1)] for z, w, o in N]
    C.panel(P, piel, 0, rect=(.462, .64, .538, .37))
    C.celda = "rasgos"
    for s in (1, -1):
        # ojo almendrado: dos filas de puntos, parpado de arriba mas curvo
        t = [-1, -.6, -.2, .2, .6, 1]; ex, ez, w = .0285 * s, 1.6215, .0125
        fila = lambda k, h: [y(ex + q * w, ez + .0012 * q * s * 1 + h * (1 - q * q) ** .7 * k, .0022) for q in t]
        rc = (0, .5, .5, 1) if s < 0 else (.5, .5, 0, 1)
        C.panel([fila(-1, .0044), fila(0, 0), fila(1, .0062)], MITAD, 0, rect=rc)
        C.panel([[y(ex + q * w * 1.08, ez + .0012 * q * s + .0066 * (1 - q * q * .86) ** .7 + d, .0034 - d * .2) for q in t] for d in (-.0008, .0026)], p.get("parpado", "33211a" if p["sexo"] == "m" else piel), 0, rect=(.1, .1, .4, .3))
        b0, b1 = .0135 * s, .0425 * s; B = [b0 + (b1 - b0) * i / 4 for i in range(5)]; al = lambda i: 1.6385 + .0046 * math.sin(math.pi * (.15 + i / 4 * .62)); g = .0052 if p["sexo"] == "h" else .0036
        C.panel([[y(x, al(i), .002) for i, x in enumerate(B)], [y(x, al(i) + g * (1 - .16 * i), .0026) for i, x in enumerate(B)]], p.get("ceja", p["pelo"]), 0, rect=(0, 0, 1, .4))
    X = [-.0225, -.014, -.005, 0, .005, .014, .0225]; up = [0, .0034, .0052, .0042, .0052, .0034, 0]; ab = [0, .0036, .0058, .0062, .0058, .0036, 0]
    C.panel([[y(x, 1.5525 - ab[i], .0014) for i, x in enumerate(X)], [y(x, 1.5525, .0030 if 0 < i < 6 else .001) for i, x in enumerate(X)], [y(x, 1.5525 + up[i], .0012) for i, x in enumerate(X)]], p.get("labios", "8a4a3e"), 0, rect=(.5, .5, 1, 1))
    C.celda = "piel"
    for s in (1, -1):   # orejas
        O = [(-.006, 1.586), (.010, 1.600), (.013, 1.622), (.008, 1.642), (-.008, 1.648), (-.018, 1.630), (-.016, 1.604)]; rx = lambda z: fr[0](z)
        borde = [C.bm.verts.new((s * (rx(z) * .985 + .011), q - .006, z)) for q, z in O]; base = [C.bm.verts.new((s * (rx(z) * .93), q * .7 - .004, z)) for q, z in O]; c = C.bm.verts.new((s * (rx(1.62) + .003), -.006, 1.620)); n = len(O); fs = []
        for k in range(n):
            a = [borde[k], borde[(k + 1) % n], c]; b = [base[k], base[(k + 1) % n], borde[(k + 1) % n], borde[k]]
            fs += [C.cara(q if s < 0 else q[::-1], piel, 0, [(.5, .8)] * len(q)) for q in (a, b)]
        C._cortes(fs, 60)


def pelo(C, p):
    col, est = p["pelo"], p["peinado"]; C.celda = "pelo"
    # casquete con la linea del pelo dibujada: a cada altura empieza a un angulo distinto de la frente y ahi nace pegado a la piel
    g = .014 if est != "corto" else .012; tope = 1.690 if p.get("sombrero") else 1.7385
    ini = curva([(1.528, 128), (1.548, 118), (1.575, 104), (1.592, 88), (1.606, 79), (1.640, 74), (1.660, 62), (1.676, 47), (1.688, 27), (1.697, 0), (1.76, 0)])
    zs = [1.528, 1.545, 1.562, 1.580, 1.596, 1.612, 1.632, 1.650, 1.664, 1.676, 1.687, 1.697, 1.708, 1.720, 1.730, 1.7365, tope] if C.fino else [1.535, 1.58, 1.62, 1.66, 1.697, 1.722, tope]
    zs = [z for z in zs if z <= tope]; m = 26 if C.fino else 12; filas = []
    alto = curva([(1.50, 1), (1.690, 1), (1.708, .90), (1.722, .72), (1.732, .48), (1.7385, .06)])
    for z in zs:
        a0 = math.radians(ini(z)); zc = min(z, 1.690); rx, ry, cy = (q(zc) for q in fr); fila = []
        for k in range(m + 1):
            a = a0 + (2 * math.pi - 2 * a0) * k / m; borde = min(1, min(a - a0, 2 * math.pi - a0 - a) / .22) if a0 > .02 else 1; frente = (1 + math.cos(a)) / 2
            e = g * (.10 + .90 * borde) * (1 + .22 * math.sin(a * 5 + z * 60) * (z > 1.66)) + (.006 * frente if z > 1.70 else 0); t = alto(z)
            fila.append((math.sin(a) * (rx + e) * t, cy + math.cos(a) * (ry + e) * t - .006 * (1 - t), z))
        filas.append(fila)
    V = [[C.bm.verts.new(q) for q in f] for f in filas]; fs = []
    for a in range(len(V) - 1):
        for b in range(m):
            q = [V[a][b], V[a + 1][b], V[a + 1][b + 1], V[a][b + 1]]; t = [(b / m, a / (len(V) - 1)), (b / m, (a + 1) / (len(V) - 1)), ((b + 1) / m, (a + 1) / (len(V) - 1)), ((b + 1) / m, a / (len(V) - 1))]
            n = (q[1].co - q[0].co).cross(q[2].co - q[0].co); f = q[0].co - Vector((0, -.006, 1.60))
            if n.length < 1e-12: continue
            fs.append(C.cara(q if n.dot(f) > 0 else q[::-1], col, 0, t if n.dot(f) > 0 else t[::-1]))
    C._cortes(fs, 75)
    if est == "melena": C.loft([(0, -.075, 1.37, .070, .024), (0, -.072, 1.46, .088, .036), (0, -.050, 1.58, .086, .050)], 7, col, 0)
    if est == "trenza": C.loft([(0, -.128, 1.10, .010, .010), (0, -.132, 1.16, .020, .018), (0, -.112, 1.40, .025, .022), (0, -.085, 1.55, .034, .030)], 5, [p["cinta_pelo"], col, col], 0)
    if est == "cola": C.loft([(0, -.155, 1.40, .008, .008), (0, -.160, 1.50, .024, .020), (0, -.125, 1.635, .020, .018), (0, -.075, 1.655, .022, .020)], 6, [col, col, p["cinta_pelo"]], 0)


def sombrero(C, col, cinta, ala=.150, copa=.092, z=1.668, n=10):
    C.celda = "lona"; n = 20 if C.fino else n
    C.loft([(0, -.006, z - .004, .07, .09), (0, -.004, z - .010, ala, ala * 1.08), (0, -.006, z + .004, copa * .93, copa * 1.12), (0, -.006, z + .026, copa * .92, copa * 1.10), (0, -.006, z + .088, copa * .74, copa * .95)],
           n, [col, col, cinta, col], 0, giro=-math.pi / 2, tapas=(False, True), corte=50, fijo=True)


def gorra(C, col, visera, alto=.075, vuelo=0):
    C.celda = "lona"
    C.loft([(0, -.006, 1.655, .088, .108), (0, -.004, 1.690, .088 + vuelo, .106 + vuelo), (0, -.006, 1.655 + alto + .012, .060 + vuelo, .076 + vuelo)], 10, [visera if vuelo else col, col], 0, giro=math.radians(18), tapas=(False, True), corte=50)
    f = [[(x * .066, .078 + .012 * (1 - x * x), 1.664) for x in (-1, 0, 1)], [(x * .060, .118 + .050 * (1 - x * x), 1.650) for x in (-1, 0, 1)]]
    C.panel(f, visera, 0, (0, 0, 1)); C.panel(f, visera, 0, (0, 0, -1))


def tronco(C, p):
    s = p["sexo"]
    an = [(0, cy, z, rx + p.get("holgura", 0), ry + p.get("holgura", 0)) for z, rx, ry, cy in TRONCO[s]]
    if p.get("faldon"):      # chaqueta o poncho: baja por debajo de la cadera
        z, a, b = p["faldon"]; an[0] = (0, -.004, z, a, b); an[1] = (0, -.006, .93, max(a - .010, an[1][3]), max(b - .010, an[1][4]))
    C.an = an; C.celda = p.get("tela", "camiseta"); C.tinte = .75 if p.get("tine", 1) else .5
    if not p.get("poncho"): C.an = C.loft(an, 10, p["tronco"], 0, giro=math.radians(18), tapas=(True, True), corte=70)
    C.tinte = .5


def sobre(C, x, z, o=.007):
    """Punto apoyado en la faceta real del tronco (decagono con un vertice delante)."""
    A = C.an; z1 = min(max(z, A[0][2]), A[-1][2])
    i = next(i for i in range(len(A) - 1) if z1 <= A[i + 1][2] + 1e-9)
    t = (z1 - A[i][2]) / (A[i + 1][2] - A[i][2])
    _, cy, _, rx, ry = (A[i][q] + (A[i + 1][q] - A[i][q]) * t for q in range(5))
    v = math.sqrt(1 - min(abs(x) / rx, .96) ** 2)
    return (x, cy + ry * v + o, z)


NB = lambda izq, der, z: max(1, min(8, math.ceil((der(z) - izq(z)) / .022))) if abs(der(z) - izq(z)) > .03 else 4


def banda(C, z0, z1, izq, der, col, o=.007, codo=False):
    """Tela pegada al frente del tronco entre dos alturas; izq y der: x segun la altura (curvas)."""
    zz = sorted({z0, z1, *[a[2] for a in C.an if z0 + .01 < a[2] < z1 - .01]})
    filas = []
    for z in zz:
        a, b = izq(z), der(z); k = 10 if codo else NB(izq, der, z0)
        xs = [a + (b - a) * i / k for i in range(k + 1)]
        filas.append([sobre(C, x, z, o) for x in xs])
    C.panel(filas, col, 0)


def pierna(C, p, sg):
    parte, e = (2 if sg > 0 else 1), p.get("pierna", "pantalon")
    x = lambda v: sg * v
    c = p["pernera"]; C.celda = {"anaco": "andino", "corto": "piel"}.get(e, p.get("tela_p", "pantalon")); C.tinte = .25 if p.get("tine", 1) and e != "anaco" else .5; C.no_tinte = (p["piel"], "f0f0ee")
    if e == "anaco":      # cada mitad de la falda se mueve con su pierna
        D = [(1, 0), (.80, .62), (.15, .97), (-1, 1), (-1, -1), (.15, -.97), (.80, -.62)]
        if sg < 0: D = [(-u, v) for u, v in reversed(D)]
        C.loft([(x(.083), -.002, .140, .091, .128), (x(.083), -.002, .175, .091, .129), (x(.083), -.004, .78, .090, .126), (x(.078), -.006, .955, .068, .092)], 7, [c[0], c[1], c[1]], parte, corte=70, forma=D)
        C.celda = "piel"
        C.loft([(x(.090), -.010, .045, .034, .040), (x(.090), -.010, .175, .036, .044)], 5, p["piel"], parte, tapas=(False, False))
    else:
        k = {"pantalon": 1.0, "ancho": 1.10, "corto": .94}[e]
        an = [(x(.092), -.012, .060, .050 * k, .055 * k), (x(.092), -.012, .26, .054 * k, .062 * k), (x(.092), -.008, .47, .058 * k, .064 * k),
              (x(.090), .002, .62, .066 * k, .073 * k), (x(.086), .000, .80, .078, .092), (x(.080), -.004, .955, .074, .096)]
        if e == "corto":
            an[0] = (x(.092), -.012, .060, .033, .038); an[1] = (x(.092), -.020, .28, .047, .056); an[2] = (x(.092), -.004, .47, .047, .052)
        C.loft(an, p.get("lados_pierna", 7), c, parte, giro=math.pi / 2, tapas=(False, True), corte=70)
    z = p["zapato"]; C.tinte = .5; C.no_tinte = (); C.celda = p.get("calzado", "zapato")
    xs = x(.094)
    an = [(-.092, .028, .030, .030), (-.050, .038, .045, .045), (.030, .042, .041, .041), (.105, .045, .027, .027), (.165, .026, .017, .015)]
    C.loft([(xs + sg * max(0, y) * .10, y, cz, rx, rz) for y, rx, cz, rz in an], 6, z, parte, eje="y", corte=60)


def brazo(C, p, sg):
    parte, h = (4 if sg > 0 else 3), HOMBRO[p["sexo"]]
    g = p.get("manga_g", 1.0)
    m = p["manga"]
    x = lambda v: sg * (h + v); C.celda = p.get("tela_m", "manga"); C.no_tinte = (p["piel"],); C.tinte = .75 if p.get("tine", 1) else .5
    if p.get("poncho_brazo"):
        C.loft([(x(.036), .030, .885, .027, .030), (x(.030), .004, 1.00, .034, .036)], 6, m[0], parte, tapas=(True, False))
        C.loft([(x(.030), .004, .965, .064, .100), (x(.028), 0, 1.16, .062, .092), (x(.004), -.002, 1.35, .056, .076), (x(-.045), -.004, 1.455, .022, .034)], 6, p["poncho_brazo"], parte, corte=70)
    else:
        C.loft([(x(.036), .030, .885, .027 * g, .030 * g), (x(.034), .010, 1.02, .037 * g, .040 * g), (x(.028), -.004, 1.15, .042 * g, .045 * g), (x(.012), -.004, 1.29, .044, .052), (x(-.004), -.004, 1.380, .043, .054), (x(-.030), -.005, 1.430, .034, .044), (x(-.066), -.006, 1.452, .012, .026)],
               6, m, parte, tapas=(True, True), corte=70)
    c = p.get("guante", p["piel"]); C.celda = "piel"; C.tinte = .5; C.no_tinte = ()
    C.loft([(x(.034), .050, .735, .010, .024), (x(.036), .046, .800, .015, .036), (x(.037), .040, .850, .016, .036), (x(.036), .031, .905, .019, .022)], 6, c, parte, tapas=(True, False))
    q = lambda a, y, z: (x(a), y, z)
    pts = [q(.030, .070, .868), q(.044, .068, .862), q(.034, .097, .806), q(.036, .060, .835)]
    C.cuna(pts, [(0, 1, 2), (1, 3, 2), (0, 2, 3)] if sg > 0 else [(0, 2, 1), (1, 2, 3), (0, 3, 2)], c, parte)


# ---------------------------------------------------------------- extras
fijo = lambda v: (lambda z: v)

def solapas(C, p):
    C.celda = "camiseta"; w = curva([(1.14, .003), (1.30, .034), (1.435, .050)]); k = curva([(1.15, .002), (1.22, .016), (1.40, .010), (1.435, .013)])
    banda(C, 1.14, 1.435, lambda z: -w(z), w, p["camisa"], .006)
    if p.get("corbata"): banda(C, 1.15, 1.435, lambda z: -k(z), k, p["corbata"], .012)

def cremallera(C, p):
    w = curva([(.90, .006), (1.27, .006), (1.435, .030)])
    banda(C, .90, 1.435, lambda z: -w(z), w, p["camisa"])
    C.loft([(0, -.004, 1.428, .080, .074), (0, -.008, 1.485, .070, .064)], 8, p["cuello"], 0, tapas=(False, False))

def capucha(C, p):
    """Cuello de la camiseta y capucha caida sobre la espalda."""
    C.celda = "camiseta"; C.loft([(0, -.010, 1.440, .072, .068), (0, -.010, 1.470, .062, .062)], 10, p["camisa"], 0, tapas=(False, False))
    C.celda = "manga"; C.tinte = .75
    C.loft([(0, -.030, 1.395, .125, .095), (0, -.034, 1.430, .118, .096), (0, -.040, 1.468, .098, .086), (0, -.040, 1.490, .080, .066), (0, -.034, 1.470, .066, .054)], 12, p["cuello"], 0, tapas=(False, False), filtro=lambda i, w: math.sin(w) < .55)
    C.tinte = .5

def mochila(C, p):
    C.caja((0, -.182, 1.20), (.29, .15, .40), "b8431f", 0); C.caja((0, -.262, 1.11), (.21, .05, .18), "7d2c14", 0)
    for s in (1, -1):
        banda(C, 1.12, 1.440, fijo(min(s * .062, s * .090)), fijo(max(s * .062, s * .090)), "7d2c14")
        C.panel([[(s * x, .075 - .15 * t, 1.449 + .016 * math.sin(math.pi * t) + (.09 - x) * .3) for x in (.062, .090)] for t in (0, .5, 1)], "7d2c14", 0, (0, 0, 1))

def delantal(C, p):
    C.celda = "camiseta"
    w = curva([(.86, .135), (1.04, .132), (1.32, .100)])
    banda(C, .862, 1.32, lambda z: -w(z), w, p["delantal"], .010, codo=True)
    f = [[(x, sobre(C, x, .862, .010)[1] + (.862 - z) * .06, z) for x in (-.135, 0, .135)] for z in (.62, .862)]
    C.panel(f, p["delantal"], 0); C.panel(f, p["delantal"], 0, (0, -1, 0))
    banda(C, 1.13, 1.20, fijo(-.055), fijo(.055), "d9a326", .015)

def cinturon(C, p):
    C.celda = "zapato"
    C.loft([(0, -.006, .945, .184, .136), (0, -.004, .990, .176, .130)], 10, "101012", 0, giro=math.radians(18), tapas=(False, False), rango=(.5, 1.5))
    C.caja((.180, -.02, .885), (.045, .09, .14), "101012", 0)
    banda(C, 1.29, 1.33, fijo(.050), fijo(.085), "d8b23a", .008); banda(C, 1.29, 1.315, fijo(-.095), fijo(-.040), "e8e8e8", .008)

def chal(C, p):
    C.celda = "andino"
    an = [(0, a[1], a[2], a[3] + .013, a[4] + .013) for a in C.an[3:]]
    C.loft([(0, .0, 1.02, .150, .116)] + an[:-1] + [(0, -.012, 1.474, .074, .068)], 10, p["chal"], 0, giro=math.radians(18), tapas=(False, False), filtro=lambda i, w: math.sin(w) < .25)

def poncho(C, p):
    a, b, f = p["poncho"]
    an = [(0, -.004, .82, .205, .175), (0, -.004, .90, .205, .170), (0, 0, 1.20, .205, .150), (0, .002, 1.38, .200, .120), (0, -.006, 1.455, .125, .078), (0, -.008, 1.492, .070, .066)]
    C.celda = "andino"
    C.loft(an, 10, lambda i, k: [f, b if k in (0, 4, 5, 9) else a, b if k in (0, 4, 5, 9) else a, a, f][i], 0, giro=math.radians(18), tapas=(True, False), corte=70)


# piel: tonos variados; tronco: color de cada tramo de abajo arriba
P = [
    dict(sexo="h", piel="b98262", tela="pantalon", calzado="zapato", pelo="1c1512", peinado="corto", tronco=["2b3140"] * 7, faldon=(.79, .190, .138), holgura=.008, camisa="e9ecef", corbata="7a1f2b", manga=["2b3140"] * 5, manga_g=1.12, pernera=["2b3140"] * 5, zapato="17120f", extras=[solapas]),
    dict(sexo="m", piel="d3a07e", tela="punto", tela_p="jean", pelo="3a2318", peinado="melena", labios="a63d40", tronco=["8c2f39"] * 7, faldon=(.82, .194, .140), holgura=.006, camisa="efe6da", cuello="74252e", manga=["8c2f39"] * 5, manga_g=1.10, pernera=["26364f"] * 5, zapato="3b2a20", extras=[cremallera]),
    dict(sexo="h", piel="a06d4c", tela="camiseta", tela_p="jean", calzado="zapatilla", nariz=1.08, pelo="120e0c", peinado="corto", tronco=["3d6b57"] * 7, holgura=.010, faldon=(.84, .190, .138), camisa="31594a", cuello="31594a", manga=["31594a"] + ["3d6b57"] * 4, manga_g=1.15, pernera=["41587c"] * 5, zapato=lambda i, k: "e9e9e6" if i else "c23b2e", lados_pierna=6, extras=[mochila]),
    dict(sexo="m", piel="9a6343", tine=0, nariz=1.08, pelo="0f0c0b", peinado="trenza", cinta_pelo="b3263a", labios="8f3f3a", sombrero=True, faldon=(.855, .190, .142), tronco=lambda i, k: ["1b1f33", "b3263a", "f3efe6", "f3efe6", "f3efe6", ("c8323f", "2f7d4a", "d6569a", "e2a72e", "3b62b5")[k % 5], "d9a62a"][i], manga=[lambda: 0, 0], manga_g=1.25, pierna="anaco", pernera=["b3263a", "1b1f33"], zapato="1d1d24", chal="1f2f63", extras=[chal, lambda C, p: sombrero(C, "2c3a2e", "11150f", .128, .090, n=8)]),
    dict(sexo="h", piel="8a5a3c", tine=0, nariz=1.12, pelo="191310", peinado="corto", sombrero=True, tronco=["d8d2c2"] * 7, holgura=.006, faldon=(.86, .186, .134), manga=["8a5a3c", "8a5a3c", "d8d2c2", "d8d2c2", "d8d2c2"], pernera=["4a4038"] * 5, pierna="ancho", zapato="2a211b", delantal="2c5f8f", extras=[delantal, lambda C, p: gorra(C, "c4492c", "8f2f1b")]),
    dict(sexo="h", piel="94603f", tine=0, cara="v", nariz=1.12, pelo="5b5854", ceja="4a4744", peinado="corto", sombrero=True, tronco=["2a2523"] * 7, manga=["e6e0d2"], poncho_brazo=["6f1620", "a3202c", "a3202c"], poncho=("a3202c", "7d1822", "2b2f55"), pernera=["ddd6c6"] * 5, pierna="ancho", zapato="2d231c", extras=[poncho, lambda C, p: sombrero(C, "4b3626", "1d1510", .165, .092)]),
    dict(sexo="h", piel="ad7753", tine=0, tela="chaqueta", pelo="14100e", peinado="corto", sombrero=True, tronco=["23281f", "4b5133", "16181a", "16181a", "16181a", "4b5133", "4b5133"], holgura=.010, manga=["4b5133"] * 6, manga_g=1.10, pernera=["23281f"] * 5, zapato="0f0f10", extras=[cinturon, lambda C, p: gorra(C, "4b5133", "101210", .080, .012)]),
    dict(sexo="m", piel="70452e", calzado="zapatilla", pelo="0e0b0a", peinado="cola", cinta_pelo="e8447a", labios="6d2f2c", tronco=["16181d", "16181d", "70452e", "e8447a", "e8447a", "e8447a", "70452e"], manga=["70452e"] * 5, pierna="corto", pernera=["f0f0ee", "70452e", "70452e", "16181d", "16181d"], zapato=lambda i, k: "c9f03a" if i else "f0f0ee", extras=[]),
    dict(sexo="h", piel="b07a57", pelo="1a1210", peinado="corto", tela="chaqueta", tela_p="jean", calzado="zapatilla", tronco=["2f5d62"] * 7, faldon=(.835, .180, .130), holgura=.008, camisa="e8e4da", cuello="274e53", manga=["2f5d62"] * 5, manga_g=1.10, pernera=["3a4a63"] * 5, zapato="7a2e24", extras=[capucha]),
    dict(sexo="m", piel="c08a66", pelo="24150f", peinado="cola", cinta_pelo="c8553d", labios="9c4a42", tela="chaqueta", tela_p="jean", calzado="zapatilla", tronco=["b5483a"] * 7, faldon=(.86, .184, .132), holgura=.005, camisa="f0ebe2", cuello="963a2f", manga=["b5483a"] * 5, manga_g=1.08, pernera=["2e3a52"] * 5, zapato="e6e2d8", extras=[capucha]),
]
P[3]["manga"] = ["c8323f", "f3efe6", "f3efe6", "f3efe6", "f3efe6"]


def malla(n, fino):
    p, C = P[n], Cuerpo(fino)
    cabeza(C, p); pelo(C, p); tronco(C, p)
    for sg in (-1, 1): pierna(C, p, sg); brazo(C, p, sg)
    for f in p["extras"]: C.celda = "lona"; f(C, p)
    me = bpy.data.meshes.new("lod0" if fino else "lod1"); C.bm.to_mesh(me); C.bm.free()
    me.color_attributes.active_color = me.color_attributes["Color"]
    return me


def hacer(n):
    limpiar(); mat = material_vertices("peaton", .75); t = []
    for fino in (True, False):
        me = malla(n, fino); me.materials.append(mat); objeto(me.name, me); t.append(triangulos(me))
    exportar(os.path.join(DEST, f"peaton_{n}.glb"), os.path.join(OUT, f"peaton_{n}.blend"))
    print(f"peaton_{n}", *t)


if __name__ == "__main__":
    for a in sys.argv[sys.argv.index("--") + 1:]: hacer(int(a))
