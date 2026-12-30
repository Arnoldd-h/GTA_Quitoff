"""Paso 4 de una persona: compone las texturas de origen (piel, pelo, ropa y zapatos) sobre los recursos CC0 de MakeHuman.
Uso (Python del sistema): python blender/scripts/personas_piel.py p01 [piel|pelo|ropa]      Lee <id>_piel.npz ; deja en blender/trabajo <id>_*_c.png (color), <id>_piel_h.png (relieve) y <id>_piel_r.png (rugosidad)
Cada detalle se ubica por la posicion real del punto en la cara: se pasa la malla al mapa UV y se trabaja en metros, asi sirve para cualquier rostro."""
import sys, os, pathlib, numpy as np, cv2
from numba import njit
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from personas_fichas import FICHAS
RAIZ = pathlib.Path(__file__).resolve().parents[2]; TRAB = RAIZ / "blender" / "trabajo"; MH = pathlib.Path(os.environ.get("QUITO_TOOLS", RAIZ.parents[1] / "Tools")) / "makehuman-assets" / "datos"
N = 4096


def lee(p):      # con rutas que llevan espacios o acentos cv2.imread falla en Windows
    a = cv2.imdecode(np.fromfile(str(p), np.uint8), cv2.IMREAD_UNCHANGED); assert a is not None, p; return cv2.cvtColor(a, cv2.COLOR_BGRA2RGBA if a.ndim == 3 and a.shape[2] == 4 else cv2.COLOR_BGR2RGB) if a.ndim == 3 else a
