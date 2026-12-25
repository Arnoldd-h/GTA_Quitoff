"""Fotografia los hitos para las vallas (anuncios 0 a 3) con fondo transparente. Desde la raiz del proyecto:
python blender/bl.py blender/scripts/vallas_render.py <carpeta> <prueba|final> [clave ...]     (sin claves: los cuatro; deja <clave>_v.png)
Prueba = 35 % de tamano y 12 muestras; final = tamano completo y 28 muestras (unos 4 minutos los cuatro).
Las camaras se dan en el marco de cada fachada: x a la derecha, -y hacia quien mira, z arriba (metros)."""
import bpy, sys, os, math, pathlib, time
from math import sin, cos, radians
from mathutils import Vector, Matrix
RAIZ = pathlib.Path(__file__).resolve().parents[2]; GLB = RAIZ / "public" / "assets" / "modelos" / "hitos"
a = sys.argv[sys.argv.index("--") + 1:]; DEST, MODO, PED = pathlib.Path(a[0]).resolve(), a[1], a[2:]; DEST.mkdir(parents=True, exist_ok=True)

# org: origen y giro de la fachada (de los scripts hitos_*). sol: (azimut desde el frente, altura, color, fuerza). cielo: horizonte, medio, cenit, fuerza.
# vistas: camara, punto de mira, focal, (ancho, alto) finales, desplazamiento vertical de la optica
H = {
 "san_francisco": dict(org=(15.17, -24.52, -1.6, 60), suelo=-2.6, piso=(.16, .13, .11), sol=(-60, 13, (1, .50, .20), 11),
   cielo=((1, .50, .24), (.22, .36, .56), (.05, .13, .30), .62), vistas=dict(v=((-5, -46, -1.2), (15.5, 0, 12), 23, (2048, 1024), 0))),
 "virgen": dict(org=(0, 0, 0, 152), suelo=None, sol=(-62, 22, (1, .70, .40), 8.0),
   cielo=((.45, .65, .95), (.07, .24, .62), (.02, .09, .34), .8), vistas=dict(v=((-19, -24, 9), (0, 0, 29), 44, (1400, 1400), 0))),
 "basilica": dict(org=(-34, -47.55, 2.0, -38.7), suelo=-3, piso=(.12, .12, .11), sol=(-72, 28, (1, .66, .36), 9.5),
   cielo=((.80, .72, .50), (.25, .46, .44), (.05, .18, .20), .6), vistas=dict(v=((0, -66, 2), (0, 5, 52), 19, (2048, 1024), 0))),
 "palacio_cristal": dict(org=(3.8, 3.0, .9, 44.8), suelo=-1.0, piso=(.05, .02, .015), sol=(176, 8, (1, .55, .22), 6.0),
   cielo=((1, .50, .18), (.70, .20, .10), (.25, .07, .07), .32), vistas=dict(v=((7, -46, .3), (-1.5, 0, .3), 22, (2048, 1024), .15))),
}

def nodos(m): m.use_nodes = True; return m.node_tree
def mundo(c, dsol):
    """Cielo en degradado (solo para alumbrar y reflejar) con un halo calido del lado del sol."""
    w = bpy.data.worlds.new("cielo"); bpy.context.scene.world = w; t = nodos(w); N, L = t.nodes, t.links; N.clear()
    g = N.new("ShaderNodeTexCoord"); s = N.new("ShaderNodeSeparateXYZ"); r = N.new("ShaderNodeValToRGB"); L.new(g.outputs["Generated"], s.inputs[0]); L.new(s.outputs[2], r.inputs[0])
    e = r.color_ramp.elements; e[0].position, e[1].position = 0, .75; e[0].color, e[1].color = (*c[0], 1), (*c[2], 1); q = e.new(.24); q.color = (*c[1], 1)
    d = N.new("ShaderNodeVectorMath"); d.operation = "DOT_PRODUCT"; d.inputs[1].default_value = dsol; L.new(g.outputs["Generated"], d.inputs[0])
    p = N.new("ShaderNodeMath"); p.operation = "POWER"; p.use_clamp = True; p.inputs[1].default_value = 5; k = N.new("ShaderNodeMath"); k.operation = "MAXIMUM"; k.inputs[1].default_value = 0; L.new(d.outputs["Value"], k.inputs[0]); L.new(k.outputs[0], p.inputs[0])
    b, h, u, o = N.new("ShaderNodeBackground"), N.new("ShaderNodeBackground"), N.new("ShaderNodeAddShader"), N.new("ShaderNodeOutputWorld")
    L.new(r.outputs[0], b.inputs[0]); b.inputs[1].default_value = c[3]; h.inputs[0].default_value = (1, .55, .25, 1); L.new(p.outputs[0], h.inputs[1]); L.new(b.outputs[0], u.inputs[0]); L.new(h.outputs[0], u.inputs[1]); L.new(u.outputs[0], o.inputs[0])

