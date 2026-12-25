"""Vista previa: importa GLB ya exportados y los pone en fila.
Uso: mobiliario_ver.py salida1.png nombre1 nombre2 ... + salida2.png nombre3 ...   (opciones por grupo: atras, solo34, cerca)"""
import sys, pathlib; sys.path.insert(0, str(pathlib.Path(__file__).parent))
from mobiliario_base import *
def vista(a):
    sal = a[0]; op = {x for x in a[1:] if x in ('atras', 'solo34', 'cerca')}; noms = [x for x in a[1:] if x not in op]
    limpiar(); sc = bpy.context.scene; esq = []; x = 0
    def caja_mundo(obs): bpy.context.view_layer.update(); q = [o.matrix_world @ Vector(c) for o in obs for c in o.bound_box]; return [min(v[i] for v in q) for i in range(3)], [max(v[i] for v in q) for i in range(3)]
    for n in noms:
        antes = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=str(SALIDA / f"{n}.glb")); obs = [o for o in bpy.data.objects if o not in antes]
        lo, hi = caja_mundo(obs); dx = x - lo[0]
        for o in obs:
            if o.parent is None: o.location.x += dx
        esq += [(x if i & 1 else x + hi[0] - lo[0], lo[1] if i & 2 else hi[1], max(0, lo[2]) if i & 4 else hi[2]) for i in range(8)]; x += hi[0] - lo[0] + max(.35, .06 * (hi[2] - lo[2]))
    if "cerca" not in op:   # persona de 1.72 m como escala
        p = Pieza(); p.torno([(.10, 0), (.16, .5), (.22, 1.35), (.08, 1.48), (.11, 1.6), (.02, 1.72)], "#3d6fa8", 10, x=x + .2); p.objeto("persona", [material("azul")]); esq += [(x + .4, 0, 1.72)]
    me = bpy.data.meshes.new("s"); me.from_pydata([(-400, -400, 0), (400, -400, 0), (400, 400, 0), (-400, 400, 0)], [], [(0, 1, 2, 3)]); me.materials.append(material("suelo", color="#8d8d88", rug=.95)); sc.collection.objects.link(bpy.data.objects.new("s", me))
    w = bpy.data.worlds.new("w"); sc.world = w; w.node_tree.nodes["Background"].inputs[0].default_value = (.50, .66, .95, 1); w.node_tree.nodes["Background"].inputs[1].default_value = .75
    l = bpy.data.lights.new("sol", "SUN"); l.energy = 3.2; l.color = (1, .95, .87); l.angle = .02; o = bpy.data.objects.new("sol", l); o.rotation_euler = (math.radians(42), 0, math.radians(-38)); sc.collection.objects.link(o)
    sc.render.engine = "BLENDER_EEVEE"; sc.eevee.taa_render_samples = 24; sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"
    sc.render.resolution_x, sc.render.resolution_y = 1000, 560; sc.render.image_settings.file_format = "PNG"
    cd = bpy.data.cameras.new("c"); cd.angle = math.radians(24); cam = bpy.data.objects.new("c", cd); sc.collection.objects.link(cam); sc.camera = cam; ims = []
    vistas = [(.62, -1, .28)] if "solo34" in op else [(.62, -1, .28), (-.5, 1, .3) if "atras" in op else (0, -1, .05)]
    for d in vistas:
        d = Vector(d).normalized(); cam.rotation_euler = d.to_track_quat("Z", "Y").to_euler(); bpy.context.view_layer.update()
        loc, _ = cam.camera_fit_coords(bpy.context.evaluated_depsgraph_get(), [c for e in esq for c in e]); cam.location = loc + d * .04 * (loc - Vector(esq[0])).length
        sc.render.filepath = sal; bpy.ops.render.render(write_still=True); ims.append(leer_png(sal)[..., :3])
    guardar_png(sal, np.concatenate(ims, 0)); print("vista", sal, noms)

g = [[]]
for x in args(): g.append([]) if x == '+' else g[-1].append(x)
for a in g: vista(a)
