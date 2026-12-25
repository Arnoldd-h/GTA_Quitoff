"""Estaciones del trolebus: que punto de OpenStreetMap lleva anden, a que lado de la via, y el mejor hueco para el.
Lo usa 8_objetos.py al crear la ciudad.   A mano:  python pipeline/paradas.py          tabla con holguras y pendientes
                                                   python pipeline/paradas.py pon [origen]   anade las estaciones a las teselas ya hechas, sin tocar lo demas

Cada anden se apoya junto a la via por la que pasa el trolebus, con las puertas hacia ella y la rampa hacia el cruce mas
cercano (extremo +X del modelo). Nunca pisa una calzada, un edificio ni un paso cebra."""
from geo import *; from binario import *
import pickle, shapely, shutil
from shapely.geometry import LineString, Point, Polygon
from shapely.affinity import affine_transform
NOMBRES=["LA Y","ESTADIO","EL FLORÓN","MARIANA DE JESÚS","CUERO Y CAICEDO","LA COLÓN","SANTA CLARA","MARISCAL","EL EJIDO","LA ALAMEDA","BANCO CENTRAL","HERMANO MIGUEL","PLAZA MARÍN","PLAZA DEL TEATRO","MONTÚFAR","PLAZA CHICA","SANTO DOMINGO","CUMANDÁ","RECOLETA"]   # orden del atlas de rotulos: solo anadir al final
# modelo: largo del anden, ancho, largo de la rampa o la escalinata
MODELO={"parada_trole":(20.,3.,5.),"parada_trole_c":(12.,2.2,1.5)}
G,C="parada_trole","parada_trole_c"
# Sin anden por falta de sitio: Cumanda (345188923), con la calle elevada en un viaducto de 150 m, y Recoleta oeste (345189534), con 1 m de vereda.
# punto OSM: (rotulo, modelo, lado en que queda el anden, cuanto se puede mover a lo largo de la via)
PUNTOS={1625427721:("LA Y",G,"E",40),3644910308:("LA Y",G,"O",40),345186582:("ESTADIO",G,"E",40),1625427760:("ESTADIO",G,"O",40),345185779:("EL FLORÓN",G,"E",40),1625427841:("EL FLORÓN",G,"O",45),
 345185780:("MARIANA DE JESÚS",G,"E",40),1625427879:("MARIANA DE JESÚS",G,"O",40),345185781:("CUERO Y CAICEDO",G,"E",40),1625427929:("CUERO Y CAICEDO",G,"O",40),345185011:("LA COLÓN",G,"E",45),1625428017:("LA COLÓN",G,"O",40),
 345184584:("SANTA CLARA",G,"E",35),345184585:("MARISCAL",G,"O",40),345184394:("EL EJIDO",G,"E",20),345184408:("EL EJIDO",G,"O",20),345184163:("LA ALAMEDA",C,"E",35),1618854708:("LA ALAMEDA",G,"O",40),
 345183244:("BANCO CENTRAL",G,"N",25),345183240:("HERMANO MIGUEL",G,"S",30),345183087:("PLAZA DEL TEATRO",G,"N",25),345187984:("PLAZA CHICA",C,"O",25),345188138:("SANTO DOMINGO",G,"S",20),345188130:("SANTO DOMINGO",G,"N",25),
 345190302:("RECOLETA",G,"E",20),4790239522:("MONTÚFAR",C,"S",25),9659791090:("PLAZA MARÍN",C,"S",15)}
# andenes que el mapa trae dibujados (via de OpenStreetMap) y cuanto se arriman, si hace falta, hasta la calzada
ANDEN={345183244:149576753,345188138:149573997}; ARRIMA={345183244:4.,345188138:6.5}; REALES={}; MURO={9659791090:.9}   # en el pasaje de Plaza Marin, pegado a la pared
LADO={"N":(0,-1),"S":(0,1),"E":(1,0),"O":(-1,0)}

