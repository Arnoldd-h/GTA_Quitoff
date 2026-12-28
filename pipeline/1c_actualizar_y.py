"""Actualiza en segundos la cota Y de objetos (o_*.bin), cables, placas y trafico.json
aplicando delta = H_nuevo(x,z) - H_orig(x,z) para mantener arboles, postes, faroles
y semaforos apoyados sobre el terreno banqueado sin tocar puentes ni tuneles. Guarda en datos/terreno_objetos.npz el relieve sobre el que quedan apoyados: repetirlo no los mueve dos veces.
"""
import json, math, time
from pathlib import Path
import numpy as np
from geo import D, A, CELDA
from binario import leer, guardar

def h_grid(H, x0, z0, x, z):
    u = (np.asarray(x, float) - x0) / CELDA
    v = (np.asarray(z, float) - z0) / CELDA
    i = np.clip(np.floor(u).astype(int), 0, H.shape[1] - 2)
    j = np.clip(np.floor(v).astype(int), 0, H.shape[0] - 2)
    a = np.clip(u - i, 0.0, 1.0)
    b = np.clip(v - j, 0.0, 1.0)
    p = H[j, i]; q = H[j, i + 1]; r = H[j + 1, i]; t = H[j + 1, i + 1]
    return np.where(a >= b, p + (q - p) * a + (t - q) * b, p + (t - r) * a + (r - p) * b)

def main():
    t0 = time.time()
    hecho = D / "terreno_objetos.npz"
    z0 = np.load(hecho if hecho.exists() else D / "terreno_orig.npz")
    z1 = np.load(D / "terreno.npz")
    x0, zz0 = float(z0["x0"]), float(z0["z0"])
    H0, H1 = z0["H"].astype(np.float64), z1["H"].astype(np.float64)
    DH = H1 - H0

    # 1. o_*.bin: objetos, cables y placas de calle
    carp = A / "ciudad" / "t"
    files = sorted(carp.glob("o_*.bin"))
    n_obj = 0
    for f in files:
        arr, extra = leer(f)
        # Copiar porque frombuffer es de solo lectura
        out = {k: np.array(v, copy=True) for k, v in arr.items()}
        cambio = False
        if "op" in out and len(out["op"]):
            op = out["op"]
            dh = h_grid(DH, x0, zz0, op[:, 0], op[:, 2])
            if np.max(np.abs(dh)) > 1e-4:
                op[:, 1] = (op[:, 1] + dh).astype(np.float32)
                cambio = True
                n_obj += len(op)
        if "cb" in out and len(out["cb"]):
            cb = out["cb"]
            dh = h_grid(DH, x0, zz0, cb[:, 0], cb[:, 2])
            if np.max(np.abs(dh)) > 1e-4:
                cb[:, 1] = (cb[:, 1] + dh).astype(np.float32)
                cambio = True
        ex = dict(extra or {})
        if ex.get("placas"):
            pl_nue = []
            for p in ex["placas"]:
                dh = float(h_grid(DH, x0, zz0, p[0], p[2]))
                if abs(dh) > 1e-4:
                    cambio = True
                pl_nue.append([p[0], round(p[1] + dh, 2), p[2], p[3], p[4], p[5]])
            ex["placas"] = pl_nue
        if cambio:
            guardar(f, out, ex)

    # 2. trafico.json: solo desplaza vertices superficiales (|y - H0| < 0.35 m)
    tr_path = A / "ciudad" / "trafico.json"
    tr = json.loads(tr_path.read_text(encoding="utf8"))
    n_v = 0
    for e in tr["aristas"]:
        p = e["p"]
        for i in range(0, len(p), 3):
            x, y, z = p[i], p[i + 1], p[i + 2]
            ho = float(h_grid(H0, x0, zz0, x, z))
            if abs(y - ho) < 0.45:
                hn = float(h_grid(H1, x0, zz0, x, z))
                if abs(hn - ho) > 1e-3:
                    p[i + 1] = round(y + (hn - ho), 2)
                    n_v += 1
    tr_path.write_text(json.dumps(tr, ensure_ascii=False, separators=(",", ":")), encoding="utf8")

    np.savez(hecho, x0=z1["x0"], z0=z1["z0"], H=z1["H"])
    print(f"Actualizados {len(files)} o_*.bin ({n_obj} obj), {n_v} vertices de trafico.json en {time.time() - t0:.2f} s")

if __name__ == "__main__":
    main()
