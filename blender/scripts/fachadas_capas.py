"""Capas de fachada. Uso: python blender/bl.py blender/scripts/fachadas_capas.py 00 05 ...  (luego fachadas_post.py con las mismas capas)"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fachadas_base import *
P, V = 3.2, 3.5     # alto de piso y ancho de vano
def vanos():
    for j in range(4):
        for i in range(4): yield i, j, i*V+V/2, j*P

def hoja_madera(s,x0,x1,y0,y1,z,m,tablero=(.0,.32),nv=3,tipo='azar',cor=None,g=.055):
    """hoja de puerta-ventana: tablero abajo y vidrios con junquillos arriba"""
    s.marco(x0,x1,y0,y1,g,z-.02,z+.045,m,.01,True); yt=y0+(y1-y0)*tablero[1]
    s.caja(x0+g,x1-g,yt-.04,yt+.03,z-.01,z+.045,m,.01); s.rect(x0+g,x1-g,y0+g,yt,z,m); s.caja(x0+g+.035,x1-g-.035,y0+g+.04,yt-.08,z,z+.03,m,.02)
    for k in range(1,nv): y=yt+(y1-g-yt)*k/nv; s.caja(x0+g,x1-g,y-.013,y+.013,z,z+.03,m,.006)
    s.vidrio(x0+g,x1-g,yt+.03,y1-g,z,tipo,cor)
def postigo(s,x0,x1,y0,y1,z,m,n=3,g=.05):
    """hoja ciega de cuarterones"""
    s.caja(x0,x1,y0,y1,z-.02,z+.03,m,.008); h=(y1-y0-g)/n
    for k in range(n):
        a,b=y0+g+k*h,y0+(k+1)*h; s.marco(x0+g,x1-g,a,b,.018,z+.02,z+.042,con(m,esc(m[0],.72)),.012,True); s.caja(x0+g+.03,x1-g-.03,a+.03,b-.03,z+.03,z+.052,con(m,esc(m[0],1.06)),.018)

def capa_00():
    s=Fachada(100,desconchado=.5,chorreo=.8,mancha=.7,color=(.98,.97,.94)); H=[]
    for i,j,cx,y in vanos(): H.append((cx-.6,cx+.6,y+.26,y+2.52))
    s.muro(0,14,0,12.8,H,MURO,fondo=.28,jamba=MURO)
    for i,j,cx,y in vanos():
        x0,x1,y0,y1=H[j*4+i]; r=s.r
        s.sillares(x0-.17,x0,y0,y1,.38,0,.055,PIEDRA); s.sillares(x1,x1+.17,y0,y1,.38,0,.055,PIEDRA)
        s.caja(x0-.24,x1+.24,y1,y1+.21,0,.07,PIEDRA,.018); s.prisma([(cx-.1,y1-.02),(cx+.1,y1-.02),(cx+.14,y1+.24),(cx-.14,y1+.24)],0,.11,PIEDRA,.02)
        s.perfil_h(x0-.3,x1+.3,[(y1+.21,.0),(y1+.21,.09),(y1+.25,.13),(y1+.29,.13),(y1+.31,.0)],PIEDRA)
        e=r.choices(['vidrio','postigos','uno'],[5,2,2])[0]; cor=r.choice(CORTINAS); tp=r.choice(['visillo','lados','nada','media']); z=-.2
        for k,(a,b) in enumerate(((x0+.02,cx),(cx,x1-.02))):
            if e=='postigos' or (e=='uno' and k==r.randint(0,1)): postigo(s,a,b,y0,y1-.02,z,MAD_CAFE,4)
            else: hoja_madera(s,a,b,y0,y1-.02,z,MAD_CAFE,nv=3,tipo=tp,cor=cor)
        s.caja(cx-.025,cx+.025,y0,y1-.02,z,z+.065,MAD_CAFE,.01)
        # balcon: losa de piedra moldurada con mensulas y baranda de hierro
        bx0,bx1=cx-1.0,cx+1.0; s.perfil_h(bx0,bx1,[(y+.09,0),(y+.09,.38),(y+.14,.50),(y+.19,.50),(y+.20,.56),(y+.27,.56),(y+.27,0)],PIEDRA)
        for q in (-.72,.72): s.prisma([(cx+q-.08,y-.12),(cx+q+.08,y-.12),(cx+q+.08,y+.09),(cx+q-.08,y+.09)],0,.3,PIEDRA_OSC,.03)
        s.baranda(bx0+.03,bx1-.03,y+.27,y+1.2,.5)
        for q in r.sample([-.78,-.5,.5,.78],r.choice([0,1,1,2,3])): s.maceta(cx+q,y+.28,.30,r.uniform(.2,.28),r.choice([(.75,.12,.13),(.85,.45,.55),(.85,.8,.75),None]))
    for j in range(4):   # imposta corrida entre pisos
        y=j*P; s.perfil_h(0,14,[(y+2.98,0),(y+2.98,.05),(y+3.02,.09),(y+3.06,.09),(y+3.07,.12),(y+3.11,.12),(y+3.13,0)],MOLDURA)
    return s

def capa_01():
    s=Fachada(101,desconchado=.45,chorreo=.8,mancha=.7,color=(.97,.95,.88)); r=s.r; H=[(cx-.55,cx+.55,y+.95,y+2.45) for i,j,cx,y in vanos()]
    s.muro(0,14,0,12.8,H,MURO,fondo=.26)
    for i,j,cx,y in vanos():
        x0,x1,y0,y1=H[j*4+i]; e=r.choices(['abierta','cerrada','media'],[6,2,2])[0]
        s.marco(x0,x1,y0,y1,.1,0,.045,MOLDURA,.014,abajo=False); s.perfil_h(x0-.2,x1+.2,[(y0-.13,0),(y0-.11,.10),(y0-.05,.17),(y0,.17),(y0+.01,-.2)],PIEDRA)
        s.perfil_h(x0-.18,x1+.18,[(y1+.10,0),(y1+.11,.07),(y1+.16,.12),(y1+.19,.12),(y1+.2,0)],MOLDURA); z=-.15
        s.ventana(x0+.02,x1-.02,y0,y1-.02,z,MAD_AZUL,.055,2,3,cor=None)
        for k in (0,1):
            if e=='cerrada' or (e=='media' and k==j%2): a=x0+.02+k*.53; postigo(s,a,a+.53,y0,y1-.02,-.08,MAD_AZUL,3)
            else:
                a=x0-.115-.54 if k==0 else x1+.115; postigo(s,a,a+.54,y0-.01,y1,.05,MAD_AZUL,3)
                for h in (.2,.8): yy=y0+(y1-y0)*h; q=a+.54 if k==0 else a; s.caja(q-.03,q+.03,yy-.04,yy+.04,.05,.1,HIERRO,.01)
        if r.random()<.35:
            for q in r.sample([-.35,0,.35],r.choice([1,2,3])): s.maceta(cx+q,y0,.02,.2,r.choice([(.78,.12,.13),(.9,.5,.6),(.9,.75,.2)]))
    for j in range(4): y=j*P; s.perfil_h(0,14,[(y+3.0,0),(y+3.0,.04),(y+3.05,.08),(y+3.09,.08),(y+3.11,0)],MOLDURA)
    return s

def capa_02():
    s=Fachada(102,desconchado=.15,chorreo=.75,mancha=.5,color=(.93,.80,.55)); r=s.r; H=[(cx-.55,cx+.55,y+.72,y+2.36) for i,j,cx,y in vanos()]; B=[(cx-.62,cx+.62,y+.16,y+.58) for i,j,cx,y in vanos()]
    s.muro(0,14,0,12.8,H+B,MURO,fondo=.24,jamba=MOLDURA)
    for i,j,cx,y in vanos():
        x0,x1,y0,y1=H[j*4+i]
        s.marco(x0,x1,y0,y1,.13,0,.06,MOLDURA,.016,abajo=False); s.marco(x0-.10,x1+.10,y0,y1+.10,.05,0,.09,MOLDURA,.014,abajo=False)
        s.ventana(x0+.02,x1-.02,y0,y1-.02,-.16,MAD_OSC,.055,2,parte=(.38,.74),tipo=r.choice(['lados','visillo','nada','estor','lados']))
        # antepecho con balaustres
        s.rect(x0-.1,x1+.1,y+.14,y+.6,-.22,MOLDURA); s.caja(x0-.22,x1+.22,y+.58,y+.70,0,.17,MOLDURA,.02); s.caja(x0-.18,x1+.18,y+.08,y+.17,0,.1,MOLDURA,.02)
        for k in range(7): s.torneado(cx-.51+k*.17,-.08,[(y+.17,.05),(y+.20,.05),(y+.21,.03),(y+.29,.062),(y+.36,.045),(y+.45,.026),(y+.50,.03),(y+.52,.05),(y+.58,.05)],MOLDURA)
        for q in (-.72,.72): s.prisma([(cx+q-.07,y1+.02),(cx+q+.07,y1+.02),(cx+q+.07,y1+.26),(cx+q-.07,y1+.26)],0,.15,MOLDURA,.03)
        t=y1+.24; s.perfil_h(cx-.86,cx+.86,[(t,.0),(t,.13),(t+.04,.18),(t+.07,.18),(t+.08,0)],MOLDURA)
        if (i+j)%2==0:
            s.prisma([(cx-.74,t+.07),(cx+.74,t+.07),(cx,t+.36)],0,.05,MOLDURA,.01)
            for k in (-1,1): s.prisma([(cx+k*.88,t+.07),(cx+k*.72,t+.07),(cx,t+.33),(cx,t+.42)],0,.17,MOLDURA,.025)
        else:
            R=1.15; cy=t+.36-R; al=math.degrees(math.acos(.78/R)); s.prisma([(cx+R*math.cos(math.radians(al+(180-2*al)*k/10)),cy+R*math.sin(math.radians(al+(180-2*al)*k/10))) for k in range(11)],0,.05,MOLDURA,.01)
            s.dovelas(cx,cy,R-.02,R+.07,0,.17,MOLDURA,9,1,False,al-3,183-al)
        # pilastra acanalada en el eje entre vanos
        px=i*V; w=.2; p=[(px-w,0),(px-w,.09)]
        for k in range(5): a=px-w+.045+k*.067; p+=[(a,.09),(a+.012,.06),(a+.034,.06),(a+.046,.09)]
        s.perfil_v(y+.42,y+2.55,p+[(px+w,.09),(px+w,0)],MOLDURA); s.caja(px-w-.05,px+w+.05,y,y+.3,0,.14,MOLDURA,.02); s.caja(px-w-.025,px+w+.025,y+.3,y+.42,0,.12,MOLDURA,.04)
        s.caja(px-w-.02,px+w+.02,y+2.55,y+2.62,0,.12,MOLDURA,.02); s.caja(px-w,px+w,y+2.62,y+2.76,0,.1,MOLDURA,.02); s.caja(px-w-.06,px+w+.06,y+2.76,y+2.84,0,.16,MOLDURA,.025)
        for k in (-1,1): s.aro(px+k*.16,y+2.69,.055,.03,.11,MOLDURA,n=10)
    for j in range(4):
        y=j*P; s.perfil_h(0,14,[(y+2.84,0),(y+2.84,.07),(y+2.92,.07),(y+2.92,.10),(y+3.0,.10),(y+3.02,.22),(y+3.08,.24),(y+3.12,.30),(y+3.18,.30),(y+3.2,0)],MOLDURA)
        for k in range(80): x=(k+.5)*.175; s.caja(x-.05,x+.05,y+2.93,y+3.0,.08,.18,MOLDURA,.012)
    return s

def capa_03():
    s=Fachada(103,desconchado=.55,chorreo=.9,mancha=1.,bulto=1.1,color=(.99,.98,.95)); r=s.r
    H=[(i*V+V/2-.36,i*V+V/2+.36,j*P+1.25,j*P+2.2) for i,j in ((0,1),(2,1),(0,3),(2,3),(1,2))]; s.muro(0,14,0,12.8,H+[(12.0,12.5,1.5,2.0)],MURO,fondo=.55,b=.05)
    for k,(x0,x1,y0,y1) in enumerate(H):
        s.sillares(x0-.15,x0,y0,y1,.32,0,.04,PIEDRA); s.sillares(x1,x1+.15,y0,y1,.32,0,.04,PIEDRA); s.caja(x0-.24,x1+.24,y1,y1+.2,0,.05,PIEDRA,.016); s.caja(x0-.22,x1+.22,y0-.13,y0,0,.1,PIEDRA,.02)
        if k%3==1: postigo(s,x0+.04,(x0+x1)/2,y0+.03,y1-.04,-.4,MAD_OSC,2); postigo(s,(x0+x1)/2,x1-.04,y0+.03,y1-.04,-.4,MAD_OSC,2)
        else: s.ventana(x0+.04,x1-.04,y0+.04,y1-.04,-.4,MAD_OSC,.05,2,3,tipo=r.choice(['nada','visillo']))
        s.reja(x0+.03,x1-.03,y0+.02,y1-.02,-.05,HIERRO,.13,.026,(.02,.35,.68,.98))
    x0,x1,y0,y1=12.0,12.5,1.5,2.0; s.dovelas(12.25,1.75,.25,.40,0,.05,PIEDRA,12,1,False,0,360); s.enjutas(12.25,1.75,.25,2.01,-.002,PIEDRA); s.ventana(x0+.02,x1-.02,y0,y1,-.35,MAD_OSC,.04,2,2,tipo='nada')
    y=2*P; s.perfil_h(0,14,[(y-.16,0),(y-.16,.05),(y-.1,.12),(y-.03,.12),(y,0)],PIEDRA)
    for x in (6.9,): # gargola de piedra bajo la imposta y su mancha
        s.prisma([(x-.09,y-.36),(x+.09,y-.36),(x+.09,y-.17),(x-.09,y-.17)],0,.45,PIEDRA_OSC,.03); s.prisma([(x-.045,y-.30),(x+.045,y-.30),(x+.045,y-.2),(x-.045,y-.2)],.4,.455,OSCURO,.004)
    return s

def capa_04():
    s=Fachada(104,chorreo=.8,mancha=.6,oxido=.5,color=(.55,.78,.70)); r=s.r; EN={(1,2),(3,0)}; BANO={(2,1),(0,3)}; H=[]
    for i,j,cx,y in vanos(): H.append((cx-.3,cx+.3,y+1.5,y+2.1) if (i,j) in BANO else (cx-.78,cx+.78,y+1.0,y+2.2))
    for i,j,cx,y in vanos(): s.muro(i*V,(i+1)*V,y,y+P,[H[j*4+i]],MURO if (i,j) in EN else LADRILLO,fondo=.14,jamba=HORMIGON)
    for i,j,cx,y in vanos():
        x0,x1,y0,y1=H[j*4+i]; px=i*V; s.caja(px-.15,px+.15,y+.24,y+P,0,.045,con(HORMIGON,esc(HORMIGON[0],r.uniform(.92,1.06))),.014)
        s.caja(x0-.2,x1+.2,y1,y1+.15,0,.03,HORMIGON,.012); s.caja(x0-.08,x1+.08,y0-.08,y0,0,.07,HORMIGON,.016)
        m=r.choice([HIERRO,ALUM,HIERRO_BL,con(HIERRO,(.14,.22,.17))]); s.ventana(x0+.01,x1-.01,y0,y1,-.08,m,.04,1 if x1-x0<1 else 3,parte=(.72,),tipo='azar' if x1-x0>1 else 'estor',fondo=.035)
        s.reja(x0-.03,x1+.03,y0-.02,y1+.04,.08,m if m is not ALUM else HIERRO,.14,.024,(0,.5,1) if (i+j)%2 else (0,.33,.66,1),['rombo','aros',None][(i+2*j)%3] if x1-x0>1 else None)
        if (i,j) in {(0,1),(2,3),(1,0)}: s.ropa(cx-1.2,cx+1.2,y+.98,.3); [s.barra((cx+q,y+1.0),(cx+q,y+.85),.03,.1,HIERRO) for q in (-1.2,1.2)]
        if r.random()<.3: s.maceta(cx+r.uniform(-.5,.5),y0,.12,.2)
    for j in range(4): s.caja(-.02,14.02,j*P-.02,j*P+.24,0,.075,HORMIGON,.016)
    s.bajante(7.28,-.2,12.8,mat((.80,.78,.70),0,.5),.05,.05)
    s.barra((3.95,-.1),(3.95,12.9),.02,.05,HIERRO)
    return s

def capa_05():
    s=Fachada(105,desconchado=.3,chorreo=.55,mancha=.8,oxido=.5,color=(.95,.75,.45)); r=s.r; H=[]
    for i,j,cx,y in vanos(): H.append((cx-.88,cx+.88,y+.98,y+2.22) if i!=2 else (cx-.62,cx+.62,y+.98,y+2.22))
    s.muro(0,14,0,12.8,H,MURO,fondo=.15)
    for i,j,cx,y in vanos():
        x0,x1,y0,y1=H[j*4+i]; s.caja(x0-.1,x1+.1,y0-.08,y0,0,.09,MURO_LISO,.02); s.marco(x0,x1,y0,y1,.09,0,.022,MOLDURA,.01,abajo=False)
        s.ventana(x0+.01,x1-.01,y0,y1,-.09,ALUM if (i+j)%4 else ALUM_BRONCE,.04,2 if i==2 else 3,parte=() if i%2 else (.74,),fondo=.035); m=[HIERRO,HIERRO_BL,HIERRO,con(HIERRO,(.30,.17,.12))][(i*3+j)%4]
        # reja salida con tapa y base
        s.caja(x0-.05,x1+.05,y1+.03,y1+.06,0,.26,m,.008); s.reja(x0-.04,x1+.04,y0-.02,y1+.04,.22,m,.135,.024,(0,.28,.72,1),['aros','rombo',None,'rombo'][(i+j)%4]); s.caja(x0-.05,x1+.05,y0-.04,y0-.015,0,.26,m,.008)
        if r.random()<.45:
            for q in r.sample([-.5,-.15,.2,.5],2): s.maceta(cx+q,y0-.01,.09,.19,r.choice([(.78,.12,.13),(.9,.5,.6),None]))
        if (i,j) in {(3,1),(1,3)}: s.ropa(cx-1.0,cx+1.0,y+.92,.33)
        if (i,j) in {(0,2),(2,0)}: s.prisma([(cx+1.35+.3*math.cos(k*math.pi/24),y+2.45+.33*math.sin(k*math.pi/24)) for k in range(48)],.1,.24,mat((.72,.72,.71),0,.5),.12); s.barra((cx+1.35,y+2.45),(cx+1.25,y+2.05),.03,.3,HIERRO)
    for j in range(4): s.caja(-.02,14.02,j*P+2.95,j*P+3.1,0,.035,MOLDURA,.014)
    s.bajante(3.5,-.2,12.8); s.bajante(3.66,-.2,12.8,con(HIERRO,(.6,.58,.52)),.025)
    return s

def capa_06():
    s=Fachada(106,desconchado=.12,chorreo=.8,mancha=.6,color=(.80,.86,.80)); r=s.r; H=[(cx-1.25,cx+1.25,y+.92,y+2.42) for i,j,cx,y in vanos()]; s.muro(0,14,0,12.8,H,MURO,fondo=.3)
    LAJ=[(.52,.47,.40),(.60,.55,.46),(.44,.41,.37),(.56,.47,.37)]
    for i,j,cx,y in vanos():
        x0,x1,y0,y1=H[j*4+i]; s.marco(x0,x1,y0,y1,.12,-.02,.22,MOLDURA,.02)
        if i%2==0: s.ventana(x0+.01,x1-.01,y0,y1,-.14,HIERRO_BL if j%2 else HIERRO,.035,4,parte=(.28,),fondo=.03)
        else: s.ventana(x0+.01,x0+1.7,y0,y1,-.14,HIERRO_BL if j%2 else HIERRO,.035,2,parte=(),fondo=.03); s.ventana(x0+1.7,x1-.01,y0,y1,-.14,HIERRO_BL if j%2 else HIERRO,.035,1,parte=(.33,.66),fondo=.03)
        # zocalo de laja irregular bajo la ventana
        yy=y+.12
        while yy<y+.76:
            h=r.uniform(.07,.13); h=min(h,y+.78-yy); x=cx-1.37
            while x<cx+1.37-.02: w=min(r.uniform(.18,.55),cx+1.37-x); w=w if cx+1.37-x-w>.1 else cx+1.37-x; s.caja(x,x+w,yy,yy+h,0,.03+r.uniform(0,.035),con(PIEDRA,esc(r.choice(LAJ),r.uniform(.88,1.15))),.012); x+=w
            yy+=h
        s.caja(cx-1.55,cx+1.55,y+2.62,y+2.74,0,.55,MURO_LISO,.02)
        if r.random()<.4: s.caja(cx-1.0,cx-.1,y0,y0+.16,.0,.2,TERRACOTA,.02); s.mata(cx-.55,y0+.24,.12,.45,.13,.1,60,r.choice([(.8,.15,.15),(.9,.6,.2)]))
    for i in range(4): s.caja(i*V-.03,i*V+.03,0,12.8,0,.02,MURO_LISO,.01)
    return s

def capa_07():
    s=Fachada(107,chorreo=.9,mancha=.7,oxido=.6,ladrillo=dict(cols=35,filas=64,junta=2.0,mortero=[.68,.67,.64],var=.085,relieve=.6),color=(.85,.85,.85)); r=s.r; H=[]
    for i,j,cx,y in vanos(): H.append((cx-.8,cx+.8,y+1.0,y+2.2) if (i+j)%4 else (cx-.5,cx+.5,y+.2,y+2.2))
    s.muro(0,14,0,12.8,H,BLOQUE,fondo=.18,jamba=BLOQUE)
    for i,j,cx,y in vanos():
        x0,x1,y0,y1=H[j*4+i]; px=i*V; s.caja(px-.16,px+.16,y+.2,y+P,-.02,.035,con(HORMIGON,esc(HORMIGON[0],r.uniform(.88,1.02))),.012)
        s.caja(x0-.2,x1+.2,y1,y1+.2,0,.02,HORMIGON,.012); e=['vacio','tablas','ventana','plastico','vacio','ventana'][(i*2+j*3)%6]
        for k in range(7): s.caja(px-.16+r.uniform(-.01,.01),px+.16,y+.45+k*.4,y+.462+k*.4,.02,.04,HORMIGON,.004)
        if e=='vacio': s.rect(x0-.6,x1+.6,y0-.4,y1+.4,-1.6,con(OSCURO,(.10,.095,.09))); s.rect(x0-.5,x1+.5,y1+.05,y1+.3,-1.5,OSCURO)
        elif e=='tablas':
            s.rect(x0,x1,y0,y1,-.15,OSCURO); yy=y0
            while yy<y1-.05: h=r.uniform(.14,.24); a=r.uniform(-.02,.02); h=min(h,y1-yy); s.prisma([(x0-.05,yy+a),(x1+.05,yy-a),(x1+.05,yy+h-.015-a),(x0-.05,yy+h-.015+a)],0,.025,con(MAD_CLARA,esc((.58,.45,.31),r.uniform(.75,1.15))),.006); yy+=h
        elif e=='plastico':
            n=9; c=r.choice([(.16,.30,.55),(.12,.12,.13),(.72,.74,.72)])
            for k in range(n): z0,z1=(.0 if k%2 else -.04),(-.04 if k%2 else 0.); a,b=x0+(x1-x0)*k/n,x0+(x1-x0)*(k+1)/n; s.cara([(a,y0-.05,z0),(b,y0-.05,z1),(b,y1,z1+.01),(a,y1,z0+.01)],mat(esc(c,r.uniform(.85,1.1)),0,.35))
        else: s.ventana(x0,x1,y0,y1,-.1,r.choice([HIERRO,ALUM]),.04,3 if x1-x0>1.2 else 2,parte=(.7,)); s.reja(x0,x1,y0,y1,.03,con(HIERRO,(.33,.17,.10)),.14,.024,(0,.5,1))
        for k in range(3): x=px-.09+k*.09; s.barra((x,y+P-.02),(x+r.uniform(-.02,.02),y+P+r.uniform(.28,.42)),.02,.08,con(HIERRO,(.36,.19,.11)))   # varillas de espera
    for j in range(4): s.caja(-.02,14.02,j*P,j*P+.22,0,.07,HORMIGON,.014)
    return s

def capa_08():
    s=Fachada(108,chorreo=.55,mancha=.6,desconchado=.1,dist_ao=1.3,oxido=.4,color=(.90,.83,.68)); r=s.r; H=[]
    for i,j,cx,y in vanos(): H.append((cx-1.55,cx+1.55,y+.18,y+2.85) if i%2==0 else (cx-1.05,cx+1.05,y+1.05,y+2.42))
    s.muro(0,14,0,12.8,H,MURO,fondo=.16)
    for i,j,cx,y in vanos():
        x0,x1,y0,y1=H[j*4+i]
        if i%2==0:
            zf=-1.1; s.jambas(x0,x1,y0,y1,0,zf,MURO_LISO,.05); s.muro(x0,x1,y0,y1,[(cx-1.0,cx+.75,y+.18,y+2.42)],MURO,z=zf,fondo=.1); s.ventana(cx-1.0,cx+.75,y+.18,y+2.42,zf-.05,ALUM,.045,2,parte=())
            s.caja(cx+1.0,cx+1.15,y+1.7,y+1.9,zf,zf+.08,BLANCO,.02)
            if (i//2+j)%3==0: s.ropa(cx-1.3,cx+1.2,y+2.2,-.5)
            if (i//2+j)%3==1: s.mata(cx+1.0,y+1.35,-.3,.3,.35,.2,90,None,.07)
            s.caja(cx-1.62,cx+1.62,y+.06,y+1.08,-.06,.16,HORM_TIN,.02)          # antepecho macizo con canales
            for k in range(3): q=y+.28+k*.24; s.caja(cx-1.5,cx+1.5,q,q+.17,.14,.19,HORM_TIN,.03)
            s.tubo_h(cx-1.6,cx+1.6,y+1.2,.025,.06,HIERRO); [s.caja(cx+q-.015,cx+q+.015,y+1.06,y+1.2,.04,.07,HIERRO,.004) for q in (-1.5,-.75,0,.75,1.5)]
        else:
            s.ventana(x0+.01,x1-.01,y0,y1,-.1,ALUM,.045,3,parte=(.7,)); s.caja(x0-.06,x1+.06,y0-.07,y0,0,.08,MOLDURA,.018)
            for k in range(12): a=x0+(x1-x0)*k/12; s.caja(a+.01,a+(x1-x0)/12-.01,y+.24,y0-.08,0,.035,MOLDURA,.016)  # panel estriado
            if (i+j)%5==0: s.aire(cx+.1,y+.42,.05,.75,.5)
    for j in range(4): s.caja(-.02,14.02,j*P-.10,j*P+.06,0,.2,HORM_TIN,.02)
    return s

def capa_09():
    s=Fachada(109,chorreo=.6,mancha=.5,ladrillo=dict(cols=50,filas=128,junta=1.6,mortero=[.66,.62,.57],var=.13,relieve=.5),color=(.85,.70,.55)); r=s.r; LA=con(LADRILLO,(.64,.355,.25))
    for j in range(4):
        y=j*P; s.rect(0,14,y,y+1.0,0,LA); s.rect(0,14,y+2.5,y+P,0,LA); s.jambas(-.1,14.1,y+1.0,y+2.5,0,-.2,HORMIGON,.02); s.perfil_h(0,14,[(y+.92,0),(y+.94,.07),(y+1.0,.07),(y+1.02,-.12)],HORMIGON); s.caja(-.02,14.02,y+2.5,y+2.62,0,.03,HORMIGON,.012); s.caja(-.02,14.02,y-.07,y+.1,0,.06,HORMIGON,.016)
        for i in range(4):
            a=i*V+.25; b=a+V-.5; s.ventana(a,b,y+1.0,y+2.5,-.14,ALUM_OSC,.05,4,parte=() if i%2 else (.7,),fondo=.04,tipo=r.choice(['azar','lados','estor','lamas','visillo']))
            s.rect(i*V-.27,i*V+.27,y+1.0,y+2.5,.0,LA); s.jambas(i*V-.25,i*V+.25,y+1.0,y+2.5,-.2,0,LA,.02)
            if (i*3+j)%7==0: s.aire(i*V+1.4,y+.25,0,.8,.55)
            if (i+j*3)%5==1:
                for q in (.9,1.2,1.5): s.maceta(i*V+q,y+1.0,.0,.18,r.choice([(.8,.15,.15),None]))
    return s

def capa_10():
    s=Fachada(110,chorreo=.45,mancha=.3,dist_ao=1.2,color=(.88,.79,.66)); r=s.r; H=[]; GR=mat((.33,.32,.31),0,.6,hormigon=.5)
    for i,j,cx,y in vanos(): H.append((cx-1.35,cx+1.35,y+.16,y+2.72) if i%2==0 else (cx-1.0,cx+.35,y+.85,y+2.6))
    s.muro(0,14,0,12.8,H,MURO_LISO,fondo=.14)
    for i,j,cx,y in vanos():
        x0,x1,y0,y1=H[j*4+i]
        if i%2==0:
            z=-.7; s.jambas(x0,x1,y0,y1,0,z,MURO_LISO,.04); s.ventana(x0+.03,x1-.03,y0,y1-.04,z,ALUM_OSC,.05,3,parte=(),tipo=r.choice(['lados','visillo','nada','estor','lados']))
            if (i//2+j)%2: s.mata(cx+1.0,y+.75,-.2,.22,.42,.15,90,None,.07); s.prisma([(cx+.82,y+.18),(cx+1.18,y+.18),(cx+1.24,y+.5),(cx+.76,y+.5)],-.35,-.1,GR,.02)
            else: s.caja(cx-1.0,cx-.55,y+.2,y+.62,-.4,-.2,MAD_CLARA,.02); s.caja(cx-1.05,cx-.98,y+.2,y+1.05,-.45,-.2,MAD_CLARA,.02)
            s.caja(cx-1.5,cx+1.5,y-.04,y+.2,0,.5,MURO_LISO,.02); s.cfg['cristales'].append((cx-1.46,cx+1.46,y+.22,y+1.14))
            s.caja(cx-1.48,cx+1.48,y+1.14,y+1.18,.40,.45,ALUM,.01); [s.caja(cx+q-.012,cx+q+.012,y+.2,y+1.16,.4,.44,ALUM,.005) for q in (-1.46,-.49,.49,1.46)]
        else:
            s.ventana(x0+.01,x1-.01,y0,y1,-.1,ALUM_OSC,.045,2,parte=(.25,)); s.rect(cx+.35,cx+1.05,y+.85,y+2.6,.01,con(MAD_CLARA,(.36,.24,.15)))
            for k in range(20): q=y+.86+k*.087; s.caja(cx+.36,cx+1.04,q,q+.058,.01,.045,con(MAD_CLARA,esc((.56,.38,.23),r.uniform(.88,1.1))),.012)
    for i in (0,2): s.caja(i*V-.13,i*V+.13,0,12.8,0,.06,GR,.014)
    for j in range(4): s.caja(-.02,14.02,j*P+3.0,j*P+3.02,0,.008,con(MURO_LISO,(.55,.54,.52)),.004)
    return s

def capa_11():
    s=Fachada(111,chorreo=.4,mancha=.25,color=(.97,.97,.96)); r=s.r; H=[]
    for i,j,cx,y in vanos(): d=[-.55,.0,.45,-.1][(j+2*i)%4]; w=[.62,1.15,.62,.85][(i+j)%4]; H.append((cx+d-w,cx+d+w,y+.32,y+2.72))
    s.muro(0,14,0,12.8,H+[(-1,15,j*P-.018,j*P+.018) for j in range(5)],MURO_LISO,fondo=.24,b=.012); s.rect(0,14,0,12.8,-.04,con(MURO_LISO,(.42,.42,.42))) if False else None
    for j in range(5): s.rect(0,14,j*P-.03,j*P+.03,-.03,mat((.42,.42,.41),0,.8))
    for i,j,cx,y in vanos():
        x0,x1,y0,y1=H[j*4+i]; w=x1-x0; s.marco(x0,x1,y0,y1,.05,-.02,.07,ALUM_OSC,.012); s.ventana(x0+.01,x1-.01,y0,y1,-.17,ALUM_OSC,.045,max(1,round(w/.85)),parte=() if (i+j)%2 else (.22,),tipo=r.choice(['lados','visillo','estor','nada','media']))
        if w<1.4:
            a=x1+.05 if (j+2*i)%4==0 else x0-.75; s.rect(a,a+.7,y0-.05,y1+.05,.005,con(MAD_CLARA,(.33,.22,.14)))
            for k in range(9): s.caja(a+.008+k*.0775,a+.062+k*.0775,y0-.05,y1+.05,.0,.05,con(MAD_CLARA,esc((.62,.44,.28),r.uniform(.88,1.1))),.012)
        if w>2: s.cfg['cristales'].append((x0+.04,x1-.04,y0+.02,y0+.95)); s.caja(x0,x1,y0+.95,y0+.985,.06,.1,ALUM_OSC,.008)
    return s

def cortina(sem,n,yv,cielo,bajo,cr,m,gv,zv,gh,zh,ref,**cfg):
    """muro cortina: n panos por vano, cada pano un poco inclinado para que el reflejo se quiebre"""
    s=Fachada(sem,reflejo=ref,ao=.9,dist_ao=.35,**cfg); r=s.r; w=V/n
    for j in range(4):
        for c in range(4*n):
            x=c*w; y=j*P; k=r.uniform(.84,1.14); a,b=esc(bajo,k),esc(cielo,k); t=[r.uniform(-.02,.02)*w for _ in range(2)]; z=[-t[0]-t[1],t[0]-t[1],t[0]+t[1],-t[0]+t[1]]
            P4=lambda y0,y1,dz=0:[(x,y0,z[0]+dz),(x+w,y0,z[1]+dz),(x+w,y1,z[2]+dz),(x,y1,z[3]+dz)]; s.cara(P4(y+yv,y+P),VIDRIO,[a,a,b,b]); s.cfg['vidrios'].append((x,x+w,y+yv,y+P)); e=esc(cr,k); s.cara(P4(y,y+yv),mat(e,0,.12),[esc(e,.9)]*2+[esc(e,1.08)]*2)
            if r.random()<.42:
                f=r.choice([.25,.4,.6,.8]); h=(P-yv)*f; q=mez((.80,.79,.74),cielo,.52); s.cara([(p[0],p[1],p[2]+.004) for p in P4(y+P-h,y+P)],VIDRIO,[mez(q,a,.25)]*2+[mez(q,b,.15)]*2)
            if r.random()<.10: q=mez((1.,.95,.82),cielo,.62); [s.rect(x+w*u,x+w*(u+.22),y+P-.30-.12*l,y+P-.26-.12*l,.045,VIDRIO,[q]*4) for l in (0,1) for u in (.2,.55)]   # luminarias del interior
    for c in range(4*n): s.caja(c*w-gv/2,c*w+gv/2,-.05,12.85,-.05,zv,m,.014)
    for j in range(4): [s.caja(-.05,14.05,j*P+h-gh/2,j*P+h+gh/2,-.05,zh,m,.012) for h in (0,yv)]
    return s
def capa_12(): return cortina(112,3,.95,(.36,.55,.72),(.09,.20,.33),(.16,.30,.44),ALUM,.055,.07,.05,.05,1.8)
def capa_13(): return cortina(113,2,.8,(.47,.49,.36),(.13,.145,.10),(.23,.22,.15),ALUM_BRONCE,.10,.2,.06,.06,1.5)

def capa_14():
    s=Fachada(114,chorreo=.9,mancha=.6,color=(.86,.85,.80)); r=s.r
    for j in range(4):
        y=j*P; s.perfil_h(0,14,[(y+3.0,-.12),(y+3.0,.2),(y+P,.2)],HORM_TIN); s.perfil_h(0,14,[(y,.2),(y+1.12,.2),(y+1.16,.24),(y+1.24,.24),(y+1.27,-.12)],HORM_TIN)
        for k in range(8): x=k*1.75; s.caja(x+.012,x+1.75-.012,y+.06,y+1.08,.18,.225,HORM_TIN,.016)
        for i in range(4):
            a=i*V; s.ventana(a+.2,a+V-.2,y+1.25,y+3.02,-.1,ALUM,.045,4,parte=(.74,) if (i+j)%2 else (.3,),tipo=r.choice(['lamas','estor','lamas','nada','estor']),cor=(.84,.82,.76)); s.caja(a-.2,a+.2,y+1.2,y+3.05,-.12,.05,HORM_TIN,.02)
            if (i*2+j*3)%7==1: s.aire(a+1.2,y+1.27,.0,.8,.55)
    return s

def capa_15():
    HB=mat((.66,.645,.61),.5,.88,hormigon=1.); s=Fachada(115,chorreo=1.1,mancha=.8,largo=1.6,dist_ao=1.1,color=(.80,.78,.72)); r=s.r; w=1.75
    for j in range(4):
        y=j*P; s.perfil_h(0,14,[(y+2.98,-.65),(y+2.95,0),(y+P,0)],HB); s.perfil_h(0,14,[(y,0),(y+.42,0),(y+.74,-.62)],HB); s.caja(-.02,14.02,y-.015,y+.015,0,.012,con(HB,(.5,.49,.46)),.004)
        for k in range(8):
            x=k*w; s.prisma([(x-.15,y+.30),(x+.15,y+.30),(x+.15,y+3.05),(x-.15,y+3.05)],-.6,.10,HB,.03); s.ventana(x+.13,x+w-.13,y+.72,y+2.98,-.62,ALUM_OSC,.045,2,parte=(.3,) if (k+j)%3 else (.3,.75),tipo=r.choice(['lamas','estor','nada','nada','lados']),cor=(.78,.75,.68))
            for q in (.10,.17,.24): s.caja(x+.25,x+w-.25,y+q-.008,y+q+.008,-.01,.012,con(HB,(.56,.55,.52)),.004)
    return s

def capa_16():
    s=Fachada(116,desconchado=1.15,fondo_ladrillo=True,chorreo=.8,mancha=.9,humedad=.5,bulto=.9,fondo=[.60,.40,.30],oxido=.6,color=(.88,.84,.74)); r=s.r; H=[(4.6,5.2,P+1.5,P+2.1),(11.9,12.7,2*P+1.3,2*P+2.1),(8.0,8.5,3*P+1.6,3*P+2.1)]; L=[(1.5,2.4,2*P+1.0,2*P+2.1),(9.6,10.4,1.0,2.1)]    # ventanas tapiadas con ladrillo
    s.muro(0,14,0,12.8,H+L,MURO,fondo=.12)
    for x0,x1,y0,y1 in L: s.rect(x0-.05,x1+.05,y0-.05,y1+.05,-.03,LADRILLO); s.caja(x0-.12,x1+.12,y1,y1+.13,0,.02,HORMIGON,.01); s.caja(x0-.06,x1+.06,y0-.06,y0,0,.05,HORMIGON,.012)
    for k,(x0,x1,y0,y1) in enumerate(H): s.ventana(x0+.01,x1-.01,y0,y1,-.08,[HIERRO,ALUM,HIERRO_BL][k],.035,2 if k==1 else 1,parte=(.5,) if k!=1 else (),tipo=['nada','estor','visillo'][k],fondo=.03); s.caja(x0-.05,x1+.05,y0-.06,y0,0,.05,HORMIGON,.014)
    s.reja(11.9,12.7,2*P+1.3,2*P+2.1,.05,con(HIERRO,(.33,.17,.10)),.13,.024,(0,.5,1))
    for j in range(4): s.perfil_h(0,14,[(j*P-.122,0),(j*P-.10,.009),(j*P+.10,.009),(j*P+.122,0)],MURO)
    s.bajante(6.6,-.2,12.8,mat((.72,.70,.64),0,.6),.055); s.barra((6.62,2*P+.4),(8.2,3*P+1.3),.06,.03,mat((.72,.70,.64),0,.6)); s.barra((13.2,-.1),(13.2,12.9),.025,.02,HIERRO)
    for x,y in ((3.6,1.9),(10.4,3*P+1.9)): s.marco(x,x+.35,y,y+.25,.03,-.01,.03,HORMIGON,.008); [s.caja(x,x+.35,y+.03+q*.055,y+.06+q*.055,-.01,.02,HORMIGON,.006) for q in range(4)]
    return s

# ---------- plantas bajas (4 filas independientes, fila 0 abajo) ----------
def dentro(c): return con(VIDRIO,c)     # lo que se ve tras el vidrio cuenta como vidrio: de noche se enciende
def estante(s,x0,x1,y0,y1,z,cal=(.42,.36,.28),n=4,pal=None):
    """interior de tienda: fondo, baldas y mercaderia de colores"""
    r=s.r; pal=pal or [(.62,.16,.13),(.80,.62,.18),(.20,.36,.55),(.24,.45,.26),(.78,.75,.68),(.55,.30,.16),(.72,.40,.20)]; a,b=dentro(esc(cal,.55)),dentro(cal); s.rect(x0,x1,y0,y1,z,b,[a[0],a[0],b[0],b[0]]); h=(y1-y0)/n
    for j in range(n):
        yy=y0+j*h+.03; s.caja(x0,x1,yy,yy+.03,z,z+.12,dentro(esc(cal,1.25)),.006); x=x0+.02
        while x<x1-.07:
            w=min(r.uniform(.05,.15),x1-.02-x); q=r.uniform(.35,.8)*h; c=esc(r.choice(pal),r.uniform(.6,1.)); k=r.choice([1,1,2,3]); k=max(1,min(k,int((x1-x)/w)))
            c=mez(c,cal,.22); f=r.choice(['caja','caja','bote','lata','funda'])
            for _ in range(k):
                a,b,d=x+.005,x+w-.005,yy+.03
                if f=='bote': u=(b-a)*.32; s.caja(a,b,d,d+q*.68,z,z+.09,dentro(c),.012); s.caja(a+u,b-u,d+q*.68,d+q,z,z+.07,dentro(esc(c,.75)),.006)
                elif f=='lata': s.caja(a,b,d,d+min(q,.13),z,z+.09,dentro(c),.014); s.caja(a,b,d+.04,d+.075,z+.09,z+.092,dentro((.85,.83,.75)),.002)
                elif f=='funda': s.prisma([(a,d),(b,d),(b-.012,d+q*.8),(a+.012,d+q*.8)],z,z+.09,dentro(c),.03); s.rect(a+.02,b-.02,d+q*.25,d+q*.5,z+.092,dentro(mez(c,(.9,.88,.8),.7)))
                else: s.caja(a,b,d,d+q,z,z+.09,dentro(c),.008)
                x+=w
            x+=r.uniform(0,.05)
def interior(s,tipo,x0,x1,y,y1,z,cal,pal=None):
    """lo que se ve dentro segun el negocio"""
    r=s.r; w=x1-x0; D=dentro
    if tipo=='estante': return estante(s,x0,x1,y,y1,z,cal,5,pal)
    a,b=D(esc(cal,.6))[0],D(esc(cal,1.12))[0]; s.rect(x0,x1,y,y1,z,D(cal),[a,a,b,b]); s.rect(x0,x1,y,y+1.05,z+.004,D(cal),[mez(a,(.35,.2,.15),.45)]*2+[mez(b,(.45,.28,.2),.4)]*2); s.caja(x0+w*.2,x0+w*.8,y1-.16,y1-.11,z,z+.05,D((1.,.98,.9)),.01)
    if tipo=='mesas':
        c=r.choice([(.75,.15,.12),(.15,.35,.6),(.85,.65,.15),(.2,.45,.3)]); s.caja(x0+w*.08,x0+w*.42,y+1.4,y+1.98,z,z+.03,D((.14,.17,.15)),.01); [s.rect(x0+w*.11,x0+w*r.uniform(.22,.38),y+1.86-f*.08,y+1.885-f*.08,z+.034,D((.85,.84,.76))) for f in range(6)]; u=x0+w*.62; s.marco(u,u+.5,y+1.45,y+1.85,.03,z,z+.03,D((.3,.18,.1)),.006,True); s.rect(u+.03,u+.47,y+1.48,y+1.82,z+.01,D((.40,.55,.62)),[(.3,.42,.25)]*2+[(.55,.72,.85)]*2)
        n=max(1,round(w/1.15)); d=w/n
        for k in range(n):
            m=x0+d*(k+.5); [s.caja(m+q-.17,m+q+.17,y+.42,y+.92,z+.05,z+.1,D(c),.03) for q in (-.42,.42)]; [s.caja(m+q-.15+e,m+q-.12+e,y+.02,y+.42,z+.05,z+.08,D(esc(c,.7)),.005) for q in (-.42,.42) for e in (0,.27)]
            s.caja(m-.36,m+.36,y+.70,y+.75,z+.12,z+.3,D((.85,.83,.77)),.01); s.prisma([(m-.33,y+.70),(m+.33,y+.70),(m+.30,y+.48),(m-.30,y+.48)],z+.12,z+.28,D(mez(c,(.9,.88,.82),.55)),.02); s.caja(m-.03,m+.03,y+.03,y+.5,z+.1,z+.14,D((.2,.2,.2)),.01); s.caja(m-.1,m-.05,y+.75,y+.92,z+.15,z+.2,D((.7,.12,.1)),.01); s.caja(m+.02,m+.12,y+.75,y+.83,z+.15,z+.2,D((.8,.8,.76)),.01)
    elif tipo=='pan':
        for j in range(5):
            yy=y+.16+j*.41; s.caja(x0+.02,x1-.02,yy,yy+.03,z,z+.16,D((.66,.52,.34)),.006); s.rect(x0+.02,x1-.02,yy+.03,yy+.2,z+.02,D((.36,.26,.16))); x=x0+.09; e=r.choice([.05,.065,.08])
            while x<x1-.09:
                c=esc(r.choice([(.78,.52,.26),(.70,.43,.20),(.85,.64,.36),(.62,.36,.17)]),r.uniform(.85,1.12)); s.prisma([(x+e*math.cos(math.pi*k/5),yy+.03+e*1.25*math.sin(math.pi*k/5)) for k in range(6)],z+.05,z+.13,D(c),.03); x+=e*2+.012
    elif tipo=='llantas':
        x=x0+.36; NEU=(.11,.11,.115)
        while x<x1-.25:
            n=r.choice([4,5,6,7])
            for k in range(n): o=r.uniform(-.02,.02); s.prisma([(x-.30+o,y+.05+k*.2),(x-.32+o,y+.10+k*.2),(x-.32+o,y+.17+k*.2),(x-.30+o,y+.22+k*.2),(x+.30+o,y+.22+k*.2),(x+.32+o,y+.17+k*.2),(x+.32+o,y+.10+k*.2),(x+.30+o,y+.05+k*.2)],z+.05,z+.3,D(esc(NEU,r.uniform(.9,1.5))),.03)
            if n<5: s.aro(x,y+1.72,.21,.14,z+.08,D(NEU),n=16); s.aro(x,y+1.72,.12,.03,z+.12,D((.45,.45,.46)),n=12)
            x+=.7
    elif tipo=='sillones':
        n=max(1,round(w/1.0)); d=w/n
        for k in range(n): m=x0+d*(k+.5); s.rect(m-.3,m+.3,y+1.0,y+1.85,z+.01,D((.6,.7,.75)),[(.38,.42,.46)]*2+[(.74,.80,.84)]*2); s.marco(m-.3,m+.3,y+1.0,y+1.85,.04,z,z+.04,D((.86,.80,.70)),.01); s.caja(m-.36,m+.36,y+.86,y+.92,z,z+.2,D((.80,.72,.66)),.01); [s.caja(m+q,m+q+.05,y+.92,y+.92+h,z+.05,z+.1,D(c),.008) for q,h,c in ((-.3,.16,(.8,.3,.4)),(-.2,.12,(.3,.5,.7)),(.18,.18,(.85,.8,.7)))]; c=(.13,.12,.13); s.caja(m-.22,m+.22,y+.55,y+1.1,z+.2,z+.3,D(c),.05); s.caja(m-.3,m+.3,y+.42,y+.6,z+.2,z+.4,D(esc(c,1.4)),.04); s.caja(m-.03,m+.03,y+.08,y+.45,z+.2,z+.25,D((.6,.6,.62)),.01); s.caja(m-.2,m+.2,y+.03,y+.09,z+.2,z+.3,D((.5,.5,.52)),.01)
    elif tipo=='compu':
        n=max(2,round(w/.72)); d=w/n; s.caja(x0,x1,y+.68,y+.73,z,z+.3,D((.66,.52,.36)),.01)
        for k in range(n): m=x0+d*(k+.5); s.caja(m-.21,m+.21,y+.92,y+1.22,z+.08,z+.14,D((.09,.09,.1)),.012); c=r.choice([(.25,.50,.80),(.30,.60,.45),(.55,.65,.80),(.18,.25,.40)]); s.rect(m-.185,m+.185,y+.95,y+1.195,z+.142,D(c),[esc(c,.7)]*2+[esc(c,1.2)]*2); s.caja(m-.03,m+.03,y+.73,y+.92,z+.08,z+.12,D((.12,.12,.12)),.005); s.caja(m-.17,m+.17,y+.735,y+.765,z+.2,z+.28,D((.2,.2,.21)),.006); s.caja(x0+d*k-.02,x0+d*k+.02,y,y+1.45,z,z+.32,D((.72,.60,.44)),.008); s.caja(m-.17,m+.17,y+.3,y+.66,z+.3,z+.36,D((.18,.2,.24)),.03)
    elif tipo=='ropa':
        s.barra((x0,y+1.78),(x1,y+1.78),.03,z+.1,D((.7,.7,.7))); x=x0+.05; pal=pal or [(.2,.2,.25),(.35,.3,.28),(.6,.58,.55)]
        while x<x1-.2: g=r.uniform(.13,.24); h=r.uniform(.75,1.15); c=esc(r.choice(pal),r.uniform(.8,1.3)); s.prisma([(x+g*.32,y+1.74),(x+g*.68,y+1.74),(x+g,y+1.66),(x+g*.96,y+1.74-h),(x+g*.04,y+1.74-h),(x,y+1.66)],z+.06,z+.14,D(c),.02); x+=g*.93
    elif tipo=='lavadoras':
        n=max(1,round(w/.7)); d=w/n
        for k in range(n):
            for q in (0,.88): m=x0+d*(k+.5); s.caja(m-.31,m+.31,y+.06+q,y+.9+q,z,z+.25,D((.84,.85,.86)),.02); s.prisma([(m+.2*math.cos(t*math.pi/8),y+.42+q+.2*math.sin(t*math.pi/8)) for t in range(16)],z+.2,z+.27,D((.16,.24,.32)),.05); s.aro(m,y+.42+q,.21,.04,z+.26,D((.62,.64,.66)),n=18); s.caja(m-.27,m+.05,y+.75+q,y+.84+q,z+.25,z+.26,D((.35,.45,.6)),.005); s.caja(m+.12,m+.2,y+.76+q,y+.83+q,z+.25,z+.28,D((.3,.3,.32)),.02)
    elif tipo=='zapatos':
        for j in range(6):
            yy=y+.12+j*.34; s.caja(x0,x1,yy,yy+.025,z,z+.15,D((.62,.50,.36)),.005); x=x0+.04
            while x<x1-.26: c=esc(r.choice(pal or [(.15,.12,.1),(.42,.25,.14),(.65,.6,.55),(.55,.12,.12)]),r.uniform(.8,1.25)); [s.prisma([(x+o,yy+.025),(x+o+.2,yy+.025),(x+o+.19,yy+.07),(x+o+.08,yy+.14),(x+o,yy+.14)],z+.03+o,z+.1+o,D(esc(c,1-o*3)),.012) for o in (0,.035)]; x+=.3
    elif tipo=='carne':
        for k in range(12): s.rect(x0,x1,y+1.05+k*.1,y+1.057+k*.1,z+.006,D((.6,.6,.58)))
        s.barra((x0,y+1.95),(x1,y+1.95),.03,z+.1,D((.7,.7,.72))); x=x0+.12
        while x<x1-.1: g=r.uniform(.08,.13); h=r.uniform(.3,.65); c=esc(r.choice([(.62,.17,.14),(.72,.33,.28),(.80,.62,.52)]),r.uniform(.85,1.1)); s.prisma([(x-g*.3,y+1.9),(x+g*.3,y+1.9),(x+g,y+1.9-h*.6),(x+g*.5,y+1.9-h),(x-g*.5,y+1.9-h),(x-g,y+1.9-h*.6)],z+.05,z+.18,D(c),.04); x+=g*2+.05
def lamas(s,x0,x1,y0,y1,z,c,paso=.085,met=.7):
    """persiana metalica enrollable: ondas horizontales, guias y zocalo con tirador"""
    n=max(1,round((y1-y0)/paso)); h=(y1-y0)/n; p=[]
    for k in range(n): p+=[(y0+k*h,z),(y0+(k+.18)*h,z+.026),(y0+(k+.62)*h,z+.032),(y0+(k+.9)*h,z+.004)]
    s.cfg['lamas'].append((x0,x1,y0,y1,n)); m=mat(c,0,.45,metal=met); s.perfil_h(x0,x1,p+[(y1,z)],m); s.caja(x0,x1,y0,y0+.09,z,z+.05,con(m,esc(c,.82)),.012); cx=(x0+x1)/2; s.caja(cx-.09,cx+.09,y0+.1,y0+.135,z+.02,z+.07,HIERRO,.01)
    for x in (x0-.03,x1-.03): s.caja(x,x+.06,y0,y1,z-.03,z+.07,con(m,esc(c,.7)),.01)
def rotulo(s,x0,x1,y,t,fondo,letra,est='lona',fte='ariblk.ttf',sub=None):
    y0,y1=y+2.52,y+3.10; cx=(x0+x1)/2; m=mat(letra,0,.5); alto=.24 if not sub else .19; cy=(y0+y1)/2+(.09 if sub else 0); w=x1-x0-.24
    if est=='lona': s.caja(x0,x1,y0,y1,.02,.07,mat(fondo,0,.55),.012); s.marco(x0,x1,y0,y1,.022,.05,.085,mat(esc(letra,.95),0,.5),.006,True); s.texto(t,cx,cy,alto,.072,m,fte,w,.003)
    elif est=='caja': s.caja(x0,x1,y0,y1,.02,.22,mat(fondo,0,.3),.02); s.marco(x0,x1,y0,y1,.035,.1,.235,ALUM,.01,True); s.texto(t,cx,cy,alto,.222,m,fte,w,.003)
    else: s.texto(t,cx,cy,alto*1.1,.03,m,fte,w,.025)
    if sub: s.texto(sub,cx,y0+.13,.085,{'lona':.072,'caja':.222}.get(est,.02),m,'arialbd.ttf',w,.003)
def local(s,i,y,est,rot=None,per=(.55,.58,.60),pal=None,graf=None,anun=None,marc=ALUM,toldo=None,cal=(.42,.36,.28)):
    est,_,tipo=est.partition('|'); tipo=tipo or 'estante'; r=s.r; x0,x1=i*V+.17,(i+1)*V-.17; y1=y+2.38; z=-.1; cx=(x0+x1)/2
    if est=='cerrado': lamas(s,x0+.02,x1-.02,y,y1,z,per)
    elif est=='dos':   # una mitad cerrada, otra con puerta
        lamas(s,x0+.02,cx-.05,y,y1,z,per); s.caja(cx-.06,cx+.06,y,y1,z-.05,.0,HORMIGON,.012); interior(s,tipo,cx+.06,x1,y+.02,y1,z-.6,cal,pal); lamas(s,cx+.09,x1-.02,y+2.02,y1,z,per); s.caja(cx+.06,x1,y,y+.95,z-.3,z-.06,mat((.60,.52,.42),0,.6),.02); s.rect(cx+.1,x1-.05,y+.12,y+.86,z-.055,mat((.75,.70,.60),0,.5))
    else:   # vitrina con zocalo, puerta de vidrio y persiana recogida
        b=y1-(.55 if est=='medio' else .12); lamas(s,x0+.02,x1-.02,b,y1,z,per); dv=x0+(x1-x0)*r.choice([.36,.64]); lado=dv>cx; pa,pb=(dv,x1) if lado else (x0,dv); va,vb=(x0,dv) if lado else (dv,x1)
        interior(s,tipo,x0,x1,y+.02,b,z-.6,cal,pal); zc=y+.48; s.cfg['vitrinas']+=[(va,vb,zc,b),(pa,pb,y+.3,b)]; s.caja(va,vb,y,zc,z-.1,z+.03,mat(r.choice([(.55,.52,.48),(.35,.36,.38),(.62,.45,.33)]),0,.4),.014)
        s.marco(va,vb,zc,b,.045,z-.03,z+.03,marc,.008,True); s.marco(pa,pb,y,b,.06,z-.03,z+.035,marc,.008,True); s.caja(pa,pb,y+.9,y+.96,z-.02,z+.03,marc,.008); s.caja(pa+.06,pb-.06,y+.05,y+.3,z-.02,z+.01,marc,.01)
        s.caja((va+vb)/2-.018,(va+vb)/2+.018,zc,b,z-.02,z+.02,marc,.006); q=pb-.12 if lado else pa+.1; s.caja(q-.012,q+.012,y+.8,y+1.25,z+.03,z+.07,BLANCO,.005)
        for sl in r.sample([0,1,2],r.choice([1,1,2])):   # afiches pegados al vidrio, cada uno en su tercio
            w,h=r.uniform(.2,.34),r.uniform(.25,.42); ter=(vb-va-.12)/3; w=min(w,ter-.03); a=va+.06+sl*ter+r.uniform(0,max(0,ter-.03-w)); c=r.uniform(zc+.08,b-.12-h); k=r.choice([(.85,.82,.72),(.80,.68,.15),(.72,.16,.14),(.16,.30,.55)]); s.rect(a,a+w,c,c+h,z+.012,mat(k,0,.7)); e=(.12,.12,.12) if sum(k)>1.5 else (.9,.9,.86)
            s.texto(r.choice(['OFERTA','HOY','NUEVO','2x1','RECARGAS','ABIERTO']),a+w/2,c+h*.72,.06,z+.014,mat(e,0,.7),'arialbd.ttf',w*.86,.001); [s.rect(a+.03,a+w*r.uniform(.6,.88),c+h*f,c+h*f+.018,z+.014,mat(mez(k,e,.55),0,.7)) for f in (.18,.32,.46)]
    if anun: s.rect(cx-.62,cx+.62,y+1.25,y+1.75,z+.045,mat((.88,.86,.78),0,.7)); s.texto(anun[0],cx,y+1.59,.13,z+.047,mat((.72,.10,.08),0,.7),'ariblk.ttf',1.1,.001); s.texto(anun[1],cx,y+1.38,.10,z+.047,mat((.1,.1,.12),0,.7),'arialbd.ttf',1.1,.001)
    if graf: s.cfg['grafitis'].append([x0+.1,x1-.1,y+.3,y+1.75,*graf])
    if rot: rotulo(s,x0-.05,x1+.05,y,*rot)
    if toldo:
        n=12; ta,tb=toldo
        for k in range(n):
            a,b=x0+(x1-x0)*k/n,x0+(x1-x0)*(k+1)/n; m=mat(ta if k%2 else tb,0,.8); s.cara([(a,y+2.14,.75),(b,y+2.14,.75),(b,y+2.5,.03),(a,y+2.5,.03)],m); s.cara([(a,y+2.03,.75),((a+b)/2,y+1.99,.75),(b,y+2.03,.75),(b,y+2.14,.75),(a,y+2.14,.75)],con(m,esc(m[0],.9)))
def base_locales(s,zoc):
    H=[(i*V+.17,(i+1)*V-.17,j*P,j*P+2.38) for j in range(4) for i in range(4)]
    for j in range(4):
        s.muro(0,14,j*P,(j+1)*P,[h for h in H if abs(h[2]-j*P)<.01],MURO,fondo=.14)
        for i in range(4): s.caja(i*V-.16,i*V+.16,j*P,j*P+.55,0,.03,zoc[j],.012)
        s.caja(-.02,14.02,j*P+2.40,j*P+2.48,0,.06,HORMIGON,.012); s.caja(-.02,14.02,j*P+3.13,j*P+3.18,0,.05,MURO_LISO,.012)
AM,RO,AZ,VE,BL,NE,NA,CR=(.90,.72,.13),(.70,.12,.10),(.10,.22,.48),(.10,.38,.22),(.90,.90,.87),(.09,.09,.10),(.85,.42,.10),(.88,.82,.66)
ZOC=[mat((.42,.40,.38),0,.6,piedra=.6),mat((.45,.25,.20),0,.5),mat((.30,.33,.36),0,.5),mat((.55,.50,.42),0,.6,piedra=.6)]
def capa_18():
    s=Fachada(118,filas=True,chorreo=.7,mancha=.8,zocalo=.9,oxido=.45,desconchado=.25,color=(.93,.86,.66)); base_locales(s,ZOC); pan=[(.72,.48,.24),(.80,.60,.34),(.62,.38,.18),(.85,.72,.50)]; far=[(.85,.86,.85),(.35,.60,.50),(.70,.80,.85),(.75,.35,.30)]
    y=0; local(s,0,y,'dos|mesas',('ALMUERZOS $3,00',AM,RO,'lona','ariblk.ttf','SOPA · SEGUNDO · JUGO'),(.20,.33,.50)); local(s,1,y,'abierto',('FARMACIA EL VALLE',BL,VE,'caja','arialbd.ttf','ATENCIÓN LAS 24 HORAS'),pal=far,cal=(.66,.68,.66)); local(s,2,y,'cerrado',None,(.50,.53,.55),graf=['KONDOR','ariblk.ttf',(.25,.62,.72),(.08,.08,.1),6]); local(s,3,y,'abierto|pan',('PANADERÍA LA QUITEÑITA',(.45,.20,.10),CR,'lona','georgiab.ttf','PAN CALIENTE A TODA HORA'),pal=pan,cal=(.56,.44,.28),toldo=((.70,.16,.12),(.88,.84,.74)))
    y=P; local(s,0,y,'abierto',('MICROMERCADO DOÑA ROSA',RO,BL,'caja','ariblk.ttf','VÍVERES · LÁCTEOS · FRUTAS'),(.62,.30,.20)); local(s,1,y,'medio|compu',('CABINAS E INTERNET',AZ,AM,'lona','ariblk.ttf','IMPRESIONES · RECARGAS'),cal=(.40,.46,.55)); local(s,2,y,'abierto|sillones',('PELUQUERÍA',(.78,.36,.52),BL,'lona','georgiaz.ttf'),pal=[(.85,.8,.8),(.3,.3,.32),(.75,.5,.6)],cal=(.62,.55,.55)); local(s,3,y,'cerrado',None,(.30,.42,.34),anun=('SE ARRIENDA','ESTE LOCAL'))
    y=2*P; local(s,0,y,'dos',('FERRETERÍA EL CÓNDOR',AM,NE,'lona','impact.ttf','PINTURAS · TUBERÍA · CEMENTO'),(.42,.44,.46),pal=[(.5,.5,.5),(.75,.55,.15),(.6,.2,.15),(.3,.3,.32)]); local(s,1,y,'cerrado',None,(.66,.64,.58),graf=['ZEKO','comicbd.ttf',(.78,.28,.45),(.95,.93,.9),-4]); local(s,2,y,'abierto',('ÓPTICA',BL,AZ,'caja','arialbd.ttf','EXAMEN VISUAL GRATIS'),pal=[(.25,.25,.28),(.8,.8,.8),(.5,.65,.75)],cal=(.68,.70,.72)); local(s,3,y,'medio',('COPIAS',NA,NE,'lona','ariblk.ttf','ANILLADOS · TESIS'),cal=(.55,.55,.52))
    y=3*P; local(s,0,y,'dos|mesas',('HORNADO Y MOTE',(.55,.13,.09),AM,'lona','ariblk.ttf','CON TORTILLAS Y AGRIO'),(.45,.20,.16),cal=(.50,.36,.22)); local(s,1,y,'abierto|zapatos',('ZAPATERÍA',CR,(.32,.18,.10),'caja','georgiab.ttf'),pal=[(.15,.12,.1),(.4,.24,.14),(.65,.6,.55)],marc=ALUM_BRONCE); local(s,2,y,'cerrado',('SE ARRIENDA',BL,RO,'lona','ariblk.ttf'),(.36,.38,.42),graf=['UIO 7','ariblk.ttf',(.92,.75,.2),(.1,.1,.12),3]); local(s,3,y,'abierto|mesas',('SALCHIPAPAS',RO,AM,'caja','ariblk.ttf','HAMBURGUESAS · COLAS'),cal=(.56,.40,.20),toldo=((.85,.65,.12),(.70,.12,.10)))
    return s
def capa_19():
    s=Fachada(119,filas=True,chorreo=.8,mancha=.9,zocalo=1.,oxido=.6,desconchado=.4,color=(.70,.82,.86)); base_locales(s,ZOC[::-1])
    y=0; local(s,0,y,'abierto|llantas',('VULCANIZADORA',AM,NE,'lona','impact.ttf','PARCHES · ENLLANTAJE'),(.35,.36,.38),pal=[(.12,.12,.12),(.2,.2,.2),(.5,.5,.5)],cal=(.30,.28,.26)); local(s,1,y,'abierto|lavadoras',('LAVANDERÍA',(.30,.60,.75),BL,'caja','arialbd.ttf','LAVADO EN SECO'),pal=[(.85,.86,.88),(.6,.7,.8),(.8,.6,.6)],cal=(.66,.70,.72)); local(s,2,y,'cerrado',None,(.58,.44,.30),graf=['MINGA','impact.ttf',(.30,.65,.35),(.95,.95,.9),5]); local(s,3,y,'medio|mesas',('CEVICHERÍA EL MANGLAR',AZ,BL,'lona','ariblk.ttf','ENCEBOLLADO · CEVICHES'),cal=(.40,.50,.55))
    y=P; local(s,0,y,'abierto',('LIBRERÍA Y PAPELERÍA',VE,BL,'lona','arialbd.ttf','ÚTILES ESCOLARES'),cal=(.50,.46,.38)); local(s,1,y,'dos|carne',('TERCENA DON PEPE',BL,RO,'caja','ariblk.ttf','CARNES FRESCAS'),(.70,.70,.67),pal=[(.60,.16,.14),(.75,.35,.30),(.82,.78,.72)],cal=(.66,.64,.62)); local(s,2,y,'cerrado',None,(.40,.45,.50),anun=('SE ARRIENDA','INFORMES EN EL 2.º PISO')); local(s,3,y,'abierto',('BAZAR ANITA',(.55,.22,.45),AM,'lona','comicbd.ttf','REGALOS · JUGUETES'))
    y=2*P; local(s,0,y,'medio|mesas',('HELADOS DE PAILA',(.85,.55,.60),(.42,.08,.18),'lona','trebucbi.ttf'),pal=[(.85,.5,.6),(.9,.85,.6),(.6,.3,.5),(.5,.7,.4)],cal=(.66,.58,.52),toldo=((.85,.50,.58),(.92,.90,.86))); local(s,1,y,'dos|ropa',('SASTRERÍA',(.18,.16,.15),CR,'caja','georgiab.ttf'),(.24,.20,.18),pal=[(.2,.2,.25),(.35,.3,.28),(.6,.58,.55)]); local(s,2,y,'abierto',('REPUESTOS',NE,AM,'lona','impact.ttf','FRENOS · ACEITES · FILTROS'),pal=[(.7,.15,.1),(.2,.3,.5),(.75,.6,.15)],marc=HIERRO); local(s,3,y,'cerrado',None,(.52,.24,.18),graf=['RAYO','ariblk.ttf',(.92,.90,.86),(.15,.2,.5),-5])
    y=3*P; local(s,0,y,'abierto|mesas',('JUGOS Y BATIDOS',(.42,.62,.18),BL,'lona','ariblk.ttf','DE FRUTA NATURAL'),pal=[(.85,.6,.15),(.75,.2,.15),(.4,.6,.2),(.85,.4,.15)],cal=(.60,.56,.40)); local(s,1,y,'cerrado',('CERRAJERÍA',CR,NE,'lona','ariblk.ttf','COPIA DE LLAVES'),(.62,.63,.62),graf=['SUR 3','ariblk.ttf',(.15,.15,.17),None,8]); local(s,2,y,'dos',('TIENDA LA ESQUINA',(.13,.32,.52),AM,'lona','ariblk.ttf','HAY HIELO Y GAS'),(.28,.40,.52)); local(s,3,y,'abierto|mesas',('COMIDAS TÍPICAS',(.60,.30,.12),CR,'caja','georgiab.ttf','LOCRO · SECO · FRITADA'),cal=(.52,.40,.26),marc=ALUM_BRONCE)
    return s

def capa_17():
    s=Fachada(117,filas=True,chorreo=.7,mancha=.9,zocalo=1.1,desconchado=.8,oxido=.3,color=(.98,.96,.90)); r=s.r
    PL=[[('porton',MAD_CAFE),('tienda','ZAPATERÍA'),('ventana',MAD_CAFE),('puerta',MAD_CAFE)],[('tienda','HORNADO Y MOTE'),('zaguan',0),('puerta',MAD_AZUL),('tienda','VELAS Y SANTOS')],[('ventana',MAD_VERDE),('porton',MAD_VERDE),('ventana',MAD_VERDE),('tienda','SOMBRERERÍA')],[('puerta',MAD_OSC),('tienda','HELADOS DE PAILA'),('porton',MAD_OSC),('tienda','ANTIGÜEDADES')]]
    for j in range(4):
        y=j*P; H=[]
        for i,(q,a) in enumerate(PL[j]):
            c=i*V+V/2; H.append({'porton':(c-1.1,c+1.1,y,y+2.8),'zaguan':(c-1.0,c+1.0,y,y+2.75),'tienda':(c-.68,c+.68,y,y+2.4),'puerta':(c-.55,c+.55,y+.12,y+2.4),'ventana':(c-.52,c+.52,y+.95,y+2.45)}[q])
        s.muro(0,14,y,y+P,H,MURO,fondo=.3)
        cor=[0]+[v for h in H for v in ((h[0]-.3,h[1]+.3) if h[2]<y+.5 else ())]+[14]
        for a,b in zip(cor[::2],cor[1::2]): s.sillares(a,b,y,y+.62,.31,0,.05,PIEDRA,.62)
        s.caja(-.02,14.02,y+3.1,y+3.19,0,.06,PIEDRA,.014)
        for i,(q,a) in enumerate(PL[j]):
            x0,x1,y0,y1=H[i]; c=(x0+x1)/2
            if q in ('porton','zaguan'):
                R=(x1-x0)/2; cy=y1-R; s.enjutas(c,cy,R,y1+.001,.001,MURO); s.dovelas(c,cy,R,R+.27,0,.075,PIEDRA,11); s.sillares(x0-.27,x0,y,cy-.12,.42,0,.075,PIEDRA); s.sillares(x1,x1+.27,y,cy-.12,.42,0,.075,PIEDRA); [s.caja(xx-.04,xx+.31,cy-.12,cy,0,.12,PIEDRA,.025) for xx in (x0-.27,x1)]
                if q=='porton':
                    z=-.26; s.rect(x0,x1,y,y1,z-.03,a)
                    for k in (0,1):
                        b0,b1=(x0+.02,c-.012) if k==0 else (c+.012,x1-.02); s.marco(b0,b1,y+.02,y1,.09,z-.02,z+.04,a,.014,True); n=5
                        for f in range(n): yy=y+.12+f*.53; s.caja(b0+.12,b1-.12,yy,yy+.45,z-.02,z+.045,con(a,esc(a[0],r.uniform(.92,1.12))),.05); [s.prisma([(px+.026*math.cos(t*math.pi/3),py+.026*math.sin(t*math.pi/3)) for t in range(6)],z,z+.075,HIERRO,.02) for px in (b0+.055,b1-.055) for py in (yy,yy+.225)]
                    s.marco(c+.2,c+.92,y+.06,y+1.75,.03,z,z+.06,con(a,esc(a[0],.7)),.012,True); [s.aro(xx,y+1.25,.07,.03,z+.07,con(HIERRO,(.45,.36,.18)),n=12) for xx in (c-.16,c+.3)]
                else:
                    z=-1.6; s.rect(x0-.2,x1+.2,y-.1,y1+.3,z,mat((.62,.60,.52),0,.85,enlucido=1),[(.42,.41,.36)]*2+[(.70,.68,.60)]*2); s.rect(c-.55,c+.55,y+.35,y+2.0,z+.01,dentro((.55,.60,.48)),[(.35,.42,.26)]*2+[(.80,.84,.80)]*2); s.dovelas(c,y+2.0,.55,.72,z,z+.06,PIEDRA,9); s.rect(x0,x1,y,y+.35,z+.02,PIEDRA_OSC)
                    s.torneado(c,z+.3,[(y+.35,.18),(y+.45,.18),(y+.5,.07),(y+.85,.06),(y+.95,.3),(y+1.02,.33),(y+1.05,.05),(y+1.2,.04)],PIEDRA); [s.mata(c+u,y+.75,z+.1,.2,.4,.1,60,(.8,.2,.2),.05) for u in (-.42,.45)]
                    s.reja(x0+.03,x1-.03,y+.04,y+1.9,-.35,HIERRO,.13,.026,(0,.5,1),'aros'); s.caja(c-.03,c+.03,y,y+2.65,-.36,-.3,HIERRO,.01); s.aro(c,y+1.95,.75,.03,-.35,HIERRO,0,180,12); s.aro(c,y+1.95,.42,.03,-.35,HIERRO,0,180,10); [s.barra((c+.15*math.cos(t),y+1.95+.15*math.sin(t)),(c+.9*math.cos(t),y+1.95+.72*math.sin(t)),.025,-.35,HIERRO) for t in [math.pi*k/8 for k in range(1,8)]]
                continue
            y0b=y0; s.sillares(x0-.17,x0,y0b,y1,.4,0,.055,PIEDRA); s.sillares(x1,x1+.17,y0b,y1,.4,0,.055,PIEDRA); s.caja(x0-.24,x1+.24,y1,y1+.2,0,.07,PIEDRA,.018)
            if q=='ventana':
                s.caja(x0-.25,x1+.25,y0-.13,y0,0,.12,PIEDRA,.02); s.ventana(x0+.02,x1-.02,y0,y1-.02,-.2,a,.055,2,3); s.reja(x0-.04,x1+.04,y0+.0,y1-.02,.12,HIERRO,.12,.026,(.02,.35,.68,.98),'aros')
            elif q=='puerta':
                s.caja(x0-.2,x1+.2,y,y+.13,0,.25,PIEDRA_OSC,.02); postigo(s,x0+.02,c,y0,y1-.42,-.22,a,4); postigo(s,c,x1-.02,y0,y1-.42,-.22,a,4); s.ventana(x0+.02,x1-.02,y1-.42,y1-.02,-.22,a,.05,3,tipo='nada'); s.aro(c-.08,y+1.2,.045,.022,-.16,con(HIERRO,(.55,.43,.2)),n=10)
                s.caja(x1+.32,x1+.62,y+1.75,y+1.95,0,.02,BLANCO,.008); s.texto(['OE4-22','N3-51','OE6-17','E1-08'][(i+j)%4],x1+.47,y+1.85,.07,.021,mat(AZ,0,.4),'arialbd.ttf',.25,.002)
            else:
                pal=dict(ZAP=[(.15,.12,.1),(.4,.24,.14),(.6,.5,.4)],VEL=[(.85,.8,.7),(.7,.2,.15),(.8,.65,.25)],SOM=[(.8,.75,.62),(.2,.17,.15),(.45,.32,.2)]).get(a[:3]); estante(s,x0+.02,x1-.02,y,y1-.02,-.75,(.50,.38,.24),5,pal); s.caja(x0+.02,x1-.02,y,y+.85,-.6,-.35,con(MAD_CAFE,(.40,.26,.16)),.02)
                [s.caja(p0,p1,y,y1-.02,-.3,-.05,MAD_CAFE,.02) for p0,p1 in ((x0+.02,x0+.09),(x1-.09,x1-.02))]
                [postigo(s,p0,p0+.42,y+.03,y1,.06,MAD_CAFE,4) for p0 in (x0-.17-.45,x1+.17+.03)]
                s.caja(c-1.0,c+1.0,y+2.68,y+3.0,.02,.075,MAD_OSC,.016); s.texto(a,c,y+2.84,.15,.077,mat((.86,.72,.38),0,.4),'georgiab.ttf',1.8,.01)
    return s

def capa_20():
    s=Fachada(120,filas=True,chorreo=.7,mancha=.9,zocalo=1.,desconchado=.5,oxido=.45,color=(.95,.83,.60)); r=s.r; ACE=lambda c: mat(c,0,.5,metal=.6)
    PL=[['garaje','puerta','muro','garaje'],['muro','jardin','garaje','puerta'],['puerta','garaje','jardin','muro'],['jardin','muro','puerta','garaje']]; COL=[(.30,.17,.11),(.15,.16,.17),(.62,.61,.57),(.16,.28,.22),(.42,.40,.38)]
    for j in range(4):
        y=j*P; H=[]
        for i,q in enumerate(PL[j]): c=i*V+V/2; H.append({'garaje':(c-1.4,c+1.4,y,y+2.45),'puerta':(c-.55,c+.55,y+.15,y+2.35),'muro':(i*V,(i+1)*V,y+2.25,y+P),'jardin':(c-.8,c+.8,y+1.15,y+2.4)}[q])
        s.muro(0,14,y,y+P,H,MURO,fondo=.18); lib=[(i*V+(.0 if q!='garaje' else 0),(i+1)*V,q) for i,q in enumerate(PL[j])]; ZC=ZOC[(j*3)%4]
        for a,b,q in lib:
            if q in('muro','jardin'): s.caja(a-.01,b+.01,y,y+.4,0,.025,ZC,.01)
            else: h=H[int(a/V+.01)]; s.caja(a-.01,h[0]-.02,y,y+.4,0,.025,ZC,.01); s.caja(h[1]+.02,b+.01,y,y+.4,0,.025,ZC,.01)
        for i,q in enumerate(PL[j]):
            x0,x1,y0,y1=H[i]; c=i*V+V/2; m=ACE(COL[(i*2+j*3)%5]); z=-.1
            if q!='muro': s.caja(i*V-.01,(i+1)*V+.01,y+3.0,y+3.1,0,.05,MURO_LISO,.014)
            if q=='garaje':
                t={(0,0):0,(3,0):1,(2,1):2,(1,2):1,(3,3):2}[(i,j)]; s.marco(x0,x1,y,y1,.05,z-.03,z+.06,m,.012,True); s.caja(x0-.12,x1+.12,y1+.02,y1+.14,0,.3,MURO_LISO if t else HORMIGON,.016)
                if t==0:   # hojas de plancha con tableros y calado arriba
                    s.rect(x0,x1,y,y1,z-.02,m)
                    for k in range(4):
                        a,b=x0+.05+k*.675,x0+.05+(k+1)*.675; [s.caja(a+.06,b-.06,yy,yy+hh,z-.02,z+.035,con(m,esc(m[0],1.08)),.035) for yy,hh in ((y+.12,.62),(y+.82,.62))]; s.rect(a+.06,b-.06,y+1.54,y+2.3,z-.015,OSCURO); s.reja(a+.06,b-.06,y+1.54,y+2.3,z,m,.1,.024,(0,.5,1),'rombo'); s.caja(b-.012,b+.012,y,y1,z-.02,z+.045,con(m,esc(m[0],.6)),.006)
                elif t==1: lamas(s,x0+.06,x1-.06,y+.02,y1-.05,z-.02,m[0],.11,.6)
                else:      # tubo vertical: se intuye el patio
                    s.rect(x0-.3,x1+.3,y-.05,y+2.6,-1.9,mat((.45,.44,.40),0,.85,enlucido=1),[(.20,.20,.19)]*2+[(.42,.41,.38)]*2); s.rect(x0,x1,y,y+.85,z-.02,m); [s.caja(x0+.08+k*.9,x0+.9+k*.9,y+.12,y+.75,z-.02,z+.02,con(m,esc(m[0],1.1)),.03) for k in range(3)]; s.reja(x0+.05,x1-.05,y+.85,y1-.05,z,m,.1,.035,(0,.5,1)); s.caja(c-.03,c+.03,y,y1,z,z+.06,m,.01)
            elif q=='puerta':
                s.caja(x0-.25,x1+.25,y,y+.15,0,.28,HORMIGON,.02); s.marco(x0,x1,y0,y1,.05,z-.03,z+.05,m,.012,True); s.rect(x0,x1,y0,y0+.9,z,m); s.vidrio(x0+.05,x1-.05,y0+.9,y1-.05,z-.01,'visillo',(.72,.74,.70)); [s.caja(a,a+.42,y0+.12,y0+.8,z,z+.035,con(m,esc(m[0],1.1)),.04) for a in (x0+.08,c+.05)]
                s.reja(x0+.06,x1-.06,y0+.9,y1-.06,z+.02,m,.11,.024,(0,.33,.66,1),'aros'); s.aro(c,y0+1.45,.2,.024,z+.04,m,n=14); s.caja(c-.02,c+.02,y0,y1,z+.0,z+.05,m,.008); s.caja(x0-.35,x1+.35,y1+.08,y1+.2,0,.55,TERRACOTA,.02)
                s.caja(x1+.2,x1+.36,y+1.35,y+1.6,0,.04,ALUM,.012); s.caja(x1+.15,x1+.62,y+1.75,y+1.95,0,.02,BLANCO,.008); s.texto(['N24-115','E7-42','N31-08','OE3-67'][(i+j)%4],x1+.385,y+1.85,.075,.021,mat(NE,0,.4),'arialbd.ttf',.4,.002)
                s.ventana(x0-1.02,x0-.42,y+1.2,y+2.2,.0,ALUM,.04,1,2,fondo=.04); s.reja(x0-1.06,x0-.38,y+1.16,y+2.24,.09,m,.13,.024,(0,.5,1))
            elif q=='jardin':
                s.ventana(x0+.01,x1-.01,y0,y1,z,ALUM,.045,3,parte=(.72,),fondo=.035); s.reja(x0-.03,x1+.03,y0-.02,y1+.03,.07,HIERRO,.13,.024,(0,.5,1),'rombo'); s.sillares(c-1.55,c+1.55,y,y+.45,.15,0,.35,con(LADRILLO,(.60,.34,.25)) if (i+j)%2 else PIEDRA,.3); s.mata(c,y+.62,.15,1.5,.3,.2,420,r.choice([(.85,.25,.45),(.9,.6,.2),(.85,.85,.8)]),.055); s.mata(c-1.1,y+1.1,.1,.35,.6,.15,150,(.72,.2,.5),.055)
            else:   # cerramiento: atras se ve la casa; encima vidrios rotos o cerco electrico
                s.muro(x0,x1,y+2.0,y+P,[(c-.7,c+.7,y+2.5,y+3.6)],MURO,z=-1.3,fondo=.1); s.rect(c-.7,c+.7,y+2.0,y+P,-1.38,VIDRIO,[(.12,.14,.15)]*2+[(.32,.38,.42)]*2); s.caja(c-.02,c+.02,y+2.5,y+P,-1.38,-1.34,ALUM,.006); s.caja(x0-.01,x1+.01,y+2.18,y+2.3,-.2,.05,HORMIGON,.02)
                if (i+j)%2==0:
                    x=x0+.03
                    while x<x1-.05: w=r.uniform(.03,.08); h=r.uniform(.08,.2); c1=r.choice([(.25,.42,.30),(.40,.28,.12),(.62,.70,.68)]); s.cara([(x,y+2.3,-.08),(x+w,y+2.3,-.08),(x+w*r.uniform(.3,1),y+2.3+h*r.uniform(.6,1),-.06),(x+w*r.uniform(-.1,.4),y+2.3+h,-.06)],mat(c1,0,.15)); x+=w+r.uniform(.0,.05)
                else:
                    for k in range(3): a=x0+.3+k*1.45; s.barra((a,y+2.28),(a,y+3.08),.04,-.1,ALUM); [s.caja(a-.035,a+.035,y+2.42+f*.14,y+2.47+f*.14,-.09,-.05,mat(AM,0,.5),.01) for f in range(5)]
                    [s.barra((x0-.01,y+2.445+f*.14),(x1+.01,y+2.445+f*.14),.013,-.06,mat((.75,.75,.74),0,.4)) for f in range(5)]; s.caja(c-.25,c+.25,y+2.52,y+2.72,-.05,-.035,mat(AM,0,.5),.006); s.texto('CERCO ELÉCTRICO',c,y+2.62,.055,-.034,mat(NE,0,.5),'arialbd.ttf',.44,.001)
                if (i,j) in {(2,0),(3,2)}: s.mata(c+.6,y+1.95,.02,1.0,.42,.15,420,(.80,.22,.52),.055)     # buganvilla que cuelga
                else: s.cfg['grafitis'].append([c-1.3,c+.9,y+.6,y+1.7,*([('YAKU'),'comicbd.ttf',(.55,.14,.16)] if j==1 else ['Niko 9','Inkfree.ttf',(.15,.18,.30)]),None,5])
                for a in (i*V+.02,): s.caja(a-.1,a+.1,y,y+2.3,0,.06,MURO_LISO,.014)
    return s

def capa_21():
    s=Fachada(121,filas=True,chorreo=.25,mancha=.25,zocalo=.5,reflejo=.45,dist_ao=.6,color=(.90,.89,.86)); r=s.r; GR=mat((.27,.27,.28),0,.25,piedra=.35); GC=mat((.62,.59,.54),0,.3,piedra=.35)
    ROT=[[('EDIFICIO LOS ARUPOS',1,2),('CAJERO AUTOMÁTICO',3,1)],[('AGENCIA BANCARIA',0,3),('NOTARÍA',3,1)],[('TORRE QUINDE',1,2)],[('CLÍNICA DENTAL',0,1),('CAFETERÍA',1,1),('CENTRO DE NEGOCIOS',2,2)]]
    PL=[['piedra','puerta','vidrio','cajero'],['vidrio','puerta','vidrio','piedra'],['vidrio','puerta','giratoria','vidrio'],['vidrio','vidrio','puerta','vidrio']]; MM=[ALUM,ALUM_OSC,ALUM_BRONCE,ALUM]; FAJ=[GR,mat((.10,.20,.40),0,.3),GC,GR]
    for j in range(4):
        y=j*P; m=MM[j]; g=GC if j%2==0 else GR; yt=y+2.62; s.caja(-.02,14.02,yt,y+3.14,-.1,.22,FAJ[j],.016); s.rect(0,14,y+3.12,y+P,.0,MURO_LISO); s.caja(-.02,14.02,y,y+.08,-.2,.03,GR,.01)
        cal=[(.74,.66,.52),(.68,.71,.72),(.66,.56,.42),(.74,.72,.66)][j]; zi=-.75; s.rect(-.1,14.1,y,yt+.05,zi,dentro(cal),[esc(cal,.42)]*2+[esc(cal,1.0)]*2); s.rect(-.1,14.1,y,y+.42,zi+.01,dentro(cal),[esc(cal,.25)]*2+[esc(cal,.42)]*2)
        for k in range(16): x=k*.875+.2; s.rect(x,x+.45,yt-.16-.05*(k%2),yt-.11-.05*(k%2),zi+.02,dentro((1.,.96,.84)))
        for i,q in enumerate(PL[j]):
            a,b=i*V,(i+1)*V; c=a+V/2
            if q in ('piedra','cajero'):
                for f in range(3): [s.caja(a+k*.875+.004,a+(k+1)*.875-.004,y+.08+f*.846,y+.08+(f+1)*.846-.006,-.1,.05,con(g,esc(g[0],r.uniform(.9,1.1))),.008) for k in range(4)]
                if q=='cajero':
                    s.caja(c-.55,c+.55,y+.35,y+2.2,0,.12,mat((.12,.30,.52),0,.3),.03); s.caja(c-.36,c+.36,y+.75,y+1.85,.05,.16,ALUM,.02); s.rect(c-.24,c+.24,y+1.35,y+1.72,.165,dentro((.35,.62,.80))); [s.caja(c-.12+u*.085,c-.05+u*.085,y+1.06+w*.06,y+1.105+w*.06,.15,.175,BLANCO,.006) for u in range(3) for w in range(4)]; s.caja(c-.2,c+.2,y+.85,y+.92,.15,.17,OSCURO,.006); s.texto('24 HORAS',c,y+2.03,.11,.125,mat(BL,0,.4),'arialbd.ttf',.9,.003)
                else: s.caja(c-.4,c+.4,y+1.2,y+1.75,.05,.08,mat((.55,.44,.22),0,.3),.02); [s.rect(c-.3,c+.3*r.uniform(.4,1),y+1.62-f*.09,y+1.65-f*.09,.082,mat((.25,.18,.08),0,.4)) for f in range(4)]
                continue
            # interior: mostrador, cuadros, plantas, sillas
            if r.random()<.6: u=r.uniform(a+.3,b-1.7); s.caja(u,u+1.4,y+.2,y+1.1,zi+.02,zi+.2,dentro((.38,.25,.15)),.02); s.caja(u-.05,u+1.45,y+1.1,y+1.16,zi+.02,zi+.24,dentro((.75,.72,.66)),.01)
            else: u=r.uniform(a+.4,b-1.3); s.rect(u,u+.9,y+1.25,y+1.95,zi+.02,dentro(r.choice([(.55,.25,.18),(.22,.36,.45),(.65,.52,.25)]))); s.marco(u,u+.9,y+1.25,y+1.95,.04,zi+.02,zi+.05,dentro((.2,.17,.14)),.01,True)
            u=r.choice([a+.35,b-.4]); n0=len(s.m); s.mata(u,y+1.0,zi+.1,.24,.5,.1,70,None,.07); s.m[n0:]=[dentro((.17,.30,.13)) for _ in s.m[n0:]]; s.caja(u-.16,u+.16,y+.15,y+.55,zi+.05,zi+.2,dentro((.70,.68,.64)),.02)
            z=.0
            if q=='puerta':
                for x in (a+.02,c-.9,c,c+.9,b-.02): s.caja(x-.03,x+.03,y+.08,yt,z-.05,z+.05,m,.01)
                s.caja(a,b,y+2.18,y+2.24,z-.04,z+.045,m,.01); [s.caja(c+k*.09-.014,c+k*.09+.014,y+.85,y+1.5,z+.05,z+.1,BLANCO,.008) for k in (-1,1)]; [s.caja(x,x+.84,y+.08,y+.2,z-.03,z+.04,m,.01) for x in (c-.87,c+.03)]; [s.rect(x,x+.6,y+1.12,y+1.15,z+.01,dentro((.86,.88,.88))) for x in (c-.75,c+.15)]
                s.caja(c-1.15,c+1.15,yt-.02,yt+.06,.0,.9,ALUM_OSC,.02)
            elif q=='giratoria':
                s.perfil_v(y+2.2,yt,[(c-1.05*math.cos(math.pi*k/14),.75*math.sin(math.pi*k/14)) for k in range(15)],m); [s.caja(c+k-.025,c+k+.025,y+.08,y+2.2,.0,.4 if abs(k)<1 else .08,m,.01) for k in (-1.05,-.62,0,.62,1.05)]; s.tubo_v(c,y+.08,y+2.2,.04,.5,BLANCO); s.caja(c-1.05,c+1.05,y+.08,y+.16,0,.42,m,.01)
            else:
                for x in (a,a+V/2,b): s.caja(x-.025,x+.025,y+.08,yt,z-.05,z+.04,m,.01)
                if (i+j)%2: [s.rect(a+.06,b-.06,y+1.0+f*.07,y+1.03+f*.07,z+.01,dentro((.80,.83,.83))) for f in range(4)]
            s.caja(a,b,yt-.05,yt,z-.05,z+.05,m,.01)
        for t,i,n in ROT[j]: s.texto(t,(i+n/2)*V,yt+.27,.23,.225,mat((.92,.91,.86),0,.3) if j!=2 else mat((.20,.16,.10),0,.3),['arialbd.ttf','trebucbd.ttf','georgiab.ttf','arialbd.ttf'][j],n*V-.5,.03)
    return s

# ---------- cubiertas (6 x 6 m) ----------
def capa_22():
    """teja de barro: cobijas y canales; la pendiente baja hacia el borde inferior de la imagen. Colores claros y apagados: el juego los multiplica por un tinte terroso"""
    s=Fachada(122,w=6.,h=6.,dist_ao=.22,ao=1.35,color=(.894,.804,.745)); r=s.r; TJ=[(.72,.56,.49),(.67,.52,.46),(.77,.61,.53),(.62,.49,.445),(.70,.565,.50),(.57,.465,.43)]; nc,nf=24,16; w,h=6/nc,6/nf; n=16
    for c in range(nc):
        for f in range(nf):
            for tipo in (0,1):
                x=(c+.5*tipo)*w+r.uniform(-.006,.006); y=f*h+(h*.5 if tipo else 0)+r.uniform(-.012,.012); g=r.uniform(-.012,.012); m=mat(esc(r.choice(TJ),r.uniform(.84,1.10)),0,.86,piedra=.5); L=h*1.18; r0,r1=(.088,.070) if tipo else (.092,.080)
                def an(yy,R,z,dx): return [(x+dx-R*math.cos(math.pi*k/n),yy,z+(R*math.sin(math.pi*k/n) if tipo else -R*.75*math.sin(math.pi*k/n))) for k in range(n+1)]
                z0,z1=(.085,.045) if tipo else (.075,.045); A,B=an(y,r0,z0,0),an(y+L,r1,z1,g); os_=con(m,esc(m[0],.62))
                for k in range(n): s.cara([A[k],A[k+1],B[k+1],B[k]],m)
                if tipo: [s.cara([(A[k][0],A[k][1]-.012,A[k][2]-.004),(A[k+1][0],A[k+1][1]-.012,A[k+1][2]-.004),A[k+1],A[k]],os_) for k in range(n)]
    s.rect(-.1,6.1,-.1,6.1,-.06,mat((.24,.20,.18),0,.95)); return s
def capa_23():
    """losa de azotea: solo el plano; juntas, charcos secos y remiendos los pinta la segunda fase"""
    s=Fachada(123,w=6.,h=6.,color=(.59,.57,.55)); s.rect(0,6,0,6,0,mat((.60,.592,.572),0,.84,membrana=1)); return s
def capa_24():
    """zinc ondulado: dos hiladas de planchas solapadas con sus tornillos, que son los que se oxidan"""
    s=Fachada(124,w=6.,h=6.,dist_ao=.15,oxido=.80,color=(.75,.75,.74)); r=s.r; np_=80; q=6/np_; nl=7; nt=16; tn=[[r.uniform(.90,1.07) for _ in range(nl)] for _ in range(2)]; to=s.cfg['tornillos']=[]; so=s.cfg['solapes']=[]
    for f in range(2):
        for k in range(np_):
            c=int(k*nl/np_); m=mat(esc((.66,.675,.68),tn[f][c]),0,.40,metal=1); u=[(k*q+q*t/nt, .009*math.sin(2*math.pi*t/nt)+(.004 if c%2 else 0)) for t in range(nt+1)]
            if f==0 and c!=int((k-1)%np_*nl/np_): so.append(k*q)
            for a,b in zip(u,u[1:]): s.cara([(a[0],f*3-.09,a[1]+.022),(b[0],f*3-.09,b[1]+.022),(b[0],f*3+3.02,b[1]),(a[0],f*3+3.02,a[1])],m)
            s.rect(k*q,k*q+q,f*3-.10,f*3-.09,.012,con(m,(.30,.27,.25)))
            if k%6==2:
                for yy in (.03,1.5): px,py=k*q+q*.25,f*3+yy; to.append((px,py)); s.prisma([(px+.018*math.cos(t*math.pi/4),py+.018*math.sin(t*math.pi/4)) for t in range(8)],.01,.045,con(m,(.42,.36,.32)),.008)
    return s
def capa_25():
    s=Fachada(125,w=6.,h=6.,piedras=17000,color=(1,1,1)); s.rect(0,6,0,6,0,mat((.60,.595,.575),0,.92,grava=1)); return s

if __name__=='__main__':
    for nn in sys.argv[sys.argv.index('--')+1:]: escena(); hacer(globals()['capa_'+nn](), nn)
