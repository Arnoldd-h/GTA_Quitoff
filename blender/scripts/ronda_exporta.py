"""Hornea y saca el tramo para el juego.  python blender/bl.py blender/scripts/ronda_exporta.py tramo [--rapido] [--piezas]
 1. monta casas, calle y piezas; reparte los planos grandes (paredes, calzada, aleros) en un mapa de 1024
 2. Cycles: cielo que ve cada punto (sombra ambiental) y luz de los faroles, al mapa; lo menudo, por vertice
 3. blender/out/ronda/t<tramo>.npz (mallas, copias, luces) y luz<tramo>_{ao,noche}.npy. Despues: python pipeline/11b_ronda.py
"""
import sys, pathlib, time; sys.path.insert(0,str(pathlib.Path(__file__).parent)); t0=time.time(); import ronda_obra; from ronda_construye import *; import ronda_calle
RAP="--rapido" in sys.argv; NL=1024; MU=(16,24) if RAP else (64,96)
def paso(t): print(f"[{time.time()-t0:6.1f}] {t}",flush=True)
TR=next(x for x in sys.argv[sys.argv.index("--")+1:] if not x.startswith("--")); MIAS=[k for k in TRAMOS[TR] if k in CASAS]; S0,S1=limites(TR); VEC=[k for k,v in RON["casas"].items() if k in CASAS and k not in MIAS and v["s"][1]>S0-14 and v["s"][0]<S1+14]
sc,OB,MA,P=monta(MIAS+VEC,(S0,S1)); VO={k:MA.pop(k) for k in VEC}; [OB.pop(k) for k in VEC]; paso(f"montado: {len(MIAS)} casas y {len(VEC)} vecinas")
# ---- 1. mapa de luz: un rectangulo por plano, en estantes
def arr(me,donde,que,n,tipo=np.float32): a=np.zeros(len(donde)*n,tipo); donde.foreach_get(que,a); return a.reshape(-1,n) if n>1 else a
R=[]; D={}
for k,ob in MA.items():
    me=ob.data; vi=arr(me,me.loops,"vertex_index",1,np.int32); V=arr(me,me.vertices,"co",3)[vi]; lt=arr(me,me.polygons,"loop_total",1,np.int32); N=arr(me,me.polygons,"normal",3); g=arr(me,me.attributes["grupo"].data,"value",1,np.int32); f=np.repeat(np.arange(len(lt)),lt); D[k]=dict(V=V,lt=lt,f=f,g=g,uv2=np.zeros((len(vi),2),np.float32))
    for q in range(1,g.max()+1):
        m=g==q; l=m[f];
        if not l.any(): continue
        n=N[m].mean(0); n/=np.linalg.norm(n); X=V[l]
        if abs(n[2])>.97: a=X[:,:2]-X[:,:2].mean(0); w,v=np.linalg.eigh(a.T@a); t=np.array([*v[:,1],0.]); b=np.cross(n,t)
        else: t=np.array([-n[1],n[0],0.]); t/=np.linalg.norm(t); b=np.cross(n,t)
        c2=np.stack([X@t,X@b],1); lo=c2.min(0); R.append([k,l,c2-lo,c2.max(0)-lo])
def estantes(d):
    T=[(int(np.ceil(r[3][0]*d))+3,int(np.ceil(r[3][1]*d))+3) for r in R]; giro=[h>w for w,h in T]; T=[(h,w) if g else (w,h) for (w,h),g in zip(T,giro)]; o=sorted(range(len(T)),key=lambda i:(-T[i][1],-T[i][0])); E=[]; S=[None]*len(T); y=0
    for i in o:
        w,h=T[i]
        if w>NL: return None
        for e in E:
            if e[1]>=h and e[2]+w<=NL: S[i]=(e[2],e[0]); e[2]+=w; break
        else:
            if y+h>NL: return None
            E.append([y,h,w]); S[i]=(0,y); y+=h
    return S,giro
d=30.
while (q:=estantes(d)) is None: d*=.985
S,giro=q; paso(f"mapa de luz: {len(R)} planos, {d:.1f} texeles por metro ({100/d:.1f} cm)")
for r,(x,y),g in zip(R,S,giro): p=r[2]*d+1.5; p=p[:,::-1] if g else p; D[r[0]]["uv2"][r[1]]=(p+[x,y])/NL
for k,ob in MA.items():
    me=ob.data; u=me.uv_layers.new(name="Luz"); u.data.foreach_set("uv",D[k]["uv2"].ravel()); me.color_attributes.new("Ao","FLOAT_COLOR","CORNER"); me.color_attributes.new("Noche","FLOAT_COLOR","CORNER")
