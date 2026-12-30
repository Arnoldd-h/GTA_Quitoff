"""Las casas de La Ronda, una funcion por casa. Medidas en metros sacadas de fotos enderezadas (PROGRESS.md); lo marcado "estimado" no sale en ninguna.
x crece hacia la derecha segun se mira la fachada; z=0 en la acera frente a la puerta de referencia de cada casa."""
from ronda_obra import *
import random
CAL="#efebe3"; NEGRO="#2b2b2e"
class Casa(Obra):
    def __init__(s,k,xref):
        super().__init__(k); d=RON["casas"][k]; s.k=k; s.d=d; s.W=d["ancho"]; a,b=bl(*d["izq"]),bl(*d["der"]); s.a=a; s.giro=math.degrees(math.atan2(b[1]-a[1],b[0]-a[0])); s.z0=suelo_s(d["s_izq"]+(d["s_der"]-d["s_izq"])*xref/d["ancho"]); s.hue=[]; s.rnd=random.Random(k); s.fi,s.fd=d["fondo_izq"],d["fondo_der"]
    def g(s,x): return suelo_s(s.d["s_izq"]+(s.d["s_der"]-s.d["s_izq"])*x/s.d["ancho"])-s.z0
    def frente(s): return s.en(s.a[0],s.a[1],s.z0,s.giro)
    # ---- huecos
    def vano(s,l,pr=.38,col=CAL,mat="cal_t",l2=None,sin=()):
        """Abre el hueco l en la pared y hace sus jambas. l2: contorno al fondo si la jamba va abocinada"""
        s.hue.append(l); s.canto(l,0,pr,mat,col,True,l2,sin)
    def zocalo(s,x0,x1,alto,sal,mat,col,puertas=(),nivel=None,paso=0,abajo=-.7,canto_col=None):
        """Banda baja por delante de la pared, entre puertas [(x,ancho)]. alto sigue la acera; nivel: borde de arriba a nivel fijo"""
        if (nivel if nivel is not None else s.g((x0+x1)/2)+alto)-s.g((x0+x1)/2)>2.3:      # mas alto que las puertas: una sola banda con sus huecos
            ha,hb=(nivel,nivel) if nivel is not None else (s.g(x0)+alto,s.g(x1)+alto); hu=[h for h in s.hue if max(p[1] for p in h)<min(ha,hb)-.03 and x0<sum(p[0] for p in h)/len(h)<x1]; s.pared([(x0,s.g(x0)+abajo),(x1,s.g(x1)+abajo),(x1,hb),(x0,ha)],hu,-sal,mat,col); s.cara([(x0,-sal,ha),(x1,-sal,hb),(x1,0,hb),(x0,0,ha)],mat,col); [s.canto(h,-sal,0,mat,col,True) for h in hu if sal>.03]; return
        t=sorted((x-w/2,x+w/2) for x,w in puertas if x+w/2>x0 and x-w/2<x1); v=[x0]+[q for a in t for q in a]+[x1]
        for a,b in zip(v[::2],v[1::2]):
            if b-a<.03: continue
            ha,hb=(nivel,nivel) if nivel is not None else (s.g(a)+alto,s.g(b)+alto); l=[(a,s.g(a)+abajo),(b,s.g(b)+abajo),(b,hb),(a,ha)]; s.pared(l,(),-sal,mat,col); p=[(a,-sal,ha),(b,-sal,hb),(b,0,hb),(a,0,ha)]; s.cara(p,mat,col); s.cara([(a,0,l[0][1]),(a,-sal,l[0][1]),(a,-sal,ha),(a,0,ha)],mat,col); s.cara([(b,-sal,l[1][1]),(b,0,l[1][1]),(b,0,hb),(b,-sal,hb)],mat,col)
    def pintado(s,x0,x1,alto,mat,col,puertas=(),y=-.012): s.zocalo(x0,x1,alto,-y,mat,col,puertas)
    def muro(s,H,mat,col,x0=0.,x1=None,abajo=-.8,y=0.,extra=()):
        x1=s.W if x1 is None else x1; s.pared([(x0,s.g(x0)+abajo),(x1,s.g(x1)+abajo),(x1,H),(x0,H)],[h for h in s.hue if x0<sum(p[0] for p in h)/len(h)<x1]+list(extra),y,mat,col)
    def cornisa(s,x0,x1,z,h,v,col=CAL,mat="cal_t"): s.perfil(x0,x1,[(0,z),(v*.45,z+h*.12),(v*.45,z+h*.38),(v*.72,z+h*.50),(v*.72,z+h*.66),(v,z+h*.80),(v,z+h),(0,z+h)],mat,col)
    def liston(s,x0,x1,z,h,v,col=CAL,mat="cal_t"): s.perfil(x0,x1,[(0,z),(v,z),(v,z+h),(0,z+h)],mat,col)
    def pilastra(s,x,w,z0,z1,v,col=CAL,mat="cal_t"): s.cara([(x-w/2,-v,z0),(x+w/2,-v,z0),(x+w/2,-v,z1),(x-w/2,-v,z1)],mat,col,lm=True); s.caja(x-w/2,x+w/2,-v,0,z0,z1,mat,col,"af")
    def tornapunta(s,x,H,pend,vuelo,bajada=1.0,col="#232326",tubo=None,hasta=None):
        """Hierro del alero a la pared y, si se pide, el bajante que sale de el"""
        s.tubo([(x,-vuelo+.05,H-(vuelo-.05)*pend-.05),(x,-.03,H-vuelo*pend-bajada)],.022,5,"hierro",col)
        if tubo: z=H-vuelo*pend-bajada; s.tubo([(x,-vuelo-.02,H-vuelo*pend+.02),(x,-.10,z+.22),(x,-.07,z),(x,-.07,hasta if hasta is not None else s.g(x)+1.2)],.045,7,"cal_t",tubo)
    def reparto(s,x,z,w,y,tipos,n,giro=False):
        """Macetas repartidas a lo largo de w"""
        for i in range(n): xx=x-w/2+w*(i+.5)/n+s.rnd.uniform(-.06,.06); e=s.rnd.uniform(.85,1.12); s.pon(s.rnd.choice(tipos),xx,z,y,s.rnd.uniform(0,360) if "jard" not in tipos[0] else 0,(e,e,e))
    def colgadas(s,x,z,w,y,lados=(-1,1)):
        for q in lados: e=s.rnd.uniform(.95,1.1); s.pon("maceta_colgada",x+q*w/2,z,y,0,(e,e,e))
    def bandera(s,x,z,n="bandera_quito",esc=1.): s.pon("mastil",x,z,0,0,(esc,)*3); s.pon(n,x,z,0,0,(esc,)*3)
    def bajas(s,H,pend,yc,abajo=-1.2,mat="cal_t",col="#d9d3c6",izq=True,der=True,atras=True,vecinos=(0,0)):
        """Medianeras y pared de atras (estimado). vecinos: alto que tapa el vecino por cada lado, para no hacer lo que no se ve"""
        if izq: s.hastial(0.,s.fi,yc,H,pend,s.g(0)+abajo,-1,mat,col)
        if der: s.hastial(s.W,s.fd,yc,H,pend,s.g(s.W)+abajo,1,mat,col)
        if atras: zr=H+.17+yc*pend; zi,zd=zr-(s.fi-yc)*pend,zr-(s.fd-yc)*pend; s.cara([(s.W,s.fd,s.g(s.W)+abajo-1),(0,s.fi,s.g(0)+abajo-1),(0,s.fi,zi),(s.W,s.fd,zd)],mat,col)
    def tejado(s,H,vuelo,pend,yc,**k):
        """Dos aguas con el fondo real del solar"""
        zr,_=s.cubierta([(0,0),(s.W,0)],H,vuelo,pend,yc,min(s.fi,s.fd),**k); m=min(s.fi,s.fd); f=lambda y:zr-(y-yc)*pend
        if abs(s.fi-s.fd)>.05: a=(0,s.fi) if s.fi>s.fd else (s.W,s.fd); p=[(0,m),(s.W,m),a]; s.malla([(x,y,f(y)) for x,y in p],[(0,1,2)],"teja_t",k.get("teja","#ffffff"))

    def aguas(s,H,pend=.42,abajo=-3.,col="#d9d3c6",teja="#ffffff",grueso=.17,lados=True,x0=None,x1=None):
        """Cubierta de cualquier solar: aguas de ancho yc que suben y bajan, y paredes por los lados que no dan a la calle"""
        yc=s.d["yc"]; f=lambda y: H+grueso+pend*(yc-abs(y%(2*yc)-yc));
        for k,p in s.d["aguas"]:
            p=[tuple(q) for q in p]; p=recorta(p,-1,0,-x0) if x0 is not None else p; p=recorta(p,1,0,x1) if x1 is not None and p else p
            if len(p)>2: s.piso(p,lambda x,y,k=k: H+grueso+pend*((y-k*yc) if k%2==0 else ((k+1)*yc-y)),"teja_t",teja)
        if lados:
            for xa,y0,xb,y1 in s.d["lados"]:
                if x0 is not None and (xa+xb)/2<x0 or x1 is not None and (xa+xb)/2>x1: continue
                b=min(s.g(min(max(xa,0),s.W)),s.g(min(max(xb,0),s.W)))+abajo; s.cara([(xa,y0,b),(xb,y1,b),(xb,y1,f(y1)-.02),(xa,y0,f(y0)-.02)],"cal_t",col)
    def alero(s,H,vuelo=.85,pend=.42,tabla="#7a5238",par="#463024",x0=0.,x1=None,**k): x1=s.W if x1 is None else x1; s.cubierta([(x0,0),(x1,0)],H,vuelo,pend,s.d["yc"],s.d["yc"]*2,tabla=tabla,par=par,solo=True,**k)
    # ---- descripcion corta: puerta, ventana y balcon con sus adornos. Las medidas de cada pieza salen de DIM
    def pieza(s,n,x,z,w,h,y,ti): a,b=DIM[n]; s.pon(n,x,z,y,0,(w/a,1,h/b),ti)
    def puerta(s,x,w,alto,n="puerta_dos",ti="#5b3322",marco=None,grada=.14,pr=.36,lintel=None,num=None,jamba=CAL,piedra=None,y=None):
        """alto: del hueco, desde la grada. marco: (ancho, color). lintel: color de la viga. piedra: color de una portada de sillares"""
        z=s.g(x)+grada; l=l_rect(x,z,w,alto); s.vano(l,pr,jamba); s.pieza(n,x,z,w,alto,pr-.06 if y is None else y,ti); s.caja(x-w/2-.04,x+w/2+.04,-.07,pr,s.g(x)-.6,z,"piedra_t","#7c7873","a")
        if marco: s.aro(l,marco[0],.035,"cal_t",marco[1],sin=(0,))
        if lintel: s.caja(x-w/2-.38,x+w/2+.38,-.05,.05,z+alto,z+alto+.13,"madera_t",lintel)
        if piedra: s.pon("portada_dintel",x,z,0,0,(w/1.72,1,alto/2.35),piedra)
        if num: s.numero(x,z+alto+(.30 if not piedra else .24*alto/2.35)+(.12 if lintel else 0),num)
        return z
    def ventana(s,x,z,w,h,n="ventana_chica",ti="#5b3322",marco=None,pr=.32,lintel=None,jamba=CAL,repisa=None,reja=False,ante=None,pots=0,arco=False):
        """ante: color del antepecho de balaustres que lleva debajo. repisa: color de un alfeizar moldurado"""
        l=l_rect(x,z,w,h); s.vano(l,pr,jamba); s.pieza(n,x,z,w,h,pr-.06,ti)
        if marco: s.aro(l,marco[0],.035,"cal_t",marco[1])
        if lintel: s.caja(x-w/2-.28,x+w/2+.28,-.05,.05,z+h,z+h+.12,"madera_t",lintel)
        if repisa: s.cornisa(x-w/2-.18,x+w/2+.18,z-.17,.17,.14,repisa)
        if reja: s.pon("reja",x,z,-.0,0,((w+.1)/.94,1,h/1.63))
        if ante: s.pon("antepecho",x,z-.62,0,0,((w+.35)/1.24,1,1),ante)
        if pots: s.reparto(x,z,w*.8,.10,["maceta_barro"],pots)
    def balcon(s,x,z,n="balcon_ronda",ti="#4a3022",mac=1,col=(-1,1),pza="puertaventana_angosta",w=1.0,h=2.05,tp="#5b3322",marco=None,lintel=None,jamba=CAL,pr=.34):
        """puertaventana con su balcon; mac macetas en el piso y colgadas en las esquinas col"""
        l=l_rect(x,z,w,h); s.vano(l,pr,jamba); s.pieza(pza,x,z,w,h,pr-.06,tp); s.pon(n,x,z,0,0,(1,1,1),ti); a,f,_=dict(balcon_ronda=(1.44,.52,0),balcon_azul=(2.25,.72,0),balcon_can_a=(1.75,.8,0),balcon_can_b=(3.35,.8,0),balcon_forjado=(2.,.8,0),balcon_rojo_a=(2.65,.78,0),balcon_rojo_b=(1.6,.62,0),balcon_balaustre=(1.9,.6,0))[n]
        if marco: s.aro(l,marco[0],.035,"cal_t",marco[1],sin=(0,))
        if lintel: s.caja(x-w/2-.28,x+w/2+.28,-.05,.05,z+h,z+h+.12,"madera_t",lintel)
        if mac: s.reparto(x,z if "balau" not in n else z+.85,a*.72,-f*.55 if "balau" not in n else -.48,["maceta_loza","maceta_barro"],mac)
        if col: s.colgadas(x,z+.86,a*.86,-f+.03,col)
    def almohadillado(s,x0,x1,z0,z1,alto=.44,largo=1.15,col="#cfc8ba",huecos=()):
        """Juntas pintadas de falso sillar"""
        n=max(1,round((z1-z0)/alto)); q=[(min(p[0] for p in h)-.02,max(p[0] for p in h)+.02,min(p[1] for p in h)-.02,max(p[1] for p in h)+.02) for h in list(s.hue)+list(huecos)]
        def raya(a,b,z,zz):
            """horizontal de a a b, saltando los huecos"""
            c=sorted((u,v) for u,v,t,w in q if t<z<w and v>a and u<b); t=[a]+[m for u,v in c for m in (max(a,u),min(b,v))]+[b]
            for u,v in zip(t[::2],t[1::2]):
                if v-u>.05: s.cara([(u,-.012,z),(v,-.012,z),(v,-.012,z+.025),(u,-.012,z+.025)],"cal_t",col)
        for i in range(n+1):
            z=z0+(z1-z0)*i/n; raya(x0,x1,z,0)
            if i<n:
                x=x0+(largo/2 if i%2 else largo)
                while x<x1-.1:
                    if not any(u<x<v and t<z+alto*.5<w for u,v,t,w in q): s.cara([(x,-.012,z),(x+.022,-.012,z),(x+.022,-.012,z+(z1-z0)/n),(x,-.012,z+(z1-z0)/n)],"cal_t",col)
                    x+=largo
