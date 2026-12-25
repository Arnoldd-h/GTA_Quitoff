"""Funciones comunes para modelar la flota: superficies, piezas, materiales, exportacion.
Ejes de Blender: +Y = delante, +X = derecha, Z = arriba. Metros."""
import bpy, bmesh, math, os
from bisect import bisect_left
from mathutils import Vector, Matrix

RAIZ = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
OUT = os.path.join(RAIZ, "blender", "out")
TEX = os.path.join(OUT, "tex_vehiculos")

# ---------------------------------------------------------------- materiales
# nombre: (color, metalico, rugosidad, extra)
MATERIALES = {
    "pintura": ((1, 1, 1), .15, .30, {"barniz": 1}),
    "pintura_fija": ((1, 1, 1), .10, .30, {"barniz": 1}),
    "franja": ((1, 1, 1), .10, .30, {"barniz": 1}),
    "vidrio": ((.012, .018, .020), 0, .04, {"alfa": .55}),
    "luz_delantera": ((.86, .90, .94), .1, .10, {"emision": ((1, .95, .85), .12)}),
    "luz_trasera": ((.50, .008, .008), .1, .18, {"emision": ((1, .03, .02), .10)}),
    "luz_ambar": ((.85, .28, .01), .1, .18, {"emision": ((1, .35, .02), .08)}),
    "luz_policia_roja": ((.75, .01, .01), 0, .12, {"emision": ((1, .02, .02), .35)}),
    "luz_policia_azul": ((.01, .05, .80), 0, .12, {"emision": ((.02, .12, 1), .35)}),
    "goma": ((.018, .018, .019), 0, .88, {}),
    "metal": ((.66, .67, .69), 1, .27, {}),
    "plastico": ((.022, .022, .024), 0, .55, {}),
    "interior": ((.075, .070, .066), 0, .85, {}),
    "rotulos": ((1, 1, 1), 0, .45, {"textura": 1}),
    "ropa": ((.035, .034, .036), 0, .55, {}),
    "ropa2": ((.060, .095, .17), 0, .85, {}),
    "casco": ((.75, .04, .03), .1, .22, {}),
}
NOMBRES = list(MATERIALES)
IDX = {n: i for i, n in enumerate(NOMBRES)}
# Color de cada material en la malla lejana (lineal)
COLOR_LOD = {n: v[0] for n, v in MATERIALES.items()}
COLOR_LOD.update(vidrio=(.035, .045, .055), metal=(.45, .46, .48), rotulos=(.75, .75, .75))


def material(nombre, color=None, textura=None):
    c, met, rug, ex = MATERIALES[nombre]
    m = bpy.data.materials.new(nombre)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"].inputs
    b["Base Color"].default_value = (*(color or c), 1)
    b["Metallic"].default_value = met
    b["Roughness"].default_value = rug
    m.use_backface_culling = True
    if ex.get("barniz"):
        b["Coat Weight"].default_value = 1
        b["Coat Roughness"].default_value = .06
    if "alfa" in ex:
        b["Alpha"].default_value = ex["alfa"]
        m.surface_render_method = "BLENDED"
    if "emision" in ex:
        b["Emission Color"].default_value = (*ex["emision"][0], 1)
        b["Emission Strength"].default_value = ex["emision"][1]
    if ex.get("textura") and textura:
        t = m.node_tree.nodes.new("ShaderNodeTexImage")
        t.image = bpy.data.images.load(textura)
        m.node_tree.links.new(t.outputs["Color"], b["Base Color"])
    return m


def material_vertices(nombre, rug=.55):
    """Material unico que toma su color de los vertices (lod1 y peatones)."""
    m = bpy.data.materials.new(nombre)
    m.use_nodes = True
    m.use_backface_culling = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"].inputs
    b["Roughness"].default_value = rug
    n = nt.nodes.new("ShaderNodeVertexColor")
    n.layer_name = "Color"
    nt.links.new(n.outputs["Color"], b["Base Color"])
    return m


# ---------------------------------------------------------------- curvas
def curva(pts):
    """Interpolacion suave y monotona (PCHIP) por los puntos (x, valor)."""
    pts = sorted(pts)
    xs, ys = [p[0] for p in pts], [p[1] for p in pts]
    n = len(xs)
    if n == 1:
        return lambda x: ys[0]
    h = [xs[i + 1] - xs[i] for i in range(n - 1)]
    d = [(ys[i + 1] - ys[i]) / h[i] for i in range(n - 1)]
    m = [d[0]] + [0 if d[i - 1] * d[i] <= 0 else 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]) for i in range(1, n - 1)] + [d[-1]]

    def f(x):
        if x <= xs[0]: return ys[0]
        if x >= xs[-1]: return ys[-1]
        i = max(0, bisect_left(xs, x) - 1)
        t = (x - xs[i]) / h[i]
        return ((2*t**3 - 3*t*t + 1) * ys[i] + (t**3 - 2*t*t + t) * h[i] * m[i]
                + (3*t*t - 2*t**3) * ys[i + 1] + (t**3 - t*t) * h[i] * m[i + 1])
    return f


