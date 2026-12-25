"""Comprobaciones numericas de los maestros (datos/fachadas2k, 2048) y de la reserva (public/assets/fachadas, 1024).
Uso: python blender/scripts/fachadas_revisar.py [capas...]"""
import sys, os
import numpy as np, cv2
from PIL import Image, ImageFont
from fachadas_mat import F, RAIZ, reducir
SAL=os.path.join(RAIZ,'public','assets','fachadas'); MAE=os.path.join(RAIZ,'datos','fachadas2k')
capas=sys.argv[1:] or [f'{i:02d}' for i in range(26)]; mal=[]
JUNTAS={('24',1):[round(k*2048/80) for k in (12,23,35,46,58,69)], ('23',0):[683,1365], ('23',1):[683,1365]}      # en el zinc y la losa el borde de la imagen cae en un solape o una junta mas: se compara con los de dentro
def costura(a, eje, juntas=()):
    """diferencia entre los bordes opuestos frente a la de vecinas interiores: (borde, media, percentil 98, maximo).
    El borde cae justo en una junta de piso/vano, asi que tambien vale parecerse a las otras juntas (cada cuarto de imagen)"""
    a=a if eje==1 else a.transpose(1,0,2); n=a.shape[1]; d=np.array([cv2.absdiff(a[:,i],a[:,i+1]).mean() for i in range(n-1)]); q=n//4; return cv2.absdiff(a[:,0],a[:,-1]).mean(), d.mean(), max(np.percentile(d,98),d[[q-1,2*q-1,3*q-1]].max(),*[d[j-4:j+4].max() for j in juntas]), d.max()
def abre(ruta): return cv2.imread(ruta,cv2.IMREAD_UNCHANGED)
print('capa | costura color H (borde/p98) V | normal H V | long.normal zmin inclin | R y G altos % | detalle>1024 | tenible% vidrio% rug | MB maestro | KB reserva | dif reserva')
for n in capas:
    m=[os.path.join(MAE,f'f{n}_{x}.png') for x in ('color','normal','mascara')]; r=[os.path.join(SAL,f'f{n}_{x}') for x in ('color.jpg','normal.jpg','mascara.png')]; antes=len(mal)
    falta=[os.path.basename(p) for p in m+r if not os.path.exists(p)]
    if falta: mal.append(f'{n}: faltan {falta}'); continue
    vert=not 17<=int(n)<=21; A=[]
    for p,x in zip(m,('color','normal','mascara')):
        with Image.open(p) as im: f=(im.format,im.mode,im.size)
        with open(p,'rb') as h: b=h.read(26)       # cabecera IHDR: bits por canal y tipo de color
        if f!=('PNG','RGB',(2048,2048)) or b[24]!=8 or b[25]!=2: mal.append(f'{n} {x}: formato {f} bits {b[24]} tipo {b[25]}')
        a=abre(p)[...,::-1]; A.append(a)
    C=[]
    for a,x in zip(A,('color','normal','mascara')):
        for e in ((1,0) if vert else (1,)):
            b,_,p98,mx=costura(a,e,JUNTAS.get((n,e),())); C.append((x,e,b,p98))
            if b>max(p98*1.15,1.5): mal.append(f'{n} {x}: costura {"H" if e else "V"} {b:.1f} frente a p98 {p98:.1f} max {mx:.1f}')
    c,no,ma=A; N=no[::2,::2].astype(F)/127.5-1; lon=np.linalg.norm(N,axis=2); inc=np.abs(N[...,:2].mean((0,1))).max()
    if abs(lon-1).max()>.03 or N[...,2].min()<0: mal.append(f'{n}: normal mal (longitud {lon.min():.3f}-{lon.max():.3f}, z min {N[...,2].min():.2f})')
    if inc>.1: mal.append(f'{n}: normal media inclinada {inc:.2f}')
    rg=((ma[...,0]>77)&(ma[...,1]>77)).mean()*100
    if rg>1: mal.append(f'{n}: R y G altos a la vez en {rg:.1f}% de los pixeles')
    g=c[...,1]; fino=cv2.absdiff(g,cv2.resize(cv2.resize(g,(1024,1024),interpolation=cv2.INTER_AREA),(2048,2048),interpolation=cv2.INTER_CUBIC)).mean()   # si fuera una ampliacion de 1024 seria casi 0
    if fino<.25: mal.append(f'{n}: sin detalle propio de 2048 ({fino:.2f})')
    red=reducir(c,no,ma); dif=[]
    for p,a,x in zip(r,red,('color','normal','mascara')):
        b=np.asarray(Image.open(p)); 
        if b.shape!=(1024,1024,3): mal.append(f'{n} reserva {x}: tamano {b.shape}'); continue
        dif.append(cv2.absdiff(b,a).mean())
    kb=[os.path.getsize(p)//1024 for p in r]
    if max(kb[:2])>500 or max(dif)>7: mal.append(f'{n}: reserva {kb} KB, diferencia con el maestro {np.round(dif,1)}')
    q=lambda x,e: next((f'{b:.1f}/{p:.1f}' for X,E,b,p in C if (X,E)==(x,e)),'-')
    print(f'{n} | {q("color",1)} {q("color",0)} | {q("normal",1)} {q("normal",0)} | {lon.mean():.3f} {N[...,2].min():.2f} {inc:.3f} | {rg:.2f} | {fino:.2f} | {(ma[...,0]>150).mean()*100:.0f} {(ma[...,1]>150).mean()*100:.0f} {ma[...,2].min()}-{ma[...,2].max()} | {sum(map(os.path.getsize,m))/1e6:.1f} | {kb} | {np.round(dif,1)} | {"ok" if len(mal)==antes else "MAL"}',flush=True)
# las letras especiales existen en cada fuente usada (si faltaran, saldria el glifo vacio .notdef)
for f in ('arialbd','ariblk','georgiab','georgiaz','impact','trebucbd','trebucbi','comicbd','Inkfree'):
    ft=ImageFont.truetype(f'C:/Windows/Fonts/{f}.ttf',40); g=lambda ch: (ft.getmask(ch).size, bytes(ft.getmask(ch))); vacio=g('\uffff'); faltan=[ch for ch in 'ÁÉÍÓÚÑÜáéíóúñü$·º' if g(ch)==vacio]
    if faltan: mal.append(f'fuente {f}: faltan {faltan}')
print('FALLOS:', *(mal or ['ninguno']), sep='\n  ')
