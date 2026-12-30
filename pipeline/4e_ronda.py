"""Calle La Ronda modelada: trazado, perfil y lotes. Va despues de 4c_retoques.py (y de 1b y 4d si se rehace el relieve).
 datos/ronda.json : eje de la calle, perfil llano de lado a lado, ancho entre fachadas, y frente, fondo y huella de cada casa (lo leen Blender y el juego).
 prep.pkl         : quita las casas genericas que tienen modelo, recorta la que queda a medias y anota las huellas nuevas y el hueco del suelo.
s = metros por el eje desde la av. Maldonado. Uso: python pipeline/4e_ronda.py [--prueba]     Despues: 6_suelo t, 6b_marco t, 7_edificios t (las teselas que imprime) y 10_lejana."""
from geo import *; import pickle, shapely, sys
from shapely.geometry import Polygon, LineString, Point
from shapely.ops import unary_union
from scipy.ndimage import gaussian_filter1d, median_filter
# clave, lado, de s a s, huellas de OpenStreetMap, tramo. Donde las fotos dan otro reparto que el mapa (cuadra de Guayaquil), los cortes son los medidos
TABLA=[("caverna","S",5.3,19.0,[1051428168],1),("fonda","S",19.0,25.2,[769766198],1),("viejocafe","S",25.2,39.4,[769766197],1),("morocho","S",39.4,53.7,[769766196],1),("torera","S",53.7,66.8,[769766195],1),
 ("comidas","N",16.7,52.3,[769506267],1),("morada","N",52.3,65.6,[769506268],1),
 ("curva","N",65.6,76.6,[769506269],2),("interamericano","N",76.6,91.7,[769506270],2),("angosta","N",91.7,98.3,[769506271],2),("terraza","N",98.3,109.0,[769506272],2),("balaustrada","N",109.0,129.5,[769506273],2),
 ("shyris","S",66.8,78.6,[769766194],2),("bajas","S",78.6,105.8,[769766193],2),("cuchara","S",113.4,131.8,[769766191],2),("tapia","S",105.8,113.4,"linea",2),
 ("geranios","N",129.5,149.7,[769506274],3),("casona","N",149.7,180.3,[769506276],3),("leyenda","S",131.8,141.7,[769766190],3),("peguche","S",141.7,156.9,[769766189],3),
 ("reloj","N",180.3,210.6,[769506277],4),("puertaazul","S",169.7,187.7,[769766185],4),("patio","S",156.9,169.7,"linea",4),("rondalla","S",187.7,208.3,[769766184],4),
 ("azul","N",221.7,244.2,[769506255,769511806,769511807,769511810],5),("rosada","N",244.2,253.6,"azul",5),("blanca","N",253.6,263.5,"azul",5),("calicanto","N",263.5,275.5,"azul",5),
 ("amarilla","S",223.6,231.0,[769726953,769726952,769726951],5),("ocre","S",231.0,242.0,"amarilla",5),("naranja","S",242.0,254.4,"amarilla",5),("crema","S",254.4,269.5,"amarilla",5),
 ("menta","N",275.5,295.2,"azul+769511809",6),("pozo","N",295.2,307.4,[769511808],6),("negra","N",307.4,333.6,[769506247],6),
 ("lintel","S",269.5,283.0,[769726950],6),("misioneras","S",283.0,299.3,[769726949,769726948],6),("rosa89","S",299.3,314.1,[769726947],6),("beige","S",314.1,336.5,[769726946],6)]
CALLES=[(5.0,213.0),(221.0,337.0)]      # tramos con calzada propia, entre cruces
HECHAS=set((sys.argv[sys.argv.index("--casas")+1].split(",") if "--casas" in sys.argv else [t[0] for t in TABLA]))
T=Terreno(); P=pickle.load(open(D/"prep.pkl","rb")); e,nod=osm("vias"); W={i["id"]:i for i in e if i["type"]=="way"}
A=[xz(*nod[q]) for q in W[24925880]["nodes"]]; B=[xz(*nod[q]) for q in W[31153096]["nodes"]]; EJE=LineString(A+B[1:]); s0=EJE.project(Point(-1714.5,2658.8))
def pt(s): p=EJE.interpolate(s+s0); return np.array([p.x,p.y])
def eses(p): return EJE.project(Point(p))-s0
# --- perfil: el relieve en el eje, suavizado; la calle es llana de lado a lado
S=np.arange(-8,472,2.); hs=gaussian_filter1d(np.array([float(T.h(*pt(s))) for s in S]),3.,mode="nearest")
# --- huellas originales, guardadas aparte la primera vez para poder repetir
COPIA=D/"ronda_osm.pkl"; IDS=set()
for t in TABLA:
    if isinstance(t[4],list): IDS|=set(t[4])
