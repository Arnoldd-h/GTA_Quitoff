"""Relee los GLB de vehiculos y peatones (sin Blender) y los compara con docs/CONTRATO.md. Tambien escribe vehiculos.json.
Uso: python blender/scripts/vehiculos_comprobar.py [vehiculos] [peatones]"""
import json, struct, sys, os
import numpy as np
RAIZ = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
MOD = os.path.join(RAIZ, "public", "assets", "modelos")
TIPOS = ["sedan", "hatchback", "suv", "camioneta", "taxi", "bus", "trole", "patrullero", "camion", "moto", "deportivo"]
LIMITE = dict(bus=9000, trole=9000, moto=5000)
FIJA = {"taxi", "bus", "trole", "patrullero"}
NT = {5120: ("i1", 1), 5121: ("u1", 1), 5122: ("<i2", 2), 5123: ("<u2", 2), 5125: ("<u4", 4), 5126: ("<f4", 4)}
NC = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4}
fallos = []


def leer(ruta):
    b = open(ruta, "rb").read()
    n = struct.unpack("<I", b[12:16])[0]
    j = json.loads(b[20:20 + n]); bina = b[20 + n + 8:]
    def acc(i):
        a = j["accessors"][i]; v = j["bufferViews"][a["bufferView"]]; t, tam = NT[a["componentType"]]; c = NC[a["type"]]
        o = v.get("byteOffset", 0) + a.get("byteOffset", 0); paso = v.get("byteStride", tam * c)
        crudo = np.frombuffer(bina, "u1")[o:o + paso * (a["count"] - 1) + tam * c]
        ix = np.arange(a["count"])[:, None] * paso + np.arange(tam * c)[None]
        r = crudo[ix].copy().view(t).reshape(a["count"], c)
        return r / np.iinfo(t).max if a.get("normalized") else r
    return j, acc, len(b)


def prims(j, acc, nodo):
    for p in j["meshes"][nodo["mesh"]]["primitives"]:
        A = {k: acc(i) for k, i in p["attributes"].items()}
        yield j["materials"][p["material"]]["name"], A, acc(p["indices"]).reshape(-1, 3)


def ok(cond, donde, msg):
    if not cond: fallos.append(f"{donde}: {msg}")
    return cond


def normales_bien(A, I):
    """Fraccion de triangulos cuya normal geometrica coincide con la de sus vertices."""
    P, N = A["POSITION"], A["NORMAL"]
    g = np.cross(P[I[:, 1]] - P[I[:, 0]], P[I[:, 2]] - P[I[:, 0]])
    a = np.linalg.norm(g, axis=1) > 1e-9
    return ((g * N[I].sum(1)).sum(1)[a] > 0).mean() if a.any() else 1


