"""Texturas de la calle La Ronda: 13 capas repetibles de 1024 px. Cada una nace de un mapa de alturas (piedras, juntas, llana, veta) del que salen la normal, la sombra de las juntas y el desgaste.
datos/ronda1k/NN_{c,n}.png : maestros (c con la rugosidad en el alfa).   blender/out/ronda/tex : copias para Blender.   public/assets/tex/rNN.bin : comprimidas (con el argumento b).
Uso: python pipeline/9c_ronda.py [numeros] [b]     Solo parte de fotos CC0 ya descargadas en datos/tex (ambientCG)."""
from geo import *; import cv2, sys, time; from PIL import Image, ImageDraw, ImageFont; from concurrent.futures import ThreadPoolExecutor
N=1024; S=D/"ronda1k"; B=RAIZ/"blender"/"out"/"ronda"/"tex"
#        nombre, metros por repeticion
CAPAS=[("cal",3.0),("champeado",1.2),("andesita",1.6),("sillar",2.4),("mamposteria",2.4),("madera",1.2),("teja",2.4),("adoquin",2.4),("losa",2.4),("ladrillo",1.2),("ladrillo_muro",2.0),("rotulo",1.0),("laja",2.4)]
yy,xx=np.mgrid[0:N,0:N].astype(np.float32)
def az(s): return np.random.default_rng(s)
def ruido(s,a,b,p,ex=1.,ey=1.):
    """Ruido repetible de media 0 y desviacion 1 con ondas de a a b ciclos por textura; ex, ey: estiramiento"""
    f=np.fft.rfft2(az(s).normal(size=(N,N))); k=np.hypot(np.fft.rfftfreq(N,1/N)[None]*ex,np.fft.fftfreq(N,1/N)[:,None]*ey); k[0,0]=1e9; r=np.fft.irfft2(f*((k>=a)&(k<=b))*k**-p,(N,N)); return ((r-r.mean())/r.std()).astype(np.float32)
