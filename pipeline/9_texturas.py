"""Texturas de suelo a 1024 px (maestros PNG en datos/suelo1k), desgaste de calzada, ruido y atlas de detalles (tapas, sumideros).
Uso: 9_texturas.py [capas...]   sin argumentos hace todo, incluida la foto aerea de la vista lejana (necesita las teselas s_)."""
from geo import *; from binario import *; from PIL import Image, ImageDraw, ImageFont; import gzip, struct, cv2, sys
from scipy.spatial import cKDTree
O=A/"suelo"; O.mkdir(exist_ok=True); M=D/"suelo1k"; M.mkdir(exist_ok=True); N=1024
g=np.arange(N,dtype=np.float32); X,Y=np.meshgrid(g,g)

# ---------- herramientas
def ruido(s,a,b,p=1.,n=N,ex=1.,ey=1.):
    """Ruido repetible entre a y b ciclos por imagen (media 0, desviacion 1). ex, ey estiran las frecuencias."""
    f=np.fft.rfft2(np.random.default_rng(s).normal(size=(n,n)).astype(np.float32)); k=np.hypot(np.fft.rfftfreq(n,1/n)[None]*ex,np.fft.fftfreq(n,1/n)[:,None]*ey); k[0,0]=1e9
    r=np.fft.irfft2(f*((k>=a)&(k<=b))*k**-p,(n,n)); return ((r-r.mean())/r.std()).astype(np.float32)
