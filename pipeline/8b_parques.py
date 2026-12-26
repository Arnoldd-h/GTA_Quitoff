"""Plantas y mobiliario de las plazas y parques que se compararon con fotos. Va despues de 8_objetos.py y se puede repetir: lo que pone lleva la marca 65535 en ox y se quita al empezar.
1. Quita las plantas que quedaron sobre suelo de piedra y todo lo que cae dentro de la plataforma del Palacio de Cristal.
2. Plaza Grande: ocho jardines con setos, palmeras, arboles, faroles y bancas.   3. Asamblea: terraza arbolada y jardin.
4. La Carolina: arboledas densas con claros, hileras en el borde y menos arupos.   Con --prueba no escribe nada."""
from geo import *; from binario import *; import pickle, shapely, sys, collections
from shapely.geometry import Point, LineString, Polygon; from shapely import STRtree
MARCA=65535; T=Terreno(); P=pickle.load(open(D/"prep.pkl","rb")); Z=P["zonas"]; H=json.load(open(D/"hitos.json",encoding="utf8")); OUT=A/"ciudad"/"t"; F=A/"ciudad"/"trafico.json"; TR=json.load(open(F,encoding="utf8")); TI=TR["tipos"]
if "seto" not in TI: TI.append("seto")
ID={t:i for i,t in enumerate(TI)}; PLANTAS=[ID[t] for t in("arbol_urbano","eucalipto","palmera","cipres","arupo","arbusto","agave","seto")]; N=[]
def pon(t,x,z,rot,esc=1.): N.append((ID[t],x,z,rot,esc))
ls=np.array([LineString(v["p"]) for v in P["vias"]],object); an=np.array([v["a"]/2 for v in P["vias"]]); RT=STRtree(ls); lp=np.array([LineString(v["p"]) for v in P["pie"]],object); ap=np.array([(v["a"] or 2)/2 for v in P["pie"]]); PT=STRtree(lp)
ED=np.array([b[1] for b in P["edif"]]+P["hitos"],object); ET=STRtree(ED); NO=np.array(Z["cancha"]+Z["agua"]+Z["piedra"],object); NT=STRtree(NO)
def libre(q,mv=2.2,mp=1.1,me=2.6,mn=2.5):
    """Puntos lejos de calles, senderos, edificios y canchas (margenes en metros desde el borde)."""
    g=shapely.points(np.asarray(q,float).reshape(-1,2)); ok=np.ones(len(g),bool)
    for t,l,w,m in((RT,ls,an,mv),(PT,lp,ap,mp)): a,b=t.query(shapely.buffer(g,m+14),"intersects"); d=shapely.distance(g[a],l[b])-w[b]; ok[a[d<m]]=False
    for t,m in((ET,me),(NT,mn)): ok[t.query(shapely.buffer(g,m),"intersects")[0]]=False
    return ok
