"""Marcas viales y vias a desnivel (puentes, trincheras, tuneles). Sale datos/marcas.npz y assets/ciudad/desniveles.json"""
from vias import *; import pickle, collections
T=Terreno(); P=pickle.load(open(D/"prep.pkl","rb")); V=P["vias"]; C=P["cruces"]
Q=[]; K=[]   # cuadrilateros (4,3) con y=nan si sigue el terreno ; color 0 blanco 1 amarillo
class Via:
    def __init__(s,v):
        s.p=np.array(v["p"]); s.y=np.array(v["y"]); s.d=np.array(v["d"]); L=np.hypot(*np.diff(s.p,axis=0).T); s.s=np.r_[0,np.cumsum(L)]; s.L=s.s[-1]
        t=np.diff(s.p,axis=0)/np.maximum(L,1e-6)[:,None]; n=np.stack([-t[:,1],t[:,0]],1)   # n = derecha del avance (x este, z sur)
        m=np.r_[n[:1],(n[:-1]+n[1:]),n[-1:]]; m/=np.maximum(np.hypot(*m.T),.3)[:,None]; s.n=m
    def en(s,q,o=0):
        x=np.interp(q,s.s,s.p[:,0])+np.interp(q,s.s,s.n[:,0])*o; z=np.interp(q,s.s,s.p[:,1])+np.interp(q,s.s,s.n[:,1])*o
        d=np.interp(q,s.s,np.abs(s.d)); y=np.interp(q,s.s,s.y); return np.stack([x,np.where(d>.15,y,np.nan),z],-1)
def tira(v,a,b,o,w,c):
    if b-a<.2: return
    cortes=np.unique(np.r_[np.linspace(a,b,max(2,math.ceil((b-a)/3)+1)),v.s[(v.s>a+.05)&(v.s<b-.05)]]); I=v.en(cortes,o-w/2); D_=v.en(cortes,o+w/2)
    Q.append(np.stack([I[:-1],D_[:-1],D_[1:],I[1:]],1)); K.append(np.full(len(cortes)-1,c,np.uint8))
def libres(L,bl):
    r=[]; a=0
    for x,y in sorted(bl):
        if x>a: r.append((a,min(x,L)))
        a=max(a,y)
    if a<L: r.append((a,L))
    return r
# media anchura maxima en cada cruce
rad=collections.defaultdict(float); 
for v in V:
    for q in v["nod"]:
        if q in C and v["c"]!="service": rad[q]=max(rad[q],v["a"]/2)
pt=json.load(open(D/"osm"/"puntos.json",encoding="utf8"))["elements"]
ceb={}; sem=set()
for q in pt:
    t=q.get("tags") or {}
    if t.get("highway")=="crossing" and t.get("crossing","x") not in("unmarked","no") and t.get("crossing:markings")!="no": ceb[q["id"]]=t
    if t.get("highway")=="traffic_signals" or t.get("crossing")=="traffic_signals": sem.add(q["id"])