def catmull(P, n=16):
    """Curva centripeta por los puntos de media planta; los extremos caen en x=0 con tangente horizontal."""
    Q = [Vector(p) for p in [(-P[1][0], P[1][1])] + list(P) + [(-P[-2][0], P[-2][1])]]
    sal = []
    for i in range(1, len(Q) - 2):
        p = Q[i - 1:i + 3]
        t = [0]
        for a, b in zip(p, p[1:]): t.append(t[-1] + max((b - a).length, 1e-6) ** .5)
        for k in range(n):
            x = t[1] + (t[2] - t[1]) * k / n
            L = lambda a, b, ta, tb: a * ((tb - x) / (tb - ta)) + b * ((x - ta) / (tb - ta))
            a1, a2, a3 = L(p[0], p[1], t[0], t[1]), L(p[1], p[2], t[1], t[2]), L(p[2], p[3], t[2], t[3])
            b1, b2 = L(a1, a2, t[0], t[2]), L(a2, a3, t[1], t[3])
            sal.append(L(b1, b2, t[1], t[2]))
    sal.append(Q[-2])
    return sal


def lin(a, b, n):
    return [a + (b - a) * i / (n - 1) for i in range(n)]


# ---------------------------------------------------------------- superficie de la carroceria
class Casco:
    """Superficie exterior: contorno en planta (s = recorrido del morro a la cola, mitad derecha)
    y perfiles que dicen cuanto se mete la chapa a cada altura (lado, frente y atras)."""
    N = 2.4  # exponente de la forma del paso de rueda

    def __init__(self, planta, cinta, zs, lado, frente, atras, arcos=(), aleta=.012):
        self.p = catmull(planta)
        self.s = [0]
        for a, b in zip(self.p, self.p[1:]): self.s.append(self.s[-1] + (b - a).length)
        self.largo = self.s[-1]
        self.cinta, self.zs = curva(cinta), zs
        self.lado, self.frente, self.atras = curva(lado), curva(frente), curva(atras)
        self.arcos, self.aleta = arcos, aleta

    def en(self, s):
        i = min(max(bisect_left(self.s, s), 1), len(self.s) - 1)
        f = (s - self.s[i - 1]) / (self.s[i] - self.s[i - 1])
        q = self.p[i - 1].lerp(self.p[i], f)
        tan = lambda k: (self.p[min(k + 1, len(self.p) - 1)] - self.p[max(k - 1, 0)]).normalized()
        t = tan(i - 1).lerp(tan(i), f).normalized()
        n = Vector((-t.y, t.x))
        if s < 1e-6: n = Vector((0, 1))
        if s > self.largo - 1e-6: n = Vector((0, -1))
        return q, n

    def s_y(self, y):
        lo, hi = 0, self.largo
        for _ in range(40):
            m = (lo + hi) / 2
            if self.en(m)[0].y > y: lo = m
            else: hi = m
        return lo

    def s_x(self, x, atras=False):
        """s donde el frente (o la cola) alcanza la x dada."""
        if x == 0: return self.largo if atras else 0
        rng = range(len(self.p) - 1, 0, -1) if atras else range(len(self.p) - 1)
        for i in rng:
            a, b = (self.p[i], self.p[i - 1]) if atras else (self.p[i], self.p[i + 1])
            if a.x <= x <= b.x:
                f = (x - a.x) / (b.x - a.x)
                j = i - 1 if atras else i + 1
                return self.s[i] + (self.s[j] - self.s[i]) * f
        raise ValueError(f"x={x} fuera del contorno")

    def techo(self, s): return self.cinta(self.en(s)[0].y)
    def z(self, s, t): return self.zs + t * (self.techo(s) - self.zs)

    def fondo(self, y):
        for yc, R, H in self.arcos:
            if abs(y - yc) < R: return self.zs + H * math.sqrt(1 - abs((y - yc) / R) ** self.N)
        return self.zs

    def P(self, s, z, off=0):
        q, n = self.en(s)
        t = (z - self.zs) / (self.cinta(q.y) - self.zs)
        w = n.y * n.y
        d = (1 - w) * self.lado(t) + w * (self.frente if n.y > 0 else self.atras)(t)
        for yc, R, H in self.arcos:
            r = math.sqrt(abs((q.y - yc) / R) ** self.N + ((z - self.zs) / H) ** 2)
            if .97 < r < 2: d -= (1 - w) * self.aleta * math.exp(-((r - 1) / .16) ** 2)
        v = Vector((q.x - n.x * d, q.y - n.y * d, z))
        return v + self.normal(s, z) * off if off else v

    def normal(self, s, z):
        e = .004
        s0, s1 = max(s - e, 0), min(s + e, self.largo)
        a, b = self.P(s1, z) - self.P(s0, z), self.P(s, z + e) - self.P(s, z - e)
        n = b.cross(a).normalized()
        if s < 1e-6 or s > self.largo - 1e-6: n.x = 0; n.normalize()
        return n

    def ys_arco(self, k, n):
        yc, R, _ = self.arcos[k]
        c = [math.cos(math.pi * i / n) for i in range(n + 1)]
        return [yc + R * math.copysign(abs(v) ** (2 / self.N), v) for v in c]

    def columnas(self, xf, ys, xt):
        return [self.s_x(x) for x in xf] + [self.s_y(y) for y in sorted(ys, reverse=True)] + [self.s_x(x, True) for x in xt]


