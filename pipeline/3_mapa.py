"""assets/ciudad/mapa.json: datos ligeros para minimapa, trafico y nombres de calle."""
from vias import *
(A/"ciudad").mkdir(parents=True,exist_ok=True)
V=cargar(); r=lambda v: round(v,1)
vias=[dict(n=v["n"],c=v["c"],a=v["a"],l=v["l"],ow=int(v["ow"]),niv=v["niv"],tun=int(v["tun"]),pte=int(v["pte"]),p=[r(c) for q in v["p"] for c in q]) for v in V if v["auto"] or v["c"] in("pedestrian","steps")]
e,n=osm("otros"); par=[];bar=[]
for i in e:
    t=i.get("tags") or {}
    if i["type"]!="way": continue
    p=[xz(*n[q]) for q in i["nodes"] if q in n]
    if t.get("place")=="neighbourhood": continue
    elif (t.get("leisure") in("park","garden","pitch","stadium","recreation_ground") or t.get("natural") in("wood","scrub","water","grassland") or t.get("landuse") in("grass","forest","village_green","recreation_ground")) and len(p)>3:
        par.append(dict(k="agua" if t.get("natural")=="water" else "verde",p=[r(c) for a in p for c in a]))
# barrios: poligono si OpenStreetMap lo tiene; si no, un punto (en el juego vale el mas cercano)
import shapely; from shapely.geometry import Polygon, LineString; from shapely.ops import polygonize, unary_union
x0,z0=xz(N,W); x1,z1=xz(S,E); PG={}; PT={}
ARREGLA={"San Sebastian":"San Sebastián","La Republica":"La República","Itchimbia":"Itchimbía","Batan Alto":"Batán Alto","Barrio Batán Alto":"Batán Alto","Batan Bajo":"Batán Bajo","El Batan":"El Batán","Gonzalez Suarez":"González Suárez (norte)","González Suárez":"Centro Histórico","Dos Puentes":"Los Dos Puentes","Barrio Paluco":"Paluco","Urbano El Madrigal":"El Madrigal","Urbano Las Orquídeas":"Las Orquídeas","Panecillo":"El Panecillo"}
for i in json.load(open(D/"osm"/"lugares.json",encoding="utf8"))["elements"]:
    t=i.get("tags") or {}; nm=t.get("name"); nm=ARREGLA.get(nm,nm)
    if not nm: continue
    if i["type"]=="node": PT.setdefault(nm,xz(i["lat"],i["lon"])); continue
    if i["type"]=="way": g=Polygon([xz(q["lat"],q["lon"]) for q in i["geometry"]]) if len(i.get("geometry",[]))>3 else None
    else: L=[LineString([xz(q["lat"],q["lon"]) for q in m["geometry"]]) for m in i.get("members",[]) if m["type"]=="way" and m.get("role")!="inner" and len(m.get("geometry",[]))>1]; L=list(polygonize(unary_union(L))) if L else []; g=max(L,key=lambda q:q.area) if L else None
    if g is None: continue
    g=shapely.make_valid(g); g=max((q for q in shapely.get_parts([g]) if q.geom_type=="Polygon"),key=lambda q:q.area,default=None)
    if g is not None and (nm not in PG or g.area>PG[nm].area): PG[nm]=g.simplify(3)
for nm,g in PG.items(): c=g.representative_point(); bar.append(dict(n=nm,x=r(c.x),z=r(c.y),ar=round(g.area/1e4,1),p=[r(c) for q in g.exterior.coords[:-1] for c in q]))
for nm,(x,z) in PT.items():
    if nm not in PG and x0<x<x1 and z0<z<z1: bar.append(dict(n=nm,x=r(x),z=r(z),ar=0,p=[]))
bar=[b for b in bar if x0-300<b["x"]<x1+300 and z0-300<b["z"]<z1+300]; bar.sort(key=lambda b:b["ar"] or 1e9)
H=json.load(open(D/"hitos.json",encoding="utf8"))
hit=[dict(k=k,n=v["nombre"],x=v["centro_xz"][0],z=v["centro_xz"][1]) for k,v in H.items()]
json.dump(dict(limites=[r(x0),r(z0),r(x1),r(z1)],vias=vias,parques=par,barrios=bar,hitos=hit),open(A/"ciudad"/"mapa.json","w",encoding="utf8"),ensure_ascii=False,separators=(",",":"))
print("vias",len(vias),"parques",len(par),"barrios",len(bar),[b["n"] for b in bar],"KB",(A/"ciudad"/"mapa.json").stat().st_size//1024, "limites",[r(x0),r(z0),r(x1),r(z1)])
