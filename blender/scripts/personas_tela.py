"""Paso 2 de una persona: simula la ropa mientras el cuerpo pasa de la pose de partida a la de reposo, para que los pliegues los haga la tela.
Uso (Python del sistema, no el de Blender): python blender/scripts/personas_tela.py p01 [milimetros entre hilos, 8 si no se dice]
Lee blender/trabajo/<id>_tela.npz (lo escribe personas_cuerpo.py) y deja <id>_tela_sal.npz con la posicion final de cada vertice de cada prenda.
Dinamica por posiciones con pasos cortos: estiramiento, flexion, choque y roce con el cuerpo en movimiento y con las prendas de debajo, y choque de la tela consigo misma.
Se simula sobre una malla uniforme sacada de la prenda; los detalles finos (dobladillos, bolsillos, solapas) siguen a esa malla."""
import sys, time, json, pathlib, numpy as np
from numba import njit
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import dijkstra
W = pathlib.Path(__file__).resolve().parents[1] / "trabajo"

# estira, encoge y flexion van de 0 a 1 por pasada; grosor en metros; roce y freno sin unidad
TELAS = {
    "mezclilla": dict(estira=.95, encoge=.80, flexion=.10, grosor=.0035, roce=.55, freno=.985),
    "abrigo": dict(estira=.90, encoge=.75, flexion=.20, grosor=.0060, roce=.50, freno=.980),
    "camisa": dict(estira=.90, encoge=.70, flexion=.05, grosor=.0025, roce=.40, freno=.985),
    "punto": dict(estira=.70, encoge=.50, flexion=.12, grosor=.0045, roce=.60, freno=.975),
    "lana": dict(estira=.80, encoge=.60, flexion=.20, grosor=.0060, roce=.65, freno=.975),
}


# ---------------------------------------------------------------- fuerzas (compiladas)
@njit(fastmath=True, cache=True)
def distancias(x, w, e, l, k1, k2):
    """Devuelve cada hilo a su largo: k1 si esta estirado, k2 si esta comprimido."""
    for q in range(len(e)):
        a, b = e[q, 0], e[q, 1]; s = w[a] + w[b]
        if s == 0: continue
        d0 = x[b, 0] - x[a, 0]; d1 = x[b, 1] - x[a, 1]; d2 = x[b, 2] - x[a, 2]; L = (d0 * d0 + d1 * d1 + d2 * d2) ** .5 + 1e-12; c = L - l[q]; c *= (k1 if c > 0 else k2) / (L * s)
        p = c * w[a]; x[a, 0] += p * d0; x[a, 1] += p * d1; x[a, 2] += p * d2; p = c * w[b]; x[b, 0] -= p * d0; x[b, 1] -= p * d1; x[b, 2] -= p * d2


@njit(fastmath=True, cache=True)
def flexiones(x, w, b, K, k):
    """Lleva cada par de triangulos hacia el plano: suma de K_i x_i = 0 (flexion isometrica)."""
    for q in range(len(b)):
        s = 0.; v0 = v1 = v2 = 0.
        for i in range(4):
            j = b[q, i]; c = K[q, i]; v0 += c * x[j, 0]; v1 += c * x[j, 1]; v2 += c * x[j, 2]; s += w[j] * c * c
        if s < 1e-12: continue
        s = k[q] / s
        for i in range(4):
            j = b[q, i]; c = s * w[j] * K[q, i]; x[j, 0] -= c * v0; x[j, 1] -= c * v1; x[j, 2] -= c * v2


@njit(fastmath=True, cache=True)
def choque(x, xa, w, P, N, V, g, mu):
    """Saca de debajo de la piel a cada vertice y frena lo que resbala. P, N: punto y normal del cuerpo mas cercanos; V: cuanto se movio ese punto en el paso."""
    for i in range(len(x)):
        if w[i] == 0: continue
        d = (x[i, 0] - P[i, 0]) * N[i, 0] + (x[i, 1] - P[i, 1]) * N[i, 1] + (x[i, 2] - P[i, 2]) * N[i, 2]
        if d >= g: continue
        h = min(g - d, .01)
        for c in range(3): x[i, c] += h * N[i, c]
        t0 = x[i, 0] - xa[i, 0] - V[i, 0]; t1 = x[i, 1] - xa[i, 1] - V[i, 1]; t2 = x[i, 2] - xa[i, 2] - V[i, 2]; n = t0 * N[i, 0] + t1 * N[i, 1] + t2 * N[i, 2]; t0 -= n * N[i, 0]; t1 -= n * N[i, 1]; t2 -= n * N[i, 2]
        T = (t0 * t0 + t1 * t1 + t2 * t2) ** .5
        if T > 1e-12: f = min(1., mu * h / T + mu * .06); x[i, 0] -= f * t0; x[i, 1] -= f * t1; x[i, 2] -= f * t2


