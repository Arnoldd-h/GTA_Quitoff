"""Piezas y render de las texturas de fachada. La fachada se modela en el plano XY (Y arriba, +Z hacia la calle, metros).
Un solo material lee atributos de la malla y saca todo en un render de Cycles: oclusion, albedo, normal, mascara, efectos y posicion."""
import bpy, os, math, random, json, tempfile
import numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(os.path.dirname(AQUI))
TMP = os.path.join(tempfile.gettempdir(), "quito", "fachadas"); os.makedirs(TMP, exist_ok=True)
RES = int(os.environ.get('FACH_RES', 2048))     # lado del render en pixeles; fachadas_post.py deduce su escala de lo que haya en el .npz
FUENTES = "C:/Windows/Fonts/"

# ---------- materiales: (color sRGB, (tenible, vidrio, rugosidad), ef1, ef2, ef3) ----------
EF = dict(enlucido=(0,0), hormigon=(0,1), ladrillo=(0,2), madera=(1,0), metal=(1,1), piedra=(1,2), grava=(2,0), membrana=(2,1), hoja=(2,2))
def mat(col, tinte=0., rug=.8, vid=0., **ef):
    e = [[0.,0.,0.] for _ in range(3)]
    for k, v in ef.items(): a, b = EF[k]; e[a][b] = float(v)
    return (tuple(col), (tinte, vid, rug), *map(tuple, e))
def con(m, col): return (tuple(col), *m[1:])
def esc(c, k): return tuple(min(1., x*k) for x in c)
def mez(a, b, t): return tuple(x*(1-t)+y*t for x, y in zip(a, b))

MURO = mat((.93,.92,.90), 1, .88, enlucido=1)
MURO_LISO = mat((.94,.935,.925), 1, .8, enlucido=.45)
MOLDURA = mat((.90,.885,.85), 0, .8, enlucido=.5)
PIEDRA = mat((.56,.535,.50), 0, .82, piedra=1)
PIEDRA_OSC = mat((.40,.385,.37), 0, .85, piedra=1)
MAD_CAFE = mat((.34,.205,.125), 0, .6, madera=1)
MAD_OSC = mat((.23,.14,.09), 0, .6, madera=1)
MAD_AZUL = mat((.14,.30,.50), 0, .55, madera=.8)
MAD_CLARA = mat((.60,.41,.25), 0, .55, madera=1)
MAD_VERDE = mat((.15,.33,.26), 0, .55, madera=.8)
HIERRO = mat((.075,.075,.08), 0, .5, metal=.25)
HIERRO_BL = mat((.80,.80,.78), 0, .5, metal=.5)
ALUM = mat((.72,.73,.74), 0, .35)
ALUM_OSC = mat((.17,.165,.16), 0, .35)
ALUM_BRONCE = mat((.30,.235,.17), 0, .35)
BLANCO = mat((.90,.90,.89), 0, .45)
LADRILLO = mat((.67,.38,.27), .25, .88, ladrillo=1)
HORMIGON = mat((.62,.61,.585), 0, .85, hormigon=1)
HORM_TIN = mat((.88,.875,.86), 1, .85, hormigon=1)
BLOQUE = mat((.60,.60,.585), .25, .92, ladrillo=1)
VIDRIO = mat((.1,.12,.14), 0, .06, 1)
OSCURO = mat((.045,.042,.04), 0, .9)
TERRACOTA = mat((.62,.33,.21), 0, .8)
HOJA = mat((.20,.34,.12), 0, .75, hoja=1)
CORTINAS = [(.86,.83,.76),(.80,.74,.62),(.72,.55,.42),(.58,.62,.66),(.62,.30,.26),(.90,.89,.86),(.45,.55,.45),(.84,.80,.72)]