JER={"trunk","primary","secondary","tertiary"}; nceb=0; flechas=0
for w in V:
    v=Via(w); b=w["c"].replace("_link",""); a,l=w["a"],max(1,w["l"])
    if w["c"]=="service" or v.L<4: continue
    bl=[]; zs=[]
    for q,s in zip(w["nod"],v.s):
        if q in C: r=rad[q]+1.2; bl.append((s-r,s+r))
        if q in ceb and (b in JER or ceb[q].get("crossing") in("zebra","marked","uncontrolled","traffic_signals")): zs.append((s,q in sem)); 
    fil=[]
    for s,sm in zs:
        if any(abs(s-f)<5 for f,_ in fil) or not 2<s<v.L-2 : 
            if not (v.L>5): continue
        if any(abs(s-f)<5 for f,_ in fil): continue
        fil.append((s,sm)); s0,s1=max(0,s-1.5),min(v.L,s+1.5); nceb+=1
        for o in np.arange(-a/2+.55,a/2-.3,1.0): tira(v,s0,s1,o,.5,0)
        bl.append((s-4.4,s+4.4)); o,wi=(0,a-.6) if w["ow"] else (a/4,a/2-.5)
        if s-3.4>0: tira(v,s-3.4,s-2.95,o,wi,0)
        if not w["ow"] and s+3.4<v.L: tira(v,s+2.95,s+3.4,-a/4,a/2-.5,0)
    lib=libres(v.L,bl)
    def disc(o,c,on=3,per=8):
        for x,y in lib:
            for d0 in np.arange(math.ceil(x/per)*per,y-on*.6,per): tira(v,d0,min(d0+on,y),o,.14,c)
    def cont(o,c,wi=.13):
        for x,y in lib: tira(v,x,y,o,wi,c)
    if b in JER or (b in("residential","unclassified") and a>6.2 and w["sup"] not in("paving_stones","cobblestone","sett","bricks") and w["id"]%3==0):
        e=a-.6
        if w["ow"]:
            for k in range(1,l): disc(-e/2+e*k/l,0)
            if b in("trunk","primary"): cont(-a/2+.32,1); cont(a/2-.32,0)
        else:
            if b in("trunk","primary","secondary"): cont(-.13,1); cont(.13,1)
            else: disc(0,1)
            h=max(1,l//2)
            for k in range(1,h): disc(e/2*k/h,0); disc(-e/2*k/h,0)
            if b in("trunk","primary"): cont(a/2-.32,0); cont(-a/2+.32,0)
        if b in("primary","secondary") and w["ow"] and w["nod"][-1] in C and v.L>45:
            s=v.L-rad[w["nod"][-1]]-13; flechas+=1
            for k in range(l):
                o=-e/2+e*(k+.5)/l; tira(v,s,s+2.6,o,.16,0); c=v.en(np.array([s+2.6,s+4.2]),o); g=v.en(np.array([s+2.6]),o-.42)[0]; h_=v.en(np.array([s+2.6]),o+.42)[0]; Q.append(np.array([[g,h_,c[1],c[1]]])); K.append(np.zeros(1,np.uint8))
Q=np.concatenate(Q); K=np.concatenate(K); y=Q[...,1]; g=np.isnan(y); y[g]=T.h(Q[...,0][g],Q[...,2][g]); Q[...,1]=y+.03
# --- cintas a desnivel: geometria con capa (0 asfalto, 4 hormigon, 11 luz)
F=[];CA=[]; quit_=[]; tray=[]
def cara(a,b,c,d,capa): F.append(np.array([a,b,c,d])); CA.append(capa)
up=np.array([0,1.,0]); nq=collections.Counter()
import shapely; from shapely.geometry import LineString, Point; from shapely import STRtree
AU=[w for w in V if w["c"]!="service"]; LV=[Via(w) for w in AU]; LS=[LineString(w["p"]) for w in AU]; ARB=STRtree(LS); nrec=0
def anchos(w,v,h):
    """Media anchura a izquierda y derecha: junto a otra via paralela a distinta altura, cada una llega hasta la linea media."""
    global nrec; hl=np.full(len(v.p),h); hr=hl.copy()
    for i,p in enumerate(v.p):
        for k in ARB.query(Point(p).buffer(h+7)):
            o=AU[k]
            if o["id"]==w["id"] and o["nod"]==w["nod"]: continue
            u=LV[k]; q=LS[k].project(Point(p)); c=np.array(LS[k].interpolate(q).coords[0]); e=c-p; la=float(e@v.n[i])/max(np.hypot(*v.n[i]),.3); de=np.hypot(*e)
            if abs(la)<.4 or abs(la)<.75*de: continue
            t=np.array(LS[k].interpolate(min(q+1,u.L)).coords[0])-np.array(LS[k].interpolate(max(q-1,0)).coords[0]); t/=max(np.hypot(*t),1e-6); tv=np.array([v.n[i][1],-v.n[i][0]]); tv/=max(np.hypot(*tv),1e-6)
            if abs(float(t@tv))<.8: continue
            D_=float(v.y[i]-np.interp(q,u.s,u.y))
            if abs(D_)<.3 or D_>4.5 or (D_<-4.7 and w["tun"]): continue
            m=max(1.6,abs(la)*w["a"]/(w["a"]+o["a"])); A_=hr if la>0 else hl
            if m<A_[i]: A_[i]=m; nrec+=1
    return hl,hr
# bordes: en un cruce no hay muro donde pasa otra calle a la misma altura, ni barandal si el desnivel es pequeno (el juego deja bajar hasta 1.25 m)
SG=[(np.array(w["p"][i]),np.array(w["p"][i+1]),w["y"][i],w["y"][i+1],w["a"]/2,k) for k,w in enumerate(V) for i in range(len(w["p"])-1)]
SA=np.array([q[0] for q in SG]); SB=np.array([q[1] for q in SG]); SY=np.array([q[2:5] for q in SG]); SK=np.array([q[5] for q in SG]); ST=STRtree(shapely.linestrings(np.stack([SA,SB],1))); BAJO=1.2
def abierto(q,y,k):
    """Para cada punto (n,2) de altura y: cae dentro de otra calle a una altura parecida?"""
    r=np.zeros(len(q),bool); a,b=ST.query(shapely.points(q),"dwithin",11.)
    if not len(a): return r
    m=SK[b]!=k; a,b=a[m],b[m]; d=SB[b]-SA[b]; L2=np.maximum((d**2).sum(1),1e-6); e=q[a]-SA[b]; t=(e*d).sum(1)/L2; L=np.sqrt(L2); fuera=np.maximum(np.maximum(-t,t-1),0)*L; t=t.clip(0,1); lat=np.abs(e[:,0]*-d[:,1]+e[:,1]*d[:,0])/L
    r[a[(fuera<.4)&(lat<SY[b,2]-.12)&(np.abs(SY[b,0]+(SY[b,1]-SY[b,0])*t-y[a])<BAJO)]]=True; return r
def tramos_borde(p0,p1,k):
    """Parte un borde (dos puntos x,y,z) en trozos (u0,u1,alto): alto=False si el desnivel con el terreno es pequeno. Omite lo que da a otra calle."""
    L=math.hypot(p1[0]-p0[0],p1[2]-p0[2]); n=max(1,math.ceil(L/1.4)); u=(np.arange(n)+.5)/n; q=p0+(p1-p0)*u[:,None]; ab=abierto(q[:,[0,2]],q[:,1],k); alto=q[:,1]-T.h(q[:,0],q[:,2])>=BAJO; r=[]
    for i in range(n):
        if ab[i]: continue
        if r and r[-1][1]==i and r[-1][2]==alto[i]: r[-1][1]=i+1
        else: r.append([i,i+1,alto[i]])
    return [(a/n,b/n,c) for a,b,c in r]
for kv,w in enumerate(V):
    v=Via(w); e=np.abs(v.d)>.15
    if not e.any(): continue
    h=w["a"]/2+.25; hl,hr=anchos(w,v,h); I=v.p-v.n*hl[:,None]; R=v.p+v.n*hr[:,None]; ti=np.array(T.h(*I.T)); tr=np.array(T.h(*R.T)); run=[]
    def fin():
        if len(run)>1:
            j=[q[0] for q in run]; lados={} if min(hl[j].min(),hr[j].min())>h-.05 else dict(l=[round(float(q),2) for q in hl[j]],r=[round(float(q),2) for q in hr[j]])
            tray.append(dict(a=round(h,2),**lados,n=w["n"],k="".join(q[1] for q in run),p=[round(float(c),2) for q in run for c in (v.p[q[0],0],v.y[q[0]],v.p[q[0],1])]))
        run.clear()
    ant=None
    for i in range(len(v.p)-1):
        if not(e[i] or e[i+1]): fin(); ant=None; continue
        i3=[np.array([I[j,0],v.y[j],I[j,1]]) for j in(i,i+1)]; r3=[np.array([R[j,0],v.y[j],R[j,1]]) for j in(i,i+1)]; dm=min(v.d[i],v.d[i+1],key=abs)
        dd=(v.d[i]+v.d[i+1])/2
        k="r" if dd>0 else "t" if w["tun"] and max(v.d[i],v.d[i+1])<=-5 else "z"; nq[k]+=1
        if not run: run.append((i,k))
        run.append((i+1,k)); cara(i3[0],r3[0],r3[1],i3[1],0)
        Y=lambda p,y: np.array([p[0],y,p[2]])
        if k=="r":
            for s,(p,t) in((-1,(i3,ti)),(1,(r3,tr))):
                nn=[v.n[i]*.28*s,v.n[i+1]*.28*s]; q=[p[j]+np.array([nn[j][0],0,nn[j][1]]) for j in(0,1)]
                ba=[t[i+j]-.6 if v.d[i+j]<3.2 else v.y[i+j]-1.1 for j in(0,1)]
                P0,P1,Q0,Q1=p[0],p[1],q[0],q[1]; b0,b1=ba
                for u0,u1,alto in tramos_borde(P0,P1,kv):
                    p=[P0+(P1-P0)*u for u in(u0,u1)]; q=[Q0+(Q1-Q0)*u for u in(u0,u1)]; z_=[b0+(b1-b0)*u for u in(u0,u1)]
                    if alto: f=[(p[0],Y(p[0],p[0][1]+.85),Y(p[1],p[1][1]+.85),p[1]),(Y(p[0],p[0][1]+.85),Y(q[0],q[0][1]+.85),Y(q[1],q[1][1]+.85),Y(p[1],p[1][1]+.85)),(Y(q[0],q[0][1]+.85),Y(q[0],z_[0]),Y(q[1],z_[1]),Y(q[1],q[1][1]+.85))]
                    else: f=[(p[0],Y(p[0],z_[0]),Y(p[1],z_[1]),p[1])]
                    for c in f: cara(*(c if s>0 else c[::-1]),4)
                    if alto:      # remates: cierran el barandal donde se interrumpe
                        for j,u in((0,u0),(1,u1)):
                            if 0<u<1: c=(p[j],Y(p[j],p[j][1]+.85),Y(q[j],q[j][1]+.85),q[j]); cara(*c,4); cara(*c[::-1],4)
            if dd>=3.2:
                b=[Y(q,q[1]-1.1) for q in(i3[0],r3[0],r3[1],i3[1])]; cara(*b[::-1],4)
                if i%3==0:
                    c=v.p[i]; tt=float(T.h(*c))-.5; u,n_=(v.p[i+1]-v.p[i])/max(.1,math.dist(v.p[i],v.p[i+1]))*.55,v.n[i]*min(1.6,h*.5); y1=v.y[i]-1.05
                    e4=[c-u-n_,c-u+n_,c+u+n_,c+u-n_]
                    for a_,b_ in zip(e4,e4[1:]+e4[:1]): cara((a_[0],tt,a_[1]),(b_[0],tt,b_[1]),(b_[0],y1,b_[1]),(a_[0],y1,a_[1]),4)
        else:
            tech=k=="t"
            for s,(p,t) in((-1,(i3,ti)),(1,(r3,tr))):
                alt=[p[j][1]+5.0 if tech else t[i+j]+(1.0 if v.d[i+j]<-.9 else .15) for j in(0,1)]
                if not tech and not tramos_borde(p[0],p[1],kv): continue
                c=(p[0],Y(p[0],alt[0]),Y(p[1],alt[1]),p[1]); cara(*(c if s>0 else c[::-1]),4)
                if not tech:
                    nn=[v.n[i+j]*.28*s for j in(0,1)]; q=[p[j]+np.array([nn[j][0],0,nn[j][1]]) for j in(0,1)]
                    for c in((Y(p[0],alt[0]),Y(q[0],alt[0]),Y(q[1],alt[1]),Y(p[1],alt[1])),(Y(q[0],alt[0]),Y(q[0],t[i]-.2),Y(q[1],t[i+1]-.2),Y(q[1],alt[1]))): cara(*(c if s>0 else c[::-1]),4)
            if tech:
                b=[Y(q,q[1]+5.0) for q in(i3[0],r3[0],r3[1],i3[1])]; cara(*b[::-1],4)
                for s in(-.5,.5):
                    c=[np.array([v.p[j,0]+v.n[j,0]*(h*s+o),v.y[j]+4.93,v.p[j,1]+v.n[j,1]*(h*s+o)]) for j,o in((i,-.2),(i,.2),(i+1,.2),(i+1,-.2))]; m=[c[0]*.7+c[3]*.3,c[1]*.7+c[2]*.3,c[1]*.3+c[2]*.7,c[0]*.3+c[3]*.7]; cara(*m[::-1],11)
            else: quit_.append([I[i],R[i],R[i+1],I[i+1]])
            if ant is not None and (ant=="t")!=tech:   # boca del tunel (solo si el techo sobrepasa 4.6 m de galibo)
                a_,b_=i3[0],r3[0]; dn=v.n[i]*1.5; a2,b2=a_-np.array([dn[0],0,dn[1]]),b_+np.array([dn[0],0,dn[1]]); top=max(ti[i],tr[i])+1.0; y0=v.y[i]+4.6
                if top > y0 + 0.25:
                    for f in((Y(a2,y0),Y(b2,y0),Y(b2,top),Y(a2,top)),): cara(*f,4); cara(*f[::-1],4)
        ant=k
    fin()
F=np.array(F); np.savez(D/"marcas.npz",q=Q.astype(np.float32),k=K,f=F.astype(np.float32),fc=np.array(CA,np.uint8),quita=np.array(quit_,np.float32))
json.dump(tray,open(A/"ciudad"/"desniveles.json","w",encoding="utf8"),ensure_ascii=False,separators=(",",":"))
print("quads de marcas",len(Q),"cebras",nceb,"flechas",flechas,"caras desnivel",len(F),dict(nq),"tramos",len(tray))
print("bordes recortados",nrec,"rampas con ancho propio",sum("l" in t for t in tray))
