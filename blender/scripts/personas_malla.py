"""Paso 3 de una persona: fija la pose de reposo como pose de partida, pone la ropa ya simulada, quita lo que no se ve y saca la malla ligera de cada pieza.
Uso: python blender/bl.py blender/scripts/personas_malla.py p01      Lee <id>_1.blend y <id>_tela_sal.npz ; deja <id>_2.blend (colecciones Alta y Baja) y <id>_piel.npz para personas_piel.py"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from personas_base import *
from personas_fichas import FICHAS
import numpy as np, bmesh
from mathutils.bvhtree import BVHTree
from mathutils.kdtree import KDTree
TRAB = RAIZ / "blender" / "trabajo"
CARA = ("ojos", "dientes", "pestanas", "cejas", "pelo")


def coords(o): a = np.empty(len(o.data.vertices) * 3); o.data.vertices.foreach_get("co", a); return a.reshape(-1, 3)
def pon(o, X): o.data.vertices.foreach_set("co", np.asarray(X, np.float32).ravel()); o.data.update()


def activa(o):
    for x in bpy.context.selected_objects: x.select_set(False)
    o.hide_set(False); o.select_set(True); bpy.context.view_layer.objects.active = o


def modif(o, tipo, **k):
    """Agrega un modificador y lo aplica en el acto."""
    activa(o); m = o.modifiers.new("m", tipo); [setattr(m, a, v) for a, v in k.items()]; bpy.ops.object.modifier_apply(modifier="m")


def quita(o, vs=None, fs=None):
    bm = bmesh.new(); bm.from_mesh(o.data); bm.verts.ensure_lookup_table(); bm.faces.ensure_lookup_table()
    if vs is not None: bmesh.ops.delete(bm, geom=[bm.verts[i] for i in vs], context="VERTS")
    if fs is not None: bmesh.ops.delete(bm, geom=[bm.faces[i] for i in fs], context="FACES")
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context="VERTS"); bm.to_mesh(o.data); bm.free(); o.data.update()


def arbol(*os_):
    V, F = [], []
    for o in os_: n = len(V); V += [v.co.copy() for v in o.data.vertices]; F += [tuple(i + n for i in p.vertices) for p in o.data.polygons]
    return BVHTree.FromPolygons(V, F)


def esfera(n):      # direcciones repartidas por igual
    i = np.arange(n) + .5; f = np.arccos(1 - 2 * i / n); t = np.pi * (1 + 5 ** .5) * i; return [Vector(v) for v in np.stack([np.cos(t) * np.sin(f), np.sin(t) * np.sin(f), np.cos(f)], 1)]


def visible(o, tapan, n=90, minimo=.03, crece=2):
    """Caras de o que se ven desde fuera con esas piezas puestas (fraccion de cielo libre), mas unas filas alrededor."""
    D = esfera(n); ve = []
    for p in o.data.polygons:
        c = p.center + p.normal * .0015; k = t = 0
        for d in D:
            if d.dot(p.normal) < .08: continue
            t += 1; k += all(a.ray_cast(c, d, 1.2)[0] is None for a in tapan)
        ve.append(k >= minimo * t)
    vs = {v for p in o.data.polygons if ve[p.index] for v in p.vertices}
    for _ in range(crece): vs |= {v for p in o.data.polygons if any(q in vs for q in p.vertices) for v in p.vertices}
    return [p.index for p in o.data.polygons if not all(v in vs for v in p.vertices)]


def tris(o): return sum(len(p.vertices) - 2 for p in o.data.polygons)


def aligera(o, meta, peso=None):
    """Reduce a unos 'meta' triangulos. peso: por vertice, 0 = no tocar, 1 = quitar lo que haga falta."""
    t = tris(o)
    if t <= meta: return
    k = dict(ratio=meta / t, use_collapse_triangulate=True)
    if peso is not None:
        g = o.vertex_groups.new(name="_reduce"); [g.add([i], float(w), "REPLACE") for i, w in enumerate(peso)]; k.update(vertex_group="_reduce", vertex_group_factor=1)
    modif(o, "DECIMATE", **k)
    if peso is not None: o.vertex_groups.remove(o.vertex_groups["_reduce"])


def datos_piel(ide, O):
    """Posicion, UV y zonas de cada pieza para componer las texturas fuera de Blender."""
    d = {}
    for n in ("cuerpo", "cejas", "pelo", "zapatos", *[p["n"] for p in FICHAS[ide]["prendas"]]):
        o = O[n]; me = o.data; me.calc_loop_triangles(); uv = np.empty(len(me.loops) * 2, np.float32); me.uv_layers[0].data.foreach_get("uv", uv); uv = uv.reshape(-1, 2); tl = np.array([t.loops[:] for t in me.loop_triangles]); tv = np.array([t.vertices[:] for t in me.loop_triangles]); no = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("normal", no)
        d[n + "_x"] = coords(o).astype(np.float32); d[n + "_n"] = no.reshape(-1, 3); d[n + "_t"] = tv; d[n + "_uv"] = uv[tl]
    c = O["cuerpo"]; gi = {v.name: v.index for v in c.vertex_groups}
    for z in ("lips", "ears", "scalp", "fingernails", "head", "hand_l", "hand_r"):
        a = np.zeros(len(c.data.vertices), np.float32)
        for v in c.data.vertices:
            for q in v.groups:
                if q.group == gi[z]: a[v.index] = q.weight
        d["z_" + z] = a
    X = coords(O["ojos"]); d["ojos"] = np.stack([X[X[:, 0] > 0].mean(0), X[X[:, 0] < 0].mean(0)]).astype(np.float32); np.savez_compressed(TRAB / f"{ide}_piel.npz", **d)


def main(ide):
    f = FICHAS[ide]; bpy.ops.wm.open_mainfile(filepath=str(TRAB / f"{ide}_1.blend")); s = bpy.context.scene; s.frame_set(s.frame_end); arm = bpy.data.objects["esqueleto"]; sim = np.load(TRAB / f"{ide}_tela_sal.npz"); O = bpy.data.objects
    pr = [p["n"] for p in f["prendas"]]; piezas = ["cuerpo", "zapatos", *CARA, *pr, *[n + "_fina" for n in pr]]
    # 1. todo a la pose de reposo, y esa pasa a ser la pose de partida
    for n in piezas:
        o = O[n]; activa(o)
        for m in list(o.modifiers):
            if m.type != "ARMATURE": o.modifiers.remove(m)
        for m in list(o.modifiers): bpy.ops.object.modifier_apply(modifier=m.name)
        M = o.matrix_world.copy(); o.parent = None; o.matrix_world = Matrix(); pon(o, coords(o) @ np.array(M)[:3, :3].T + np.array(M)[:3, 3])
    activa(arm); bpy.ops.object.mode_set(mode="POSE"); bpy.ops.pose.select_all(action="SELECT"); bpy.ops.pose.armature_apply(selected=False); bpy.ops.object.mode_set(mode="OBJECT"); arm.animation_data_clear(); [setattr(p, "rotation_mode", "QUATERNION") for p in arm.pose.bones]
    # 2. la ropa simulada: la fina entera y, en la ligera, los vertices de los que salio
    for n in pr:
        a, b = O[n], O[n + "_fina"]; N = len(a.data.vertices); ini = coords(b); d = np.linalg.norm(ini[:N] - coords(a), axis=1); assert np.percentile(d, 95) < .02, (n, "la malla fina no empieza por los vertices de la ligera", d.max()); pon(b, sim[n]); pon(a, sim[n][:N])
    # 3. cuerpo sin ayudantes
    c = O["cuerpo"]; g = c.vertex_groups["body"].index; quita(c, vs=[v.index for v in c.data.vertices if not any(q.group == g for q in v.groups)]); [m for m in c.data.materials]
    alta = bpy.data.collections.new("Alta"); baja = bpy.data.collections.new("Baja"); [s.collection.children.link(q) for q in (alta, baja)]
    def a_col(o, col): [q.objects.unlink(o) for q in list(o.users_collection)]; col.objects.link(o); o.hide_set(False); o.hide_render = False
    def copia(o, n): q = o.copy(); q.data = o.data.copy(); q.name = q.data.name = n; baja.objects.link(q); q.hide_set(False); q.hide_render = False; return q
    # flequillo: sube y se echa atras lo que cae sobre la frente
    h = O["pelo"]; X = coords(h); Z = coords(c); zc = Z[:, 2].max(); w = np.clip((zc - .040 - X[:, 2]) / .035, 0, 1) * np.clip((-.055 - X[:, 1]) / .05, 0, 1); X[:, 2] += w * f["pelo"].get("sube", 0); X[:, 1] += w * f["pelo"].get("atras", 0); pon(h, X)
    # La córnea del recurso está en islas aparte y comparte el material opaco.
    # Conservamos los dos globos antes de hacer la copia para el juego.
    e = O["ojos"]
    globos = islas(e.data)
    if len(globos) > 2:
        quita(e, vs=[v for isla in globos[2:] for v in isla])
    # Romper la línea recta del flequillo y acercar las patillas al cuero cabelludo.
    X = coords(h)
    x, y, z = X.T
    borde = np.clip((zc - z - .025) / .034, 0, 1)
    x *= 1 - .055 * borde * np.clip((np.abs(x)-.045)/.025, 0, 1)
    z += borde * (.0024 * np.sin(184*x+42*y) + .0011 * np.cos(453*x-96*y))
    y += .004 * borde * np.clip((-.07-y)/.052, 0, 1)
    pon(h, X)
    for n in ["cuerpo", "zapatos", *CARA]: a_col(O[n], alta)
    for n in pr: a_col(O[n + "_fina"], alta); a_col(O[n], baja); O[n].name = n + "_b"; O[n + "_fina"].name = n
    # 4. piel que se ve
    ropa = [arbol(O[n]) for n in pr]; piel = copia(c, "piel_b"); quita(piel, vs=[v.index for v in piel.data.vertices if v.co.z < .35]); quita(piel, fs=visible(piel, ropa)); I = islas(piel.data); z = coords(piel); print("PIEL visible", len(piel.data.polygons), [len(i) for i in I][:6])
    cab = max(I, key=lambda i: z[i, 2].max()); man = [i for i in I if i is not cab and len(i) > 150]; cabeza = parte(piel, cab, "cabeza_b"); manos = [parte(piel, i, f"mano{k}_b") for k, i in enumerate(man)]; bpy.data.objects.remove(piel)
    # la cabeza por dentro (boca, fosas) no se ve: se quita lo que no alcanza ningun rayo de fuera
    quita(cabeza, fs=visible(cabeza, [arbol(cabeza)], n=140, minimo=.012, crece=1)); print("CABEZA", tris(cabeza), "MANOS", [tris(m) for m in manos])
    quita(cabeza, fs=visible(cabeza, [arbol(h)], minimo=.02, crece=3)); print("CABEZA sin lo que tapa el pelo", tris(cabeza))
    # 5. presupuesto: la cara conserva sus lazos en ojos, nariz y boca; se recorta en cuello, orejas y nuca
    gi = {v.name: v.index for v in cabeza.vertex_groups}; X = coords(cabeza); tiene = lambda n: np.array([any(q.group == gi[n] and q.weight > .1 for q in v.groups) for v in cabeza.data.vertices]); ojos = coords(O["ojos"]); lab = X[tiene("lips")]
    d = np.minimum(np.min([np.linalg.norm(X - ojos[ojos[:, 0] * m > 0].mean(0), axis=1) for m in (1, -1)], 0) - .012, np.linalg.norm(X - lab.mean(0), axis=1) - .020); p = np.clip((d - .012) / .05, .02, 1); p[tiene("ears")] = .55; aligera(cabeza, f.get("tris_cabeza", 4200), p)
    for m in manos: aligera(m, f.get("tris_mano", 1050))
    zb = copia(O["zapatos"], "zapatos_b"); aligera(zb, 1100); hb = copia(h, "pelo_b"); aligera(hb, 1700); pb = copia(O["pestanas"], "pestanas_b"); aligera(pb, 230)
    e = copia(O["ojos"], "ojos_b"); quita(e, fs=[p.index for p in e.data.polygons if p.normal.y > .1]); aligera(e, 420)
    for n in pr:      # de cada prenda, lo que no tapan las demas
        o = O[n + "_b"]; otras = [arbol(O[m]) for m in pr if m != n]; quita(o, fs=visible(o, otras, minimo=.015, crece=1))
        if n in f.get("aligera", {}): aligera(o, f["aligera"][n])
    for o in baja.objects: o.data.validate(); activa(o); bpy.ops.object.shade_smooth()
    print("TOTAL baja", sum(tris(o) for o in baja.objects)); datos_piel(ide, O); bpy.ops.wm.save_as_mainfile(filepath=str(TRAB / f"{ide}_2.blend"), compress=True)
    for o in baja.objects: print("  BAJA", o.name, tris(o))


if __name__ == "__main__": main(sys.argv[sys.argv.index("--") + 1])
