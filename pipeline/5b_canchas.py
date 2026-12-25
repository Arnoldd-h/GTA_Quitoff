"""Lineas de las canchas deportivas: se anaden a marcas.npz (se puede repetir). Imprime las teselas afectadas."""
from geo import *; import numpy as np, shapely, json, sys
from shapely.geometry import Polygon
T=Terreno(); M=dict(np.load(D/"marcas.npz")); n0=int(M["nq"]) if "nq" in M else len(M["q"]); q0,k0=M["q"][:n0],M["k"][:n0]
J=json.load(open(D/"osm"/"otros.json",encoding="utf8"))["elements"]; no={i["id"]:(i["lat"],i["lon"]) for i in J if i["type"]=="node"}; Q=[]; TS=set(); n=0
def linea(a,b,w=.1):
    a,b=np.array(a,float),np.array(b,float); L=np.hypot(*(b-a))
    if L<.05: return
    d=(b-a)/L; r=np.array([-d[1],d[0]])*w/2; m=max(1,int(np.ceil(L/2.5))); s=np.linspace(0,1,m+1)[:,None]; p=a+(b-a)*s; i,e=p-r,p+r; Q.append(np.stack([i[:-1],e[:-1],e[1:],i[1:]],1))
for w in J:
    t=w.get("tags") or {}
    if w["type"]!="way" or t.get("leisure")!="pitch" or t.get("surface") in("dirt","clay","ground"): continue
    p=[xz(*no[i]) for i in w["nodes"] if i in no]
    if len(p)<4: continue
    g=shapely.make_valid(Polygon(p)); 
    if g.geom_type!="Polygon" or g.area<100: continue
    TS|={(ix,iz) for ix in range(int(g.bounds[0]//256),int(g.bounds[2]//256)+1) for iz in range(int(g.bounds[1]//256),int(g.bounds[3]//256)+1)}
    rr=g.minimum_rotated_rectangle
    if g.area/rr.area<.86: continue
    e=np.array(rr.exterior.coords)[:4]; u,v=e[1]-e[0],e[3]-e[0]
    if np.hypot(*u)<np.hypot(*v): e=e[[1,2,3,0]]; u,v=e[1]-e[0],e[3]-e[0]
    L,A=np.hypot(*u),np.hypot(*v); u,v=u/L,v/A; ins=min(1.2,A*.05); c=e.mean(0); hl,ha=L/2-ins,A/2-ins; P=lambda x,y: c+u*x+v*y
    if hl<4 or ha<3: continue
    n+=1; w_=.12 if L>40 else .07; [linea(P(*a),P(*b),w_) for a,b in(((-hl,-ha),(hl,-ha)),((hl,-ha),(hl,ha)),((hl,ha),(-hl,ha)),((-hl,ha),(-hl,-ha)),((0,-ha),(0,ha)))]
    if t.get("sport")!="tennis":
        r=9.15 if L>85 else 5 if L>45 else 1.8; r=min(r,ha*.6); a=np.linspace(0,2*np.pi,25); [linea(P(r*np.cos(i),r*np.sin(i)),P(r*np.cos(j),r*np.sin(j)),w_) for i,j in zip(a[:-1],a[1:])]
        pl,pa=(16.5,20.15) if L>85 else (min(9,hl*.35),min(9,ha*.6)) if L>45 else (min(5.8,hl*.5),min(2.45,ha*.5))
        for s in(-1,1): pa=min(pa,ha*.85); linea(P(s*hl,-pa),P(s*(hl-pl),-pa),w_); linea(P(s*(hl-pl),-pa),P(s*(hl-pl),pa),w_); linea(P(s*(hl-pl),pa),P(s*hl,pa),w_)
    else:
        for s in(-1,1): linea(P(-hl,s*ha*.75),P(hl,s*ha*.75),w_); linea(P(s*6.4,-ha*.75),P(s*6.4,ha*.75),w_)
        linea(P(-6.4,0),P(6.4,0),w_)
for w in J:   # carriles de las pistas de atletismo
    t=w.get("tags") or {}; p=[xz(*no[i]) for i in w["nodes"] if i in no] if w["type"]=="way" and t.get("leisure")=="track" and t.get("sport")=="running" else []
    if len(p)<4: continue
    g=Polygon(p); TS|={(ix,iz) for ix in range(int(g.bounds[0]//256),int(g.bounds[2]//256)+1) for iz in range(int(g.bounds[1]//256),int(g.bounds[3]//256)+1)}
    for o in ((-1.8,-.6,.6,1.8) if t.get("lanes")=="3" else [-.12-1.2*i for i in range(7)]): c=np.array(g.buffer(o).exterior.coords); [linea(a,b,.06) for a,b in zip(c[:-1],c[1:])]
q=np.concatenate(Q); y=T.h(q[...,0],q[...,1])+.15+.03; q=np.stack([q[...,0],y,q[...,1]],-1).astype(np.float32)
M.update(q=np.concatenate([q0,q]),k=np.concatenate([k0,np.zeros(len(q),np.uint8)]),nq=np.array(n0)); np.savez(D/"marcas.npz",**M)
TS=sorted(a for a in TS if -13<=a[0]<=11 and -15<=a[1]<=14); (D/"teselas_canchas.txt").write_text(" ".join(f"{a},{b}" for a,b in TS)); print(n,"canchas con lineas,",len(q),"piezas,",len(TS),"teselas")