def azul():
    """Esquina azul de tres pisos con chaflan. Fotos 82, 90, 128, 131"""
    s=Casa("azul",8.7); W=19.7; C="#aab2bc"; Z="#a09388"; A="#2b4a75"; PZ=[(3.59,1.6),(8.70,1.6),(13.44,1.6)]; H=11.5; VU=.95; PE=.44; TB="#4a382c"; PR="#332722"
    leg=2.8; a=(0,0); L1=(W,0); q=RON["guayaquil"]["azul"]; e0,e1=bl(*q[0]),bl(*q[1]); R=Matrix.Rotation(-radians(s.giro),3,"Z"); f=lambda p:(R@Vector((p[0]-s.a[0],p[1]-s.a[1],0))); E1=f(e1); E0=Vector((s.W,0,0)); u=(E1-E0).normalized(); c0=E0+u*leg; LG=(E1-c0).length; largo=[(0,0),(W,0),(c0.x,c0.y),(E1.x,E1.y)]
    def ventana(x,z,h,alto_marco,ras,k):
        l=l_rect(x,z,1.62,h); s.vano(l,.42,"#eef0ef"); s.aro(l,alto_marco,.035,"cal_t",CAL); s.pon("ventana_azul_"+k,x,z,.36,0,(1.62/1.65,.75,h/2.75),A)
        if ras: s.pon("baranda_ras",x,z,0); s.colgadas(x,z+.88,1.05,-.13,(-1,1) if k=="a" else (1,)); s.reparto(x+.1,z+.0,.9,.12,["maceta_loza"],1)
    with s.frente():
        for i,(x,w) in enumerate(PZ):
            z=s.g(x)+[.17,.22,.32][i]; l=l_rect(x,z,1.55,2.86-z); s.vano(l,.45,C); s.pon("puerta_tablas",x,z,.40,0,(1.55/1.5,1,(2.86-z)/2.6),A); s.caja(x-.80,x+.80,-.20 if i==2 else -.02,.45,s.g(x)-.5,z,"piedra_t","#7c7873","a");
            if i==2: s.caja(x-.95,x+.95,-.48,-.20,s.g(x)-.5,z-.16,"piedra_t","#7c7873","a")
            s.numero(x,2.98,["14","10","04"][i]); ventana(x,3.55,2.72,.24,True,"ab"[i%2]); ventana(x,7.62,2.66,.18,False,"ba"[i%2]); s.pon("balcon_azul",x,7.60,0); s.colgadas(x,7.6+.88,1.5,-.66,(-1,1) if i!=1 else (1,)); s.reparto(x,7.60,1.6,-.40,["maceta_loza","maceta_barro"],2+i%2)
        s.zocalo(0,W,1.22,.075,"mamposteria_t",Z,PZ)
        s.liston(0,W,6.62,.10,.05); s.liston(0,W,6.74,.07,.03); s.cornisa(0,W,7.10,.38,.15); s.cornisa(0,W,10.98,.30,.13); s.muro(H,"cal_t",C,0,W)
        for x in (6.3,16.4): s.tornapunta(x,H,PE,VU,1.05,tubo="#a4acb7",hasta=s.g(x)+1.5 if x<10 else 7.6)
        s.letras(11.1,2.18,"Café Restaurante",.17); s.lamina(14.75,15.75,2.35,2.75,-.30,"tabla",grosor=.03); s.tubo([(14.7,-.02,2.92),(14.7,-.72,2.92)],.012,5,"hierro",NEGRO); s.tubo([(14.75,-.30,2.92),(14.75,-.30,2.72)],.006,3,"hierro",NEGRO); s.tubo([(15.75,-.30,2.92),(15.75,-.30,2.72)],.006,3,"hierro",NEGRO); s.tubo([(14.7,-.30,2.92),(15.8,-.30,2.92)],.012,4,"hierro",NEGRO)
        s.lamina(1.1,1.75,s.g(1.4)+1.25,s.g(1.4)+2.12,-.09,"menu",grosor=.03); s.pon("medidor",16.9,s.g(16.9)+1.75,-.0,0,(1,1,1),C); s.pon("farol_pared",6.3-1.0,3.6,0)
        # chaflan
        ang=math.degrees(math.atan2(c0.y,c0.x-W)); LC=hypot(c0.x-W,c0.y); gc=s.g(W+1.0)
        with s.en(W,0,0,ang):
            m=LC/2; z=gc+.12; l=l_rect(m,z,1.72,2.50); s.canto(l,0,.42,"cal_t",C,True); s.pon("portada_dintel",m,z,0,0,(1,1,2.5/2.35),"#8b8279"); s.pon("puerta_tablas",m,z,.36,0,(1.72/1.5,1,2.5/2.6),A); s.caja(m-.95,m+.95,-.25,.42,gc-.6,z,"piedra_t","#7c7873","a")
            h2=l_rect(m,3.55,1.62,2.72); s.canto(h2,0,.42,"cal_t","#eef0ef",True); s.aro(h2,.24,.035,"cal_t",CAL); s.pon("ventana_azul_a",m,3.55,.36,0,(.98,.75,.99),A); s.pon("baranda_ras",m,3.55,0); s.colgadas(m,4.43,1.05,-.13,(1,)); h3=l_rect(m,7.62,1.62,2.66); s.canto(h3,0,.42,"cal_t","#eef0ef",True); s.aro(h3,.18,.035,"cal_t",CAL); s.pon("ventana_azul_b",m,7.62,.36,0,(.98,.75,.967),A); s.pon("balcon_azul",m,7.60,0); s.colgadas(m,8.48,1.5,-.66,(-1,)); s.reparto(m,7.6,1.5,-.4,["maceta_loza"],2)
            s.pared([(0,gc-.9),(LC,gc-.9),(LC,H),(0,H)],[l,h2,h3],0,"cal_t",C); s.pared([(0,gc-.7),(m-1.32,gc-.7),(m-1.32,gc+1.22),(0,gc+1.22)],(),-.075,"mamposteria_t",Z); s.pared([(m+1.32,gc-.7),(LC,gc-.7),(LC,gc+1.22),(m+1.32,gc+1.22)],(),-.075,"mamposteria_t",Z)
            for x0,x1 in ((0,m-1.32),(m+1.32,LC)): s.cara([(x0,-.075,gc+1.22),(x1,-.075,gc+1.22),(x1,0,gc+1.22),(x0,0,gc+1.22)],"mamposteria_t",Z)
            s.liston(0,LC,6.62,.10,.05); s.liston(0,LC,6.74,.07,.03); s.cornisa(0,LC,7.10,.38,.15); s.cornisa(0,LC,10.98,.30,.13); s.lamina(LC-1.02,LC-.38,3.02,3.18,-.01,"guayaquil"); s.pon("farol_pared",.45,3.35,0)
        # calle Guayaquil: solo el primer tramo sale en fotos; el resto, estimado
        an2=math.degrees(math.atan2(E1.y-c0.y,E1.x-c0.x)); gg=RON["guayaquil"]["azul_suelo"]; G=lambda x: float(np.interp((x+leg)/(LG+leg),np.linspace(0,1,9),gg))-s.z0
        with s.en(c0.x,c0.y,0,an2):
            B=[2.6,6.9,11.2,15.5]; hu=[]
            for i,x in enumerate(B):
                h3=l_rect(x,7.62,1.62,2.66); hu.append(h3); s.canto(h3,0,.42,"cal_t","#eef0ef",True); s.aro(h3,.18,.035,"cal_t",CAL); s.pon("ventana_azul_"+"ab"[i%2],x,7.62,.36,0,(.98,.75,.967),A); s.pon("balcon_azul",x,7.60,0); s.reparto(x,7.6,1.5,-.4,["maceta_loza","maceta_barro"],2)
                if i in (0,2): r=l_rect(x,G(x)+1.35,.95,.55); hu.append(r); s.canto(r,0,.25,"cal_t",CAL,True); s.pon("rejilla",x,G(x)+1.35,.15,0,(.95,1,1.25),"#5b5855")
                else: z=G(x)+.12; r=l_rect(x,z,1.5,2.6); hu.append(r); s.canto(r,0,.42,"cal_t",C,True); s.pon("puerta_tablas",x,z,.38,0,(1,1,1),A); s.caja(x-.8,x+.8,-.05,.42,G(x)-.6,z,"piedra_t","#7c7873","a")
                if i in (1,3): h2=l_rect(x,4.35,1.62,1.95); hu.append(h2); s.canto(h2,0,.42,"cal_t","#eef0ef",True); s.aro(h2,.2,.035,"cal_t",CAL); s.pon("ventana_azul_a",x,4.35,.36,0,(.98,.75,1.95/2.75),A)
            s.pared([(0,G(0)-.9),(LG,G(LG)-.9),(LG,H),(0,H)],hu,0,"cal_t",C); v=[0,B[1]-.8,B[1]+.8,B[3]-.8,B[3]+.8,LG]
            for x0,x1 in zip(v[::2],v[1::2]): s.pared([(x0,G(x0)-.7),(x1,G(x1)-.7),(x1,G(x1)+1.22),(x0,G(x0)+1.22)],(),-.075,"mamposteria_t",Z); s.cara([(x0,-.075,G(x0)+1.22),(x1,-.075,G(x1)+1.22),(x1,0,G(x1)+1.22),(x0,0,G(x0)+1.22)],"mamposteria_t",Z)
            s.liston(0,LG,6.62,.10,.05); s.liston(0,LG,6.74,.07,.03); s.cornisa(0,LG,7.10,.38,.15); s.cornisa(0,LG,10.98,.30,.13)
            for x in (4.7,13.3): s.tornapunta(x,H,PE,VU,1.05,tubo="#a4acb7",hasta=G(x)+1.4)
        # cubierta en escuadra con patio dentro (estimado)
        zr,zf=s.cubierta(largo,H,VU,PE,4.6,9.0,tabla=TB,par=PR,paso=.55,ext=(0,0)); I=desplaza(largo,-9.0); s.malla([(p[0],p[1],zf) for p in I]+[(p[0],p[1],3.4) for p in I],[(i,i+1,5+i,4+i) for i in range(3)],"cal_t","#d9d3c6"); s.malla([(I[0][0],I[0][1],3.4),(I[1][0],I[1][1],3.4),(I[2][0],I[2][1],3.4),(I[3][0],I[3][1],3.4),(E1.x-14,E1.y+1.,3.4),(0,s.fi,3.4)],[(0,1,2,3,4,5)],"losa_t","#d8d2c8")
        s.hastial(0.,9.0,4.6,H,PE,s.g(0)-1.5,-1,"cal_t","#8fa0b6"); s.cara([(0,s.fi,-2),(0,9.0,-2),(0,9.0,4.2),(0,s.fi,4.2)],"cal_t","#d9d3c6")
        with s.en(E1.x,E1.y,0,an2): s.hastial(0.,9.0,4.6,H,PE,G(LG)-1.5,1,"cal_t","#8fa0b6")
    return s

