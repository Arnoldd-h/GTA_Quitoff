"""Biblioteca de piezas para los hitos. Marco local: la fachada esta en y=0 y mira a -y; x a la derecha, z arriba.
Cada cara guarda material y tinte; al construir se calcula UV en metros, sombra de contacto y color por vertice."""
import bpy, math, json, pathlib
from math import pi, sin, cos, radians, hypot
from contextlib import contextmanager
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree
from mathutils.geometry import delaunay_2d_cdt, intersect_point_tri_2d
RAIZ = pathlib.Path(__file__).resolve().parents[2]; TEX = RAIZ/"blender"/"out"/"hitos_tex"
MEDIA = json.load(open(TEX/"medias.json"))
def c(h):
    """Color '#rrggbb' (como se ve en pantalla) a lineal."""
    v = [int(h[i:i+2],16)/255 for i in (1,3,5)]; return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in v)
# nombre: textura, metros por repeticion, rugosidad, metal, fuerza de la normal
MATS = {"muro":("muro",3,.85,0,.7), "sillar":("sillar",3.2,.85,0,.6), "teja":("teja",2.4,.75,0,.9), "pizarra":("pizarra",3,.7,0,.8),
        "hormigon":("hormigon",4,.85,0,.7), "cesped":("cesped",4,1,0,0), "metal":(None,1,.45,.35,0), "liso":(None,1,.6,0,0),
        "vidrio":(None,1,.08,.1,0), "luz_ventana":(None,1,.12,0,0), "luz_foco":(None,1,.3,0,0)}
