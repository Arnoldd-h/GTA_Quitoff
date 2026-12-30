"""Suelo por tesela de 256 m: particion sin solapes recortada a celdas de 8 m. Uso: 6_suelo.py k n  |  6_suelo.py t ix,iz ..."""
from geo import *; from binario import *; import pickle, shapely, time, sys
from shapely.geometry import LineString, box
from shapely import STRtree
from PIL import Image, ImageDraw
# capas: 0 asfalto 1 asfalto viejo 2 adoquin 3 acera 4 lote 5 cesped 6 bosque/tierra 7 plaza 8 roca 9 cancha verde 10 agua 11 luz (12 hexagonal, lo pone el juego) 13 tartan y cancha ladrillo
T=Terreno(); P=pickle.load(open(D/"prep.pkl","rb")); M=np.load(D/"marcas.npz"); OUT=A/"ciudad"/"t"; OUT.mkdir(parents=True,exist_ok=True)
V=P["vias"]; tr=[];cap=[];an=[];ac=[]
PIEDRA={"paving_stones","cobblestone","sett","bricks","unhewn_cobblestone"}
def centro(p): return -2450<p[0]<-950 and 1450<p[1]<2800
for v in V:
    c=v["c"].replace("_link",""); m=v["p"][len(v["p"])//2]
    k=0 if c in("trunk","primary","secondary","tertiary","motorway","busway") else 2 if v["sup"] in PIEDRA or (centro(m) and c!="service" and v["sup"] in("","paved")) else 1
    if k==0 and v["sup"] in PIEDRA: k=2
    i=0;p=v["p"];d=np.abs(v["d"])
    while i<len(p)-1:
        if d[i]>.15 or d[i+1]>.15: i+=1; continue
        j=i
        while j<len(p)-1 and d[j+1]<=.15: j+=1
        tr.append(LineString(p[i:j+1])); cap.append(k); an.append(v["a"]/2); ac.append(v["ac"]); i=j
cap=np.array(cap);an=np.array(an);ac=np.array(ac); RT=STRtree(tr); tr=np.array(tr,object)
ED=np.array([b[1] for b in P["edif"]]+P["hitos"],object); ET=STRtree(ED)
ZN=["agua","cancha","plaza","piedra","jardin","cesped","bosque"]; ZP=[(k,g) for k in ZN for g in P["zonas"].get(k,[])]; ZT=STRtree([g for _,g in ZP])
def deportes():
    """Canchas duras en verde (9) o ladrillo (13); las pistas de atletismo, solo el anillo; dentro de ellas y en las canchas grandes, cesped."""
    eo,no=osm("otros"); S={5:[],9:[],13:[]}; rios=[]; penas=[]
    for w in eo:
        t=w.get("tags") or {}
        if w["type"]=="way" and t.get("waterway")=="river":
            pr=[xz(*no[i]) for i in w["nodes"] if i in no]
            if len(pr)>=2: rios.append(LineString(pr))
        elif w["type"]=="way" and t.get("natural")=="cliff":
            pr=[xz(*no[i]) for i in w["nodes"] if i in no]
            if len(pr)>=2: penas.append(LineString(pr))
        l=t.get("leisure"); su=t.get("surface") or ""; sp=t.get("sport") or ""
        if w["type"]!="way" or l not in("pitch","track") or su in("dirt","clay","ground","sand"): continue
        p=[xz(*no[i]) for i in w["nodes"] if i in no]
        if len(p)<4: continue
        g=shapely.make_valid(shapely.Polygon(p)); dura=su in("asphalt","concrete")
        if l=="track" and 4*math.pi*g.area/g.length**2>.5: an_=shapely.LinearRing(p).buffer(1.9) if t.get("lanes")=="3" else g.difference(g.buffer(-7.4)); S[13].append(an_); S[5].append(g.difference(an_))
        elif l=="track": S[13].append(g)
        elif (sp.startswith("soccer") or su=="grass" or sp in("rugby","baseball")) and not dura or g.area>3000 and not dura: S[5].append(g)
        else: S[13 if sp=="tennis" or w["id"]%5<2 else 9].append(g)
    return {k:(np.array(v,object),STRtree(v)) for k,v in S.items()}, (np.array(rios,object),STRtree(rios)), (np.array(penas,object),STRtree(penas))
DEP,RIOS,PENAS=deportes()
PI=[v for v in P["pie"]]; PG=np.array([LineString(v["p"]) for v in PI],object); PT=STRtree(PG)
QT=np.array([shapely.Polygon(q).buffer(.05) for q in M["quita"]],object); QTr=STRtree(QT)
U=shapely.union_all; VAC=shapely.Polygon()
def polis(g): return [q for q in shapely.get_parts(shapely.get_parts([g])) if q.geom_type=="Polygon" and q.area>.02]
def cerrar(g,r): return g.buffer(r,quad_segs=3).buffer(-r,quad_segs=3)
def normal(x,z):
    e=6; return np.stack([T.h(x-e,z)-T.h(x+e,z),np.full(np.shape(x),2.*e),T.h(x,z-e)-T.h(x,z+e)],-1)
def celdas(g,x,z,s,out,lleno):
    if g.is_empty: return
    if s>8 or abs(g.area-64)<.05:
        if abs(g.area-s*s)<.05:
            r=np.arange(0,s,8.); X,Z_=np.meshgrid(x+r,z+r); lleno.append(np.stack([X.ravel(),Z_.ravel()],1)); return
    if s==8: out.extend(polis(g)); return
    h=s/2
    for a,b in((x,z),(x+h,z),(x,z+h),(x+h,z+h)): celdas(shapely.clip_by_rect(g,a,b,a+h,b+h),a,b,h,out,lleno)
def tesela(ix,iz):
    x0,z0=ix*TAM,iz*TAM; bx=box(x0,z0,x0+TAM,z0+TAM); bg=bx.buffer(9,join_style="mitre"); q=RT.query(bg.buffer(9),"intersects")
    L=[VAC]*14
    if len(q):
        r=[U(shapely.buffer(tr[q][cap[q]==k],an[q][cap[q]==k],quad_segs=4)) if (cap[q]==k).any() else VAC for k in(0,1,2)]
        R=cerrar(U(r),2.4).simplify(.04)
        # manzanitas minusculas dentro de la calzada
        R=U([shapely.Polygon(p.exterior,[h for h in p.interiors if shapely.Polygon(h).area>7]) for p in polis(R)])
        sv=ac[q]>0; S=U(shapely.buffer(tr[q][sv],an[q][sv]+ac[q][sv],quad_segs=4)) if sv.any() else VAC; S=cerrar(S,1.5)
        L[0]=r[0].intersection(R); L[2]=r[2].difference(r[0]); L[1]=R.difference(U([L[0],L[2]])); 
        if r[1].is_empty and r[2].area>r[0].area: L[2]=U([L[2],L[1]]); L[1]=VAC
        elif r[1].is_empty: L[0]=U([L[0],L[1]]); L[1]=VAC
        L[3]=S.difference(R)
    else: R=VAC
    ya=U([R,L[3]]); z={k:[] for k in ZN}
    for i in ZT.query(bg,"intersects"): z[ZP[i][0]].append(ZP[i][1])
    z={k:U(g) if g else VAC for k,g in z.items()}; verde=U([z["cesped"],z["bosque"],z["jardin"]])
    pq=PT.query(bg,"intersects")
    pl=[PG[i].buffer(3 if PI[i]["c"]=="pedestrian" else 1.2,cap_style="flat") for i in pq if PI[i]["c"] in("pedestrian","steps") and not PI[i]["tun"]]
    cm=[PG[i].buffer(1.1) for i in pq if PI[i]["c"] in("footway","path","cycleway") and PI[i]["niv"]==0]
    def pon(k,g):
        nonlocal ya
        g=g.intersection(bg).difference(ya); L[k]=U([L[k],g]); ya=U([ya,g])
    pon(7,U([z["plaza"],z["piedra"]]+pl)); 
    if cm: pon(7,U(cm).intersection(verde))
    rq=RIOS[0][RIOS[1].query(bg.buffer(28),"intersects")] if len(RIOS[0]) else []
    pq_cl=PENAS[0][PENAS[1].query(bg.buffer(18),"intersects")] if len(PENAS[0]) else []
    terraplen=R.buffer(18) if not R.is_empty else VAC
    agua_rio=U([l.buffer(5.5) for l in rq]).difference(terraplen) if len(rq) else VAC
    pon(10,U([z["agua"],agua_rio]))
    roca_pena=[]
    if len(rq): roca_pena.append(U([l.buffer(23.5) for l in rq]).difference(terraplen))
    if len(pq_cl): roca_pena.append(U([l.buffer(13.5) for l in pq_cl]).difference(terraplen))
    if roca_pena: pon(8,U(roca_pena))
    cub=[]
    for k in(13,9,5):
        h_=DEP[k][0][DEP[k][1].query(bg,"intersects")]
        if len(h_): cub.append(U(h_)); pon(k,cub[-1])
    pon(9,z["cancha"].difference(U(cub).buffer(6)) if cub else z["cancha"]); pon(5,U([z["cesped"],z["jardin"]])); pon(6,z["bosque"])
    e=ED[ET.query(bg.buffer(16),"intersects")]; urb=cerrar(U(shapely.buffer(e,9,quad_segs=2)),7).simplify(.6) if len(e) else VAC
    pon(4,urb); pon(6,bg)
    qt=QTr.query(bg,"intersects"); hoyo=U(QT[qt]) if len(qt) else None
    cmod=[g for g in P.get("calle_modelada",[]) if g.intersects(bg)]; hoyo=U(cmod+([hoyo] if hoyo is not None else [])) if cmod else hoyo   # calles con calzada propia (4e_ronda.py)
    X=[];Y=[];Zz=[];C=[];N=[];I=[];nv=0; ras=Image.new("L",(TAM,TAM),6)
    for k in (*range(11),13):
        g=L[k]
        if g.is_empty: continue
        if hoyo is not None: g=g.difference(hoyo)
        g=shapely.clip_by_rect(shapely.set_precision(g,.01),x0,z0,x0+TAM,z0+TAM)
        for p in polis(g):
            mk=Image.new("1",(TAM,TAM)); dm=ImageDraw.Draw(mk); dm.polygon([(a-x0,b-z0) for a,b in p.exterior.coords],fill=1)
            for h in p.interiors: dm.polygon([(a-x0,b-z0) for a,b in h.coords],fill=0)
            ras.paste(9 if k==13 else k,mask=mk)
        out=[];ll=[]; celdas(g,x0,z0,TAM,out,ll); tri=[]
        if ll:
            c=np.concatenate(ll); a=c;b=c+[8,0];d=c+[8,8];f=c+[0,8]; tri+=[np.stack([a,d,b],1),np.stack([a,f,d],1)]
        if out:
            c=triangular(out); a2=(c[:,1,0]-c[:,0,0])*(c[:,2,1]-c[:,0,1])-(c[:,1,1]-c[:,0,1])*(c[:,2,0]-c[:,0,0]); c=c[np.abs(a2)>.008]
            if len(c): tri.append(c)
        if not tri: continue
        c=np.round(np.concatenate(tri).reshape(-1,2),2); u,inv=np.unique(c,axis=0,return_inverse=True); x,zz=u.T
        X.append(x);Zz.append(zz);Y.append(T.h(x,zz)+(0 if k<3 else .15));C.append(np.full(len(x),k));N.append(normal(x,zz));I.append(inv.ravel()+nv);nv+=len(x)
    for g in cmod: ImageDraw.Draw(ras).polygon([(a-x0,b-z0) for a,b in g.exterior.coords],fill=2)
    # bordillos
    if not R.is_empty:
        li=[]
        for p in polis(shapely.orient_polygons(R)):
            for an_ in [p.exterior,*p.interiors]: c=np.array(an_.coords); li.append(np.stack([c[:-1],c[1:]],1))
        s=np.concatenate(li); m=s.mean(1); s=s[(m[:,0]>=x0-60)&(m[:,0]<x0+TAM+60)&(m[:,1]>=z0-60)&(m[:,1]<z0+TAM+60)]; w=[]
        for a,b in s:
            t=[0.,1.]
            for i in(0,1):
                if abs(b[i]-a[i])>1e-6:
                    lo,hi=sorted((a[i],b[i])); t+=[(g-a[i])/(b[i]-a[i]) for g in np.arange(math.ceil(lo/8)*8,hi,8)]
            t=np.unique(np.clip(t,0,1)); p=a+(b-a)*t[:,None]; w.append(np.stack([p[:-1],p[1:]],1))
        s=np.concatenate(w); m=s.mean(1); s=s[(m[:,0]>=x0)&(m[:,0]<x0+TAM)&(m[:,1]>=z0)&(m[:,1]<z0+TAM)]
        if hoyo is not None and len(s): s=s[~shapely.intersects(hoyo.buffer(.3),shapely.points(s.mean(1)))]
        if len(s):
            a,b=s[:,0],s[:,1]; d=b-a; n=np.stack([-d[:,1],np.zeros(len(d)),d[:,0]],1); ha,hb=T.h(*a.T),T.h(*b.T); k=len(s)
            X.append(np.r_[a[:,0],b[:,0],b[:,0],a[:,0]]);Zz.append(np.r_[a[:,1],b[:,1],b[:,1],a[:,1]]);Y.append(np.r_[ha-.03,hb-.03,hb+.15,ha+.15]);C.append(np.full(4*k,3));N.append(np.tile(n,(4,1)))
            o=np.arange(k)+nv; t1=np.stack([o,o+k,o+2*k,o,o+2*k,o+3*k],1); I.append(t1.ravel()); nv+=4*k
    # desniveles
    f=M["f"]; m=f.mean(1); s=(m[:,0]>=x0)&(m[:,0]<x0+TAM)&(m[:,2]>=z0)&(m[:,2]<z0+TAM); f=f[s]; fc=M["fc"][s]
    if len(f):
        k=len(f); v=f.reshape(-1,3); n=np.cross(f[:,2]-f[:,0],f[:,1]-f[:,0]); n[fc==0]*=np.sign(n[fc==0][:,1:2])
        X.append(v[:,0]);Y.append(v[:,1]);Zz.append(v[:,2]);C.append(np.repeat(fc,4));N.append(np.repeat(n,4,0)); o=np.arange(k)*4+nv
        t1=np.stack([o,o+2,o+1,o,o+3,o+2],1); piso=fc==0; I.append(t1.ravel()); nv+=4*k
    X=np.concatenate(X);Y=np.concatenate(Y);Zz=np.concatenate(Zz);C=np.concatenate(C);N=np.concatenate(N);I=np.concatenate(I); yb=math.floor(Y.min())
    N=N/np.maximum(np.linalg.norm(N,axis=1),1e-9)[:,None]
    # orienta: la cara debe mirar hacia su normal
    t=I.reshape(-1,3); W=np.stack([X,Y,Zz],1); g=np.cross(W[t[:,1]]-W[t[:,0]],W[t[:,2]]-W[t[:,0]]); mal=(g*N[t[:,0]]).sum(1)<0; t[mal]=t[mal][:,::-1]
    pos=np.stack([(X-x0)*100,(Y-yb)*100,(Zz-z0)*100,C],1).round(); assert pos.max()<32767 and pos.min()>-32768,(ix,iz,pos.max(0),pos.min(0))
    q=M["q"]; m=q.mean(1); s=(m[:,0]>=x0)&(m[:,0]<x0+TAM)&(m[:,2]>=z0)&(m[:,2]<z0+TAM); q=q[s].reshape(-1,3); k=np.repeat(M["k"][s],4)
    arr=dict(sp=pos.astype(np.int16),sn=np.c_[N*127,np.zeros(len(N))].round().astype(np.int8),si=t.ravel().astype(np.uint16 if nv<65536 else np.uint32),cl=np.asarray(ras,np.uint8).ravel())
    if len(q):
        # sentido: mirando arriba
        c=q.reshape(-1,4,3); s=np.cross(c[:,1]-c[:,0],c[:,2]-c[:,0])[:,1]<0; c[s]=c[s][:,::-1]; q=c.reshape(-1,3)
        o=np.arange(len(c))*4; arr["mp"]=np.c_[(q[:,0]-x0)*100,(q[:,1]-yb)*100,(q[:,2]-z0)*100,k].round().astype(np.int16); arr["mi"]=np.stack([o,o+1,o+2,o,o+2,o+3],1).ravel().astype(np.uint16 if len(q)<65536 else np.uint32)
    guardar(OUT/f"s_{ix}_{iz}.bin",arr,dict(y=yb)); return nv,len(t)
if __name__=="__main__":
    TT=[(i,j) for i in range(-13,12) for j in range(-15,15)]
    if sys.argv[1]=="t": TT=[tuple(map(int,a.split(","))) for a in sys.argv[2:]]
    elif sys.argv[1]=="f": k,n=map(int,sys.argv[2:4]); TT=[a for a in TT if not (OUT/f"s_{a[0]}_{a[1]}.bin").exists()][k::n]
    else: k,n=map(int,sys.argv[1:3]); TT=TT[k::n]
    t0=time.time(); r=[]
    for a in TT:
        try: r.append(tesela(*a))
        except Exception as e: print("FALLO",a,type(e).__name__,str(e)[:160])
    if not r: sys.exit('nada que hacer')
    r=np.array(r); print(len(r),"teselas",round(time.time()-t0,1),"s  vert med/max",int(np.median(r[:,0])),r[:,0].max()," tri med/max",int(np.median(r[:,1])),r[:,1].max())
