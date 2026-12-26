"""Retoques a mano sobre prep.pkl, sacados de comparar el juego con fotos de cada lugar. Va despues de 4b_huellas y antes de 5_marcas; se puede repetir.
1. Quita los lotes que no existen: restos de la huella de Microsoft de un edificio que ya tiene modelo propio, o de su explanada.
2. Baja a uno o dos pisos las casetas de los parques y las boleterias del estadio: sin dato de altura salian con los de una casa cualquiera.
3. Marca el suelo de piedra de las plazas que OpenStreetMap da como parque (zonas "piedra"; manda sobre el cesped) y algun jardin que falta ("jardin").
Imprime las teselas tocadas para rehacer solo esas: 6_suelo.py t ... , 6b_marco.py t ... , 7_edificios.py t ... ; despues 10_lejana.py y 8b_parques.py."""
from geo import *; import pickle, shapely, sys
from shapely.geometry import Polygon, LineString, Point
P=pickle.load(open(D/"prep.pkl","rb")); Z=P["zonas"]; eo,no=osm("otros"); W={w["id"]:Polygon([xz(*no[q]) for q in w["nodes"] if q in no]) for w in eo if w["type"]=="way" and w["id"] in(24734054,31154331,301188292)}
# --- 1. lotes de sobra: fuera los que tienen mas de la mitad dentro
SIN_CASAS=dict(
 asamblea=[Polygon([(-143.5,1189.5),(-126,1167.5),(-102,1162.5),(-82,1187.5),(-120.5,1219)]),Polygon([(-191.5,1204),(-185,1199.5),(-134,1257.5),(-143,1267)])],
 palacio_cristal=[Point(-477.2,1987.9).buffer(33)],
 estadio=[Polygon([(2221.4,-2787.6),(2257.2,-2787.6),(2250.3,-2754.9),(2236.8,-2737.6),(2221.4,-2737.6)]),Polygon([(2259.9,-2824.1),(2304.1,-2826),(2277.2,-2804.9)]),
  Polygon([(2409.9,-2795.2),(2429.1,-2787.6),(2427.2,-2764.5),(2417.6,-2764.5)]),Polygon([(2442.6,-2687.6),(2469.5,-2687.6),(2454.1,-2614.5),(2442.6,-2614.5)])])
fuera=set(); te=set(); ts=set(); ti=lambda x,z:(math.floor(x/256),math.floor(z/256))
for k,L in SIN_CASAS.items():
    g=shapely.union_all(L); q=[i for i,b in enumerate(P["edif"]) if "_ms" in b[2] and b[1].intersects(g) and b[1].intersection(g).area>.5*b[1].area]; fuera|=set(q); print(k,"lotes quitados",len(q),"m2",round(sum(P["edif"][i][1].area for i in q)))
    for i in q: c=P["edif"][i][1].centroid; te.add(ti(c.x,c.y)); x0,z0,x1,z1=P["edif"][i][1].buffer(12).bounds; ts|={ti(x,z) for x in(x0,x1) for z in(z0,z1)}
P["edif"]=[b for i,b in enumerate(P["edif"]) if i not in fuera]
# --- 2. casetas de los parques: La Carolina, Itchimbia y la entrada del estadio
baja=0
for g in [next(z for z in Z["cesped"] if z.contains(Point(p))) for p in ((1500,-2000),(-430,1960))]+[Polygon([(2200,-2700),(2245,-2700),(2245,-2605),(2200,-2605)])]:
    shapely.prepare(g)
    for i,(k,q,t) in enumerate(P["edif"]):
        c=q.centroid
        if not g.contains(c) or ("_ms" not in t and any(e in t for e in("building:levels","levels","height"))) or t.get("_bajo"): continue
        P["edif"][i]=(k,q,dict(t,_bajo=1,**{"building:levels":1 if q.area<700 else 2})); te.add(ti(c.x,c.y)); baja+=1
print("casetas de parque a uno o dos pisos",baja)
# --- 3. plazas de piedra
def plaza_grande():
    """Todo de piedra menos los jardines: ocho cunas entre los caminos que salen del monumento."""
    g=W[24734054]; c=(-1624,1999); anillo=Point(c).buffer(12.6); ej=[LineString(v["p"]) for v in P["pie"]]; ej=[l for l in ej if l.intersects(g)]+[LineString([c,min(g.exterior.coords,key=lambda q:q[0])])]   # el camino a la esquina de la Catedral no esta en el mapa
    rad=[l.difference(anillo) for l in ej]; j=g.buffer(-6.2,join_style="mitre").difference(shapely.union_all([Point(c).buffer(15)]+[l.buffer(3.1) for l in rad if not l.is_empty])).buffer(-1.6).buffer(1.6)
    j=[q for q in shapely.get_parts([j]) if q.area>40]; print("plaza grande: jardines",len(j),[round(q.area) for q in j]); return g.buffer(8.5,join_style="mitre").difference(shapely.union_all(j))
def marco(cx,cz,ox,oy,giro):
    """Pasa puntos del marco de un modelo (x derecha, y fondo) a mundo."""
    a=math.radians(giro); return lambda l: Polygon([(cx+ox+x*math.cos(a)-y*math.sin(a),cz-(oy+x*math.sin(a)+y*math.cos(a))) for x,y in l])
AS=marco(-151.33,1222.6,17.65,14.7,130.4); EST=min(P["hitos"],key=lambda g:g.distance(Point(2324.9,-2701.4))); SD=shapely.union_all([g for g in Z["plaza"] if g.contains(Point(-1700,2400))])
Z["piedra"]=[plaza_grande(),W[31154331].buffer(3,join_style="mitre"),
 AS([(-15.5,1),(-15.5,-51),(12.5,-51),(12.5,-17),(47,-17),(47,1)]),                                     # Asamblea: explanada y terraza arbolada
 Point(-477.2,1987.9).buffer(31.5),                                                                    # Palacio de Cristal: plataforma dentro del anillo de senderos
 W[301188292].union(Polygon([(1311,-2107),(1331.5,-2106.5),(1327.5,-2081.5),(1311,-2084.4)])),                 # Cruz del Papa: el parqueadero y la isla donde esta la cruz
 SD.buffer(12,join_style="mitre"),                                                                     # Santo Domingo: hasta las aceras
 EST.buffer(28).difference(EST.buffer(-1)).intersection(marco(2324.91,-2701.4,0,0,78.3)([(-160,-30),(160,-30),(160,140),(-160,140)]))]   # Estadio: el parqueadero, menos al este
Z["jardin"]=[Polygon([(-168.3,1167.1),(-153.8,1142.6),(-141.3,1136.4),(-116.3,1143.9),(-96.3,1156.4),(-75.1,1178.1),(-80.1,1197.6),(-80.8,1212.6),(-76.8,1222.6),(-68.8,1252.6),(-61.3,1273.9),(-86.3,1291.4),(-98.8,1248.9)])]   # frente de la Asamblea
for g in Z["piedra"]+Z["jardin"]: x0,z0,x1,z1=g.bounds; ts|={(i,j) for i in range(math.floor(x0/256),math.floor(x1/256)+1) for j in range(math.floor(z0/256),math.floor(z1/256)+1) if g.intersects(shapely.box(i*256-9,j*256-9,i*256+265,j*256+265))}
if "--prueba" not in sys.argv: pickle.dump(P,open(D/"prep.pkl","wb"))
f=lambda s:" ".join(f"{i},{j}" for i,j in sorted(s)); print("piedra m2",[round(g.area) for g in Z["piedra"]]); print("suelo y marco:",f(ts)); print("edificios:",f(te))
