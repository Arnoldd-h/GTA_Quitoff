"""El resto de La Ronda: de la av. Maldonado a la calle Guayaquil y de la casa del Peguche a la calle Venezuela.
Misma convencion que ronda_casas.py. Las fotos de 2015 son en blanco y negro: ahi el color es el de las fotos de 2013 si la casa sale en ellas y, si no, estimado."""
from ronda_casas import *
M="#5b3322"; M2="#4a2a1e"; ROJ="#7a3b29"; HUE="#4a3828"; GR="#878a8d"; BL="#e9e4dc"; CR="#e2d7bb"
class Casa2(Casa):
    def puertas(s,alto):
        """huecos que cortan una banda baja de ese alto: [(x, ancho)]"""
        r=[]
        for h in s.hue:
            a,b,z=min(p[0] for p in h),max(p[0] for p in h),min(p[1] for p in h); x=(a+b)/2
            if z<s.g(x)+alto-.02: r.append((x,b-a+.02))
        return r
    def cierra(s,H,C,zoc=None,mat="cal_t",vuelo=.85,pend=.42,tabla="#7a5238",par="#463024",cor=True,lados=True,bajantes=(),paso=.56,colados="#d9d3c6",puertas=None,**k):
        """zoc: (material, alto, color, saliente[, nivel fijo])"""
        s.muro(H,mat,C)
        if zoc: m,a,c_,sal=zoc[:4]; s.zocalo(0,s.W,a,sal,m,c_,puertas if puertas is not None else s.puertas(a if len(zoc)<5 else zoc[4]),nivel=zoc[4] if len(zoc)>4 else None)
        if cor: s.liston(0,s.W,H-.24,.10,.05,cor if isinstance(cor,str) else BL)
        s.alero(H,vuelo,pend,tabla,par,paso=paso,**k); s.aguas(H,pend,lados=lados,col=colados)
        for x in bajantes: s.tornapunta(x,H,pend,vuelo,.9,tubo=C,hasta=s.g(x)+1.3)
        return s
    def local(s,p):
        """del mundo (x,z) al marco de la fachada"""
        b=bl(*p); v=Matrix.Rotation(-radians(s.giro),3,"Z")@Vector((b[0]-s.a[0],b[1]-s.a[1],0)); return (v.x,v.y)
    def cuerpo(s,x0,x1,y0,y1,H,C,vuelo=.6,pend=.40,abajo=0.,tabla="#6a4a34"):
        """Volumen retirado de la calle, con su tejado a dos aguas (estimado)"""
        yc=(y1-y0)/2
        with s.en(0,y0,0): s.pared([(x0,abajo),(x1,abajo),(x1,H),(x0,H)],s.hu2,0,"cal_t",C,lm=False); s.cubierta([(x0,0),(x1,0)],H,vuelo,pend,yc,2*yc,tabla=tabla); s.hastial(x0,2*yc,yc,H,pend,abajo,-1,"cal_t",C); s.hastial(x1,2*yc,yc,H,pend,abajo,1,"cal_t",C)
        s.hu2=[]
    hu2=[]

# ---------------------------------------------------------------- tramo 1: de la Maldonado al Hostal Los Shyris
def caverna():
    """Fotos 161, 162"""
    s=Casa2("caverna",5.3); H=5.55
    with s.frente():
        s.ventana(2.35,s.g(2.35)+.95,1.5,1.35,"ventana_dos",M,reja=True)
        for x in (5.3,8.25,11.3): s.puerta(x,1.15,2.28,"puerta_dos",M,jamba=BL)
        for x in (2.35,5.3,8.25,11.3): s.balcon(x,2.85,tp=M,lintel=HUE,h=2.0,mac=1)
        s.letras(6.8,2.35,"Café",.20); s.pon("farol_pared",9.8,2.75,0); s.lamina(.35,.99,1.95,2.35,-.01,"ronda"); s.lamina(.30,1.10,2.45,2.65,-.01,"morales"); s.cierra(H,BL,("cal_t",1.02,GR,.012),vuelo=.75,paso=.62,canal=None)
    return s
def fonda():
    """Fotos 160, 162"""
    s=Casa2("fonda",3.1); H=5.75
    with s.frente():
        s.puerta(1.55,1.1,2.3,"puerta_dos",M2); s.puerta(4.55,1.25,2.3,"puerta_tres",M2)
        for x in (1.55,4.55): s.balcon(x,2.95,tp=M2,lintel=HUE,h=2.05,mac=2)
        s.letras(3.05,2.25,"Restaurante",.15); s.cierra(H,CR,("cal_t",1.0,GR,.012),vuelo=.8)
    return s
def viejocafe():
    """Fotos 160, 162"""
    s=Casa2("viejocafe",7.1); H=6.25
    with s.frente():
        s.ventana(12.3,s.g(12.3)+.75,1.55,1.55,"ventana_dos",M2,jamba=BL); s.puerta(9.1,1.1,2.35,"puerta_dos",M2); s.puerta(5.6,1.05,2.35,"puerta_angosta",M2); s.puerta(2.0,1.15,2.35,"puerta_dos",M2)
        s.balcon(12.3,3.2,"balcon_azul",BL,mac=2,pza="puertaventana",w=1.4,h=2.35,tp=M2); s.balcon(9.1,3.2,"balcon_ronda",HUE,mac=1,tp=M2,h=2.2,w=1.05)
        s.ventana(5.6,3.75,1.05,1.45,"ventana_chica",M2,lintel=HUE,pots=1); s.balcon(2.0,3.2,tp=M2,lintel=HUE,h=2.15,mac=2); s.bandera(7.3,2.3); s.bandera(3.8,2.3,"bandera_ecuador"); s.cierra(H,BL,("cal_t",1.0,GR,.012),bajantes=(7.35,))
    return s
def morocho():
    """Falso sillar y zocalo de laja. Foto 158"""
    s=Casa2("morocho",7.1); H=5.75; L="#e7e0d0"
    with s.frente():
        for x,w,n in ((2.45,1.1,"puerta_dos"),(4.35,1.05,"puerta_dos"),(7.1,1.1,"puerta_dos"),(10.65,1.6,"puerta_tres")): s.puerta(x,w,2.32,n,M2,lintel=HUE,grada=.10,jamba=L)
        for x in (2.3,4.4,7.1,10.7): s.ventana(x,3.85,1.12,1.25,"ventana_chica",M2,lintel=HUE,repisa=BL,pots=2,jamba=L)
        s.almohadillado(0,s.W,1.42,H-.35,.44,1.15,"#c9c1b0"); s.letras(12.9,2.15,"Empanadas",.17); s.bandera(5.9,2.35); s.bandera(8.6,2.35); s.cierra(H,L,("laja_t",1.40,"#ffffff",.06),bajantes=(8.95,3.35))
    return s
