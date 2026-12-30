"""Base comun de La Ronda dentro de Blender: materiales, lectura de las piezas de Sculta, UV en metros y sombra de contacto por vertice."""
import bpy, bmesh, math, json, pathlib, re, numpy as np
from mathutils import Matrix, Vector
RAIZ=pathlib.Path(__file__).resolve().parents[2]; TEX=RAIZ/"blender"/"out"/"ronda"/"tex"; PIE=RAIZ/"blender"/"out"/"ronda"/"piezas"; OUT=RAIZ/"blender"/"out"; TRA=RAIZ/"blender"/"trabajo"/"ronda"
CAPAS={n:(k,e) for k,(n,e) in enumerate(json.load(open(TEX/"capas.json"))["capas"])}; ROT={k:tuple(v) for k,v in json.load(open(TEX/"capas.json"))["rotulos"].items()}
def c(h): v=[int(h[i:i+2],16)/255 for i in (1,3,5)]; return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in v)
# material: capa de textura (o codigo sin textura, desde 16), color propio (sRGB), rugosidad, metal, se tine
SIN={"vidrio":16,"luz":17,"hierro":18,"hoja":19,"tela":20,"loza":21,"oscuro":22,"liso":23}
MAT={"cal":("cal","#efece4",.86,0,0),"cal_t":("cal","#ffffff",.86,0,1),"champeado_t":("champeado","#ffffff",.9,0,1),"madera":("madera","#7a4526",.55,0,0),"madera_t":("madera","#ffffff",.55,0,1),"piedra":("andesita","#73706c",.88,0,0),"piedra_t":("andesita","#ffffff",.88,0,1),
 "sillar_t":("sillar","#ffffff",.88,0,1),"mamposteria_t":("mamposteria","#ffffff",.8,0,1),"teja_t":("teja","#ffffff",.88,0,1),"adoquin_t":("adoquin","#ffffff",.75,0,1),"losa_t":("losa","#ffffff",.75,0,1),"ladrillo_t":("ladrillo","#ffffff",.8,0,1),"ladrillo_muro_t":("ladrillo_muro","#ffffff",.86,0,1),"rotulo":("rotulo","#ffffff",.45,0,0),"laja_t":("laja","#ffffff",.75,0,1),
 "vidrio":("vidrio","#1b2327",.08,0,0),"luz":("luz","#ffe2b0",.3,0,0),"hierro":("hierro","#26262a",.45,.6,0),"laton":("hierro","#a07a3c",.4,.8,0),"hoja":("hoja","#4d6a2c",.6,0,0),"hoja_c":("hoja","#6f8a3a",.6,0,0),"flor":("hoja","#cc2a38",.6,0,0),"flor_t":("hoja","#ffffff",.6,0,1),"tela_t":("tela","#ffffff",.9,0,1),"tela":("tela","#ffffff",.9,0,0),"loza":("loza","#2a2422",.2,0,0),"barro":("liso","#a4583a",.8,0,0),"oscuro":("oscuro","#0c0b0c",1,0,0),"liso_t":("liso","#ffffff",.6,0,1)}
MEDIA={k:tuple(v) for k,v in json.load(open(RAIZ/"datos"/"ronda1k"/"medias.json")).items()}
def lin(m,h):
    """Color lineal que hay que poner para que el material m se vea, de media, del color h (blanco = la textura tal cual)"""
    q=MAT[m][0]; e=c(h); return tuple(min(1.,x) for x in e) if h.startswith("#ffffff") or q not in MEDIA or q=="rotulo" else tuple(min(1.,x/k) for x,k in zip(e,MEDIA[q]))
