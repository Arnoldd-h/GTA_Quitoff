"""Baja OpenStreetMap (Overpass) para el corredor Panecillo - La Carolina. Uso: bajar_osm.py <capa>"""
import sys, json, time, requests, pathlib
OUT = pathlib.Path(__file__).resolve().parent.parent / "datos" / "osm"
B = "-0.2345,-78.5260,-0.1690,-78.4700"
Q = {
 "vias": f'[out:json][timeout:90];(way["highway"]({B}););out body;>;out skel qt;',
 "edificios": f'[out:json][timeout:90];(way["building"]({B});relation["building"]({B}););out body;>;out skel qt;',
 "otros": f'[out:json][timeout:90];(way["leisure"]({B});relation["leisure"]({B});way["landuse"]({B});relation["landuse"]({B});'
          f'way["natural"]({B});relation["natural"]({B});way["amenity"]({B});relation["amenity"]({B});way["place"="square"]({B});'
          f'way["area:highway"]({B});way["waterway"]({B}););out body;>;out skel qt;',
 "puntos": f'[out:json][timeout:90];(node["highway"]({B});node["amenity"]({B});node["shop"]({B});node["natural"="tree"]({B});'
           f'node["tourism"]({B});node["historic"]({B});node["public_transport"]({B});node["railway"]({B});node["office"]({B}););out body;',
}
S = ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter", "https://overpass.private.coffee/api/interpreter"]
k = sys.argv[1]; f = OUT / f"{k}.json"
for i in range(6):
    u = S[(i + (len(k) % 2)) % len(S)]
    try:
        r = requests.post(u, data={"data": Q[k]}, headers={"User-Agent": "osm-extract-script/1.0"}, timeout=100)
        if r.status_code == 200 and r.text.lstrip().startswith("{"):
            d = r.json()
            if d["elements"]:
                f.write_text(r.text, encoding="utf8"); print(k, len(d["elements"]), "elementos", len(r.content)//1024, "KB", d.get("remark", "")); break
        print(k, u, r.status_code, r.text[:120].replace("\n", " "))
    except Exception as e: print(k, u, type(e).__name__, str(e)[:100])
    time.sleep(4)
else: sys.exit(f"{k}: sin respuesta")
