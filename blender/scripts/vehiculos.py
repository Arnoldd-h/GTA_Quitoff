"""Modela la flota y exporta public/assets/modelos/vehiculos/<tipo>.glb
Uso: python blender/bl.py blender/scripts/vehiculos.py sedan taxi ..."""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from vehiculos_partes import *
from vehiculos_texturas import uv
from vehiculos_tipos import COCHES

DEST = os.path.join(RAIZ, "public", "assets", "modelos", "vehiculos")


def planta(L, A, frente, cola):
    """Media planta a partir de plantillas (x relativa, retroceso en metros)."""
    h = A / 2
    return [(x * h, L / 2 - d) for x, d in frente] + [(x * h, -L / 2 + d) for x, d in reversed(cola)]


def casco_de(p, arcos=True):
    r, R = p["r"], p["r"] + p["hueco"]
    return Casco(planta(p["largo"], p["ancho"], p["planta_f"], p["planta_t"]), p["cinta"], p["zs"], p["lado"], p["frente"], p["atras"],
                 [(y, R, r + R - p["zs"]) for y in (p["yd"], p["yt"])] if arcos else (), p.get("aleta", .014))


def coche(p, det=True):
    """Turismo, todoterreno o camioneta. Devuelve Modelo y Casco."""
    M, c, k = Modelo(), casco_de(p, det), p["cabina"]
    pin = p.get("pintura", "pintura")
    xf, xt = p["planta_f"][3][0] * p["ancho"] / 2, p["planta_t"][3][0] * p["ancho"] / 2   # esquinas
    y_esq, y_esqt = c.en(c.s_x(xf))[0].y, c.en(c.s_x(xt, True))[0].y
    R = p["r"] + p["hueco"]
    if det:
        fx = [xf * f for f in p.get("fx", (0, .17, .36, .55, .72, .885, .897, 1))]
        tx = [xt * f for f in p.get("tx", (1, .897, .885, .62, .32, 0))]
        ys = c.ys_arco(0, 10) + c.ys_arco(1, 10) + [k["yA"], k["yC"]] + p["ys"]
        for q in p["costuras"]: ys += [q + .004, q - .004]
        ys += [(y_esq + p["yd"] + R) / 2, (y_esqt + p["yt"] - R) / 2]
        ts = p.get("ts", [0, .07, .17, .30, .44, .57, .68, .76, .83, .92, 1])
    else:
        fx, tx = [0, xf], [xt, 0]
        ys, ts = [p["yd"], k["yA"], (k["yA"] + k["yC"]) / 2, k["yC"], p["yt"]], [0, .45, 1]
    ys = sorted(set(round(y, 4) for y in ys if y_esqt + .01 < y < y_esq - .01), reverse=True)
    cols = c.columnas(fx, ys, tx)
    iA, iC = len(fx) + ys.index(round(k["yA"], 4)), len(fx) + ys.index(round(k["yC"], 4))
    regs = []
    if det:
        regs = [dict(s=(c.s_y(q + .0045), c.s_y(q - .0045)), t=(.10, 1), mat="plastico") for q in p["costuras"]]
        regs.append(dict(s=(0, c.largo), t=(0, p.get("t_bajo", .07)), mat="plastico"))
    regs += [dict(s=(c.s_y(a) if a is not None else 0, c.s_y(b) if b is not None else c.largo), t=(t0, t1), mat=m) for a, b, t0, t1, m in p.get("bandas" if det else "bandas_lod", ())]
    piel(c, cols, ts, pin, regs, M=M)
    nf = len(fx)
    cf = (len(fx) - 3,) if det else ()
    M.sumar(tapa(c, cols[:nf], cols[nf - 1:iA + 1], k["yA0"] - .07, k["corona_base"], pin, costura_f=cf, nervio=p.get("nervio", 0) if det else 0), 40, nombre="capo")
    detras = cols[iC:-(len(tx) - 1)]
    if p.get("cajon"):
        cajon(M, c, detras, cols[-len(tx):], p, det, pin)
    else:
        borde = list(reversed(cols[-len(tx):]))
        M.sumar(tapa(c, borde, list(reversed(detras)), k["yC0"] + .06, k.get("corona_tras", k["corona_base"]), pin,
                     costura_f=(len(tx) - 3,) if det else ()), 40, nombre="maletero")
    M.sumar(repisa(c, cols[iA:iC + 1], pin), nombre="repisa")
    cab = cabina(c, k, pin, det, M)
    # luces y parrilla (tambien en lod1, con menos detalle)
    for q in p["parches"]:
        if not det and not q.get("lod"): continue
        tr = q.get("atras", False)
        def pos(e):
            if e[0] == "x": return c.s_x(e[1] * p["ancho"] / 2, tr)
            a = c.s_x(e[1] * p["ancho"] / 2, tr)          # tramo que dobla la esquina
            b = c.s_y((-1 if tr else 1) * (p["largo"] / 2 - e[2]))
            return a + (b - a) * e[3]
        s0, s1 = pos(q["s"][0]), pos(q["s"][1])
        n = q.get("n", 5) if det else 2
        ss = lin(s0, s1, n)
        if det and q.get("centro"):   # mismas columnas que la chapa, para no cruzarse con ella
            a, b = min(s0, s1), max(s0, s1)
            ss = sorted({a, b, *[s for s in cols if a + .02 < s < b - .02 and round(s / 1e-4) != 0]}, reverse=s0 > s1)
        if not det:                   # en lod1 las luces doblan la esquina con la chapa simplificada
            a, b = min(s0, s1), max(s0, s1)
            ss = sorted({a, b, *[s for s in cols if a + .03 < s < b - .03]}, reverse=s0 > s1)
        M.sumar(parche(c, ss, q["z0"] if not callable(q["z0"]) else (lambda u, s, f=q["z0"]: f(u, c.techo(s))),
                       q["z1"] if not callable(q["z1"]) else (lambda u, s, f=q["z1"]: f(u, c.techo(s))), q["mat"],
                       q.get("off", .008) if det else .035, q.get("nz", 2) if det else 1, q.get("centro", False), q.get("lados", "DI"),
                       uv(q["uv"]) if "uv" in q else None, det and q.get("faldon", True)), 45, nombre="luces")
    if not det:
        for y in (p["yd"], p["yt"]):
            for sg in (1, -1):
                x = p["via"] / 2 + p["w"] / 2 + .012
                g = torno([(x - p["w"], p["r"]), (x, p["r"]), (x, .001)], 8, "goma")
                if sg < 0:
                    for v in g.verts: v.co.x *= -1
                for v in g.verts: v.co.y += y; v.co.z += p["r"]
                M.sumar(mirar(g, lambda q, sg=sg, y=y: (sg * (abs(q.x) - x + .05) * 3, q.y - y, q.z - p["r"])), 30, nombre="ruedas")
        for f in p.get("extras_lod", ()): f(M, k)
        return M, c
    pasos(c, cols, M=M)
    # accesorios
    for y, z in p["manijas"]: manija(M, c, y, z, p.get("mat_manija", pin))
    yr, zr = p["retrovisor"]
    retrovisor(M, c.P(c.s_y(yr), c.cinta(yr)).x - k["inset"] - .015, yr, zr, p.get("mat_retro", pin), p.get("t_retro", (.19, .09, .13)))
    ypf, ypt = c.P(0, p["placa_f"]).y, c.P(c.largo, p["placa_t"]).y
    placa(M, ypf, p["placa_f"], uv("placa"), True)
    placa(M, ypt, p["placa_t"], uv("placa"), False)
    # limpiaparabrisas
    b, t = cab[0][0], cab[0][1]
    n = Vector((0, (t - b).z, -(t - b).y)).normalized()
    for x0, x1 in ((-.02, .52), (-.56, -.06)):
        e = lambda x, v: Vector((x, 0, 0)) + b.lerp(t, v) + n * (.012 - .12 * (x / .7) ** 2 * .25)
        M.sumar(tubo([e(x0, .05), e((x0 + x1) / 2, .055), e(x1, .075)], .007, 3, "plastico"), nombre="limpias")
    # interior
    I = p["interior"]
    z, xs = I["z"], I.get("x", .36)
    asiento(M, -xs, I["y1"], z); asiento(M, xs, I["y1"], z)
    if "y2" in I: asiento(M, 0, I["y2"], z + .02, 1.18, False)
    yt = k["yA"] - .02
    M.sumar(caja((0, yt - .18, c.cinta(yt) - .09), (2 * (c.P(c.s_y(yt), c.cinta(yt)).x - .14), .46, .24), "interior", .05), nombre="interior")
    volante(M, -xs, I["y1"] + .52, z + .36)
    if p.get("escape", True):
        M.sumar(mirar(torno([(-p["largo"] / 2 - .005, .030), (-p["largo"] / 2 + .25, .030)], 8, "metal", (-.45, 0, p["zs"] + .01), "y"),
                      lambda q: (q.x + .45, 0, q.z - p["zs"] - .01)), nombre="escape")
    for f in p.get("extras", ()): f(M, c, p, cab)
    return M, c


