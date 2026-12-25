"""Piezas comunes del mobiliario: constructor de mallas con color por vertice, materiales y exportacion a GLB.
Medidas en metros, ejes de Blender (X este, Y norte, Z arriba). La cara de los objetos mira a -Y."""
import bpy, sys, json, math, struct, zlib, pathlib, random, contextlib
import numpy as np
from mathutils import Vector, Matrix

RAIZ = pathlib.Path(__file__).resolve().parents[2]
SALIDA = RAIZ / "public/assets/modelos/mobiliario"; SALIDA.mkdir(parents=True, exist_ok=True)
OUT = RAIZ / "blender/out"; TEX = OUT / "mobiliario_tex"; TEX.mkdir(parents=True, exist_ok=True)
FRANJA = (0.969, 0.5)            # punto blanco de las texturas de mobiliario_texturas.py
GALVA, ACERO, NEGRO = "#9aa0a3", "#6f7679", "#1b1c1e"
HORMIGON, GOMA = "#a9a59c", "#26272a"


def lin(c, k=1.0):
    """'#rrggbb' o (r,g,b) en sRGB a lineal, multiplicado por k."""
    if isinstance(c, str): c = tuple(int(c[i:i + 2], 16) / 255 for i in (1, 3, 5))
    return tuple(min(1.0, (x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4) * k) for x in c[:3])


def args():
    return sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []


def limpiar():
    bpy.ops.wm.read_factory_settings(use_empty=True)


