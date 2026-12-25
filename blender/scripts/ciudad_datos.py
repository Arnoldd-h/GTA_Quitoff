"""Paso 1 de la escena editable: junta terreno, calles y edificios en datos/ciudad_blender.npz (Python normal)."""
import sys, pickle, json, zlib; from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2]/"pipeline")); from geo import *; import shapely
T=Terreno(); P=pickle.load(open(D/"prep.pkl","rb")); S={}
PISO=3.0
def pisos(t,ar):
    for k in ("building:levels","levels"):
        try: return max(1,round(float(str(t[k]).split(";")[0].replace(",","."))))
        except (KeyError,ValueError): pass
    try: return max(1,round(float(str(t["height"]).split()[0].replace(",","."))/PISO))
    except (KeyError,ValueError): return None
# terreno cada 16 m
H=T.H[::2,::2]; nz,nx=H.shape; X=T.x0+np.arange(nx)*CELDA*2; Z=T.z0+np.arange(nz)*CELDA*2; gx,gz=np.meshgrid(X,Z)
S["ter_v"]=np.stack([gx,-gz,H-.35],-1).reshape(-1,3).astype(np.float32); i=np.arange(nx-1)+np.arange(nz-1)[:,None]*nx; S["ter_f"]=np.stack([i,i+nx,i+nx+1,i+1],-1).reshape(-1,4).astype(np.int32)
# calles: una cinta por via, con su altura real en puentes y pasos deprimidos
def cinta(vs):
    V=[];F=[];n=0
    for v in vs:
        p=np.array(v["p"],float); y=np.array(v["y"],float) if "y" in v else T.h(p[:,0],p[:,1]); L=np.hypot(*np.diff(p,axis=0).T); ok=np.r_[True,L>.05]; p,y=p[ok],y[ok]
        if len(p)<2: continue
        q=[p[0]]; w=[y[0]]; lib="y" not in v or not any(abs(d)>.15 for d in v["d"])
        for a,b,ya,yb in zip(p,p[1:],y,y[1:]):
            m=max(1,math.ceil(math.dist(a,b)/16))
            for k in range(1,m+1): q.append(a+(b-a)*k/m); w.append(ya+(yb-ya)*k/m)
        q=np.array(q); w=np.array(w); 
        if lib: w=T.h(q[:,0],q[:,1])
        t=np.gradient(q,axis=0); t/=np.maximum(np.hypot(*t.T),1e-6)[:,None]; o=np.stack([-t[:,1],t[:,0]],1)*v["a"]/2; e=np.stack([np.c_[(q-o)[:,0],-(q-o)[:,1],w+.12],np.c_[(q+o)[:,0],-(q+o)[:,1],w+.12]],1).reshape(-1,3)
        V.append(e); k=np.arange(len(q)-1)*2+n; F.append(np.stack([k,k+1,k+3,k+2],1)); n+=len(e)
    return np.concatenate(V).astype(np.float32),np.concatenate(F).astype(np.int32)
S["via_v"],S["via_f"]=cinta([v for v in P["vias"] if v["sup"] not in("sett","cobblestone","paving_stones")]); S["ado_v"],S["ado_f"]=cinta([v for v in P["vias"] if v["sup"] in("sett","cobblestone","paving_stones")]); S["pie_v"],S["pie_f"]=cinta(P["pie"])
# edificios en sectores de 1 km
sec={}; nb=0
for o,g,t in P["edif"]:
    c=g.centroid; k=(int(c.x//1000),int(c.y//1000)); h=zlib.crc32(str(o).encode()); n=pisos(t,g.area) or (1+(h%3) if g.area<400 else 2+(h%4)); x,z=np.array(g.exterior.coords.xy); y0=float(T.h(x,z).min())-.5; y1=float(T.h(x,z).max())+n*PISO+.4
    d=sec.setdefault(k,[[],[],[],0]); V=[]; F=[]; b=d[3]
    for an in [g.exterior,*g.interiors]:
        r=np.array(an.coords)[:-1]; m=len(r); V+= [(a,-e,y0) for a,e in r]+[(a,-e,y1) for a,e in r]; q=np.arange(m); w=(q+1)%m; F.append(np.stack([b+q,b+w,b+m+w,b+m+q],1)); b+=2*m
    d[0].append(np.array(V)); d[1]+=F; tr=triangular([g]).reshape(-1,2); s=len(tr)
    if s: d[0].append(np.c_[tr[:,0],-tr[:,1],np.full(s,y1)]); q=b+np.arange(s).reshape(-1,3); d[1].append(np.c_[q,np.full(len(q),-1)]); b+=s
    d[2].append((b-d[3],h%7)); d[3]=b; nb+=1
for k,(V,F,C,_) in sec.items():
    n=f"edi_{k[0]}_{k[1]}"; S[n+"_v"]=np.concatenate(V).astype(np.float32); S[n+"_f"]=np.concatenate(F).astype(np.int32); S[n+"_c"]=np.repeat([c for _,c in C],[m for m,_ in C]).astype(np.uint8)
hi=json.load(open(A/"ciudad"/"mapa.json",encoding="utf8"))["hitos"]; S["hitos"]=np.array(json.dumps([dict(k=h["k"],n=h["n"],x=h["x"],z=h["z"],y=float(T.h(h["x"],h["z"]))) for h in hi],ensure_ascii=False))
np.savez(D/"ciudad_blender.npz",**S); print("edificios",nb,"sectores",len(sec),"vertices",sum(len(v) for k,v in S.items() if k.endswith("_v")))
