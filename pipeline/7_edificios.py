"""Edificios por tesela: muros por vanos y pisos, planta baja, cubiertas de teja o losa, azoteas. Uso: 7_edificios.py k n | t ix,iz ...
Vertice: ep i16x4 (x,y,z en cm, capa) en i8x4 (normal, semilla) eu i16x2 (uv*512) ec u8x4 (tinte, sombra)"""
from geo import *; from binario import *; import pickle, shapely, time, sys, collections
from shapely.geometry import Polygon, Point, LineString
from shapely import STRtree
T=Terreno(); P=pickle.load(open(D/"prep.pkl","rb")); OUT=A/"ciudad"/"t"; OUT.mkdir(parents=True,exist_ok=True)
B=[tuple(b) for b in P["edif"]]; CEN=shapely.get_coordinates(shapely.centroid(np.array([b[1] for b in B],object)))
def despejar():
    """Recorta de los edificios el ancho de las calzadas a nivel. Devuelve los indices tocados."""
    global B,CEN
    import json; tr=json.load(open(A/"ciudad"/"trafico.json",encoding="utf8")); cor=[]; arc=[]
    for k,e in enumerate(tr["aristas"]):
        p=np.array(e["p"],float).reshape(-1,3); dy=p[:,1]-T.h(p[:,0],p[:,2]); niv=(dy<1.5)&(dy>-5.5); q=[]
        for i in range(len(p)-1):
            if niv[i] and niv[i+1]: q.append(LineString(p[i:i+2][:,[0,2]]))
        if q: cor.append(shapely.union_all(q).buffer(e["w"]/2+.45,cap_style="round")); arc.append(tr["nombres"][e["n"]]=="García Moreno" and np.hypot(p[:,0]+1945,p[:,2]-2290).min()<14)
    CT=STRtree(cor); tocados=[]; nB=len(B); nue=[]; nc=[]
    ii,jj=CT.query(np.array([b[1] for b in B],object),"intersects"); por=collections.defaultdict(list); [por[i].append(j) for i,j in zip(ii,jj)]
    for i,js in por.items():
        o,g,t=B[i]; c=shapely.union_all([cor[j] for j in js]); k=g.difference(c)
        if g.area-k.area<.05: continue
        tocados.append(i); ps=sorted([q for q in shapely.get_parts([k.buffer(-.15).buffer(.15,join_style="mitre")]) if q.geom_type=="Polygon" and q.area>7],key=lambda q:-q.area); t={**t,"_ar":g.area}
        if any(arc[j] for j in js):
            q=max(shapely.get_parts([g.intersection(shapely.union_all([cor[j] for j in js if arc[j]]))]),key=lambda q:q.area)
            if q.area>12: nue.append((o,q,{**t,"_arco":1})); nc.append(CEN[i])
        B[i]=(o,ps[0].simplify(.05),t) if ps else (o,None,t)
        for m,q in enumerate(ps[1:]): nue.append((o,q.simplify(.05),t)); nc.append(CEN[i])
    B+=nue
    if nc: CEN=np.vstack([CEN,nc])
    vac=[i for i,b in enumerate(B) if b[1] is None]
    for i in vac: B[i]=(B[i][0],Polygon(),B[i][2])
    return tocados,len(nue),len(vac)
TOC=despejar(); G=np.array([b[1] for b in B],object); GT=STRtree(G)
JER={"trunk","primary","secondary","tertiary"}
VL=[(LineString(v["p"]),v["a"]/2,v["c"].replace("_link","")) for v in P["vias"] if v["c"]!="service"]; VG=np.array([v[0] for v in VL],object); VT=STRtree(VG)
VANO,PISO=3.5,3.2
COL=dict(centro=["f4efe4","f7f4ec","efe2c4","e9d3a0","dfe6ea","f0d9cf","e8dcc8","d9e2d0","f2e6b8","e6c9b0"],
 casa=["e8dfd0","f1ede4","d8c7a8","cfd6d8","e3c9b2","c9d3bf","ead9a8","d9b8a0","bfcad2","f4f1ea","d6d0c4","c98f6b"],
 apto=["e9e4da","d9d2c5","cdbfa9","f2f0eb","c7c9c8","d8c0a6","b9b2a6","e2dccf"], ofi=["d5d7d8","c3c6c8","e6e4df","b4b2ac","cfc8bb"])