class Pieza:
    """Acumula caras y las convierte en una sola malla."""
    def __init__(s, blanco=FRANJA, uv2=None, suelo=0.0):
        s.v, s.f, s.col, s.uv, s.uv2, s.mat, s.sua, s.nor = [], [], [], [], [], [], [], []
        s.M = Matrix(); s.blanco = blanco; s.uv2def = uv2; s.suelo = suelo   # suelo: altura (m) de la suciedad de la base

    @contextlib.contextmanager
    def en(s, x=0, y=0, z=0, rz=0, rx=0, ry=0):
        """Coloca lo que se dibuje dentro del bloque en otra posicion (giros en grados)."""
        a = s.M; r = math.radians
        s.M = a @ Matrix.Translation((x, y, z)) @ Matrix.Rotation(r(rz), 4, "Z") @ Matrix.Rotation(r(ry), 4, "Y") @ Matrix.Rotation(r(rx), 4, "X")
        yield s
        s.M = a

    def _add(s, pts, caras, color, uv, mat, suave, uv2, nor, centro=None, hacia=None):
        """pts: puntos; caras: listas de indices; color/uv/uv2/nor: valor unico o lista por punto."""
        P = [s.M @ Vector(p) for p in pts]; b = len(s.v); n = len(P)
        lista = lambda q, t: list(q) if isinstance(q, list) else [q] * n
        C = [lin(c) if isinstance(c, str) else c for c in lista(color, n)]
        U = lista(uv if uv is not None else s.blanco, n)
        U2 = lista(uv2 if uv2 is not None else s.uv2def, n); U2 = [u(p) if callable(u) else u for u, p in zip(U2, P)]
        N = lista(nor, n)
        def normal(c):
            q = Vector()
            for i in range(len(c)): q += P[c[i]].cross(P[c[(i + 1) % len(c)]])
            return q
        if centro is not None:
            o = s.M @ Vector(centro)
            if sum((sum((P[i] for i in c), Vector()) / len(c) - o).dot(normal(c)) for c in caras) < 0: caras = [c[::-1] for c in caras]
        if hacia is not None:
            h = s.M.to_3x3() @ Vector(hacia); caras = [c if normal(c).dot(h) >= 0 else c[::-1] for c in caras]
        s.v += P
        for c in caras:
            s.f.append([b + i for i in c]); s.mat.append(mat); s.sua.append(suave)
            s.col += [C[i] for i in c]; s.uv += [U[i] for i in c]; s.uv2 += [U2[i] for i in c]; s.nor += [N[i] for i in c]

    # ---- primitivas ----
    def cara(s, pts, color="#ffffff", uv=None, mat=0, hacia=None, uv2=None, nor=None, doble=False):
        s._add(pts, [list(range(len(pts)))], color, uv, mat, False, uv2, nor, hacia=hacia)
        if doble: s._add(pts, [list(range(len(pts)))], color, uv, mat, False, uv2, nor, hacia=[-x for x in hacia])

    def rejilla(s, filas, color, cerrar=False, suave=True, uv=None, mat=0, uv2=None, nor=None, centro=None, hacia=None):
        """filas: listas de puntos de igual longitud; color y uv pueden ser funcion (fila, columna)."""
        m = len(filas[0]); pts = [p for f in filas for p in f]; ev = lambda q: [q(i, j) for i in range(len(filas)) for j in range(m)] if callable(q) else q
        caras = [[i * m + j, i * m + (j + 1) % m, (i + 1) * m + (j + 1) % m, (i + 1) * m + j] for i in range(len(filas) - 1) for j in range(m if cerrar else m - 1)]
        igual = lambda a, b: (Vector(pts[a]) - Vector(pts[b])).length < 1e-6      # las puntas (radio 0) quedan en triangulos
        caras = [c for c in ([v for k, v in enumerate(c) if not igual(v, c[k - 1])] for c in caras) if len(c) > 2]
        s._add(pts, caras, ev(color), ev(uv), mat, suave, uv2, nor, centro=centro, hacia=hacia)

    def caja(s, c, t, color, mat=0, sin="", uv=None, uv2=None, tex=None):
        """Caja de centro c y tamano t. sin: caras que se omiten ('-z', '+x'...). tex: metros por repeticion de textura."""
        for e in range(3):
            for g in (-1, 1):
                if ("-" if g < 0 else "+") + "xyz"[e] in sin.split(): continue
                a, b = [i for i in range(3) if i != e]; pts = []
                for sa, sb in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
                    p = [0, 0, 0]; p[e] = g; p[a] = sa; p[b] = sb; pts.append([c[i] + p[i] * t[i] / 2 for i in range(3)])
                h = [0, 0, 0]; h[e] = g
                u = [(p[a] / tex, p[b] / tex) for p in pts] if tex else uv
                s.cara(pts, color, u, mat, h, uv2)

    def prisma(s, contorno, y0, y1, color, mat=0, **k):
        """Extruye en Y un contorno (x, z)."""
        n = len(contorno); cx = sum(p[0] for p in contorno) / n; cz = sum(p[1] for p in contorno) / n
        s.cara([(x, y0, z) for x, z in contorno], color, mat=mat, hacia=(0, -1, 0), **k); s.cara([(x, y1, z) for x, z in contorno], color, mat=mat, hacia=(0, 1, 0), **k)
        for i in range(n):
            (x0, z0), (x1, z1) = contorno[i], contorno[(i + 1) % n]
            q = Vector((x1 - x0, 0, z1 - z0)).cross(Vector((0, 1, 0))); q = q if q.dot(Vector(((x0 + x1) / 2 - cx, 0, (z0 + z1) / 2 - cz))) >= 0 else -q
            s.cara([(x0, y0, z0), (x1, y0, z1), (x1, y1, z1), (x0, y1, z0)], color, mat=mat, hacia=q, **k)

    def tubo(s, pts, r, color, n=6, tapas=(True, True), mat=0, uv=None, uv2=None):
        """Tubo por una linea quebrada. r: radio o lista de radios."""
        P = [Vector(p) for p in pts]; R = r if isinstance(r, (list, tuple)) else [r] * len(P); filas = []
        t0 = (P[1] - P[0]).normalized(); lado = t0.cross(Vector((0, 1, 0)) if abs(t0.y) < .9 else Vector((1, 0, 0))).normalized()
        for i, p in enumerate(P):
            t = ((P[min(i + 1, len(P) - 1)] - p).normalized() + (p - P[max(i - 1, 0)]).normalized()).normalized()
            lado = (lado - t * lado.dot(t)).normalized(); o = t.cross(lado)
            filas.append([p + (lado * math.cos(2 * math.pi * (j + .5) / n) + o * math.sin(2 * math.pi * (j + .5) / n)) * R[i] for j in range(n)])
        col = color if not isinstance(color, list) else (lambda i, j: color[i])
        k = len(s.f); s.rejilla(filas, col, True, True, uv, mat, uv2)
        # orientacion: comprueba la primera cara contra el eje
        c = s.f[k]; q = (s.v[c[1]] - s.v[c[0]]).cross(s.v[c[2]] - s.v[c[0]]); med = sum((s.v[i] for i in c), Vector()) / len(c)
        if q.dot(med - s.M @ ((P[0] + P[1]) / 2)) < 0: s._voltear(k)
        for ok, f, d, i in ((tapas[0], filas[0], -t0, 0), (tapas[1], filas[-1], P[-1] - P[-2], -1)):
            if ok and R[i] > .004: s.cara(f, color[i] if isinstance(color, list) else color, mat=mat, hacia=d, uv2=uv2)

    def _voltear(s, k):
        """Invierte el sentido de las caras desde la k en adelante."""
        b = sum(len(f) for f in s.f[:k])
        for i in range(k, len(s.f)):
            m = len(s.f[i]); s.f[i] = s.f[i][::-1]
            for l in (s.col, s.uv, s.uv2, s.nor): l[b:b + m] = l[b:b + m][::-1]
            b += m

    def cil(s, p0, p1, r0, color, r1=None, n=8, tapas=(True, True), **k):
        s.tubo([p0, p1], [r0, r0 if r1 is None else r1], color, n, tapas, **k)

    def torno(s, perfil, color, n=10, suave=True, mat=0, uv=None, uv2=None, x=0, y=0, fase=0.0):
        """Solido de revolucion alrededor de Z. perfil: (radio, z) de abajo arriba; color unico o por fila."""
        filas = [[(x + r * math.cos(2 * math.pi * j / n + fase), y + r * math.sin(2 * math.pi * j / n + fase), z) for j in range(n)] for r, z in perfil]
        col = (lambda i, j: lin(color[i]) if isinstance(color[i], str) else color[i]) if isinstance(color, list) else color
        s.rejilla(filas, col, True, suave, uv, mat, uv2)
        k = len(s.f) - n * (len(filas) - 1); i = max(range(len(perfil) - 1), key=lambda i: abs(perfil[i + 1][1] - perfil[i][1]) * (perfil[i][0] + perfil[i + 1][0]))
        c = s.f[k + i * n]; med = sum((s.v[a] for a in c), Vector()) / len(c); q = (s.v[c[1]] - s.v[c[0]]).cross(s.v[c[2]] - s.v[c[0]])
        if q.length < 1e-12: q = (s.v[c[2]] - s.v[c[0]]).cross(s.v[c[3]] - s.v[c[0]])
        if q.dot(med - s.M @ Vector((x, y, (perfil[i][1] + perfil[i + 1][1]) / 2))) < 0: s._voltear(k)

    def placa(s, contorno, x, z, y, uvs, dorso=GALVA, grosor=.02, mat=0, borde=None):
        """Placa vertical con dibujo delante (mira a -Y) y dorso liso. contorno en (x, z) relativo a (x, z)."""
        n = len(contorno); p = [(x + a, z + b) for a, b in contorno]
        s.cara([(a, y, b) for a, b in p], "#ffffff", uvs, mat, (0, -1, 0)); s.cara([(a, y + grosor, b) for a, b in p], dorso, hacia=(0, 1, 0))
        for i in range(n):
            (a0, b0), (a1, b1) = p[i], p[(i + 1) % n]; mx, mz = (a0 + a1) / 2 - x, (b0 + b1) / 2 - z
            q = Vector((b1 - b0, 0, a0 - a1)); q = q if q.x * mx + q.z * mz >= 0 else -q
            s.cara([(a0, y, b0), (a1, y, b1), (a1, y + grosor, b1), (a0, y + grosor, b0)], borde or dorso, hacia=q)

    # ---- cierre ----
    def tris(s): return sum(len(f) - 2 for f in s.f)

    def objeto(s, nombre, materiales, nombre_uv2=None):
        me = bpy.data.meshes.new(nombre); me.from_pydata([tuple(p) for p in s.v], [], s.f)
        for m in materiales: me.materials.append(m)
        me.polygons.foreach_set("material_index", s.mat); me.polygons.foreach_set("use_smooth", s.sua)
        ids = [i for f in s.f for i in f]
        col = np.ones((len(ids), 4), np.float32); col[:, :3] = s.col
        if s.suelo:
            z = np.array([s.v[i].z for i in ids]); col[:, :3] *= (0.62 + .38 * np.clip(z / s.suelo, 0, 1))[:, None]
        a = me.color_attributes.new("Color", "FLOAT_COLOR", "CORNER"); a.data.foreach_set("color", col.ravel()); me.color_attributes.active_color = a
        me.color_attributes.render_color_index = 0
        me.uv_layers.new(name="UVMap").uv.foreach_set("vector", np.array(s.uv, np.float32).ravel())
        if nombre_uv2: me.uv_layers.new(name=nombre_uv2).uv.foreach_set("vector", np.array(s.uv2, np.float32).ravel())
        me.uv_layers.active_index = 0; me.uv_layers[0].active_render = True
        me.update()
        if any(n is not None for n in s.nor): me.normals_split_custom_set([tuple(n) if n is not None else (0, 0, 0) for n in s.nor])
        ob = bpy.data.objects.new(nombre, me); bpy.context.scene.collection.objects.link(ob); return ob


