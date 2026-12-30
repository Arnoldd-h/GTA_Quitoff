"""Constructor de casas de La Ronda: muros con huecos de verdad, marcos, zocalos, molduras, aleros con canecillos y cubiertas de teja.
Las piezas repetidas (balcones, puertas...) no se copian: se anotan con su sitio y su color, y el juego las dibuja como copias.
Marco de una fachada: y=0 en la pared y la calle hacia -y; x a la derecha segun se mira; z sobre la acera frente a la puerta de referencia."""
from ronda_base import *
from contextlib import contextmanager
from mathutils.geometry import delaunay_2d_cdt
from math import sin, cos, pi, radians, hypot
RON=json.load(open(RAIZ/"datos"/"ronda.json")); OX,OZ=RON["origen"]; PS,PH=np.array(RON["perfil"]).T
def suelo_s(s): return float(np.interp(s,PS,PH))
def bl(x,z): return (x-OX,-(z-OZ))      # mundo del juego -> plano de Blender
def rect(x0,x1,z0,z1): return [(x0,z0),(x1,z0),(x1,z1),(x0,z1)]
def desplaza(l,d,cerrado=False):
    """Desplaza hacia fuera (d>0, a la derecha del avance) una linea o poligono antihorario, a inglete."""
    n=len(l); r=[]
    for i in range(n):
        a,b,e=l[i-1],l[i],l[(i+1)%n]; u=(b[0]-a[0],b[1]-a[1]); v=(e[0]-b[0],e[1]-b[1])
        if not cerrado and i==0: u=v
        if not cerrado and i==n-1: v=u
        lu,lv=hypot(*u) or 1e-9,hypot(*v) or 1e-9; nu=(u[1]/lu,-u[0]/lu); nv=(v[1]/lv,-v[0]/lv); q=max(1+nu[0]*nv[0]+nu[1]*nv[1],.35); r.append((b[0]+(nu[0]+nv[0])*d/q,b[1]+(nu[1]+nv[1])*d/q))
    return r
def recorta(l,a,b,c_):
    """Trozo de un poligono convexo donde a*x+b*y<=c"""
    r=[]
    for i in range(len(l)):
        p,q=l[i],l[(i+1)%len(l)]; f,g=a*p[0]+b*p[1]-c_,a*q[0]+b*q[1]-c_
        if f<=1e-9: r.append(p)
        if (f<-1e-9)!=(g<-1e-9) and abs(f-g)>1e-9 and f*g<0: t=f/(f-g); r.append((p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t))
    return r
def arco(x,z,r,h=None,n=10,a0=0,a1=180): return [(x+r*cos(radians(a0+(a1-a0)*i/n)),z+(h or r)*sin(radians(a0+(a1-a0)*i/n))) for i in range(n+1)]
def l_rect(x,z,w,h): return rect(x-w/2,x+w/2,z,z+h)
def l_arco(x,z,w,h,n=12): return [(x-w/2,z),(x+w/2,z)]+arco(x,z+h-w/2,w/2,None,n)           # medio punto; h total
def l_reba(x,z,w,h,f,n=8):                                                                    # arco rebajado: h hasta el arranque, f flecha
    R=(w*w/4+f*f)/(2*f); t=math.asin(w/2/R); return [(x-w/2,z),(x+w/2,z)]+[(x+R*sin(t*(1-2*i/n)),z+h+f-R+R*cos(t*(1-2*i/n))) for i in range(n+1)]
