"""Centro historico: San Francisco, Carondelet, Catedral, la Compania, Santo Domingo y Teatro Sucre."""
from hitos_base import *
from hitos_goticos import ccw, base
CAL=c("#f3efe6"); AND=c("#a09a8f"); AND2=c("#8b857a"); AND3=c("#b8b2a5"); VEN=c("#2a333b"); VERDE=c("#47795a"); VERDE2=c("#67937a"); MAD=c("#5b3b25"); TJ=c("#9d5c43"); W=c("#343b42")
S="sillar"; MU="muro"
def mundo(org, l):
    R=Matrix.Rotation(radians(org[3]),4,'Z'); return [(org[0]+p[0],org[1]+p[1]) for p in (R@Vector((x,y,0)) for x,y in l)]
def varc(x,z,w,h,m=.22,cm=AND3,mx=1,mz=2,prof=.45,n=6,cmon=None,**k): return h_arco(x,z,w,h,n,prof=prof,col=VEN,marco=m,sal=.12,cmarco=cm,mx=mx,mz=mz,gm=.07,cmon=cmon or c("#d9d2c2"),mmon="muro",jamba=cm,**k)
def vrec(x,z,w,h,m=.2,cm=AND3,mx=1,mz=2,prof=.45,cmon=None,**k): return h_rect(x,z,w,h,prof=prof,col=VEN,marco=m,sal=.12,cmarco=cm,mx=mx,mz=mz,gm=.07,cmon=cmon or c("#d9d2c2"),mmon="muro",jamba=cm,**k)
def puerta(x,z,w,h,m=.3,cm=AND3,arco=True,prof=.6,n=8,**k):
    f=h_arco if arco else h_rect; a=(x,z,w,h)+((n,) if arco else ()); return f(*a,prof=prof,mat=MU,col=MAD,marco=m,sal=.16,cmarco=cm,jamba=cm,mx=1,gm=.08,cmon=c("#3d2617"),mmon=MU,**k)
def lado(M, x, y, giro, l, z0, z1, hue=(), mat=MU, col=CAL, corn=0, ccol=None, zoc=0):
    """Pared recta con cornisa y zocalo de piedra opcionales."""
    with M.en(x,y,0,giro):
        M.muro(rect(0,l,z0,z1),hue,0,mat,col)
        if corn: M.cornisa([(0,0),(l,0)],z1-corn,corn,corn*.8,mat if ccol is None else MU,ccol or col,False)
        if zoc: M.caja(0,l,-.1,0,z0,z0+zoc,S,AND,"ba")
def reparte(l, n, m=0): return [m+(l-2*m)*(i+.5)/n for i in range(n)]
def campanario(M, x,y,z,w,cuerpos,hue,remate,trim=CAL,col=CAL,pil=.5):
    """Torre: lista de (alto, ancho). Devuelve la cota superior."""
    with M.en(x,y):
        for h,a in cuerpos:
            for g in range(4):
                with M.en(giro=90*g):
                    with M.en(-a/2,-a/2):
                        M.muro(rect(0,a,z,z+h),hue(a,z,h),0,MU,col)
                        for q in (0,a-pil): M.caja(q,q+pil,-.16,0,z,z+h-.6,MU,trim,"ba")
            M.cornisa(rect(-a/2,a/2,-a/2,a/2),z+h-.7,.8,.55,MU,trim); M.poligono(rect(-a/2,a/2,-a/2,a/2),z+h+.1,MU,trim); z+=h
        remate(M,z,cuerpos[-1][1])
    return z
def cupula_teja(M, x,y,z,r,h,tam,n=16,col=VERDE,nerv=CAL,lint=2.6,ventanas=True,col_t=CAL):
    """Cupula vidriada de tejuela verde sobre tambor blanco."""
    M.cupula(x,y,z,r,h,n,"teja",col,7,tambor=tam,mat_t=MU,col_t=col_t,nervios=8,mat_n=MU,col_n=nerv,linterna=lint)
    if ventanas and tam>1.5:
        for k in range(8):
            with M.en(x,y,0,45*k): b=r*1.02*cos(pi/n); w=r*.2; M.marco([(-w/2,z+tam*.2),(w/2,z+tam*.2),(w/2,z+tam*.7),(-w/2,z+tam*.7)],.14,-b,.12,MU,nerv); M.plano(-w/2,w/2,z+tam*.2,z+tam*.7,-b-.03,"luz_ventana",VEN)
def par_columnas(M, xs, y, z0, z1, r, col=AND3, orden="jonico", n=10):
    for x in xs: M.columna(x,y,z0,z1,r,S,col,n,orden)