def material(nombre, imagen=None, rug=.7, metal=0.0, alfa=None, opaco=1.0, color=None, emision=None, doble=False, repetir=False):
    """Material con color por vertice, y textura si la hay. alfa: None, 'MASK' (corte 0.5) o 'BLEND'."""
    m = bpy.data.materials.new(nombre); m.use_backface_culling = not doble
    nt = m.node_tree; b = nt.nodes["Principled BSDF"]; b.inputs["Roughness"].default_value = rug; b.inputs["Metallic"].default_value = metal
    if color:
        b.inputs["Base Color"].default_value = (*lin(color), 1)
    else:
        vc = nt.nodes.new("ShaderNodeVertexColor"); vc.layer_name = "Color"; sal = vc.outputs["Color"]
        if imagen:
            im = nt.nodes.new("ShaderNodeTexImage"); im.image = bpy.data.images.load(str(imagen), check_existing=True); im.extension = "REPEAT" if repetir else "EXTEND"
            mx = nt.nodes.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.blend_type = "MULTIPLY"; mx.inputs[0].default_value = 1
            nt.links.new(im.outputs["Color"], mx.inputs[6]); nt.links.new(sal, mx.inputs[7]); sal = mx.outputs[2]
            if alfa == "MASK":
                r = nt.nodes.new("ShaderNodeMath"); r.operation = "ROUND"; nt.links.new(im.outputs["Alpha"], r.inputs[0]); nt.links.new(r.outputs[0], b.inputs["Alpha"])
        nt.links.new(sal, b.inputs["Base Color"])
    if alfa == "BLEND": b.inputs["Alpha"].default_value = opaco; m.surface_render_method = "BLENDED"
    if emision: b.inputs["Emission Color"].default_value = (*lin(emision), 1); b.inputs["Emission Strength"].default_value = 1
    return m