class Colocador:
    def __init__(s,P,T,evita=()):   # evita: puntos que no se pueden mover (semaforos)
        s.evita=shapely.MultiPoint(list(evita)); shapely.prepare(s.evita); s.V=P["vias"]; s.T=T; s.ls=np.array([LineString(v["p"]) for v in s.V],object); s.RT=shapely.STRtree(s.ls)
        s.ED=np.array([b[1] for b in P["edif"]]+P["hitos"],object); s.ET=shapely.STRtree(s.ED); s.pie=[(v,LineString(v["p"])) for v in P["pie"]]
        t={q["id"]:q.get("tags") or {} for q in osm("vias")[0] if q["type"]=="way"}; bus=lambda v:t.get(v["id"],{}).get("trolley_wire")=="yes" or t.get(v["id"],{}).get("bus")=="designated"
        s.excl=np.array([v["c"]=="service" and bus(v) for v in s.V]); s.punta={}
        for i,v in enumerate(s.V):
            for q in {v["nod"][0],v["nod"][-1]}: s.punta.setdefault(q,[]).append(i)
        s.pt={q["id"]:q for q in json.load(open(D/"osm"/"puntos.json",encoding="utf8"))["elements"] if "lat" in q}
        s.cid=[k for k,q in s.pt.items() if (q.get("tags") or {}).get("highway")=="crossing" or (q.get("tags") or {}).get("crossing")]; s.ceb=[xz(s.pt[k]["lat"],s.pt[k]["lon"]) for k in s.cid]; w=set(s.cid); s.en={}
        for i,v in enumerate(s.V):
            for m,q in enumerate(v["nod"]):
                if q in w: s.en.setdefault(q,[]).append((i,m))
        s.CT=shapely.STRtree(shapely.points(np.array(s.ceb)))
        for f in("vias","edificios"):
            e,no=osm(f)
            for w in e:
                if w["type"]=="way" and w["id"] in ANDEN.values():
                    for a,b in ANDEN.items():
                        if b==w["id"]: REALES[a]=Polygon([xz(*no[i]) for i in w["nodes"]])
    def guia(s,k,x,z):
        """Linea por la que pasa el trolebus junto al punto k, prolongada 130 m a cada lado. Devuelve (linea, media calzada, vias usadas)."""
        I=sorted((i for i,v in enumerate(s.V) if k in v["nod"]),key=lambda i:not s.excl[i])
        if not I:
            m=[(l.distance(Point(x,z)),v,l) for v,l in s.pie if v["c"]=="pedestrian"]; d,v,l=min(m,key=lambda q:q[0]); i=int(s.RT.nearest(Point(x,z)))
            if d<2.5 and d<s.ls[i].distance(Point(x,z)): return l,0.,{}   # paseo peatonal por donde entra el trolebus
            I=[i]
        i=I[0]; v=s.V[i]; p=list(v["p"]); n=list(v["nod"]); usa={i}; o=Point(x,z)
        for fin in (1,0):
            while True:
                q=n[-1] if fin else n[0]; a=np.subtract(p[-1],p[-2]) if fin else np.subtract(p[0],p[1]); m=None; l=LineString(p); s0=l.project(o)
                if (l.length-s0 if fin else s0)>130: break
                for j in s.punta.get(q,[]):
                    w=s.V[j]
                    if j in usa or s.excl[j]!=s.excl[i]: continue
                    r=w["nod"][0]==q; b=np.subtract(w["p"][1],w["p"][0]) if r else np.subtract(w["p"][-2],w["p"][-1]); c=float(np.dot(a,b)/math.hypot(*a)/math.hypot(*b))
                    if c>.8 and (m is None or c>m[0]): m=(c,j,r)
                if not m: break
                usa.add(m[1]); w=s.V[m[1]]; pp=list(w["p"])[::1 if m[2] else -1]; nn=list(w["nod"])[::1 if m[2] else -1]
                if fin: p+=pp[1:]; n+=nn[1:]
                else: p=pp[::-1][:-1]+p; n=nn[::-1][:-1]+n
        return LineString(p),v["a"]/2,usa
    def _poli(s,m,u,n,x0,x1,w): q=[m+u*a+n*b for a,b in((x0,-w),(x1,-w),(x1,w),(x0,w))]; return shapely.polygons(np.stack(q,-2))
    def coloca(s,k):
        nom,mod,lado,juego=PUNTOS[k]; q=s.pt[k]; x,z=xz(q["lat"],q["lon"]); L,W,R=MODELO[mod]; g,h,usa=s.guia(k,x,z); s0=g.project(Point(x,z)); zona=Point(x,z).buffer(juego+45); ex=any(s.excl[i] for i in usa) and all(s.excl[i] or s.ls[i].distance(Point(x,z))>s.V[i]["a"]/2 for i in s.RT.query(Point(x,z).buffer(9)))   # ex: carril propio, fuera de las calzadas
        b0=np.array(LADO[lado]); I=[i for i in s.RT.query(zona,"intersects") if not(ex and s.excl[i])]; cal=shapely.union_all(shapely.buffer(s.ls[I],np.array([s.V[i]["a"]/2 for i in I]),cap_style="flat")) if len(I) else Polygon()   # el carril exclusivo se trata aparte
        edi=shapely.union_all(s.ED[s.ET.query(zona,"intersects")]); pas=[]
        for j in s.CT.query(zona,"intersects"):   # paso cebra: franja de 4.4 m que cruza su calzada y sigue 4.5 m a cada lado
            for i,m in s.en.get(s.cid[j],()):
                p=s.V[i]["p"]; t=np.subtract(p[min(m+1,len(p)-1)],p[max(m-1,0)]); t=t/math.hypot(*t); r=s.V[i]["a"]/2+4.5; v=np.array((-t[1]*r,t[0]*r)); c=np.array(s.ceb[j]); pas.append(LineString([c-v,c+v]).buffer(2.2,cap_style="flat"))
        pas=shapely.union_all(pas) if pas else Polygon(); [shapely.prepare(q) for q in (cal,edi,pas)]
        if k in REALES:   # el mapa trae dibujado el anden: mismo sitio y rumbo; solo se arrima a la calzada si queda lejos
            c=np.array(REALES[k].minimum_rotated_rectangle.exterior.coords)[:4]; e=[c[1]-c[0],c[2]-c[1]]; t=max(e,key=lambda q:math.hypot(*q)); t=t/math.hypot(*t); n=np.array((-t[1],t[0])); n*=1 if n@b0>0 else -1; m0=c.mean(0)-np.array((-n[1],n[0]))*R/2; D_=np.arange(-1.5,ARRIMA.get(k,0)+.01,.1) if k in ARRIMA else np.zeros(1); M=m0-n*D_[:,None]; ds=np.zeros(len(D_)); d=9-D_
        else:
            c=s0+np.arange(-juego,juego+.1,1.); c=c[(c-L/2>1)&(c+L/2<g.length-1)]; a,b=(shapely.get_coordinates(shapely.line_interpolate_point(g,c+e*L/2)) for e in(-1,1)); t=(b-a)/np.hypot(*(b-a).T)[:,None]; n=np.c_[-t[:,1],t[:,0]]; n*=np.where(n@b0>0,1,-1)[:,None]
            d=np.arange(.5 if ex else MURO.get(k,h+.3),h+7,.1); ds=np.repeat(c-s0,len(d)); M=(np.repeat((a+b)/2,len(d),0)+np.repeat(n,len(d),0)*(np.tile(d,len(c))+W/2)[:,None]); n=np.repeat(n,len(d),0); d=np.tile(d,len(c))
        n=np.broadcast_to(n,M.shape); u=np.c_[n[:,1],-n[:,0]]*-1   # u: hacia +X del modelo (la rampa), con las puertas hacia -n
        base=s._poli(M,u,n,-L/2-.05,L/2+R,W/2+.05); techo=s._poli(M,u,n,-L/2-.35,L/2+.35,W/2+.45); boca=s._poli(M,u,n,L/2+R,L/2+R+1.2,1.25)   # boca: isleta al pie de la rampa
        ok=~(shapely.intersects(pas,base)|shapely.dwithin(s.evita,techo,1.2)|shapely.dwithin(s.evita,boca,.6)|shapely.dwithin(cal,base,.4)|shapely.dwithin(cal,boca,.05)|shapely.intersects(edi,boca)|(shapely.dwithin(edi,base,.55)|shapely.intersects(edi,techo) if k not in REALES else False))
        if not ok.any(): return None
        co=.05*np.abs(ds)+(np.maximum(0,2.2-d)*.6+np.maximum(0,d-2.4)*.35 if ex else d-h); co[~ok]=1e9; mejor=None
        for i in np.argsort(co)[:120]:
            if co[i]>1e8 or mejor and co[i]>=mejor[0]: break
            m,v,w=M[i],n[i],u[i]; fila=lambda q,e,r:LineString([m+w*q+v*e*W/2,m+w*q+v*e*(W/2+r)]); dis=lambda e,r,o:min((r if (y:=shapely.intersection(o,l)).is_empty else Point(l.coords[0]).distance(y)) for l in (fila(q,e,r) for q in np.linspace(-L/2,L/2,7)))
            fr,at,ed=dis(-1,14,cal),dis(1,8,cal),dis(1,8,edi); c=co[i]+1.5*max(0,1.5-ed)*(not ex)+(.5*max(0,5.6-fr)+3*max(0,4.2-fr) if ex else 0)
            if mejor is None or c<mejor[0]: mejor=(c,i,fr,at,ed)
        _,i,fr,at,ed=mejor; m,v,w=M[i],n[i],u[i]; X=np.linspace(-L/2,L/2+R,26); H=np.array([float(s.T.h(*(m+w*q-v*W*.3))) for q in X]); pend,y0=np.polyfit(X,H,1); res=float(np.abs(H-(y0+pend*X)).max())
        return dict(id=k,n=nom,t=mod,x=float(m[0]),z=float(m[1]),rot=math.atan2(-w[1],w[0]),pend=float(pend),y=float(y0),res=res,ds=float(ds[i]),eje=float(d[i]),frente=float(fr),atras=float(at),edif=float(ed),base=base[i],techo=techo[i],paso=shapely.union(s._poli(m[None],w[None],v[None],L/2+R,L/2+R+1.7,W/2+.1)[0],shapely.Polygon([m+w*a-v*b for a,b in((-L/2,W/2),(L/2,W/2),(L/2,W/2+1.7),(-L/2,W/2+1.7))])),excl=ex,pas=pas)   # paso: sitio que debe quedar libre ante la rampa y las puertas


