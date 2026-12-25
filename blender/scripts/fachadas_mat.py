"""Herramientas numericas de fachadas_post.py: ruido periodico, fotos CC0, aparejos, grietas, chorreones y la simulacion de la luz del juego.
Todo lo que devuelve una imagen es periodico (se repite sin costura) y de lado N; las medidas van en metros para que valgan a cualquier resolucion."""
import os, io, math
import numpy as np, cv2
from PIL import Image, ImageFile
from scipy import fft as sf
ImageFile.MAXBLOCK=8<<20    # sin esto el JPG optimizado falla con imagenes muy ruidosas
AQUI=os.path.dirname(os.path.abspath(__file__)); RAIZ=os.path.dirname(os.path.dirname(AQUI)); TEX=os.path.join(RAIZ,'datos','tex')
F=np.float32; U8=np.uint8; HILOS=2; cv2.setNumThreads(HILOS)

def sm(a,b,x):
    """escalon suave de 0 (en a) a 1 (en b); vale con a>b"""
    t=np.clip((x-a)*(1./(b-a)),0,1); return (t*t*(3-2*t)).astype(F)

class Lienzo:
    """tamano de la imagen en pixeles y en metros"""
    def __init__(s,n,w,h): s.N=n; s.w=w; s.h=h; s.mx=w/n; s.my=h/n; s.px=n/math.sqrt(w*h); s.K={}     # px = pixeles por metro; K = tablas de frecuencia ya calculadas
    def X(s): return ((np.arange(s.N,dtype=F)+.5)*s.mx)[None]
    def Y(s): return ((np.arange(s.N,dtype=F)+.5)*s.my)[:,None]        # desde arriba
    def ruido(s, sem, beta=2., largo=None, corto=None, ax=1., ay=1.):
        """ruido periodico de media 0 y desviacion 1 con ondas entre largo y corto (metros). ax/ay > 1 lo alargan en ese eje"""
        N=s.N; L=math.sqrt(s.w*s.h); f=np.random.default_rng(sem).standard_normal((N,N//2+1,2),dtype=F).view(np.complex64)[...,0]      # ruido blanco puesto directamente en frecuencia
        if (ax,ay) not in s.K: k=np.hypot(np.fft.rfftfreq(N)[None].astype(F)*N*ax, np.fft.fftfreq(N)[:,None].astype(F)*N*ay); k[0,0]=1; s.K[ax,ay]=np.log(k)
        lk=s.K[ax,ay]; a=np.exp(lk*(-beta/2)); a[0,0]=0
        if largo: a*=lk>=math.log(L/largo)
        if corto: a*=lk<=math.log(L/corto)
        f*=a; del a; r=sf.irfft2(f,(N,N),workers=HILOS,overwrite_x=True).astype(F); r-=r.mean(); r*=1/r.std(); return r
    def borroso(s, a, m):
        """gaussiana periodica de m metros"""
        q=m*s.px; r=int(q*4)+2; b=cv2.copyMakeBorder(a,r,r,r,r,cv2.BORDER_WRAP); return cv2.GaussianBlur(b,(0,0),q)[r:-r,r:-r]
    def pend(s, h, k):
        """pendientes (x, y hacia arriba) de un relieve h*k metros"""
        return -(np.roll(h,-1,1)-np.roll(h,1,1))*(k/(2*s.mx)), (np.roll(h,-1,0)-np.roll(h,1,0))*(k/(2*s.my))
    def foto(s, mapa, nx, ny, canal=None):
        """luz (o un canal -1..1 si es normal) de una foto CC0 repetida nx x ny veces; nx, ny potencias de 2 para que case al pixel"""
        a=np.asarray(Image.open(os.path.join(TEX,mapa)).convert('RGB'),F)/255; a=a.mean(2) if canal is None else a[...,canal]*2-1
        return np.tile(cv2.resize(a,(s.N//nx,s.N//ny),interpolation=cv2.INTER_AREA if a.shape[0]>s.N//ny else cv2.INTER_CUBIC),(ny,nx))
    def detalle(s, mapa, nx, ny, m):
        """solo el detalle de la foto menor que m metros (sin sus manchas grandes, que delatan la repeticion)"""
        a=s.foto(mapa,nx,ny); return a-s.borroso(a,m)

    def parches(s, sem, n, t0, t1, rotura=.02):
        """manos de pintura de tono algo distinto: rectangulos de borde roto, -1..1"""
        r=np.random.default_rng(sem); T=np.zeros((s.N,s.N),F); w=s.ruido(sem+1,2.1,.9,.02)*rotura; X,Y=s.X(),s.Y()
        for _ in range(n):
            a=r.uniform(t0,t1); b=r.uniform(t0,t1)*.75; cx,cy=r.uniform(0,s.w),r.uniform(0,s.h); v=r.choice([-1,1])*r.uniform(.35,1)
            d=np.maximum(np.abs((X-cx+s.w/2)%s.w-s.w/2)-a/2,np.abs((Y-cy+s.h/2)%s.h-s.h/2)-b/2)+w; T+=(v-T)*sm(.018,-.018,d)
        return T
    def grietas(s, sem, caminos, paso=.035, quiebro=.42):
        """fisuras finas a tumbos. caminos = (x, y desde abajo, angulo, largo, fuerza). Devuelve 0..1"""
        r=np.random.default_rng(sem); im=np.zeros((s.N,s.N),U8); N=s.N; pend=list(caminos)
        while pend:
            x,y,a,l,v=pend.pop(); n=max(3,int(l/paso)); th=a; p=(x/s.mx,N-y/s.my)
            for i in range(n):
                th+=r.normal(0,quiebro)+(a-th)*.22; x+=math.cos(th)*paso; y+=math.sin(th)*paso; q=(x/s.mx,N-y/s.my); f=v*min(1,2.2*(1-i/n))*r.uniform(.6,1)
                for ox in (-N,0,N):
                    for oy in (-N,0,N):
                        if max(p[0],q[0])+ox>-2 and min(p[0],q[0])+ox<N+2 and max(p[1],q[1])+oy>-2 and min(p[1],q[1])+oy<N+2:
                            cv2.line(im,(int((p[0]+ox)*16),int((p[1]+oy)*16)),(int((q[0]+ox)*16),int((q[1]+oy)*16)),int(255*f),1,cv2.LINE_AA,4)
                p=q
                if i>2 and r.random()<.03 and l>.5: pend.append((x,y,a+r.choice([-1,1])*r.uniform(.5,1.1),l*.4,v*.7))
        return im.astype(F)/255
    def chorreo(s, z, sem, largo, filas):
        """agua que baja desde cada saliente: nace donde el relieve se mete y se arrastra hacia abajo, cada hilo con su largo"""
        N=s.N; fino=s.ruido(sem,.8,None,.022,1,50); medio=s.ruido(sem+1,1.7,None,.05,1,30); src=np.clip(np.roll(z,1,0)-z,0,.12)/.12*np.clip(.30+.34*fino+.50*medio,0,1.4)
        lar=np.exp(np.clip(s.ruido(sem+2,1.,None,.03,1,80)[0]*.55,-1.2,1.)); q=np.exp(-s.my/(largo*lar)).astype(F); a=np.zeros(N,F); S=np.zeros((N,N),F); piso=N//4
        for v in range(1 if filas else 2):
            for y in range(N):
                if filas and y%piso==0: a[:]=0; S[y]=0; continue
                np.maximum(a*q,src[y],out=a); S[y]=a
        S=s.borroso(S,.009); return S*np.clip(1+.25*medio,0,2)
    def aparejo(s, cols, filas, junta, sem, irreg=1.):
        """ladrillo/bloque a soga con cantos comidos. Devuelve pieza 0..1, tono, tono2, metros hasta el canto"""
        rs=np.random.default_rng(sem); cw,ch=s.w/cols,s.h/filas; J=(rs.uniform(-.5,1,(4,filas,cols))*.0025*irreg).astype(F)
        y=(s.Y()+s.ruido(sem+1,1.1,.4,.02)*.0024*irreg)%s.h; x=s.X()+s.ruido(sem+2,1.1,.4,.02)*.0024*irreg
        f=np.minimum((y/ch).astype(np.int32),filas-1); u=(x/cw+(f%2)*.5)%cols; c=np.minimum(u.astype(np.int32),cols-1); fu=(u-c)*cw; fy=y-f*ch
        d=np.minimum(np.minimum(fu-J[0][f,c],cw-fu-J[1][f,c]),np.minimum(fy-J[2][f,c],ch-fy-J[3][f,c])).astype(F)-junta/2
        T=rs.uniform(-1,1,(filas,cols)).astype(F); T2=rs.uniform(-1,1,(filas,cols)).astype(F); return np.clip(d*s.px+.5,0,1).astype(F), T[f,c], T2[f,c], d

# ---------- la luz del juego (Three.js, 10 de la manana) para juzgar cada capa como se vera ----------
lineal=lambda c: np.where(c<=.04045,c/12.92,((np.maximum(c,.04045)+.055)/1.055)**2.4).astype(F)
srgb=lambda c: np.where(c<=.0031308,c*12.92,1.055*np.maximum(c,.0031308)**(1/2.4)-.055).astype(F)
A_ENT=np.array([[.59719,.35458,.04823],[.07600,.90834,.01566],[.02840,.13383,.83777]],F); A_SAL=np.array([[1.60475,-.53108,-.07367],[-.10208,1.10813,-.00605],[-.00327,-.07276,1.07602]],F)
def aces(c, expo=1.02):
    v=(c*(expo/.6))@A_ENT.T; v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081); return np.clip(v@A_SAL.T,0,1)
SOL_D=np.array([.5190,.8223,.2334],F); SOL_C=2.889*np.array([1.,.850,.666],F); CIELO=1.478*np.array([.4856,.6390,.8358],F); SUELO=1.478*np.array([.1666,.1466,.1069],F)
def juego(col, nor, mas, tinte=(1,1,1), nw=(.70,0,.714), cubierta=False, sombra=False):
    """col, nor, mas en 0..1 (HxWx3) -> imagen sRGB como la saca el sombreador del juego. nw = hacia donde mira la cara (x este, y arriba, z sur)"""
    nw=np.array(nw,F); nw/=np.linalg.norm(nw); T=np.array([1,0,0],F) if abs(nw[1])>.97 else np.array([nw[2],0,-nw[0]],F)/math.hypot(nw[2],nw[0]); B=np.array([0,0,-1],F) if abs(nw[1])>.97 else np.cross(nw,T)
    t=(nor[...,:2]*2-1)*1.15; n=T*t[...,:1]+B*t[...,1:2]+nw*np.sqrt(np.maximum(.15,1-(t*t).sum(-1,keepdims=True))); n/=np.linalg.norm(n,axis=-1,keepdims=True)
    R=1. if cubierta else mas[...,:1]; tl=lineal(np.array(tinte,F)); dif=lineal(col)*(1-R+R*tl)*1.04; nl=np.clip(n@SOL_D,0,1)[...,None]*(0 if sombra else 1); w=.5+.5*n[...,1:2]
    out=dif*(nl*SOL_C+w*CIELO+(1-w)*SUELO)/math.pi; v=mas[...,1:2]; h=np.clip(2*n[...,1:2]*(n@nw)[...,None],0,1); ci=np.array([.55,.68,.80],F)*(1-h)+np.array([.05,.19,.48],F)*h; out=out+(ci-out)*v*(.16*(.38 if cubierta else .8)); return srgb(aces(out))
def a_textura(pantalla, tinte, nw=(0,.90,.43)):
    """color sRGB de textura que hace falta para ver 'pantalla' (sRGB 0..1) en una cara lisa a pleno sol con ese tinte"""
    nw=np.array(nw,F); nw/=np.linalg.norm(nw); E=(max(0,float(nw@SOL_D))*SOL_C+(.5+.5*nw[1])*CIELO+(.5-.5*nw[1])*SUELO)/math.pi; meta=np.array(pantalla,F); c=np.full(3,.3,F)
    for _ in range(400): c=np.clip(c*(np.maximum(lineal(meta),1e-4)/np.maximum(aces(c),1e-4))**.5,1e-5,20)
    return srgb(c/(E*1.04*lineal(np.array(tinte,F))))

# ---------- guardar ----------
b8=lambda a: np.uint8(np.clip(a,0,1)*255+.5)
def reducir(col, nor, mas):
    """maestros de 8 bits -> mitad de lado: el color se promedia en luz lineal, la normal se renormaliza"""
    m=lambda a: (a[::2,::2]+a[1::2,::2]+a[::2,1::2]+a[1::2,1::2])/4
    c=np.dstack([m(TABLA[col[...,k]]) for k in range(3)]); n=np.dstack([m(nor[...,k].astype(F)/127.5-1) for k in range(3)]); n/=np.linalg.norm(n,axis=2,keepdims=True)+1e-9; k=np.dstack([m(mas[...,k].astype(F)/255) for k in range(3)]); k[...,2]=np.round(k[...,2]*32)/32
    return b8(srgb(c)), b8(n*.5+.5), b8(k)
TABLA=lineal(np.arange(256,dtype=F)/255)
def jpg(a, ruta, tope, sub):
    """la mejor calidad que cabe en el tope de peso"""
    a_,b_=40,95; mejor=None
    while b_-a_>1:
        q=(a_+b_)//2; f=io.BytesIO(); Image.fromarray(a).save(f,'JPEG',quality=q,subsampling=sub,optimize=True)
        if f.tell()<=tope: a_=q; mejor=f.getvalue()
        else: b_=q
    if mejor is None: f=io.BytesIO(); Image.fromarray(a).save(f,'JPEG',quality=40,subsampling=sub,optimize=True); mejor=f.getvalue()
    with open(ruta,'wb') as h: h.write(mejor)
    return a_