def rosada():
    """Fotos 90, 118, 128, 131"""
    s=Casa("rosada",6.9); C="#e6c3c1"; H=11.55; PE=.44; XA,XB=6.9,2.1; TB="#8a4634"; PR="#4c2a20"
    with s.frente():
        z=s.g(XA)+.06; l=l_rect(XA,z,2.36,3.42-z); s.vano(l,.48,CAL); s.aro(l,.22,.04,"cal_t",CAL,sin=(0,)); s.pon("puerta_celosia",XA,z,.42,0,(2.36/2.4,1,(3.42-z)/3.3),"#413b39"); s.numero(XA,3.76,"18")
        z=s.g(XB)+.14; l=l_rect(XB,z,1.2,2.95-z); s.vano(l,.42,CAL); s.aro(l,.18,.035,"cal_t",CAL,sin=(0,)); s.pon("puerta_angosta",XB,z,.36,0,(1.2/1.08,1,(2.95-z)/2.45),"#4a241a"); s.numero(XB,3.24,"24"); s.caja(XB-.7,XB+.7,-.12,.4,s.g(XB)-.5,z,"piedra_t","#7c7873","a")
        l=l_arco(XA,6.0,1.75,1.50); s.vano(l,.42,CAL); s.pon("ventana_arco",XA,6.0,.36,0,(1,1,1.5/1.495),"#4b2c22"); s.pon("repisa_dentada_a",XA,6.0,0,0,(1,1.15,1.35),CAL); s.colgadas(XA,5.86,1.9,-.30,(1,))
        l=l_rect(XB,4.50,1.12,2.85); s.vano(l,.42,CAL); s.aro(l,.15,.035,"cal_t",CAL); s.pon("puertaventana_angosta",XB,4.50,.36,0,(1.12,1,2.85/2.05),"#4b2c22"); s.pon("balcon_forjado",XB,4.50,0,0,(1,1,1),"#e8e4dc"); s.reparto(XB,4.5,1.6,-.42,["maceta_loza","maceta_barro"],4); s.colgadas(XB,5.36,1.7,-.74)
        s.liston(4.1,9.25,8.42,.09,.05)
        for x in (6.10,7.55): l=l_arco(x,9.55,.95,1.17); s.vano(l,.38,CAL); s.pon("ventana_arquito",x,9.55,.32,0,(1,1,1),"#4b2c22")
        s.pon("repisa_dentada_b",6.83,9.55,0,0,(1,1.15,1.35),CAL); s.reparto(6.83,9.55,2.4,-.15,["maceta_barro"],3)
        l=l_arco(XB,9.45,1.0,1.42); s.vano(l,.38,CAL); s.pon("ventana_arquito",XB,9.45,.32,0,(1/.95,1,1.42/1.175),"#4b2c22"); s.cornisa(XB-1.05,XB+1.05,9.22,.23,.22)
        for x,w in ((.14,.28),(3.95,.27),(9.26,.28)): s.pilastra(x,w,s.g(x)-.6,11.05,.055)
        s.cornisa(0,s.W,11.02,.36,.14,"#ecd0cf"); s.muro(H,"cal_t",C); s.zocalo(0,s.W,.52,.07,"sillar_t","#b8b2ab",[(XA,2.8),(XB,1.56)])
        s.tejado(H,.86,PE,4.6,tabla=TB,par=PR,paso=.5); s.bajas(H,PE,4.6,col="#d8c3bd"); s.tornapunta(4.35,H,PE,.86,1.0,tubo="#dfbab8",hasta=s.g(4.3)+1.4)
        s.lamina(8.62,9.22,s.g(8.9)+.10,s.g(8.9)+.98,-.20,"menu",grosor=.04); s.lamina(4.6,5.1,s.g(4.8)+1.15,s.g(4.8)+1.88,-.02,"cartel"); s.bandera(5.45,2.35); s.bandera(8.35,2.35)
    return s

