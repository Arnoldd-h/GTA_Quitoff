"""Texturas compartidas de los edificios emblematicos. Saca las imagenes repetidas de cada GLB (81 copias de 11) y anota en
material.extras.tex que textura usa; comprime los maestros de datos/hitos1k a public/assets/tex/h_*.bin.
Antes: python blender/scripts/hitos_texturas.py 1024 .   Hay que volver a pasarlo tras exportar un hito desde Blender."""
import importlib, json, struct, sys; from geo import *; C=importlib.import_module("10_comprimir")
def aligera(p):
    b=p.read_bytes(); n=struct.unpack_from("<I",b,12)[0]; j=json.loads(b[20:20+n]); B=b[28+n:]
    if "images" not in j: return 0
    im=[i.get("name","") for i in j["images"]]; q=0
    for m in j["materials"]:
        r=m.get("pbrMetallicRoughness",{}); t=r.pop("baseColorTexture",None); m.pop("normalTexture",None)
        if t: m.setdefault("extras",{})["tex"]=im[j["textures"][t["index"]]["source"]].rsplit("_",1)[0]
    fuera={i["bufferView"] for i in j["images"]}; nv={}; V=[]; D=b""
    for k,v in enumerate(j["bufferViews"]):
        if k in fuera: q+=v["byteLength"]; continue
        d=B[v.get("byteOffset",0):v.get("byteOffset",0)+v["byteLength"]]; d+=b"\0"*(-len(d)%4); nv[k]=len(V); v["byteOffset"]=len(D); V.append(v); D+=d
    j["bufferViews"]=V
    for a in j["accessors"]: a["bufferView"]=nv[a["bufferView"]]
    for k in ("images","textures","samplers"): j.pop(k,None)
    j["buffers"]=[{"byteLength":len(D)}]; t=json.dumps(j,separators=(",",":")).encode(); t+=b" "*(-len(t)%4)
    p.write_bytes(struct.pack("<III",0x46546C67,2,28+len(t)+len(D))+struct.pack("<II",len(t),0x4E4F534A)+t+struct.pack("<II",len(D),0x004E4942)+D); return q
if __name__=="__main__":
    if "g" in sys.argv[1:] or len(sys.argv)==1:
        for p in sorted((A/"modelos"/"hitos").glob("*.glb")): print(p.name,"fuera",aligera(p)//1000,"KB")
    if "t" in sys.argv[1:] or len(sys.argv)==1:
        for n in ("muro","sillar","teja","pizarra","hormigon","cesped"):
            c=C.abre(D/"hitos1k"/f"{n}_c.png"); C.capa(f"h_{n}",C.con_alfa(c,np.full(c.shape[:2],255,np.uint8)),C.abre(D/"hitos1k"/f"{n}_n.png"))
            for q in "cn": (A/"hitos").mkdir(exist_ok=True); C.Image.open(D/"hitos1k"/f"{n}_{q}.png").convert("RGB").resize((512,512),C.Image.LANCZOS).save(A/"hitos"/f"{n}_{q}.jpg",quality=86)   # reserva