def vehiculos():
    datos = {}
    print(f"{'tipo':11}{'tris':>6}{'lod1':>6}{'mat':>4}{'KB':>6}  dimensiones (largo ancho alto)")
    for t in TIPOS:
        ruta = os.path.join(MOD, "vehiculos", t + ".glb")
        if not ok(os.path.exists(ruta), t, "falta el archivo"): continue
        j, acc, tam = leer(ruta)
        D = json.load(open(os.path.join(RAIZ, "blender", "out", "json_vehiculos", t + ".json")))
        N = {n["name"]: n for n in j["nodes"]}
        R = ["rueda_D", "rueda_T"] if t == "moto" else ["rueda_DI", "rueda_DD", "rueda_TI", "rueda_TD"]
        ok(set(N) == {"carroceria", "lod1", *R}, t, f"nodos {sorted(N)}")
        for n in N.values():
            ok("scale" not in n and "rotation" not in n and "matrix" not in n, t, f"{n['name']} lleva rotacion o escala")
            ok(n["name"] in R or "translation" not in n, t, f"{n['name']} esta desplazado")
        tris, mats, cajas = 0, set(), {}
        for nom, n in N.items():
            P, k = [], 0
            for m, A, I in prims(j, acc, n):
                k += len(I); P.append(A["POSITION"])
                ok(normales_bien(A, I) > .97, t, f"{nom}/{m}: normales al reves en {100 * (1 - normales_bien(A, I)):.0f} %")
                ok(np.isfinite(A["POSITION"]).all() and np.isfinite(A["NORMAL"]).all(), t, f"{nom}/{m}: valores no finitos")
                if nom != "lod1": mats.add(m)
                else: ok("COLOR_0" in A, t, "lod1 sin color por vertice")
                if m == "rotulos": ok("TEXCOORD_0" in A, t, "rotulos sin UV")
            P = np.concatenate(P); cajas[nom] = (P.min(0), P.max(0))
            if nom == "lod1":
                ok(len(j["meshes"][n["mesh"]]["primitives"]) == 1, t, "lod1 con varios materiales"); ok(k <= 500, t, f"lod1 {k} tris"); ok(k == D["tris_lod1"], t, "tris_lod1 no cuadra")
            else: tris += k
        ok(tris <= LIMITE.get(t, 7000), t, f"{tris} triangulos"); ok(tris == D["tris"], t, "tris no cuadra")
        ok(("pintura_fija" if t in FIJA else "pintura") in mats, t, "falta el material de pintura")
        ok(not (t in FIJA and "pintura" in mats), t, "tiene pintura tenible y no deberia")
        falta = {"vidrio", "luz_delantera", "luz_trasera", "goma", "metal", "plastico"} - mats
        ok(not falta, t, f"faltan materiales {falta}")
        if t == "patrullero": ok({"luz_policia_roja", "luz_policia_azul"} <= mats, t, "faltan luces de policia")
        for m in j["materials"]:
            if m["name"] == "pintura":
                c = m["pbrMetallicRoughness"].get("baseColorFactor", [1, 1, 1, 1]); ok(min(c) > .999, t, f"pintura no blanca {c}")
        lo, hi = cajas["carroceria"]
        ok(abs(lo[0] + hi[0]) < .08 and abs(lo[2] + hi[2]) < .16, t, f"no centrado x {lo[0] + hi[0]:.3f} z {lo[2] + hi[2]:.3f}")
        ok(hi[0] - lo[0] <= D["ancho"] + .75, t, "ancho raro"); ok(lo[1] > .05 or t == "trole", t,   # el trole lleva fijo el eje central
            f"la carroceria toca el suelo ({lo[1]:.2f})")
        l0, l1 = cajas["lod1"]
        ok(np.abs(l0 - lo)[1:].max() < .75 and np.abs((l1 - l0) - (hi - lo))[2] < .35, t, f"lod1 no coincide {l1 - l0} {hi - lo}")
        for r in R:
            T, (a, b) = np.array(N[r]["translation"]), cajas[r]
            ok(abs(T[1] - D["radio_rueda"]) < .002 and abs(T[1] + a[1]) < .006, t, f"{r}: no apoya en el suelo ({T[1] + a[1]:.3f})")
            ok(np.abs(a + b)[1:].max() < .01, t, f"{r}: origen fuera del buje")
            ok((T[2] < 0) == (r[6] == "D"), t, f"{r}: delante/detras cambiado")
            if t != "moto":
                ok((T[0] < 0) == (r[7] == "I"), t, f"{r}: izquierda/derecha cambiado"); ok(abs(T[0] + (b[0] if T[0] > 0 else a[0])) <= D["ancho"] / 2 + .04, t, f"{r}: sobresale de la aleta")
        f = D["faros"]; ok(all(q[2] < 0 for q in f), t, "faros mirando atras")
        # el morro lleva luz_delantera y la cola luz_trasera
        for m, A, I in prims(j, acc, N["carroceria"]):
            if m == "luz_delantera": ok(A["POSITION"][:, 2].max() < 0, t, "luz_delantera detras")
            if m == "luz_trasera": ok(A["POSITION"][:, 2].min() > 0, t, "luz_trasera delante")
        ok(all(max(i.get("mimeType", "").endswith(x) for x in ("png", "jpeg")) for i in j.get("images", [])), t, "imagen rara")
        ok("extensionsRequired" not in j, t, f"extensiones obligatorias {j.get('extensionsRequired')}")
        datos[t] = D
        print(f"{t:11}{tris:6}{D['tris_lod1']:6}{len(mats):4}{tam / 1024:6.0f}  {np.round((hi - lo)[[2, 0, 1]], 2)}  {j.get('extensionsUsed', '')}")
    json.dump(datos, open(os.path.join(MOD, "vehiculos", "vehiculos.json"), "w", encoding="utf8"), ensure_ascii=False, indent=1)


