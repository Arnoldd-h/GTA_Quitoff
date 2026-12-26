"""Relee los GLB de hitos, los compara con docs/CONTRATO.md y junta hitos_info.json. Python del sistema (numpy, shapely):
python blender/scripts/hitos_comprobar.py"""
import json, struct, pathlib, sys, math, numpy as np
from shapely.geometry import Polygon, MultiPoint, LineString, Point
from shapely.ops import unary_union
from shapely.affinity import scale
sys.stdout.reconfigure(encoding="utf8")
R=pathlib.Path(__file__).resolve().parents[2]; D=R/"public"/"assets"/"modelos"/"hitos"; H=json.load(open(R/"datos"/"hitos.json",encoding="utf8")); I=R/"blender"/"out"/"hitos_info"
PALACIO=[(-27.9,1.1),(-1.4,-23.4),(29.7,9.8),(3.2,34.3)]   # via 31144711: el contorno entero; la huella de hitos.json solo trae la nave
ALTO=dict(basilica=85.5,virgen=41,iqon=133,circasiana=8)   # alturas con dato publicado; la de la Basilica, medida en fotos
PASO=dict(circasiana=([(-8*math.cos(math.radians(64)),-8*math.sin(math.radians(64))),(8*math.cos(math.radians(64)),8*math.sin(math.radians(64)))],0),
          santo_domingo=([(-17,-10),(-3,-27)],-.8))         # eje de paso en metros de Blender y cota del suelo
T={5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32}; C={"SCALAR":1,"VEC2":2,"VEC3":3,"VEC4":4}
def glb(p):
    b=p.read_bytes(); m,v,l=struct.unpack("<III",b[:12]); assert m==0x46546C67 and v==2 and l==len(b),"cabecera"; n=struct.unpack("<I",b[12:16])[0]; j=json.loads(b[20:20+n]); B=b[28+n:]
    def acc(i):
        a=j["accessors"][i]; w=j["bufferViews"][a["bufferView"]]; k=C[a["type"]]; return np.frombuffer(B,T[a["componentType"]],a["count"]*k,w.get("byteOffset",0)+a.get("byteOffset",0)).reshape(-1,k)
    return j,B,acc
