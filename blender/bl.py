"""Lanza Blender 5.0 en segundo plano con un maximo de 2 procesos a la vez en todo el equipo (poca RAM).
Uso: python blender/bl.py blender/scripts/mi_script.py [args...]   (los args llegan tras '--' en sys.argv)"""
import sys, subprocess, time, msvcrt, pathlib, os
BL = r"C:\Program Files\Blender Foundation\Blender 5.0\blender.exe"
d = pathlib.Path(__file__).resolve().parent; f = None; t0 = time.time()
while f is None:
    for i in (0,1):
        h = open(d/f".turno{i}", "a+")
        try: h.seek(0); msvcrt.locking(h.fileno(), msvcrt.LK_NBLCK, 1); f = h; break
        except OSError: h.close()
    if f is None: time.sleep(1)
t1 = time.time()
# perfil aparte: lo que se lanza desde aqui ni lee ni escribe la configuracion del Blender de cada uno
tools = pathlib.Path(os.environ.get("QUITO_TOOLS", d.parents[2]/"Tools")); amb = dict(os.environ)
if tools.is_dir(): perfil = tools/"blender-perfil"; perfil.mkdir(exist_ok=True); amb["BLENDER_USER_RESOURCES"] = str(perfil)
p = subprocess.run([BL,"--background","--factory-startup","--python-exit-code","3","--python",sys.argv[1],"--",*sys.argv[2:]],
    stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding="utf8", errors="replace", timeout=540, env=amb)
R = ("Fra:","Saved:","INFO:","Time:","Blender 5.0","Blender quit","Info: ")
print("\n".join(l for l in p.stdout.splitlines() if l.strip() and not l.startswith(R) and "| INFO" not in l)[-6000:])
print(f"[bl] salida {p.returncode}  espera {t1-t0:.0f}s  blender {time.time()-t1:.0f}s"); sys.exit(p.returncode)