def foto(n,q="Color"): return np.asarray(Image.open(D/"tex"/n/f"{q}.jpg").convert("RGB").resize((N,N),Image.LANCZOS),np.float32)/255
def bl(a,s): r=int(4*s)+1; return cv2.GaussianBlur(np.pad(a,((r,r),(r,r))+((0,0),)*(a.ndim-2),mode="wrap"),(0,0),s)[r:-r,r:-r]
def sm(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def normal(h,E,fz=1.):
    """h en metros"""
    m=E/N; dx=(np.roll(h,-1,1)-np.roll(h,1,1))/(2*m)*fz; dy=(np.roll(h,1,0)-np.roll(h,-1,0))/(2*m)*fz; n=np.dstack([-dx,-dy,np.ones_like(h)]); return n/np.linalg.norm(n,axis=2,keepdims=True)*.5+.5   # verde hacia arriba (fila 0 arriba)
def cavidad(h,E,f=1.):
    o=np.ones_like(h)
    for r,k in((.004,.9),(.012,.6),(.035,.35)): s=max(.6,r/E*N); o*=1/(1+f*k*np.maximum(0,bl(h,s)-h)/r)
    return o
def rgb(*c): return np.array(c,np.float32)/255
def mezcla(a,b,t): t=t[...,None]; return a*(1-t)+b*t
def det(n,q=1.): g=foto(n).mean(2); g=g-bl(g,24); return g/g.std()*q
def guarda(k,c,n,r):
    S.mkdir(exist_ok=True); B.mkdir(parents=True,exist_ok=True); c=np.uint8(np.clip(c,0,1)*255+.5); r=np.uint8(np.clip(r,0,1)*255+.5); n=np.uint8(np.clip(n,0,1)*255+.5)
    Image.fromarray(np.dstack([c,r])).save(S/f"{k:02d}_c.png"); Image.fromarray(n).save(S/f"{k:02d}_n.png"); nom=CAPAS[k][0]; Image.fromarray(c).save(B/f"{nom}_c.jpg",quality=90); Image.fromarray(n).save(B/f"{nom}_n.jpg",quality=90)
def piezas(filas,anchos,s,E,junta,ond=.004,tras=.35):
    """Hiladas de piezas de ancho variable. Devuelve distancia al borde (m), numero de pieza y coordenadas -1..1 dentro de ella. filas: altos (m), anchos: (min,max)"""
    r=az(s); m=E/N; wx=ruido(s+50,2,14,1.1)*ond/m; wy=ruido(s+51,2,14,1.1)*ond/m; X=(xx+wx)%N*m; Y=(yy+wy)%N*m; alt=np.array(filas)*E/sum(filas); Z=np.r_[0,np.cumsum(alt)]; f=np.clip(np.searchsorted(Z,Y,side="right")-1,0,len(alt)-1); d=np.zeros((N,N),np.float32); idp=np.zeros((N,N),np.int32); U=np.zeros((N,N),np.float32); V=U.copy(); n=0
    for i in range(len(alt)):
        w=[];
        while sum(w)<E: w.append(r.uniform(*anchos))
        w=np.array(w); w*=E/w.sum(); o=r.uniform(0,E) if tras else 0; c=np.r_[0,np.cumsum(w)]; q=f==i; x=(X[q]-o)%E; j=np.clip(np.searchsorted(c,x,side="right")-1,0,len(w)-1); a=np.minimum(x-c[j],c[j+1]-x); b=np.minimum(Y[q]-Z[i],Z[i+1]-Y[q])
        rd=np.minimum(.035,np.minimum(w[j],alt[i])*.28); e=np.where((a<rd)&(b<rd),rd-np.hypot(rd-a,rd-b),np.minimum(a,b)); d[q]=e-junta/2; idp[q]=n+j; U[q]=(x-c[j])/w[j]*2-1; V[q]=(Y[q]-Z[i])/alt[i]*2-1; n+=len(w)
    return d,idp,U,V,n
def t00():   # cal: llana irregular, reparaciones y fisuras finas
    E=3.; h=ruido(1,1,5,1.2)*.0022+ruido(2,5,22,1.2,1,1.6)*.0009+ruido(3,40,260,.9)*.00016; g=det("Plaster001",.012)
    # fisuras: borde entre celdas, solo a trozos
    p=az(5).uniform(0,N,(26,2)); P=np.concatenate([p+[a,b] for a in(-N,0,N) for b in(-N,0,N)]); wx=xx+ruido(6,3,40,1.2)*9; wy=yy+ruido(7,3,40,1.2)*9; from scipy.spatial import cKDTree; q=cKDTree(P).query(np.c_[wx.ravel(),wy.ravel()],k=2)[0].reshape(N,N,2); dq=q[...,1]-q[...,0]; gr=np.hypot(np.roll(dq,-2,1)-np.roll(dq,2,1),np.roll(dq,-2,0)-np.roll(dq,2,0)); fi=np.exp(-(dq/1.25)**2)*sm(.35,1.1,ruido(8,1,5,1.))*sm(.9,1.8,bl(gr,3)); h=h-fi*.0011
    pa=sm(.9,1.35,ruido(9,2,7,1.3)); h=h+pa*.0007; c=.925+g+ruido(10,1,7,1.1)*.012-fi*.22+pa*.012-.02*sm(.8,2.2,ruido(11,12,60,.8)); return np.dstack([c,c*.996,c*.985]),normal(h,E,1.25),.86-pa*.05+ruido(12,20,200,.6)*.02
def t01():   # champeado: gotas de mortero lanzadas
    E=1.2; r=az(21); h=np.zeros((N,N),np.float32)
    for n,(a,b),al in((2600,(4,9),.0045),(1500,(8,17),.0085),(500,(14,26),.012)):
        L=np.zeros((N,N),np.float32);
        for x,y,q,z,e,g in zip(r.uniform(0,N,n),r.uniform(0,N,n),r.uniform(a,b,n),r.uniform(.45,1,n),r.uniform(.6,1.,n),r.uniform(0,np.pi,n)):
            k=int(q*1.3)+2; X,Y=np.meshgrid(np.arange(int(x)-k,int(x)+k+1),np.arange(int(y)-k,int(y)+k+1)); u=(X-x)*np.cos(g)+(Y-y)*np.sin(g); v=(-(X-x)*np.sin(g)+(Y-y)*np.cos(g))/e; t=np.clip(1-(u*u+v*v)/(q*q),0,1)**.6*z*al; I=(Y%N,X%N); L[I]=np.maximum(L[I],t)
        h=np.maximum(h,L)+L*.25
    h=bl(h,1.1)+ruido(22,60,300,.7)*.0002; o=cavidad(h,E,1.1); c=.90*(.50+.50*o)+det("Plaster001",.010)+sm(.004,.013,h)*.05; return np.dstack([c,c*.99,c*.975]),normal(h,E,.85),.92-.06*sm(.006,.014,h)
def roca(s,E,poro=1.):
    """Andesita del Centro: gris, porosa, picada a cincel"""
    h=ruido(s,3,30,1.2)*.0011+ruido(s+1,30,220,.8)*.00035; po=np.clip(ruido(s+2,18,110,.55)-1.25,0,2.2)*poro; h=h-po*.0012; return h,po
def t02():
    E=1.6; h,po=roca(31,E); g=det("Rock030",.035); c=.80+g+ruido(34,1,8,1.1)*.035-po*.13+ruido(35,60,300,.4)*.022; return np.dstack([c,c*.985,c*.965]),normal(h,E,1.4),.86+po*.05-.05*sm(.5,1.5,ruido(36,2,12,1.))
def t03():   # sillares del zocalo
    E=2.4; d,i,U,V,n=piezas([.40,.44,.36,.42,.38,.40],(.48,.95),41,E,.010,.005); r=az(42); h0,po=roca(43,E,1.1); al=r.uniform(-.004,.006,n)[i]; b=sm(-.002,.022,d+ruido(47,8,60,1.)*.0035); h=h0+(al+.012)*b-(1-b)*.004+r.normal(0,.004,n)[i]*U*b+r.normal(0,.0035,n)[i]*V*b; o=cavidad(h,E); t=r.normal(0,.075,n)[i]
    c=(.62+t+det("Rock030",.05)+ruido(48,2,14,1.1)*.03-po*.10+ruido(49,60,300,.4)*.02)*(.45+.55*o); j=1-sm(-.003,.004,d); ca=r.uniform(-1,1,n)[i]; C=np.dstack([c*(1.+.014*ca),c*.98,c*(.955-.016*ca)]); return mezcla(C,rgb(104,98,90)*(.85+.1*ruido(46,20,200,.5))[...,None],j*.8),normal(h,E,1.1),.84+po*.05+j*.08
def t04():   # mamposteria de piedra irregular con junta hundida
    E=2.4; r=az(51); G=8; pts=np.array([[(i+.5*(j%2)+.5+r.uniform(-.30,.30))*N/G,(j+.5+r.uniform(-.30,.30))*N/G] for j in range(G) for i in range(G)]); P=np.concatenate([pts+[a,b] for a in(-N,0,N) for b in(-N,0,N)]); I=np.tile(np.arange(len(pts)),9); wx=xx+ruido(52,2,16,1.1)*11; wy=(yy+ruido(53,2,16,1.1)*11); from scipy.spatial import cKDTree
    q,k=cKDTree(P).query(np.c_[wx.ravel(),wy.ravel()],k=3); A,Bq=P[k[:,0]],P[k[:,1]]; m=(A+Bq)/2; u=(Bq-A)/np.linalg.norm(Bq-A,axis=1)[:,None]; w=np.c_[wx.ravel(),wy.ravel()]; d1=np.abs(((m-w)*u).sum(1)); C3=P[k[:,2]]; m=(A+C3)/2; u=(C3-A)/np.linalg.norm(C3-A,axis=1)[:,None]; d2=np.abs(((m-w)*u).sum(1)); e=26.; d=(-np.log(np.exp(-d1/e*3)+np.exp(-d2/e*3))/3*e).reshape(N,N)*E/N; i=I[k[:,0]].reshape(N,N); n=len(pts)
    b=sm(.006,.075,d); al=r.uniform(.7,1.25,n)[i]; h0,po=roca(55,E,.55); h=h0*1.3+b**.62*.040*al; o=cavidad(h,E,.8); t=r.normal(0,.055,n)[i]; ca=r.uniform(-1,1,n)[i]; c=(.66+t+det("Rock030",.03)+ruido(56,2,12,1.1)*.03+.05*sm(.02,.045,h))*(.34+.66*o); C=np.dstack([c*(1.02+.035*ca),c*(.955+.01*ca),c*(.885-.04*ca)]); j=1-sm(.004,.012,d); return mezcla(C,rgb(92,84,76)*np.ones((N,N,1)),j*.75),normal(h,E,.95),.72+.14*j+po*.05
def t05():   # madera pintada, veta vertical
    E=1.2; v=ruido(61,2,400,.55,1,26); v2=ruido(62,2,60,1.,1,14); f=np.clip(ruido(63,10,320,.35,1,34)-1.5,0,2); de=sm(1.0,1.7,ruido(64,3,40,1.1,1,3)); h=v*.00012+v2*.00025-f*.0006-de*.00025; c=.90+v*.022+v2*.02-f*.16-de*.06; return np.dstack([c,c*.985,c*.965]),normal(h,E,1.5),.52+f*.2+de*.22+v*.03
def t06():   # teja curva envejecida: cobijas y canales
    E=2.4; r=az(71); nc,nf=12,7; pc,pf=N/nc,N/nf; h=np.full((N,N),-.05,np.float32); C=np.zeros((N,N,3),np.float32); T=np.zeros((N,N),np.float32); base=np.array([rgb(136,96,74),rgb(112,82,66),rgb(96,76,66),rgb(148,104,78),rgb(84,72,66)])
    for tipo in(0,1):      # 0 canal (concavo, debajo), 1 cobija (convexa, encima)
        for j in range(nf):
            for i in range(nc):
                cx=(i+(.5 if tipo else 0.))*pc+r.normal(0,3.2); y0=j*pf+r.normal(0,5); L=pf*1.24; g=r.normal(0,.022); k0=int(pc*.62); X,Y=np.meshgrid(np.arange(int(cx)-k0,int(cx)+k0+1),np.arange(int(y0),int(y0+L)+1)); v=(Y-y0)/L; x=(X-cx-(Y-y0-L/2)*g)
                w=pc*((.335+.055*v) if tipo else (.40-.05*v)); u=x/w; m=np.abs(u)<1; cu=np.sqrt(np.clip(1-u*u,0,1)); z=(.030+.050*cu+.018*v) if tipo else (.030-.045*cu+.018*v); I=(Y%N,X%N); q=m&(z>h[I]); h[I]=np.where(q,z,h[I]); b=base[r.integers(5)]*r.uniform(.82,1.14); C[I]=np.where(q[...,None],b*((.62+.46*cu if tipo else .74-.36*cu)*(.90+.14*(v>.93)))[...,None],C[I]); T[I]=np.where(q,r.uniform(0,1),T[I])
    h=h+ruido(72,8,120,1.)*.0009; o=cavidad(h,E,.55); li=sm(.75,1.5,ruido(73,8,70,.9)+T*.5-.2); mu=sm(1.0,1.9,ruido(74,3,24,1.)); C=C*(.34+.66*o)[...,None]*(1+ruido(75,20,300,.5)*.055+ruido(76,2,14,1.)*.05)[...,None]; C=mezcla(C,rgb(150,146,120),li*.38*o); C=mezcla(C,rgb(62,66,46),mu*.45); return C,normal(h,E,.62),.84+li*.06
def t07():   # adoquin: piedras alargadas atravesadas a la calle (u = a lo ancho, v = a lo largo)
    E=2.4; r=az(81); d,i,U,V,n=piezas(list(r.uniform(.145,.195,14)),(.20,.40),82,E,.012,.0065); h0,po=roca(84,E,.8); b=sm(-.003,.030,d+ruido(85,8,50,1.)*.004); al=r.normal(0,.0045,n)[i]; h=h0*1.1+(b**.7)*(.021+al)+(r.normal(0,.0045,n)[i]*U+r.normal(0,.004,n)[i]*V)*b; o=cavidad(h,E,.9); de=sm(.012,.026,h); t=r.normal(0,.05,n)[i]; ca=r.uniform(-1,1,n)[i]
    c=(.365+t+det("Rock030",.028)+.055*de+ruido(86,2,10,1.1)*.018-po*.05)*(.42+.58*o); C=np.dstack([c*(1.03+.03*ca),c*(.995+.01*ca),c*(.965-.03*ca)]); j=1-sm(.0,.010,d); mu=sm(.3,1.4,ruido(87,2,12,1.)); C=mezcla(C,mezcla(rgb(74,66,56)*np.ones((N,N,1)),rgb(58,66,40),mu*.7),j*.85); return C,normal(h,E,1.),.72-.18*de+.18*j
def t08():   # losas de la acera (u = desde la pared, v = a lo largo)
    E=2.4; r=az(91); d,i,U,V,n=piezas([.50,.46,.52,.44,.48],(.62,1.15),92,E,.009,.0035); h0,po=roca(94,E,.7); b=sm(-.002,.012,d+ruido(95,10,70,1.)*.002); pi=np.clip(ruido(96,60,260,.35)-.6,0,2); al=r.normal(0,.0018,n)[i]; h=h0*.45+(.008+al)*b-pi*.0005+(r.normal(0,.0016,n)[i]*U+r.normal(0,.0014,n)[i]*V)*b; o=cavidad(h,E); t=r.normal(0,.032,n)[i]; ca=r.uniform(-1,1,n)[i]
    c=(.475+t+det("Concrete034",.018)+ruido(97,1,9,1.1)*.022-pi*.03-po*.03)*(.55+.45*o); C=np.dstack([c*(1.01+.012*ca),c,c*(.975-.012*ca)]); j=1-sm(-.001,.004,d); return mezcla(C,rgb(70,65,58)*np.ones((N,N,1)),j*.8),normal(h,E,1.1),.74-.08*sm(.3,1.4,ruido(98,2,10,1.))+.15*j
def t09():   # cinta de ladrillo: cada ladrillo atravesado, uno por ancho (0,3 m)
    E=1.2; r=az(101); d,i,U,V,n=piezas([.075]*16,(.298,.302),102,E,.008,.0022,0); h0,po=roca(104,E,.5); b=sm(-.001,.009,d+ruido(105,10,70,1.)*.0016); al=r.normal(0,.0022,n)[i]; h=h0*.4+(.008+al)*b; o=cavidad(h,E); t=r.normal(0,.10,n)[i]; ca=r.uniform(0,1,n)[i][...,None]; C=(rgb(146,82,66)*(1-ca)+rgb(124,72,61)*ca)*(1+t+ruido(106,3,30,1.)*.05+ruido(107,60,300,.4)*.04)[...,None]*(.5+.5*o)[...,None]; de=sm(.6,1.6,ruido(108,2,16,1.)); C=mezcla(C,rgb(134,116,104),de*.35); j=1-sm(-.001,.003,d); return mezcla(C,rgb(104,92,82)*np.ones((N,N,1)),j*.85),normal(h,E,1.1),.80-.08*de+.1*j
def t10():   # ladrillo visto de pared, encalado
    E=2.; r=az(111); d,i,U,V,n=piezas([.0769]*26,(.23,.27),112,E,.010,.0028); h0,po=roca(114,E,.4); b=sm(-.002,.010,d+ruido(115,10,70,1.)*.0018); h=h0*.5+(.009+r.normal(0,.0022,n)[i])*b; o=cavidad(h,E); c=(.90+r.normal(0,.022,n)[i]+det("Plaster001",.012)+ruido(116,2,12,1.)*.018)*(.48+.52*o); fa=sm(1.5,2.1,ruido(117,3,30,1.))*b; return mezcla(np.dstack([c,c*.99,c*.97]),rgb(170,112,92),fa*.6),normal(h,E,1.1),.86+ruido(118,30,200,.5)*.02
def rotulos():
    """Lista de letreros con su sitio en la lamina: nombre -> (x0,y0,x1,y1) en pixeles, fila 0 arriba"""
    R={}; x=0
    for k,q in enumerate(["04","10","14","18","20","24","26","30","34","36","38","40","44","46","11","15","17","19","23","25","27","31","35","39","43","45","47","49","51","53","55","57","50","54","56","61","64","84","89","99"]): R["n"+q]=(k%8*128,k//8*52,k%8*128+128,k//8*52+51)
    R["ronda"]=(0,216,384,456); R["guayaquil"]=(392,216,776,312); R["via"]=(392,320,776,416); R["morales"]=(784,216,1024,276); R["menu"]=(784,284,1024,604); R["tabla"]=(392,424,776,604); R["azulejo"]=(0,464,192,656); R["cartel"]=(200,464,384,740); R={k:v if k[0]=="n" and k[1:].isdigit() else (v[0],v[1]+52,v[2],v[3]+52) for k,v in R.items()}; R["liso"]=(0,1000,24,1024); return R
def t11():
    im=Image.new("RGB",(N,N),(200,196,186)); d=ImageDraw.Draw(im); F=lambda n,t: ImageFont.truetype(n,t); R=rotulos(); neg="arialbd.ttf"
    def centro(r,t,f,c,dy=0): x0,y0,x1,y1=r; b=d.textbbox((0,0),t,font=f); d.text(((x0+x1)/2-(b[0]+b[2])/2,(y0+y1)/2-(b[1]+b[3])/2+dy),t,font=f,fill=c)
    for k,r in R.items():
        if k[0]=="n" and k[1:].isdigit(): d.rectangle((r[0],r[1],r[2]-1,r[3]-1),fill=(18,98,66)); d.rectangle((r[0]+4,r[1]+4,r[2]-5,r[3]-5),outline=(222,230,222),width=2); centro(r,"Oe3-"+k[1:],F(neg,30),(236,240,234))
    r=R["ronda"]; d.rectangle(r,fill=(206,196,172)); d.rectangle((r[0]+10,r[1]+10,r[2]-10,r[3]-10),outline=(150,120,70),width=4)
    for i in range(3):
        for j in range(3): q=16; cx,cy=(r[0]+r[2])//2+(i-1)*q,r[1]+62+(j-1)*q; d.rectangle((cx-q//2+1,cy-q//2+1,cx+q//2-1,cy+q//2-1),fill=[(190,60,40),(214,150,40),(60,60,58)][(i+j)%3])
    centro((r[0],r[1]+92,r[2],r[1]+160),"CALLE",F("times.ttf",46),(92,62,36)); centro((r[0],r[1]+150,r[2],r[1]+228),"LA RONDA",F("timesbd.ttf",62),(92,62,36))
    r=R["guayaquil"]; d.rectangle(r,fill=(16,84,60)); d.rectangle((r[0]+5,r[1]+5,r[2]-5,r[3]-5),outline=(230,236,230),width=3); d.line((r[0]+96,r[1]+6,r[0]+96,r[3]-6),fill=(230,236,230),width=3); centro((r[0],r[1],r[0]+96,r[3]),"Oe3",F(neg,38),(236,240,234)); centro((r[0]+96,r[1],r[2],r[3]),"GUAYAQUIL",F(neg,44),(236,240,234))
    r=R["via"]; d.rectangle(r,fill=(24,24,26)); y=(r[1]+r[3])//2; d.polygon([(r[0]+14,y),(r[0]+76,y-36),(r[0]+76,y-22),(r[2]-14,y-22),(r[2]-14,y+22),(r[0]+76,y+22),(r[0]+76,y+36)],fill=(238,238,234)); centro((r[0]+76,r[1],r[2]-14,r[3]),"UNA VÍA",F(neg,34),(24,24,26))
    r=R["morales"]; d.rectangle(r,fill=(16,84,60)); centro(r,"J. DE DIOS MORALES",F(neg,20),(236,240,234))
    r=R["menu"]; d.rectangle(r,fill=(28,32,30)); d.rectangle((r[0]+8,r[1]+8,r[2]-8,r[3]-8),outline=(120,78,40),width=7); y=r[1]+34
    for t,q,c in (("HOY",34,(240,226,150)),("canelazo",30,(235,235,228)),("empanadas",30,(235,235,228)),("de viento",30,(235,235,228)),("morocho",30,(240,190,170)),("ponche",30,(235,235,228)),("café pasado",28,(240,226,150))): centro((r[0],y,r[2],y+36),t,F("segoesc.ttf",q),c); y+=39
    r=R["tabla"]; d.rectangle(r,fill=(120,76,42))
    for i in range(0,180,4): v=int(az(i).integers(-14,14)); d.line((r[0],r[1]+i,r[2],r[1]+i+v//6),fill=(120+v,76+v*2//3,42+v//2),width=3)
    centro((r[0],r[1]+10,r[2],r[1]+92),"CAFÉ",F("timesbd.ttf",70),(44,24,12)); centro((r[0],r[1]+92,r[2],r[1]+160),"DULCES · HELADOS",F("timesbd.ttf",34),(44,24,12))
    r=R["azulejo"]; d.rectangle(r,fill=(238,238,232)); cx,cy=(r[0]+r[2])//2,(r[1]+r[3])//2
    for a in range(8): t=a*math.pi/4; d.ellipse((cx+46*math.cos(t)-20,cy+46*math.sin(t)-20,cx+46*math.cos(t)+20,cy+46*math.sin(t)+20),fill=(38,78,150) if a%2 else (206,150,44))
    d.ellipse((cx-24,cy-24,cx+24,cy+24),fill=(170,52,40)); d.rectangle((r[0]+6,r[1]+6,r[2]-6,r[3]-6),outline=(38,78,150),width=5)
    r=R["cartel"]; d.rectangle(r,fill=(232,226,208)); d.rectangle((r[0],r[1],r[2],r[1]+70),fill=(150,34,34)); centro((r[0],r[1],r[2],r[1]+70),"PEÑA",F("impact.ttf",46),(246,236,210));
    for i,t in enumerate(("VIERNES","y SÁBADO","20:00","pasillos","y sanjuanitos")): centro((r[0],r[1]+80+i*38,r[2],r[1]+112+i*38),t,F("georgiab.ttf",24),(60,30,24))
    c=np.asarray(im,np.float32)/255; g=ruido(121,3,30,1.)*.012+ruido(122,60,300,.5)*.008; c=c+g[...,None]; h=ruido(123,3,30,1.1)*.0001; return c,normal(h,1.,1.),np.full((N,N),.45,np.float32)
def t12():   # piedra laja oscura con mortero claro resaltado (zocalos de media calle)
    E=2.4; r=az(131); G=6; pts=np.array([[(i+.5*(j%2)+.5+r.uniform(-.40,.40))*N/G,(j+.5+r.uniform(-.40,.40))*N/G] for j in range(G) for i in range(G)]); P=np.concatenate([pts+[a,b] for a in(-N,0,N) for b in(-N,0,N)]); I=np.tile(np.arange(len(pts)),9); wx=xx+ruido(132,3,22,1.1)*9; wy=yy+ruido(133,3,22,1.1)*9; from scipy.spatial import cKDTree
    q,k=cKDTree(P).query(np.c_[wx.ravel(),wy.ravel()],k=3); w=np.c_[wx.ravel(),wy.ravel()]; ds=[]
    for m_ in(1,2): A,Bq=P[k[:,0]],P[k[:,m_]]; u=(Bq-A)/np.linalg.norm(Bq-A,axis=1)[:,None]; ds.append(np.abs(((A+Bq)/2-w)*u@np.ones(2)))
    d=np.minimum(*ds).reshape(N,N)*E/N+ruido(134,10,60,1.)*.003; i=I[k[:,0]].reshape(N,N); n=len(pts); h0,po=roca(135,E,.7); mo=1-sm(.012,.026,d); h=h0*1.2*(1-mo)+r.normal(0,.002,n)[i]*(1-mo)+mo*(.007+ruido(138,20,160,.8)*.0012); o=cavidad(h,E); t=r.normal(0,.045,n)[i]; ca=r.uniform(-1,1,n)[i]
    c=(.335+t+det("Rock030",.035)+ruido(136,2,14,1.1)*.03-po*.03)*(.55+.45*o); C=np.dstack([c*(1.05+.05*ca),c*(.985+.01*ca),c*(.94-.05*ca)]); M=rgb(196,190,178)*(.90+.05*ruido(137,4,60,1.))[...,None]*(.6+.4*o)[...,None]; return mezcla(C,M,mo),normal(h,E,1.1),.80+.08*mo-.10*(1-mo)*sm(.3,1.5,ruido(139,2,10,1.))
def hacer(k):
    t=time.time(); c,n,r=globals()[f"t{k:02d}"](); guarda(k,c,n,r); lin=np.where(c<=.04045,c/12.92,((np.clip(c,0,1)+.055)/1.055)**2.4); return k,[round(float(v),3) for v in lin.mean((0,1))],round(time.time()-t,1)
if __name__=="__main__":
    ks=[int(a) for a in sys.argv[1:] if a.isdigit()] or list(range(len(CAPAS))); f=S/"medias.json"; M=json.load(open(f)) if f.exists() else {}
    with ThreadPoolExecutor(4) as ex:
        for k,m,t in ex.map(hacer,ks): M[CAPAS[k][0]]=m; print(k,CAPAS[k][0],m,t,"s",flush=True)
    json.dump(M,open(f,"w")); json.dump({"capas":CAPAS,"rotulos":rotulos()},open(B/"capas.json","w"))
    if "b" in sys.argv:
        import importlib; C=importlib.import_module("10_comprimir")
        for k in ks: C.capa(f"r{k:02d}",C.abre(S/f"{k:02d}_c.png","RGBA"),C.abre(S/f"{k:02d}_n.png"))
    I=[Image.open(S/f"{k:02d}_{q}.png").convert("RGB").resize((340,340),Image.LANCZOS) for q in "cn" for k in range(len(CAPAS)) if (S/f"{k:02d}_c.png").exists()]; m=len(I)//2; H=Image.new("RGB",(340*7,340*4))
    for i,q in enumerate(I[:m]): H.paste(q,(i%7*340,i//7*340))
    for i,q in enumerate(I[m:]): H.paste(q,(i%7*340,(i//7+2)*340))
    H.save(RAIZ/"blender"/"trabajo"/"ronda"/"tex.png")
