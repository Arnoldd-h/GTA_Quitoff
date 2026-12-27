"""Modela el perro callejero y exporta public/assets/modelos/animales/perro.glb (el .blend, en blender/out/perro.blend).
Uso: python blender/bl.py blender/scripts/perros.py
Mira hacia +Y y mide 0,70 m a la cabeza. Una sola malla: el mapa "parte" lleva u = (parte+.5)/8 : 0 tronco, 1 y 2 patas delanteras, 3 y 4 traseras, 5 cola, 6 cuello y cabeza.
El color del vertice no es un color: r = mancha (lomo, orejas, antifaz), g = zona que puede ser blanca (pecho, vientre, patas, hocico), b = nariz y ojos. El juego lo pinta en mundo/canes.js"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, bmesh
from vehiculos_base import RAIZ, OUT, limpiar, material_vertices, exportar, objeto, triangulos, curva

bm = None
paso = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, (x - a) / (b - a))))


def zona(x, y, z, parte):
    """Reparto del pelaje segun el sitio del cuerpo."""
    r = g = 0
    if parte == 0: r = paso(.455, .505, z) * paso(-.36, -.30, y) * paso(.27, .16, y); g = max(paso(.345, .30, z), paso(.20, .29, y) * paso(.47, .40, z))
    elif parte in (1, 2): g = paso(.20, .12, z)
    elif parte in (3, 4): g = paso(.15, .09, z)
    elif parte == 5: r = paso(-.36, -.42, y) * paso(.66, .60, z); g = paso(.60, .65, z)
    else: r = max(paso(.665, .69, z), paso(.028, .045, abs(x)) * paso(.41, .45, y) * paso(.51, .47, y) * paso(.625, .645, z)); g = max(paso(.49, .53, y), paso(.55, .50, z) * paso(.28, .34, y))
    return r, g


def loft(anillos, n, parte, oscuro=0, fino=2, tapas=(True, True)):
    """anillos: (x, y, z, ancho, alto, inclinacion). Con inclinacion 0 el anillo es horizontal (patas); con 90, vertical (tronco); entre 90 y 180, para piezas que suben hacia delante (cuello)."""
    if fino > 1: I = [curva(list(enumerate(q))) for q in zip(*anillos)]; anillos = [tuple(f(i / fino) for f in I) for i in range((len(anillos) - 1) * fino + 1)]
    V = []
    for x, y, z, a, b, inc in anillos:
        c, s = math.cos(math.radians(inc)), math.sin(math.radians(inc)); V.append([bm.verts.new((x + a * math.cos(w), y + b * math.sin(w) * c, z + b * math.sin(w) * s)) for w in (2 * math.pi * k / n for k in range(n))])
    fs = [bm.faces.new((A[k], A[(k + 1) % n], B[(k + 1) % n], B[k])) for A, B in zip(V, V[1:]) for k in range(n)]
    if tapas[0]: fs.append(bm.faces.new(V[0][::-1]))
    if tapas[1]: fs.append(bm.faces.new(V[-1]))
    L = bm.loops.layers
    for f in fs:
        f.smooth = True
        for l in f.loops: r, g = zona(*l.vert.co, parte); l[L.uv["UVMap"]].uv = (.5, .5); l[L.uv["parte"]].uv = ((parte + .5) / 8, .5); l[L.float_color["Color"]] = (r, g, oscuro, 1)
    return fs


def bola(x, y, z, r, parte, oscuro): loft([(x, y, z - r, r * .15, r * .15, 0), (x, y, z - r * .5, r * .87, r * .87, 0), (x, y, z + r * .5, r * .87, r * .87, 0), (x, y, z + r, r * .15, r * .15, 0)], 7, parte, oscuro, 1)


limpiar(); bm = bmesh.new(); bm.loops.layers.uv.new("UVMap"); bm.loops.layers.uv.new("parte"); bm.loops.layers.float_color.new("Color")
loft([(0, -.345, .44, .02, .03, 90), (0, -.31, .425, .072, .085, 90), (0, -.20, .425, .092, .108, 90), (0, -.04, .425, .092, .112, 90), (0, .10, .408, .104, .142, 90), (0, .20, .412, .098, .140, 90), (0, .275, .445, .064, .098, 90), (0, .315, .465, .02, .04, 90)], 14, 0)
loft([(0, .165, .435, .074, .105, 122), (0, .245, .505, .064, .086, 130), (0, .315, .575, .056, .070, 130), (0, .365, .628, .050, .058, 118)], 12, 6)
loft([(0, .322, .628, .022, .026, 90), (0, .35, .635, .056, .056, 90), (0, .40, .645, .070, .066, 90), (0, .445, .643, .062, .060, 90), (0, .485, .622, .043, .046, 90), (0, .53, .609, .034, .034, 90), (0, .572, .608, .029, .027, 90), (0, .592, .610, .014, .014, 90)], 12, 6)
bola(0, .594, .622, .0135, 6, 1)
for s in (-1, 1):
    bola(s * .040, .470, .660, .0105, 6, 1)
    loft([(s * .046, .388, .676, .030, .016, 8), (s * .060, .386, .722, .025, .012, 4), (s * .074, .398, .748, .017, .009, 30), (s * .084, .424, .742, .006, .005, 80)], 8, 6)
    loft([(s * .066, .195, .47, .034, .055, 0), (s * .074, .195, .40, .040, .056, 0), (s * .074, .200, .31, .030, .036, 0), (s * .073, .205, .22, .0215, .025, 0), (s * .072, .200, .12, .0185, .020, 0), (s * .072, .204, .05, .0195, .022, 0), (s * .072, .216, .024, .025, .036, 0), (s * .072, .218, .0, .023, .034, 0)], 9, 1 if s < 0 else 2)
    loft([(s * .055, -.235, .50, .030, .060, 0), (s * .072, -.225, .42, .046, .088, 0), (s * .078, -.212, .33, .040, .066, 0), (s * .077, -.222, .25, .027, .038, 0), (s * .074, -.268, .18, .0205, .025, 0), (s * .073, -.298, .13, .0185, .022, 0), (s * .073, -.285, .06, .0185, .020, 0), (s * .073, -.268, .024, .025, .037, 0), (s * .073, -.265, .0, .023, .035, 0)], 9, 3 if s < 0 else 4)
loft([(0, -.31, .455, .030, .030, 85), (0, -.37, .478, .025, .025, 62), (0, -.43, .525, .024, .026, 42), (0, -.468, .588, .021, .024, 22), (0, -.482, .645, .014, .016, 8), (0, -.483, .685, .003, .003, 0)], 8, 5)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new("perro"); bm.to_mesh(me); bm.free(); me.color_attributes.active_color = me.color_attributes["Color"]; me.materials.append(material_vertices("perro", .9)); objeto("perro", me)
exportar(os.path.join(RAIZ, "public", "assets", "modelos", "animales", "perro.glb"), os.path.join(OUT, "perro.blend")); print("perro", triangulos(me), "triangulos", [round(max(v.co[i] for v in me.vertices), 3) for i in range(3)])
