"""Quita de las teselas de mobiliario lo que cae dentro de una casa o de la calzada de La Ronda. Va despues de 8b_parques.py. Uso: python pipeline/8d_ronda.py [--prueba]"""
from geo import *; from binario import *; import shapely, sys; from shapely.geometry import Polygon
R=json.load(open(D/"ronda.json",encoding="utf8")); T=json.load(open(A/"ciudad"/"trafico.json",encoding="utf8"))["tipos"]; Z=shapely.union_all([Polygon(c["huella"]).buffer(.6) for c in R["casas"].values()]+[Polygon(R["calle"]).buffer(.3)]); x0,z0,x1,z1=Z.bounds
for i in range(math.floor(x0/TAM),math.floor(x1/TAM)+1):
    for j in range(math.floor(z0/TAM),math.floor(z1/TAM)+1):
        r=A/"ciudad"/"t"/f"o_{i}_{j}.bin"
        if not r.exists(): continue
        o,ex=leer(r); m=shapely.contains_xy(Z,o["op"][:,0],o["op"][:,2]); print((i,j),"fuera:",[T[k] for k in o["ot"][m]])
        if m.any() and "--prueba" not in sys.argv: guardar(r,dict(op=o["op"][~m],ot=o["ot"][~m],ox=o["ox"][~m],**({"cb":o["cb"]} if "cb" in o else {})),ex)
