#!/bin/sh
# Rehace, renderiza y monta la hoja de cada tipo. Uso: vehiculos_lote.sh carpeta vistas tipo...
T="$1"; V="$2"; shift 2
python blender/bl.py blender/scripts/vehiculos.py "$@" | grep -v Draco || exit 1
for t in "$@"; do R="$R $t:$V"; done
python blender/bl.py blender/scripts/vehiculos_render.py vehiculos "$T" $R | grep -v "Saved\|Draco"
F=""; for t in "$@"; do for v in $(echo $V | tr , ' '); do F="$F ${t}_$v"; done; done
n=$(echo $V | tr , ' ' | wc -w); [ $n -gt 3 ] && n=2
python blender/scripts/vehiculos_hoja.py "$T" "hoja_$1.png" $n $F