# ------------------------------------------------------------------ San Francisco
def san_francisco(M, L, h):
    F=-1.6; zb=h["suelo_min"]-1.5-F; org=(15.17,-24.52,F,60)
    with L.en(*org):
        L.caja(-13.6,12.1,0,57.5,zb,10,MU,CAL); L.caja(-18.4,-13.6,47,57.5,zb,9,MU,CAL); L.caja(-6.5,6.5,2,57,10,13.5,MU,CAL); L.dos_aguas(-6.5,6.5,2,57,13.5,3.6,"teja",TJ,.4,.3,CAL)
        L.caja(12.1,58,0,13.5,zb,10,MU,CAL); L.cuatro_aguas(12.1,58,0,13.5,10,3.2,"teja",TJ,.5,.3); L.plano(-13.6,12.1,0,8,-.08,S,AND); L.plano(-4.8,4.8,8,16,-.08,S,AND); L.plano(-1.6,1.6,0,5.4,-.16,MU,MAD)
        for x in (-9.2,8.6):
            L.caja(x-3.6,x+3.6,0,7.2,10,22,MU,CAL); L.torno(x,3.6,[(4.6,22),(0,26.5)],4,"teja",TJ,False)
            for g in (0,1,3):
                with L.en(x,3.6,0,90*g): [L.plano(q-.7,q+.7,17,20.4,-3.68,"liso",W) for q in (-1.5,1.5)]
        L.caja(-16,49,-4.4,0,zb,0,S,AND); L.torno(0,-4.4,[(5.6,zb+1),(5.6,-1.9),(1.7,0),(0,0)],6,S,AND3,False,180,180); L.torno(0,38,[(5,13.5),(5,17),(3.5,19.6),(0,21)],8,"teja",TJ,False)
        for i in range(10): L.plano(16+4.2*i,17.2+4.2*i,6,8.2,-.08,"liso",W); L.plano(16+4.2*i,17.2+4.2*i,1.5,3.7,-.08,"liso",W)
    with M.en(*org):
        # atrio: muro de contencion, pretil con bolas y escalinata circular
        AX=49; M.caja(-16,AX,-4.4,0.2,zb,0,S,AND3,"ba")
        for x0,x1 in ((-16,-4.2),(4.2,AX)):
            M.caja(x0,x1,-4.45,-4.05,0,.85,S,AND,"b"); M.caja(x0-.05,x1+.05,-4.55,-3.95,.85,1.02,S,AND3,"")
            for i in range(int((x1-x0)/5.8)+1): x=x0+.3+i*(x1-x0-.6)/int((x1-x0)/5.8); M.cajac(x,-4.25,0,.65,.65,1.35,S,AND3); M.torno(x,-4.25,[(.12,1.35),(.3,1.6),(.3,1.8),(0,2.05)],8,S,AND3)
        for i in range(7): x=9+5.6*i; M.marco([(x-.75,zb+2.2),(x+.75,zb+2.2),(x+.75,-1.2),(x+.5,-.75),(x-.5,-.75),(x-.75,-1.2)],.2,-4.4,.1,S,AND2); M.muro([(x-.75,zb+2.2),(x+.75,zb+2.2),(x+.75,-1.2),(x+.5,-.75),(x-.5,-.75),(x-.75,-1.2)],y=-4.43,mat=MU,col=MAD)
        M.gradas_curvas(0,-4.4,1.7,5.8,-2.4,0,10,20,S,AND3,180,180,zb); M.gradas_curvas(0,-4.42,.01,1.6,-.02,.02,1,14,S,AND,180,180)
        # ---- portada central de piedra
        a=4.9
        with M.en(0,-.7):
            M.muro(rect(-a,a,0,8.2),[puerta(0,0,3.1,5.4,.45,AND3)],0,S,AND); M.muro(rect(-a,a,8.2,15.4),[varc(0,9.6,2.5,4.4,.35,AND3)],0,S,AND)
            for x in (-a,a): M.caja(*sorted((x,x*.97)),0,.9,0,15.4,S,AND,"ba")
            for z0,z1,o,r in ((0,7.2,"toscano",.36),(8.6,14.0,"jonico",.3)):
                for s in (-1,1):
                    for x in (2.75,3.95): M.cajac(s*x,-.55,z0,1.0,1.1,1.0,S,AND2); M.columna(s*x,-.55,z0+1.0,z1,r,S,AND3,12,o); 
                    if z0==0: [M.torno(s*x,-.55,[(r*.95,z),(r*1.3,z+.06),(r*1.3,z+.36),(r*.95,z+.42)],10,S,AND2,False) for x in (2.75,3.95) for z in (2.3,3.5,4.7)]
                M.caja(-a,a,-1.1,0,z1,z1+.5,S,AND,"a"); M.cornisa([(-a,-1.1),(a,-1.1)],z1+.5,.6,.45,S,AND3,False); M.poligono(rect(-a-.3,a+.3,-1.5,0),z1+1.1,S,AND3)
            M.fronton(-2.1,2.1,14.0,1.2,-.35,0,S,AND3,.2,AND)
            for i in range(7): z=.25+1.05*i; [M.caja(*sorted((s*1.95,s*2.3)),-.22,0,z,z+.6,S,AND2,"a") for s in (-1,1)]
            # atico con cartela y piramides
            M.muro([(-3.2,15.1),(3.2,15.1),(2.9,16.6),(1.6,17.0),(1.2,18.2),(0,18.7),(-1.2,18.2),(-1.6,17.0),(-2.9,16.6)],[h_rect(0,15.9,1.2,1.5,prof=.35,mat=S,col=AND2,marco=.16,sal=.1,cmarco=AND3)],-.3,S,AND,1.0,True)
            for x in (-4.4,-3.6,3.6,4.4): M.pinaculo(x,-.6,15.1,.6,2.6,S,AND3)
            M.cruz(0,.1,18.7,1.5,S,AND3,.18)
        # ---- cuerpos bajos de las torres: silleria almohadillada abajo, cal arriba
        for x0,x1 in ((-13.6,-a),(a,12.1)):
            l=x1-x0; m=l/2; lado(M,x0,0,0,l,0,8.2,[puerta(m,0,1.9,3.8,.3,AND3)] if x0>0 else [vrec(m,1.6,1.4,2.2)],S,AND); lado(M,x0,0,0,l,8.2,14.6,[varc(m,9.6,1.6,3.2)],MU,CAL)
            for i in range(6): M.caja(x0,x1,-.1,0,.35+1.3*i,1.25+1.3*i,S,AND3 if i%2 else AND,"a") if False else [M.caja(p,q,-.1,0,.3+1.3*i,1.3+1.3*i,S,AND3,"a") for p,q in ((x0,x0+1.1),(x1-1.1,x1))]
            M.cornisa([(x0,0),(x1,0)],7.6,.7,.45,S,AND3,False); M.cornisa([(x0,0),(x1,0)],14.0,.7,.5,S,AND3,False)
            for p,q in ((x0,x0+.7),(x1-.7,x1)): M.caja(p,q,-.14,0,8.3,14.0,S,AND3,"ba")
            M.caja(x0,x1,.02,7.6,0,8.2,S,AND,"bft"); M.caja(x0,x1,.02,7.6,8.2,14.6,MU,CAL,"bf")   # costados de la torre
            for z in (7.6,14.0): M.caja(*((x0-.4,x0) if x0<0 else (x1,x1+.4)),-.45,7.6,z,z+.58,S,AND3,"d" if x0<0 else "i")
        # ---- campanarios bajos
        def rem(M,z,w):
            M.balaustrada(-w/2,w/2,-w/2,z+.1,.8,MU,CAL,.55)
            for sx in(-1,1):
                for sy in(-1,1): M.pinaculo(sx*(w/2-.3),sy*(w/2-.3),z+.1,.6,2.3,MU,CAL)
            q=w*.62; [lado(M,*o,g,q,z,z+2.4,[h_arco(q/2,z+.5,1.0,1.5,6,prof=.3,col=VEN,marco=.14,cmarco=CAL)]) for g,o in ((0,(-q/2,-q/2)),(90,(q/2,-q/2)),(180,(q/2,q/2)),(270,(-q/2,q/2)))]
            M.cornisa(rect(-q/2,q/2,-q/2,q/2),z+2.1,.5,.35,MU,CAL); M.torno(0,0,[(q*.74,z+2.55),(q*.60,z+3.5),(q*.32,z+4.5),(q*.1,z+5.3),(0,z+5.4)],4,"teja",TJ,False,45); M.torno(0,0,[(.2,z+5.2),(.28,z+5.5),(0,z+5.9)],8,MU,CAL); M.cruz(0,0,z+5.8,1.3,"metal",NEGRO,.1)
        for x,w in ((-9.25,7.4),(8.5,7.0)): campanario(M,x,w/2+.1,14.6,w,[(6.6,w)],lambda a,z,hh:[h_arco(q,z+1.2,1.35,3.9,8,prof=.8,mat=MU,col=c("#20242a"),marco=.2,sal=.12,cmarco=CAL) for q in (a*.32,a*.68)],rem)
        # ---- naves, crucero y cabecera
        for s,xx in ((-1,-13.6),(1,12.1)):
            y0=7.6 if s<0 else 13.5; l=57.5-y0; hue=[varc(q,5.4,1.5,2.6) for q in reparte(l,8,2)]
            lado(M,xx,57.5 if s<0 else y0,270 if s<0 else 90,l,0,10,hue,corn=.5,zoc=1.0)
            M.cara([(xx+s*.4,y0-6*0,9.95),(xx+s*.4,57.5,9.95),(s*6.4,57.5,11.7),(s*6.4,y0,11.7)] if s>0 else [(xx+s*.4,57.5,9.95),(xx+s*.4,y0,9.95),(s*6.4,y0,11.7),(s*6.4,57.5,11.7)],"teja",TJ)
            lado(M,s*6.5,57 if s<0 else 7,270 if s<0 else 90,50,11.4,14.2,[vrec(q,12.1,1.1,1.3,.14,mx=0,mz=1) for q in reparte(50,9)],corn=.4)
        M.dos_aguas(-6.5,6.5,1.2,57.3,14.2,3.7,"teja",TJ,.5,testero=CAL); lado(M,12.1,57.5,180,25.7,0,10,[vrec(q,5,1.3,2) for q in (5,20)],corn=.5); lado(M,6.5,57.4,180,13,10,14.2)
        for g,o,l in ((0,(-18.4,47),4.8),(270,(-18.4,57.5),10.5),(180,(-13.6,57.5),4.8)): lado(M,*o,g,l,0,9,[vrec(l/2,4.6,1.2,1.8)],corn=.5)
        M.cuatro_aguas(-18.4,-13.6,47,57.5,9,1.3,"teja",TJ,.4)
        for g,o in ((0,(-8,33)),(180,(8,45))): lado(M,*o,g,16,10,15.4,corn=.5)
        for g,o in ((90,(8,33)),(270,(-8,45))): lado(M,*o,g,12,10,15.4,[varc(6,11.4,1.6,2.8)],corn=.5)
        M.poligono(rect(-8,8,33,45),15.4,"teja",TJ); cupula_teja(M,0,39,15.3,5.4,3.6,2.2,16,TJ,CAL,1.9)
        # ---- ala del convento hacia la plaza
        x0,x1,d=12.1,58,13.5; l=x1-x0; n=11; q=reparte(l,n,1.6)
        lado(M,x0,0,0,l,0,10.2,[vrec(x,6.1,1.2,2.0,.2) for x in q]+[puerta(x,0,2.0,3.6,.3) if i in (2,8) else vrec(x,1.6,1.2,1.9,.2) for i,x in enumerate(q)],corn=.6,ccol=CAL,zoc=1.1)
        with M.en(x0+q[2],0): M.fronton(-1.9,1.9,4.7,1.0,-.35,0,S,AND3,.2,AND); par_columnas(M,(-1.55,1.55),-.35,.0,4.4,.2,n=8)
        lado(M,x1,0,90,d,0,10.2,[vrec(q,z,1.2,1.9) for q in (3.5,10) for z in (1.6,6.1)],corn=.6,zoc=1.1); lado(M,x1,d,180,l,0,10.2,[vrec(q,6.1,1.2,1.9) for q in reparte(l-4,8,1.6)]+[varc(q,.6,2.4,3.6,.25,mx=0,mz=0,prof=.9) for q in reparte(l-4,10,1)],corn=.6)
        M.cuatro_aguas(x0-.1,x1,0,d,10.2,3.3,"teja",TJ,.6); M.caja(x0,x1,-.13,0,4.7,4.95,S,AND3,"a")
        p=rect(-13.6,x1,-.05,.3)
        for l_ in (rect(-13.6,12.1,0,57.5),rect(12.1,58,0,13.5),rect(-18.4,-13.6,47,57.5)): M.moldura(l_,[(.12,zb),(.12,-.05),(0,0)],S,AND)
    q=[(5.8*cos(radians(a)),-4.4+5.8*sin(radians(a))) for a in range(180,361,30)]
    return dict(frente=330,colision=[mundo(org,l) for l in (rect(-13.6,12.1,0,57.5),rect(-18.4,-13.6,47,57.5),rect(12.1,58,0,13.5),rect(-16,49,-4.5,0),q)],vistas=[(32,18,1,None),(0,3,.5,mundo(org,[(-1,0)])[0]+(8,)),(-28,38,1,None)])
# ------------------------------------------------------------------ Carondelet
def bandera(M, x,y,z,a,h):
    """Tricolor del Ecuador (amarillo doble, azul, rojo) ondeando, con escudo."""
    f=[c("#ef3340"),c("#0a4ea2"),c("#ffd100")]; zs=(0,.25,.5,1); n=10; P=lambda i,t:(x+a*i/n*.96,y-.16*a*sin(i*.75)*(i/n)**.6,z+h*t-.10*a*(i/n)**2)
    for k in range(3):
        G=[[P(i,zs[k]) for i in range(n+1)],[P(i,zs[k+1]) for i in range(n+1)]]; M.superficie(G,"liso",f[k],doble=.01)
    for s in (1,-1): e=[P(5,.5)[0],P(5,.5)[1],P(5,.5)[2]]; M.malla([(e[0]+.1*a*cos(t),e[1]-s*.05,e[2]+.17*h*sin(t)*1.1) for t in (2*pi*i/10 for i in range(10))],[tuple(range(10))[::s]],"liso",c("#8a6a3a"))
