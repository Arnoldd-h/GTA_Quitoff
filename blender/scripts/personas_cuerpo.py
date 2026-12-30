"""Paso 1 de una persona: cuerpo con los rasgos de su ficha, esqueleto, ojos, dientes y prendas, y el movimiento de la pose de partida a la de reposo.
Uso: python blender/bl.py blender/scripts/personas_cuerpo.py p01      Deja blender/trabajo/<id>_1.blend y <id>_tela.npz para personas_tela.py"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from personas_base import *
from personas_fichas import FICHAS
import numpy as np
TRAB = RAIZ / "blender" / "trabajo"; TRAB.mkdir(exist_ok=True); MOV = 36


def suave(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)


def puntos(o, dg):
    e = o.evaluated_get(dg); m = e.to_mesh(); a = np.empty(len(m.vertices) * 3, np.float32); m.vertices.foreach_get("co", a); a = a.reshape(-1, 3); M = np.array(e.matrix_world, np.float32); a = a @ M[:3, :3].T + M[:3, 3]; e.to_mesh_clear(); return a


def caras(me): return np.array([tuple(p.vertices) + (-1,) * (4 - len(p.vertices)) for p in me.polygons if len(p.vertices) < 5], np.int64)


def main(ide):
    f = FICHAS[ide]; s = limpia(); S = mpfb(); H = S["HumanService"]; b = cuerpo(S, f); S["TargetService"].bake_targets(b); r = H.add_builtin_rig(b, "game_engine"); r.name = "esqueleto"
    piezas = {}
    for n, t, q, a in (("ojos", "eyes", "high-poly", "Eyes"), ("dientes", "teeth", "teeth_base", "Teeth"), ("pestanas", "eyelashes", f.get("pestanas", "eyelashes01"), "Eyelashes"), ("cejas", "eyebrows", f["piel"]["cejas"], "Eyebrows"), ("zapatos", "clothes", f["zapatos"], "Clothes"), ("pelo", "hair", f["pelo"]["de"], "Hair")):
        o = H.add_mhclo_asset(asset(t, q), b, asset_type=a, subdiv_levels=0); o.name = n; piezas[n] = o
    I = islas(piezas["zapatos"].data); z = piezas["zapatos"]; piezas["zapatos"] = parte(z, [v for i in I if len(i) == len(I[0]) for v in i], "zapato"); bpy.data.objects.remove(z); piezas["zapatos"].name = "zapatos"
    trajes = {}
    for p in f["prendas"]:
        t, k = p["de"]
        if t not in trajes: o = H.add_mhclo_asset(asset("clothes", t), b, asset_type="Clothes", subdiv_levels=0); trajes[t] = (o, islas(o.data))
        o, I = trajes[t]; piezas[p["n"]] = parte(o, I[k], p["n"])
    for o, _ in trajes.values(): bpy.data.objects.remove(o)
    # movimiento: pose de partida en el cuadro 1, reposo en MOV
    P = r.pose.bones
    def clave(c):
        for p in P: p.rotation_mode = "QUATERNION"; p.keyframe_insert("rotation_quaternion", frame=c); p.keyframe_insert("location", frame=c)
    clave(1); s.frame_set(1); reposo(r, **f["pose"]); [dedos(r, l, **f.get("mano_" + l, {})) for l in "lr"]; clave(MOV); s.frame_start, s.frame_end = 1, MOV
    # datos para la tela
    for m in list(b.modifiers):
        if m.type == "MASK" and m.name != "Hide helpers": b.modifiers.remove(m)      # la piel de debajo se quita al final; aqui hace falta para chocar
    sal, inf = {}, dict(mov=MOV - 1, solidos=["cuerpo"], prendas=[]); J = {x.name: x.head_local.copy() for x in r.data.bones}; tmp = []
    for p in f["prendas"]:
        o = piezas[p["n"]]; c = o.copy(); c.data = o.data.copy(); c.name = p["n"] + "_fina"; s.collection.objects.link(c); [c.modifiers.remove(m) for m in list(c.modifiers) if m.type != "ARMATURE"]
        m = c.modifiers.new("sub", "SUBSURF"); m.levels = m.render_levels = p["niveles"]; c.modifiers.move(len(c.modifiers) - 1, 0); bpy.context.view_layer.objects.active = c; bpy.ops.object.modifier_apply(modifier="sub"); tmp.append(c); p2 = {k: v for k, v in p.items() if k not in ("crece",)}; inf["prendas"].append(p2)
        X = np.array([v.co for v in c.data.vertices], np.float32); X = X @ np.array(c.matrix_world)[:3, :3].T + np.array(c.matrix_world)[:3, 3]; n = len(X); fi = np.zeros(n); cr = p.get("crece", {}); eje = np.tile((0., 0., 1.), (n, 1)); re = np.full(n, cr.get("base", 0.)); ax = np.abs(X[:, 0])
        if p.get("fija") == "cintura": top = X[:, 2].max(); fi = suave(top - .085, top - .045, X[:, 2])
        if p.get("fija") == "cuello": ne = J["neck_01"]; d = np.linalg.norm((X - np.array(ne)) * (1, 1, .8), axis=1); fi = .97 * (1 - suave(.095, .16, d))
        if "rodilla" in cr: kz = J["calf_l"].z; re += cr["rodilla"] * np.exp(-((X[:, 2] - kz) / .10) ** 2) + cr["bajo"] * suave(kz - .06, J["foot_l"].z + .06, X[:, 2])
        if "codo" in cr:
            for l in "lr":
                a, c_, h_ = (np.array(J[k + l]) for k in ("upperarm_", "lowerarm_", "hand_")); dc = np.linalg.norm(X - c_, axis=1)
                for q0, q1 in ((a, c_), (c_, h_)):      # la manga: el eje de cada tramo del brazo
                    d_ = (q1 - q0) / np.linalg.norm(q1 - q0); t_ = (X - q0) @ d_; m_ = (np.linalg.norm(X - q0 - t_[:, None] * d_, axis=1) < .13) & (t_ > .02) & (t_ < np.linalg.norm(q1 - q0) + .10) & (X[:, 0] * (1 if l == "l" else -1) > .17); eje[m_] = d_
                re += cr["codo"] * np.exp(-(dc / .10) ** 2) * (ax > .15); u = (h_ - c_) / np.linalg.norm(h_ - c_); t = (X - c_) @ u; re += cr["manga"] * suave(.08, .18, t) * (np.linalg.norm(X - c_ - t[:, None] * u, axis=1) < .14)
        sal["c_" + p["n"]] = caras(c.data); sal["f_" + p["n"]] = fi.astype(np.float32); sal["r_" + p["n"]] = re.astype(np.float32); sal["e_" + p["n"]] = eje.astype(np.float32); print("PRENDA", p["n"], len(o.data.vertices), "->", n)
    G = {k: [] for k in ["cuerpo", "zapatos"] + [p["n"] for p in f["prendas"]]}
    for k in range(1, MOV + 1):
        s.frame_set(k); dg = bpy.context.evaluated_depsgraph_get(); G["cuerpo"].append(puntos(b, dg)); G["zapatos"].append(puntos(piezas["zapatos"], dg))
        for p, c in zip(f["prendas"], tmp): G[p["n"]].append(puntos(c, dg))
    e = b.evaluated_get(dg).to_mesh(); sal["t_cuerpo"] = caras(e)
    # horma: el pie se engrosa lo que ocupa el zapato, y sirve de tope liso para el bajo del pantalon
    g = {v.index for v in b.vertex_groups if v.name in ("foot_l", "foot_r", "ball_l", "ball_r")}; cu = b.vertex_groups["body"].index; pie = np.array([sum(q.weight for q in v.groups if q.group in g) for v in b.data.vertices if any(q.group == cu for q in v.groups)]); z0 = G["cuerpo"][0][:, 2]
    sal["h_cuerpo"] = (.0125 * np.maximum(suave(.05, .7, pie), 1 - suave(.085, .15, z0)) * (z0 < .22)).astype(np.float32); G.pop("zapatos")
    for k, v in G.items(): sal[("s_" if k == "cuerpo" else "g_") + k] = np.stack(v)
    np.savez_compressed(TRAB / f"{ide}_tela.npz", info=json.dumps(inf), **sal)
    for c in tmp: c.hide_render = True; c.hide_set(True)      # las usa personas_malla.py
    s.frame_set(1); bpy.ops.wm.save_as_mainfile(filepath=str(TRAB / f"{ide}_1.blend"), compress=True); print("CUERPO", ide, "alto", round(float(G["cuerpo"][0][:, 2].max()), 3))


main(sys.argv[sys.argv.index("--") + 1])