def blanca():
    """Blanca con dinteles, repisas y losas rojas. Fotos 105, 118, 119, 120"""
    s=Casa("blanca",5.38); C="#e9e4dc"; R="#c95646"; H=9.95; PE=.42; X=(2.24,5.38,8.50)
    def dintel(x,z,w,h,ab=.24): s.canto([(x-w/2,z),(x+w/2,z),(x+w/2+ab,z+h),(x-w/2-ab,z+h)],-.045,0,"cal_t",R); s.pared([(x-w/2,z),(x+w/2,z),(x+w/2+ab,z+h),(x-w/2-ab,z+h)],(),-.045,"champeado_t",R,lm=False)
    def herradura(x,z,r):
        n=12; P=lambda k,q:(x+k*cos(radians(-14+208*q/n)),z+k*sin(radians(-14+208*q/n))); I=[P(r,q) for q in range(n+1)]; E=[P(r*(1.62 if 0<q<n else 1.70),q) for q in range(n+1)]; p=[(a,-.045,b) for a,b in I+E]+[(a,0,b) for a,b in E]+[(a,0,b) for a,b in I]; m=n+1; s.malla(p,[(q,m+q,m+q+1,q+1) for q in range(n)],"champeado_t",R); s.malla(p,[(m+q,2*m+q,2*m+q+1,m+q+1) for q in range(n)]+[(q+1,3*m+q+1,3*m+q,q)[::-1] for q in range(n)]+[(0,3*m,2*m,m),(n,m+n,2*m+n,3*m+n)],"cal_t",R)
    with s.frente():
        for i,x in enumerate(X):
            w=1.85 if i==1 else 1.72; z=s.g(x)+.05; l=l_rect(x,z,w,2.42-z); s.vano(l,.45,R); s.pon("tienda",x,z,.32,0,(w/1.85,1,(2.42-z)/2.3),"#6a3a22"); dintel(x,2.42,w,.33)
        z=3.62
        for x in (X[0],X[2]):
            l=l_rect(x,z,1.30,2.45); s.vano(l,.36,R); s.pon("puertaventana",x,z,.31,0,(1,1,1),"#8a5630"); dintel(x,z+2.45,1.30,.36); s.pon("balcon_rojo_a",x,z,0,0,(1,1,1),R); s.colgadas(x,z+.95,2.25,-.88); s.reparto(x,z,2.1,-.42,["maceta_loza","maceta_barro"],4)
        l=l_rect(X[1],4.52,1.27,1.55); s.vano(l,.36,R); s.pon("ventana_dos",X[1],4.52,.31,0,(1,1,1.55/1.6),"#8a5630"); dintel(X[1],6.07,1.27,.36); s.pon("repisa_roja_a",X[1],4.52,0,0,(1,1,1),R); s.reparto(X[1],4.52,1.5,-.15,["maceta_barro"],3)
        for x in (X[0],X[2]):
            l=l_arco(x,8.10,1.15,.935); s.vano(l,.36,R); s.pon("ventana_abanico",x,8.10,.31,0,(1,1,1),"#8a5630"); herradura(x,8.10+.36,.575); s.pon("repisa_roja_b",x,8.10,0,0,(1,1,1),R); s.reparto(x,8.10,1.2,-.15,["maceta_barro"],2)
        l=l_red(X[1],7.32,1.16,1.72,.5); s.vano(l,.36,R); s.pon("puertaventana_naranja",X[1],7.32,.31,0,(1,1,1.72/2.28),"#8a5630"); herradura(X[1],8.46,.58); s.pon("balcon_rojo_b",X[1],7.32,0,0,(1,1,1),R); s.reparto(X[1],7.32,1.25,-.34,["maceta_loza"],3)
        s.liston(0,s.W,9.55,.30,.10,R); s.muro(H,"cal_t",C); s.pintado(0,s.W,.62,"cal_t",R,[(x,1.86 if i==1 else 1.73) for i,x in enumerate(X)]); s.tejado(H,.86,PE,4.4,tabla="#a5754a",par="#5a3c26",paso=.62); s.bajas(H,PE,4.4,col="#ded8cb")
        s.numero(X[1],3.02,"34"); s.numero(X[0],2.92,"36"); s.pon("foco",4.05,3.62,0); s.pon("foco",6.75,3.62,0); s.bandera(4.15,2.15); s.bandera(6.62,2.15); s.bandera(1.05,4.55,"bandera_ecuador",1.1)
        # tejidos colgados en la tienda de abajo
        for i,(x,k) in enumerate(((7.42,"#b53a2a"),(7.42,"#2f6f78"),(9.62,"#c98a2c"))):
            zz=s.g(x)+.35+.0*i; y=-.05-.06*(i%2)
            for j in range(9): h=1.75-.12*(i%2); K=[k,"#f0e2c0","#2a3f74",k,"#d9a441","#6e2438",k,"#e8e2d2","#2d5a43"][j]; s.caja(x-.26,x+.26,y-.02,y,zz+h*j/9,zz+h*(j+1)/9,"tela_t",K,"a" if 0<j<8 else "a")
    return s

