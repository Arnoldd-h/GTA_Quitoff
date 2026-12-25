#!/bin/sh
# Rehace y renderiza los 8 peatones. Uso: peatones_lote.sh carpeta
T="$1"; V=34,34t,paso
python blender/bl.py blender/scripts/peatones.py 0 1 2 3 4 5 6 7 | grep -v Draco
R=""; F=""; for v in 34 34t paso; do for i in 0 1 2 3 4 5 6 7; do F="$F peaton_${i}_$v"; done; done
for i in 0 1 2 3 4 5 6 7; do R="$R peaton_$i:$V"; done
python blender/bl.py blender/scripts/vehiculos_render.py peatones "$T" $R | grep -v "Saved\|Draco\|Deprec\|use_nodes"
python blender/scripts/vehiculos_hoja.py "$T" hoja_peat.png 8 $F
