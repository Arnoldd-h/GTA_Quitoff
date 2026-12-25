"""Renderiza los GLB exportados. Uso: python blender/bl.py blender/scripts/vehiculos_render.py <vehiculos|peatones> carpeta tipo[:vista,vista] ...
Vistas: 34 (tres cuartos delante), 34t (detras), lado, frente, cola, cerca, lod."""
import bpy, sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from vehiculos_base import RAIZ, limpiar
from mathutils import Vector
a = sys.argv[sys.argv.index("--") + 1:]
clase, dest, tipos = a[0], a[1], a[2:]
HDR = os.path.join(os.path.dirname(bpy.app.binary_path), "5.0", "datafiles", "studiolights", "world", "courtyard.exr")
DIR = {"paso": (-1, .45, .12), "34": (-.78, 1, .42), "34d": (.78, 1, .42), "34t": (.80, -1, .50), "lado": (-1, 0, .10), "ladod": (1, 0, .10), "frente": (0, 1, .10), "cola": (0, -1, .12), "cerca": (-.75, .75, .55), "arriba": (0.01, 0.0, 1), "lod": (-.78, 1, .42)}
TINTES = dict(sedan=(.16, .24, .34), hatchback=(.04, .16, .38), suv=(.10, .11, .12), camioneta=(.55, .56, .57), camion=(.7, .7, .7), moto=(.45, .03, .02), deportivo=(.75, .22, .01))
for arg in tipos:
    tipo, _, vistas = arg.partition(":")
    limpiar(); sc = bpy.context.scene
    bpy.ops.import_scene.gltf(filepath=os.path.join(RAIZ, "public", "assets", "modelos", clase, tipo + ".glb"))
    lod = [o for o in sc.objects if o.name.startswith("lod1")]
    todo = [o for o in sc.objects if o.type == "MESH"]
    normal = [o for o in todo if o not in lod]
    P = [o.matrix_world @ Vector(v) for o in normal for v in o.bound_box]
    lo, hi = Vector([min(p[i] for p in P) for i in range(3)]), Vector([max(p[i] for p in P) for i in range(3)])
    for m in bpy.data.materials:
        if m.name.startswith("pintura") and not m.name.startswith("pintura_fija") and tipo in TINTES:
            m.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (*TINTES[tipo], 1)
    w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
    nt = w.node_tree; bg = nt.nodes.get("Background") or nt.nodes.new("ShaderNodeBackground")
    t = nt.nodes.new("ShaderNodeTexEnvironment"); t.image = bpy.data.images.load(HDR); nt.links.new(t.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = .9
    out = nt.nodes.get("World Output") or nt.nodes.new("ShaderNodeOutputWorld"); nt.links.new(bg.outputs[0], out.inputs[0])
    s = bpy.data.objects.new("sol", bpy.data.lights.new("sol", "SUN")); s.data.energy = 2.5; s.data.angle = .02; s.rotation_euler = (.6, -.5, .3); sc.collection.objects.link(s)
    me = bpy.data.meshes.new("suelo"); T = 60; me.from_pydata([(-T, -T, 0), (T, -T, 0), (T, T, 0), (-T, T, 0)], [], [(0, 1, 2, 3)])
    g = bpy.data.objects.new("suelo", me); sc.collection.objects.link(g)
    mg = bpy.data.materials.new("suelo"); mg.use_nodes = True; b = mg.node_tree.nodes["Principled BSDF"].inputs; b["Base Color"].default_value = (.16, .16, .165, 1); b["Roughness"].default_value = .9; me.materials.append(mg)
    cam = bpy.data.objects.new("c", bpy.data.cameras.new("c")); sc.collection.objects.link(cam); sc.camera = cam; cam.data.lens = 60; cam.data.clip_end = 500
    sc.render.engine = "BLENDER_EEVEE"; sc.eevee.taa_render_samples = 16
    sc.render.resolution_x, sc.render.resolution_y = (760, 460) if clase == "vehiculos" else (400, 620)
    sc.view_settings.view_transform = "AgX"; sc.render.image_settings.file_format = "PNG"
    for v in (vistas or "34,34t,lado,frente").split(","):
        if v == "paso":   # postura de caminar con el UV 'parte', igual que hara el shader
            o = todo[0]; me = o.data; uv = me.uv_layers[1].data; id_ = {}
            for l in me.loops: id_[l.vertex_index] = round(uv[l.index].uv.x * 8 - .5)
            for q in me.vertices:
                k = id_[q.index]
                if not k: continue
                g = {1: 28, 2: -28, 3: -24, 4: 24}[k] * math.pi / 180; z0 = .92 if k < 3 else 1.42
                y, z = (q.co.y, q.co.z - z0); q.co.y, q.co.z = y * math.cos(g) - z * math.sin(g), z0 + y * math.sin(g) + z * math.cos(g)
        for o in todo: o.hide_render = (o in lod) != (v == "lod")
        d = Vector(DIR[v]).normalized(); c = (lo + hi) / 2
        if v == "cerca": c = Vector((c.x, hi.y * .55, hi.z * .55))
        cam.rotation_euler = (-d).to_track_quat("-Z", "Y").to_euler()
        bpy.context.view_layer.update()
        # encuadre: distancia minima para que quepa la caja
        M = cam.matrix_world.to_3x3().inverted(); fx = 18 / cam.data.lens; fy = fx * sc.render.resolution_y / sc.render.resolution_x
        if sc.render.resolution_y > sc.render.resolution_x: fy = 18 / cam.data.lens; fx = fy * sc.render.resolution_x / sc.render.resolution_y
        dist = 0
        for x in (lo.x, hi.x):
            for y in (lo.y, hi.y):
                for z in (lo.z, hi.z):
                    q = M @ (Vector((x, y, z)) - c); dist = max(dist, q.z + max(abs(q.x) / fx, abs(q.y) / fy))
        cam.location = c + d * dist * (.80 if (v[0] == "3" or v == "lod") and clase == "vehiculos" and hi.y - lo.y < 7 else 1.0 if v != "cerca" else .42)
        sc.render.filepath = os.path.join(dest, f"{tipo}_{v}.png"); bpy.ops.render.render(write_still=True)