def m_vidrio(): return material("vidrio", color="#8fb0b8", rug=.08, alfa="BLEND", opaco=.32, doble=True)
def m_luz(): return material("luz_farola", color="#fff1d0", rug=.4, emision="#ffd9a0")
def m_placa(): return material("placa_texto", rug=.5)


def ficha(nombre, alto, radio, rompible, tris, luz=None, caja=None, cables=None):
    """Guarda los datos de un tipo; mobiliario_comprobar.py los junta en mobiliario.json. Entrada en ejes de Blender, salida en ejes del juego.
    caja: (x0, y0, x1, y1) de la planta en Blender, para lo alargado, donde un circulo de colision no sirve."""
    d = {"alto": round(alto, 2), "radio_colision": radio, "rompible": rompible, "tris": tris, "luz": [round(luz[0], 3), round(luz[2], 3), round(-luz[1], 3)] if luz else None}
    if cables: d["cables"] = [[round(x, 3), round(z, 3), round(-y, 3)] for x, y, z in cables]      # puntos de donde cuelga cada cable
    if caja: d["caja"] = [caja[0], -caja[3], caja[2], -caja[1]]
    (OUT / "mobiliario_fichas").mkdir(exist_ok=True); (OUT / "mobiliario_fichas" / f"{nombre}.json").write_text(json.dumps(d), encoding="utf8")

