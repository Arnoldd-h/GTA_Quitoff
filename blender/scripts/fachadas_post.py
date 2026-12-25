"""Segunda fase (Python del sistema, no Blender): toma los pases de fachadas_capas.py y les da materia: revoque pintado, ladrillo, bloque, hormigon,
madera, metal, piedra, vidrio, agua, polvo, fisuras y grafitis; las cubiertas (22-25) estan en fachadas_techos.py. Escribe los maestros
datos/fachadas2k/fNN_{color,normal,mascara}.png (2048, sin perdida) y, reducidos de ellos, los de reserva public/assets/fachadas (1024).
Uso: python blender/scripts/fachadas_post.py 00 05 ...        solo reducir otra vez: fachadas_post.py --reserva 00 05 ..."""
import sys, os, json, math, time, tempfile
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
from fachadas_mat import *
SAL=os.path.join(RAIZ,'public','assets','fachadas'); MAE=os.path.join(RAIZ,'datos','fachadas2k'); TMP=os.path.join(tempfile.gettempdir(),'quito','fachadas')
# material de cada capa: manda sobre lo que traiga fachadas_capas.py y se afina sin volver a renderizar. champeado 0 = paleteado liso, 1 = salpicado de cemento
AJUSTE={'00':dict(desconchado=.6,champeado=.15), '01':dict(desconchado=.6,champeado=.15), '02':dict(desconchado=.2,champeado=.1), '03':dict(desconchado=.7,hondo=.6,champeado=.25,grieta=.6),
 '05':dict(desconchado=.45,champeado=.8), '06':dict(desconchado=.2,champeado=.5), '07':dict(ladrillo=dict(cols=35,filas=64,mortero=[.75,.74,.71],var=.085)), '08':dict(desconchado=.2,champeado=.5), '16':dict(desconchado=.8,hondo=0,champeado=.7,manos=22,mano=.030,grieta=.7,n_grietas=9,humedad=.45,mancha=.6),
 '22':dict(ao=.85), '17':dict(desconchado=.7,champeado=.15), '18':dict(desconchado=.4,champeado=.5), '19':dict(desconchado=.5,champeado=.5), '20':dict(desconchado=.6,champeado=.9), '21':dict(champeado=.1,reflejo=1.1,vitrinas=[(i*1.75,i*1.75+1.75,j*3.2+.08,j*3.2+2.62) for j in range(4) for i in range(8)])}

