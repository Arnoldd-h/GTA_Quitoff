"""Recorrido del trolebus sobre las vias de OpenStreetMap, incluido su carril exclusivo. Escribe src/juego/trole-datos.js y aparta los objetos que quedan en su camino
Uso: python pipeline/trole.py [--prueba]    (despues de 8_objetos.py o de paradas.py pon). Con --prueba no toca las teselas de objetos"""
from geo import *; from paradas import PUNTOS; import gzip, heapq, struct, sys
SUR=[("LA Y","O"),("ESTADIO","O"),("EL FLORÓN","O"),("MARIANA DE JESÚS","O"),("CUERO Y CAICEDO","O"),("LA COLÓN","O"),("MARISCAL","O"),("EL EJIDO","O"),("LA ALAMEDA","O"),("BANCO CENTRAL","N"),("PLAZA DEL TEATRO","N"),("PLAZA CHICA","O")]
NOR=[("RECOLETA","E"),("MONTÚFAR","S"),("HERMANO MIGUEL","S"),("LA ALAMEDA","E"),("EL EJIDO","E"),("SANTA CLARA","E"),("LA COLÓN","E"),("CUERO Y CAICEDO","E"),("MARIANA DE JESÚS","E"),("EL FLORÓN","E"),("ESTADIO","E"),("LA Y","E")]
e,no=osm("vias"); AUTO={"trunk","primary","secondary","tertiary","residential","unclassified","living_street","service","busway","trunk_link","primary_link","secondary_link","tertiary_link"}
sal={}; info={}
for w in e:
    if w["type"]!="way": continue
    t=w.get("tags") or {}; c=t.get("highway"); bus=t.get("trolley_wire")=="yes" or t.get("bus")=="designated" or t.get("busway") or c=="busway"
    if c not in AUTO and not (bus and c=="pedestrian"): continue
    if c=="service" and not bus: continue
    k=1. if bus else 6.; ow=t.get("oneway"); n=w["nodes"]; an=0 if ow in("yes","-1","1") or t.get("junction")=="roundabout" else 1
    for a,b in zip(n,n[1:]):
        if a not in no or b not in no: continue
        d=math.dist(xz(*no[a]),xz(*no[b]))
        for p,q,ok in((a,b,ow!="-1"),(b,a,an or ow=="-1")):
            contra=t.get("oneway:bus")=="no" or t.get("oneway:psv")=="no"
            if ok or contra: sal.setdefault(p,[]).append((q,d*k)); info[(p,q)]=(w["id"],an,t.get("name",""),bool(bus))
def camino(a,b,tope=60000):
    g={a:0}; de={}; H=[(0,a)]
    while H:
        c,n=heapq.heappop(H)
        if n==b: break
        if c>g[n] or c>tope: continue
        for m,d in sal.get(n,[]):
            if n in de and de[n]==m: d+=400   # media vuelta
            if c+d<g.get(m,1e18): g[m]=c+d; de[m]=n; heapq.heappush(H,(c+d,m))
    if b not in g: return None,None
    r=[b]
    while r[-1]!=a: r.append(de[r[-1]])
    return r[::-1],g[b]
inv={(v[0],v[2]):k for k,v in PUNTOS.items()}; SD=[k for k,v in PUNTOS.items() if v[0]=="SANTO DOMINGO"]
PT={q["id"]:q for q in json.load(open(D/"osm"/"puntos.json",encoding="utf8"))["elements"] if "lat" in q}
def nudo(k):   # si el punto no cae en una via, el nudo mas cercano de una via de bus
    if k in sal: return k
    x=xz(PT[k]["lat"],PT[k]["lon"]); return min((n for n in sal if any(info[(n,m)][3] for m,_ in sal[n])),key=lambda n:math.dist(xz(*no[n]),x))
mejor=None
for a,b in(SD,SD[::-1]):
    P=[inv[q] for q in SUR]+[a]+[inv[NOR[0]]]+[b]+[inv[q] for q in NOR[1:]]; T=[];c=0
    for p,q in zip(P,P[1:]+P[:1]):
        r,k=camino(nudo(p),nudo(q))
        if r is None: print("sin camino",PUNTOS[p][0],"->",PUNTOS[q][0]); c+=1e6; r=[]
        else: c+=k
        T.append(r)
    if not mejor or c<mejor[0]: mejor=(c,P,T)
c,P,T=mejor; L=[]
for r in T: L+=r[:-1]
pts=np.array([xz(*no[n]) for n in L]); K=[info.get((a,b)) for a,b in zip(L,L[1:]+L[:1])]
for (p,r,q) in zip(P,T,P[1:]+P[:1]):
    d=sum(math.dist(xz(*no[a]),xz(*no[b])) for a,b in zip(r,r[1:])); s=sum(math.dist(xz(*no[a]),xz(*no[b])) for a,b in zip(r,r[1:]) if info[(a,b)][3]); print(PUNTOS[p][0].ljust(18),round(d),"m, por via de bus",round(100*s/max(1,d)),"%")