def color_vertice(m, me):
    """El GLB trae el tinte en COLOR_0: si el importador no lo ha enchufado, se multiplica aqui."""
    t = m.node_tree; b = next((n for n in t.nodes if n.type == "BSDF_PRINCIPLED"), None)
    if not b or any(n.type in ("VERTEX_COLOR", "ATTRIBUTE") for n in t.nodes): return "ya"
    v = t.nodes.new("ShaderNodeVertexColor"); v.layer_name = me.color_attributes[0].name; x = t.nodes.new("ShaderNodeMix"); x.data_type = "RGBA"; x.blend_type = "MULTIPLY"; x.inputs[0].default_value = 1
    e = b.inputs["Base Color"]; A, B = x.inputs[6], x.inputs[7]
    if e.is_linked: t.links.new(e.links[0].from_socket, A)
    else: A.default_value = e.default_value
    t.links.new(v.outputs[0], B); t.links.new(x.outputs[2], e); return "puesto"

def cristal(m):
    """Vidrio que deja ver el cielo que se pinta despues (Transparent BSDF respeta el alfa)."""
    t = nodos(m); N, L = t.nodes, t.links; N.clear(); o = N.new("ShaderNodeOutputMaterial"); tr = N.new("ShaderNodeBsdfTransparent"); tr.inputs[0].default_value = (.93, .84, .72, 1)
    gl = N.new("ShaderNodeBsdfGlossy"); gl.inputs["Roughness"].default_value = .06; gl.inputs[0].default_value = (1, .93, .86, 1); tl = N.new("ShaderNodeBsdfTranslucent"); tl.inputs[0].default_value = (1, .62, .30, 1)
    f = N.new("ShaderNodeFresnel"); f.inputs[0].default_value = 1.5; a1, a2 = N.new("ShaderNodeMixShader"), N.new("ShaderNodeMixShader"); a1.inputs[0].default_value = .10
    L.new(tr.outputs[0], a1.inputs[1]); L.new(tl.outputs[0], a1.inputs[2]); L.new(f.outputs[0], a2.inputs[0]); L.new(a1.outputs[0], a2.inputs[1]); L.new(gl.outputs[0], a2.inputs[2]); L.new(a2.outputs[0], o.inputs[0])

for p in PED or list(H):
    k, _, vs = p.partition(":"); h = H[k]; t0 = time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
    bpy.ops.import_scene.gltf(filepath=str(GLB / f"{k}.glb"))
    for o in [o for o in sc.objects if o.name.startswith("lod1")]: bpy.data.objects.remove(o)
    ob = next(o for o in sc.objects if o.name.startswith("lod0")); est = {}
    for m in ob.data.materials:
        est[m.name] = color_vertice(m, ob.data); b = m.node_tree.nodes.get("Principled BSDF")
        if m.name.startswith("luz_"): b.inputs["Emission Strength"].default_value = 0
        if m.name.startswith("vidrio") and k == "palacio_cristal": cristal(m)
    ox, oy, oz, g = h["org"]; M = Matrix.Translation((ox, oy, oz)) @ Matrix.Rotation(radians(g), 4, "Z"); G = M.to_3x3()
    az, el, col, fz = h["sol"]; d = G @ Vector((sin(radians(az)) * cos(radians(el)), -cos(radians(az)) * cos(radians(el)), sin(radians(el)))); mundo(h["cielo"], d)
    s = bpy.data.objects.new("sol", bpy.data.lights.new("sol", "SUN")); s.data.energy = fz; s.data.color = col; s.data.angle = .02; s.rotation_euler = (-d).to_track_quat("-Z", "Y").to_euler(); sc.collection.objects.link(s)
    if h["suelo"] is not None:
        me = bpy.data.meshes.new("piso"); T = 900; z = oz + h["suelo"]; me.from_pydata([(-T, -T, z), (T, -T, z), (T, T, z), (-T, T, z)], [], [(0, 1, 2, 3)]); m = bpy.data.materials.new("piso"); b = nodos(m).nodes["Principled BSDF"].inputs
        b["Base Color"].default_value = (*h["piso"], 1); b["Roughness"].default_value = .55; me.materials.append(m); sc.collection.objects.link(bpy.data.objects.new("piso", me))
    c = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); sc.collection.objects.link(c); sc.camera = c; c.data.clip_end = 5000; c.data.sensor_fit = "HORIZONTAL"
    r = sc.render; r.engine = "CYCLES"; r.film_transparent = True; r.image_settings.file_format = "PNG"; r.image_settings.color_mode = "RGBA"; r.use_persistent_data = True
    y = sc.cycles; y.device = "CPU"; y.samples = 12 if MODO == "prueba" else 28; y.max_bounces = 4; y.transparent_max_bounces = 16; y.use_denoising = True; y.denoiser = "OPENIMAGEDENOISE"; y.sample_clamp_indirect = 4
    try: y.denoising_quality = "BALANCED"
    except Exception as x: print("sin calidad de denoise", x)
    sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"; sc.view_settings.exposure = h.get("exp", 0)
    print(k, est, f"carga {time.time() - t0:.0f}s")
    for v in (vs.split(",") if vs else h["vistas"]):
        t1 = time.time(); pc, pt, f, (W, A), sy = h["vistas"][v]; c.location = M @ Vector(pc); c.data.lens = f; c.data.shift_y = sy
        c.rotation_euler = (M @ Vector(pt) - c.location).to_track_quat("-Z", "Y").to_euler(); e = .35 if MODO == "prueba" else 1
        r.resolution_x, r.resolution_y = int(W * e), int(A * e); r.filepath = str(DEST / f"{k}_{v}.png"); bpy.ops.render.render(write_still=True); print("  ", v, r.resolution_x, r.resolution_y, f"{time.time() - t1:.0f}s")