def capa(m): q=MAT[m][0]; return CAPAS[q][0] if q in CAPAS else SIN[q]
def escala(m): q=MAT[m][0]; return CAPAS[q][1] if q in CAPAS else 1.
_m={}
def material(n):
    """Material de Blender con la misma idea que el del juego: textura casi blanca por color del vertice (Col) y, si se tine, por el color del objeto."""
    if n in _m and n in bpy.data.materials: return _m[n]
    m=bpy.data.materials.new(n); m.use_nodes=True; T=m.node_tree; L=T.links; b=next(x for x in T.nodes if x.type=="BSDF_PRINCIPLED"); q,col,ru,me,ti=MAT[n]; b.inputs["Roughness"].default_value=ru; b.inputs["Metallic"].default_value=me; _m[n]=m; m.use_backface_culling=False
    v=T.nodes.new("ShaderNodeVertexColor"); v.layer_name="Col"; sal=v.outputs[0]
    def por(a,d): x=T.nodes.new("ShaderNodeMix"); x.data_type="RGBA"; x.blend_type="MULTIPLY"; x.inputs[0].default_value=1; L.new(a,x.inputs[6]); L.new(d,x.inputs[7]); return x.outputs[2]
    if q in CAPAS:
        i=T.nodes.new("ShaderNodeTexImage"); i.image=bpy.data.images.load(str(TEX/f"{q}_c.jpg"),check_existing=True); j=T.nodes.new("ShaderNodeTexImage"); j.image=bpy.data.images.load(str(TEX/f"{q}_n.jpg"),check_existing=True); j.image.colorspace_settings.name="Non-Color"
        nm=T.nodes.new("ShaderNodeNormalMap"); nm.uv_map="UVMap"; L.new(j.outputs[0],nm.inputs["Color"]); L.new(nm.outputs[0],b.inputs["Normal"]); u=T.nodes.new("ShaderNodeUVMap"); u.uv_map="UVMap"; L.new(u.outputs[0],i.inputs[0]); L.new(u.outputs[0],j.inputs[0]); sal=por(i.outputs[0],sal)
    if ti: o=T.nodes.new("ShaderNodeObjectInfo"); sal=por(sal,o.outputs["Color"])
    L.new(sal,b.inputs["Base Color"])
    if n=="luz": b.inputs["Emission Color"].default_value=(1,.75,.4,1); b.inputs["Emission Strength"].default_value=.6
    return m
def limpia():
    bpy.ops.wm.read_factory_settings(use_empty=True); _m.clear()
def uv_caja(me, giro=None):
    """UV por proyeccion en metros segun la normal de cada cara; la escala la fija el material. En vertical, v = altura."""
    n=len(me.polygons); N=np.zeros(n*3,np.float32); me.polygons.foreach_get("normal",N); N=N.reshape(-1,3); mi=np.zeros(n,np.int32); me.polygons.foreach_get("material_index",mi); lt=np.zeros(n,np.int32); me.polygons.foreach_get("loop_total",lt); f=np.repeat(np.arange(n),lt); vi=np.zeros(len(me.loops),np.int32); me.loops.foreach_get("vertex_index",vi); P=np.zeros(len(me.vertices)*3,np.float32); me.vertices.foreach_get("co",P); P=P.reshape(-1,3)[vi]; N=N[f]
    ne=np.array([1/escala(m.name.split(".")[0]) for m in me.materials],np.float32)[mi][f]; pl=np.abs(N[:,2])>.985; T=np.stack([-N[:,1],N[:,0],np.zeros(len(N))],1); T/=np.maximum(np.linalg.norm(T,axis=1),1e-6)[:,None]; T[pl]=[1,0,0]; B=np.cross(N,T); B[pl]=[0,1,0]; uv=me.uv_layers.get("UVMap") or me.uv_layers.new(name="UVMap"); uv.data.foreach_set("uv",np.stack([(P*T).sum(1)*ne,(P*B).sum(1)*ne],1).astype(np.float32).ravel())
