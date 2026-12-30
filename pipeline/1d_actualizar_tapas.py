"""Asienta de forma absoluta e idempotente las tapas de alcantarilla y sumideros (q) en m_*.bin sobre el terreno actual."""
import sys, time
import numpy as np
from geo import A, Terreno
from binario import leer, guardar, TAM

def main():
    t0 = time.time()
    T = Terreno()
    carp = A / "ciudad" / "t"
    files = sorted(carp.glob("m_*.bin"))
    if sys.argv[1:2] == ["t"]:
        files = [carp / ("m_%d_%d.bin" % tuple(map(int, k.split(",")))) for k in sys.argv[2:]]
    n_mod = 0
    for f in files:
        arr, extra = leer(f)
        if "q" not in arr or not len(arr["q"]):
            continue
        stem = f.stem.split("_")
        ix, iz = int(stem[1]), int(stem[2])
        q = np.array(arr["q"], copy=True)
        wx = ix * TAM + q[:, 0] / 100.0
        wz = iz * TAM + q[:, 2] / 100.0

        # Leer clase de superficie real de s_ix_iz.bin si existe (0,1,2,12 calzada a +0.014m; >=3 acera a +0.162m)
        fs = carp / f"s_{ix}_{iz}.bin"
        alza = np.full(len(q), 0.014, np.float64)
        if fs.exists():
            arr_s, _ = leer(fs)
            if "cl" in arr_s:
                cl = arr_s["cl"]
                lx = np.clip(np.floor(wx - ix * TAM).astype(int), 0, TAM - 1)
                lz = np.clip(np.floor(wz - iz * TAM).astype(int), 0, TAM - 1)
                capa = cl[lz * TAM + lx]
                es_acera = (capa >= 3) & (capa != 12)
                alza = np.where(es_acera, 0.162, 0.014)
        else:
            celda = q[:, 3] // 4
            alza = np.where(celda == 6, 0.162, 0.014)

        wy_new = T.h(wx, wz) + alza
        yb_new = int(np.floor(wy_new.min()))
        ny = np.round((wy_new - yb_new) * 100.0)
        if np.max(np.abs(ny)) > 32760:
            continue
        q[:, 1] = ny.astype(np.int16)
        out = {k: np.array(v, copy=True) for k, v in arr.items()}
        out["q"] = q
        ex = dict(extra or {})
        ex["y"] = yb_new
        guardar(f, out, ex)
        n_mod += 1
    print(f"Tapas asentadas absolutamente en {n_mod}/{len(files)} m_*.bin en {time.time() - t0:.2f} s")

if __name__ == "__main__":
    main()