@njit(fastmath=True, cache=True)
def correa(x, g, w, L):
    """La prenda se lleva puesta: ningun punto se aleja mas de L de donde lo tendria el esqueleto."""
    for i in range(len(x)):
        d0 = x[i, 0] - g[i, 0]; d1 = x[i, 1] - g[i, 1]; d2 = x[i, 2] - g[i, 2]; d = (d0 * d0 + d1 * d1 + d2 * d2) ** .5
        if d > L[i] and w[i] > 0: f = .5 * (1 - L[i] / d); x[i, 0] -= f * d0; x[i, 1] -= f * d1; x[i, 2] -= f * d2


@njit(fastmath=True, cache=True)
def propia(x, w, x0, r):
    """Separa los vertices que se acercan a menos de r sin ser vecinos en la prenda extendida."""
    n = len(x); m = 1
    while m < 2 * n: m *= 2
    cab = np.full(m, -1, np.int64); sig = np.empty(n, np.int64); C = np.empty((n, 3), np.int64); ir = 1. / r; r2 = r * r; lim = (2.2 * r) ** 2
    for i in range(n):
        for c in range(3): C[i, c] = int(np.floor(x[i, c] * ir))
        h = (C[i, 0] * 73856093 ^ C[i, 1] * 19349663 ^ C[i, 2] * 83492791) & (m - 1); sig[i] = cab[h]; cab[h] = i
    for i in range(n):
        for a in range(-1, 2):
            for b in range(-1, 2):
                for c in range(-1, 2):
                    j = cab[((C[i, 0] + a) * 73856093 ^ (C[i, 1] + b) * 19349663 ^ (C[i, 2] + c) * 83492791) & (m - 1)]
                    while j >= 0:
                        if j > i:
                            d0 = x[j, 0] - x[i, 0]; d1 = x[j, 1] - x[i, 1]; d2 = x[j, 2] - x[i, 2]; D = d0 * d0 + d1 * d1 + d2 * d2
                            if D < r2 and w[i] + w[j] > 0:
                                q = (x0[j, 0] - x0[i, 0]) ** 2 + (x0[j, 1] - x0[i, 1]) ** 2 + (x0[j, 2] - x0[i, 2]) ** 2
                                if q > lim:
                                    L = D ** .5 + 1e-9; s = .5 * (r - L) / L / (w[i] + w[j]); x[i, 0] -= s * w[i] * d0; x[i, 1] -= s * w[i] * d1; x[i, 2] -= s * w[i] * d2; x[j, 0] += s * w[j] * d0; x[j, 1] += s * w[j] * d1; x[j, 2] += s * w[j] * d2
                        j = sig[j]


# ---------------------------------------------------------------- mallas
def triangula(q):
    t = q[:, 3] < 0; c = q[~t]; return np.concatenate([c[:, [0, 1, 2]], c[:, [0, 2, 3]], q[t][:, :3]])


def aristas(T): return np.unique(np.sort(np.concatenate([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]), 1), axis=0)


def normales(x, t):
    n = np.cross(x[t[:, 1]] - x[t[:, 0]], x[t[:, 2]] - x[t[:, 0]]); i = t.T.ravel(); N = np.stack([np.bincount(i, np.tile(n[:, c], 3), len(x)) for c in range(3)], 1)
    return N / np.maximum(1e-12, np.linalg.norm(N, axis=1))[:, None]