def calicanto():
    """Crema de dos pisos con zocalo gris pintado y portada de sillares. Fotos 57, 60, 105, 116, 117"""
    s=Casa("calicanto",6.55); C="#ded4ba"; Z="#65738a"; H=6.6; PE=.42; M="#753b29"
    with s.frente():
        z=s.g(1.8)+.15; l=l_rect(1.8,z,1.25,2.52-z); s.vano(l,.42,"#ddd8cb"); s.pon("puerta_dos",1.8,z,.36,0,(1,1,(2.52-z)/2.35),M); s.numero(1.8,2.66,"44"); s.caja(1.1,2.5,-.10,.4,s.g(1.8)-.5,z,"piedra_t","#8a857f","a")
        z=s.g(6.55)+.22; l=l_rect(6.55,z,1.72,2.35); s.vano(l,.40,"#8f867e",mat="piedra_t"); s.pon("portada_dintel",6.55,z,0,0,(1,1,1),"#8f867e"); s.pon("puerta_tres",6.55,z,.30,0,(1,1,1),M); s.caja(5.65,7.45,-.06,.4,s.g(6.55)-.5,z,"piedra_t",Z,"a"); s.numero(6.55,z+2.58,"38")
        z=s.g(9.6)+.16; l=l_rect(9.6,z,1.25,2.38-z); s.vano(l,.40,CAL); s.pon("puerta_dos",9.6,z,.34,0,(1,1,(2.38-z)/2.35),M); s.caja(8.5,10.7,-.045,.05,2.40,2.51,"madera_t","#5a4636"); s.numero(9.6,2.66,"36"); s.caja(8.9,10.3,-.05,.4,s.g(9.6)-.5,z,"piedra_t","#8a857f","a")
        for x,n in ((2.35,"ventana_luces"),(6.75,"ventana_rejilla"),(10.35,"ventana_rejilla")): l=l_rect(x,3.95,1.32,1.66); s.vano(l,.34,"#f2ecdc"); s.pon(n,x,3.95,.28,0,(1.32/1.4,1,1.66/1.75),"#5f3a26")
        s.muro(H,"cal_t",C); s.perfil(0,s.W,[(0,3.38),(.05,3.36),(.05,3.38),(0,3.44)],"cal_t",C); s.pintado(0,s.W,1.18,"cal_t",Z,[(1.8,1.27),(6.55,2.64),(9.6,1.27)]); s.tejado(H,.92,PE,4.6,tabla="#7a6350",par="#4a3a30",paso=.68); s.bajas(H,PE,4.6,col="#ddd6c4"); s.tornapunta(4.75,H,PE,.92,.95,tubo="#e4dcc4",hasta=3.0)
        s.bandera(4.95,2.35); s.bandera(8.12,2.35,"bandera_ecuador"); s.letras(10.95,1.62,"Artesanías",.16); s.pon("farol_pared",11.5,3.1,0); s.pon("medidor",3.3,s.g(3.3)+1.75,0,0,(1,1,1),C)
    return s

