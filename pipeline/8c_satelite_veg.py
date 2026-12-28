"""Clasificacion fotogrametrica de vegetacion y biomas de Quito a partir de imagenes satelitales reales (datos/sat/15_*.jpg).
1. Genera public/assets/ciudad/bioma_sat.png (400x480 RGBA, 16 m/px) para el sistema GPU de pasto 3D y matorral (Vegetacion):
   - R: cesped urbano / kikuyo (parques irrigados, parterres)
   - G: matorral andino de quebrada (chilca, sigse, moras — canon del Machangara, Guapulo, Itchimbia)
   - B: sotobosque humedo de eucalipto y cipres (laderas del Pichincha, Metropolitano, Bellavista)
   - A: pajonal dorado / paja brava y flora xerofitica sobre penas de cangahua (Panecillo, escarpes)
2. Enriquece las teselas o_ix_iz.bin con arboles, arbustos y agaves adicionales guiados por cobertura satelital real
   (idempotente mediante marca ox = 65534).
3. Mezcla el color satelital real en public/assets/suelo/aerea.jpg sobre laderas y montanas para realismo lejano.
"""
import math, json, pickle, time, collections
import numpy as np
import shapely
from shapely.geometry import LineString
from shapely import STRtree
from PIL import Image
from geo import D, A, Terreno, latlon, osm, xz
from binario import leer, guardar, TAM

MARCA_SAT = 65534

def cargar_mosaico_sat():
    sat_dir = D / "sat"
    fs = [tuple(map(int, f.stem.split("_"))) for f in sat_dir.glob("15_*.jpg")]
    if not fs:
        raise RuntimeError("No se encontraron teselas satelitales en datos/sat/")
    xs = sorted({f[1] for f in fs})
    ys = sorted({f[2] for f in fs})
    M = np.zeros((256 * len(ys), 256 * len(xs), 3), np.float32)
    for _, x, y in fs:
        a = np.asarray(Image.open(sat_dir / f"15_{x}_{y}.jpg").convert("RGB"), np.float32) / 255.0
        M[(y - ys[0]) * 256:(y - ys[0] + 1) * 256, (x - xs[0]) * 256:(x - xs[0] + 1) * 256] = a
    return M, xs[0], ys[0], 15