def orillas(T):
    """Bordes de la prenda como listas de vertices en orden (cerradas si el primero se repite al final)."""
    e = np.concatenate([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]); _, i, n = np.unique(np.sort(e, 1), axis=0, return_index=True, return_counts=True); sig = {}
    for a, b in e[i[n == 1]].tolist(): sig.setdefault(a, []).append(b)
    R = []
    while sig:
        a = next(iter(sig)); c = [a]
        while c[-1] in sig:
            q = sig[c[-1]]; b = q.pop()
            if not q: del sig[c[-1]]
            c.append(b)
            if b == a: break
        if len(c) > 2: R.append(c)
    return R


def remalla(x, T, paso, vueltas=14):
    """Malla uniforme sobre la prenda: reparte puntos a la misma distancia y los une con sus vecinos (Voronoi sobre la propia tela). Las orillas llevan
    sus propios puntos, a distancia regular, para que el borde salga limpio. Devuelve que vertices se quedan y los triangulos entre ellos."""
    ar = np.linalg.norm(np.cross(x[T[:, 1]] - x[T[:, 0]], x[T[:, 2]] - x[T[:, 0]]), axis=1) / 2; av = np.bincount(T.T.ravel(), np.tile(ar / 3, 3), len(x)) + 1e-12
    e = aristas(T); L = np.linalg.norm(x[e[:, 0]] - x[e[:, 1]], axis=1) + 1e-9; G = coo_matrix((L, (e[:, 0], e[:, 1])), shape=(len(x),) * 2).tocsr(); fijo, due = [], {}
    for c in orillas(T):
        q = np.array(c); l = np.r_[0, np.cumsum(np.linalg.norm(x[q[1:]] - x[q[:-1]], axis=1))]; n = max(3, round(l[-1] / paso)); m = np.linspace(0, l[-1], n + 1)[:-1] if c[0] == c[-1] else np.linspace(0, l[-1], n + 1); k = np.unique(np.abs(l[:, None] - m[None]).argmin(0)); fijo += q[k].tolist()
        D = np.abs(l[:, None] - l[k][None]); D = np.minimum(D, l[-1] - D) if c[0] == c[-1] else D
        for v, j in zip(c, D.argmin(1)): due[v] = int(q[k[j]])
    fijo = np.unique(np.array(fijo, np.int64)); borde = dijkstra(G, directed=False, indices=np.array(list(due)), min_only=True) if due else np.full(len(x), 9.); libre = np.where(borde > .75 * paso, av, 0); n = int(libre.sum() / (paso * paso * .866)); sem = np.random.default_rng(5).choice(len(x), min(n, int((libre > 0).sum())), replace=False, p=libre / libre.sum())
    for k in range(vueltas + 1):
        S = np.unique(np.concatenate([fijo, sem])); _, _, de = dijkstra(G, directed=False, indices=S, min_only=True, return_predecessors=True); inv = np.full(len(x), -1); inv[S] = np.arange(len(S)); ok = de >= 0; et = np.where(ok, inv[np.maximum(de, 0)], -1)
        if k == vueltas: break
        i = np.flatnonzero(ok); c = np.stack([np.bincount(et[i], av[i] * x[i, a], len(S)) for a in range(3)], 1) / np.maximum(1e-12, np.bincount(et[i], av[i], len(S)))[:, None]; dc = np.linalg.norm(x[i] - c[et[i]], axis=1) + 9. * (borde[i] <= .75 * paso)
        o = np.lexsort((dc, et[i])); i = i[o]; q = i[np.r_[True, et[i][1:] != et[i][:-1]]]; sem = q[(borde[q] > .75 * paso) & ~np.isin(S[et[q]], fijo)]
    for v, d in due.items(): et[v] = inv[d]
    t = et[T]; t = t[(t >= 0).all(1) & (t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2])]; _, u = np.unique(np.sort(t, 1), axis=0, return_index=True); t = t[u]; us = np.unique(t); inv = np.full(len(S), -1); inv[us] = np.arange(len(us)); return S[us], inv[t], ar.sum()


def pares(T):
    """Triangulos vecinos (solo donde se juntan exactamente dos): los dos vertices de la arista y los dos opuestos."""
    h = {}
    for a, b, d in T.tolist():
        for i, j, k in ((a, b, d), (b, d, a), (d, a, b)): h.setdefault((i, j) if i < j else (j, i), []).append(k)
    return np.array([(i, j, *o) for (i, j), o in h.items() if len(o) == 2 and o[0] != o[1]], np.int64)


