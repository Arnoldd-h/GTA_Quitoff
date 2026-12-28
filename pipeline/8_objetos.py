"""Mobiliario, senales, arboles y cables por tesela (o_ix_iz.bin) + grafo de trafico + relieve para el juego."""
from geo import *; from binario import *; import pickle, shapely, collections, gzip, time, paradas
from shapely.geometry import LineString, Point
from shapely import STRtree
t0=time.time(); T=Terreno(); P=pickle.load(open(D/"prep.pkl","rb")); V=P["vias"]; C=P["cruces"]; R=np.random.default_rng(1822)
JER={"trunk","primary","secondary","tertiary"}; clase=lambda v: v["c"].replace("_link","")
AV=V; ls=[LineString(v["p"]) for v in AV]; RT=STRtree(ls); an=np.array([v["a"]/2 for v in AV])
ED=np.array([b[1] for b in P["edif"]]+P["hitos"],object); ET=STRtree(ED)
TIPOS=["arbol_urbano","eucalipto","palmera","cipres","arupo","arbusto","agave","farola","farol_colonial","poste_electrico","semaforo_brazo","semaforo_poste","senal_pare","senal_ceda","senal_una_via_d","senal_una_via_i","senal_no_estacionar","senal_no_entre","senal_50","senal_30","senal_peatones","senal_escolar","senal_curva","senal_radar","parada_bus","parada_trole","metro_boca","banca","basurero","contenedor_basura","hidrante","bolardo","kiosco","puesto_comida","valla_publicitaria","bicicletas","pileta","buzon","cabina","senal_guia","parada_trole_c","seto"]   # el juego guarda el numero: solo anadir al final
ID={t:i for i,t in enumerate(TIPOS)}; O=[]   # tipo,x,z,rot,esc,extra
def centro(x,z): return -2450<x<-950 and 1450<z<2800
def libre(pts,mr=.25,me=.35):
    pts=np.asarray(pts,float).reshape(-1,2); g=shapely.points(pts); ok=np.ones(len(g),bool)
    a,b=RT.query(shapely.buffer(g,9.5),"intersects"); 
    d=shapely.distance(g[a],np.array(ls,object)[b])-an[b]; ok[a[d<mr]]=False
    a,b=ET.query(shapely.buffer(g,me),"intersects"); ok[a]=False; return ok
def pon(t,x,z,rot=0.,esc=1.,ex=0): O.append((ID[t],x,z,rot,esc,ex))
def varios(l,mr=.25,me=.35):   # l: (tipo,x,z,rot,esc,ex)
    if not l: return 0
    ok=libre([(q[1],q[2]) for q in l],mr,me); k=0
    for q,o in zip(l,ok):
        if o: pon(*q); k+=1
    return k
class Via:
    def __init__(s,v):
        s.p=np.array(v["p"]); L=np.hypot(*np.diff(s.p,axis=0).T); s.s=np.r_[0,np.cumsum(L)]; s.L=s.s[-1]; s.d=np.abs(v["d"])
    def en(s,q):
        q=min(max(q,0),s.L); i=min(max(np.searchsorted(s.s,q)-1,0),len(s.p)-2); a,b=s.p[i],s.p[i+1]; l=max(1e-6,s.s[i+1]-s.s[i]); t=(b-a)/l; return a+t*(q-s.s[i]),t,max(s.d[i],s.d[i+1])
cara=lambda dx,dz: math.atan2(dx,dz)
der=lambda t:(-t[1],t[0])
# --- arboles
Z=P["zonas"]; ptj=json.load(open(D/"osm"/"puntos.json",encoding="utf8"))["elements"]; verdes=Z["cesped"]+Z["bosque"]; VTt=STRtree(verdes)
arb=[xz(q["lat"],q["lon"]) for q in ptj if (q.get("tags") or {}).get("natural")=="tree"]
eo,no=osm("otros")
for w in eo:
    if (w.get("tags") or {}).get("natural")=="tree_row":
        l=LineString([xz(*no[q]) for q in w["nodes"] if q in no]); arb+= [l.interpolate(s).coords[0] for s in np.arange(0,l.length,9)]
arb=np.array(arb); enp=np.zeros(len(arb),bool); enp[VTt.query(shapely.points(arb),"within")[0]]=True
def especie(x,z,parque):
    if centro(x,z): return R.choice(["arbol_urbano","palmera","arupo","arbol_urbano"],p=[.45,.3,.15,.1])
    return R.choice(["arbol_urbano","eucalipto","cipres","arupo","palmera"],p=[.46,.24,.14,.1,.06] if parque else [.55,.05,.1,.16,.14])
