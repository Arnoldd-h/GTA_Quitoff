"""Rebaja las calles de ladera con pendientes imposibles: suaviza el relieve solo debajo de ellas y suma la misma diferencia de altura a todo lo que ya se apoyaba ahi.
Va despues de 8b_parques.py y de paradas.py. Se puede repetir: parte siempre del relieve original, que guarda como H0 en terreno.npz (tras 1b_banquear_vias.py, el banqueado).
No toca los puentes, tuneles y rampas, los lugares modelados ni las paradas del trolebus: cerca de ellos el cambio se apaga.
Uso: python pipeline/4d_rasantes.py [--prueba]    Imprime las teselas tocadas, para rehacer solo esas: 6_suelo.py t ... , 6b_marco.py t ... , 7_edificios.py t ... ; despues 10_lejana.py"""
from geo import *; from binario import *; import pickle, sys, shapely
import scipy.sparse as sp; from scipy.sparse.linalg import spsolve
AVISO,META,RADIO,SUAVE,TOPE=.36,.29,62.,.002,9.   # se corrige lo que pasa de AVISO y se deja en META; hasta RADIO metros alrededor
N=dict(np.load(D/"terreno.npz")); T=Terreno(); viejo=T.H.copy(); H0=N.get("H0",viejo).astype(np.float64); nz,nx=H0.shape
P=pickle.load(open(D/"prep.pkl","rb")); V=P["vias"]; X,Z=np.meshgrid(T.x0+np.arange(nx)*CELDA,T.z0+np.arange(nz)*CELDA)
# --- donde se puede: 0 junto a desniveles, lugares y paradas; 1 a partir de 40 m mas alla
quieto=[(p[0],p[1],38.) for v in V for p,d in zip(v["p"],v["d"]) if abs(d)>.15]
for h in json.load(open(D/"hitos.json",encoding="utf8")).values():
    for f in h["huellas"]: quieto+=[(x+h["centro_xz"][0],y+h["centro_xz"][1],25.) for x,y in shapely.get_coordinates(shapely.segmentize(shapely.LinearRing(f),8))]
    quieto.append((*h["centro_xz"],40.))
TJ=json.load(open(A/"ciudad"/"trafico.json",encoding="utf8")); TP=TJ["tipos"]; trole=[i for i,k in enumerate(TP) if k.startswith("parada_trole")]; OBJ={f:leer(f) for f in sorted((A/"ciudad"/"t").glob("o_*.bin"))}
for o,_ in OBJ.values(): quieto+=[(q[0],q[2],38.) for q in o["op"][np.isin(o["ot"],trole)]]
q=np.array(quieto); d,i=__import__("scipy.spatial",fromlist=["x"]).cKDTree(q[:,:2]).query(np.c_[X.ravel(),Z.ravel()],distance_upper_bound=90); d=np.where(np.isinf(d),99,d-q[np.minimum(i,len(q)-1),2]).reshape(X.shape); W=np.clip(d/40,0,1); W=W*W*(3-2*W)
# --- parejas de puntos cada 5 m a lo largo de las calles
a,b=[],[]
for v in V:
    c=np.array(v["p"]); s=np.r_[0,np.cumsum(np.hypot(*np.diff(c,axis=0).T))]
    if s[-1]<3: continue
    k=np.linspace(0,s[-1],max(2,round(s[-1]/5)+1)); g=np.c_[np.interp(k,s,c[:,0]),np.interp(k,s,c[:,1])]; a.append(g[:-1]); b.append(g[1:])
