"""Baja relieve Terrarium (AWS Terrain Tiles): z14 ciudad, z11 entorno (Pichincha)."""
import math, requests, pathlib
from concurrent.futures import ThreadPoolExecutor
OUT = pathlib.Path(__file__).resolve().parent.parent / "datos" / "dem"
def t(lat, lon, z):
    n = 2**z; return (lon+180)/360*n, (1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n
def g(a):
    z,x,y = a; f = OUT/f"{z}_{x}_{y}.png"
    if f.exists(): return f.stat().st_size
    r = requests.get(f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png", timeout=40, headers={"User-Agent":"dem-extract-script/1.0"}); r.raise_for_status()
    f.write_bytes(r.content); return len(r.content)
J=[]
for z,(s,w,n,e) in {14:(-0.250,-78.545,-0.153,-78.452), 11:(-0.50,-78.80,0.10,-78.20)}.items():
    x0,y0=t(n,w,z); x1,y1=t(s,e,z)
    J+=[(z,x,y) for x in range(int(x0),int(x1)+1) for y in range(int(y0),int(y1)+1)]
with ThreadPoolExecutor(8) as p: r=list(p.map(g,J))
print("dem", len(r), "teselas", sum(r)//1024, "KB")