def torera():
    """Dos cuerpos: tres balcones y portada de piedra; a la derecha, uno mas alto con porton. Fotos 155, 156"""
    s=Casa2("torera",4.6); H=6.3; XC=9.2
    with s.frente():
        s.puerta(1.6,1.05,2.2,"puerta_dos",M,lintel=HUE); s.puerta(4.6,1.72,2.3,"puerta_tres",M,piedra="#8a8177",pr=.34); s.puerta(7.7,1.45,2.2,"puerta_tres",M,lintel=HUE)
        for x in (1.6,4.6,7.7): s.balcon(x,3.25,tp=M,lintel=HUE,h=2.0,mac=0,col=())
        s.ventana(10.15,s.g(10.15)+1.15,.92,1.05,"ventana_chica",M2,lintel=HUE,reja=True); s.puerta(11.75,1.55,2.35,"puerta_tres",M,lintel=HUE); s.balcon(11.75,3.35,tp=M,lintel=HUE,h=2.25,mac=2)
        s.letras(3.05,2.15,"Bar",.17); s.letras(6.2,2.1,"Artesanía",.13); s.bandera(3.45,2.5); s.bandera(5.75,2.5); s.muro(H,"cal_t",BL,0,XC); s.muro(H+.6,"cal_t",BL,XC,s.W)
        q=s.puertas(1.); s.zocalo(0,XC,.95,.012,"cal_t",GR,q); s.zocalo(XC,s.W,1.05,.05,"sillar_t","#a39b92",q); s.liston(0,XC,H-.24,.10,.05); s.liston(XC,s.W,H+.36,.10,.05)
        s.alero(H,.85,.42,x1=XC); s.alero(H+.6,.85,.42,x0=XC); s.aguas(H,.42,x1=XC); s.aguas(H+.6,.42,x0=XC); s.cara([(XC,-.0,H-.4),(XC,-.0,H+.6),(XC,4.,H+.8),(XC,4.,H-.4)],"cal_t",BL)
        s.tornapunta(5.9,H,.42,.85,.9,tubo=BL,hasta=1.6)
    return s
def comidas():
    """Tres pisos lisos; las puertas, con tejadillo. Foto 159 (la mitad de arriba sigue el mismo ritmo, estimado); color, foto 76"""
    s=Casa2("comidas",20.); H=9.4; C="#e3d6b6"; X=[2.2+2.85*i for i in range(11)]+[s.W-1.9]
    with s.frente():
        for i,x in enumerate(X):
            if i in (0,2,3,5,6,8,10): z=s.puerta(x,1.0,2.15,"puerta_dos" if i%2 else "puerta_angosta",M2,jamba=C); s.caja(x-.72,x+.72,-.55,0,z+2.38,z+2.45,"cal_t",BL) if i%3 else s.bandera(x+.75,2.4)
            for z in (4.35,7.25): s.ventana(x,z,.98,1.25,"ventana_chica",M2,jamba=C)
        s.letras(7.0,2.0,"Comidas típicas",.18); s.cierra(H,C,("cal_t",3.2,"#a7a9a6",.012),bajantes=(9.2,20.6,31.2),tabla="#5a463a",par="#33261f"); s.zocalo(0,s.W,.7,.02,"cal_t","#8b8f92",s.puertas(.7))
    return s
def morada():
    """Morada en 2013 (foto 76) y blanca en 2015 (157). Tres pisos con antepechos"""
    s=Casa2("morada",6.4); H=10.0; C="#b3a6ba"
    with s.frente():
        s.puerta(2.55,1.4,2.35,"puerta_tres",M2); s.puerta(6.35,1.45,2.35,"puerta_tres",M2); s.puerta(10.2,1.2,2.35,"puerta_dos",M2)
        for x in (2.55,6.35,10.2): s.ventana(x,4.55,1.35,1.55,"ventana_dos",M,marco=(.16,BL),ante=BL); s.ventana(x,8.0,1.2,1.35,"ventana_dos",M,marco=(.16,BL)); s.caja(x-.85,x+.85,-.05,0,7.05,7.60,"cal_t",BL,"a")
        s.cornisa(0,s.W,3.05,.32,.14); s.cornisa(0,s.W,6.65,.22,.10); s.bandera(8.3,2.6); s.pon("farol_pared",8.3,3.6,0); s.cierra(H,C,("cal_t",.95,"#8a8690",.012),bajantes=(8.45,),tabla="#5a463a")
    return s

# ---------------------------------------------------------------- tramo 2
def curva():
    """Crema, almohadillada, con tableros entre ventanas altas. Fotos 68, 152, 157"""
    s=Casa2("curva",5.); H=8.7; C="#e6dcb4"
    with s.frente():
        s.puerta(7.7,1.05,2.35,"puerta_angosta",M2,num="44",jamba=C)
        for x in (1.75,5.0): s.ventana(x,2.35,1.05,1.3,"ventana_chica",M,jamba=C)
        s.ventana(9.75,2.35,.95,1.2,"ventana_chica",M,jamba=C)
        for x in (1.75,5.0,7.7,9.8): s.ventana(x,5.55,.95,2.05,"puertaventana_angosta",M,jamba=C); s.pon("baranda_ras",x,5.55,.05,0,(.60,1,.85)); s.caja(x-.55,x+.55,-.02,0,8.02,8.30,"cal_t","#3a3532","a")
        for x in (3.4,6.35,8.75): s.aro(l_rect(x,5.65,1.25 if x<6 else .8,1.9),.09,.035,"cal_t",BL)
        s.almohadillado(0,s.W,.95,4.55,.62,1.9,BL); s.cornisa(0,s.W,4.62,.42,.14); s.liston(0,s.W,1.0,.10,.05); s.cierra(H,C,("cal_t",.85,"#8f8c84",.03),bajantes=(6.4,),tabla="#4a3a30",par="#2c211b",vuelo=1.0)
    return s
def interamericano():
    """Blanca con molduras verde menta, Oe1-84. Fotos 68, 152"""
    s=Casa2("interamericano",11.6); H=9.1; C="#e8e6df"; V="#8dc2ac"
    with s.frente():
        s.puerta(13.55,1.15,2.45,"puerta_tres",M2,jamba=C); s.puerta(9.9,1.35,2.45,"tienda",M2,jamba=C); s.puerta(6.2,1.2,2.45,"puerta_dos",M2,jamba=C); s.puerta(2.4,1.35,2.45,"tienda",M2,jamba=C)
        for x in (2.4,9.9): s.balcon(x,3.45,"balcon_ronda",V,mac=1,col=(1,),pza="puertaventana",w=1.25,h=2.35,tp=M2,marco=(.16,V))
        for x in (6.2,13.55): s.ventana(x,4.35,.95,.95,"ventana_chica",M,marco=(.15,V)); s.caja(x-.45,x+.45,-.05,0,5.65,5.78,"cal_t",V,"a")
        for x in (2.4,6.2,9.9,13.55): s.ventana(x,6.95,.92,1.35,"ventana_chica",M,marco=(.14,V))
        s.cornisa(0,s.W,2.98,.28,.12,V); s.cornisa(0,s.W,6.10,.34,.13,V); s.letras(8.0,2.45,"Hotel",.24); s.bandera(12.2,2.45); s.cierra(H,C,("cal_t",.9,"#6f7d86",.012),bajantes=(14.7,),tabla="#4a3a30",par="#2c211b",cor=V)
    return s
def angosta():
    """Foto 149 (al fondo)"""
    s=Casa2("angosta",3.3); H=9.3; C="#e4ddcf"
    with s.frente():
        s.puerta(1.7,1.0,2.3,"puerta_dos",M2); s.ventana(4.9,s.g(4.9)+1.0,1.0,1.2,"ventana_chica",M2,reja=True)
        for x in (1.7,4.9): s.ventana(x,3.95,.95,1.55,"ventana_chica",M,marco=(.12,BL),pots=1); s.ventana(x,6.9,.95,1.45,"ventana_chica",M,marco=(.12,BL))
        s.liston(0,s.W,3.2,.12,.06); s.liston(0,s.W,6.2,.12,.06); s.cierra(H,C,("cal_t",1.,GR,.012),tabla="#5a463a")
    return s
