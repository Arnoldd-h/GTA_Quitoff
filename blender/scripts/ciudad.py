"""Paso 2: arma blender/out/quito_ciudad.blend. Uso: blender -b --factory-startup -P blender/scripts/ciudad.py"""
import bpy, json, numpy as np; from pathlib import Path
R=Path(__file__).resolve().parents[2]; S=np.load(R/"datos"/"ciudad_blender.npz"); bpy.ops.wm.read_factory_settings(use_empty=True); esc=bpy.context.scene; esc.unit_settings.system="METRIC"
def col(n,p=None): c=bpy.data.collections.new(n); (p or esc.collection).children.link(c); return c
def mat(n,c,r=.9): m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value=(*c,1); b.inputs["Roughness"].default_value=r; m.diffuse_color=(*c,1); return m
def malla(n,v,f,m,c):
    me=bpy.data.meshes.new(n); me.vertices.add(len(v)); me.vertices.foreach_set("co",v.ravel()); tri=f[:,3]<0; lt=np.where(tri,3,4); ls=np.r_[0,np.cumsum(lt)[:-1]]; li=f.ravel(); li=li[li>=0]
    me.loops.add(len(li)); me.loops.foreach_set("vertex_index",li); me.polygons.add(len(f)); me.polygons.foreach_set("loop_start",ls); me.polygons.foreach_set("loop_total",lt); me.update(calc_edges=True); me.validate()
    [me.materials.append(x) for x in m]; o=bpy.data.objects.new(n,me); c.objects.link(o); return o
o=malla("Terreno",S["ter_v"],S["ter_f"],[mat("Terreno",(.16,.2,.09))],col("Terreno")); o.data.shade_smooth()
c=col("Calles"); malla("Calles asfalto",S["via_v"],S["via_f"],[mat("Asfalto",(.045,.045,.05))],c); malla("Calles adoquín",S["ado_v"],S["ado_f"],[mat("Adoquín",(.16,.14,.12))],c); malla("Peatonal",S["pie_v"],S["pie_f"],[mat("Vereda",(.4,.38,.35))],c)
TON=[(.72,.68,.6),(.8,.78,.74),(.62,.5,.36),(.74,.6,.42),(.55,.56,.58),(.7,.45,.32),(.66,.7,.68)]; M=[mat(f"Edificio {i+1}",t) for i,t in enumerate(TON)]; c=col("Edificios")
for k in sorted(q[:-2] for q in S.files if q.startswith("edi_") and q.endswith("_v")):
    f=S[k+"_f"]; o=malla("Edificios "+k[4:].replace("_",", "),S[k+"_v"],f,M,c); o.data.shade_flat(); o.data.polygons.foreach_set("material_index",S[k+"_c"][f[:,0]].astype(np.int32))
RELIEVE=dict(muro=.7,sillar=.6,teja=.9,pizarra=.8,hormigon=.7)      # el cesped va sin relieve
def textura(m):
    """Los GLB no llevan las imagenes por dentro: cada material dice en "tex" cual de las compartidas usa (ver pipeline/11_hitos.py)."""
    N,U=m.node_tree.nodes,m.node_tree.links; b=N["Principled BSDF"]; q=b.inputs["Base Color"]; color=q.links[0].from_socket if q.links else None
    def img(t,esp): i=N.new("ShaderNodeTexImage"); i.image=bpy.data.images.load(str(R/"public"/"assets"/"hitos"/f"{m['tex']}_{t}.jpg"),check_existing=True); i.image.colorspace_settings.name=esp; return i.outputs["Color"]
    x=N.new("ShaderNodeMix"); x.data_type="RGBA"; x.blend_type="MULTIPLY"; x.inputs[0].default_value=1; U.new(img("c","sRGB"),x.inputs[6])
    if color: U.new(color,x.inputs[7])
    else: x.inputs[7].default_value=q.default_value
    U.new(x.outputs[2],q)
    if m["tex"] in RELIEVE: n=N.new("ShaderNodeNormalMap"); n.uv_map="UVMap"; n.inputs["Strength"].default_value=RELIEVE[m["tex"]]; U.new(img("n","Non-Color"),n.inputs["Color"]); U.new(n.outputs["Normal"],b.inputs["Normal"])