# estaciones ya puestas: posicion, giro y largo
G=json.load(open(A/"ciudad"/"trafico.json",encoding="utf8")); NT=G["tipos"]; ES=[]; from paradas import NOMBRES
for f in (A/"ciudad"/"t").glob("o_*.bin"):
    b=gzip.decompress(f.read_bytes()); n=struct.unpack_from("<I",b)[0]; h=json.loads(b[4:4+n]); g=lambda k,t: np.frombuffer(b,t,h[k][3],4+n+h[k][2]); op=g("op",np.float32).reshape(-1,5); ot=g("ot",np.uint8 if h["ot"][0]=="u8" else np.uint16); ox=g("ox",np.uint16)
    for i in np.nonzero(np.isin(ot,[NT.index("parada_trole"),NT.index("parada_trole_c")]))[0]: ES.append((NOMBRES[ox[i]&31],*map(float,op[i][:4]),20 if NT[ot[i]]=="parada_trole" else 12))
# linea: puntos cada 3 m, esquinas redondeadas; donde la via es de dos sentidos, corrida a la derecha
from scipy.ndimage import gaussian_filter1d
# en La Y el mapa da la vuelta en el sitio: se sigue 26 m, se gira en redondo a la izquierda y se vuelve
n0=len(pts)-(len(T[-1])-1); a=pts[n0]; u=a-pts[n0-3]; u/=np.hypot(*u); iz=np.array([u[1],-u[0]]); sep=max(11.,float((pts[0]-a)@iz)); ce=a+u*26+iz*sep/2
vu=[a,a+u*13,a+u*26]+[ce-iz*sep/2*math.cos(w)+u*sep/2*math.sin(w) for w in np.linspace(.3,math.pi-.3,8)]+[a+u*26+iz*sep,a+u*8+iz*sep]; pts=np.r_[pts[:n0],vu]; K=K[:n0]+[None]*len(vu); T[-1]=list(range(len(vu)+1))
s=np.r_[0,np.cumsum(np.hypot(*np.diff(np.r_[pts,pts[:1]],axis=0).T))]; tot=s[-1]; t=np.arange(0,tot,3.); C=np.r_[pts,pts[:1]]; q=np.stack([np.interp(t,s,C[:,i]) for i in(0,1)],1); des=np.interp(t,s[:-1],[1.7 if k and k[1] and not k[3] else 0 for k in K])
q=gaussian_filter1d(q,1.3,axis=0,mode="wrap"); 
for _ in range(60):   # vueltas en U: se abren hasta que un trole pueda girar
    v=np.roll(q,-1,0)-q; a=np.unwrap(np.arctan2(v[:,0],-v[:,1])); g=np.abs(np.angle(np.exp(1j*(a-np.roll(a,1))))); w=gaussian_filter1d((g>math.radians(20)).astype(float),3,mode="wrap")
    if g.max()<math.radians(21): break
    w=np.clip(w*4,0,1)[:,None]; q=q*(1-w)+gaussian_filter1d(q,1.6,axis=0,mode="wrap")*w
tg=np.roll(q,-1,0)-np.roll(q,1,0); tg/=np.maximum(1e-6,np.hypot(*tg.T))[:,None]; de=np.stack([-tg[:,1],tg[:,0]],1); q=q+de*gaussian_filter1d(des,3,mode="wrap")[:,None]
# en cada estacion la linea se arrima al anden: su eje queda a media plataforma + medio trole + 20 cm, y va recta 27 m a cada lado, para que ni el morro ni la cola toquen el anden o la rampa
INI=np.r_[0,np.cumsum([len(r)-1 for r in T])]; out=[]; mueve=np.zeros(len(q)); peso=np.zeros(len(q))
for i,p in enumerate(P):
    x0=xz(PT[p]["lat"],PT[p]["lon"]); m=min((z for z in ES if z[0]==PUNTOS[p][0]),key=lambda z:math.dist((z[1],z[3]),x0)+(0 if z not in [o[0] for o in out] else 1e6)); nm,x,y,z,r,la=m; pu=np.array([math.sin(r),math.cos(r)])
    d=np.hypot(q[:,0]-x,q[:,1]-z); par=np.abs(tg@np.array([math.cos(r),-math.sin(r)])); ce=np.abs((t-s[INI[i]]+tot/2)%tot-tot/2)<45; j=int(np.argmin(np.where((par>.8)&ce,d,1e9))); lado=float((q[j]-(x,z))@pu); obj=(1.5 if la==20 else 1.1)+1.275+.2; falta=(obj-lado)*float(np.sign(de[j]@pu)); derecha=1 if de[j]@(-pu)>0 else -1
    out.append((m,j,falta,derecha,round(lado,1)))
    for o in range(-26,27): w=1 if abs(o)<9 else (1+math.cos(math.pi*(abs(o)-9)/17))/2; mueve[(j+o)%len(q)]+=falta*w*w; peso[(j+o)%len(q)]+=w