def pesos_flexion(x, b):
    x0, x1, x2, x3 = (x[b[:, i]] for i in range(4)); e0, e1, e2, e3, e4 = x1 - x0, x2 - x0, x3 - x0, x2 - x1, x3 - x1
    cot = lambda u, v: (u * v).sum(1) / np.maximum(1e-9, np.linalg.norm(np.cross(u, v), axis=1))
    a, c, d, e = cot(e0, e1), cot(e0, e2), cot(-e0, e3), cot(-e0, e4); K = np.stack([d + e, a + c, -a - d, -c - e], 1); return K, np.clip(5 / np.abs(np.stack([a, c, d, e], 1)).max(1), 0, 1)      # los pesos suman cero: no se recortan. Los triangulos muy finos cuentan menos


def pega(y, x0, x1, t, k=10):
    """Lleva los puntos y, colocados respecto de la prenda en x0, a donde quedo esa prenda en x1. Cada punto de la prenda aporta su giro (el que mejor lleva sus vecinos
    de una posicion a la otra) y se mezclan los cercanos: los detalles finos giran con la tela sin deformarse."""
    x0, x1 = x0.astype(np.float64), x1.astype(np.float64); e = aristas(t); e = np.concatenate([e, e[:, ::-1]]); C = lambda f: np.stack([np.bincount(e[:, 0], f[:, i], len(x0)) for i in range(9)], 1)
    M = C(np.einsum("ni,nj->nij", x1[e[:, 1]] - x1[e[:, 0]], x0[e[:, 1]] - x0[e[:, 0]]).reshape(-1, 9)); n0, n1 = normales(x0, t), normales(x1, t); M = M + C(M[e[:, 1]]) * .5; M += np.einsum("ni,nj->nij", n1, n0).reshape(-1, 9) * np.trace(M.reshape(-1, 3, 3), axis1=1, axis2=2)[:, None] * .3
    U, _, V = np.linalg.svd(M.reshape(-1, 3, 3)); d = np.linalg.det(U @ V); U[:, :, 2] *= d[:, None]; R = U @ V
    d, i = cKDTree(x0).query(y, k=k); s = d[:, -1:] + 1e-6; w = (1 - np.minimum(1, d / s) ** 2) ** 2 + 1e-9; w /= w.sum(1)[:, None]; return ((x1[i] + np.einsum("nkij,nkj->nki", R[i], y[:, None] - x0[i])) * w[..., None]).sum(1).astype(np.float32)


class Solido:
    """Lo que la tela no puede atravesar: el cuerpo, los zapatos o la prenda de debajo. X: posiciones por cuadro."""
    def __init__(s, X, T, engrosa=None):
        X = X.astype(np.float64)
        if engrosa is not None: X = np.stack([x + normales(x, triangula(T)) * engrosa[:, None] for x in X])
        if T.shape[1] == 4:      # cuadrilateros: cada uno aporta tambien su centro, para que la piel quede el doble de densa
            q = T[T[:, 3] >= 0]; n = X.shape[1]; c = np.arange(len(q)) + n; X = np.concatenate([X, X[:, q].mean(2)], 1); T = np.concatenate([T[T[:, 3] < 0][:, :3]] + [np.stack([q[:, i], q[:, (i + 1) % 4], c], 1) for i in range(4)])
        s.X, s.T = X, T; s.libre = np.ones(X.shape[1], bool)
    def tapa(s, X, T):
        """Marca lo que queda debajo de otra prenda (X, T en el primer cuadro): la siguiente choca con esa prenda, no con la piel."""
        P = s.en(0); N = normales(P, s.T); d, i = cKDTree(X).query(P); s.libre &= ~((d < .035) & (np.einsum("nj,nj->n", X[i] - P, N) > -.001) & (np.einsum("nj,nj->n", normales(X, T)[i], N) > .3))
    def en(s, f):
        f = min(f, len(s.X) - 1); a = int(f); b = min(a + 1, len(s.X) - 1); return s.X[a] + (s.X[b] - s.X[a]) * (f - a)