def amarilla():
    """Esquina baja y redondeada. La cara de La Ronda no sale en ninguna foto: huecos estimados. Fotos 81, 82, 91"""
    s=Casa("amarilla",3.7); C="#e1c083"; N="#da8757"; Z="#4d4a4a"; H=3.25; PE=.34; q=RON["guayaquil"]["amarilla"]; f=lambda p:(Matrix.Rotation(-radians(s.giro),3,"Z")@Vector((p[0]-s.a[0],p[1]-s.a[1],0))); E1=f(bl(*q[1])); u=E1.normalized(); LG=E1.length; r=2.3
    # linea de fachada de izquierda a derecha: Guayaquil (del fondo a la esquina), curva y La Ronda
    n=7; p0=u*r; p1=Vector((r,0,0)); cu=[]
    for i in range(n+1): t=i/n; b=p0*(1-t)**2+Vector((0,0,0))*2*t*(1-t)+p1*t*t; cu.append((b.x,b.y))
    gg=RON["guayaquil"]["amarilla_suelo"]; G=lambda x: float(np.interp(max(0,min(1,x/LG)),np.linspace(0,1,9),gg))-s.z0; linea=[(E1.x,E1.y)]+cu+[(s.W,0)]
    with s.frente():
        d=[]; ac=0
        for i in range(len(linea)): ac+=0 if i==0 else math.dist(linea[i],linea[i-1]); d.append(ac)
        for i in range(len(linea)-1):
            a,b=linea[i],linea[i+1]; L=math.dist(a,b); ang=math.degrees(math.atan2(b[1]-a[1],b[0]-a[0])); ga=G(math.hypot(*a)) if i<4 else s.g(a[0]); gb=G(math.hypot(*b)) if i<3 else s.g(b[0])
            with s.en(a[0],a[1],0,ang):
                hu=[]; pu=[]
                if i==0:
                    x=L-1.25; z=gb+.18+.0; l=l_rect(x,z,1.15,2.25); hu.append(l); pu.append((x,1.17)); s.canto(l,0,.30,"cal_t",CAL,True); s.pon("puertaventana",x,z,.24,0,(1.15/1.3,1,2.25/2.45),"#7a3f22"); s.caja(x-1.05,x+1.05,-.05,.05,z+2.28,z+2.40,"madera_t","#6a4a34"); s.lamina(x-.62,x+.62,z+2.52,z+2.86,-.02,"guayaquil"); s.lamina(x-1.75,x-1.10,z+2.05,z+2.46,-.02,"ronda")
                    for xx in (1.55,4.0): l=l_rect(xx,.95,1.35,1.05); hu.append(l); s.canto(l,0,.28,"cal_t",N,True); s.pon("ventana_dos",xx,.95,.22,0,(1.35/1.27,1,1.05/1.6),"#6a3520"); s.liston(xx-.8,xx+.8,.86,.09,.08,N)
                    l=l_rect(2.9,ga+.35,1.35,2.15);
                    if ga<-1.2: hu.append(l); pu.append((2.9,1.37)); s.canto(l,0,.40,"cal_t",C,True); s.pon("tienda",2.9,ga+.35,.30,0,(1.35/1.85,1,2.15/2.3),"#5a3120")
                if i==len(linea)-2:
                    x=1.35; z=s.g(a[0]+x)+.12; l=l_rect(x,z,1.05,2.2); hu.append(l); pu.append((x,1.07)); s.canto(l,0,.32,"cal_t",CAL,True); s.pon("puerta_dos",x,z,.26,0,(1.05/1.25,1,2.2/2.35),"#6a3520"); s.caja(x-.95,x+.95,-.05,.05,z+2.22,z+2.33,"madera_t","#6a4a34")
                    x=3.55; l=l_rect(x,1.25,1.15,1.15); hu.append(l); s.canto(l,0,.30,"cal_t",CAL,True); s.pon("ventana_chica",x,1.25,.24,0,(1.15,1,1.15/1.22),"#6a3520"); s.pon("reja",x,1.22,0,0,(1.2,1,.72)); s.letras(L-.0-1.0,2.12,"Fonda",.20)
                s.pared([(0,ga-1.),(L,gb-1.),(L,H),(0,H)],hu,0,"cal_t",C); v=[0]+[t for x,w in sorted(pu) for t in (x-w/2,x+w/2)]+[L]
                gz=lambda x: ga+(gb-ga)*x/L
                for x0,x1 in zip(v[::2],v[1::2]):
                    e=.008 if 0<i<len(linea)-2 else 0; s.pared([(x0-e,gz(x0)-.9),(x1+e,gz(x1)-.9),(x1+e,gz(x1)+1.08),(x0-e,gz(x0)+1.08)],(),-.012,"cal_t",Z) if x1-x0>.02 else None
        # moldura naranja y cubierta que sube hacia dentro
        M=[(0,H-.38),(.05,H-.36),(.05,H-.22),(.13,H-.12),(.13,H),(0,H)]; O=[desplaza(linea,v) for v,_ in M]
        for k in range(len(M)-1): s.malla([(*p,M[k][1]) for p in O[k]]+[(*p,M[k+1][1]) for p in O[k+1]],[(i,i+1,len(linea)+i+1,len(linea)+i) for i in range(len(linea)-1)],"cal_t",N,suave=False)
        zr,zf=s.cubierta(linea,H+.02,.34,PE,2.0,2.1,tabla="#a08468",par="#6a4a34",canal=None,cane=False,fin=H+.17+2.0*PE-.05,teja="#f2ece6"); I=desplaza(linea,-2.1); m=len(I); zt=zf; s.piso(I+[(s.W,s.fd),(E1.x+2.4,s.fd-.4)],zt,"losa_t","#c9c2b6")     # azotea (estimado)
        s.cara([(s.W,0,-1),(s.W,s.fd,-2),(s.W,s.fd,zt),(s.W,0,H)],"cal_t",C)
    return s