# ---- 2. horneado
prepara(sc,64,64,MU[0],"CYCLES"); sc.cycles.use_denoising=False
try:
    pr=bpy.context.preferences.addons["cycles"].preferences
    for tipo in ("OPTIX","CUDA"):
        try: pr.compute_device_type=tipo; pr.get_devices()
        except Exception: continue
        dv=[x for x in pr.devices if x.type==tipo]
        if dv:
            for x in pr.devices: x.use=x.type==tipo
            sc.cycles.device="GPU"; paso("grafica "+dv[0].name+" "+tipo); break
except Exception as e: print("sin grafica",e)
w=bpy.data.worlds.new("w"); sc.world=w; w.use_nodes=True; w.light_settings.distance=14.; w.node_tree.nodes["Background"].inputs[1].default_value=0
im=bpy.data.images.new("hornea",NL,NL,alpha=True,float_buffer=True); BL_=bpy.data.materials.new("blanco"); BL_.use_nodes=True; b=BL_.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value=(.75,.75,.75,1); b.inputs["Specular IOR Level"].default_value=0; b.inputs["Roughness"].default_value=1; ni=BL_.node_tree.nodes.new("ShaderNodeTexImage"); ni.image=im; BL_.node_tree.nodes.active=ni
OSC=bpy.data.materials.new("gris"); OSC.use_nodes=True; OSC.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value=(.35,.35,.35,1)
# planos del mapa: un solo objeto, separado de lo demas
def separa(ob,k):
    """parte la malla en lo que va al mapa (con UV Luz) y lo que va por vertice"""
    r=[]
    for lm in (True,False):
        bm=bmesh.new(); bm.from_mesh(ob.data); g=bm.faces.layers.int["grupo"]; bmesh.ops.delete(bm,geom=[f for f in bm.faces if (f[g]>0)!=lm],context="FACES"); me=bpy.data.meshes.new(f"{k}_{'mapa' if lm else 'menudo'}"); bm.to_mesh(me); bm.free(); me.materials.clear(); me.materials.append(BL_); me.polygons.foreach_set("material_index",[0]*len(me.polygons)); o=bpy.data.objects.new(me.name,me); sc.collection.objects.link(o); r.append(o)
    return r
SEP={k:separa(ob,k) for k,ob in MA.items()}
for ob in MA.values(): ob.hide_render=True
luces=[l for s in OB.values() for l in s.luces]
for co in sc.collection.children:       # las piezas dan sombra; el vidrio de los faroles no
    if co.name=="Piezas": continue
    for o in co.objects:
        if o.name.startswith(("farol_","bandera","mastil")): o.hide_render=True
for o in VO.values():      # las vecinas: solo un cuerpo gris que tapa
    o.data.materials.clear(); o.data.materials.append(OSC); o.data.polygons.foreach_set("material_index",[0]*len(o.data.polygons))
# suelo generico alrededor, para que el cielo no entre por debajo
m=bpy.data.meshes.new("suelo"); c0=Vector(ronda_calle.sitio((S0+S1)/2,0,0)); gz=min(ronda_obra.suelo_s(S0),ronda_obra.suelo_s(S1))-1.6; m.from_pydata([(c0.x-90,c0.y-90,gz),(c0.x+90,c0.y-90,gz),(c0.x+90,c0.y+90,gz),(c0.x-90,c0.y+90,gz)],[],[(0,1,2,3)]); o=bpy.data.objects.new("suelo",m); m.materials.append(OSC); sc.collection.objects.link(o)
mapa=[a for a,_ in SEP.values()]
def encogida(me,nombre,f=.30,tope=.40,sube=.002):
    """Copia para hornear: caras sueltas, encogidas hacia su centro. En la esquina exacta siempre hay algo pegado y toda la cara saldria oscura. Las esquinas van en el mismo orden."""
    n=len(me.polygons); vi=arr(me,me.loops,"vertex_index",1,np.int32); V=arr(me,me.vertices,"co",3)[vi]; lt=arr(me,me.polygons,"loop_total",1,np.int32); N=arr(me,me.polygons,"normal",3); fa=np.repeat(np.arange(n),lt); C=np.stack([np.bincount(fa,V[:,k],n)/lt for k in range(3)],1)[fa]; d=C-V; L=np.maximum(np.linalg.norm(d,axis=1),1e-9)[:,None]; V=V+d*np.minimum(f,tope/L)+N[fa]*sube; ini=np.r_[0,np.cumsum(lt)]; m=bpy.data.meshes.new(nombre); m.from_pydata(V.tolist(),[],[tuple(range(ini[i],ini[i+1])) for i in range(n)]); m.materials.append(BL_); [m.color_attributes.new(q,"FLOAT_COLOR","CORNER") for q in ("Ao","Noche")]; o=bpy.data.objects.new(nombre,m); sc.collection.objects.link(o); o.visible_diffuse=o.visible_shadow=o.visible_transmission=o.visible_glossy=False; return o