def l_red(x,z,w,h,r,n=5): return [(x-w/2,z),(x+w/2,z)]+[(x+w/2-r+r*cos(pi/2*i/n),z+h-r+r*sin(pi/2*i/n)) for i in range(n+1)]+[(x-w/2+r-r*sin(pi/2*i/n),z+h-r+r*cos(pi/2*i/n)) for i in range(n+1)]
DIM={"ventana_dos":(1.27,1.6),"ventana_chica":(1.,1.22),"ventana_ocre":(1.05,1.62),"ventana_rejilla":(1.4,1.75),"ventana_luces":(1.4,1.75),"ventana_naranja":(1.1,1.78),"puertaventana_naranja":(1.16,2.28),"puertaventana":(1.3,2.45),"puertaventana_angosta":(1.,2.05),"ventana_abanico":(1.15,.93),"ventana_arco":(1.75,1.5),"ventana_arquito":(.95,1.17),"ventana_azul_a":(1.65,2.75),"ventana_azul_b":(1.65,2.75),"puerta_tablas":(1.5,2.6),"puerta_celosia":(2.4,3.3),"puerta_dos":(1.25,2.35),"puerta_tres":(1.72,2.35),"puerta_montante":(.96,2.98),"puerta_angosta":(1.08,2.45),"porton_arco":(1.62,2.6),"tienda":(1.85,2.3),"puerta_clavos":(2.2,2.75),"puerta_vidriera":(1.6,2.3)}      # ancho y alto de cada puerta y ventana
LEJOS=[False]     # version lejana: se cambia antes de llamar a las casas
class Obra:
    def __init__(s,nombre): s.n=nombre; s.V=[]; s.F=[]; s.M=Matrix.Identity(4); s.inst=[]; s.luces=[]; s.grp=0; s.textos=[]
    @contextmanager
    def en(s,x=0,y=0,z=0,giro=0):
        a=s.M; s.M=a@Matrix.Translation((x,y,z))@Matrix.Rotation(radians(giro),4,"Z")
        try: yield s
        finally: s.M=a
    # ---- caras. lm: la cara va al mapa de luz (planos grandes); col: "#rrggbb"
    def malla(s,pts,caras,mat,col="#ffffff",uvs=None,lm=False,suave=False):
        o=len(s.V); s.V+=[tuple(s.M@Vector(p)) for p in pts]; g=0
        if lm: s.grp+=1; g=s.grp
        for i,f in enumerate(caras): s.F.append(([o+k for k in f],mat,col,uvs[i] if uvs else None,g,suave))
    def cara(s,pts,mat,col="#ffffff",uv=None,lm=False): s.malla(pts,[tuple(range(len(pts)))],mat,col,[uv] if uv else None,lm)
    def caja(s,x0,x1,y0,y1,z0,z1,mat,col="#ffffff",sin=""):
        p=[(x0,y0,z0),(x1,y0,z0),(x1,y1,z0),(x0,y1,z0),(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)]; k={"b":(3,2,1,0),"t":(4,5,6,7),"f":(0,1,5,4),"a":(2,3,7,6),"i":(3,0,4,7),"d":(1,2,6,5)}; s.malla(p,[k[q] for q in "btfaid" if q not in sin],mat,col)
    def tri(s,contorno,huecos=()):
        P=[]; A=[]
        for l in (contorno,*huecos): o=len(P); P+=[Vector(p[:2]) for p in l]; A+=[(o+i,o+(i+1)%len(l)) for i in range(len(l))]
        V,_,T,*_=delaunay_2d_cdt(P,A,[],0,1e-5)
        def den(q,l):
            d=False
            for i in range(len(l)):
                (xa,ya),(xb,yb)=l[i][:2],l[i-1][:2]
                if (ya>q[1])!=(yb>q[1]) and q[0]<(xb-xa)*(q[1]-ya)/(yb-ya)+xa: d=not d
            return d
        r=[]
        for t in T:
            q=(V[t[0]]+V[t[1]]+V[t[2]])/3
            if den(q,contorno) and not any(den(q,h) for h in huecos): a,b,e=(V[i] for i in t); r.append(tuple(t) if (b-a).cross(e-a)>0 else (t[0],t[2],t[1]))
        return V,r
    def pared(s,contorno,huecos=(),y=0,mat="cal_t",col="#ffffff",lm=True):
        if LEJOS[0]: huecos=()
        V,T=s.tri(contorno,huecos); s.malla([(v[0],y,v[1]) for v in V],T,mat,col,lm=lm)
    def piso(s,pts,z,mat,col="#ffffff",lm=False): V,T=s.tri(pts); s.malla([(v[0],v[1],z(v[0],v[1]) if callable(z) else z) for v in V],T,mat,col,lm=lm)
    def canto(s,l,y0,y1,mat,col="#ffffff",dentro=False,l2=None,sin=()):
        """Lados de un hueco (dentro=True) o de una pieza recortada, de y0 a y1. l2: contorno en y1 (jamba abocinada). sin: tramos que no hacen falta."""
        if LEJOS[0]: return
        n=len(l); l2=l2 or l; p=[(a,y0,b) for a,b in l]+[(a,y1,b) for a,b in l2]; f=[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n) if i not in sin]; s.malla(p,[q[::-1] for q in f] if dentro else f,mat,col)
    def aro(s,l,w,sal,mat,col="#ffffff",y=0,sin=(),grosor=None):
        """Marco de ancho w alrededor de un hueco, sal metros por delante de la pared"""
        if LEJOS[0]: return s.pared(desplaza(l,w,True),(),y-.03,mat,col,lm=False)
        n=len(l); e=desplaza(l,w,True); ks=[i for i in range(n) if i not in sin]; e=[(e[0][0],l[0][1]),(e[1][0],l[1][1]),*e[2:]] if 0 in sin else e      # sin el lado de abajo, el marco acaba recto en el piso
        p=[(a,y-sal,b) for a,b in l]+[(a,y-sal,b) for a,b in e]+[(a,y,b) for a,b in e]+[(a,y,b) for a,b in l]
        s.malla(p,[(i,n+i,n+(i+1)%n,(i+1)%n) for i in ks],mat,col,lm=w>.12); s.malla(p,[(n+i,2*n+i,2*n+(i+1)%n,n+(i+1)%n) for i in ks],mat,col); s.malla(p,[(i,(i+1)%n,3*n+(i+1)%n,3*n+i) for i in ks],mat,col)
    def perfil(s,x0,x1,pf,mat,col="#ffffff",tapas=True):
        """Moldura recta: perfil [(vuelo,z)...] de abajo arriba"""
        if LEJOS[0]: v=max(q[0] for q in pf); z0,z1=pf[0][1],pf[-1][1]; return s.malla([(x0,-v,z0),(x1,-v,z0),(x1,-v,z1),(x0,-v,z1),(x0,0,z0),(x1,0,z0)],[(0,1,2,3),(4,5,1,0)],mat,col)
        n=len(pf); c_=max(1,round((x1-x0)/2.5)); X=[x0+(x1-x0)*i/c_ for i in range(c_+1)]; p=[(x,-v,z) for x in X for v,z in pf]; s.malla(p,[(j*n+i,(j+1)*n+i,(j+1)*n+i+1,j*n+i+1) for j in range(c_) for i in range(n-1)],mat,col)
        if tapas:
            q=[(0,pf[0][1])]+list(pf)+[(0,pf[-1][1])]
            for x,sg in ((x0,1),(x1,-1)): V,T=s.tri([(v,z) for v,z in q] ) ; s.malla([(x,-v[0],v[1]) for v in V],[t if sg>0 else t[::-1] for t in T],mat,col)
    def tubo(s,eje,r,n,mat,col="#ffffff",tapa=False):
        if LEJOS[0]: return
        E=[Vector(p) for p in eje]; R=r if isinstance(r,(list,tuple)) else [r]*len(E); p=[]; up=None
        for i,q in enumerate(E):
            t=(E[min(i+1,len(E)-1)]-E[max(i-1,0)]).normalized()
            if up is None: up=Vector((0,0,1)) if abs(t.z)<.9 else Vector((1,0,0))
            u=t.cross(up).normalized(); v=u.cross(t).normalized(); up=v; p+=[tuple(q+(u*cos(a)+v*sin(a))*R[i]) for a in (2*pi*k/n for k in range(n))]
        f=[(i*n+k,i*n+(k+1)%n,(i+1)*n+(k+1)%n,(i+1)*n+k)[::-1] for i in range(len(E)-1) for k in range(n)]
        if tapa: f+=[tuple(range(n)),tuple((len(E)-1)*n+k for k in range(n))[::-1]]
        s.malla(p,f,mat,col,suave=True)
    def lamina(s,x0,x1,z0,z1,y,rot,col="#ffffff",grosor=.015,canto="#7a5a3a"):
        """Placa con un dibujo de la capa de rotulos"""
        if LEJOS[0]: return s.cara([(x0,y-.05,z0),(x1,y-.05,z0),(x1,y-.05,z1),(x0,y-.05,z1)],'cal_t',{'n':'#1d6344','m':'#2c302e','t':'#7a4e2c'}.get(rot[0],'#cfc6ae')) if (x1-x0)*(z1-z0)>.12 else None
        a,b,c_,d=ROT[rot]; u0,u1,v0,v1=(a+1)/1024,(c_-1)/1024,1-(d-1)/1024,1-(b+1)/1024; s.cara([(x0,y-grosor,z0),(x1,y-grosor,z0),(x1,y-grosor,z1),(x0,y-grosor,z1)],"rotulo",col,[(u0,v0),(u1,v0),(u1,v1),(u0,v1)]); s.caja(x0,x1,y-grosor,y,z0,z1,"liso_t",canto,"fa")
    def numero(s,x,z,n): s.lamina(x-.15,x+.15,z-.06,z+.06,-.004,"n"+n,canto="#1c4a38",grosor=.008)
    def letras(s,x,z,t,alto,col="#1d1d20",fuente="timesbd.ttf",sal=.02):
        if LEJOS[0]: return
        s.textos.append((s.M.copy(),x,z,t,alto,col,fuente,sal))
    # ---- piezas
    def pon(s,n,x,z,y=0.,giro=0.,esc=(1,1,1),tinte=None):
        if LEJOS[0]: return s.lejana(n,x,z,y,esc,tinte or '#ffffff')
        s.inst.append((n,s.M@Matrix.Translation((x,y,z))@Matrix.Rotation(radians(giro),4,"Z")@Matrix.Diagonal((*esc,1)),tinte or "#ffffff"))
    def lejana(s,n,x,z,y,esc,ti):
        """Lo que se ve de una pieza a mas de cien metros: un rectangulo del color de la puerta o el vidrio y la losa del balcon"""
        T=DIM
        L={"balcon_azul":(2.25,.72,.16),"balcon_rojo_a":(2.65,.78,.19),"balcon_rojo_b":(1.6,.62,.2),"balcon_can_a":(1.75,.8,.1),"balcon_can_b":(3.35,.8,.1),"balcon_forjado":(2.,.8,.19),"balcon_balaustre":(1.9,.6,-.84),"balcon_ronda":(1.44,.52,.12),"antepecho":(1.24,.13,-.62),"fronton_recto":(1.72,.2,-.7),"fronton_curvo":(1.88,.2,-.7),"repisa_roja_a":(2.15,.3,.52),"repisa_roja_b":(1.9,.3,.52),"repisa_dentada_a":(2.35,.3,.3),"repisa_dentada_b":(3.,.3,.3)}
        if n in T:
            w,h=T[n][0]*esc[0]/2,T[n][1]*esc[2]; vid=n.startswith(("ventana","puertaventana")) and "azul" not in n; col="#2c2623" if vid else "#141214" if n=="tienda" else ti; s.cara([(x-w,-.055,z),(x+w,-.055,z),(x+w,-.055,z+h),(x-w,-.055,z+h)],"cal_t",col)
        elif n in L: w,d,g=L[n]; s.caja(x-w/2,x+w/2,-d,0,z-max(g,0),z-min(g,0),"cal_t",ti if ti!="#ffffff" else "#efece4","at" if g>0 else "a")
        elif n.startswith("portada"): w,h=(1.35,3.1) if n=="portada_arco" else (1.31,2.8); s.cara([(x-w,-.04,z-.3),(x+w,-.04,z-.3),(x+w,-.04,z+h*esc[2]),(x-w,-.04,z+h*esc[2])],"cal_t","#5c5955" if n=="portada_arco" else "#8b8279")
    def luz(s,x,y,z,r,i): s.luces.append((tuple(s.M@Vector((x,y,z))),r,i))
    # ---- alero y cubierta a lo largo de una linea de fachada (de izquierda a derecha)
    def cubierta(s,linea,H,vuelo=.9,pend=.45,yc=5.,yf=10.,tabla="#8a5a34",par="#4a3020",canal="#1b1b1e",paso=.55,teja="#ffffff",cane=True,ext=(0,0),tejas=True,grueso=.17,fin=None,fascia=True,solo=False):
        """linea: [(x,y)...] en planta; H: alto de la pared; yc, yf: distancia de la pared a la cumbrera y al fondo; ext: cuanto sigue el alero por cada lado"""
        if LEJOS[0]: cane=tejas=False; par=canal or par; canal=None
        l=[tuple(p) for p in linea]; d0=((l[1][0]-l[0][0]),(l[1][1]-l[0][1])); m=hypot(*d0); l[0]=(l[0][0]-d0[0]/m*ext[0],l[0][1]-d0[1]/m*ext[0]); d1=((l[-1][0]-l[-2][0]),(l[-1][1]-l[-2][1])); m=hypot(*d1); l[-1]=(l[-1][0]+d1[0]/m*ext[1],l[-1][1]+d1[1]/m*ext[1]); n=len(l); z=lambda v: H-v*pend
        A,B,C,D_=desplaza(l,vuelo),l,desplaza(l,-yc),desplaza(l,-yf); zr=H+grueso+yc*pend; zf=zr-(yf-yc)*pend if fin is None else fin
        for i in range(n-1):
            j=i+1; L=hypot(l[j][0]-l[i][0],l[j][1]-l[i][1]); ex=((l[j][0]-l[i][0])/L,(l[j][1]-l[i][1])/L); ny=(ex[1],-ex[0])
            s.malla([(*B[i],H),(*A[i],z(vuelo)),(*A[j],z(vuelo)),(*B[j],H)],[(0,1,2,3)[::-1]],"madera_t",tabla,[[((p[0]*ny[0]+p[1]*ny[1])/1.2,(p[0]*ex[0]+p[1]*ex[1])/1.2) for p in (B[j],A[j],A[i],B[i])]],lm=True)     # tablas a lo largo de la calle
            (s.cara([(*A[i],z(vuelo)+grueso),(*A[j],z(vuelo)+grueso),(*B[j],H+grueso),(*B[i],H+grueso)],"teja_t",teja) if solo else (s.cara([(*A[i],z(vuelo)+grueso),(*A[j],z(vuelo)+grueso),(*C[j],zr),(*C[i],zr)],"teja_t",teja),s.cara([(*C[i],zr),(*C[j],zr),(*D_[j],zf),(*D_[i],zf)],"teja_t",teja)))
            if fascia: s.cara([(*A[i],z(vuelo)-.02),(*A[j],z(vuelo)-.02),(*A[j],z(vuelo)+grueso),(*A[i],z(vuelo)+grueso)],"madera_t",par)
            if canal:
                q=[desplaza(l,vuelo+a) for a in (0,.02,.10,.12,.10)]; h=[-.03,-.10,-.10,.03,.03];
                for k in range(4): s.cara([(*q[k][i],z(vuelo)+.10+h[k]),(*q[k][j],z(vuelo)+.10+h[k]),(*q[k+1][j],z(vuelo)+.10+h[k+1]),(*q[k+1][i],z(vuelo)+.10+h[k+1])],"hierro",canal)
            ang=math.degrees(math.atan2(ex[1],ex[0]))
            with s.en(l[i][0],l[i][1],0,ang):
                if cane:
                    k=max(1,round(L/paso)); g=.045
                    for a in range(k+1):
                        x=min(max(a*L/k,g+.01),L-g-.01); w0,w1=.0,vuelo-.03; h0,h1=.13,.10; p=[(x-g,-w0,H-w0*pend-h0),(x+g,-w0,H-w0*pend-h0),(x+g,-w1,H-w1*pend-h1),(x-g,-w1,H-w1*pend-h1),(x-g,-w0,H-w0*pend),(x+g,-w0,H-w0*pend),(x+g,-w1,H-w1*pend),(x-g,-w1,H-w1*pend)]; s.malla(p,[(0,1,2,3),(1,5,6,2),(4,0,3,7),(3,2,6,7)],"madera_t",par)
                if tejas:
                    k=max(1,round(L/.2)); pz=lambda y: H+grueso+y*pend; q4=[radians(45*q) for q in range(5)]
                    def media(x,r,y0,y1,dz,sg,cara,filo):
                        """media cana: sg 1 cobija (lomo arriba), -1 canal"""
                        p=[(x+rr*cos(t),y,pz(y)+dz+sg*rr*sin(t)*.9) for y,rr in ((y0,r),(y1,r*.88)) for t in q4]+[(x+(r-.017)*cos(t),y0,pz(y0)+dz+sg*(r-.017)*sin(t)*.9) for t in q4]; f=[(q+1,q,5+q,6+q)[::sg] for q in range(4)]; u=[(.04+x*.0+.03*q,.02+.18*e) for e in (0,1) for q in range(5)]; tono=["#f3e6dc","#d8c3b6","#ffffff","#c9b4a8"][int(abs(x*7.3)+k)%4]
                        s.malla(p,f,"teja_t",teja if teja!="#ffffff" else tono,[[u[i] for i in c_] for c_ in f],suave=True)
                        if filo: s.malla(p,[(q,q+1,11+q,10+q)[::sg] for q in range(4)],"liso_t","#8f6a55")
                    for a in range(k):
                        x=(a+.5)*L/k
                        media(x,.074,-(vuelo+.08),-(vuelo-.34),-.006,1,True,not canal)
                        if not canal: media(x+L/k/2,.072,-(vuelo+.05),-(vuelo-.20),.012,-1,True,True)
            if LEJOS[0] or solo: continue
            # cumbrera
            a,b=Vector((*C[i],zr)),Vector((*C[j],zr)); e=(b-a).normalized(); o=Vector((e.y,-e.x,0)); w=[radians(180*q/4) for q in range(5)]; p=[tuple(c0+o*(.12*cos(t))+Vector((0,0,.10*sin(t)))) for c0 in (a,b) for t in w]; LL=(b-a).length/2.4; s.malla(p,[(q,q+1,6+q,5+q)[::-1] for q in range(4)],"teja_t",teja,[[(q*.02,0),(q*.02,LL),(q*.02+.02,LL),(q*.02+.02,0)] for q in range(4)],suave=True)
        return zr,zf
    def hastial(s,x,fondo,yc,H,pend,abajo,lado,mat="cal_t",col="#ffffff",grueso=.17,fin=None,y0=0.):
        """Pared medianera en x, de y0 al fondo, con el borde de arriba siguiendo el tejado. lado: -1 mira a la izquierda, 1 a la derecha"""
        zr=H+grueso+yc*pend; zf=zr-(fondo-yc)*pend if fin is None else fin; l=[(y0,abajo),(fondo,abajo),(fondo,zf-.02),(yc,zr-.02),(y0,H+grueso+y0*pend-.02)]; V,T=s.tri(l); s.malla([(x,v[0],v[1]) for v in V],[t if lado>0 else t[::-1] for t in T],mat,col)
        # filo del tejado
        vu=[(y0,H+grueso+y0*pend),(yc,zr),(fondo,zf)]
        for a,b in zip(vu,vu[1:]): p=[(x+lado*.05,a[0],a[1]-.13),(x+lado*.05,b[0],b[1]-.13),(x+lado*.05,b[0],b[1]+.03),(x+lado*.05,a[0],a[1]+.03),(x-lado*.06,b[0],b[1]+.035),(x-lado*.06,a[0],a[1]+.035)]; s.malla(p,[t if lado>0 else t[::-1] for t in ((0,1,2,3),(3,2,4,5))],"teja_t","#e8d8cc")
    # ---- malla final
    def objeto(s):
        for M,x,z,t,alto,col,fu,sal in s.textos:
            cu=bpy.data.curves.new("t","FONT"); cu.body=t; cu.font=bpy.data.fonts.load("C:/Windows/Fonts/"+fu,check_existing=True); cu.align_x="CENTER"; cu.size=alto*1.45; cu.extrude=.006; cu.resolution_u=1; o=bpy.data.objects.new("t",cu); bpy.context.scene.collection.objects.link(o); bpy.context.view_layer.update(); me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); R=M@Matrix.Translation((x,-sal,z))@Matrix.Rotation(pi/2,4,"X"); k=len(s.V); s.V+=[tuple(R@v.co) for v in me.vertices]; s.F+=[([k+i for i in p.vertices],"hierro",col,None,0,False) for p in me.polygons if p.normal.z>-.5]; bpy.data.objects.remove(o); bpy.data.curves.remove(cu); bpy.data.meshes.remove(me)
        s.textos=[]; me=bpy.data.meshes.new(s.n); me.from_pydata(s.V,[],[f[0] for f in s.F]); mats=[]
        for f in s.F:
            if f[1] not in mats: mats.append(f[1])
        for m in mats: me.materials.append(material(m))
        P=me.polygons; P.foreach_set("material_index",[mats.index(f[1]) for f in s.F]); me.update(); suaviza(me,180); P.foreach_set("use_smooth",[bool(f[5]) for f in s.F]); uv_caja(me)
        a=me.color_attributes.new("Col","FLOAT_COLOR","CORNER"); K=[]; U=np.zeros(len(me.loops)*2,np.float32); me.uv_layers["UVMap"].data.foreach_get("uv",U); U=U.reshape(-1,2); k=0; cache={}
        for f in s.F:
            q=(f[1],f[2]);
            if q not in cache: cache[q]=(*lin(f[1],f[2] if MAT[f[1]][4] or f[2]!="#ffffff" else MAT[f[1]][1]),1.)
            K+=[cache[q]]*len(f[0])
            if f[3]: U[k:k+len(f[0])]=f[3]
            k+=len(f[0])
        a.data.foreach_set("color",np.array(K,np.float32).ravel()); me.color_attributes.active_color=a; me.uv_layers["UVMap"].data.foreach_set("uv",U.ravel()); g=me.attributes.new("grupo","INT","FACE"); g.data.foreach_set("value",[f[4] for f in s.F]); ob=bpy.data.objects.new(s.n,me); return ob
    def tris(s): return sum(len(f[0])-2 for f in s.F)
