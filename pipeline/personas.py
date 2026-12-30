"""Regenera cada vecino por separado para limitar la memoria de Blender y de la simulación."""
import subprocess
import sys
from pathlib import Path

raiz = Path(__file__).resolve().parents[1]
def crear(ide):
    for nombre, args in (("cuerpo", []), ("tela", ["8"]), ("malla", []), ("piel", []), ("hornea", [])):
        comando = [sys.executable, "-u"]
        if nombre not in ("tela", "piel"):
            comando.append("blender/bl.py")
        print(ide, nombre, flush=True)
        subprocess.run([*comando, f"blender/scripts/personas_{nombre}.py", ide, *args], cwd=raiz, check=True)

def detalle(ide):
    subprocess.run([sys.executable, '-u', 'blender/bl.py', 'blender/scripts/personas_hornea.py',
                    ide, '--detalle'], cwd=raiz, check=True)

if __name__ == "__main__":
    solo_detalle = '--detalle' in sys.argv[1:]
    for persona in [p for p in sys.argv[1:] if p != '--detalle'] or ['p01','p02','p03']:
        if not solo_detalle:
            crear(persona)
        detalle(persona)