class Fachada:
    def __init__(s, semilla=1, w=14., h=12.8, filas=False, **cfg):
        s.v=[]; s.f=[]; s.c=[]; s.m=[]; s.w=w; s.h=h; s.filas=filas; s.r=random.Random(semilla)
        s.cfg=dict(cfg, w=w, h=h, filas=filas, semilla=semilla, grafitis=[], cristales=[], vidrios=[], vitrinas=[], lamas=[], huecos=[]); s.ox=s.oy=0.   # rectangulos que la segunda fase usa para reflejos, sombras de lama y grietas
    # ----- primitivas -----
    def cara(s, pts, m, cols=None):
        n=len(s.v); s.v += [(x+s.ox, y+s.oy, z) for x,y,z in pts]; s.f.append(tuple(range(n,n+len(pts))))
        s.c += [(*c,1.) for c in (cols or [m[0]]*len(pts))]; s.m.append(m)
    def rect(s, x0,x1,y0,y1,z,m,cols=None): s.cara([(x0,y0,z),(x1,y0,z),(x1,y1,z),(x0,y1,z)], m, cols)
    def prisma(s, p, z0, z1, m, b=.012):
        """poligono convexo extruido hacia la calle, con canto biselado"""
        cx=sum(a for a,_ in p)/len(p); cy=sum(a for _,a in p)/len(p); q=[]
        for x,y in p: d=math.hypot(cx-x,cy-y) or 1; t=min(.45,1.35*b/d); q.append((x+(cx-x)*t, y+(cy-y)*t))
        s.cara([(x,y,z1) for x,y in q], m); n=len(p); zb=max(z0, z1-b)
        for k in range(n):
            a,c=p[k],p[(k+1)%n]; ai,ci=q[k],q[(k+1)%n]
            s.cara([(*a,zb),(*c,zb),(*ci,z1),(*ai,z1)], m); s.cara([(*a,z0),(*c,z0),(*c,zb),(*a,zb)], m)
    def caja(s, x0,x1,y0,y1,z0,z1,m,b=.012):
        b=min(b,(x1-x0)*.3,(y1-y0)*.3); o=[(x0,y0),(x1,y0),(x1,y1),(x0,y1)]; i=[(x0+b,y0+b),(x1-b,y0+b),(x1-b,y1-b),(x0+b,y1-b)]
        zb=max(z0,z1-b); s.cara([(*p,z1) for p in i], m)
        for k in range(4):
            j=(k+1)%4; s.cara([(*o[k],zb),(*o[j],zb),(*i[j],z1),(*i[k],z1)], m); s.cara([(*o[k],z0),(*o[j],z0),(*o[j],zb),(*o[k],zb)], m)
    def muro(s, x0,x1,y0,y1,huecos,m,z=0.,fondo=.2,jamba=None,b=.022):
        """pared plana con huecos (x0,x1,y0,y1); cada hueco lleva sus jambas hasta z-fondo"""
        xs=sorted({x0,x1,*[min(max(a,x0),x1) for h in huecos for a in h[:2]]}); ys=sorted({y0,y1,*[min(max(a,y0),y1) for h in huecos for a in h[2:4]]})
        for a,c in zip(xs,xs[1:]):
            for d,e in zip(ys,ys[1:]):
                mx,my=(a+c)/2,(d+e)/2
                if not any(h[0]<mx<h[1] and h[2]<my<h[3] for h in huecos): s.rect(a,c,d,e,z,m)
        for h in huecos: s.jambas(*h[:4], z, z-fondo, jamba or m, b); s.cfg['huecos'].append((*h[:4], z))
    def jambas(s, x0,x1,y0,y1,z0,z1,m,b=.022):
        o=[(x0,y0),(x1,y0),(x1,y1),(x0,y1)]; i=[(x0+b,y0+b),(x1-b,y0+b),(x1-b,y1-b),(x0+b,y1-b)]
        for k in range(4): j=(k+1)%4; s.cara([(*o[k],z0),(*o[j],z0),(*i[j],z1),(*i[k],z1)], m)
    def marco(s, x0,x1,y0,y1,g,z0,z1,m,b=.012,dentro=False,abajo=True):
        if not dentro: x0-=g; x1+=g; y1+=g; y0-=g if abajo else 0
        s.caja(x0,x0+g,y0,y1-g,z0,z1,m,b); s.caja(x1-g,x1,y0,y1-g,z0,z1,m,b); s.caja(x0,x1,y1-g,y1,z0,z1,m,b)
        if abajo: s.caja(x0+g,x1-g,y0,y0+g,z0,z1,m,b)
    def perfil_h(s, x0,x1,p,m):
        for (y,z),(yy,zz) in zip(p,p[1:]): s.cara([(x0,y,z),(x1,y,z),(x1,yy,zz),(x0,yy,zz)], m)
        for x in (x0,x1): s.cara([(x,y,z) for y,z in p], m)
    def perfil_v(s, y0,y1,p,m):
        for (x,z),(xx,zz) in zip(p,p[1:]): s.cara([(x,y0,z),(xx,y0,zz),(xx,y1,zz),(x,y1,z)], m)
    def tubo_v(s, x,y0,y1,r,z,m,n=6): s.perfil_v(y0,y1,[(x-r*math.cos(math.pi*k/n), z+r*math.sin(math.pi*k/n)) for k in range(n+1)],m)
    def tubo_h(s, x0,x1,y,r,z,m,n=6): s.perfil_h(x0,x1,[(y-r*math.cos(math.pi*k/n), z+r*math.sin(math.pi*k/n)) for k in range(n+1)],m)
    def barra(s, p, q, g, z, m):
        """barra plana entre dos puntos 2D, con lomo (dos aguas) para que la normal la dibuje"""
        dx,dy=q[0]-p[0],q[1]-p[1]; l=math.hypot(dx,dy) or 1; nx,ny=-dy/l*g/2,dx/l*g/2; zz=z+g*.45
        for k in (1,-1): s.cara([(p[0]+k*nx,p[1]+k*ny,z),(q[0]+k*nx,q[1]+k*ny,z),(*q,zz),(*p,zz)], m)
    def curva(s, pts, g, z, m):
        for a,b in zip(pts,pts[1:]): s.barra(a,b,g,z,m)
    def aro(s, cx,cy,r,g,z,m,a0=0,a1=360,n=14,ry=None):
        ry=ry or r; s.curva([(cx+r*math.cos(math.radians(a0+(a1-a0)*k/n)), cy+ry*math.sin(math.radians(a0+(a1-a0)*k/n))) for k in range(n+1)], g, z, m)
    def torneado(s, cx,cz,p,m,n=6):
        for (y,r),(yy,rr) in zip(p,p[1:]):
            for k in range(n):
                a,b=math.pi*k/n,math.pi*(k+1)/n
                s.cara([(cx-r*math.cos(a),y,cz+r*math.sin(a)),(cx-r*math.cos(b),y,cz+r*math.sin(b)),(cx-rr*math.cos(b),yy,cz+rr*math.sin(b)),(cx-rr*math.cos(a),yy,cz+rr*math.sin(a))], m)
    def enjutas(s, cx,cy,r,ytop,z,m,ry=None,n=12):
        """rellena entre el arco y el borde superior recto del hueco"""
        ry=ry or r; P=[(cx+r*math.cos(math.pi*k/n), cy+ry*math.sin(math.pi*k/n)) for k in range(n+1)]
        for a,b in zip(P,P[1:]): s.cara([(*a,z),(a[0],ytop,z),(b[0],ytop,z),(*b,z)], m); s.cara([(*a,z),(*b,z),(*b,z-.3),(*a,z-.3)], m)
    def dovelas(s, cx,cy,r0,r1,z0,z1,m,n=9,ry=1.,clave=True,a0=0,a1=180):
        for k in range(n):
            a,b=(math.radians(a0+(a1-a0)*t/n) for t in (k,k+1)); c=clave and k==n//2; R=r1*(1.1 if c else 1); mm=con(m, esc(m[0], s.r.uniform(.9,1.1)))
            s.prisma([(cx+r0*math.cos(a),cy+ry*r0*math.sin(a)),(cx+R*math.cos(a),cy+ry*R*math.sin(a)),(cx+R*math.cos(b),cy+ry*R*math.sin(b)),(cx+r0*math.cos(b),cy+ry*r0*math.sin(b))], z0, z1+(.04 if c else 0), mm, .014)
    def sillares(s, x0,x1,y0,y1,alto,z0,z1,m,largo=None,b=.014):
        """hiladas de piedra con largo variable"""
        n=max(1,round((y1-y0)/alto)); h=(y1-y0)/n; ancho=x1-x0
        for j in range(n):
            if largo is None or largo>=ancho: cortes=[x0,x1]
            else:
                k=max(2,round(ancho/largo)); d=(.5 if j%2 else 0)*ancho/k; cortes=sorted({x0,x1,*[x0+d+ancho*t/k for t in range(0 if d else 1,k)]})
            for a,c in zip(cortes,cortes[1:]): s.caja(a,c,y0+j*h,y0+(j+1)*h,z0,z1,con(m,esc(m[0],s.r.uniform(.88,1.1))),b)
    # ----- vidrio y lo que se ve detras -----
    def vidrio(s, x0,x1,y0,y1,z,tipo='azar',cor=None,alto=None,cielo=(.33,.41,.47),bajo=(.085,.10,.115),frac=None):
        r=s.r; k=r.uniform(.82,1.15); a=esc(bajo,k); b=esc(cielo,k*r.uniform(.8,1.1)); s.rect(x0,x1,y0,y1,z,VIDRIO,[a,a,b,b]); s.cfg['vidrios'].append((x0,x1,y0,y1))
        if tipo=='azar': tipo=r.choices(['nada','lados','visillo','estor','media','lamas'],[3,3,2.5,1.5,1,1.2])[0]
        if tipo=='nada': return
        cor=cor or r.choice(CORTINAS); z+=.003; w=x1-x0; h=y1-y0
        def tela(a0,a1,b0,b1,c):
            n=max(2,round((a1-a0)/.055)); f=r.uniform(0,6)
            for i in range(n):
                q=.84+.16*math.sin(f+i*1.9)+r.uniform(-.04,.04); ca=mez(esc(c,q*.80),a,.22); cb=mez(esc(c,q*.92),b,.22)
                s.rect(a0+(a1-a0)*i/n,a0+(a1-a0)*(i+1)/n,b0,b1,z,VIDRIO,[ca,ca,cb,cb])
        if tipo=='lados': g=w*r.uniform(.18,.34); tela(x0,x0+g,y0,y1,cor); tela(x1-g*r.uniform(.6,1.1),x1,y0,y1,cor)
        elif tipo=='visillo': tela(x0,x1,y0,y1,mez(cor,(.9,.89,.86),.6))
        elif tipo=='media': g=w*r.uniform(.45,.7); (tela(x0,x0+g,y0,y1,cor) if r.random()<.5 else tela(x1-g,x1,y0,y1,cor))
        else:
            f=frac or r.choice([.35,.5,.65,.85,1.]); yb=y1-h*f
            if tipo=='estor': c=mez(cor,(.85,.83,.78),.5); ca,cb=mez(esc(c,.78),a,.2),mez(esc(c,.9),b,.2); s.rect(x0,x1,yb,y1,z,VIDRIO,[ca,ca,cb,cb]); s.rect(x0,x1,yb,yb+.025,z+.001,con(VIDRIO,esc(c,.55)))
            else:
                n=max(3,round(h*f/.075)); d=h*f/n; c=(.80,.79,.76)
                for i in range(n): s.rect(x0,x1,yb+i*d,yb+(i+.62)*d,z,VIDRIO,[mez(esc(c,.72),a,.2)]*2+[mez(esc(c,.98),b,.2)]*2)
    def ventana(s, x0,x1,y0,y1,z,m,g=.05,nx=2,ny=1,parte=None,tipo='azar',fondo=.05,gj=None,cor=None,**k):
        """marco + junquillos + vidrio. parte = alturas (0..1) de los travesanos"""
        gj=gj or g*.7; s.marco(x0,x1,y0,y1,g,z-.02,z+fondo,m,.01,True); a0,a1,b0,b1=x0+g,x1-g,y0+g,y1-g
        for i in range(1,nx): c=a0+(a1-a0)*i/nx; s.caja(c-gj/2,c+gj/2,b0,b1,z-.01,z+fondo*.8,m,.008)
        for t in (parte if parte is not None else [j/ny for j in range(1,ny)]): c=b0+(b1-b0)*t; s.caja(a0,a1,c-gj/2,c+gj/2,z-.01,z+fondo*.7,m,.008)
        s.vidrio(a0,a1,b0,b1,z,tipo,cor,**k)
    # ----- herreria -----
    def reja(s, x0,x1,y0,y1,z,m=HIERRO,paso=.125,g=.024,horiz=(0,1),adorno=None):
        n=max(2,round((x1-x0)/paso))
        for i in range(n+1): x=x0+(x1-x0)*i/n; s.barra((x,y0),(x,y1),g,z,m)
        for t in horiz: y=y0+(y1-y0)*t; s.caja(x0-.015,x1+.015,y-.016,y+.016,z-.01,z+.025,m,.006)
        cx,cy=(x0+x1)/2,(y0+y1)/2
        if adorno=='rombo':
            for k in range(n//2): a=x0+(x1-x0)*(2*k+1)/n; d=(x1-x0)/n; s.curva([(a-d*.9,cy),(a,cy+d*1.4),(a+d*.9,cy),(a,cy-d*1.4),(a-d*.9,cy)],g*.8,z+.015,m)
        if adorno=='aros':
            d=(x1-x0)/n
            for k in range(n): s.aro(x0+d*(k+.5),y1-d*.55,d*.42,g*.7,z+.012,m,n=10)
    def baranda(s, x0,x1,y0,y1,z,m=HIERRO,paso=.11):
        """balcon colonial: barrotes finos, pasamanos y volutas"""
        n=max(4,round((x1-x0)/paso)); d=(x1-x0)/n
        for i in range(n+1): s.barra((x0+d*i,y0),(x0+d*i,y1),.022 if i%n else .045,z,m)
        s.caja(x0-.03,x1+.03,y1-.02,y1+.03,z-.03,z+.04,m,.012); s.caja(x0,x1,y0+.03,y0+.055,z-.01,z+.02,m,.006); s.caja(x0,x1,y1-.17,y1-.145,z-.01,z+.02,m,.006)
        for i in range(n): s.aro(x0+d*(i+.5),y1-.083,d*.40,.016,z+.01,m,n=8)
        for i in range(0,n-1,2): c=x0+d*(i+1); s.aro(c-d*.45,y0+.25,d*.42,.017,z+.012,m,-60,200,8); s.aro(c+d*.45,y0+.25,d*.42,.017,z+.012,m,-20,240,8)
    # ----- adornos -----
    def mata(s, x,y,z,rx,ry,rz=.1,n=60,flor=None,tam=.05,verde=(.21,.36,.13)):
        r=s.r
        for _ in range(n):
            a=r.uniform(0,2*math.pi); q=r.random()**.5; px,py,pz=x+rx*q*math.cos(a),y+ry*q*math.sin(a),z+rz*r.random()
            c=esc(verde,r.uniform(.55,1.45)); t=tam*r.uniform(.6,1.2)
            if flor and r.random()<.28: c=esc(flor,r.uniform(.8,1.1)); t*=.8
            u=r.uniform(0,math.pi); ux,uy=math.cos(u)*t,math.sin(u)*t; vx,vy=-uy*.55,ux*.55; i,j=r.uniform(-.5,.5)*t,r.uniform(-.5,.5)*t
            s.cara([(px-ux,py-uy,pz-i),(px+vx,py+vy,pz+j),(px+ux,py+uy,pz+i),(px-vx,py-vy,pz-j)], con(HOJA,c))
    def maceta(s, x,y,z,w=.24,flor=(.75,.12,.13)):
        h=w*.8; m=con(TERRACOTA,esc(TERRACOTA[0],s.r.uniform(.8,1.15))); s.prisma([(x-w*.36,y),(x+w*.36,y),(x+w*.5,y+h),(x-w*.5,y+h)],z,z+.12,m,.02)
        s.caja(x-w*.55,x+w*.55,y+h*.8,y+h*1.05,z,z+.14,m,.01); s.mata(x,y+h*1.5,z+.04,w*.85,w*.62,.12,46,flor,.042)
    def ropa(s, x0,x1,y,z):
        s.barra((x0,y),(x1,y),.014,z,HIERRO_BL); x=x0+.08; r=s.r
        while x<x1-.3:
            w=r.uniform(.2,.42); h=r.uniform(.3,.6); w=min(w,x1-x); c=r.choice([(.82,.82,.8),(.25,.33,.5),(.65,.2,.2),(.2,.2,.23),(.75,.6,.25),(.45,.6,.68),(.7,.5,.55)]); m=mat(c,0,.9); n=4
            if r.random()<.45: s.cara([(x,y,z),(x+w*.25,y-.03,z),(x+w*.75,y-.03,z),(x+w,y,z),(x+w*1.08,y-h*.3,z),(x+w*.86,y-h*.33,z),(x+w*.84,y-h,z),(x+w*.16,y-h,z),(x+w*.14,y-h*.33,z),(x-w*.08,y-h*.3,z)],m)
            else:
                for i in range(n): k=r.uniform(.85,1.05); s.cara([(x+w*i/n,y-h,z+.015*(i%2)),(x+w*(i+1)/n,y-h,z+.015*((i+1)%2)),(x+w*(i+1)/n,y,z+.015*((i+1)%2)),(x+w*i/n,y,z+.015*(i%2))],con(m,esc(c,k)))
            x+=w+r.uniform(.05,.14)
    def aire(s, x,y,z,w=.8,h=.55):
        m=mat((.78,.78,.75),0,.5,metal=.6); s.caja(x,x+w,y,y+h,z,z+.32,m,.02)
        for r in (.23,.17,.11,.05): s.aro(x+w*.4,y+h*.5,r*h/.55,.02,z+.325,con(m,(.3,.3,.3)),n=16)
        for k in range(6): s.caja(x+w*.76,x+w*.94,y+h*(.18+.11*k),y+h*(.22+.11*k),z+.31,z+.33,con(m,(.42,.42,.41)),.004)
    def texto(s, t,cx,cy,alto,z,m,fuente='arialbd.ttf',ancho=None,ext=.012,izq=False):
        """texto en relieve; alto = altura de mayuscula; se estrecha si pasa de ancho"""
        cu=bpy.data.curves.new('t','FONT'); cu.body=t; cu.font=bpy.data.fonts.load(FUENTES+fuente,check_existing=True); cu.extrude=ext; cu.resolution_u=3; cu.size=1
        ob=bpy.data.objects.new('t',cu); bpy.context.scene.collection.objects.link(ob); me=ob.to_mesh()
        co=np.array([v.co[:] for v in me.vertices]); base=.716; e=alto/base; w=(co[:,0].max()-co[:,0].min())*e; ex=e*min(1,(ancho or 1e9)/w); x0=co[:,0].min()
        co=np.c_[(co[:,0]-x0)*ex+(cx if izq else cx-min(w,ancho or 1e9)/2), co[:,1]*e+cy-alto/2, co[:,2]+z]
        for p in me.polygons:
            if abs(p.normal.z)>.5 and p.center.z<0: continue
            s.cara([tuple(map(float,co[i])) for i in p.vertices], m)
        ob.to_mesh_clear(); bpy.data.objects.remove(ob); bpy.data.curves.remove(cu)
    def bajante(s, x,y0,y1,m=None,r=.05,z=0.):
        m=m or mat((.70,.69,.65),0,.6); s.tubo_v(x,y0,y1,r,z+.02,m); y=y0+.55
        while y<y1: s.caja(x-r*1.35,x+r*1.35,y,y+.05,z,z+r+.035,m,.012); y+=1.6

# ---------- render ----------
AOVS = ('col','msk','ef1','ef2','ef3')
def escena(): bpy.ops.wm.read_homefile(use_empty=True, use_factory_startup=True)
def hacer(f, nn, muestras=12, blend=False):
    me=bpy.data.meshes.new(f'f{nn}'); me.from_pydata(f.v,[],f.f)
    a=me.attributes.new('col','FLOAT_COLOR','CORNER'); a.data.foreach_set('color',np.array(f.c,np.float32).ravel())
    for k,n in enumerate(AOVS[1:],1): a=me.attributes.new(n,'FLOAT_COLOR','FACE'); a.data.foreach_set('color',np.array([(*m[k],1.) for m in f.m],np.float32).ravel())
    sc=bpy.context.scene; vl=sc.view_layers[0]; ma=bpy.data.materials.new('pases'); ma.use_nodes=True; nt=ma.node_tree; nt.nodes.clear(); N=nt.nodes.new
    def salida(n, soc): v=vl.aovs.add(); v.name=n; v.type='COLOR'; o=N('ShaderNodeOutputAOV'); o.aov_name=n; nt.links.new(soc,o.inputs['Color'])
    for n in AOVS: t=N('ShaderNodeAttribute'); t.attribute_name=n; salida(n,t.outputs['Color'])
    g=N('ShaderNodeNewGeometry'); salida('nor',g.outputs['Normal']); salida('pos',g.outputs['Position'])
    ao=N('ShaderNodeAmbientOcclusion'); ao.samples=6; ao.inputs['Distance'].default_value=f.cfg.get('dist_ao',.9)
    em=N('ShaderNodeEmission'); out=N('ShaderNodeOutputMaterial'); nt.links.new(ao.outputs['AO'],em.inputs['Strength']); nt.links.new(em.outputs[0],out.inputs['Surface']); me.materials.append(ma)
    for i in (-1,0,1):
        for j in ((0,) if f.filas else (-1,0,1)):   # copias vecinas: todo lo que cruza un borde sigue por el lado opuesto
            o=bpy.data.objects.new(f'f{nn}_{i}_{j}',me); o.location=(i*f.h,j*f.h,0); o.scale.x=f.h/f.w; sc.collection.objects.link(o)
    ca=bpy.data.cameras.new('cam'); ca.type='ORTHO'; ca.ortho_scale=f.h; ca.sensor_fit='HORIZONTAL'; ca.clip_end=60; co=bpy.data.objects.new('cam',ca); co.location=(f.h/2,f.h/2,20); sc.collection.objects.link(co); sc.camera=co
    r=sc.render; r.engine='CYCLES'; r.resolution_x=r.resolution_y=RES; r.resolution_percentage=100   # imagen cuadrada: la malla va escalada en X y la normal se corrige al leer
    c=sc.cycles; c.samples=muestras; c.use_adaptive_sampling=False; c.use_denoising=False; c.max_bounces=0; c.device='CPU'; r.use_persistent_data=False
    im=r.image_settings; 
    try: im.media_type='MULTI_LAYER_IMAGE'
    except Exception: pass
    im.file_format='OPEN_EXR_MULTILAYER'; im.color_depth='16'; r.filepath=os.path.join(TMP,f'p{nn}.exr')
    if blend: bpy.ops.wm.save_as_mainfile(filepath=os.path.join(RAIZ,'blender','out',f'fachada_{nn}.blend'),compress=True)
    bpy.ops.render.render(write_still=True); leer(nn, f.cfg); print(f'capa {nn}: {len(f.f)} caras')
def leer(nn, cfg):
    """EXR -> .npz ligero: color, normal, oclusion y z en media precision; mascaras y efectos en 8 bits"""
    import OpenImageIO as oiio
    ruta=os.path.join(TMP,f'p{nn}.exr'); en=oiio.ImageInput.open(ruta); s=0; H=np.float16; U=np.uint8
    D=dict(ao=np.zeros((RES,RES),H), z=np.zeros((RES,RES),H), col=np.zeros((RES,RES,3),H), nor=np.zeros((RES,RES,3),H), **{k:np.zeros((RES,RES,3),U) for k in AOVS[1:]})
    while en.seek_subimage(s,0):
        sp=en.spec(); nom=list(sp.channelnames); par=str(sp.getattribute('name') or '')
        for i,c in enumerate(nom):
            p=(par+'.'+c).split('.')
            for q in ('Combined',*AOVS,'nor','pos'):
                if q not in p or p[-1] not in 'RGBXYZ': continue
                k='RGBXYZ'.index(p[-1])%3
                if (q=='Combined' and k) or (q=='pos' and k<2): continue
                a=en.read_image(s,0,i,i+1,oiio.HALF).reshape(RES,RES)
                if q=='Combined': D['ao'][:]=a
                elif q=='pos': D['z'][:]=a
                elif D[q].dtype==U: D[q][...,k]=np.uint8(np.clip(a.astype(np.float32),0,1)*255+.5)
                else: D[q][...,k]=a
        s+=1
    no=D['nor'].astype(np.float32); no[...,0]*=cfg['h']/cfg['w']; no/=np.linalg.norm(no,axis=2,keepdims=True)+1e-9; D['nor']=no.astype(H); del no
    en.close(); os.remove(ruta); np.savez(os.path.join(TMP,f'p{nn}.npz'), cfg=json.dumps(cfg), **D)