def altura(e):
    """Cota de apoyo: el suelo ajustado, mas el bordillo si el anden queda sobre vereda o parterre (y no sobre asfalto)."""
    n=v=0; x0,z0,x1,z1=e["base"].bounds
    for ix in range(math.floor(x0/TAM),math.floor(x1/TAM)+1):
        for iz in range(math.floor(z0/TAM),math.floor(z1/TAM)+1):
            f=A/"ciudad"/"t"/f"s_{ix}_{iz}.bin"
            if f.exists(): cl=leer(f)[0]["cl"].reshape(TAM,TAM); X,Z=np.meshgrid(np.arange(TAM)+ix*TAM+.5,np.arange(TAM)+iz*TAM+.5); q=shapely.contains_xy(e["base"],X,Z); n+=int(q.sum()); v+=int((cl[q]>2).sum())
    return e["y"]+(.15 if v*2>=n else 0)
COPA={"arbol_urbano","eucalipto","palmera","cipres","arupo"}
def estorba(e,tipos,x,z):
    """Objetos que hay que quitar para que quepa la estacion e: tipos (nombres) y posiciones."""
    b=e["techo"].union(e["base"]); q=shapely.points(np.asarray(x,float),np.asarray(z,float)); return (shapely.distance(b,q)<np.array([1.6 if t in COPA else .35 for t in tipos]))|(shapely.distance(e["paso"],q)<np.array([.25 if not t.startswith("semaforo") else -1 for t in tipos]))
