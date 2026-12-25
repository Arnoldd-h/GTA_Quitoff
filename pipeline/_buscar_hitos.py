from geo import *; import sys
sys.stdout.reconfigure(encoding="utf8")
K="basílica del voto|basilica del voto|catedral metro|carondelet|compañía de jes|compania de jes|virgen de|panecillo|estadio ol|atahualpa|quicentro shop|teatro nacional sucre|teatro sucre|casa de la cultura|observatorio|iglesia de santo domingo|iglesia de la merced|basílica de la merced|asamblea nacional|cristal|circasiana|iqon|santa teresita|cruz del papa|independencia|arzobispal|bolívar|hotel quito|colón|san francisco | quito|convento y museo|jardín botánico|templete|epiq|swiss|centro cultural metro|agustín|el sagrario|plaza grande|plaza de san|museo nacional|vivarium|mirador".split("|")
for k in ("edificios","otros","puntos"):
    e,n=osm(k)
    for i in e:
        t=i.get("tags",{}); nm=t.get("name","")
        if nm and any(q in nm.lower() for q in K) and not any(t.get(z) for z in("shop","office")) and t.get("highway")!="bus_stop":
            if i["type"]=="node": p=[(i["lat"],i["lon"])]
            elif i["type"]=="way": p=[n[q] for q in i["nodes"] if q in n]
            else: p=[]
            P=np.array([xz(*q) for q in p]) if p else np.zeros((1,2))
            ty=next((f"{z}={t[z]}" for z in("building","leisure","amenity","tourism","historic","place","natural","highway") if z in t),"?")
            print(i["type"][0],i["id"],nm[:60],"|",ty,"niv",t.get("building:levels"),"h",t.get("height"),"c",P.mean(0).round().astype(int).tolist(),"tam",np.ptp(P,0).round().astype(int).tolist(),"v",len(P))