L=[(str(especie(x,z,e)),x,z,R.uniform(0,6.28),R.uniform(.8,1.25),0) for (x,z),e in zip(arb,enp)]
dens={"cesped":1/430,"bosque":1/150}
for k,den in dens.items():
    for g in Z[k]:
        if g.area<150: continue
        n=int(min(g.area*den,2200)); x0,z0,x1,z1=g.bounds; q=np.c_[R.uniform(x0,x1,n*2),R.uniform(z0,z1,n*2)]; q=q[shapely.contains_xy(g,q)][:n]
        for x,z in q: L.append((str(R.choice(["eucalipto","cipres","arbusto","arbol_urbano"],p=[.6,.1,.2,.1])) if k=="bosque" else str(R.choice(["arbusto","arbol_urbano","arupo","agave"],p=[.35,.4,.15,.1])),x,z,R.uniform(0,6.28),R.uniform(.7,1.3),0))
# laderas sin urbanizar
q=np.c_[R.uniform(-3300,3050,26000),R.uniform(-3800,3700,26000)]; g=shapely.points(q); lej=np.ones(len(q),bool); lej[ET.query(shapely.buffer(g,26),"intersects")[0]]=False; lej[VTt.query(g,"within")[0]]=False
for x,z in q[lej]: L.append((str(R.choice(["eucalipto","arbusto","agave","cipres"],p=[.52,.32,.1,.06])),x,z,R.uniform(0,6.28),R.uniform(.7,1.3),0))
print("arboles",varios(L,.6,1.3),"de",len(L))
# --- farolas, postes y cables
cab=[]; F=[]; PO=[]
for v in V:
    c=clase(v); w=Via(v)
    if c=="service" or w.L<14: continue
    cen=centro(*w.en(w.L/2)[0]); jer=c in JER; paso=34 if jer and not cen else 24 if cen else 0
    if paso:
        k=0
        for s in np.arange(paso/2,w.L,paso):
            p,t,d=w.en(s); 
            if d>.15: continue
            lado=1 if v["ow"] or k%2==0 else -1; k+=1; r=der(t); o=v["a"]/2+.55; x,z=p[0]+r[0]*o*lado,p[1]+r[1]*o*lado
            ax=(-r[0]*lado,-r[1]*lado); F.append(("farol_colonial" if cen else "farola",x,z,math.atan2(-ax[1],ax[0]),1.,0))
    elif c in("residential","unclassified","living_street"):
        lado=1 if v["id"]%2 else -1; fila=[]
        for s in np.arange(6,w.L-3,33):
            p,t,d=w.en(s); r=der(t); o=v["a"]/2+.5; fila.append((p[0]+r[0]*o*lado,p[1]+r[1]*o*lado,cara(*t),d))
        PO.append(fila)
nf=varios(F,.2,.2); npo=0
for fila in PO:
    if not fila: continue
    ok=libre([(a,b) for a,b,_,_ in fila],.15,.12); ant=None
    for (x,z,r,d),o in zip(fila,ok):
        if not o or d>.15: ant=None; continue
        pon("poste_electrico",x,z,r,1.,0); npo+=1
        if ant and math.dist(ant,(x,z))<45:
            y0,y1=float(T.h(*ant))+.15,float(T.h(x,z))+.15; dx,dz=x-ant[0],z-ant[1]; l=math.hypot(dx,dz); nx,nz=-dz/l,dx/l
            for of,al,co in((-.7,8.7,.7),(0.,8.8,.7),(.7,8.7,.7),(.12,7.3,1.0),(.2,6.9,1.2)):
                m=6; q=[(ant[0]+dx*i/m+nx*of,y0+(y1-y0)*i/m+al-co*4*(i/m)*(1-i/m),ant[1]+dz*i/m+nz*of) for i in range(m+1)]; cab+= [(a,b) for a,b in zip(q,q[1:])]
        ant=(x,z)
print("farolas",nf,"postes",npo,"tramos de cable",len(cab),round(time.time()-t0,1),"s")
# --- grafo: tramos entre cruces
nodos={}; aris=[]; nom={"":0}; 
def nid(q,p): 
    if q not in nodos: nodos[q]=(len(nodos),p)
    return nodos[q][0]
