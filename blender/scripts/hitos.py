"""Construye, exporta y fotografia hitos.  python blender/bl.py blender/scripts/hitos.py basilica virgen ... [--sinfoto]
Deja <clave>.glb, blender/out/hito_<clave>.blend, blender/out/hitos_info/<clave>.json y renders en la carpeta temporal."""
import sys, pathlib, tempfile, warnings; warnings.filterwarnings("ignore"); sys.path.insert(0,str(pathlib.Path(__file__).parent))
from hitos_base import *
import hitos_goticos, hitos_monumentos, hitos_coloniales, hitos_modernos
import numpy as np, time
HITOS=json.load(open(RAIZ/"datos"/"hitos.json",encoding="utf8")); SAL=RAIZ/"public"/"assets"/"modelos"/"hitos"; OUT=RAIZ/"blender"/"out"
TMP=pathlib.Path(tempfile.gettempdir())/"quito"/"hitos"; TMP.mkdir(parents=True,exist_ok=True)
FUN={}
for m in (hitos_goticos,hitos_monumentos,hitos_coloniales,hitos_modernos): FUN.update(m.FUN)
def compacta(ruta):
    """Pasa COLOR_0 de 3 float a 4 bytes normalizados (glTF basico): menos disco y menos memoria de video."""
    import struct
    b=ruta.read_bytes(); n=struct.unpack("<I",b[12:16])[0]; j=json.loads(b[20:20+n]); B=b[28+n:]; V=[B[v.get("byteOffset",0):v.get("byteOffset",0)+v["byteLength"]] for v in j["bufferViews"]]
    for a in {p["attributes"]["COLOR_0"] for m in j["meshes"] for p in m["primitives"]}:
        A=j["accessors"][a]; k={"VEC3":3,"VEC4":4}[A["type"]]; assert A["componentType"]==5126
        q=np.frombuffer(V[A["bufferView"]],np.float32,A["count"]*k).reshape(-1,k)[:,:3]; r=np.full((len(q),4),255,np.uint8); r[:,:3]=np.clip(q*255+.5,0,255); V[A["bufferView"]]=r.tobytes()
        A.update(componentType=5121,type="VEC4",normalized=True); A.pop("min",0); A.pop("max",0)
    o=0; D=b""
    for v,d in zip(j["bufferViews"],V): d+=b"\0"*(-len(d)%4); v["byteOffset"]=o; v["byteLength"]=len(d); o+=len(d); D+=d
    j["buffers"]=[{"byteLength":len(D)}]; t=json.dumps(j,separators=(",",":")).encode(); t+=b" "*(-len(t)%4)
    ruta.write_bytes(struct.pack("<III",0x46546C67,2,28+len(t)+len(D))+struct.pack("<II",len(t),0x4E4F534A)+t+struct.pack("<II",len(D),0x004E4942)+D)
def terreno(h, r, rebaje=None):
    """Trozo de relieve real (misma triangulacion que el juego), solo para las fotos."""
    d=np.load(RAIZ/"datos"/"terreno.npz"); x0,z0,H=float(d["x0"]),float(d["z0"]),d["H"]; cx,cz=h["centro_xz"]; i0,i1=int((cx-r-x0)/8),int((cx+r-x0)/8)+2; j0,j1=int((cz-r-z0)/8),int((cz+r-z0)/8)+2
    V=[(x0+i*8-cx,-(z0+j*8-cz),float(H[j,i])-h["suelo_y"]) for j in range(j0,j1) for i in range(i0,i1)]; n=i1-i0
    if rebaje is not None:   # simula el relieve rebajado dentro de la huella (estadio)
        from hitos_base import desplaza
        from hitos_goticos import ccw
        q=desplaza(ccw(h['huellas'][0]),4); den=lambda x,y: sum(((q[i][1]>y)!=(q[i-1][1]>y)) and x<(q[i-1][0]-q[i][0])*(y-q[i][1])/(q[i-1][1]-q[i][1])+q[i][0] for i in range(len(q)))%2
        V=[(x,y,min(z,rebaje) if den(x,y) else z) for x,y,z in V]
    F=[f for j in range(j1-j0-1) for i in range(n-1) for a in [j*n+i] for f in ((a,a+n,a+n+1),(a,a+n+1,a+1))]
    me=bpy.data.meshes.new("suelo"); me.from_pydata(V,[],F); o=bpy.data.objects.new("suelo",me); m=bpy.data.materials.new("suelo"); m.use_nodes=True
    m.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value=(.13,.14,.11,1); m.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value=1; me.materials.append(m); bpy.context.scene.collection.objects.link(o); return o
