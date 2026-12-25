"""Basilica del Voto Nacional y Santa Teresita (neogoticas)."""
from hitos_base import *
P1=c("#a8a194"); P2=c("#938c80"); P3=c("#beb7a8"); TECHO=c("#595d5e"); VITRAL=c("#2c3440"); PUERTA=c("#4a2f1e")
def ccw(p): return p if sum(p[i-1][0]*p[i][1]-p[i][0]*p[i-1][1] for i in range(len(p)))>0 else p[::-1]
def base(M, h, F, mat="sillar", col=P2, vuelo=.25, i=0, tapa=True):
    """Zocalo real sobre la huella: baja 1.5 m por debajo del punto mas bajo."""
    p=ccw(h["huellas"][i]); M.moldura(p,[(vuelo,h["suelo_min"]-1.5),(vuelo,F-.15),(0,F)],mat,col)
    if tapa: M.poligono(p,F,mat,col)
def ven(x,z,w,h,mx=1,mz=1,marco=.28,prof=.55,ap=1.0,n=3,**k):
    return h_ojiva(x,z,w,h,n,ap,prof=prof,marco=marco,sal=.16,mx=mx,mz=mz,gm=.13,col=VITRAL,cmon=P3,cmarco=P3,**k)
def portada(M, x, z, w, h, y, niveles, col, puerta=PUERTA, mat="sillar", timpano=True):
    """Archivoltas: ojivas concentricas que se hunden desde y."""
    for i in range(niveles):
        q=.42*(i+1); p,_=ojiva(x,z,w-2*q,h-q*1.15,5); M.marco(limpia(p),.42,y+.45*(i+1),.45,mat,col if i%2 else P3)
    q=.42*niveles; p,zi=ojiva(x,z,w-2*q,h-q*1.15,5); p=limpia(p); yy=y+.45*niveles; M.malla([(a,yy,b) for a,b in p],[range(len(p))],mat,P1)
    r=(w-2*q)/2; al=zi*.92
    for sg in (-1,1): M.caja(*sorted((x+sg*.12,x+sg*(r-.05))),yy-.14,yy,z,z+al,"muro",puerta,"ba")
    M.caja(x-.14,x+.14,yy-.3,yy,z,z+al,mat,P3,"ba"); M.caja(x-r,x+r,yy-.2,yy,z+al,z+al+.35,mat,P3,"a")
    if timpano: M.figura(x,yy-.25,z+al+.35,(h-q*1.15-al)*.72,mat,P3,n=6)
def roseton(M, x, z, r, y, mat, col, petalos=12, prof=.7):
    """Traceria de un roseton cuyo hueco circular ya existe."""
    yy=y+prof
    for i in range(petalos):
        a=2*pi*i/petalos; ca,sa=cos(a),sin(a); w=.07*r**.5; p=[(x+r*.24*ca-w*sa,z+r*.24*sa+w*ca),(x+r*.24*ca+w*sa,z+r*.24*sa-w*ca),(x+r*ca+w*sa,z+r*sa-w*ca),(x+r*ca-w*sa,z+r*sa+w*ca)]
        M.muro(p,y=yy-.22,mat=mat,col=col,canto=.2)
        b=a+pi/petalos; q=r*.80; k=r*.17; l=[(x+q*cos(b)+k*cos(t),z+q*sin(b)+k*sin(t)) for t in (2*pi*j/6 for j in range(6))]; M.marco(l,r*.05,yy-.05,.12,mat,col,True,True)
    for rr,g in ((r*.24,.07*r),(r*.60,.045*r)): M.marco([(x+rr*cos(2*pi*j/12),z+rr*sin(2*pi*j/12)) for j in range(12)],g,yy-.05,.18,mat,col)
def reloj(M, x, z, r, y, col=P3):
    M.marco([(x+r*cos(2*pi*j/16),z+r*sin(2*pi*j/16)) for j in range(16)],r*.16,y,.22,"sillar",col,True,True)
    M.malla([(x+r*cos(2*pi*j/16),y-.04,z+r*sin(2*pi*j/16)) for j in range(16)],[range(16)],"muro",c("#f6f3e6"))
    for j in range(4):
        a=2*pi*j/4; k=r*.2; u,v=(cos(a),sin(a)); w=r*.035; e=r*.93; M.cara([(x+q*u-t*v,y-.06,z+q*v+t*u) for q,t in ((e-k,w),(e-k,-w),(e,-w),(e,w))],"metal",NEGRO)
    for a,l,w in ((radians(140),.52,.06),(radians(65),.78,.045)): u,v=cos(a),sin(a); M.cara([(x+q*r*u-t*r*v,y-.08,z+q*r*v+t*r*u) for q,t in ((-.12,w),(-.12,-w),(l,-w*.5),(l,w*.5))],"metal",NEGRO)
