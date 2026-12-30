"""Biblioteca de las personas realistas. Carga MPFB (generador de cuerpos, GPL) y los recursos CC0 de MakeHuman desde la carpeta de herramientas,
sin instalarlos en Blender. Se usa desde los demas scripts personas_*.py; no hace nada por si sola.
Las carpetas se buscan en QUITO_TOOLS o, si no esta, en "Tools", dos niveles por encima del proyecto."""
import bpy, os, sys, json, math, pathlib, addon_utils
from mathutils import Vector, Matrix

RAIZ = pathlib.Path(__file__).resolve().parents[2]
TOOLS = pathlib.Path(os.environ.get("QUITO_TOOLS", RAIZ.parents[1] / "Tools"))
MH = TOOLS / "makehuman-assets" / "datos"
OUT = RAIZ / "blender" / "out"


def mpfb():
    """Activa MPFB como repositorio local de extensiones y devuelve sus servicios."""
    base = TOOLS / "mpfb-2.0.18" / "repo"
    if not (base / "mpfb" / "__init__.py").exists(): raise SystemExit(f"Falta MPFB en {base}. Ver LEEME.md, apartado de personas.")
    rs = bpy.context.preferences.extensions.repos
    if "mpfb_local" not in [r.module for r in rs]:
        r = rs.new(name="mpfb_local", module="mpfb_local"); r.use_custom_directory = True; r.custom_directory = str(base); r.enabled = True
    m = "bl_ext.mpfb_local.mpfb"
    if addon_utils.enable(m, default_set=True) is None: raise SystemExit("MPFB no arranca")
    return sys.modules[m].MPFB_CONTEXTUAL_INFORMATION["SERVICES"]


def limpia():
    bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; s.unit_settings.system = "METRIC"; return s


# ---------------------------------------------------------------- estudio: luz y camaras iguales para comparar siempre lo mismo
def estudio(s, fondo=(.62, .66, .72), sol=3.2, muestras=32, gpu=False):
    w = bpy.data.worlds.new("Estudio"); s.world = w; w.use_nodes = True; n = w.node_tree.nodes["Background"]; n.inputs[0].default_value = (*fondo, 1); n.inputs[1].default_value = .75
    for nom, e, ang, rot in (("Sol", sol, 3, (48, 0, 32)), ("Relleno", .8, 40, (62, 0, -65)), ("Contra", 1.1, 20, (58, 0, 170))):
        l = bpy.data.lights.new(nom, "SUN"); l.energy = e; l.angle = math.radians(ang); o = bpy.data.objects.new(nom, l); o.rotation_euler = [math.radians(v) for v in rot]; s.collection.objects.link(o)
    s.render.engine = "CYCLES"; c = s.cycles; c.samples = muestras; c.use_denoising = True; c.denoiser = "OPENIMAGEDENOISE"; c.max_bounces = 6; c.transparent_max_bounces = 24; c.use_adaptive_sampling = True
    s.view_settings.view_transform = "AgX"; s.view_settings.look = "AgX - Medium High Contrast"; s.render.film_transparent = False
    cam = bpy.data.objects.new("Camara", bpy.data.cameras.new("Camara")); s.collection.objects.link(cam); s.camera = cam; cam.data.clip_start = .02; return cam


def foto(s, ruta, mira, az, dist, lente=60, alza=0, tam=(420, 800)):
    """az: 0 de frente (la persona mira a -Y), 90 desde su izquierda. alza: grados por encima del punto."""
    cam = s.camera; a, e = math.radians(az), math.radians(alza); m = Vector(mira); cam.data.lens = lente
    cam.location = m + Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e))) * dist; cam.rotation_euler = (m - cam.location).to_track_quat("-Z", "Y").to_euler()
    s.render.resolution_x, s.render.resolution_y = tam; s.render.resolution_percentage = 100; s.render.image_settings.file_format = "PNG"; s.render.filepath = str(ruta); bpy.ops.render.render(write_still=True)


# ---------------------------------------------------------------- cuerpo
def asset(tipo, nombre):
    """Ruta del .mhclo de un recurso (ojos, pelo, ropa...)."""
    q = sorted((MH / tipo / nombre).glob("*.mhclo"))
    if not q: raise SystemExit(f"No esta el recurso {tipo}/{nombre} en {MH}")
    return str(q[0])