IDS|={769511809}; O=pickle.load(open(COPIA,"rb")) if COPIA.exists() else {}
for b in P["edif"]:
    if b[0] in IDS and b[0] not in O: O[b[0]]=b
assert IDS<=set(O),IDS-set(O); pickle.dump(O,open(COPIA,"wb"))
def union(ids): return unary_union([O[i][1].buffer(.02,join_style="mitre") for i in ids])
GR={t[0]:t[4] for t in TABLA if isinstance(t[4],list)}
def lote(k,ids):
    if isinstance(ids,list): return union(ids)
    a,*m=ids.split("+"); return union(GR[a]+[int(q) for q in m])
RECTAS={"azul":((-1813.65,2465.5),(-1869.81,2441.44),221.7),"amarilla":((-1818.33,2471.16),(-1860.6,2453.7),223.6)}
def frente(k,l,a,b,ids,U):
    """extremos de la fachada, del s menor al mayor"""
    g=ids if isinstance(ids,str) else k; g=g.split("+")[0]
    if g in RECTAS: p,q,s1=RECTAS[g]; p,q=np.array(p),np.array(q); u=(q-p)/np.linalg.norm(q-p); return p+u*(a-s1),p+u*(b-s1)
    c=[np.array(p) for i in ids for p in O[i][1].exterior.coords[:-1]]; c=[p for p in c if EJE.distance(Point(p))<7.5]; return min(c,key=lambda p:abs(eses(p)-a)+.2*EJE.distance(Point(p))),min(c,key=lambda p:abs(eses(p)-b)+.2*EJE.distance(Point(p)))
def fondo(p,n,U):
    g=LineString([p+n*.5,p+n*45]).intersection(U); q=[x for x in shapely.get_parts([g]) if x.length>.3]
    if not q: return 9.
    q=min(q,key=lambda t:Point(p).distance(t)); return max(Point(p).distance(Point(c)) for c in q.coords)
R={"origen":[-1840.,2461.],"eje":[list(map(float,c)) for c in EJE.coords],"s0":float(s0),"perfil":[[float(a),round(float(b),3)] for a,b in zip(S,hs)],"calles":CALLES,"casas":{},"tramos":{}}; H={}
FR={}
def techo(g,izq,der):
    """Solar en el marco de la fachada (x a lo largo, y hacia dentro), partido en aguas: bandas de ancho yc, y los lados que no dan a la calle"""
    ex=(der-izq)/np.linalg.norm(der-izq); ey=np.array([ex[1],-ex[0]]); t=lambda c: [((np.array(q)-izq)@ex,(np.array(q)-izq)@ey) for q in c]; q=Polygon(t(g.exterior.coords)).buffer(0); an=float(np.linalg.norm(der-izq)); q=max(shapely.get_parts([q.union(shapely.box(0,0,an,1.6)).intersection(shapely.box(-99,0,99,99))]),key=lambda v:v.area); q=shapely.orient_polygons(q); D_=q.bounds[3];      # si el frente del mapa se quiebra, se rellena hasta la recta de la fachada
    n=max(1,round(D_/10.5)); yc=float(np.clip(D_/(2*n),2.2,5.6)); B_=[]; L_=[]
    for k in range(int(D_/yc)+1):
        for r in shapely.get_parts([q.intersection(shapely.box(-99,k*yc,99,(k+1)*yc))]):
            if r.geom_type=="Polygon" and r.area>.2: B_.append([k,[[round(x,2),round(y,2)] for x,y in shapely.orient_polygons(r).exterior.coords[:-1]]])
    c=list(q.exterior.coords)
    for (x0,y0),(x1,y1) in zip(c,c[1:]):
        if y0<.05 and y1<.05 or math.dist((x0,y0),(x1,y1))<.05: continue
        v=sorted({0.,1.}|{(m*yc-y0)/(y1-y0) for m in range(1,int(D_/yc)+1) if abs(y1-y0)>1e-6 and 0<(m*yc-y0)/(y1-y0)<1}); L_+=[[round(x0+(x1-x0)*f,2),round(y0+(y1-y0)*f,2),round(x0+(x1-x0)*h,2),round(y0+(y1-y0)*h,2)] for f,h in zip(v,v[1:])]
    return dict(yc=round(yc,3),aguas=B_,lados=L_)
