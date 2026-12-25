"""Marco de calle por tesela (public/assets/ciudad/t/m_ix_iz.bin). Uso: 6b_marco.py k n  |  6b_marco.py t ix,iz ...
 i  u16 256x256x2  los dos tramos de calle candidatos de cada metro (0 = ninguno, si no numero+1)
 s  f32 Kx12       tramos: ax az dx dz | largo semiancho s0 carril | sA sB semilla tipo   (sA..sB = zona libre de cruces)
 d  u8  258x258x2  distancia al bordillo (-2..2 m, negativa en la calzada) y a la pared mas proxima (0..3 m); borde de 1 muestra
 q  i16 nx4        tapas, sumideros y registros: x y z (cm, y respecto a extra.y) y codigo celda*4+esquina"""
import importlib, zlib, sys, time; S6=importlib.import_module("6_suelo")
from geo import *; from binario import *; import shapely, cv2; from shapely import STRtree
from PIL import Image, ImageDraw
V=S6.V; C=S6.P["cruces"]; T=S6.T; OUT=S6.OUT; ALC=12.; KM=1000
JER={"trunk","primary","secondary","tertiary"}
rad={}
for v in V:
    for q in v["nod"]:
        if q in C and v["c"]!="service": rad[q]=max(rad.get(q,0),v["a"]/2)
def semilla(t): return (zlib.crc32(t.encode())%9973)/9973.
G=[]; ALTO=[]
for v in V:
    p=np.array(v["p"]); L=np.hypot(*np.diff(p,axis=0).T); s=np.r_[0,np.cumsum(L)]; cr=[(s[i],rad.get(q,0)) for i,q in enumerate(v["nod"]) if q in C and q in rad]; b=v["c"].replace("_link","")
    tipo=0 if b in JER or b in("motorway","busway") else 3 if b=="service" else 1; sem=semilla(v["n"] or str(v["id"])); ca=v["a"]/max(1,v["l"]) if v["l"] else v["a"]
    for i in range(len(L)):
        if L[i]<.05: continue
        d=(p[i+1]-p[i])/L[i]; m=(s[i]+s[i+1])/2; an=[a+r for a,r in cr if a<=m]; de=[a-r for a,r in cr if a>=m]
        e=(p[i][0],p[i][1],d[0],d[1],L[i],v["a"]/2,s[i],ca,max(an) if an else -999.,min(de) if de else 9999.,sem,tipo+(10 if v["ow"] else 0),v["ac"])
        (ALTO if abs(v["d"][i])>.15 or abs(v["d"][i+1])>.15 else G).append(e)
G=np.array(G,np.float64); ALTO=np.array(ALTO,np.float64).reshape(-1,13)
def caja(g): x=np.stack([g[:,0],g[:,0]+g[:,2]*g[:,4]],1); z=np.stack([g[:,1],g[:,1]+g[:,3]*g[:,4]],1); m=g[:,5]+ALC; return x.min(1)-m,x.max(1)+m,z.min(1)-m,z.max(1)+m
CG=caja(G); CA=caja(ALTO)
def cerca(c,x0,z0): return np.flatnonzero((c[0]<x0+TAM)&(c[1]>x0)&(c[2]<z0+TAM)&(c[3]>z0))
def dist(e,x,z): qx,qz=x-e[0],z-e[1]; al=qx*e[2]+qz*e[3]; la=qz*e[2]-qx*e[3]; return np.hypot(np.maximum(np.maximum(-al,al-e[4]),0),la)-e[5]
def calzada(ix,iz):
    """La misma calzada que 6_suelo.py"""
    x0,z0=ix*TAM,iz*TAM; bg=shapely.box(x0,z0,x0+TAM,z0+TAM).buffer(9,join_style="mitre"); q=S6.RT.query(bg.buffer(9),"intersects")
    if not len(q): return None
    U=S6.U; r=[U(shapely.buffer(S6.tr[q][S6.cap[q]==k],S6.an[q][S6.cap[q]==k],quad_segs=4)) if (S6.cap[q]==k).any() else S6.VAC for k in(0,1,2)]
    R=S6.cerrar(U(r),2.4).simplify(.04); return U([shapely.Polygon(p.exterior,[h for h in p.interiors if shapely.Polygon(h).area>7]) for p in S6.polis(R)])
