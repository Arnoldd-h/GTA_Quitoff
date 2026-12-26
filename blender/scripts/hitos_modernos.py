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
def letrero(M, t, xc, z, h, y, mat, col, estira=1.):
    """Rotulo en mayusculas de trazos rectos, centrado en xc."""
    T=dict(A=[[(0,0),(2,6),(4,0)],[(1,2),(3,2)]],S=[[(4,6),(0,6),(0,3.2),(4,3.2),(4,0),(0,0)]],M=[[(0,0),(0,6),(2,2.4),(4,6),(4,0)]],B=[[(0,0),(0,6),(3.5,6),(3.5,3.2),(0,3.2)],[(3.5,3.2),(4,2.7),(4,0),(0,0)]],L=[[(0,6),(0,0),(3.6,0)]],E=[[(3.7,6),(0,6),(0,0),(3.7,0)],[(0,3.2),(3,3.2)]],N=[[(0,0),(0,6),(4,0),(4,6)]],C=[[(4,6),(0,6),(0,0),(4,0)]],I=[[(0,0),(0,6)]],O=[[(0,0),(0,6),(4,6),(4,0),(0,0)]],T=[[(0,6),(4,6)],[(2,6),(2,0)]],R=[[(0,0),(0,6),(4,6),(4,3.2),(0,3.2)],[(1.8,3.2),(4,0)]],P=[[(0,0),(0,6),(4,6),(4,2.9),(0,2.9)]],D=[[(0,0),(0,6),(3,6),(4,5),(4,1),(3,0),(0,0)]],U=[[(0,6),(0,0),(4,0),(4,6)]],V=[[(0,6),(2,0),(4,6)]],H=[[(0,0),(0,6)],[(4,0),(4,6)],[(0,3.1),(4,3.1)]])
    u=h/6; an=lambda q:dict(I=0).get(q,4) if q!=" " else 1.4; x=xc-(sum(an(q)+1.8 for q in t)-1.8)*u*estira/2; g=.42
    for q in t:
        for l in T.get(q,()):
            for (a,b),(d,e) in zip(l,l[1:]):
                k=hypot(d-a,e-b); i,j=(d-a)/k*g,(e-b)/k*g; M.cara([(x+p*u*estira,y,z+r*u) for p,r in ((a-i+j,b-j-i),(d+i+j,e+j-i),(d+i-j,e+j+i),(a-i-j,b-j+i))],mat,col)
        x+=(an(q)+1.8)*u*estira
def relieve(M, x0, x1, z0, z1, y, rnd, mat, col, col2):
    """Bajorrelieve: montes al fondo y dos filas de figuras y caballos recortados (y = cara de las figuras)."""
    H=z1-z0; ex=lambda l,c,d=0: M.muro(l,y=y+d,mat=mat,col=c,canto=.22-d)
    x=x0+3
    while x<x1-3: a=rnd.uniform(3.4,5.2); b=rnd.uniform(.55,.92)*H; ex([(max(x0+.1,x-a),z0),(min(x1-.1,x+a),z0),(x+a*.2,z0+b),(x+a*.04,z0+b*.92),(x-a*.14,z0+b*.98)],col2,.14); x+=a*1.5
    def persona(x,z,h,s,pata=.17):
        q=rnd.uniform(-.13,.13); P=lambda l:[(x+s*(a+q*b)*h,z+b*h) for a,b in l]; o=lambda l:l if s>0 else l[::-1]
        ex(o(P([(-.17,0),(-.05,0),(0,.3),(.07,0),(pata,0),(.14,.5),(.2,.74),(.11,.83),(-.12,.83),(-.2,.72),(-.13,.48)])),col); cx,cz=P([(.02,.93)])[0]; ex([(cx+.085*h*cos(k*pi/3),cz+.095*h*sin(k*pi/3)) for k in range(6)],col)
        for g in (1,-1):
            t=rnd.choice((-1.1,-.5,.2,.9,1.3)); a,b=.17*g,.76; d,e=a+g*.36*cos(t),b+.36*sin(t); i,j=-(e-b)/8,(d-a)/8; ex(o(P([(a-i,b-j),(d-i,e-j),(d+i,e+j),(a+i,b+j)])),col)
    def caballo(x,z,h,s):
        l=[(-.42,0),(-.34,0),(-.32,.28),(-.2,.42),(.14,.42),(.22,.28),(.36,.08),(.43,.13),(.33,.34),(.36,.52),(.5,.74),(.63,.66),(.67,.75),(.52,.96),(.4,.92),(.24,.7),(-.28,.69),(-.46,.6),(-.58,.32),(-.5,.32),(-.41,.5),(-.45,.26)]; l=[(x+s*a*h,z+b*h) for a,b in l]; ex(l if s>0 else l[::-1],col)
    n=int((x1-x0)/2.3)
    for f in (1,0):
        for i in range(n):
            x=x0+1.3+(x1-x0-2.6)*(i+.5*f+.25)/n; s=rnd.choice((1,-1)); z=z0+.08+f*H*.42; h=rnd.uniform(.50,.57)*H
            if i%6==2 and not f: caballo(x,z,H*.62,s); persona(x-.02*s,z+H*.36,H*.44,s)
            elif i%6 in(1,3) and not f and rnd.random()<.6: pass
            else: persona(x,z,h,s)