def antepechos(s,x0,x1,z,col):
    n=max(1,round((x1-x0)/1.62)); w=(x1-x0)/n
    for i in range(n): s.pon("antepecho",x0+w*(i+.5),z,.05,0,((w-.36)/1.24,1,1.15),col); s.caja(x0+w*i-.18,x0+w*i+.18,-.10,.14,z,z+.80,"cal_t",col,"b")
    s.caja(x1-.18,x1+.18,-.10,.14,z,z+.80,"cal_t",col,"b")
def terraza():
    """Muro con balaustrada y casa retirada detras. Fotos 148, 149"""
    s=Casa2("terraza",5.3); H=3.75; C="#e4dfd2"
    with s.frente():
        s.cornisa(0,s.W,H-.30,.32,.16); s.muro(H,"cal_t",C); s.zocalo(0,s.W,1.15,.012,"cal_t",GR); antepechos(s,.18,s.W-.18,H+.02,BL); s.lamina(5.6,6.0,1.75,2.2,-.02,"azulejo"); s.reparto(5.,H+.76,8.,.02,["maceta_barro","maceta_loza"],6)
        s.piso([(0,0),(s.W,0),(s.W,s.fd),(0,s.fi)],H-.05,"losa_t","#cfc8bc"); s.hu2=[l_rect(x,H+.6,1.1,1.9) for x in (2.2,5.2,8.2)]
        for x in (2.2,5.2,8.2): s.pieza("puertaventana",x,H+.6,1.1,1.9,3.0,M)
        s.cuerpo(.3,s.W-.3,3.0,8.4,H+3.0,C,abajo=H-.1); s.cara([(0,s.fi,-3),(0,0,-3),(0,0,H),(0,s.fi,H)],"cal_t",C); s.cara([(s.W,0,-3),(s.W,s.fd,-3),(s.W,s.fd,H),(s.W,0,H)],"cal_t",C)
    return s
def balaustrada():
    """Muro largo con balaustrada y, en la punta de abajo, una torre con puerta y balcon. Fotos 148, 149"""
    s=Casa2("balaustrada",17.8); H=4.0; C="#e4dfd2"; XT=16.0; HT=8.3
    with s.frente():
        s.puerta(17.75,1.25,2.45,"puerta_tablas","#3f2a20",jamba=C); s.ventana(17.6,4.35,.62,.8,"ventana_chica",M2,lintel=HUE); s.balcon(17.9,5.9,mac=1,tp=M2,h=1.75,w=.95)
        s.muro(H,"cal_t",C,0,XT); s.muro(HT,"cal_t",C,XT,s.W); s.zocalo(0,XT,1.2,.012,"cal_t",GR); s.zocalo(XT,s.W,1.1,.012,"cal_t",GR,s.puertas(1.)); s.cornisa(0,XT,H-.30,.32,.16); antepechos(s,.18,XT-.2,H+.02,BL); s.reparto(8.,H+.76,14.,.02,["maceta_barro","maceta_loza"],8); s.lamina(6.2,6.6,1.9,2.35,-.02,"azulejo"); s.bandera(16.55,2.6); s.bandera(18.9,2.6)
        s.alero(HT,.75,.42,x0=XT); z=HT+.17; s.malla([(XT,0,z),(s.W,0,z),(s.W,3.2,z+1.34),(XT,3.2,z+1.34),(s.W,6.4,z),(XT,6.4,z)],[(0,1,2,3),(3,2,4,5)],"teja_t"); s.cara([(XT,6.4,H-1),(XT,0,H-1),(XT,0,HT+.15),(XT,3.2,HT+1.48),(XT,6.4,HT+.15)],"cal_t",C); s.cara([(s.W,0,-3),(s.W,6.4,-3),(s.W,6.4,HT+.15),(s.W,3.2,HT+1.48),(s.W,0,HT+.15)],"cal_t",C); s.cara([(s.W,6.4,0),(XT,6.4,0),(XT,6.4,HT+.15),(s.W,6.4,HT+.15)],"cal_t",C)
        s.piso([(0,0),(XT,0),(XT,9.),(0,9.)],H-.05,"losa_t","#cfc8bc"); s.hu2=[l_rect(x,H+.7,1.2,1.5) for x in (3.,7.,11.)]
        for x in (3.,7.,11.): s.pieza("ventana_dos",x,H+.7,1.2,1.5,3.3,M)
        s.cuerpo(.4,XT-.3,3.3,9.,H+3.1,"#ddd5c4",abajo=H-.1); s.cara([(0,9.,-3),(0,0,-3),(0,0,H),(0,9.,H)],"cal_t",C)
    return s
def shyris():
    """Fotos 153, 154"""
    s=Casa2("shyris",6.3); H=6.4; C="#e8e2d5"
    with s.frente():
        s.puerta(2.75,1.15,2.45,"puerta_montante",M); s.puerta(6.3,1.65,2.5,"puerta_tres",M,marco=(.10,"#7d766d")); s.puerta(10.2,1.95,2.45,"puerta_tres",M,marco=(.16,"#8a8177"))
        for x in (1.05,4.75,8.35): s.ventana(x,s.g(x)+1.15,.95,1.15,"ventana_chica",M2,reja=True)
        for x in (2.6,6.3,10.2): s.balcon(x,3.25,tp=M,h=2.3,w=1.05,mac=2)
        s.letras(4.75,2.85,"Hostal",.18); s.bandera(4.3,2.6,"bandera_ecuador"); s.liston(0,s.W,H-.55,.08,.04); s.cierra(H,C,("sillar_t",1.15,"#a59c91",.05),bajantes=(4.35,),paso=.6)
    return s
def bajas():
    """Hilera baja; las puertas de madera con dintel salen en 151 y 153, el reparto es estimado"""
    s=Casa2("bajas",13.); C="#e6dfd0"; T=((0.,9.2,4.0,"#e6dfd0"),(9.2,18.6,4.75,"#e2d6b8"),(18.6,s.W,3.95,"#e8e2d5"))
    with s.frente():
        s.puerta(2.6,1.0,2.2,"puerta_dos",M,lintel=HUE); s.puerta(6.4,1.1,2.2,"puerta_dos",M2,lintel=HUE); s.puerta(11.2,1.0,2.2,"puerta_angosta",M,lintel=HUE); s.puerta(15.0,1.1,2.25,"puerta_dos",M,lintel=HUE); s.puerta(20.6,1.05,2.2,"puerta_angosta",M2,lintel=HUE); s.puerta(24.6,1.6,2.35,"puerta_vidriera","#6f4326",lintel=HUE)
        s.ventana(13.2,3.0,.7,.95,"ventana_chica",M2); s.ventana(17.3,2.95,.9,.9,"ventana_chica",M2,lintel=HUE); s.ventana(22.7,1.6,.8,.8,"ventana_chica",M2,lintel=HUE); s.letras(4.5,2.1,"Dulces",.16); s.lamina(8.0,8.6,1.35,2.15,-.03,"menu"); s.lamina(18.75,19.25,1.4,2.1,-.02,"cartel"); s.pon("farol_pared",12.4,2.6,0)
        for a,b,H,c_ in T:
            s.muro(H+s.g((a+b)/2),"cal_t",c_,a,b); z=H+s.g((a+b)/2); s.alero(z,.7,.38,x0=a,x1=b,canal=None if a<9 or a>18 else "#1b1b1e",paso=.7); s.aguas(z,.38,x0=a if a>0 else None,x1=b if b<s.W else None)
        s.zocalo(0,s.W,.95,.012,"cal_t",GR,s.puertas(.9))
        for x,z0,z1,q in ((9.2,3.6,5.1,-1),(18.6,3.8,5.3,1)): z0+=s.g(x); z1+=s.g(x)-.2; p=[(x,-.0,z0),(x,3.,z0),(x,3.,z1),(x,-.0,z1)]; s.cara(p if q>0 else p[::-1],"cal_t","#e2d6b8")
    return s
