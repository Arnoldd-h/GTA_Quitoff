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
def arquivolta(M, l, w, y, sal, mat, col):
    """Como M.marco, sin el lado de fuera ni el tramo del suelo, que no se ven."""
    n=len(l); e=desplaza(l,w); M.malla([(a,y-sal,b) for a,b in l]+[(a,y-sal,b) for a,b in e]+[(a,y,b) for a,b in l],[q for i in range(1,n) for j in [(i+1)%n] for q in ((i,n+i,n+j,j),(i,j,2*n+j,2*n+i))],mat,col)
def pretil(M, x0, x1, y, z, h, paso=1.3, g=.26, mat="sillar"):
    """Balaustrada de piedra para lo alto: se ve de frente y desde abajo."""
    k=max(1,int((x1-x0)/paso)); w=paso*.3; M.caja(x0,x1,y,y+g,z+h*.82,z+h,mat,P3,"id"); M.caja(x0,x1,y,y+g,z,z+h*.16,mat,P3,"idba")
    for i in range(k): x=x0+(i+.5)*(x1-x0)/k; M.caja(x-w/2,x+w/2,y+.04,y+g-.04,z+h*.16,z+h*.82,mat,P3,"bta")
def portada(M, x, z, w, h, y, niveles, col, puerta=PUERTA, mat="sillar", timpano=True, al=None):
    """Archivoltas: ojivas concentricas que se hunden desde y. al: alto de las puertas; encima van dos vidrieras."""
    for i in range(niveles):
        q=.42*(i+1); p,_=ojiva(x,z,w-2*q,h-q*1.15,5); arquivolta(M,limpia(p),.42,y+.45*(i+1),.45,mat,col if i%2 else P3)
    q=.42*niveles; p,zi=ojiva(x,z,w-2*q,h-q*1.15,5); p=limpia(p); yy=y+.45*niveles; M.malla([(a,yy,b) for a,b in p],[range(len(p))],mat,P1)
    r=(w-2*q)/2; vid=al; al=al or zi*.92
    for sg in (-1,1): M.caja(*sorted((x+sg*.12,x+sg*(r-.05))),yy-.14,yy,z,z+al,"muro",puerta,"ba")
    M.caja(x-.14,x+.14,yy-.3,yy,z,z+al,mat,P3,"ba"); M.caja(x-r,x+r,yy-.2,yy,z+al,z+al+.35,mat,P3,"a")
    if timpano: M.figura(x,yy-.25,z+al+.35,(h-q*1.15-al)*(.5 if vid else .72),mat,P3,n=6)
    if vid: [vitral(M,x+sg*r*.5,z+al+.6,r*.62,(h-q*1.15-al)*.5,yy-.02,.12) for sg in (-1,1)]
def roseton(M, x, z, r, y, mat, col, petalos=12, prof=.7, ligero=False):
    """Traceria de un roseton cuyo hueco circular ya existe."""
    yy=y+prof
    for i in range(petalos):
        a=2*pi*i/petalos; ca,sa=cos(a),sin(a); w=.07*r**.5; p=[(x+r*.24*ca-w*sa,z+r*.24*sa+w*ca),(x+r*.24*ca+w*sa,z+r*.24*sa-w*ca),(x+r*ca+w*sa,z+r*sa-w*ca),(x+r*ca-w*sa,z+r*sa+w*ca)]
        M.muro(p,y=yy-.22,mat=mat,col=col,canto=.2)
        b=a+pi/petalos; q=r*.80; k=r*.17; l=[(x+q*cos(b)+k*cos(t),z+q*sin(b)+k*sin(t)) for t in (2*pi*j/6 for j in range(6))]
        if ligero: e=desplaza(l,r*.05); M.malla([(a,yy-.17,b) for a,b in l+e],[(j,6+j,6+(j+1)%6,(j+1)%6) for j in range(6)],mat,col)
        else: M.marco(l,r*.05,yy-.05,.12,mat,col,True,True)
    for rr,g in ((r*.24,.07*r),(r*.60,.045*r)): M.marco([(x+rr*cos(2*pi*j/12),z+rr*sin(2*pi*j/12)) for j in range(12)],g,yy-.05,.18,mat,col,True,ligero)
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
def vitral(M, x, z, w, h, y, marco=.16, n=3):
    """Vidriera ojival pegada a un muro ya hecho."""
    p=limpia(ojiva(x,z,w,h,n)[0]); M.malla([(a,y,b) for a,b in p],[range(len(p))],"vidrio",VITRAL); M.marco(p,marco,y,.14,"sillar",P3,True,True)