# ---------------------------------------------------------------- simulacion
def simula(p, solidos, mov, quieto=45, pasos=12, vueltas=2, dt=1 / 60):
    """p: datos de la prenda. mov: cuadros que dura el movimiento del cuerpo. Devuelve la malla uniforme en cada cuadro y sus triangulos."""
    q = TELAS[p["tela"]]; G = p["guia"].astype(np.float64); T = triangula(p["caras"]); P = solidos[0].en(0); N = normales(P, solidos[0].T); c = G[0][T].mean(1); fn = np.cross(G[0][T[:, 1]] - G[0][T[:, 0]], G[0][T[:, 2]] - G[0][T[:, 0]]); fn /= np.maximum(1e-12, np.linalg.norm(fn, axis=1))[:, None]
    fuera = np.einsum("nj,nj->n", fn, N[cKDTree(P).query(c)[1]]) > -.25; T = T[fuera]      # el dobladillo mira hacia el cuerpo: no se simula, sigue a la cara de fuera
    sem, T, area = remalla(G[0], T, p["paso"]); G = G[:, sem]; x = G[0].copy(); x0 = x.copy(); cre, fija = p["crece"][sem], p["fija"][sem]; E, B = aristas(T), pares(T)
    e3 = np.sort(np.concatenate([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]), 1); u, c = np.unique(e3, axis=0, return_counts=True); orilla = np.unique(u[c == 1]); dd = np.linalg.norm(x[E[:, 0]] - x[E[:, 1]], axis=1); do = dijkstra(coo_matrix((dd, (E[:, 0], E[:, 1])), shape=(len(x),) * 2).tocsr(), directed=False, indices=orilla, min_only=True); borde = np.exp(-(np.minimum(do, 1) / .016) ** 2); cre = cre * (1 - borde)      # la orilla va cosida: mas rigida y sin tela de sobra
    eje = p["eje"][sem]; u = x0[E[:, 0]] - x0[E[:, 1]]; lE = np.linalg.norm(u, axis=1); u /= lE[:, None]; largo = np.einsum("nj,nj->n", u, .5 * (eje[E[:, 0]] + eje[E[:, 1]])) ** 2
    lE = lE * (1 + .5 * (cre[E[:, 0]] + cre[E[:, 1]]) * (.12 + .88 * largo)); K, fino = pesos_flexion(x0, B); kf = np.minimum(1, q["flexion"] * .5 * (1 + 2.5 * borde[B[:, 0]])) * fino; R = np.random.default_rng(3); o = R.permutation(len(E)); E, lE = E[o], lE[o]; o = R.permutation(len(B)); B, K, kf = B[o], K[o], kf[o]
    w = np.where(fija > .98, 0., 1.); esp = float(np.median(lE)); r = min(.8 * esp, 2.2 * q["grosor"] + .002); v = np.zeros_like(x); h = dt / pasos; g = np.array([0, 0, -9.81]); sal = [x.astype(np.float32)]; tot = mov + quieto; L = p["suelta"] + 1.5 * cre
    # de que punto del cuerpo es cada punto de la tela: no cambia en toda la simulacion, y dice de que lado tiene que quedar
    li = np.concatenate([s.libre for s in solidos]); P = np.concatenate([s.en(0) for s in solidos])[li]; N = np.concatenate([normales(s.en(0), s.T) for s in solidos])[li]; nc = normales(x, T); d, i = cKDTree(P).query(x, k=40); dentro = np.einsum("nkj,nkj->nk", x[:, None] - P[i], N[i]); igual = np.einsum("nkj,nj->nk", N[i], nc); d = d + .05 * (dentro < -.004) + .2 * (igual < .35); suyo = i[np.arange(len(x)), d.argmin(1)]
    duda = d.min(1) > .15; print(f"    puntos sin lado claro: {int(duda.sum())}", flush=True) if duda.any() else None
    print(f"  {p['n']}: {area:.2f} m2, {len(x)} vertices, {len(E)} hilos de {esp*1000:.1f} mm", flush=True)
    for f in range(tot):
        P0 = np.concatenate([s.en(f) for s in solidos])[li]; P1 = np.concatenate([s.en(f + 1) for s in solidos])[li]; N = np.concatenate([normales(s.en(f + 1), s.T) for s in solidos])[li]; ns = N[suyo]
        d, i = cKDTree(P1).query(x, k=14, workers=-1); Ni = N[i]; lado = np.einsum("nkj,nj->nk", Ni, ns)
        m = (lado > .2) / (d + .0015) ** 2; t = m.sum(1); hay = t > 0; m[hay] /= t[hay, None]; n = np.where(hay[:, None], (Ni * m[..., None]).sum(1), ns); n /= np.linalg.norm(n, axis=1)[:, None]
        b1 = np.where(hay[:, None], (P1[i] * m[..., None]).sum(1), P1[suyo]); b0 = np.where(hay[:, None], (P0[i] * m[..., None]).sum(1), P0[suyo])
        # la otra parte del cuerpo (el torso para la manga, un muslo para el otro): solo si la roza
        do = np.where(lado < -.1, d, 9.); io = i[np.arange(len(x)), do.argmin(1)]; cerca = (do.min(1) < .03)[:, None]; no = N[io]; o1 = np.where(cerca, P1[io], P1[io] - no); o0 = o1 - (P1[io] - P0[io])
        a = min(f, len(G) - 1); g0, g1 = G[a], G[min(a + 1, len(G) - 1)]; fr = q["freno"] ** (4 / pasos) if f < tot - 12 else .88 ** (4 / pasos)
        for k in range(pasos):
            u = (k + 1) / pasos; xa = x.copy(); v += g * h * p["peso"]; x = x + v * h * w[:, None]; obj = g0 + (g1 - g0) * u; x += (obj - x) * np.where(fija > .98, 1., fija * .25)[:, None]
            for _ in range(vueltas): distancias(x, w, E, lE, q["estira"], q["encoge"])
            flexiones(x, w, B, K, kf); correa(x, obj, w, L)
            if k % 3 == 2: propia(x, w, x0, r)
            choque(x, xa, w, o0 + (o1 - o0) * u, no, (o1 - o0) / pasos, q["grosor"], q["roce"]); choque(x, xa, w, b0 + (b1 - b0) * u, n, (b1 - b0) / pasos, q["grosor"], q["roce"])
            v = (x - xa) / h * fr; s = np.linalg.norm(v, axis=1); c = s > 2.5; v[c] *= (2.5 / s[c])[:, None]
        sal.append(x.astype(np.float32))
    e = np.linalg.norm(x[E[:, 0]] - x[E[:, 1]], axis=1) / lE; hd = np.einsum("nj,nj->n", x - b1, n); print(f"    estirado: mediana {np.median(e):.3f}, 99 % {np.percentile(e, 99):.3f}; dentro del cuerpo mas de 1 mm: {int((hd < -.001).sum())}", flush=True)
    return np.stack(sal), T