sem={}; pares=set(); ced=set(); cruz={}
for q in ptj:
    h=(q.get("tags") or {}); k=h.get("highway")
    if k=="traffic_signals" or h.get("crossing")=="traffic_signals": sem[q["id"]]=xz(q["lat"],q["lon"])
    if k=="stop": pares.add(q["id"])
    if k=="give_way": ced.add(q["id"])
sk=[k for k,h in ((q["id"],q.get("tags") or {}) for q in ptj) if h.get("highway")=="traffic_signals"]
sp=np.array([sem[k] for k in sk]); par=list(range(len(sk)))
def raiz(i):
    while par[i]!=i: par[i]=par[par[i]]; i=par[i]
    return i
for a,b in STRtree(shapely.points(sp)).query(shapely.points(sp),"dwithin",distance=32).T: par[raiz(a)]=raiz(b)
gr={k:raiz(i) for i,k in enumerate(sk)}; eje={}
sset=set(sk); ns=0; AR=[]; SV=[]
def fase(g,t):
    a=math.atan2(t[1],t[0])%math.pi
    if g not in eje: eje[g]=a
    d=abs(a-eje[g]); d=min(d,math.pi-d); return 0 if d<math.pi/4 else 1
for v in V:
    c=clase(v)
    if c=="service": continue
    w=Via(v); N_=v["nod"]; cort=[0]+[i for i in range(1,len(N_)-1) if N_[i] in C]+[len(N_)-1]; nm=nom.setdefault(v["n"],len(nom))
    try: vm=int(v["vmax"])
    except ValueError: vm={"trunk":70,"primary":50,"secondary":50,"tertiary":40}.get(c,30)
    for i,j in zip(cort,cort[1:]):
        if w.s[j]-w.s[i]<.5: continue
        idx=[i]
        for k in range(i+1,j):   # simplifica puntos casi alineados
            a,b,q=w.p[idx[-1]],w.p[k+1],w.p[k]; l=math.dist(a,b)
            if l>42 or abs((b[0]-a[0])*(q[1]-a[1])-(b[1]-a[1])*(q[0]-a[0]))/max(l,.1)>.12 or w.d[k]>.1: idx.append(k)
        idx.append(j); aris.append(dict(a=nid(N_[i],v["p"][i]),b=nid(N_[j],v["p"][j]),n=nm,c=c,w=v["a"],l=v["l"],ow=int(v["ow"]),v=vm,p=[round(float(q),2) for k in idx for q in(v["p"][k][0],v["y"][k],v["p"][k][1])]))
        AR.append((w,i,j,N_,v))
    # senales verticales
    S=[]
    for k,q in enumerate(N_):
        if w.d[k]>.15 or w.L<16: continue
        for es,tt in((pares,"senal_pare"),(ced,"senal_ceda")):
            if q in es: p,t,_=w.en(w.s[k]); t=t if v["ow"] or w.L-w.s[k]<w.s[k] else -t; r=der(t); o=v["a"]/2+.45; S.append((tt,p[0]+r[0]*o,p[1]+r[1]*o,cara(-t[0],-t[1]),1.,0))
    def lat(t_,s,di=1,lado=1): p,t,d=w.en(s); t=t*di; r=der(t); o=v["a"]/2+.45; return (t_,p[0]+r[0]*o*lado,p[1]+r[1]*o*lado,cara(-t[0],-t[1]),1.,0) if d<.15 else None
    if w.L>40:
        u=R.random(5)
        if v["ow"] and u[0]<.5: S.append(lat("senal_una_via_d" if u[1]<.5 else "senal_una_via_i",7))
        if c in JER and u[1]<.35: S.append(lat("senal_50" if vm>=50 else "senal_30",22))
        if u[2]<.22: S.append(lat("senal_no_estacionar",w.L*.5))
        if u[3]<.1: S.append(lat("senal_peatones",w.L*.35))
        if u[4]<.04: S.append(lat("senal_escolar",w.L*.6))
        if v["ow"] and u[4]>.8: S.append(lat("senal_no_entre",w.L-9,-1))
        if c in JER and u[4]>.93: S.append(lat("valla_publicitaria",w.L*.5))
    SV+=[s for s in S if s]
# semaforos por cruce regulado: todos los accesos de un cruce con algun semaforo a menos de 14 m
rad=collections.defaultdict(float)
for v in V:
    if clase(v)!="service":
        for q in v["nod"]:
            if q in C: rad[q]=max(rad[q],v["a"]/2)