def ocre():
    """Un piso sobre base de piedra, con pretil y pilastrillas. Fotos 91, 97, 129"""
    s=Casa("ocre",8.85); C="#d9b684"; N="#dfa574"; Z="#7c7571"; H=4.72; XV=(4.8,8.85); XP=2.0
    with s.frente():
        z=s.g(XP)+.26; l=l_rect(XP,z,1.45,3.75-z); s.vano(l,.46,CAL); s.aro(l,.27,.05,"cal_t",N,sin=(0,)); s.pon("puerta_tres",XP,z,.36,0,(1.45/1.72,1,2.55/2.35),"#4e2418"); s.caja(XP-.725,XP+.725,.34,.44,z+2.55,3.75,"madera_t","#4e2418","a"); s.caja(XP-.55,XP+.55,.32,.36,z+2.72,3.60,"madera_t","#5b2c1e","a"); s.caja(XP-.8,XP+.8,-.16,.45,s.g(XP)-.6,z,"piedra_t","#a39c92","a"); s.numero(XP,4.12,"11")
        for x in XV:
            l=l_rect(x,2.15,1.32,1.62); l2=l_rect(x,2.15,1.10,1.55); s.vano(l,.42,CAL,l2=l2); s.pon("ventana_ocre",x,2.15,.36,0,(1.10/1.05,1,1.55/1.62),"#7a4526"); s.aro(l,.27,.05,"cal_t",N,sin=(0,)); s.cornisa(x-1.05,x+1.05,1.98,.17,.15,N)
            for q in (-1,1): s.caja(x+q*.795-.135,x+q*.795+.135,-.05,0,1.0,1.98,"cal_t",N,"ab")
            s.pon("rejilla",x,s.g(x)+.22,-.105,0,(.98,1,.95),"#6a6661")
        for x,w in ((.30,.58),(s.W-.33,.64)): s.pilastra(x,w,1.0,H+.02,.055,N)
        s.muro(H+.05,"cal_t",C); s.zocalo(0,s.W,0,.10,"sillar_t",Z,[(XP,1.99)],nivel=1.02); s.cornisa(0,s.W,H,.42,.20,N)
        # pretil: tablero, albardilla y pilastrillas redondeadas
        P=H+.42; s.pared([(0,P),(s.W,P),(s.W,P+.80),(0,P+.80)],(),0,"cal_t",C); s.cara([(s.W,.28,P-.4),(0,.28,P-.4),(0,.28,P+.80),(s.W,.28,P+.80)],"cal_t",C); s.liston(0,s.W,P+.72,.10,.05,N); s.cara([(0,-.05,P+.82),(s.W,-.05,P+.82),(s.W,.28,P+.82),(0,.28,P+.82)],"cal_t",N)
        for x in (.30,3.42,6.72,s.W-.33): t=[(x-.26,P-.02),(x+.26,P-.02),(x+.26,P+1.18)]+[(x+.26*cos(radians(a)),P+1.18+.24*sin(radians(a))) for a in (30,60,90,120,150)]+[(x-.26,P+1.18)]; s.pared(t,(),-.09,"cal_t",N,lm=False); s.canto(t,-.09,.30,"cal_t",N)
        for x,r in ((1.86,.17),(5.07,.0),(8.7,.17)):
            if r: V=[(x+r*cos(radians(a)),P+.36+r*sin(radians(a))) for a in range(0,360,36)]; s.pared(V,(),-.035,"cal_t",CAL,lm=False); s.canto(V,-.035,0,"cal_t",CAL); V=[(x+.6*r*cos(radians(a)),P+.36+.6*r*sin(radians(a))) for a in range(0,360,60)]; s.pared(V,(),-.055,"cal_t","#c9b38a",lm=False); s.canto(V,-.055,-.03,"cal_t","#c9b38a")
            else: s.caja(x-.36,x+.36,-.03,0,P+.05,P+.71,"cal_t",CAL,"a"); s.lamina(x-.27,x+.27,P+.11,P+.65,-.032,"azulejo")
        # cubierta baja detras del pretil (estimado)
        s.malla([(0,.28,P-.1),(s.W,.28,P-.1),(s.W,s.fd,P+.9),(0,s.fi,P+.9)],[(0,1,2,3)],"teja_t","#e8e0d8"); s.cara([(s.W,s.fd,-2),(0,s.fi,-2),(0,s.fi,P+.9),(s.W,s.fd,P+.9)],"cal_t","#d9d3c6"); s.cara([(0,s.fi,-2),(0,0,-2),(0,0,P+.8),(0,.28,P+.8),(0,s.fi,P+.9)],"cal_t","#cdb88f"); s.pon("medidor",6.72,s.g(6.7)+2.05,0,0,(1,1,1),C)
    return s

def naranja():
    """Champeado naranja, cinco vanos y balcon de balaustres. Fotos 97, 129, 130"""
    s=Casa("naranja",6.2); C="#d29c80"; H=7.45; PE=.42; X=(1.37,3.76,6.2,8.64,11.03); TB="#7d4a30"; PR="#4a2c1e"
    with s.frente():
        for i,x in enumerate(X):
            z=s.g(x)+.16; w=1.35 if i==2 else 1.08; T=2.62; l=l_rect(x,z,w,T-z); s.vano(l,.40,CAL)
            if i==2: s.pon("tienda",x,z,.30,0,(w/1.85,1,(T-z)/2.3),"#4a2a1c")
            else: s.pon("puerta_angosta",x,z,.34,0,(1,1,(T-z)/2.45),"#4e2418")
            for q in (-1,1): s.caja(x+q*(w/2+.07)-.07,x+q*(w/2+.07)+.07,-.035,0,z,T,"cal_t",CAL,"ab")
            s.caja(x-w/2-.20,x+w/2+.20,-.05,0,T,T+.24,"cal_t",CAL,"a"); s.numero(x,T+.12,["23","23","25","27","27"][i]) if i in (0,2,3) else None; s.caja(x-w/2-.05,x+w/2+.05,-.10,.4,s.g(x)-.5,z,"piedra_t","#7c7873","a")
            if i!=2:
                l=l_red(x,4.27,1.12,1.80,.32); s.vano(l,.34,CAL); s.aro(l,.27,.05,"cal_t",CAL,sin=(0,)); s.pon("ventana_naranja",x,4.27,.28,0,(1.12/1.1,1,1.80/1.78),"#5b3322"); s.cornisa(x-.88,x+.88,4.08,.19,.15)
                for a,b,c_,d in ((-.80,-.74,3.50,4.08),(.74,.80,3.50,4.08),(-.74,.74,3.50,3.56)): s.caja(x+a,x+b,-.03,0,c_,d,"cal_t",CAL,"a")
                s.reparto(x,4.27,.7,.12,["maceta_barro"],1+i%2)
            else:
                l=l_red(x,3.98,1.18,2.12,.34); s.vano(l,.34,CAL); s.aro(l,.27,.05,"cal_t",CAL,sin=(0,)); s.pon("puertaventana_naranja",x,3.98,.28,0,(1.18/1.16,1,2.12/2.28),"#5b3322"); s.pon("balcon_balaustre",x,3.98,0); s.reparto(x,3.98+.85,1.5,-.48,["maceta_loza"],3)
                for a,b,c_,d in ((-.85,-.60,3.18,3.23),(-.65,-.60,3.18,3.36),(-.65,.65,3.32,3.37),(.60,.65,3.18,3.36),(.60,.85,3.18,3.23)): s.caja(x+a,x+b,-.025,0,c_,d,"cal_t",CAL,"a")
        for a,b in ((.62,4.55),(7.85,11.78)): s.cornisa(a,b,3.18,.22,.14)
        for x in (.30,4.98,7.42,s.W-.30):
            for q in (-1,1): s.caja(x+q*.17-.045,x+q*.17+.045,-.05,0,s.g(x)-.3,5.95,"cal_t",CAL,"ab")
            s.cornisa(x-.26,x+.26,5.92,.16,.10); s.caja(x-.19,x+.19,-.06,0,6.42,6.70,"cal_t",CAL,"a")
        s.liston(0,s.W,6.68,.42,.07); s.cornisa(0,s.W,7.08,.34,.22); s.muro(H,"champeado_t",C); s.zocalo(0,s.W,.50,.085,"sillar_t","#8f8882",[(x,1.52 if i==2 else 1.24) for i,x in enumerate(X)]); s.tejado(H,1.0,PE,5.2,tabla=TB,par=PR,paso=.46,ext=(.25,0)); s.hastial(0.,s.fi,5.2,H,PE,-2.,-1,"ladrillo_muro_t","#f4f1ea"); s.bajas(H,PE,5.2,izq=False)
        for x in (2.56,9.84): s.tornapunta(x,H,PE,1.0,.95,tubo="#c8906f",hasta=s.g(x)+1.9)
        s.bandera(5.25,2.25); s.bandera(7.15,2.25); s.letras(6.2,2.98,"Sombreros",.13); s.pon("farol_pared",4.98,2.75,-.05)
    return s

