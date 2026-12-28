"""Banqueo transversal de vias superficiales + esculpido de penas y acantilados (>= 50 m) basados en el canon del Rio Machangara y quebradas de Quito.
Mantiene pendientes longitudinales (colinas naturales), aplana la seccion transversal de las vias (<= 4-6 % NEVI-12 / AASHTO),
protege edificaciones en el borde del precipicio y conserva empalmes exactos en bocas de puentes y tuneles.
Va despues de 4d_rasantes.py. Se puede repetir: parte siempre de datos/terreno_orig.npz, que se crea la primera vez.
Los lugares modelados y las estaciones del trolebus no se mueven: tienen su propia base plana.
Despues, en este orden: 1c_actualizar_y, 4d_rasantes (suaviza lo que el banqueo deje empinado en los cruces), 5_marcas, 5b_canchas, 6_suelo, 6b_marco, 7_edificios, 1d_actualizar_tapas, 8c_satelite_veg y 10_lejana.
Uso: python pipeline/1b_banquear_vias.py
"""
import json, math, pickle, shutil, time
import numpy as np
import shapely
from scipy.ndimage import gaussian_filter
from shapely.geometry import box
from shapely import STRtree
from geo import D, A, CELDA, COTA0, osm, xz, latlon, _mosaico
from binario import guardar, leer

PESO_CLASE = {
    "motorway": 4.0, "trunk": 4.0, "primary": 3.2, "busway": 3.0,
    "secondary": 2.6, "tertiary": 2.1, "unclassified": 1.6,
    "residential": 1.6, "living_street": 1.2, "service": 0.7,
}

def interpola_h(H, x0, z0, x, z):
    u = (np.asarray(x, float) - x0) / CELDA
    v = (np.asarray(z, float) - z0) / CELDA
    i = np.clip(np.floor(u).astype(int), 0, H.shape[1] - 2)
    j = np.clip(np.floor(v).astype(int), 0, H.shape[0] - 2)
    a = np.clip(u - i, 0.0, 1.0)
    b = np.clip(v - j, 0.0, 1.0)
    p = H[j, i]; q = H[j, i + 1]; r = H[j + 1, i]; t = H[j + 1, i + 1]
    return np.where(a >= b, p + (q - p) * a + (t - q) * b, p + (t - r) * a + (r - p) * b)

