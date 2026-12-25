"""Compresion de texturas para la grafica: BC7 (color + alfa) y BC5 (normales, solo XY), 1 byte por pixel, con sus mips ya hechos.
BC7 usa tres modos: 6 (un eje RGBA, 16 pasos), 1 (dos grupos de color, solo si el alfa es 255) y 5 (alfa aparte).
Prueba: python pipeline/bc.py  (compara con el decodificador de Pillow)"""
import io, struct, numpy as np, numba as nb
W4=np.array([0,4,9,13,17,21,26,30,34,38,43,47,51,55,60,64],np.int64); W3=np.array([0,9,18,27,37,46,55,64],np.int64); W2=np.array([0,21,43,64],np.int64)
# reparto de los 16 pixeles en dos grupos (un bit por pixel) y pixel ancla del segundo grupo
_P2="""0011001100110011 0001000100010001 0111011101110111 0001001100110111 0000000100010011 0011011101111111 0001001101111111 0000000100110111
0000000000010011 0011011111111111 0000000101111111 0000000000010111 0001011111111111 0000000011111111 0000111111111111 0000000000001111
0000100011101111 0111000100000000 0000000010001110 0111001100010000 0011000100000000 0000100011001110 0000000010001100 0111001100110001
0011000100010000 0000100010001100 0110011001100110 0011011001101100 0001011111101000 0000111111110000 0111000110001110 0011100110011100
0101010101010101 0000111100001111 0101101001011010 0011001111001100 0011110000111100 0101010110101010 0110100101101001 0101101010100101
0111001111001110 0001001111001000 0011001001001100 0011101111011100 0110100110010110 0011110011000011 0110011010011001 0000011001100000
0100111001000000 0010011100100000 0000001001110010 0000010011100100 0110110010010011 0011011011001001 0110001110011100 0011100111000110
0110110011001001 0110001100111001 0111111010000001 0001100011100111 0000111100110011 0011001111110000 0010001011101110 0100010001110111"""
PART=np.array([[int(c) for c in p] for p in _P2.split()],np.int64)
ANC=np.array([15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,2,8,2,2,8,8,15,2,8,2,2,8,8,2,2,15,15,6,8,2,8,15,15,2,8,2,2,2,15,15,6,6,2,6,8,15,15,2,2,15,15,15,15,15,2,2,15],np.int64)

@nb.njit(cache=True)
def _pon(b,pos,v,n):
    for i in range(n):
        if (v>>i)&1: b[(pos+i)>>3]|=1<<((pos+i)&7)
    return pos+n

@nb.njit(cache=True,fastmath=True)
def _eje(px,g,q,nc,e0,e1):
    """Eje principal de los pixeles del grupo q. Deja los extremos en e0,e1 y devuelve la varianza que queda fuera del eje."""
    m=np.zeros(4); n=0
    for i in range(16):
        if g[i]==q:
            n+=1
            for c in range(nc): m[c]+=px[i,c]
    if n==0: return 0.
    for c in range(nc): m[c]/=n
    C=np.zeros((4,4))
    for i in range(16):
        if g[i]==q:
            for a in range(nc):
                da=px[i,a]-m[a]
                for b in range(a,nc): C[a,b]+=da*(px[i,b]-m[b])
    tr=0.; k=0
    for a in range(nc):
        tr+=C[a,a]
        if C[a,a]>C[k,k]: k=a
        for b in range(a): C[a,b]=C[b,a]
    if tr<1e-3:
        for c in range(nc): e0[c]=m[c]; e1[c]=m[c]
        return 0.
    v=np.zeros(4); w=np.zeros(4); la=0.
    for c in range(nc): v[c]=C[k,c]
    for _ in range(9):
        s=0.
        for a in range(nc):
            w[a]=0.
            for b in range(nc): w[a]+=C[a,b]*v[b]
            s=max(s,abs(w[a]))
        if s<1e-12: break
        for a in range(nc): v[a]=w[a]/s
    s=0.
    for c in range(nc): s+=v[c]*v[c]
    s=np.sqrt(s)
    for c in range(nc): v[c]/=s
    lo=1e9; hi=-1e9
    for i in range(16):
        if g[i]==q:
            t=0.
            for c in range(nc): t+=(px[i,c]-m[c])*v[c]
            lo=min(lo,t); hi=max(hi,t); la+=t*t
    for c in range(nc): e0[c]=min(255.,max(0.,m[c]+v[c]*lo)); e1[c]=min(255.,max(0.,m[c]+v[c]*hi))
    return max(0.,tr-la)

