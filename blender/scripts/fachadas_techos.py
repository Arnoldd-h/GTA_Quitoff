"""Materia de las cubiertas (capas 22-25, 6 x 6 m): teja, losa de hormigon, zinc y grava. La llama fachadas_post.py."""
from fachadas_mat import *
from scipy.spatial import cKDTree

GR=(.81,.80,.77)        # tinte medio que reciben las cubiertas planas
def calibra(o, meta, tinte, fuerza=1.):
    """reparte una ganancia por canal (en lineal) para que la media EN PANTALLA, a pleno sol y con ese tinte, sea 'meta' (sRGB 0..255)"""
    q=(slice(None,None,7),slice(None,None,7)); A=np.clip(o.ao[q],0,1)**(o.g('ao',1.2)/2.2); c0=lineal(np.dstack([np.clip(c[q]*A,0,1) for c in o.C])); n0,n1=(np.clip(a[q]+p[q],-2,2) for a,p in zip(o.n,o.P)); n2=np.maximum(o.n[2][q],np.maximum(.42,np.hypot(n0,n1)*.5)); l=np.sqrt(n0*n0+n1*n1+n2*n2); nor=np.dstack([a/l*.5+.5 for a in (n0,n1,n2)]).astype(F); mas=np.zeros_like(nor); m=np.array(meta,F)/255; k=np.ones(3,F)
    for _ in range(14): im=juego(srgb(np.clip(c0*k,0,1)),nor,mas,tinte,(0,.90,.43),True); k*=(lineal(m)/lineal(im.mean((0,1))))**.8
    k=k**fuerza
    for c,q in zip(o.C,k): c[:]=srgb(np.clip(lineal(np.clip(c,0,1))*q,0,1))
    print('  ganancia',np.round(k,2),'media en pantalla',np.round(juego(srgb(np.clip(c0*k,0,1)),nor,mas,tinte,(0,.90,.43),True).mean((0,1))*255))

def teja(o):
    """barro viejo: cada teja con su coccion, hollin y musgo en las canales, liquen claro y negro sobre las cobijas"""
    z=o.z; can=sm(.070,.025,z); cob=1-can; ri=o.ruido(3,1.2,None,.02,1,12)
    for c in o.C: m=c.mean(); c[:]=m+(c-m)*.55          # menos distancia entre tejas claras y oscuras
    o.mul(o.grande*.025+o.medio*.045+o.fino*.040+ri*.035); t=o.ruido(4,1.5,.9,.05); o.C[0]*=1+t*.012; o.C[2]*=1-t*.030
    po=sm(1.7,2.7,o.ruido(5,.4,.03,.007)); o.mul(-po*.22); cal=sm(1.9,2.8,o.ruido(6,.6,.06,.008)); o.mezc((.86,.80,.74),cal*.45*cob)
    zona=.55*o.ruido(7,1.8,3.,.6)                                                        # el liquen va por rodales
    li=sm(1.15,1.85,o.ruido(8,1.3,.30,.010)+zona)*(.35+.65*cob); o.mezc((.72,.69,.61),li*.42); ne=sm(1.0,2.2,o.ruido(9,1.4,.55,.012)-zona*.8); o.mezc((.30,.265,.245),ne*.46)
    ho=can*np.clip(.55+.28*o.medio+.12*ri,0,1); o.mezc((.37,.32,.285),ho*.42); mu=can*sm(.35,1.7,o.ruido(10,1.7,1.4,.02)); o.mezc((.38,.375,.25),mu*.50); mu2=cob*sm(1.9,2.6,o.ruido(11,1.5,.5,.012)+zona*.5); o.mezc((.36,.36,.23),mu2*.5)
    o.mul(o.canto*.10-o.rincon*.10); o.rel(o.medio,.0011); o.rel(o.fino,.00028); o.rel(-po,.0010); o.rel(li,.0007); o.rel(mu+mu2,.0030); o.rug[:]=np.clip(.86+li*.05+mu*.08,0,1)
    calibra(o,(165,110,85),(228/255,205/255,190/255))

