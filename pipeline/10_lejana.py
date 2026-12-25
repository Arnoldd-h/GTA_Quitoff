"""Ciudad lejana: una caja por edificio (visible fuera del radio de carga). Vertices i16x4 (x/4 m... ver escala), color u8x4."""
from geo import *; from binario import *; import pickle, shapely
P=pickle.load(open(D/"prep.pkl","rb")); T=Terreno(); import importlib; E=importlib.import_module("7_edificios"); p=[];c=[]; esc=.2
# los lotes de las huellas anadidas van juntos, una caja por bloque: de lejos no se distinguen y son la tercera parte
import collections; gr=collections.defaultdict(list); LI=[]
for i,(oid,g,t) in enumerate(P["edif"]): gr[t["_g"]].append(i) if "_g" in t else LI.append((i,g))
for v in gr.values(): LI.append((v[0],P["edif"][v[0]][1] if len(v)==1 else shapely.union_all([P["edif"][i][1].buffer(.1) for i in v])))
for i,g in LI:
    oid,_,t=P["edif"][i]
    if g.area<(55 if "_g" in t else 40): continue
    r=np.random.default_rng(oid%(2**32)); x,z=g.centroid.x,g.centroid.y; cerca=E.VT.query(g.buffer(22),"intersects"); av=any(E.VL[k][2] in E.JER for k in cerca); n=E.pisos(t,P["edif"][i][1].area,x,z,r,av); est,pb,pal=E.estilo(t,n,x,z,r,g.area); tn=E.rgb(r.choice(E.COL[pal]))
    if est in(4,7,9): tn=np.array([172,120,92]) if est!=7 else np.array([150,148,144])
    if est in(12,13): tn=np.array([96,122,140])
    q=np.array(g.minimum_rotated_rectangle.exterior.coords)[:4]; q=x_=(q-q.mean(0))*math.sqrt(min(1,g.area/max(1,g.minimum_rotated_rectangle.area)))+q.mean(0)
    h=float(T.h(x,z)); y0=h-3; y1=h+n*3.3+(1.4 if pal=="centro" else .3); te=np.array([150,96,74]) if pal=="centro" else np.array([168,164,158])
    for a,b in((0,1),(1,2),(2,3),(3,0)):
        v=[(q[a][0],y0,q[a][1]),(q[b][0],y0,q[b][1]),(q[b][0],y1,q[b][1]),(q[a][0],y1,q[a][1])]; e=(v[1][0]-v[0][0],v[1][2]-v[0][2]); f=.62+.3*abs(e[0])/(math.hypot(*e)+.01); p+=v; c+=[(*(tn*f*.85),i%255)]*4
    p+=[(k[0],y1,k[1]) for k in q]; c+=[(*te,255)]*4
p=np.array(p); c=np.array(c); k=len(p)//4; o=np.arange(k)*4; ch=[]
nq=k//5; cx=np.floor(p.reshape(nq,20,3)[:,:,[0,2]].mean(1)/TAM).astype(int); tid=((cx[:,0]+13)+(cx[:,1]+15)*25).clip(0,749)
pos=np.c_[p/esc,np.repeat(tid,20)].round().astype(np.int16); orden=np.argsort((np.floor(cx[:,0]/5)*100+np.floor(cx[:,1]/5)),kind="stable")
cl=(np.floor((cx[:,0]+13)/5)*10+np.floor((cx[:,1]+15)/5)).astype(int); orden=np.argsort(cl,kind="stable"); pos=pos.reshape(nq,20,4)[orden].reshape(-1,4); col=np.clip(c,0,255).round().astype(np.uint8).reshape(nq,20,4)[orden].reshape(-1,4); u,ini,cnt=np.unique(cl[orden],return_index=True,return_counts=True)
guardar(A/"ciudad"/"lejana.bin",dict(p=pos,c=col),dict(esc=esc,grupos=[[int(a),int(b)] for a,b in zip(ini,cnt)])); print("cajas",nq,"grupos",len(u),(A/"ciudad"/"lejana.bin").stat().st_size//1024,"KB")
