"""Anade a prep.pkl los edificios que faltan en OpenStreetMap, con huellas reales de Microsoft (ODbL).
No cambia calles ni aceras: recorta las huellas al hueco que dejan. Las manzanas enteras se parten en lotes (reparto estimado).
Se puede repetir: quita primero lo que anadio la vez anterior. Va despues de 4_prep y antes de 5_marcas."""
from geo import *; import gzip, pickle, shapely, time, collections
from shapely.geometry import Polygon, LineString
from shapely import STRtree
t0=time.time(); P=pickle.load(open(D/"prep.pkl","rb")); P["edif"]=[b for b in P["edif"] if "_ms" not in b[2]]; OS=P["edif"]
norte=lambda x,z: x>-200 and z<1000
centro=lambda x,z: -2450<x<-950 and 1450<z<2800
# --- huellas de la zona
R=[]
for f in sorted((D/"huellas").glob("ms_*.csv.gz")):
    for l in gzip.open(f,"rt",encoding="utf8"):
        i=l.find("[[[")
        if i<0: continue
        lon,lat=l[i+3:i+60].split("]")[0].split(","); x,z=xz(float(lat),float(lon))
        if -3400<x<3300 and -3900<z<3850:
            c=json.loads(l)["geometry"]["coordinates"]; R.append(Polygon([xz(b,a) for a,b in c[0]],[[xz(b,a) for a,b in h] for h in c[1:]]))
R=np.array(R,object); m=~shapely.is_valid(R); R[m]=shapely.buffer(R[m],0); R=R[shapely.area(R)>14]; print("huellas",len(R),round(time.time()-t0,1),"s")
# --- lo que no se puede ocupar: calles con su acera, senderos, edificios ya dibujados (con sus patios), monumentos, canchas, agua, plazas
hz=json.load(open(D/"hitos.json",encoding="utf8"))
via=[LineString(v["p"]).buffer(v["a"]/2+v.get("ac",0)+.2,quad_segs=3) for v in P["vias"] if not v["tun"]]
pie=[LineString(v["p"]).buffer(.7 if v["c"]=="footway" else v["a"]/2+.2,cap_style="flat") for v in P["pie"] if not v["tun"]]
osm_=[Polygon(b[1].exterior).buffer(.06,join_style="mitre") for b in OS]
e_,n_=osm("edificios"); dup=[shapely.Polygon([xz(*n_[q]) for q in i["nodes"] if q in n_]).buffer(3) for i in e_ if i["type"]=="way" and i["id"] in DUPLICADOS]; del e_,n_
otr=dup+[h.buffer(5) for h in P["hitos"]]+[shapely.Point(*h["centro_xz"]).buffer(18) for h in hz.values()]+[g.buffer(.5) for k in("cancha","agua","plaza") for g in P["zonas"][k]]
N=np.array(via+pie+osm_+otr,object); a,b=STRtree(N).query(R,"intersects")
ar=shapely.area(R); cub=np.zeros(len(R)); eo=(b>=len(via)+len(pie))&(b<len(via)+len(pie)+len(osm_)); np.add.at(cub,a[eo],shapely.area(shapely.intersection(R[a[eo]],N[b[eo]]))); cub/=ar
por=collections.defaultdict(list); [por[i].append(j) for i,j in zip(a,b)]
VT=STRtree(np.array(via,object)); L=[]; cuenta=collections.Counter()
for i,g in enumerate(R):
    if i in por: g=g.difference(shapely.union_all(N[por[i]]))
    if g.is_empty: cuenta["ya estaban"]+=1; continue
    r=min(1.25,.2*math.sqrt(ar[i])); g=g.buffer(-r,join_style="mitre").buffer(r,join_style="mitre")
    for q in shapely.get_parts([g]):
        if q.geom_type!="Polygon" or q.area<16: continue
        q=q.simplify(.25)
        if cub[i]>.15:      # resto de una manzana ya dibujada en parte: solo vale lo que da a la calle; lo demas son patios
            if q.area<38 or q.buffer(-2.3).is_empty or not len(VT.query(q,"dwithin",3.)): cuenta["patios"]+=1; continue
        L.append(q)
print("piezas",len(L),dict(cuenta),round(time.time()-t0,1),"s")
# --- lotes
def corta(Q,az):
    """Parte cada pieza por la mitad (con algo de azar), a traves del lado largo; si salen esquirlas prueba el otro sentido. None = no se deja."""
    e=shapely.get_coordinates(shapely.minimum_rotated_rectangle(Q)).reshape(-1,5,2); a,b=e[:,1]-e[:,0],e[:,2]-e[:,1]; m=np.hypot(*a.T)<np.hypot(*b.T); a[m],b[m]=b[m].copy(),a[m].copy()
    R=[None]*len(Q); f=np.arange(len(Q))
    for u in(a,b):
        lu=np.hypot(*u.T); f=f[lu[f]>=9.5]
        if not len(f): break
        w=u[f]/lu[f,None]; n=np.c_[-w[:,1],w[:,0]]; o=e[f,:4].mean(1)+u[f]*az.uniform(-.09,.09,len(f))[:,None]; K=500; s=[]
        for k in(1,-1): s.append(shapely.intersection(Q[f],shapely.polygons(np.stack([o+n*K,o+n*K+w*K*k,o-n*K+w*K*k,o-n*K,o+n*K],1))))
        mal=[]
        for i,x,y in zip(f,*s):
            t=[q for g in(x,y) for q in shapely.get_parts([g]) if q.geom_type=="Polygon" and q.area>.5]
            if len(t)>1 and min(q.area for q in t)>34: R[i]=t
            else: mal.append(i)
        f=np.array(mal,int)
    return R
