"""Un atlas por vecino, oclusión de proximidad, tres mallas con los mismos huesos y una marcha cíclica.
Uso: python blender/bl.py blender/scripts/personas_hornea.py p01 [--mapas] (reutiliza los mapas ya horneados).
"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from personas_malla import TRAB, FICHAS, activa, aligera, tris
from personas_materiales import viste
from personas_base import RAIZ, OUT
import bpy
import numpy as np
from mathutils import Quaternion, Matrix

N = 1024
# Prioridad en el atlas / triángulos en los niveles medio y lejano.
PARTES = {
    "cabeza": (1.10, 970, 212), "pelo": (.37, 370, 88), "ojos": (.22, 130, 40),
    "pestanas": (.12, 0, 0), "mano0": (.29, 210, 45), "mano1": (.29, 210, 45),
    "camisa": (.38, 150, 36), "chaqueta": (.73, 840, 214), "solapa": (.28, 120, 30),
    "pantalon": (1.06, 650, 170), "zapatos": (.40, 295, 80)
}


def unir(piezas, nombre):
    activa(piezas[0])
    for obj in piezas: obj.select_set(True)
    bpy.ops.object.join()
    obj = bpy.context.object
    obj.name = obj.data.name = nombre
    return obj


def atlas(piezas):
    # Las UV originales ya siguen la tela. Escalar las islas por pieza, dando prioridad al rostro.
    for i, (nombre, o) in enumerate(piezas.items()):
        me = o.data
        me.uv_layers[0].name = "Origen"
        uv = me.uv_layers.new(name="Atlas")
        me.uv_layers.active = uv
        for v, q in zip(uv.data, me.uv_layers["Origen"].data):
            v.uv = (q.uv.x * PARTES[nombre][0] + i*2, q.uv.y * PARTES[nombre][0])
    activa(next(iter(piezas.values())))
    for o in piezas.values(): o.select_set(True)
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.select_all(action="SELECT")
    bpy.ops.uv.pack_islands(rotate=False, margin=.003, shape_method='AABB', merge_overlap=True)
    bpy.ops.object.mode_set(mode="OBJECT")
    for o in piezas.values():
        uv = o.data.uv_layers["Atlas"]
        assert all(-.0001 <= x <= 1.0001 for q in uv.data for x in q.uv), o.name


def hornear(ide, piezas, materiales, detalle=False):
    # Sólo la malla ligera ocluye: sin los cuerpos duplicados de la escena de trabajo.
    s = bpy.context.scene
    s.render.engine = "CYCLES"
    s.cycles.samples = 2
    s.cycles.max_bounces = 0
    s.render.bake.use_clear = True
    mats = {}
    for k, o in piezas.items():
        mat = materiales["cuerpo" if k.startswith(("mano","cabeza")) else k]
        o.data.materials.clear()
        o.data.materials.append(mat)
        mats[mat.name] = mat
        o.data.uv_layers["Atlas"].active_render = True
    for m in mats.values():
        nt = m.node_tree
        uv = nt.nodes.new("ShaderNodeUVMap")
        uv.uv_map = "Origen"
        for node in nt.nodes:
            if node.type == "TEX_IMAGE" and not node.inputs[0].is_linked:
                nt.links.new(uv.outputs[0],node.inputs[0])
            if node.type == "NORMAL_MAP": node.uv_map = "Origen"
        dest = nt.nodes.new("ShaderNodeTexImage")
        dest.name = "Horno"
        nt.nodes.active = dest
    # Copia conjunta para que Cycles sólo borre la imagen una vez.
    copias = []
    for o in piezas.values():
        c = o.copy()
        c.data = o.data.copy()
        s.collection.objects.link(c)
        o.hide_render = True
        copias.append(c)
    modelo = unir(copias, "Horno")
    activa(modelo)
    canales = ("normal", "color", "alfa", "pbr") if detalle else ("normal", "color", "alfa")
    for canal in canales:
        print("Horneando", canal, flush=True)
        lado = 512 if canal == "pbr" else N
        im = bpy.data.images.new(canal, lado, lado, alpha=False, float_buffer=False, is_data=canal!="color")
        for m in mats.values():
            nt = m.node_tree
            nt.nodes["Horno"].image = im
            nt.nodes.active = nt.nodes["Horno"]
            if canal == "normal": continue
            bs = nt.nodes["Principled BSDF"]
            e = nt.nodes.new("ShaderNodeEmission")
            nt.links.new(e.outputs[0], nt.nodes["Material Output"].inputs[0])
            if canal == "pbr":
                # R piel, G rugosidad física del material y B tipo de fibra.
                k = next(k for k, v in materiales.items() if v == m)
                grupos = {"pelo": .57, "pestanas": .57, "ojos": .02, "zapatos": .26, "cuerpo": 0.}
                canales_rgb = nt.nodes.new("ShaderNodeCombineXYZ")
                canales_rgb.inputs[0].default_value = 1 if k == "cuerpo" else 0
                rugo = bs.inputs["Roughness"]
                if rugo.is_linked:
                    nt.links.new(rugo.links[0].from_socket, canales_rgb.inputs[1])
                else:
                    canales_rgb.inputs[1].default_value = rugo.default_value
                canales_rgb.inputs[2].default_value = grupos.get(k, 1.)
                nt.links.new(canales_rgb.outputs[0], e.inputs[0])
                continue
            if canal == "alfa":
                if bs.inputs["Alpha"].is_linked:
                    nt.links.new(bs.inputs["Alpha"].links[0].from_socket, e.inputs[0])
                continue
            ao = nt.nodes.new("ShaderNodeAmbientOcclusion")
            ao.samples = 10
            ao.inputs["Distance"].default_value = .16
            color = bs.inputs["Base Color"]
            if color.is_linked: nt.links.new(color.links[0].from_socket, ao.inputs["Color"])
            else: ao.inputs["Color"].default_value = color.default_value
            mix = nt.nodes.new("ShaderNodeMixRGB")
            mix.inputs[0].default_value = .54
            if color.is_linked: nt.links.new(color.links[0].from_socket, mix.inputs[1])
            else: mix.inputs[1].default_value = color.default_value
            nt.links.new(ao.outputs["Color"], mix.inputs[2])
            nt.links.new(mix.outputs[0], e.inputs[0])
        bpy.ops.object.bake(type="NORMAL" if canal=="normal" else "EMIT", uv_layer="Atlas", margin=max(2, lado//256), margin_type="EXTEND")
        im.filepath_raw = str(TRAB / f"{ide}_atlas_{canal}.png")
        im.file_format = "PNG"
        im.save()
    bpy.data.objects.remove(modelo, do_unlink=True)


def material(ide):
    def mapa(canal):
        im = bpy.data.images.load(str(TRAB / f"{ide}_atlas_{canal}.png"))
        if canal != 'color': im.colorspace_settings.name = 'Non-Color'
        return im
    color, alfa, normal = mapa("color"), mapa("alfa"), mapa("normal")
    a = np.empty(N*N*4,np.float32)
    b = np.empty_like(a)
    color.pixels.foreach_get(a)
    alfa.pixels.foreach_get(b)
    assert a[::4].max() > .08 and b[::4].mean() > .1, 'Horneado vacío'
    a[3::4] = b[::4]
    im = bpy.data.images.new(ide+"_albedo", N,N,alpha=True)
    im.pixels.foreach_set(a)
    im.pack()
    normal.pack()
    mat = bpy.data.materials.new(ide)
    mat.use_nodes = True
    mat.use_backface_culling = False
    nt = mat.node_tree
    bs = nt.nodes["Principled BSDF"]
    bs.inputs["Roughness"].default_value = .82
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = im
    nt.links.new(tex.outputs[0],bs.inputs["Base Color"])
    clip = nt.nodes.new("ShaderNodeMath")
    clip.operation = "GREATER_THAN"
    clip.inputs[1].default_value = .35
    nt.links.new(tex.outputs[1], clip.inputs[0])
    nt.links.new(clip.outputs[0], bs.inputs["Alpha"])
    nm = nt.nodes.new("ShaderNodeNormalMap")
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = normal
    nt.links.new(tex.outputs[0],nm.inputs[1])
    nt.links.new(nm.outputs[0],bs.inputs["Normal"])
    return mat


def niveles(piezas, arm, mat):
    for o in piezas.values():
        o.hide_render = False
        o.data.uv_layers.remove(o.data.uv_layers["Origen"])
        o.data.materials.clear()
        o.data.materials.append(mat)
        for g in list(o.vertex_groups):
            if g.name not in arm.data.bones: o.vertex_groups.remove(g)
    resultado = []
    for nivel in (2,1,0):
        objetos = []
        for k, o in piezas.items():
            if nivel:
                meta = PARTES[k][nivel]
                if not meta: continue
                c = o.copy()
                c.data = o.data.copy()
                bpy.context.scene.collection.objects.link(c)
                aligera(c, meta)
            else: c = o
            objetos.append(c)
        modelo = unir(objetos, "lod"+str(nivel))
        modelo.parent = arm
        modelo.modifiers.new("Esqueleto", "ARMATURE").object = arm
        bpy.ops.object.vertex_group_limit_total(group_select_mode='ALL',limit=4)
        bpy.ops.object.vertex_group_normalize_all(lock_active=False)
        assert all(any(g.weight > 0 for g in v.groups) for v in modelo.data.vertices), "Vértice sin huesos"
        print(modelo.name, tris(modelo), "triángulos", flush=True)
        resultado.append(modelo)
    return resultado


def marcha(arm):
    s = bpy.context.scene
    s.frame_start, s.frame_end = 1, 25
    s.render.fps = 24
    for frame in range(1,26,2):
        f = (frame-1)*math.pi/12
        for lado, fase in (("l",f),("r",f+math.pi)):
            paso = math.sin(fase)
            rodilla = .09 + .82*max(0,math.cos(fase-.3))**1.6
            for k, ang in (("thigh",.43*paso),("calf",-rodilla),("foot",rodilla-.43*paso),("upperarm",-.39*paso),("lowerarm",.14-.08*paso)):
                p = arm.pose.bones[k+"_"+lado]
                # El modelo original mira a -Y. Girar en el eje transversal de la armadura.
                r = p.bone.matrix_local.to_quaternion()
                p.rotation_quaternion = r.inverted() @ Quaternion((1,0,0),-ang) @ r
                p.keyframe_insert(data_path="rotation_quaternion",frame=frame)
    arm.animation_data.action.name = "andar"
    s.frame_set(1)


def detalle(ide, piezas):
    """Reutiliza las mismas islas del GLB. No modifica el modelo ni los atlas de 1K."""
    global TRAB, N
    materiales = viste(ide, FICHAS[ide], bpy.data.objects)
    TRAB = TRAB / 'atlas2k'
    TRAB.mkdir(exist_ok=True)
    N = 2048
    bpy.context.scene.render.threads_mode = 'FIXED'
    bpy.context.scene.render.threads = 4
    hornear(ide, piezas, materiales, True)
    mat = material(ide)
    salida = RAIZ / 'public' / 'assets' / 'modelos' / 'peatones'
    albedo = bpy.data.images[ide + '_albedo']
    albedo.filepath_raw = str(TRAB / (ide + '_atlas_color2k.png'))
    albedo.file_format = 'PNG'
    albedo.save()
    import shutil
    for origen, nombre in [('color2k', 'color2k'), ('normal', 'normal2k'), ('pbr', 'pbr')]:
        shutil.copyfile(TRAB / f'{ide}_atlas_{origen}.png', salida / f'{ide}_{nombre}.png')


def main(ide):
    bpy.ops.wm.open_mainfile(filepath=str(TRAB/f"{ide}_2.blend"))
    arm = bpy.data.objects["esqueleto"]
    piezas = {o.name.removesuffix("_b"):o for o in bpy.data.collections["Baja"].objects}
    bpy.data.collections["Alta"].hide_render = True
    atlas(piezas)
    if "--detalle" in sys.argv:
        detalle(ide, piezas)
        return
    if "--mapas" not in sys.argv:
        hornear(ide,piezas,viste(ide,FICHAS[ide],bpy.data.objects))
    for o in list(bpy.data.objects):
        if o != arm and o not in piezas.values(): bpy.data.objects.remove(o,do_unlink=True)
    modelos = niveles(piezas, arm, material(ide))
    arm.rotation_euler.z = math.pi
    arm.location.z = -min(v.co.z for v in modelos[-1].data.vertices)
    marcha(arm)
    activa(arm)
    for o in modelos: o.select_set(True)
    destino = RAIZ/"public"/"assets"/"modelos"/"peatones"/(ide+".glb")
    temporal = TRAB/(ide+".glb")
    bpy.ops.export_scene.gltf(filepath=str(temporal), export_format="GLB", export_yup=True, use_selection=True,
        export_skins=True, export_animations=True, export_animation_mode="ACTIVE_ACTIONS",
        export_force_sampling=False, export_rest_position_armature=True, export_image_format="AUTO", export_extras=False)
    temporal.replace(destino)
    arm.animation_data_clear()
    for p in arm.pose.bones: p.matrix_basis = Matrix.Identity(4)
    for o in modelos[:-1]: o.hide_set(True); o.hide_render=True
    bpy.ops.wm.save_as_mainfile(filepath=str(OUT/f"persona_{ide}.blend"),compress=True)


if __name__ == "__main__": main(sys.argv[sys.argv.index("--")+1])