rgb=lambda h: np.array([int(h[i:i+2],16) for i in(0,2,4)],float)
def es_centro(x,z): return -2450<x<-950 and 1450<z<2800
def pisos(t,ar,x,z,r,avda):
    for k in("building:levels","levels"):
        try: return max(1,min(45,int(float(str(t[k]).split(";")[0].replace(",",".")))))
        except(KeyError,ValueError): pass
    try: return max(1,round(float(str(t["height"]).split()[0].replace(",","."))/PISO))
    except(KeyError,ValueError): pass
    b=t["building"]
    if es_centro(x,z): return int(r.choice([2,2,3,3,4])) if ar>90 else int(r.choice([1,2,2]))
    if b in("church","cathedral","chapel"): return 3
    if ar<45: return 1
    if b in("apartments","hotel","office"): return int(r.choice([4,5,6,8]))
    norte=x>-200 and z<1000
    if avda and norte: return int(r.choice([3,4,5,6,8]))
    return int(r.choice([2,3,3,4] if norte else [1,2,2,3,3]))
def estilo(t,n,x,z,r,ar):
    b=t["building"]; com=b in("commercial","office","retail","public","bank") or "office" in t
    if es_centro(x,z) and n<=5: return int(r.choice([0,0,1,1,2,2,3] if n>1 else [1,3])),17 if r.random()<.72 else int(r.choice([18,19])),"centro"
    if b in("church","cathedral","chapel","school","university","college") and n<=4: return int(r.choice([2,6,15])),20,"apto"
    if n>=8: return (int(r.choice([12,12,13,14,15])),21,"ofi") if com or r.random()<.25 else (int(r.choice([8,9,10,10,11,11])),21 if r.random()<.5 else 20,"apto")
    if n>=4: return (int(r.choice([14,15,12,9])),int(r.choice([18,19,21])),"ofi") if com else (int(r.choice([8,9,10,11,5])),int(r.choice([18,19,20,20])),"apto")
    if b in("industrial","warehouse"): return 16,20,"casa"
    if com: return int(r.choice([5,6,14,9])),int(r.choice([18,19])),"casa"
    return int(r.choice([4,5,5,5,6,6,7])),20 if r.random()<.68 else int(r.choice([18,19])),"casa"
class Malla:
    def __init__(s): s.p=[];s.n=[];s.u=[];s.c=[];s.k=[];s.i=[];s.nv=0
    def pon(s,p,n,u,c,capa,i,sem):
        k=len(p); s.p.append(p); s.n.append(np.c_[np.broadcast_to(n,(k,3)),np.full(k,sem)]); s.u.append(u); s.c.append(np.broadcast_to(c,(k,4))); s.k.append(np.full(k,capa)); s.i.append(np.asarray(i)+s.nv); s.nv+=k
    def muro(s,a,b,y0,y1,u0,u1,v0,v1,n,c,capa,sem):   # cuadrilatero vertical visto desde n
        p=np.array([[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]]]); s.pon(p,n,np.array([[u0,v0],[u1,v0],[u1,v1],[u0,v1]]),c,capa,[0,2,1,0,3,2],sem)
    def tapa(s,g,y,c,capa,sem,o,esc=6.):
        q=triangular([g])
        if not len(q): return
        q=orienta(q).reshape(-1,2)
        s.pon(np.c_[q[:,0],np.full(len(q),y),q[:,1]],(0,1,0),(q-o)/esc,c,capa,np.arange(len(q)),sem)
    def caja(s,x,z,ax,az,ang,y0,y1,c,capa,sem):
        ca,sa=math.cos(ang),math.sin(ang); q=[(x+ca*i*ax-sa*j*az,z+sa*i*ax+ca*j*az) for i,j in((-1,-1),(1,-1),(1,1),(-1,1))]
        for a,b in zip(q,q[1:]+q[:1]):
            L=math.dist(a,b); n=((b[1]-a[1])/L,0,-(b[0]-a[0])/L); uo=sem*37%64/64; s.muro(b,a,y0,y1,uo,uo+L/14,0,(y1-y0)/12.8,n,c,capa,sem)
        q=np.array(q); s.pon(np.c_[q[:,0],np.full(4,y1),q[:,1]],(0,1,0),(q-q[0])/6,c,23,[0,2,1,0,3,2],sem)
def orienta(q):   # triangulos (n,3,2) xz que miran hacia arriba
    c=(q[:,1,0]-q[:,0,0])*(q[:,2,1]-q[:,0,1])-(q[:,1,1]-q[:,0,1])*(q[:,2,0]-q[:,0,0]); q=q.copy(); q[c>0]=q[c>0][:,::-1]; return q