def cuchara():
    """Un piso, zocalo de laja y puertas con jambas de piedra. Fotos 147, 150"""
    s=Casa2("cuchara",9.); H=4.35; C="#e9e4d8"
    with s.frente():
        for x,n in ((2.2,"puerta_dos"),(4.9,"puerta_montante"),(7.4,"puerta_dos"),(9.95,"puerta_angosta"),(15.4,"puerta_dos")): s.puerta(x,1.05,2.3,n,M2,marco=(.24,"#6b6762"),jamba="#8a8580",grada=.08); s.caja(x-.80,x+.80,-.07,0,s.g(x)+2.64,s.g(x)+2.72,"piedra_t","#6b6762","a")
        for x,t in ((3.55,"Música en vivo"),(12.6,"Restaurante"),(17.5,"Cocina quiteña")): s.letras(x,s.g(x)+2.35,t,.19)
        s.pon("farol_pared",1.05,s.g(1.)+2.6,0); s.pon("farol_pared",13.9,s.g(13.9)+2.6,0); s.bandera(8.7,2.4); s.cierra(H+.25,C,("laja_t",1.60,"#ffffff",.06),bajantes=(6.2,13.0),vuelo=.95,paso=.6)
    return s
def tapia():
    """Muro del solar sin casa (estimado)"""
    s=Casa2("tapia",3.8); C="#e4dfd2"
    with s.frente(): s.muro(2.9,"cal_t",C); s.zocalo(0,s.W,.9,.012,"cal_t",GR); s.malla([(0,-.18,2.86),(s.W,-.18,2.86),(s.W,.12,3.05),(0,.12,3.05),(s.W,.42,2.86),(0,.42,2.86)],[(0,1,2,3),(3,2,4,5)],"teja_t"); s.cara([(s.W,.24,-2),(0,.24,-2),(0,.24,2.95),(s.W,.24,2.95)],"cal_t",C); s.cara([(0,-.18,2.86),(0,.42,2.86),(s.W,.42,2.86),(s.W,-.18,2.86)],"cal_t","#8a6a55")
    return s

# ---------------------------------------------------------------- tramo 3
def geranios():
    """Muro viejo de contrafuertes, ventanas desparejas llenas de geranios. Fotos 143, 145"""
    s=Casa2("geranios",9.); H=6.8; C="#e9e4da"; A="#33557d"
    with s.frente():
        s.puerta(2.75,1.25,2.45,"puerta_tres",M2,piedra="#857c72",pr=.40); s.puerta(6.2,1.05,2.05,"puerta_dos",M2,grada=.2); s.puerta(10.3,1.1,2.3,"puerta_dos",M2,marco=(.14,BL)); s.puerta(16.4,1.15,2.3,"puerta_tres",M2)
        s.balcon(6.3,2.75+s.g(6.3),mac=2,tp=A,h=1.7,w=.95); s.ventana(9.1,3.35+s.g(9.1),.6,.75,"ventana_chica",M2,lintel=HUE)
        for x,z,w,h in ((4.4,4.55,1.0,1.35),(7.35,4.6,1.05,1.3),(9.6,4.55,1.1,1.4),(12.4,4.5,1.0,1.35),(15.2,4.55,1.05,1.35),(18.2,4.5,1.0,1.3)): s.ventana(x,z,w,h,"ventana_chica",A,lintel=HUE); s.pon("jardinera",x,z-.05,-.12); s.reparto(x,z,.9,-.10,["maceta_barro"],2)
        for x in (13.4,18.4): s.ventana(x,s.g(x)+1.25,.95,1.1,"ventana_chica",A,lintel=HUE,reja=True)
        s.letras(2.75,s.g(2.75)+3.55,"Restaurante",.20)
        # contrafuertes redondeados
        for x,w,h in ((4.45,1.1,1.75),(8.2,1.5,1.6),(11.75,1.0,1.65),(14.6,1.2,1.5)):
            g=s.g(x); P=[(math.cos(radians(a))*w/2,-.30*math.sin(radians(a))) for a in range(0,181,30)]; n=len(P); p=[(x+a,b,g-.5) for a,b in P]+[(x+a*.96,b*.9,g+h*.75) for a,b in P]+[(x+a*.72,b*.35,g+h) for a,b in P]; s.malla(p,[(k*n+i+1,k*n+i,(k+1)*n+i,(k+1)*n+i+1) for k in (0,1) for i in range(n-1)],"cal_t",C,suave=True); s.cara([(x+a*.72,b*.35,g+h) for a,b in P][::-1],"cal_t",C)
        s.cierra(H,C,("cal_t",.95,GR,.012),bajantes=(8.75,),paso=.6,tabla="#6a4a34")
    return s
def casona():
    """La Casona de la Ronda: tres pisos, marcos de piedra rosada y antepechos. Fotos 66, 140-143, 166, 171, 173-175, 178"""
    s=Casa2("casona",9.3); H=11.1; C="#ece8e0"; F="#d9b9a0"; Z="#7f909c"; X=(2.2,5.6,9.3,12.4,16.2,20.4,24.1,28.0)
    with s.frente():
        for i,x in enumerate(X):
            if i==2:
                z=s.g(x)+.22; l=l_rect(x,z,2.2,2.75); s.vano(l,.42,"#9a8f86",mat="piedra_t"); s.pon("portada_dintel",x,z,0,0,(2.2/1.72,1.2,2.75/2.35),"#a89a90"); s.pon("puerta_clavos",x,z,.34,0,(1,1,1),"#8a4526"); s.caja(x-1.2,x+1.2,-.10,.4,s.g(x)-.6,z,"piedra_t","#8a8078","a"); s.balcon(x,4.75,"balcon_balaustre",BL,mac=3,col=(),pza="puertaventana",w=1.35,h=2.15,tp=M,marco=(.2,F)); s.pon("farol_pared",x-2.0,2.75,0,0,(1.2,1.2,1.2)); s.pon("farol_pared",x+2.0,2.75,0,0,(1.2,1.2,1.2)); s.bandera(x-1.75,3.3,"bandera_ecuador"); s.bandera(x+1.75,3.3)
                for q in (-1,1): s.pilastra(x+q*1.85,.34,4.7,H-.3,.06,F)
            elif i in (0,1,3,4): s.puerta(x,1.1,2.35,"puerta_montante" if i%2 else "tienda",M,marco=(.22,F),jamba=BL)
            else: z=s.g(x)+.42; l=l_rect(x,z,1.15,2.3); s.vano(l,.34,BL); s.aro(l,.22,.035,"cal_t",F,sin=(0,)); s.pieza("puertaventana",x,z,1.15,2.3,.28,M); s.pon("baranda_ras",x,z,.02,0,(.72,1,1)); s.pon("jardinera",x,z+.80,-.02,0,(1.4,1,1))
            if i!=2: s.ventana(x,4.95,.95,1.35,"ventana_chica",M,marco=(.20,F),ante=BL,pots=2)
            s.ventana(x,8.65,.95,1.35,"ventana_chica",M,marco=(.20,F),ante=BL,pots=2)
        s.cornisa(0,s.W,7.05,.62,.13); s.letras(14.3,2.4,"Hotel",.26); s.letras(3.9,2.4,"Chocolate",.18)
        for x in (.2,s.W-.2): s.pilastra(x,.4,s.g(x)-.5,H-.3,.06,F)
        t=s.puertas(1.3); s.cierra(H,C,("cal_t",1.45,Z,.07),bajantes=(18.4,),tabla="#6a4a38",puertas=t+[(9.3,2.95)],vuelo=.95)
        v=sorted((x-w/2-.2,x+w/2+.2) for x,w in t+[(9.3,2.9)]); v=[0]+[q for a in v for q in a]+[s.W]
        for a,b in zip(v[::2],v[1::2]):
            if b-a>.1: ga,gb=s.g(a)+1.45,s.g(b)+1.45; s.malla([(a,-.11,ga),(b,-.11,gb),(b,-.11,gb+.14),(a,-.11,ga+.14),(a,0,ga+.2),(b,0,gb+.2)],[(0,1,2,3),(3,2,5,4)],"cal_t","#9aabb6")
    return s