giro=lambda dx,dz: math.atan2(-dz,dx); cara=lambda dx,dz: math.atan2(dx,dz)
# ---- Plaza Grande
R=np.random.default_rng(1809); pg=Z["piedra"][0]; c0=np.array((-1624.,1999.)); cu=collections.Counter()
for h in pg.interiors:
    q=Polygon(h); q=q if q.exterior.is_ccw else Polygon(q.exterior.coords[::-1]); l=q.buffer(-.65,join_style="mitre").exterior
    for i,s in enumerate(np.arange(1.2,l.length-1,2.05)):   # seto a trechos
        if (i//4)%5<3:
            a,b=l.interpolate(s-.9),l.interpolate(s+.9)
            if a.distance(b)>1.7: m=l.interpolate(s); pon("seto",m.x,m.y,giro(b.x-a.x,b.y-a.y),.78)
    ex=q.buffer(1.0,join_style="mitre").exterior; ccw=1 if ex.is_ccw else -1; fa=[]
    for e in sorted(shapely.simplify(q,1.2).exterior.coords[:-1],key=lambda p:math.dist(p,c0)):   # faroles en las esquinas, primero las del monumento
        m=ex.interpolate(ex.project(Point(e)))
        if all(math.dist((m.x,m.y),o)>9 for o in fa): fa.append((m.x,m.y)); pon("farol_colonial",m.x,m.y,0.)
    for s in np.arange(4,ex.length-2,6.4):
        m=ex.interpolate(s); a,b=ex.interpolate(s-.9),ex.interpolate(s+.9); t=np.array((b.x-a.x,b.y-a.y))/max(.01,a.distance(b)); fu=np.array((t[1],-t[0]))*ccw   # hacia fuera del jardin
        if a.distance(b)>1.74 and all(math.dist((m.x,m.y),o)>2.6 for o in fa): pon("banca",m.x,m.y,cara(*fu))
    d=q.buffer(-2.6); x0,z0,x1,z1=q.bounds; pu=[]
    for _ in range(400):
        p=np.array((R.uniform(x0,x1),R.uniform(z0,z1)))
        if len(pu)>=q.area/62: break
        if d.contains(Point(p)) and all(math.dist(p,o)>5.4 for o in pu): pu.append(p)
    copa=q.buffer(-4.7)   # los arboles anchos, lejos de los caminos: no tapan el monumento
    for i,p in enumerate(pu): t=str(R.choice(["palmera","arbol_urbano","cipres"],p=[.1,.85,.05] if (den:=copa.contains(Point(p))) else [.27,.6,.13])); pon(t,*p,R.uniform(0,6.28),R.uniform(1.05,1.5) if t=="palmera" else R.uniform(.75,1.05) if t=="arbol_urbano" and den else R.uniform(.5,.7))
    for _ in range(int(q.area/26)):
        p=(R.uniform(x0,x1),R.uniform(z0,z1))
        if q.buffer(-1.6).contains(Point(p)) and all(math.dist(p,o)>1.6 for o in pu): pon("arbusto" if R.random()<.8 else "agave",*p,R.uniform(0,6.28),R.uniform(.6,1.))
# ---- Asamblea: marco del modelo (x a la derecha de quien la mira, y hacia el fondo)
R=np.random.default_rng(1960); h=H["asamblea"]; g=math.radians(130.4); mu=lambda x,y:(h["centro_xz"][0]+17.65+x*math.cos(g)-y*math.sin(g),h["centro_xz"][1]-(14.7+x*math.sin(g)+y*math.cos(g)))
for x in np.arange(17,47,5.4):
    for y in (-4.2,-9.4,-14.6):
        if y>-5 and 24<x<30: continue
        a,b=mu(x+R.uniform(-.7,.7),y+R.uniform(-.6,.6)); pon("arbol_urbano",a,b,R.uniform(0,6.28),R.uniform(.55,.85))
jz=Polygon([(-52,-4),(-20,-4),(-21,-15),(-34,-24),(-57,-24)]); l=[]
for _ in range(900):
    x,y=R.uniform(-58,-19),R.uniform(-25,-3.5)
    if jz.contains(Point(x,y)) and all(math.dist((x,y),o)>4.9 for o in l): l.append((x,y))
q=[mu(*p) for p in l]
for p,o in zip(q,libre(q,2.6,1.4,2.,1.)):
    if o: pon("arbol_urbano" if R.random()<.8 else "cipres",*p,R.uniform(0,6.28),R.uniform(1.05,1.5))
# ---- palmeras de Santo Domingo y arboles frente al estadio, donde salen en las fotos
R=np.random.default_rng(1534)
for x,z in ((-1694,2406.7),(-1694.4,2412.8)): pon("palmera",x,z,R.uniform(0,6.28),1.05)
h=H["estadio"]; g=math.radians(78.3); es=lambda x,y:(h["centro_xz"][0]+x*math.cos(g)-y*math.sin(g),h["centro_xz"][1]-(x*math.sin(g)+y*math.cos(g)))
for t,x,y,e in (("arbol_urbano",-3,111,1.25),("palmera",-52,122,1.),("palmera",-60,121,.9),("palmera",-68,119,1.05),("arbol_urbano",46,113,.8),("arbol_urbano",58,111,.9)): pon(t,*es(x,y),R.uniform(0,6.28),e)
# ---- Cruz del Papa: los arboles grandes a los dos lados del parqueadero
R=np.random.default_rng(1985)
for t,x,z,e in (("cipres",1295.8,-2088.3,1.5),("cipres",1286.4,-2089.6,1.9),("cipres",1281,-2090.6,1.6),("cipres",1273,-2092.3,1.9),("cipres",1259,-2094.6,1.7),("arbol_urbano",1302,-2110.9,1.7),("arbol_urbano",1294,-2111.9,1.9),("arbol_urbano",1283,-2113.2,1.8),("eucalipto",1289,-2112.5,.8),("arbol_urbano",1270,-2115,1.5)): pon(t,x,z,R.uniform(0,6.28),e)
# ---- La Carolina
R=np.random.default_rng(1978); car=next(z for z in Z["cesped"] if z.contains(Point(1500,-2000))); shapely.prepare(car); on=[(*(np.array((math.cos(a),math.sin(a)))*2*math.pi/L_),f) for a,L_,f in zip(R.uniform(0,math.pi,24),np.exp(R.uniform(math.log(70),math.log(240),24)),R.uniform(0,6.28,24))]
campo=lambda x,z,w:sum(np.cos(a*x+b*z+f) for a,b,f in w)/math.sqrt(len(w)/2); x0,z0,x1,z1=car.bounds; PASO=9.6; q=[]
for j,z in enumerate(np.arange(z0,z1,PASO*.87)):
    x=np.arange(x0+(j%2)*PASO/2,x1,PASO); q.append(np.c_[x,np.full(len(x),z)])
q=np.concatenate(q); q+=R.uniform(-3,3,q.shape); q=q[shapely.contains_xy(car.buffer(-2.5),q)]; f=campo(q[:,0],q[:,1],on[:12]); e=campo(q[:,0]+900,q[:,1],on[12:]); cruz=np.hypot(q[:,0]-H["cruz_papa"]["centro_xz"][0],q[:,1]-H["cruz_papa"]["centro_xz"][1]); f+=.9*np.exp(-((cruz-62)/24)**2)
k=(f>-.28)|(R.random(len(q))<.07); q,f,e=q[k],f[k],e[k]; k=libre(q); q,f,e=q[k],f[k],e[k]
for (x,z),e_ in zip(q,e):
    t=str(R.choice(["cipres","arbol_urbano","eucalipto"],p=[.72,.24,.04] if e_>.55 else [.1,.3,.6] if e_<-.85 else [.12,.82,.06])) if R.random()>.07 else str(R.choice(["palmera","arupo","arbusto"],p=[.3,.3,.4]))
    a,b=dict(cipres=(.95,1.65),arbol_urbano=(1.05,1.8),eucalipto=(.55,.95),palmera=(.8,1.2),arupo=(.8,1.2),arbusto=(.8,1.3))[t]; pon(t,x,z,R.uniform(0,6.28),R.uniform(a,b)); cu[t]+=1
bo=car.buffer(-3.4); bo=[l for p in shapely.get_parts([bo]) for l in [p.exterior]]; q=[(p.x,p.y) for l in bo for s in np.arange(0,l.length,9.5) for p in [l.interpolate(s+R.uniform(-1.5,1.5))]]; q=[p for p,o in zip(q,libre(q,1.6,.9,2.5,2.)) if o and R.random()<.8]
for x,z in q: t=str(R.choice(["arbol_urbano","arupo","cipres","palmera"],p=[.7,.12,.12,.06])); pon(t,x,z,R.uniform(0,6.28),R.uniform(.65,1.05)); cu["borde"]+=1
print("La Carolina:",dict(cu),"en",round(car.area),"m2")
# ---- escribe solo las teselas que cambian
N=np.array(N); y=T.h(N[:,1],N[:,2])+.15; ix,iz=indice(N[:,1],N[:,2]); piedra=shapely.union_all([g.buffer(.3) for g in Z["piedra"]]); shapely.prepare(piedra); cx,cz=H["palacio_cristal"]["centro_xz"]; pod=(cx-5.5,cz-3.78,31.); quit_=collections.Counter(); toc=[]; x0,z0,x1,z1=piedra.bounds
TS={(int(a),int(b)) for a,b in zip(ix,iz)}|{(a,b) for g in Z["piedra"] for u in[g.bounds] for a in range(int(u[0]//TAM),int(u[2]//TAM)+1) for b in range(int(u[1]//TAM),int(u[3]//TAM)+1)}
for a,b in sorted(TS):
    r=OUT/f"o_{a}_{b}.bin"
    if r.exists(): o,ex=leer(r)
    else: o,ex=dict(op=np.zeros((0,5),np.float32),ot=np.zeros(0,np.uint8),ox=np.zeros(0,np.uint16)),dict(placas=[])
    op,ot,ox=o["op"].copy(),o["ot"].copy(),o["ox"].copy(); ori=(op.tobytes(),ot.tobytes(),ox.tobytes()); v=ox!=MARCA; pl=np.isin(ot,PLANTAS); m=pl&shapely.contains_xy(piedra,op[:,0],op[:,2]); m|=np.hypot(op[:,0]-pod[0],op[:,2]-pod[1])<pod[2]; m&=v
    for t in ot[m]: quit_[TI[t]]+=1
    ar=v&(ot==ID["arupo"])&shapely.contains_xy(car,op[:,0],op[:,2])&((np.abs(np.floor(op[:,0]*7.3)+np.floor(op[:,2]*3.1)).astype(int)%10)<7); ot[ar]=ID["arbol_urbano"]; quit_["arupo por arbol"]+=int(ar.sum())
    s=v&~m; w=(ix==a)&(iz==b); n=N[w]; op=np.concatenate([op[s],np.c_[n[:,1],y[w],n[:,2],n[:,3],n[:,4]].astype(np.float32)]); ot=np.concatenate([ot[s],n[:,0].astype(np.uint8)]); ox=np.concatenate([ox[s],np.full(len(n),MARCA,np.uint16)])
    if (op.tobytes(),ot.tobytes(),ox.tobytes())==ori: continue
    toc.append(f"{a},{b}")
    if "--prueba" not in sys.argv: guardar(r,dict(op=op,ot=ot,ox=ox,**({"cb":o["cb"]} if "cb" in o else {})),ex)
if "--prueba" not in sys.argv and json.load(open(F,encoding="utf8"))["tipos"]!=TI: json.dump(TR,open(F,"w",encoding="utf8"),ensure_ascii=False,separators=(",",":"))
print("puestos",len(N),dict(collections.Counter(TI[int(t)] for t in N[:,0]))); print("quitados",dict(quit_)); print("teselas",len(toc)," ".join(toc))