def ojo(M, x, z, r, y): M.malla([(x+r*cos(k*pi/4),y,z+r*sin(k*pi/4)) for k in range(8)],[range(8)],"vidrio",VITRAL)
def frontis(M, x, w, h, zb, ancho, punta, y=-.55, canto=.55):
    """Gablete de una portada: triangulo de media anchura 'ancho' que arranca en zb, con el arco (w,h) recortado."""
    k=[q for q in limpia(ojiva(x,0,w,h,6)[0])[2:] if q[1]>=zb]; M.muro([(k[0][0],zb),(x+ancho,zb),(x,punta),(x-ancho,zb),(k[-1][0],zb)]+k[::-1],y=y,mat="sillar",col=P3,canto=canto); M.cruz(x,y+canto/2,punta-.2,1.5,"sillar",P3,.22)
def basilica(M, L, h):
    """Las alturas salen de medir dos fotos (desde el parque de al lado y desde el Panecillo): dan 85 m hasta la punta de las cruces, no los 115 que se suelen publicar.
    Todas sobre el piso F, que esta 2 m por encima del terreno en el centro."""
    F=2.0; ZB=h["suelo_min"]-1.5; org=(-34,-47.55,F,-38.7); w=10.2; tx=13.2; cy=5.3; TOPE=83.5; Z1,Z2,Z3,Z4=17.0,30.4,42.2,56.6; ALA=13.6; NAVE=29.2; CUM=38.4
    # --- lejano
    with L.en(*org):
        W=c("#30363d"); hw=7.5
        L.poligono([(-18.4,0),(18.4,0),(18.4,90),(10,101),(-10,101),(-18.4,90)],ALA,"pizarra",TECHO); L.moldura([(-18.4,0),(18.4,0),(18.4,90),(10,101),(-10,101),(-18.4,90)],[(0,ZB-F),(0,ALA)],"sillar",P1)
        L.moldura([(-12.8,10),(12.8,10),(12.8,86),(6,96),(-6,96),(-12.8,86)],[(0,ALA),(0,17.5),(-5,19.2)],"sillar",P1)
        L.moldura([(-hw,1),(hw,1),(hw,84),(4,91),(-4,91),(-hw,84)],[(0,18.6),(0,NAVE+.8)],"sillar",P1); L.dos_aguas(-hw,hw,2,84,NAVE,CUM-NAVE,"pizarra",TECHO,.3,.3); L.cara([(-6.4,1.7,Z2),(6.4,1.7,Z2),(0,1.7,39.4)],"sillar",P1)
        L.torno(0,84,[(7.6,NAVE),(0,CUM)],4,"pizarra",TECHO,False,0,180)
        for s in (-1,1):
            with L.en(espejo=s<0):
                with L.en(18.4,57,0,90):
                    L.caja(0,14,0,18,0,NAVE,"sillar",P1); L.dos_aguas(0,14,0,18,NAVE,CUM-NAVE,"pizarra",TECHO,.2,.3,P1,"sillar"); L.malla([(7+3.6*cos(k*pi/4),-.1,21.6+3.6*sin(k*pi/4)) for k in range(8)],[range(8)],"liso",W); L.plano(4.4,9.6,0,13,-.1,"liso",W)
                    for x in (.6,13.4): L.torno(x,.6,[(1.3,29),(0,38.6)],4,"sillar",P2,False)
                for i in range(7):
                    y=11+6.57*i
                    with L.en(18.4,y,0,90): L.plano(1.9,4.6,6.8,12.8,-.12,"liso",W); L.cara([(.9,-.1,ALA),(5.7,-.1,ALA),(3.3,-.1,18)],"sillar",P1)
                    with L.en(7.5,y,0,90): L.plano(1.6,4.9,19.8,27.2,-.12,"liso",W)
                    L.cara([(17.2,y,15),(7.5,y,22.6),(7.5,y,24)],"sillar",P1); L.cara([(7.5,y,24),(7.5,y,22.6),(17.2,y,15)],"sillar",P1); L.torno(17.8,y,[(1.2,13.4),(0,20.4)],4,"sillar",P2,False)
                with L.en(tx,cy):
                    for a in range(4):
                        with L.en(giro=90*a):
                            with L.en(-w/2,-w/2):
                                L.plano(0,w,0,Z4,0,"sillar",P1)
                                if a in(0,1): L.plano(3.1,7.1,18.2,26.4,-.1,"liso",W); L.plano(3.4,6.8,0,12.6,-.1,"liso",W); L.cara([(2.2,-.4,11.4),(8,-.4,11.4),(5.1,-.4,21)],"sillar",P3)
                                for x in (1.95,4.25,6.55): L.plano(x,x+1.7,32.2,37.6,-.1,"liso",W)
                                for x in (3.2,5.5): L.plano(x,x+1.5,43.6,47.2,-.1,"liso",W)
                                L.cara([(2.6,-.05,Z4),(7.6,-.05,Z4),(5.1,-.05,62.4)],"sillar",P3); L.malla([(w/2+2.2*cos(k*pi/4),-.35,50.2+2.2*sin(k*pi/4)) for k in range(8)],[range(8)],"muro",c("#f6f3e6"))
                            L.torno(w/2-.5,w/2-.5,[(1.2,55),(1.2,59.6),(0,67.6)],4,"sillar",P2,False)
                    L.torno(0,0,[(4.5,Z4),(4.0,63),(1.9,71),(0,TOPE-2.5)],8,"sillar",P2,False)
        L.plano(-8.2,8.2,0,Z2+1,1.2,"sillar",P1); L.plano(-2.6,2.6,0,11,1.0,"liso",PUERTA); L.cara([(-7.3,.7,9.2),(7.3,.7,9.2),(0,.7,21.2)],"sillar",P3); L.malla([(3.7*cos(k*pi/5),1.0,22.9+3.7*sin(k*pi/5)) for k in range(10)],[range(10)],"liso",W)
        L.caja(-4.6,4.6,59.4,68.6,33,37.6,"sillar",P1); L.torno(0,64,[(5.8,37.6),(2.9,47.2),(2.9,53),(0,71)],8,"sillar",P2,False)
        L.caja(-7,.8,101,133,ZB-F,9,"sillar",P1); L.dos_aguas(-7,.8,101,133,9,6,"pizarra",TECHO,.2,.2,P1,"sillar")
    # --- cercano
    base(M,h,F)
    with M.en(*org):
        S="sillar"
        # escalinata y atrio
        M.escalinata(-12,12,-5.2,0.2,-2.4,0,9,S,P3,ZB-F)
        for s in (-1,1):
            with M.en(espejo=s<0):
                # ---- torre: portada y tres cuerpos separados por balaustradas, reloj y aguja calada
                with M.en(tx,cy):
                    def e1(a): estribos(M,w,0,Z1,1.7,1.0); portada(M,w/2,0,4.8,14.2,0,3,P2,timpano=False,al=6.0); frontis(M,w/2,4.8,14.2,11.2,2.95,21)
                    cuerpo(M,0,0,w,0,Z1,lambda a:[h_ojiva(w/2,0,4.8,14.2,5,prof=.1,mat=None)],caras=(0,1),extra=e1)
                    def e2(a):
                        estribos(M,w,Z1,Z2,1.5,.8); pretil(M,0,w,-.5,Z1+.1,1.05)
                        for x,q in ((-1.75,4.7),(0,6.5),(1.75,4.7)): vitral(M,w/2+x,18.4,1.2,q,.48)
                    cuerpo(M,0,0,w,Z1,Z2,lambda a:[h_ojiva(w/2,17.9,6.3,10.3,6,prof=.5,mat=S,col=P1,marco=.35,sal=.25,cmarco=P3)],caras=(0,1),extra=e2)
                    cuerpo(M,0,0,w,Z1,Z2,lambda a:[],caras=(2,3))
                    def e3(a):
                        estribos(M,w,Z2,Z3,1.35,.6); pretil(M,0,w,-.5,Z2+.1,1.15); [M.caja(x-.85,x+.85,.45,.9,33+1.35*k,33.25+1.35*k,S,P2,"taidb") for x in (2.8,5.1,7.4) for k in range(3)]
                    cuerpo(M,0,0,w,Z2,Z3,lambda a:[ven(x,32.1,1.7,5.7,0,0,.24,.95,n=2) for x in (2.8,5.1,7.4)]+[h_circ(x,39.4,.6,8,prof=.3,mat="vidrio",col=VITRAL) for x in (3.95,6.25)],extra=e3)
                    def e4(a):
                        estribos(M,w,Z3,Z4,1.2,.45); pretil(M,0,w,-.5,Z3+.1,1.15); M.marco(limpia(ojiva(w/2,47.5,6.0,7.9,4)[0]),.34,0,.4,S,P3)
                    cuerpo(M,0,0,w,Z3,Z4,lambda a:[ven(x,43.6,1.5,3.6,0,1,.2,.45,n=2) for x in (3.95,6.25)],extra=e4)
                    for z in (Z1,Z2,Z3,Z4): M.cornisa(rect(-w/2,w/2,-w/2,w/2),z-.55,.65,.7,S,P3)
                    M.poligono(rect(-w/2,w/2,-w/2,w/2),Z4+.1,S,P2)
                    for a in range(4):
                        with M.en(giro=a*90):
                            reloj(M,0,50.2,2.15,-w/2-.02); M.gablete(-2.5,2.5,Z4+.1,5.5,-w/2+.1,1.1,S,P1,[h_rect(0,58.3,.7,1.2,prof=.35,mat="vidrio",col=VITRAL)],.34,2,1.2,pico=0)
                            M.pinaculo(w/2-.55,w/2-.55,55.4,2.0,12.2,S,P2,True)
                            for x in (-3.55,3.55): M.pinaculo(x,-w/2+.6,Z4,.85,6.6,S,P3)
                            with M.en(giro=45): M.pinaculo(0,-4.75,Z4,1.0,9.2,S,P3)
                    # aguja: ocho caras inclinadas con tracerias, buhardas y una corona de pinaculos
                    ZA=79.4; R0=4.45; ap=lambda z:R0*cos(pi/8)*(1-(z-Z4)/(ZA-Z4)); M.aguja(0,0,Z4,ZA,R0,8,S,P2,7,t=1.05)
                    for a in range(8):
                        with M.en(giro=45*a):
                            if a%2: M.gablete(-1.1,1.1,61.4,4.3,-4.15,1.6,S,P1,[],.22,pico=0); M.caja(-1.1,1.1,-4.15,-2.8,Z4,61.4,S,P1,"ba"); M.plano(-.5,.5,58.2,62.6,-4.2,"vidrio",VITRAL)
                            for x,z,q,e in ((-.62,59.4,.75,5.4),(.62,59.4,.75,5.4),(0,68.6,.6,3.4)): p=limpia(ojiva(x*(1 if a%2==0 else .9),z,q,e,2)[0]); M.malla([(u,-ap(v)-.05,v) for u,v in p],[range(len(p))],"vidrio",VITRAL)
                            M.malla([(.55*cos(j*pi/4),-ap(66.6+.55*sin(j*pi/4))-.05,66.6+.55*sin(j*pi/4)) for j in range(8)],[range(8)],"vidrio",VITRAL)
                            with M.en(giro=22.5): M.pinaculo(0,-1.95,68.8,.55,4.2,S,P3)
                    M.cruz(0,0,ZA-.3,TOPE-ZA+.3,"metal",BRONCE,.3)
                M.marca('torre')
                # ---- nave: siete tramos y dos del coro
                T=[(11+6.571*i,6.571) for i in range(7)]+[(71+6.5*i,6.5) for i in range(2)]
                for y,a in T:
                    with M.en(18.4,y,0,90):
                        M.muro(rect(0,a,0,ALA),[ven(a/2,6.7,2.9,6.3,1,1,.32)],0,S,P1); M.gablete(a/2-2.4,a/2+2.4,ALA-.2,4.6,-.12,1.4,S,P1,[],.28,0,pico=0); ojo(M,a/2,15,.55,-.16)
                    with M.en(13,y,0,90): M.muro(rect(0,a,15,17.6),[],0,S,P1)
                    with M.en(7.5,y,0,90): M.muro(rect(0,a,19,NAVE),[ven(a/2,19.5,3.6,8.0,1,2,0)],0,S,P1)
                    contrafuerte(M,y)
                    # buharda triangular del tejado
                    v=y+a/2; M.cara([(5.9,v-.8,31.5),(5.9,v+.8,31.5),(5.9,v,33.2)],"vidrio",VITRAL); [M.cara(q,"pizarra",TECHO) for q in ([(5.9,v,33.2),(5.9,v+.95,31.3),(4.3,v,33.2)],[(5.9,v-.95,31.3),(5.9,v,33.2),(4.3,v,33.2)])]
                contrafuerte(M,83.9)
                for y0,y1 in ((11,57),(71,84)):
                    M.cara([(18.6,y0,ALA+.1),(18.6,y1,ALA+.1),(13,y1,15.2),(13,y0,15.2)],"pizarra",TECHO); M.cara([(13.3,y0,17.5),(13.3,y1,17.5),(7.5,y1,19.2),(7.5,y0,19.2)],"pizarra",TECHO)
                    with M.en(7.5,y0,0,90): M.cornisa([(0,0),(y1-y0,0)],NAVE-.5,.6,.55,S,P3,False); pretil(M,0,y1-y0,-.5,NAVE+.1,1.0,1.8)
                    with M.en(18.4,y0,0,90): M.cornisa([(0,0),(y1-y0,0)],ALA-.4,.5,.35,S,P3,False); M.cornisa([(0,0),(y1-y0,0)],4.3,.45,.3,S,P3,False)
                M.marca('tramos')
                # ---- crucero
                with M.en(18.4,57,0,90):
                    a=14; M.muro(rect(0,a,0,NAVE),[h_ojiva(7,0,7.6,14.6,5,prof=.1,mat=None),h_circ(7,22.2,3.6,24,prof=.7,col=VITRAL,marco=.6,cmarco=P3,sal=.3)],0,S,P1); portada(M,7,0,7.6,14.6,0,4,P2,timpano=False,al=6.5); roseton(M,7,22.2,3.6,0,S,P3,ligero=True); frontis(M,7,7.6,14.6,9.4,6.1,20.6)
                    M.marco(limpia(ojiva(7,17.2,9.4,10.8,6,.9)[0]),.4,0,.4,S,P3); pretil(M,1.6,a-1.6,-.5,NAVE+.1,1.0)
                    M.gablete(1.2,a-1.2,NAVE,10.2,.1,.9,S,P1,[h_circ(7,33.2,1.6,12,prof=.4,mat="vidrio",col=VITRAL,marco=.35,cmarco=P3,sal=.2)],.5,5,1.6,pico=0); roseton(M,7,33.2,1.6,.1,S,P3,6,.35,ligero=True); estribos(M,a,0,26,1.7,.6); M.cornisa([(0,0),(a,0)],16.4,.6,.35,S,P3,False); M.cornisa([(0,0),(a,0)],NAVE-.6,.65,.45,S,P3,False)
                    for x in (.7,a-.7): M.pinaculo(x,.4,25.4,1.8,13,S,P2,True); M.pinaculo(x+(1.35 if x<7 else -1.35),.1,26.6,1.0,7.4,S,P3)
                for y,g in ((57,0),(71,180)):
                    with M.en(7.5 if g==0 else 18.4,y,0,g): M.muro(rect(0,10.9,13,NAVE),[ven(5.4 if g==0 else 5.5,19.4,3.2,7.7,1,2)],0,S,P1); M.cornisa([(0,0),(10.9,0)],NAVE-.5,.6,.5,S,P3,False)
        with M.en(18.4,57,0,90): M.dos_aguas(0,14,.9,35.9,NAVE+.2,CUM-NAVE-.3,"pizarra",TECHO,.35,.25)
        M.marca('crucero')
        # ---- cuerpo central de la fachada
        with M.en(0,1.2):
            M.muro(rect(-8.2,8.2,0,Z2),[h_ojiva(0,0,8.4,15,6,prof=.1,mat=None),h_circ(0,22.9,3.75,28,prof=.8,col=VITRAL,marco=.7,cmarco=P3,sal=.35)],0,S,P1); portada(M,0,0,8.4,15,0,5,P2,al=6.4); roseton(M,0,22.9,3.75,0,S,P3,14,.8,ligero=True); frontis(M,0,8.4,15,9.2,7.3,21.2)
            M.marco(limpia(ojiva(0,16.7,10.2,11.6,6,.9)[0]),.45,0,.45,S,P3); M.cornisa([(-8.2,0),(8.2,0)],Z2-.55,.65,.6,S,P3,False); M.cornisa([(-8.2,0),(8.2,0)],Z1-.5,.5,.3,S,P3,False); pretil(M,-8.2,8.2,-.5,Z2+.1,1.15)
            M.gablete(-6.4,6.4,Z2,9.0,.5,.9,S,P1,[h_circ(0,34.6,1.5,12,prof=.4,mat="vidrio",col=VITRAL,marco=.35,cmarco=P3,sal=.2)],.5,6,1.8,pico=0); roseton(M,0,34.6,1.5,.5,S,P3,6,.35,ligero=True)
            for x in (-7.9,7.9): M.caja(x-.55,x+.55,-.6,0,0,Z2,S,P2,"ba"); M.pinaculo(x,-.1,Z2,1.1,4.6,S,P2,True)
        M.dos_aguas(-7.5,7.5,2.4,84,NAVE+.2,CUM-NAVE-.2,"pizarra",TECHO,.4,.25)
        for i in range(17):
            y=10+4.6*i
            if not 58<y<70: M.torno(0,y,[(.2,CUM-.1),(.05,CUM+1.1)],4,"metal",c("#4c4f50"),False)
        M.marca('centro')
        # ---- aguja del crucero: cuerpo con cuatro gabletes, linterna abierta y piramide
        with M.en(0,64):
            q=9.2; cuerpo(M,0,0,q,31,37.6,lambda a:[]); M.cornisa(rect(-q/2,q/2,-q/2,q/2),37.1,.6,.4,S,P3); M.torno(0,0,[(6.2,37.6),(2.95,47.2)],8,"pizarra",TECHO,False)
            for a in range(4):
                with M.en(giro=90*a): M.gablete(-3.5,3.5,37.6,8.0,-q/2+.1,1.2,S,P1,[ven(0,38.3,2.7,5.2,1,0,.22,.5,n=2)],.32,3,1.2,pico=0); [M.cara(l,"pizarra",TECHO) for l in ([(-3.4,-3.4,37.6),(0,-3.4,45.4),(0,-2.2,45.4),(-3.4,-1.5,37.6)][::-1],[(3.4,-3.4,37.6),(0,-3.4,45.4),(0,-2.2,45.4),(3.4,-1.5,37.6)])]; M.pinaculo(q/2-.4,q/2-.4,36.6,1.4,9.6,S,P2,True)
            M.torno(0,0,[(3.05,46.9),(3.15,47.2),(3.15,47.6),(2.6,47.6)],8,S,P3,False); M.torno(0,0,[(2.5,52.2),(3.05,52.2),(3.2,52.6),(3.2,53),(2.6,53)],8,S,P3,False); M.poligono(regular(0,0,2.7,8,22.5),52.25,S,P2,True); M.poligono(regular(0,0,2.8,8,22.5),47.55,S,P2)
            for a in range(8):
                with M.en(giro=45*a):
                    M.gablete(-1.05,1.05,52.8,3.0,-2.95,.5,S,P3,[],.16,pico=0); M.marco([(.8*cos(pi*k/4),50.9+1.1*sin(pi*k/4)) for k in range(5)],.22,-2.4,.3,S,P3,False)
                    with M.en(giro=22.5): M.caja(-.2,.2,-2.95,-2.5,47.5,52.3,S,P2,"bt"); M.pinaculo(0,-3.25,51.8,.5,4.6,S,P2)
            M.aguja(0,0,53,69.6,2.75,8,S,P2,9,t=.75); M.torno(0,0,[(0,68.9),(.36,69.4),(0,69.9)],6,"metal",BRONCE); M.cruz(0,0,69.5,2.7,"metal",BRONCE,.14)
        M.marca('aguja')
        # ---- abside y girola
        with M.en(0,84):
            for k in range(5):
                with M.en(giro=18+36*k+90):
                    b=7.5*cos(pi/10); a=2*7.5*sin(pi/10)
                    with M.en(-a/2,-b): M.muro(rect(0,a,19,NAVE),[ven(a/2,19.6,2.6,7.9,1,2,0)],0,S,P1); M.cornisa([(0,0),(a,0)],NAVE-.5,.6,.55,S,P3,False)
                    b=17.9*cos(pi/10); a=2*17.9*sin(pi/10)
                    with M.en(-a/2,-b): M.muro(rect(0,a,0,ALA),[ven(a/2+q,6.7,2.4,6.2,1,1) for q in (-2.1,2.1)],0,S,P1); M.gablete(a/2-4.2,a/2+4.2,ALA-.2,5,-.12,1.4,S,P1,[],.3,2,pico=0); ojo(M,a/2,15.4,.9,-.16)
                if 0<k:
                    with M.en(giro=36*k-90): contrafuerte(M,0,giro=90)
            M.torno(0,0,[(18.1,ALA+.1),(13,15.2),(13,17.5),(13.3,17.5),(7.2,19.2)],5,"pizarra",TECHO,False,0,180); M.torno(0,0,[(7.9,NAVE),(0,CUM)],5,"pizarra",TECHO,False,0,180)
        M.marca('abside')
        # ---- capilla votiva
        def tramo(x0,x1,y0,y1,z,hh,eje):
            """Nave pequena: muros con ojivas y cubierta."""
            for g,o,l,ab in ((0,(x0,y0),x1-x0,eje=="y"),(90,(x1,y0),y1-y0,eje=="x"),(180,(x1,y1),x1-x0,eje=="y"),(270,(x0,y1),y1-y0,eje=="x")):
                with M.en(*o,0,g):
                    n=1 if ab else max(1,int(l/6)); M.muro(rect(0,l,0,z),[ven(l*(i+.5)/n,1.8,1.8,z*.68,0,0,0,n=2) for i in range(n)],0,S,P1)
                    if ab: M.gablete(0,l,z,hh+.4,-.1,.7,S,P1,[],.3,0,1.1,pico=0)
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
        g=.6; M.caja(16.6,18.95,-g,g,0,12.4,S,P1,"bi"); M.caja(16.9,18.5,-g*.85,g*.85,12.4,15.6,S,P1,"bi"); M.pinaculo(17.7,0,15.6,1.25,5,S,P2,True)
        M.caja(12.2,13.7,-g*.8,g*.8,14.6,19.4,S,P1,"b"); M.pinaculo(12.95,0,19.4,1.25,4.4,S,P2)
        M.caja(7.4,8.1,-g*.8,g*.8,19,29.2,S,P1,"bit"); M.pinaculo(8.0,0,29.2,.75,4.4,S,P3)
        for x0,za,x1,zb,e in ((17,15.2,13.4,18.4,.8),(12.6,18.8,8,24,1.0)):
            n=2; l=[(x1+(x0-x1)*t,zb-e+(za-zb)*t-(1.5*(1-t)**2+.0)) for t in (i/n for i in range(n+1))]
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
