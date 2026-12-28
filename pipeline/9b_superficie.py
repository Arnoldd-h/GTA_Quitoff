"""Mapas de superficie para el juego: rugosidad y oclusion ambiental de los 14 suelos y las 26 fachadas, y el microrrelieve de cerca.
tex/superficie.bin : 40 capas BC5 de 512 px con mips (r = rugosidad, g = oclusion); 0 a 13 suelos, 14 a 39 fachadas.
tex/micro.bin      : grano de 512 px repetible hecho con ruido (rg = normal, b = altura, a = motas).
Rugosidad del suelo: se ajusta la de la foto de origen (ambientCG) a su luz y su altura, y se aplica a la capa ya mezclada. La de las fachadas la calculo Blender (canal azul de la mascara).
Oclusion: la normal se integra a una altura (Poisson con FFT) y se oscurece lo que queda por debajo de su entorno a tres escalas.
Uso: python pipeline/9b_superficie.py [m]     m = solo el microrrelieve. Va despues de 9_texturas.py y de fachadas_post.py"""
from geo import *; from binario import guardar; import bc, sys, time, cv2; from PIL import Image
S=D/"suelo1k"; F2=D/"fachadas2k"; O=A/"tex"; N=512
FUENTE={0:"Asphalt012",1:"Asphalt012",2:"PavingStones070",3:"Concrete034",4:"Concrete042A",5:"Grass001",6:"Ground037",7:"Rock030",8:"Rock030",9:"Concrete034",12:"Concrete042A",13:"Asphalt012"}
def abre(p,m="RGB"): return np.asarray(Image.open(p).convert(m),np.float32)/255
def mitad(a,n): return cv2.resize(a,(n,n),interpolation=cv2.INTER_AREA)
def altura(m):
    """Altura repetible (media 0) a partir de una normal GL (fila 0 arriba), en pixeles."""
    x,y=m[...,0]*2-1,m[...,1]*2-1; z=np.sqrt(np.maximum(.08,1-x*x-y*y)); p,q=-x/z,y/z; h,w=p.shape; u=np.fft.rfftfreq(w)[None]*2*np.pi; v=np.fft.fftfreq(h)[:,None]*2*np.pi; k=u*u+v*v; k[0,0]=1
    return np.fft.irfft2((-1j*u*np.fft.rfft2(p)-1j*v*np.fft.rfft2(q))/k,(h,w)).astype(np.float32)
def borroso(a,s): r=int(4*s)+1; return cv2.GaussianBlur(np.pad(a,r,mode="wrap"),(0,0),s)[r:-r,r:-r]
def oclusion(h,f=1.):
    o=np.ones_like(h)
    for s,k in((1.6,.34),(5,.17),(16,.06)): o*=1/(1+f*k*np.maximum(0,borroso(h,s)-h))
    return np.clip(o,0,1)
def norma(a): return (a-a.mean())/max(1e-6,a.std())
def suelo(k):
    if k==10: return np.full((N,N),.05,np.float32),np.ones((N,N),np.float32)
    if k not in FUENTE: return np.full((N,N),.9,np.float32),np.ones((N,N),np.float32)
    n=FUENTE[k]; R=abre(D/"tex"/n/"Roughness.jpg","L"); l0,h0=norma(abre(D/"tex"/n/"Color.jpg").mean(2)),norma(altura(abre(D/"tex"/n/"NormalGL.jpg"))); X=np.c_[l0.ravel(),h0.ravel(),np.ones(R.size)]; c=np.linalg.lstsq(X,R.ravel(),rcond=None)[0]
    h=altura(abre(S/f"s{k:02d}_normal.png")); r=c[0]*norma(abre(S/f"s{k:02d}_color.png").mean(2))+c[1]*norma(h)+c[2]; r=.35+.65*np.clip(r,.1,1)   # el polvo de la calle apaga el brillo de estudio
    o=oclusion(h); return mitad(np.clip(r+.10*(1-o),.2,1),N),mitad(o,N)
def fachada(k):
    m=mitad(abre(F2/f"f{k:02d}_mascara.png"),1024); o=oclusion(altura(mitad(abre(F2/f"f{k:02d}_normal.png"),1024)),.8); o=o+(1-o)*m[...,1]; return mitad(m[...,2],N),mitad(o,N)
def ruido(s,a,b,p):
    f=np.fft.rfft2(np.random.default_rng(s).normal(size=(N,N))); k=np.hypot(np.fft.rfftfreq(N,1/N)[None],np.fft.fftfreq(N,1/N)[:,None]); k[0,0]=1e9; r=np.fft.irfft2(f*((k>=a)&(k<=b))*k**-p,(N,N)); return norma(r).astype(np.float32)
def micro():
    """Grano de revoque y piedra: monticulos suaves, granos sueltos y poros."""
    g=ruido(1,3,40,1.1)*.55+ruido(2,20,140,.6)*.45; po=np.clip(ruido(3,14,70,.5)-1.35,0,2); gr=np.clip(ruido(4,40,170,.2)-1.1,0,2); h=g*.9+gr*.8-po*1.5; dx=(np.roll(h,-1,1)-np.roll(h,1,1))*.5; dy=(np.roll(h,1,0)-np.roll(h,-1,0))*.5; f=.55; n=np.dstack([-dx*f,-dy*f,np.ones_like(h)]); n/=np.linalg.norm(n,axis=2,keepdims=True)
    q=np.dstack([n[...,0]*.5+.5,n[...,1]*.5+.5,np.clip(.5+h*.13,0,1),np.clip(.5+ruido(5,6,60,.8)*.17,0,1)]); return np.uint8(np.round(np.clip(q,0,1)*255))
if __name__=="__main__":
    t=time.time(); q=micro(); Image.fromarray(q).save(S/"micro.png"); guardar(O/"micro.bin",dict(p=q[::-1].copy()),dict(lado=N)); print("micro normal desv",(q[...,:2].std((0,1))/127.5).round(3))
    if "m" in sys.argv[1:]: sys.exit()
    T=[]
    for i in range(40):
        r,o=suelo(i) if i<14 else fachada(i-14); im=np.uint8(np.round(np.clip(np.dstack([r,o]),0,1)*255))[::-1].copy(); T.append(b"".join(bc.bc5(m) for m in bc.mips_normal(im))); print(("s%02d"%i if i<14 else "f%02d"%(i-14)),"rug %.2f +-%.2f  ocl %.2f min %.2f"%(r.mean(),r.std(),o.mean(),np.percentile(o,1)),flush=True)
    guardar(O/"superficie.bin",dict(s=np.frombuffer(b"".join(T),np.uint8)),dict(lado=N,capas=40,bytes=len(T[0]))); print("MB",round((O/"superficie.bin").stat().st_size/1e6,1),round(time.time()-t),"s")