q2=q+de*(mueve/np.maximum(1,peso))[:,None]
# pasos a desnivel: si la linea roza uno, va por dentro de principio a fin
DV=json.load(open(A/"ciudad"/"desniveles.json",encoding="utf8")); tg=np.roll(q2,-1,0)-np.roll(q2,1,0); tg/=np.maximum(1e-6,np.hypot(*tg.T))[:,None]; cand=[[] for _ in q2]
for t in DV:
    pp=np.array(t["p"]).reshape(-1,3)
    for j in range(len(pp)-1):
        if t["k"][j+1] not in "zt": continue
        a=pp[j,[0,2]]; v=pp[j+1,[0,2]]-a; l=float(np.hypot(*v))
        if l<.5: continue
        u=v/l; r=q2-a; al=r@u; la=r@np.array([-u[1],u[0]])
        for i in np.nonzero((al>-1)&(al<l+1)&(np.abs(la)<10)&(np.abs(tg@u)>.94))[0]:
            w=(t["l"] if la[i]<0 else t["r"]) if t.get("l") else None; f2=min(1,max(0,al[i]/l)); li=float(w[j]+(w[j+1]-w[j])*f2) if w else float(t["a"])
            cand[i].append((float(la[i]),li,np.array([-u[1],u[0]])))