class Obra:
    """la capa mientras se trabaja: color (3 planos sRGB), pendiente anadida, mascara y ruidos de uso comun"""
    def __init__(o, nn):
        d=o.d=np.load(os.path.join(TMP,f'p{nn}.npz')); o.nn=nn; o.cfg=json.loads(str(d['cfg'])); o.cfg.update(AJUSTE.get(nn,{})); o.g=o.cfg.get; o.s=int(nn)*1000+7
        o.L=Lienzo(d['ao'].shape[0],o.cfg['w'],o.cfg['h']); o.N=N=o.L.N; o.filas=o.cfg['filas']
        a=d['col']; o.C=[a[...,k].astype(F) for k in range(3)]; a=d['msk']; o.tin,o.vid,o.rug=(a[...,k].astype(F)/255 for k in range(3)); a=d['nor']; o.n=[a[...,k].astype(F) for k in range(3)]; del a
        o.z=d['z'].astype(F); o.ao=cv2.bilateralFilter(cv2.copyMakeBorder(d['ao'].astype(F),6,6,6,6,cv2.BORDER_WRAP),7,.16,2.)[6:-6,6:-6].copy(); o.P=[np.zeros((N,N),F),np.zeros((N,N),F)]
        c=(np.roll(o.n[0],-1,1)-np.roll(o.n[0],1,1))+(np.roll(o.n[1],1,0)-np.roll(o.n[1],-1,0)); c=o.L.borroso(c,.007); o.canto=np.clip(c*2.2,0,1); o.rincon=np.clip(-c*2.2,0,1)     # cantos salientes y rincones de la geometria
        o.grande=o.ruido(0,1.7,5.,.3); o.medio=o.ruido(1,1.7,1.5,.03); o.fino=o.ruido(2,.6,.12)
    def ruido(o,k,*a,**b): return o.L.ruido(o.s+k,*a,**b)
    def ef(o,p,i): a=o.d[p][...,i]; return a.astype(F)/255 if a.any() else None
    def mul(o,m):
        m=1+m
        for c in o.C: c*=m
    def mezc(o,col,t):
        for c,q in zip(o.C,col): c+=(q-c)*t
    def rel(o,h,k,t=None):
        """suma un relieve de h*k metros, con peso t"""
        for p,q in zip(o.P,o.L.pend(h.astype(F),k)): p+=q if t is None else q*t
    def calle(o):
        """altura sobre la vereda dentro de cada fila (plantas bajas)"""
        N=o.N; return (((N-1-np.arange(N))%(N//4)+.5)*o.L.my).astype(F)[:,None]
    def zona(o,x0,x1,y0,y1):
        """indices (envueltos) de un rectangulo en metros y sus coordenadas 0..1: u hacia la derecha, v hacia arriba"""
        L=o.L; a,b=int(round(x0/L.mx)),int(round(x1/L.mx)); e,f=int(round(o.N-y1/L.my)),int(round(o.N-y0/L.my)); X,Y=np.arange(a,b),np.arange(e,f)
        return np.ix_(Y%o.N,X%o.N),(((X+.5)*L.mx-x0)/(x1-x0)).astype(F)[None],((L.h-(Y+.5)*L.my-y0)/(y1-y0)).astype(F)[:,None]

# ---------- materiales de pared ----------
def revoque(o):
    enl=o.ef('ef1',0)
    if enl is None: return None
    L,g=o.L,o.g; ch=g('champeado',.5); muro=(enl>.9).astype(F)
    l=np.hypot(o.n[0],o.n[1]); k=1-enl*(1-np.minimum(1,.55/np.maximum(l,.55))); o.n[0]*=k; o.n[1]*=k; o.n[2]=np.sqrt(np.maximum(1-(l*k)**2,.05)); del l,k      # los filos del enlucido no son cuchillas: sin rayas negras
    # el tono va en el color: nubes suaves, manos de pintura, grano
    o.mul(enl*(L.detalle('PaintedPlaster017/Color.jpg',4,8,.10)*.9+L.detalle('Plaster001/Color.jpg',4,4,.20)*.55+o.grande*.009+o.medio*.012+o.fino*(.007+.010*ch)))
    t=o.ruido(10,1.8,4.,.25); o.C[0]*=1+enl*t*.004; o.C[2]*=1-enl*t*.007
    pa=L.parches(o.s+11,g('manos',8),.7,3.0)*muro; o.mul(pa*g('mano',.04)); o.C[2]*=1-pa*.012; o.tin*=1-.03*np.maximum(pa,0)
    # relieve: ondas casi planas, marcas de llana y grano fino
    b=g('bulto',1.); o.rel(o.ruido(3,3.,1.8,.35),.00095*b,enl); o.rel(o.ruido(4,2.,.35,.07,1.,1.6),.00016*b,enl)
    for k in (0,1): o.P[k]+=enl*L.foto('PaintedPlaster017/NormalGL.jpg',4,8,k)*(.75-.35*ch)
    if ch>0:
        h=np.maximum(o.ruido(5,.3,.07,.016)-.15,0)**1.3; o.rel(h,.00042*ch,muro); o.mul(muro*(np.minimum(h,2.)-.45)*.022*ch)
    return enl
def fisuras(o,enl):
    g=o.g; r=np.random.default_rng(o.s+60); q=g('grieta',.35); cam=[]
    for x0,x1,y0,y1,zz in g('huecos',[]):
        if abs(zz)<.01 and x1-x0<4:
            for cx,cy,a in ((x0,y1,2.3),(x1,y1,.85),(x0,y0,-2.3),(x1,y0,-.85)):
                if r.random()<q*.45: cam.append((cx,cy,a+r.normal(0,.3),r.uniform(.35,1.1),r.uniform(.45,.95)))
    for _ in range(int(g('n_grietas',5)*(q>0))): cam.append((r.uniform(0,o.cfg['w']),r.uniform(0,o.cfg['h']),r.uniform(0,6.28),r.uniform(.5,1.7),r.uniform(.3,.75)))
    gr=o.L.grietas(o.s+61,cam)*(enl>.9); o.mul(-gr*.36-o.L.borroso(gr,.014)*.16); o.rel(-gr,.0008); o.ruina=o.L.borroso(gr,.10)
def desconchado(o,enl):
    """la pintura se levanta a trozos y deja ver el enlucido viejo (gris claro); solo donde 'hondo' lo pide aparece el adobe o el ladrillo"""
    g=o.g; dq=g('desconchado',0)
    if not dq: return
    w=enl>.9; v=o.ruido(40,2.4,1.1,.022)+.45*o.ruido(41,1.8,5.,1.)+o.ruina*2.5+o.rincon*.3
    if o.filas: v=v+.9*np.exp(-o.calle()/.45)
    q=v[::5,::5][w[::5,::5]]; u=float(np.quantile(q,1-.013*dq)); t=sm(u,u+.10,v)*enl*w; vieja=1+(o.medio*.03+o.fino*.03)
    for c,k in zip(o.C,(.745,.725,.690)): c+=(k*vieja-c)*t*.80
    o.tin*=1-.55*t; o.rel(o.L.borroso(-t,.005),.0011); o.mul(-o.L.borroso(t,.012)*(1-t)*.10); o.rug+=t*.04
    if g('hondo',0):
        v=o.L.borroso(v,.012)+o.ruido(42,1.6,.25,.012)*.22; q=v[::5,::5][w[::5,::5]]; u2=float(np.quantile(q,1-.0040*dq*g('hondo'))); t=sm(u2,u2+.12,v+o.fino*.025)*enl*w; b=g('fondo',[.61,.50,.41]); m=1+o.medio*.07+o.fino*.07
        for c,k in zip(o.C,b): c+=(k*m-c)*t
        o.tin*=1-.95*t; o.rel(o.L.borroso(-t,.007),.0036); o.rel(o.fino,.0005,t); o.rug+=t*.05; o.ao*=1-.16*np.clip(o.L.borroso(t,.02)-t*.3,0,1)
def ladrillo(o):
    lad=o.ef('ef1',2)
    if lad is None: return None
    if o.nn=='16':      # vanos tapiados de la medianera: ladrillo encalado a brochazos, que no salte a la vista al repetirse
        o.encala=lad*np.clip(.62+.16*o.ruido(75,1.4,.5,.02,2.5,1),.25,.92)
    L=o.L; q=dict(dict(cols=50,filas=128,mortero=[.60,.575,.54],var=.13,bloque=0),**o.g('ladrillo',{})); blo=q.get('bloque') or q['cols']<40; h,t,t2,d=L.aparejo(q['cols'],q['filas'],.013 if not blo else .016,o.s+5,1.5 if blo else 1.); v=q['var']
    pz=lad*h; gris=(o.C[0]+o.C[1]+o.C[2])/3
    if not blo:      # barro cocido: menos naranja, cada pieza con su coccion
        for c,k in zip(o.C,(1.06,1.17,1.22)): c+=((c*.60+gris*.40)*k-c)*lad
        o.mul(pz*(t*v+o.medio*.03+o.fino*.03)); o.mezc((.36,.225,.195),pz*sm(.62,1.,t2)*.40); o.mezc((.74,.58,.48),pz*sm(-.70,-1.,t2)*.45); o.C[2]*=1+pz*t*t2*.10; o.mul(-pz*sm(.018,.0,d)*.13); po=o.ruido(70,.4,.05,.014); o.mul(-pz*sm(1.6,2.6,po)*.22)
    else:            # bloque de cemento: poroso, unos mas claros que otros
        o.mul(pz*(t*.075+sm(.6,1.,t2)*.05-sm(-.75,-1.,t2)*.11+o.medio*.03+o.fino*.03)); o.C[2]*=1-pz*t2*.018; po=o.ruido(70,.3,.045,.014); o.mul(-pz*sm(1.7,2.8,po)*.24); o.rel(-sm(1.7,2.8,po),.0012,pz)
    reb=sm(.55,1.7,o.ruido(71,1.4,.5,.025))*sm(.030 if blo else .016,.0,d)*h; mo=np.clip(1-h+reb*(.85 if blo else .6),0,1); mm=1+o.medio*.045+o.fino*.045       # mortero, rebosado a trozos sobre la pieza
    for c,k in zip(o.C,q['mortero']): c+=(k*mm-c)*lad*mo*.88
    o.rel(np.minimum(h,1-reb*.35),.0026 if blo else .0030,lad); o.rel(o.fino,.00035,lad); o.mul(-lad*(1-h)*(1-reb)*.13); o.rug+=lad*(1-h)*.05
    if o.nn=='16': o.mezc((.80,.775,.735),o.encala*h+lad*(1-h)*.4); o.tin+=(.85-o.tin)*o.encala
    e=sm(.9,2.6,o.ruido(72,1.9,2.6,.05,1,1.7)+o.medio*.25)*lad; o.mezc((.80,.775,.73),e*(.10 if blo else .24))      # eflorescencia: velo de sales sin borde
    return lad
def hormigon(o):
    hor=o.ef('ef1',1)
    if hor is None: return None
    L=o.L; p=L.detalle('Concrete042A/Color.jpg',4,4,.35); q=L.detalle('Concrete034/Color.jpg',4,8,.25); po=sm(2.0,3.0,o.ruido(74,.5,.08,.014)); o.mul(hor*(p*1.15+q*.65+o.grande*.022+o.medio*.018+o.fino*.012-po*.20))
    for k in (0,1): o.P[k]+=hor*(L.foto('Concrete042A/NormalGL.jpg',4,4,k)*.55+L.foto('Concrete034/NormalGL.jpg',4,8,k)*.16)
    o.rel(-po,.0010,hor); o.mul(hor*(o.canto*.07-o.rincon*.10)); return hor
def madera(o):
    mad=o.ef('ef2',0)
    if mad is None: return None
    v=o.ruido(6,1.1,.30,None,1,26); f=sm(1.9,2.7,o.ruido(76,.7,.10,None,1,45)); o.mul(mad*(v*.055+o.medio*.045+o.fino*.012-f*.30)); o.rel(v,.00016,mad); o.rel(-f,.0008,mad)
    gris=(o.C[0]+o.C[1]+o.C[2])/3
    for c in o.C: c+=((c*.80+gris*.20)*1.20-c)*mad          # pintura y barniz quemados por el sol
    g=sm(1.0,2.3,o.canto*1.5+v*.45+o.medio*.45); des=[np.minimum(1,c*1.15+.13) for c in o.C]       # pintura o barniz comido en los cantos
    for c,k in zip(o.C,des): c+=(k-c)*mad*g*.55
    o.mul(-mad*o.rincon*.12); o.rug+=mad*g*.12; return mad
def metal(o):
    met=o.ef('ef2',1)
    if met is None: return None
    ox=o.g('oxido',.35); k=o.ruido(7,1.6,1.2,.014,1,1.5)+o.rincon*1.3+o.canto*.5+o.fino*.15; u=3.1-1.5*ox; t=met*sm(u,u+1.,k)
    pl=(met>.5)*met*(o.vid<.5); gris=(o.C[0]+o.C[1]+o.C[2])/3
    for c in o.C: c+=((c*.86+gris*.14)*1.22-c)*pl          # plancha pintada: el sol la aclara
    o.mezc((.165,.160,.155),((met>.15)&(met<.4)&(gris<.14)).astype(F)*.45)          # hierro negro: polvo encima, no un hueco
    o.mul(met*(o.medio*.020+o.fino*.010+o.canto*.10-o.rincon*.12)); m=1+o.fino*.10+o.medio*.10
    for c,q in zip(o.C,(.36,.225,.150)): c+=(q*m-c)*t*.75
    o.rug+=t*(.88-o.rug)*.8; o.rel(o.fino,.00025,t); return met
def lamas(o,met):
    """persiana enrollable: la junta de cada lama proyecta sombra nitida, el lomo brilla y el canto de arriba junta polvo"""
    if met is None: return
    r=np.random.default_rng(o.s+80); hilo=o.ruido(81,1.,None,.02,1,50); ab=o.ruido(82,2.6,1.2,.10)
    for x0,x1,y0,y1,n in o.g('lamas',[]):
        ix,u,v=o.zona(x0,x1,y0,y1); w=met[ix]*(o.vid[ix]<.5); f=v*n; k=np.clip(f.astype(int),0,n-1); f=f-k; e=.0068*n/(y1-y0)      # e = un pixel en fraccion de lama
        tono=(r.uniform(-1,1,n)*.035)[k]; m=tono-.50*sm(1.9*e,.4*e,f)-.42*sm(1-2.1*e,1-.5*e,f)-.16*sm(.24,.0,f)+.10*sm(.36,.52,f)*sm(.70,.58,f)+.05*sm(.62,.80,f)*sm(.97,.88,f)
        m=m+hilo[ix]*.035*(.4+.6*(1-v))-.12*np.exp(-v*(y1-y0)/.22)
        for c in o.C: c[ix]*=1+m*w
        pol=w*sm(.60,.75,f)*sm(.98,.86,f)*(.10+.08*np.clip(o.medio[ix],-1,2))
        for c,q in zip(o.C,(.52,.48,.42)): c[ix]+=(q-c[ix])*pol
        a,b=o.L.pend(ab,.0030); o.P[0][ix]+=a[ix]*w; o.P[1][ix]+=b[ix]*w; o.rug[ix]+=w*pol*.5
def piedra(o):
    pie=o.ef('ef2',2)
    if pie is None: return None
    L=o.L; p=L.detalle('Rock030/Color.jpg',4,4,.16); po=sm(1.3,2.4,o.ruido(78,.5,.09,.014)); o.mul(pie*(p*1.05+o.grande*.02+o.medio*.045+o.fino*.030-po*.16+o.canto*.12-o.rincon*.20)); t=o.ruido(79,1.6,1.6,.1); o.C[0]*=1+pie*t*.012; o.C[2]*=1-pie*t*.02
    o.rel(p,.0065,pie); o.rel(-po,.0016,pie); return pie
def vidrios(o):
    """cada pano refleja el cielo por arriba y la silueta borrosa de la acera de enfrente; las cortinas se siguen viendo"""
    if o.vid.max()<=0: return
    r=np.random.default_rng(o.s+50); on=o.ruido(51,2.6,2.4,.30)*.016; nub=o.ruido(52,2.,2.5,.12,1,1.6); fz=o.g('reflejo',1.); X=o.L.X()
    casas=np.cumsum(r.uniform(.5,1.7,60)); alto=r.uniform(-.16,.16,61); per=o.cfg['w']
    for lista,k0 in ((o.g('vidrios',[]),1.),(o.g('vitrinas',[]),.5)):
        for x0,x1,y0,y1 in lista:
            ix,u,v=o.zona(x0,x1,y0,y1)
            if min(ix[0].shape[0],ix[1].shape[1])<4: continue
            w=o.vid[ix]; hz=r.uniform(.36,.56); d=r.uniform(0,20); xx=(u*(x1-x0)+x0)*1.0+d; j=np.searchsorted(casas,xx[0]); hh=hz+cv2.GaussianBlur(alto[np.clip(j,0,60)][None].astype(F),(0,0),max(.3,.030/o.L.mx),borderType=cv2.BORDER_REPLICATE); bl=.055/(y1-y0)      # borde borroso: es un reflejo, no un recorte
            c=sm(-bl,bl,v-hh+on[ix]); cie=c*(.10+.20*np.clip((v-hh)/(1-hh+.01),0,1)+.035*nub[ix]); cie=np.clip(cie*k0*fz*r.uniform(.75,1.2),0,.6)*w; bajo=(1-c)*.10*k0*w
            for q,(kc,kb) in zip(o.C,((.66,.60),(.75,.57),(.83,.52))): q[ix]+=(kc-q[ix])*cie; q[ix]+=(kb*.55-q[ix])*bajo
            a,b=r.normal(0,.010,2); o.pv[0][ix]+=a+on[ix]*.25; o.pv[1][ix]+=b+on[ix]*.18
    o.mul(o.vid*o.rincon*-.15); sucio=sm(.6,2.4,o.ruido(53,1.6,.8,.02,1,2.5)); o.mezc((.60,.58,.54),o.vid*sucio*.05)

def capa(nn):
    t0=time.time(); o=Obra(nn); g=o.g; L=o.L
    if int(nn)>=22: import fachadas_techos; fachadas_techos.cubierta(o); guarda(o,t0); return
    enl,hor,lad=revoque(o),hormigon(o),ladrillo(o); mad,met,pie=madera(o),metal(o),piedra(o); hoj=o.ef('ef3',2)
    if hoj is not None: o.mul(hoj*(o.fino*.05+o.medio*.05))
    cero=np.zeros((1,1),F); V=lambda a: cero if a is None else a; par=np.clip(V(enl)+V(hor)+V(lad),0,1)*np.ones((o.N,o.N),F); o.ruina=cero
    if enl is not None: fisuras(o,enl); desconchado(o,enl)
    lamas(o,met)
    resto=np.clip(1-par-V(met)-V(mad)-V(pie)-V(hoj)-o.vid,0,1)*(.25+.75*sm(.15,.35,o.rug)); o.mul(resto*(o.medio*.017+o.fino*.013+o.grande*.018+o.canto*.06-o.rincon*.14))      # piezas lisas (rotulos, zocalos pintados, bajantes): algo de uso
    # agua, polvo y manchas: todo de borde suave
    if g('mancha',0): t=par*sm(.3,2.6,o.ruido(31,1.7,3.2,.08))*g('mancha'); o.mul(-t*.085); o.mezc((.50,.45,.38),t*.06)
    if g('chorreo',0): c=L.chorreo(o.z,o.s+20,g('largo',1.2),o.filas)*g('chorreo')*np.clip(V(enl)+V(lad)+V(hor)*.55+V(pie)*.6+V(met)*.4,0,1); o.mul(-c*.20); o.mezc((.36,.33,.28),c*.13); o.rug-=c*.03
    o.mul(-par*o.rincon*.12)
    if g('humedad',0):
        hu=g('humedad'); v=o.ruido(30,2.1,3.4,.05,1,3.2)+o.medio*.12; t=par*sm(.5,3.0,v)*hu; o.mul(-t*.19); o.mezc((.33,.32,.285),t*.14); mo=par*sm(1.0,3.2,o.ruido(32,1.2,None,.02,1,14)*.75+v)*hu; o.mezc((.24,.235,.21),mo*.32); o.tin*=1-.2*mo; o.rug-=t*.06      # agua que baja de la coronacion: velo oscuro con hilos
    if o.filas and g('zocalo',0):
        h=o.calle(); q=np.clip(par+V(pie)+V(met)*.7+V(mad)*.5+resto*.8,0,1); t=q*np.exp(-h/(.26+.07*np.clip(o.medio,-2,2)))*g('zocalo'); o.mul(-t*.24); o.mezc((.42,.375,.31),t*.24); go=sm(1.3,2.1,o.ruido(33,.3,.08,.014))*np.exp(-h/.20)*q; o.mezc((.36,.32,.27),go*.30*g('zocalo')); o.mul(-q*np.exp(-h/.035)*.30)
    for G in g('grafitis',[]): grafiti(o,G)
    for x0,x1,y0,y1 in g('cristales',[]):    # barandas de vidrio: velo claro sobre lo que hay detras
        ix,u,v=o.zona(x0,x1,y0,y1); gr=.20+.20*v+.06*(np.abs(u*3-v-.6)<.35)
        for c,q in zip(o.C,(.62,.74,.76)): c[ix]+=(q-c[ix])*gr
        o.rug[ix]=o.rug[ix]*.3+.05; o.tin[ix]*=.35; o.P[0][ix]*=.3; o.P[1][ix]*=.3
    o.pv=[np.zeros((o.N,o.N),F),np.zeros((o.N,o.N),F)]; vidrios(o); guarda(o,t0)
def guarda(o,t0):
    """oclusion, limite de pendiente y escritura del maestro y de la reserva"""
    os.makedirs(MAE,exist_ok=True); vid=np.clip(o.vid,0,1); A=np.clip(o.ao,0,1)**(o.g('ao',1.2)/2.2); A=1-(1-A)*(1-.45*vid)*(1-.30*np.clip(o.tin,0,1)); col=np.dstack([b8(c*A) for c in o.C]); o.C=None
    n0,n1,n2=o.n; pv=getattr(o,'pv',None); n0=n0+o.P[0]*(1-vid); n1=n1+o.P[1]*(1-vid)
    if pv: n0+=pv[0]*vid; n1+=pv[1]*vid
    l=np.hypot(n0,n1); n2=np.maximum(n2,np.maximum(.42,l*.50)); l=np.sqrt(n0*n0+n1*n1+n2*n2); nor=np.dstack([b8(a/l*.5+.5) for a in (n0,n1,n2)]); del n0,n1,n2,l
    mas=np.dstack([b8(np.minimum(np.clip(o.tin,0,1),1-vid)),b8(vid),b8(np.clip(o.rug,.03,1))]); R=os.path.join(MAE,f'f{o.nn}_')
    for x,a in (('color',col),('normal',nor),('mascara',mas)): cv2.imwrite(R+x+'.tmp.png',a[...,::-1],[cv2.IMWRITE_PNG_COMPRESSION,2]); os.replace(R+x+'.tmp.png',R+x+'.png')     # nunca queda un maestro a medio escribir
    reserva(o.nn,col,nor,mas); print(o.nn,f'{time.time()-t0:.0f}s',*(f"{x} {os.path.getsize(R+x+'.png')/1e6:.1f}MB" for x in ('color','normal','mascara')),*(f"{os.path.getsize(os.path.join(SAL,f'f{o.nn}_'+x))//1024}K" for x in ('color.jpg','normal.jpg','mascara.png')),flush=True)
def reserva(nn,col=None,nor=None,mas=None):
    if col is None: col,nor,mas=(cv2.imread(os.path.join(MAE,f'f{nn}_{x}.png'))[...,::-1] for x in ('color','normal','mascara'))
    c,n,m=reducir(col,nor,mas); R=os.path.join(SAL,f'f{nn}_'); os.makedirs(SAL,exist_ok=True); jpg(c,R+'color.jpg',490_000,2); jpg(n,R+'normal.jpg',490_000,0); Image.fromarray(m).save(R+'mascara.png',optimize=True)
def grafiti(o,G):
    """firma con contorno y pintura algo gastada; no se sale de su rectangulo"""
    x0,x1,y0,y1,txt,fte,col,bor,giro=G; N=o.N; W,H=o.cfg['w'],o.cfg['h']; e=3; w=int((x1-x0)/W*N); h=int((y1-y0)/H*N); im=Image.new('RGBA',(w*e,h*e)); dr=ImageDraw.Draw(im); t=h*e
    while True:
        f=ImageFont.truetype('C:/Windows/Fonts/'+fte,int(t)); bb=dr.textbbox((0,0),txt,font=f,stroke_width=int(t*.05))
        if (bb[2]-bb[0]<w*e*.92 and bb[3]-bb[1]<h*e*.86) or t<20: break
        t*=.93
    dr.text(((w*e-bb[0]-bb[2])/2,(h*e-bb[1]-bb[3])/2),txt,font=f,fill=tuple(int(255*c) for c in col)+(255,),stroke_width=int(t*.05) if bor else int(t*.012),stroke_fill=tuple(int(255*c) for c in (bor or col))+(255,))
    a=np.asarray(im.rotate(giro,Image.BICUBIC).resize((w,h),Image.LANCZOS),F)/255; px=int(x0/W*N); py=N-int(y1/H*N); q=(slice(py,py+h),slice(px,px+w)); al=a[...,3]*.90*np.clip(1+.07*o.medio[q]+.05*o.fino[q],0,1)*(1-.45*sm(1.2,2.4,o.ruido(90,1.2,.6,.014)[q])); lum=(o.C[0][q]+o.C[1][q]+o.C[2][q])/3
    for c,k in zip(o.C,range(3)): c[q]+=(a[...,k]*(.62+.45*lum)-c[q])*al
    o.tin[q]*=1-al*.85
if __name__=='__main__':
    solo='--reserva' in sys.argv
    for nn in [a for a in sys.argv[1:] if a[0]!='-']: reserva(nn) if solo else capa(nn)