def radio(g):
    a,b=0.,14.
    for _ in range(6):
        m=(a+b)/2
        if g.buffer(-m,join_style="mitre").is_empty: b=m
        else: a=m
    return a
def cubierta_teja(M,g,y,c,sem,o):
    al=g.buffer(.55,join_style="mitre",mitre_limit=2).simplify(.2); w=radio(g)
    if al.geom_type!="Polygon" or w<1.2: return False
    if w<7.2: an=[(al,-.25),(g.buffer(-w*.97,join_style="mitre"),w*.46)]
    else: an=[(al,-.25),(g.buffer(-4.2,join_style="mitre"),2.0),(g.buffer(-8.2 if w>10.5 else -w*.9,join_style="mitre"),.1)]
    Y=lambda q,ref: None
    for (g0,h0),(g1,h1) in zip(an,an[1:]):
        f=g0.difference(g1) if not g1.is_empty else g0; borde=g1.boundary if not g1.is_empty else None
        for p in shapely.get_parts([f]):
            if p.geom_type!="Polygon" or p.area<.05: continue
            q=triangular([p])
            if not len(q): continue
            q=orienta(q); pl=q.reshape(-1,2)
            en=shapely.distance(shapely.points(pl),borde)<.03 if borde is not None else np.zeros(len(pl),bool); yy=np.where(en,h1,h0)+y; v=np.c_[pl[:,0],yy,pl[:,1]].reshape(-1,3,3)
            n=np.cross(v[:,1]-v[:,0],v[:,2]-v[:,0]); n/=np.maximum(np.linalg.norm(n,axis=1),1e-9)[:,None]; n[n[:,1]<0]*=-1; ba=n[:,[0,2]].copy(); l=np.linalg.norm(ba,axis=1); ba[l<.05]=(0,1); l=np.where(l<.05,1,l); ba/=l[:,None]
            r=v[:,:,[0,2]]-o; uu=(r*np.stack([-ba[:,1],ba[:,0]],1)[:,None]).sum(-1)/6; vv=-(r*ba[:,None]).sum(-1)*1.1/6
            M.pon(v.reshape(-1,3),np.repeat(n,3,0),np.stack([uu,vv],-1).reshape(-1,2),c,22,np.arange(len(pl)),sem)
    g1=an[-1][0]
    for p in shapely.get_parts([g1]) if not g1.is_empty else []:
        if p.area>.3: M.tapa(p,y+an[-1][1],c if w<7.2 else (150,146,140,255),22 if w<7.2 else 23,sem,o)
    # alero visto desde abajo
    q=np.array(al.exterior.coords)
    for a,b in zip(q[:-1],q[1:]):
        L=math.dist(a,b)
        if L>.3: n=((b[1]-a[1])/L,0,-(b[0]-a[0])/L); s=1 if al.exterior.is_ccw else -1; n=tuple(s*k for k in n); aa,bb=(a,b) if s<0 else (b,a); M.muro(aa,bb,y-.42,y-.25,0,L/14,.1,.11,n,(120,92,70,255),16,sem); M.pon(np.array([[aa[0],y-.42,aa[1]],[bb[0],y-.42,bb[1]],[bb[0]-n[0]*.62,y-.42,bb[1]-n[2]*.62],[aa[0]-n[0]*.62,y-.42,aa[1]-n[2]*.62]]),(0,-1,0),np.array([[0,.1],[L/14,.1],[L/14,.15],[0,.15]]),(120,92,70,255),16,[0,2,1,0,3,2],sem)   # canto y cara inferior
    return True
_AL={}
def cotas_edificio(g):
    """Muestrea el terreno densamente por todo el perimetro y su entorno de 2.5 m para que ningun edificio quede flotando en laderas o penas."""
    l = g.exterior
    s = np.arange(0.0, max(0.5, l.length), 2.5)
    pts = np.array([l.interpolate(float(d)).coords[0] for d in s] + list(l.coords))
    hs = T.h(pts[:, 0], pts[:, 1])
    gb = g.buffer(2.5, quad_segs=2)
    lb = gb.exterior if gb.geom_type == "Polygon" else l
    sb = np.arange(0.0, max(0.5, lb.length), 4.0)
    ptsb = np.array([lb.interpolate(float(d)).coords[0] for d in sb])
    hsb = T.h(ptsb[:, 0], ptsb[:, 1])
    span = float(hs.max() - hs.min())
    # En laderas muy empinadas (>12 m de desnivel bajo la huella), anclar planta baja a la cota baja-media para no sobresalir al aire
    pct = 18 if span > 12.0 else (28 if span > 6.0 else 40)
    base = float(np.percentile(hs, pct)) + 0.15
    ymin = float(min(hs.min(), hsb.min())) - 0.6   # sin mas margen: las fachadas se pintan antes que el suelo y cada metro enterrado se paga en la grafica
    return base, ymin, hs