def asamblea(M, L, h):
    """Alturas y repartos medidos en una foto aerea: base ancha con los frisos, cuerpo central acristalado y bloque de oficinas, retirado, tras una malla metalica."""
    F=1.0; zb=h["suelo_min"]-1.5-F; org=(17.65,14.7,F,130.4); X=53.7; D=30; B0=5.4; B1=12.6; CX=12.4; CZ=16.7; TX=43; TY=16.5; TZ=37.4; PI=c("#e6d6b8"); PI2=c("#b9ad99"); PI3=c("#ddd3c1"); ROSA=c("#cf8b72"); NG=c("#2a292b"); BE=c("#c3ab88"); W2=c("#26313a"); MA=c("#e4e6e7"); MA2=c("#a3a8ac"); MA3=c("#d6d9da"); BL=c("#eef0ef"); rnd=random.Random(5)
    al=((-55.8,-42.4),(43.2,53.7)); sala=ccw([(-15.3,46.6),(-22.2,55.3),(-23.7,72.3),(22.4,73),(22.8,57.7),(15.6,47.6)]); COL="vv.vvv.vvv.vvv.vv"; FZ=[(-52.6,-13.6),(13.2,52.6)]
    lados=lambda x,y0,y1:((0,(-x,y0),2*x),(90,(x,y0),y1-y0),(180,(x,y1),2*x),(270,(-x,y1),y1-y0))
    with L.en(*org):
        L.caja(-X,X,0,D,zb,0,S,PI2,"bt"); L.caja(-X+4.8,X-4.8,4.2,D-4,0,B0,H_,ROSA,"bt"); L.caja(-X,X,0,D,B0,B1,H_,PI,"t"); L.poligono(rect(-X,X,0,D),B1,H_,BE); L.caja(-CX,CX,-.8,TY,B0,CZ,H_,PI,"at"); L.poligono(rect(-CX,CX,-.8,TY),CZ,H_,BE)
        for a,b in FZ: L.plano(a,b,6.5,11.3,-.06,S,PI2)
        L.plano(-11.8,11.8,7,16.2,-.88,"liso",W2); L.plano(-11.8,11.8,B0,6.9,-.9,"liso",BL); L.plano(-CX,CX,0,B0,4,"liso",NG)
        for g,o,l in lados(TX,TY,D):
            with L.en(*o,0,g):
                g1,g2=c("#c3c7ca"),c("#9a9fa3"); L.plano(0,l,B1,15.2,0,"liso",W2); z=15.2
                for k in range(5): L.plano(0,l,z,z+.68,0,"metal",g1); L.plano(0,l,z+.68,z+3.48,0,"metal",g2); z+=3.48
                L.plano(0,l,z,TZ,0,"metal",g1)
        L.poligono(rect(-TX,TX,TY,D),TZ-2,H_,HO); L.moldura(sala,[(0,zb),(0,13)],S,PI3); L.poligono(sala,13,H_,HO)
        for a,b in al: L.caja(a,b,D,42.7,zb,21,S,PI3)
    with M.en(*org):
        # ---- basamento, planta baja retranqueada de piedra rosada y pilares de las esquinas
        M.moldura(rect(-X,X,0,D),[(.25,zb),(.25,-.15),(0,0)],S,PI2); M.poligono(rect(-X,X,0,D),0,H_,HO); M.poligono(rect(-X,X,0,D),B0,H_,HO3,True)
        for g,o,l in lados(X-4.8,4.2,D-4):
            with M.en(*o,0,g):
                n=round(l/5.6); a=l/n
                for i in range(n):
                    if g==0 and abs((i+.5)*a-l/2)<CX: continue
                    M.plano(i*a+.45,(i+1)*a-.45,.45,B0,0,H_,tono(ROSA,rnd.uniform(.93,1.07))); M.caja(i*a-.45,i*a+.45,-.07,0,.45,B0,S,NG,"bta")
                M.plano(0,l,0,.45,-.02,S,PI2)
        for x in (-X+1.3,X-1.3):
            for y in (1.3,D-1.3): M.torno(x,y,[(.55,0),(.55,B0)],10,S,PI2)
        # ---- volumen de los frisos
        M.muro(rect(-X,X,B0,B1),[h_rect((a+b)/2,6.5,b-a,4.8,prof=.4,mat=H_,col=tono(PI2,.86),jamba=PI) for a,b in FZ],0,H_,PI); [relieve(M,a+.15,b-.15,6.5,11.3,.16,rnd,H_,PI3,PI2) for a,b in FZ]
        for g,o,l in lados(X,0,D)[1:]:
            with M.en(*o,0,g): n=max(2,int(l/9)); M.muro(rect(0,l,B0,B1),[h_rect(x,7.4,l/n-1.4,2.6,prof=.35,col=W2,mx=3,gm=.12,cmon=PI2,mmon=S) for x in reparte(l,n)],0,H_,PI)
        M.moldura(rect(-X,X,0,D),[(0,B1),(0,B1+.4),(-.4,B1+.4),(-.4,B1+.02)],H_,PI); M.poligono(rect(-X,X,0,D),B1+.02,H_,BE)
        # ---- cuerpo central: vestibulo, dintel con el nombre y ventanal
        Y0=-.8; M.muro([(-CX,0),(-CX+.5,0),(-CX+.5,CZ-.6),(CX-.5,CZ-.6),(CX-.5,0),(CX,0),(CX,CZ),(-CX,CZ)],y=Y0,mat=H_,col=PI,canto=.9)
        for s in (-1,1):
            with M.en(s*CX,TY if s<0 else Y0,0,270 if s<0 else 90): M.muro(rect(0,TY-Y0,B1,CZ),[],0,H_,PI)
        M.poligono(rect(-CX,CX,Y0,TY),CZ,H_,BE); M.moldura(rect(-CX,CX,Y0,TY),[(0,CZ),(0,CZ+.3),(-.35,CZ+.3),(-.35,CZ+.02)],H_,PI)
        M.caja(-CX+.5,CX-.5,Y0+.1,Y0+.5,B0-.2,B0+1.6,"liso",BL,"a"); letrero(M,"ASAMBLEA NACIONAL",0,B0+.12,.98,Y0+.06,"metal",c("#7b7f83"))
        M.plano(-CX+.5,CX-.5,7,11.3,Y0+.5,"vidrio",c("#2e3a40")); M.plano(-CX+.5,CX-.5,11.3,CZ-.6,Y0+.5,"vidrio",c("#a9bcc4")); [M.caja(-11.9+4.76*i-.07,-11.9+4.76*i+.07,Y0+.35,Y0+.5,7,CZ-.6,"metal",MA,"bta") for i in range(1,5)]; M.caja(-CX+.5,CX-.5,Y0+.3,Y0+.5,11.2,11.4,"metal",MA,"aid")
        M.plano(-CX,CX,0,B0,4.2,S,NG); [M.plano(x-1.9,x+1.9,.1,4.2,4.12,"luz_ventana",W2) for x in (-9,-4.6,4.6,9)]; M.plano(-2.2,2.2,.05,4.4,4.1,"luz_ventana",c("#3a4046")); M.poligono(rect(-1.6,1.6,-6.4,4.1),.06,"liso",c("#8e2430"))
        for x in (-7.4,-2.7,2.7,7.4): M.caja(x-.4,x+.4,.2,1,0,B0,S,NG,"bt")
        # cubierta central: emblema, escalera de incendios y lucernario de canon
        an=lambda r0,r1,z,q:[M.cara([(r*cos(t)*1.15,7.2+r*sin(t),z) for r,t in ((r0,a),(r1,a),(r1,a+pi/14),(r0,a+pi/14))],"liso",q) for a in (pi*i/14 for i in range(28))]; AM=c("#e2c33c")
        an(3.5,4.3,CZ+.06,AM); an(2.0,2.5,CZ+.06,AM); M.poligono(rect(-.5,.5,11.4,12.6),CZ+.06,"liso",AM)
        M.escalinata(-1,1,12.4,TY-.3,CZ,20,9,"metal",MA,CZ)
        N=8; gr=[[(-27.5+5.5*cos(pi*i/N),y,B1+.5+2.6*sin(pi*i/N)) for i in range(N+1)] for y in (3,13)]
        for i in range(N): M.cara([gr[0][i],gr[1][i],gr[1][i+1],gr[0][i+1]],"vidrio",c("#aebabd")); [M.caja(p[0]-.09,p[0]+.09,y-.12,y+.12,p[2]-.1,p[2]+.1,"metal",BL,"") for y,p in ((3,gr[0][i]),(13,gr[1][i]))]
        for s,l in ((1,gr[0]),(-1,gr[1])): M.malla(l,[tuple(range(N+1))[::-1] if s>0 else tuple(range(N+1))],"vidrio",c("#8fa0a6"))
        M.caja(-33.2,-21.8,2.8,13.2,B1,B1+.5,"metal",BL,"b")
        # ---- bloque de oficinas tras la malla
        for g,o,l in lados(TX,TY,D):
            with M.en(*o,0,g):
                q=COL if l>50 else "vvv"; n=len(q); a=l/n; hue=[h_rect((i+.5)*a,B1+.35,a-.5,1.95,prof=.3,mat="luz_ventana",col=W2) for i,t in enumerate(q) if t=="v"]
                with M.en(0,.8): M.muro(rect(0,l,B1,15.2),hue,0,"liso",BL)
                M.plano(0,l,15,TZ,0,"metal",MA3); M.poligono([(0,0),(l,0),(l,.8),(0,.8)],15,"metal",MA2,True)
                for i,t in enumerate(q):
                    if t!="v": continue
                    for k in range(5): z=15.75+3.48*k; e=rnd.uniform(.93,1.07); M.plano(i*a+.3,(i+1)*a-.3,z,z+1.9,-.04,"metal",tono(MA2,.86*e)); M.plano(i*a+.3,(i+1)*a-.3,z+1.9,z+2.85,-.04,"metal",tono(MA2,1.12*e))
                for i in range(n+1): M.caja(i*a-.08,i*a+.08,-.3,0,15,TZ,"metal",MA,"bta")
                for k in range(7): z=15.1+3.48*k; M.caja(0,l,-.38,0,z-.06,z+.06,"metal",MA,"aid")
                M.caja(0,l,-.3,.1,TZ-.15,TZ+.1,"metal",MA,"id"); M.cara([(l,.02,TZ-3),(0,.02,TZ-3),(0,.02,TZ),(l,.02,TZ)],"metal",MA3)
        M.poligono(rect(-TX,TX,TY,D),TZ-2.9,H_,HO2); M.plano(-.9,.9,20,22.6,TY-.06,"liso",W2); M.caja(-1.6,1.6,TY-1.3,TY,19.8,20,"metal",MA,"a"); M.caja(-14,14,20,27,TZ-2.9,TZ-.9,"liso",c("#d9d6cf"),"b")
        M.torno(-21.6,TY+2.4,[(.15,TZ-2.9),(.15,TZ-.6),(1.9,TZ+.9)],10,"metal",BL,False); M.poligono(regular(-21.6,TY+2.4,1.9,10,18),TZ+.86,"metal",c("#d5d8d9"))
        from hitos_coloniales import bandera
        M.torno(0,20,[(.12,TZ-1),(.06,TZ+9)],6,"liso",HO3); bandera(M,.05,20,TZ+5.6,4.6,3.1)
        # ---- escalinata y fila de banderas junto a la explanada (el terreno baja 4 m en 50)
        M.escalinata(-13,13,-6.5,-.8,-2.6,0,10,H_,HO3,zb); [M.caja(*sorted((s*13,s*13.8)),-6.5,0,zb,.5,S,PI2,"ba") for s in (-1,1)]
        CB=[("#ffd100","#0a4ea2","#ef3340"),("#d52b1e","#f4f4f4","#2a5db0"),("#2f8f4e","#f4f4f4","#c8102e"),("#f4f4f4","#3f7fc4","#ffd100")]
        for i in range(11):
            y=-8-4.1*i; z=-1.64+.079*(y+8); M.torno(-15.8,y,[(.09,z-1),(.05,z+9)],5,"liso",HO3); M.cajac(-15.8,y,z-.8,.8,.8,1.05,S,PI2)
            for k,q in enumerate(CB[i%4]):
                P=[(-15.8,y+.06),(-15.55,y+.75),(-15.95,y+1.5)]
                for (x0,a),(x1,b) in zip(P,P[1:]): v=[(x0,a,z+8.6-.75*k),(x1,b,z+8.5-.75*k),(x1,b,z+7.75-.75*k),(x0,a,z+7.85-.75*k)]; M.cara(v,"liso",c(q)); M.cara(v[::-1],"liso",c(q))
        # ---- alas traseras y sala de sesiones
        for a,b in al:
            for g,o,l in ((90,(b,D),12.7),(180,(b,D+12.7),b-a),(270,(a,D+12.7),12.7)):
                with M.en(*o,0,g): M.muro(rect(0,l,zb,21),[h_rect(l/2,zz,l-1.6,1.9,prof=.35,col=W2,mx=3,gm=.25,cmon=PI3) for zz in (1.4,5,8.6,12.2,15.8)],0,S,PI3)
            M.poligono(rect(a,b,D,D+12.7),21,H_,HO2)
        M.moldura(sala,[(0,zb),(0,12.4),(.5,12.4),(.5,13.4),(0,13.4)],S,PI3); M.poligono(sala,13.2,H_,HO2)
        for i in range(len(sala)):
            p,r=sala[i],sala[(i+1)%6]; l=math.dist(p,r)
            with M.en(*p,0,math.degrees(math.atan2(r[1]-p[1],r[0]-p[0]))): [M.caja(x-.25,x+.25,-.5,0,zb,12.4,S,PI2,"bta") for x in reparte(l,max(2,int(l/2.6)))]; M.plano(.8,l-.8,8.6,11.2,-.06,"luz_ventana",W)
        M.torno(0,60,[(15,13.3),(15,14.6),(9,16.6),(0,17.4)],20,"metal",c("#8f9ba0"),False); M.caja(-6,6,D-.5,48.2,zb,8,S,PI2)
    return dict(frente=40.4,colision=[ccw(p) for p in h["huellas"]]+[mundo(org,rect(-14,14,-6.3,0))],vistas=[(32,16,1,None),(0,4,.45,mundo(org,[(-8,0)])[0]+(13,)),(200,38,1,None)])