@nb.njit(cache=True,fastmath=True)
def _refina(px,g,q,nc,ix,W,e0,e1):
    """Minimos cuadrados: mejores extremos para los indices dados."""
    a=b=d=0.; x=np.zeros(4); y=np.zeros(4)
    for i in range(16):
        if g[i]==q:
            t=W[ix[i]]/64.; u=1.-t; a+=u*u; b+=u*t; d+=t*t
            for c in range(nc): x[c]+=u*px[i,c]; y[c]+=t*px[i,c]
    D=a*d-b*b
    if D<1e-6: return False
    for c in range(nc): e0[c]=min(255.,max(0.,(d*x[c]-b*y[c])/D)); e1[c]=min(255.,max(0.,(a*y[c]-b*x[c])/D))
    return True

@nb.njit(cache=True,fastmath=True)
def _indices(px,g,q,nc,pal,np_,ix,pes):
    er=0.
    for i in range(16):
        if g[i]!=q: continue
        me=1e18; mk=0
        for k in range(np_):
            s=0.
            for c in range(nc): d=px[i,c]-pal[k,c]; s+=d*d*pes[c]
            if s<me: me=s; mk=k
        ix[i]=mk; er+=me
    return er

@nb.njit(cache=True,fastmath=True)
def _modo6(px,pes,out):
    g=np.zeros(16,np.int64); e0=np.zeros(4); e1=np.zeros(4); _eje(px,g,0,4,e0,e1); mej=1e18; ix=np.zeros(16,np.int64); pal=np.zeros((16,4)); E=np.zeros((2,4),np.int64); p=np.zeros(2,np.int64); bE=np.zeros((2,4),np.int64); bp=np.zeros(2,np.int64); bi=np.zeros(16,np.int64)
    for it in range(4):
        for j in range(2):
            e=e0 if j==0 else e1; m2=1e18; bq=0
            for q in range(2):
                s=0.
                for c in range(4): v=min(127.,max(0.,np.floor((e[c]-q)/2.+.5))); d=2*v+q-e[c]; s+=d*d*pes[c]
                if s<m2: m2=s; bq=q
            p[j]=bq
            for c in range(4): E[j,c]=int(min(127.,max(0.,np.floor((e[c]-bq)/2.+.5))))
        for k in range(16):
            for c in range(4): pal[k,c]=((64-W4[k])*(2*E[0,c]+p[0])+W4[k]*(2*E[1,c]+p[1])+32)>>6
        er=_indices(px,g,0,4,pal,16,ix,pes)
        if er<mej: mej=er; bE[:]=E; bp[:]=p; bi[:]=ix
        elif it>1: break
        if er<1. or not _refina(px,g,0,4,ix,W4,e0,e1): break
    if bi[0]>=8:
        for i in range(16): bi[i]=15-bi[i]
        for c in range(4): t=bE[0,c]; bE[0,c]=bE[1,c]; bE[1,c]=t
        t=bp[0]; bp[0]=bp[1]; bp[1]=t
    out[:]=0; o=_pon(out,0,64,7)
    for c in range(4): o=_pon(out,o,bE[0,c],7); o=_pon(out,o,bE[1,c],7)
    o=_pon(out,o,bp[0],1); o=_pon(out,o,bp[1],1)
    for i in range(16): o=_pon(out,o,bi[i],3 if i==0 else 4)
    return mej