def crema():
    """Sobresale un metro de la linea. Portada de arco de andesita, balcones con canes. Fotos 85, 101-103, 113-115, 132"""
    s=Casa("crema",8.0); C="#dcd5bd"; H=7.65; PE=.42; TB="#94603a"; PR="#5a3824"; V="#7d4a2a"
    def flare(x,z,w,h,pr=.36,ab=.14,arr=.16,sill=False):
        """jamba abocinada blanca: mas ancha en la cara que en el fondo"""
        l=[(x-w/2-ab,z),(x+w/2+ab,z),(x+w/2+ab,z+h+arr),(x,z+h+arr+.05),(x-w/2-ab,z+h+arr)]; l2=[(x-w/2,z),(x+w/2,z),(x+w/2,z+h),(x,z+h),(x-w/2,z+h)]; s.vano(l,pr,CAL,l2=l2)
    with s.frente():
        for x,z in ((2.42,1.32),(13.05,1.62)):
            flare(x,z,.92,1.55,.34); l=[(x-.60,z-.02),(x+.60,z-.02),(x+.60,z+1.71),(x,z+1.76),(x-.60,z+1.71)]; s.aro(l,.17,.03,"cal_t",CAL,sin=(0,)); s.pon("ventana_chica",x,z,.30,0,(.92,1,1.55/1.22),V); s.pon("reja",x,z-.02,.20,0,(1,1,.96)); s.caja(x-.77,x+.77,-.03,0,.62,z,"cal_t",CAL,"ab")
        for x,zz in ((4.88,"43"),(10.75,"47")):
            z=s.g(x)+.24; h=2.98; flare(x,z,.96,h-.02,.34,.13,.13); l=[(x-.61,z),(x+.61,z),(x+.61,z+h+.11),(x,z+h+.16),(x-.61,z+h+.11)]; s.aro(l,.17,.03,"cal_t",CAL,sin=(0,)); s.pon("puerta_montante",x,z,.29,0,(1,1,(h-.02)/2.98),"#8a5128"); s.caja(x-.66,x+.66,-.10,.4,s.g(x)-.5,z,"piedra_t","#7c7873","a")
        z=.24; l=l_reba(8.0,z,1.62,2.45,.27,8); s.vano(l,.40,"#73706c",mat="piedra_t"); s.pon("portada_arco",8.0,z,0); s.pon("porton_arco",8.0,z,.30,0,(1,1,1),"#a47a4a"); s.numero(9.55,3.18,"39")
        for x in (4.88,7.36,8.56,10.75): flare(x,4.26,1.0,2.02,.34,.13,.15); s.pon("puertaventana_angosta",x,4.26,.29,0,(1,1,2.02/2.05),V)
        for x in (2.42,13.05): flare(x,5.05,1.0,1.22,.34,.13,.15); s.pon("ventana_chica",x,5.05,.29,0,(1,1,1),V); s.pon("jardinera",x-.18,5.05,.08); s.reparto(x+.32,5.05,.2,.08,["maceta_barro"],1)
        for x in (4.88,10.75): s.pon("balcon_can_a",x,4.26,0,0,(1,1,1),"#d9d2b8"); s.colgadas(x,4.26+.90,1.62,-.80); s.reparto(x,4.26,1.3,-.46,["maceta_barro","maceta_loza"],3)
        s.pon("balcon_can_b",7.96,4.26,0,0,(1,1,1),"#d9d2b8"); s.colgadas(7.96,4.26+.90,3.3,-.80); s.reparto(7.96,4.26,2.9,-.48,["maceta_barro"],5); s.pon("jardinera",7.2,4.26,-.55); s.pon("jardinera",8.8,4.26,-.55)
        for x,w in ((2.42,1.55),(4.88,1.55),(7.96,2.75),(10.75,1.55),(13.05,1.55)): s.cornisa(x-w/2,x+w/2,6.80,.26,.12)
        for a,b in ((0,4.0),(5.76,6.28),(9.64,9.87),(11.63,s.W)): s.cornisa(a,b,3.94,.20,.13)
        s.liston(0,s.W,7.24,.09,.05); s.liston(0,s.W,7.56,.09,.05); s.muro(H,"cal_t",C)
        for x in (.17,s.W-.17): s.pilastra(x,.34,s.g(x)-.6,7.24,.05)
        s.zocalo(0,8.0-1.40,0,.085,"sillar_t","#7c7571",[(4.88,1.56)],nivel=.62); s.zocalo(8.0+1.40,s.W,0,.085,"sillar_t","#7c7571",[(10.75,1.56)],nivel=.78)
        s.tejado(H,1.0,PE,5.4,tabla=TB,par=PR,paso=.52,ext=(.12,.12)); s.bajas(H,PE,5.4,col=C)
        for x in (3.75,11.95): s.tornapunta(x,H,PE,1.0,1.0,tubo="#d9d2b8",hasta=s.g(x)+.75)
        s.letras(6.05,1.72,"Artesanías",.17); s.bandera(6.12,2.55); s.bandera(9.98,2.35,"bandera_ecuador"); s.pon("farol_pared",12.0,2.75,0); s.pon("medidor",3.72-.55,s.g(3.2)+1.9,0,0,(.8,.8,.8),C)
    return s
PILOTO=dict(azul=azul,rosada=rosada,blanca=blanca,calicanto=calicanto,amarilla=amarilla,ocre=ocre,naranja=naranja,crema=crema)
CASAS=dict(PILOTO)