den=np.array([any(abs(o[0])<o[1] for o in x) for x in cand]); hay=np.array([bool(x) for x in cand]); co=np.zeros_like(q2); i=0
while i<len(q2):   # tramos seguidos (con huecos de hasta 40 m) que en algun punto entran de verdad
    if not hay[i]: i+=1; continue
    j=i; hu=0; k=i
    while k<len(q2) and hu<14: hu=0 if hay[k] else hu+1; j=k if hay[k] else j; k+=1
    if den[i:j+1].sum()>=3:
        an=None   # donde hay dos tuneles en paralelo se sigue por el mismo
        for k in range(i,j+1):
            if any(abs((k-o[1]+len(q2)//2)%len(q2)-len(q2)//2)<14 for o in out): continue
            op=[no2*(min(m,max(-m,la))-la) for la,li,no2 in cand[k] for m in [max(0,li-1.6)]]
            if op: an=min(op,key=lambda v: float(np.hypot(*(v-an))) if an is not None else float(np.hypot(*v))); co[k]=an
            elif an is not None: co[k]=an
        print("  por dentro del paso, puntos",i,"a",j)
    i=j+1
q2=q2+gaussian_filter1d(co,2,axis=0,mode="wrap")
# lejos de las paredes: medio trole y 40 cm de holgura
import pickle,shapely; from scipy.spatial import cKDTree; ED=np.array([b[1] for b in pickle.load(open(D/"prep.pkl","rb"))["edif"]],object); RT=shapely.STRtree(ED); quieta=np.zeros(len(q2),bool)
for m,j,*_ in out: quieta[[(j+o)%len(q2) for o in range(-3,4)]]=True
for _ in range(40):
    me=(np.roll(q2,2,0)+np.roll(q2,-2,0))/2; pt=shapely.points(me if _%2 else q2);   # el eje de la linea y el centro del trole, que corta por dentro las curvas
    i,k=RT.query(pt,predicate="dwithin",distance=1.7); emp=np.zeros_like(q2); hay=0
    for a,b in zip(i,k):
        c=shapely.get_coordinates(shapely.shortest_line(ED[b].exterior if hasattr(ED[b],"exterior") else ED[b].boundary,pt[a])); v=c[1]-c[0]; d=float(np.hypot(*v)); den=shapely.contains(ED[b],pt[a]); u=v/max(d,1e-6)*(-1 if den else 1); f2=(1.7+d) if den else 1.7-d
        if not quieta[a] and f2>np.hypot(*emp[a]): emp[a]=u*f2; hay+=1
    if not hay: break
    q2=q2+gaussian_filter1d(emp,2,axis=0,mode="wrap")*1.3
# tramos trazados a mano: [desde, puntos por los que pasa, hasta]. La linea se recompone cada 3 m despues
MANO=[
 # el tunel propio del trole bajo la Naciones Unidas sale a la calle con rampas de 9 m al 55 %, imposibles para un bus: va por los dos tuneles de al lado, uno por sentido, con rampas del 12 %, y rodea las bocas del suyo
 [(1047.9,-3088),(1044.4,-3066),(1039.4,-3037.5),(1034.1,-3008.6),(1026.6,-2970),(1017.6,-2925),(1011.9,-2899.8),(1000,-2845.6),(989.6,-2808),(986.9,-2796),(982.6,-2768),(977.5,-2735)],
 [(978.1,-2738),(983.5,-2757),(997.5,-2796),(1000.2,-2812),(1004.9,-2840.1),(1016.8,-2898.4),(1039.7,-3006.7),(1050.8,-3062.4),(1052.8,-3076),(1055.5,-3098),(1059.8,-3134)],
 # bajo la Eloy Alfaro, hacia el norte: el carril del mapa cae en el muro entre los dos tuneles; va por el suyo, el del este
 [(227.5,-564),(231.5,-573),(243.4,-598),(266.7,-652),(312.9,-753.3),(334.4,-807.7),(343,-838),(349.5,-854)],
 # vuelta de la Recoleta: en redondo de 7 m de radio, frente a la bocacalle, donde cabe un trole entero
 [(-1825.4,3315),(-1826.2,3335),(-1828.6,3346)]+[(-1822.4-7*math.cos(w),3351+7*math.sin(w)) for w in np.linspace(0,math.pi,9)]+[(-1816.4,3344),(-1817.2,3322),(-1816.4,3315)]]
# estaciones con la curva pegada al anden: al girar, la cola se abre hacia el, asi que la linea sigue recta hasta librarlo. Se trazaron con la carroceria entera, a mas de 15 cm de los andenes y 30 de las casas; van tal cual, sin suavizar
CURVAS=[
 # Santo Domingo, hacia el sur: el anden es una isla
 [(-1740.46,2426.88),(-1738.13,2428.77),(-1735.81,2430.67),(-1733.48,2432.56),(-1731.15,2434.46),(-1728.83,2436.35),(-1726.5,2438.25),(-1724.18,2440.15),(-1721.88,2442.07),(-1719.61,2444.03),(-1717.28,2445.93),(-1714.91,2447.76),(-1712.56,2449.62),(-1710.31,2451.61),(-1708.11,2453.65),(-1705.73,2455.47),(-1703.34,2457.29),(-1701.18,2459.36),(-1699.4,2461.78),(-1697.98,2464.41),(-1696.9,2467.21),(-1696.18,2470.12),(-1695.83,2473.1),(-1695.76,2476.1),(-1695.92,2479.09),(-1696.26,2482.07),(-1696.77,2485.03),(-1697.39,2487.96),(-1698.04,2490.89),(-1698.64,2493.83),(-1699.12,2496.79),(-1699.52,2499.77)],
 # Santo Domingo, hacia el norte: pasa por detras de esa isla y dobla en la esquina de la plaza
 [(-1695.5,2490.53),(-1695.16,2487.55),(-1694.81,2484.57),(-1694.47,2481.59),(-1694.2,2478.6),(-1694.05,2475.61),(-1694.12,2472.61),(-1694.54,2469.64),(-1695.26,2466.73),(-1696.2,2463.88),(-1697.28,2461.08),(-1698.5,2458.34),(-1699.83,2455.65),(-1701.29,2453.03),(-1702.94,2450.53),(-1704.76,2448.14),(-1706.69,2445.85),(-1708.69,2443.61),(-1710.78,2441.46),(-1712.99,2439.43),(-1715.33,2437.56),(-1717.75,2435.79),(-1720.2,2434.06),(-1722.68,2432.36),(-1725.16,2430.68),(-1727.66,2429.03),(-1730.15,2427.34),(-1732.6,2425.62),(-1735.08,2423.92),(-1737.57,2422.26),(-1740.03,2420.54),(-1742.34,2418.62),(-1744.39,2416.44),(-1746.13,2414),(-1747.54,2411.35),(-1748.55,2408.53),(-1749.07,2405.58),(-1749.02,2402.59),(-1748.5,2399.64),(-1747.62,2396.77),(-1746.48,2393.99),(-1745.15,2391.31),(-1743.61,2388.74),(-1741.9,2386.27),(-1740.14,2383.84),(-1738.37,2381.42),(-1736.57,2379.01),(-1734.78,2376.61),(-1732.98,2374.21),(-1731.21,2371.78),(-1729.47,2369.34),(-1727.75,2366.89)],
 # Santo Domingo, el anden hacia el norte: dobla a la izquierda nada mas salir
 [(-1691.86,2350.52),(-1689.7,2352.6),(-1687.53,2354.67),(-1685.37,2356.75),(-1683.21,2358.83),(-1681.04,2360.9),(-1678.88,2362.98),(-1676.71,2365.06),(-1674.52,2367.11),(-1672.29,2369.11),(-1670.02,2371.08),(-1667.73,2373.01),(-1665.5,2375.02),(-1663.48,2377.23),(-1661.49,2379.48),(-1659.15,2381.34),(-1656.31,2382.24),(-1653.34,2382.01),(-1650.65,2380.72),(-1648.42,2378.72),(-1646.5,2376.42),(-1644.74,2373.98),(-1643.09,2371.48),(-1641.48,2368.95),(-1639.85,2366.43),(-1638.09,2364),(-1636.26,2361.62),(-1634.43,2359.25),(-1632.52,2356.93),(-1630.51,2354.7),(-1628.47,2352.51),(-1626.44,2350.3),(-1624.37,2348.12)],
 # Montufar: dobla a la izquierda en la esquina siguiente
 [(-1278.32,2058.15),(-1276.02,2060.09),(-1273.73,2062.02),(-1271.44,2063.96),(-1269.15,2065.89),(-1266.85,2067.82),(-1264.56,2069.76),(-1262.26,2071.68),(-1259.88,2073.51),(-1257.42,2075.23),(-1254.97,2076.96),(-1252.59,2078.79),(-1250.18,2080.57),(-1247.54,2081.98),(-1244.61,2082.56),(-1241.67,2082.05),(-1239.07,2080.58),(-1236.99,2078.44),(-1235.28,2075.97),(-1233.59,2073.5),(-1231.85,2071.05),(-1230.21,2068.54),(-1228.64,2065.98),(-1227.1,2063.41),(-1225.57,2060.83),(-1224.02,2058.26),(-1222.51,2055.66),(-1220.93,2053.12),(-1219.22,2050.65),(-1217.46,2048.22),(-1215.66,2045.82),(-1213.79,2043.47)],
 # La Y: la vuelta en redondo empieza mas adelante
 [(1109.28,-3383.38),(1109.83,-3386.33),(1110.37,-3389.28),(1110.91,-3392.23),(1111.46,-3395.18),(1112,-3398.13),(1112.55,-3401.08),(1113.09,-3404.03),(1113.62,-3406.99),(1114.14,-3409.94),(1114.67,-3412.89),(1115.22,-3415.84),(1115.8,-3418.79),(1116.41,-3421.72),(1117.03,-3424.66),(1117.56,-3427.61),(1117.91,-3430.59),(1117.97,-3433.59),(1117.59,-3436.56),(1116.67,-3439.4),(1115.1,-3441.95),(1112.81,-3443.85),(1109.96,-3444.7),(1107,-3444.44),(1104.27,-3443.22),(1102.04,-3441.24),(1100.39,-3438.75),(1099.27,-3435.97),(1098.48,-3433.08),(1097.97,-3430.12),(1097.66,-3427.14),(1097.58,-3424.14),(1097.73,-3421.14),(1098.14,-3418.18),(1098.81,-3415.25),(1099.51,-3412.33),(1100.19,-3409.41),(1100.88,-3406.49),(1101.52,-3403.56),(1102.12,-3400.62),(1102.65,-3397.67),(1103.08,-3394.7),(1103.39,-3391.72),(1103.53,-3388.72),(1103.51,-3385.72),(1103.34,-3382.73),(1103.07,-3379.74),(1102.74,-3376.76),(1102.35,-3373.78),(1101.87,-3370.82),(1101.26,-3367.89),(1100.57,-3364.97),(1099.86,-3362.05),(1099.2,-3359.12),(1098.63,-3356.18),(1098.16,-3353.22),(1097.76,-3350.24),(1097.42,-3347.26),(1097.14,-3344.28),(1096.93,-3341.28)]]
def cerca(p,u): d=np.hypot(*(q2-p).T); v=np.roll(q2,-1,0)-np.roll(q2,1,0); v/=np.maximum(1e-6,np.hypot(*v.T))[:,None]; return int(np.argmin(np.where(v@(u/np.hypot(*u))>.7,d,1e9)))
an=[q2[j].copy() for _,j,*_ in out]; va=[tg[j] for _,j,*_ in out]
for W,suave in [(w,True) for w in MANO]+[(w,False) for w in CURVAS]:
    W=np.array(W,float); i,j=cerca(W[0],W[1]-W[0]),cerca(W[-1],W[-1]-W[-2]); W=np.r_[q2[i][None],W[1:-1],q2[j][None]]; l=np.r_[0,np.cumsum(np.hypot(*np.diff(W,axis=0).T))]; m=np.linspace(0,l[-1],int(l[-1]/1.5)); w=np.stack([np.interp(m,l,W[:,k]) for k in(0,1)],1)
    w=gaussian_filter1d(w,3,axis=0,mode="nearest") if suave and len(w)>9 else w; print("  a mano, puntos",i,"a",j,round(l[-1]),"m"); assert 0<j-i<200; q2=np.r_[q2[:i],q2[i][None],w[1:-1],q2[j:]]
def cada3(q): c=np.r_[q,q[:1]]; l=np.r_[0,np.cumsum(np.hypot(*np.diff(c,axis=0).T))]; m=np.linspace(0,l[-1],round(l[-1]/3),endpoint=False); return np.stack([np.interp(m,l,c[:,k]) for k in(0,1)],1)
q2=cada3(q2); out=[(m,cerca(a,v),*r) for (m,_,*r),a,v in zip(out,an,va)]
# barrido de la carroceria: con los ejes sobre la linea, el morro, la cola y el costado de dentro no caben en algunas esquinas; se corre el eje que mas lo mueve, hasta dejar 15 cm libres
BE=6.1; quieta=np.zeros(len(q2),bool)
def caja(e,h=0.): _,x,y,z,r,la=e; L,W,R=(20,1.5,5) if la==20 else (12,1.1,1.5); c,s=math.cos(r),math.sin(r); return shapely.Polygon([(x+a*c+l*s,z-a*s+l*c) for a,l in((-L/2,-W+h),(L/2+R,-W+h),(L/2+R,W-h),(-L/2,W-h))])
for m,j,*_ in out:   # no se mueve lo que ya va recto junto al anden
    _,x,y,z,r,la=m; ob=(1.5 if la==20 else 1.1)+1.275+.2
    for o in range(-7,8):
        k=(j+o)%len(q2); quieta[k]=quieta[k] or abs(float((q2[k]-(x,z))@(math.sin(r),math.cos(r)))-ob-.05)<.2
for W in CURVAS: W=np.array(W); l=np.r_[0,np.cumsum(np.hypot(*np.diff(W,axis=0).T))]; e=np.arange(0,l[-1],.2); quieta|=cKDTree(np.stack([np.interp(e,l,W[:,k]) for k in(0,1)],1)).query(q2)[0]<.15   # ni las curvas trazadas
ED=np.array(list(ED)+[caja(e,.07) for e in ES],object); RT=shapely.STRtree(ED)   # las estaciones estorban igual que las casas; 7 cm mas estrechas para poder arrimarse
KS=np.array([-8.5,-6.8,-5.1,-3.4,-1.7,0,1.7,3.4,5.1,6.8,8.5]); BO=shapely.boundary(ED); shapely.prepare(ED)
def barrido(q,zona=None):   # cuanto invade cada tramo del costado (medido en el eje de la carroceria, a la altura k) y hacia donde se sale
    c=np.r_[q,q[:1]]; l=np.r_[0,np.cumsum(np.hypot(*np.diff(c,axis=0).T))]; d=np.arange(0,l[-1],1.); d=d if zona is None else d[np.isin(d//20,zona)]; P=lambda e:np.stack([np.interp((d+e)%l[-1],l,c[:,k]) for k in(0,1)],1); a,b=P(BE),P(-BE); u=a-b; u/=np.hypot(*u.T)[:,None]
    x=((a+b)[:,None]/2+u[:,None]*KS[None,:,None]).reshape(-1,2); pt=shapely.points(x); R=1.275+.15; i,k=RT.query(pt,predicate="dwithin",distance=R); F=np.zeros((len(x),2)); f=np.zeros(len(x))
    if len(i): g=shapely.get_coordinates(shapely.shortest_line(BO[k],pt[i])).reshape(-1,2,2); v=g[:,1]-g[:,0]; t=np.hypot(*v.T); den=shapely.contains(ED[k],pt[i]); f2=np.where(den,R+t,R-t); o=np.argsort(f2); F[i[o]]=(v/np.maximum(t,1e-6)[:,None]*np.where(den,-1,1)[:,None]*f2[:,None])[o]
    return F.reshape(len(d),len(KS),2),d,l
# los dos sentidos comparten media linea en el mapa: cada uno se corre a su derecha hasta que dos troles se crucen con 40 cm entre ellos (en un anden solo se corre el que pasa de largo)
def cruza(q,sep=2.95):
    t=np.roll(q,-2,0)-np.roll(q,2,0); t/=np.maximum(1e-6,np.hypot(*t.T))[:,None]; T=cKDTree(q); m=np.zeros(len(q)); D,I=T.query(q,k=10,distance_upper_bound=6.); ok=I<len(q); I=np.where(ok,I,0); ok&=(t[:,None]*t[I]).sum(2)<-.8; v=q[I]-q[:,None]; al=(v*t[:,None]).sum(2); iz=v[...,0]*t[:,None,1]-v[...,1]*t[:,None,0]; ok&=np.abs(al)<2.2
    fa=np.where(ok,sep-iz,0); k=fa.argmax(1); f2=fa[np.arange(len(q)),k]; o=I[np.arange(len(q)),k]; m=np.where(f2>0,f2*np.where(quieta,0,np.where(quieta[o],1,.5)),0); return np.stack([-t[:,1],t[:,0]],1)*m[:,None],f2
for _ in range(60): q2=q2+gaussian_filter1d(cruza(q2)[0],3,axis=0,mode="wrap")*.6*~quieta[:,None]
zona=None
for vez in range(250):
    F,d,l=barrido(q2,zona if vez%25 else None); peor=np.hypot(F[...,0],F[...,1]); z=np.unique(d[peor.max(1)>0]//20); zona=np.unique(np.r_[z-2,z-1,z,z+1,z+2])
    if vez%25==0 and peor.max()<.03: break
    if not len(z): zona=None; continue
    mu=np.zeros_like(q2)
    for n in np.nonzero(peor.max(1)>0)[0]:
        k=int(peor[n].argmax()); r=KS[k]/(2*BE); wa,wb=.5+r,.5-r
        for e,w in((BE,wa),(-BE,wb)):
            j=int(np.searchsorted(l,(d[n]+e)%l[-1]))%len(q2); f2=F[n,k]*w/(wa*wa+wb*wb)
            if not quieta[j] and np.hypot(*f2)>np.hypot(*mu[j]): mu[j]=f2
    q2=q2+gaussian_filter1d(mu,1.5,axis=0,mode="wrap")*1.2*~quieta[:,None]
    if vez<200: q2=q2+gaussian_filter1d(cruza(q2)[0],3,axis=0,mode="wrap")*.4*~quieta[:,None]
    zo=np.clip(gaussian_filter1d((np.hypot(*mu.T)>0).astype(float),4,mode="wrap")*3,0,1)[:,None]*~quieta[:,None]; q2=q2+zo*.12*((np.roll(q2,1,0)+np.roll(q2,-1,0))/2-q2)   # que la curva siga suave
print("barrido:",vez,"vueltas, invade como mucho",round(float(peor.max()),2),"m en",q2[int(np.searchsorted(l,d[int(peor.max(1).argmax())]))%len(q2)].round())
for _ in range(12):   # empalmes entre lo que esta fijo y lo que se movio
    v=np.roll(q2,-1,0)-q2; a=np.arctan2(v[:,1],v[:,0]); w=((np.abs(np.angle(np.exp(1j*(a-np.roll(a,1)))))>math.radians(13))&~quieta)[:,None]; q2=q2+w*.35*((np.roll(q2,1,0)+np.roll(q2,-1,0))/2-q2)
f2=cruza(q2)[1]; print("cruce de los dos sentidos: falta como mucho",round(float(f2.max()),2),"m en",q2[int(f2.argmax())].round(),"; por encima de 30 cm,",int((f2>.3).sum()),"puntos")
tg=np.roll(q2,-1,0)-np.roll(q2,1,0); gi=np.abs(np.degrees(np.angle(np.exp(1j*np.diff(np.unwrap(np.arctan2(tg[:,0],-tg[:,1]))))))); print("apartada de paredes, quedan",hay); print("giro maximo por tramo de 3 m",gi.max().round(),"en",q2[int(gi.argmax())].round())
for m,j,f,d,l in out: print("  ",m[0].ljust(18),"punto",j,"a",l,"m del anden, corre",round(f,1),"puerta","derecha" if d>0 else "izquierda")
# donde para: el punto mas centrado de los que van bien arrimados, medido en los dos ejes
def para(m,j):
    _,x,y,z,r,la=m; I=[(j+o)%len(q2) for o in range(-2,3)]; v=q2[I]-(x,z); lt=np.mean([(q2[[(i+k)%len(q2) for i in I]]-(x,z))@(math.sin(r),math.cos(r)) for k in(-2,2)],0)-((1.5 if la==20 else 1.1)+1.275+.2); return I[int(np.argmin(np.abs(v@(math.cos(r),-math.sin(r)))*.03+np.maximum(0,np.abs(lt)-.05)))]
out=[(m,para(m,j),*r) for m,j,*r in out]
# donde no caben dos troles que se cruzan (esquinas del Centro) uno cede el paso: parejas de tramos, uno por sentido, en los que las carrocerias quedarian a menos de 12 cm. Las que distan menos de 30 m van juntas, para que nadie espere dentro de otra
def estrechos(q,cabe=.12):
    c=np.r_[q,q[:1]]; l=np.r_[0,np.cumsum(np.hypot(*np.diff(c,axis=0).T))]; n=int(l[-1]); d=np.arange(n); P=lambda e:np.stack([np.interp((d+e)%l[-1],l,c[:,k]) for k in(0,1)],1); a,b=P(BE),P(-BE); u=a-b; u/=np.hypot(*u.T)[:,None]
    x=((a+b)[:,None]/2+u[:,None]*np.linspace(-7.86,7.86,11)[None,:,None]).reshape(-1,2); p=cKDTree(x).query_pairs(2.55+cabe,output_type="ndarray")//11; s=p[:,1]-p[:,0]; Z=[[i,i,j,j] for i,j in np.unique(p[(s>45)&(s<n-45)]//4*4,axis=0).tolist()]; k=0
    while k<len(Z):   # junta cada pareja con las que tenga cerca
        A=Z[k]; o=next((i for i in range(k+1,len(Z)) if (A[0]-30<=Z[i][1] and Z[i][0]-30<=A[1]) or (A[2]-30<=Z[i][3] and Z[i][2]-30<=A[3])),None)
        if o is None: k+=1
        else: B=Z.pop(o); Z[k]=[min(A[0],B[0]),max(A[1],B[1]),min(A[2],B[2]),max(A[3],B[3])]; k=0
    f=lambda e: int(np.clip(np.searchsorted(l,e),0,len(q)-1)); return [[f(a-4),f(b+6),f(c2-4),f(e+6)] for a,b,c2,e in Z]
CE=estrechos(q2); print(len(CE),"tramos donde uno cede:",[(q2[a].round().tolist(),"m",3*(b-a),3*(e-c2)) for a,b,c2,e in CE])
# semaforos: los de la calle paralela, llevados a la linea
SE={}
for a in G["aristas"]:
    pp=np.array(a["p"]).reshape(-1,3); L2=np.r_[0,np.cumsum(np.hypot(*np.diff(pp[:,[0,2]],axis=0).T))]
    for w in a.get("s") or []:
        x,z=np.interp(w[0],L2,pp[:,0]),np.interp(w[0],L2,pp[:,2]); k=min(max(1,int(np.searchsorted(L2,w[0]))),len(pp)-1); u=(pp[k]-pp[k-1])[[0,2]]*w[1]; u=u/np.hypot(*u); d=np.hypot(q2[:,0]-x,q2[:,1]-z); ok=(tg@u/np.maximum(1e-6,np.hypot(*tg.T))>.85)&(d<16)
        if ok.any(): j=int(np.argmin(np.where(ok,d,1e9))); SE.setdefault((j//3,w[2]),(j,w[2],w[3]))
f=lambda o: json.dumps(o,ensure_ascii=False,separators=(",",":"))
(RAIZ/"src"/"juego"/"trole-datos.js").write_text("// Lo escribe pipeline/trole.py; no se edita a mano.\n// LINEA: recorrido en bucle, un punto x,z cada 3 m mas o menos. PARADAS: [nombre, punto de LINEA, puerta (1 derecha, -1 izquierda), x, y, z, giro del anden, largo]. LUCES: [punto, grupo, fase]. CEDE: tramos donde no caben dos troles, [desde, hasta] en un sentido y en el otro\n"
 f"export const LINEA = {f([round(float(v),2) for v in q2.ravel()])};\nexport const PARADAS = [\n"+"".join("  "+f([m[0].title().replace(" De "," de ").replace(" Del "," del ").replace(" Y "," y ") if m[0]!="LA Y" else "La Y",j,d,*[round(v,2) for v in m[1:5]],m[5]])+",\n" for m,j,_,d,_ in out)+f"];\nexport const LUCES = {f(sorted(SE.values()))};\nexport const CEDE = {f(CE)};\n",encoding="utf8",newline="\n")
print(len(out),"paradas",len(SE),"semaforos",round(tot/1000,1),"km")
# aparta los postes, senales, arboles y placas que quedaron en el camino: al sitio libre mas cercano, fuera de calles y casas; si no lo hay, un arbol o un farol se quitan. Se puede repetir
from binario import leer,guardar; import collections
def despeja(q,prueba=False):
    c=np.r_[q,q[:1]]; l=np.r_[0,np.cumsum(np.hypot(*np.diff(c,axis=0).T))]; d=np.arange(0,l[-1],.5); P=lambda e:np.stack([np.interp((d+e)%l[-1],l,c[:,k]) for k in(0,1)],1); a,b=P(BE),P(-BE); u=a-b; u/=np.hypot(*u.T)[:,None]; m=(a+b)/2; T=cKDTree(m); TE=Terreno()
    def libre(x,z):   # metros entre el punto y la carroceria al pasar; negativo si la pisa
        I=T.query_ball_point((x,z),13)
        if not I: return 9.
        v=np.array([x,z])-m[I]; al=np.abs((v*u[I]).sum(1))-9.14; la=np.abs(v[:,0]*u[I][:,1]-v[:,1]*u[I][:,0])-1.3; return float(np.where((al>0)&(la>0),np.hypot(al,la),np.maximum(al,la)).min())
    pr=pickle.load(open(D/"prep.pkl","rb")); vi=np.array([shapely.LineString(v["p"]) for v in pr["vias"]],object); an2=np.array([v["a"]/2 for v in pr["vias"]]); VT=shapely.STRtree(vi)
    def sitio(x,z,ot,calle,m0):
        for r in np.arange(.4,7.1,.3):
            for w in np.linspace(0,2*math.pi,max(8,int(r*8)),endpoint=False):
                X,Y=x+r*math.cos(w),z+r*math.sin(w); g=shapely.Point(X,Y)
                if libre(X,Y)<m0 or len(ot) and np.hypot(ot[:,0]-X,ot[:,1]-Y).min()<1. or len(RT.query(g,predicate="dwithin",distance=.45)): continue
                i=VT.query(g,predicate="dwithin",distance=14)
                if calle and len(i) and (shapely.distance(vi[i],g)-an2[i]).min()<.25: continue
                return X,Y
    hecho=collections.Counter(); PL={"arbol_urbano","cipres","arupo","palmera","eucalipto"}
    for f in sorted((A/"ciudad"/"t").glob("o_*.bin")):
        o,ex=leer(f); op,ot,ox=o["op"].copy(),o["ot"],o["ox"]; w=np.ones(len(op),bool); toca=False; pl=(ex or {}).get("placas") or []
        for i in range(len(op)):
            t=NT[ot[i]]; m0=.9 if t in PL else .45
            if t.startswith("parada_trole") or T.query(op[i,[0,2]])[0]>12 or libre(op[i,0],op[i,2])>m0-.2: continue
            x,z=map(float,op[i,[0,2]]); otros=np.delete(op[:,[0,2]],i,0); s=sitio(x,z,otros,True,m0) or (None if t in PL or t.startswith(("farol","contenedor","valla")) else sitio(x,z,otros,False,m0)); toca=True
            if s: op[i,1]+=TE.h(np.array([s[0]]),np.array([s[1]]))[0]-TE.h(np.array([x]),np.array([z]))[0]; op[i,[0,2]]=s; hecho["movido "+t]+=1
            else: w[i]=False; hecho["quitado "+t]+=1
        for p in pl:
            if libre(p[0],p[2])<.25:
                s=sitio(p[0],p[2],op[:,[0,2]],True,.45) or sitio(p[0],p[2],op[:,[0,2]],False,.45)
                if s: p[1]=round(float(p[1]+TE.h(np.array([s[0]]),np.array([s[1]]))[0]-TE.h(np.array([p[0]]),np.array([p[2]]))[0]),2); p[0],p[2]=round(s[0],2),round(s[1],2); toca=True; hecho["movida placa"]+=1
        if toca:
            hecho["teselas"]+=1; print("  despeja",f.name)
            if not prueba: guardar(f,dict(op=op[w],ot=ot[w],ox=ox[w],**({"cb":o["cb"]} if "cb" in o else {})),ex)
    print("fuera del camino del trole:",dict(hecho))
despeja(q2,"--prueba" in sys.argv)
