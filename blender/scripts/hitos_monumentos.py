"""Monumentos exentos: Virgen del Panecillo, Independencia, arco de la Circasiana, Cruz del Papa y Observatorio."""
from hitos_base import *
import random
ALU=c("#c3c7cb"); ALU2=c("#a2a7ad"); VOLC=c("#8a8478"); VOLC2=c("#a19a8b")
def mezcla(a,b,t): return a+(b-a)*t
def curva(P, n):
    """Catmull-Rom por los puntos P (listas de numeros), n tramos por segmento."""
    R=[]; Q=[P[0]]+list(P)+[P[-1]]
    for i in range(1,len(Q)-2):
        for k in range(n):
            t=k/n; R.append(tuple(.5*((2*b)+(-a+e)*t+(2*a-5*b+4*e-d)*t*t+(-a+3*b-3*e+d)*t**3) for a,b,e,d in zip(*Q[i-1:i+3])))
    R.append(tuple(P[-1])); return R
def placas(M, desde, var, semilla=1, paso=2, n=1):
    """Varia el tinte por parches: chapas de aluminio."""
    r=random.Random(semilla); q={}
    for i in range(desde,len(M.F)):
        k=((i-desde)//n//paso,(i-desde)%n//paso); v=q.setdefault(k,1+r.uniform(-var,var)); f=M.F[i]; M.F[i]=(f[0],f[1],tuple(min(1,x*v) for x in f[2]),*f[3:])
def virgen(M, L, h):
    ZP=11.0; ZG=17.9; H=22.3; org=(0,0,0,152)   # mira al norte-noreste, hacia el centro historico
    def cuerpo(A, nu, nv, lod):
        """Tunica: secciones elipticas con pliegues que giran; contrapposto en S."""
        K=[ # z, cx, cy, rx, ry, pliegue
         (0,-.015,.0,.124,.112,.18),(.05,-.012,0,.120,.108,.17),(.15,0,0,.110,.100,.14),(.30,.018,-.012,.108,.100,.10),(.42,.026,-.014,.106,.092,.08),(.52,.020,-.006,.088,.074,.05),(.60,.008,0,.070,.056,.02),(.68,-.002,-.008,.086,.066,.015),(.75,-.006,0,.100,.060,.01),(.795,-.008,.004,.078,.046,0),(.82,-.008,.002,.034,.034,0),(.86,-.010,-.004,.030,.030,0)]
        C=curva(K,1 if lod else 4); P=[]
        for z,cx,cy,rx,ry,pl in C:
            fila=[]
            for i in range(nu):
                a=2*pi*i/nu; w=0 if lod else 1.5*pl*(abs(sin(5*a+11*z+.6))**.6-.62)+pl*.7*sin(3*a-8*z+1); fila.append((cx+rx*(1+w)*cos(a),cy+ry*(1+w)*sin(a),z))
            P.append(fila)
        d=len(A.F); A.superficie(P,"metal",ALU,True); 
        if not lod: placas(A,d,.10,3,3,nu)
    def ala(A, sg, lod):
        """Borde de ataque curvo y tres filas de plumas."""
        B=curva([(.03,.055,.74),(.13,.095,.88),(.245,.115,1.0),(.355,.105,1.035),(.42,.09,1.0)],4); S=lambda p:(sg*p[0]-.006,p[1],p[2])
        if lod:
            pts=[S(p) for p in ((.03,.06,.74),(.245,.115,1.0),(.36,.10,1.045),(.46,.09,1.0),(.62,.08,.83),(.45,.09,.74),(.28,.09,.62),(.10,.07,.50))]
            f=[tuple(range(8))]; f=f if sg<0 else [x[::-1] for x in f]; A.malla(pts,f+[x[::-1] for x in f],"metal",ALU); return
        A.tubo([S(p) for p in B],[.016+.012*sin(pi*i/(len(B)-1)) for i in range(len(B))],6,"metal",ALU)
        for fila,(n,l0,l1,an,dy,z0) in enumerate(((11,.27,.25,.030,.012,1.0),(10,.17,.15,.028,-.004,1.0),(8,.095,.08,.026,-.018,1.0))):
            for i in range(n):
                t=.10+.90*i/(n-1); q=t*(len(B)-1); k=min(int(q),len(B)-2); b=[mezcla(u,v,q-k) for u,v in zip(B[k],B[k+1])]
                a=radians(mezcla(-99,-38,t**1.25)); l=mezcla(l0,l1,t)*(.78+.5*sin(pi*(.25+.6*t))); d=(cos(a),sin(a)); e=(-sin(a),cos(a)); P=[]
                for j in range(6):
                    v=j/5; w=an*(1-.12*v if v<.75 else (.91-3.2*(v-.75)))*1.0; cur=.05*l*sin(pi*v); y=b[1]+dy-.03*v*v
                    P.append([S((b[0]+d[0]*l*v+e[0]*(cur+s*w),y+(.006 if s else -.004),b[2]+d[1]*l*v+e[1]*(cur+s*w))) for s in (-1,0,1)])
                x=len(A.F); inv=sg>0
                A.superficie([f[::-1] for f in P] if inv else P,"metal",ALU,suave=False,doble=.0012); r=.9+.1*((i+fila)%3)
                for m in range(x,len(A.F)): f=A.F[m]; A.F[m]=(f[0],f[1],tuple(u*r for u in f[2]),*f[3:])
    def figura(A, lod):
        cuerpo(A,6 if lod else 56,1,lod)
        for sg in (-1,1): ala(A,sg,lod)
        A.torno(-.012,-.012,[(0,.845),(.030,.858),(.041,.885),(.043,.915),(.034,.95),(0,.968)],6 if lod else 14,"metal",ALU)
        # brazo derecho en alto (izquierda del que mira) y brazo izquierdo con la cadena
        D=[(-.085,0,.765),(-.165,-.035,.775),(-.225,-.075,.86),(-.235,-.095,.965)]; I=[(.08,0,.765),(.15,-.05,.70),(.165,-.13,.64),(.13,-.20,.635)]
        for l in (D,I):
            if lod: A.tubo(l,[.03,.034,.03,.015],4,"metal",ALU); continue
            c1=curva(l,4); n=len(c1); A.tubo(c1[:-1],[.030+.012*sin(pi*min(1,i/(n*.55))) if i<n*.55 else .026+.020*(i/n-.55) for i in range(n-1)],10,"metal",ALU)
            m,p=c1[-1],c1[-3]; v=(Vector(m)-Vector(p)).normalized(); A.tubo([tuple(Vector(m)-v*.05),m,tuple(Vector(m)+v*.03)],[.017,.014,.019],7,"metal",ALU); u=v.cross(Vector((0,1,0))).normalized()
            for k in range(4): o=Vector(m)+v*.028+u*(k-1.5)*.009; A.tubo([tuple(o),tuple(o+v*.022+Vector((0,-.004,0))),tuple(o+v*.036+Vector((0,-.014,0)))],[.0055,.005,.003],4,"metal",ALU)
        if lod:
            for i in range(0,12): a=2*pi*i/12; x,z=-.012+.085*cos(a),.915+.085*sin(a); A.malla([(x+.012*cos(b),.0,z+.012*sin(b)) for b in (0,pi/2,pi,3*pi/2)],[(0,1,2,3)[::-1]],"metal",ALU)
            return
        # rostro, velo y cabellera
        A.torno(-.012,-.050,[(0,.893),(.007,.897),(.005,.915),(0,.923)],5,"metal",ALU,sy=1.1); 
        for sg in (-1,1): A.torno(-.012+sg*.014,-.046,[(0,.914),(.008,.918),(0,.922)],5,"metal",ALU2,sy=.6)
        A.torno(-.012,-.047,[(0,.876),(.010,.880),(0,.884)],5,"metal",ALU2,sy=.6)
        P=[]
        for z,r,o in ((.985,.012,.002),(.968,.036,.004),(.93,.054,.008),(.88,.060,.014),(.82,.075,.018),(.76,.108,.016),(.70,.122,.014)): P.append([(-.012+r*cos(a)*1.0,o+r*.86*sin(a)*(1+.05*sin(6*a+z*30)),z) for a in (radians(-32+244*i/20) for i in range(21))])
        A.superficie(P[::-1],"metal",ALU,doble=.004)
        # manto: baja por la espalda, cruza la cadera y vuela a un lado
        P=[]
        for j in range(15):
            t=j/14; z=mezcla(.76,.10,t); fila=[]
            for i in range(25):
                s=i/24; a=radians(mezcla(-38-34*t,208+10*t,s)); r=mezcla(.112,.176,t**.8)*(1+.10*sin(5.5*a+8*z)); v=max(0,s-.80)*5*t; w=max(0,.16-s)*6*t
                fila.append((r*cos(a)-.10*v*sin(pi*t*.9)+.05*w,r*.86*sin(a)+.012+.03*v,z+.05*v))
            P.append(fila)
        d=len(A.F); A.superficie(P[::-1],"metal",ALU2,doble=.004); placas(A,d,.08,5,3,24)
        # banda que cruza el cuerpo
        P=[]
        for j in range(14):
            t=j/13; a=radians(mezcla(-165,-5,t)); z=mezcla(.70,.44,t); r=mezcla(.094,.124,t); P.append([(r*cos(a)*k+.008,r*.86*sin(a)*k-.006,z+dz) for k,dz in ((1.0,-.032),(1.12,-.012),(1.10,.014),(1.0,.030))])
        A.superficie(P,"metal",ALU2,doble=False)
        # corona de doce estrellas sobre aro
        aro=[(-.012+.088*cos(a),.004,.918+.088*sin(a)) for a in (2*pi*i/24 for i in range(25))]; A.tubo(aro,.0028,4,"metal",ALU2,tapa=False)
        for i in range(12):
            a=2*pi*i/12+pi/12; x,z=-.012+.1*cos(a),.918+.1*sin(a); p=[(x+(.0165 if k%2==0 else .0065)*cos(pi/2+k*pi/5),z+(.0165 if k%2==0 else .0065)*sin(pi/2+k*pi/5)) for k in range(10)]
            A.malla([(u,0,v) for u,v in p]+[(x,-.006,z),(x,.008,z)],[(k,(k+1)%10,10) for k in range(10)]+[((k+1)%10,k,11) for k in range(10)],"metal",c("#e6e4da"))
        for b in (-1,0,1): A.torno(-.012+b*.022,0,[(.007,.962),(.009,.985-abs(b)*.006),(0,1.004-abs(b)*.012)],5,"metal",ALU)
    zb=-3.6
    N=12; niv=((8.6,0,3.7),(7.3,3.7,6.6),(6.1,6.6,9.1),(5.1,9.1,ZP))
    with L.en(*org):
        for r,a,b in niv: L.torno(0,0,[(r,zb if a==0 else a),(r*.97,b),(r*.8,b)],8,"sillar",VOLC,False)
        L.torno(0,0,[(6,ZP-.3),(6,ZP+.6),(0,ZP+.6)],8,"sillar",VOLC2,False)
        for k in range(8):
            with L.en(giro=45*k): L.plano(-1.2,1.2,.6,3,-8.0*.99,"liso",NEGRO); L.plano(-1,1,4.4,6.1,-6.85,"liso",NEGRO)
        L.torno(0,0,[(2.2,ZP),(4.25,ZG-4.25),(3,ZG-1.2),(0,ZG)],10,"metal",ALU2)
        L.tubo([(3.2*cos(a),3.2*sin(a),ZG-1.2+.5*i/8) for i,a in enumerate(radians(200+40*k) for k in range(9))],.42,4,"metal",ALU2)
        with L.en(0,0,ZG-.35,0,H): figura(L,True)
    with M.en(*org):
        S="sillar"; M.torno(0,0,[(13.5,zb),(13.5,.15),(13.1,.3),(0,.3)],24,S,VOLC2,False)
        for i,(r,a,b) in enumerate(niv):
            ap=r*cos(pi/N); lado=2*r*sin(pi/N)
            for k in range(N):
                with M.en(giro=360/N*k):
                    with M.en(-lado/2,-ap):
                        z=a+(.3 if i==0 else 0); w=lado*.52; hu=[h_arco(lado/2,z+.35,w,b-z-.95,6,prof=.7,col=VITR,marco=.22,cmarco=VOLC2,mz=2 if k%2 else 1,mx=1,cmon=NEGRO,gm=.07)] if i<3 or k%2==0 else []
                        if i==0 and k==0: hu=[h_arco(lado/2,z,w,b-z-.6,6,prof=.7,mat="muro",col=MADERA,marco=.25,cmarco=VOLC2)]
                        M.muro(rect(0,lado,z,b),hu,0,S,VOLC); M.caja(-.32,.32,-.3,.35,z,b,S,VOLC2,"ba")
            p=regular(0,0,r,N,180/N); M.cornisa(p,b-.35,.45,.45,S,VOLC2)
            if i<3: M.poligono(desplaza(p,.35),b+.1,S,VOLC2,huecos=()); 
            if i<3:
                q=desplaza(p,.18)
                for k in range(N): u,v=q[k],q[(k+1)%N]; M.tubo([(*u,b+1.0),(*v,b+1.0)],.05,4,"metal",NEGRO,False,False); [M.cajac(mezcla(u[0],v[0],t),mezcla(u[1],v[1],t),b+.1,.07,.07,.9,"metal",NEGRO) for t in (0,.33,.66)]
        M.torno(0,0,[(5.0,ZP-.6),(6.1,ZP-.1),(6.1,ZP+.15),(0,ZP+.15)],24,S,VOLC2,False)
        for k in range(24):
            a=radians(15*k); M.cajac(5.9*cos(a),5.9*sin(a),ZP+.15,.09,.09,1.05,"metal",NEGRO)
        for z in (ZP+.7,ZP+1.2): M.tubo([(5.9*cos(radians(15*k)),5.9*sin(radians(15*k)),z) for k in range(25)],.05,4,"metal",NEGRO,False,False)
        # globo de chapas con bandas
        d=len(M.F); R=4.25; cz=ZG-R; M.torno(0,0,[(R*cos(b),cz+R*sin(b)) for b in (radians(-50+140*i/12) for i in range(13))],26,"metal",ALU2,False); placas(M,d,.13,9,1,26)
        for t in (0,): M.torno(0,0,[(R*1.0,cz-.35),(R*1.03,cz-.3),(R*1.03,cz+.3),(R*1.0,cz+.35)],26,"metal",ALU,False)
        for e in (30,120): M.tubo([(R*1.01*cos(b)*cos(radians(e)),R*1.01*cos(b)*sin(radians(e)),cz+R*1.01*sin(b)) for b in (radians(-20+220*i/22) for i in range(23))],.09,4,"metal",ALU,False,False)
        # serpiente: enroscada al globo, cabeza al frente a la derecha
        E=[]
        for i in range(47):
            t=i/46; a=radians(-20+470*(1-t)); el=radians(mezcla(8,60,t**.8)); q=R+.30*sin(pi*min(1,t*1.15))**.5+.2; E.append((q*cos(el)*cos(a),q*cos(el)*sin(a),cz+q*sin(el)+.15*sin(9*t*pi)))
        E+= [(2.7,-2.1,ZG+.1),(3.2,-3.0,ZG+.65),(2.95,-3.8,ZG+1.15)]; n=len(E); d=len(M.F); M.tubo(E,[.12+.62*sin(pi*min(1,i/(n-1)*.62+.02)*.80)**.8 for i in range(n)],9,"metal",c("#8f969c")); placas(M,d,.12,4,1,9)
        with M.con(Matrix.Translation((2.8,-4.05,ZG+1.2))@Matrix.Rotation(radians(-25),4,'Z')@Matrix.Rotation(radians(100),4,'X')@Matrix.Scale(1.45,4)):
            G=c("#8f969c"); M.torno(0,.12,[(.45,-.5),(.62,-.1),(.58,.4),(.34,1.0),(.2,1.45),(0,1.55)],8,"metal",G,sy=.55); M.torno(0,-.38,[(.4,-.4),(.45,0),(.3,.7),(0,1.15)],8,"metal",G,sy=.35)
            for x in (-.33,.33): M.torno(x,.42,[(0,.1),(.13,.25),(0,.42)],6,"metal",NEGRO); M.torno(x*1.1,.3,[(.14,-.3),(0,-1.1)][::-1],5,"metal",G)
        # cadena de la mano izquierda a la serpiente
        a0=Vector((.128*H,-.215*H,ZG-.35+.632*H)); a1=Vector((3.05,-3.4,ZG+1.2)); m=17
        for i in range(m):
            t=(i+.5)/m; p=a0.lerp(a1,t)+Vector((0,-.9*sin(pi*t)*.6,-1.0*sin(pi*t)*.5)); v=(a1-a0).normalized(); u=v.cross(Vector((1,0,0)) if i%2 else Vector((0,1,0))).normalized(); g=(a1-a0).length/m
            M.tubo([tuple(p+v*cos(w)*g*.62+u*sin(w)*g*.36) for w in (2*pi*k/8 for k in range(9))],.085,4,"metal",ALU2,True,False)
        with M.en(0,0,ZG-.35,0,H): figura(M,False)
    return dict(frente=62,colision=[regular(0,0,8.9,12,0)],vistas=[(30,6,.95,None),(0,3,.42,(0,0,27)),(75,8,.42,(0,0,27)),(190,14,.6,(0,0,22))])
VITR=c("#20262c")
def leon(M, x,y,z,h,giro,col):
    """Leon de bronce echado hacia delante, mira a -y."""
    with M.en(x,y,z,giro,h):
        m="metal"; M.tubo([(0,.95,.42),(0,.6,.50),(0,.2,.56),(0,-.15,.62)],[.17,.22,.25,.24],9,m,col); M.torno(0,-.30,[(.10,.42),(.27,.56),(.31,.74),(.24,.94),(0,1.02)],10,m,tuple(q*.8 for q in col)); M.tubo([(0,-.42,.76),(0,-.62,.72),(0,-.74,.68)],[.17,.13,.08],8,m,col)
        for s in (-1,1):
            M.tubo([(s*.15,-.12,.55),(s*.17,-.22,.25),(s*.17,-.38,.05)],[.10,.07,.07],6,m,col); M.tubo([(s*.16,.78,.42),(s*.21,.92,.24),(s*.18,.72,.05)],[.14,.09,.07],6,m,col)
        M.tubo([(0,1.1,.42),(.1,1.35,.25),(.25,1.4,.42),(.2,1.42,.55)],[.04,.03,.03,.06],5,m,col)
def independencia(M, L, h):
    org=(0,0,0,237); G1=c("#b8b2a6"); G2=c("#9c968b"); MAR=c("#d9d3c5"); S="sillar"; B=c("#6a5a3e")
    with L.en(*org):
        L.torno(0,0,[(6,-2.5),(6,.5),(4.5,.5),(4.5,1.4),(0,1.4)],8,S,G1,False); L.cajac(0,0,1.4,3.4,3.4,3.6,S,G2); L.cajac(0,0,5,2.4,2.4,1.2,S,G1); L.torno(0,0,[(.8,6.2),(.62,12.6),(1.1,13.4),(1.1,13.8),(0,13.8)],8,S,MAR); L.torno(0,0,[(.65,13.8),(.4,15.4),(.45,16.2),(.2,17.1),(0,17.4)],6,"metal",B); L.tubo([(.3,0,16.2),(.7,-.2,17.6)],.12,4,"metal",B)
        L.caja(-.5,.5,-3.6,-1.7,1.4,2.6,"metal",B)
    with M.en(*org):
        for i,(r,z) in enumerate(((6.2,.2),(5.7,.42),(5.2,.64))): M.torno(0,0,[(r,-2.5 if i==0 else z-.22),(r,z),(r-.5,z)],8,S,G1 if i%2 else G2,False)
        M.torno(0,0,[(4.7,.64),(4.7,1.2),(4.85,1.3),(4.85,1.45),(0,1.45)],8,S,G1,False)
        q=1.7; p=rect(-q,q,-q,q); M.moldura(p,[(.35,1.45),(.35,1.9),(.15,2.1),(0,2.2),(0,4.3)],S,G2); M.cornisa(p,4.3,.5,.4,S,G1); M.poligono(p,4.8,S,G1)
        for a in range(4):
            with M.en(giro=90*a): M.marco([(-1.1,2.6),(1.1,2.6),(1.1,4.0),(-1.1,4.0)],.12,-q,.08,S,G1); M.plano(-1.1,1.1,2.6,4.0,-q-.02,"metal",B); M.cajac(q-.1,-q+.1,1.45,.75,.75,3.6,S,G1); M.torno(q-.1,-q+.1,[(.2,5.05),(.34,5.3),(.3,5.6),(.12,5.75),(0,5.95)],8,"metal",B); [M.figura(x,-q-.12,2.65,1.25,"metal",B,n=6,brazos=(20,50)) for x in (-.6,0,.6)]
        p=rect(-1.15,1.15,-1.15,1.15); M.moldura(p,[(.2,4.8),(.2,5.1),(0,5.3),(0,6.2)],S,G1); M.cornisa(p,6.1,.3,.2,S,G1); M.poligono(p,6.4,S,G1)
        # columna acanalada con guirnalda y capitel corintio
        n=16; pf=((.95,6.4),(.95,6.6),(.8,6.75),(.86,6.9),(.72,7.05)); M.torno(0,0,list(pf),n,S,MAR)
        P=[[((mezcla(.72,.6,t)*(1 if i%2 else .92))*cos(2*pi*i/32),(mezcla(.72,.6,t)*(1 if i%2 else .92))*sin(2*pi*i/32),mezcla(7.05,12.7,t)) for i in range(32)] for t in (0,.3,.34,1)]; M.superficie(P,S,MAR,True,False)
        M.torno(0,0,[(.74,9.0),(.84,9.12),(.74,9.24)],n,"metal",B); M.torno(0,0,[(.6,12.7),(.7,12.8),(.62,12.9),(.72,13.35),(1.02,13.7)],n,S,MAR)
        for i in range(16):
            a=360/16*i; z=12.95 if i%2 else 13.2
            with M.en(giro=a): M.malla([(-.13,-.66,z-.1),(.13,-.66,z-.1),(.15,-.86,z+.32),(-.15,-.86,z+.32),(0,-.98,z+.22)],[(0,1,2,3),(3,2,4)],S,G1)
        M.cajac(0,0,13.7,2.1,2.1,.25,S,MAR,""); M.torno(0,0,[(.75,13.95),(.62,14.1),(.55,14.35),(0,14.35)],12,"metal",B)
        # la Libertad: tunica, antorcha en alto y haz
        M.figura(0,0,14.35,2.95,"metal",B,brazos=(165,35),n=14); M.tubo([(-.42,-.3,16.9),(-.45,-.34,17.45)],[.05,.08],6,"metal",B); M.torno(-.45,-.34,[(.11,17.45),(.14,17.6),(0,17.95)],6,"metal",ORO); M.tubo([(.55,-.3,14.5),(.55,-.3,15.8)],.1,6,"metal",B)
        # condor rompiendo la cadena, en el frente, y leon herido que se aleja
        with M.en(0,-1.55,5.2):
            for s in (-1,1):
                for k in range(5): a=radians(20+22*k); M.malla([(s*.12,0,.4),(s*(.12+1.15*cos(a)),-.18,.4+.95*sin(a)-.15),(s*(.12+1.0*cos(a+.3)),-.1,.4+.95*sin(a+.3)-.15)],[(0,1,2),(2,1,0)],"metal",B)
            M.torno(0,-.1,[(0,-.25),(.2,.1),(.17,.45),(.09,.62),(.1,.75),(0,.86)],8,"metal",B)
        leon(M,0,-2.75,1.45,1.35,0,B)
        for a in (90,270):
            with M.en(giro=a): M.torno(0,-2.6,[(.45,1.45),(.5,1.7),(.2,1.95),(.65,2.35),(.55,2.4),(0,2.2)],10,"metal",B)
    return dict(frente=147,colision=[regular(0,0,6.2,8,22.5+237)],vistas=[(35,10,1.0,None),(0,2,.6,(0,0,4.5)),(-40,5,.55,(0,0,14))])
def circasiana(M, L, h):
    """Portada de piedra de 10 x 8 m (dato de prensa); vano de 4,6 m libre para el coche."""
    A=5.0; HT=8.0; g=1.15; v=2.3; ha=4.95; S="sillar"; K1=c("#b4a68f"); K2=c("#9f927c"); K3=c("#c6b9a2"); org=(0,0,0,154); zb=-3.0; z0=-.5
    n=10; arco=[(v*cos(pi*i/n),ha-v+v*sin(pi*i/n)) for i in range(n+1)]
    def cont(zi,zt,x): return [(-v,zt),(-v,zi)]
    with L.en(*org):
        for s in (-1,1): L.caja(*sorted((s*v,s*A)),-g,g,zb,HT,S,K1)
        L.caja(-v,v,-g,g,ha-.3,HT,S,K1,""); 
        for a in (0,180):
            with L.en(giro=a): L.plano(-4.6,4.6,6.3,7.6,-g-.06,S,K2)
    with M.en(*org):
        for a in (0,180):
            with M.en(giro=a):
                M.muro([(v,zb),(A,zb),(A,6.0),(-A,6.0),(-A,zb),(-v,zb)]+arco[::-1],y=-g,mat=S,col=K1)
                # dovelas
                for i in range(11):
                    a0,a1=pi*i/11,pi*(i+1)/11; e=.5 if i!=5 else .72; q=.02; M.muro([(v*cos(a0+q),ha-v+v*sin(a0+q)),((v+e)*cos(a0+q),ha-v+(v+e)*sin(a0+q)),((v+e)*cos(a1-q),ha-v+(v+e)*sin(a1-q)),(v*cos(a1-q),ha-v+v*sin(a1-q))],y=-g-(.12 if i!=5 else .24),mat=S,col=K3 if i%2 else K2,canto=.24)
                for s in (-1,1):
                    for x in (s*2.92,s*4.55): M.cajac(x,-g-.22,zb,.85,.6,zb*-1+.9,S,K2); M.columna(x,-g-.28,.9,5.45,.24,S,K3,10,"jonico")
                    M.muro([(s*3.735-.42,1.3),(s*3.735+.42,1.3),(s*3.735+.42,3.4),(s*3.735,3.95),(s*3.735-.42,3.4)],y=-g-.03,mat=S,col=K2); M.marco([(s*3.735-.42,1.3),(s*3.735+.42,1.3),(s*3.735+.42,3.4),(s*3.735,3.95),(s*3.735-.42,3.4)],.1,-g,.09,S,K3); M.figura(s*3.735,-g-.12,1.35,2.2,S,K3,brazos=(15,40),n=8)
                M.caja(-A-.05,A+.05,-g-.55,0,5.45,5.6,S,K3,"a"); M.caja(-A,A,-g-.42,0,5.6,6.0,S,K1,"a")
                # friso de los centauros en relieve
                M.plano(-A,A,6.0,7.55,-g-.05,S,K2)
                for i in range(7):
                    with M.en(-4.05+1.35*i,-g-.05,6.05,0,1,i%2==1): centauro(M,S,K3)
                M.caja(-A-.35,A+.35,-g-.5,0,7.55,7.7,S,K1,"a"); M.caja(-A-.45,A+.45,-g-.62,0,7.7,7.85,S,K3,"a"); M.caja(-A-.2,A+.2,-g-.3,0,7.85,HT,S,K1,"a")
        M.canto([(v,zb)]+arco+[(-v,zb)],-g,g,S,K2,True)
        for s in (-1,1):
            with M.en(s*A,0,0,90*s): M.plano(-g,g,zb,6.0,0,S,K1); M.plano(-g,g,6.0,7.6,0,S,K1)
    R=Matrix.Rotation(radians(154),4,'Z'); w=lambda l:[tuple((R@Vector((x,y,0)))[:2]) for x,y in l]
    return dict(frente=64,colision=[w(rect(v,A,-g-.5,g+.5)),w(rect(-A,-v,-g-.5,g+.5))],vistas=[(30,8,1.1,None),(0,2,1.0,None),(8,4,.42,(0,0,6.4))])
def centauro(M, mat, col):
    t=lambda l,r,n=5: M.tubo([(x,-.02,z) for x,z in l],r,n,mat,col)
    t([(-.42,.72),(-.1,.74),(.2,.78)],[.14,.16,.14],6); t([(.2,.72),(.27,.95),(.26,1.16)],[.15,.17,.13],6); M.torno(.27,-.08,[(0,1.16),(.11,1.24),(.10,1.38),(0,1.46)],7,mat,col)
    t([(.3,1.08),(.52,1.02),(.66,1.2)],[.07,.06,.045]); t([(.2,1.08),(.0,1.02),(-.08,.86)],[.07,.055,.045])
    for x,k in ((-.42,-.1),(-.3,.08)): t([(x,.66),(x+k,.36),(x+k*.4,.03)],[.08,.05,.04])
    t([(.18,.70),(.42,.62),(.40,.36)],[.07,.045,.035]); t([(.1,.68),(.16,.36),(.08,.03)],[.07,.045,.035]); t([(-.5,.78),(-.62,.6),(-.6,.35)],[.05,.06,.02],4)
def cruz_papa(M, L, h):
    """Proporciones medidas en una foto de frente: fuste blanco y fino que se abre al pie, y brazos de hormigon oscuro, de norte a sur. No esta en OpenStreetMap: el sitio sale de la foto (la silueta del Pichincha y el centro deportivo de enfrente)."""
    H=26; org=(0,0,0,87.6); W1=c("#f3f2ee"); OS=c("#a2968a"); GR=c("#a09c96"); S="hormigon"; q=2**.5; Z0=.75
    fu=[(1.98,Z0),(1.62,Z0+.45),(1.3,1.7),(1.08,2.4),(.92,3.2),(.76,4.4),(.67,6.9),(.56,10.5),(.41,17.5),(.31,23.1)]; al=[(.27,23.85),(.2,H)]
    with L.en(*org): L.torno(0,0,[(4.55,-2.2),(4.55,Z0),(0,Z0)],8,S,GR,False); L.torno(0,0,[(r*q,z) for r,z in fu[::2]+[al[-1]]],4,"muro",W1,False); L.caja(-5.35,5.35,-.3,.3,23.15,23.8,S,OS,"")
    with M.en(*org):
        M.torno(0,0,[(4.55,-2.2),(4.55,Z0-.12),(4.67,Z0-.12),(4.67,Z0),(0,Z0)],8,"sillar",GR,False)
        M.torno(0,0,[(r*q,z) for r,z in fu],4,"muro",W1,False); M.torno(0,0,[(.31*q,23.1),(.31*q,23.85),(al[0][0]*q,23.85),(al[1][0]*q,H),(0,H)],4,S,c("#b9b3a9"),False)
        for s in (-1,1): M.malla([(s*.2,-.32,23.12),(s*.2,.32,23.12),(s*.2,.32,23.86),(s*.2,-.32,23.86),(s*5.35,-.24,23.2),(s*5.35,.24,23.2),(s*5.35,.24,23.78),(s*5.35,-.24,23.78)],[f if s<0 else f[::-1] for f in ((0,4,5,1),(3,2,6,7),(0,3,7,4),(1,5,6,2),(4,7,6,5))],S,OS)
        for z in (4.4,6.9,10.5,14,17.5,20.5): r=next(a+(b-a)*(z-u)/(v-u) for (a,u),(b,v) in zip(fu,fu[1:]) if u<=z<=v)+.012; [M.cara([(x*r-y*r,y*r+x*r,z-.03),(x*r+y*r,y*r-x*r,z-.03),(x*r+y*r,y*r-x*r,z+.03),(x*r-y*r,y*r+x*r,z+.03)][::-1],S,c("#8d8a84")) for x,y in ((1,0),(0,1),(-1,0),(0,-1))]
        for a in range(4): r=radians(45+90*a); M.cajac(3.3*cos(r),3.3*sin(r),Z0,.35,.35,.35,"luz_foco",c("#e8e2d0"))
    return dict(frente=260,colision=[regular(0,0,4.7,8,22.5)],vistas=[(30,8,1.05,None),(0,3,.6,(0,0,5))])
def observatorio(M, L, h):
    """Planta en cruz con torre octogonal central de cupula giratoria y torreones cilindricos en las esquinas."""
    org=(0,0,.5,-55); Y1=c("#e6bd5e"); Y2=c("#f6efdc"); CU=c("#b9c0c4"); zb=-3.2; F="muro"; hx,hy=13,8.5; HM=5.6; tor=[(sx*hx,sy*hy) for sx in(-1,1) for sy in(-1,1)]
    with L.en(*org):
        L.caja(-hx,hx,-hy,hy,zb,HM+.5,F,Y1); L.torno(0,0,[(4.6,HM),(4.6,11.2),(4.9,11.4)],8,F,Y1,False); L.torno(0,0,[(4.6*cos(b),11.4+4.4*sin(b)) for b in (0,.5,1,pi/2)],8,"metal",CU)
        for x,y in tor: L.torno(x,y,[(2.5,zb),(2.5,8)],8,F,Y1,False); L.torno(x,y,[(2.6,8),(1.8,9.6),(0,10.4)],8,'metal',CU,False)
        for x in (-9,-6,-3,3,6,9):
            for s in (0,180):
                with L.en(giro=s): L.plano(x-.6,x+.6,1.2,4.2,-hy-.05,"liso",c("#39434b"))
        L.plano(-1,1,0,3.4,-hy-.05,"liso",MADERA)
    with M.en(*org):
        def pared(x0,y0,giro,l,z1,hue,z0=0):
            with M.en(x0,y0,0,giro):
                M.muro(rect(0,l,z0,z1),hue,0,F,Y1); M.caja(0,l,-.12,0,z0,z0+.7,"sillar",c("#a49b8c"),"ba"); M.cornisa([(0,0),(l,0)],z1-.55,.75,.45,F,Y2,False)
        V=lambda x,z=1.3,w=1.15,hh=3.1:h_arco(x,z,w,hh,6,prof=.35,col=c("#39434b"),marco=.22,cmarco=Y2,mx=1,mz=2,cmon=Y2,gm=.07,mmon="muro",jamba=Y2)
        p=rect(-hx-.3,hx+.3,-hy-.3,hy+.3); M.moldura(p,[(.2,zb),(.2,-.15),(0,0)],"sillar",c("#a49b8c")); M.poligono(p,0,"sillar",c("#a49b8c"))
        pared(-hx,-hy,0,2*hx,HM,[V(x) for x in (4,6.6,9.2,16.8,19.4,22)]); pared(hx,hy,180,2*hx,HM,[V(x) for x in (4,6.6,9.2,13,16.8,19.4,22)]); pared(hx,-hy,90,2*hy,HM,[V(x) for x in (4.3,8.5,12.7)]); pared(-hx,hy,270,2*hy,HM,[V(x) for x in (4.3,8.5,12.7)])
        p=rect(-hx,hx,-hy,hy); M.moldura(p,[(.0,HM),(0,HM+.9),(-.3,HM+.9),(-.3,HM+.3)],F,Y2); M.poligono(p,HM+.3,"hormigon",c("#8c8478"))
        # cuerpo saliente de la entrada con fronton
        with M.en(-3.1,-hy-1.6):
            M.muro(rect(0,6.2,0,6.6),[h_arco(3.1,0,1.9,3.9,8,prof=.6,mat="muro",col=MADERA,marco=.3,cmarco=Y2,jamba=Y2),h_circ(3.1,5.3,.55,12,prof=.3,col=c("#39434b"),marco=.16,cmarco=Y2)],0,F,Y1); M.fronton(-.3,6.5,6.8,1.7,-.4,1.9,F,Y2,.3,Y1)
            for x in (.5,1.45,4.75,5.7): M.columna(x,-.35,.6,6.3,.22,F,Y2,8,"toscano")
            M.caja(-.1,6.3,-.75,.1,0,.6,"sillar",c("#a49b8c"),"ba") if False else None
            for x0,x1 in ((.1,1.85),(4.35,6.1)): M.caja(x0,x1,-.75,0,-.4,.6,"sillar",c("#a49b8c"),"ba")
            M.caja(-.2,6.4,-.7,.1,6.3,6.6,F,Y2,""); M.escalinata(1.7,4.5,-2.0,0,-1.0,0,5,"sillar",c("#a49b8c"),zb)
        for x in (0,6.2):
            with M.en(-3.1+x,-hy-(1.6 if x else 0),0,90 if x else 270): M.muro(rect(0,1.6,0,6.6),[],0,F,Y1)
        # torreones
        for x,y in tor:
            with M.en(x,y):
                n=12; M.torno(0,0,[(2.7,zb),(2.7,.6),(2.5,.7),(2.5,7.4)],n,F,Y1); M.torno(0,0,[(2.5,5.2),(2.68,5.3),(2.68,5.5),(2.5,5.6)],n,F,Y2,False); M.torno(0,0,[(2.5,7.3),(2.85,7.7),(2.85,8.0),(2.6,8.05)],n,F,Y2,False)
                for k in range(6):
                    with M.en(giro=60*k+30): r=2.5*cos(pi/12); M.marco([(-.42,1.6),(.42,1.6),(.42,3.8),(0,4.25),(-.42,3.8)],.16,-r,.12,F,Y2); M.muro([(-.42,1.6),(.42,1.6),(.42,3.8),(0,4.25),(-.42,3.8)],y=-r-.03,mat="luz_ventana",col=c("#39434b")); M.muro(rect(-.3,.3,5.9,7.0),y=-r-.03,mat="luz_ventana",col=c("#39434b")); M.marco(rect(-.3,.3,5.9,7.0),.12,-r,.1,F,Y2)
                M.cupula(0,0,8.05,2.5,2.1,n,"metal",CU,5,nervios=12); M.torno(0,0,[(.2,10.1),(.28,10.4),(0,10.9)],6,"metal",BRONCE)
        # torre central octogonal y cupula giratoria con su ranura
        for k in range(8):
            with M.en(giro=45*k):
                b=4.6*cos(pi/8); l=2*4.6*sin(pi/8)
                with M.en(-l/2,-b): M.muro(rect(0,l,HM,10.9),[V(l/2,7.0,1.3,2.9)],0,F,Y1); M.cornisa([(0,0),(l,0)],10.5,.7,.4,F,Y2,False); M.caja(-.22,.22,-.15,.2,HM,10.6,F,Y2,"ba")
        M.torno(0,0,[(4.9,11.2),(4.6,11.3),(4.6,11.9),(4.7,12.0)],24,F,Y2,False); d=len(M.F); M.cupula(0,0,12.0,4.6,4.3,24,"metal",CU,7,nervios=12); 
        P=[[(x,-(4.72*cos(b)),12+4.45*sin(b)) for x in (-.55,.55)] for b in (radians(8+90*i/8) for i in range(9))]; M.superficie(P,"metal",c("#7d868b")); 
        for s in (-.6,.6): M.tubo([(s,-(4.75*cos(b)),12+4.48*sin(b)) for b in (radians(5+93*i/8) for i in range(9))],.09,4,"metal",CU)
    R=Matrix.Rotation(radians(-55),4,'Z'); w=lambda l:[tuple((R@Vector((x,y,0)))[:2]) for x,y in l]
    return dict(frente=215,colision=[w(rect(-hx,hx,-hy,hy)),w(rect(-3.1,3.1,-hy-1.7,-hy))]+[w(regular(x,y,2.7,8)) for x,y in tor],vistas=[(30,14,.95,None),(0,4,.9,None)])
FUN={"virgen":virgen,"independencia":independencia,"circasiana":circasiana,"cruz_papa":cruz_papa,"observatorio":observatorio}
