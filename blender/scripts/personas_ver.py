"""Renders de control de una persona: frente, lado, tres cuartos, espalda y primeros planos.
Uso: python blender/bl.py blender/scripts/personas_ver.py p01 alta|baja [muestras] [vistas: a b c d cara mano pies]      Deja blender/trabajo/<id>_<version>_<vista>.png"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from personas_base import *
from personas_fichas import FICHAS
from personas_materiales import viste, TRAB
VISTAS = {"a": ((0, 0, .82), 0, 3.3, 60, 0, (420, 800)), "b": ((0, 0, .82), 90, 3.3, 60, 0, (420, 800)), "c": ((0, 0, .82), 38, 3.3, 60, 0, (420, 800)), "d": ((0, 0, .82), 180, 3.3, 60, 0, (420, 800)),
          "cara": ((0, -.035, 1.525), 24, .78, 85, 0, (640, 800)), "perfil": ((0, -.02, 1.525), 82, .80, 85, 0, (640, 800)), "mano": ((.27, -.08, .78), 62, .50, 60, 5, (640, 640)), "pies": ((.03, -.05, .12), 40, .95, 60, 14, (640, 640)), "torso": ((0, -.02, 1.18), 18, 1.35, 60, 0, (640, 800))}


def main(ide, ver, muestras, cuales):
    f = FICHAS[ide]; bpy.ops.wm.open_mainfile(filepath=str(TRAB / f"{ide}_2.blend" if ver == "alta" else OUT / f"persona_{ide}.blend")); s = bpy.context.scene; O = bpy.data.objects; estudio(s, muestras=muestras)
    if ver == "baja":
        # La exportación del juego mira a +Y, el estudio original mira a -Y.
        O["esqueleto"].rotation_euler.z = 0
    if ver == "alta":
        viste(ide, f, O); bpy.data.collections["Baja"].hide_render = True
        for n in ("cuerpo", "zapatos", "ojos", "pelo"): m = O[n].modifiers.new("sub", "SUBSURF"); m.levels = 0; m.render_levels = 1
        import bmesh
        c = O["cuerpo"]; bm = bmesh.new(); bm.from_mesh(c.data); bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < .35], context="VERTS"); bm.to_mesh(c.data); bm.free()      # los pies van dentro del zapato
    for v in cuales or ("a", "b", "c", "d", "cara", "mano"): m, a, d, l, al, t = VISTAS[v]; foto(s, TRAB / f"{ide}_{ver}_{v}.png", m, a, d, lente=l, alza=al, tam=t)


if __name__ == "__main__": a = sys.argv[sys.argv.index("--") + 1:]; main(a[0], a[1], int(a[2]) if len(a) > 2 else 48, a[3:])