def altura(i):
    """Cota de suelo y de coronacion del edificio i (la misma cuenta que hace edificio)."""
    if i not in _AL:
        oid,g,t=B[i]
        if g.is_empty: _AL[i]=(0,-99); return _AL[i]
        r=np.random.default_rng(oid%(2**32)); x,z=CEN[i]; ar=t.get("_ar",g.area); n=pisos(t,ar,x,z,r,any(VL[k][2] in JER for k in VT.query(g.buffer(22),"intersects"))); est,pb,pal=estilo(t,n,x,z,r,ar)
        ba,_,_=cotas_edificio(g); _AL[i]=(ba,-99 if "_arco" in t else ba+n*PISO*(1.22 if pal=="centro" and est!=3 else 1.))
    return _AL[i]
def edificio(M,i,col):
    oid,g,t=B[i]; r=np.random.default_rng(oid%(2**32)); x,z=CEN[i]; ar=t.get("_ar",g.area); o=np.array([x,z])
    if g.is_empty: return
    g=shapely.orient_polygons(g)
    cerca=VT.query(g.buffer(22),"intersects"); avda=any(VL[k][2] in JER for k in cerca); n=pisos(t,ar,x,z,r,avda); est,pb,pal=estilo(t,n,x,z,r,ar)
    tn=rgb(r.choice(COL[pal])); tn=np.clip(tn+r.normal(0,5),0,255);
    if est in(4,7,9): tn=np.clip(np.array([235,230,225])+r.normal(0,8),0,255)
    c=(*tn,255); sem=int(r.integers(0,127)); base,ymin,hs=cotas_edificio(g)
    pis=PISO*(1.22 if pal=="centro" and est!=3 else 1.); alto=base+n*pis; teja=(pal=="centro" and n<=5 and r.random()<.93) or (pal=="casa" and n<=2 and est in(1,5,6) and r.random()<.3 and ar<420); pret=0 if teja else .35 if n<3 else .95
    var=int(r.integers(0,4)); arco="_arco" in t
    if arco: base=float(hs.max())+4.7; ymin=base; alto=max(alto,base+3.4); n=max(1,round((alto-base)/pis)); pb=16; teja=False; pret=.35; qa=triangular([g]); qa=orienta(qa)[:,::-1].reshape(-1,2); M.pon(np.c_[qa[:,0],np.full(len(qa),base),qa[:,1]],(0,-1,0),(qa-o)/6,(150,140,126,255),16,np.arange(len(qa)),sem)
    ve=[k for k in GT.query(g.buffer(1.6),"intersects") if k!=i]
    for an in [g.exterior,*g.interiors]:
        q=np.array(an.coords)
        for a,b in zip(q[:-1],q[1:]):
            L=math.dist(a,b)
            if L<.12: continue
            # exterior antihorario en (x,z): la normal hacia fuera es (dz,-dx)
            nx,nz=(b[1]-a[1])/L,-(b[0]-a[0])/L; m=((a[0]+b[0])/2,(a[1]+b[1])/2); fu=Point(m[0]+nx*1.1,m[1]+nz*1.1); fu2=Point(m[0]+nx*2.6,m[1]+nz*2.6)
            tapado=0
            for k in ve:
                if G[k].distance(fu)<.05: tapado=max(tapado,1)
                elif G[k].distance(fu2)<.05: tapado=max(tapado,.5)
            calle=False
            if tapado<1:
                ray=LineString([m,(m[0]+nx*17,m[1]+nz*17)]); calle=any(VG[k].distance(fu)<17 and ray.distance(VG[k])<VL[k][1]+2.5 for k in cerca)
            nn=(nx,0,nz); A_,B_=b,a      # visto desde fuera, izquierda = b
            if tapado==1: capa,pbk=16,16
            elif calle or n>=6: capa,pbk=est,pb
            else: capa,pbk=(est if r.random()<.6 or tapado==0 and n>2 else 16),16 if pb in(18,19,17,21) else pb if r.random()<.4 else 16
            nv=max(1,round(L/VANO));
            if L<1.6: capa=pbk=16
            if ve and not arco:      # pared compartida: solo se dibuja lo que asoma por encima del vecino, pero SIEMPRE asentando el zocalo al suelo
                cb_=min(max((altura(k)[1] for k in ve if G[k].distance(q_)<.03),default=-99) for q_ in(Point(a[0]+(b[0]-a[0])*f_+nx*.12,a[1]+(b[1]-a[1])*f_+nz*.12) for f_ in(.05,.5,.95)))
                if base-ymin>1.6: M.muro(A_,B_,ymin,base,0,L/14,.02,.02+(base-ymin)/12.8,nn,(*(tn*.62),255),16,sem)
                if cb_>=alto+pret: continue
                if cb_>base+.4:
                    y0=min(cb_-.08,alto)
                    if alto-y0>.02: uo=sem*37%64/64; M.muro(A_,B_,y0,alto,uo,uo+L/14,0,(alto-y0)/12.8,nn,c,16,sem)
                    if pret: M.muro(A_,B_,alto,alto+pret,0,L/14,.3,.3+pret/12.8,nn,(*(tn*.92),255),16,sem)
                    continue
            u0=int(r.integers(0,4))/4; du=nv/4 if capa!=16 else L/14
            M.muro(A_,B_,ymin,base,0,L/14,.02,.02+(base-ymin)/12.8,nn,(*(tn*.62),255),16,sem) if base-ymin>.05 else None
            pbn=pbk>=17
            if pbn: f=var/4; M.muro(A_,B_,base,base+pis,u0,u0+nv/4,f+.0015,f+.2485,nn,c,pbk,sem); y0=base+pis; k0=1
            else: y0=base; k0=0
            if n>k0:
                v0=int(r.integers(0,4))/4 if n<4 else 0; uo=u0 if capa!=16 else sem*37%64/64; M.muro(A_,B_,y0,alto,uo,uo+du,v0,v0+((n-k0)/4 if capa!=16 else (alto-y0)/12.8),nn,c,capa,sem)
            if pret: M.muro(A_,B_,alto,alto+pret,0,L/14,.3,.3+pret/12.8,nn,(*(tn*.92),255),16,sem)
            if pret>.5:  # cara interior del pretil
                d=.18; A2=(A_[0]-nx*d,A_[1]-nz*d); B2=(B_[0]-nx*d,B_[1]-nz*d); M.muro(B2,A2,alto,alto+pret,0,L/14,.3,.36,(-nx,0,-nz),(*(tn*.8),255),16,sem)
                p=np.array([[A_[0],alto+pret,A_[1]],[B_[0],alto+pret,B_[1]],[B2[0],alto+pret,B2[1]],[A2[0],alto+pret,A2[1]]]); M.pon(p,(0,1,0),np.array([[0,.3],[L/14,.3],[L/14,.31],[0,.31]]),(*(tn*.95),255),16,[0,2,1,0,3,2],sem)
    if teja: tc=np.clip(np.array([228,205,190])+r.normal(0,12,3),0,255); teja=cubierta_teja(M,g,alto,(*tc,255),sem,o)
    if not teja:
        cb=25 if n>=6 else 24 if pal=="casa" and n<=2 and r.random()<.35 else 23; gr=r.uniform(.78,1)*np.array([232,228,220]); M.tapa(g,alto+.02,(*gr,255),cb,sem,o)
        rr=g.minimum_rotated_rectangle; e=np.array(rr.exterior.coords) if rr.geom_type=="Polygon" else np.zeros((5,2)); ang=math.atan2(e[1,1]-e[0,1],e[1,0]-e[0,0]); dentro=g.buffer(-2.4)
        if not dentro.is_empty and cb!=24:
            d=max(shapely.get_parts([dentro]),key=lambda k:k.area); bx=d.bounds; pts=[p for p in(Point(r.uniform(bx[0],bx[2]),r.uniform(bx[1],bx[3])) for _ in range(14)) if d.contains(p)]
            if pts and n>=2 and ar>70: M.caja(pts[0].x,pts[0].y,1.5,2.0,ang,alto,alto+2.5,(*(tn*.95),255),16,sem)
            for p in pts[1:1+int(r.integers(0,3 if n<8 else 5))]:
                if p.distance(pts[0])<3.2: continue
                if n>=8: M.caja(p.x,p.y,r.uniform(.8,1.8),r.uniform(.8,1.5),ang,alto,alto+r.uniform(1,1.9),(170,172,174,255),16,sem)
                else:   # tanque de agua
                    cc=[(38,40,44,255),(52,86,140,255),(196,200,202,255)][int(r.integers(0,3))]; M.caja(p.x,p.y,.9,.9,ang,alto,alto+.9,(140,136,130,255),16,sem); M.caja(p.x,p.y,.62,.62,ang+.785,alto+.9,alto+2.1,cc,16,sem); M.caja(p.x,p.y,.62,.62,ang,alto+.9,alto+2.1,cc,16,sem)
    e=np.array(g.exterior.simplify(.35).coords)[:-1]; col.append((e,ymin,alto))
