"""Empaqueta La Ronda para el juego a partir de lo que deja blender/scripts/ronda_exporta.py.
 public/assets/ronda/piezas.bin  : biblioteca de piezas en dos niveles (posicion en cuartos de milimetro)
 public/assets/ronda/tramoN.bin  : casas y calle de cerca, mapa de luz (r sombra ambiental, g luz de los faroles), copias de piezas
 public/assets/ronda/lejosN.bin  : version lejana de cada tramo
 public/assets/ronda/indice.json : perfil de la calle, huellas para chocar, faroles
Vertice: p i16x4 (w = sombra propia o, en los planos del mapa de luz, alto sobre la acera) | n i8x4 (w = luz de los faroles) | u i16x2 (1/1024 de textura) | c u8x4 (color sRGB; w = capa + 64 si la tine la copia) | l u16x2 (mapa de luz)."""
from geo import *; from binario import guardar; import bc, cv2, sys, time; from scipy.spatial import cKDTree
import pathlib, tempfile
B=RAIZ/"blender"/"out"/"ronda"
RON=json.load(open(D/"ronda.json")); OX,OZ=RON["origen"]; PIE=np.load(B/"piezas.npz"); Z=PIE
TRAMOS=sorted(RON["tramos"], key=int)
# No sustituir un juego utilizable por una exportación parcial.
for t in TRAMOS:
    with np.load(B/f"t{t}.npz") as lote:
        previstas = set(RON["tramos"][t]) | {"calle"}
        if "beige" in previstas: previstas.add("arco")
        if set(lote["casas"]) != previstas or not np.allclose(lote["origen"], RON["origen"]):
            raise ValueError(f"Exportación obsoleta en t{t}.npz. Volver a exportar el tramo {t}.")
temporal = tempfile.TemporaryDirectory(dir=B)
O = pathlib.Path(temporal.name)
MX=3.2      # luz de los faroles que vale 1
G=np.array([[1,0,0],[0,0,1],[0,-1,0]],float)      # Blender (x,y,z) -> juego (x,z,-y)
def srgb(a): a=np.clip(a,0,1); return np.where(a<=.0031308,a*12.92,1.055*a**(1/2.4)-.055)
TE=Terreno(); EJ=np.array(RON["eje"]); AC=np.r_[0,np.cumsum(np.hypot(*np.diff(EJ,axis=0).T))]-RON["s0"]; PS,PH=np.array(RON["perfil"]).T
def suelo_bajo(V):
    """Alto de cada punto sobre la acera: la de La Ronda o, a la vuelta de la esquina, la de la calle Guayaquil"""
    x,z=V[:,0]+OX,V[:,2]+OZ; m=np.full(len(x),1e9); s=np.zeros(len(x))
    for i in range(len(EJ)-1): d=EJ[i+1]-EJ[i]; L=np.linalg.norm(d); d=d/L; u=np.clip((x-EJ[i,0])*d[0]+(z-EJ[i,1])*d[1],0,L); q=np.hypot(x-EJ[i,0]-d[0]*u,z-EJ[i,1]-d[1]*u); k=q<m; m[k]=q[k]; s[k]=AC[i]+u[k]
    en_calle = np.logical_or.reduce([(s>=a)&(s<=b) for a,b in RON["calles"]])
    return np.maximum(0,V[:,1]-np.where(en_calle&(m<7),np.interp(s,PS,PH),TE.h(x,z)+.15))