ST=STRtree(shapely.points(sp)); cn=list(C); a,b=ST.query(shapely.points(np.array([P["xy"][q] for q in cn])),"dwithin",distance=14); REG={cn[i]:raiz(int(k)) for i,k in zip(a,b)}
regp=STRtree(shapely.points(np.array([P["xy"][q] for q in REG]))); SM=[]
for e,(w,i,j,N_,v) in zip(aris,AR):
    L_=w.s[j]-w.s[i]; sg=[]
    for di in((1,) if v["ow"] else (1,-1)):
        q,o=(N_[j],N_[i]) if di==1 else (N_[i],N_[j])
        if q in REG and not(o in REG and REG[o]==REG[q] and L_<26) and L_>9:
            r0=min(rad[q]+4.6,L_*.6); s_=w.s[j]-r0 if di==1 else w.s[i]+r0; g=REG[q]
        else:
            m=[k for k in range(i+1,j) if N_[k] in sset]
            if not m: continue
            k=m[0]
            if regp.query(Point(w.p[k]),"dwithin",distance=32).size: continue
            s_=w.s[k]-di*3.4; g=raiz(sk.index(N_[k]))
        p,t,d=w.en(s_)
        if d>.15: continue
        t=t*di; f=fase(g,t); sg.append([round(float(s_-w.s[i]),1),di,int(g),f]); r=der(t); o_=v["a"]/2+.6
        SM.append(("semaforo_brazo" if clase(v) in JER and v["a"]>6 else "semaforo_poste",p[0]+r[0]*o_,p[1]+r[1]*o_,cara(-t[0],-t[1]),1.,(int(g)%8000)*2+f))
    if sg: e["s"]=sg
ns=len(SM); np_=varios(SM,-.7,.05); varios(SV,.15,.12); print("semaforos",ns,"con poste",np_,"cruces regulados",len(REG),round(time.time()-t0,1),"s")
print("tramos",len(aris),"nodos",len(nodos),"grupos",len(eje))
# --- placas con nombre en las esquinas
inc=collections.defaultdict(list); pl=[]
for e in aris:
    p=np.array(e["p"]).reshape(-1,3)[:,[0,2]]
    for q,a,b in((e["a"],p[0],p[1]),(e["b"],p[-1],p[-2])): inc[q].append((e["n"],(b-a)/max(.1,math.dist(a,b)),e["w"]/2))
nombres=list(nom)
for q,(i,p) in nodos.items():
    I=[k for k in inc[i] if k[0]]
    if len({k[0] for k in I})<2 or abs(yy:=0)>1: continue
    a=I[0]; b=max((k for k in I if k[0]!=a[0]),key=lambda k:abs(k[1][0]*a[1][1]-k[1][1]*a[1][0])); 
    if abs(b[1][0]*a[1][1]-b[1][1]*a[1][0])<.5: continue
    x=p[0]+a[1][0]*(b[2]+.9)+b[1][0]*(a[2]+.9); z=p[1]+a[1][1]*(b[2]+.9)+b[1][1]*(a[2]+.9)
    if libre([(x,z)],.1,.1)[0]: pl.append((x,z,math.atan2(-a[1][1],a[1][0]),nombres[a[0]],nombres[b[0]]))
# --- otros puntos del mapa
cr=RT.query_nearest
def hacia(x,z):
    i=int(RT.nearest(Point(x,z))); q=ls[i].interpolate(ls[i].project(Point(x,z))); d=math.hypot(q.x-x,q.y-z); return i,(q.x-x)/max(d,.01),(q.y-z)/max(d,.01),d,q
S=[]; MP={"bench":"banca","waste_basket":"basurero","waste_disposal":"contenedor_basura","bicycle_rental":"bicicletas","telephone":"cabina","post_box":"buzon","fountain":"pileta"}; nb=0
for q in ptj:
    h=q.get("tags") or {}
    if "lat" not in q: continue
    x,z=xz(q["lat"],q["lon"]); a=h.get("amenity")
    if h.get("highway")=="bus_stop" and q["id"] not in paradas.PUNTOS:   # las del trolebus van aparte
        i,dx,dz,d,c=hacia(x,z)
        if d<25: o=an[i]+1.9; S.append(("parada_bus",c.x-dx*o,c.y-dz*o,cara(dx,dz),1.,0)); nb+=1
    elif h.get("highway")=="speed_camera": i,dx,dz,d,c=hacia(x,z); o=an[i]+.5; S.append(("senal_radar",c.x-dx*o,c.y-dz*o,cara(dx,dz),1.,0))
    elif a in MP: i,dx,dz,d,c=hacia(x,z); S.append((MP[a],x,z,cara(dx,dz),1.,0))
    elif "Metro de Quito" in h.get("name","") and h.get("railway")=="station" or h.get("name","").startswith("Estación ") and "Metro" in h.get("name",""): pon("metro_boca",x+6,z,0.,1.,0)