def muestrear_raw_z14(X, Z):
    """Muestreo bilineal directo del DEM z14 sin desenfoque gaussiano de 38 m (puro numpy + PIL)."""
    M, mx0, my0 = _mosaico(14)
    n = 2 ** 14
    lat, lon = latlon(np.asarray(X, float), np.asarray(Z, float))
    px = ((lon + 180.0) / 360.0 * n - mx0) * 256.0 - 0.5
    py = ((1.0 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2.0 * n - my0) * 256.0 - 0.5
    ix = np.clip(np.floor(px).astype(int), 0, M.shape[1] - 2)
    iy = np.clip(np.floor(py).astype(int), 0, M.shape[0] - 2)
    ax = np.clip(px - ix, 0.0, 1.0)
    ay = np.clip(py - iy, 0.0, 1.0)
    h = (1.0 - ay) * ((1.0 - ax) * M[iy, ix] + ax * M[iy, ix + 1]) + ay * ((1.0 - ax) * M[iy + 1, ix] + ax * M[iy + 1, ix + 1])
    return h.astype(np.float64) - COTA0

def medir_pendiente_transversal(H, x0, z0, vias):
    a, b, hw = [], [], []
    for v in vias:
        p = np.asarray(v["p"], float)
        ok = np.abs(np.asarray(v["d"], float)) <= 0.15
        k = np.flatnonzero(ok[:-1] & ok[1:])
        a.append(p[k]); b.append(p[k + 1]); hw.append(np.full(len(k), max(2.2, v["a"] * 0.5)))
    a, b, hw = np.concatenate(a), np.concatenate(b), np.concatenate(hw)
    m, d = (a + b) * 0.5, b - a
    L = np.hypot(d[:, 0], d[:, 1])
    k = (m[:, 0] >= -3328) & (m[:, 0] <= 3072) & (np.abs(m[:, 1]) <= 3840) & (L >= 1.0)
    m, hw, n = m[k], hw[k], np.c_[-d[k, 1], d[k, 0]] / L[k, None] * hw[k, None]
    s = np.abs(interpola_h(H, x0, z0, *(m + n).T) - interpola_h(H, x0, z0, *(m - n).T)) / (2.0 * hw) * 100.0
    return len(s), float(np.median(s)), float(np.percentile(s, 95)), float(s.max())

def medir_canon_machangara(H, x0, z0, rios):
    drops, slopes = [], []
    for pts in rios:
        for i in range(len(pts) - 1):
            ax, az = pts[i]; bx, bz = pts[i + 1]
            mx, mz = (ax + bx) * 0.5, (az + bz) * 0.5
            if not (-3300 <= mx <= 3050 and -3800 <= mz <= 3800):
                continue
            L = math.hypot(bx - ax, bz - az)
            if L < 4.0:
                continue
            nx_, nz_ = -(bz - az) / L, (bx - ax) / L
            offs = np.array([-96, -72, -52, -32, -16, 0, 16, 32, 52, 72, 96], float)
            hs = interpola_h(H, x0, z0, mx + nx_ * offs, mz + nz_ * offs)
            rim = max(float(hs[:3].max()), float(hs[-3:].max()))
            drops.append(rim - float(hs[5]))
            slopes.append(max(abs(float(hs[3] - hs[5])) / 24.0, abs(float(hs[7] - hs[5])) / 24.0))
    a = np.array(drops) if drops else np.zeros(1)
    s = np.array(slopes) if slopes else np.zeros(1)
    return float(np.percentile(a, 25)), float(np.median(a)), float(np.percentile(a, 90)), float(np.median(s))

def esculpir_penas_machangara(H0, H_raw, x0, z0):
    """Esculpe el canon del Rio Machangara (precipicio >= 54-75 m con paredes escarpadas de cangahua) y quebradas profundas."""
    nz, nx = H0.shape
    # Recuperar relieve natural crudo en quebradas donde H_raw es mas profundo que el suavizado de 38 m
    prof_nat = np.clip(H0 - H_raw, 0.0, 35.0)
    H_base = H0 - prof_nat * 0.65

    eo, nod = osm("otros")
    rios, quebradas, escarpes = [], [], []
    for w in eo:
        if w.get("type") != "way":
            continue
        t = w.get("tags") or {}
        pts = [xz(*nod[k]) for k in w.get("nodes", []) if k in nod]
        if len(pts) < 2:
            continue
        ww = t.get("waterway")
        if ww == "river":
            rios.append(np.asarray(pts, float))
        elif ww == "stream":
            quebradas.append(np.asarray(pts, float))
        elif t.get("natural") == "cliff":
            escarpes.append(np.asarray(pts, float))

    H_canyon = H_base.copy()

    def tallar_tramos(lista_pts, min_drop, r_fondo, r_pared, r_borde, solo_profundas=False):
        for pts in lista_pts:
            # Calcular cotas de borde (rim) y de fondo a lo largo de los vertices de la quebrada/rio
            n_pts = len(pts)
            y_rim = np.zeros(n_pts, float)
            y_raw = interpola_h(H_raw, x0, z0, pts[:, 0], pts[:, 1])
            for k in range(n_pts):
                p0 = pts[max(0, k - 1)]
                p1 = pts[min(n_pts - 1, k + 1)]
                dx, dz = p1[0] - p0[0], p1[1] - p0[1]
                L = math.hypot(dx, dz) or 1.0
                nx_, nz_ = -dz / L, dx / L
                offs = np.array([-115.0, -88.0, -64.0, 64.0, 88.0, 115.0])
                hr = interpola_h(H_raw, x0, z0, pts[k, 0] + nx_ * offs, pts[k, 1] + nz_ * offs)
                # Borde superior representativo de la meseta quitena sobre el canon
                y_rim[k] = max(float(np.percentile(hr[:3], 75)), float(np.percentile(hr[3:], 75)))

            raw_drop = y_rim - y_raw
            if solo_profundas and float(np.max(raw_drop)) < 13.5:
                continue

            # Profundidad objetivo: >= 55 m en el Rio Machangara, proporcional en quebradas secundarias
            target_drop = np.maximum(min_drop, raw_drop * 1.18)
            y_fondo = np.minimum(y_raw - 4.0, y_rim - target_drop)
            # Suavizado longitudinal de 3 puntos para que el cauce fluya sin escalones
            if n_pts >= 3:
                y_fondo_s = y_fondo.copy()
                y_fondo_s[1:-1] = 0.25 * y_fondo[:-2] + 0.50 * y_fondo[1:-1] + 0.25 * y_fondo[2:]
                y_fondo = y_fondo_s

            for i in range(n_pts - 1):
                ax, az = pts[i]; bx, bz = pts[i + 1]
                if max(ax, bx) < -3450 or min(ax, bx) > 3200 or max(az, bz) < -3950 or min(az, bz) > 3950:
                    continue
                if solo_profundas and max(raw_drop[i], raw_drop[i + 1]) < 11.0:
                    continue
                dx, dz = bx - ax, bz - az
                l2 = dx * dx + dz * dz
                if l2 < 0.25:
                    continue
                ya, yb = y_fondo[i], y_fondo[i + 1]

                i0 = max(0, int(math.floor((min(ax, bx) - r_borde - x0) / CELDA)))
                i1 = min(nx - 1, int(math.ceil((max(ax, bx) + r_borde - x0) / CELDA)))
                j0 = max(0, int(math.floor((min(az, bz) - r_borde - z0) / CELDA)))
                j1 = min(nz - 1, int(math.ceil((max(az, bz) + r_borde - z0) / CELDA)))
                if i0 > i1 or j0 > j1:
                    continue

                gx = x0 + np.arange(i0, i1 + 1) * CELDA
                gz = z0 + np.arange(j0, j1 + 1) * CELDA
                X, Z = np.meshgrid(gx, gz)

                t = np.clip(((X - ax) * dx + (Z - az) * dz) / l2, 0.0, 1.0)
                dist = np.hypot(X - (ax + dx * t), Z - (az + dz * t))
                m = dist <= r_borde
                if not m.any():
                    continue

                d_m = dist[m]
                yf = ya + (yb - ya) * t[m]
                hb = H_base[j0:j1 + 1, i0:i1 + 1][m]

                # Irregularidad rocosa natural en la cara de la pena (espolones de cangahua)
                rug = 1.6 * np.sin(X[m] * 0.075 + Z[m] * 0.062) + 0.9 * np.cos(X[m] * 0.17 - Z[m] * 0.14)
                d_ef = np.maximum(0.0, d_m + rug * np.clip((d_m - r_fondo) / 10.0, 0.0, 1.0))

                # Perfil de acantilado pronunciado:
                #   0..r_fondo: lecho del rio
                #   r_fondo..r_pared: pared escarpada (>65 grados, sube el 88% del precipicio en ~22 m)
                #   r_pared..r_borde: hombro superior que empalma suavemente con la meseta
                u1 = np.clip((d_ef - r_fondo) / max(1.0, r_pared - r_fondo), 0.0, 1.0)
                # Curva S empinada para pared de acantilado
                p_wall = (u1 ** 1.75) / np.maximum(1e-6, (u1 ** 1.75) + ((1.0 - u1) ** 1.75))
                u2 = np.clip((d_ef - r_pared) / max(1.0, r_borde - r_pared), 0.0, 1.0)
                p_rim = u2 * u2 * (3.0 - 2.0 * u2)
                perfil = np.where(d_ef <= r_fondo, 0.0, np.where(d_ef <= r_pared, 0.88 * p_wall, 0.88 + 0.12 * p_rim))

                h_prop = yf + (hb - yf) * perfil
                sub = H_canyon[j0:j1 + 1, i0:i1 + 1]
                sub[m] = np.minimum(sub[m], h_prop)

    # 1. Canon principal del Rio Machangara: precipicio pronunciado >= 56 m
    tallar_tramos(rios, min_drop=56.0, r_fondo=8.5, r_pared=31.0, r_borde=58.0, solo_profundas=False)
    # 2. Quebradas profundas tributarias (Rumipamba, Guapulo, Zambiza, suroriente): penas >= 32 m
    tallar_tramos(quebradas, min_drop=32.0, r_fondo=5.0, r_pared=21.0, r_borde=40.0, solo_profundas=True)
    # 3. Acantilados explicitos de OSM (natural=cliff): escarpes >= 38 m
    tallar_tramos(escarpes, min_drop=38.0, r_fondo=4.0, r_pared=19.0, r_borde=36.0, solo_profundas=False)

    return H_canyon, rios

def mascara_edificios(H0, H_canyon, x0, z0, P):
    """Protege las plataformas de casas y edificios al borde de las penas (como en La Recoleta, El Dorado, Guapulo):
    1 a menos de 5.5 m de un edificio y 0.55 hasta 14.5 m. Solo se miran los nodos que el canon mueve."""
    alfa_ed = np.zeros(H0.shape, dtype=np.float64)
    polys = [b[1] for b in P["edif"]] + list(P["hitos"])
    j, i = np.nonzero(np.abs(H_canyon - H0) > 1e-3)
    if not polys or not len(j):
        return alfa_ed
    (n, _), d = STRtree(polys).query_nearest(shapely.points(x0 + i * CELDA, z0 + j * CELDA), max_distance=14.5, return_distance=True, all_matches=False)
    alfa_ed[j[n], i[n]] = np.where(d <= 5.5, 1.0, 0.55)
    return alfa_ed

def zona_quieta(X, Z):
    """0 junto a lugares modelados, estaciones del trolebus y el borde del mapa, 1 a partir de 40 m mas alla (como en 4d_rasantes.py)."""
    q = []
    for h in json.load(open(D / "hitos.json", encoding="utf8")).values():
        cx, cz = h["centro_xz"]
        for f in h["huellas"]:
            q += [(x + cx, y + cz, 25.0) for x, y in shapely.get_coordinates(shapely.segmentize(shapely.LinearRing(f), 8))]
        q.append((cx, cz, 40.0))
    tipos = json.load(open(A / "ciudad" / "trafico.json", encoding="utf8"))["tipos"]
    est = [i for i, k in enumerate(tipos) if k.startswith("parada_trole")]
    for f in sorted((A / "ciudad" / "t").glob("o_*.bin")):
        o, _ = leer(f)
        q += [(p[0], p[2], 38.0) for p in o["op"][np.isin(o["ot"], est)]]
    # En el borde de la rejilla tampoco: las vias que salen del mapa siguen la pendiente de la ultima fila
    u = np.clip((np.minimum.reduce([X - X[0, 0], X[0, -1] - X, Z - Z[0, 0], Z[-1, 0] - Z]) - 2 * CELDA) / 48.0, 0.0, 1.0)
    W = u * u * (3.0 - 2.0 * u)
    for x, z, r in q:
        i0, i1 = np.searchsorted(X[0], [x - r - 40, x + r + 40]); j0, j1 = np.searchsorted(Z[:, 0], [z - r - 40, z + r + 40])
        v = np.s_[j0:j1, i0:i1]
        u = np.clip((np.hypot(X[v] - x, Z[v] - z) - r) / 40.0, 0.0, 1.0)
        W[v] = np.minimum(W[v], u * u * (3.0 - 2.0 * u))
    return W

def main():
    t0 = time.time()
    orig = D / "terreno_orig.npz"
    dest = D / "terreno.npz"
    if not orig.exists():
        shutil.copy2(dest, orig)
        print("Respaldo creado:", orig)

    rel_orig = D / "relieve_orig.bin"
    rel_dest = A / "ciudad" / "relieve.bin"
    if rel_dest.exists() and not rel_orig.exists():
        shutil.copy2(rel_dest, rel_orig)
        print("Respaldo creado:", rel_orig)

    z = np.load(orig)
    x0, z0 = float(z["x0"]), float(z["z0"])
    H0 = z["H"].astype(np.float64)
    nz, nx = H0.shape

    gx_all = x0 + np.arange(nx) * CELDA
    gz_all = z0 + np.arange(nz) * CELDA
    X_all, Z_all = np.meshgrid(gx_all, gz_all)
    H_raw = muestrear_raw_z14(X_all, Z_all)

    P = pickle.load(open(D / "prep.pkl", "rb"))
    vias = P["vias"]

    # Esculpir canon del Rio Machangara y penas quitenas sobre H_base
    H_canyon, rios = esculpir_penas_machangara(H0, H_raw, x0, z0)
    p25_b, med_cb, p90_cb, sl_b = medir_canon_machangara(H0, x0, z0, rios)
    print(f"MACHANGARA ANTES: caida p25={p25_b:.1f}m med={med_cb:.1f}m p90={p90_cb:.1f}m | pendiente pared med={sl_b:.2f} ({math.degrees(math.atan(sl_b)):.1f} deg)")

    # Proteger cimientos de casas/edificios encaramados en el borde de la pena
    alfa_ed = mascara_edificios(H0, H_canyon, x0, z0, P)
    H_base = H_canyon * (1.0 - alfa_ed) + H0 * alfa_ed

    n_all, med_b, p95_b, max_b = medir_pendiente_transversal(H0, x0, z0, vias)
    print(f"VIAS ANTES ({n_all} seg): mediana {med_b:.1f}%  p95 {p95_b:.1f}%  max {max_b:.1f}%")

    # Acumuladores para banqueo transversal plano de vias superficiales
    num = np.zeros_like(H0, dtype=np.float64)
    den = np.zeros_like(H0, dtype=np.float64)
    alfa_max = np.zeros_like(H0, dtype=np.float64)
    alfa_calle = np.zeros_like(H0, dtype=np.float64)   # donde el canon no puede entrar: la calle y los nodos de 8 m de los que cuelga

    for v in vias:
        cls = v["c"].replace("_link", "")
        prio = PESO_CLASE.get(cls, 1.0)
        p = np.asarray(v["p"], float)
        d = np.abs(np.asarray(v["d"], float))
        if len(p) < 2:
            continue

        yc = interpola_h(H0, x0, z0, p[:, 0], p[:, 1])
        hw = v["a"] * 0.5
        ac = max(0.0, float(v.get("ac", 0.0)))
        flat_r = hw + ac + (4.5 if prio >= 1.5 else 3.0)
        blend_r = flat_r + (13.0 if prio >= 2.0 else 9.0)

        for i in range(len(p) - 1):
            if d[i] > 0.15 or d[i + 1] > 0.15:
                continue
            ax, az = p[i]; bx, bz = p[i + 1]
            dx, dz = bx - ax, bz - az
            l2 = dx * dx + dz * dz
            if l2 < 0.04:
                continue
            ya, yb = yc[i], yc[i + 1]

            lejos = max(blend_r, hw + 26.0)
            i0 = max(0, int(math.floor((min(ax, bx) - lejos - x0) / CELDA)))
            i1 = min(nx - 1, int(math.ceil((max(ax, bx) + lejos - x0) / CELDA)))
            j0 = max(0, int(math.floor((min(az, bz) - lejos - z0) / CELDA)))
            j1 = min(nz - 1, int(math.ceil((max(az, bz) + lejos - z0) / CELDA)))
            if i0 > i1 or j0 > j1:
                continue

            gx = x0 + np.arange(i0, i1 + 1) * CELDA
            gz = z0 + np.arange(j0, j1 + 1) * CELDA
            X, Z = np.meshgrid(gx, gz)

            t = np.clip(((X - ax) * dx + (Z - az) * dz) / l2, 0.0, 1.0)
            qx = ax + dx * t
            qz = az + dz * t
            dist = np.hypot(X - qx, Z - qz)

            u = np.clip((dist - hw - 11.5) / 14.5, 0.0, 1.0)
            sub_c = alfa_calle[j0:j1 + 1, i0:i1 + 1]
            np.maximum(sub_c, 1.0 - u * u * (3.0 - 2.0 * u), out=sub_c)

            m = dist <= blend_r
            if not m.any():
                continue

            u = np.clip((dist[m] - flat_r) / (blend_r - flat_r), 0.0, 1.0)
            a_seg = 1.0 - (u * u * (3.0 - 2.0 * u))
            w = (prio * prio) * (0.001 + a_seg ** 2) * np.exp(-(dist[m] / (hw + 5.0)) ** 2)   # sin saltos: entre calzadas paralelas, un cambio brusco de peso deja baches
            yt = ya + (yb - ya) * t[m]

            sub_num = num[j0:j1 + 1, i0:i1 + 1]
            sub_den = den[j0:j1 + 1, i0:i1 + 1]
            sub_alp = alfa_max[j0:j1 + 1, i0:i1 + 1]
            sub_num[m] += w * yt
            sub_den[m] += w
            sub_alp[m] = np.maximum(sub_alp[m], a_seg)

    # Protege estribos y bocas de puentes, rampas y tuneles (donde |d| transiciona o |d| < 3.5 m).
    # Bajo vanos altos (|d| >= 3.5 m, ej. puentes sobre el Machangara o Tunel Guayasamin) deja libre el precipicio!
    protege = np.ones_like(H0, dtype=np.float64)
    estribos_h0 = np.zeros_like(H0, dtype=np.float64)
    for v in vias:
        p = np.asarray(v["p"], float)
        d = np.abs(np.asarray(v["d"], float))
        if not np.any(d > 0.15):
            continue
        r_prot = max(18.0, v["a"] + 12.0)
        for i in range(len(p) - 1):
            if d[i] <= 0.15 and d[i + 1] <= 0.15:
                continue
            # Si es un vano muy alto/profundo lejos de los estribos (ambos extremos >= 3.5 m), no bloquear el canon debajo
            es_estribo = min(d[i], d[i + 1]) < 3.5
            ax, az = p[i]; bx, bz = p[i + 1]
            dx, dz = bx - ax, bz - az
            l2 = dx * dx + dz * dz + 1e-6
            i0 = max(0, int(math.floor((min(ax, bx) - r_prot - x0) / CELDA)))
            i1 = min(nx - 1, int(math.ceil((max(ax, bx) + r_prot - x0) / CELDA)))
            j0 = max(0, int(math.floor((min(az, bz) - r_prot - z0) / CELDA)))
            j1 = min(nz - 1, int(math.ceil((max(az, bz) + r_prot - z0) / CELDA)))
            if i0 > i1 or j0 > j1:
                continue
            gx = x0 + np.arange(i0, i1 + 1) * CELDA
            gz = z0 + np.arange(j0, j1 + 1) * CELDA
            X, Z = np.meshgrid(gx, gz)
            t = np.clip(((X - ax) * dx + (Z - az) * dz) / l2, 0.0, 1.0)
            dist = np.hypot(X - (ax + dx * t), Z - (az + dz * t))
            m = dist <= r_prot
            if m.any():
                u = np.clip((dist[m] - 8.0) / max(1.0, r_prot - 8.0), 0.0, 1.0)
                f = u * u * (3.0 - 2.0 * u)
                sub_p = protege[j0:j1 + 1, i0:i1 + 1]
                sub_p[m] = np.minimum(sub_p[m], f)
                if es_estribo:
                    sub_e = estribos_h0[j0:j1 + 1, i0:i1 + 1]
                    sub_e[m] = np.maximum(sub_e[m], 1.0 - f)

    H_base = H_base * (1.0 - alfa_calle) + H0 * alfa_calle
    # En estribos exactos de puentes/tuneles, anclar H_base a H0 para 0.0 m de escalon
    H_base = H_base * (1.0 - estribos_h0) + H0 * estribos_h0

    mask = den > 0
    h_via = np.where(mask, num / np.maximum(den, 1e-12), H_base)
    # Bajo una calle de superficie el suelo es la calle banqueada o, junto a puentes y tuneles, el relieve de partida: nunca el canon
    # Lo que se mueve la calle se suaviza 6 m entre nodos de calle: menos baches a lo largo, a cambio de no quedar plana del todo a lo ancho
    mueve = alfa_max * protege * (h_via - H0)
    k = (alfa_max > 0) + 1e-3
    mueve = gaussian_filter(mueve * k, 6.0 / CELDA) / gaussian_filter(k, 6.0 / CELDA) * np.clip(alfa_max * 3.0, 0.0, 1.0)
    H1 = H0 + (H_base - H0) * (1.0 - alfa_max) + mueve
    # Permitir tanto la profundidad completa de las penas (H_base) como terraplenes viales suaves (H0 +/- 9 m)
    H1 = np.clip(H1, np.minimum(H_base, H0 - 9.0), np.maximum(H_base, H0 + 9.0))
    H_final = (H0 + (H1 - H0) * zona_quieta(X_all, Z_all)).astype(np.float32)

    np.savez(dest, x0=np.float32(x0), z0=np.float32(z0), H=H_final)
    guardar(
        rel_dest,
        dict(h=H_final),
        dict(x0=x0, z0=z0, nx=nx, nz=nz, celda=CELDA),
    )

    # Cota de los ejes que van por la superficie; la de puentes y tuneles no cambia. y0 guarda la original para poder repetir
    for v in vias:
        p = np.asarray(v["p"], float)
        y0 = v.setdefault("y0", list(v["y"]))
        dh = interpola_h(H_final.astype(np.float64) - H0, x0, z0, p[:, 0], p[:, 1])
        v["y"] = [float(a + b) if abs(d) <= 0.15 else float(a) for a, b, d in zip(y0, dh, v["d"])]
    pickle.dump(P, open(D / "prep.pkl", "wb"))

    p25_a, med_ca, p90_ca, sl_a = medir_canon_machangara(H_final, x0, z0, rios)
    print(f"MACHANGARA DESPUES: caida p25={p25_a:.1f}m med={med_ca:.1f}m p90={p90_ca:.1f}m | pendiente pared med={sl_a:.2f} ({math.degrees(math.atan(sl_a)):.1f} deg)")

    _, med_a, p95_a, max_a = medir_pendiente_transversal(H_final, x0, z0, vias)
    print(f"VIAS DESPUES ({n_all} seg): mediana {med_a:.1f}%  p95 {p95_a:.1f}%  max {max_a:.1f}%")

    diff = np.abs(H_final - H0)
    print(f"Nodos modificados (>0.5m): {int((diff > 0.5).sum())}  (>15m penas): {int((diff > 15.0).sum())}  max|Δh|: {diff.max():.2f} m  en {time.time() - t0:.2f} s")

if __name__ == "__main__":
    main()