def cajon(M, c, lado, cola, p, det, pin):
    """Caja de carga de la camioneta: borde, paredes interiores y suelo."""
    ss = lado + cola[1:]
    a = [c.P(s, c.techo(s)) for s in ss]
    y0 = p["cabina"]["yC0"] - .10
    dentro = lambda q, m: Vector((max(0, min(q.x, a[0].x) - m) if q.x > .02 else 0, min(max(q.y, -p["largo"] / 2 + m + .06), y0), 0))
    b = [dentro(q, .075) + Vector((0, 0, q.z + .012)) for q in a]
    d = [Vector((q.x, q.y, p["cajon"])) for q in b]
    e = [Vector((0, q.y, q.z)) for q in d]
    bm = nueva()
    rejilla(bm, [a, b], pin); espejar(bm)
    M.sumar(mirar(bm, lambda q: (0, 0, 1)), nombre="cajon")
    bm = nueva()
    rejilla(bm, [b, d], "plastico"); rejilla(bm, [d, e], "plastico")
    f = [bm.verts.new(q) for q in (Vector((b[0].x, y0, b[0].z)), Vector((0, y0, b[0].z)), Vector((0, y0, p["cajon"])), Vector((b[0].x, y0, p["cajon"])))]
    cara(bm, f, "plastico")
    ym = (y0 - p["largo"] / 2) / 2
    espejar(bm)
    M.sumar(mirar(bm, lambda q: (0, 0, 1) if q.z < p["cajon"] + .01 else (-q.x * 2, ym - q.y, 0)), nombre="cajon")


