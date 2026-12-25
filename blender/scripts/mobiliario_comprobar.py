"""Relee cada GLB, lo contrasta con el contrato y escribe mobiliario.json. Python del sistema:  python blender/scripts/mobiliario_comprobar.py"""
import json, struct, pathlib, sys, io
import numpy as np
from PIL import Image
RAIZ = pathlib.Path(__file__).resolve().parents[2]; DIR = RAIZ / "public/assets/modelos/mobiliario"; FICHAS = RAIZ / "blender/out/mobiliario_fichas"
SEN = "senal_pare senal_ceda senal_una_via_d senal_una_via_i senal_no_estacionar senal_no_entre senal_50 senal_30 senal_peatones senal_escolar senal_curva senal_radar placa_calle senal_guia semaforo_brazo semaforo_poste".split()
MOB = "farola farol_colonial poste_electrico parada_bus parada_trole parada_trole_c metro_boca banca basurero contenedor_basura hidrante bolardo cono barrera valla_publicitaria kiosco puesto_comida cabina buzon bicicletas baranda pileta".split()
ARB = "arbol_urbano eucalipto palmera cipres arupo".split(); VEG = ARB + ["arbusto", "seto", "agave"]
PLACA = {"placa_calle", "senal_guia", "valla_publicitaria"}; LUZ = {"farola", "farol_colonial"}
TIPO = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}; NC = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4}

def leer(f):
    b = f.read_bytes(); assert b[:4] == b"glTF"; n = struct.unpack("<I", b[12:16])[0]; j = json.loads(b[20:20 + n]); bi = b[28 + n:]
    def acc(i):
        a = j["accessors"][i]; v = j["bufferViews"][a["bufferView"]]; t = TIPO[a["componentType"]]; c = NC[a["type"]]; o = v.get("byteOffset", 0) + a.get("byteOffset", 0); paso = v.get("byteStride", 0)
        if paso and paso != c * t().nbytes: d = np.stack([np.frombuffer(bi, t, c, o + k * paso) for k in range(a["count"])])
        else: d = np.frombuffer(bi, t, a["count"] * c, o).reshape(-1, c)
        return d.astype(np.float64) / np.iinfo(t).max if a.get("normalized") else d
    ims = [Image.open(io.BytesIO(bi[(v := j["bufferViews"][i["bufferView"]]).get("byteOffset", 0):][:v["byteLength"]])) for i in j.get("images", [])]
    return j, acc, ims

fallos, tabla = [], {}; fichas = {}
def ok(n, c, msg):
    if not c: fallos.append(f"{n}: {msg}")