@nb.njit(cache=True,fastmath=True)
def _modo1(px,pes,out,mejor):
    a0=np.zeros(4); a1=np.zeros(4); m1=1e18; m2=1e18; k1=0; k2=0
    for k in range(64):
        s=_eje(px,PART[k],0,3,a0,a1)
        if s<m2: s+=_eje(px,PART[k],1,3,a0,a1)
        if s<m1: m2=m1; k2=k1; m1=s; k1=k
        elif s<m2: m2=s; k2=k
    if m1>mejor: return 1e18
    ix=np.zeros(16,np.int64); pal=np.zeros((8,4)); E=np.zeros((2,2,3),np.int64); P=np.zeros(2,np.int64); bE=np.zeros((2,2,3),np.int64); bP=np.zeros(2,np.int64); bi=np.zeros(16,np.int64); mej=1e18; bk=-1; TE=np.zeros((2,3),np.int64); ti=np.zeros(16,np.int64)
    for k in ((k1,k2) if k2!=k1 else (k1,k1)):
        g=PART[k]; tot=0.
        for q in range(2):
            _eje(px,g,q,3,a0,a1); mq=1e18
            for it in range(3):
                er=1e18; pp=0
                for p in range(2):
                    for j in range(2):
                        e=a0 if j==0 else a1
                        for c in range(3): TE[j,c]=int(min(63.,max(0.,np.floor((e[c]*127./255.-p)/2.+.5))))
                    for w in range(8):
                        for c in range(3):
                            x=2*TE[0,c]+p; y=2*TE[1,c]+p; x=(x<<1)|(x>>6); y=(y<<1)|(y>>6); pal[w,c]=((64-W3[w])*x+W3[w]*y+32)>>6
                    s=_indices(px,g,q,3,pal,8,ti,pes)
                    if s<er: er=s
                    if s<mq:
                        mq=s; E[q]=TE; P[q]=p
                        for i in range(16):
                            if g[i]==q: ix[i]=ti[i]
                if mq<.5 or not _refina(px,g,q,3,ix,W3,a0,a1): break
            tot+=mq
            if tot>mejor: break
        if tot<mej: mej=tot; bk=k; bE[:]=E; bP[:]=P; bi[:]=ix
    if mej>=mejor: return 1e18
    g=PART[bk]
    for q in range(2):
        an=0 if q==0 else ANC[bk]
        if bi[an]>=4:
            for i in range(16):
                if g[i]==q: bi[i]=7-bi[i]
            for c in range(3): t=bE[q,0,c]; bE[q,0,c]=bE[q,1,c]; bE[q,1,c]=t
    out[:]=0; o=_pon(out,0,2,2); o=_pon(out,o,bk,6)
    for c in range(3):
        for q in range(2):
            for j in range(2): o=_pon(out,o,bE[q,j,c],6)
    o=_pon(out,o,bP[0],1); o=_pon(out,o,bP[1],1)
    for i in range(16): o=_pon(out,o,bi[i],2 if i==0 or i==ANC[bk] else 3)
    return mej

@nb.njit(cache=True,fastmath=True)
def _modo5(px,pes,out,mejor):
    g=np.zeros(16,np.int64); e0=np.zeros(4); e1=np.zeros(4); _eje(px,g,0,3,e0,e1); ix=np.zeros(16,np.int64); pal=np.zeros((4,4)); E=np.zeros((2,3),np.int64); bE=np.zeros((2,3),np.int64); bi=np.zeros(16,np.int64); mej=1e18
    for it in range(3):
        for j in range(2):
            e=e0 if j==0 else e1
            for c in range(3): E[j,c]=int(min(127.,max(0.,np.floor(e[c]*127./255.+.5))))
        for k in range(4):
            for c in range(3): x=(E[0,c]<<1)|(E[0,c]>>6); y=(E[1,c]<<1)|(E[1,c]>>6); pal[k,c]=((64-W2[k])*x+W2[k]*y+32)>>6
        er=_indices(px,g,0,3,pal,4,ix,pes)
        if er<mej: mej=er; bE[:]=E; bi[:]=ix
        if mej>mejor*3 or not _refina(px,g,0,3,ix,W2,e0,e1): break
    lo=255; hi=0
    for i in range(16): lo=min(lo,int(px[i,3])); hi=max(hi,int(px[i,3]))
    ia=np.zeros(16,np.int64); ea=0.
    for i in range(16):
        me=1e18
        for k in range(4):
            d=px[i,3]-(((64-W2[k])*lo+W2[k]*hi+32)>>6)
            if d*d<me: me=d*d; ia[i]=k
        ea+=me
    mej+=ea*pes[3]
    if mej>=mejor: return 1e18
    if bi[0]>=2:
        for i in range(16): bi[i]=3-bi[i]
        for c in range(3): t=bE[0,c]; bE[0,c]=bE[1,c]; bE[1,c]=t
    if ia[0]>=2:
        for i in range(16): ia[i]=3-ia[i]
        lo,hi=hi,lo
    out[:]=0; o=_pon(out,0,32,6); o=_pon(out,o,0,2)
    for c in range(3): o=_pon(out,o,bE[0,c],7); o=_pon(out,o,bE[1,c],7)
    o=_pon(out,o,lo,8); o=_pon(out,o,hi,8)
    for i in range(16): o=_pon(out,o,bi[i],1 if i==0 else 2)
    for i in range(16): o=_pon(out,o,ia[i],1 if i==0 else 2)
    return mej