# ---------------------------------------------------------------- piezas (bmesh)
def nueva():
    bm = bmesh.new()
    bm.loops.layers.uv.new("UVMap")
    bm.faces.layers.int.new("reg")
    return bm


def cara(bm, vs, mat, uv=None, reg=0):
    u = []
    for v in vs:
        if v not in u: u.append(v)
    if len(u) < 3: return None
    f = bm.faces.new(u)
    f.material_index = IDX[mat]
    f[bm.faces.layers.int["reg"]] = reg
    if uv:
        L = bm.loops.layers.uv["UVMap"]
        for l, c in zip(f.loops, uv): l[L].uv = c
    return f


def rejilla(bm, filas, mat, cerrar=False, girar=False, uv=None):
    """Malla de cuadros. filas[i][j] = Vector. mat: nombre o funcion (i, j). uv = (u0, v0, u1, v1)."""
    V = [[bm.verts.new(p) for p in f] for f in filas]
    ni, nj = len(V), len(V[0])
    for i in range(ni - 1):
        for j in range(nj if cerrar else nj - 1):
            k = (j + 1) % nj
            q = [V[i][j], V[i + 1][j], V[i + 1][k], V[i][k]]
            c = None
            if uv:
                U = lambda a, b: (uv[0] + (uv[2] - uv[0]) * a / (ni - 1), uv[1] + (uv[3] - uv[1]) * b / (nj - 1))
                c = [U(i, j), U(i + 1, j), U(i + 1, k), U(i, k)]
            if girar: q.reverse(); c and c.reverse()
            cara(bm, q, mat(i, j) if callable(mat) else mat, c)
    return V


def tapar(bm, vs, mat, girar=False):
    cara(bm, list(reversed(vs)) if girar else list(vs), mat)


def espejar(bm):
    """Anade la copia reflejada en x (la original se queda)."""
    g = bmesh.ops.duplicate(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:])["geom"]
    vs = [v for v in g if isinstance(v, bmesh.types.BMVert)]
    fs = [f for f in g if isinstance(f, bmesh.types.BMFace)]
    for v in vs: v.co.x = -v.co.x
    bmesh.ops.reverse_faces(bm, faces=fs)
    return bm


def mirar(bm, fn):
    """Orienta cada cara: fn(centro) devuelve la direccion hacia la que debe mirar."""
    bm.normal_update()
    mal = [f for f in bm.faces if f.normal.dot(Vector(fn(f.calc_center_median()))) < 0]
    if mal: bmesh.ops.reverse_faces(bm, faces=mal)
    return bm


def caja(c, t, mat, bisel=0, rot=None, forma=None, seg=1):
    """Caja de centro c y tamano t; bisel en metros; forma(Vector unitario) deforma antes de escalar."""
    bm = nueva()
    bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts:
        if forma: v.co = Vector(forma(v.co))
        v.co = Vector((v.co.x * t[0], v.co.y * t[1], v.co.z * t[2]))
    if bisel:
        bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bisel, segments=seg, profile=.5, affect="EDGES", clamp_overlap=True)
    for f in bm.faces: f.material_index = IDX[mat]
    M = Matrix.Translation(Vector(c))
    if rot: M = M @ rot
    bmesh.ops.transform(bm, matrix=M, verts=bm.verts[:])
    return bm


def tubo(puntos, radios, lados, mat, tapas=True, ry=None, giro=0):
    """Tubo por una lista de puntos. radios: uno o lista. ry: radio en el segundo eje (elipse)."""
    bm = nueva()
    P = [Vector(p) for p in puntos]
    R = radios if isinstance(radios, (list, tuple)) else [radios] * len(P)
    RY = (ry if isinstance(ry, (list, tuple)) else [ry] * len(P)) if ry else R
    filas, a = [], None
    for i, p in enumerate(P):
        t = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized()
        if a is None:
            a = Vector((1, 0, 0)) if abs(t.x) < .8 else Vector((0, 1, 0))
        a = (a - t * a.dot(t)).normalized()
        b = t.cross(a)
        filas.append([p + a * R[i] * math.cos(w) + b * RY[i] * math.sin(w)
                      for w in [giro + 2 * math.pi * k / lados for k in range(lados)]])
    V = rejilla(bm, filas, mat, cerrar=True, girar=True)
    if tapas:
        tapar(bm, V[0], mat, True); tapar(bm, V[-1], mat)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    return bm