for n in SEN + MOB + VEG + [a + "_lejos" for a in ARB]:
    tro = n.startswith("parada_trole"); f = DIR / f"{n}.glb"   # las estaciones: cuatro materiales y cimientos bajo el suelo
    if not f.exists(): fallos.append(f"{n}: NO EXISTE"); continue
    j, acc, ims = leer(f); lej = n.endswith("_lejos"); mats = [m["name"] for m in j["materials"]]; pr = j["meshes"][0]["primitives"]
    ok(n, len(j["nodes"]) == 1 and len(j["meshes"]) == 1, "mas de un nodo o malla"); nd = j["nodes"][0]; ok(n, not any(k in nd for k in ("rotation", "scale", "translation", "matrix")), "nodo con transformacion")
    ok(n, len(pr) <= (4 if tro else 2) and len(mats) <= (4 if tro else 2), f"{len(pr)} materiales"); P = [acc(p["attributes"]["POSITION"]) for p in pr]; I = [acc(p["indices"]).ravel() for p in pr]; tris = sum(len(i) // 3 for i in I); V = np.vstack(P); lo, hi = V.min(0), V.max(0)
    ok(n, all("COLOR_0" in p["attributes"] and "NORMAL" in p["attributes"] for p in pr), "sin color o normales"); ok(n, (-.95 if tro else -.35) < lo[1] < .02, f"base en y={lo[1]:.2f}"); ok(n, all(max(i.size) <= 512 for i in ims), "imagen grande"); ok(n, len(ims) <= 1, f"{len(ims)} imagenes")
    ok(n, "KHR_draco_mesh_compression" not in j.get("extensionsUsed", []), "draco"); lim = 8 if lej else 900 if n in VEG else 1500; ok(n, tris <= lim, f"{tris} triangulos > {lim}")
    if n in MOB: ok(n, tris >= 150, f"solo {tris} triangulos")
    nor = np.vstack([acc(p["attributes"]["NORMAL"]) for p in pr]); ok(n, abs(np.linalg.norm(nor, axis=1) - 1).max() < .02, "normales sin normalizar")
    deg = sum(int((np.linalg.norm(np.cross(p[i[1::3]] - p[i[::3]], p[i[2::3]] - p[i[::3]]), axis=1) < 1e-9).sum()) for p, i in zip(P, I)); extra = ""
    # coherencia entre cara y normal guardada
    for p, a, i in zip(pr, P, I):
        N = acc(p["attributes"]["NORMAL"]); g = np.cross(a[i[1::3]] - a[i[::3]], a[i[2::3]] - a[i[::3]]); s = (g * (N[i[::3]] + N[i[1::3]] + N[i[2::3]])).sum(1); malas = int((s < -1e-7).sum()); ok(n, malas <= .03 * len(s), f"{malas}/{len(s)} caras contra su normal")
    if n in PLACA:
        ok(n, "placa_texto" in mats, "falta placa_texto"); k = [i for i, p in enumerate(pr) if mats[p["material"]] == "placa_texto"][0]; uv = acc(pr[k]["attributes"]["TEXCOORD_0"]); ok(n, np.allclose(uv.min(0), 0, atol=.002) and np.allclose(uv.max(0), 1, atol=.002), "UV de la placa no es 0..1")
        N = acc(pr[k]["attributes"]["NORMAL"]); sur = N[:, 2] > .9; ok(n, sur.any(), "la placa no mira a +z"); q = P[k][sur]; u = uv[sur]; ok(n, np.corrcoef(q[:, 0], u[:, 0])[0, 1] > .99 and np.corrcoef(q[:, 1], 1 - u[:, 1])[0, 1] > .99, "texto en espejo o invertido")
        if n == "placa_calle":
            u1 = acc(pr[k]["attributes"]["TEXCOORD_1"])[:, 0]; ok(n, np.allclose(u1[abs(N[:, 2]) > .9], .25) and np.allclose(u1[abs(N[:, 0]) > .9], .75), "UV1 placa")
        extra = f"cara {np.ptp(q[:, 0]):.2f} x {np.ptp(q[:, 1]):.2f} m"
    if n in LUZ: m = [m for m in j["materials"] if m["name"] == "luz_farola"]; ok(n, m and sum(m[0].get("emissiveFactor", [0])) > 0, "luz_farola sin emision")
    if n.startswith("senal_") and n != "senal_guia":   # el dibujo mira a +z (sur) y se lee al derecho
        uv, N, a = acc(pr[0]["attributes"]["TEXCOORD_0"]), acc(pr[0]["attributes"]["NORMAL"]), P[0]; fr = np.zeros(len(a), bool); fr[(N[:, 2] > .99) & (abs(a[:, 2] - hi[2]) < .06) & (a[:, 1] > 1.6)] = True; fr &= np.array([abs(a[k, 2] - .052) < .004 for k in range(len(a))])
        ok(n, fr.sum() >= 4 and np.corrcoef(a[fr, 0], uv[fr, 0])[0, 1] > .95 and np.corrcoef(a[fr, 1], 1 - uv[fr, 1])[0, 1] > .95, "cara de la senal mal orientada")
    if n.startswith("semaforo"):
        a = pr[0]["attributes"]; u, c, N, uv = acc(a["TEXCOORD_1"])[:, 0], acc(a["COLOR_0"])[:, :3], acc(a["NORMAL"]), acc(a["TEXCOORD_0"]); alt = {}
        vivo = (c.max(1) > .3) & (c.max(1) > 2.2 * np.median(c, 1)) | (c[:, 1] > 2.5 * c[:, 0]) & (c[:, 1] > .3)
        for nom, uu, cond in (("roja", .125, c[:, 0] > 4 * c[:, 1]), ("ambar", .375, (c[:, 0] > c[:, 1]) & (c[:, 1] > .15) & (c[:, 1] > 8 * c[:, 2])), ("verde", .625, c[:, 1] > 2.5 * c[:, 0])):
            s = abs(u - uu) < .01
            if nom == "ambar" and n == "semaforo_poste": ok(n, not s.any(), "ambar en peatonal"); continue
            ok(n, s.any() and cond[s].all() and (N[s, 2] > .99).all(), f"lampara {nom}: color u orientacion"); alt[nom] = np.unique(P[0][s, 1].round(2)); extra += f"{nom} {int(s.sum())}v y={P[0][s, 1].mean():.2f}; "
        ok(n, set(np.unique(u.round(3))) <= {.125, .375, .625, .875}, f"valores de lampara {np.unique(u.round(3))}")
        for cx in ((4.2, 0) if n == "semaforo_brazo" else (0,)):
            m = {k: P[0][(abs(u - q) < .01) & (abs(P[0][:, 0] - cx) < .5), 1].mean() for k, q in (("roja", .125), ("ambar", .375), ("verde", .625)) if ((abs(u - q) < .01)).any()}; ok(n, list(m) == sorted(m, key=lambda k: -m[k]), f"orden de luces en x={cx}")
    if n in VEG or lej:
        u = np.concatenate([acc(p["attributes"]["TEXCOORD_1"])[:, 0] for p in pr]); b = V[:, 1] < lo[1] + .06; ok(n, u.min() >= -.001 and u.max() <= 1.001 and u[b].max() < .12, f"viento en la base {u[b].max():.2f}"); ok(n, u.max() > .55, f"viento maximo {u.max():.2f}"); extra = f"viento {u[b].max():.2f}..{u.max():.2f}"
        if n != "agave": m = j["materials"][0]; ok(n, m.get("alphaMode") == "MASK" and abs(m.get("alphaCutoff", .5) - .5) < .01, f"alfa {m.get('alphaMode')} {m.get('alphaCutoff')}"); ok(n, ims and ims[0].mode == "RGBA", "textura sin alfa"); extra += " doble" if m.get("doubleSided") else " simple"
    if lej: ok(n, ims[0].size == (256, 512), f"impostor {ims[0].size}")
    if not lej:
        d = json.loads((FICHAS / f"{n}.json").read_text()); ok(n, d["tris"] == tris, f"ficha {d['tris']} != {tris}"); ok(n, abs(d["alto"] - hi[1]) < .06, f"alto ficha {d['alto']} != {hi[1]:.2f}"); fichas[n] = d
        if d["luz"]: k = [i for i, p in enumerate(pr) if mats[p["material"]] == "luz_farola"][0]; q = (P[k].min(0) + P[k].max(0)) / 2; ok(n, np.linalg.norm(q - d["luz"]) < .3, f"luz lejos del foco {q}")
        if "caja" in d: c = d["caja"]; ok(n, c[0] < c[2] and c[1] < c[3], "caja invertida")
    tam = hi - lo; tabla[n] = tris; print(f"{n:22}{tris:5} tris  {tam[0]:5.2f} x {tam[1]:5.2f} x {tam[2]:5.2f} m  {'+'.join(mats):30} {'/'.join(str(i.size[0]) + 'x' + str(i.size[1]) for i in ims):9} {f.stat().st_size // 1024:4} KB {('deg ' + str(deg)) if deg else ''} {extra}")
(DIR / "mobiliario.json").write_text(json.dumps(fichas, indent=1, ensure_ascii=False), encoding="utf8")
sobra = {f.stem for f in DIR.glob("*.glb")} - set(tabla); ok("carpeta", not sobra, f"sobran {sobra}")
print(f"\n{len(tabla)} archivos, {sum(f.stat().st_size for f in DIR.glob('*')) / 1e6:.1f} MB, {len(fichas)} tipos en mobiliario.json\nFALLOS: {len(fallos)}"); print("\n".join(fallos)); sys.exit(bool(fallos))