def suaviza(me,ang=38): me.polygons.foreach_set("use_smooth",[True]*len(me.polygons)); me.set_sharp_from_angle(angle=math.radians(ang))
def normales(me,ang=34):
    """Normal de cada esquina: media de las caras vecinas que se doblan menos de ang, pesada por su area. Lo plano queda plano y lo torneado, suave."""
    me.update(); n=len(me.polygons); N=np.zeros(n*3); me.polygons.foreach_get("normal",N); N=N.reshape(-1,3); A=np.zeros(n); me.polygons.foreach_get("area",A); lt=np.zeros(n,np.int32); me.polygons.foreach_get("loop_total",lt); f=np.repeat(np.arange(n),lt); vi=np.zeros(len(me.loops),np.int32); me.loops.foreach_get("vertex_index",vi); o=np.argsort(vi,kind="stable"); cu=np.bincount(vi,minlength=len(me.vertices)); ini=np.r_[0,np.cumsum(cu)]; S=np.zeros((len(vi),3)); k=math.cos(math.radians(ang)); m=cu.max(); T=np.full((len(cu),m),-1); T[np.repeat(np.arange(len(cu)),cu),np.arange(len(o))-np.repeat(ini[:-1],cu)]=f[o]
    for j in range(m): q=T[vi,j]; v=q>=0; w=((N[q]*N[f]).sum(1)>k)&v; S+=N[q]*(A[q]*w)[:,None]
    S/=np.maximum(np.linalg.norm(S,axis=1),1e-12)[:,None]; me.polygons.foreach_set("use_smooth",[True]*n); me.normals_split_custom_set(S.tolist())
def color(me,f=None):
    """Capa Col: color propio del material; f(material) puede cambiarlo."""
    n=len(me.polygons); mi=np.zeros(n,np.int32); me.polygons.foreach_get("material_index",mi); lt=np.zeros(n,np.int32); me.polygons.foreach_get("loop_total",lt); K=np.array([[*lin(m.name.split(".")[0],MAT[m.name.split(".")[0]][1]),1.] for m in me.materials],np.float32); a=me.color_attributes.get("Col") or me.color_attributes.new("Col","FLOAT_COLOR","CORNER"); a.data.foreach_set("color",np.repeat(K[mi],lt,0).ravel()); me.color_attributes.active_color=a
def hojas(seed,n,r,alto,cuelga=0.,flores=6,ancho=0.,tam=1.):
    """Mata de geranio: hojas redondas dobladas por el nervio y cabezuelas de flor. Devuelve vertices, caras y material de cada cara."""
    R=np.random.default_rng(seed); V=[]; F=[]; M=[]
    def hoja(p,d,t,mat,fuera=None):
        d=d/np.linalg.norm(d); a=np.cross(d,[0,0,1.]); a=a/max(1e-6,np.linalg.norm(a)); b=np.cross(a,d); o=len(V); q=t*.5; V.extend([p,p+d*q*.9+a*q*1.05+b*q*.22,p+d*t*1.02-b*q*.10,p+d*q*.9-a*q*1.05+b*q*.22]); n_=np.cross(V[o+2]-V[o],V[o+3]-V[o+1]); q_=(p if fuera is None else fuera)*[1,1,.0]+[0,0,.10]; F.extend([(o,o+1,o+2),(o,o+2,o+3)] if n_@q_>0 else [(o,o+2,o+1),(o,o+3,o+2)]); M.extend([mat]*2)
    for i in range(n):
        an=i*2.39996+R.uniform(-.4,.4); u=np.array([np.cos(an),np.sin(an),0.]); q=((i+.5)/n)**.55; cx=np.array([R.uniform(-ancho,ancho),0,0.]); z=alto*(1-.8*q*q)*R.uniform(.55,1.05)-cuelga*max(0,q-.55)*R.uniform(.5,2.2); hoja(cx+u*r*q*.95+np.array([0,0,z]),u*R.uniform(.5,1.1)+np.array([0,0,R.uniform(-.15,.75)])+R.normal(0,.22,3),R.uniform(.065,.115)*tam,"hoja" if R.random()<.7 else "hoja_c")
    for i in range(flores):
        an=R.uniform(0,2*np.pi); u=np.array([np.cos(an),np.sin(an),0.]); q=R.uniform(.05,.95); p=np.array([R.uniform(-ancho,ancho),0,0.])+u*r*q*.9+np.array([0,0,alto*R.uniform(.95,1.35)*(1-.45*q)-cuelga*max(0,q-.6)]); o=len(V); s=np.array([.004,0,0]); V.extend([p-u*r*q*.4-np.array([0,0,alto*.5])-s,p-u*r*q*.4-np.array([0,0,alto*.5])+s,p]); F.append((o,o+1,o+2)); M.append("hoja")
        for k in range(6): a=k*2.4; e=np.array([np.cos(a),np.sin(a),.35+.5*(k%2)]); hoja(p+np.array([0,0,-.01]),e,R.uniform(.038,.055)*tam,"flor")
    return V,F,M