def malla(pre,paso,centro=(0,0,0),lm=False,cara=None):
    q={k:Z[f"{pre}_{k}"] for k in ("t","V","N","U","C","K","T") if f"{pre}_{k}" in Z}; t=q["t"]; V=q["V"]@G.T-centro; N=q["N"]@G.T; ao=Z[f"{pre}_ao"] if f"{pre}_ao" in Z else np.ones(len(V)); T=q.get("T",np.zeros(len(V)))
    # la sombra por vertice sale con algo de ruido: se promedia entre las esquinas que comparten sitio y normal
    q_=np.c_[np.round(V/paso/2),np.round(N*24)].astype(np.int64); _,inv=np.unique(q_,axis=0,return_inverse=True); inv=inv.ravel(); cu=np.bincount(inv); ao=(np.bincount(inv,ao)/cu)[inv].astype(np.float32); no=Z[f"{pre}_no"] if f"{pre}_no" in Z else np.zeros(len(V)); no=(np.bincount(inv,np.minimum(no,6))/cu)[inv]
    a=V[t]; ar=np.linalg.norm(np.cross(a[:,1]-a[:,0],a[:,2]-a[:,0]),axis=1); ok=ar>1e-9
    if cara is not None: fn=np.cross(a[:,1]-a[:,0],a[:,2]-a[:,0])/np.maximum(ar,1e-12)[:,None]; ok&=~cara(fn)
    t=t[ok]; U=q["U"].copy(); g=Z[f"{pre}_g"] if f"{pre}_g" in Z else np.zeros(len(V),int)
    # la textura se repite: se acercan las uv a cero, por plano o por cara, para que quepan en 16 bits
    lib=(g==0)&(np.abs(U).max()>30)
    if g.max()>0:
        for k in range(1,g.max()+1):
            m=g==k
            if m.any(): d=U[m].max(0)-np.floor(U[m].min(0)); lib|=m if d.max()>30 else False; U[m]-=np.floor(U[m].min(0)) if d.max()<=30 else 0      # una cinta muy larga (la calzada) se acerca cara a cara
    if lib.any():
        # Los dos triángulos de un cuadrilátero deben recibir el mismo desplazamiento.
        # Las esquinas de caras eliminadas no pasan al binario.
        from scipy.sparse import coo_matrix
        from scipy.sparse.csgraph import connected_components
        i=t.ravel(); j=t[:,[1,2,0]].ravel()
        n,grupo=connected_components(coo_matrix((np.ones(len(i)),(i,j)),shape=(len(V),len(V))), directed=False)
        lo=np.full((n,2),np.inf); hi=-lo
        np.minimum.at(lo,grupo,U); np.maximum.at(hi,grupo,U)
        U[lib]-=np.round((hi+lo)*.5)[grupo[lib]]
    L=Z[f"{pre}_L"] if lm else np.zeros((len(V),2)); lm_=Z[f"{pre}_lm"] if lm else None
    if lm: L=np.where(lm_[:,None],L,0)
    P=np.zeros((len(V),4),np.int16); r=np.round(V/paso); assert np.abs(r).max()<32767,(pre,np.abs(V).max()); P[:,:3]=r; P[:,3]=np.round(np.clip(np.where(lm_,suelo_bajo(V+np.array(centro))/16,multi(ao)) if lm else ao,0,1)*32767)      # w: sombra propia; en los planos del mapa, alto sobre la acera (de 0 a 16 m)
    nn=np.zeros((len(V),4),np.int8); nn[:,:3]=np.round(N*127); nn[:,3]=np.round(np.sqrt(np.clip(no/MX,0,1))*127); assert np.abs(U).max()<31.9,(pre,np.abs(U).max()); uu=np.round(U*1024).astype(np.int16); cc=np.zeros((len(V),4),np.uint8); cc[:,:3]=np.round(srgb(q["C"])*255); cc[:,3]=q["K"]+64*(T>0); ll=np.round(np.stack([L[:,0],L[:,1]],1)*65535).astype(np.uint16)
    j=np.unique(t); M=np.concatenate([a.astype(np.int64)[j] for a in (P,nn,uu,cc,ll)],1); _,i0,inv=np.unique(M,axis=0,return_index=True,return_inverse=True); mp=np.zeros(len(V),np.int64); mp[j]=inv.ravel(); k=j[i0]; t=mp[t].astype(np.uint32)
    return dict(p=P[k],n=nn[k],u=uu[k],c=cc[k],l=ll[k]),t
def multi(a,ro=.58): return a/(1-ro*(1-a))        # la cal devuelve luz: lo muy tapado no queda negro
def junta(l):
    o=0; R={k:[] for k in "pnucl"}; T=[]; I=[]
    for v,t in l:
        for k in R: R[k].append(v[k])
        T.append(t+o); I.append((o,len(v["p"]),sum(x.size for x in T[:-1]),t.size)); o+=len(v["p"])
    return {k:np.concatenate(v) for k,v in R.items()},np.concatenate(T).ravel(),I
# --- mapa de luz
def rellena(a,m,n=24):
    """lleva hacia fuera el valor de los bordes para que los mips no mezclen con lo vacio"""
    a=np.where(m,a,0).astype(np.float32); w=m.astype(np.float32)
    for _ in range(n): b=cv2.blur(a*w,(3,3)); v=cv2.blur(w,(3,3)); q=(w==0)&(v>0); a[q]=(b[q]/v[q]); w[q]=1
    return a
