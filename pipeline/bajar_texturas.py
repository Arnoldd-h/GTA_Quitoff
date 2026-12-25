"""Baja texturas CC0 de ambientCG (1K JPG); extrae solo color, normal y rugosidad."""
import requests, pathlib, zipfile, io, re
from concurrent.futures import ThreadPoolExecutor
OUT = pathlib.Path(__file__).resolve().parent.parent / "datos" / "tex"
IDS = ["Asphalt012","Asphalt025C","PavingStones070","PavingStones128","PavingStones055","Grass001","RoofingTiles003","RoofingTiles013A",
       "Concrete034","Concrete042A","Plaster001","PaintedPlaster017","Rock030","Ground037","Bricks076C","Tiles074"]
def g(i):
    d = OUT/i
    if d.exists() and any(d.iterdir()): return i, "ya"
    r = requests.get(f"https://ambientcg.com/get?file={i}_1K-JPG.zip", timeout=80, headers={"User-Agent":"texture-fetch-script/1.0"})
    if r.status_code != 200 or r.content[:2] != b"PK": return i, f"FALLO {r.status_code}"
    d.mkdir(exist_ok=True); z = zipfile.ZipFile(io.BytesIO(r.content)); n=0
    for m in z.infolist():
        b = pathlib.PurePosixPath(m.filename).name
        k = re.search(r"_(Color|NormalGL|Roughness)\.jpg$", b)
        if k and m.file_size < 20_000_000: (d/f"{k[1]}.jpg").write_bytes(z.read(m)); n+=1
    return i, f"{n} mapas {len(r.content)//1024} KB"
with ThreadPoolExecutor(6) as p:
    for r in p.map(g, IDS): print("tex", *r)