for k,l,a,b,ids,tr in sorted(TABLA,key=lambda t:t[4]=="linea"):
    if ids=="linea":       # solar sin casa en el mapa: muro entre las dos vecinas
        pa=next(FR[t[0]][1] for t in TABLA if t[1]==l and abs(t[3]-a)<.05 and t[4]!="linea"); pb=next(FR[t[0]][0] for t in TABLA if t[1]==l and abs(t[2]-b)<.05 and t[4]!="linea"); u=(pb-pa)/np.linalg.norm(pb-pa); n=np.array([u[1],-u[0]]); n=n if l=="N" and n[1]<0 or l=="S" and n[1]>0 else -n; hf=5. if k=="patio" else 1.; U=Polygon([pa,pb,pb+n*hf,pa+n*hf])
    else: U=lote(k,ids); pa,pb=frente(k,l,a,b,ids,U)
    FR[k]=(pa,pb); u=(pb-pa)/np.linalg.norm(pb-pa); n=np.array([u[1],-u[0]]); n=n if (np.array(U.centroid.coords[0])-pa)@n>0 else -n; an=float(np.linalg.norm(pb-pa)); sal=1. if k=="crema" else 0.
    e_=min(.25,an*.05); da,db=fondo(pa+u*e_,n,U),fondo(pb-u*e_,n,U); izq,der,di,dd,si,sd=(pb,pa,db,da,b,a) if l=="N" else (pa,pb,da,db,a,b)      # mirando la fachada desde la calle
    fr=Polygon([pa-n*60,pb-n*60,pb+n*60,pa+n*60]); g=U.buffer(-.02).intersection(fr) if isinstance(ids,str) and ids!="linea" or k in("azul","amarilla") else U.buffer(-.02); g=max(shapely.get_parts([g]),key=lambda t:t.area)
    if sal: g=g.union(Polygon([pa+n*.3,pb+n*.3,pb-n,pa-n]))
    if k=="azul": c0=np.array(RECTAS["azul"][0]); v=np.array([-1799.82,2448.87])-c0; v/=np.linalg.norm(v); g=g.difference(Polygon([c0-(v+u)*3,c0+v*2.8-u*3,c0+v*2.8,c0+u*2.8,c0+u*2.8-v*3]))
    if k=="amarilla": g=g.buffer(-1.6).buffer(1.6,quad_segs=5)
    H[k]=g.simplify(.05); R["casas"][k]=dict(lado=l,s=[a,b],izq=[round(float(v),3) for v in izq-n*sal],der=[round(float(v),3) for v in der-n*sal],fondo_izq=round(float(di)+sal,2),fondo_der=round(float(dd)+sal,2),ancho=round(an,2),s_izq=si,s_der=sd,tramo=tr,**techo(H[k],izq-n*sal,der-n*sal),huella=[[round(float(x),2),round(float(z),2)] for x,z in shapely.orient_polygons(H[k]).exterior.coords[:-1]]); R["tramos"].setdefault(str(tr),[]).append(k)
    print(f"{k:15s}{l} s {a:6.1f}-{b:6.1f} frente {an:5.1f} fondo {di:5.1f} {dd:5.1f} m2 {H[k].area:5.0f} tramo {tr}")
# esquinas: fachadas hacia la calle Guayaquil
def lado_guayaquil(k,p,q): R.setdefault("guayaquil",{})[k]=[list(map(float,p)),list(map(float,q))]; R["guayaquil"][k+"_suelo"]=[round(float(T.h(*(np.array(p)*(1-t)+np.array(q)*t)))+.15,2) for t in np.linspace(0,1,9)]
lado_guayaquil("azul",(-1813.65,2465.5),(-1799.82,2448.87)); lado_guayaquil("amarilla",(-1818.33,2471.16),(-1824.45,2478.41))
for k in("reloj","rondalla"):
    c=np.array(O[GR[k][0]][1].exterior.coords[:-1]); print(k,"poligono",[(tuple(p.round(1)),round(eses(p),1),round(EJE.distance(Point(p)),1)) for p in c])