def elige(l): bpy.ops.object.select_all(action="DESELECT"); [o.select_set(True) for o in l]; bpy.context.view_layer.objects.active=l[0]
ENC={k:encogida(b.data,b.name+"_h") for k,(_,b) in SEP.items() if len(b.data.polygons)}; menudo=list(ENC.values())
elige(mapa); bpy.ops.object.join(); mapa=bpy.context.view_layer.objects.active; mapa.data.uv_layers.active=mapa.data.uv_layers["Luz"]
bk=sc.render.bake; bk.margin=3; bk.use_clear=True
elige([mapa]); sc.cycles.samples=MU[0]; bpy.ops.object.bake(type="AO",target="IMAGE_TEXTURES",uv_layer="Luz",margin=3); A=np.array(im.pixels[:],np.float32).reshape(NL,NL,4); np.save(OUT/"ronda"/f"luz{TR}_ao.npy",A[...,[0,3]]); paso("sombra ambiental del mapa")
for o in menudo:
    me=o.data; me.color_attributes.active_color=me.color_attributes["Ao"]; elige([o]); sc.cycles.samples=24 if RAP else 48; bpy.ops.object.bake(type="AO",target="VERTEX_COLORS")
paso("sombra ambiental por vertice")
# luz de los faroles: colgados (hacia abajo) y de pared
FP=[(M,"p") for s in OB.values() for n,M,_ in s.inst if n=="farol_pared"]; L=[]
for M,_ in FP: q=M@Vector((0,-.36,.12)); luces.append((tuple(q),7.,.42))
for q,r,i in luces:
    d_=bpy.data.lights.new("f","SPOT" if r>9 else "POINT"); d_.energy=420*i; d_.shadow_soft_size=.10
    if r>9: d_.spot_size=radians(158); d_.spot_blend=.7
    o=bpy.data.objects.new("f",d_); o.location=q; sc.collection.objects.link(o); L.append(o)
elige([mapa]); sc.cycles.samples=MU[1]; sc.cycles.max_bounces=3; sc.cycles.sample_clamp_indirect=3; bpy.ops.object.bake(type="DIFFUSE",pass_filter={"DIRECT","INDIRECT"},target="IMAGE_TEXTURES",uv_layer="Luz",margin=3); A=np.array(im.pixels[:],np.float32).reshape(NL,NL,4); np.save(OUT/"ronda"/f"luz{TR}_noche.npy",A[...,:3].mean(2)); paso("luz de los faroles")
sc.cycles.samples=16 if RAP else 48
for o in menudo: me=o.data; me.color_attributes.active_color=me.color_attributes["Noche"]; elige([o]); bpy.ops.object.bake(type="DIFFUSE",pass_filter={"DIRECT","INDIRECT"},target="VERTEX_COLORS")
paso("luz de los faroles por vertice")
# ---- 3. mallas
def triangula(me,uv2=None,ao=None):
    """vertices por esquina sin repetir: posicion, normal, uv, color+material, uv del mapa, sombra"""
    me.calc_loop_triangles(); t=arr(me,me.loop_triangles,"loops",3,np.int32); vi=arr(me,me.loops,"vertex_index",1,np.int32); V=arr(me,me.vertices,"co",3)[vi]; N=np.zeros(len(vi)*3,np.float32); me.corner_normals.foreach_get("vector",N); N=N.reshape(-1,3); U=arr(me,me.uv_layers["UVMap"].data,"uv",2); C=arr(me,me.color_attributes["Col"].data,"color",4); mi=arr(me,me.polygons,"material_index",1,np.int32); lt=arr(me,me.polygons,"loop_total",1,np.int32); f=np.repeat(np.arange(len(lt)),lt); nom=[m.name.split(".")[0] for m in me.materials]; K=np.array([capa(n) for n in nom])[mi][f]; T=np.array([MAT[n][4] for n in nom])[mi][f]
    return dict(t=t,V=V,N=N,U=U,C=C[:,:3],K=K,T=T,f=f,lt=lt)
def lee(o,n): me=o.data; return arr(me,me.color_attributes[n].data,"color",4)[:,:3].mean(1)
SAL={}
for k,ob in MA.items():
    q=triangula(ob.data); d_=D[k]; lm=d_["g"][q["f"]]>0; ao=np.ones(len(q["f"]),np.float32); no=np.zeros(len(q["f"]),np.float32)
    if (~lm).any(): ao[~lm]=lee(ENC[k],"Ao"); no[~lm]=lee(ENC[k],"Noche")
    q.update(L=d_["uv2"],lm=lm,ao=ao,no=no,g=d_["g"][q["f"]]);
    for a,v in q.items(): SAL[f"casa_{k}_{a}"]=v
