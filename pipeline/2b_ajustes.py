"""Ajustes a mano tras modelar los hitos (repetible): Virgen fuera de la calle y explanada del estadio."""
from geo import *; import json, shapely; from shapely.geometry import Polygon
h=json.load(open(D/"hitos.json",encoding="utf8")); T=Terreno()
v=h["virgen"]; v["centro_xz"]=[-2355.7,3009.6]; v["suelo_y"]=round(float(T.h(-2355.7,3009.6)),2)
json.dump(h,open(D/"hitos.json","w",encoding="utf8"),ensure_ascii=False)
e=h["estadio"]; c=np.array(e["centro_xz"]); g=shapely.union_all([Polygon(np.array(p)+c) for p in e["huellas"]]).buffer(5); z=np.load(D/"terreno.npz"); H=z["H"].copy(); x0,z0=float(z["x0"]),float(z["z0"])
X,Z=np.meshgrid(x0+np.arange(H.shape[1])*CELDA,z0+np.arange(H.shape[0])*CELDA); m=shapely.contains_xy(g,X,Z)&(H>-19.4); print("nodos rebajados",int(m.sum()),"max antes",H[shapely.contains_xy(g,X,Z)].max()); H[m]=-19.4; np.savez(D/"terreno.npz",x0=z["x0"],z0=z["z0"],H=H)