def peatones():
    print(f"\n{'peaton':10}{'tris':>6}{'KB':>5}  alto   vertices por parte (tronco, pierna izq., der., brazo izq., der.)")
    for k in range(8):
        t = f"peaton_{k}"; ruta = os.path.join(MOD, "peatones", t + ".glb")
        if not ok(os.path.exists(ruta), t, "falta el archivo"): continue
        j, acc, tam = leer(ruta)
        n = [x for x in j["nodes"] if "mesh" in x]
        ok(len(n) == 1 and len(j["meshes"]) == 1, t, "debe ser una malla")
        ok(not {"scale", "rotation", "matrix", "translation"} & set(n[0]), t, "nodo con transformacion")
        P = list(prims(j, acc, n[0])); ok(len(P) == 1, t, f"{len(P)} materiales")
        _, A, I = P[0]
        ok(len(I) <= 1000, t, f"{len(I)} triangulos"); ok("COLOR_0" in A, t, "sin color")
        ok(normales_bien(A, I) > .97, t, f"normales al reves {100 * (1 - normales_bien(A, I)):.1f} %")
        if not ok("TEXCOORD_1" in A, t, "falta el segundo UV 'parte'"): continue
        V, u = A["POSITION"], A["TEXCOORD_1"][:, 0]
        idp = np.round(u * 8 - .5).astype(int)
        ok(np.abs((idp + .5) / 8 - u).max() < 1e-4, t, "u de 'parte' fuera de los valores validos"); ok(set(idp) == {0, 1, 2, 3, 4}, t, f"partes {set(idp)}")
        ok((idp[I] == idp[I][:, :1]).all(), t, "hay triangulos que mezclan partes")
        c = [V[idp == q] for q in range(5)]
        ok(c[0][:, 1].min() > .30, t, "el tronco baja demasiado")
        for q, sg in ((1, -1), (2, 1)):   # x = este; izquierda = -x
            ok((np.sign(c[q][:, 0].mean()) == sg) and c[q][:, 0].dot(np.full(len(c[q]), sg)).min() > -.035, t, f"pierna {q}: cruza al otro lado")
            ok(c[q][:, 1].min() < .012, t, f"pierna {q}: no llega al suelo ({c[q][:, 1].min():.3f})"); ok(.86 < c[q][:, 1].max() < 1.02, t, f"pierna {q}: tope {c[q][:, 1].max():.2f}")
        for q, sg in ((3, -1), (4, 1)):
            ok(c[q][:, 0].dot(np.full(len(c[q]), sg)).min() > .06, t, f"brazo {q}: se mete en el tronco")
            ok(1.38 < c[q][:, 1].max() < 1.52, t, f"brazo {q}: hombro en {c[q][:, 1].max():.2f}"); ok(.66 < c[q][:, 1].min() < .85, t, f"brazo {q}: mano en {c[q][:, 1].min():.2f}")
        for a, b in ((1, 2), (3, 4)):
            ok(abs(len(c[a]) - len(c[b])) < 25, t, f"extremidades {a}/{b} desiguales: {len(c[a])}/{len(c[b])}")
        # cada extremidad es continua de arriba abajo: sin huecos de altura en sus triangulos
        for q in (1, 2, 3, 4):
            Y = np.sort(V[I[idp[I[:, 0]] == q]][:, :, 1], axis=1); Y = Y[Y[:, 0].argsort()]; tope = Y[0, 2]; hueco = 0
            for a, _, b in Y: hueco = max(hueco, a - tope); tope = max(tope, b)
            ok(hueco < .012, t, f"parte {q}: hueco de {hueco:.3f} m")
        # cara hacia -z: la punta de los zapatos esta delante
        pies = V[(idp > 0) & (idp < 3) & (V[:, 1] < .06)]; ok(-pies[:, 2].min() > pies[:, 2].max(), t, "mira hacia atras")
        print(f"{t:10}{len(I):6}{tam / 1024:5.0f}  {V[:, 1].max():.2f}   {[len(x) for x in c]}")


if __name__ == "__main__":
    q = sys.argv[1:] or ["vehiculos", "peatones"]
    if "vehiculos" in q: vehiculos()
    if "peatones" in q: peatones()
    print("\nFALLOS:" if fallos else "\nSin fallos"); print("\n".join(fallos))
