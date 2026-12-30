"""Construye el tramo piloto de La Ronda.  python blender/bl.py blender/scripts/ronda_construye.py [casa ...] [--vistas a,b] [--guarda]
Sin nombres hace todo: casas, calle, faroles y piezas. Deja blender/out/ronda_piloto.blend (editable: una coleccion por casa y las piezas como copias enlazadas)."""
import sys, pathlib, time; sys.path.insert(0,str(pathlib.Path(__file__).parent)); t0=time.time(); from ronda_casas2 import *; import ronda_calle
TRAMOS={k:v for k,v in RON["tramos"].items()}
def limites(t): c=[RON["casas"][k]["s"] for k in TRAMOS[t]]; a=min(x[0] for x in c); b=max(x[1] for x in c); v=sorted(min(RON["casas"][k]["s"][0] for k in q) for q in TRAMOS.values()); i=v.index(a); return (0. if i==0 else a),(400. if i==len(v)-1 else v[i+1])      # la calzada se reparte sin huecos
a=sys.argv[sys.argv.index("--")+1:]; op=[x for x in a if x.startswith("--")]; tr=[x[1:] for x in a if len(x)==2 and x[0]=="t" and x[1:] in TRAMOS]; cs=[x for x in a if x in CASAS]+[k for t in tr for k in TRAMOS[t] if k in CASAS] or list(CASAS)
def monta(cs,calle=(220.,277.),lod=0):
    """Devuelve (escena, {casa: Obra}, {casa: objeto})"""
    limpia(); P=lee_piezas((0,1)); sc=bpy.context.scene; lib=bpy.data.collections.new("Piezas"); sc.collection.children.link(lib)
    for (n,l),o in P.items(): lib.objects.link(o); o.hide_render=True
    OB={}; MA={}
    L=[CASAS[k]() for k in cs]+([ronda_calle.calle(*calle)] if calle else [])
    if "beige" in cs: L.append(ronda_calle.arco())
    for s in L:
        co=bpy.data.collections.new(s.n); sc.collection.children.link(co); ob=s.objeto(); co.objects.link(ob); OB[s.n]=s; MA[s.n]=ob
        for i,(n,M,ti) in enumerate(s.inst): q=bpy.data.objects.new(f"{n}.{s.n}.{i}",P[(n,lod)].data); q.matrix_world=M; q.color=(*c(ti),1); co.objects.link(q)
    lib.hide_viewport=True; return sc,OB,MA,P
if __name__=="__main__":
    s_=[RON["casas"][k]["s"] for k in cs]; sc,OB,MA,P=monta(cs,(min(q[0] for q in s_)-1,max(q[1] for q in s_)+1)); tot=0
    for k,s in OB.items(): pi=sum(tris(P[(n,0)].data) for n,_,_ in s.inst); tot+=s.tris()+pi; print(f"{k:10s} casa {s.tris():6d}  piezas {len(s.inst):3d} con {pi:6d}")
    print("total triangulos",tot,"en",round(time.time()-t0,1),"s"); sol(sc,3.4,-28,50,f=.75)
    def foto(n,pos,mira,lente=24,w=1100,h=760,expo=-.2): k=camara(sc,pos,mira,lente); prepara(sc,w,h,20,expo=expo); sc.render.filepath=str(TRA/f"v_{n}.png"); bpy.ops.render.render(write_still=True)
    def alzado(k,sal=None):
        """La fachada de frente, sin perspectiva, a 60 pixeles por metro"""
        s=OB[k]; W=s.W; M=Matrix.Translation((s.a[0],s.a[1],s.z0))@Matrix.Rotation(radians(s.giro),4,"Z"); H=13.; k2=camara(sc,M@Vector((W/2,-3.4,H/2-1)),M@Vector((W/2,0,H/2-1)),50); k2.data.type="ORTHO"; k2.data.ortho_scale=max(W+1,H); prepara(sc,int((W+1)*60),int(H*60),20,expo=-.1); sc.render.filepath=str(TRA/f"a_{k}.png"); bpy.ops.render.render(write_still=True)
    for x in op:
        if x=="--alzados": [alzado(k) for k in cs]
        if x.startswith("--vista="):
            for v in x[8:].split("/"): n,q=v.split(":"); q=list(map(float,q.split(","))); foto(n,ronda_calle.sitio(*q[:3]),ronda_calle.sitio(*q[3:6]),q[6] if len(q)>6 else 24)
    if "--guarda" in op: bpy.ops.wm.save_as_mainfile(filepath=str(OUT/("ronda_t"+"".join(tr)+".blend" if tr else "ronda.blend")),compress=True)
    print("fin",round(time.time()-t0,1),"s")
