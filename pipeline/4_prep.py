"""Prepara la red vial (anchos segun edificios, puentes, trincheras, tuneles, cruces) y los poligonos. Sale datos/prep.pkl"""
from vias import *; import pickle, heapq, collections, shapely, time
from shapely.geometry import Polygon, LineString
from shapely import STRtree
t0=time.time(); T=Terreno(); V=[v for v in cargar() if not v["area"]]
# --- edificios
e,n=osm("edificios"); ex={i for h in json.load(open(D/"hitos.json",encoding="utf8")).values() for i in h["osm"]}|DUPLICADOS
wid={i["id"]:i for i in e if i["type"]=="way"}; B=[]; usados=set()
def anillo(ids): 
    p=[xz(*n[q]) for q in ids if q in n]; return p if len(p)>3 else None
for r in e:
    if r["type"]!="relation" or "building" not in (r.get("tags") or {}): continue
    out=[m["ref"] for m in r["members"] if m["role"]!="inner" and m["ref"] in wid]; inn=[m["ref"] for m in r["members"] if m["role"]=="inner" and m["ref"] in wid]
    for o in out:
        c=anillo(wid[o]["nodes"])
        if c and wid[o]["nodes"][0]==wid[o]["nodes"][-1]:
            p=Polygon(c); hs=[anillo(wid[i]["nodes"]) for i in inn]; p=Polygon(c,[h for h in hs if h and p.contains(Polygon(h).representative_point())]); B.append((o,p,r["tags"])); usados.add(o)
for i,w in wid.items():
    t=w.get("tags") or {}
    if i in usados or i in ex or "building" not in t or t["building"] in("roof","ruins","no"): continue
    c=anillo(w["nodes"])
    if c: B.append((i,Polygon(c),t))
hz=json.load(open(D/"hitos.json",encoding="utf8")); zonas=[shapely.Point(*hz[k]["centro_xz"]).buffer(r) for k,r in(("virgen",16),("observatorio",17),("circasiana",14),("cruz_papa",8),("independencia",7))]
hp=[Polygon([(x+h["centro_xz"][0],-y+h["centro_xz"][1]) for x,y in p]).buffer(0) for h in hz.values() for p in h["huellas"]]
G=shapely.make_valid(np.array([b[1] for b in B],object)); G=shapely.simplify(G,.25); ok=[]
ht=STRtree(hp+zonas)
for g,b in zip(G,B):
    if g.geom_type!="Polygon": g=max((q for q in getattr(g,"geoms",[]) if q.geom_type=="Polygon"),key=lambda q:q.area,default=None)
    if g is None or g.area<9: continue
    if any((hp+zonas)[k].intersection(g).area>.35*g.area for k in ht.query(g,"intersects")): continue
    ok.append((b[0],g,b[2]))
# quita solapes grandes (edificios dibujados dos veces)
g=[o[1] for o in ok]; tr=STRtree(g); fuera=set()
for a,b in tr.query(g,"intersects").T:
    if a<b and a not in fuera and b not in fuera:
        i=g[a].intersection(g[b]).area; m=a if g[a].area<g[b].area else b
        if i>.6*g[m].area: fuera.add(m)
ok=[o for i,o in enumerate(ok) if i not in fuera]; print("edificios",len(ok),"descartados por solape",len(fuera),round(time.time()-t0,1),"s")
bt=STRtree([o[1] for o in ok]+hp)
# --- densifica vias de auto y calcula espacio libre
A_=[v for v in V if v["auto"] and v["serv"]!="driveway"]; xy={}
def dens(v,paso=10):
    P,I=[],[]
    for (a,b),(ia,ib) in zip(zip(v["p"],v["p"][1:]),zip(v["nod"],v["nod"][1:])):
        k=max(1,math.ceil(math.dist(a,b)/paso))
        for j in range(k):
            P.append((a[0]+(b[0]-a[0])*j/k,a[1]+(b[1]-a[1])*j/k)); I.append(ia if j==0 else (v["id"],ia,j))
    P.append(v["p"][-1]); I.append(v["nod"][-1]); v["p"],v["nod"]=P,I
    for i,p in zip(I,P): xy[i]=p
