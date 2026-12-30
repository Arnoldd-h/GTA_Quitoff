"""Exportar tramos. Sin argumentos exporta toda la calle. Ejemplo: python pipeline/ronda.py 5 6 --rapido"""
from pathlib import Path
import json
import subprocess
import sys
import argparse

raiz=Path(__file__).resolve().parents[1]
tramos=json.loads((raiz/"datos"/"ronda.json").read_text())["tramos"]
p=argparse.ArgumentParser()
p.add_argument("tramos",nargs="*")
p.add_argument("--rapido",action="store_true")
args=p.parse_args()
for k in args.tramos or tramos:
    if k not in tramos: p.error("No existe el tramo "+k)
    comando=[sys.executable,"blender/bl.py","blender/scripts/ronda_exporta.py",k]
    if args.rapido: comando.append("--rapido")
    subprocess.run(comando,cwd=raiz,check=True)
print("Ejecuta npm run ronda:empaquetar para publicar los seis tramos juntos.")