def muestrear_sat(M, x0_t, y0_t, z_zoom, X, Z):
    n = 2 ** z_zoom
    lat, lon = latlon(np.asarray(X, float), np.asarray(Z, float))
    px = np.clip(((lon + 180.0) / 360.0 * n - x0_t) * 256.0 - 0.5, 0.0, M.shape[1] - 2.001)
    py = np.clip(((1.0 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2.0 * n - y0_t) * 256.0 - 0.5, 0.0, M.shape[0] - 2.001)
    ix = np.floor(px).astype(int)
    iy = np.floor(py).astype(int)
    ax = (px - ix)[..., None]
    ay = (py - iy)[..., None]
    c00 = M[iy, ix]
    c10 = M[iy, ix + 1]
    c01 = M[iy + 1, ix]
    c11 = M[iy + 1, ix + 1]
    return (1.0 - ay) * ((1.0 - ax) * c00 + ax * c10) + ay * ((1.0 - ax) * c01 + ax * c11)

def main():
    t0 = time.time()
    M, sx0, sy0, sz = cargar_mosaico_sat()
    T = Terreno()
    P = pickle.load(open(D / "prep.pkl", "rb"))

    # 1. Mapa de biomas 400 x 480 (16 m/px sobre 6400 x 7680 m: x=-3328..3072, z=-3840..3840)
    W, H = 400, 480
    gx = -3328.0 + (np.arange(W) + 0.5) * (6400.0 / W)
    gz = -3840.0 + (np.arange(H) + 0.5) * (7680.0 / H)
    X, Z = np.meshgrid(gx, gz)

    RGB = muestrear_sat(M, sx0, sy0, sz, X, Z)
    R, G, B = RGB[..., 0], RGB[..., 1], RGB[..., 2]
    L = (R + G + B) / 3.0
    # Indices espectrales fotogrametricos calibrados para ortofoto RGB de Quito
    exg = 2.0 * G - R - B
    vari = (G - R) / (G + R - B + 1e-4)

    # Textura local del dosel arboreo (desviacion estandar 3x3 de luminancia)
    Lpad = np.pad(L, 1, mode="edge")
    Lmean = sum(Lpad[dy:dy + H, dx:dx + W] for dy in range(3) for dx in range(3)) / 9.0
    Ltex = np.sqrt(np.maximum(0.0, sum((Lpad[dy:dy + H, dx:dx + W] - Lmean) ** 2 for dy in range(3) for dx in range(3)) / 9.0))

    # Pendiente topografica desde el terreno (con las penas del Machangara ya talladas)
    e = 8.0
    pend = np.hypot(T.h(X + e, Z) - T.h(X - e, Z), T.h(X, Z + e) - T.h(X, Z - e)) / (2.0 * e)
    alt = T.h(X, Z)  # metros respecto a 2800 msnm

    # Clasificacion continua 0..1 de los 4 biomas reales de Quito:
    # Verdor clorofilico real (descarta cubiertas grises/concreto donde VARI ~ 0)
    verdor = np.clip((vari - 0.015) / 0.16, 0.0, 1.0) * 0.65 + np.clip((exg - 0.065) / 0.13, 0.0, 1.0) * 0.35

    # B: Bosque montano (Eucalyptus globulus / Cupressus): dosel oscuro y texturizado
    b_bosque = verdor * np.clip((0.27 - L) / 0.13, 0.0, 1.0) * np.clip((Ltex + 0.025) / 0.045, 0.35, 1.0)
    b_bosque = np.clip(b_bosque * 1.45, 0.0, 1.0)

    # R: Cesped urbano / kikuyo (parques planos e irrigados, luminancia media-alta y alto verdor)
    b_kikuyo = verdor * np.clip((L - 0.20) / 0.14, 0.0, 1.0) * np.clip(1.0 - pend / 0.42, 0.0, 1.0) * (1.0 - 0.65 * b_bosque)
    b_kikuyo = np.clip(b_kikuyo * 1.35, 0.0, 1.0)

    # G: Matorral andino de quebrada (chilca, sigse, moras, helechos en laderas y canon del Machangara)
    b_mato = verdor * np.clip(0.35 + pend * 1.35, 0.0, 1.25) * (1.0 - 0.45 * b_kikuyo)
    b_mato = np.clip(b_mato, 0.0, 1.0)

    # A: Pajonal dorado / paja brava y cangahua (tonos ocre-oliva R >= G*0.88 > B, escarpes o cotas altas)
    ocre = np.clip((R - B * 1.06) / 0.14, 0.0, 1.0) * np.clip(1.0 - np.abs(L - 0.34) / 0.24, 0.0, 1.0)
    b_pajonal = np.clip(ocre * (0.45 + 0.55 * np.clip(pend / 0.55, 0.0, 1.0)) + verdor * 0.35 * np.clip((alt - 120.0) / 180.0, 0.0, 1.0), 0.0, 1.0)

    bioma_rgba = np.uint8(np.clip(np.dstack([b_kikuyo, b_mato, b_bosque, b_pajonal]) * 255.0 + 0.5, 0, 255))
    out_bioma = A / "ciudad" / "bioma_sat.png"
    Image.fromarray(bioma_rgba, "RGBA").save(out_bioma, compress_level=6)
    print(f"Bioma satelital guardado: {out_bioma} ({W}x{H}, {out_bioma.stat().st_size // 1024} KB)")

    # Reporte fotogrametrico por zona emblematica de Quito (usando umbral VARI clorofilico limpio)
    zonas_rep = [
        ("Parque La Carolina", (1150, 1620), (-2450, -1450)),
        ("El Ejido y La Alameda", (-900, -380), (450, 1420)),
        ("El Panecillo", (-1980, -1500), (2600, 3080)),
        ("Parque Itchimbia", (-420, 220), (1500, 2020)),
        ("Canon Rio Machangara (Sena-Dorado)", (-1450, 1750), (2100, 3550)),
        ("Quebrada de Guapulo", (1750, 2850), (200, 1750)),
        ("Laderas del Pichincha (Oeste)", (-3280, -2150), (-2400, 2100)),
        ("Bellavista / Metropolitano (Este)", (2150, 3040), (-3100, -1050)),
        ("Centro Historico", (-1950, -1150), (1700, 2450)),
    ]
    print("\n--- DIAGNOSTICO FOTOGRAMETRICO SATELITAL POR ZONA ---")
    for nom, (xa, xb), (za, zb) in zonas_rep:
        m = (X >= xa) & (X <= xb) & (Z >= za) & (Z <= zb)
        print(
            f"  {nom:35s} | Kikuyo:{b_kikuyo[m].mean()*100:4.1f}% | Matorral/Quebrada:{b_mato[m].mean()*100:4.1f}% "
            f"| Bosque(Eucalipto/Cipres):{b_bosque[m].mean()*100:4.1f}% | Pajonal/Cangahua:{b_pajonal[m].mean()*100:4.1f}%"
        )

    # 2. Actualizar aerea.jpg mezclando ortofoto satelital real para vista lejana realista
    aerea_path = A / "suelo" / "aerea.jpg"
    aerea_orig = D / "aerea_orig.jpg"   # la mezcla parte siempre de la original: repetirla no la va lavando
    if aerea_path.exists() and not aerea_orig.exists():
        aerea_orig.write_bytes(aerea_path.read_bytes())
    if aerea_path.exists():
        im_ae = Image.open(aerea_orig).convert("RGB")
        aw, ah = im_ae.size
        ax_g = -3328.0 + (np.arange(aw) + 0.5) * (6400.0 / aw)
        az_g = -3840.0 + (np.arange(ah) + 0.5) * (7680.0 / ah)
        AX, AZ = np.meshgrid(ax_g, az_g)
        sat_full = muestrear_sat(M, sx0, sy0, sz, AX, AZ)
        base_ae = np.asarray(im_ae, np.float32) / 255.0
        # Correccion leve de bruma atmosferica satelital para armonizar con paleta PBR del juego
        sat_adj = np.clip((sat_full - 0.05) * 1.12, 0.0, 1.0)
        mezcla = np.clip(base_ae * 0.35 + sat_adj * 0.65, 0.0, 1.0)
        Image.fromarray(np.uint8(mezcla * 255.0 + 0.5)).save(aerea_path, quality=88)
        print("Ortofoto satelital integrada en:", aerea_path)

    # 3. Enriquecer macro-vegetacion (arboles, arbustos, agaves, setos) en o_ix_iz.bin segun cobertura satelital
    F_tr = A / "ciudad" / "trafico.json"
    TI = json.load(open(F_tr, encoding="utf8"))["tipos"]
    ID = {t: i for i, t in enumerate(TI)}

    ls_v = np.array([LineString(v["p"]) for v in P["vias"]], object)
    an_v = np.array([v["a"] * 0.5 + max(0.5, float(v.get("ac", 0.0))) for v in P["vias"]])
    RT = STRtree(ls_v)
    ED = np.array([b[1] for b in P["edif"]] + list(P["hitos"]), object)
    ET = STRtree(ED)
    NO = np.array(P["zonas"]["cancha"] + P["zonas"]["agua"] + P["zonas"]["piedra"] + P["zonas"]["plaza"], object)
    NT = STRtree(NO)

    eo, nod = osm("otros")
    rios_ls = [LineString([xz(*nod[k]) for k in w["nodes"] if k in nod]) for w in eo if w.get("type") == "way" and (w.get("tags") or {}).get("waterway") == "river" and len([k for k in w["nodes"] if k in nod]) >= 2]
    RIO_U = shapely.union_all([r.buffer(9.5) for r in rios_ls]) if rios_ls else shapely.Polygon()
    shapely.prepare(RIO_U)

    rng = np.random.default_rng(2026)
    # Generar candidatos donde el satelite detecta vegetacion real (verdor > 0.22 o pajonal de quebrada > 0.35)
    yy, xx = np.where((verdor > 0.22) | ((b_pajonal > 0.38) & (pend > 0.25)))
    pts_cand = []
    tipos_cand = []
    esc_cand = []
    for j, i in zip(yy, xx):
        vb = float(b_bosque[j, i])
        vm = float(b_mato[j, i])
        vk = float(b_kikuyo[j, i])
        vp = float(b_pajonal[j, i])
        # Cantidad de ejemplares nuevos por celda de 16x16 m segun densidad del dosel satelital
        n_c = 2 if vb > 0.50 else (2 if vm > 0.48 else (1 if (vk > 0.45 or vp > 0.45) and rng.random() < 0.55 else 0))
        if not n_c:
            continue
        cx0, cz0 = gx[i], gz[j]
        for _ in range(n_c):
            px = cx0 + rng.uniform(-7.2, 7.2)
            pz = cz0 + rng.uniform(-7.2, 7.2)
            if not (-3315 <= px <= 3060 and -3825 <= pz <= 3825):
                continue
            # Evitar paredes verticales (> 50 grados) y el cauce de agua del Machangara
            yc = float(T.h(px, pz))
            sl = math.hypot(float(T.h(px + 3.0, pz)) - yc, float(T.h(px, pz + 3.0)) - yc) / 3.0
            if sl > 1.18:
                continue
            if vb > 0.45:
                sp = str(rng.choice(["eucalipto", "cipres", "arbusto", "arbol_urbano"], p=[0.46, 0.20, 0.24, 0.10]))
                es = rng.uniform(0.75, 1.35)
            elif vm > 0.40:
                sp = str(rng.choice(["arbusto", "eucalipto", "agave", "arupo", "arbol_urbano"], p=[0.46, 0.20, 0.14, 0.10, 0.10]))
                es = rng.uniform(0.70, 1.25)
            elif vp > 0.40:
                sp = str(rng.choice(["agave", "arbusto", "eucalipto"], p=[0.42, 0.46, 0.12]))
                es = rng.uniform(0.65, 1.15)
            else:
                sp = str(rng.choice(["arbusto", "arbol_urbano", "arupo", "palmera"], p=[0.48, 0.28, 0.16, 0.08]))
                es = rng.uniform(0.65, 1.10)
            pts_cand.append((px, pz))
            tipos_cand.append(ID[sp])
            esc_cand.append(es)

    pts_arr = np.asarray(pts_cand, float)
    g_pts = shapely.points(pts_arr)
    ok = np.ones(len(pts_arr), bool)
    if not RIO_U.is_empty:
        ok &= ~shapely.contains_xy(RIO_U, pts_arr[:, 0], pts_arr[:, 1])
    a_v, b_v = RT.query(shapely.buffer(g_pts, 14.0), "intersects")
    d_v = shapely.distance(g_pts[a_v], ls_v[b_v]) - an_v[b_v]
    ok[a_v[d_v < 1.8]] = False
    ok[ET.query(shapely.buffer(g_pts, 2.2), "intersects")[0]] = False
    if len(NO):
        ok[NT.query(shapely.buffer(g_pts, 2.0), "intersects")[0]] = False

    pts_ok = pts_arr[ok]
    tip_ok = np.asarray(tipos_cand, np.uint8)[ok]
    esc_ok = np.asarray(esc_cand, np.float32)[ok]
    rot_ok = rng.uniform(0.0, 6.28318, len(pts_ok)).astype(np.float32)
    y_ok = (T.h(pts_ok[:, 0], pts_ok[:, 1]) + 0.15).astype(np.float32)

    ix_ok = np.floor(pts_ok[:, 0] / TAM).astype(int)
    iz_ok = np.floor(pts_ok[:, 1] / TAM).astype(int)

    por_tes = collections.defaultdict(list)
    for idx_p in range(len(pts_ok)):
        tx, tz = int(ix_ok[idx_p]), int(iz_ok[idx_p])
        if -13 <= tx < 12 and -15 <= tz < 15:
            por_tes[(tx, tz)].append(idx_p)

    OUT = A / "ciudad" / "t"
    tocadas = 0
    for tx in range(-13, 12):
        for tz in range(-15, 15):
            r = OUT / f"o_{tx}_{tz}.bin"
            idxs = por_tes.get((tx, tz), [])
            if not r.exists() and not idxs:
                continue
            if r.exists():
                o, ex = leer(r)
                op, ot, ox = o["op"], o["ot"], o["ox"]
                keep = ox != MARCA_SAT
                op, ot, ox = op[keep], ot[keep], ox[keep]
            else:
                o, ex = {}, dict(placas=[])
                op = np.zeros((0, 5), np.float32)
                ot = np.zeros(0, np.uint8)
                ox = np.zeros(0, np.uint16)

            if idxs:
                ii = np.asarray(idxs, int)
                nuevos_op = np.c_[pts_ok[ii, 0], y_ok[ii], pts_ok[ii, 1], rot_ok[ii], esc_ok[ii]].astype(np.float32)
                op = np.concatenate([op, nuevos_op])
                ot = np.concatenate([ot, tip_ok[ii]])
                ox = np.concatenate([ox, np.full(len(ii), MARCA_SAT, np.uint16)])

            datos = dict(op=op, ot=ot, ox=ox)
            if "cb" in o:
                datos["cb"] = o["cb"]
            guardar(r, datos, ex)
            tocadas += 1

    conteo = collections.Counter(TI[int(k)] for k in tip_ok)
    print(f"Macro-vegetacion satelital anadida: {len(pts_ok)} plantas {dict(conteo)} en {tocadas} teselas ({time.time() - t0:.1f} s)")

if __name__ == "__main__":
    main()