for v in V:
    if clase(v) in JER|{"residential"}:
        w=Via(v)
        if w.L>50:
            p,t,d=w.en(R.uniform(12,w.L-12)); r=der(t); cen=centro(*p); o=v["a"]/2+.7
            if d<.15 and R.random()<.4: S.append((str(R.choice(["hidrante","basurero","contenedor_basura","kiosco","puesto_comida","buzon"],p=[.22,.3,.16,.12,.17,.03])),p[0]+r[0]*(o+.4),p[1]+r[1]*(o+.4),cara(-r[0],-r[1]),1.,0))
varios(S,.35,.5)
# --- estaciones del trolebus: quitan lo que haya en su sitio, y la gente las rodea
CO=paradas.Colocador(P,T,[(o[1],o[2]) for o in O if TIPOS[o[0]].startswith("semaforo")]); ES=[q for q in (CO.coloca(k) for k in paradas.PUNTOS) if q]; YE={}; fuera=collections.Counter()
for e in ES:
    m=paradas.estorba(e,[TIPOS[o[0]] for o in O],[o[1] for o in O],[o[2] for o in O]); fuera.update((TIPOS[o[0]],e["n"]) for o,f in zip(O,m) if f); O=[o for o,f in zip(O,m) if not f]; b=e["techo"].union(e["base"]); pl=[k for k in pl if b.distance(Point(k[0],k[1]))>.35]
for e in ES: YE[len(O)]=paradas.altura(e); pon(e["t"],e["x"],e["z"],e["rot"],1.,paradas.dato(e))
print("estaciones",len(ES),"de",len(paradas.PUNTOS),"tramos de acera con desvio",paradas.desvios(ES,aris,CO),"retirados",dict(fuera),round(time.time()-t0,1),"s")
# --- escribe
O=np.array(O); YO=T.h(O[:,1],O[:,2])+.15
for i,y in YE.items(): YO[i]=y
ix,iz=indice(O[:,1],O[:,2]); cb=np.array(cab); cx,cz=indice(cb[:,0,0],cb[:,0,2]); PL=collections.defaultdict(list)
for x,z,r,a,b in pl: PL[(math.floor(x/TAM),math.floor(z/TAM))].append([round(x,2),round(float(T.h(x,z))+.15,2),round(z,2),round(r,3),a,b])
OUT=A/"ciudad"/"t"; nt=0
for a in range(-13,12):
    for b in range(-15,15):
        s=(ix==a)&(iz==b); q=O[s]; c=cb[(cx==a)&(cz==b)]; k=PL.get((a,b),[])
        if not len(q) and not k: continue
        y=YO[s]; arr=dict(op=np.c_[q[:,1],y,q[:,2],q[:,3],q[:,4]].astype(np.float32) if len(q) else np.zeros((0,5),np.float32),ot=q[:,0].astype(np.uint8),ox=q[:,5].astype(np.uint16))
        if len(c): arr["cb"]=c.reshape(-1,3).astype(np.float32)
        guardar(OUT/f"o_{a}_{b}.bin",arr,dict(placas=k)); nt+=1
json.dump(dict(nombres=nombres,nodos=[c for _,p in nodos.values() for c in(round(p[0],1),round(p[1],1))],aristas=aris,tipos=TIPOS),open(A/"ciudad"/"trafico.json","w",encoding="utf8"),ensure_ascii=False,separators=(",",":"))
guardar(A/"ciudad"/"relieve.bin",dict(h=T.H.astype(np.float32)),dict(x0=T.x0,z0=T.z0,nx=T.H.shape[1],nz=T.H.shape[0],celda=CELDA))
if not (A/"ciudad"/"lejos.bin").exists():
    n=181; g=np.linspace(-21600,21600,n); X,Zz=np.meshgrid(g,g); H=muestrear(11,X,Zz,70); guardar(A/"ciudad"/"lejos.bin",dict(h=H.astype(np.float32)),dict(n=n,lado=43200)); print("entorno: altura",H.min().round(),H.max().round())
print("objetos",len(O),collections.Counter(TIPOS[int(i)] for i in O[:,0]).most_common(40),"placas",len(pl),"paradas",nb,"teselas",nt,round(time.time()-t0,1),"s")