def tesela(ix,iz):
    x0,z0=ix*TAM,iz*TAM; s=np.flatnonzero((CEN[:,0]>=x0)&(CEN[:,0]<x0+TAM)&(CEN[:,1]>=z0)&(CEN[:,1]<z0+TAM))
    if not len(s): return 0,0
    M=Malla(); col=[]
    for i in s: edificio(M,i,col)
    p=np.concatenate(M.p); n=np.concatenate(M.n); u=np.concatenate(M.u); c=np.concatenate(M.c); k=np.concatenate(M.k); ii=np.concatenate(M.i); yb=math.floor(p[:,1].min())
    t=ii.reshape(-1,3); g=np.cross(p[t[:,1]]-p[t[:,0]],p[t[:,2]]-p[t[:,0]]); mal=(g*n[t[:,0],:3]).sum(1)<0; t[mal]=t[mal][:,::-1]
    es=100 if np.abs(p-[x0,yb,z0]).max()<325 else (50 if np.abs(p-[x0,yb,z0]).max()<650 else 25); pos=np.c_[(p[:,0]-x0)*es,(p[:,1]-yb)*es,(p[:,2]-z0)*es,k].round(); u=u-0; m=np.abs(u*512).max(); assert np.abs(pos).max()<32767 and m<32767,(ix,iz,np.abs(pos).max(0),m)
    ce=np.concatenate([np.round((e-[x0,z0])*10).astype(np.int16) for e,_,_ in col]); cn=np.array([len(e) for e,_,_ in col],np.uint16); cy=np.array([[a,b] for _,a,b in col],np.float32)
    guardar(OUT/f"e_{ix}_{iz}.bin",dict(ep=pos.astype(np.int16),en=np.c_[n[:,:3]*127,n[:,3]].round().astype(np.int8),eu=(u*512).round().astype(np.int16),ec=c.round().astype(np.uint8),ei=t.ravel().astype(np.uint16 if len(p)<65536 else np.uint32),cp=ce,cn=cn,cy=cy),dict(y=yb,esc=es))
    return len(p),len(t)
