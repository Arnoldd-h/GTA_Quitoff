"""Proyeccion y relieve comunes. Mundo: x=este, y=arriba (cota-2800 m), z=SUR (three.js; norte = -z)."""
import math, json, pathlib, numpy as np
RAIZ = pathlib.Path(__file__).resolve().parent.parent
D = RAIZ/"datos"; A = RAIZ/"public"/"assets"
LAT0, LON0, COTA0 = -0.2020, -78.4975, 2800.0
MX = 111319.49*math.cos(math.radians(LAT0)); MZ = 110574.3
def xz(lat, lon): return (lon-LON0)*MX, -(lat-LAT0)*MZ
def latlon(x, z): return LAT0 - z/MZ, LON0 + x/MX
S,W,N,E = -0.2345,-78.5260,-0.1690,-78.4700
# edificios de OpenStreetMap que ya estan dentro de un modelo propio: las dos torres de San Francisco, el Palacio de Cristal y una caseta del estadio
DUPLICADOS = {673212790, 673212791, 31144711, 1460180662, 149573997}   # el ultimo es la parada de Santo Domingo: va como estacion
def osm(k):
    e = json.load(open(D/"osm"/f"{k}.json", encoding="utf8"))["elements"]
    nod = {i["id"]:(i["lat"],i["lon"]) for i in e if i["type"]=="node" and "lat" in i}
    return e, nod
def _mosaico(z):
    from PIL import Image
    fs = [tuple(map(int, f.stem.split("_"))) for f in (D/"dem").glob(f"{z}_*.png")]
    xs = sorted({f[1] for f in fs}); ys = sorted({f[2] for f in fs})
    M = np.zeros((256*len(ys), 256*len(xs)), np.float32)
    for _,x,y in fs:
        a = np.asarray(Image.open(D/"dem"/f"{z}_{x}_{y}.png").convert("RGB")).astype(np.float32)
        M[(y-ys[0])*256:(y-ys[0]+1)*256,(x-xs[0])*256:(x-xs[0]+1)*256] = a[...,0]*256+a[...,1]+a[...,2]/256-32768
    return M, xs[0], ys[0]
def muestrear(z, X, Z, sigma_m):
    from scipy.ndimage import gaussian_filter, map_coordinates
    M,x0,y0 = _mosaico(z); n = 2**z; res = 40075016.7/n/256
    if sigma_m: M = gaussian_filter(M, sigma_m/res)
    lat, lon = latlon(np.asarray(X,float), np.asarray(Z,float))
    px = ((lon+180)/360*n - x0)*256 - .5
    py = ((1-np.arcsinh(np.tan(np.radians(lat)))/math.pi)/2*n - y0)*256 - .5
    return map_coordinates(M, [py,px], order=1, mode="nearest") - COTA0
CELDA = 8.0
class Terreno:
    """Rejilla de 8 m; cada celda se parte por la diagonal (0,0)-(1,1), igual que en el juego."""
    def __init__(s):
        d = np.load(D/"terreno.npz"); s.x0,s.z0,s.H = float(d["x0"]),float(d["z0"]),d["H"]
    def h(s, x, z):
        u=(np.asarray(x,float)-s.x0)/CELDA; v=(np.asarray(z,float)-s.z0)/CELDA
        i=np.clip(np.floor(u).astype(int),0,s.H.shape[1]-2); j=np.clip(np.floor(v).astype(int),0,s.H.shape[0]-2)
        a=u-i; b=v-j; H=s.H; p=H[j,i]; q=H[j,i+1]; r=H[j+1,i]; t=H[j+1,i+1]
        return np.where(a>=b, p+(q-p)*a+(t-q)*b, p+(t-r)*a+(r-p)*b)

def triangular(gs):
    """Triangulos (n,3,2) de una lista de poligonos; si uno degenerado hace fallar el lote, se trata aparte."""
    import shapely
    gs=np.array(list(gs),object)
    if not len(gs): return np.zeros((0,3,2))
    try: t=shapely.get_parts(shapely.constrained_delaunay_triangles(gs))
    except Exception:
        if len(gs)>1: m=len(gs)//2; return np.concatenate([triangular(gs[:m]),triangular(gs[m:])])
        g=gs[0]; t=None
        for arreglo in (lambda: shapely.make_valid(g), lambda: g.buffer(0), lambda: g.simplify(.02).buffer(.005,join_style="mitre")):
            try:
                q=[k for k in shapely.get_parts([arreglo()]) if k.geom_type=="Polygon" and k.area>.02]
                t=shapely.get_parts(shapely.constrained_delaunay_triangles(np.array(q,object))) if q else np.array([],object); break
            except Exception: continue
        if t is None:
            if g.area>1: print("  aviso: poligono sin triangular",round(g.area,2),"m2")
            return np.zeros((0,3,2))
    return shapely.get_coordinates(t).reshape(-1,4,2)[:,:3] if len(t) else np.zeros((0,3,2))