def dato(e): assert abs(e["pend"])<.2; return NOMBRES.index(e["n"])+32*(round(e["pend"]*5000)+1024)
def desvios(es,aris,C):
    """Por que tramos de acera no se puede pasar: a cada arista le anota an = [[s0,s1,lado,desvio]]. desvio: distancia al eje para rodear el anden por detras; 0 = hay que cruzar."""
    L=[LineString(np.array(e["p"]).reshape(-1,3)[:,[0,2]]) for e in aris]; tr=shapely.STRtree(L); n=0
    for q in es:
        b=q["base"].buffer(.35); shapely.prepare(b)
        for i in tr.query(b.buffer(9),"intersects"):
            l,h=L[i],aris[i]["w"]/2; S=np.arange(0,l.length+.01,.5); en=lambda d:shapely.get_coordinates(shapely.line_interpolate_point(l,np.clip(S+d,0,l.length))); p=en(0); t=en(.3)-en(-.3); t/=np.hypot(*t.T)[:,None]
            for lado in(1,-1):
                v=np.c_[-t[:,1],t[:,0]]*lado; raya=lambda a,c:shapely.linestrings(np.stack([p+v*(h+a),p+v*(h+c)],1)); m=shapely.intersects(b,raya(.3,1.5))
                if not m.any(): continue
                I=np.flatnonzero(m); lej,paso=0,False
                if not q["excl"]:   # por detras: hay que pasarlo entero, aunque vaya en diagonal
                    r=raya(.3,9); I2=np.flatnonzero(shapely.intersects(b,r)); lej=max(float(((shapely.get_coordinates(b.intersection(r[j]))-p[j])@v[j]).max()) for j in I2)+.45
                    f=shapely.MultiPoint(np.r_[p[I2]+v[I2]*(lej-.3),p[I2]+v[I2]*(lej+.35)]).convex_hull; paso=lej-h<8.5 and not C.ET.query(f,"intersects").size and not any(C.V[j]["c"]!="service" and C.ls[j].distance(f)<C.V[j]["a"]/2 for j in C.RT.query(f.buffer(8)))
                    if paso: I=I2
                m=.9*(lej-h-.9)+1 if paso else 1.5; aris[i].setdefault("an",[]).append([round(float(S[I[0]]-m),1),round(float(S[I[-1]]+m),1),lado,round(lej,2) if paso else 0]); n+=1
    return n