def cuerpo(M, cx, cy, w, z0, z1, hue, col=P1, caras=range(4), extra=None, d=None):
    """Cuerpo de torre cuadrada: hue(cara) devuelve los huecos en x 0..w."""
    for a in caras:
        with M.en(cx,cy,0,a*90):
            with M.en(-w/2,-w/2):
                M.muro(rect(0,w,z0,z1),hue(a),0,"sillar",col)
                if extra: extra(a)
def estribos(M, w, z0, z1, g, v, col=P1, talud=1.2):
    """Contrafuertes en las dos esquinas de una cara (marco x 0..w), con talud arriba."""
    for x in (0,w-g):
        M.caja(x,x+g,-v,0,z0,z1-talud,"sillar",col,"bta"); M.cara([(x,-v,z1-talud),(x+g,-v,z1-talud),(x+g,0,z1),(x,0,z1)],"sillar",P3)
        M.cara([(x,0,z1-talud),(x,-v,z1-talud),(x,0,z1)],"sillar",col); M.cara([(x+g,-v,z1-talud),(x+g,0,z1-talud),(x+g,0,z1)],"sillar",col)
def basilica(M, L, h):
    F=2.0; ZB=h["suelo_min"]-1.5; org=(-34,-47.55,F,-38.7); w=10.2; tx=13.2; cy=5.3; TOPE=115-F
    # --- lejano
    with L.en(*org):
        W=c("#30363d"); hw=7.5
        L.poligono([(-18.4,0),(18.4,0),(18.4,90),(10,101),(-10,101),(-18.4,90)],12.5,"pizarra",TECHO); L.moldura([(-18.4,0),(18.4,0),(18.4,90),(10,101),(-10,101),(-18.4,90)],[(0,ZB-F),(0,12.5)],"sillar",P1)
        L.moldura([(-12.8,10),(12.8,10),(12.8,86),(6,96),(-6,96),(-12.8,86)],[(0,12.5),(0,17.5),(-5,20)],"sillar",P1)
        L.moldura([(-hw,1),(hw,1),(hw,84),(4,91),(-4,91),(-hw,84)],[(0,19),(0,33)],"sillar",P1); L.dos_aguas(-hw,hw,2,84,33,10,"pizarra",TECHO,.3,.3); L.cara([(-hw,1.9,33),(hw,1.9,33),(0,1.9,43.5)],"sillar",P1)
        L.torno(0,84,[(7.6,33),(0,43)],4,"pizarra",TECHO,False,0,180)
        for s in (-1,1):
            with L.en(espejo=s<0):
                with L.en(18.4,57,0,90):
                    L.caja(0,14,0,18,0,33,"sillar",P1); L.dos_aguas(0,14,0,18,33,10.5,"pizarra",TECHO,.2,.3,P1,"sillar"); L.malla([(7+4*cos(k*pi/4),-.1,24+4*sin(k*pi/4)) for k in range(8)],[range(8)],"liso",W); L.plano(4.5,9.5,0,11,-.1,"liso",W)
                for i in range(7):
                    y=11+6.57*i
                    with L.en(18.4,y,0,90): L.plano(1.9,4.6,2.5,10.5,-.12,"liso",W)
                    with L.en(7.5,y,0,90): L.plano(1.6,4.9,21.5,31.5,-.12,"liso",W)
                    L.cara([(17.2,y,15),(7.5,y,27.5),(7.5,y,29)],"sillar",P1); L.cara([(7.5,y,29),(7.5,y,27.5),(17.2,y,15)],"sillar",P1); L.torno(17.8,y,[(1.1,12.4),(1.1,18),(0,24)],4,"sillar",P2,False)
                x0=tx-w/2
                with L.en(tx,cy):
                    for a in range(4):
                        with L.en(giro=90*a):
                            with L.en(-w/2,-w/2):
                                L.plano(0,w,0,66,0,"sillar",P1)
                                if a in(0,1,3): L.plano(3.2,7,22,35,-.1,"liso",W)
                                for x in (2,5.6): L.plano(x,x+2.6,39.5,54,-.1,"liso",W)
                                L.cara([(1,-.2,62),(w-1,-.2,62),(w/2,-.2,74)],"sillar",P3); L.malla([(w/2+2*cos(k*pi/3),-.35,62+2*sin(k*pi/3)) for k in range(6)],[range(6)],"muro",c("#f6f3e6"))
                            L.torno(w/2,w/2,[(1.1,64),(0,80)],4,"sillar",P2,False)
                    L.torno(0,0,[(5.1,66),(0,TOPE)],8,"sillar",P2,False)
        L.plano(-8.2,8.2,0,38,1.2,"sillar",P1); L.plano(-2.4,2.4,0,8.5,1.0,"liso",PUERTA); L.malla([(4.2*cos(k*pi/5),1.0,26+4.2*sin(k*pi/5)) for k in range(10)],[range(10)],"liso",W); L.plano(-8,8,34.2,37.5,1.0,"liso",W)
        L.caja(-5,5,59,69,38,51,"sillar",P1); L.torno(0,64,[(5,51),(0,76)],8,"sillar",P2,False)
        L.caja(-7,.8,101,133,ZB-F,9,"sillar",P1); L.dos_aguas(-7,.8,101,133,9,6,"pizarra",TECHO,.2,.2,P1,"sillar")
    # --- cercano
    base(M,h,F)
    with M.en(*org):
        S="sillar"
        # escalinata y atrio
        M.escalinata(-12,12,-5.2,0.2,-2.4,0,9,S,P3,ZB-F)
        for s in (-1,1):
            with M.en(espejo=s<0):
                # ---- torre
                with M.en(tx,cy):
                    def h1(a): return [h_ojiva(w/2,0,4.4,9.4,5,prof=.1,mat=None),ven(3.5,12,1.5,6.5,0,0),ven(6.7,12,1.5,6.5,0,0)] if a==0 else ([ven(3.5,11,1.5,7.5,0,0),ven(6.7,11,1.5,7.5,0,0)] if a==1 else [])
                    def e1(a):
                        if a<2 or a==3: estribos(M,w,0,20,1.7,1.0)
                        if a==0: portada(M,w/2,0,4.4,9.4,0,2,P2,timpano=False)
                    cuerpo(M,0,0,w,0,20,h1,caras=(0,1),extra=e1)
                    cuerpo(M,0,0,w,20,37,lambda a:[ven(w/2,22.2,4.6,13,2,2,.4)],caras=(0,1),extra=lambda a:estribos(M,w,20,37,1.5,.8))
                    cuerpo(M,0,0,w,20,37,lambda a:[],caras=(2,3))
                    cuerpo(M,0,0,w,37,57,lambda a:[ven(x,39.3,2.7,15,0,0,.3,.9) for x in (3.35,6.85)],extra=lambda a:(estribos(M,w,37,57,1.3,.5),[M.caja(x-1.35,x+1.35,.45,.9,39.3+2.05*k,39.6+2.05*k,S,P2,"aidb") for x in (3.35,6.85) for k in range(1,6)]))
                    for z in (20,37,57): M.cornisa(rect(-w/2,w/2,-w/2,w/2),z-.4,.8,.75,S,P3)
                    cuerpo(M,0,0,w,57.4,66,lambda a:[])
                    for a in range(4):
                        with M.en(giro=a*90):
                            M.gablete(-w/2+1,w/2-1,63.4,12.5,-w/2-.35,1.1,S,P1,[],.4,2,1.6); reloj(M,0,62,2.35,-w/2-.36)
                            M.plano(-w/2+1,w/2-1,57.6,63.4,-w/2-.35,S,P1)
                            for x in (-w/2+1,w/2-1): M.cara([(x,-w/2,57.6),(x,-w/2-.35,57.6),(x,-w/2-.35,63.6),(x,-w/2,63.6)][::1 if x<0 else -1],S,P1)
                            M.marco([(.55*cos(j*pi/4),69.2+.55*sin(j*pi/4)) for j in range(8)],.25,-w/2-.35,.15,S,P3)
                            M.pinaculo(w/2-.35,w/2-.35,57.4,2.0,22.5,S,P2,True)
                            with M.en(giro=45): M.pinaculo(0,-4.9,66,1.0,13,S,P3)
                    M.aguja(0,0,66,TOPE-3.2,5.05,8,S,P2,8,t=1.2)
                    for a in range(8):
                        with M.en(giro=45*a):
                            M.gablete(-1.15,1.15,72.5,4.4,-4.55,1.6,S,P1,[],.22); M.caja(-1.15,1.15,-4.55,-3,68.5,72.5,S,P1,"ba"); M.plano(-.55,.55,69.4,73.4,-4.6,"vidrio",VITRAL)
                    M.cruz(0,0,TOPE-3.4,3.4,"metal",BRONCE,.28)
                M.marca('torre')
                # ---- nave: siete tramos y dos del coro
                T=[(11+6.571*i,6.571) for i in range(7)]+[(71+6.5*i,6.5) for i in range(2)]
                for y,a in T:
                    with M.en(18.4,y,0,90):
                        M.muro(rect(0,a,0,12.5),[ven(a/2,2.4,2.9,8.6,1,1,.32)],0,S,P1); M.gablete(a/2-2.2,a/2+2.2,12.3,4.4,-.12,1.4,S,P1,[],.28,0)
                    with M.en(13,y,0,90): M.muro(rect(0,a,14.4,18),[],0,S,P1)
                    with M.en(7.5,y,0,90): M.muro(rect(0,a,19.8,33),[ven(a/2,21.2,3.7,10.8,2,2,0)],0,S,P1)
                    contrafuerte(M,y)
                contrafuerte(M,83.9)
                for y0,y1 in ((11,57),(71,84)):
                    M.cara([(18.6,y0,12.6),(18.6,y1,12.6),(13,y1,14.6),(13,y0,14.6)],"pizarra",TECHO); M.cara([(13.3,y0,17.9),(13.3,y1,17.9),(7.5,y1,20),(7.5,y0,20)],"pizarra",TECHO)
                    with M.en(7.5,y0,0,90): M.cornisa([(0,0),(y1-y0,0)],32.6,.7,.55,S,P3,False)
                    with M.en(18.4,y0,0,90): M.cornisa([(0,0),(y1-y0,0)],12.1,.5,.35,S,P3,False)
                M.marca('tramos')
                # ---- crucero
                with M.en(18.4,57,0,90):
                    a=14; M.muro(rect(0,a,0,33),[h_ojiva(7,0,6.4,10.8,5,prof=.1,mat=None),h_circ(7,22.5,4.1,24,prof=.7,col=VITRAL,marco=.6,cmarco=P3,sal=.3)],0,S,P1); portada(M,7,0,6.4,10.8,0,2,P2); roseton(M,7,22.5,4.1,0,S,P3)
                    M.gablete(0,a,33,11.5,0,.9,S,P1,[ven(x,34.2,1.1,q,0,0,.18,.4) for x,q in ((5,3.6),(7,5.6),(9,3.6))],.5,5,2.2); estribos(M,a,0,30,1.7,.5); M.cornisa([(0,0),(a,0)],13.2,.6,.35,S,P3,False); M.cornisa([(0,0),(a,0)],29.6,.6,.35,S,P3,False)
                    for x in (.6,a-.6): M.pinaculo(x,.6,30,1.9,17,S,P2,True)
                for y,g in ((57,0),(71,180)):
                    with M.en(7.5 if g==0 else 18.4,y,0,g): M.muro(rect(0,10.9,12,33),[ven(5.4 if g==0 else 5.5,21.5,3.2,10,1,2)],0,S,P1); M.cornisa([(0,0),(10.9,0)],32.6,.7,.5,S,P3,False)
        with M.en(18.4,57,0,90): M.dos_aguas(0,14,.9,35.9,33.2,10,"pizarra",TECHO,.35,.25)
        M.marca('crucero')
        # ---- cuerpo central de la fachada
        with M.en(0,1.2):
            M.muro(rect(-8.2,8.2,0,34),[h_ojiva(0,0,8.4,13,6,prof=.1,mat=None),h_circ(0,24.6,4.7,28,prof=.8,col=VITRAL,marco=.7,cmarco=P3,sal=.35)],0,S,P1); portada(M,0,0,8.4,13,0,5,P2); roseton(M,0,24.6,4.7,0,S,P3,14,.8)
            p,_=ojiva(0,8.2,8.4,4.8,6,1); p=ojiva(0,0,8.4,13,6)[0]; arco=limpia(p)[2:]; k=[q for q in arco if q[1]>=7.2]
            M.muro([(k[0][0],7.2),(5.6,7.2),(0,20.2),(-5.6,7.2),(k[-1][0],7.2)]+k[::-1],y=-.55,mat=S,col=P3,canto=.55)
            p=limpia(ojiva(0,17.4,11.8,15.6,6,.9)[0]); M.marco(p,.45,0,.45,S,P3)
            M.muro(rect(-8.2,8.2,34,38.6),[ven(-7.2+1.8*i,34.6,1.25,3.4,0,0,.12,1.1) for i in range(9)],0,S,P1); M.cornisa([(-8.2,0),(8.2,0)],33.6,.6,.5,S,P3,False); M.cornisa([(-8.2,0),(8.2,0)],38.4,.7,.6,S,P3,False); M.balaustrada(-8.2,8.2,-.45,39.1,1.2,S,P3,.62)
            M.gablete(-7.6,7.6,38.6,12.5,.9,.9,S,P1,[ven(x,40.2,1.5,q,0,1,.2,.5) for x,q in ((-2.6,4.6),(0,7.2),(2.6,4.6))],.5,6,2.6)
            for x in (-8,8): M.caja(x-.55,x+.55,-.5,0,0,34,S,P2,"ba")
        M.dos_aguas(-7.5,7.5,2.4,84,33.2,10,"pizarra",TECHO,.4,.25)
        for i in range(8): M.torno(0,16+9.4*i,[(.28,43.2),(.05,44.6)],4,"metal",c("#4c4f50"),False)
        M.marca('centro')
        # ---- aguja del crucero
        with M.en(0,64):
            q=9.2; cuerpo(M,0,0,q,36,51,lambda a:[ven(x,42.2,1.9,7.4,0,0,.22,.7) for x in (2.9,6.3)],extra=lambda a:estribos(M,q,38,51,1.1,.45)); M.cornisa(rect(-q/2,q/2,-q/2,q/2),50.6,.8,.5,S,P3)
            for a in range(4):
                with M.en(giro=90*a): M.gablete(-q/2+.8,q/2-.8,51.4,6.6,-q/2+.1,.9,S,P1,[h_circ(0,53.4,.8,8,prof=.3,col=VITRAL)],.3,2,1.1); M.pinaculo(q/2-.3,q/2-.3,50.8,1.5,11,S,P2,True)
            M.aguja(0,0,51.4,75.2-F,4.4,8,S,P2,6,t=.9); M.cruz(0,0,75-F,2.6,"metal",BRONCE,.22)
        M.marca('aguja')
        # ---- abside y girola
        with M.en(0,84):
            for k in range(5):
                with M.en(giro=18+36*k+90):
                    b=7.5*cos(pi/10); a=2*7.5*sin(pi/10)
                    with M.en(-a/2,-b): M.muro(rect(0,a,19.8,33),[ven(a/2,21.2,2.6,10.8,1,2,0)],0,S,P1); M.cornisa([(0,0),(a,0)],32.6,.7,.55,S,P3,False)
                    b=17.9*cos(pi/10); a=2*17.9*sin(pi/10)
                    with M.en(-a/2,-b): M.muro(rect(0,a,0,12.5),[ven(a/2+q,2.4,2.4,8.2,1,1) for q in (-2.1,2.1)],0,S,P1); M.gablete(a/2-4.2,a/2+4.2,12.3,5,-.12,1.4,S,P1,[h_circ(a/2,14.4,.9,10,prof=.3,col=VITRAL)],.3,2)
                if 0<k:
                    with M.en(giro=36*k-90): contrafuerte(M,0,giro=90)
            M.torno(0,0,[(18.1,12.6),(13,14.6),(13,17.9),(13.3,17.9),(7.2,20)],5,"pizarra",TECHO,False,0,180); M.torno(0,0,[(7.9,32.9),(0,43.2)],5,"pizarra",TECHO,False,0,180)
        M.marca('abside')
        # ---- capilla votiva
        def tramo(x0,x1,y0,y1,z,hh,eje):
            """Nave pequena: muros con ojivas y cubierta."""
            for g,o,l,ab in ((0,(x0,y0),x1-x0,eje=="y"),(90,(x1,y0),y1-y0,eje=="x"),(180,(x1,y1),x1-x0,eje=="y"),(270,(x0,y1),y1-y0,eje=="x")):
                with M.en(*o,0,g):
                    n=1 if ab else max(1,int(l/6)); M.muro(rect(0,l,0,z),[ven(l*(i+.5)/n,1.8,1.8,z*.68,0,0,.2) for i in range(n)],0,S,P1)
                    if ab: M.gablete(0,l,z,hh+.4,-.1,.7,S,P1,[],.3,0,1.1)
                    else: M.cornisa([(0,0),(l,0)],z-.3,.5,.3,S,P3,False)
            if eje=="y": M.dos_aguas(x0,x1,y0+.5,y1-.5,z,hh,"pizarra",TECHO,.3)
            else:
                with M.en(x1,y0,0,90): M.dos_aguas(0,y1-y0,.5,x1-x0-.5,z,hh,"pizarra",TECHO,.3)
        tramo(-6.8,.8,101,132.4,9.5,5,"y"); tramo(-13.2,6.4,117.2,122.8,8.6,4.2,"x"); M.aguja(-3,120,13,24,1.7,8,S,P2,2,t=.5)
    M.marca('capilla')
    R=Matrix.Rotation(radians(-38.7),4,'Z'); q=lambda x,y: tuple((R@Vector((x,y,0)))[:2]); g=lambda l:[(a-34,b-47.55) for a,b in (q(x,y) for x,y in l)]
    return dict(frente=231.3,colision=[ccw(h["huellas"][0]),g([(-12,-4.4),(12,-4.4),(12,0),(-12,0)])],vistas=[(38,14,.9,None),(2,3,.9,None),(118,28,.9,None),(20,2,.42,(-33,-46,26)),(200,30,.8,None)])