def losa(o):
    """hormigon viejo de azotea: charcos secos de borde suave, juntas con musgo, polvo, fisuras y remiendos de impermeabilizante"""
    L=o.L; X,Y=L.X(),L.Y(); o.mul(L.detalle('Concrete034/Color.jpg',2,4,.5)*.9+L.detalle('Concrete042A/Color.jpg',2,2,.5)*.9+o.grande*.022+o.medio*.026+o.fino*.020)
    for k in (0,1): o.P[k]+=L.foto('Concrete042A/NormalGL.jpg',2,2,k)*.55+L.foto('Concrete034/NormalGL.jpg',2,4,k)*.22
    ar=sm(1.5,2.6,o.ruido(3,.4,.03,.007)); o.mul(-ar*.12); o.rel(-ar,.0009); o.rel(o.fino,.00030)
    # polvo y charcos: el agua deja un cerco de polvo claro, y dentro limo algo mas oscuro
    pol=sm(-.2,2.2,o.ruido(4,1.9,3.,.10)); o.mezc((.72,.685,.63),pol*.22); v=o.ruido(5,2.5,3.2,.12)+o.medio*.05
    for u,f in ((.75,1.),(1.25,.7)): den=sm(u-.05,u+.45,v); o.mul(-den*.050*f); o.mezc((.56,.53,.495),den*.12*f); o.mezc((.76,.735,.69),np.exp(-((v-u)/.10)**2)*.17*f)
    moh=sm(.7,2.7,o.ruido(6,1.8,1.6,.03)+pol*.3); o.mezc((.36,.35,.33),moh*.20)
    # remiendos: mano de impermeabilizante gris o asfaltico, con brochazos
    br=o.ruido(7,1.2,None,.01,14,1); r1=L.parches(o.s+8,3,.8,1.7,.022); r2=L.parches(o.s+9,2,.6,1.3,.026); a=np.abs(r1); b=np.clip(np.abs(r2),0,1)*(1-np.clip(a*2,0,1)); a=np.clip(a*2,0,1); b=np.clip(b*2,0,1); gas=1-.45*sm(.5,1.9,o.ruido(12,1.3,.6,.01))
    o.mezc((.655,.652,.640),a*.52*gas); o.mul(a*br*.030); o.mezc((.50,.498,.495),b*.52*gas); o.mul(b*br*.035); o.rel(L.borroso(a+b,.004),.0016); o.rel(br,.00012,np.maximum(a,b))
    # juntas de dilatacion cada 2 m, comidas en los cantos, y fisuras
    w=o.ruido(13,1.6,1.2,.03)*.0030; co=o.ruido(14,1.2,.3,.012)*.0022; per=lambda q: np.abs((q+1)%2-1); d=np.minimum(per(X+w),per(Y-w)); d=np.minimum(per(X+w),per(Y+w)); j=sm(.0085,.0050,d+co); o.mul(-sm(.10,.0,d)*.07*(1+.4*o.medio))
    cam=[(1.1,.2,1.3,1.6,.9),(4.6,3.1,2.6,1.3,.8),(3.2,5.2,-.5,1.1,.7),(.7,4.4,.3,.8,.6),(5.3,1.3,1.9,.7,.6)]; gr=L.grietas(o.s+15,cam,.02,.45); gr=np.maximum(gr,L.borroso(gr,.0035)*1.6); hue=np.maximum(j,gr*.8)
    o.mezc((.27,.255,.235),j*.78); o.mezc((.25,.24,.22),np.clip(gr,0,1)*.6); o.rel(L.borroso(-j,.003),.0060); o.rel(-gr,.0018)
    ce=np.clip(sm(.060,.004,d)+L.borroso(gr,.012)*2.2,0,1); mu=ce*sm(.45,1.5,o.ruido(16,1.5,.9,.012)); o.mezc((.33,.345,.20),mu*.62); o.rel(L.borroso(mu,.004),.0035); o.rel(o.fino,.0010,mu)
    o.rug[:]=np.clip(.86-.08*a+.06*mu-.03*o.medio*.3,0,1); calibra(o,(158,153,143),GR)