def cuerpo(S, f):
    """Malla base con las proporciones y los rasgos de la ficha, y el esqueleto de 53 huesos."""
    H, T = S["HumanService"], S["TargetService"]; d = T.get_default_macro_info_dict(); d.update({k: v for k, v in f["macro"].items() if k != "race"}); d["race"] = f["macro"]["race"]
    b = H.create_human(scale=.1, macro_detail_dict=d); raiz = TOOLS / "mpfb-2.0.18" / "repo" / "mpfb" / "data" / "targets"
    for n, v in f.get("formas", {}).items():      # "eyes/*-eye-scale-incr" aplica a los dos lados; "l-" o "r-" a uno solo
        for lado in (("l", "r") if "*" in n else ("",)):
            p = raiz / (n.replace("*", lado) + ".target.gz")
            if not p.exists(): raise SystemExit(f"No existe la forma {p}")
            T.load_target(b, str(p), weight=v * (f.get("asimetria", {}).get(n, 1) if lado == "r" else 1), name=p.name[:-10])
    b.name = "cuerpo"; return b


# ---------------------------------------------------------------- posturas: giros en ejes del mundo, para no depender de los ejes de cada hueso
def _giro(pb, q):
    """Gira un hueso (y lo que cuelga de el) alrededor de su cabeza. q: cuaternion en ejes de la armadura."""
    h = pb.head.copy(); pb.matrix = Matrix.Translation(h) @ q.to_matrix().to_4x4() @ Matrix.Translation(-h) @ pb.matrix; bpy.context.view_layer.update()


def apunta(arm, hueso, hacia, k=1):
    """Orienta el hueso hacia una direccion por el camino mas corto. k: cuanto (0 a 1)."""
    pb = arm.pose.bones[hueso]; a = (pb.tail - pb.head).normalized(); q = a.rotation_difference(Vector(hacia).normalized())
    if k < 1: q = q.__class__().slerp(q, k)
    _giro(pb, q)


def gira(arm, hueso, eje, grados):
    from mathutils import Quaternion
    if grados: _giro(arm.pose.bones[hueso], Quaternion(Vector(eje).normalized(), math.radians(grados)))


def dedos(arm, lado, curva=(20, 30, 18), pulgar=14, junta=.7, distinto=(0, 3, 7, 12)):
    """Cierra los dedos sobre la palma. curva: grados por falange; distinto: lo que se suma de indice a menique; junta: cuanto se acercan entre si."""
    P = arm.pose.bones; n = ["index", "middle", "ring", "pinky"]
    def marco():
        lat = (P[f"index_01_{lado}"].head - P[f"pinky_01_{lado}"].head).normalized(); pal = (P[f"middle_01_{lado}"].tail - P[f"middle_01_{lado}"].head).normalized(); return lat, pal
    lat, pal = marco(); normal = lat.cross(pal).normalized(); s = 1 if normal.dot(P[f"thumb_02_{lado}"].tail - P[f"index_01_{lado}"].head) > 0 else -1      # la normal apunta hacia donde esta el pulgar: la palma
    for dd in ("index", "ring", "pinky"):
        h = P[f"{dd}_01_{lado}"]; d = (h.tail - h.head).normalized(); d2 = (d - normal * d.dot(normal)).normalized(); p2 = (pal - normal * pal.dot(normal)).normalized(); an = math.degrees(d2.angle(p2)) * (1 if d2.cross(p2).dot(normal) > 0 else -1); gira(arm, h.name, normal, an * junta)
    for k, dd in enumerate(n):
        for j in (1, 2, 3): gira(arm, f"{dd}_0{j}_{lado}", lat, s * (curva[j - 1] + distinto[k] * (1 if j < 3 else .5)))
    _, pal = marco(); apunta(arm, f"thumb_01_{lado}", pal + normal * s * .30, .42); apunta(arm, f"thumb_02_{lado}", pal + normal * s * .22, .30); gira(arm, f"thumb_03_{lado}", (lat * .55 + pal * .5), s * pulgar)