def contrafuerte(M, y, giro=0):
    """Estribo doble con arbotantes (x hacia fuera), centrado en y."""
    S="sillar"
    with M.en(0,y,0,giro):
        g=.6; M.caja(16.6,18.95,-g,g,0,13.5,S,P1,"bi"); M.caja(16.9,18.5,-g*.85,g*.85,13.5,18.2,S,P1); M.pinaculo(17.7,0,18.2,1.35,8,S,P2,True)
        M.caja(12.2,13.7,-g*.8,g*.8,14,24.2,S,P1,"b"); M.pinaculo(12.95,0,24.2,1.15,6.6,S,P2,True)
        M.caja(7.4,8.1,-g*.8,g*.8,19.8,31.5,S,P1,"bi"); M.torno(7.9,0,[(.75,31.5),(0,37)],4,S,P3,False)
        for x0,za,x1,zb,e in ((17,16.8,13.4,20.6,.9),(12.6,22.6,8,28.8,1.1)):
            n=2; l=[(x1+(x0-x1)*t,zb-e+(za-zb)*t-(1.9*(1-t)**2+.0)) for t in (i/n for i in range(n+1))]
            M.muro(l+[(x0,za),(x1,zb)],y=-g*.55,mat=S,col=P3,canto=g*1.1,atras=True)