def paso(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def fuente(n):
    """color 0..1 y normal xy (GL) de una textura CC0, siempre 1024x1024"""
    c=np.asarray(Image.open(D/"tex"/n/"Color.jpg").convert("RGB"),np.float32)/255; m=np.asarray(Image.open(D/"tex"/n/"NormalGL.jpg").convert("RGB"),np.float32)[...,:2]/127.5-1
    a=np.concatenate([c,m],-1); return np.concatenate([a,a]) if a.shape[0]<a.shape[1] else a
def gira(a,k):
    a=np.rot90(a,k,(0,1)).copy(); q=a[...,3:5]
    for _ in range(k%4): q=np.stack([-q[...,1],q[...,0]],-1)
    a[...,3:5]=q; return a
def reduce_(a,n): return np.concatenate([cv2.resize(a[...,:3],(n,n),interpolation=cv2.INTER_AREA),cv2.resize(a[...,3:],(n,n),interpolation=cv2.INTER_AREA)],-1)
def mosaico(a,rep,s,capas=5):
    """Repite la fuente rep veces mezclando copias giradas y desplazadas: detalle mas fino sin que se note el patron."""
    r=np.random.default_rng(s); q=reduce_(a,N//rep); f=lambda k: np.tile(np.roll(gira(q,k),tuple(r.integers(0,N//rep,2)),(0,1)),(rep,rep,1)); o=f(0)
    for i in range(capas): m=paso(.25,.6,ruido(s*31+i,2,7,.6))[...,None]; o=o*(1-m)+f(int(r.integers(1,4)))*m
    return o
def aj(c,media,cont=1.,sat=1.):
    """Ajusta contraste y saturacion y lleva la media al color pedido (0..255)."""
    l=c.mean(2,keepdims=True); c=l+(c-l)*sat; return np.clip((c-c.mean((0,1)))*cont+np.array(media,np.float32)/255,0,1)
def de_altura(h,f):
    """normal xy a partir de una altura repetible (fila 0 arriba); f = fuerza por pixel"""
    return np.stack([(np.roll(h,1,1)-np.roll(h,-1,1))*f,(np.roll(h,-1,0)-np.roll(h,1,0))*f],-1).astype(np.float32)
def suma(n1,n2): return n1+n2
def lineas(polis,esc=2):
    """Dibuja polilineas [(puntos, grosor, valor)] suavizadas y repetibles."""
    W=N*esc; c=np.zeros((W,W),np.uint8)
    for p,w,v in polis:
        p=np.asarray(p)*esc; q=p-np.floor(p.mean(0)/W)*W; lo,hi=q.min(0),q.max(0)
        for i in range(int(np.floor(lo[0]/W)),int(np.floor(hi[0]/W))+1):
            for j in range(int(np.floor(lo[1]/W)),int(np.floor(hi[1]/W))+1): cv2.polylines(c,[np.int32(np.round((q-[i*W,j*W])*8))],False,int(v),max(1,int(round(w*esc))),cv2.LINE_AA,3)
    return cv2.resize(c,(N,N),interpolation=cv2.INTER_AREA).astype(np.float32)/255
def grieta(r,x,y,a,largo,w,ramas=.05,giro=.28,paso_=34):
    """camino quebrado (desplazamiento del punto medio) con ramas y grosor irregular"""
    p=[(x,y)]; sal=[]; b=a
    for i in range(max(1,int(largo/paso_))):
        b+=r.normal(0,giro*1.6); b+=(a-b)*.25; x+=math.cos(b)*paso_; y+=math.sin(b)*paso_; p.append((x,y))
        if r.random()<ramas*4.5 and largo>90: sal+=grieta(r,x,y,b+r.choice([-1,1])*r.uniform(.5,1.2),largo*r.uniform(.2,.5),w*.7,ramas*.5,giro,paso_)
    p=np.array(p)
    for _ in range(3):
        d=np.diff(p,axis=0); m=(p[:-1]+p[1:])/2+np.stack([-d[:,1],d[:,0]],1)*r.normal(0,.17,len(d))[:,None]; q=np.empty((len(p)+len(m),2)); q[0::2]=p; q[1::2]=m; p=q
    k=3; return [(p[i:i+k+1],w*r.uniform(.45,1.45)*(1-.5*i/len(p)),255) for i in range(0,len(p)-1,k)]+sal
def celdas(s,n,tw=.0,f=6):
    """Voronoi repetible: distancia al borde entre celdas (px) y numero de celda."""
    r=np.random.default_rng(s); p=r.random((n,2))*N; q=np.concatenate([p+[i*N,j*N] for i in(-1,0,1) for j in(-1,0,1)]); xy=np.stack([X+ruido(s+1,f*.5,f*4,.8)*tw,Y+ruido(s+2,f*.5,f*4,.8)*tw],-1).reshape(-1,2)
    d,i=cKDTree(q).query(xy,2,workers=2); a,b=q[i[:,0]],q[i[:,1]]; e=(d[:,1]**2-d[:,0]**2)/(2*np.maximum(np.hypot(*(b-a).T),1e-3)); return e.reshape(N,N).astype(np.float32),(i[:,0]%n).reshape(N,N)
def salva(k,c,n):
    c=np.uint8(np.clip(c,0,1)*255+.5); z=np.clip(1-(n**2).sum(-1),.02,1)**.5; m=np.uint8(np.clip(np.dstack([n,z])*127.5+127.5,0,255)+.5)
    Image.fromarray(c).save(M/f"s{k:02d}_color.png",compress_level=3); Image.fromarray(m).save(M/f"s{k:02d}_normal.png",compress_level=3)
    Image.fromarray(c).resize((512,512),Image.LANCZOS).save(O/f"s{k:02d}_color.jpg",quality=88); Image.fromarray(m).resize((512,512),Image.LANCZOS).save(O/f"s{k:02d}_normal.jpg",quality=88)
    print(k,"media",c.reshape(-1,3).mean(0).round().astype(int).tolist(),"desv",round(float(c.mean(2).std()),1),flush=True)

# ---------- capas (metros por repeticion en src/mundo/ciudad.js, escS)
def s00():   # asfalto de avenida, 4 m
    a=mosaico(fuente("Asphalt012"),2,1); c=aj(a[...,:3],(92,92,93),.95,.12); c*=1+.045*ruido(11,1,5,1.)[...,None]+.02*ruido(12,20,200,.4)[...,None]
    return c,a[...,3:]*.9
def s01():   # asfalto de barrio, viejo: arido a la vista y piel de cocodrilo a trozos, 4 m
    a=mosaico(fuente("Asphalt012"),2,2); b=fuente("Asphalt025C"); c=aj(a[...,:3],(106,104,100),1.3,.12); lb=b[...,:3].mean(2); c*=(1+1.1*(lb-lb.mean()))[...,None]
    c+=(paso(1.1,2.2,ruido(21,60,260,.1))*.10)[...,None]*np.array([1,.98,.93]); c*=1-.22*paso(1.2,2.2,ruido(22,40,160,.2))[...,None]   # piedrecillas claras y poros
    c*=1+.05*ruido(25,1,5,1.)[...,None]; return c,a[...,3:]*1.05
def s02():   # adoquin de piedra andesita (Centro), 2.6 m
    a=fuente("PavingStones070"); c=a[...,:3]; verde=np.clip((c[...,1]-np.maximum(c[...,0],c[...,2]))*6,0,1); l=c.mean(2); junta=cv2.GaussianBlur(verde,(0,0),1.2)
    c=aj(c,(126,121,115),1.0,.42); c=c*(1-junta[...,None])+np.array([.27,.25,.19])*(.6+l[...,None])*junta[...,None]; c*=1+.06*ruido(31,1,4,1.)[...,None]
    return c,a[...,3:]*1.0
def losa(f,n,r,j):
    k=int(r.integers(0,1024-n+1)) if n<1024 else 0; q=np.roll(f,(int(r.integers(1024)),k),(0,1))[:n,:n]; return gira(reduce_(q,j),int(r.integers(4)))
def losas(lado,m,s,fte,cuanto,media,cont,tono,junta,bisel):
    """m x m losas distintas (el juego las baraja): color, normal, distancia a la junta y numero de losa"""
    r=np.random.default_rng(s); j=N//m; a=np.concatenate([np.concatenate([losa(fte,cuanto,r,j) for _ in range(m)],1) for _ in range(m)])
    c=aj(a[...,:3],media,cont,.5); fi,co=(Y//j).astype(int),(X//j).astype(int); idl=fi*m+co; for_=[c[idl==k].mean() for k in range(m*m)]; c+=(np.mean(for_)-np.array(for_,np.float32))[idl][...,None]*.8
    c*=(1+r.normal(0,tono,m*m).astype(np.float32))[idl][...,None]; u,v=X%j,Y%j; d=np.minimum(np.minimum(u+.5,j-.5-u),np.minimum(v+.5,j-.5-v)); h=paso(junta*.5,junta*.5+bisel,d); return c,a[...,3:],d,idl,h
def s03():   # acera: 16 losas de hormigon de 1 m barajadas por el juego, 4 m
    c,n,d,idl,h=losas(4,4,3,fuente("Concrete034"),620,(160,156,148),1.15,.035,1.6,3); r=np.random.default_rng(33)
    esc=ruido(34,60,300,.0,ex=.12)*(1+0*X); c*=1+.018*esc[...,None]; n=n*.8+de_altura(esc,.035)+de_altura(h,.55)
    suc=np.exp(-d/9)*(.5+.5*paso(-.8,1,ruido(35,3,20,.7))); c*=1-.24*suc[...,None]*np.array([.9,1.,1.15]); c*=1+.035*ruido(36,2,9,.8)[...,None]
    c=c*(h[...,None])+np.array([.25,.235,.205])*(1-h[...,None]); mus=(1-h)*paso(.6,1.4,ruido(37,3,12,.7)); c=c*(1-mus[...,None]*.6)+np.array([.21,.25,.11])*mus[...,None]*.6
    ch=[]                                             # chicles, manchas y goterones
    for _ in range(20): ch.append((r.random(2)*N,r.uniform(2.2,5.5),r.uniform(.12,.34)))
    for p,ra,v in ch: q=np.hypot((X-p[0]+N/2)%N-N/2,(Y-p[1]+N/2)%N-N/2); c*=1-(v*paso(ra+1.2,ra-.6,q))[...,None]
    c*=1-(.075*paso(.6,2.2,ruido(38,2,60,1.15)))[...,None]
    L=[]                                              # tres losas rotas
    for k in (5,10,15):
        x0,y0=(k%4)*256,(k//4)*256; L+=[q for q in grieta(r,x0+r.uniform(60,200),y0+4,math.pi/2+r.uniform(-.5,.5),250,1.6,.03,.22) if min(p[0] for p in q[0])>x0+3 and max(p[0] for p in q[0])<x0+253 and max(p[1] for p in q[0])<y0+253]
        if k!=10: L+=[q for q in grieta(r,x0+4,y0+r.uniform(70,190),r.uniform(-.4,.4),250,1.3,.02,.22) if min(p[1] for p in q[0])>y0+3 and max(p[1] for p in q[0])<y0+253 and max(p[0] for p in q[0])<x0+253]
    gr=lineas(L); c*=1-.55*gr[...,None]; n=n+de_altura(-gr,.7)
    x0,y0,w,q=2*256+70,1*256+88,100,72                # una losa con caja de medidor de agua
    c,n=tapa_caja(c,n,x0,y0,w,q); return c,n
def tapa_caja(c,n,x0,y0,w,h):
    s=slice(y0-7,y0+h+7),slice(x0-7,x0+w+7); marco=np.zeros((h+14,w+14),np.float32); marco[7:-7,7:-7]=1; k=np.ones_like(marco); k[3:-3,3:-3]=0
    u,v=np.meshgrid(np.arange(w+14)-7,np.arange(h+14)-7); t=((u+v)%14<4)|((u-v)%14<4); al=np.where(marco>0,.5+.25*t,.35)
    im=Image.new("L",(w+14,h+14)); f=ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf",24); d=ImageDraw.Draw(im); d.text(((w+14)/2,(h+14)/2),"AGUA",font=f,fill=255,anchor="mm"); tx=np.asarray(im,np.float32)/255; tx=np.flipud(tx) if False else tx; al=np.maximum(al,tx)
    r=np.random.default_rng(5); ox=cv2.GaussianBlur(r.normal(size=marco.shape).astype(np.float32),(0,0),5); ox=paso(-.02,.1,ox); col=np.array([.33,.325,.32])*(.62+.6*al[...,None]); col=col*(1-ox[...,None]*.5)+np.array([.34,.22,.14])*(.6+.6*al[...,None])*ox[...,None]*.5; col[marco<1]=[.40,.385,.36]; col[k>0]=[.2,.19,.17]
    c[s]=col; n[s]=de_altura(al,.5); return c,n
def s04():   # lotes y patios: hormigon fundido en pastillas de 3 m, 6 m
    a=mosaico(fuente("Concrete042A"),1,4,4); b=mosaico(fuente("Concrete034"),2,5,4); c=aj(a[...,:3]*.55+b[...,:3]*.45,(150,146,138),1.25,.4); n=a[...,3:]*.7+b[...,3:]*.35
    j=512; u,v=X%j,Y%j; d=np.minimum(np.minimum(u+.5,j-.5-u),np.minimum(v+.5,j-.5-v)); h=paso(1.2,3.6,d+ruido(41,8,40,.6)*.7); n=n+de_altura(h,.5)
    c*=1-(.17*np.exp(-d/16)*(.6+.4*ruido(42,3,20,.7).clip(-1,1)))[...,None]; c*=1+.055*ruido(43,1,6,1.)[...,None]; c*=1-(.085*paso(.5,2.3,ruido(44,2,60,1.2)))[...,None]*np.array([.9,1.,1.1]); c*=1+.03*ruido(45,60,300,.1)[...,None]
    pol=paso(.7,1.8,ruido(46,1,8,1.))[...,None]*.35; c=c*(1-pol)+np.array([.60,.545,.45])*c.mean(2,keepdims=True)/.6*pol   # polvo
    r=np.random.default_rng(47); L=[]
    for _ in range(7): L+=grieta(r,*(r.random(2)*N),r.uniform(0,6.28),r.uniform(180,420),1.35,.05,.3)
    gr=lineas(L); c*=1-.5*gr[...,None]; hier=((1-h)+gr*.5).clip(0,1)*paso(.5,1.3,ruido(48,2,10,.8)); c=c*h[...,None]+np.array([.24,.225,.19])*(1-h[...,None]); c=c*(1-hier[...,None]*.7)+np.array([.25,.30,.12])*hier[...,None]*.7
    return c,n+de_altura(-gr,.7)
def s05():   # cesped de parque (kikuyo), 3.5 m
    a=mosaico(fuente("Grass001"),1,6,4); b=mosaico(fuente("Ground037"),2,7,4); c=aj(a[...,:3],(98,116,58),1.15,.85); l=a[...,:3].mean(2); c*=(.9+.9*(l-l.mean())/l.std()*.12+.1)[...,None]
    seco=paso(0.,1.6,ruido(51,8,60,.7))[...,None]*.42; c=c*(1-seco)+aj(a[...,:3],(140,134,78),1.1,.5)*seco; t=paso(1.5,2.4,ruido(52,9,50,.7))[...,None]*.5; c=c*(1-t)+aj(b[...,:3],(118,104,76),.9,.6)*t
    lo=cv2.GaussianBlur(np.tile(c,(3,3,1)),(0,0),70)[N:2*N,N:2*N]; c*=(c.mean((0,1))/np.maximum(lo,1e-3))**.85; return c,a[...,3:]*(1-t*.5)*1.1
def s06():   # tierra y hierba de quebrada, 6 m
    a=mosaico(fuente("Ground037"),1,8,4); g_=mosaico(fuente("Grass001"),2,9,3); c=aj(a[...,:3],(116,113,68),1.0,.72); t=paso(.2,1.5,ruido(61,5,40,.8))[...,None]*.55; c=c*(1-t)+aj(g_[...,:3],(92,104,52),1.2,.8)*t; lo=cv2.GaussianBlur(np.tile(c,(3,3,1)),(0,0),80)[N:2*N,N:2*N]; c*=(c.mean((0,1))/np.maximum(lo,1e-3))**.8
    return c,a[...,3:]*(1-t)+g_[...,3:]*t
def s07():   # plazas: losas de andesita gris a matajunta, 3 m (6 hiladas de 50 cm)
    r=np.random.default_rng(71); a=mosaico(fuente("Concrete042A"),2,13,5); b=mosaico(fuente("Rock030"),4,14,5); H=N/6; d=np.full((N,N),1e9,np.float32); idl=np.zeros((N,N),int); k=0
    for f in range(6):
        w=r.uniform(.7,1.25,4); x=np.r_[0,np.cumsum(w/w.sum())]*N+r.uniform(0,N); y0,y1=int(round(f*H)),int(round((f+1)*H))
        for q in range(4):
            u=(X[y0:y1]+.5-x[q])%N; an=x[q+1]-x[q]; m=u<an; e=np.minimum(np.minimum(u,an-u),np.minimum(Y[y0:y1]+.5-f*H,(f+1)*H-Y[y0:y1]-.5)); d[y0:y1][m]=e[m]; idl[y0:y1][m]=k; k+=1
    lb=b[...,:3].mean(2,keepdims=True); c=aj(a[...,:3],(146,143,137),1.0,.35)*(1+.55*(lb-lb.mean())); t=r.normal(0,.050,k).astype(np.float32); t[r.random(k)<.12]-=.07; c*=(1+t)[idl][...,None]; c*=(1+r.normal(0,.010,(k,3)).astype(np.float32))[idl]
    d=d+ruido(72,20,120,.5)*.5; h=paso(.6,4.2,d); c*=(1+.050*ruido(73,90,400,.0)*h)[...,None]; c*=1-(.16*paso(1.3,2.4,ruido(74,60,220,.2)))[...,None]                 # grano y picado de la piedra
    c*=1-(.15*np.exp(-d/9)*(.6+.4*ruido(75,3,20,.7).clip(-1,1)))[...,None]; c=c*h[...,None]+np.array([.235,.225,.20])*(1-h[...,None]); mus=(1-h)*paso(.7,1.5,ruido(76,2,10,.8)); c=c*(1-.6*mus[...,None])+np.array([.23,.26,.12])*.6*mus[...,None]
    c*=1+.04*ruido(77,1,6,.9)[...,None]; inc=r.normal(0,.022,(k,2)).astype(np.float32)[idl]; return c,a[...,3:]*.5+b[...,3:]*.28+de_altura(h,.40)+inc
def s08(): a=mosaico(fuente("Rock030"),1,10,3); return aj(a[...,:3],(122,113,101),1.1,.9),a[...,3:]
def s09():   # cancha pintada de verde, 5 m
    a=mosaico(fuente("Concrete034"),2,11,4); c=aj(a[...,:3],(82,112,88),.9); d=paso(1.,2.2,ruido(91,3,30,.8))[...,None]*.5; c=c*(1-d)+aj(a[...,:3],(150,148,138),.8,.4)*d; c*=1+.05*ruido(92,1,8,.9)[...,None]; return c,a[...,3:]*.6
def s10(): return np.full((N,N,3),np.array([48,74,82],np.float32)/255),np.zeros((N,N,2),np.float32)
def s11(): return np.full((N,N,3),np.array([255,244,214],np.float32)/255),np.zeros((N,N,2),np.float32)
def s12():   # adoquin hexagonal de hormigon (barrios), 2.4 m: 12 x 7 pares de filas
    nx,ny=12,7; w=N/nx; hy=N/ny/2; p=[]
    for j in range(-2,ny*2+2):
        for i in range(-1,nx+1): p.append((i*w+(j%2)*w/2+w/4,j*hy+hy/2,(j%(ny*2))*nx+(i%nx)))
    p=np.array(p); xy=np.stack([X+ruido(121,30,90,.4)*.5,Y+ruido(122,30,90,.4)*.5],-1).reshape(-1,2); dd,ii=cKDTree(p[:,:2]).query(xy,2,workers=2); a_,b_=p[ii[:,0],:2],p[ii[:,1],:2]; d=((dd[:,1]**2-dd[:,0]**2)/(2*np.maximum(np.hypot(*(b_-a_).T),1e-3))).reshape(N,N).astype(np.float32); idl=p[ii[:,0],2].astype(int).reshape(N,N)
    f=mosaico(fuente("Concrete042A"),2,12,4); r=np.random.default_rng(123); k=nx*ny*2; c=aj(f[...,:3],(146,140,130),1.1,.4); t=r.normal(0,.06,k); t[r.random(k)<.08]-=.13; c*=(1+t.astype(np.float32))[idl][...,None]; c*=(1+r.normal(0,.006,(k,3)).astype(np.float32))[idl]
    c*=1+.05*ruido(124,60,300,.1)[...,None]; h=paso(1.0,5.5,d); al=h+(r.normal(0,.10,k).astype(np.float32))[idl]*0; c*=(.80+.20*paso(2,20,d))[...,None]; jt=paso(2.5,.8,d+ruido(125,10,60,.6)*.6); c=c*(1-jt[...,None])+np.array([.29,.265,.215])*jt[...,None]
    mus=jt*paso(.4,1.3,ruido(126,2,10,.8)); c=c*(1-.7*mus[...,None])+np.array([.24,.27,.12])*.7*mus[...,None]; inc=r.normal(0,.045,(k,2)).astype(np.float32)[idl]; c*=1+.05*ruido(127,1,6,.9)[...,None]
    return c,f[...,3:]*.6+de_altura(al,.42)+inc*h[...,None]
def s13():   # pista de tartan y canchas color ladrillo, 5 m
    a=mosaico(fuente("Asphalt012"),4,15,5); c=aj(a[...,:3],(150,82,66),.55,.1); c*=1+.045*ruido(131,1,7,.9)[...,None]; g_=ruido(132,120,500,.0); c*=(1+.06*g_)[...,None]; d=paso(.8,2.3,ruido(133,2,40,1.1))[...,None]*.35; c=c*(1-d)+np.array([.50,.40,.35])*d
    return c,a[...,3:]*.45+de_altura(g_,.03)
CAPAS=[s00,s01,s02,s03,s04,s05,s06,s07,s08,s09,s10,s11,s12,s13]

# ---------- desgaste de calzada, 8 m en coordenadas de la calle (x a lo ancho, y a lo largo): R grietas, G betun de sellado, B manchas, A ruido
def desgaste():
    r=np.random.default_rng(200); L=[]; S=[]
    for _ in range(5): L+=grieta(r,r.random()*N,r.random()*N,math.pi/2+r.normal(0,.15),r.uniform(500,1000),1.5,.06,.2)      # longitudinales
    for _ in range(7): L+=grieta(r,r.random()*N,r.random()*N,r.choice([0,math.pi])+r.normal(0,.25),r.uniform(180,420),1.25,.05,.26)   # transversales
    e,_=celdas(201,800,3.2,30); m=paso(.9,1.9,ruido(202,1,5,.8)); gr=np.maximum(lineas(L),paso(1.7,.35,e)*m)
    for _ in range(3): S+=[(p,5.5*w,255) for p,w,_ in grieta(r,r.random()*N,r.random()*N,math.pi/2+r.normal(0,.25),r.uniform(400,900),1.0,.006,.14,70)]
    se=lineas(S); se=np.clip(se*1.15,0,1); mn=paso(1.3,2.6,ruido(203,3,22,1.))*.55
    for _ in range(120):
        p=r.random(2)*N; ra=r.uniform(1.5,9)*(1 if r.random()<.85 else 2.6); q=np.hypot((X-p[0]+N/2)%N-N/2,((Y-p[1]+N/2)%N-N/2)*r.uniform(.6,1.)); mn=np.maximum(mn,r.uniform(.25,.9)*paso(ra*1.35,ra*.55,q+ruido_c[0]*ra*.10))
    a=ruido(204,1,60,1.1); a=np.clip(.5+a*.18,0,1); return np.uint8(np.clip(np.dstack([gr,se,mn,a]),0,1)*255+.5)
# ruido de gran escala: 4 campos independientes, 512 px
def ruidos(): return np.uint8(np.clip(np.dstack([.5+.18*ruido(300+i,(1,1,3,1)[i],(7,60,120,24)[i],(1.,1.25,.9,1.1)[i],512) for i in range(4)]),0,1)*255+.5)

# ---------- atlas de detalles 1024 px, 4 x 4 celdas de 256: tapas redondas, cuadradas y sumideros (RGB color, A alfa)
def atlas():
    W=512; F="C:/Windows/Fonts/"; sal=np.zeros((4*256,4*256,4),np.float32); r=np.random.default_rng(400); u,v=np.meshgrid((np.arange(W)+.5)/W*2-1,(np.arange(W)+.5)/W*2-1); rad=np.hypot(u,v); an=np.arctan2(v,u)
    def fino(s,a,b): return cv2.resize(ruido(s,a,b,.7,512),(W,W))
    def texto(t,ra,tam,ini=-90,abajo=False):
        im=Image.new("L",(W,W)); f=ImageFont.truetype(F+"arialbd.ttf",tam); an_=[f.getlength(c) for c in t]; tot=sum(an_)+len(t)*tam*.12; a=-tot/2
        for c,w_ in zip(t,an_):
            q=(a+w_/2)/(ra*W/2); a+=w_+tam*.12; an2=math.radians(ini)+(-q if abajo else q); g_=Image.new("L",(tam*2,tam*2)); ImageDraw.Draw(g_).text((tam,tam),c,font=f,fill=255,anchor="mm"); g_=g_.rotate(-math.degrees(an2)-90+(180 if abajo else 0),resample=Image.BICUBIC); im.paste(255,(int(W/2+math.cos(an2)*ra*W/2-tam),int(W/2+math.sin(an2)*ra*W/2-tam)),g_)
        return np.asarray(im,np.float32)/255
    def recto(t,tam,y=0):
        im=Image.new("L",(W,W)); ImageDraw.Draw(im).multiline_text((W/2,W/2+y),t,font=ImageFont.truetype(F+"arialbd.ttf",tam),fill=255,anchor="mm",align="center",spacing=6); return np.asarray(im,np.float32)/255
    def metal(h,ox,alfa,cel,cl=.35,cerco=None):
        h=cv2.GaussianBlur(h.astype(np.float32),(0,0),1.6); L=np.array([-.45,-.55]); gx=np.gradient(h,axis=1); gy=np.gradient(h,axis=0); luz=1+(gx*-L[0]+gy*-L[1])*-5.5; c=np.dstack([np.full((W,W),q) for q in (.36,.35,.34)])*(cl/.30)*luz[...,None]*(.72+.42*h[...,None])   # relieve con luz fija suave
        o=paso(-.2,1.2,fino(410+cel,3,40))[...,None]*ox; c=c*(1-o)+np.array([.36,.235,.15])*luz[...,None]*(.65+.5*h[...,None])*o; c*=1+.07*fino(430+cel,40,200)[...,None]; c*=1-.35*paso(.4,1.8,fino(450+cel,2,14))[...,None]*(1-h[...,None])
        if cerco is not None: c=c*(1-cerco[...,None])+np.array([.47,.455,.43])*(1+.10*fino(470+cel,10,160)[...,None])*cerco[...,None]
        q=np.dstack([np.clip(c,0,1)*alfa[...,None],alfa]); q=cv2.resize(q.astype(np.float32),(256,256),interpolation=cv2.INTER_AREA); q[...,:3]=q[...,:3]/np.maximum(q[...,3:],1e-3)*np.minimum(1,q[...,3:]*20)+np.array([.47,.455,.43])*(1-np.minimum(1,q[...,3:]*20)); i,j=cel%4,cel//4; sal[j*256:j*256+256,i*256:i*256+256]=q
    disco=paso(.985,.965,rad); cerco=paso(.80,.82,rad); bi=lambda a,b,x: paso(a,a+.012,x)*paso(b,b-.012,x)
    ranura=1-bi(.785,.805,rad)*.95
    for cel,(t1,t2,tipo) in enumerate((("ALCANTARILLADO","QUITO",0),("AGUA POTABLE","QUITO",1),("TELEFONOS","QUITO",2),("ALCANTARILLADO","1998",3))):
        if tipo==0: dib=((np.floor((u+4)*13)+np.floor((v+4)*13))%2).astype(np.float32)*(rad<.44)
        elif tipo==1: dib=(((an*8/math.pi)%1<.5)&(rad<.45)&(rad>.12)).astype(np.float32)+((rad*14%1<.45)&(rad<.12))
        elif tipo==2: dib=(((u*11)%1<.5)&(rad<.44)).astype(np.float32)
        else: dib=((np.hypot((u*9)%1-.5,(v*9)%1-.5)<.33)&(rad<.45)).astype(np.float32)
        h=np.clip(dib*.75+texto(t1,.63,50 if len(t1)<14 else 43)+texto(t2,.63,50,90,True)+bi(.485,.515,rad)*.8+bi(.735,.775,rad)*.8,0,1)*(rad<.785)
        for k in (0,180): q=np.hypot(u-.60*math.cos(math.radians(k)),v-.60*math.sin(math.radians(k))); h=np.where(q<.045,-1.2,h)
        metal(h*ranura-(1-ranura)*1.4,.45 if tipo<3 else .8,disco,cel,cerco=cerco)
    # sumidero de rejilla (dos), tapa cuadrada de telefonos, rejilla larga
    cu=np.maximum(np.abs(u),np.abs(v)); caja=paso(.985,.965,cu)
    for cel,(nb,ox) in ((4,(7,.6)),(5,(9,.9))):
        b=(np.abs(((v*.5+.5)*nb)%1-.5)<.27)&(cu<.80)&(np.abs(u)>.05); h=np.where(cu<.84,np.where(b,-1.6,.55),0); metal(h,ox,caja,cel,.31,cerco=paso(.86,.88,cu))
    h=np.clip((((np.floor((u+v+8)*9)+np.floor((u-v+8)*9))%2)*.6)*(cu<.70)*(np.abs(v)>.24)+recto("CNT" if False else "TELEFONOS",52)+bi(.74,.78,cu)*.8,0,1); h=np.where(np.abs(u)<.012,-1.3,h); metal(h*(1-bi(.80,.82,cu))-bi(.80,.82,cu)*1.3,.5,caja,6,cerco=paso(.83,.85,cu))
    h=np.clip(recto("AGUA\nPOTABLE",64)+bi(.70,.75,cu)*.8+((np.hypot((u*8)%1-.5,(v*8)%1-.5)<.3)*.5)*(np.abs(v)>.42)*(cu<.66),0,1); metal(h*(1-bi(.79,.81,cu))-bi(.79,.81,cu)*1.3,.55,caja,7,cerco=paso(.82,.84,cu))
    return np.uint8(np.clip(sal,0,1)*255+.5)

if __name__=="__main__":
    q=sys.argv[1:]; ruido_c=[ruido(299,6,40,.6)]
    for i,f in enumerate(CAPAS):
        if not q or str(i) in q: salva(i,*f())
    if not q or "d" in q: Image.fromarray(desgaste(),"RGBA").save(M/"desgaste.png"); Image.fromarray(ruidos(),"RGBA").save(M/"ruido.png"); print("desgaste y ruido")
    if not q or "t" in q: Image.fromarray(atlas(),"RGBA").save(M/"detalles.png"); print("detalles")
    if not q or "a" in q:   # vista aerea: 25 x 30 teselas a 64 px (4 m/px)
        CO=np.array([np.asarray(Image.open(M/f"s{i:02d}_color.png").resize((1,1),Image.BOX),np.float32).reshape(3) for i in range(12)]); K=64; F=np.zeros((30*K,25*K,3),np.float32); R=np.random.default_rng(3)
        for i in range(25):
            for j in range(30):
                b=gzip.decompress((A/"ciudad"/"t"/f"s_{i-13}_{j-15}.bin").read_bytes()); m=struct.unpack_from("<I",b)[0]; h=json.loads(b[4:4+m])["cl"]; c=np.frombuffer(b,np.uint8,h[3],4+m+h[2]).reshape(256,256)
                F[j*K:(j+1)*K,i*K:(i+1)*K]=CO[np.minimum(c,11)].reshape(K,4,K,4,3).mean((1,3))
        F*=R.normal(1,.05,F.shape[:2])[...,None]; Image.fromarray(np.clip(F,0,255).astype(np.uint8)).save(O/"aerea.jpg",quality=86); print("aerea",F.shape)
