"""Calzada, luces colgadas y mobiliario de La Ronda."""
from ronda_obra import *
import sys; sys.path.insert(0,str(RAIZ/"pipeline")); from geo import Terreno; TER=Terreno()
EJ=np.array(RON["eje"]); AC=np.r_[0,np.cumsum(np.hypot(*np.diff(EJ,axis=0).T))]-RON["s0"]
def eje(s):
    i=int(np.clip(np.searchsorted(AC,s,side="right")-1,0,len(EJ)-2)); d=(EJ[i+1]-EJ[i])/np.linalg.norm(EJ[i+1]-EJ[i]); p=EJ[i]+d*(s-AC[i]); return p,d
BS,BN,BU=np.array(RON["bordes"]).T
def altura(s,x,z):
    """La misma cuenta que Calle.altura de src/mundo/ronda.js: perfil llano y, en los ultimos 4,5 m de cada punta, empalme con la acera del relieve"""
    sm=lambda u:(lambda v:v*v*(3-2*v))(min(1,max(0,u))); w=max((sm((s-a)/4.5)*(1-sm((s-b+4.5)/4.5)) for a,b in RON["calles"] if a<=s<=b),default=0); return suelo_s(s)*w+(float(TER.h(x,z))+.15)*(1-w)
def sitio(s,t,h):
    """s por la calle, t hacia el lado norte (+) o sur (-), h sobre el suelo -> Blender"""
    p,d=eje(s); q=p+t*np.array([-d[1],d[0]]); return (*bl(*q),altura(s,*q)+h)
def bordes(s): return float(np.interp(s,BS,BN)),float(np.interp(s,BS,BU))
LUCES=[12,28,44,60,76,92,108,124,140,155,170,186,202,231.5,246.5,260.5,274,289,304,319,331]      # faroles colgados (separacion de las fotos; el sitio exacto, estimado)
GUIRNALDAS=[(33,37),(56,59),(82,85),(118,121.5),(145,148),(164,167),(193,197),(236,239.5),(249,251.5),(262.5,266.5),(286,290),(311,315)]
SUMIDEROS=[(30,-1.2),(66,1.),(100,-1.),(136,1.),(176,-1.3),(236,-1.75),(255,1.55),(270,-1.2),(300,1.6),(326,-1.6)]
def calle(s0,s1,nombre="calle"):
    """Calzada y lo que cuelga sobre ella entre s0 y s1"""
    s=Obra(nombre); lej=ronda_lejos()
    for ca,cb in RON["calles"]:
        a0,a1=max(ca,s0),min(cb,s1)
        if a1-a0<1: continue
        S=np.unique(np.r_[a0,np.arange(math.ceil(a0),a1,4. if lej else 1.),a1]); F=[]
        for a in S:
            tn,ts=bordes(a); W=tn-ts; e=min(1.,(W-1.5)/3.6); an=1.15*e; as_=.95*e; c0=.30*min(1,e*1.15); lo=.42*e; F.append([tn+.25,tn-an,tn-an-c0,tn-an-c0-lo,ts+as_+c0+lo,ts+as_+c0,ts+as_,ts-.25])
        B=[("losa_t","#ffffff"),("ladrillo_t","#ffffff"),("losa_t","#e6e4e0"),("adoquin_t","#ffffff"),("losa_t","#e6e4e0"),("ladrillo_t","#ffffff"),("losa_t","#ffffff")]
        for k,(m,col) in enumerate(B):
            e=escala(m)
            for i0 in range(0,len(S)-1,6 if lej else 24):         # a trozos: cada uno cabe entero en el mapa de luz
                P=[]; U=[]; I=range(i0,min(len(S),i0+(6 if lej else 24)+1))
                for i in I:
                    a,f=S[i],F[i]
                    for q,t in ((0,f[k]),(1,f[k+1])): P.append(sitio(a,t,0.)); u={0:f[0]-t,6:t-f[7],1:(0 if q==0 else .3),5:(0 if q==0 else .3),2:(.05 if q==0 else .47),4:(.05 if q==0 else .47)}.get(k,t); U.append((u/e,a/e))
                C=[(2*i,2*i+2,2*i+3,2*i+1) for i in range(len(I)-1)]; s.malla(P,C,m,col,[[U[q] for q in c_] for c_ in C],lm=True)
    if lej: return s
    for a in LUCES:
        if not s0<=a<s1: continue
        h=5.3+.15*math.sin(a); tn,ts=bordes(a); A,B_=Vector(sitio(a-.6,tn,h+.55)),Vector(sitio(a+.6,ts,h+.35)); m=(A+B_)/2-Vector((0,0,.42)); s.tubo([A,A.lerp(m,.5)-Vector((0,0,.07)),m,m.lerp(B_,.5)-Vector((0,0,.07)),B_],.011,4,"hierro","#1c1c1e"); s.inst.append(("farol_campana",Matrix.Translation(m)@Matrix.Rotation(a,4,"Z"),"#ffffff")); s.luces.append((tuple(m-Vector((0,0,.45))),11.,1.))
    K=["#d8352c","#f2c21f","#2f9a4a","#2a62b8","#e87fb0","#f4f1e6","#8a3fa0"]; i=0
    for a,b in GUIRNALDAS:
        if not s0<=a<s1: continue
        h=5.7+.4*math.sin(a*3); g=4.9+.3*math.cos(a*2); tn,ts=bordes(a)[0],bordes(b)[1]; A,B_=Vector(sitio(a,tn,h)),Vector(sitio(b,ts,g)); n=max(8,int((B_-A).length/.30)); L=[A.lerp(B_,j/n)-Vector((0,0,.55*4*(j/n)*(1-j/n))) for j in range(n+1)]; s.tubo(L[::3]+([L[-1]] if n%3 else []),.007,3,"hierro","#e8e4da")
        for j in range(n):
            p,q=L[j].lerp(L[j+1],.08),L[j].lerp(L[j+1],.92); m=(p+q)/2-Vector((0,0,.26+.02*(j%3)))+Vector((.03*math.sin(j*1.7),.03*math.cos(j*2.3),0)); k=len(s.V); s.V+=[tuple(p),tuple(q),tuple(m)]; s.F+=[([k,k+1,k+2],"tela_t",K[i%7],None,0,False),([k+2,k+1,k],"tela_t",K[i%7],None,0,False)]; i+=1
    for a in (6.2,212.2,222.2):
        if s0<=a<s1:
            tn,ts=bordes(a); n=max(3,round((tn-ts-1.2)/1.5))
            for j in range(n): t=ts+.6+(tn-ts-1.2)*j/(n-1); s.inst.append(("bolardo",Matrix.Translation(sitio(a,t,0)),"#ffffff"))
    for a,t in SUMIDEROS:
        if s0<=a<s1: p=Vector(sitio(a,t,.004)); d=eje(a)[1]; s.inst.append(("sumidero",Matrix.Translation(p)@Matrix.Rotation(math.atan2(-d[1],d[0]),4,"Z"),"#ffffff"))
    return s