def leyenda():
    """Planta baja de laja entre pilastras de piedra; arriba, dos balcones de forja. Oe1-131. Foto 146"""
    s=Casa2("leyenda",4.5); H=7.3; C="#e6ddc6"; P="#6d6862"
    with s.frente():
        s.puerta(2.55,1.9,2.55,"puerta_clavos","#4e2f20",marco=(.34,P),jamba=P,pr=.38); s.puerta(6.75,1.2,2.45,"puerta_montante",M2,marco=(.28,P),jamba=P)
        s.balcon(2.55,3.40,"balcon_forjado","#57524c",mac=4,pza="puertaventana",w=1.3,h=2.3,tp=M2,marco=(.16,BL)); s.balcon(6.75,3.40,"balcon_forjado","#57524c",mac=3,w=1.05,h=2.3,tp=M2,marco=(.16,BL))
        for x in (2.55,6.75): s.cornisa(x-.95,x+.95,6.05,.34,.18)
        for x in (.25,4.65,s.W-.25): s.caja(x-.25,x+.25,-.10,0,s.g(x)-.6,3.16,"piedra_t",P,"a"); s.pilastra(x,.36,3.45,H-.3,.05,BL)
        s.letras(8.5,2.6,"Café concierto",.15); s.bandera(4.65,2.9); s.zocalo(0,s.W,0,.05,"laja_t","#ffffff",(),nivel=3.12); s.cornisa(0,s.W,3.14,.26,.12,"#77726b","piedra_t"); s.cierra(H,C,None,tabla="#5a4034")
    return s
def peguche():
    """Falso sillar blanco abajo y molduras arriba; balcon central. Fotos 139, 144"""
    s=Casa2("peguche",7.6); H=8.1; C="#e6d6a8"; X=(3.55,7.55,11.65)
    with s.frente():
        s.puerta(X[0],1.15,2.55,"puerta_angosta",M2,marco=(.20,BL)); s.puerta(X[1],1.6,2.6,"puerta_tres",M2,marco=(.22,BL)); s.puerta(X[2],1.6,2.55,"puerta_tres",M2,marco=(.22,BL))
        for i,x in enumerate(X):
            if i==1: s.balcon(x,3.95,"balcon_azul",BL,mac=2,w=1.25,h=2.35,pza="puertaventana",tp=M2,marco=(.20,BL))
            else: s.ventana(x,3.95,1.25,2.35,"puertaventana",M2,marco=(.20,BL)); s.pon("baranda_ras",x,3.95,.02,0,(.78,1,1))
            s.cornisa(x-1.0,x+1.0,6.55,.30,.18); s.liston(x-.85,x+.85,6.40,.12,.05)
        for x in (.45,s.W-.45):
            s.pilastra(x,.62,s.g(x)-.5,3.2,.06); s.pilastra(x,.62,3.75,H-.75,.06)
            for q in (-.17,0,.17): s.caja(x+q-.035,x+q+.035,-.085,-.06,4.9,H-1.0,"cal_t",BL,"a")
        s.almohadillado(.8,s.W-.8,.75,3.1,.58,1.35,BL); s.cornisa(0,s.W,3.22,.36,.16); s.liston(0,s.W,3.75,.10,.05); s.cornisa(0,s.W,H-.72,.50,.30)
        n=int(s.W/.30)
        for i in range(n): x=.15+i*.30; s.caja(x-.06,x+.06,-.17,0,H-.66,H-.50,"cal_t",BL,"a")
        s.letras(13.7,2.35,"Artesanías",.16); s.bandera(6.2,2.8,"bandera_ecuador"); s.bandera(8.95,2.8); s.cierra(H,C,("cal_t",.7,"#75736e",.05),cor=False,tabla="#5a4034",vuelo=.95,bajantes=(9.7,))
    return s