def reposo(arm, brazo=13, codo=16, palma=28, pies=(7, 11), separa=.035, k=1):
    """De pie con los brazos caidos y los pies bajo la cadera. Los dos lados no son iguales: nadie esta simetrico."""
    r = math.radians; P = arm.pose.bones
    for i, (l, m, a, c) in enumerate((("l", 1, brazo, codo), ("r", -1, brazo + 2, codo + 5))):
        apunta(arm, f"clavicle_{l}", Vector((m * 1, .06, .03)), .35 * k)
        apunta(arm, f"upperarm_{l}", (m * math.sin(r(a)), .05, -math.cos(r(a))), k)
        apunta(arm, f"lowerarm_{l}", (m * math.sin(r(a * .35)), -math.sin(r(c)), -math.cos(r(c))), k)
        gira(arm, f"hand_{l}", (P[f"lowerarm_{l}"].tail - P[f"lowerarm_{l}"].head), -m * palma * k)
        apunta(arm, f"hand_{l}", (m * .03, -math.sin(r(c * .8)), -math.cos(r(c * .8))), k)
        pie = P[f"foot_{l}"].matrix.to_quaternion(); apunta(arm, f"thigh_{l}", (m * separa, -.015, -1), k); apunta(arm, f"calf_{l}", (m * separa * .6, .03, -1), k)
        _giro(P[f"foot_{l}"], pie @ P[f"foot_{l}"].matrix.to_quaternion().inverted()); gira(arm, f"foot_{l}", (0, 0, 1), m * pies[i] * k)      # el pie vuelve a quedar plano y mira un poco hacia fuera


# ---------------------------------------------------------------- tela
def islas(me):
    """Vertices de cada pieza suelta de una malla, de mayor a menor."""
    n = len(me.vertices); pa = list(range(n))
    def r(i):
        while pa[i] != i: pa[i] = pa[pa[i]]; i = pa[i]
        return i
    for e in me.edges:
        a, b = r(e.vertices[0]), r(e.vertices[1])
        if a != b: pa[a] = b
    g = {}
    for i in range(n): g.setdefault(r(i), []).append(i)
    return sorted(g.values(), key=len, reverse=True)


def parte(o, vs, nombre):
    """Copia de un objeto con solo esos vertices (conserva UV, grupos y materiales)."""
    import bmesh
    c = o.copy(); c.data = o.data.copy(); c.name = c.data.name = nombre; (o.users_collection[0] if o.users_collection else bpy.context.scene.collection).objects.link(c); vs = set(vs)
    bm = bmesh.new(); bm.from_mesh(c.data); bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.index not in vs], context="VERTS"); bm.to_mesh(c.data); bm.free(); return c


def aplica(o, tipos=None):
    """Aplica los modificadores (todos o los de esos tipos) sin depender del contexto."""
    bpy.context.view_layer.objects.active = o
    for m in list(o.modifiers):
        if tipos is None or m.type in tipos: bpy.ops.object.modifier_apply(modifier=m.name)


TELAS = {   # masa kg/m2, tension, compresion, cizalla, flexion, crece (alarga la tela para que arrugue), amortigua
    "mezclilla": dict(masa=.42, tension=60, compresion=45, cizalla=25, flexion=6, crece=.035, amortigua=6),
    "abrigo": dict(masa=.45, tension=45, compresion=35, cizalla=18, flexion=9, crece=.03, amortigua=8),
    "camisa": dict(masa=.18, tension=25, compresion=20, cizalla=8, flexion=.8, crece=.03, amortigua=5),
    "lana": dict(masa=.35, tension=18, compresion=14, cizalla=6, flexion=2.5, crece=.03, amortigua=8),
}


def tela(o, tipo, fija=None, calidad=8, choque=.004, propia=True, crece=None):
    q = TELAS[tipo]; m = o.modifiers.new("Tela", "CLOTH"); c = m.settings; k = m.collision_settings
    c.quality = calidad; c.mass = q["masa"] * .02; c.air_damping = 1.2; c.bending_model = "ANGULAR"
    c.tension_stiffness = q["tension"]; c.compression_stiffness = q["compresion"]; c.shear_stiffness = q["cizalla"]; c.bending_stiffness = q["flexion"]
    c.tension_damping = c.compression_damping = c.shear_damping = q["amortigua"]; c.bending_damping = .8; c.shrink_min = -(q["crece"] if crece is None else crece)
    if fija: c.vertex_group_mass = fija; c.pin_stiffness = 1
    k.use_collision = True; k.distance_min = choque; k.collision_quality = 4; k.friction = 12; k.use_self_collision = propia; k.self_distance_min = .0035; k.self_friction = 8; return m


def choca(o, grosor=.004, roce=14):
    m = o.modifiers.new("Choque", "COLLISION"); o.collision.thickness_outer = grosor; o.collision.thickness_inner = .02; o.collision.cloth_friction = roce; o.collision.damping = .4; return m