def carondelet(M, L, h):
    F=.4; zb=h["suelo_min"]-1.5-F; RT=1.4; org=(12.35-.7705*RT,-9.65+.6374*RT,F,50.4); Ri=Matrix.Rotation(-radians(50.4),4,'Z'); hue2=[p if (Ri@Vector((p[0]-12.35,p[1]+9.65,0))).y>1.4 else [p[0]-.7705*RT,p[1]+.6374*RT] for p in h['huellas'][0]]; h=dict(h,huellas=[hue2]); X=37.9; ZT=4.3; ZC=9.5; ZH=15.6; G=4.2; BL=c("#f7f5ef"); alas=((-37.9,-21.2,32),(-2.8,8,29),(22.2,37.8,30))
    with L.en(*org):
        L.caja(-X,X,0,G,zb,ZT,S,AND2); L.caja(-X,X,G,16.5,zb,ZH,MU,BL); L.caja(-X,X,0,G,ZC-.6,ZC+.9,MU,BL,""); L.cuatro_aguas(-X,X,G,16.5,ZH,2.6,"teja",TJ,.2,.2)
        for x0,x1,y1 in alas: L.caja(x0,x1,16.5,y1,zb,ZH-1,MU,BL); L.poligono(rect(x0,x1,16.5,y1),ZH-.4,"teja",TJ)
        for i in range(24):
            x=-X+1.2+i*(2*X-2.4)/23; L.caja(x-.3,x+.3,.2,.8,ZT,ZC-.6,MU,BL,"bta")
            if i<23: L.plano(x+1.1,x+2.2,10.6,13.4,G-.08,"liso",W); L.plano(x+.9,x+2.4,zb+2.4,ZT-1.2,-.08,"liso",MAD if i%2 else W)
        L.caja(-7,7,G-1.6,G,ZC,ZH,MU,BL); L.cara([(-7.6,G-1.7,ZH),(7.6,G-1.7,ZH),(0,G-1.7,ZH+3.2)],MU,BL); L.dos_aguas(-7.6,7.6,G-1.6,12,ZH,3.2,"teja",TJ,0,.1)
        L.caja(-.08,.08,G+1,G+1.16,ZH+3,ZH+11,"metal",BL)
        for k,(a,b) in enumerate(((0,.7),(.7,1.4),(1.4,2.8))): f=[c("#ef3340"),c("#0a4ea2"),c("#ffd100")][k]; z=ZH+8; q=[(0,G+1,z+a),(4.2,G+1,z+a),(4.2,G+1,z+b),(0,G+1,z+b)]; L.cara(q,"liso",f); L.cara(q[::-1],"liso",f)
    with M.en(*org):
        # muro de piedra con covachas abovedadas
        n=15; xs=reparte(2*X,n); lado(M,-X,0,0,2*X,zb,ZT,[h_arco(x,zb+(1.6 if x<X else 1.9),2.7,ZT-.95-zb-(1.6 if x<X else 1.9),8,prof=.8,mat=MU,col=c("#4b3526") if i!=n//2 else c("#2b2018"),marco=.3,sal=.12,cmarco=AND3,jamba=AND2,mx=1,mz=2,gm=.09,cmon=c("#33241a"),mmon=MU) for i,x in enumerate(xs)],S,AND2)
        for x in (-X,X): lado(M,x,G if x<0 else 0,270 if x<0 else 90,G,zb,ZT,(),S,AND2)
        M.cornisa([(-X,G),(-X,0),(X,0),(X,G)],ZT-.45,.5,.3,S,AND3,False); M.poligono(rect(-X-.2,X+.2,-.2,G),ZT,S,AND3)
        # galeria: columnata, entablamento y balcon
        nc=30; paso=(2*X-1.4)/(nc-1); cx=[-X+.7+paso*i for i in range(nc)]
        for x in cx: M.columna(x,.7,ZT,ZC-.75,.27,MU,BL,9,"toscano")
        M.caja(-X,X,.3,1.1,ZC-.75,ZC-.2,MU,BL,""); M.cornisa([(-X,G),(-X,.3),(X,.3),(X,G)],ZC-.25,.45,.45,MU,BL,False); M.poligono(rect(-X-.4,X+.4,-.1,G),ZC+.2,MU,BL); M.poligono(rect(-X,X,.3,G),ZC-.6,MU,BL,True)
        M.balaustrada(-X,X,.35,ZC+.2,1.0,MU,BL,.62,12); M.caja(-X,X,.42,.5,ZT+.85,ZT+.95,"metal",NEGRO,""); M.caja(-X,X,.42,.5,ZT+.1,ZT+.16,"metal",NEGRO,"")
        for x in cx[:-1]:
            for k in range(1,5): u=x+paso*k/5; M.malla([(u-.025,.45,ZT+.1),(u+.025,.45,ZT+.1),(u+.025,.45,ZT+.9),(u-.025,.45,ZT+.9)],[(0,1,2,3)],"metal",NEGRO)
        # cuerpo principal
        def fila(l,n,ex=()): return [vrec(x,z,w,hh,.24,BL,1,2,.4) for i,x in enumerate(reparte(l,n,1.2)) if i not in ex for z,w,hh in ((ZC+.9,1.25,2.9),)]
        lado(M,-X,G,0,2*X,ZT,ZC,[puerta(x+X,ZT,1.5,3.6,.24,BL,False,.45) if i%2==0 else vrec(x+X,ZT+.9,1.4,2.6,.24,BL) for i,x in enumerate([cx[k]+paso/2 for k in range(1,nc-1,2)])],MU,BL)
        for s in (-1,1):
            l=X-7; x0=-X if s<0 else 7; lado(M,x0,G,0,l,ZC,ZH,fila(l,9),MU,BL)
            for x in reparte(l,9,1.2): M.fronton(x0+x-1.05,x0+x+1.05,ZC+4.25,.62,G-.35,G,MU,BL,.13)
            for x in [x0+l*k/9*.93+l*.035 for k in range(10)]: M.caja(x-.24,x+.24,G-.12,G,ZC+.2,ZH-.8,MU,BL,"ba")
            lado(M,s*X,16.5 if s<0 else G,270 if s<0 else 90,12.3,ZT-2,ZH,[vrec(x,z,1.25,2.6,.22,BL) for x in (3,6.2,9.4) for z in (ZT+.9,ZC+.9)],MU,BL)
            M.balaustrada(*sorted((s*7.2,s*X)),G-.2,ZH+.1,1.0,MU,BL,.75,5)
            # remates de los extremos con fronton menor
            M.fronton(*sorted((s*(X-7.5),s*X)),ZH+1.1,1.5,G-.45,G+.2,MU,BL,.25)
        M.cornisa([(-X,16.5),(-X,G),(X,G),(X,16.5)],ZH-.8,.9,.6,MU,BL,False)
        # portico central: columnas de orden mayor, fronton y escudo
        with M.en(0,G-1.7):
            M.poligono(rect(-7,7,0,1.7),ZC+.21,MU,BL); lado(M,-7,1.7,0,14,ZC,ZH,[puerta(x,ZC+.2,1.7,3.8,.26,BL,True,.45) for x in (2.9,7,11.1)],MU,BL)
            for x in (-6.4,-5.3,-2.05,2.05,5.3,6.4): M.columna(x,.45,ZC+.2,ZH-.9,.31,MU,BL,12,"corintio")
            M.caja(-7,7,0,1.7,ZH-.9,ZH-.2,MU,BL,""); M.cornisa([(-7,1.7),(-7,0),(7,0),(7,1.7)],ZH-.2,.5,.4,MU,BL,False); M.fronton(-7.5,7.5,ZH+.6,2.9,-.35,3,MU,BL,.42)
            M.torno(0,.05,[(.0,ZH+.95),(.62,ZH+1.2),(.72,ZH+1.7),(.5,ZH+2.2),(0,ZH+2.35)],10,"metal",ORO,sy=.18)
            for s in (-1,1): M.tubo([(s*.5,.0,ZH+1.2),(s*1.2,.0,ZH+1.25),(s*1.7,.0,ZH+1.6)],[.14,.12,.04],5,"metal",ORO)
        M.dos_aguas(-7.4,7.4,G,15,ZH+.5,2.9,"teja",TJ,.1,.1); lado(M,7.4,15,180,14.8,ZH-1,ZH+.5,(),MU,BL); M.cara([(7.4,15,ZH+.5),(-7.4,15,ZH+.5),(0,15,ZH+3.4)],MU,BL)
        M.cajac(0,G+1.4,ZH+2.6,1.5,1.5,1.5,MU,BL); M.torno(0,G+1.4,[(.13,ZH+4.1),(.07,ZH+12.4)],6,"liso",BL); M.torno(0,G+1.4,[(0,ZH+12.35),(.16,ZH+12.55),(0,ZH+12.75)],6,"metal",ORO); bandera(M,.1,G+1.4,ZH+9.0,4.8,3.1)
        # cubiertas y alas traseras
        M.poligono(rect(-X+.4,X-.4,G+.3,16.3),ZH-.1,MU,BL); M.cuatro_aguas(-X+1,-7.6,G+.9,16.5,ZH+.2,2.2,"teja",TJ,.1); M.cuatro_aguas(7.6,X-1,G+.9,16.5,ZH+.2,2.2,"teja",TJ,.1)
        pr=-X
        for x0,x1,y1 in alas:
            l=y1-16.5; lado(M,x1,16.5,90,l,-1,ZH-1,[vrec(x,z,1.2,2.3,.2,BL) for x in reparte(l,3) for z in (ZT+.8,ZC+.6)],MU,BL,.6); lado(M,x0,y1,270,l,-1,ZH-1,[vrec(x,z,1.2,2.3,.2,BL) for x in reparte(l,3) for z in (ZT+.8,ZC+.6)],MU,BL,.6)
            lado(M,x1,y1,180,x1-x0,-1,ZH-1,[vrec(x,z,1.2,2.3,.2,BL) for x in reparte(x1-x0,4) for z in (ZT+.8,ZC+.6)],MU,BL,.6); M.cuatro_aguas(x0,x1,15.5,y1,ZH-1,2.3,"teja",TJ,.4)
        for x0,x1 in ((-21.2,-2.8),(8,22.2)):
            l=x1-x0; lado(M,x1,16.5,180,l,-1,ZH,[varc(x,z,2.0,3.6,.2,BL,0,0,.8) for x in reparte(l,5) for z in (.2,ZT+.5)]+[vrec(x,ZC+.9,1.2,2.4,.2,BL) for x in reparte(l,5)],MU,BL,.6)
    base(M,h,-.75,S,AND2,.1,0,False)
    return dict(frente=320.4,colision=[ccw(h["huellas"][0])],vistas=[(30,14,1,None),(0,4,1,None),(8,5,.36,(12,-9,10)),(200,42,1,None)])
# ------------------------------------------------------------------ Catedral
def catedral(M, L, h):
    F=1.6; zb=h["suelo_min"]-1.5-F; org=(15.6,15.9,F,144.5); ZN=12.6; ZA=7.6; YA=6.2; Yd=25.2; xt=31.5
    def gallo(M,z): M.torno(0,0,[(.35,z),(.42,z+.35),(0,z+.8)],8,"metal",ORO); M.cruz(0,0,z+.6,1.3,"metal",NEGRO,.09); M.malla([(-.55,0,z+2.0),(-.1,0,z+1.75),(.3,0,z+2.0),(.55,0,z+2.55),(.25,0,z+2.35),(-.1,0,z+2.15),(-.6,0,z+2.6)],[(0,1,2,5,6),(2,3,4,5),(6,5,2,1,0),(5,4,3,2)],"metal",ORO)
    with L.en(*org):
        L.caja(-42,37,0,Yd,zb,ZA,MU,CAL); L.caja(-40,28,YA,Yd,ZA,ZN,MU,CAL); L.cuatro_aguas(-40,28,YA,Yd,ZN,3.6,"teja",TJ,.5,.3); L.caja(37,44,17.8,25,zb,7,MU,CAL); L.caja(-11,40,Yd,58,zb,9,MU,CAL); L.cuatro_aguas(-11,26,Yd,58,9,4,"teja",TJ,.4,.3)
        L.caja(xt-4,xt+4,1,9,ZA,25,MU,CAL); L.torno(xt,5,[(4,25),(4,27),(2.8,30),(0,31.5)],8,"teja",VERDE,False)
        for x,y,r,z in ((-24,15.7,5.2,ZN+1),(0,-3.6,3.9,7.5),(-8,9,2.6,ZN),(10,9,2.6,ZN),(30,46,6,13)): L.torno(x,y,[(r,z-2),(r,z+2),(r*.75,z+2+r*.62),(0,z+2+r*.95)],8,"teja",VERDE,False)
        L.torno(0,-3.6,[(4.2,zb),(4.2,6)],8,MU,CAL,False); L.torno(0,-7,[(9,zb+.8),(9,zb+1.4),(3.4,0),(0,0)],8,S,AND3,False,180,180); L.caja(-42,37,-1.6,0,zb,0,S,AND2)
        for i in range(9): x=-38+7.4*i; L.plano(x-.7,x+.7,3.2,5.8,-.08,"liso",W); L.plano(x-.6,x+.6,ZN-3,ZN-1.2,YA-.08,"liso",W)
        for g in range(4):
            with L.en(xt,5,0,90*g): L.plano(-1,1,16,21,-4.08,"liso",W)
        with L.en(40,Yd+8,0,90): L.plano(0,24,zb,12,-.1,S,AND); L.plano(10.4,13.6,-.4,5,-.2,MU,MAD)
    with M.en(*org):
        # pretil de piedra hacia la plaza
        M.caja(-42.2,-4.6,-1.7,.2,zb,0,S,AND2,"ba"); M.caja(4.6,37,-1.7,.2,zb,0,S,AND2,"ba")
        for a,b in ((-42.2,-4.8),(4.8,37)): M.balaustrada(a,b,-1.65,0,1.05,S,AND3,.8,6)
        for i,x in enumerate((-37,-30,-23,-16,-10,12,18,24)): p=[(x-.7,zb+2.6),(x+.7,zb+2.6),(x+.7,-.95),(x+.4,-.55),(x-.4,-.55),(x-.7,-.95)]; M.muro(p,y=-1.73,mat=MU,col=MAD); M.marco(p,.16,-1.7,.08,S,AND3)
        # nave lateral con contrafuertes y portada, nave mayor
        xs=[-38.6,-33,-27.4,-21.8,-16.2,-10.6,10.6,16.2,21.8]
        lado(M,-42,0,0,69.5,0,ZA,[varc(x+42,2.6,1.5,3.2,.24,AND3) for x in xs],corn=.55,zoc=1.2)
        for x in [-41.4,-35.8,-30.2,-24.6,-19,-13.4,-7.8,7.8,13.4,19,24.6]: M.caja(x-.5,x+.5,-.55,0,0,ZA-1.1,MU,CAL,"ba"); M.cara([(x-.5,-.55,ZA-1.1),(x+.5,-.55,ZA-1.1),(x+.5,0,ZA-.5),(x-.5,0,ZA-.5)],"teja",TJ); M.pinaculo(x,.1,ZA,.55,2.1,MU,CAL)
        M.balaustrada(-42,27.5,-.05,ZA,.8,MU,CAL,.9); M.cara([(-42,.3,ZA+.05),(27.5,.3,ZA+.05),(27.5,YA,ZA+1.9),(-42,YA,ZA+1.9)],"teja",TJ)
        lado(M,-40,YA,0,68,ZA+1,ZN,[varc(x+40,ZN-3.2,1.2,2.1,.2,AND3,0,1) for x in xs[:]+[-5,5]],corn=.6); lado(M,28,YA,90,Yd-YA,0,ZN,[],corn=.6); lado(M,28,Yd,180,68,ZA-2,ZN,[varc(x,ZN-3.2,1.2,2.1,.2,AND3,0,1) for x in reparte(68,7)],corn=.6)
        lado(M,-42,Yd,270,Yd,0,ZA,[varc(x,2.4,1.5,3.2) for x in (5,12.6,20)],corn=.55,zoc=1.2); lado(M,-40,Yd,270,Yd-YA,ZA,ZN,[h_circ((Yd-YA)/2,ZN-2.2,.9,14,prof=.4,col=VEN,marco=.22,cmarco=AND3)],corn=.6); M.poligono(rect(-42,-39.8,0,Yd),ZA,"teja",TJ); lado(M,37,Yd,180,79,0,ZA-.5,[],corn=.4)
        M.dos_aguas(YA,Yd,-28,40,ZN,3.9,"teja",TJ,.6) if False else M.cuatro_aguas(-40,28,YA,Yd,ZN,3.9,"teja",TJ,.6)
        for g,o,l in ((0,(37,17.8),6.9),(90,(43.9,17.8),7.2),(180,(43.9,25),6.9)): lado(M,*o,g,l,0,7,[vrec(l/2,3.4,1.2,1.9)],corn=.4)
        M.cuatro_aguas(37,43.9,17.8,25,7,1.6,"teja",TJ,.4)
        # cupulas de tejuela verde
        for g in range(4):
            with M.en(-24,15.7,0,90*g): lado(M,-5.8,-5.8,0,11.6,ZN-.2,ZN+3.2,[varc(5.8,ZN+1.2,1.3,1.6,.2,AND3,0,1)],corn=.5)
        M.poligono(rect(-29.8,-18.2,9.9,21.5),ZN+3.2,"teja",TJ); cupula_teja(M,-24,15.7,ZN+3.2,5.0,4.6,2.6,16,VERDE,CAL,2.8)
        for x in (-10.6,10.6,19): M.cajac(x,3.2,ZA+.2,4.6,4.6,1.9,MU,CAL); cupula_teja(M,x,3.2,ZA+2.1,2.1,2.0,.9,12,VERDE2,CAL,1.3,False)
        # torre con cupulin y gallo
        def rem(M,z,w):
            for sx in(-1,1):
                for sy in(-1,1): M.pinaculo(sx*(w/2-.35),sy*(w/2-.35),z+.1,.7,2.4,MU,CAL)
            cupula_teja(M,0,0,z+.1,w*.40,w*.42,1.9,12,VERDE,CAL,1.9,True); gallo(M,z+2+w*.42+1.7)
        zt=campanario(M,xt,4.6,0,8.4,[(11.6,8.4),(8.2,7.8),(5.0,6.4)],lambda a,z,hh:([varc(a/2,z+3,1.4,3,.24,AND3),puerta(a/2,z,1.6,2.6,.22,arco=False)][:1] if z==0 else [h_arco(q,z+1.2,1.4,hh-3.0,8,prof=.8,mat=MU,col=c("#20242a"),marco=.2,sal=.12,cmarco=CAL) for q in ((a*.31,a*.69) if hh>6 else (a/2,))]),rem,pil=.7)
        for g in (0,1,3):
            with M.en(xt,4.6,0,90*g): M.malla([(.95*cos(t),-4.24,9.4+.95*sin(t)) for t in (2*pi*k/14 for k in range(14))],[range(14)],MU,c("#f8f5ea")); M.marco([(.95*cos(t),9.4+.95*sin(t)) for t in (2*pi*k/14 for k in range(14))],.18,-4.2,.12,S,AND3); M.cajac(.12,-4.26,9.4,.08,.03,.7,"metal",NEGRO,""); M.caja(-.5,.05,-4.28,-4.25,9.36,9.44,"metal",NEGRO,"")
        # templete de Carondelet: arcos, columnas pareadas, cupula y escalera en abanico
        with M.en(0,-3.6):
            M.poligono(regular(0,0,5.4,8,22.5),0,S,AND3); M.moldura(regular(0,0,5.4,8,22.5),[(0,zb),(0,0)],S,AND2)
            for k in range(8):
                with M.en(giro=45*k):
                    b=4.3*cos(pi/8); l=2*4.3*sin(pi/8)
                    if k!=4:
                        with M.en(-l/2,-b): M.muro([(l,0),(l,6.2),(0,6.2),(0,0),(.55,0)]+[(l/2+(l/2-.55)*cos(t),3.4+(l/2-.55)*sin(t)) for t in (pi-pi*i/8 for i in range(9))]+[(l-.55,0)],mat=S,col=AND3,canto=.6,atras=True)
                    with M.en(giro=22.5): M.cajac(0,-4.55,0,.95,.95,1.1,S,AND); M.columna(0,-4.55,1.1,5.5,.27,S,AND3,10,"jonico"); M.cajac(0,-4.5,5.5,1,1,.7,S,AND); M.pinaculo(0,-4.45,6.9,.5,1.6,S,AND3)
            p=regular(0,0,4.5,8,22.5); M.cornisa(p,6.1,.8,.55,S,AND3); M.poligono(p,6.0,MU,CAL,True); cupula_teja(M,0,0,6.8,3.7,3.2,.9,16,VERDE,AND3,2.0,False,AND3)
        M.gradas_curvas(0,-7.6,2.7,8.6,-2.5,0,11,24,S,AND3,180,180,zb)
        for s in (-1,1): M.caja(*sorted((s*2.6,s*8.9)),-7.7,-7.2,zb,.0,S,AND2,"b") if False else None
        lado(M,-2,0.02,0,4,0,5.4,[puerta(2,0,2.4,4.6,.4,AND3)],S,AND)
        # ---- El Sagrario, fachada a la calle Garcia Moreno (+x)
        with M.en(40,Yd+7.6,0,90):
            l=24.6; m=l/2; M.muro(rect(0,l,0,8.4),[puerta(m,0,3,5.4,.45,AND3),varc(4,2.6,1.5,3),varc(l-4,2.6,1.5,3)],0,S,AND); M.muro(rect(3.6,l-3.6,8.4,14.6),[varc(m,9.6,2.2,3.6,.3,AND3)],0,S,AND)
            for z0,z1 in ((0,7.4),(8.8,13.6)):
                xs2=(m-6.4,m-5.2,m-2.9,m+2.9,m+5.2,m+6.4); [M.cajac(x,-.55,z0,.95,1.0,.9,S,AND2) for x in xs2]; par_columnas(M,xs2,-.55,z0+.9,z1,.3); M.caja(m-7.2,m+7.2,-1.1,0,z1,z1+.45,S,AND,"a"); M.cornisa([(m-7.2,-1.1),(m+7.2,-1.1)],z1+.45,.55,.4,S,AND3,False); M.poligono(rect(m-7.5,m+7.5,-1.4,0),z1+.98,S,AND3)
            M.fronton(m-7.4,m+7.4,14.9,2.6,-.9,.6,S,AND3,.35,AND); M.cruz(m,-.2,17.6,1.3,S,AND3); M.cornisa([(0,0),(m-7.2,0)],7.8,.6,.4,S,AND3,False); M.cornisa([(m+7.2,0),(l,0)],7.8,.6,.4,S,AND3,False); M.escalinata(m-4,m+4,-2.6,-.9,-1.2,0,6,S,AND3,zb)
        lado(M,40,Yd,90,7.6,0,8.4,[vrec(3.8,4.4,1.2,2)],corn=.5); lado(M,40,57.4,180,51,0,9,[vrec(x,z,1.2,2) for x in reparte(51,9) for z in (1.4,5.4)],corn=.5,zoc=1); lado(M,-11,57.4,270,32.2,0,9,[vrec(x,z,1.2,2) for x in reparte(32.2,6) for z in (1.4,5.4)],corn=.5,zoc=1)
        M.cuatro_aguas(-11,17,Yd+.2,57.4,9,4,"teja",TJ,.5); M.cuatro_aguas(17,39.6,Yd+.2,57.4,9.4,4.4,"teja",TJ,.4)
        with M.en(27,45):
            for g in range(4):
                with M.en(giro=90*g): lado(M,-6.4,-6.4,0,12.8,9.5,15.5,[varc(6.4,11.6,1.6,2.6)],corn=.6)
            M.poligono(rect(-6.4,6.4,-6.4,6.4),15.5,"teja",TJ); cupula_teja(M,0,0,15.4,5.7,5.4,3.0,16,VERDE,CAL,3.2)
    for i in (0,1): base(M,h,F-.02,S,AND2,.12,i,True)
    q=[(8.6*cos(radians(a)),-7.6+8.6*sin(radians(a))) for a in range(180,361,30)]
    return dict(frente=54.5,colision=[ccw(p) for p in h["huellas"]]+[mundo(org,l) for l in (rect(-42.2,37,-1.8,0),q)],vistas=[(30,16,1,None),(-4,3,1,None),(5,10,.42,(16,20,6)),(95,30,1,None)])
FUN={"san_francisco":san_francisco,"carondelet":carondelet,"catedral":catedral}
# ------------------------------------------------------------------ La Compania
def flor(M, x, y, z, r, col=AND3, n=6): M.malla([(x+r*cos(2*pi*i/n),y,z+r*sin(2*pi*i/n)) for i in range(n)]+[(x+r*.45*cos(2*pi*(i+.5)/n),y-r*.45,z+r*.45*sin(2*pi*(i+.5)/n)) for i in range(n)]+[(x,y-r*.3,z)],unir(*[[(i,(i+1)%n,n+i),((i+1)%n,n+(i+1)%n,n+i),(n+i,n+(i+1)%n,2*n)] for i in range(n)]),S,col)
def voluta(M, x, y, z, r, sg, g, col=AND3):
    """Roleo barroco: espiral extruida."""
    P=[]; n=16
    for i in range(n+1): a=pi/2+sg*-1*(i/n)*3.2*pi; q=r*(1-.78*i/n); P.append((x+q*cos(a),z+q*sin(a)))
    for i in range(n):
        (a,b),(e,f)=P[i],P[i+1]; w=r*.2*(1-.6*i/n); d=hypot(e-a,f-b) or 1; nx,nz=(f-b)/d*w,-(e-a)/d*w; l=[(a-nx,b-nz),(e-nx,f-nz),(e+nx,f+nz),(a+nx,b+nz)]
        if (l[1][0]-l[0][0])*(l[2][1]-l[0][1])-(l[1][1]-l[0][1])*(l[2][0]-l[0][0])<0: l=l[::-1]
        M.muro(l,y=y,mat=S,col=col); [M.cara([(l[k][0],y,l[k][1]),(l[k][0],y+g,l[k][1]),(l[(k+1)%4][0],y+g,l[(k+1)%4][1]),(l[(k+1)%4][0],y,l[(k+1)%4][1])],S,col) for k in ((0,2))]
def compania(M, L, h):
    F=-.3; zb=h["suelo_min"]-1.5-F; org=(22.35,-24.3,F,49.8); K=c("#9b948a"); K2=c("#857e74"); K3=c("#b5aea1"); X=14.8; Yf=58.3; DOR=c("#d2a441"); VD=c("#3f7d63")
    with L.en(*org):
        L.caja(-X,X,0,Yf,zb,9.5,MU,CAL); L.caja(-6.6,5,Yf,68,zb,8,MU,CAL); L.caja(5,X,Yf,75,zb,8,MU,CAL); L.caja(-6,6,1,Yf-1,9.5,15,MU,CAL); L.dos_aguas(-6,6,1,Yf-1,15,2.6,"teja",TJ,.4,.3,CAL)
        L.plano(-11,11,0,10,-.3,S,K); L.plano(-5.4,5.4,10,17.5,-.3,S,K); L.malla([(5*cos(k*pi/6),-.3,17.5+4.4*sin(k*pi/6)) for k in range(7)],[range(7)],S,K); L.plano(-1.6,1.6,0,6,-.4,MU,MAD); L.plano(-1.3,1.3,11,15.4,-.4,"liso",W)
        for s in (-1,1):
            L.plano(s*8-1,s*8+1,0,4.2,-.4,MU,MAD); L.cara([(s*5.4,-.3,10),(s*10.5,-.3,10),(s*5.4,-.3,15)][::s],S,K)
            for x in (2.7,3.9,5.1): L.caja(s*x-.38,s*x+.38,-1.2,-.3,0,8.6,S,K3,"bta")
            for i in range(3): L.torno(s*10,13+9*i,[(2.4,9),(2.4,10.6),(1.6,12.4),(0,13.2)],6,"teja",VD,False)
        for y,r,z in ((40,5.6,15),(52.5,4.2,14.5)): L.torno(0,y,[(r,z),(r,z+3.4)],8,MU,CAL,False); L.torno(0,y,[(r,z+3.4),(r*.75,z+3.4+r*.65),(.7,z+3.4+r),(.7,z+5+r),(0,z+6.4+r)],8,"teja",VD,False)
    base(M,h,F,S,K2,.15)
    with M.en(*org):
        M.escalinata(-11.5,11.5,-3.4,-1.3,-1.4,-.0,6,S,K3,zb); M.caja(-11.5,11.5,-1.35,0,zb,0,S,K3,"ba")
        # --- primer cuerpo
        M.muro(rect(-11,11,0,9.9),[puerta(0,0,3.3,6.2,.5,K3,n=12),puerta(-8.1,0,1.9,4.1,.3,K3),puerta(8.1,0,1.9,4.1,.3,K3)],-.3,S,K); M.muro([(5.4,9.9),(5.4,17.6)]+[(5.4*cos(pi*i/16),17.6+4.7*sin(pi*i/16)) for i in range(1,16)]+[(-5.4,17.6),(-5.4,9.9)],[h_arco(0,11.2,2.7,4.8,10,prof=.7,col=VEN,marco=.45,sal=.2,cmarco=K3,jamba=K3,mx=2,mz=3,gm=.09,cmon=K2)],-.3,S,K,1.4,True)
        for s in (-1,1):
            M.caja(*sorted((s*11,s*10.9)),-.3,.6,0,9.9,S,K,"ba")
            for x in (2.75,3.95,5.15): M.cajac(s*x,-.95,0,1.05,1.15,1.7,S,K2); flor(M,s*x,-1.53,.85,.36); M.salomonica(s*x,-.95,1.7,8.3,.36,S,K3,5,8,6); M.torno(s*x,-.95,[(.34,7.35),(.5,7.7),(.62,8.05)],8,S,K3)
            for x in (6.55,9.75): M.cajac(s*x,-.6,0,.85,.75,1.7,S,K2); flor(M,s*x,-.98,.85,.28); M.columna(s*x,-.62,1.7,8.3,.27,S,K3,10,"corintio"); M.torno(s*x,-.62,[(.29,3.4),(.36,3.5),(.36,3.9),(.29,4.0)],8,S,K3,False)
            # sobrepuerta lateral: fronton curvo, hornacina y santo
            M.torno(s*8.1,-.3,[(0,0)],3,S,K3) if False else None
            M.muro([(s*8.1+1.35*cos(pi*i/8),4.7+.75*sin(pi*i/8)) for i in range(9)],y=-.62,mat=S,col=K3,canto=.35); flor(M,s*8.1,-.64,5.0,.26,K2)
            M.marco([(s*8.1-.5,5.8),(s*8.1+.5,5.8),(s*8.1+.5,7.2),(s*8.1+.35,7.6),(s*8.1,7.8),(s*8.1-.35,7.6),(s*8.1-.5,7.2)],.18,-.3,.16,S,K3); M.muro([(s*8.1-.5,5.8),(s*8.1+.5,5.8),(s*8.1+.5,7.2),(s*8.1+.35,7.6),(s*8.1,7.8),(s*8.1-.35,7.6),(s*8.1-.5,7.2)],y=-.32,mat=S,col=c("#5f5a53")); M.figura(s*8.1,-.45,5.85,1.75,S,K3,n=7)
        M.caja(-6,6,-1.55,-.3,8.3,9.1,S,K,"a"); M.caja(-10.9,-6,-1.0,-.3,8.3,9.1,S,K,"a"); M.caja(6,10.9,-1.0,-.3,8.3,9.1,S,K,"a")
        M.cornisa([(-11,-.3),(-11,-1.0),(-6,-1.0),(-6,-1.55),(6,-1.55),(6,-1.0),(11,-1.0),(11,-.3)],9.1,.8,.5,S,K3,False); M.poligono([(-11.4,-.3),(-11.4,-1.4),(-6.4,-1.4),(-6.4,-2.0),(6.4,-2.0),(6.4,-1.4),(11.4,-1.4),(11.4,-.3)],9.88,S,K3)
        for i in range(27): x=-10.4+.8*i; flor(M,x,-1.57 if abs(x)<6 else -1.02,8.7,.24,K3)
        # sol y querubines sobre la puerta central
        flor(M,0,-.5,7.2,.75,K3,10); [M.torno(s*q,-.45,[(0,6.75),(.2,6.95),(.2,7.2),(0,7.4)],6,S,K3) for s in (-1,1) for q in (1.1,1.7)]
        # --- segundo cuerpo, con volutas
        for s in (-1,1):
            for x in (2.45,4.55): M.cajac(s*x,-.85,9.9,.95,1.0,1.3,S,K2); flor(M,s*x,-1.36,10.55,.3); M.columna(s*x,-.85,11.2,16.3,.29,S,K3,10,"corintio"); M.torno(s*x,-.85,[(.31,12.6),(.4,12.7),(.4,13.1),(.31,13.2)],8,S,K3,False)
            M.marco(rect(s*3.5-.42,s*3.5+.42,11.6,14.2),.14,-.3,.14,S,K3); M.figura(s*3.5,-.5,11.6,2.3,S,K3,n=7)
            l=[(s*5.4,9.9),(s*10.7,9.9),(s*10.5,10.7),(s*9.2,11.1),(s*8.0,12.0),(s*7.0,13.6),(s*6.2,15.4),(s*5.4,16.4)]; M.muro(l if s>0 else l[::-1],y=-.3,mat=S,col=K,canto=.9,atras=True)
            voluta(M,s*9.1,-.62,11.5,1.35,s,.4,K3); voluta(M,s*6.2,-.6,15.4,.8,s,.35,K3); flor(M,s*7.0,-.32,11.4,.55); M.pinaculo(s*10.4,-.1,10.6,.75,3.0,S,K3); M.torno(s*10.4,-.1,[(.12,13.3),(.3,13.6),(0,14)],8,S,K3)
        M.caja(-5.5,5.5,-1.4,-.3,16.3,17.0,S,K,"a"); M.cornisa([(-5.5,-.3),(-5.5,-1.4),(5.5,-1.4),(5.5,-.3)],17.0,.7,.45,S,K3,False); M.poligono(rect(-5.9,5.9,-1.85,-.3),17.66,S,K3)
        for i in range(13): flor(M,-4.9+.817*i,-1.42,16.65,.24,K3)
        # --- coronamiento curvo con el medallon IHS
        ar=[(5.4*cos(pi*i/16),17.6+4.7*sin(pi*i/16)) for i in range(17)]; M.marco(ar,.5,-.3,.45,S,K3,False); flor(M,0,-.32,19.6,1.55,K3,14); M.torno(0,0,[(0,0)],3,S,K) if False else None
        M.malla([(.8*cos(2*pi*i/12),-1.0,19.6+.8*sin(2*pi*i/12)) for i in range(12)],[range(12)],S,K2); [M.caja(a,b,-1.08,-1.0,p,q,S,K3,"a") for a,b,p,q in ((-.5,-.38,19.2,20),(-.2,-.1,19.2,20),(.08,.18,19.2,20),(-.1,.08,19.55,19.65),(.34,.6,19.2,19.3),(.34,.6,19.55,19.65),(.34,.6,19.9,20))]
        for s in (-1,1): voluta(M,s*3.1,-.6,18.9,.75,-s,.3,K3); M.pinaculo(s*5.2,-.7,17.65,.6,2.8,S,K3)
        M.cajac(0,.1,22.2,1.1,1.1,.9,S,K3); M.cruz(0,.1,23.1,2.1,S,K3,.22)
        # --- cuerpo de la iglesia
        for s in (-1,1):
            lado(M,*( (-X,Yf) if s<0 else (X,0)),0,0,0,0) if False else None
            lado(M,-X if s<0 else X,Yf if s<0 else 0,270 if s<0 else 90,Yf,0,9.5,[varc(q,4.6,1.4,2.6) for q in reparte(Yf,8,2)],corn=.6,zoc=1.1)
            lado(M,s*6,Yf-1 if s<0 else 1,270 if s<0 else 90,Yf-2,10.6,15,[varc(q,11.6,1.4,2.2) for q in reparte(Yf-2,8)],corn=.5); lado(M,-X if s<0 else 11,-.0,0,X-11,0,9.5,[vrec((X-11)/2,2,1.1,2)],corn=.6,zoc=1.1)
            q=[(s*X,0,9.5),(s*X,Yf,9.5),(s*6,Yf,11),(s*6,0,11)]; M.cara(q if s>0 else q[::-1],"teja",TJ)
            for i in range(3): M.cajac(s*10.2,12+8.4*i,9.6,4.8,4.8,1.3,MU,CAL); cupula_teja(M,s*10.2,12+8.4*i,10.9,2.05,1.9,.8,12,VD,CAL,1.3,False)
        M.dos_aguas(-6,6,.8,Yf-1,15,2.7,"teja",TJ,.4,testero=CAL); lado(M,X,Yf,180,2*X,0,9.5,corn=.5); lado(M,6,Yf-1,180,12,9.5,15,corn=.5)
        for y,r,hh,t in ((40,5.3,5.2,3.4),(52,3.9,3.8,2.6)):
            q=r+.7; [lado(M,*o,g,2*q,10,16.2,corn=.5) for g,o in ((0,(-q,y-q)),(90,(q,y-q)),(180,(q,y+q)),(270,(-q,y+q)))]; M.poligono(rect(-q,q,y-q,y+q),16.2,"teja",TJ); cupula_teja(M,0,y,16.1,r,hh,t,16,VD,DOR,r*.6)
        for x0,x1,y1 in ((-6.6,5,67),(5,14.8,75)):
            lado(M,x1,Yf,90,y1-Yf,0,8,[vrec(q,4,1.2,1.9) for q in reparte(y1-Yf,3)],corn=.4); lado(M,x0,y1,270,y1-Yf,0,8,[vrec(q,4,1.2,1.9) for q in reparte(y1-Yf,3)],corn=.4); lado(M,x1,y1,180,x1-x0,0,8,[vrec(q,4,1.2,1.9) for q in reparte(x1-x0,3)],corn=.4); M.cuatro_aguas(x0,x1,Yf,y1,8,2.2,"teja",TJ,.4)
    return dict(frente=319.8,colision=[ccw(h["huellas"][0]),mundo(org,rect(-11.5,11.5,-2.4,0))],vistas=[(30,16,1,None),(0,5,.36,mundo(org,[(0,0)])[0]+(11,)),(-22,6,.24,mundo(org,[(0,0)])[0]+(6,)),(110,34,1,None)])
# ------------------------------------------------------------------ Santo Domingo
def santo_domingo(M, L, h):
    F=.9; zb=h["suelo_min"]-1.5-F; org=(-19.2,27.5,F,233); X=13.1; Y=47.6; CR=c("#efe6d2"); AZ=c("#4c7f86")
    # paso de la calle Rocafuerte bajo la capilla del Rosario (eje de la calle en ejes locales)
    ya,yb=26.3,43.6; f=lambda y:28.6+(y-24.3)*5.2/21.4; hw=4.25; zs=-2.4; zc=3.9
    x0,x1=13.1,49.5; xd,yd=40,35.3   # chaflan real hacia la avenida Maldonado
    cap=[(x0,ya),(xd,ya),(x1,yd),(x1,yb),(x0,yb)]
    with L.en(*org):
        L.caja(-X,X,0,Y,zb,9.5,MU,CAL); L.caja(-6.5,6.5,.5,Y,9.5,15,MU,CAL); L.dos_aguas(-6.5,6.5,.5,Y,15,3,"teja",TJ,.4,.3,CAL); L.plano(-1.6,1.6,0,5.6,-.1,MU,MAD); L.plano(-3.4,3.4,0,8,-.06,S,AND); L.plano(-1,1,9.5,12.5,-.1,"liso",W)
        L.caja(-X,-6.5,-.3,6.4,9.5,23,MU,CAL); L.torno(-9.8,3,[(3,23),(3,25),(2,27.5),(0,28.6)],8,"teja",AZ,False)
        for g in (0,1,3):
            with L.en(-9.8,3,0,90*g): L.plano(-.9,.9,16.5,21,-3.45,"liso",W)
        a,b=f(ya),f(yb); L.moldura([(x0,ya),(a-hw,ya),(b-hw,yb),(x0,yb)],[(0,zb),(0,zc)],MU,CAL); L.moldura([(a+hw,ya),(xd,ya),(x1,yd),(x1,yb),(b+hw,yb)],[(0,zb),(0,zc)],MU,CAL); L.moldura(cap,[(0,zc),(0,11.5)],MU,CAL); L.poligono(cap,zc,MU,CAL,True); L.moldura(cap,[(.5,11.3),(-6,14)],"teja",TJ); L.poligono(desplaza(cap,-6),14,"teja",TJ)
        for x,y,r in ((41.5,37,4.3),(31,35,3.2),(21,35,2.6)): L.torno(x,y,[(r,13),(r,16),(r*.75,16+r*.65),(0,17+r)],8,"teja",AZ,False)
        for i in range(4): L.plano(16+6.8*i,17.2+6.8*i,6.4,8.8,ya-.08,"liso",W)
    with M.en(*org):
        M.moldura(rect(-X,X,0,Y),[(.2,zb),(.2,-.1),(0,0)],S,AND2); M.escalinata(-6,6,-3,0,-1.4,0,6,S,AND3,zb)
        M.muro(rect(-6.5,6.5,0,15.2),[puerta(0,0,2.9,5.4,.4,AND3),varc(0,9.6,1.9,3.3,.3,AND3)],-.3,MU,CAL)
        for s in (-1,1):
            for x in (2.35,3.35): M.cajac(s*x,-.85,0,.85,.95,1.2,S,AND2); M.columna(s*x,-.85,1.2,6.9,.27,S,AND3,10,"jonico")
            M.caja(*sorted((s*6.5,s*5.6)),-.5,-.3,0,14.4,S,AND,"ba"); M.pinaculo(s*6.0,.2,15.9,.8,3,S,AND3); M.pinaculo(s*3.1,-.85,8.0,.55,1.9,S,AND3)
        M.caja(-3.9,3.9,-1.35,-.3,6.9,7.5,S,AND,"a"); M.cornisa([(-3.9,-.3),(-3.9,-1.35),(3.9,-1.35),(3.9,-.3)],7.5,.5,.35,S,AND3,False); M.poligono(rect(-4.2,4.2,-1.6,-.3),7.97,S,AND3); M.fronton(-2,2,8.1,1.1,-1.2,-.3,S,AND3,.2,AND)
        M.cornisa([(-6.5,-.3),(6.5,-.3)],14.6,.8,.55,MU,CAL,False)
        M.muro([(-6.5,15.4),(6.5,15.4),(5.4,16.6),(3.4,17.2),(2.6,18.8),(1.2,19.9),(-1.2,19.9),(-2.6,18.8),(-3.4,17.2),(-5.4,16.6)],[h_circ(0,17.4,.85,14,prof=.25,mat=MU,col=c("#f8f5ea"),marco=.2,cmarco=AND3)],-.3,MU,CAL,.8,True); M.caja(-.04,.04,-.12,-.08,17.4,18.05,"metal",NEGRO,"a"); M.caja(0,.5,-.12,-.08,17.36,17.44,"metal",NEGRO,"a"); M.cruz(0,.1,19.9,1.7,"metal",NEGRO,.12)
        # torre unica a la izquierda
        def rem(M,z,w):
            M.balaustrada(-w/2,w/2,-w/2,z+.1,.8,MU,CAL,.6); [M.pinaculo(a*(w/2-.3),b*(w/2-.3),z+.1,.65,2.2,MU,CAL) for a in (-1,1) for b in (-1,1)]
            cupula_teja(M,0,0,z+.1,w*.41,w*.44,2.0,12,AZ,CAL,1.9,True); M.cruz(0,0,z+2+w*.44+1.9,1.4,"metal",NEGRO,.1)
        campanario(M,-9.75,3.2,0,6.8,[(9.5,6.8),(6.2,6.8),(6.8,6.5)],lambda a,z,hh:([varc(a/2,3.4,1.4,2.8,.24,AND3)] if z==0 else [varc(a/2,z+1.6,1.4,2.9,.24,CAL)] if z<10 else [h_arco(q,z+1.1,1.3,4.0,8,prof=.8,mat=MU,col=c("#20242a"),marco=.2,cmarco=CAL) for q in (a*.31,a*.69)]),rem)
        lado(M,6.5,0,0,X-6.5,0,9.5,[puerta(3.3,0,1.8,3.8,.28,AND3),h_circ(3.3,6.6,.7,12,prof=.35,col=VEN,marco=.2,cmarco=AND3)],corn=.6,zoc=1.0)
        lado(M,-X,Y,270,Y-6.4,0,9.5,[varc(q,5,1.4,2.4) for q in reparte(Y-6.4,7)],corn=.6,zoc=1); lado(M,X,0,90,Y,0,9.5,[varc(q,5,1.4,2.4) for q in reparte(ya,4)],corn=.6,zoc=1); lado(M,X,Y,180,2*X,0,9.5,[varc(q,5,1.4,2.4) for q in (5,21)],corn=.6)
        for s in (-1,1):
            lado(M,s*6.5,Y if s<0 else .5,270 if s<0 else 90,Y-.5,10,15.2,[varc(q,11.8,1.3,2.0) for q in reparte(Y-.5,8)],corn=.5); y0=6.6 if s<0 else 0; q=[(s*(X+.4),y0,9.45),(s*(X+.4),Y,9.45),(s*6.5,Y,11.1),(s*6.5,y0,11.1)]; M.cara(q if s>0 else q[::-1],"teja",TJ)
        lado(M,6.5,Y,180,13,9.5,15.2); M.dos_aguas(-6.5,6.5,.4,Y,15.2,3,"teja",TJ,.5,testero=CAL)
        q=5.8; [lado(M,*o,g,2*q,12,17.4,[varc(q,14.6,1.4,1.9,.2,CAL,0,1)],corn=.5) for g,o in ((0,(-q,38-q)),(90,(q,38-q)),(180,(q,38+q)),(270,(-q,38+q)))]; M.poligono(rect(-q,q,38-q,38+q),17.4,"teja",TJ); cupula_teja(M,0,38,17.3,4.9,4.6,2.2,16,AZ,CAL,2.4)
        # ---- capilla del Rosario sobre la calle, con su arco
        a,b=f(ya),f(yb); arc=lambda cx:[(cx+hw*cos(pi*i/12),zc-hw+hw*sin(pi*i/12)) for i in range(13)]
        def flanco(o,g,l,cx,ven_x):
            with M.en(*o,0,g):
                M.muro([(cx+hw,zb),(l,zb),(l,11.5),(0,11.5),(0,zb),(cx-hw,zb)]+arc(cx)[::-1],[varc(x,6.2,1.4,2.8,.24,AND3) for x in ven_x],0,MU,CAL); M.cornisa([(0,0),(l,0)],10.9,.6,.5,MU,CAL,False)
                l2=[(cx+hw,zb)]+arc(cx)+[(cx-hw,zb)]; M.marco(l2,.55,0,.14,S,AND3,False); 
                for u,v in ((0,cx-hw-.55),(cx+hw+.55,l)): M.caja(u,v,-.1,0,zb,1.0,S,AND,"ba")
                M.fronton(cx-1.6,cx+1.6,5.0,.8,-.3,0,S,AND3,.16,AND); M.marco(rect(cx-.6,cx+.6,6.2,8.4),.2,0,.16,S,AND3); M.figura(cx,-.25,6.25,1.9,S,AND3,n=7)
        flanco((x0,ya),0,xd-x0,a-x0,(3.2,7.0,23.6)); flanco((x1,yb),180,x1-x0,x1-b,(4,8.4,24.5,29,33)); lado(M,x1,yd,90,yb-yd,zb,11.5,[varc((yb-yd)/2,6.2,1.4,2.8,.24,AND3)],corn=.6); dl=math.dist((xd,ya),(x1,yd)); lado(M,xd,ya,math.degrees(math.atan2(yd-ya,x1-xd)),dl,zb,11.5,[varc(q,6.2,1.4,2.8,.24,AND3) for q in (dl*.28,dl*.72)],corn=.6)
        # intrados del paso
        A,B=arc(a),arc(b); A=[(a+hw,zb)]+A+[(a-hw,zb)]; B=[(b+hw,zb)]+B+[(b-hw,zb)]; n=len(A); M.malla([(x,ya,z) for x,z in A]+[(x,yb,z) for x,z in B],[(i,i+1,n+i+1,n+i) for i in range(n-1)],S,AND)
        M.moldura(cap,[(0,11.2),(.55,11.2),(.55,11.4),(-6,14.1)],"teja",TJ); M.poligono(desplaza(cap,-6),14.1,"teja",TJ)
        for x,yc,r,hh,t in ((41.5,37,4.0,3.9,2.3),(31.3,35,2.9,2.8,1.8),(21.5,35,2.2,2.1,1.3)):
            q=r+.5; [lado(M,*o,g,2*q,11.5,14.3,corn=.4) for g,o in ((0,(x-q,yc-q)),(90,(x+q,yc-q)),(180,(x+q,yc+q)),(270,(x-q,yc+q)))]; M.poligono(rect(x-q,x+q,yc-q,yc+q),14.3,"teja",TJ); cupula_teja(M,x,yc,14.2,r,hh,t,16,VERDE2 if r<4 else AZ,ORO if r>=4 else CAL,r*.5)
    return dict(frente=143,colision=[mundo(org,l) for l in (rect(-X,X,-.3,Y),[(x0,ya),(a-hw,ya),(b-hw,yb),(x0,yb)],[(a+hw,ya),(xd,ya),(x1,yd),(x1,yb),(b+hw,yb)])],vistas=[(28,16,1,None),(0,4,.5,mundo(org,[(0,0)])[0]+(11,)),(-62,20,1,None),(-20,6,.34,mundo(org,[(30,26)])[0]+(4,))])
# ------------------------------------------------------------------ Teatro Sucre
def teatro_sucre(M, L, h):
    F=1.0; zb=h["suelo_min"]-1.5-F; org=(15.85,16.75,F,139.7); B=c("#f7f5ef"); B2=c("#f2efe7"); PZ=c("#6c7477"); a=13.2; Z1=5.8; Z2=13.4; hx=27.4
    cola=[(-28,.6),(hx,.6),(39.6,34.1),(26.8,39.2),(20.2,42),(-15.3,43),(-28,43)]
    with L.en(*org):
        L.moldura(cola,[(0,zb),(0,9.6)],MU,B2); L.poligono(cola,9.6,"pizarra",PZ); L.caja(-a,a,-1.2,30,zb,14.8,MU,B); L.dos_aguas(-a,a,-1.2,30,14.8,4.2,"pizarra",PZ,.5,.4,B); L.caja(-a,a,26,40,9,20,MU,B2); L.poligono(rect(-a,a,26,40),20.05,"pizarra",PZ)
        L.plano(-10.6,10.6,Z1+.4,Z2-.4,-1.28,MU,c("#8f8a80"))
        for i in range(6): x=-10.5+4.2*i; L.caja(x-.5,x+.5,-2,-1.2,Z1,Z2,MU,B,"bta")
        for i in range(5): x=-8.4+4.2*i; L.plano(x-1.1,x+1.1,0,4.6,-1.3,MU,MAD)
        for s in (-1,1): [L.plano(s*x-.7,s*x+.7,z,z+2.6,.5,"liso",W) for x in (16.2,20.2,24.2) for z in (.9,5.6)]
    base(M,h,F-.05,S,AND3,.2)
    with M.en(*org):
        M.escalinata(-a-.4,a+.4,-5.0,-2.6,-1.8,0,7,S,AND3,zb); M.caja(-a-.4,a+.4,-2.7,.6,zb,0,S,AND3,"ba")
        # planta baja: cinco arcos almohadillados; balcon; loggia corintia
        xs=[-8.4+4.2*i for i in range(5)]
        with M.en(0,-1.2):
            M.muro(rect(-a,a,0,Z1),[h_arco(x,0,2.3,4.7,10,prof=1.0,mat=MU,col=MAD,marco=.3,sal=.12,cmarco=B2,jamba=B2,mx=1,mz=1,gm=.12,cmon=c("#3d2617"),mmon=MU) for x in xs],0,MU,B)
            for i in range(9):
                for x0,x1 in [(-a,-9.85)]+[(x+1.45,x+2.75) for x in xs[:-1]]+[(9.85,a)]: M.caja(x0,x1,-.09,0,.45+.6*i,.93+.6*i,MU,B,"a")
            M.cornisa([(-a,1.8),(-a,0),(a,0),(a,1.8)],Z1-.5,.6,.5,MU,B,False)
            M.muro(rect(-a,a,Z1,Z2+.2),[],2.6,MU,B2); 
            for x in xs: M.marco([(x-.85,Z1+.4),(x+.85,Z1+.4),(x+.85,Z1+4)]+[(x+.85*cos(pi*i/8),Z1+4+.85*sin(pi*i/8)) for i in range(1,8)]+[(x-.85,Z1+4)],.24,2.6,.14,MU,B); M.muro([(x-.85,Z1+.4),(x+.85,Z1+.4),(x+.85,Z1+4)]+[(x+.85*cos(pi*i/8),Z1+4+.85*sin(pi*i/8)) for i in range(1,8)]+[(x-.85,Z1+4)],y=2.56,mat="luz_ventana",col=VEN); M.caja(x-.04,x+.04,2.46,2.56,Z1+.4,Z1+4.8,MU,B,"a"); M.caja(x-.85,x+.85,2.46,2.56,Z1+3.6,Z1+3.7,MU,B,"a")
            M.poligono(rect(-a,a,0,2.6),Z1+.12,MU,B2); M.poligono(rect(-a,a,0,2.6),Z2,MU,B2,True)
            for i in range(6): x=-10.5+4.2*i; M.cajac(x,.55,Z1+.1,1.1,1.1,1.1,MU,B); M.columna(x,.55,Z1+1.2,Z2,.42,MU,B,14,"corintio"); [M.malla([(x+.44*cos(t)-.13*sin(t),.55+.44*sin(t)+.13*cos(t),Z2-1.0+k),(x+.44*cos(t)+.13*sin(t),.55+.44*sin(t)-.13*cos(t),Z2-1.0+k),(x+.68*cos(t),.55+.68*sin(t),Z2-.62+k)],[(1,0,2),(0,1,2)],MU,B) for k,o in ((0,0),(.32,.4)) for t in (o+2*pi*j/8 for j in range(8))]
            for i in range(5): x=-8.4+4.2*i; M.balaustrada(x-1.55,x+1.55,.4,Z1+.12,1.05,MU,B,.4,fino=True)
            for s in (-1,1): M.caja(*sorted((s*a,s*(a-1.5))),0,2.6,Z1,Z2,MU,B,"bt"); M.cajac(s*(a-.75),-.05,Z1+.9,.9,.12,Z2-Z1-1.6,MU,B2)
            M.caja(-a,a,-.1,2.6,Z2,Z2+1.0,MU,B,"a"); M.cornisa([(-a,2.6),(-a,-.1),(a,-.1),(a,2.6)],Z2+1.0,.75,.6,MU,B,False); [M.caja(-a+.35+.66*i,-a+.65+.66*i,-.4,-.1,Z2+.78,Z2+1.0,MU,B,"a") for i in range(40)]
            M.fronton(-a-.5,a+.5,Z2+1.75,3.9,-.6,2.6,MU,B,.5,B2)
            # relieve del timpano: Orfeo y las musas
            for i,(x,hh) in enumerate(((-6.6,1.1),(-5.2,1.4),(-3.8,1.75),(-2.4,2.0),(-1.1,2.2),(0,2.6),(1.1,2.2),(2.4,2.0),(3.8,1.75),(5.2,1.4),(6.6,1.1))): M.figura(x,-.2,Z2+1.8,hh,MU,B,brazos=(30+20*(i%3),60-15*(i%2)),n=7)
            for x,hh in ((-a+.2,1.9),(0,2.6),(a-.2,1.9)): z=Z2+1.75+(3.9 if x==0 else .1); M.cajac(x,.3,z,.9,.9,.5,MU,B); M.figura(x,.3,z+.5,hh,MU,B2,brazos=(140 if x==0 else 30,30))
        for s in (-1,1): lado(M,s*a,28 if s<0 else 1.2,270 if s<0 else 90,28-1.2,9,Z2+1.5,[varc(q,10.4,1.2,2.4,.2,B) for q in reparte(26,6)],MU,B2,.6); lado(M,s*a,1.4 if s<0 else -1.2,270 if s<0 else 90,2.6,0,Z2+1.5,(),MU,B,.5)
        M.dos_aguas(-a,a,1,28,Z2+1.5,3.6,"pizarra",PZ,.4)
        for g,o,l in ((0,(-a,28),26.4),(90,(a,28),13),(180,(a,41),26.4),(270,(-a,41),13)): lado(M,*o,g,l,9,20,(),MU,B2,.7)
        M.cuatro_aguas(-a,a,28,41,20,2.6,"pizarra",PZ,.4)
        # alas laterales de dos plantas y cuerpo posterior
        for x0,x1 in ((-28,-a),(a,hx)):
            l=x1-x0; lado(M,x0,.6,0,l,0,9.8,[varc(q,.9,1.35,3.1,.24,B) for q in reparte(l,4,.4)]+[vrec(q,5.6,1.25,2.5,.24,B) for q in reparte(l,4,.4)],MU,B2,.6); M.cornisa([(x0,.6),(x1,.6)],4.7,.4,.25,MU,B,False); M.balaustrada(x0,x1,.6,9.85,.9,MU,B,.7,4)
            for q in reparte(l,4,.4): M.fronton(x0+q-.95,x0+q+.95,8.45,.5,.3,.6,MU,B,.12)
        P=cola
        for i in range(1,len(P)):
            p,q=P[i],P[(i+1)%len(P)]; l=math.dist(p,q); g=math.degrees(math.atan2(q[1]-p[1],q[0]-p[0])); k=max(1,int(l/4.6)); lado(M,*p,g,l,0,9.8,[vrec(x,z,1.2,2.3,.2,B) for x in reparte(l,k) for z in (1.2,5.6)] if l>5 else (),MU,B2,.6)
        M.poligono(P,9.7,"pizarra",PZ)
    return dict(frente=49.7,colision=[ccw(h["huellas"][0]),mundo(org,rect(-a-.4,a+.4,-4,.6))],vistas=[(30,14,1,None),(0,4,.55,mundo(org,[(0,0)])[0]+(9,)),(150,36,1,None)])
FUN.update(compania=compania,santo_domingo=santo_domingo,teatro_sucre=teatro_sucre)
