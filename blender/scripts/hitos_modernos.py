"""Casa de la Cultura, Asamblea, Palacio de Cristal, IQON y Estadio Atahualpa."""
from hitos_base import *
from hitos_goticos import ccw, base
from hitos_coloniales import mundo, lado, reparte, vrec
import random
HO=c("#b9b5ac"); HO2=c("#97938b"); HO3=c("#d3cfc5"); H_="hormigon"; MU="muro"; S="sillar"; W=c("#343b42")
def tono(a, k): return tuple(max(0,min(1,x*k)) for x in a)
def mez(a,b,t): return tuple(x+(y-x)*t for x,y in zip(a,b))
# ------------------------------------------------------------------ Casa de la Cultura
def casa_cultura(M, L, h):
    F=-1.0; zb=h["suelo_min"]-1.5-F; org=(0,0,F,109.7); hu=ccw(h["huellas"][0]); R=Matrix.Rotation(-radians(109.7),4,'Z'); N=64; Hh=15.5; rnd=random.Random(3)
    # ovalo suavizado sobre la huella real: radio medio por angulo
    P=[tuple((R@Vector((*p,0)))[:2]) for p in hu]
    def radio(t):
        d=(cos(t),sin(t)); m=0
        for i in range(len(P)):
            (ax,ay),(bx,by)=P[i-1],P[i]; ex,ey=bx-ax,by-ay; q=d[0]*ey-d[1]*ex
            if abs(q)>1e-9:
                s=(ax*ey-ay*ex)/q; u=(ax*d[1]-ay*d[0])/q
                if s>0 and -1e-6<=u<=1+1e-6: m=max(m,s)
        return m
    ov=lambda k,n:[((r:=k*(radio(2*pi*i/n)+radio(2*pi*(i+.3)/n)+radio(2*pi*(i-.3)/n))/3)*cos(2*pi*i/n),r*sin(2*pi*i/n)) for i in range(n)]
    O=ov(1,N); I=ov(.60,N); cielo=[c("#2c4250"),c("#4d6b7d"),c("#7d9db0"),c("#a9c3d1")]
    with L.en(*org):
        o,i=ov(1,24),ov(.6,24); L.moldura(o,[(-3,zb),(-3,3.2),(0,3.2)],H_,HO2); 
        for k in range(24):
            for a,b,q in ((3.2,8.5,1),(8.5,Hh-1.5,2)): p,r=o[k],o[(k+1)%24]; L.cara([(*p,a),(*r,a),(*r,b),(*p,b)],"vidrio",cielo[q])
        L.moldura(o,[(.4,Hh-1.5),(.4,Hh),(0,Hh)],H_,HO3); L.malla([(*p,Hh) for p in o]+[(*p,Hh) for p in i]+[(*p,1) for p in i],unir(*[[(k,(k+1)%24,24+(k+1)%24,24+k),(24+k,24+(k+1)%24,48+(k+1)%24,48+k)] for k in range(24)]),H_,HO); L.poligono(i,1,H_,HO2)
        L.torno(-28,0,[(22,Hh),(22,Hh+4),(12,Hh+8),(0,Hh+9.5)],10,H_,HO3,False)
    with M.en(*org):
        # basamento retranqueado, pilares y antepecho
        M.moldura(O,[(.3,zb),(.3,-.1),(-4.5,0)],H_,HO2); rec=desplaza(O,-4.5); M.moldura(rec,[(0,0),(0,3.6)],"luz_ventana",W)
        for k in range(N):
            p=desplaza(O,-1.0)[k] if False else (O[k][0]*.988,O[k][1]*.985); a=math.degrees(math.atan2(p[1],p[0])); r=hypot(*p)
            with M.en(giro=a): M.caja(r-1.0,r-.1,-.32,.32,-.1,3.7,H_,HO3,"bt"); M.caja(r-4.2,r-3.5,-.12,.12,0,3.6,"metal",c("#4a4d50"),"bta")
        M.moldura(O,[(-4.5,3.6),(.25,3.6),(.25,4.3),(0,4.3)],H_,HO3)
        # muro cortina de espejo: 3 plantas, panos con reflejo variable
        zs=[4.3,7.4,10.5,13.6]; NP=2
        for k in range(N):
            p,q=O[k],O[(k+1)%N]
            for j in range(3):
                for u in range(NP):
                    a=mez(p,q,u/NP); b=mez(p,q,(u+1)/NP); t=(j+.5)/3; col=tono(mez(mez(cielo[0],cielo[1],min(1,t*2)),cielo[3],max(0,t-.35)),rnd.uniform(.78,1.18)); M.cara([(*a,zs[j]),(*b,zs[j]),(*b,zs[j+1]),(*a,zs[j+1])],"vidrio",col)
            g=math.degrees(math.atan2(q[1]-p[1],q[0]-p[0])); l=math.dist(p,q)
            with M.en(*p,0,g):
                M.caja(-.16,.16,-.32,0,4.3,13.6,"metal",c("#6d7174"),"bta"); M.caja(l/2-.05,l/2+.05,-.1,0,4.3,13.6,"metal",c("#6d7174"),"bta")
                for z in zs[1:3]: M.caja(0,l,-.12,0,z-.09,z+.09,"metal",c("#6d7174"),"aid")
        M.moldura(O,[(0,13.6),(.75,13.7),(.75,15.1),(.55,Hh),(-.6,Hh),(-.6,Hh-.7)],H_,HO3)
        M.malla([(*p,Hh-.7) for p in desplaza(O,-.6)]+[(*p,Hh-.7) for p in I],[(k,(k+1)%N,N+(k+1)%N,N+k) for k in range(N)],H_,HO,False,None,M.grupo())
        # patio interior: el Agora con graderio
        n=9; pf=[]; 
        def K(k): return ov(k,N)
        ring=[I]+[None]*0; Zg=lambda i:12.5-1.35*i
        M.malla([(*p,Hh-.7) for p in I]+[(*p,Hh+.4) for p in I]+[(*p,Hh+.4) for p in ov(.585,N)]+[(*p,12.5) for p in ov(.585,N)],unir(*[[(a*N+k,a*N+(k+1)%N,(a+1)*N+(k+1)%N,(a+1)*N+k) for k in range(N)] for a in range(3)]),H_,HO3)
        for i in range(n):
            a,b=ov(.585-.034*i,N//2),ov(.585-.034*(i+1),N//2); m=N//2; z=Zg(i)
            M.malla([(*p,z) for p in a]+[(*p,z) for p in b]+[(*p,Zg(i+1) if i<n-1 else 1.0) for p in b],unir(*[[(k,(k+1)%m,m+(k+1)%m,m+k),(m+k,m+(k+1)%m,2*m+(k+1)%m,2*m+k)] for k in range(m)]),H_,HO if i%2 else HO2)
        M.poligono(ov(.585-.034*n,N//2),1.0,H_,c("#8f7f6c"))
        with M.en(26,0,1.0): M.caja(-4,6,-13,13,0,1.4,H_,HO3); M.caja(5,6,-13,13,1.4,9,H_,HO2); [M.tubo([(-4,y,8.6),(1,y,10.4),(6,y,9)],.22,5,"metal",c("#5c6063"),False) for y in (-12,-6,0,6,12)]; M.superficie([[(x,y,z) for y in (-13,13)] for x,z in ((-4.2,8.8),(1,10.6),(6,9.2))],"metal",c("#d8dadb"),suave=False,doble=.05)
        # teatro nacional: casco de hormigon que asoma en un extremo
        with M.en(-50,0,Hh-.8): M.torno(0,0,[(24,0),(24,3.2),(23,4.2)],36,H_,HO3,False,sx=.72); M.torno(0,0,[(23,4.2),(17,6.8),(9,8.4),(0,9.0)],36,"metal",c("#aab0b3"),True,sx=.72)
        for x,y in ((58,18),(62,-14),(-8,44),(12,-45)): M.cajac(x,y,Hh-.7,6,4,2.4,H_,HO2)
        # entrada principal hacia la avenida Patria con marquesina
        t=0; r=radio(0)
        with M.en(r-1.6,0,0,90): M.caja(-9,9,-6.5,.5,3.3,4.2,H_,HO3,""); [M.caja(x-.3,x+.3,-6,-5.4,-3,3.3,H_,HO2,"bt") for x in (-8,-3,3,8)]; M.caja(-10,10,-8,0,zb,-.05,H_,HO,"ba"); M.escalinata(-10,10,-11.5,-8,-2.6,-.05,8,H_,HO3,zb)
    return dict(frente=70,colision=[hu],vistas=[(38,22,1,None),(0,3,.9,None),(20,3,.35,(20,70,4)),(180,55,1,None)])
# ------------------------------------------------------------------ Asamblea
def asamblea(M, L, h):
    F=1.0; zb=h["suelo_min"]-1.5-F; org=(17.65,14.7,F,130.4); X=53.7; D=30; HT=25; PI=c("#c9c0ae"); PI2=c("#a89d8a"); g0=HT-7.6; rnd=random.Random(5)
    al=((-55.8,-42.4),(43.2,53.7)); sala=[(-15.3,46.6),(-22.2,55.3),(-23.7,72.3),(22.4,73),(22.8,57.7),(15.6,47.6)][::1]
    sala=ccw(sala)
    with L.en(*org):
        L.caja(-X+2,X-2,2.5,D-2,zb,5.5,S,PI2); L.caja(-X,X,0,D,5.5,HT,S,PI,""); L.plano(-26,26,g0,HT-1.6,-.5,S,PI2); L.moldura(sala,[(0,zb),(0,13)],S,PI); L.poligono(sala,13,H_,HO)
        for a,b in al: L.caja(a,b,D,42.7,zb,HT-4,S,PI)
        for k in range(4):
            z=6.6+3.0*k if k<3 else 0
            if k<3: L.plano(-X+1,X-1,z,z+1.8,-.06,"liso",W); L.cara([(X-1,D+.06,z),(-X+1,D+.06,z),(-X+1,D+.06,z+1.8),(X-1,D+.06,z+1.8)],"liso",W)
        for i in range(13): x=-X+1+i*(2*X-2)/12; L.caja(x-.4,x+.4,-.6,0,5.5,g0-.4,S,PI,"bta")
        for i in range(9): x=-24+6*i; L.cara([(x-2,-.6,g0+.6),(x+2,-.6,g0+.6),(x,-.6,HT-2)],S,PI)
        for s in (0,1):
            with L.en(0,D if s else 0,0,180 if s else 0): pass
    with M.en(*org):
        P=rect(-X+2,X-2,2.5,D-2); M.moldura(rect(-X,X,0,D),[(.25,zb),(.25,-.15),(0,0)],S,PI2); M.poligono(rect(-X,X,0,D),0,H_,HO)
        # planta baja retranqueada acristalada y pilotis
        for g,o,l in ((0,(-X+3,4),2*X-6),(90,(X-3,4),D-8),(180,(X-3,D-4),2*X-6),(270,(-X+3,D-4),D-8)):
            with M.en(*o,0,g):
                n=max(3,int(l/5)); M.muro(rect(0,l,0,5.5),[h_rect(x,.5,l/n-.9,4.2,prof=.3,col=W,mx=2,mz=1,gm=.1,cmon=c("#4a4d50"),mmon=S) for x in reparte(l,n)],0,S,PI2)
        M.poligono(rect(-X,X,0,D),5.5,H_,HO3,True)
        nx=17
        for i in range(nx):
            x=-X+1.2+i*(2*X-2.4)/(nx-1); [M.caja(x-.5,x+.5,y,y+1.1,0,5.5,S,PI,"bt") for y in (.4,D-1.5)]
        # cuerpo alto: ventanas corridas entre costillas verticales
        for g,o,l,front in ((0,(-X,0),2*X,1),(180,(X,D),2*X,0),(90,(X,0),D,0),(270,(-X,D),D,0)):
            with M.en(*o,0,g):
                n=int(l/3.36); zs=(6.5,9.9,13.3)+(() if front else (17.1,20.5)); hw=2.2
                M.muro(rect(0,l,5.5,HT),[h_rect(l/2,z,l-1.6,hw,prof=.45,col=c("#26313a"),jamba=PI2) for z in zs],0,S,PI)
                for i in range(n+1): x=.8+i*(l-1.6)/n; M.caja(x-.17,x+.17,-.42,.42,5.9,g0-.5 if front else HT-1.4,S,PI,"ba")
        M.caja(-X-.3,X+.3,-.75,D+.3,HT-.9,HT+.1,S,PI,""); M.caja(-X-.1,X+.1,-.7,0,g0-.6,g0-.1,S,PI,"a"); M.moldura(rect(-X,X,0,D),[(.3,HT+.1),(.3,HT+.7),(-.2,HT+.7),(-.2,HT+.15)],S,PI2); M.poligono(rect(-X,X,0,D),HT+.16,H_,HO2)
        # friso en relieve: volcanes, sol, heroes, caballos y escudo
        y=-.3; M.plano(-X+.5,X-.5,g0,HT-1,y,S,PI2); z=g0+.1; q=PI; q2=tono(PI,1.12)
        for x,a,b in ((-46,9,4.6),(-37,7,3.6),(-20,10,5.4),(18,9,4.7),(31,8,3.9),(44,10,5.2)): M.muro([(x-a,z),(x+a,z),(x+a*.18,z+b),(x+a*.05,z+b-.35),(x-a*.12,z+b+.1)],y=y-.14,mat=S,col=tono(PI2,1.12),canto=.14); M.muro([(x+a*.38,z+b*.72),(x+a*.18,z+b),(x+a*.05,z+b-.35),(x-a*.12,z+b+.1),(x-a*.34,z+b*.75),(x-a*.12,z+b*.62),(x+a*.1,z+b*.78)][::-1][::-1],y=y-.2,mat=S,col=q2,canto=.08)
        for k in range(16): t=2*pi*k/16; M.muro([(-2.4*0+1.75*cos(t-.13),g0+3.5+1.75*sin(t-.13)),((3.0 if k%2 else 2.6)*cos(t),g0+3.5+(3.0 if k%2 else 2.6)*sin(t)),(1.75*cos(t+.13),g0+3.5+1.75*sin(t+.13))],y=y-.3,mat=S,col=q2,canto=.3)
        M.torno(0,0,[(0,0)],3,S,q) if False else M.malla([(1.65*cos(2*pi*i/18),y-.3,g0+3.5+1.65*sin(2*pi*i/18)) for i in range(18)]+[(1.1*cos(2*pi*i/18),y-.62,g0+3.5+1.1*sin(2*pi*i/18)) for i in range(18)],[(i,(i+1)%18,18+(i+1)%18,18+i) for i in range(18)]+[tuple(range(18,36))],S,q2)
        from hitos_monumentos import centauro
        xs=[-51+2.35*i for i in range(44)]
        for i,x in enumerate(xs):
            if abs(x)<4: continue
            k=(i*7)%5
            if k in (0,3): 
                with M.en(x,y-.12,z,0,2.35,x>0): centauro(M,S,q)
            elif k!=2 or i%3: M.figura(x,y-.15,z,rnd.uniform(3.3,4.5),S,q if i%2 else q2,brazos=(rnd.choice((20,60,120,150)),rnd.choice((20,50,140))),n=6)
        # escalinata, banderas y sala de sesiones
        M.escalinata(-13,13,-6.5,.2,-2.6,0,10,H_,HO3,zb); [M.caja(*sorted((s*13,s*14)),-6.5,.2,zb,.6,S,PI2,"ba") for s in (-1,1)]
        from hitos_coloniales import bandera
        for i,x in enumerate((-20,20)): M.cajac(x,-5,zb,2,2,-zb+.3,S,PI2); M.torno(x,-5,[(.12,.3),(.06,13)],6,"liso",HO3); bandera(M,x+.05,-5,10.4,3.6,2.3) if i==0 else None
        for a,b in al:
            for g,o,l in ((90,(b,D),12.7),(180,(b,D+12.7),b-a),(270,(a,D+12.7),12.7)):
                with M.en(*o,0,g): M.muro(rect(0,l,zb,HT-4),[h_rect(l/2,zz,l-1.6,1.9,prof=.35,col=c("#26313a"),mx=3,gm=.25,cmon=PI) for zz in (1.4,5,8.6,12.2,15.8)],0,S,PI)
            M.poligono(rect(a,b,D,D+12.7),HT-4,H_,HO2)
        M.moldura(sala,[(0,zb),(0,12.4),(.5,12.4),(.5,13.4),(0,13.4)],S,PI); M.poligono(sala,13.2,H_,HO2)
        for i in range(len(sala)):
            p,r=sala[i],sala[(i+1)%6]; l=math.dist(p,r)
            with M.en(*p,0,math.degrees(math.atan2(r[1]-p[1],r[0]-p[0]))): [M.caja(x-.25,x+.25,-.5,0,zb,12.4,S,PI2,"bta") for x in reparte(l,max(2,int(l/2.6)))]; M.plano(.8,l-.8,8.6,11.2,-.06,"luz_ventana",W)
        M.torno(0,60,[(15,13.3),(15,14.6),(9,16.6),(0,17.4)],20,"metal",c("#8f9ba0"),False); M.caja(-6,6,D-.5,48.2,zb,8,S,PI2)
    return dict(frente=40.4,colision=[ccw(p) for p in h["huellas"]]+[mundo(org,rect(-14,14,-5,0))],vistas=[(32,16,1,None),(0,4,.45,mundo(org,[(-8,0)])[0]+(13,)),(200,38,1,None)])
# ------------------------------------------------------------------ Palacio de Cristal
def palacio_cristal(M, L, h):
    F=.9; zb=h["suelo_min"]-1.5-F; org=(3.8,3.0,F,44.8); HI=c("#e9ebe8"); HI2=c("#4e6b62"); VI=c("#8fb3bd"); VI2=c("#b7d2d8"); a=3.6; oc=[(9.6*cos(radians(22.5+45*k)),9.6*sin(radians(22.5+45*k))) for k in range(8)]; ap=9.6*cos(pi/8); brazos=((-30.3,-ap),(ap,20.7))
    with L.en(*org):
        for x0,x1 in brazos: L.caja(x0,x1,-a,a,zb,.4,S,HO); L.caja(x0,x1,-a,a,.4,5.6,"vidrio",VI); 
        for x0,x1 in brazos:
            with L.en(x1,0,0,90): L.dos_aguas(-a,a,0,x1-x0,5.6,2.6,"vidrio",VI2,.3,.2,VI,"vidrio")
        L.moldura(oc,[(0,zb),(0,.4)],S,HO); L.moldura(oc,[(0,.4),(0,8.4)],"vidrio",VI); L.torno(0,0,[(10,8.4),(4.2,12.2),(4.2,13.8),(4.6,13.8),(0,16.4)],8,"vidrio",VI2,False); L.torno(0,0,[(10,8.2),(10,8.6)],8,"metal",HI,False)
        for x0,x1 in brazos:
            for s in (0,180):
                with L.en(giro=s):
                    u,v=(x0,x1) if s==0 else (-x1,-x0)
                    for i in range(7): x=u+(v-u)*i/6; L.caja(x-.12,x+.12,-a-.1,-a,.4,5.6,"metal",HI,"bta")
    with M.en(*org):
        def pano(l, z0, z1, n, travesanos=(.32,.62), cab=True):
            """Pano de vidrio con montantes de hierro (marco local x 0..l, y=0)."""
            M.plano(0,l,z0,z1,.08,"vidrio",VI)
            for i in range(n+1): x=l*i/n; M.caja(x-.07,x+.07,-.1,.08,z0,z1,"metal",HI,"bta")
            for t in travesanos: M.caja(0,l,-.04,.08,z0+(z1-z0)*t-.04,z0+(z1-z0)*t+.04,"metal",HI,"aid")
            M.plano(0,l,z0-.0,z0+.95,.0,"metal",HI2)
            if cab:
                for i in range(n):   # arquillos de hierro bajo el alero
                    x0,x1=l*i/n,l*(i+1)/n; m=(x0+x1)/2; r=(x1-x0)/2-.05; M.marco([(m+r*cos(pi*k/6),z1-r-.12+r*sin(pi*k/6)) for k in range(7)],.09,.02,.08,"metal",HI,False,True)
            M.caja(0,l,-.16,.1,z1-.14,z1+.12,"metal",HI,"a")
        pl=ccw(h["huellas"][0]);
        for x0,x1 in brazos:
            M.caja(x0,x1,-a-.15,a+.15,zb,0,S,HO,"b"); l=x1-x0; n=round(l/1.75)
            with M.en(x0,-a): pano(l,0,5.6,n)
            with M.en(x1,a,0,180): pano(l,0,5.6,n)
            with M.en(x1,0,0,90): M.dos_aguas(-a,a,-.0,l,5.7,2.7,"vidrio",VI2,.45,.12)
            k=2.7/a
            for i in range(n//2+1):
                x=x0+l*i/(n//2)
                for s in (-1,1): p=[(x-.07,s*(a+.45),5.7-.45*k+.04),(x+.07,s*(a+.45),5.7-.45*k+.04),(x+.07,0,8.45),(x-.07,0,8.45)]; M.cara(p if s<0 else p[::-1],"metal",HI)
            M.caja(x0-.1,x1+.1,-.15,.15,8.35,8.62,"metal",HI)
            for i in range(int(l/1.1)): M.torno(x0+.5+1.1*i,0,[(.1,8.6),(0,9.0)],4,"metal",HI,False)
            if x0<0: o,g=(x0,a),270
            else: o,g=(x1,-a),90
            with M.en(*o,0,g):
                pano(2*a,0,5.6,4,(.62,),False); M.muro([(0,5.6),(2*a,5.6),(a,8.35)],y=.02,mat="vidrio",col=VI2)
                for i in range(1,8): t=pi*i/8; M.muro([(a+.5*cos(t-.05),5.75+.5*sin(t-.05)),(a+2.3*cos(t-.02),5.75+min(2.3*sin(t-.02),2.55*(1-abs(2.3*cos(t))/a))),(a+2.3*cos(t+.02),5.75+min(2.3*sin(t+.02),2.55*(1-abs(2.3*cos(t))/a))),(a+.5*cos(t+.05),5.75+.5*sin(t+.05))],y=-.06,mat="metal",col=HI)
                for l_ in ([(-.35,5.35),(.0,5.35),(a,8.15),(a,8.6)],[(a,8.6),(a,8.15),(2*a,5.35),(2*a+.35,5.35)]): M.muro(l_,y=-.2,mat="metal",col=HI,canto=.3)
                M.caja(a-1.1,a+1.1,-.12,0,0,3.2,"metal",HI2,"ba"); M.torno(a,-.05,[(.06,8.5),(.12,8.9),(0,9.9)],6,"metal",HI); M.escalinata(a-2,a+2,-1.5,0,-.8,0,4,S,HO,zb)
        # crucero octogonal con doble cubierta y linterna
        M.moldura(oc,[(.2,zb),(.2,0),(0,0)],S,HO); M.poligono(oc,0,"liso",HO2); l=2*9.6*sin(pi/8)
        for k in range(8):
            g=45*k; 
            with M.en(giro=g+90):
                with M.en(-l/2,-ap):
                    if k in (0,4): pano(l,5.6,8.6,4,(.5,))
                    else: pano(l,0,8.6,4,(.3,.6)); 
                    M.torno(0,0,[(.2,0),(.14,.4),(.13,7.8),(.24,8.3),(.26,8.6)],8,"metal",HI); M.marco([(l/2+1.35*cos(pi*q/10),6.2+1.35*sin(pi*q/10)) for q in range(11)],.12,0,.1,"metal",HI,False,True)
        M.torno(0,0,[(10.3,8.5),(4.4,12.3)],8,"vidrio",VI2,False); M.torno(0,0,[(10.3,8.35),(10.4,8.5),(10.2,8.65)],8,"metal",HI,False)
        for k in range(24):
            t=radians(22.5+15*k); f=1 if k%3==0 else cos(pi/8)/cos(radians((15*k)%45-22.5)); w=.11 if k%3==0 else .06
            with M.en(giro=22.5+15*k): M.caja(0,.01,0,.01,8,8.01,"metal",HI) if False else M.cara([(10.3*f,-w,8.56),(10.3*f,w,8.56),(4.4*f,w,12.36),(4.4*f,-w,12.36)],"metal",HI)
        p2=[(4.4*cos(radians(22.5+45*k)),4.4*sin(radians(22.5+45*k))) for k in range(8)]; l2=2*4.4*sin(pi/8)
        for k in range(8):
            with M.en(giro=45*k+90):
                with M.en(-l2/2,-4.4*cos(pi/8)): M.plano(0,l2,12.2,13.9,.0,"vidrio",VI); [M.caja(x-.05,x+.05,-.08,0,12.2,13.9,"metal",HI,"bta") for x in (0,l2/3,2*l2/3)]; M.caja(-.1,l2+.1,-.2,0,13.8,14.05,"metal",HI,"a")
        M.torno(0,0,[(4.8,13.95),(2.2,15.5),(.5,16.3)],8,"vidrio",VI2,False); [M.cara([(4.8,-.07,14.02),(4.8,.07,14.02),(.5,.05,16.36),(.5,-.05,16.36)],"metal",HI) for k in range(8) for _ in [0]] if False else None
        for k in range(8):
            with M.en(giro=22.5+45*k): M.cara([(4.8,-.08,14.0),(4.8,.08,14.0),(2.2,.07,15.55),(2.2,-.07,15.55)],"metal",HI); M.cara([(2.2,-.07,15.55),(2.2,.07,15.55),(.5,.05,16.35),(.5,-.05,16.35)],"metal",HI)
        M.torno(0,0,[(.55,16.25),(.6,16.5),(.2,16.7),(.25,17.1),(0,18.6)],8,"metal",HI)
    return dict(frente=134.8,colision=[mundo(org,l) for l in ([(x0,-a),(x1,-a),(x1,a),(x0,a)] for x0,x1 in brazos)]+[mundo(org,oc)],vistas=[(32,16,1,None),(0,4,.9,None),(70,14,.8,None)])
# ------------------------------------------------------------------ IQON
def iqon(M, L, h):
    """Torre de 133 m: cajas de hormigon escalonadas que giran por pisos, con jardineras y arboles."""
    F=.3; zb=h["suelo_min"]-1.5-F; org=(0,0,F,169.3); R=Matrix.Rotation(-radians(169.3),4,'Z'); hu=ccw(h["huellas"][0]); P=[tuple((R@Vector((*p,0)))[:2]) for p in hu]; rnd=random.Random(11)
    # planta de la torre: rectangulo con la esquina a la Carolina curvada
    HOB=c("#cfcac0"); HOS=c("#a9a49a"); V1=c("#33454f"); V2=c("#587280"); T0,T1=1.5,31.5; Y0,Y1=-11.0,13.5; n=33; dz=3.72; z0=5.2
    def planta(s): 
        r=13; q=[(T1-s*0,Y0),(T1,Y1)]; cx,cy=T0+r,Y1-r
        return [(T0,Y0),(T1,Y0),(T1,Y1)]+[(cx+r*cos(radians(90+90*i/5)),cy+r*sin(radians(90+90*i/5))) for i in range(6)]
    B=planta(0); B=limpia(B); xs=[p[0] for p in P]
    with L.en(*org):
        L.moldura(P,[(0,zb),(0,9.5)],H_,HOB); L.poligono(P,9.5,H_,HOS); b=[(T0,Y0),(T1,Y0),(T1,Y1),(T0+13,Y1),(T0+3.8,Y1-3.8),(T0,Y1-13)]
        for k in range(16): z=z0+k*7.6; o=.6 if k%2 else -.3; L.moldura(desplaza(b,o),[(0,z),(0,z+6.8),(-.9,6.8+z),(-.9,z+7.6)],H_,HOB if k%2 else HOS); 
        L.poligono(b,z0+121.6,H_,HOS); m=len(b)
        for k in range(16):
            z=z0+k*7.6; o=.72 if k%2 else -.18; q=desplaza(b,o)
            for i in range(m): p,r=q[i],q[(i+1)%m]; a_,b_=(mez(p,r,.1),mez(p,r,.9)); L.cara([(*a_,z+1.2),(*b_,z+1.2),(*b_,z+5.8),(*a_,z+5.8)],"liso",V1 if (k+i)%2 else V2)
    with M.en(*org):
        # basamento comercial con porticos y terraza
        M.moldura(P,[(.2,zb),(.2,.0),(0,.1)],H_,HOS)
        for i in range(len(P)):
            p,r=P[i],P[(i+1)%len(P)]; l=math.dist(p,r)
            with M.en(*p,0,math.degrees(math.atan2(r[1]-p[1],r[0]-p[0]))): k=max(1,int(l/4.6)); M.muro(rect(0,l,0,9.4),[h_rect(x,.4,l/k-.9,4.0,prof=1.3,col=V1,mx=2,gm=.1,cmon=HOS,mmon=H_) for x in reparte(l,k)]+[h_rect(x,5.3,l/k-.7,3.1,prof=1.0,col=V1,mx=1,gm=.1,cmon=HOS,mmon=H_) for x in reparte(l,k)],0,H_,HOB)
        M.poligono(P,9.4,H_,HOS); M.moldura(P,[(0,9.4),(.15,9.4),(.15,10.2),(-.3,10.2),(-.3,9.4)],H_,HOB)
        M.moldura(desplaza(B,-2.6),[(0,9.4),(0,z0+n*dz)],"luz_ventana",V1); M.poligono(desplaza(B,-.4),z0+n*dz-.2,H_,HOS)
        # cajas por modulo: cada una gira un poco respecto a la fachada, alternando por pisos
        per=[]; 
        for i in range(len(B)): p,r=B[i],B[(i+1)%len(B)]; per.append((p,r,math.dist(p,r)))
        tot=sum(t for *_,t in per); nm=16; w=tot/nm
        def punto(s):
            s%=tot
            for p,r,l in per:
                if s<=l: return mez(p,r,s/l),math.degrees(math.atan2(r[1]-p[1],r[0]-p[0]))
                s-=l
            return per[0][0],0
        for k in range(1,n):
            z=z0+k*dz
            if z<9.3: continue
            fase=(k//2)%2; par=k%2; gg=9*sin(k*.42)
            for j in range(nm):
                (x,y),g=punto((j+.5+.5*fase)*w); vuelo=(1.15 if (j+k//2)%2 else .15)+.5*sin(k*.3+j); giro=g+gg*(1 if (j+fase)%2 else -1); a=w*.47; hh=dz-.02; t=.28
                with M.en(x,y,z,giro):
                    with M.en(0,-vuelo):
                        d=2.6+vuelo; col=HOB if (j+k)%3 else tono(HOB,.9); Q=[(-a,0),(a,0),(a,hh),(-a,hh)]; I=[(-a+t,t),(a-t,t),(a-t,hh-t),(-a+t,hh-t)]
                        M.malla([(u,0,v) for u,v in Q]+[(u,0,v) for u,v in I]+[(u,1.5,v) for u,v in I]+[(u,d,v) for u,v in Q],[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,9,8),(5,6,10,9),(6,7,11,10),(7,4,8,11),(8,9,10,11)][:8]+[(0,12,13,1),(1,13,14,2),(3,2,14,15),(0,3,15,12)],H_,col)
                        M.plano(-a+t,a-t,t,hh-t,1.5,"luz_ventana",V1 if (j*3+k)%4 else V2); M.caja(-.05,.05,1.42,1.5,t,hh-t,"liso",HOS,"bta")
                        q=(j*5+k*3)%7
                        if q<2: M.caja(-a+t,a-t,.06,.55,t,t+.5,H_,HOS,"ba"); M.torno(-a*.35 if q else a*.3,.55,[(0,t+.45),(1.0,t+1.1),(.8,t+2.0),(0,t+2.7)],5,"liso",c("#4b6b35") if k%2 else c("#5d7a3c"),False)
                        elif q<5: M.plano(-a+t,a-t,t,t+.95,.12,"vidrio",V2)
        # remate: terraza jardin
        def dentro(x,y):
            q=desplaza(P,-2); d=False
            for i in range(len(q)):
                (xa,ya),(xb,yb)=q[i],q[i-1]
                if (ya>y)!=(yb>y) and x<(xb-xa)*(y-ya)/(yb-ya)+xa: d=not d
            return d and x<0
        zt=z0+n*dz-.2; M.moldura(desplaza(B,-.4),[(0,zt-.6),(0,zt+1.0),(-.3,zt+1.0),(-.3,zt)],H_,HOB)
        M.caja(12,24,-6,5,zt,133-F-1.0,H_,HOB); M.caja(11.4,24.6,-6.6,5.6,133-F-1.0,133-F,H_,HOS,"")
        for i in range(34):
            if i<12: x,y,z=rnd.uniform(5,30),rnd.choice((rnd.uniform(-9.5,-7.6),rnd.uniform(7,9.5))),zt
            else: x,y,z=rnd.uniform(-33,-2),rnd.uniform(-10,12),9.4
            if z<10 and not dentro(x,y): continue
            s=rnd.uniform(1.0,1.6); M.torno(x,y,[(.09*s,z),(.07*s,z+1.4*s)],4,"liso",c("#5a4632"),False); M.torno(x,y,[(0,z+1.0*s),(1.1*s,z+1.7*s),(1.0*s,z+2.6*s),(0,z+3.5*s)],6,"liso",c("#4f7038"),False)
    return dict(frente=235,colision=[hu],vistas=[(20,10,1,None),(-60,8,1,None),(20,4,.22,(-14,2,30)),(150,20,1,None)])
# ------------------------------------------------------------------ Estadio
def estadio(M, L, h):
    """Ovalo con graderio unico. El campo queda en z local ZC: el juego debe rebajar el relieve dentro de la huella."""
    ZC=4.6; org=(0,0,0,78.3); zb=h["suelo_min"]-1.5; N=48; top=ZC+16.5; AM=c("#e3bd3a"); AZ=c("#2b5c9c"); RO=c("#b7352f"); GR=c("#a7a49c"); PIS=c("#a4523c")
    def el(a,b,n=N,e=2.35):
        r=[]
        for i in range(n): t=2*pi*i/n; r.append((a*math.copysign(abs(cos(t))**(2/e),cos(t)),b*math.copysign(abs(sin(t))**(2/e),sin(t))))
        return r
    gate=[6]   # hueco de acceso a nivel (terreno ~ +4,5) hacia x=+,y=+
    def anillo(A,z0,B,z1,mat,cols,n=N,m=None):
        for k in range(n):
            if m and k in gate: continue
            q=(k+1)%n; A_=M_ if False else None; T.cara([(*A[k],z0),(*A[q],z0),(*B[q],z1),(*B[k],z1)],mat,cols(k) if callable(cols) else cols)
    T=L
    with L.en(*org):
        n=24; I,O=el(91,53,n),el(119,92,n); gate=[3]; f=lambda k:(AM,AZ,RO)[(k*3//n)%3] if False else mez(GR,(AM,AM,AZ,AZ,RO,GR)[(k//2)%6],.6)
        anillo(I,ZC,I,ZC+1.6,H_,HO2,n,1); 
        for k in range(n):
            if k in gate: continue
            q=(k+1)%n; L.cara([(*I[q],ZC+1.6),(*I[k],ZC+1.6),(*O[k],top),(*O[q],top)],H_,f(k)); L.cara([(*O[k],zb),(*O[q],zb),(*O[q],top+1),(*O[k],top+1)],H_,HO3 if k%2 else HO); L.cara([(*O[q],top),(*O[k],top),(*O[k],top+1),(*O[q],top+1)],H_,HO)
        L.poligono(I,ZC,MU,PIS); L.poligono(rect(-54,54,-35,35),ZC+.05,"cesped",(1,1,1))
        for x,y in ((-84,-88),(84,-88),(-84,88),(96,80)): L.cajac(x,y,zb+2,1.6,1.6,54-zb-2,"metal",HO3); L.cajac(x*.985,y*.98,48,9,1.2,7,"luz_foco",c("#f3f0e2"),"")
        L.cara([(-50,-90,top+9),(50,-90,top+9),(46,-60,top+11.5),(-46,-60,top+11.5)],"metal",HO3); L.cara([(-46,-60,top+11),(46,-60,top+11),(50,-90,top+8.5),(-50,-90,top+8.5)],"metal",HO2)
    T=M; gate=[6]
    with M.en(*org):
        # campo: franjas de cesped, lineas y pista atletica
        I=el(91,53); M.poligono(el(119,92),ZC-.12,H_,HO2); 
        for i in range(12): M.poligono(rect(-54+9*i,-45+9*i,-35.5,35.5),ZC+.03,"cesped",(1,1,.95) if i%2 else (.72,.78,.72))
        def recta(p,q,w=.14):
            d=Vector((q[0]-p[0],q[1]-p[1],0)).normalized(); u=(-d.y*w/2,d.x*w/2); z=ZC+.05; M.cara([(p[0]-u[0],p[1]-u[1],z),(q[0]-u[0],q[1]-u[1],z),(q[0]+u[0],q[1]+u[1],z),(p[0]+u[0],p[1]+u[1],z)],MU,HO3)
        X,Y=52.5,34; B=c("#f4f4f0")
        for a,b in (((-X,-Y),(X,-Y)),((X,-Y),(X,Y)),((X,Y),(-X,Y)),((-X,Y),(-X,-Y)),((0,-Y),(0,Y))): recta(a,b,.2)
        for s in (-1,1):
            for d,w in ((16.5,20.15),(5.5,9.15)): [recta((s*a,b),(s*e,f_),.18) for a,b,e,f_ in ((X,-w,X-d,-w),(X-d,-w,X-d,w),(X-d,w,X,w))]
            for y in (-3.66,3.66): M.cajac(s*X,y,ZC,.12,.12,2.44,"metal",B)
            M.cajac(s*X,0,ZC+2.44,.12,7.44,.12,"metal",B,""); M.superficie([[(s*X,-3.6,ZC+2.44),(s*X,3.6,ZC+2.44)],[(s*(X+1.8),-3.6,ZC),(s*(X+1.8),3.6,ZC)]],"metal",c("#d9dcd8"),suave=False,doble=.02) if False else None
        for r in (9.15,): 
            pt=[(r*cos(2*pi*i/28),r*sin(2*pi*i/28)) for i in range(28)]; [recta(pt[i],pt[(i+1)%28],.18) for i in range(28)]
        def pista(k): # contorno de la pista: rectas y semicirculos
            r=36.8+k; return [(43+r*cos(radians(-90+180*i/14)),r*sin(radians(-90+180*i/14))) for i in range(15)]+[(-43+r*cos(radians(90+180*i/14)),r*sin(radians(90+180*i/14))) for i in range(15)]
        a,b=pista(0),pista(9.6); m=len(a); M.malla([(*p,ZC+.02) for p in b]+[(*p,ZC+.02) for p in a],[(i,(i+1)%m,m+(i+1)%m,m+i) for i in range(m)],MU,PIS,False,None,M.grupo())
        for q in (0,2.44,4.88,7.32,9.6): a,b=pista(q),pista(q+.1); M.malla([(*p,ZC+.04) for p in b]+[(*p,ZC+.04) for p in a],[(i,(i+1)%m,m+(i+1)%m,m+i) for i in range(m)],MU,B,False,None,M.grupo())
        # graderio escalonado con sectores de color y escaleras
        ng=13; E=lambda t:el(91+28*t,53+37*t); sec=lambda k:(AM,AM,AZ,AZ,AZ,GR,GR,AM,AM,AM,RO,RO,RO,RO,AM,AM,AM,GR,GR,AZ,AZ,AZ,AM,AM)[k//2]; T=M
        anillo(E(0),ZC-.1,E(0),ZC+1.8,H_,HO2,m=1) if False else None
        for k in range(N):
            q=(k+1)%N
            if k in gate: continue
            p0=[E(i/ng)[k] for i in range(ng+1)]; p1=[E(i/ng)[q] for i in range(ng+1)]; col=sec(k); zz=[ZC+1.8+(top-ZC-1.8)*i/(ng-1) for i in range(ng)]
            M.cara([(*p1[0],ZC-.1),(*p0[0],ZC-.1),(*p0[0],zz[0]),(*p1[0],zz[0])],H_,HO3)
            for i in range(ng):
                cc=mez(col,GR,.15+.5*((i*7+k*3)%5)/8) if 0<i<ng-1 and i!=6 else GR; e=.10
                a0,a1,b0,b1=p0[i],p1[i],p0[i+1],p1[i+1]; z=zz[i]; u0,u1=mez(a0,a1,e),mez(b0,b1,e); M.cara([(*a1,z),(*u0,z),(*u1,z),(*b1,z)],H_,cc); M.cara([(*u0,z),(*a0,z),(*b0,z),(*u1,z)],H_,HO3)
                if i<ng-1: M.cara([(*b1,z),(*b0,z),(*b0,zz[i+1]),(*b1,zz[i+1])],H_,tono(cc,.72))
            # fachada exterior: costilla, muro, vanos y antepecho
            o0,o1=p0[ng],p1[ng]; M.cara([(*o0,zb),(*o1,zb),(*o1,top+1.2),(*o0,top+1.2)],H_,HO); M.cara([(*o1,top),(*o0,top),(*o0,top+1.2),(*o1,top+1.2)],H_,HO); l=math.dist(o0,o1)
            i0,i1=mez(o0,o1,0),mez(o0,o1,1); ang=math.degrees(math.atan2(o1[1]-o0[1],o1[0]-o0[0]))
            with M.en(*o0,0,ang):
                M.caja(-.5,.5,-1.6,0,zb,top-4,H_,HO3,"bta"); M.cara([(-.5,-1.6,top-4),(.5,-1.6,top-4),(.5,0,top+1),(-.5,0,top+1)],H_,HO3); M.malla([(-.5,0,top-4),(-.5,-1.6,top-4),(-.5,0,top+1),(.5,0,top-4),(.5,-1.6,top-4),(.5,0,top+1)],[(0,1,2),(4,3,5)],H_,HO2)
                for z in (top-3.6,top-8.4,top-13.2): M.plano(1.2,l-1.2,z,z+2.6,-.05,"luz_ventana",W); M.caja(0,l,-.35,0,z-.6,z-.25,H_,HO3,"aid")
                M.caja(-.2,l+.2,-.3,0,top+.9,top+1.25,H_,HO3,"aid")
        # jambas del acceso
        for k,s in ((gate[0],1),(gate[0]+1,-1)):
            p=[E(i/ng)[k] for i in range(ng+1)]; f=[(*p[0],ZC-.2),(*p[ng],zb),(*p[ng],top+1.2),(*p[ng-1],top),(*p[0],ZC+1.8)]; M.cara(f[::s],H_,HO2)
        # cubierta de la tribuna oeste con cerchas
        yc=-1; nT=12
        for i in range(nT+1):
            x=-54+9*i; y1=-86+abs(x)*.05*0; M.tubo([(x,-91,top-1),(x,-92,top+8.8),(x,-58,top+12.2)],[.38,.34,.14],6,"metal",HO3,False); M.tubo([(x,-91.5,top+3),(x,-74,top+10.2)],.14,5,"metal",HO3,False)
        G=[[(x,-94,top+8.8),(x,-76,top+11),(x,-57,top+12.6)] for x in [-56+7*i for i in range(17)]]; M.superficie([[r[j] for r in G] for j in range(3)],"metal",c("#d5d8d9"),suave=False,doble=.35); M.caja(-56,56,-57.2,-56.9,top+12.0,top+12.8,"metal",HO3,"b")
        M.caja(-20,20,-79,-74,top-3.4,top+1.4,H_,HO3); M.plano(-19,19,0,0,0,H_,HO3) if False else None
        with M.en(20,-74,0,180): M.plano(1,39,top-1.6,top+.8,-.05,"luz_ventana",W)
        # torres de luz y marcador
        for x,y in ((-84,-90),(84,-90),(-84,90),(98,84)):
            g=math.degrees(math.atan2(-y,-x))+90
            with M.en(x,y,0,g):
                zt=54
                for sx in (-1,1):
                    for sy in (-1,1): M.tubo([(sx*1.9,sy*1.9,zb+2),(sx*.8,sy*.8,zt)],[.24,.16],5,"metal",HO3,False,False)
                nz=9
                for j in range(nz):
                    z0=zb+2+(zt-zb-2)*j/nz; z1=zb+2+(zt-zb-2)*(j+1)/nz; r0=1.9-1.1*j/nz; r1=1.9-1.1*(j+1)/nz
                    for f in range(4):
                        with M.en(giro=90*f): u=(-r0,-r0,z0) if j%2 else (r0,-r0,z0); v=(r1,-r1,z1) if j%2 else (-r1,-r1,z1); M.tubo([u,v],.09,3,"metal",HO3,False,False)
                M.caja(-5.4,5.4,-.5,.3,zt-6.5,zt+1.5,"metal",c("#7d8286"),"")
                for r in range(4):
                    for q in range(6): M.cajac(-4.4+1.76*q,-.62,zt-6.1+1.95*r,1.35,.3,1.35,"luz_foco",c("#f6f3e6"),"ba")
        with M.en(-101,8,0,270): M.caja(-10,10,-1.5,0,top+1,top+10,"metal",c("#33373a"),""); M.plano(-9.3,9.3,top+1.8,top+9.2,-1.55,"metal",c("#15181a")); [M.caja(x-.3,x+.3,-.9,-.3,top-6,top+1,"metal",HO3) for x in (-7,7)]
    # colision: anillo en tramos, con el acceso libre
    A,B=E(0),E(1.02); col=[mundo(org,[A[k],B[k],B[(k+2)%N] if k+1!=gate[0] else B[k+1],A[(k+2)%N] if k+1!=gate[0] else A[k+1]]) for k in range(0,N,2) if k not in gate]+[mundo(org,[A[7],B[7],B[8],A[8]])]
    return dict(frente=78.3+51,rayos=8,rebaje=ZC-.4,colision=[ccw(p) for p in col],vistas=[(30,32,1,None),(-150,24,1,None),(0,6,.4,(0,0,10))])
FUN={"casa_cultura":casa_cultura,"asamblea":asamblea,"palacio_cristal":palacio_cristal,"iqon":iqon,"estadio":estadio}