def mapa(t):
    a=np.load(B/f"luz{t}_ao.npy"); n=np.load(B/f"luz{t}_noche.npy"); m=a[...,1]>.5; a=a[...,0]; ao=cv2.bilateralFilter(rellena(a,m),5,.10,1.6); no=rellena(np.minimum(n,6),m); no=cv2.bilateralFilter(np.sqrt(no),5,.12,1.6)**2; ao=np.clip(multi(ao),0,1); g=np.sqrt(np.clip(no/MX,0,1)); q=np.dstack([ao,g,np.zeros_like(ao)]); niv=[]
    while True:
        niv.append(np.uint8(np.round(q*255)))
        if q.shape[0]==1: break
        q=cv2.resize(q,(q.shape[1]//2,)*2,interpolation=cv2.INTER_AREA).reshape(q.shape[0]//2,q.shape[0]//2,3)
    return ao,g,np.frombuffer(b"".join(bc.bc5(x) for x in niv),np.uint8),np.concatenate([x[...,:2].reshape(-1) for x in niv[1:]])      # comprimido y, de reserva, RG a 512
# --- piezas
PZ=sorted({k[6:].rsplit("_",2)[0] for k in PIE.files}); plana=("puerta","ventana","porton","tienda","portada","repisa"); fre=("puerta","ventana","porton","tienda"); L=[malla(f"pieza_{n}_{l}",.00025,cara=(lambda f:f[:,2]<.3) if l and n.startswith(fre) and "azul" not in n else (lambda f:f[:,2]<-.8) if n.startswith(plana) else None) for n in PZ for l in (0,1)]; VP,TP,IP=junta(L); print("piezas:",len(PZ),len(VP["p"]),"vertices; triangulos",sum(i[3] for i in IP[::2])//3,"/",sum(i[3] for i in IP[1::2])//3)
caj=[];
for n in PZ: v=Z[f"pieza_{n}_0_V"]@G.T; lo,hi=v.min(0),v.max(0); caj.append([*np.round((lo+hi)/2,3),round(float(np.linalg.norm(hi-lo))/2,3)])
# Un solo búfer por pieza y nivel. Evita reconstruir todos los búferes con cada tramo nuevo.
cupos = dict.fromkeys(PZ,0)
for t in TRAMOS:
    with np.load(B/f"t{t}.npz") as lote:
        for nombre in lote["piezas"][lote["i_p"]]:
            cupos[str(nombre)] += 1
guardar(O/"piezas.bin",dict(**{k:VP[k] for k in "pnuc"},i=TP.astype(np.uint32)),dict(paso=.00025,cupos=list(cupos.values()),piezas=[[n,*IP[2*j],*IP[2*j+1],caj[j]] for j,n in enumerate(PZ)]))
# --- tramos: casas y calzada de cerca, mapa de luz y copias
paso=.002; J=dict(version=2,tramos=[],casas=[],faroles=[]); G4=np.eye(4); G4[:3,:3]=G; cen=np.array([np.r_[(PIE[f"pieza_{n}_0_V"].min(0)+PIE[f"pieza_{n}_0_V"].max(0))/2,1] for n in PZ])
for t in TRAMOS:
    Z=np.load(B/f"t{t}.npz"); casas=[str(k) for k in Z["casas"]]; X=np.concatenate([Z[f"casa_{k}_V"] for k in casas])@G.T; CE=np.round((X.min(0)+X.max(0))/2); ao,g,luz,plano=mapa(t); V,T,I=junta([malla(f"casa_{k}",paso,CE,True) for k in casas]); nube=[]; val=[]
    # copias: matriz en el juego, color y sombra del sitio (la de la pared o el suelo mas cercanos)
    for k in casas:
        tr=Z[f"casa_{k}_t"]; lm=Z[f"casa_{k}_lm"][tr[:,0]]; tr=tr[lm]; P_=Z[f"casa_{k}_V"][tr]; U=Z[f"casa_{k}_L"][tr]; ar=np.linalg.norm(np.cross(P_[:,1]-P_[:,0],P_[:,2]-P_[:,0]),axis=1)/2; c=np.minimum(np.ceil(ar/.05).astype(int),4000); i=np.repeat(np.arange(len(tr)),c); r=np.random.default_rng(1).random((len(i),2)); s=np.sqrt(r[:,:1]); w=np.concatenate([1-s,s*(1-r[:,1:]),s*r[:,1:]],1); nube.append((P_[i]*w[...,None]).sum(1)); val.append((U[i]*w[...,None]).sum(1))
    nube=np.concatenate(nube); val=np.concatenate(val); x=np.clip((val*1024).astype(int),0,1023); va=ao[x[:,1],x[:,0]]; vn=g[x[:,1],x[:,0]]; bu=va>.02; ar=cKDTree(nube[bu]); va,vn=va[bu],vn[bu]
    IM=Z["i_m"]; nom=[str(k) for k in Z["piezas"]]; ip=np.array([PZ.index(nom[p]) for p in Z["i_p"]]); wc=np.einsum("nij,nj->ni",IM,cen[ip])[:,:3]; dd,q=ar.query(wc,k=24); so=va[q].mean(1); nz=vn[q].mean(1); so=np.where([PZ[p].startswith(("puerta","ventana","porton","tienda")) for p in ip],so*.86,so); MG=G4@IM@np.linalg.inv(G4); im_=MG[:,:3,:].astype(np.float32).reshape(-1,12); im_[:,[3,7,11]]-=CE.astype(np.float32); K=np.c_[np.round(srgb(Z["i_t"])*255),np.round(so*255)].astype(np.uint8)
    guardar(O/f"tramo{t}.bin",dict(**V,i=T.astype(np.uint32),luz=luz,plano=plano,ip=ip.astype(np.uint16),im=im_,ik=K,ino=np.round(nz*255).astype(np.uint8)),dict(paso=paso,centro=[float(OX+CE[0]),float(CE[1]),float(OZ+CE[2])],lado=1024,maximo=MX))
    VL,TL,_=junta([malla(f"lejos_{k}",paso,CE) for k in casas]); guardar(O/f"lejos{t}.bin",dict(**{k:VL[k] for k in "pnuc"},i=TL.astype(np.uint32)),dict(paso=paso,centro=[float(OX+CE[0]),float(CE[1]),float(OZ+CE[2])])); ex=(X.max(0)-X.min(0))/2
    LU=Z["luces"]; J["tramos"].append(dict(k=t,x=round(float(OX+CE[0]),1),z=round(float(OZ+CE[2]),1),radio=round(float(np.hypot(ex[0],ex[2])),1))); J["casas"]+=[dict(k=k,p=[v for q in RON["casas"][k]["huella"] for v in q],alto=round(float(Z[f"casa_{k}_V"][:,2].max()),2)) for k in casas if k in RON["casas"]]; J["faroles"]+=[[round(float(x+OX),2),round(float(z),2),round(float(-y+OZ),2),round(float(r),1),round(float(i),2)] for x,y,z,r,i in LU]
    print(f"tramo {t}: {len(casas)} mallas, {len(V['p'])} vertices, {len(T)//3} triangulos, {len(ip)} copias, sombra media {so.mean():.2f}, lejos {len(TL)//3}")
MED=json.load(open(D/"ronda1k"/"medias.json")); hecho={k for t in TRAMOS for k in RON["tramos"][t]}; CA=[(a,b,p) for (a,b),p in zip(RON["calles"],RON["poligonos"]) if any(a<=sum(RON["casas"][k]["s"])/2<=b for k in hecho)]
if "beige" in hecho:      # los dos machones del arco
    sys.path.insert(0,str(RAIZ/"pipeline")); EJ=np.array(RON["eje"]); AC=np.r_[0,np.cumsum(np.hypot(*np.diff(EJ,axis=0).T))]-RON["s0"]; S_,N_,U_=np.array(RON["bordes"]).T
    def sit(s,t): i=int(np.clip(np.searchsorted(AC,s,side="right")-1,0,len(EJ)-2)); d=(EJ[i+1]-EJ[i])/np.linalg.norm(EJ[i+1]-EJ[i]); p=EJ[i]+d*(s-AC[i]); return p+t*np.array([-d[1],d[0]])
    a,b=333.9,337.4; tn,ts=np.interp((a+b)/2,S_,N_),np.interp((a+b)/2,S_,U_); m=(tn+ts)/2; r=min(3.45,(tn-ts)/2-.75)
    for t0,t1 in ((m+r,tn+.4),(ts-.4,m-r)): J["casas"].append(dict(k="arco",p=[round(float(v),2) for q in (sit(a,t0),sit(b,t0),sit(b,t1),sit(a,t1)) for v in q],alto=24.))
if len(MED)!=13: raise ValueError("Volver a generar las 13 texturas de La Ronda")
with (O/"indice.json").open("w") as salida:
    json.dump(dict(medias=[[int(round(float(v)*255)) for v in srgb(np.array(q))] for q in MED.values()],s0=RON["s0"],eje=[[round(x,2),round(z,2)] for x,z in RON["eje"]],perfil=RON["perfil"],bordes=RON["bordes"],calles=[[a,b,p] for a,b,p in CA],**J),salida,separators=(",",":"),allow_nan=False)
destino = A/"ronda"
destino.mkdir(exist_ok=True)
for p in [*O.glob("*.bin"), O/"indice.json"]:
    p.replace(destino/p.name)
temporal.cleanup()