def fotos(k, h, l0, l1, info):
    sc=bpy.context.scene; sc.render.engine="BLENDER_EEVEE"; sc.eevee.taa_render_samples=12; sc.render.resolution_x=sc.render.resolution_y=560; sc.view_settings.view_transform="AgX"; sc.view_settings.look="AgX - Medium High Contrast"; sc.view_settings.exposure=.35
    for m in bpy.data.materials:
        b=m.node_tree.nodes.get("Principled BSDF") if m.use_nodes else None
        if b and m.name.startswith("luz_"): b.inputs["Emission Strength"].default_value=0
    w=bpy.data.worlds.new("w"); sc.world=w; w.use_nodes=True; w.node_tree.nodes["Background"].inputs[0].default_value=(.42,.60,.90,1); w.node_tree.nodes["Background"].inputs[1].default_value=.75
    P=np.array([v.co[:] for v in l0.data.vertices]); lo,hi=P.min(0),P.max(0); lo[2]=max(lo[2],-3); cen=(lo+hi)/2; R=float(np.linalg.norm(hi-lo))/2
    fr=info["frente"]; s=bpy.data.objects.new("sol",bpy.data.lights.new("sol","SUN")); s.data.energy=4.2; s.data.angle=.02; s.data.color=(1,.95,.86); s.rotation_euler=Vector((-cos(radians(fr+48)),-sin(radians(fr+48)),-1.1)).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(s)
    terreno(h,max(60,R*1.8),info.get('rebaje')); cam=bpy.data.objects.new("cam",bpy.data.cameras.new("cam")); sc.collection.objects.link(cam); sc.camera=cam; cam.data.lens=50; cam.data.clip_end=5000
    vs=info.get("vistas") or [(38,16,1.0,None),(0,4,.95,None),(205,42,1.05,None)]
    for i,(az,el,f,obj) in enumerate(vs+[(38,16,1.0,None)]):
        l0.hide_render=i==len(vs); l1.hide_render=not l0.hide_render
        t=Vector(obj) if obj else Vector(cen); d=R*2.95*f; a=radians(fr+az); e=radians(el)
        if not obj:
            f=Vector((-cos(a)*cos(e),-sin(a)*cos(e),-sin(e))); u=f.cross(Vector((0,0,1))).normalized(); v=u.cross(f); Q=(P-np.array(t[:])); A,B,C=Q@np.array(u[:]),Q@np.array(v[:]),Q@np.array(f[:]); tg=.36*.93
            A=A-(A.max()+A.min())/2; mb=(B.max()+B.min())/2; t=t+u*float((Q@np.array(u[:])).max()+(Q@np.array(u[:])).min())/2+v*float(mb); d=float(max((np.abs(A)/tg-C).max(),(np.abs(B-mb)/tg-C).max()))
        cam.location=t+Vector((cos(a)*cos(e),sin(a)*cos(e),sin(e)))*d; cam.rotation_euler=(t-cam.location).to_track_quat('-Z','Y').to_euler(); sc.render.filepath=str(TMP/f"{k}_{i}.png"); bpy.ops.render.render(write_still=True)
def hacer(k, foto=True):
    bpy.ops.wm.read_factory_settings(use_empty=True); import hitos_base; hitos_base._mat.clear(); t=time.time(); h=HITOS[k]
    M0,M1=Malla(),Malla(True); info=FUN[k](M0,M1,h); l0,l1=M0.objeto("lod0",info.get("rayos",12)),M1.objeto("lod1",6)
    zs=[v[2] for v in M0.V]; alto=max(zs)
    rec=dict(alto=round(alto,2),tris=M0.tris(),tris_lod1=M1.tris(),colision=[[round(q,2) for e,n in p for q in (e,-n)] for p in info["colision"]])
    bpy.ops.object.select_all(action="DESELECT"); l0.select_set(True); l1.select_set(True); SAL.mkdir(parents=True,exist_ok=True)
    bpy.ops.export_scene.gltf(filepath=str(SAL/f"{k}.glb"),export_format="GLB",use_selection=True,export_yup=True,export_apply=False,export_animations=False,export_vertex_color="ACTIVE",export_all_vertex_colors=False,export_tangents=False,export_image_format="AUTO",export_jpeg_quality=80,export_cameras=False,export_lights=False)
    compacta(SAL/f"{k}.glb"); l1.hide_render=True; bpy.ops.wm.save_as_mainfile(filepath=str(OUT/f"hito_{k}.blend"),compress=True)
    (OUT/"hitos_info").mkdir(exist_ok=True); json.dump(rec,open(OUT/"hitos_info"/f"{k}.json","w")); mats=[m.name for m in l0.data.materials]
    t1=time.time()
    if foto: fotos(k,h,l0,l1,info)
    if getattr(M0,"zonas",0): print("  zonas",M0.zonas)
    print(f"{k}: alto {alto:.1f} zmin {min(zs):.1f} tris {rec['tris']} / {rec['tris_lod1']} mats {mats} glb {(SAL/f'{k}.glb').stat().st_size/1e6:.2f} MB  modelo {t1-t:.0f}s fotos {time.time()-t1:.0f}s")
if __name__=="__main__":
    a=sys.argv[sys.argv.index("--")+1:]
    for k in [x for x in a if not x.startswith("--")]: hacer(k,"--sinfoto" not in a)