def guarda(p, a): a = cv2.cvtColor(a, cv2.COLOR_RGBA2BGRA if a.shape[2] == 4 else cv2.COLOR_RGB2BGR) if a.ndim == 3 else a; cv2.imencode(".png", a, [cv2.IMWRITE_PNG_COMPRESSION, 3])[1].tofile(str(p)); print("  ", pathlib.Path(p).name, a.shape)
def lin(c): c = np.maximum(np.asarray(c, np.float32), 0); return np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4).astype(np.float32)
def srgb(c): c = np.clip(c, 0, 1); return np.where(c <= .0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - .055).astype(np.float32)
def hexa(t): return lin(np.array(t, np.float32) / 255)
def paso(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def ruido(forma, s, g):
    """Ruido suave de desviacion 1 con manchas de s pixeles."""
    k = max(1, int(s / 3)); h, w = forma; a = g.standard_normal((h // k + 8, w // k + 8)).astype(np.float32); a = cv2.GaussianBlur(a, (0, 0), s / k); a = cv2.resize(a, (w + 8 * k, h + 8 * k), interpolation=cv2.INTER_CUBIC)[:h, :w] if k > 1 else a[:h, :w]; return a / a.std()


@njit(cache=True, fastmath=True)
def _pinta(uv, val, n, x0, y0, sal, hay):
    for t in range(len(uv)):
        ax = uv[t, 0, 0] * n - x0 - .5; ay = (1 - uv[t, 0, 1]) * n - y0 - .5; bx = uv[t, 1, 0] * n - x0 - .5; by = (1 - uv[t, 1, 1]) * n - y0 - .5; cx = uv[t, 2, 0] * n - x0 - .5; cy = (1 - uv[t, 2, 1]) * n - y0 - .5
        D = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay)
        if abs(D) < 1e-12: continue
        for j in range(max(0, int(np.floor(min(ay, by, cy)))), min(sal.shape[0], int(np.ceil(max(ay, by, cy))) + 1)):
            for i in range(max(0, int(np.floor(min(ax, bx, cx)))), min(sal.shape[1], int(np.ceil(max(ax, bx, cx))) + 1)):
                u = ((bx - i) * (cy - j) - (cx - i) * (by - j)) / D; v = ((cx - i) * (ay - j) - (ax - i) * (cy - j)) / D; w = 1 - u - v
                if u < -.02 or v < -.02 or w < -.02: continue
                hay[j, i] = 1
                for k in range(sal.shape[2]): sal[j, i, k] = u * val[t, 0, k] + v * val[t, 1, k] + w * val[t, 2, k]


def mapa(uv, val, n=N, caja=None):
    """Lleva un dato por vertice de triangulo al mapa UV. caja: (x0, y0, x1, y1) en pixeles."""
    x0, y0, x1, y1 = caja or (0, 0, n, n); s = np.zeros((y1 - y0, x1 - x0, val.shape[2]), np.float32); h = np.zeros(s.shape[:2], np.uint8); _pinta(uv.astype(np.float64), val.astype(np.float64), n, x0, y0, s, h); return s, h > 0


def rellena(a, hay):
    """Fuera de las islas repite el pixel valido mas cercano, para que no asome el fondo en las costuras."""
    _, l = cv2.distanceTransformWithLabels((~hay).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); q = np.zeros(l.max() + 1, np.int64); q[l[hay]] = np.flatnonzero(hay); return a.reshape(-1, *a.shape[2:])[q[l]]


@njit(cache=True, fastmath=True)
def _trazos(img, h, X, Y, dx, dy, lar, col, al, alt, curva):
    """Pelos cortos: lineas de un pixel que se afinan hacia la punta."""
    H, W = img.shape[:2]
    for q in range(len(X)):
        x, y, a, b = X[q], Y[q], dx[q], dy[q]; n = int(lar[q] * 2)
        for k in range(n):
            t = k / max(1, n); f = al[q] * (1 - t * t); i, j = int(x), int(y); u, v = x - i, y - j
            if 0 <= i < W - 1 and 0 <= j < H - 1:
                for ii, jj, w in ((i, j, (1 - u) * (1 - v)), (i + 1, j, u * (1 - v)), (i, j + 1, (1 - u) * v), (i + 1, j + 1, u * v)):
                    g = f * w
                    for c in range(3): img[jj, ii, c] += (col[q, c] - img[jj, ii, c]) * g
                    h[jj, ii] += alt * g * .5
            x += a * .5; y += b * .5; a2 = a - b * curva[q]; b = b + a * curva[q]; a = a2


def isla(T, UV, marca):
    """Triangulos de la pieza del mapa UV donde mas pesa 'marca' (por vertice)."""
    c = np.round(UV.reshape(-1, 2) * 20000).astype(np.int64); _, i = np.unique(np.column_stack([T.ravel(), c]), axis=0, return_inverse=True); i = i.reshape(-1, 3); m = i.max() + 1
    _, l = connected_components(coo_matrix((np.ones(len(i) * 2), (np.r_[i[:, 0], i[:, 1]], np.r_[i[:, 1], i[:, 2]])), shape=(m, m)), directed=False); t = l[i[:, 0]]; return t == np.bincount(t, marca[T].sum(1)).argmax()


def muestras(d, n, tex, k, g):
    """Puntos repartidos sobre una malla con su color y su transparencia: sirve para proyectar pelo y cejas sobre la piel."""
    X, T, UV = d[n + "_x"], d[n + "_t"], d[n + "_uv"]; P = X[T]; ar = np.linalg.norm(np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]), axis=1); i = g.choice(len(T), k, p=ar / ar.sum()); r1, r2 = np.sqrt(g.random(k)), g.random(k); w = np.stack([1 - r1, r1 * (1 - r2), r1 * r2], 1).astype(np.float32)
    p = np.einsum("ni,nij->nj", w, P[i]); u = np.einsum("ni,nij->nj", w, UV[i]); H, W = tex.shape[:2]; c = tex[np.clip(((1 - u[:, 1]) * H).astype(int), 0, H - 1), np.clip((u[:, 0] * W).astype(int), 0, W - 1)].astype(np.float32) / 255; return p, c


def carpeta(tipo, n, que="diffuse"):
    q = [p for p in sorted((MH / tipo / n).glob("*.png")) if que in p.name] or [p for p in sorted((MH / tipo / n).glob("*.png"))]; return q[0]


