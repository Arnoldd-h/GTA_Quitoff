"""Vias normalizadas: lista de dicts con puntos xz, clase, ancho, carriles, sentido, nivel."""
from geo import *
ANCHO={"motorway":3.5,"trunk":3.4,"primary":3.3,"secondary":3.2,"tertiary":3.2}
AUTO={"motorway","trunk","primary","secondary","tertiary","unclassified","residential","living_street","service","motorway_link","trunk_link","primary_link","secondary_link","tertiary_link","busway"}
PIE={"footway","pedestrian","steps","path","cycleway"}
def cargar():
    e,n=osm("vias"); R=[]
    for w in e:
        t=w.get("tags") or {}
        if w["type"]!="way" or "highway" not in t: continue
        c=t["highway"]; base=c.replace("_link","")
        if c not in AUTO and c not in PIE: continue
        ids=[i for i in w["nodes"] if i in n]
        if len(ids)<2: continue
        ow=t.get("oneway") in("yes","1","true","-1") or t.get("junction")=="roundabout"
        if t.get("oneway")=="-1": ids=ids[::-1]
        try: L=int(float(t.get("lanes",0)))
        except ValueError: L=0
        if not L: L={"motorway":3,"trunk":3 if ow else 4,"primary":3 if ow else 4,"secondary":2 if ow else 4,"tertiary":2}.get(base,2)
        if c.endswith("_link"): L=min(L,2) if t.get("lanes") else 1
        a=L*ANCHO.get(base,3.0)+(0.8 if base in ANCHO else 0.4)
        if base in("residential","unclassified","living_street"): a=max(a,6.4)
        if c=="service": a=4.2 if L<2 or not t.get("lanes") else 6; L=1 if a<5 else 2
        if c=="busway": a=max(a,3.6)
        if c in PIE: a={"pedestrian":6.0,"steps":2.4,"footway":2.0,"path":1.6,"cycleway":2.2}[c]; L=0
        try: niv=int(t.get("layer",0))
        except ValueError: niv=0
        R.append(dict(id=w["id"],n=t.get("name",""),c=c,a=round(a,1),l=L,ow=ow,auto=c in AUTO,pte=t.get("bridge","no")!="no",tun=t.get("tunnel","no")!="no",niv=niv,
            sup=t.get("surface",""),vmax=t.get("maxspeed",""),nod=ids,p=[xz(*n[i]) for i in ids],serv=t.get("service",""),area=t.get("area")=="yes"))
    return R