# ---------------------------------------------------------------- tramo 4: hasta la calle Guayaquil
def reloj():
    """Casa del reloj, en la esquina: crema arriba, blanca abajo y zocalo azulado. Fotos 83, 112, 126, 136"""
    s=Casa2("reloj",12.); H=7.6; C="#e6dcb6"; W2="#e9e6dd"; Z="#6b7889"; X=[2.4+3.65*i for i in range(8)]; pg=[(-1806.8,2477.5),(-1807.0,2474.0),(-1806.1,2470.9),(-1795.6,2458.3)]; q=[s.local(p) for p in pg]; T0=s.z0; g2=[float(ronda_t(*p))+.15-T0 for p in pg]
    # mirando desde La Ronda, x=0 es la esquina de Guayaquil: la linea va de Guayaquil hacia la calle
    linea=[q[3],q[2],q[1],(0,0),(s.W,0)]; gl=[g2[3],g2[2],g2[1],s.g(0),s.g(s.W)]
    def pano(a,b,ga,gb,vanos):
        L=math.dist(a,b)
        with s.en(a[0],a[1],0,math.degrees(math.atan2(b[1]-a[1],b[0]-a[0]))):
            hu=[]; pu=[]; G=lambda x: ga+(gb-ga)*x/L
            for x,abajo in vanos:
                l=l_rect(x,5.15,1.1,1.6); hu.append(l); s.canto(l,0,.32,"cal_t",W2,True); s.aro(l,.18,.035,"cal_t",BL); s.pieza("ventana_ocre",x,5.15,1.1,1.6,.26,M2); s.caja(x-.62,x+.62,-.04,0,4.55,4.95,"cal_t",BL,"a")
                if abajo=="p": z=G(x)+.14; l=l_rect(x,z,1.12,2.3); hu.append(l); pu.append((x,1.14)); s.canto(l,0,.34,"cal_t",W2,True); s.pieza("puerta_clavos",x,z,1.12,2.3,.26,"#7a3526"); l=l_rect(x,z+2.45,1.1,.72); hu.append(l); s.canto(l,0,.30,"cal_t",W2,True); s.pieza("ventana_chica",x,z+2.45,1.1,.72,.24,M2); s.caja(x-.62,x+.62,-.10,.34,G(x)-.6,z,"piedra_t","#7c7873","a")
                elif abajo=="v": z=G(x)+1.35; l=l_rect(x,z,1.05,1.55); hu.append(l); s.canto(l,0,.32,"cal_t",W2,True); s.pieza("ventana_chica",x,z,1.05,1.55,.26,M2); s.pon("reja",x,z,0,0,(1.2,1,.95))
            s.pared([(0,G(0)-.9),(L,G(L)-.9),(L,4.2),(0,4.2)],[h for h in hu if h[0][1]<4.2],0,"cal_t",W2); s.pared([(0,4.2),(L,4.2),(L,H),(0,H)],[h for h in hu if h[0][1]>=4.2],0,"cal_t",C); v=[0]+[t for x,w in sorted(pu) for t in (x-w/2,x+w/2)]+[L]
            for a0,a1 in zip(v[::2],v[1::2]):
                if a1-a0>.05: s.pared([(a0,G(a0)-.7),(a1,G(a1)-.7),(a1,G(a1)+1.5),(a0,G(a0)+1.5)],(),-.012,"cal_t",Z)
            s.cornisa(0,L,4.02,.30,.12); s.liston(0,L,H-.24,.10,.05)
    with s.frente():
        L2=math.dist(q[3],q[2]); pano(q[3],q[2],gl[0],gl[1],[(L2-2.2,"p"),(L2-5.4,"p"),(L2-8.8,"v"),(L2-12.2,"p")]); pano(q[2],q[1],gl[1],gl[2],[(1.6,"v")]); pano(q[1],(0,0),gl[2],gl[3],[]); pano((0,0),(s.W,0),gl[3],gl[4],[(x,"pvvpvpvv"[i]) for i,x in enumerate(X)])
        s.cubierta(linea,H,.9,.42,4.6,9.2,tabla="#7a4a34",par="#46291c",fin=H-.3); s.piso(sorted_ccw([s.local(p) for p in s.d["huella"]]),H-1.6,"losa_t","#cfc8bc")
        for x0,y0,x1,y1 in s.d["lados"]: s.cara([(x0,y0,-4),(x1,y1,-4),(x1,y1,H-.2),(x0,y0,H-.2)],"cal_t","#d9d3c6")
        s.pon("reloj",1.0,4.45,0); s.letras(5.0,2.55,"Eventos",.18); s.bandera(4.2,2.6); s.pon("farol_pared",11.5,3.0,0); s.tornapunta(8.0,H,.42,.9,.9,tubo=C,hasta=1.9)
        for i,x in enumerate((15.,22.6)): s.letras(x+1.85,s.g(x)+2.5,("Artesanías","Chocolatería")[i],.17)
    return s
def ronda_t(x,z): import ronda_calle; return ronda_calle.TER.h(x,z)
def sorted_ccw(p): a=sum(p[i-1][0]*p[i][1]-p[i][0]*p[i-1][1] for i in range(len(p))); return p if a>0 else p[::-1]
def rondalla():
    """La Rondalla: salmon con marcos blancos, frontones y cornisa de modillones, sin alero. Fotos 111, 137, 138, 165, 177"""
    s=Casa2("rondalla",15.); H=8.9; C="#e0b39c"; pe=[(-1813.6,2481.3),(-1824.5,2489.6)]; q=[s.local(p) for p in pe]; L2=math.dist(*q)
    def pano(a,b,G,X,centro,puerta):
        L=math.dist(a,b)
        with s.en(a[0],a[1],0,math.degrees(math.atan2(b[1]-a[1],b[0]-a[0]))):
            hu=[]
            for i,x in enumerate(X):
                if i==puerta: z=G(x)+.2; l=l_rect(x,z,1.35,3.1); s.pieza("puerta_montante",x,z,1.35,3.1,.30,M2); s.numero(x,z+3.4,"15"); s.caja(x-.8,x+.8,-.12,.34,G(x)-.6,z,"piedra_t","#7c7873","a")
                else: z=max(G(x)+1.15,.9); l=l_rect(x,z,1.2,2.05); s.pieza("ventana_ocre",x,z,1.2,2.05,.28,M2); s.pon("reja",x,z,.02,0,(1.25,1,1.24)); s.cornisa(x-.98,x+.98,z+2.32,.18,.16); s.liston(x-.85,x+.85,z-.42,.24,.06); s.caja(x-.72,x-.42,-.05,0,z-.62,z-.42,"cal_t",BL,"a"); s.caja(x+.42,x+.72,-.05,0,z-.62,z-.42,"cal_t",BL,"a")
                hu.append(l); s.canto(l,0,.36,"cal_t",BL,True); s.aro(l,.20,.05,"cal_t",BL)
                h2=l_rect(x,4.95,1.1,1.6); hu.append(h2); s.canto(h2,0,.36,"cal_t",BL,True); s.aro(h2,.14,.05,"cal_t",BL); s.pieza("ventana_ocre" if i!=centro else "puertaventana",x,4.95,1.1,1.6,.28,M2); s.pon("fronton_curvo" if i==centro else "fronton_recto",x,6.78,0)
                if i==centro: s.pon("balcon_balaustre",x,4.45,0,0,(1.25,1.1,1)); s.reparto(x,5.3,1.8,-.5,["maceta_loza"],4)
                else: s.pon("antepecho",x,4.28,0,0,(1.1,1,1.05),BL)
            s.pared([(0,G(0)-.9),(L,G(L)-.9),(L,H),(0,H)],hu,0,"cal_t",C); s.cornisa(0,L,3.86,.36,.16); s.liston(0,L,H-1.35,.12,.06); s.cornisa(0,L,H-.50,.52,.62); n=round(L/.42)
            for i in range(n): x=(i+.5)*L/n; s.malla([(x-.09,0,H-.92),(x+.09,0,H-.92),(x+.09,-.46,H-.55),(x-.09,-.46,H-.55),(x-.09,0,H-.5),(x+.09,0,H-.5),(x+.09,-.46,H-.5),(x-.09,-.46,H-.5)],[(0,1,2,3),(1,5,6,2),(4,0,3,7),(3,2,6,7)],"cal_t",BL)
            v=[0]+([X[puerta]-.95,X[puerta]+.95] if puerta is not None else [])+[L]
            for a0,a1 in zip(v[::2],v[1::2]): s.pared([(a0,G(a0)-.7),(a1,G(a1)-.7),(a1,G(a1)+.78),(a0,G(a0)+.78)],(),-.07,"sillar_t","#8b857e"); s.cara([(a0,-.07,G(a0)+.78),(a1,-.07,G(a1)+.78),(a1,0,G(a1)+.78),(a0,0,G(a0)+.78)],"sillar_t","#8b857e")
            for x in (.22,L-.22): s.pilastra(x,.42,G(x)-.3,H-1.3,.05)
    with s.frente():
        pano((0,0),(s.W,0),s.g,(3.3,7.7,12.6,17.3),2,None); pano(q[0],q[1],lambda x: float(ronda_t(pe[0][0]+(pe[1][0]-pe[0][0])*x/L2,pe[0][1]+(pe[1][1]-pe[0][1])*x/L2))+.15-s.z0,(2.6,6.85,11.1),1,1); s.piso(sorted_ccw([s.local(p) for p in s.d["huella"]]),H-.05,"losa_t","#cfc8bc")
        for x0,y0,x1,y1 in s.d["lados"]: s.cara([(x0,y0,-5),(x1,y1,-5),(x1,y1,H-.05),(x0,y0,H-.05)],"cal_t","#d9c3b4")
        s.lamina(18.9,19.7,2.75,2.95,-.02,"morales"); s.lamina(19.0,19.64,2.2,2.6,-.02,"ronda"); s.lamina(5.2,5.8,s.g(5.5)+1.3,s.g(5.5)+2.2,-.02,"cartel"); s.bandera(15.1,3.0); s.letras(10.2,2.6,"Restaurante",.20)
    return s
