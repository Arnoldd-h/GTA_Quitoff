from geo import *
x0,z1 = xz(S,W); x1,z0 = xz(N,E); m=160
x0=math.floor((x0-m)/256)*256; z0=math.floor((z0-m)/256)*256; x1=math.ceil((x1+m)/256)*256; z1=math.ceil((z1+m)/256)*256
X,Z = np.meshgrid(np.arange(x0,x1+.1,CELDA), np.arange(z0,z1+.1,CELDA))
H = muestrear(14,X,Z,38).astype(np.float32)
np.savez(D/"terreno.npz", x0=x0,z0=z0,H=H)
print("rejilla",H.shape,"x",x0,x1,"z",z0,z1,"altura",H.min(),H.max())
for n,la,lo in [("Panecillo",-0.2291,-78.5187),("Plaza Grande",-0.2202,-78.5123),("El Ejido",-0.2098,-78.4985),("La Carolina",-0.1830,-78.4845),("Itchimbia",-0.2215,-78.4985)]:
    print(n, [round(float(v)) for v in xz(la,lo)], "cota", round(float(muestrear(14,*[np.array([c]) for c in xz(la,lo)],38)[0])+2800))