def torno(perfil, seg, mat, centro=(0, 0, 0), eje="x", giro=0):
    """Pieza de revolucion. perfil = [(posicion en el eje, radio)]."""
    bm = nueva()
    filas = []
    for a, r in perfil:
        fila = []
        for k in range(seg):
            w = giro + 2 * math.pi * k / seg
            c, s = r * math.cos(w), r * math.sin(w)
            fila.append(Vector(centro) + Vector({"x": (a, c, s), "y": (c, a, s), "z": (c, s, a)}[eje]))
        filas.append(fila)
    rejilla(bm, filas, mat, cerrar=True)
    return bm


def cartel(c, derecha, arriba, w, h, uv, mat="rotulos"):
    """Rectangulo plano con textura, centrado en c."""
    bm = nueva()
    c, d, a = Vector(c), Vector(derecha).normalized() * w / 2, Vector(arriba).normalized() * h / 2
    vs = [bm.verts.new(p) for p in (c - d - a, c + d - a, c + d + a, c - d + a)]
    cara(bm, vs, mat, [(uv[0], uv[1]), (uv[2], uv[1]), (uv[2], uv[3]), (uv[0], uv[3])])
    return bm


class Modelo:
    """Acumula piezas ya suavizadas en una sola malla."""
    def __init__(self):
        self.bm = nueva()
        self.partes = {}

    def sumar(self, bm, ang=38, soldar=.0006, nombre="otros"):
        if soldar: bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=soldar)
        bmesh.ops.dissolve_degenerate(bm, dist=1e-5, edges=bm.edges[:])
        bm.normal_update()
        lim = math.radians(ang)
        for f in bm.faces: f.smooth = True
        for e in bm.edges:
            e.smooth = len(e.link_faces) == 2 and e.calc_face_angle(0) < lim
        self.partes[nombre] = self.partes.get(nombre, 0) + sum(len(f.verts) - 2 for f in bm.faces)
        me = bpy.data.meshes.new("tmp")
        bm.to_mesh(me); bm.free()
        self.bm.from_mesh(me)
        bpy.data.meshes.remove(me)
        return self

    def malla(self, nombre, mats):
        """mats: dict nombre->Material. Solo deja las ranuras usadas."""
        usados = sorted({f.material_index for f in self.bm.faces})
        for f in self.bm.faces: f.material_index = usados.index(f.material_index)
        me = bpy.data.meshes.new(nombre)
        self.bm.to_mesh(me); self.bm.free()
        for i in usados: me.materials.append(mats[NOMBRES[i]])
        return me


def objeto(nombre, malla, pos=(0, 0, 0)):
    o = bpy.data.objects.new(nombre, malla)
    o.location = pos
    bpy.context.scene.collection.objects.link(o)
    return o


def malla_lod(modelo, nombre, colores, mat):
    """Convierte un Modelo en malla de un material con color por vertice segun el material de cada cara."""
    me = bpy.data.meshes.new(nombre)
    modelo.bm.to_mesh(me); modelo.bm.free()
    ca = me.color_attributes.new("Color", "FLOAT_COLOR", "CORNER")
    for p in me.polygons:
        c = colores.get(NOMBRES[p.material_index], COLOR_LOD[NOMBRES[p.material_index]])
        for li in p.loop_indices: ca.data[li].color = (*c, 1)
    me.polygons.foreach_set("material_index", [0] * len(me.polygons))
    while me.uv_layers: me.uv_layers.remove(me.uv_layers[0])
    me.materials.append(mat)
    me.color_attributes.active_color = ca
    return me


def triangulos(me):
    me.calc_loop_triangles()
    return len(me.loop_triangles)


def limpiar():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def exportar(ruta, blend=None):
    os.makedirs(os.path.dirname(ruta), exist_ok=True)
    bpy.ops.export_scene.gltf(filepath=ruta, export_format="GLB", export_yup=True, export_apply=True,
                              export_vertex_color="MATERIAL", export_all_vertex_colors=False,
                              export_active_vertex_color_when_no_material=False,
                              export_animations=False, export_skins=False, export_morph=False,
                              export_cameras=False, export_lights=False, export_image_format="AUTO",
                              export_materials="EXPORT", export_normals=True, export_tangents=False)
    if blend:
        bpy.ops.wm.save_as_mainfile(filepath=blend, compress=True)