info={}; malos=0
for k,h in H.items():
    p=D/f"{k}.glb"; E=[]
    if not p.exists(): print("FALTA",k); malos+=1; continue
    j,B,acc=glb(p); r=json.load(open(I/f"{k}.json")); info[k]=r; nod={n["name"]:n for n in j["nodes"]}; mats=[m["name"] for m in j["materials"]]
    if set(nod)!={"lod0","lod1"}: E.append(f"nodos {list(nod)}")
    if any(t in n for n in nod.values() for t in ("translation","rotation","scale","matrix")): E.append("nodo con transformacion")
    raro=set(j.get("extensionsUsed",[]))-{"KHR_materials_emissive_strength"}
    if raro: E.append(f"extensiones {raro}")
    G={}
    for n,o in nod.items():
        ps=j["meshes"][o["mesh"]]["primitives"]; V=[];F=[];o_=0
        for q in ps:
            if "COLOR_0" not in q["attributes"]: E.append(f"{n} sin color")
            v=acc(q["attributes"]["POSITION"]); f=acc(q["indices"]).reshape(-1,3).astype(int)+o_; V.append(v); F.append(f); o_+=len(v)
        G[n]=(np.vstack(V),np.vstack(F),{q["material"] for q in ps})
    V,F,M=G["lod0"]; t0,t1=len(F),len(G["lod1"][1])
    if t0>(28000 if k=="basilica" else 25000): E.append(f"lod0 {t0} tris")
    if t1>800: E.append(f"lod1 {t1} tris")
    if len(M)>6: E.append(f"lod0 {len(M)} materiales")
    if len(G["lod1"][2])!=1: E.append("lod1 con varios materiales")
    r["tris"],r["tris_lod1"]=t0,t1   # manda lo que hay en el archivo (el exportador quita triangulos degenerados)
    if abs(V[:,1].max()-r["alto"])>.02: E.append("alto de info distinto")
    if k in ALTO and abs(r["alto"]-ALTO[k])>.05*ALTO[k]: E.append(f"alto {r['alto']} frente a {ALTO[k]}")
    if k!="estadio" and V[:,1].min()>h["suelo_min"]-1.45: E.append(f"zocalo solo hasta {V[:,1].min():.2f}, pide {h['suelo_min']-1.5:.2f}")
    if k=="estadio" and V[:,1].min()>h["suelo_min"]-1.45: E.append("zocalo")
    d=np.abs(G["lod1"][0].max(0)-V.max(0)).max(),np.abs(G["lod1"][0].min(0)-V.min(0)).max()
    if max(d)>max(6,.12*np.ptp(V,axis=0).max()): E.append(f"lod1 difiere {max(d):.1f} m")
    mb=p.stat().st_size/1e6
    if mb>3: E.append(f"{mb:.2f} MB")
    for im in j.get("images",[]):
        w=j["bufferViews"][im["bufferView"]]; d_=B[w["byteOffset"]:w["byteOffset"]+w["byteLength"]]; from PIL import Image; import io; s=Image.open(io.BytesIO(d_)).size
        if max(s)>1024: E.append(f"imagen {s}")
    # orientacion: la planta debe parecerse a la huella (z = -norte) mas que a su reflejo
    ori="-"
    if k=="palacio_cristal": h=dict(h,huellas=[PALACIO])
    if h["huellas"]:
        hu=unary_union([Polygon([(e,-n) for e,n in q]).buffer(0) for q in h["huellas"]]); Q=V[F][:,:,[0,2]]; ar=np.abs((Q[:,1,0]-Q[:,0,0])*(Q[:,2,1]-Q[:,0,1])-(Q[:,2,0]-Q[:,0,0])*(Q[:,1,1]-Q[:,0,1]))/2; ca=unary_union([Polygon(q).buffer(.02) for q in Q[ar>.3]])
        iou=lambda a,b:a.intersection(b).area/a.union(b).area; a,b=iou(ca,hu),iou(ca,scale(hu,1,-1,origin=(0,0))); ori=f"{a:.2f}/{b:.2f}"
        if a<(.5 if k=="palacio_cristal" else .6) or a<b: E.append(f"orientacion dudosa {ori}")
    ps=[Polygon(list(zip(q[::2],q[1::2]))) for q in r["colision"]]
    if not all(q.is_valid and q.area>1 for q in ps): E.append("colision no valida")
    ext="" if h["huellas"]==[] or k=="estadio" else f"{unary_union(ps).intersection(hu).area/hu.area:.2f}"
    if k in PASO:   # hueco libre para un coche: 3 m de ancho y 3.2 m de alto
        l,g=PASO[k]; via=LineString([(e,-n) for e,n in l]); ancho=via.buffer(1.5,cap_style=2); 
        if any(q.intersects(ancho) for q in ps): E.append("la colision tapa el paso")
        P=V[F]; m=6; W=[(a/m,b/m,1-a/m-b/m) for a in range(m+1) for b in range(m+1-a)]; S=np.concatenate([P[:,0]*a+P[:,1]*b+P[:,2]*c for a,b,c in W]); S=S[(S[:,1]>g+.5)&(S[:,1]<g+3.2)]; 
        if any(ancho.contains(Point(x,z)) for x,_,z in S): E.append("la malla tapa el paso")
    if k=="estadio" and any(q.contains(Point(0,0)) or q.distance(Point(0,0))<45 for q in ps): E.append("centro cerrado")
    malos+=bool(E); dim=np.ptp(V,axis=0); print(f"{k:16} alto {r['alto']:6.1f} dim {dim[0]:5.0f}x{dim[2]:<4.0f} tris {t0:6}/{t1:<4} mat {len(M)} {mb:4.2f} MB  ori {ori:9} col {len(ps)} {ext:5}", "BIEN" if not E else "MAL: "+"; ".join(E), "" if all(m in mats for m in mats) else "")
json.dump(info,open(D/"hitos_info.json","w",encoding="utf8"),ensure_ascii=False,indent=0,separators=(",",":")); print(len(info),"de",len(H),"hitos;",malos,"con fallos")