paso("mallas")
# piezas: sombra propia, con la pared detras y, en puertas y ventanas, dentro de su hueco. Solo si han cambiado desde la ultima vez
PIEZ=sorted({n for n,_ in P}); CA=OUT/"ronda"/"piezas.npz"; viejo=CA.exists() and CA.stat().st_mtime>max([f.stat().st_mtime for f in PIE.glob("*.glb")]+[(RAIZ/"blender"/"scripts"/"ronda_base.py").stat().st_mtime]) and "--piezas" not in sys.argv
if not viejo:
    SP={}
    for o in list(sc.collection.objects)+[x for co in sc.collection.children if co.name!="Piezas" for x in co.objects]: o.hide_render=True
    lib=bpy.data.collections["Piezas"]; lib.hide_viewport=False; lib.hide_render=False; w.light_settings.distance=1.1; sc.cycles.samples=16 if RAP else 40
    for (n,l),o in P.items():
        me=o.data; bb=np.array([v[:] for v in o.bound_box]); x0,y0,z0=bb.min(0); x1,y1,z1=bb.max(0); ex=[]
        if n.startswith(("puerta","ventana","porton","tienda")): F=[[(x0,-.34,z0),(x0,.1,z0),(x0,.1,z1),(x0,-.34,z1)],[(x1,-.34,z0),(x1,.1,z0),(x1,.1,z1),(x1,-.34,z1)],[(x0,-.34,z1),(x1,-.34,z1),(x1,.1,z1),(x0,.1,z1)],[(x0,-.34,z0),(x1,-.34,z0),(x1,.1,z0),(x0,.1,z0)],[(x0-2,-.34,z0-2),(x0,-.34,z0-2),(x0,-.34,z1+2),(x0-2,-.34,z1+2)],[(x1,-.34,z0-2),(x1+2,-.34,z0-2),(x1+2,-.34,z1+2),(x1,-.34,z1+2)]]
        elif n.startswith(("maceta","jardinera","bolardo","farol_campana","sumidero")): F=[[(-1,-1,z0-.001),(1,-1,z0-.001),(1,1,z0-.001),(-1,1,z0-.001)]] if not n.startswith("farol") else []
        else: F=[[(x0-2,.012,z0-2),(x1+2,.012,z0-2),(x1+2,.012,z1+2),(x0-2,.012,z1+2)]]
        if F: m=bpy.data.meshes.new("tapa"); m.from_pydata([p for f in F for p in f],[],[tuple(range(4*i,4*i+4)) for i in range(len(F))]); t=bpy.data.objects.new("tapa",m); m.materials.append(OSC); sc.collection.objects.link(t); ex.append(t)
        o.hide_render=False; h=encogida(me,"h",.30,.12,.0008); h.data.color_attributes.active_color=h.data.color_attributes["Ao"]; elige([h]); bpy.ops.object.bake(type="AO",target="VERTEX_COLORS"); o.hide_render=True; q=triangula(me); q["ao"]=lee(h,"Ao"); bpy.data.objects.remove(h)
        for t in ex: bpy.data.objects.remove(t)
        for a in ("t","V","N","U","C","K","T","ao"): SP[f"pieza_{n}_{l}_{a}"]=q[a]
    np.savez(CA,**SP); paso("sombra de las piezas")
# version lejana
ronda_obra.LEJOS[0]=True
for k in MA:
    s=ronda_calle.calle(S0,S1) if k=="calle" else ronda_calle.arco() if k=="arco" else CASAS[k](); s.inst=[]; o=s.objeto(); q=triangula(o.data)
    for a in ("t","V","N","U","C","K"): SAL[f"lejos_{k}_{a}"]=q[a]
paso("version lejana")
I=[(PIEZ.index(n),k,np.array(M,np.float64),c(ti)) for k,s in OB.items() for n,M,ti in s.inst]
np.savez(OUT/"ronda"/f"t{TR}.npz",casas=np.array(list(MA)),i_p=np.array([i[0] for i in I]),i_c=np.array([list(MA).index(i[1]) for i in I]),i_m=np.array([i[2] for i in I]),i_t=np.array([i[3] for i in I]),luces=np.array([[*q,r,i] for q,r,i in luces]),origen=np.array(RON["origen"]),texel=np.array(d),piezas=np.array(PIEZ),**SAL); paso("guardado")