a,b=np.concatenate(a),np.concatenate(b); L=np.hypot(*(b-a).T)
def pendiente(H): T.H=H; return (T.h(*b.T)-T.h(*a.T))/L
# --- terreno nuevo = el original mas R. R es lo mas suave posible (laplaciano) y deja cada pareja en la pendiente buscada; solo se activan las que se pasan
g0=pendiente(H0); lim=json.load(open(A/"ciudad"/"mapa.json",encoding="utf8"))["limites"]; me=(a+b)/2; den=(me[:,0]>lim[0]-20)&(me[:,0]<lim[2]+20)&(me[:,1]>lim[1]-20)&(me[:,1]<lim[3]+20)
malo=(np.abs(g0)>AVISO)&den; ar=__import__("scipy.spatial",fromlist=["x"]).cKDTree(me[malo]); cerca=ar.query(np.c_[X.ravel(),Z.ravel()],distance_upper_bound=RADIO)[0]<RADIO
libre=np.flatnonzero(cerca&(W.ravel()>.02)); num=np.full(nx*nz,-1); num[libre]=np.arange(len(libre)); n=len(libre); w=W.ravel()[libre]
def filas(p):
    u=(p[:,0]-T.x0)/CELDA; v=(p[:,1]-T.z0)/CELDA; i=np.clip(np.floor(u).astype(int),0,nx-2); j=np.clip(np.floor(v).astype(int),0,nz-2); u-=i; v-=j; c=u>=v; k=j*nx+i   # mismos dos triangulos por celda que Terreno.h
    return np.c_[k,k+1,k+nx+1,k+nx],np.c_[np.where(c,1-u,1-v),np.where(c,u-v,0),np.where(c,v,u),np.where(c,0,v-u)]
util=ar.query(me,distance_upper_bound=RADIO+12)[0]<RADIO+12; ia=np.flatnonzero(util); r=np.repeat(np.arange(len(ia)),4); ca,pa=filas(a[ia]); cb_,pb=filas(b[ia])
c=num[np.r_[cb_.ravel(),ca.ravel()]]; p=np.r_[pb.ravel(),-pa.ravel()]; r=np.r_[r,r]; k=c>=0; G=sp.csr_matrix((p[k],(r[k],c[k])),(len(ia),n)); Li=L[ia]; d0=g0[ia]*Li
fi,co,va=[],[],[]
for d_ in(0,1,-1,nx,-nx):
    q=num[np.clip(libre+d_,0,nx*nz-1)]; k=q>=0; fi.append(np.flatnonzero(k)); co.append(q[k]); va.append(np.full(k.sum(),4. if d_==0 else -1.))
B=sp.csr_matrix((np.concatenate(va),(np.concatenate(fi),np.concatenate(co))),(n,n)); K=(B.T@B)*SUAVE+sp.diags(.002+.6*(1-w)**2); act=np.abs(d0)>META*Li; x=np.zeros(n); sg=np.sign(d0)
for vuelta in range(14):
    m=np.flatnonzero(act); Ga=G[m]; x=spsolve((K+Ga.T@Ga).tocsc(),Ga.T@(sg[m]*META*Li[m]-d0[m])); d=d0+G@x; falta=np.abs(d)>(META+.004)*Li; nueva=falta&~act; sg[nueva]=np.sign(d[nueva]); sobra=act&(sg*d<META*Li*.985)&(np.abs(d0)<=META*Li)
    if not nueva.any(): break
    act=(act|nueva)&~sobra