for v in A_: dens(v)
pts=shapely.points(np.array([p for v in A_ for p in v["p"]])); idx,dist=bt.query_nearest(pts,return_distance=True,all_matches=False); d=np.full(len(pts),99.); d[idx[0]]=dist; k=0
for v in A_:
    q=d[k:k+len(v["p"])]; k+=len(v["p"]); a0=v["a"]
    if not(v["pte"] or v["tun"]):
        lib=2*(np.percentile(q,18)-.8); v["a"]=round(float(max(min(a0,lib),3.4 if v["c"]=="service" else 4.6 if v["l"]<3 else 6.4)),2)
    v["ac"]=0 if v["c"]=="service" or v["pte"] or v["tun"] else round(float(np.clip(np.percentile(q,35)-v["a"]/2-.1,.9,3.2 if v["c"] in("primary","secondary","tertiary") else 2.2)),2)
# --- niveles
ady=collections.defaultdict(list)
for i,v in enumerate(A_):
    for a,b in zip(v["nod"],v["nod"][1:]): L=math.dist(xy[a],xy[b]); ady[a].append((b,L,i)); ady[b].append((a,L,i))
seg=[LineString(v["p"]) for v in A_]; st=STRtree(seg); off={}; yabs={}
def cruza(i):
    s=set(A_[i]["nod"]); return any(j!=i and not s&set(A_[j]["nod"]) and A_[j]["niv"]!=A_[i]["niv"] for j in st.query(seg[i],"intersects"))
# pasajes a ras bajo un edificio (arco de Santo Domingo): no son trincheras
for v in A_:
    if v["tun"] and "Rocafuerte" in (v["n"] or "") and min(math.hypot(x+1670,z-2466) for x,z in v["p"])<70: v["tun"]=0; v["niv"]=0; print("  pasaje a ras",v["n"])
tun=[i for i,v in enumerate(A_) if v["tun"]]; vis=set(); largos=0
for i in tun:
    if i in vis: continue
    comp={i}; pila=[i]
    while pila:
        c=pila.pop()
        for nd in (A_[c]["nod"][0],A_[c]["nod"][-1]):
            for _,_,j in ady[nd]:
                if j not in comp and A_[j]["tun"]: comp.add(j); pila.append(j)
    vis|=comp; L=sum(seg[j].length for j in comp)
    if L>230:
        nd={q for j in comp for q in A_[j]["nod"]}; ext=[q for q in nd if any(j not in comp for _,_,j in ady[q]) or len(ady[q])==1]
        if len(ext)<2: ext=[A_[i]["nod"][0],A_[i]["nod"][-1]]
        a,b=max(((p,q) for p in ext for q in ext),key=lambda w:math.dist(xy[w[0]],xy[w[1]]))
        def dj(o):
            D_={o:0}; h=[(0,str(o),o)]
            while h:
                w,_,u=heapq.heappop(h)
                if w>D_[u]: continue
                for m,l,j in ady[u]:
                    if j in comp and w+l<D_.get(m,1e9): D_[m]=w+l; heapq.heappush(h,(w+l,str(m),m))
            return D_
        da,db=dj(a),dj(b); ha,hb=float(T.h(*xy[a])),float(T.h(*xy[b])); largos+=1
        if max(float(T.h(*xy[q]))-(ha+(hb-ha)*da[q]/max(1,da[q]+db[q])) for q in nd if q in da and q in db)<8:
            for q in nd: off[q]=-5.4
            continue
        for q in nd:
            if q in da and q in db: f=da[q]/max(1,da[q]+db[q]); yabs[q]=ha+(hb-ha)*f
        print("  tunel largo",{A_[j]["n"] for j in comp},round(L),"m cotas",round(ha),round(hb),"tapado max",round(max(float(T.h(*xy[q]))-yabs[q] for q in nd if q in yabs)))
    else:
        for j in comp:
            for q in A_[j]["nod"]: off[q]=-5.4
sube=[i for i,v in enumerate(A_) if v["pte"] and cruza(i)]
for i in sube:
    for q in A_[i]["nod"]: off[q]=5.6*max(1,A_[i]["niv"])
base=dict(off); PEND=.095
h=[(-abs(o),str(q),q,None) for q,o in off.items()]; heapq.heapify(h); esp=set(tun)|{i for i,v in enumerate(A_) if v["pte"]}
while h:
    o,_,u,pr=heapq.heappop(h); o=-o
    if o<abs(off.get(u,0))-1e-6: continue
    sg=1 if off[u]>0 else -1
    vec=[(m,l,j) for m,l,j in ady[u]]
    dirs=[(xy[u][0]-xy[m][0],xy[u][1]-xy[m][1]) for m,l,j in vec if (m in off and abs(off[m])>=o-1e-6 and m!=u)]
    for m,l,j in vec:
        r=o-l*PEND
        if r<.15 or m in base or abs(off.get(m,0))>=r or m in yabs or A_[j]["c"]=="service": continue
        w=(xy[m][0]-xy[u][0],xy[m][1]-xy[u][1])
        if dirs and max((a*w[0]+b*w[1])/(math.hypot(a,b)*math.hypot(*w)+1e-9) for a,b in dirs)<.8: continue
        off[m]=sg*r; heapq.heappush(h,(-r,str(m),m,u))