def santa_teresita(M, L, h):
    """Nave de 47 x 21 m; fachada al suroeste (atrio hacia Robles)."""
    F=.9; ZB=h["suelo_min"]-1.5-F; org=(-12.05,-20.05,F,-31); a=21.1; l=46.9; S="sillar"; X1=c("#c9c4b8"); X2=c("#b1aba0"); w=5.4; tx=a/2-w/2
    W=c("#30363d")
    with L.en(*org):
        L.caja(-a/2,a/2,0,l,ZB,9,S,X1); L.caja(-5.4,5.4,1,l-.5,9,17,S,X1); L.dos_aguas(-5.4,5.4,1,l-.5,17,7,"pizarra",TECHO,.3,.3,X1,S); L.plano(-2,2,0,6,-.1,"liso",PUERTA); L.malla([(2.6*cos(k*pi/5),.9,13+2.6*sin(k*pi/5)) for k in range(10)],[range(10)],"liso",W)
        for s in (-1,1):
            with L.en(s*tx,w/2):
                for q in range(4):
                    with L.en(giro=90*q): L.plano(-w/2,w/2,0,25,-w/2,S,X1); L.plano(-1,1,17,23,-w/2-.1,"liso",W); L.torno(w/2-.3,w/2-.3,[(.6,24),(0,30)],4,S,X2,False)
                L.torno(0,0,[(2.6,25),(0,39)],8,S,X2,False)
            with L.en(espejo=s<0):
                for i in range(6):
                    with L.en(a/2,6.5+6.6*i,0,90): L.plano(2,4,2,7,-.1,"liso",W)
                    with L.en(5.4,6.5+6.6*i,0,90): L.plano(2,4.2,11,16,-.1,"liso",W)
    base(M,h,F,col=X2)
    with M.en(*org):
        M.escalinata(-5,5,-2.6,0,-1.2,0,6,S,X2,ZB)
        for s in (-1,1):
            with M.en(espejo=s<0):
                with M.en(tx,w/2):
                    cuerpo(M,0,0,w,0,16,lambda q:[ven(w/2,1.6,1.7,5.2,0,1),ven(w/2,9,1.5,5.4,0,1)] if q<2 else [],X1,extra=lambda q:estribos(M,w,0,16,.9,.5,X1,.8))
                    cuerpo(M,0,0,w,16,25.4,lambda q:[ven(x,17.6,1.25,6.2,0,0,.2,.6) for x in (1.75,3.65)],X1,extra=lambda q:estribos(M,w,16,25.4,.7,.3,X1,.6))
                    for z in (16,25.2): M.cornisa(rect(-w/2,w/2,-w/2,w/2),z-.3,.6,.4,S,X2)
                    for q in range(4):
                        with M.en(giro=90*q): M.gablete(-1.8,1.8,25.7,4.2,-w/2+.1,.6,S,X1,[],.22,2,.8); M.pinaculo(w/2-.3,w/2-.3,25.6,.95,7,S,X2,True)
                    M.aguja(0,0,25.6,38.4,2.5,8,S,X2,5,t=.6); M.cruz(0,0,38.2,1.5,"metal",BRONCE,.13)
                for i in range(6):
                    y=5.4+6.9*i; b=6.9
                    with M.en(a/2,y,0,90): M.muro(rect(0,b,0,9),[ven(b/2,2,2.2,5.6,1,1)],0,S,X1); M.caja(-.45,.45,-.9,0,0,8,S,X1); M.pinaculo(0,-.35,8,.9,4.2,S,X2); M.cornisa([(0,0),(b,0)],8.7,.5,.35,S,X2,False)
                    with M.en(5.4,y,0,90): M.muro(rect(0,b,11.4,17),[ven(b/2,12,2.6,4.6,1,0)],0,S,X1); M.cornisa([(0,0),(b,0)],16.7,.5,.35,S,X2,False); M.caja(-.35,.35,-.45,0,11,16.4,S,X1)
                M.cara([(a/2+.2,5.4,9.1),(a/2+.2,l,9.1),(5.4,l,11.6),(5.4,5.4,11.6)],"pizarra",TECHO)
        with M.en(0,.6):
            M.muro(rect(-5.2,5.2,0,17),[h_ojiva(0,0,5,8,5,prof=.1,mat=None),h_circ(0,12.6,2.6,20,prof=.5,col=VITRAL,marco=.4,cmarco=X2,sal=.25)],0,S,X1); portada(M,0,0,5,8,0,3,X2); roseton(M,0,12.6,2.6,0,S,X2,10,.5)
            M.cornisa([(-5.2,0),(5.2,0)],16.6,.6,.45,S,X2,False); M.gablete(-5.2,5.2,17.1,8.2,.1,.7,S,X1,[ven(x,18.3,.95,q,0,0,.15,.4) for x,q in ((-1.6,2.6),(0,4.4),(1.6,2.6))],.35,4,1.8)
        with M.en(a/2,l-.05,0,180): M.muro([(0,0),(a,0),(a,9),(a/2+5.4,11.5),(a/2+5.4,17),(a/2,24),(a/2-5.4,17),(a/2-5.4,11.5),(0,9)],[ven(a/2,6,3.4,9.5,2,2)],0,S,X1)
        M.dos_aguas(-5.4,5.4,1.4,l,17.1,7.2,"pizarra",TECHO,.35)
    return dict(frente=239,colision=[ccw(h["huellas"][0])],vistas=[(35,14,1,None),(0,4,.95,None),(130,28,1,None)])
FUN={"basilica":basilica,"santa_teresita":santa_teresita}
