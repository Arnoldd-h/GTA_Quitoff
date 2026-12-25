"""Pasa los maestros a texturas comprimidas con mips (public/assets/tex/*.bin): color BC7 y normal BC5, con la fila 0 abajo.
Uso: 10_comprimir.py [s] [f] [x] [05 16 ...]   s suelo, f fachadas, x desgaste/ruido/detalles; con numeros, solo esas capas; n = solo lo que haya cambiado.
sNN.bin / fNN.bin: niveles 1024..1 (c color, n normal).   fNN_g.bin: solo el nivel 2048 (c, n)."""
from geo import *; from binario import guardar; import bc, sys, time; from PIL import Image
O=A/"tex"; O.mkdir(exist_ok=True); F2=D/"fachadas2k"; F1=A/"fachadas"; S=D/"suelo1k"
def abre(p,modo="RGB"): return np.asarray(Image.open(p).convert(modo))[::-1].copy()
def junta(l,f): return np.frombuffer(b"".join(f(m) for m in l),np.uint8)
def psnr(a,b): return 10*np.log10(255**2/max(1e-9,((a.astype(float)-b)**2).mean()))
def al_dia(nom,*ent): b=O/f"{nom}.bin"; return "n" in sys.argv[1:] and b.exists() and all(b.stat().st_mtime>e.stat().st_mtime for e in ent)
def capa(nom,color,normal):
    """color uint8 (n,n,4), normal uint8 (n,n,3). n = 1024 o 2048"""
    n=color.shape[0]; t=time.time(); c=bc.mips_color(color); m=bc.mips_normal(normal); q=""
    if n==2048:
        a,b=bc.bc7(c[0]),bc.bc5(m[0]); guardar(O/f"{nom}_g.bin",dict(c=np.frombuffer(a,np.uint8),n=np.frombuffer(b,np.uint8)),dict(lado=2048)); q=f" 2048: {psnr(c[0][...,:3],bc.dds(a,n,n,98)[...,:3]):.1f} dB"; c,m=c[1:],m[1:]
    a=junta(c,bc.bc7); b=junta(m,bc.bc5); guardar(O/f"{nom}.bin",dict(c=a,n=b),dict(lado=1024,niveles=len(c)))
    r=bc.dds(a.tobytes()[:1024*1024],1024,1024,98); e=bc.dds(b.tobytes()[:1024*1024],1024,1024,83); print(nom,f"color {psnr(c[0][...,:3],r[...,:3]):.1f} dB, alfa {psnr(c[0][...,3],r[...,3]):.1f} dB, normal {psnr(m[0][...,:2],e[...,:2]):.1f} dB{q}  {time.time()-t:.1f} s",flush=True)
def con_alfa(c,al): return np.dstack([c,al])
def fachada(k):
    p=F2/f"f{k:02d}_color.png"; dos=p.exists() and (F2/f"f{k:02d}_normal.png").exists() and (F2/f"f{k:02d}_mascara.png").exists(); d,ext=(F2,"png") if dos else (F1,"jpg")
    if al_dia(f"f{k:02d}",d/f"f{k:02d}_color.{ext}",d/f"f{k:02d}_normal.{ext}",d/f"f{k:02d}_mascara.png") and (not dos or (O/f"f{k:02d}_g.bin").exists()): return
    c=abre(d/f"f{k:02d}_color.{ext}"); m=abre(d/f"f{k:02d}_mascara.png").astype(np.int16); al=np.uint8(np.clip(np.round(127.5+(m[...,0]-m[...,1])*.5),0,255))   # tenible arriba, vidrio abajo
    capa(f"f{k:02d}",con_alfa(c,al),abre(d/f"f{k:02d}_normal.{ext}"))
def suelo(k):
    if al_dia(f"s{k:02d}",S/f"s{k:02d}_color.png",S/f"s{k:02d}_normal.png"): return
    c=abre(S/f"s{k:02d}_color.png"); capa(f"s{k:02d}",con_alfa(c,np.full(c.shape[:2],255,np.uint8)),abre(S/f"s{k:02d}_normal.png"))
if __name__=="__main__":
    a=sys.argv[1:]; ks=[int(q) for q in a if q.isdigit()]; todo=not [q for q in a if not q.isdigit() and q!="n"]
    if todo or "x" in a:
        for n in ("desgaste","ruido","detalles"):
            q=abre(S/f"{n}.png","RGBA"); guardar(O/f"{n}.bin",dict(p=q),dict(lado=q.shape[0]))
    if todo or "s" in a:
        for k in ks or range(14): suelo(k)
    if todo or "f" in a:
        for k in ks or range(26): fachada(k)
    print("total MB",round(sum(p.stat().st_size for p in O.glob("*.bin"))/1e6,1))