def zinc(o):
    """chapa ondulada: el oxido nace en tornillos, solapes y cantos y chorrea; hay paños limpios"""
    L=o.L; N=o.N; X,Y=L.X(),L.Y(); hilo=o.ruido(3,1.1,None,.008,1,45); zona=o.ruido(4,1.9,4.,.8); viejo=sm(-.9,1.3,zona)
    for c in o.C: m=c.mean(); c[:]=m+(c-m)*.60
    flor=o.ruido(5,.9,.25,.02); o.mul(o.grande*.020+flor*.022+o.fino*.010+hilo*.022); o.C[2]*=1+flor*.006
    f=np.zeros((N,N),F); r=np.random.default_rng(o.s); seco=(1+.35*o.medio)
    for px,py in o.g('tornillos',[]):       # cada tornillo: cerco y chorreon propio
        q=r.uniform(.3,1.)*(1.35 if r.random()<.45 else .60); la=r.uniform(.15,.75)*(.5+q*.7); c,fil=int(px/L.mx),N-py/L.my; x0=np.arange(c-34,c+35); y0=np.arange(int(fil)-34,int(fil)+int(la*2.4/L.my)); ix=np.ix_(y0%N,x0%N); dx=((x0+.5)*L.mx-px)[None]; dy=((y0+.5)*L.my-fil*L.my)[:,None]
        ce=np.exp(-(np.hypot(dx,dy)/(.020+.016*q))**2); an=.012+.016*np.clip(dy/.4,0,1); go=np.where(dy>0,np.exp(-dy/la)*np.exp(-(dx/an)**2),0)*np.clip(1+.6*hilo[ix],0,2); f[ix]=np.maximum(f[ix],(np.maximum(ce,go*.85)*q).astype(F)*np.clip(seco[ix],.3,1.6))
    ys=((Y-.09)%3).astype(F); arr=(3-ys)%3; bor=np.clip(.45+.55*hilo+.35*o.medio,0,1.5); so=np.exp(-ys/.16)*.0+np.exp(-arr/.055)*bor*.95      # canto bajo de cada hilada: se come desde el borde hacia arriba
    baj=np.exp(-ys/.30)*np.clip(.15+.65*hilo+.25*o.medio,0,1.3)*.75; f=np.maximum(f,np.maximum(so,baj)*(.30+.70*viejo))
    for x in o.g('solapes',[]): d=(X-x+3)%6-3+o.ruido(6,1.4,1.5,.05)[:,:1]*.004; m=np.exp(-(d/.011)**2)*np.clip(.25+.6*o.ruido(7,1.5,1.6,.03,1,2.),0,1.2)*(.35+.65*viejo); f=np.maximum(f,m.astype(F)); o.mul(-np.exp(-((d+.004)/.006)**2)*.35)
    # rodales solo junto a los solapes
    cerca=np.clip(np.exp(-ys/.55)+np.exp(-arr/.35),0,1); ma=sm(1.5,2.7,o.ruido(8,1.5,1.1,.010,1,3.5)*.9+zona*.5+cerca*.9-.55); f=np.maximum(f,ma*.75); f=np.clip(f,0,1.2); po=np.clip(1+.30*o.fino+.22*o.medio,.3,1.7)
    claro=np.clip(f*1.5,0,1)*(1-.0*f); cen=sm(.40,.95,f*po); m=1+.10*o.fino+.12*o.medio
    for c,a,b in zip(o.C,(.60,.445,.335),(.375,.245,.180)): c+=(a*m-c)*claro*.55; c+=(b*m-c)*cen*.72
    su=sm(.2,2.4,o.ruido(9,1.5,None,.012,1,30)+zona*.4); o.mul(-su*.10); o.mezc((.50,.49,.455),su*.14); li=np.exp(-((ys+.0)/.010)**2)+np.exp(-(arr/.006)**2); o.mezc((.20,.19,.185),np.clip(li,0,1)*.62)
    o.rug[:]=np.clip(.42+f*.45+su*.10,0,1); o.rel(o.fino,.00030,cen); o.rel(o.ruido(10,2.2,1.5,.15),.0009); calibra(o,(158,159,155),GR)

def grava(o):
    """canto rodado suelto sobre la impermeabilizacion: piedras de varios tonos y tamanos"""
    N=o.N; rs=np.random.default_rng(o.s); n=o.g('piedras',17000); P=rs.uniform(0,N,(n,2)).astype(F); T=cKDTree(P,boxsize=N); e=np.zeros((N,N),F); ii=np.zeros((N,N),np.int32)
    wx,wy=o.ruido(3,1.6,.14,.030)*1.9,o.ruido(4,1.6,.14,.030)*1.9
    for a in range(0,N,256): yy,xx=np.mgrid[a:a+256,0:N].astype(F); q=np.c_[((yy+wy[a:a+256])%N).ravel(),((xx+wx[a:a+256])%N).ravel()]; dd,k=T.query(q,k=2); e[a:a+256]=((dd[:,1]-dd[:,0])/2).reshape(-1,N); ii[a:a+256]=k[:,0].reshape(-1,N)
    al=np.clip(e/7.5,0,1); lomo=np.sqrt(1-(1-al)**2); t=np.clip(rs.normal(0,1,n),-2.2,2.4).astype(F)[ii]; t2=rs.uniform(-1,1,n).astype(F)[ii]; t3=rs.random(n)[ii]
    o.mul(t*.105-(1-lomo)*.46+o.grande*.018+o.medio*.03+o.fino*.035); o.C[0]*=1+t2*.040; o.C[2]*=1-t2*.055; o.mezc((.44,.36,.31),(t3<.05)*lomo*.5); o.mezc((.84,.83,.80),(t3>.955)*lomo*.45)
    o.rel(lomo,.0047); ax,ay=rs.normal(0,.09,(2,n)).astype(F); o.P[0]+=ax[ii]*lomo; o.P[1]+=ay[ii]*lomo; o.rel(o.fino,.00010)
    pol=sm(.4,2.2,o.ruido(5,1.8,2.6,.12)); o.mezc((.58,.55,.50),pol*(.30-.15*lomo)); mu=sm(1.5,2.5,o.ruido(6,1.7,1.6,.03))*(1-lomo*.7); o.mezc((.34,.35,.22),mu*.55); o.rug[:]=.9; calibra(o,(156,152,144),GR)

def cubierta(o): dict([('22',teja),('23',losa),('24',zinc),('25',grava)])[o.nn](o)