# ---------------------------------------------------------------- piel
def piel(ide, f, d):
    q = f["piel"]; g = np.random.default_rng(q["semilla"]); me = sum(lee(carpeta("skins", n)).astype(np.float32)[..., :3] * k for n, k in q["mezcla"].items()); T, UV = d["cuerpo_t"], d["cuerpo_uv"]; X, NO = d["cuerpo_x"], d["cuerpo_n"]; z = {n: d["z_" + n] for n in ("lips", "ears", "scalp", "fingernails", "head", "hand_l", "hand_r")}
    ojo = d["ojos"]; he = abs(ojo[0, 0] - ojo[1, 0]) / 2; ze = ojo[:, 2].mean(); lab = X[z["lips"] > .5]; zl = lab[:, 2].mean(); oreja = X[z["ears"] > .5]; yo = oreja[:, 1].mean(); cab = z["head"] > .5
    # caja de la cabeza en el mapa
    tc = isla(T, UV, z["ears"]); u = UV[tc].reshape(-1, 2); x0, x1 = int(max(0, u[:, 0].min() * N - 12)), int(min(N, u[:, 0].max() * N + 12)); y0, y1 = int(max(0, (1 - u[:, 1].max()) * N - 12)), int(min(N, (1 - u[:, 1].min()) * N + 12)); caja = (x0, y0, x1, y1); print("  caja de la cabeza", caja)
    val = np.concatenate([X, NO, z["lips"][:, None], z["ears"][:, None], z["scalp"][:, None]], 1)[T[tc]]; M, hay = mapa(UV[tc], val, N, caja); P, Nn, lips, ears = M[..., :3], M[..., 3:6], M[..., 6], M[..., 7]
    A = np.degrees(np.arctan2(np.abs(P[..., 0]), -(P[..., 1] - yo))); v = (P[..., 2] - ze) / (ze - zl); uu = P[..., 0] / he; au = np.abs(uu); lips = cv2.GaussianBlur(lips, (0, 0), 3); forma = A.shape
    # tono: se lleva la media de la cara al color de la ficha, sin perder la variacion de la foto
    e = N // me.shape[0]; cara = hay & (A < 50) & (v > -1.4) & (v < 1.1) & (lips < .1); c2 = me[y0 // e:(y1 + e - 1) // e, x0 // e:(x1 + e - 1) // e] / 255; cc = lin(cv2.resize(c2, (c2.shape[1] * e, c2.shape[0] * e), interpolation=cv2.INTER_CUBIC)[y0 % e:y0 % e + forma[0], x0 % e:x0 % e + forma[1]]); r = hexa(q["tono"]) / cc[cara].mean(0); print("  tono x", r.round(2))
    fondo = lin(me / 255) * r; L = cv2.cvtColor(np.clip(me, 0, 255).astype(np.uint8), cv2.COLOR_RGB2GRAY).astype(np.float32) / 255; alto = (L - cv2.GaussianBlur(L, (0, 0), 3.5)) * 1.1 + (L - cv2.GaussianBlur(L, (0, 0), 12)) * .35      # la foto ya trae poros, venas y nudillos: de ahi sale el relieve, en mm
    fondo = cv2.resize(fondo, (N, N), interpolation=cv2.INTER_CUBIC); alto = cv2.resize(alto, (N, N), interpolation=cv2.INTER_CUBIC); rug = np.full((N, N), .52, np.float32); rug += cv2.resize(ruido((N // 4, N // 4), 5, g), (N, N)) * .025
    c = cc * r; h = alto[y0:y1, x0:x1].copy(); R = rug[y0:y1, x0:x1]
    # manchas de color: sangre en nariz, mejillas y orejas; ojeras; frente tostada
    mix = lambda c, k, m: c * (1 + (np.array(k, np.float32) - 1) * m[..., None]); na = np.exp(-(uu / .42) ** 2 - ((v + .52) / .20) ** 2) * (A < 40); me_ = np.exp(-((au - 1.35) / .55) ** 2 - ((v + .45) / .28) ** 2); man = ruido(forma, 60, g)
    c = mix(c, (1.08, .91, .89), np.clip(na * .5 + me_ * (.55 + .2 * man) + ears * .35, 0, 1)); oj = np.exp(-((au - 1.0) / .42) ** 2 - ((v + .20) / .10) ** 2); c = mix(c, (.80, .76, .80), oj * .55); c = mix(c, (.93, .90, .87), paso(.45, .9, v) * (A < 75) * .6); c *= (1 + ruido(forma, 90, g) * .025 + ruido(forma, 14, g) * .018)[..., None]
    # arrugas: (centro, media anchura en u), linea v(u), ancho y hondo en mm
    mm = 1000 * (ze - zl); surco = np.zeros(forma, np.float32); k = q["arrugas"]; ond = lambda s, a: ruido(forma, s, g) * a
    for j, (vv, an, ho) in enumerate(((.72, 1.25, .34), (.90, 1.45, .42), (1.08, 1.35, .36), (1.25, 1.1, .22))):
        dv = (v - vv - .035 * np.cos(uu * 1.7 + j) + ond(70, .010)) * mm; surco += ho * np.exp(-(dv / .62) ** 2) * (1 - paso(an * .6, an, au)) * (.6 + .4 * np.sin(uu * 5 + 2 * j) ** 2)
    for lado in (1, -1):
        du = (uu * lado - .20 - .05 * (v - .42) + ond(50, .008)) * he * 1000; surco += .34 * np.exp(-(du / .6) ** 2) * paso(.24, .34, v) * (1 - paso(.44, .60, v)) * .8; px, pz = (uu * lado - 1.52) * he * 1000, v * mm
        for an, ho in ((24, .30), (4, .36), (-16, .34), (-34, .24)):      # patas de gallo
            a = np.radians(an); t = px * np.cos(a) + pz * np.sin(a); s = -px * np.sin(a) + pz * np.cos(a) + .012 * t * t; surco += ho * np.exp(-(s / .5) ** 2) * paso(0, 3, t) * (1 - paso(9, 17, t))
        t = (uu * lado - .55) / .9; surco += .26 * np.exp(-(((v + .30 + .10 * np.sin(np.clip(t, 0, 1) * np.pi) * -1) * mm) / .7) ** 2) * paso(0, .2, t) * (1 - paso(.7, 1, t))      # bolsa del ojo
        arco = np.clip((-v - .42) / .78, 0, 1)
        l = .58 + (.61 + lado * .026) * np.sin(arco * 1.84) + .012 * np.sin(11*arco+lado)
        surco += .23 * np.exp(-(((uu * lado - l) * he * 1000 + ond(40, .20)) / 1.15) ** 2) * paso(.43, .62, -v) * (1 - paso(.82, 1.19, -v))
    cu = (P[..., 2] - (ze - 3.05 * (ze - zl))) * 1000
    for dz in (0, 17): surco += .22 * np.exp(-((cu - dz + 2 * np.cos(uu)) / .9) ** 2) * (A < 80)      # cuello
    surco *= k * hay; h -= surco; c *= (1 - np.clip(surco * .55, 0, .4))[..., None] ** np.array((.8, 1.1, 1.2), np.float32)
    # poros
    po = ruido(forma, 1.6, g); zona = np.clip(na + me_ * .9 + np.exp(-(uu / .9) ** 2 - ((v - .8) / .35) ** 2) * .5 + .25, 0, 1); h += np.minimum(po + .4, 0) * .05 * zona; c *= (1 + np.minimum(po + .6, 0) * .035 * zona)[..., None]
    # manchas del sol y lunares
    ca = np.argwhere(cara & (lips < .02)); s_ = N / 4096
    for n, rad, al in ((26, (2, 6), (.10, .28)), (4, (3, 5), (.45, .7))):
        for j, i in ca[g.choice(len(ca), n)]:
            rr = g.uniform(*rad) * s_; a = g.uniform(*al); w = int(rr * 3) + 1; yy, xx = np.mgrid[max(0, j - w):min(forma[0], j + w + 1), max(0, i - w):min(forma[1], i + w + 1)]; m = np.exp(-(((yy - j) ** 2 + (xx - i) ** 2) / rr ** 2) ** 1.6) * a; c[yy, xx] *= 1 - m[..., None] * np.array((.45, .60, .68), np.float32)
    # labios: menos rosa que en la foto
    ll = np.clip(lips * 1.3, 0, 1)[..., None]; g_ = c.mean(2, keepdims=True); c = c * (1 - ll) + ll * ((c * .72 + g_ * .28) * np.array((.98, .80, .72), np.float32))
    # Sombra en las comisuras y el interior de la boca. Evitar la franja clara del mapa base.
    comisura = paso(.52,.79,au) * (1-paso(.83,1.12,au)) * np.exp(-((v+1.)/.065)**2) * (A<36)
    c *= (1-.45*comisura)[...,None]
    R += .28*comisura
    # barba: por debajo de una linea que baja de la patilla a la comisura
    lim = np.interp(A, (0, 12, 20, 34, 50, 65, 78, 88, 96), (-.62, -.60, -.84, -.92, -.76, -.46, -.08, .22, .30)); D = paso(0, .20, lim - v) * (1 - paso(2.0, 2.9, -v)) * (1 - paso(92, 102, A)) * (1 - np.clip(cv2.GaussianBlur(lips, (0, 0), 5) * 2.2, 0, 1)) * hay; D *= np.clip(.72 + .20 * ruido(forma, 30, g), 0, 1.1) * (1 - .45 * np.exp(-((A - 27) / 7) ** 2) * paso(-1.5, -1.0, v)); D = np.clip(D * q["barba"], 0, 1)
    c = c * (1 - D[..., None] * .34) + D[..., None] * .34 * np.array((.10, .092, .088), np.float32)
    gz = np.stack([cv2.Sobel(P[..., 2], cv2.CV_32F, 1, 0, ksize=5), cv2.Sobel(P[..., 2], cv2.CV_32F, 0, 1, ksize=5)], -1); gz /= np.maximum(1e-9, np.linalg.norm(gz, axis=-1))[..., None]
    def pelos(prob, largo, alfa, canas, alt, giro=.45):
        j, i = np.nonzero(g.random(forma) < prob); n = len(j); a = g.normal(0, giro, n); dx, dy = -gz[j, i, 0], -gz[j, i, 1]; dx, dy = dx * np.cos(a) - dy * np.sin(a), dx * np.sin(a) + dy * np.cos(a); co = np.where((g.random(n) < canas)[:, None], np.array((.30, .28, .26)), np.array((.022, .017, .014)) * g.uniform(.6, 1.8, (n, 1))); _trazos(c, h, i + g.random(n), j + g.random(n), dx, dy, g.uniform(*largo, n), co.astype(np.float64), g.uniform(*alfa, n), alt, g.normal(0, .02, n)); return n
    c = c.astype(np.float32).copy(); nb = pelos(D * .034, (2, 6), (.45, .85), q["canas"] * .8, .05)
    # cejas: el recurso trae la forma; se proyecta sobre la piel y se le agregan pelos sueltos
    p, tx = muestras(d, "cejas", lee(MH / "eyebrows" / q["cejas"] / (q["cejas"] + ".png")), 500000, g); zc = hay & (A < 62) & (v > .1) & (v < 1.1); j, i = np.nonzero(zc); di, k_ = cKDTree(p).query(P[j, i], distance_upper_bound=.006, workers=-1); ok = np.isfinite(di); a = np.zeros(forma, np.float32); a[j[ok], i[ok]] = tx[k_[ok], 3] * (1 - paso(.0035, .006, di[ok])); a = np.clip(cv2.GaussianBlur(a, (0, 0), 1.4) * 1.25, 0, 1); c = c * (1 - .86 * a[..., None]) + .86 * a[..., None] * np.array((.026, .021, .017), np.float32); ce = np.clip(cv2.GaussianBlur(a, (0, 0), 6) * 1.5, 0, 1); lado = np.sign(P[..., 0]); gz0 = gz.copy(); gx = np.stack([cv2.Sobel(P[..., 0], cv2.CV_32F, 1, 0, ksize=5), cv2.Sobel(P[..., 0], cv2.CV_32F, 0, 1, ksize=5)], -1); gx /= np.maximum(1e-9, np.linalg.norm(gx, axis=-1))[..., None]; gz = -(gx * lado[..., None] * .92 + gz0 * .32); nc = pelos(ce * .10, (9, 20), (.55, .95), q["canas"] * .22, .06, .20); gz = gz0
    # raiz del pelo: bajo el corte, el cuero cabelludo va oscuro y la linea de la frente se deshace en pelos
    p, tx = muestras(d, "pelo", lee(carpeta("hair", f["pelo"]["de"])), 400000, g); p = p[tx[:, 3] > .45]; j, i = np.nonzero(hay); di, _ = cKDTree(p).query(P[j, i], distance_upper_bound=.03, workers=-1); ra = np.zeros(forma, np.float32); ra[j, i] = 1 - paso(.005, .020, np.where(np.isfinite(di), di, 9)); ra = cv2.GaussianBlur(ra, (0, 0), 9) * (1 - .85 * np.clip(ears, 0, 1)) * (1 - .97 * (1 - paso(52, 76, A + 5 * man)) * (1 - paso(.95, 1.45, v + .06 * man))); pc = np.array(f["pelo"].get("color", (.020, .016, .014)), np.float32); c = c * (1 - .80 * ra[..., None]) + .80 * ra[..., None] * pc; np_ = pelos(ra * (1 - ra) * .16, (6, 16), (.4, .8), q["canas"] * .10, .05, .5); print("  pelos: barba", nb, "cejas", nc, "borde", np_)
    # brillo
    R += -.12 * np.clip(na + np.exp(-(uu / 1.1) ** 2 - ((v - .75) / .4) ** 2) * .7, 0, 1) - .13 * lips + .05 * D + .10 * ra + np.clip(surco, 0, .4) * .15
    b = paso(0, 10, cv2.distanceTransform(hay.astype(np.uint8), cv2.DIST_L2, 3))[..., None]; fondo[y0:y1, x0:x1] = np.where(hay[..., None], c, fondo[y0:y1, x0:x1]); alto[y0:y1, x0:x1] = np.where(hay, h, alto[y0:y1, x0:x1]); rug[y0:y1, x0:x1] = R
    # manos: algo mas tostadas y con nudillos marcados
    w = (z["hand_l"] + z["hand_r"])[:, None][T]; tm = w.max(1)[:, 0] > .02; W, hm = mapa(UV[tm], w[tm], N // 4); W = cv2.resize(cv2.GaussianBlur(W, (0, 0), 3), (N, N)); fondo *= (1 - .10 * np.clip(W, 0, 1))[..., None]; alto *= 1 + .6 * np.clip(W, 0, 1)
    guarda(TRAB / f"{ide}_piel_c.png", (srgb(fondo) * 255 + g.random((N, N, 1), np.float32)).clip(0, 255).astype(np.uint8)); guarda(TRAB / f"{ide}_piel_h.png", ((alto / 2 + .5).clip(0, 1) * 65535).astype(np.uint16)); guarda(TRAB / f"{ide}_piel_r.png", (cv2.resize(rug, (N // 2, N // 2), interpolation=cv2.INTER_AREA).clip(.05, 1) * 255).astype(np.uint8))


# ---------------------------------------------------------------- pelo: el recurso pone los mechones; el color y las canas, la ficha
def pelo(ide, f, d):
    q = f["pelo"]; g = np.random.default_rng(f["piel"]["semilla"] + 1); t = lee(carpeta("hair", q["de"])); n = t.shape[0]; a = t[..., 3].astype(np.float32) / 255; L = lin(t[..., :3].astype(np.float32) / 255).mean(2); m = a > .3; b = cv2.GaussianBlur(L * m, (0, 0), 40) / np.maximum(.02, cv2.GaussianBlur(m.astype(np.float32), (0, 0), 40)); s = np.clip(L / np.maximum(b, 1e-3), .15, 3.2); P, hay = mapa(d["pelo_uv"], d["pelo_x"][d["pelo_t"]], n)
    base = np.array(q.get("color", (.020, .016, .014)), np.float32)
    ze = d["ojos"][:, 2].mean()
    sien = (1-paso(ze+.035,ze+.095,P[...,2])) * paso(.045,.065,np.abs(P[...,0]))
    k = np.clip((sien * 1.1 + .16) * f["piel"]["canas"], 0, 1)
    # Canas finas siguiendo la textura de los mechones, sin grandes zonas plateadas.
    fibra = s - cv2.GaussianBlur(s, (0, 0), 3)
    hebra = cv2.GaussianBlur(ruido((n,n), 1., g), (3,13), .5, sigmaY=3)
    cana = paso(.10,.59,fibra + .18*hebra) * k
    c = base * (.48 + .85*s[...,None]**1.25) + cana[...,None]*np.array((.30,.29,.28),np.float32)
    orilla = (1-paso(ze+.046,ze+.076,P[...,2])) * paso(.09,.13,-P[...,1])
    a *= 1 - orilla * paso(.0,1.,.50-hebra-.65*fibra) * .92
    guarda(TRAB / f"{ide}_pelo_c.png", np.dstack([(srgb(c) * 255), a * 255]).clip(0, 255).astype(np.uint8))


# ---------------------------------------------------------------- ropa
def cuadros(P, q):
    """Tela a cuadros: franjas a lo ancho y a lo largo, en metros. q: base y lista de (color, paso, ancho, corrimiento, fuerza)."""
    c = np.tile(hexa(q["base"]), (*P.shape[:2], 1)); x, z = P[..., 0], P[..., 2]
    for col, pa, an, co, fu in q["franjas"]:
        for e in (x, z): t = np.abs((e / pa + co) % 1 - .5) * pa; w = (1 - paso(an * .5 - .0006, an * .5 + .0006, t)) * fu; c = c * (1 - .5 * w[..., None]) + .5 * w[..., None] * hexa(col)
    return c


def ropa(ide, f, d):
    for p in [*f["prendas"], dict(n="zapatos", de=(f["zapatos"], 0), color=f.get("zapatos_color"))]:
        n = p["n"]; g = np.random.default_rng(sum(map(ord, n)) + f["piel"]["semilla"]); t = lee(carpeta("clothes", p["de"][0]))[..., :3]; k = t.shape[0]; P, hay = mapa(d[n + "_uv"], d[n + "_x"][d[n + "_t"]], k); c = lin(t.astype(np.float32) / 255); L = c @ np.array((.2126, .7152, .0722), np.float32); q = p.get("color") or {}; m = L[hay].mean()
        if "tinte" in q: v = np.clip(L / m, 0, 4) ** q.get("contraste", 1.); c = hexa(q["tinte"]) * v[..., None]
        if "cuadros" in q: v = np.clip(L / np.maximum(cv2.GaussianBlur(L, (0, 0), 25), 1e-3), .6, 1.4); c = cuadros(P, q["cuadros"]) * (1 + .25 * (v[..., None] - 1))
        c = c * np.array(q.get("por", (1, 1, 1)), np.float32); y = (c @ np.array((.2126, .7152, .0722), np.float32))[..., None]; c = y + (c - y) * q.get("viveza", 1.)
        c *= (1 + ruido((k, k), 70, g) * .035 + ruido((k, k), 9, g) * .02 + ruido((k, k), 1.3, g) * q.get("grano", .05))[..., None]; po = q.get("polvo", 0.) * (1 - paso(.02, q.get("polvo_alto", .16), P[..., 2])) * np.clip(.6 + .4 * ruido((k, k), 25, g), 0, 1.3); c = c * (1 - po[..., None]) + po[..., None] * np.array((.26, .22, .17), np.float32)
        guarda(TRAB / f"{ide}_{n}_c.png", (srgb(rellena(np.where(hay[..., None], c, 0).astype(np.float32), hay)) * 255).astype(np.uint8))


if __name__ == "__main__":
    ide = sys.argv[1]; que = sys.argv[2:] or ["piel", "pelo", "ropa"]; f = FICHAS[ide]; d = dict(np.load(TRAB / f"{ide}_piel.npz"))
    for q in que: print(q); {"piel": piel, "pelo": pelo, "ropa": ropa}[q](ide, f, d)
