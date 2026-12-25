import json, collections as C, math, sys
sys.stdout.reconfigure(encoding="utf8")
L=lambda k: json.load(open(f"datos/osm/{k}.json",encoding="utf8"))["elements"]
b=[e for e in L("edificios") if e["type"]!="node" and "tags" in e]; print("EDIF",len(b),C.Counter(e["tags"]["building"] for e in b).most_common(14))
print("con niveles",sum("building:levels" in e["tags"] for e in b),"altura",sum("height" in e["tags"] for e in b),"nombre",sum("name" in e["tags"] for e in b))
print(C.Counter(e["tags"].get("building:levels") for e in b).most_common(14))
K=("basílica","basilica","catedral","carondelet","compañía","san francisco","virgen","panecillo","olímpico","quicentro","teatro nacional","casa de la cultura","observatorio","merced","santo domingo","legislat","asamblea")
print("HITOS",[(e["type"],e["id"],e["tags"]["name"]) for e in b if any(k in e["tags"].get("name","").lower() for k in K)][:45])
o=[e for e in L("otros") if e["type"]!="node" and "tags" in e]; print("OTROS",C.Counter(f"{k}={e['tags'][k]}" for e in o for k in("leisure","landuse","natural","place","waterway") if k in e["tags"]).most_common(26))
p=[e for e in L("puntos") if "tags" in e]; print("PUNTOS",len(p),C.Counter(f"{k}={e['tags'][k]}" for e in p for k in("highway","natural","railway","amenity","public_transport") if k in e["tags"]).most_common(34))
print("arboles", sum(e["tags"].get("natural")=="tree" for e in p))