BLANCO=c("#f4f1ea"); PIEDRA=c("#a9a59c"); GRIS=c("#8d8b86"); TEJA=c("#b5694a"); MADERA=c("#5a3a24"); VIDRIO=c("#2b3a44"); BRONCE=c("#5b4a34"); ORO=c("#d8a83a"); NEGRO=c("#26262a")
def unir(*a): return [p for l in a for p in l]
class Malla:
    def __init__(s, lod1=False):
        s.V=[]; s.F=[]; s.lod1=lod1; s.M=Matrix.Identity(4); s.g=0
    # ---- marcos
    @contextmanager
    def en(s, x=0, y=0, z=0, giro=0, esc=1, espejo=False):
        """Marco hijo: traslada, gira 'giro' grados alrededor de z y escala."""
        a=s.M; s.M=a@Matrix.Translation((x,y,z))@Matrix.Rotation(radians(giro),4,'Z')@Matrix.Diagonal((-esc if espejo else esc,esc,esc,1))
        try: yield s
        finally: s.M=a
    @contextmanager
    def con(s, m):
        a=s.M; s.M=a@m
        try: yield s
        finally: s.M=a
    def grupo(s): s.g+=1; return s.g
    # ---- caras
    def malla(s, pts, caras, mat, col, suave=False, uvs=None, g=None):
        """pts compartidos; uvs: por cara, lista de (u,v) en metros. g: grupo de sombra comun."""
        o=len(s.V); s.V+=[tuple(s.M@Vector(p)) for p in pts]; inv=s.M.determinant()<0
        for i,f in enumerate(caras):
            u=uvs[i] if uvs else None; f=[o+k for k in f]
            if inv: f=f[::-1]; u=u and u[::-1]
            s.F.append((f,mat,col,suave,u,g))
    def cara(s, pts, mat, col, uv=None, g=None): s.malla(pts,[range(len(pts))],mat,col,False,[uv] if uv else None,g)
    def caja(s, x0,x1,y0,y1,z0,z1, mat, col, sin="b"):
        """sin: caras que no se ven: b abajo, t arriba, f frente(-y), a atras, i izquierda, d derecha."""
        p=[(x0,y0,z0),(x1,y0,z0),(x1,y1,z0),(x0,y1,z0),(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)]
        k={"b":(3,2,1,0),"t":(4,5,6,7),"f":(0,1,5,4),"a":(2,3,7,6),"i":(3,0,4,7),"d":(1,2,6,5)}
        s.malla(p,[k[q] for q in "btfaid" if q not in sin],mat,col)
    def cajac(s, x,y,z,a,b,h,mat,col,sin="b"): s.caja(x-a/2,x+a/2,y-b/2,y+b/2,z,z+h,mat,col,sin)
    def plano(s, x0,x1,z0,z1,y,mat,col): s.cara([(x0,y,z0),(x1,y,z0),(x1,y,z1),(x0,y,z1)],mat,col)
    def _tri(s, contorno, huecos):
        P=[]; A=[]
        for l in (contorno,*huecos):
            o=len(P); P+=[Vector(p[:2]) for p in l]; A+=[(o+i,o+(i+1)%len(l)) for i in range(len(l))]
        V,_,T,*_=delaunay_2d_cdt(P,A,[],0,1e-5)
        def dentro(q,l):
            d=False
            for i in range(len(l)):
                (xa,ya),(xb,yb)=l[i][:2],l[i-1][:2]
                if (ya>q[1])!=(yb>q[1]) and q[0]<(xb-xa)*(q[1]-ya)/(yb-ya)+xa: d=not d
            return d
        sal=[]
        for t in T:
            q=(V[t[0]]+V[t[1]]+V[t[2]])/3
            if dentro(q,contorno) and not any(dentro(q,h) for h in huecos):
                a,b,e=(V[i] for i in t); sal.append(tuple(t) if (b-a).cross(e-a)>0 else (t[0],t[2],t[1]))
        return V,sal
    def poligono(s, pts, z, mat, col, abajo=False, huecos=()):
        """Poligono horizontal cualquiera."""
        V,T=s._tri(pts,huecos); g=s.grupo(); s.malla([(v[0],v[1],z) for v in V],[t[::-1] if abajo else t for t in T],mat,col,False,None,g)
    def prisma(s, pts, z0, z1, mat, col, tapa=True, mat_tapa=None, col_tapa=None, suave=False):
        """Extrusion vertical de un poligono antihorario."""
        s.moldura(pts,[(0,z0),(0,z1)],mat,col,suave=suave)
        if tapa: s.poligono(pts,z1,mat_tapa or mat,col_tapa or col)
    def muro(s, contorno, huecos=(), y=0, mat="muro", col=BLANCO, canto=0, atras=False):
        """Pared vertical (contorno en x,z, antihorario vista desde -y) con huecos de verdad. canto: grosor de los lados."""
        V,T=s._tri(contorno,[h["p"] for h in huecos]); g=s.grupo()
        s.malla([(v[0],y,v[1]) for v in V],T,mat,col,False,None,g)
        if atras: s.malla([(v[0],y+canto,v[1]) for v in V],[t[::-1] for t in T],mat,col,False,None,s.grupo())
        if canto: s.canto(contorno,y,y+canto,mat,col)
        for h in huecos: s.hueco(h,y,mat,col)
    def canto(s, l, y0, y1, mat, col, dentro=False, suave=False):
        n=len(l); p=[(a,y0,b) for a,b in l]+[(a,y1,b) for a,b in l]; f=[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)]
        s.malla(p,[q if not dentro else q[::-1] for q in f] ,mat,col,suave)
    def hueco(s, h, y, mat, col):
        l=h["p"]; pr=h["prof"]; m=h.get("mat"); jc=h.get("jamba") or col
        s.canto(l,y-(h["sal"] if h["marco"] else 0),y+pr,mat,jc,True)
        if m: s.malla([(a,y+pr,b) for a,b in l],[range(len(l))],m,h["col"],False,None,s.grupo())
        if h["marco"]: s.marco(l,h["marco"],y,h["sal"],mat,h.get("cmarco") or col,sin_dentro=True)
        xs=[a for a,_ in l]; zs=[b for _,b in l]; x0,x1,z0,z1=min(xs),max(xs),min(zs),max(zs); w=h["gm"]
        cm=h["cmon"]; mm=h["mmon"] or mat
        def techo(x):
            """altura del borde superior del hueco en x"""
            t=z0
            for i in range(len(l)):
                (a,b),(e,f)=l[i],l[i-1]
                if a!=e and min(a,e)<=x<=max(a,e): t=max(t,b+(f-b)*(x-a)/(e-a))
            return t
        for i in range(1,h["mx"]+1):
            x=x0+(x1-x0)*i/(h["mx"]+1); s.caja(x-w/2,x+w/2,y+pr-w*1.2,y+pr,z0,techo(x),mm,cm,"bta")
        for i in range(1,h["mz"]+1):
            z=z0+h["alto_recto"]*i/(h["mz"]+ (0 if h["alto_recto"]<z1-z0-.01 else 1)); s.caja(x0,x1,y+pr-w,y+pr,z-w/2,z+w/2,mm,cm,"aid")
    def marco(s, l, w, y, sal, mat, col, cerrado=True, sin_dentro=False):
        """Moldura alrededor de un hueco (contorno l antihorario): anillo saliente."""
        n=len(l); e=desplaza(l,w); ks=range(n) if cerrado else range(n-1)
        p=[(a,y-sal,b) for a,b in l]+[(a,y-sal,b) for a,b in e]+[(a,y,b) for a,b in e]+[(a,y,b) for a,b in l]
        f=unir(*[[(i,n+i,n+(i+1)%n,(i+1)%n),(n+i,2*n+i,2*n+(i+1)%n,n+(i+1)%n),(i,(i+1)%n,3*n+(i+1)%n,3*n+i)][:2 if sin_dentro else 3] for i in ks])
        s.malla(p,[q for q in f],mat,col)
    def moldura(s, poly, perfil, mat, col, cerrado=True, suave=False):
        """Barre un perfil [(vuelo,z)...] (de abajo arriba) por un poligono antihorario en planta."""
        n=len(poly); L=[desplaza(poly,o,cerrado) if o else poly for o,_ in perfil]
        p=[(a,b,z) for l,(_,z) in zip(L,perfil) for a,b in l]; f=[]; uv=[]; d=[0]
        for i in range(n): d.append(d[-1]+math.dist(poly[i][:2],poly[(i+1)%n][:2]))
        v=[0]
        for k in range(1,len(perfil)): v.append(v[-1]+math.dist(perfil[k],perfil[k-1]))
        z0=perfil[0][1]
        for k in range(len(perfil)-1):
            for i in range(n if cerrado else n-1):
                j=(i+1)%n; f.append((k*n+i,k*n+j,(k+1)*n+j,(k+1)*n+i)); uv.append([(d[i],z0+v[k]),(d[i+1],z0+v[k]),(d[i+1],z0+v[k+1]),(d[i],z0+v[k+1])])
        s.malla(p,f,mat,col,suave,uv)
    def torno(s, x,y, perfil, n, mat, col, suave=True, a0=None, arco=360, sx=1, sy=1, cols=None):
        """Superficie de revolucion; perfil [(r,z)...] de abajo arriba."""
        a0=(180/n if a0 is None else a0); cer=arco>=360; m=n if cer else n+1
        A=[radians(a0+arco*i/n) for i in range(m)]; p=[]; ids=[]
        for r,z in perfil:
            if r<1e-6: ids.append([len(p)]*m); p.append((x,y,z))
            else: ids.append(list(range(len(p),len(p)+m))); p+=[(x+r*sx*cos(a),y+r*sy*sin(a),z) for a in A]
        R=max(r for r,_ in perfil); v=[perfil[0][1]]
        for k in range(1,len(perfil)): v.append(v[-1]+math.dist(perfil[k],perfil[k-1]))
        w=radians(arco/n)*R
        def banda(k):
            f=[]; uv=[]
            for i in range(n):
                j=(i+1)%m; q=[ids[k][i],ids[k][j],ids[k+1][j],ids[k+1][i]]
                t=[(i*w,v[k]),((i+1)*w,v[k]),((i+1)*w,v[k+1]),(i*w,v[k+1])]
                if q[0]==q[1]: q=q[1:]; t=t[1:]
                elif q[2]==q[3]: q=q[:3]; t=t[:3]
                f.append(q); uv.append(t)
            return f,uv
        B=[banda(k) for k in range(len(perfil)-1)]; o=len(s.F)
        s.malla(p,unir(*[f for f,_ in B]),mat,col,suave,unir(*[u for _,u in B]))
        if cols:
            for k in range(len(B)):
                for i in range(n): f=s.F[o+k*n+i]; s.F[o+k*n+i]=(f[0],f[1],cols[k],*f[3:])
    # ---- piezas de arquitectura
    def cornisa(s, poly, z, h, vuelo, mat, col, cerrado=True):
        s.moldura(poly,[(0,z),(vuelo*.35,z+h*.3),(vuelo*.45,z+h*.55),(vuelo,z+h*.8),(vuelo,z+h),(0,z+h)],mat,col,cerrado)
    def zocalo(s, poly, z0, z1, vuelo, mat, col): s.moldura(poly,[(vuelo,z0),(vuelo,z1-.15),(0,z1)],mat,col)
    def columna(s, x,y,z0,z1,r,mat,col,n=10,orden="jonico",caja=True):
        h=z1-z0; b=r*.5; k=r*(1.6 if orden=="corintio" else .8)
        if caja: s.cajac(x,y,z0,r*2.7,r*2.7,b,mat,col); s.cajac(x,y,z1-b*.7,r*2.8,r*2.8,b*.7,mat,col,"")
        s.torno(x,y,[(r*1.3,z0+b),(r*1.3,z0+b*1.5),(r*1.02,z0+b*2),(r*1.0,z0+h*.35),(r*.84,z1-b*.7-k),(r*1.0,z1-b*.7-k*.8),(r*(1.3 if orden!="toscano" else 1.15),z1-b*.7)],n,mat,col)
    def salomonica(s, x,y,z0,z1,r,mat,col,vueltas=4,n=8,pasos=7):
        b=r*.6; s.cajac(x,y,z0,r*2.8,r*2.8,b,mat,col); s.cajac(x,y,z1-b,r*2.9,r*2.9,b,mat,col,""); N=vueltas*pasos; p=[]; f=[]
        for k in range(N+1):
            t=k/N; a=t*vueltas*2*pi; z=z0+b+(z1-z0-2*b)*t; q=min(1,6*t,6*(1-t))*r*.32
            p+=[(x+q*cos(a)+r*.82*cos(w),y+q*sin(a)+r*.82*sin(w),z) for w in (2*pi*i/n for i in range(n))]
        for k in range(N): f+=[(k*n+i,k*n+(i+1)%n,(k+1)*n+(i+1)%n,(k+1)*n+i) for i in range(n)]
        s.malla(p,f,mat,col,True)
    def balaustrada(s, x0,x1,y,z,h,mat,col,paso=.5,postes=0,g=.28,fino=False):
        s.caja(x0,x1,y,y+g,z,z+h*.14,mat,col); s.caja(x0,x1,y,y+g,z+h*.84,z+h,mat,col,"")
        k=max(1,int((x1-x0)/paso)); w=paso*.42; m=y+g/2
        for i in range(k):
            x=x0+(i+.5)*(x1-x0)/k; q=[(x-w/2,m),(x,m-w/2),(x+w/2,m),(x,m+w/2)]; s.moldura(q,[(-w*.12,z+h*.14),(w*.06,z+h*.36),(-w*.18,z+h*.84)] if fino else [(0,z+h*.14),(0,z+h*.84)],mat,col,suave=False)
        for i in range(postes+1 if postes else 0):
            x=x0+(x1-x0)*i/postes; s.cajac(x,m,z,h*.4,g*1.5,h*1.08,mat,col)
    def pinaculo(s, x,y,z,w,h,mat,col,gabletes=False,giro=0):
        """Pilarcillo con remate piramidal."""
        with s.en(x,y,z,giro):
            b=h*.38; s.cajac(0,0,0,w,w,b,mat,col,"bt")
            if gabletes: s.torno(0,0,[(w*.86,b),(w*.86,b+w*.18),(w*.6,b+w*.18),(0,h)],4,mat,col,False,45)
            else: s.torno(0,0,[(w*.707,b),(0,h)],4,mat,col,False,45)
            if gabletes:
                for a in range(4):
                    with s.en(giro=a*90): s.cara([(-w*.55,-w*.62,b),(w*.55,-w*.62,b),(0,-w*.62,b+w*.95)],mat,col)
    def ganchos(s, x,y,r0,z0,z1,n,k,t,mat,col,a0):
        """Frondas (hojitas) por las aristas de una aguja."""
        for i in range(n):
            a=radians(a0+360*i/n); ca,sa=cos(a),sin(a)
            for j in range(1,k+1):
                q=j/(k+1); r=r0*(1-q); z=z0+(z1-z0)*q; w=t*(1-.55*q)
                p=lambda u,v,h:(x+(r+u)*ca-v*sa,y+(r+u)*sa+v*ca,z+h)
                s.malla([p(-.05*w,-.32*w,0),p(-.05*w,.32*w,0),p(w,0,w*.55),p(-.2*w,0,w*.9)],[(0,2,1)[::-1],(0,2,3),(2,1,3)],mat,col)
    def aguja(s, x,y,z0,z1,r,n,mat,col,frondas=0,a0=None,t=.9,remate=True):
        a0=180/n if a0 is None else a0
        s.torno(x,y,[(r,z0),(r*.035,z1-(z1-z0)*.035)],n,mat,col,False,a0)
        if frondas: s.ganchos(x,y,r,z0,z1,n,frondas,t,mat,col,a0)
        if remate:
            q=(z1-z0)*.035; s.torno(x,y,[(r*.035,z1-q),(q*.45,z1-q*.6),(q*.45,z1-q*.35),(0,z1)],6,mat,col)
    def cupula(s, x,y,z,r,h,n,mat,col,anillos=6,suave=True,tambor=0,mat_t=None,col_t=None,nervios=0,col_n=None,linterna=0,mat_n=None):
        """Media naranja (r, h) sobre tambor opcional, nervios y linterna."""
        if tambor: s.torno(x,y,[(r*1.02,z),(r*1.02,z+tambor-.4),(r*1.12,z+tambor-.2),(r*1.12,z+tambor)],n,mat_t or mat,col_t or col,False)
        z+=tambor; r1=r*.16 if linterna else 0
        pf=[(r*cos(pi/2*i/anillos) if i<anillos else 0,z+h*sin(pi/2*i/anillos)) for i in range(anillos+1)]
        if linterna: pf=[p for p in pf if p[0]>r1]+[(r1,z+h*math.sqrt(1-.16**2))]
        s.torno(x,y,pf,n,mat,col,suave)
        for i in range(nervios):
            a=360/nervios*i+180/n
            with s.en(x,y,0,a):
                w=r*.045; o=r*.035; P=[(q+o,zz) for q,zz in pf]; pts=unir(*[[(q,-w,zz),(q,w,zz)] for q,zz in P]); s.malla(pts,[(2*k,2*k+1,2*k+3,2*k+2) for k in range(len(P)-1)],mat_n or mat,col_n or col,True)
        if linterna:
            zt=pf[-1][1]; L=linterna; s.torno(x,y,[(r1*1.25,zt-.1),(r1*1.25,zt+.15*L*.3),(r1,zt+.05*L),(r1,zt+L*.55),(r1*1.35,zt+L*.6),(r1*1.35,zt+L*.64)],8,mat_t or mat,col_t or col,False)
            s.torno(x,y,[(r1*1.2,zt+L*.64),(r1*1.0,zt+L*.78),(r1*.5,zt+L*.9),(0,zt+L)],8,mat,col)
    def cruz(s, x,y,z,h,mat,col,g=None):
        g=g or h*.09; s.cajac(x,y,z,g,g,h,mat,col); s.cajac(x,y,z+h*.62,h*.6,g*.9,g,mat,col,"")
    def fronton(s, x0,x1,z,h,y0,y1,mat,col,cor=.4,timpano=None,tmat=None):
        """Fronton triangular: timpano hundido y cornisas."""
        m=(x0+x1)/2; e=cor
        s.muro([(x0+e*2,z),(x1-e*2,z),(m,z+h-e*1.1)],y=y0+cor*.9,mat=tmat or mat,col=timpano or col)
        s.caja(x0,x1,y0,y1,z-cor*.7,z,mat,col,"")
        for a,b in ((x0,1),(x1,-1)):
            l=[(a,z),(a+b*e*2.6,z),(m,z+h-e*1.2),(m,z+h)]; l=l if b>0 else l[::-1]
            s.muro(l,y=y0,mat=mat,col=col,canto=y1-y0)
    def gablete(s, x0,x1,z,h,y,canto,mat,col,huecos=(),cor=.35,frondas=0,cruz=0,atras=False,pico=.15):
        """Hastial gotico con albardilla. pico=0: frondas acabadas en punta, con la mitad de triangulos."""
        m=(x0+x1)/2; s.muro([(x0,z),(x1,z),(m,z+h)],huecos,y,mat,col)
        L=hypot(m-x0,h); w=cor*L/(m-x0)
        for l in ([(x0-cor*.6,z),(x0+cor*.4,z),(m,z+h-w*.4),(m,z+h+w*.8)],[(m,z+h+w*.8),(m,z+h-w*.4),(x1-cor*.4,z),(x1+cor*.6,z)]): s.muro(l,y=y-cor*.8,mat=mat,col=col,canto=canto+cor*.8,atras=atras)
        for i in range(1,frondas+1):
            q=i/(frondas+1)
            for sg in (-1,1): s.torno(m+sg*(m-x0)*(1-q),y,[(cor*.7,z+h*q+w*.4),(cor*pico,z+h*q+w*.4+cor*1.8)],4,mat,col,False)
        if cruz: s.cruz(m,y+canto*.3,z+h+w*.7,cruz,mat,col)
    def dos_aguas(s, x0,x1,y0,y1,z,h,mat,col,alero=.4,grueso=.18,testero=None,tmat="muro"):
        """Cubierta a dos aguas con cumbrera a lo largo de y."""
        m=(x0+x1)/2; k=h/(m-x0); a=alero; pf=[(x0-a,z-a*k),(m,z+h),(x1+a,z-a*k)]
        s.cara([(x0-a,y1,z-a*k),(x0-a,y0,z-a*k),(m,y0,z+h),(m,y1,z+h)],mat,col); s.cara([(m,y1,z+h),(m,y0,z+h),(x1+a,y0,z-a*k),(x1+a,y1,z-a*k)],mat,col)
        g=grueso
        for y,sg in ((y0,1),(y1,-1)):
            l=[(x0-a,z-a*k-g),(m,z+h-g),(x1+a,z-a*k-g),(x1+a,z-a*k),(m,z+h),(x0-a,z-a*k)]
            s.malla([(q,y,w) for q,w in l],[f if sg>0 else f[::-1] for f in ((0,1,4,5),(1,2,3,4))],mat,col)
        s.cara([(x0-a,y1,z-a*k-g),(x0-a,y0,z-a*k-g),(x0-a,y0,z-a*k),(x0-a,y1,z-a*k)],mat,col); s.cara([(x1+a,y0,z-a*k-g),(x1+a,y1,z-a*k-g),(x1+a,y1,z-a*k),(x1+a,y0,z-a*k)],mat,col)
        if testero:
            s.cara([(x0,y0+.05,z),(x1,y0+.05,z),(m,y0+.05,z+h)],tmat,testero); s.cara([(x1,y1-.05,z),(x0,y1-.05,z),(m,y1-.05,z+h)],tmat,testero)
    def cuatro_aguas(s, x0,x1,y0,y1,z,h,mat,col,alero=.5,grueso=.2):
        a=alero; w,d=x1-x0,y1-y0; m=min(w,d)/2; k=h/m; x0-=a;x1+=a;y0-=a;y1+=a; zb=z-a*k; r=m+a; q=[(x0,y0),(x1,y0),(x1,y1),(x0,y1)]
        if w>=d: A,B=(x0+r,(y0+y1)/2),(x1-r,(y0+y1)/2); f=((0,1,5,4),(1,2,5),(2,3,4,5),(3,0,4))
        else: A,B=((x0+x1)/2,y0+r),((x0+x1)/2,y1-r); f=((0,1,4),(1,2,5,4),(2,3,5),(3,0,4,5))
        s.malla([(*p,zb) for p in q]+[(*A,z+h),(*B,z+h)],f,mat,col); s.moldura(q,[(0,zb-grueso),(0,zb)],mat,col); s.poligono(q,zb-grueso,"muro",col,True)
    def escalinata(s, x0,x1,y0,y1,z0,z1,n,mat,col,base=None):
        """Sube de (y0,z0) a (y1,z1)."""
        for i in range(n): s.caja(x0,x1,y0+(y1-y0)*i/n,y1,(base if base is not None else z0+(z1-z0)*i/n),z0+(z1-z0)*(i+1)/n,mat,col,"ba" if i<n else "b")
    def gradas_curvas(s, x,y,r0,r1,z0,z1,n,seg,mat,col,a0=180,arco=180,base=None):
        """Escalera en abanico: radio r1 abajo (z0) a r0 arriba (z1)."""
        pf=[(r1,base if base is not None else z0)]
        for i in range(n): r=r1+(r0-r1)*i/n; z=z0+(z1-z0)*(i+1)/n; pf+=[(r,z),(r1+(r0-r1)*(i+1)/n,z)]
        s.torno(x,y,pf+[(0,z1)],seg,mat,col,False,a0,arco)
    def figura(s, x,y,z,h,mat,col,giro=0,brazos=(20,20),n=10):
        """Estatua togada sencilla de altura h, mira a -y."""
        with s.en(x,y,z,giro,h):
            s.torno(0,0,[(.17,0),(.15,.12),(.13,.35),(.105,.55),(.13,.68),(.14,.76),(.06,.83),(.045,.86)],n,mat,col,True,sy=.75)
            s.torno(0,-.01,[(0,.85),(.05,.88),(.058,.925),(.045,.97),(0,1)],8,mat,col)
            for sg,a in zip((-1,1),brazos): s.tubo([(sg*.12,0,.77),(sg*(.12+.17*sin(radians(a))),-.05,.77-.17*cos(radians(a))),(sg*(.12+.3*sin(radians(a))),-.12,.77-.33*cos(radians(a)))],[.045,.038,.025],6,mat,col)
    def tubo(s, eje, radios, n, mat, col, suave=True, tapa=True):
        """Tubo por una lista de puntos; radios puede ser numero o lista."""
        E=[Vector(p) for p in eje]; R=radios if isinstance(radios,(list,tuple)) else [radios]*len(E); p=[]; up=None
        for i,q in enumerate(E):
            t=(E[min(i+1,len(E)-1)]-E[max(i-1,0)]).normalized()
            if up is None: up=Vector((0,0,1)) if abs(t.z)<.9 else Vector((1,0,0))
            u=t.cross(up).normalized(); v=u.cross(t).normalized(); up=v
            p+=[tuple(q+(u*cos(a)+v*sin(a))*R[i]) for a in (2*pi*k/n for k in range(n))]
        f=[(i*n+k,i*n+(k+1)%n,(i+1)*n+(k+1)%n,(i+1)*n+k)[::-1] for i in range(len(E)-1) for k in range(n)]
        if tapa: f+=[tuple(range(n)),tuple((len(E)-1)*n+k for k in range(n))[::-1]]
        s.malla(p,f,mat,col,suave)
    def superficie(s, P, mat, col, cerrada_u=False, suave=True, doble=False):
        """Rejilla de puntos P[j][i]."""
        n=len(P[0]); f=[]; m=n if cerrada_u else n-1
        for j in range(len(P)-1): f+=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for i in range(m)]
        s.malla(unir(*P),f,mat,col,suave)
        if doble:
            Q=[]; J=len(P)
            for j in range(J):
                for i in range(n):
                    a,b,d,e=(Vector(p) for p in (P[j][max(i-1,0)],P[j][min(i+1,n-1)],P[max(j-1,0)][i],P[min(j+1,J-1)][i])); w=(b-a).cross(e-d); w=w.normalized() if w.length>1e-12 else Vector((0,0,0)); Q.append(tuple(Vector(P[j][i])-w*(doble if doble is not True else .02)))
            s.malla(Q,[q[::-1] for q in f],mat,col,suave)
    # ---- construir
    def objeto(s, nombre, rayos=10, dist=9, polvo=.0):
        me=bpy.data.meshes.new(nombre); F=s.F; me.from_pydata(s.V,[],[f[0] for f in F]); nombres=[]
        for f in F:
            if f[1] not in nombres: nombres.append(f[1])
        usa=["lod1"] if s.lod1 else nombres
        for m in usa: me.materials.append(material(m))
        me.update(); P=me.polygons
        if not s.lod1: P.foreach_set("material_index",[nombres.index(f[1]) for f in F])
        P.foreach_set("use_smooth",[bool(f[3]) for f in F])
        # sombra de contacto por cara (media del grupo)
        arb=BVHTree.FromPolygons([Vector(v) for v in s.V],[f[0] for f in F]); dirs=[]
        for i in range(rayos):
            z=1-(i+.5)/rayos*.95; a=i*2.39996; r=math.sqrt(1-z*z); dirs.append(Vector((r*cos(a),r*sin(a),z)))
        ao=[]; acum={}
        for p,f in zip(P,F):
            n=p.normal; q=n.to_track_quat('Z','Y'); t=0
            if rayos:
                C=[p.center.lerp(me.vertices[v].co,w)+n*.04 for w in (.55,.85) for v in list(p.vertices)[:8]]
                for i,d in enumerate(dirs):
                    o=C[(i*5+i//3)%len(C)]; h=arb.ray_cast(o,q@d,dist)
                    if h[0] is not None: t+=(1-h[3]/dist)**.7
                    elif (q@d).z<-.35 and o.z<4: t+=.5
            v=1-.78*t/max(1,rayos); ao.append(v)
            if f[5]: e=acum.setdefault(f[5],[0,0]); e[0]+=v*p.area; e[1]+=p.area
        ao=[acum[f[5]][0]/max(1e-9,acum[f[5]][1]) if f[5] else a for a,f in zip(ao,F)]
        sv={}
        for p,f,a in zip(P,F,ao):
            if f[3]:
                for v in p.vertices: e=sv.setdefault(v,[0,0]); e[0]+=a; e[1]+=1
        col=me.color_attributes.new("Col","FLOAT_COLOR","CORNER"); dat=[]
        uv=None if s.lod1 else me.uv_layers.new(name="UVMap"); U=[]
        for p,f,a in zip(P,F,ao):
            t,m_t=(MATS[f[1]][0],MATS[f[1]][1]); q=MEDIA[t][0] if t and t!="cesped" else 1
            base=[min(x/q,1)*(q*{'teja':.74,'sillar':.86,'pizarra':.85}.get(t,.93) if s.lod1 else 1) for x in f[2]] if t!="cesped" or not s.lod1 else c("#48602c")
            for i,v in enumerate(p.vertices):
                b=sv[v][0]/sv[v][1] if f[3] else a; dat+=[base[0]*b,base[1]*b,base[2]*b,1]
            if uv:
                if f[4]: U+=[x/m_t for w in f[4] for x in w]
                else:
                    n=p.normal
                    if abs(n.z)>.97: tt,bb=Vector((1,0,0)),Vector((0,1,0))
                    else: tt=Vector((0,0,1)).cross(n).normalized(); bb=n.cross(tt)
                    for v in p.vertices: w=me.vertices[v].co; U+=[w.dot(tt)/m_t,w.dot(bb)/m_t]
        col.data.foreach_set("color",dat); me.color_attributes.active_color=col; me.color_attributes.render_color_index=0
        if uv: uv.data.foreach_set("uv",U)
        if any(f[3] for f in F): me.set_sharp_from_angle(angle=radians(42))
        me.validate(); ob=bpy.data.objects.new(nombre,me); bpy.context.scene.collection.objects.link(ob); return ob
    def marca(s, n):
        """Anota triangulos gastados por zona (para ajustar el presupuesto)."""
        t=s.tris(); s.zonas=getattr(s,"zonas",[]); s.zonas.append((n,t-sum(x for _,x in s.zonas)))
    def tris(s): return sum(len(f[0])-2 for f in s.F)
def desplaza(l, d, cerrado=True):
    """Desplaza hacia fuera (d>0) un poligono antihorario, a inglete."""
    n=len(l); r=[]
    for i in range(n):
        a,b,e=l[i-1],l[i],l[(i+1)%n]
        u=(b[0]-a[0],b[1]-a[1]); v=(e[0]-b[0],e[1]-b[1])
        if not cerrado and i==0: u=v
        if not cerrado and i==n-1: v=u
        lu,lv=hypot(*u) or 1e-9,hypot(*v) or 1e-9; nu=(u[1]/lu,-u[0]/lu); nv=(v[1]/lv,-v[0]/lv); q=1+nu[0]*nv[0]+nu[1]*nv[1]; q=max(q,.35)
        r.append((b[0]+(nu[0]+nv[0])*d/q,b[1]+(nu[1]+nv[1])*d/q))
    return r
def rect(x0,x1,y0,y1): return [(x0,y0),(x1,y0),(x1,y1),(x0,y1)]
def regular(x,y,r,n,a0=0,sx=1,sy=1): return [(x+r*sx*cos(radians(a0+360*i/n)),y+r*sy*sin(radians(a0+360*i/n))) for i in range(n)]
# ---- huecos: contorno antihorario (visto desde fuera) + como se rellenan
def hueco(p, prof=.4, mat="luz_ventana", col=VIDRIO, marco=0, sal=.12, mx=0, mz=0, gm=.1, cmon=None, mmon=None, jamba=None, cmarco=None, alto_recto=None):
    zs=[b for _,b in p]; return dict(p=p,prof=prof,mat=mat,col=col,marco=marco,sal=sal,mx=mx,mz=mz,gm=gm,cmon=cmon or PIEDRA,mmon=mmon,jamba=jamba,cmarco=cmarco,alto_recto=alto_recto or max(zs)-min(zs))
def h_rect(x,z,w,h,**k): return hueco([(x-w/2,z),(x+w/2,z),(x+w/2,z+h),(x-w/2,z+h)],**k)
def h_arco(x,z,w,h,n=8,**k):
    r=w/2; return hueco([(x-r,z),(x+r,z)]+[(x+r*cos(pi*i/n),z+h-r+r*sin(pi*i/n)) for i in range(n+1)],alto_recto=h-r,**k)
def ojiva(x,z,w,h,n=4,ap=1.0):
    """Arco apuntado; ap=1 equilatero (cada lado, radio = luz)."""
    R=w*ap; f=math.sqrt(R*R-(R-w/2)**2); t=math.acos((R-w/2)/R); zi=z+h-f; d=[(x+w/2-R+R*cos(t*i/n),zi+R*sin(t*i/n)) for i in range(n)]
    return [(x-w/2,z),(x+w/2,z)]+d+[(x,z+h)]+[(2*x-a,b) for a,b in d[::-1]], zi-z
def h_ojiva(x,z,w,h,n=4,ap=1.0,**k): p,a=ojiva(x,z,w,h,n,ap); return hueco(limpia(p),alto_recto=a,**k)
def h_circ(x,z,r,n=16,**k): return hueco([(x+r*cos(2*pi*(i+.5)/n),z+r*sin(2*pi*(i+.5)/n)) for i in range(n)],**k)
def limpia(p):
    r=[]
    for q in p:
        if not r or math.dist(q,r[-1])>1e-4: r.append(q)
    if math.dist(r[0],r[-1])<1e-4: r.pop()
    return r
_mat={}
def material(n):
    if n in _mat: return _mat[n]
    m=bpy.data.materials.new(n); m.use_nodes=True; T=m.node_tree; b=next(x for x in T.nodes if x.type=="BSDF_PRINCIPLED"); L=T.links; _mat[n]=m; m.use_backface_culling=True
    ca=T.nodes.new("ShaderNodeVertexColor"); ca.layer_name="Col"
    t,_,ru,me,fn=MATS.get(n,(None,1,.85,0,0)); b.inputs["Roughness"].default_value=ru; b.inputs["Metallic"].default_value=me; b.inputs["Specular IOR Level"].default_value=.5
    if t:
        i=T.nodes.new("ShaderNodeTexImage"); i.image=bpy.data.images.load(str(TEX/f"{t}_c.jpg"),check_existing=True)
        x=T.nodes.new("ShaderNodeMix"); x.data_type="RGBA"; x.blend_type="MULTIPLY"; x.inputs[0].default_value=1; L.new(i.outputs[0],x.inputs[6]); L.new(ca.outputs[0],x.inputs[7]); L.new(x.outputs[2],b.inputs["Base Color"])
        if fn:
            j=T.nodes.new("ShaderNodeTexImage"); j.image=bpy.data.images.load(str(TEX/f"{t}_n.jpg"),check_existing=True); j.image.colorspace_settings.name="Non-Color"
            nm=T.nodes.new("ShaderNodeNormalMap"); nm.inputs["Strength"].default_value=fn; L.new(j.outputs[0],nm.inputs["Color"]); L.new(nm.outputs[0],b.inputs["Normal"])
    else: L.new(ca.outputs[0],b.inputs["Base Color"])
    if n.startswith("luz_"): b.inputs["Emission Color"].default_value=(1,.62,.28,1); b.inputs["Emission Strength"].default_value=1
    return m