az=np.random.default_rng(2800); Q=np.array(L,object); c=shapely.get_coordinates(shapely.centroid(Q)); no=np.array([norte(*q) for q in c]); ce=np.array([centro(*q) for q in c]); ta=np.where(no,240,np.where(ce,210,135))
rr=shapely.minimum_rotated_rectangle(Q); e=shapely.get_coordinates(rr).reshape(-1,5,2); la=np.hypot(*(e[:,1]-e[:,0]).T); lb=np.hypot(*(e[:,2]-e[:,1]).T); ar=shapely.area(Q); re=ar/np.maximum(1,shapely.area(rr)); alar=np.maximum(la,lb)/np.minimum(la,lb).clip(.1)
entero=(ar<ta*1.35)|((re>.87)&(alar<1.9)&np.where(no,ar<1100,(ar>900)&(ar<4000)))      # bloques, naves y centros comerciales quedan de una pieza
S=list(Q[entero]); GR=list(range(len(S))); ng=len(S); Q,ta=Q[~entero],ta[~entero]; gr=np.full(len(Q),-1)      # gr: bloque de hasta 700 m2 al que pertenece el lote (lo usa la vista lejana)
while len(Q):
    a=shapely.area(Q); f=np.flatnonzero((gr<0)&(a<700)); gr[f]=ng+np.arange(len(f)); ng+=len(f)
    m=a<ta*az.uniform(.95,1.7,len(Q)); S+=list(Q[m]); GR+=gr[m].tolist(); Q,ta,gr=Q[~m],ta[~m],gr[~m]; sig=[]; st=[]; sg=[]
    if not len(Q): break
    for q,r,t,w in zip(Q,corta(Q,az),ta,gr):
        if r: sig+=r; st+=[t]*len(r); sg+=[w]*len(r)
        else: S.append(q); GR.append(int(w))
    Q,ta,gr=np.array(sig,object),np.array(st),np.array(sg,int)
# bocas de tunel: ninguna casa puede bajar hasta la calzada (los muros llegan al punto mas bajo de su terreno)
T=Terreno(); boca=[]; by=[]
for v in P["vias"]:
    if v["tun"] and "y" in v:
        for i in range(len(v["p"])-1): boca.append(LineString(v["p"][i:i+2]).buffer(v["a"]/2+1.5)); by.append(max(v["y"][i],v["y"][i+1]))
if boca:
    ii,jj=STRtree(np.array(boca,object)).query(np.array(S,object),"intersects"); q=collections.defaultdict(list); hm={i:float(T.h(*shapely.get_coordinates(S[i]).T).min()) for i in set(ii)}
    for i,j in zip(ii,jj):
        if by[j]>hm[i]-7.5: q[i].append(boca[j])
    for i,b in q.items():
        g=S[i].difference(shapely.union_all(b)).buffer(-.8,join_style="mitre").buffer(.8,join_style="mitre"); g=max((k for k in shapely.get_parts([g]) if k.geom_type=="Polygon"),key=lambda k:k.area,default=Polygon()); S[i]=g
    print("lotes recortados en bocas de tunel",len(q))
m=[q.area>=16 for q in S]; GR=[a for a,b in zip(GR,m) if b]; S=[a for a,b in zip(S,m) if b]; C=shapely.get_coordinates(shapely.centroid(np.array(S,object))); print("lotes",len(S),round(time.time()-t0,1),"s")
# --- pisos: los de un edificio cercano con dato y tamano parecido
def piso(t):
    try: return int(float(str(t["building:levels"]).split(";")[0].replace(",",".")))
    except(KeyError,ValueError): return 0
J=[(b[1],p) for b in OS if 0<(p:=piso(b[2]))<46]; JC=shapely.get_coordinates(shapely.centroid(np.array([j[0] for j in J],object))); JA=np.array([j[0].area for j in J]); JP=np.array([j[1] for j in J]); JT=STRtree(shapely.points(JC)); con=0
for k,(g,(x,z)) in enumerate(zip(S,C)):
    az=np.random.default_rng(int(abs(x)*10)*7919+int(abs(z)*10)); t={"building":"yes","_ms":1,"_g":GR[k]}; v=JT.query(shapely.Point(x,z),"dwithin",130.); v=v[(JA[v]>g.area*.5)&(JA[v]<g.area*2)]
    if len(v)>=3: t["building:levels"]=int(min(JP[az.choice(v)],max(1,round(g.area/28)))); con+=1
    elif g.area<130: t["building:levels"]=int(az.choice([1,2,2,3] if g.area>=45 else [1,1,2]))
    S[k]=(9*10**11+int((x+4000)*10)*10**5+int((z+4000)*10),g,t)
P["edif"]=OS+S; pickle.dump(P,open(D/"prep.pkl","wb")); A_=np.array([s[1].area for s in S])
print("de OSM",len(OS),"| nuevos",len(S),"ha",round(A_.sum()/1e4),"area p10/50/90/max",np.percentile(A_,[10,50,90,100]).round().tolist(),"| pisos por vecino",con,"de",len(J),"con dato |",round(time.time()-t0,1),"s")