# --- bifurcaciones: mientras dos ramas se solapan van a la misma altura; la rampa sube o baja despues de separarse
Y0={q:(yabs[q] if q in yabs else float(T.h(*xy[q]))+off.get(q,0)) for v in A_ for q in v["nod"]}; alt=lambda q: Y0[q]-float(T.h(*xy[q])); duro=set(base)|set(yabs)
cerca=set(); 
for v in A_:   # nodos a menos de dos tramos de un desnivel
    if any(abs(alt(q))>.15 for q in v["nod"]): cerca|=set(v["nod"])
nd=0; fijo_sup=set()
for v in A_:
    if v["c"]=="service" or not cerca&set(v["nod"]): continue
    N2=[v["nod"][0]]; P2=[v["p"][0]]
    for i in range(1,len(v["p"])):
        p0,p1=np.array(v["p"][i-1],float),np.array(v["p"][i],float); q0,q1=v["nod"][i-1],v["nod"][i]; m=max(1,math.ceil(math.dist(p0,p1)/7)); o0,o1=alt(q0),alt(q1)
        for k in range(1,m):
            f=k/m; nd+=1; q=f"d{nd}"; p=tuple(p0+(p1-p0)*f); xy[q]=p; Y0[q]=(Y0[q0]*(1-f)+Y0[q1]*f) if (q0 in yabs and q1 in yabs) else float(T.h(*p))+o0*(1-f)+o1*f; N2.append(q); P2.append(p)
            if q0 in duro and q1 in duro: duro.add(q)
        N2.append(q1); P2.append(v["p"][i])
    v["nod"],v["p"]=N2,P2
# el galibo solo es rigido donde hay un cruce a otro nivel; el resto del puente o del paso puede ser rampa
nuc=set(); suelta=set()
for j,v in enumerate(A_):
    if not any(q in duro and q not in yabs for q in v["nod"]): continue
    cr=[]; mio=set(A_[j]["nod"])
    for k in st.query(seg[j],"intersects"):
        w=A_[k]
        if k!=j and w["niv"]!=v["niv"] and not mio&set(w["nod"]): cr.append((seg[j].intersection(seg[k]),w["a"]/2+7))
    for q in v["nod"]:
        if q in yabs or q not in duro: continue
        (nuc if not cr or any(g.distance(shapely.Point(xy[q]))<r for g,r in cr) else suelta).add(q)
suelta-=nuc; duro-=suelta
sal=collections.defaultdict(list)
for j,v in enumerate(A_):
    if v["c"]=="service": continue
    for i,q in enumerate(v["nod"]):
        if i<len(v["nod"])-1: sal[q].append((j,i,1))
        if i>0: sal[q].append((j,i,-1))
def rama(j,i,d,tope=110):
    ns=[A_[j]["nod"][i]]; an=[A_[j]["a"]]; L=0
    while L<tope:
        v=A_[j]; i2=i+d
        if not 0<=i2<len(v["nod"]):
            q=ns[-1]; w=np.subtract(xy[ns[-1]],xy[ns[-2]]); best=None
            for j2,k2,d2 in sal[q]:
                if j2==j: continue
                n2=A_[j2]["nod"][k2+d2]; u=np.subtract(xy[n2],xy[q]); c=float(u@w/(np.linalg.norm(u)*np.linalg.norm(w)+1e-9))
                if c>.86 and (best is None or c>best[0]): best=(c,j2,k2,d2)
            if best is None: break
            _,j,i,d=best; continue
        q=A_[j]["nod"][i2]
        if q in ns: break
        L+=math.dist(xy[ns[-1]],xy[q]); ns.append(q); an.append(v["a"]); i=i2
    return ns,an