# ------------------------------------------------------------------ Palacio de Cristal
def palacio_cristal(M, L, h):
    """Planta de la via 31144711 de OpenStreetMap (45,5 x 36,1 m, centrada en la plaza redonda) y alturas medidas en una foto desde la escalinata: nave con arcos altos, octogono con linterna,
    dos naves laterales de 14 m con cubierta inclinada, portada en arco y terraza de piedra. Mira a -y."""
    F=2.6; zb=h["suelo_min"]-1.5-F; org=(-5.5,3.78,F,224.8); HI=c("#8f8276"); HI2=c("#6f655c"); TE=c("#b3a799"); TE2=c("#988c80"); GR=c("#cfd3d5"); GR2=c("#b0b5b8"); VI=c("#56686b"); VI2=c("#6f8386"); VJ=c("#5f7d74"); CR=c("#e4d0a8"); LO=c("#c9c6c0"); ME="metal"
    X=22.75; Y=18.05; a=3.5; ap=9.6*cos(pi/8); ZA,ZB,ZN,ZC,ZO=3.95,8.1,10.2,11.2,12.6; oc=regular(0,0,9.6,8,22.5); R0=30.5; PX=3.6; PY=-Y-.7
    pod=[(R0*cos(t),min(21.5,R0*sin(t))) for t in (radians(-90+8.6+342.8*i/38) for i in range(39))]; ya=pod[0][1]; pod=pod+[(-4.5,-27.4),(4.5,-27.4)]; pod=limpia([(round(p,3),round(q,3)) for p,q in pod])
    perfil=[(-Y-.9,ZA-.25),(-a,ZB)]; techo=lambda N,m,c1:[N.cara(l if s>0 else [(-p,-q,r) for p,q,r in l],m,c1) for s in (1,-1) for l in ([(-X-.6,-Y-.9,ZA-.25),(X+.6,-Y-.9,ZA-.25),(X+.6,-a,ZB),(-X-.6,-a,ZB)],)]
    with L.en(*org):
        L.moldura(pod,[(0,zb),(0,0)],H_,CR); L.poligono(pod,0,S,LO); L.caja(-X,X,-Y,Y,0,ZA,"vidrio",VI,"bt"); techo(L,ME,TE)
        for g in (90,270):
            with L.en(giro=g): L.malla([(q,-X,r) for q,r in [(-Y,ZA-.1),(Y,ZA-.1),(a,ZB),(a,ZN),(0,ZC),(-a,ZN),(-a,ZB)]],[range(7)],ME,HI); L.plano(-a,a,ZB,ZN,-X-.05,ME,GR)
        for g in (0,180):
            with L.en(giro=g):
                L.plano(-X,X,ZB,ZN,-a,"vidrio",VI2); [L.plano(s*x-.9,s*x+.9,ZN-.25,ZN,-a-.05,ME,HI) for s in (-1,1) for x in (11,15,19)]
        with L.en(0,0,0,90): L.dos_aguas(-a,a,-X,X,ZN,ZC-ZN,ME,TE,.5,.2)
        L.moldura(oc,[(0,ZB-3),(0,10.8)],"vidrio",VI2); L.moldura(oc,[(0,10.8),(0,ZO)],ME,HI); L.torno(0,0,[(10.4,ZO-.2),(10.4,ZO),(2.5,14.9),(2.5,16),(2.8,16),(0,17)],8,ME,TE,False)
        L.muro([(-PX,0),(PX,0),(PX,6.9),(1.9,7.7),(-1.9,7.7),(-PX,6.9)],y=PY,mat=ME,col=GR,canto=9); L.plano(-PX+.8,PX-.8,0,6.6,PY-.06,"vidrio",VI)
        for s in (-1,1): L.caja(*sorted((s*12.2,s*24.4)),-Y-3.1,-Y,0,2.6,"vidrio",VJ,"ba")
    with M.en(*org):
        # ---- terraza de piedra con siete gradas al frente
        M.moldura(pod,[(0,zb),(0,-.35)],H_,CR); M.moldura(pod,[(.14,-.35),(.14,0),(0,0)],H_,LO); M.poligono(pod,0,S,LO); M.escalinata(-4.5,4.5,-30.4,-27.4,-1.15,0,7,H_,c("#b5b0aa"),zb)
        for s in (-1,1): M.caja(*sorted((s*4.5,s*5.3)),ya-.25,-27.4,-1.2,.06,S,LO,"ba")
        # ---- paredes de vidrio de las naves laterales: columnas de hierro, montantes y celosia bajo el alero
        def pano(l, n):
            M.plano(0,l,0,ZA-.7,0,"vidrio",VI); M.plano(0,l,ZA-.7,ZA+.1,.05,ME,HI2); M.caja(0,l,-.1,.05,0,.16,S,LO,"aid"); M.caja(0,l,-.07,0,ZA-.74,ZA-.66,ME,HI,"aid"); M.caja(0,l,-.05,0,2.25,2.31,ME,GR2,"aid"); q=l/n
            for i in range(n+1): M.caja(i*q-.11,i*q+.11,-.22,0,0,ZA,ME,HI,"bta")
            for i in range(n):
                for k in (1,2): x=(i+k/3)*q; M.caja(x-.03,x+.03,-.05,0,.16,ZA-.7,ME,GR2,"bta")
                for k in range(3):
                    x0=i*q+.11+k*(q-.22)/3; w=(q-.22)/3; z0,z1=ZA-.66,ZA-.06
                    for u,v in ((x0,x0+w),(x0+w,x0)): d=.07 if v>u else -.07; M.cara([(u,-.02,z0),(u+d,-.02,z0),(v,-.02,z1),(v-d,-.02,z1)][::1 if d>0 else -1],ME,HI)
        for s in (0,180):
            with M.en(giro=s):
                if s==0:
                    with M.en(-X,-Y): pano(X-PX,4)
                    with M.en(PX,-Y): pano(X-PX,4)
                else:
                    with M.en(-X,-Y): pano(2*X,10)
                # cubierta inclinada con juntas y alero
                tr=((-X-.6,-PX),(PX,X+.6)) if s==0 else ((-X-.6,X+.6),)
                for x0,x1 in tr:
                    M.cara([(x0,-Y-.9,ZA-.25),(x1,-Y-.9,ZA-.25),(x1,-a,ZB),(x0,-a,ZB)],ME,TE); M.cara([(x0,-Y,ZA-.12),(x1,-Y,ZA-.12),(x1,-Y-.9,ZA-.42),(x0,-Y-.9,ZA-.42)],ME,TE2); M.caja(x0,x1,-Y-.98,-Y-.88,ZA-.44,ZA-.2,ME,HI,"a")
                    n=round((x1-x0)/2.2); k=(ZB-ZA+.25)/(Y+.9-a)
                    for i in range(1,n): x=x0+(x1-x0)*i/n; M.cara([(x-.05,-Y-.9,ZA-.21),(x+.05,-Y-.9,ZA-.21),(x+.05,-a,ZB+.04),(x-.05,-a,ZB+.04)],ME,TE2)
                    for x in (x0,x1): M.cara([(x-.12,-Y-.95,ZA-.2),(x+.12,-Y-.95,ZA-.2),(x+.12,-a,ZB+.06),(x-.12,-a,ZB+.06)],ME,HI)
        for g in (90,270):
            with M.en(giro=g):
                with M.en(-Y,-X): pano(2*Y,8)
                M.muro([(-Y,ZA+.1),(Y,ZA+.1),(a,ZB),(-a,ZB)],y=-X+.06,mat="vidrio",col=VI2); M.muro([(-a,ZB),(a,ZB),(a,ZN),(0,ZC),(-a,ZN)],[h_arco(0,ZB+.45,4.2,1.7,6,prof=.15,mat="vidrio",col=VI2,mx=3,gm=.07,cmon=HI,mmon=ME)],y=-X,mat=ME,col=GR)
                for i in range(1,8): x=-Y+2*Y*i/8; z=ZA+(ZB-ZA)*min(1,(Y-abs(x))/(Y-a)); M.caja(x-.06,x+.06,-X-.04,-X+.06,ZA,z,ME,HI,"bta")
                M.muro([(-Y,ZA+.02),(Y,ZA+.02),(Y,ZA+.2),(-Y,ZA+.2)],y=-X-.05,mat=ME,col=HI)
                for s in (-1,1): l=[(s*(Y+.9),ZA-.5),(s*(Y+.9),ZA-.2),(s*a,ZB+.05),(s*a,ZB-.25)]; M.muro(l if s<0 else l[::-1],y=-X-.62,mat=ME,col=HI,canto=.1) if False else M.cara([(p,-X-.6,q) for p,q in (l[::-1] if s<0 else l)],ME,HI)
        # ---- nave alta: arcos seguidos sobre la cubierta lateral
        for s in (0,180):
            with M.en(giro=s):
                for x0,x1 in ((-X,-8.2),(8.2,X)):
                    n=6; q=(x1-x0)/n
                    with M.en(x0,-a): M.muro(rect(0,x1-x0,ZB-.2,ZN),[h_arco((i+.5)*q,ZB+.2,q-.3,1.55,6,prof=.12,mat="vidrio",col=VI2,mx=2,gm=.05,cmon=HI2,mmon=ME) for i in range(n)],0,ME,HI)
                    [M.caja(x0+i*q-.09,x0+i*q+.09,-a-.14,-a,ZB-.1,ZN,ME,HI2,"bta") for i in range(n+1)]
        with M.en(0,0,0,90): M.dos_aguas(-a,a,-X-.3,X+.3,ZN,ZC-ZN,ME,TE,.55,.16)
        for i in range(1,20):
            x=-X+2*X*i/20
            if abs(x)>9.4:
                for s in (-1,1): k=(ZC-ZN)/a; l=[(x-.05,s*(a+.5),ZN-.5*k+.05),(x+.05,s*(a+.5),ZN-.5*k+.05),(x+.05,0,ZC+.05),(x-.05,0,ZC+.05)]; M.cara(l if s<0 else l[::-1],ME,TE2)
        # ---- octogono: ventanales en arco, franja de tablas, cubierta y linterna
        l=2*9.6*sin(pi/8); ti=ME
        for k in range(8):
            with M.en(giro=45*k):
                with M.en(-l/2,-ap):
                    M.muro(rect(0,l,4,ZO),[h_arco((i+.5)*l/3,6.4,l/3-.35,4.4,8,prof=.16,mat="vidrio",col=VI2,mx=2,mz=2,gm=.05,cmon=HI2,mmon=ME) for i in range(3)],0,ME,HI)
                    for i in range(13): x=.3+i*(l-.6)/12; M.caja(x-.05,x+.05,-.06,0,11.0,ZO-.1,ME,HI2,"bta")
                    M.caja(0,l,-.1,0,10.86,11.0,ME,HI2,"aid"); M.torno(0,0,[(.18,4),(.18,ZO)],6,ME,HI2)
        M.torno(0,0,[(9.4,ZO-.12),(10.4,ZO-.3),(10.4,ZO-.02),(2.5,14.9)],8,ME,TE,False)
        for k in range(16):
            f=1 if k%2==0 else cos(pi/8); w=.1 if k%2==0 else .05
            with M.en(giro=22.5*k+22.5): M.cara([(10.4*f,-w,ZO+.03),(10.4*f,w,ZO+.03),(2.5*f,w,14.95),(2.5*f,-w,14.95)],ME,HI if k%2==0 else TE2)
        l2=2*2.3*sin(pi/8)
        for k in range(8):
            with M.en(giro=45*k):
                with M.en(-l2/2,-2.3*cos(pi/8)): M.plano(0,l2,14.8,16,0,"vidrio",VI2); [M.caja(x-.05,x+.05,-.08,0,14.8,16,ME,HI2,"bta") for x in (0,l2/2)]
        M.torno(0,0,[(2.2,16),(2.95,15.94),(2.95,16.12),(.25,16.95)],8,ME,TE2,False); M.torno(0,0,[(.25,16.9),(.3,17.1),(.1,17.25),(.14,17.45),(0,18.1)],6,ME,HI2)
        # ---- portada: arco de panel gris claro, boveda y puerta de vidrio
        arco=lambda r,z0,z1:[(r*cos(pi*i/10),z0+(z1-z0)*sin(pi*i/10)) for i in range(11)]; ex=[(-PX,0),(-PX+.78,0)]+arco(PX-.78,5.9,7.15)[::-1]+[(PX-.78,0),(PX,0)]+[(PX,6.75),(2.3,7.55),(.8,7.9),(-.8,7.9),(-2.3,7.55),(-PX,6.75)]
        M.muro(ex,y=PY,mat=ME,col=GR,canto=1.3); cu=[(PX,6.75),(2.3,7.55),(.8,7.9),(-.8,7.9),(-2.3,7.55),(-PX,6.75)]
        for (x0,z0),(x1,z1) in zip(cu,cu[1:]): M.cara([(x0,PY,z0),(x0,-ap,z0),(x1,-ap,z1),(x1,PY,z1)],ME,TE)
        for s in (-1,1): p=[(s*PX,-ap,2.5),(s*PX,PY,2.5),(s*PX,PY,6.75),(s*PX,-ap,6.75)]; M.cara(p[::-1] if s>0 else p,ME,GR2)
        i=[(-PX+.78,0),(PX-.78,0)]+arco(PX-.78,5.9,7.15); M.malla([(p,PY+1.1,q) for p,q in limpia(i)],[range(len(limpia(i)))],"vidrio",VI)
        for x in (-1.0,1.0): M.caja(x-.04,x+.04,PY+1.0,PY+1.1,0,2.5,ME,GR2,"bta")
        M.caja(-PX+.78,PX-.78,PY+.95,PY+1.1,2.5,2.62,ME,GR,"aid"); [M.caja(x-.03,x+.03,PY+1.03,PY+1.1,2.62,6.6,ME,GR2,"bta") for x in (-1.4,0,1.4)]; M.plano(-1.2,1.2,3.0,3.5,PY+1.02,ME,HI2); letrero(M,"ITCHIMBIA",0,3.08,.34,PY+1.0,ME,c("#e8e8e4"))
        # ---- galerias bajas de vidrio en las dos esquinas del frente
        for s in (-1,1):
            x0,x1=sorted((s*12.2,s*24.4)); y0=-Y-3.1
            with M.en(x0,y0):
                w=x1-x0; M.plano(0,w,0,2.4,0,"vidrio",VJ); M.caja(0,w,-.12,.06,0,.2,S,LO,"aid"); M.caja(0,w,-.05,.03,2.36,2.46,ME,GR,"a"); [M.caja(w*i/5-.06,w*i/5+.06,-.1,0,0,2.4,ME,GR2,"bta") for i in range(6)]
            M.cara([(x0,y0,2.4),(x1,y0,2.4),(x1,-Y,3),(x0,-Y,3)],"vidrio",VJ); [M.cara([(x0+(x1-x0)*i/5-.04,y0,2.45),(x0+(x1-x0)*i/5+.04,y0,2.45),(x0+(x1-x0)*i/5+.04,-Y,3.05),(x0+(x1-x0)*i/5-.04,-Y,3.05)],ME,GR) for i in range(6)]
            M.cara([(x0,-Y,0),(x0,y0,0),(x0,y0,2.4),(x0,-Y,3)],"vidrio",VJ); M.cara([(x1,y0,0),(x1,-Y,0),(x1,-Y,3),(x1,y0,2.4)],"vidrio",VJ)
    return dict(frente=134.8,colision=[mundo(org,pod)],vistas=[(32,16,1,None),(0,4,.9,None),(70,14,.8,None)])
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
    """Ovalo con graderio unico y tribuna techada al oeste. El campo queda en z local ZC: el juego debe rebajar el relieve dentro de la huella."""
    ZC=4.6; org=(0,0,0,78.3); zb=h["suelo_min"]-1.5; N=48; top=ZC+16.5; AM=c("#e3bd3a"); AZ=c("#2b5c9c"); RO=c("#b7352f"); GR=c("#a7a49c"); PIS=c("#a4523c"); BL=c("#f1efe9"); AMA=c("#e2a01c"); CON=c("#94826f"); NAV=c("#27406f"); ROT=c("#b5301f"); FT=25.6; SI=(c("#86796b"),c("#8d7a69"),c("#7f7a72"),c("#8a8176"))
    def el(a,b,n=N,e=2.35):
        r=[]
        for i in range(n): t=2*pi*i/n; r.append((a*math.copysign(abs(cos(t))**(2/e),cos(t)),b*math.copysign(abs(sin(t))**(2/e),sin(t))))
        return r
    gate=[6]   # hueco de acceso a nivel (terreno ~ +4,5) hacia x=+,y=+
    def anillo(A,z0,B,z1,mat,cols,n=N,m=None):
        for k in range(n):
            if m and k in gate: continue
            q=(k+1)%n; A_=M_ if False else None; T.cara([(*A[k],z0),(*A[q],z0),(*B[q],z1),(*B[k],z1)],mat,cols(k) if callable(cols) else cols)
    def entrada(M, cerca):
        """Edificio de la Concentracion Deportiva, en el centro del lado oeste: portico amarillo, rotulos y torre. Medido sobre una foto aerea."""
        with M.en(0,0,0,180):   # la calle queda hacia -y
            M.caja(-24,21,-99,-80,zb,FT,MU,BL,"b"); M.caja(-36,-24,-93,-80,zb,top+1.7,MU,BL,"bd"); M.caja(21,33,-93,-80,zb,top+1.7,MU,BL,"bi")
            M.caja(-3.4,3.4,-88,-81.2,FT-1,46,MU,BL,"bt"); M.caja(-3.6,3.6,-88.2,-81,46,47,MU,AMA,""); M.caja(-15.4,14.6,-103.9,-99,17.3,18.3,MU,BL,"a")
            for x0,x1 in ((-31,-10),(8,28)): M.caja(x0,x1,-93.2,-92.6,FT+2.2,FT+6,"metal",NAV,"")
            G=[[(x,-93,FT+.3),(x,-75,FT+1.8),(x,-57,FT+2.6)] for x in ([-34+5.23*i for i in range(14)] if cerca else (-34,34))]; M.superficie([[r[j] for r in G] for j in range(3)],H_,CON,suave=False,doble=.4)
            for i in range(7 if cerca else 0):
                x=-14.9+4.83*i; M.caja(x-.5,x+.5,-103.6,-102.6,zb,6.6,MU,BL,"b"); M.caja(x-.5,x+.5,-103.6,-102.6,6.6,17.3,MU,AMA,"bt")
                if i<6: M.plano(x+.9,x+3.9,4.4,7.2,-99.05,"luz_ventana",W); [M.plano(x+.9,x+3.9,z,z+1.9,-99.05,"luz_ventana",W) for z in (9.2,13.4)]; M.plano(x+1.5,x+3.2,19.6,20.7,-99.05,"luz_ventana",W)
            if not cerca: M.plano(-15.4,14.6,4.4,17.3,-99.05,MU,mez(AMA,W,.5)); return
            for x in (-14.9,14.1): [M.caja(x-.3,x+.3,-102.6,-99,z,z+.5,MU,AMA,"fa") for z in (8.2,12.4)]
            M.caja(-15.6,14.8,-104.1,-103.9,17.2,17.55,MU,AMA,"ba"); letrero(M,"ESTADIO OLIMPICO ATAHUALPA",-.4,18.45,1.25,-103.7,"metal",ROT,.86)
            M.caja(-22.5,19.5,-99.45,-99,FT-.5,FT+2.1,MU,BL,"a"); letrero(M,"CONCENTRACION DEPORTIVA DE PICHINCHA",-1.5,FT+.05,1.55,-99.5,"metal",ROT,.74)
            for a,b in (((-24,-99),(-24,-93)),((21,-93),(21,-99))): M.cornisa([a,b],FT-.4,.5,.25,MU,BL,False)
            for x0,x1 in ((-31,-10),(8,28)):
                for a,b,z,t in ((x0-.25,x1+.25,FT+1.95,.25),(x0-.25,x1+.25,FT+6,.25)): M.caja(a,b,-93.3,-92.5,z,z+t,"metal",ROT,"")
                for x in (x0,x1): M.caja(x-.25,x,-93.3,-92.5,FT+1.95,FT+6.25,"metal",ROT,""); M.caja(x-.2,x+.2,-92.9,-92.5,FT-3.5,FT+2,"metal",HO2,"bt")
            for x in (-35,-31,-27,24,28,32): M.cajac(x,-92,top+1.7,1.1,1.1,3,MU,BL)
            for x0 in (-35,22.4): M.plano(x0+1.2,x0+8.4,12.6,16.4,-93.05,"luz_ventana",W); [M.plano(x0+.6+2.5*i,x0+2.6+2.5*i,9,10.8,-93.05,"luz_ventana",W) for i in range(4)]; M.caja(x0-.4,x0+10,-94.6,-93,7.2,7.6,MU,AMA,"a"); M.plano(x0,x0+9.6,4,7.2,-93.05,"luz_ventana",W)
            for i in range(9): x=-32+8*i; M.tubo([(x,-92,FT-.1),(x,-57,FT+2.1)],[.45,.18],5,H_,HO3,False); M.tubo([(x,-83,top-3),(x,-83,FT+.9)],.28,6,H_,HO3,False)
            for g in range(4):
                with M.en(0,-84.6,0,90*g): M.malla([(-1.3,-3.45,44.4),(-1.3,-3.45,41.9),(0,-3.45,40.4),(1.3,-3.45,41.9),(1.3,-3.45,44.4)],[(0,1,2,3,4)],"metal",ROT); M.plano(-.5,.5,41.8,43.6,-3.5,"metal",AMA)
    T=L
    with L.en(*org):
        n=24; I,O=el(91,53,n),el(119,92,n); gate=[3]; f=lambda k:SI[k%4]
        anillo(I,ZC,I,ZC+1.6,H_,AMA,n,1); 
        for k in range(n):
            if k in gate: continue
            q=(k+1)%n; L.cara([(*I[q],ZC+1.6),(*I[k],ZC+1.6),(*O[k],top),(*O[q],top)],H_,f(k)); L.cara([(*O[k],zb),(*O[q],zb),(*O[q],top+1),(*O[k],top+1)],MU,BL); L.cara([(*O[q],top),(*O[k],top),(*O[k],top+1),(*O[q],top+1)],H_,HO)
        L.poligono(I,ZC,MU,PIS); L.poligono(rect(-54,54,-35,35),ZC+.05,"cesped",(1,1,1))
        for x,y in ((-84,-88),(84,-88),(-84,88),(96,80)): L.cajac(x,y,zb+2,1.6,1.6,54-zb-2,"metal",HO3); L.cajac(x*.985,y*.98,48,9,1.2,7,"luz_foco",c("#f3f0e2"),"")
        entrada(L,False)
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
        ng=13; E=lambda t:el(91+28*t,53+37*t); sec=lambda k:SI[k//4%4]; T=M
        anillo(E(0),ZC-.1,E(0),ZC+1.8,H_,HO2,m=1) if False else None
        for k in range(N):
            q=(k+1)%N
            if k in gate: continue
            p0=[E(i/ng)[k] for i in range(ng+1)]; p1=[E(i/ng)[q] for i in range(ng+1)]; col=sec(k); zz=[ZC+1.8+(top-ZC-1.8)*i/(ng-1) for i in range(ng)]
            M.cara([(*p1[0],ZC-.1),(*p0[0],ZC-.1),(*p0[0],zz[0]),(*p1[0],zz[0])],H_,AMA)
            for i in range(ng):
                cc=tono(col,.92+.16*((i*7+k*3)%5)/4) if 0<i<ng-1 and i!=6 else NAV if i==6 else GR; e=.10
                a0,a1,b0,b1=p0[i],p1[i],p0[i+1],p1[i+1]; z=zz[i]; u0,u1=mez(a0,a1,e),mez(b0,b1,e); M.cara([(*a1,z),(*u0,z),(*u1,z),(*b1,z)],H_,cc); M.cara([(*u0,z),(*a0,z),(*b0,z),(*u1,z)],H_,c("#c2a869") if k%4==0 else cc)
                if i<ng-1: M.cara([(*b1,z),(*b0,z),(*b0,zz[i+1]),(*b1,zz[i+1])],H_,tono(cc,.72))
            # fachada exterior: costilla, muro, vanos y antepecho
            o0,o1=p0[ng],p1[ng]; M.cara([(*o0,zb),(*o1,zb),(*o1,top+1.2),(*o0,top+1.2)],MU,BL); M.cara([(*o1,top),(*o0,top),(*o0,top+1.2),(*o1,top+1.2)],MU,BL); l=math.dist(o0,o1)
            i0,i1=mez(o0,o1,0),mez(o0,o1,1); ang=math.degrees(math.atan2(o1[1]-o0[1],o1[0]-o0[0]))
            with M.en(*o0,0,ang):
                M.caja(-.5,.5,-1.6,0,zb,top-4,H_,HO3,"bta"); M.cara([(-.5,-1.6,top-4),(.5,-1.6,top-4),(.5,0,top+1),(-.5,0,top+1)],H_,HO3); M.malla([(-.5,0,top-4),(-.5,-1.6,top-4),(-.5,0,top+1),(.5,0,top-4),(.5,-1.6,top-4),(.5,0,top+1)],[(0,1,2),(4,3,5)],H_,HO2)
                for z in (top-3.6,top-8.4,top-13.2): M.plano(1.2,l-1.2,z,z+2.6,-.05,"luz_ventana",W); M.caja(0,l,-.35,0,z-.6,z-.25,H_,HO3,"aid")
                M.caja(-.2,l+.2,-.3,0,top+.9,top+1.25,H_,HO3,"aid")
        # jambas del acceso
        for k,s in ((gate[0],1),(gate[0]+1,-1)):
            p=[E(i/ng)[k] for i in range(ng+1)]; f=[(*p[0],ZC-.2),(*p[ng],zb),(*p[ng],top+1.2),(*p[ng-1],top),(*p[0],ZC+1.8)]; M.cara(f[::s],H_,HO2)
        # tribuna oeste: edificio de entrada, cubierta y palcos
        entrada(M,True)
        with M.en(0,0,0,180):
            M.caja(-20,20,-79,-74,top-3.4,top+1.4,H_,HO3)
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
    A,B=E(0),E(1.02); col=[mundo(org,l) for l in ([(-21,90),(24,90),(24,99.4),(-21,99.4)],[(-14.8,99.4),(15.6,99.4),(15.6,103.8),(-14.8,103.8)],[(-33,86),(36,86),(36,93.2),(-33,93.2)])]+[mundo(org,[A[k],B[k],B[(k+2)%N] if k+1!=gate[0] else B[k+1],A[(k+2)%N] if k+1!=gate[0] else A[k+1]]) for k in range(0,N,2) if k not in gate]+[mundo(org,[A[7],B[7],B[8],A[8]])]
    return dict(frente=78.3+51,rayos=8,rebaje=ZC-.4,colision=[ccw(p) for p in col],vistas=[(30,32,1,None),(-150,24,1,None),(0,6,.4,(0,0,10))])
FUN={"casa_cultura":casa_cultura,"asamblea":asamblea,"palacio_cristal":palacio_cristal,"iqon":iqon,"estadio":estadio}
