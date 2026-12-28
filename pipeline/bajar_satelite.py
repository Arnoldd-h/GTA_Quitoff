"""Descarga ortofoto satelital de Quito (Esri World Imagery z15, ~4.7 m/px) para clasificacion fotogrametrica de vegetacion y biomas."""
import math, pathlib, requests
from concurrent.futures import ThreadPoolExecutor

OUT = pathlib.Path(__file__).resolve().parent.parent / "datos" / "sat"
OUT.mkdir(parents=True, exist_ok=True)

def tile_xy(lat, lon, z):
    n = 2 ** z
    x = (lon + 180.0) / 360.0 * n
    y = (1.0 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2.0 * n
    return x, y

def descargar(item):
    z, x, y = item
    f = OUT / f"{z}_{x}_{y}.jpg"
    if f.exists() and f.stat().st_size > 500:
        return f.stat().st_size
    url = f"https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
    r = requests.get(url, timeout=30, headers={"User-Agent": "QuitoPhotogrammetryVeg/1.0"})
    r.raise_for_status()
    f.write_bytes(r.content)
    return len(r.content)

def main():
    z = 15
    s, w, n, e = -0.2365, -78.5285, -0.1670, -78.4675
    x0, y0 = tile_xy(n, w, z)
    x1, y1 = tile_xy(s, e, z)
    tareas = [(z, x, y) for x in range(int(x0), int(x1) + 1) for y in range(int(y0), int(y1) + 1)]
    with ThreadPoolExecutor(8) as pool:
        tams = list(pool.map(descargar, tareas))
    print(f"satelite z{z}: {len(tams)} teselas ({int(x1)-int(x0)+1}x{int(y1)-int(y0)+1}), {sum(tams)//1024} KB en {OUT}")

if __name__ == "__main__":
    main()