if __name__=="__main__":
    TT=[(i,j) for i in range(-13,12) for j in range(-15,15)]
    if sys.argv[1]=="t": TT=[tuple(map(int,a.split(","))) for a in sys.argv[2:]]
    elif sys.argv[1]=="c": k,n=map(int,sys.argv[2:4]); q=sorted({(int(CEN[i][0]//TAM),int(CEN[i][1]//TAM)) for i in TOC[0]}); print(len(TOC[0]),"edificios recortados,",TOC[1],"trozos,",TOC[2],"eliminados,",len(q),"teselas") if k==0 else None; TT=q[k::n]
    elif sys.argv[1]=="f": k,n=map(int,sys.argv[2:4]); TT=[a for a in TT if not (OUT/f"e_{a[0]}_{a[1]}.bin").exists()][k::n]
    else: k,n=map(int,sys.argv[1:3]); TT=TT[k::n]
    t0=time.time(); r=[]
    for a in TT:
        try: r.append(tesela(*a))
        except Exception as e: import traceback; print("FALLO",a,type(e).__name__,str(e)[:200],traceback.extract_tb(e.__traceback__)[-1][1])
    if not r: sys.exit('nada que hacer')
    r=np.array(r); q=r[r[:,0]>0]; print(len(q),"teselas",round(time.time()-t0,1),"s vert med/max",int(np.median(q[:,0])),q[:,0].max(),"tri med/max/total",int(np.median(q[:,1])),q[:,1].max(),q[:,1].sum())