def puertaazul():
    """Casa baja con molduras; Fotos 139, 172"""
    s=Casa2("puertaazul",9.); H=4.1; C="#e4dbc2"
    with s.frente():
        s.puerta(4.2,1.15,2.4,"puerta_tres",M2,marco=(.20,BL)); s.ventana(1.4,1.35,.95,1.15,"ventana_chica",M2,marco=(.15,BL),reja=True); s.ventana(9.2,1.55,1.0,1.2,"ventana_chica",M2,marco=(.15,BL),reja=True); s.puerta(13.2,1.3,2.4,"puerta_dos",M,marco=(.16,BL))
        for x,w in ((1.4,1.4),(4.2,1.9),(9.2,1.4),(13.2,1.8)): s.cornisa(x-w/2,x+w/2,3.05+s.g(x)*.6,.24,.12)
        s.bandera(3.2,2.5); s.bandera(5.4,2.5); s.lamina(6.6,7.2,1.2,2.0,-.02,"cartel"); s.cierra(H+1.0,C,("cal_t",.95,GR,.012),vuelo=1.0,bajantes=(7.6,),paso=.6)
    return s
def patio():
    """Tapia con la puerta celeste Oe1-157. Fotos 139, 172"""
    s=Casa2("patio",1.2); C="#e4dbc2"; H=3.9
    with s.frente(): s.puerta(1.3,1.35,2.75,"puerta_montante","#3f6fa3",jamba=C); s.cierra(H+.55,C,("cal_t",1.35,GR,.012),vuelo=.7); s.lamina(4.4,5.3,1.6,2.8,-.03,"cartel")
    return s

# ---------------------------------------------------------------- tramo 6: hasta la calle Venezuela
def menta():
    """Pondo de Barro: verde agua, balcones blancos, zocalo de laja y portada rosada. Oe3-50 a 56. Fotos 40, 56, 106-108, 121"""
    s=Casa2("menta",11.7); H=7.2; C="#cfe0da"; P="#a3857b"; V="#8a5230"
    with s.frente():
        s.puerta(17.4,1.3,2.45,"puerta_dos",ROJ,jamba=BL); s.puerta(12.4,1.72,2.45,"tienda",M2,piedra=P); s.puerta(8.1,1.35,2.35,"puerta_tres",M2,jamba=BL); s.puerta(3.2,1.2,2.35,"puerta_dos",ROJ,jamba=BL)
        for x in (3.6,9.4,15.2): s.balcon(x,3.95,"balcon_azul","#ded9d2",mac=2,pza="puertaventana",w=1.25,h=2.25,tp=V,lintel=HUE); s.cornisa(x-1.05,x+1.05,6.55,.17,.10,"#dfe9e4")
        s.cornisa(0,s.W,3.18,.26,.12,"#d9d3cb"); s.liston(0,s.W,3.60,.12,.07,"#d9d3cb"); s.letras(12.4,3.32,"Restaurante",.20); s.numero(8.1,2.75,"46"); s.bandera(14.0,4.6,"bandera_ecuador"); s.bandera(5.2,2.5); s.lamina(6.2,6.9,s.g(6.5)+1.45,s.g(6.5)+2.35,-.02,"cartel")
        s.cierra(H,C,("laja_t",1.35,"#ffffff",.05),tabla="#3a2c26",par="#241a16",bajantes=(16.35,),cor="#dfe9e4"); s.zocalo(0,s.W,.35,.09,"piedra_t","#8d8780",s.puertas(.3))
    return s
def pozo():
    """La Casa del Pozo: rosada con carpinteria celeste, Oe3-64. Fotos 24, 43-45, 87"""
    s=Casa2("pozo",6.2); H=7.0; C="#dcbfb6"; A="#5f9fc0"
    with s.frente():
        s.puerta(2.1,1.0,2.3,"puerta_dos",A,marco=(.17,BL),jamba=BL); s.puerta(5.7,1.35,2.45,"puerta_dos",A,marco=(.18,BL),jamba=BL); s.puerta(9.7,2.0,2.7,"puerta_tres",A,marco=(.24,BL),jamba=BL)
        s.ventana(2.1,4.1,1.0,1.75,"ventana_chica",A,marco=(.16,BL)); s.pon("baranda_ras",2.1,4.1,0,0,(.62,1,.9)); s.balcon(5.7,3.85,"balcon_forjado",BL,mac=2,w=1.2,h=2.25,tp=A,marco=(.16,BL)); s.ventana(9.7,4.1,1.35,1.75,"ventana_dos",A,marco=(.17,BL)); s.pon("baranda_ras",9.7,4.1,0,0,(.84,1,.9))
        s.cornisa(0,s.W,3.35,.30,.14); s.cornisa(1.2,3.0,6.15,.20,.12); s.cornisa(4.6,6.8,6.32,.20,.12); s.cornisa(8.6,10.8,6.15,.20,.12); s.letras(7.55,2.15,"Café Restaurante",.17); s.bandera(4.55,2.9); s.bandera(6.95,2.9)
        s.cierra(H,C,("laja_t",1.25,"#ffffff",.05),tabla="#8a4a38",par="#4c2a20",bajantes=(3.9,)); s.zocalo(0,s.W,.35,.10,"piedra_t","#6f6a66",s.puertas(.3))
    return s
def negra():
    """Dos casas: rosada con porton claveteado y, hacia la Venezuela, crema con balcon de forja y carpinteria azul. Fotos 25, 30, 42"""
    s=Casa2("negra",19.); H=7.3; C1="#e3c4bc"; C2="#e8e0cd"; XC=13.4; P="#6d6862"; A="#3f73a0"
    with s.frente():
        s.puerta(16.6,1.9,2.75,"puerta_clavos","#8a3f28",marco=(.42,P),jamba=P); s.puerta(20.1,1.05,2.35,"puerta_dos",ROJ); s.puerta(23.7,1.2,2.35,"puerta_dos",ROJ)
        for x in (16.6,20.3,24.0): s.balcon(x,3.95,"balcon_can_a","#6a4a38",mac=2,w=1.15,h=2.2,tp=M,lintel=HUE)
        s.puerta(4.3,1.35,2.5,"puerta_tablas","#2c2a2a",marco=(.30,P),jamba=P); l=l_rect(8.6,s.g(8.6)+.55,1.6,1.75); s.vano(l,.32,BL); s.pieza("puerta_tablas",8.6,s.g(8.6)+.55,1.6,1.75,.26,A); s.pon("reja",8.6,s.g(8.6)+.55,0,0,(1.75,1,1.08)); s.ventana(1.4,s.g(1.4)+.6,1.2,1.7,"ventana_dos",A,jamba=BL,reja=True); s.puerta(11.9,1.0,2.35,"puerta_dos",A)
        s.balcon(8.6,3.75,"balcon_forjado",BL,mac=3,w=1.25,h=2.25,tp=A); s.ventana(4.3,4.1,1.5,1.7,"ventana_dos",A,marco=(.14,BL),reja=True,pots=2); s.balcon(1.5,3.75,"balcon_ronda",BL,mac=1,w=1.0,h=2.1,tp=A); s.ventana(11.9,4.2,1.0,1.4,"ventana_chica",A,marco=(.14,BL))
        s.letras(4.3,3.35,"Bar",.22); s.letras(18.4,2.5,"Restaurante",.18); s.bandera(14.9,3.0); s.bandera(18.4,3.0,"bandera_ecuador"); s.bandera(6.1,2.8); s.pon("farol_pared",21.9,2.9,0)
        s.muro(H,"cal_t",C2,0,XC); s.muro(H,"cal_t",C1,XC,s.W); q=s.puertas(1.); s.zocalo(0,XC,1.5,.05,"laja_t","#ffffff",q); s.zocalo(XC,s.W,1.4,.05,"sillar_t","#8d857c",q); s.liston(0,s.W,H-.24,.10,.05); s.alero(H,.9,.42,"#7a4a34","#46291c"); s.aguas(H,.42)
        for x in (XC,24.9): s.tornapunta(x,H,.42,.9,.9,tubo=BL,hasta=1.9)
    return s
