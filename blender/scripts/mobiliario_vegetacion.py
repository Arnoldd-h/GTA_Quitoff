"""Vegetacion con tarjetas de hojas e impostores lejanos: python blender/bl.py blender/scripts/mobiliario_vegetacion.py [tipo...]
UV1 'viento': u = 0 en la base y 1 en las puntas; v = fase al azar por tarjeta (para que no se muevan todas a la vez).
Las tarjetas estan orientadas hacia fuera de la copa y sus normales salen del centro: luz suave."""
import sys, pathlib; sys.path.insert(0, str(pathlib.Path(__file__).parent))
from mobiliario_base import *
R = random.Random()
CX0, CW = .1875 / 2, .90625 / 2      # columnas de ramilletes del atlas en UV
BL = (.03, .5)
al = lambda a, b: R.uniform(a, b)
def suave01(x): x = max(0, min(1, x)); return x * x * (3 - 2 * x)

class Planta(Pieza):
    def __init__(s, alto, z0, centro, radio, claro="#ffffff", oscuro="#5d6a58", base_viento=None):
        super().__init__(BL, lambda p: (suave01((p.z - .1) / alto) * .45, 0), .35)
        s.alto, s.z0, s.C, s.Rc, s.claro, s.oscuro = alto, z0, Vector(centro), Vector(radio), lin(claro), lin(oscuro)

    def tronco(s, pts, r, color, n=7, tile=.45):
        """Tubo con corteza: u va y viene por la franja del atlas y v se repite en vertical."""
        lado = lambda j: (.012 + .068 * abs((j / n * 2 + .5) % 2 - 1), 0); L = [0]
        for a, b in zip(pts, pts[1:]): L.append(L[-1] + (Vector(b) - Vector(a)).length)
        s.tubo(pts, r, color, n, (False, False), uv=lambda i, j: (lado(j)[0], L[i] * tile))

    def tinte(s, q, k=1.0):
        """Oscuro dentro y abajo, claro fuera y arriba."""
        d = q - s.C; e = math.sqrt(sum((d[i] / s.Rc[i]) ** 2 for i in range(3))); h = (d.z / s.Rc.z + 1) / 2
        t = suave01((e - .25) / .75) * .62 + .38 * max(0, min(1, h)); return tuple((o + (c - o) * t) * k for o, c in zip(s.oscuro, s.claro))

    def tarjeta(s, q, N, w, h, giro, cc, k=1.0, celda=None, arriba=None, viento=None):
        """Plano de hojas en q con normal N. cc: centro del cumulo, para las normales suaves."""
        N = N.normalized(); a = arriba or Vector((0, 0, 1)); l = a.cross(N); l = l.normalized() if l.length > .05 else Vector((1, 0, 0)); u = N.cross(l)
        c, sn = math.cos(giro), math.sin(giro); l, u = l * c + u * sn, u * c - l * sn; i, j = celda or (R.randrange(2), R.randrange(2)); f = al(0, 1)
        P = [q + l * (x * w / 2) + u * (y * h / 2) for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; e = .012
        uv = [(CX0 + CW * (i + (e if x < 0 else 1 - e)), .5 * (j + (e if y < 0 else 1 - e))) for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
        nor = [((v - cc).normalized() * .6 + (v - s.C).normalized() * .6 + Vector((0, 0, .25))).normalized() for v in P]
        vi = [(min(1, max(0, v.z) / min(1.5, .35 * s.alto)) * min(1, .35 * v.z / s.alto + .65 * suave01((v - Vector((s.C.x, s.C.y, min(v.z, s.C.z)))).length / max(s.Rc))), f) for v in P] if viento is None else [(viento(v), f) for v in P]
        s.cara(P, [s.tinte(v, k) for v in P], uv, 0, N if sum(nor, Vector()).dot(N) >= 0 else -N, vi, nor)

    def cumulo(s, c, r, n, tam, dispersion=.55, giro=3.14, achatado=.8, hondo=.55):
        """n tarjetas repartidas por la superficie de un elipsoide."""
        c = Vector(c); g = al(0, 6)
        for i in range(n):
            z = 1 - 2 * (i + .5) / n; a = g + i * 2.39996; m = math.sqrt(1 - z * z); d = Vector((m * math.cos(a), m * math.sin(a), z * achatado))
            q = c + d * r * al(hondo, 1); N = d.normalized() + Vector((al(-1, 1), al(-1, 1), al(-1, 1))) * dispersion
            if N.dot(d) <= .1: N = d
            t = tam * al(.85, 1.15); s.tarjeta(q, N, t, t, al(-giro, giro), c, al(.86, 1.1))

def arbol_urbano():
    s = Planta(7.0, 0, (0, 0, 4.75), (2.75, 2.75, 2.35), "#ffffff", "#5b6b50"); cu = [((.0, .1, 6.0), 1.35, 34)]
    for i in range(5): a = i * 1.2566 + .4; cu.append(((1.45 * math.cos(a), 1.45 * math.sin(a), 4.45 + .45 * (i % 2)), 1.35, 34))
    s.tronco([(0, 0, -.1), (.02, 0, .25), (.06, .03, 1.4), (0, .08, 2.7), (-.02, .05, 4.6)], [.24, .16, .125, .11, .05], "#8d7a66")
    for (x, y, z), r, n in cu[1:]: s.tronco([(0, .06, 2.3), (x * .45, y * .45, 3.35), (x * .95, y * .95, z)], [.085, .06, .02], "#85735f", 4)
    for c, r, n in cu: s.cumulo(c, r, n, 1.42)
    return s, "urbano", dict(radio=.28, rompible=False)

def eucalipto():
    s = Planta(18.0, 0, (0, 0, 12.2), (3.0, 3.0, 6.2), "#ffffff", "#74836f"); cr = "#d8cbb8"
    s.tronco([(0, 0, -.1), (.02, 0, .4), (.10, .05, 4), (.05, .15, 8), (-.10, .10, 12.5), (0, 0, 16.6)], [.36, .27, .22, .17, .10, .03], cr, 8, .16)
    cu = [((.0, .1, 16.9), .95, 16), ((.5, .3, 15.7), 1.25, 20), ((-.8, .3, 15.0), 1.2, 20), ((.3, -.9, 14.2), 1.3, 22), ((1.3, .7, 13.4), 1.35, 24), ((-1.4, -.5, 13.2), 1.35, 24), ((-.4, 1.4, 12.4), 1.35, 24),
          ((1.4, -1.0, 11.9), 1.4, 24), ((-1.6, .9, 10.9), 1.3, 22), ((-.7, -1.6, 10.8), 1.35, 22), ((1.8, .9, 10.2), 1.25, 20), ((.6, -1.7, 8.9), 1.1, 16), ((-1.3, -.2, 8.6), 1.05, 14)]
    for (x, y, z), r, n in cu[1:]: b = z - 2.6; s.tronco([(0, .1, b), (x * .5, y * .5, z - 1.0), (x, y, z + .3)], [.075, .05, .02], cr, 4, .2)
    for c, r, n in cu: s.cumulo(c, r, n, 1.7, .85, .75, 1.05, .25)
    return s, "eucalipto", dict(radio=.38, rompible=False)

def arupo():
    s = Planta(4.6, 0, (0, 0, 3.15), (2.0, 2.0, 1.5), "#ffffff", "#b58496"); cr = "#a3968a"; cu = [((.05, 0, 3.95), .95, 30)]
    for i in range(6): a = i * 1.0472 + .2; cu.append(((1.12 * math.cos(a), 1.12 * math.sin(a), 2.85 + .4 * (i % 2)), .92, 30))
    s.tronco([(0, 0, -.1), (0, .02, .3), (.05, 0, .95)], [.17, .12, .10], cr)
    for k, ((x, y, z), r, n) in enumerate(cu): s.tronco([(.05, 0, .85), (x * .5 + .02, y * .5, z * .55 + .15), (x * .95, y * .95, z)], [.065, .045, .015], cr, 4)
    for c, r, n in cu: s.cumulo(c, r, n, 1.12, .6, 3.14, .85, .45)
    return s, "arupo", dict(radio=.2, rompible=False)

def palmera():
    """Palma de unos 9 m: tronco anillado, corona de hojas curvas en forma de V."""
    s = Planta(9.0, 0, (0, 0, 7.4), (3.1, 3.1, 2.2), "#ffffff", "#6d7050"); zt = 7.1
    s.tronco([(0, 0, -.1), (0, 0, .5), (.03, 0, 2.5), (.02, .03, 5), (0, 0, 6.5), (0, 0, 7.15)], [.40, .31, .27, .26, .30, .20], "#a08c72", 9, .55)
    s.torno([(.24, 6.3), (.40, 6.75), (.30, 7.2), (0, 7.35)], ["#8a6a42", "#a3824f", "#7f8a45", "#6d7f38"], 8)
    anillos = [(9, 72, 2.6, .85), (11, 44, 3.2, 1.15), (11, 14, 3.3, 1.35), (9, -14, 3.0, 1.2)]        # hojas, angulo de salida, largo, caida
    for m, (n, el, L, cae) in enumerate(anillos):
        for i in range(n):
            a = 2 * math.pi * (i + .5 * (m % 2)) / n + al(-.12, .12); e = math.radians(el + al(-7, 7)); l = L * al(.92, 1.05); r = Vector((math.cos(a), math.sin(a), 0)); t = Vector((-math.sin(a), math.cos(a), 0)); seg = 3; eje = [Vector((0, 0, zt)) + r * .12]; di = []
            for k in range(seg): g = e - cae * (k + .3) / seg; d = r * math.cos(g) + Vector((0, 0, math.sin(g))); di.append(d); eje.append(eje[-1] + d * l / seg)
            di.append(di[-1]); cel = R.randrange(2); f = al(0, 1); vivo = al(.88, 1.08) * (.80 if m == 3 else 1); u0 = CX0 + CW * cel
            for lado in (-1, 1):
                filas, uvs, vi, no, co = [], [], [], [], []
                for k in range(seg + 1):
                    up = di[k].cross(t).normalized(); up = up if up.z > 0 or m == 0 else -up; w = .52
                    for q in (0, 1): v = eje[k] + t * lado * w * q + up * .17 * q; filas.append(v); uvs.append((u0 + CW * (.5 + lado * .485 * q), .004 + .99 * k / seg)); vi.append((min(1, .4 + .6 * (k / seg) ** 1.5), f)); no.append((up + t * lado * -.25 + r * .35 + Vector((0, 0, .3))).normalized()); co.append(s.tinte(v, vivo))
                for k in range(seg): idx = [2 * k, 2 * k + 1, 2 * k + 3, 2 * k + 2]; s.cara([filas[x] for x in idx], [co[x] for x in idx], [uvs[x] for x in idx], 0, no[2 * k], [vi[x] for x in idx], [no[x] for x in idx])
    return s, "palmera", dict(radio=.38, rompible=False)

def cipres():
    s = Planta(9.0, 0, (0, 0, 4.7), (1.25, 1.25, 4.6), "#ffffff", "#62705c"); s.tronco([(0, 0, -.1), (0, 0, .4), (0, 0, 1.6)], [.21, .16, .13], "#7d6753")
    perfil = lambda z: 1.05 * min(1, (z - .35) / 1.3) ** .6 * max(0, 1 - ((z - .5) / 8.7) ** 1.7)      # radio segun la altura
    zs = [.75, 2.0, 4.2, 6.4, 8.2]; s.torno([(perfil(z) * .72 + .02, z) for z in zs], [lin("#24331f", .9)] * 5, 7, uv2=lambda p: (suave01(p.z / 9) * .5, 0)); n = 330
    for i in range(n):
        z = .75 + 7.85 * (i / n) ** 1.05; a = i * 2.39996; r = perfil(z); d = Vector((math.cos(a), math.sin(a), 0)); q = d * r * al(.80, 1.02) + Vector((0, 0, z)); t = (.62 + .55 * r) * al(.9, 1.15)
        s.tarjeta(q, d + Vector((al(-.35, .35), al(-.35, .35), al(.0, .35))), t, t * 1.35, al(-.22, .22), Vector((0, 0, z - .4)), al(.82, 1.12))
    return s, "cipres", dict(radio=.24, rompible=False)

def arbusto():
    s = Planta(1.25, 0, (0, 0, .55), (.85, .85, .7), "#ffffff", "#566a4c")
    for c, r, n in (((0, 0, .62), .52, 32), ((.42, .12, .36), .40, 22), ((-.36, .25, .38), .42, 22), ((-.05, -.42, .33), .40, 22), ((.12, .44, .34), .38, 18), ((-.42, -.18, .30), .36, 16)): s.cumulo(c, r, n, .62, .55, 3.14, .9, .6)
    s.torno([(.42, 0), (.46, .35), (.28, .70), (0, .78)], [lin("#34482a")] * 4, 7, uv2=(.1, 0)); return s, "arbusto", dict(radio=.5, rompible=True)

def seto():
    """Tramo de 2 m en X, recortado; las tarjetas no pasan de los extremos para poder encadenarlo."""
    s = Planta(1.05, 0, (0, 0, .5), (1.5, .55, .65), "#ffffff", "#5c7050"); g = lin("#2c3f20"); s.caja((0, 0, .44), (1.88, .44, .88), g, sin="-z", uv2=(.05, 0))
    def pared(o, dx, dz, nor, nx, nz):
        for i in range(nx):
            for j in range(nz):
                q = Vector(o) + Vector(dx) * ((i + .5) / nx) + Vector(dz) * ((j + .5) / nz) + Vector(nor) * al(0, .04); N = Vector(nor) + Vector((al(-.3, .3), al(-.3, .3), al(-.1, .4))); s.tarjeta(q, N, .46, .46, al(-3, 3), Vector((q.x, 0, .45)), al(.85, 1.1), viento=lambda v: max(0, min(1, v.z / 1.15)))
    for y in (-1, 1): pared((-.95, y * .25, .06), (1.9, 0, 0), (0, 0, .88), (0, y, 0), 8, 4)
    pared((-.95, -.22, .92), (1.9, 0, 0), (0, .44, 0), (0, 0, 1), 9, 3)
    for x in (-1, 1): pared((x * .96, -.22, .05), (0, .44, 0), (0, 0, .86), (x, 0, 0), 3, 4)
    for v in s.v: v.x = max(-1.0, min(1.0, v.x))
    return s, "arbusto", dict(radio=.3, rompible=True, caja=(-1.0, -.32, 1.0, .32))

def agave():
    """Penco: hojas gruesas en roseta, solo color por vertice."""
    s = Planta(1.2, 0, (0, 0, .4), (1, 1, .8), "#ffffff", "#8a8f80"); n = 24; s.torno([(.16, 0), (.13, .14), (0, .2)], ["#6c6a50"] * 3, 7, uv2=(0, 0))
    for i in range(n):
        t = i / (n - 1); a = i * 2.39996; e = math.radians(12 + 70 * t); L = (1.08 - .25 * t) * al(.92, 1.06); r = Vector((math.cos(a), math.sin(a), 0)); l = Vector((-math.sin(a), math.cos(a), 0)); c = Vector((0, 0, .06 + .12 * t)) + r * .05; filas, cols = [], []
        for k, (w, g) in enumerate(((.075, 0), (.10, .10), (.085, .02), (.045, -.10), (.004, -.16))):
            q = k / 4; d = e + g * .9; up = (Vector((0, 0, 1)) * math.cos(d) - r * math.sin(d)); filas.append([c + l * w + up * w * .45, c - up * .025 * (1 - q), c - l * w + up * w * .45]); v = al(.95, 1.05); cc = "#7f9a88" if k < 4 else "#4b3324"
            cols.append([lin("#b9bd86" if k < 4 else cc, v), lin(cc, v * (.6 + .4 * q)), lin("#b9bd86" if k < 4 else cc, v)]); c = c + (r * math.cos(d) + Vector((0, 0, 1)) * math.sin(d)) * L / 4
        vi = lambda p: (min(1, Vector((p.x, p.y, 0)).length * .5 + p.z * .4), 0); N = Vector((0, 0, 1)) - r * .2
        s.rejilla(filas, lambda i, j: cols[i][j], uv2=vi, hacia=N); k0 = len(s.f); s.rejilla(filas, lambda i, j: tuple(x * .72 for x in cols[i][j]), uv2=vi, hacia=-N)
    return s, None, dict(radio=.45, rompible=True)

def impostor(ob, n, alto):
    """Dos planos cruzados con el render del propio arbol en 256x512. Caras dobles, para no depender de invertir normales."""
    bpy.context.view_layer.update(); q = [Vector(c) for c in ob.bound_box]; W = 2 * max(max(abs(v.x), abs(v.y)) for v in q) * 1.02; H = max(v.z for v in q) * 1.01
    h = 768; w = max(64, round(h * W / H)); w, h = (w, h) if w <= 900 else (900, round(900 * H / W))
    a = render_alfa(TEX / f"_i_{n}.png", w, h, (0, 0, H / 2), max(W, H), 16); (TEX / f"_i_{n}.png").unlink(); a[..., :3] *= a[..., 3:]
    def reducir(m, k, eje):
        c = np.concatenate([np.zeros_like(np.take(m, [0], eje)), np.cumsum(m, eje, dtype=np.float64)], eje); x = np.linspace(0, m.shape[eje], k + 1); i = x.astype(int); f = x - i
        f = f.reshape([-1 if e == eje else 1 for e in range(3)]); v = np.take(c, i, eje) * (1 - f) + np.take(c, np.minimum(i + 1, m.shape[eje]), eje) * f; return np.diff(v, axis=eje) * k / m.shape[eje]
    a = reducir(reducir(a, 512, 0), 256, 1); a[..., :3] /= np.maximum(a[..., 3:], 1e-4); a[..., 3] = np.clip(a[..., 3] * 1.25, 0, 1); guardar_png(TEX / f"lejos_{n}.png", dilatar(a))
    p = Pieza()
    for rz in (0, 90):
        with p.en(rz=rz):
            pts = [(-W / 2, 0, 0), (W / 2, 0, 0), (W / 2, 0, H), (-W / 2, 0, H)]; uv = [(0, 0), (1, 0), (1, 1), (0, 1)]; viento = [(0, 0), (0, 0), (1, 0), (1, 0)]
            for s in (-1, 1): p.cara(pts, "#ffffff", uv, 0, (0, s, 0), viento, [(p.M.to_3x3() @ Vector((x * .9 / W * 2, s * .8, z))).normalized() for x, z in ((-.5, .15), (.5, .15), (.5, .9), (-.5, .9))])
    im = p.objeto(f"{n}_lejos", [material("vegetacion_lejos", TEX / f"lejos_{n}.png", rug=1, alfa="MASK")], "viento"); exportar(im, f"{n}_lejos"); bpy.data.objects.remove(im); return p.tris()

HACER = {k: v for k, v in globals().items() if k in ("arbol_urbano", "eucalipto", "palmera", "cipres", "arupo", "arbusto", "seto", "agave")}
ARBOLES = ("arbol_urbano", "eucalipto", "palmera", "cipres", "arupo")
if __name__ == "__main__":
    for n in args() or HACER:
        limpiar(); R.seed(11); s, atlas, d = HACER[n]()
        ob = s.objeto(n, [material("vegetacion", TEX / f"hojas_{atlas}.png" if atlas else None, rug=.9, alfa="MASK" if atlas else None, doble=bool(atlas), repetir=True)], "viento")
        exportar(ob, n); alto = max(v.z for v in s.v); ficha(n, alto, tris=s.tris(), **d); print(n, s.tris(), "alto", round(alto, 2), end=" ")
        bpy.ops.wm.save_as_mainfile(filepath=str(OUT / f"mob_{n}.blend"), compress=True)
        print("lejos", impostor(ob, n, alto) if n in ARBOLES else "-")
