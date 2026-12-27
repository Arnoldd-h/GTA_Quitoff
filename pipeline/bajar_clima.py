"""Clima historico de Quito para el juego. Sale src/juego/clima-datos.js.   Uso: bajar_clima.py [horas.json ya bajado]
Cantidades (lluvia, dias de lluvia, minima y maxima): normales 1981-2010 de la estacion INAMHI de Quito, publicadas por la OMM.
Forma (hora de la lluvia, rachas, nubes, viento, niebla): reanalisis ERA5 2006-2025, por Open-Meteo. No se usan sus milimetros:
su celda abarca tambien las laderas humedas y da mas del doble de lluvia que la estacion."""
import json, pathlib, sys, numpy as np
RAIZ=pathlib.Path(__file__).resolve().parent.parent; D0,D1="2006-01-01","2025-12-31"
OMM="https://worldweather.wmo.int/en/json/291_en.xml"
ERA=f"https://archive-api.open-meteo.com/v1/archive?latitude=-0.20&longitude=-78.49&start_date={D0}&end_date={D1}&hourly=temperature_2m,relative_humidity_2m,precipitation,cloud_cover,wind_speed_10m&timezone=America%2FGuayaquil"
import requests
c=sorted(requests.get(OMM,timeout=60).json()["city"]["climate"]["climateMonth"],key=lambda m:m["month"])
mm,dias,tmin,tmax=[[float(m[k]) for m in c] for k in("rainfall","raindays","minTemp","maxTemp")]
h=(json.load(open(sys.argv[1],encoding="utf8")) if len(sys.argv)>1 else requests.get(ERA,timeout=300).json())["hourly"]
t=np.array(h["time"],"datetime64[h]")[::24]; g=lambda k: np.array(h[k],float).reshape(-1,24)
P,T,H,C,W=[g(k) for k in("precipitation","temperature_2m","relative_humidity_2m","cloud_cover","wind_speed_10m")]
M=t.astype("datetime64[M]").astype(int)%12; Y=t.astype("datetime64[Y]").astype(int); s=P.sum(1); LM=[31,28.25,31,30,31,30,31,31,30,31,30,31]
# dia de lluvia: el umbral de cada mes que deja los mismos dias de lluvia que mide la estacion
w=np.zeros(len(s),bool)
for m in range(12): q=M==m; w[q]=s[q]>np.quantile(s[q],1-dias[m]/LM[m])
r=lambda v,n=2: round(float(v),n); dia=C[:,6:18].mean(1)/100; F=[]
for m in range(12):
    v=np.isin(M,[(m-1)%12,m,(m+1)%12]); a=v[:-1]; q=M==m; ho=P[q&w].sum(0); ho=ho/ho.sum(); ll=w[1:][a&w[:-1]].mean(); se=w[1:][a&~w[:-1]].mean()
    F.append(dict(mm=mm[m],dias=dias[m],tmin=tmin[m],tmax=tmax[m],racha=r(ll-se),nubes=[r(dia[q&~w].mean()),r(dia[q&w].mean())],fresco=r(T.max(1)[q&~w].mean()-T.max(1)[q&w].mean(),1),
        niebla=r((H[q][:,4:8].max(1)>=97).mean()),horas=[r(x,3) for x in ho],viento=[r(x,1) for x in W[q].mean(0)]))
tm=T.mean(0); forma=[r(x) for x in (tm-tm.min())/(tm.max()-tm.min())]; cn=C.mean(0)/100; ondaN=[r(x) for x in cn-cn[6:18].mean()]
z=np.log(np.array([[s[(Y==y)&(M==m)].sum() for m in range(12)] for y in np.unique(Y)])); z=(z-z.mean(0)).ravel(); mem=np.corrcoef(z[1:],z[:-1])[0,1]
f=lambda o: json.dumps(o,ensure_ascii=False,separators=(",",":"))
(RAIZ/"src"/"juego"/"clima-datos.js").write_text("// Lo escribe pipeline/bajar_clima.py; no se edita a mano.\n"
 "// mm, dias, tmin, tmax: normales 1981-2010, estacion INAMHI de Quito (OMM). Lo demas: ERA5 2006-2025 (Copernicus, por Open-Meteo).\n"
 "// racha = cuanto pesa el dia anterior; nubes = [dia seco, dia de lluvia]; fresco = grados menos si llueve; horas = parte de la lluvia que cae en cada hora; viento en km/h.\n"
 f"export const MEMORIA = {r(mem)};   // parecido entre un mes lluvioso o seco y el siguiente\nexport const FORMA_T = {f(forma)};\nexport const FORMA_NUBES = {f(ondaN)};\n"
 "export const MESES = [\n"+"".join("  "+f(x)+",\n" for x in F)+"];\n",encoding="utf8",newline="\n")
print("memoria",r(mem)); [print(i+1,x["mm"],x["dias"],x["racha"],x["nubes"],x["fresco"],x["niebla"],"hora pico",int(np.argmax(x["horas"]))) for i,x in enumerate(F)]