PLANTAS={"maceta_loza":dict(z=.24,n=70,r=.24,alto=.34,flores=7),"maceta_colgada":dict(z=.09,n=64,r=.22,alto=.24,cuelga=.22,flores=7),"maceta_barro":dict(z=.16,n=40,r=.15,alto=.20,flores=5,tam=.85),"jardinera":dict(z=.15,n=90,r=.15,alto=.20,ancho=.27,cuelga=.10,flores=12,tam=.9)}
def tela(L,A,cols,seed,nu=9,nv=7,cae=1.):
    """Bandera quieta colgada de un mastil inclinado (0,0,0)->(0,-.62,1.30): se recoge en pliegues. cols: lista de (hasta que fraccion del ancho, color)."""
    R=np.random.default_rng(seed); V=[]; F=[]; K=[]; e=np.array([0,-.43,.90]); e/=np.linalg.norm(e); fr=[0]+[c_[0] for c_ in cols]; bv=sorted(set(list(np.linspace(0,1,nv))+fr)); f0=R.uniform(0,6)
    for j,b in enumerate(bv):
        for i in range(nu):
            a=i/(nu-1); p0=e*(1.40-A*b); f=math.sin(math.pi*min(1,a*1.25)); x=(b-.5)*.34*f+.075*math.sin(a*7+f0+b*5.5)*a**.5; y=-.05*math.cos(b*6.3+a*3+f0)*a; V.append((x,p0[1]*(1-.45*a)+y,p0[2]-L*a*(1-.22*b)))
    n=nu
    for j in range(len(bv)-1):
        m=(bv[j]+bv[j+1])/2; col=next(c_[1] for c_ in cols if m<=c_[0])
        for i in range(nu-1): F.append((j*n+i,j*n+i+1,(j+1)*n+i+1,(j+1)*n+i)); K.append(col)
    return V,F,K