# --- ancho de la calle: distancia del eje a cada fachada, cada metro
TODO=unary_union(list(H.values())+[b[1] for b in P["edif"] if b[0] not in IDS and b[1].distance(EJE)<12]); SS=np.arange(3,340,1.); bo=[]
for s in SS:
    p=pt(s); d=pt(s+.5)-pt(s-.5); d/=np.linalg.norm(d); n=np.array([-d[1],d[0]]); r=[]
    for sg in(1,-1): q=LineString([p,p+n*sg*9.]).intersection(TODO); r.append(np.nan if q.is_empty else Point(p).distance(q)*sg)
    bo.append(r)
bo=np.array(bo)
for j in(0,1):
    v=np.isfinite(bo[:,j]); bo[:,j]=np.interp(SS,SS[v],bo[v,j]); m=median_filter(bo[:,j],5,mode="nearest"); bo[:,j]=np.where(np.abs(m-bo[:,j])>.5,m,bo[:,j]); bo[:,j]=gaussian_filter1d(bo[:,j],.8,mode="nearest")
R["bordes"]=[[float(s),round(a,3),round(b,3)] for s,(a,b) in zip(SS,bo)]
def poli(a,b):
    q=[s for s in SS if a<=s<=b]; L=[];M=[]
    for s in q: p=pt(s); d=pt(s+.5)-pt(s-.5); d/=np.linalg.norm(d); n=np.array([-d[1],d[0]]); i=int(s-SS[0]); L.append(p+n*(bo[i,0]+.2)); M.append(p+n*(bo[i,1]-.2))
    return Polygon(L+M[::-1]).buffer(0)
CP=[poli(a,b) for a,b in CALLES]; R["poligonos"]=[[[round(float(x),2),round(float(z),2)] for x,z in max(shapely.get_parts([g]),key=lambda t:t.area).exterior.coords[:-1]] for g in CP]; w=bo[:,0]-bo[:,1]; print("ancho de la calle",[(int(s),round(float(w[int(s-3)]),1)) for s in range(10,338,20)])
if __name__=="__main__":
    json.dump(R,open(D/"ronda.json","w"),indent=0); q=[k for k in H if k in HECHAS]; print("modeladas:",len(q))
    # --- prep.pkl: solo se quitan las casas que ya tienen modelo
    fuera=set()
    for k,l,a,b,ids,tr in TABLA:
        if k in HECHAS and isinstance(ids,list): fuera|=set(ids)
    if "menta" in HECHAS: fuera.add(769511809)
    P["edif"]=[b for b in P["edif"] if b[0] not in IDS and b[0]!=-769511810]+[O[i] for i in IDS if i not in fuera]
    if "azul" in HECHAS and "menta" not in HECHAS: U=lote("azul","azul"); p,q_,s1=RECTAS["azul"]; u=np.array(q_)-np.array(p); u/=np.linalg.norm(u); n=np.array([u[1],-u[0]]); c=np.array(p)+u*(275.5-s1); r=max(shapely.get_parts([U.buffer(-.02).intersection(Polygon([c-n*60,c+u*40-n*60,c+u*40+n*60,c+n*60]))]),key=lambda t:t.area); P["edif"].append((-769511810,r,dict(O[769511810][2],**{"building:levels":"2"})))
    v=P.get("hitos0",len(P["hitos"])); P["hitos0"]=v; P["hitos"]=P["hitos"][:v]+[H[k] for k in q]; P["calle_modelada"]=[g for g,(a,b) in zip(CP,CALLES) if any(a<=(t[2]+t[3])/2<=b and t[0] in HECHAS for t in TABLA)]
    if "--prueba" not in sys.argv: pickle.dump(P,open(D/"prep.pkl","wb"))
    ti=set()
    for g in [H[k] for k in q]+P["calle_modelada"]: x0,z0,x1,z1=g.buffer(14).bounds; ti|={(i,j) for i in range(math.floor(x0/256),math.floor(x1/256)+1) for j in range(math.floor(z0/256),math.floor(z1/256)+1)}
    print("teselas:"," ".join(f"{i},{j}" for i,j in sorted(ti)))
