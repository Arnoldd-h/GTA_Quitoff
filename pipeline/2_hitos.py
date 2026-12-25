"""Huellas reales de los hitos, en metros locales de Blender (x=este, y=norte, z=0 en el suelo del centro)."""
from geo import *; import sys
from shapely.geometry import Polygon
sys.stdout.reconfigure(encoding="utf8")
T=Terreno(); e,n=osm("edificios"); W={i["id"]:i for i in e if i["type"]=="way"}
e2,n2=osm("otros"); W2={i["id"]:i for i in e2 if i["type"]=="way"}
def pol(i):
    w,nn=(W[i],n) if i in W else (W2[i],n2)
    return Polygon([xz(*nn[q]) for q in w["nodes"]])
if "buscar" in sys.argv:
    for cx,cz in ((-1848,2079),(-1555,1935),(-2361,3048),(-1420,1790)):
        print("cerca de",cx,cz)
        for k,w in {**W,**W2}.items():
            try: p=pol(k)
            except Exception: continue
            if p.is_valid and p.area>60 and p.centroid.distance(__import__("shapely").Point(cx,cz))<62: t=w.get("tags",{}); print("  ",k,t.get("name"),t.get("building"),t.get("building:levels"),round(p.area),"m2",[round(v) for v in p.centroid.coords[0]])
    sys.exit()
HITOS=json.load(open(pathlib.Path(__file__).parent/"hitos_ids.json",encoding="utf8"))
out={}
for k,v in HITOS.items():
    ps=[pol(i) for i in v["osm"]]
    if ps:
        import shapely; u=shapely.union_all(ps); x0,z0,x1,z1=u.bounds; cx,cz=round((x0+x1)/2,2),round((z0+z1)/2,2)
    else: cx,cz=v["centro"]
    h0=float(T.h(cx,cz)); P=[[[round(x-cx,2),round(-(z-cz),2)] for x,z in p.exterior.coords[:-1]] for p in ps]
    hs=[round(float(T.h(cx+a,cz-b))-h0,2) for p in P for a,b in p]
    r=ps and max(ps,key=lambda p:p.area).minimum_rotated_rectangle
    lados=[]
    if ps:
        c=list(r.exterior.coords); lados=[[round(math.dist(c[i],c[i+1]),1), round(math.degrees(math.atan2(-(c[i+1][1]-c[i][1]),c[i+1][0]-c[i][0]))%180,1)] for i in(0,1)]
    out[k]=dict(nombre=v["nombre"],centro_xz=[cx,cz],suelo_y=round(h0,2),suelo_min=min(hs,default=0),suelo_max=max(hs,default=0),lados_largo_angulo=lados,huellas=P,osm=v["osm"])
    print(k,out[k]["centro_xz"],"y",out[k]["suelo_y"],"suelo",out[k]["suelo_min"],out[k]["suelo_max"],"lados",lados)
json.dump(out,open(D/"hitos.json","w",encoding="utf8"),ensure_ascii=False,indent=1)