if __name__ == "__main__":
    ide = sys.argv[1]; PASO = float(sys.argv[2]) / 1000 if len(sys.argv) > 2 else .008; z = np.load(W / f"{ide}_tela.npz", allow_pickle=False); inf = json.loads(str(z["info"])); sol = [Solido(z[f"s_{k}"], z[f"t_{k}"], z[f"h_{k}"]) for k in inf["solidos"]]; out, hechas = {}, {}; t0 = time.time()
    for p in inf["prendas"]:      # de dentro hacia fuera
        n = p["n"]; c = z[f"c_{n}"]; g = z[f"g_{n}"]
        if p.get("pega"): X, T = pega(g[0], *hechas[p["pega"]])[None], triangula(c); out[n] = X[-1]
        elif p.get("sigue"): X, T = g.astype(np.float32), triangula(c); out[n] = X[-1]      # va con el esqueleto, sin simular
        else:
            d = dict(n=n, tela=p["tela"], guia=g, caras=c, fija=z[f"f_{n}"].astype(np.float64), crece=z[f"r_{n}"].astype(np.float64), eje=z[f"e_{n}"].astype(np.float64), peso=p.get("peso", 1.), suelta=p.get("suelta", .06), paso=p.get("paso", PASO))
            X, T = simula(d, sol, inf["mov"], p.get("quieto", 45), p.get("pasos", 12)); out[n] = pega(g[0], X[0], X[-1], T)
        hechas[n] = (X[0], X[-1], T); [q.tapa(X[0].astype(np.float64), T) for q in sol]; sol.append(Solido(X, T)); print(f"  {n}: {time.time()-t0:.0f} s acumulados", flush=True)
    np.savez_compressed(W / f"{ide}_tela_sal.npz", **out)