c=col("Lugares emblemáticos")
for h in json.loads(str(S["hitos"])):
    g=R/"public"/"assets"/"modelos"/"hitos"/(h["k"]+".glb")
    if not g.exists(): print("falta",h["k"]); continue
    a=set(bpy.data.objects); am=set(bpy.data.materials); bpy.ops.import_scene.gltf(filepath=str(g)); [textura(m) for m in bpy.data.materials if m not in am and "tex" in m]; nu=[o for o in bpy.data.objects if o not in a]; s=col(h["n"],c); e=bpy.data.objects.new(h["n"],None); s.objects.link(e); e.empty_display_size=20; e.location=(h["x"],-h["z"],h["y"])
    for o in nu:
        for q in list(o.users_collection): q.objects.unlink(o)
        s.objects.link(o)
        if o.parent is None: o.parent=e
        if "lod1" in o.name.lower(): o.hide_render=True; o.hide_set(True)      # version simplificada, solo para el juego
l=bpy.data.lights.new("Sol","SUN"); l.energy=4.2; l.angle=.01; s=bpy.data.objects.new("Sol",l); s.rotation_euler=(.85,.1,.9); esc.collection.objects.link(s); w=bpy.data.worlds.new("Cielo"); esc.world=w; w.use_nodes=True; w.node_tree.nodes["Background"].inputs[0].default_value=(.42,.6,.85,1); w.node_tree.nodes["Background"].inputs[1].default_value=.32
def cam(n,p,t,mm):
    from mathutils import Vector; d=bpy.data.cameras.new(n); d.lens=mm; d.clip_end=12000; d.clip_start=1; o=bpy.data.objects.new(n,d); o.location=p; o.rotation_euler=(Vector(t)-Vector(p)).to_track_quat("-Z","Y").to_euler(); esc.collection.objects.link(o); return o
v=next(h for h in json.loads(str(S["hitos"])) if h["k"]=="virgen"); b=next(h for h in json.loads(str(S["hitos"])) if h["k"]=="basilica")
esc.camera=cam("Desde El Panecillo",(v["x"]+60,-v["z"]-420,v["y"]+190),(b["x"],-b["z"],b["y"]+10),38); cam("Centro",(b["x"]-330,-b["z"]-420,b["y"]+190),(b["x"],-b["z"],b["y"]+25),35)
for a in ("BLENDER_EEVEE","BLENDER_EEVEE_NEXT"):
    try: esc.render.engine=a; break
    except TypeError: pass
esc.render.resolution_x,esc.render.resolution_y=1280,720; esc.view_settings.view_transform="AgX"; esc.view_settings.look="AgX - Medium High Contrast"
bpy.ops.file.pack_all()
for i in bpy.data.images:      # rutas relativas: el archivo no debe guardar las carpetas de este equipo
    p="//../../public/assets/hitos/"+Path(i.filepath_raw.replace("\\","/")).name
    for x in [i,*i.packed_files]: k="filepath_raw" if x is i else "filepath"; setattr(x,k,"_"*1000); setattr(x,k,p)
bpy.ops.wm.save_as_mainfile(filepath=str(R/"blender"/"out"/"quito_ciudad.blend"),compress=True); print("OBJETOS",len(bpy.data.objects))
import sys
if "--foto" in sys.argv:
    for o in [q for q in bpy.data.objects if q.type=="CAMERA"]: esc.camera=o; esc.render.filepath=str(R/"blender"/"out"/("vista_"+o.name.split()[-1]+".png")); bpy.ops.render.render(write_still=True)