ARCO=(333.9,337.4)
def arco():
    """Arco de piedra de la calle Venezuela (fotos 23, 32, 34, 180). Simplificado: en el juego la Venezuela cruza a ras, asi que solo se hace el arco, con menos fondo que el real"""
    s=Obra("arco"); a,b=ARCO; m=(a+b)/2; tn,ts=bordes(m); W=tn-ts; p,d=eje(m); c0=sitio(m,(tn+ts)/2,0.); ang=math.degrees(math.atan2(d[0],d[1]))+0.; P="#b3aca2"; Q="#8d877f"; H=7.1; r=min(3.45,W/2-.75); zi=1.75
    ex=Vector((*bl(*(p+np.array([-d[1],d[0]]))),0))-Vector((*bl(*p),0)); ang=math.degrees(math.atan2(-ex.y,-ex.x)); f=(b-a)/2; w=W/2+.35
    with s.en(c0[0],c0[1],suelo_s(m),ang):      # se mira desde La Ronda: x hacia la derecha, y hacia la Venezuela
        l=[(-r,-.6),(r,-.6)]+[(r*cos(radians(t)),zi+r*sin(radians(t))) for t in range(0,181,12)]; n=len(l)
        for y,sg in ((-f,1),(f,-1)):
            V,T=s.tri([(-w,-.9),(w,-.9),(w,H),(-w,H)],[l]); s.malla([(v[0],y,v[1]) for v in V],[t if sg>0 else t[::-1] for t in T],"sillar_t",P,lm=True)
            k=12; D=[(rr*cos(pi*i/k),zi+rr*sin(pi*i/k)) for rr in (r,r+.62) for i in range(k+1)]; p_=[(x,y-sg*.06,z) for x,z in D]; s.malla(p_,[(i,k+1+i,k+2+i,i+1)[::sg] for i in range(k)],"piedra_t",Q,lm=True); s.malla([(x,y,z) for x,z in D[k+1:]]+p_[k+1:],[(i,k+1+i,k+2+i,i+1)[::-sg] for i in range(k)],"piedra_t",Q)
            s.malla([(-w,y-sg*.10,H-.75),(w,y-sg*.10,H-.75),(w,y-sg*.10,H-.55),(-w,y-sg*.10,H-.55),(-w,y,H-.80),(w,y,H-.80),(w,y,H-.52),(-w,y,H-.52)],[t[::sg] for t in ((0,1,2,3),(4,5,1,0),(3,2,6,7))],"piedra_t",Q)
        s.canto(l,-f,f,"sillar_t",P,True,None,(0,)) if not ronda_lejos() else s.malla([(x,y,z) for y in (-f,f) for x,z in l],[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(1,n)],"sillar_t",P)
        s.piso([(-w,-f),(w,-f),(w,f),(-w,f)],H,"losa_t","#c4bdb2")
        for x in (-2.7,0.,2.7): s.caja(x-.28,x+.28,-f+.02,-f+.58,H,H+.95,"cal_t","#e9e4dc"); s.malla([(x-.36,-f-.06,H+.95),(x+.36,-f-.06,H+.95),(x+.36,-f+.66,H+.95),(x-.36,-f+.66,H+.95),(x,-f+.3,H+1.35)],[(0,1,4),(1,2,4),(2,3,4),(3,0,4),(3,2,1,0)],"cal_t","#d9d2c6")
        s.caja(-w,w,-f+.05,-f+.35,H,H+.45,"sillar_t",P)
        if not ronda_lejos():
            for x in (-r+.35,r-.35): s.luces.append((tuple(s.M@Vector((x,0,.25))),7.,.35))
    return s
def ronda_lejos(): import ronda_obra; return ronda_obra.LEJOS[0]
