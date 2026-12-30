"""Piezas repetidas de La Ronda hechas con Sculta.  python blender/scripts/ronda_piezas.py [familia ...] [--ver]
Junta comun.sculta con cada familia de blender/scripts/ronda/, la evalua en dos niveles de detalle y comprueba que cada pieza cierre bien.
Deja blender/out/ronda/piezas/<familia>_<lod>.glb y, con --ver, un render por familia en blender/trabajo/ronda/p/."""
import sys, subprocess, pathlib, re, os, time, json
from concurrent.futures import ThreadPoolExecutor
R=pathlib.Path(__file__).resolve().parents[2]; F=R/"blender"/"scripts"/"ronda"; OUT=R/"blender"/"out"/"ronda"/"piezas"; TMP=R/"blender"/"trabajo"/"ronda"/"p"
SC=pathlib.Path(os.environ.get("QUITO_TOOLS",R.parents[1]/"Tools"))/"sculta-main"/"bin"/"sculta.mjs"
def evalua(f, lod, ver):
    TMP.mkdir(parents=True,exist_ok=True); OUT.mkdir(parents=True,exist_ok=True); src=TMP/f"{f}_{lod}.sculta"; src.write_text(f"LOD = {lod}\n"+(F/"comun.sculta").read_text(encoding="utf8")+(F/f"{f}.sculta").read_text(encoding="utf8"),encoding="utf8")
    a=["node",str(SC),"eval","--strict","--critique","--profile","visual","--scene","--out",str(OUT/f"{f}_{lod}.glb")]+(["--render",str(TMP/f"{f}_{lod}.png"),"--view","iso","--size","1400"] if ver else [])+[str(src)]
    t=time.time(); p=subprocess.run(a,capture_output=True,text=True,encoding="utf8",errors="replace",timeout=110); s=p.stdout+p.stderr; return f,lod,s,time.time()-t
if __name__=="__main__":
    a=[x for x in sys.argv[1:] if not x.startswith("-")] or [p.stem for p in sorted(F.glob("*.sculta")) if p.stem!="comun"]; ver="--ver" in sys.argv; mal=0
    with ThreadPoolExecutor(3) as ex:
        for f,l,s,t in ex.map(lambda q:evalua(*q,ver and q[1]==0),[(f,l) for f in a for l in (0,1)]):
            print(f"== {f} lod{l} {t:.1f}s");
            for x in s.splitlines():
                m=re.match(r"- (\S+): V=(\d+) F=(\d+) WT=(\S+) NM=(\d+) .*size=\[([^\]]+)\]",x)
                if m: k=m[4]!="ok" or m[5]!="0"; mal+=k; print(f"   {m[1]:34s} {int(m[3]):6d} tri  {m[6]}"+("   <<< no cierra" if k else ""))
                elif x.startswith(("ERR","WARN","lint[ERR")) : print("  ",x[:240]); mal+=x.startswith("ERR")
    print("todo cierra" if not mal else f"{mal} avisos graves"); sys.exit(bool(mal))