def lintel():
    """Blanca con zocalo rojo y puerta de viga, Oe3-51. Foto 26"""
    s=Casa2("lintel",4.4); H=5.9; C="#e7e2d8"; R="#cf7a63"
    with s.frente():
        s.puerta(4.4,1.35,2.35,"puerta_tablas","#6a4022",lintel="#7a5a40",jamba=C); s.puerta(9.9,1.2,2.3,"puerta_dos",M,lintel="#7a5a40",jamba=C); s.balcon(4.4,3.35,"balcon_ronda","#5a3a26",mac=2,w=1.1,h=2.0,tp=M,lintel=HUE); s.ventana(1.6,3.75,1.0,1.3,"ventana_chica",M,lintel=HUE,pots=2); s.ventana(7.4,3.75,1.0,1.3,"ventana_chica",M,lintel=HUE,pots=2); s.balcon(10.6,3.35,"balcon_ronda","#5a3a26",mac=1,w=1.1,h=2.0,tp=M,lintel=HUE)
        s.ventana(7.2,s.g(7.2)+1.25,.9,1.0,"ventana_chica",M,reja=True,jamba=C); s.numero(4.4,2.95,"51"); s.bandera(6.0,2.6); s.cierra(H,C,("cal_t",1.6,R,.012),bajantes=(8.5,))
    return s
def misioneras():
    """Blanca de un piso alto con portada de piedra. Foto 41; lo demas, estimado"""
    s=Casa2("misioneras",6.); H=5.6; C="#ebe7de"; P="#77726b"
    with s.frente():
        s.puerta(6.0,1.8,2.5,"tienda",M2,marco=(.36,P),jamba=P); s.caja(4.6,7.4,-.16,0,s.g(6.)+3.05,s.g(6.)+3.18,"piedra_t",P,"a"); s.puerta(2.2,1.1,2.35,"puerta_dos",M2); s.puerta(12.6,1.3,2.4,"puerta_tres",M2,marco=(.16,BL))
        for x in (9.4,15.0): s.ventana(x,s.g(x)+1.2,1.05,1.35,"ventana_chica",M,marco=(.15,BL),reja=True)
        s.letras(3.75,2.3,"Cafetería",.19); s.bandera(4.35,3.0); s.bandera(7.65,3.0); s.cierra(H+.5,C,("cal_t",1.0,"#7f8286",.012),bajantes=(8.1,),vuelo=.95)
    return s
def rosa89():
    """Rosada con portada de sillares y balcon de forja, Oe3-89. Fotos 46-48, 92"""
    s=Casa2("rosa89",7.35); H=6.9; C="#e4b9b1"; P="#6d6862"; V="#8a4e2c"
    with s.frente():
        s.puerta(7.35,1.6,2.4,"puerta_dos","#95522c",marco=(.52,P),jamba=P,grada=.10); s.balcon(7.35,3.85,"balcon_forjado",BL,mac=0,w=1.35,h=2.3,pza="puertaventana",tp=V,lintel=HUE); s.puerta(3.5,1.15,2.2,"puerta_dos",V); s.ventana(11.3,s.g(11.3)+1.15,.95,1.25,"ventana_chica",V)
        for x in (3.5,11.3): s.ventana(x,4.05,1.05,1.85,"puertaventana_angosta",V,lintel=HUE)
        s.cornisa(0,s.W,3.50,.24,.12); s.cierra(H,C,("sillar_t",.62,"#807a74",.07),bajantes=(9.5,),tabla="#8a5434",par="#543322")
    return s
def beige():
    """Beige con antepechos de balaustres, Oe3-99, y verde claro hacia la Venezuela. Fotos 49, 51, 53, 23"""
    s=Casa2("beige",7.); H=7.9; C1="#d9bfa6"; C2="#c4deaa"; XC=14.2; V="#8f4a28"
    with s.frente():
        for x,n in ((3.0,"puerta_tres"),(10.8,"puerta_dos")): s.puerta(x,1.45,2.45,n,V,marco=(.24,BL),jamba=BL)
        s.ventana(6.9,s.g(6.9)+1.25,1.05,1.2,"ventana_chica",V,marco=(.18,BL),reja=True)
        for x in (3.0,6.9,10.8):
            s.ventana(x,4.85,1.15,1.45,"ventana_chica",V,marco=(.20,BL),pots=2); s.pon("antepecho",x,4.02,-.02,0,(1.35,1.3,1.25),BL)
            for q in (-.55,0,.55): s.caja(x+q-.10,x+q+.10,-.26,0,3.72,4.02,"cal_t",BL,"a")
        s.puerta(16.6,1.25,2.4,"puerta_tres",M2,marco=(.20,BL),jamba=BL); s.puerta(20.3,1.1,2.35,"puerta_dos",M2,marco=(.18,BL),jamba=BL)
        for x in (16.6,20.3): s.ventana(x,4.75,1.1,1.45,"ventana_chica",V,marco=(.20,BL),pots=2)
        s.letras(18.5,2.55,"Callejón",.19); s.bandera(4.7,2.9,"bandera_ecuador"); s.pon("medidor",13.2,2.2,0,0,(1,1,1),C1); s.muro(H,"cal_t",C1,0,XC); s.muro(H-.3,"cal_t",C2,XC,s.W); q=s.puertas(1.); s.zocalo(0,XC,1.45,.012,"cal_t","#7d8288",q); s.zocalo(XC,s.W,.95,.06,"sillar_t","#77716b",q); s.cornisa(0,XC,3.42,.28,.13); s.liston(0,XC,H-.3,.12,.06)
        s.alero(H,.9,.42,"#7a4a34","#46291c",x1=XC); s.alero(H-.3,.9,.42,"#4a3a30","#2c211b",x0=XC); s.aguas(H-.3,.42); s.cara([(XC,-.0,H-.5),(XC,3.,H-.5),(XC,3.,H+.5),(XC,-.0,H+.02)],"cal_t",C1); s.tornapunta(8.9,H,.42,.9,.9,tubo=C1,hasta=1.9)
    return s
RESTO={f.__name__:f for f in (caverna,fonda,viejocafe,morocho,torera,comidas,morada,curva,interamericano,angosta,terraza,balaustrada,shyris,bajas,cuchara,tapia,geranios,casona,leyenda,peguche,reloj,rondalla,puertaazul,patio,menta,pozo,negra,lintel,misioneras,rosa89,beige)}
CASAS.update(RESTO)