aco=[]; nb=0
for q,l in list(sal.items()):
    if len(l)<3 or q not in cerca: continue
    R=[(r,A_[r[0]]["a"]) for r in l]
    for x in range(len(R)):
        for y in range(x+1,len(R)):
            (j1,i1,d1),(j2,i2,d2)=R[x][0],R[y][0]; u=np.subtract(xy[A_[j1]["nod"][i1+d1]],xy[q]); w=np.subtract(xy[A_[j2]["nod"][i2+d2]],xy[q])
            if u@w/(np.linalg.norm(u)*np.linalg.norm(w)+1e-9)<.5: continue
            n1,a1=rama(j1,i1,d1); n2,a2=rama(j2,i2,d2)
            if len(n1)<2 or len(n2)<2 or not any(abs(alt(k))>.15 for k in n1+n2): continue
            nb+=1; L1=LineString([xy[k] for k in n1])
            for k,an_ in zip(n2[1:],a2[1:]):
                pt=shapely.Point(xy[k]); s_=L1.project(pt); de=pt.distance(L1)
                if k in n1: continue
                acc=0
                for m in range(len(n1)-1):
                    e=math.dist(xy[n1[m]],xy[n1[m+1]])
                    if acc+e>=s_-1e-6: break
                    acc+=e
                if de>3.3: break   # desde aqui cada rama tiene su propio carril (5_marcas recorta el ancho en la linea media)
                aco.append((k,n1[m],n1[m+1],min(1,max(0,(s_-acc)/max(e,1e-6)))))
idn={q:i for i,q in enumerate(Y0)}; y=np.array(list(Y0.values())); y0=y.copy(); AL=np.array([alt(q) for q in Y0]); m_=np.where(np.abs(AL)>.15,1.,0.); m_[[idn[q] for q in duro]]=0
EE=[]; 
for v in A_:
    if v["c"]!="service": EE+=[(idn[p],idn[q],math.dist(xy[p],xy[q])) for p,q in zip(v["nod"],v["nod"][1:]) if p!=q]
EE=np.array(EE); e1,e2=EE[:,0].astype(int),EE[:,1].astype(int); lm=np.maximum(EE[:,2],.5)*.12; uso=(m_[e1]+m_[e2])>0; E0=(e1,e2,lm); e1,e2,lm=e1[uso],e2[uso],lm[uso]
# las rampas que se solapan con una calle a ras tambien pueden moverse aunque su nodo estuviera a ras
c0,c1,c2=(np.array([idn[k[i]] for k in aco],int) for i in range(3)); ct=np.array([k[3] for k in aco]); gr=np.zeros(len(y))
def acopla(y,f):
    yb=y[c1]*(1-ct)+y[c2]*ct; dif=yb-y[c0]; wa=m_[c0]; wb=np.maximum(m_[c1]*(1-ct),m_[c2]*ct); W=wa+wb; k=np.where(W>0,f/np.maximum(W,1e-9),0); dy=np.zeros(len(y)); n=np.zeros(len(y))
    np.add.at(dy,c0,dif*k*wa); np.add.at(n,c0,1); np.add.at(dy,c1,-dif*k*m_[c1]*(1-ct)); np.add.at(n,c1,1); np.add.at(dy,c2,-dif*k*m_[c2]*ct); np.add.at(n,c2,1); y+=dy/np.maximum(n,1)
def suaviza(y,g):
    d=y[e2]-y[e1]; ex=np.sign(d)*np.maximum(np.abs(d)-lm*g,0); W=m_[e1]+m_[e2]; dy=np.zeros(len(y)); n=np.zeros(len(y)); np.add.at(dy,e1,ex*m_[e1]/W); np.add.at(n,e1,1); np.add.at(dy,e2,-ex*m_[e2]/W); np.add.at(n,e2,1); y+=1.2*dy/np.maximum(n,1)
def resuelve(n1,n2,n3):
    for it in range(n3):
        if it<n2: acopla(y,1 if it<n1 else (n2-it)/(n2-n1))
        suaviza(y,1 if it<n1 else 1.15)
        if it<n1: y[:]+=(y0-y)*.002*m_
resuelve(800,1100,1500)
for ronda in range(2):   # donde la rampa no cabe, se alarga hasta 45 m por las calles vecinas
    mal=np.abs(y[e2]-y[e1])/(lm/.12)>.22; 
    if not mal.any(): break
    dist={int(k):0. for k in np.r_[e1[mal],e2[mal]]}; vz=collections.defaultdict(list)
    for p_,q_,l_ in zip(*E0): vz[p_].append((q_,l_/.12)); vz[q_].append((p_,l_/.12))
    h=[(0.,k) for k in dist]
    while h:
        o,u=heapq.heappop(h)
        if o>dist[u]: continue
        for w_,l_ in vz[u]:
            if o+l_<45 and o+l_<dist.get(w_,1e9): dist[w_]=o+l_; heapq.heappush(h,(o+l_,w_))
    fij=np.zeros(len(y),bool); fij[[idn[q] for q in duro]]=1
    for k in dist:
        if not fij[k]: m_[k]=1
    e1,e2,lm=E0; uso=(m_[e1]+m_[e2])>0; e1,e2,lm=e1[uso],e2[uso],lm[uso]; resuelve(200,300,900)