BANDERAS={"bandera_quito":(1.05,.62,[(.5,"#1f3f9a"),(1.,"#c3202c")],3),"bandera_ecuador":(1.15,.70,[(.5,"#f2c81e"),(.75,"#20408f"),(1.,"#c3202c")],5)}
def lee_piezas(lods=(0,1)):
    """Importa los GLB de Sculta y junta cada pieza (pieza__material) en un objeto por nivel de detalle. Devuelve {(pieza,lod): objeto}"""
    D={}
    for lod in lods:
        for f in sorted(PIE.glob(f"*_{lod}.glb")):
            antes=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=str(f)); nue=[o for o in bpy.data.objects if o not in antes]; bpy.context.view_layer.update()
            for o in nue:
                if o.type!="MESH": continue
                n=re.sub(r"\.\d+$","",o.name)
                if "__" not in n: continue
                p,m=n.split("__"); D.setdefault((p,lod),[]).append((o,m))
            for o in nue:
                if o.type!="MESH" or "__" not in o.name: o["_borra"]=1
    for m in bpy.data.materials: m.name="_"+m.name   # las de Sculta: se cambian por las nuestras
    R={}
    for (p,lod),l in D.items():
        bm=bmesh.new(); mats=[];
        for o,m in l:
            me=o.data.copy(); me.transform(o.matrix_world); k=len(mats); mats.append(m); n0=len(bm.faces); bm.from_mesh(me); bm.faces.ensure_lookup_table()
            for i in range(n0,len(bm.faces)): bm.faces[i].material_index=k
        bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5)
        if p in PLANTAS:
            q=dict(PLANTAS[p]); z=q.pop("z"); q["tam"]=q.get("tam",1.)*(1. if lod==0 else 1.7); q["n"]=int(q["n"]*(1 if lod==0 else .30)); q["flores"]=max(2,int(q["flores"]*(1 if lod==0 else .5))); V,F,M=hojas(len(p)*7,**q)
            for m in ("hoja","hoja_c","flor"):
                if m not in mats: mats.append(m)
            vs=[bm.verts.new((v[0],v[1],v[2]+z)) for v in V]
            for f,m in zip(F,M): g=bm.faces.new([vs[i] for i in f]); g.material_index=mats.index(m)
        me=bpy.data.meshes.new(f"{p}_{lod}"); bm.to_mesh(me); bm.free()
        for m in mats: me.materials.append(material(m))
        normales(me,34); uv_caja(me); color(me); ob=bpy.data.objects.new(f"{p}_{lod}",me); R[(p,lod)]=ob
    for lod in lods:
        for n,(L,A,cols,sd) in BANDERAS.items():
            V,F,K=tela(L,A,cols,sd,9 if lod==0 else 5,6 if lod==0 else 3); F=F+[tuple(f[::-1]) for f in F]; K=K+K; me=bpy.data.meshes.new(f"{n}_{lod}"); me.from_pydata([tuple(v) for v in V],[],F); me.materials.append(material("tela")); suaviza(me,180); uv_caja(me); color(me); a=me.color_attributes["Col"]; a.data.foreach_set("color",np.repeat(np.array([[*c(k),1.] for k in K],np.float32),[len(p.vertices) for p in me.polygons],0).ravel()); R[(n,lod)]=bpy.data.objects.new(f"{n}_{lod}",me)
    for o in list(bpy.data.objects):
        if o.name not in {q.name for q in R.values()}: bpy.data.objects.remove(o,do_unlink=True)
    for m in list(bpy.data.materials):
        if m.name not in MAT: bpy.data.materials.remove(m)
    return R
def tris(me): me.calc_loop_triangles(); return len(me.loop_triangles)
def sol(sc,e=3.2,az=35,el=52,cielo=(.55,.68,.92),f=.7):
    w=bpy.data.worlds.new("cielo"); sc.world=w; w.use_nodes=True; w.node_tree.nodes["Background"].inputs[0].default_value=(*cielo,1); w.node_tree.nodes["Background"].inputs[1].default_value=f; l=bpy.data.objects.new("sol",bpy.data.lights.new("sol","SUN")); l.data.energy=e; l.data.angle=.012; l.data.color=(1,.94,.84); l.rotation_euler=Vector((-math.sin(math.radians(az))*math.cos(math.radians(el)),math.cos(math.radians(az))*math.cos(math.radians(el)),-math.sin(math.radians(el)))).to_track_quat("-Z","Y").to_euler(); sc.collection.objects.link(l); return l
def camara(sc,pos,mira,lente=35):
    k=bpy.data.objects.new("cam",bpy.data.cameras.new("cam")); k.data.lens=lente; k.data.clip_end=2000; k.location=pos; k.rotation_euler=(Vector(mira)-Vector(pos)).to_track_quat("-Z","Y").to_euler(); sc.collection.objects.link(k); sc.camera=k; return k
def prepara(sc,w,h,muestras=24,motor="BLENDER_EEVEE",expo=0.):
    sc.render.engine=motor; sc.render.resolution_x=w; sc.render.resolution_y=h; sc.view_settings.view_transform="AgX"; sc.view_settings.look="AgX - Medium High Contrast"; sc.view_settings.exposure=expo; sc.render.image_settings.file_format="PNG"
    if motor=="BLENDER_EEVEE": sc.eevee.taa_render_samples=muestras; sc.eevee.use_raytracing=False
    else: sc.cycles.samples=muestras; sc.cycles.use_denoising=True; sc.cycles.max_bounces=4