def lados(g):
    l=[]
    for p in S6.polis(g):
        for a in [p.exterior,*p.interiors]: c=np.array(a.coords); l.append(np.stack([c[:-1],c[1:]],1))
    return np.concatenate(l) if l else np.zeros((0,2,2))
def cuadro(Q,x,z,dx,dz,an,la,celda,alza,yb):
    """rectangulo de an x la metros orientado con la via (dx,dz = avance)"""
    rx,rz=-dz,dx; e=[(-1,-1),(1,-1),(1,1),(-1,1)]
    for k,(a,b) in enumerate(e): px=x+rx*a*an/2+dx*b*la/2; pz=z+rz*a*an/2+dz*b*la/2; Q.append((px,float(T.h(np.array([px]),np.array([pz]))[0])+alza,pz,celda*4+k))
def tesela(ix,iz):
    x0,z0=ix*TAM,iz*TAM; k=cerca(CG,x0,z0); b1=np.full((TAM,TAM),1e9,np.float32); b2=b1.copy(); i1=np.zeros((TAM,TAM),np.int32); i2=i1.copy()
    for n in k:
        a,b=max(0,int(CG[0][n]-x0)),min(TAM,int(CG[1][n]-x0)+1); c,d=max(0,int(CG[2][n]-z0)),min(TAM,int(CG[3][n]-z0)+1)
        if a>=b or c>=d: continue
        s=slice(c,d),slice(a,b); q=dist(G[n],x0+np.arange(a,b)+.5,z0+np.arange(c,d)[:,None]+.5).astype(np.float32); m=q<b1[s]; m2=(~m)&(q<b2[s])
        b2[s]=np.where(m,b1[s],np.where(m2,q,b2[s])); i2[s]=np.where(m,i1[s],np.where(m2,n+1,i2[s])); b1[s]=np.where(m,q,b1[s]); i1[s]=np.where(m,n+1,i1[s])
    i1[b1>ALC]=0; i2[(b2>ALC)|(i1==0)|(b2-b1>3.)]=0
    for n in cerca(CA,x0,z0):   # bajo o sobre un puente no hay marco
        q=dist(ALTO[n],x0+np.arange(TAM)+.5,z0+np.arange(TAM)[:,None]+.5); i1[q<.4]=0; i2[q<.4]=0
    u,inv=np.unique(np.stack([i1,i2],-1),return_inverse=True); u0=u[u>0]; assert len(u0)<=KM,(ix,iz,len(u0)); inv=inv.reshape(TAM,TAM,2)+(0 if len(u) and u[0]==0 else 1); g=G[u0-1].copy() if len(u0) else np.zeros((1,13)); g[:,0]-=x0; g[:,1]-=z0
    # distancias
    r=np.arange(258)-.5; X,Z=np.meshgrid(x0+r,z0+r); de=np.full((258,258),2.,np.float32); dp=np.full((258,258),3.,np.float32); R=calzada(ix,iz); bx=shapely.box(x0-8,z0-8,x0+TAM+8,z0+TAM+8)
    if R is not None:
        R=R.intersection(bx.buffer(4)); shapely.prepare(R); en=shapely.contains_xy(R,X.ravel(),Z.ravel()).reshape(X.shape); ap=cv2.distanceTransform(en.astype(np.uint8),cv2.DIST_L2,3)+cv2.distanceTransform((~en).astype(np.uint8),cv2.DIST_L2,3); m=ap<4.; l=lados(R)
        if m.any() and len(l): d=STRtree(shapely.linestrings(l)).query_nearest(shapely.points(X[m],Z[m]),return_distance=True,all_matches=False)[1]; de[m]=np.minimum(d,2)
        de[en]*=-1
    e=S6.ED[S6.ET.query(bx,"intersects")]
    if len(e):
        im=Image.new("L",(258,258)); dr=ImageDraw.Draw(im)
        for p in e:
            for q in S6.polis(p): dr.polygon([(a-x0+.5,b-z0+.5) for a,b in q.exterior.coords],fill=1)
        ap=cv2.distanceTransform(1-np.asarray(im,np.uint8),cv2.DIST_L2,3); m=ap<4.5; dp[m]=np.minimum(STRtree(e).query_nearest(shapely.points(X[m],Z[m]),return_distance=True,all_matches=False)[1],3)
    di=np.uint8(np.round(np.stack([(de+2)*63.75,dp*85],-1)))
    # tapas y sumideros: en los tramos cuyo punto cae en esta tesela
    Q=[]; yb=math.floor(float(T.h(np.array([x0+128.]),np.array([z0+128.]))[0]))
    for n in k:
        ax,az,dx,dz,L,h,s0,ca,sA,sB,sem,tp,ac=G[n]; ser=tp%10==3; rx,rz=-dz,dx
        def pon(s,t,an,la,cel,alza):
            q=s-s0
            if not 0<=q<L: return
            x,z=ax+dx*q+rx*t,az+dz*q+rz*t
            if x0<=x<x0+TAM and z0<=z<z0+TAM and not any(dist(ALTO[j],x,z)<1 for j in cerca(CA,x0,z0)): cuadro(Q,x,z,dx,dz,an,la,cel,alza,yb)
        az_=lambda j,c=0: (math.sin((j*127.1+sem*311.7+c*74.7))*43758.5453)%1
        paso=52.; j=math.floor(s0/paso)
        while j*paso<s0+L:
            s=(j+.2+.6*az_(j))*paso
            if sA+1.5<s<sB-1.5 and not ser:
                c=int(az_(j,1)*3.999); pon(s,(az_(j,2)-.5)*.5+(ca*.5 if tp<10 and ca>2.6 else 0)*(1 if az_(j,3)<.5 else -1),1.02,1.02,c,.012)
                if az_(j,4)<.55: pon(s+7+az_(j,5)*9,(h-1.1-az_(j,6)*.8)*(1 if az_(j,7)<.5 else -1),.62,.62,7 if az_(j,8)<.6 else 6,.012)
                if az_(j,9)<.6 and ac>1.5: pon(s-9-az_(j,10)*6,(h+1.05)*(1 if az_(j,11)<.5 else -1),.95,.95,6,.162)
            j+=1
        if not ser:
            for s,sg in ((sA+1.6,1),(sB-1.6,-1)):
                for la in(-1,1):
                    if abs(s)<900 and az_(s,20+la)<.62: pon(s,la*(h-.36),.52,.80,4 if az_(s,30+la)<.5 else 5,.012)
    q=np.array(Q,np.float64).reshape(-1,4); q=np.c_[(q[:,0]-x0)*100,(q[:,1]-yb)*100,(q[:,2]-z0)*100,q[:,3]].round(); assert not len(q) or np.abs(q).max()<32767,(ix,iz,np.abs(q).max(0))
    arr=dict(i=inv.astype(np.uint16).reshape(-1,2),s=g[:,:12].astype(np.float32),d=di.reshape(-1,2))
    if len(q): arr["q"]=q.astype(np.int16)
    guardar(OUT/f"m_{ix}_{iz}.bin",arr,dict(y=yb)); return len(g),len(q)//4,(OUT/f"m_{ix}_{iz}.bin").stat().st_size
if __name__=="__main__":
    TT=[(i,j) for i in range(-13,12) for j in range(-15,15)]
    if sys.argv[1]=="t": TT=[tuple(map(int,a.split(","))) for a in sys.argv[2:]]
    else: k,n=map(int,sys.argv[1:3]); TT=TT[k::n]
    t0=time.time(); r=[]
    for a in TT:
        try: r.append(tesela(*a))
        except Exception as e: print("FALLO",a,type(e).__name__,str(e)[:200])
    r=np.array(r); print(len(r),"teselas",round(time.time()-t0,1),"s  tramos med/max",int(np.median(r[:,0])),r[:,0].max()," tapas",r[:,1].sum()," KB medio",round(r[:,2].mean()/1e3,1),"total MB",round(r[:,2].sum()/1e6,1))
