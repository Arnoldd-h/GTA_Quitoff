"""Materiales de la version detallada de una persona (coleccion Alta). Los usan personas_hornea.py y personas_ver.py."""
import bpy, pathlib
from personas_base import RAIZ, MH, TOOLS
TRAB = RAIZ / "blender" / "trabajo"


def imagen(p, dato=False):
    i = bpy.data.images.load(str(p), check_existing=True); i.colorspace_settings.name = "Non-Color" if dato else "sRGB"; return i


class Mat:
    def __init__(s, nombre):
        s.m = bpy.data.materials.new(nombre); s.m.use_nodes = True; s.N, s.U = s.m.node_tree.nodes, s.m.node_tree.links; s.b = s.N["Principled BSDF"]; s.x = 0
    def nodo(s, t, **k):
        n = s.N.new(t); s.x -= 40; n.location = (-300 + s.x, 300 + s.x)
        for a, v in k.items(): setattr(n, a, v)
        return n
    def tex(s, p, dato=False, uv=None):
        n = s.nodo("ShaderNodeTexImage", image=imagen(p, dato))
        if uv: u = s.nodo("ShaderNodeUVMap", uv_map=uv); s.U.new(u.outputs[0], n.inputs[0])
        return n
    def pon(s, **k): [setattr(s.b.inputs[a.replace("_", " ")], "default_value", v) for a, v in k.items()]
    def une(s, sal, ent): s.U.new(sal, s.b.inputs[ent] if isinstance(ent, str) else ent)
    def grano(s, escala, fuerza, normal=None, alto=None, dist=.001):
        """Relieve fino: ruido (o una imagen de alturas) sobre la normal que ya haya."""
        n = s.nodo("ShaderNodeBump"); n.inputs["Strength"].default_value = fuerza; n.inputs["Distance"].default_value = dist
        if alto is None: co = s.nodo("ShaderNodeTexCoord"); r = s.nodo("ShaderNodeTexNoise"); r.inputs["Scale"].default_value = escala; r.inputs["Detail"].default_value = 3; s.U.new(co.outputs["Object"], r.inputs["Vector"]); alto = r.outputs[0]
        s.U.new(alto, n.inputs["Height"])
        if normal is not None: s.U.new(normal, n.inputs["Normal"])
        return n.outputs[0]
    def mapa_normal(s, p, fuerza=1.): t = s.tex(p, True); n = s.nodo("ShaderNodeNormalMap"); n.inputs[0].default_value = fuerza; s.U.new(t.outputs[0], n.inputs[1]); return n.outputs[0]


def viste(ide, f, O):
    """Crea y asigna los materiales. Devuelve {pieza: material}."""
    R = {}
    m = Mat("piel"); m.une(m.tex(TRAB / f"{ide}_piel_c.png").outputs[0], "Base Color"); m.une(m.tex(TRAB / f"{ide}_piel_r.png", True).outputs[0], "Roughness"); m.une(m.grano(0, 1, alto=m.tex(TRAB / f"{ide}_piel_h.png", True).outputs[0], dist=.002), "Normal")
    m.pon(Subsurface_Weight=1., Subsurface_Radius=(1., .35, .18), Subsurface_Scale=.0035, IOR=1.4); R["cuerpo"] = m
    m = Mat("ojo"); t = m.tex(MH / "eyes" / "materials" / f"{f.get('ojos', 'brown')}_eye.png"); g = m.nodo("ShaderNodeGamma"); g.inputs[1].default_value = 1.25; m.une(t.outputs[0], g.inputs[0]); m.une(g.outputs[0], "Base Color"); m.pon(Roughness=.07, IOR=1.38, Coat_Weight=.6, Coat_Roughness=.03); R["ojos"] = m
    m = Mat("dientes"); m.pon(Base_Color=(.5, .42, .33, 1), Roughness=.3); R["dientes"] = m
    m = Mat("pestanas"); t = m.tex(next((MH / "eyelashes" / f.get("pestanas", "eyelashes01")).glob("*.png"))); m.une(t.outputs[1], "Alpha"); m.pon(Base_Color=(.012, .010, .009, 1), Roughness=.6); R["pestanas"] = m
    m = Mat("pelo"); t = m.tex(TRAB / f"{ide}_pelo_c.png"); m.une(t.outputs[0], "Base Color"); m.une(t.outputs[1], "Alpha"); m.pon(Roughness=.48, Specular_IOR_Level=.35); q = [p for p in (MH / "hair" / f["pelo"]["de"]).glob("*normal*.png")]
    if q: m.une(m.mapa_normal(q[0], .8), "Normal")
    R["pelo"] = m
    for p in [*f["prendas"], dict(n="zapatos", de=(f["zapatos"], 0))]:
        n = p["n"]; m = Mat(n); m.une(m.tex(TRAB / f"{ide}_{n}_c.png").outputs[0], "Base Color"); q = [x for x in (MH / "clothes" / p["de"][0]).glob("*normal*.png")]; nm = m.mapa_normal(q[0], p.get("relieve", 1.)) if q and p.get("relieve", 1.) else None
        if n == "zapatos": m.pon(Roughness=.42); m.une(m.grano(420, .25, nm, dist=.0004), "Normal")
        else: m.pon(Roughness=.86, Specular_IOR_Level=.25, Sheen_Weight=.12, Sheen_Roughness=.6); m.une(m.grano(900 if p["tela"] == "camisa" else 620, .55, nm, dist=.0005), "Normal")
        R[n] = m
    for n, m in R.items():
        if n in O: O[n].data.materials.clear(); O[n].data.materials.append(m.m)
    if "cejas" in O: O["cejas"].hide_render = True; O["cejas"].hide_set(True)      # ya van pintadas en la piel
    if "dientes" in O: O["dientes"].hide_render = True; O["dientes"].hide_set(True)
    return {k: v.m for k, v in R.items()}