@nb.njit(cache=True,parallel=True,fastmath=True)
def _bc7(im,pes,fino):
    H,W=im.shape[0]//4,im.shape[1]//4; S=np.zeros((H,W,16),np.uint8)
    for y in nb.prange(H):
        px=np.zeros((16,4)); t=np.zeros(16,np.uint8)
        for x in range(W):
            op=True; am=255; aM=0
            for i in range(16):
                for c in range(4): px[i,c]=im[y*4+i//4,x*4+i%4,c]
                a=im[y*4+i//4,x*4+i%4,3]; am=min(am,a); aM=max(aM,a)
            e=_modo6(px,pes,S[y,x])
            if e<fino: continue
            if am==255: f=_modo1(px,pes,t,e)
            elif aM>am: f=_modo5(px,pes,t,e)
            else: f=1e18
            if f<e: S[y,x]=t
    return S

@nb.njit(cache=True,fastmath=True)
def _bc4(v,out,o):
    """8 valores entre r0>r1; prueba a encoger un poco los extremos"""
    lo=255; hi=0
    for i in range(16): lo=min(lo,v[i]); hi=max(hi,v[i])
    if hi==lo: out[o]=hi; out[o+1]=lo; return
    be=1e18; b0=hi; b1=lo; ix=np.zeros(16,np.int64); bi=np.zeros(16,np.int64); r=hi-lo
    for a in range(3):
        for b in range(3):
            r0=hi-a*r//24; r1=lo+b*r//24
            if r0<=r1: continue
            s=0.
            for i in range(16):
                k=int((r0-v[i])*7./(r0-r1)+.5); k=min(7,max(0,k)); d=v[i]-((7-k)*r0+k*r1)/7.; s+=d*d; ix[i]=0 if k==0 else 1 if k==7 else k+1
            if s<be: be=s; b0=r0; b1=r1; bi[:]=ix
    out[o]=b0; out[o+1]=b1; q=np.uint64(0)
    for i in range(16): q|=np.uint64(bi[i])<<np.uint64(3*i)
    for i in range(6): out[o+2+i]=np.uint8((q>>np.uint64(8*i))&np.uint64(255))

@nb.njit(cache=True,parallel=True)
def _bc5(im):
    H,W=im.shape[0]//4,im.shape[1]//4; S=np.zeros((H,W,16),np.uint8)
    for y in nb.prange(H):
        v=np.zeros(16,np.int64)
        for x in range(W):
            for c in range(2):
                for i in range(16): v[i]=im[y*4+i//4,x*4+i%4,c]
                _bc4(v,S[y,x],c*8)
    return S

def _multiplo4(a):
    h,w=a.shape[:2]; return a if h%4==0 and w%4==0 else np.pad(a,((0,-h%4),(0,-w%4),(0,0)),mode="wrap")
def bc7(im, pesos=(1.,1.2,.8,.5), fino=24.):
    """im uint8 (h,w,4). fino: error por bloque a partir del cual se prueban los otros modos"""
    return _bc7(np.ascontiguousarray(_multiplo4(im)),np.array(pesos,np.float64),float(fino)).tobytes()
def bc5(im): return _bc5(np.ascontiguousarray(_multiplo4(im[...,:2]))).tobytes()

# ---- mips
def a_lineal(c): return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4).astype(np.float32)
def a_srgb(c): c=np.clip(c,0,1); return np.where(c<=.0031308,c*12.92,1.055*c**(1/2.4)-.055).astype(np.float32)
def _mitad(a):   # filtro de 6 puntos (algo mas nitido que la media de 2x2), envuelve los bordes
    k=np.array([-.034,.0,.534,.534,.0,-.034],np.float32); k/=k.sum()
    if min(a.shape[:2])<8: return (a[0::2,0::2]+a[1::2,0::2]+a[0::2,1::2]+a[1::2,1::2])/4 if min(a.shape[:2])>1 else a
    for e in (0,1):
        r=0
        for i,w in enumerate(k):
            if w: r=r+w*np.roll(a,2-i,e)[(slice(0,None,2),) if e==0 else (slice(None),slice(0,None,2))]
        a=r
    return a
def mips_color(im, hasta=1):
    """uint8 (n,n,4) en sRGB + alfa lineal -> lista de uint8 por nivel, promediando la luz"""
    a=im.astype(np.float32)/255; a[...,:3]=a_lineal(a[...,:3]); r=[im]
    while a.shape[0]>hasta: a=_mitad(a); q=a.copy(); q[...,:3]=a_srgb(q[...,:3]); r.append(np.uint8(np.round(np.clip(q,0,1)*255)))
    return r
def mips_normal(im, hasta=1):
    a=im[...,:2].astype(np.float32)/255; r=[im[...,:2]]
    while a.shape[0]>hasta: a=_mitad(a); r.append(np.uint8(np.round(np.clip(a,0,1)*255)))
    return r

# ---- comprobacion con Pillow
def dds(datos, w, h, dxgi):
    c=struct.pack("<4s7I44x",b"DDS ",124,0x81007,h,w,len(datos),0,0)+struct.pack("<2I4s5I",32,4,b"DX10",0,0,0,0,0)+struct.pack("<5I",0x1000,0,0,0,0)+struct.pack("<5I",dxgi,3,0,1,0)
    from PIL import Image; return np.asarray(Image.open(io.BytesIO(c+datos)))
if __name__=="__main__":
    import time, sys, pathlib; from PIL import Image
    def psnr(a,b): return 10*np.log10(255**2/max(1e-9,((a.astype(float)-b)**2).mean()))
    # tablas de reparto y anclas contra Pillow
    mal=0
    for k in range(64):
        b=np.zeros(16,np.uint8); o=_pon(b,0,2,2); o=_pon(b,o,k,6)
        for c in range(3): o=_pon(b,o,0,12); o=_pon(b,o,4095,12)
        o=_pon(b,o,2,2); mal+=(dds(b.tobytes(),4,4,98)[...,0].ravel()>127).astype(int).tolist()!=PART[k].tolist()
        b[:]=0; o=_pon(b,0,2,2); o=_pon(b,o,k,6)
        for c in range(3):
            for _ in range(2): o=_pon(b,o,0,6); o=_pon(b,o,63,6)
        o=_pon(b,o,3,2); o=_pon(b,o,(1<<46)-1,46); an=np.flatnonzero(dds(b.tobytes(),4,4,98)[...,0].ravel()<200).tolist(); mal+=an!=sorted({0,int(ANC[k])})
    print("tablas mal:",mal)
    R=pathlib.Path(__file__).resolve().parent.parent
    for f in sys.argv[1:] or ["fachadas/f18","fachadas/f05","suelo/s02"]:
        c=np.asarray(Image.open(R/"public"/"assets"/f"{f}_color.jpg").convert("RGB")); n=c.shape[0]; al=np.full((n,n,1),255,np.uint8); m=R/"public"/"assets"/f"{f}_mascara.png"
        if m.exists(): q=np.asarray(Image.open(m).convert("RGB")).astype(int); al=np.uint8(np.clip(128+(q[...,:1]-q[...,1:2])*.5,0,255))
        im=np.concatenate([c,al],-1); bc7(im[:64,:64]); t=time.time(); d=bc7(im); t=time.time()-t; r=dds(d,n,n,98); mo=np.frombuffer(d,np.uint8)[::16]; mo=[int(((mo&-mo.astype(np.int16))==1<<i).sum()) for i in (1,5,6)]
        no=np.asarray(Image.open(R/"public"/"assets"/f"{f}_normal.jpg").convert("RGB")); bc5(no[:64,:64]); t2=time.time(); e=bc5(no); t2=time.time()-t2; r2=dds(e,n,n,83)
        print(f, f"BC7 {t:.1f}s color {psnr(im[...,:3],r[...,:3]):.1f} dB alfa {psnr(im[...,3],r[...,3]):.1f} dB modos1/5/6 {mo} | BC5 {t2:.2f}s {psnr(no[...,:2],r2[...,:2]):.1f} dB")