def guardar(tipo, M, L, ruedas, p, info):
    """Crea los nodos del contrato, exporta y anota los datos en vehiculos.json."""
    tex = os.path.join(TEX, tipo + ".png")
    col = p.get("colores", {})
    mats = {n: material(n, col.get(n), tex) for n in NOMBRES}
    partes = dict(M.partes)
    car = objeto("carroceria", M.malla("carroceria", mats))
    tris = triangulos(car.data)
    for nombre, me, pos in ruedas(mats):
        objeto(nombre, me, pos); tris += triangulos(me)
    lod = objeto("lod1", malla_lod(L, "lod1", col, material_vertices("lod")))
    tl = triangulos(lod.data)
    exportar(os.path.join(DEST, tipo + ".glb"), os.path.join(OUT, f"vehiculo_{tipo}.blend"))
    ls = [v.co for v in car.data.vertices]
    alto = max(v.z for v in ls); largo = max(v.y for v in ls) - min(v.y for v in ls)
    j = lambda v: [round(v[0], 3), round(v[2], 3), round(-v[1], 3)]
    d = dict(largo=round(largo, 3), ancho=round(p["ancho"], 3), alto=round(alto, 3), batalla=round(p["yd"] - p["yt"], 3), via=round(p["via"], 3),
             radio_rueda=p["r"], asiento=j(info["asiento"]), faros=[j(f) for f in info["faros"]], tris=tris, tris_lod1=tl)
    os.makedirs(os.path.join(OUT, "json_vehiculos"), exist_ok=True)
    json.dump(d, open(os.path.join(OUT, "json_vehiculos", tipo + ".json"), "w"))
    print(tipo, tris, "lod1", tl, partes)


def cuatro_ruedas(p):
    def f(mats):
        me = rueda(p["r"], p["w"], p["rl"], **p.get("llanta", {})).malla("rueda_izq", mats)
        md = rueda_derecha(me)
        for n, x, y in (("rueda_DI", -1, "yd"), ("rueda_DD", 1, "yd"), ("rueda_TI", -1, "yt"), ("rueda_TD", 1, "yt")):
            yield n, me if x < 0 else md, (x * p["via"] / 2, p[y], p["r"])
    return f


def hacer(tipo):
    limpiar()
    if tipo in COCHES:
        p = COCHES[tipo]
        M, c = coche(p); L, _ = coche(p, False)
        xf = .30 * p["ancho"]
        yf = c.P(c.s_x(xf), p["z_faro"]).y
        guardar(tipo, M, L, cuatro_ruedas(p), p, dict(asiento=(-p["interior"].get("x", .36), p["interior"]["y1"] - .1, p["interior"]["z"] + .08),
                faros=[(-xf, yf, p["z_faro"]), (xf, yf, p["z_faro"])]))
    else:
        import vehiculos_grandes
        vehiculos_grandes.HACER[tipo](guardar, cuatro_ruedas)


if __name__ == "__main__":
    for t in sys.argv[sys.argv.index("--") + 1:]: hacer(t)