print("tramos activos",int(act.sum()),"nodos libres",n,"vueltas",vuelta+1)
R=np.zeros(nx*nz); R[libre]=x; R=np.clip(R.reshape(H0.shape),-TOPE,TOPE)
R=np.sign(R)*np.maximum(np.abs(R)-.04,0); nuevo=(H0+R).astype(np.float32); nuevo[R==0]=H0.astype(np.float32)[R==0]; g1=pendiente(nuevo); T.H=viejo
for k in(.25,.3,.35,.38,.45,.55): print(f"metros de calle por encima del {k:.0%}: {L[den&(np.abs(g0)>k)].sum():.0f} -> {L[den&(np.abs(g1)>k)].sum():.0f}")
D_=nuevo.astype(np.float64)-viejo; mov=np.abs(D_)>0; print("nodos movidos",int(mov.sum()),"de",D_.size,"cambio p50/p95/max",np.percentile(np.abs(D_[mov]),[50,95,100]).round(2) if mov.any() else 0)
j,i=np.nonzero(mov|(R!=0)); te=sorted({(int((T.x0+ii*CELDA+x)//256),int((T.z0+jj*CELDA+z)//256)) for jj,ii in zip(j,i) for x in(-17,17) for z in(-17,17)}); te=[(x,z) for x,z in te if -13<=x<=11 and -15<=z<=14]
print("teselas",len(te)); (D/"teselas_rasantes.txt").write_text(" ".join(f"{x},{z}" for x,z in te))
if "--prueba" in sys.argv:
    m=den&(np.abs(g1)>.38); ww=W[np.clip(((me[:,1]-T.z0)/CELDA).round().astype(int),0,nz-1),np.clip(((me[:,0]-T.x0)/CELDA).round().astype(int),0,nx-1)]; print("quedan",int(m.sum()),"tramos de 5 m; en zona protegida",int((m&(ww<.6)).sum())); print(" ".join(f"{int(x)},{int(z)}:{abs(k):.2f}/{w_:.1f}" for (x,z),k,w_ in list(zip(me[m],g1[m],ww[m]))[::9])); sys.exit()
# --- la misma diferencia para todo lo que se apoya en el terreno
dif=Terreno(); dif.H=D_; f=lambda x,z: dif.h(x,z)
for v in V:
    c=np.array(v["p"]); v["y"]=[float(y+k) for y,k in zip(v["y"],f(c[:,0],c[:,1]))]
pickle.dump(P,open(D/"prep.pkl","wb"))
M=dict(np.load(D/"marcas.npz"))
for k in("q","f"): M[k]=M[k].copy(); M[k][...,1]+=f(M[k][...,0],M[k][...,2]).astype(np.float32)
np.savez(D/"marcas.npz",**M)
for r,(o,ex) in OBJ.items():
    op=o["op"].copy(); k=f(op[:,0],op[:,2]); cb=o["cb"].copy() if "cb" in o else None; kc=f(cb[:,0],cb[:,2]) if cb is not None else np.zeros(1); pl=ex.get("placas") or []; kp=[float(f(q[0],q[2])) for q in pl]
    if not (np.any(k) or np.any(kc) or any(kp)): continue
    op[:,1]+=k.astype(np.float32)
    if cb is not None: cb[:,1]+=kc.astype(np.float32)
    for q,y in zip(pl,kp): q[1]=round(q[1]+y,2)
    guardar(r,dict(op=op,ot=o["ot"],ox=o["ox"],**({} if cb is None else {"cb":cb})),ex)
nue=Terreno(); nue.H=nuevo.astype(np.float64); puntos=0
def parte(p,q,op,oq):
    """Vertices que faltan entre dos puntos de una calle para que la linea del trafico siga el suelo. Quedan sobre la misma recta: ni la longitud ni las distancias cambian."""
    l=math.dist((p[0],p[2]),(q[0],q[2])); m=max(2,round(l/4)); t=np.arange(1,m)/m; x=p[0]+(q[0]-p[0])*t; z=p[2]+(q[2]-p[2])*t; y=nue.h(x,z)+op+(oq-op)*t; e=np.abs(y-(p[1]+(q[1]-p[1])*t))
    if l<8 or e.max()<.2: return []
    i=int(e.argmax()); r=[round(float(x[i]),2),round(float(y[i]),2),round(float(z[i]),2)]; o=op+(oq-op)*t[i]; return parte(p,r,op,o)+[r]+parte(r,q,o,oq)
for e in TJ["aristas"]:
    c=np.array(e["p"]).reshape(-1,3); k=f(c[:,0],c[:,2])
    if np.any(k): c[:,1]+=k; e["p"]=[round(float(q),2) for q in c.ravel()]
    c=np.array(e["p"]).reshape(-1,3); of=c[:,1]-nue.h(c[:,0],c[:,2]); l=[list(c[0])]
    for i in range(len(c)-1):
        if abs(of[i])<.12 and abs(of[i+1])<.12: l+=parte(c[i],c[i+1],of[i],of[i+1])
        l.append(list(c[i+1]))
    if len(l)>len(c): puntos+=len(l)-len(c); e["p"]=[round(float(q),2) for p in l for q in p]
print("vertices anadidos al trafico",puntos)
json.dump(TJ,open(A/"ciudad"/"trafico.json","w",encoding="utf8"),ensure_ascii=False,separators=(",",":"))
N["H"]=nuevo; N["H0"]=H0.astype(np.float32); np.savez(D/"terreno.npz",**N); np.savez(D/"terreno_objetos.npz",x0=N["x0"],z0=N["z0"],H=nuevo)   # sobre este relieve quedan apoyados los objetos (ver 1c_actualizar_y.py)
guardar(A/"ciudad"/"relieve.bin",dict(h=nuevo),dict(x0=T.x0,z0=T.z0,nx=nx,nz=nz,celda=CELDA))