def exportar(ob, nombre):
    bpy.ops.object.select_all(action="DESELECT"); ob.select_set(True); bpy.context.view_layer.objects.active = ob
    bpy.ops.export_scene.gltf(filepath=str(SALIDA / f"{nombre}.glb"), export_format="GLB", use_selection=True, export_yup=True, export_apply=False,
        export_vertex_color="ACTIVE", export_all_vertex_colors=False, export_texcoords=True, export_normals=True, export_animations=False,
        export_skins=False, export_morph=False, export_cameras=False, export_lights=False, export_image_format="AUTO")


# ---------- Imagenes ----------
def leer_png(ruta):
    """RGBA 0..1 con la fila 0 arriba, en los valores del archivo (sRGB)."""
    im = bpy.data.images.load(str(ruta)); im.colorspace_settings.name = "Non-Color"; im.alpha_mode = "CHANNEL_PACKED"
    w, h = im.size; a = np.empty(w * h * 4, np.float32); im.pixels.foreach_get(a); bpy.data.images.remove(im)
    return a.reshape(h, w, 4)[::-1].copy()

def guardar_png(ruta, a):
    """Guarda tal cual, tambien el color de los pixeles transparentes (Blender lo perderia)."""
    q = (np.clip(a, 0, 1) * 255 + .5).astype(np.uint8); h, w, c = q.shape
    # filtro 'Up' en todas las filas: comprime mucho mejor que sin filtro
    d = q.astype(np.int16); d[1:] -= q[:-1]; filas = np.concatenate([np.full((h, 1), 2, np.uint8), (d & 255).astype(np.uint8).reshape(h, -1)], 1)
    trozo = lambda t, b: struct.pack(">I", len(b)) + t + b + struct.pack(">I", zlib.crc32(t + b))
    pathlib.Path(ruta).write_bytes(b"\x89PNG\r\n\x1a\n" + trozo(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 6 if c == 4 else 2, 0, 0, 0)) + trozo(b"IDAT", zlib.compress(filas.tobytes(), 9)) + trozo(b"IEND", b""))

def dilatar(a, pasos=24):
    """Extiende el color de las hojas por la zona transparente para que no salgan bordes oscuros al reducir."""
    rgb = a[..., :3] * (a[..., 3:] > .35); w = (a[..., 3] > .35).astype(np.float32); med = rgb.sum((0, 1)) / max(1, w.sum())
    for _ in range(pasos):
        sr, sw = np.zeros_like(rgb), np.zeros_like(w)
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0), (1, 1), (-1, -1), (1, -1), (-1, 1)):
            sr += np.roll(rgb, (dy, dx), (0, 1)); sw += np.roll(w, (dy, dx), (0, 1))
        n = (w == 0) & (sw > 0); rgb[n] = sr[n] / sw[n][:, None]; w[n] = 1
    rgb[w == 0] = med
    return np.concatenate([rgb, a[..., 3:]], -1)

def render_alfa(ruta, ancho, alto, centro, escala, muestras=24):
    """Render ortografico de frente (desde -Y) con fondo transparente y luz blanca pareja: da color propio mas sombra suave."""
    sc = bpy.context.scene; sc.render.engine = "CYCLES"; sc.cycles.samples = muestras; sc.cycles.use_denoising = False; sc.cycles.device = "CPU"
    sc.cycles.max_bounces = 4; sc.cycles.transparent_max_bounces = 24; sc.cycles.pixel_filter_type = "BLACKMAN_HARRIS"
    sc.render.film_transparent = True; sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = ancho, alto, 100
    sc.view_settings.view_transform = "Standard"; sc.view_settings.look = "None"
    sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"
    w = bpy.data.worlds.new("w"); sc.world = w; w.node_tree.nodes["Background"].inputs[0].default_value = (1, 1, 1, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 1
    cd = bpy.data.cameras.new("c"); cd.type = "ORTHO"; cd.ortho_scale = escala; cd.clip_end = 200; cam = bpy.data.objects.new("c", cd); sc.collection.objects.link(cam)
    cam.location = (centro[0], centro[1] - 60, centro[2]); cam.rotation_euler = (math.pi / 2, 0, 0); sc.camera = cam
    sc.render.filepath = str(ruta); bpy.ops.render.render(write_still=True); bpy.data.objects.remove(cam); return leer_png(ruta)