def pon(origen=None):
    """Anade las estaciones a las teselas ya hechas. origen: carpeta con las teselas o_ y el trafico.json sin estaciones (si no, los actuales)."""
    import collections; de=pathlib.Path(origen) if origen else A/"ciudad"; dt=de if origen else de/"t"; a=A/"ciudad"; tj=json.load(open(de/"trafico.json",encoding="utf8")); TP=tj["tipos"]
    if origen: [shutil.copy2(f,a/"t"/f.name) for f in dt.glob("o_*.bin")]
    for t in MODELO:
        if t not in TP: TP.append(t)
    tes={}; xy=[[xz(q["lat"],q["lon"]) for q in [c.pt[k]]][0] for k in PUNTOS]
    for x,z in xy:   # todas las teselas a menos de 100 m de alguna parada
        for i in range(math.floor((x-100)/TAM),math.floor((x+100)/TAM)+1):
            for j in range(math.floor((z-100)/TAM),math.floor((z+100)/TAM)+1):
                f=a/"t"/f"o_{i}_{j}.bin"
                if f.exists() and (i,j) not in tes:
                    r,e=leer(f); q=np.array([TP[t] not in MODELO for t in r["ot"]],bool); tes[i,j]=[r["op"][q],r["ot"][q],r["ox"][q],r.get("cb"),e]
    c.evita=shapely.MultiPoint([(p[0],p[2]) for o,t,*_ in tes.values() for p,k in zip(o,t) if TP[k].startswith("semaforo")]); shapely.prepare(c.evita); es=[q for q in (c.coloca(k) for k in PUNTOS) if q]; fuera=collections.Counter()
    for e in es:
        for q in tes.values():
            if not len(q[1]): continue
            m=estorba(e,[TP[t] for t in q[1]],q[0][:,0],q[0][:,2]); fuera.update((TP[t],e["n"]) for t in q[1][m]); q[:3]=[v[~m] for v in q[:3]]; b=e["techo"].union(e["base"]); q[4]["placas"]=[k for k in q[4]["placas"] if b.distance(Point(k[0],k[2]))>.35]
    for e in es:
        q=tes[math.floor(e["x"]/TAM),math.floor(e["z"]/TAM)]; q[0]=np.r_[q[0],np.array([[e["x"],altura(e),e["z"],e["rot"],1.]],np.float32)]; q[1]=np.r_[q[1],np.uint8([TP.index(e["t"])])]; q[2]=np.r_[q[2],np.uint16([dato(e)])]
    for (i,j),(op,ot,ox,cb,ex) in tes.items(): guardar(a/"t"/f"o_{i}_{j}.bin",dict(op=op,ot=ot,ox=ox,**({} if cb is None else {"cb":cb})),ex)
    for e in tj["aristas"]: e.pop("an",None)
    n=desvios(es,tj["aristas"],c); json.dump(tj,open(a/"trafico.json","w",encoding="utf8"),ensure_ascii=False,separators=(",",":")); print("estaciones",len(es),"de",len(PUNTOS),"tramos de acera con desvio",n,"teselas",len(tes),"retirados",dict(fuera))

if __name__=="__main__":
    import sys,time; sys.stdout.reconfigure(encoding="utf8"); t=time.time(); P=pickle.load(open(D/"prep.pkl","rb")); T=Terreno(); c=Colocador(P,T)
    if sys.argv[1:2]==["pon"]: pon(*sys.argv[2:3]); print(round(time.time()-t,1),"s"); sys.exit()
    ks=[int(a) for a in sys.argv[1:]] or list(PUNTOS)
    print(f"{'parada':18}{'modelo':16}{'x':>8}{'z':>8} rumbo  mov  puerta-eje  frente  detras  edificio  pend%  desajuste")
    for k in ks:
        q=c.coloca(k)
        if not q: print(f"{PUNTOS[k][0]:18}{k} SIN HUECO"); continue
        print(f"{q['n']:18}{q['t']:16}{q['x']:8.1f}{q['z']:8.1f} {math.degrees(math.atan2(math.cos(q['rot']),math.sin(q['rot'])))%360:5.0f} {q['ds']:5.0f} {q['eje']:9.1f} {q['frente']:9.1f} {q['atras']:7.1f} {q['edif']:8.1f} {q['pend']*100:7.1f} {q['res']:8.2f}")
    print(round(time.time()-t,1),"s")