res=np.abs(y[c1]*(1-ct)+y[c2]*ct-y[c0]); print("bifurcaciones",nb,"acoples",len(aco),"puntos nuevos",nd,"residuo p95/max",np.percentile(res,95).round(2),res.max().round(2),"nodos movidos",int((np.abs(y-y0)>.1).sum()))
dd=np.abs(y[e2]-y[e1])/(lm/.12); print("pendiente p99/max",np.percentile(dd,99).round(2),dd.max().round(2),"mas de 25 %:",int((dd>.25).sum()))
cam=set(np.array(list(Y0),object)[np.abs(y-y0)>.05]); Y1=dict(zip(Y0,y)); tt=set()
for v in A_:
    v["y"]=[float(Y1[q]) for q in v["nod"]]; v["d"]=[y_-float(T.h(*p)) for y_,p in zip(v["y"],v["p"])]
    for q,p,d_ in zip(v["nod"],v["p"],v["d"]):
        if q in cam or abs(d_)>.15: tt|={(int((p[0]+a)//256),int((p[1]+b)//256)) for a in(-12,12) for b in(-12,12)}
(D/"teselas_rampas.txt").write_text(" ".join(f"{a},{b}" for a,b in sorted(tt) if -13<=a<=11 and -15<=b<=14)); print("teselas con rampas",len(tt))
grado=collections.Counter()
for v in A_:
    if v["c"]=="service": continue
    for q in v["nod"][1:-1]: grado[q]+=2
    grado[v["nod"][0]]+=1; grado[v["nod"][-1]]+=1
cruces={q:c for q,c in grado.items() if c>=3}
print("vias auto",len(A_),"tuneles largos",largos,"puentes elevados",len(sube),"nodos con desnivel",sum(abs(o)>.15 for o in off.values()),"cruces",len(cruces))
ch=[v["a"] for v in A_ if v["c"]=="residential"]; print("ancho residencial p10/50/90",np.percentile(ch,[10,50,90]))
# --- zonas
eo,no=osm("otros"); wo={i["id"]:i for i in eo if i["type"]=="way"}; Z=collections.defaultdict(list)
def tipo(t):
    l,u,na=t.get("leisure"),t.get("landuse"),t.get("natural")
    if na=="water": return "agua"
    if l=="pitch" or l=="track":
        sp,su=t.get("sport") or "",t.get("surface") or ""
        if su in("dirt","clay","ground","sand"): return "bosque"
        return "cesped" if (sp.startswith("soccer") or su=="grass" or sp in("rugby","baseball")) and su not in("asphalt","concrete") else "cancha"
    if t.get("place")=="square" or (t.get("highway")=="pedestrian"): return "plaza"
    if na in("wood","scrub") or u=="forest": return "bosque"
    if l in("park","garden","playground","golf_course") or u in("grass","village_green","meadow","recreation_ground","cemetery") or na=="grassland": return "cesped"
def add(k,ids):
    p=[xz(*no[q]) for q in ids if q in no]
    if len(p)>3: g=shapely.make_valid(Polygon(p)); Z[k]+= [q for q in getattr(g,"geoms",[g]) if q.geom_type=="Polygon"]
for i in eo:
    t=i.get("tags") or {}; k=tipo(t)
    if k and i["type"]=="way": add(k,i["nodes"])
    elif k and i["type"]=="relation":
        for m in i["members"]:
            if m["role"]!="inner" and m["ref"] in wo and wo[m["ref"]]["nodes"][0]==wo[m["ref"]]["nodes"][-1]: add(k,wo[m["ref"]]["nodes"])
for v in cargar():
    if v["area"] and len(v["p"])>3 and v["c"] in("pedestrian","footway"): g=shapely.make_valid(Polygon(v["p"])); Z["plaza"]+=[q for q in getattr(g,"geoms",[g]) if q.geom_type=="Polygon"]
x,z=hz["independencia"]["centro_xz"]
print({k:len(q) for k,q in Z.items()})
pie=[v for v in V if v["c"] in PIE]
pickle.dump(dict(vias=A_,pie=pie,edif=ok,zonas=dict(Z),cruces=cruces,xy={q:xy[q] for q in cruces},hitos=hp),open(D/"prep.pkl","wb")); print(round(time.time()-t0,1),"s")
