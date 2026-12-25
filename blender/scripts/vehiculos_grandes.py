"""Bus, trolebus, camion y moto."""
from vehiculos_partes import *
from vehiculos_texturas import uv


def bloque(p, det=True):
    """Carroceria de tipo caja redondeada con ventanas: bus, trole y cabina de camion."""
    M = Modelo()
    r, R = p["r"], p["r"] + p["hueco"]
    zt = p["z_techo"]; T = lambda z: (z - p["zs"]) / (zt - p["zs"])
    perfil = lambda L: [(T(z), d) for z, d in L]
    ejes = p["ejes"]
    c = Casco([(x * p["ancho"] / 2, y) for x, y in p["planta"]], [(0, zt)], p["zs"], perfil(p["lado"]), perfil(p["frente"]), perfil(p["atras"]),
              [(y, R, r + R - p["zs"]) for y in ejes] if det else (), .012)
    if p.get("fuelle"):   # pliegues del articulado
        y0, y1, paso = p["fuelle"]; P0 = c.P
        def P(s, z, off=0):
            v, y = P0(s, z, off), c.en(s)[0].y
            if y1 < y < y0: v.x -= .10 if round((y0 - y) / paso) % 2 else .04
            return v
        c.P = P
    pin, h = "pintura_fija" if p.get("fija") else "pintura", p["ancho"] / 2
    xf, xt = [x * h for x in p["xf"]], [x * h for x in p["xt"]]
    y_f, y_t = c.en(c.s_x(xf[-1]))[0].y, c.en(c.s_x(xt[0], True))[0].y
    ys, regs = [], []
    zb, zs2, zp = p["z_ventana"]
    vid = dict(mat="vidrio", marco=.028 if det else 0, prof=.012)
    regs.append(dict(vid, s=(0, c.s_x(p["x_parabrisas"] * h)), t=(T(p["z_parabrisas"][0]), T(p["z_parabrisas"][1]))))
    if "z_luneta" in p: regs.append(dict(vid, s=(c.s_x(p["x_parabrisas"] * h, True), c.largo), t=(T(p["z_luneta"][0]), T(p["z_luneta"][1]))))
    for a, b, tipo in p["modulos"]:
        ys += [a, b]
        s = (c.s_y(a + .001), c.s_y(b - .001))
        if "D" in tipo and det:     # puerta de dos hojas en el lado derecho
            m = (a + b) / 2; ys.append(m)
            for q in ((s[0], c.s_y(m)), (c.s_y(m), s[1])): regs.append(dict(vid, s=q, t=(T(zp), T(zs2)), lados="D", marco=.05))
            regs.append(dict(vid, s=s, t=(T(zb), T(zs2)), lados="I"))
        else:
            regs.append(dict(vid, s=s, t=(T(zb), T(zs2)), lados="DI"))
    if p.get("fuelle"):
        n = round((y0 - y1) / paso)
        ys += [y0 - paso * i for i in range(n + 1)] if det else [y0, y1]
        regs.append(dict(s=(c.s_y(y0 + .001), c.s_y(y1 - .001)), t=(0, 1), mat="plastico"))
    if det:
        for k in range(len(ejes)): ys += c.ys_arco(k, 10)
        for q in p.get("costuras", ()):
            ys += [q + .005, q - .005]; regs.append(dict(s=(c.s_y(q + .0055), c.s_y(q - .0055)), t=(.04, T(zb)), mat="plastico"))
        zz = p["filas"]
    else: zz = [p["zs"], zb, zs2, zt]
    regs += [dict(s=(c.s_y(a) if a is not None else 0, c.s_y(b) if b is not None else c.largo), t=(T(z0), T(z1)), mat=m) for a, b, z0, z1, m in p.get("bandas", ()) if det or z1 - z0 > .35]
    ys = sorted(set(round(y, 4) for y in ys if y_t + .01 < y < y_f - .01), reverse=True)
    if not det: xf, xt = [0, xf[-1]], [xt[0], 0]
    cols = c.columnas(xf, ys, xt)
    piel(c, cols, [T(z) for z in zz], pin, regs, M=M)
    # techo en dos mitades que se juntan en el centro
    im = min(range(len(ys)), key=lambda i: abs(ys[i] - p.get("y_techo", 0))) + len(xf)
    ym, mt = c.P(cols[im], zt).y, p.get("mat_techo", pin)
    M.sumar(tapa(c, cols[:len(xf)], cols[len(xf) - 1:im + 1], ym, p["corona"], mt), 45, nombre="techo")
    M.sumar(tapa(c, list(reversed(cols[-len(xt):])), list(reversed(cols[im:-len(xt) + 1])), ym, p["corona"], mt), 45, nombre="techo")
    for q in p["parches"]:
        if not det and not q.get("lod"): continue
        pos = lambda x: c.s_x(x * h, q.get("atras", False))
        M.sumar(parche(c, lin(pos(q["x"][0]), pos(q["x"][1]), q.get("n", 4) if det else 2), q["z"][0], q["z"][1], q["mat"], q.get("off", .010) if det else .035, 2 if det else 1,
                       q["x"][0] == 0, faldon=det), 45, nombre="luces")
    if not det:
        for y in p["ejes"]:
            for sg in (1, -1):
                bm = nueva()
                x = sg * max(p["via"] / 2 + p["w"] / 2 + .02, h + .012)
                f = [bm.verts.new((x, y + r * math.cos(math.pi * i / 4), r + r * math.sin(math.pi * i / 4))) for i in range(8)]
                tapar(bm, f, "goma"); M.sumar(mirar(bm, lambda q, sg=sg: (sg, 0, 0)), nombre="ruedas")
        return M, c, cols
    pasos(c, cols, p.get("prof", .34), M)
    # forro: lo que se ve por dentro entre ventanas, suelo, techo y costados
    xi, yi0, yi1 = h - .07, y_f - .02, y_t + .02
    zi = p["piso"]
    bm = nueva()
    m = [q for a, b, _ in p["modulos"] for q in (a, b)]
    for a, b in list(zip([yi0] + m[1::2], m[0::2] + [yi1])):
        if a - b > .02: rejilla(bm, [[Vector((xi, y, z)) for z in (zb, zs2)] for y in (a, b)], "interior")
    for a, b, tipo in p["modulos"]:
        if "D" not in tipo: rejilla(bm, [[Vector((xi, y, z)) for z in (zi, zb)] for y in (a, b)], "interior")
    espejar(bm)
    mirar(bm, lambda q: (-q.x, 0, 0))
    M.sumar(bm, nombre="forro")
    bm = nueva()
    rejilla(bm, [[Vector((x, y, zi)) for y in (yi0 + .15, yi1)] for x in (-xi, xi)], "interior")
    rejilla(bm, [[Vector((x, y, zs2 + .06)) for y in (yi0 - .1, yi1)] for x in (-xi, xi)], "interior")
    M.sumar(mirar(bm, lambda q: (0, 0, zb - q.z)), nombre="forro")
    return M, c, cols


ZB = [.34, .42, .64, .88, 1.10, 1.55, 2.0, 2.42, 2.62, 2.80, 2.92, 2.98]
BUS = dict(ancho=2.50, zs=.34, z_techo=2.98, r=.48, rl=.29, hueco=.075, w=.29, via=2.12, corona=.13, fija=True, piso=.80, llanta=dict(estilo="acero", seg=16),
    planta=[(0, 6.0), (.45, 5.965), (.78, 5.87), (.93, 5.70), (.985, 5.45), (1, 5.0), (1, 0), (1, -5.2), (.985, -5.65), (.93, -5.85), (.7, -5.96), (0, -6.0)],
    lado=[(.34, .05), (.42, .02), (.64, 0), (1.10, .004), (2.42, .045), (2.62, .06), (2.80, .10), (2.98, .24)],
    frente=[(.34, .06), (.5, 0), (1.10, .015), (1.55, .06), (2.42, .19), (2.62, .22), (2.80, .27), (2.98, .42)],
    atras=[(.34, .06), (.5, 0), (1.10, .01), (2.42, .06), (2.80, .10), (2.98, .24)],
    xf=(0, .5, .80, .90), xt=(.90, .80, .5, 0), x_parabrisas=.90, z_parabrisas=(1.08, 2.44), z_luneta=(1.54, 2.44), z_ventana=(1.10, 2.42, .42), filas=ZB,
    modulos=[(5.34, 4.20, "D"), (4.12, 2.80, "V"), (2.72, 1.36, "V"), (1.28, -.08, "D"), (-.16, -1.52, "V"), (-1.60, -2.96, "V"), (-3.04, -4.40, "V"), (-4.48, -5.50, "V")],
    ejes=(3.36, -2.66), yd=3.36, yt=-2.66,
    bandas=[(None, None, 2.60, 3.0, "franja"), (None, None, .60, .90, "franja")],
    colores=dict(pintura_fija=(.012, .085, .42), franja=(.62, .70, .80)), mat_techo="franja",
    parches=[dict(x=(.52, .90), z=(.66, .90), mat="plastico", off=.006), dict(x=(.56, .80), z=(.69, .87), mat="luz_delantera", off=.018, lod=True), dict(x=(.82, .885), z=(.69, .87), mat="luz_ambar", off=.018, n=2),
             dict(x=(0, .42), z=(.66, .90), mat="plastico", off=.010), dict(x=(0, .40), z=(.77, .79), mat="metal", off=.020), dict(x=(0, .84), z=(.42, .56), mat="plastico", off=.014),
             dict(x=(.74, .92), z=(.72, 1.24), mat="luz_trasera", off=.016, atras=True, lod=True, n=3), dict(x=(.74, .92), z=(1.27, 1.37), mat="luz_ambar", off=.016, atras=True, n=3),
             dict(x=(0, .55), z=(.95, 1.38), mat="plastico", off=.010, atras=True), dict(x=(0, .84), z=(.42, .56), mat="plastico", off=.014, atras=True)])

TROLE = dict(BUS, ancho=2.55,
    planta=[(0, 9.12), (.45, 9.08), (.78, 8.97), (.93, 8.79), (.985, 8.54), (1, 8.1), (1, 0), (1, -8.3), (.985, -8.77), (.93, -8.97), (.7, -9.08), (0, -9.12)],
    modulos=[(8.45, 7.30, "D"), (7.22, 5.86, "V"), (5.78, 4.42, "D"), (4.34, 2.98, "V"), (2.90, 1.54, "V"), (1.46, .10, "V"), (.02, -1.24, "V"),
             (-2.60, -3.30, "V"), (-3.38, -4.74, "D"), (-4.82, -6.18, "V"), (-6.26, -7.50, "V"), (-7.58, -8.55, "V")],
    fuelle=(-1.32, -2.52, .12), ejes=(6.45, .55, -5.75), yd=6.45, yt=-5.75, y_techo=-1.92, xf=(0, .60, .90), xt=(.90, .60, 0), x_parabrisas=.90,
    filas=[.34, .42, .64, .88, 1.10, 1.76, 2.42, 2.62, 2.82, 2.98],
    colores=dict(pintura_fija=(.52, .012, .018), franja=(.010, .035, .27)), mat_techo="franja",
    bandas=[(None, None, 2.60, 3.0, "franja"), (-2.52, None, .34, 3.0, "franja"), (2.94, -1.32, .34, 3.0, "franja")])

CAMION = dict(ancho=1.98, zs=.52, z_techo=2.20, r=.385, rl=.235, hueco=.06, w=.21, via=1.62, corona=.07, piso=.95, llanta=dict(estilo="acero", seg=18), prof=.30, largo_caja=4.25,
    planta=[(0, 3.12), (.45, 3.10), (.78, 3.03), (.93, 2.90), (.985, 2.70), (1, 2.45), (1, 2.0), (.995, 1.56), (.95, 1.44), (.6, 1.40), (0, 1.40)],
    lado=[(.52, .03), (.62, 0), (1.20, .004), (1.98, .075), (2.10, .11), (2.20, .22)],
    frente=[(.52, .03), (.62, 0), (1.05, .02), (1.24, .055), (1.98, .30), (2.10, .36), (2.20, .48)],
    atras=[(.52, 0), (1.98, .02), (2.20, .10)],
    xf=(0, .5, .80, .90), xt=(.93, .5, 0), x_parabrisas=.90, z_parabrisas=(1.23, 1.99), z_ventana=(1.24, 1.98, .7), filas=[.52, .62, .80, 1.02, 1.24, 1.60, 1.98, 2.10, 2.20],
    modulos=[(2.68, 1.80, "V")], costuras=(2.72, 1.70), ejes=(2.20,), yd=2.20, yt=-1.35, y_techo=2.2,
    parches=[dict(x=(.50, .90), z=(.78, 1.00), mat="plastico", off=.006), dict(x=(.54, .78), z=(.80, .98), mat="luz_delantera", off=.018, lod=True), dict(x=(.80, .89), z=(.80, .98), mat="luz_ambar", off=.018, n=2),
             dict(x=(0, .46), z=(.80, 1.02), mat="plastico", off=.010), dict(x=(0, .44), z=(.86, .875), mat="metal", off=.020), dict(x=(0, .44), z=(.93, .945), mat="metal", off=.020), dict(x=(0, .86), z=(.54, .70), mat="plastico", off=.016)])


def espejos_grandes(M, x, y, z, alto=.40, mat="plastico"):
    for sg in (1, -1):
        M.sumar(caja((sg * (x + .16), y, z), (.18, .08, alto), mat, .02), nombre="espejos")
        M.sumar(cartel((sg * (x + .16), y - .043, z), (1, 0, 0), (0, 0, 1), .14, alto * .84, (0, 0, 0, 0), "metal"), nombre="espejos")
        M.sumar(tubo([(sg * (x - .08), y - .04, z + alto * .5), (sg * (x + .15), y, z + alto * .52)], .015, 4, "plastico"), nombre="espejos")


def bus(p, det):
    M, c, cols = bloque(p, det)
    L, lar = p["planta"][0][1], c
    if not det: return M, c
    trole = "fuelle" in p
    # letreros de ruta, numero y placa
    y = c.P(0, 2.63).y
    M.sumar(caja((0, y - .05, 2.62), (1.50, .22, .26), "plastico", .02), nombre="letrero")
    M.sumar(cartel((0, y + .062, 2.62), (-1, 0, 0), (0, 0, 1), 1.42, .22, uv("letrero")), nombre="letrero")
    yl = 3.46 if not trole else 6.54
    for sg in (1, -1):
        s = c.s_y(yl)
        M.sumar(cartel((sg * (c.P(s, 2.70).x + .012), yl, 2.70), (0, sg, 0), (0, 0, 1), 1.0, .17, uv("ruta")), nombre="letrero")
        a, b = (-3.10, -5.40) if trole else (-3.55, -5.45)
        if trole: a, b = (4.2, 1.4)
        x = c.P(c.s_y((a + b) / 2), .98).x + .010
        M.sumar(cartel((sg * x, (a + b) / 2, .995), (0, sg, 0), (0, 0, 1), a - b, .19, uv("texto")), nombre="letrero")
    placa(M, c.P(0, .50).y + .012, .49, uv("placa"), True); placa(M, c.P(c.largo, .66).y, .72, uv("placa"), False)
    M.sumar(cartel((.62, c.P(c.s_x(.62), .99).y + .02, .995), (-1, 0, 0), (0, 0, 1), .34, .14, uv("techo")), nombre="letrero")
    espejos_grandes(M, p["ancho"] / 2 - .02, L - .30, 1.95)
    for x0, x1 in ((-.95, -.1), (.1, .95)):
        q = lambda x, z: Vector((x, c.P(c.s_x(abs(x)), z).y + .012, z))
        M.sumar(tubo([q((x0 + x1) / 2, 1.10), q(x1, 1.75)], .010, 3, "plastico"), nombre="limpias")
    # techo: aire y pertigas
    zt = p["z_techo"] + p["corona"]
    if trole:
        M.sumar(caja((0, 3.6, zt + .06), (1.5, 2.6, .22), "franja", .05), nombre="techo_eq"); M.sumar(caja((0, -5.4, zt + .05), (1.5, 2.2, .20), "franja", .05), nombre="techo_eq")
        M.sumar(caja((0, -3.45, zt + .10), (1.0, .7, .26), "plastico", .03), nombre="pertigas")
        for sg in (1, -1):
            M.sumar(tubo([(sg * .32, -3.45, zt + .22), (sg * .32, -6.2, zt + .50), (sg * .34, -9.0, zt + .62)], [.045, .032, .022], 6, "metal"), nombre="pertigas")
            M.sumar(caja((sg * .34, -9.03, zt + .64), (.06, .14, .07), "plastico"), nombre="pertigas")
        M.sumar(tubo([(-.55, -8.35, zt - .02), (-.55, -8.35, zt + .56), (.55, -8.35, zt + .56), (.55, -8.35, zt - .02)], .022, 5, "plastico"), 70, nombre="pertigas")
    else:
        M.sumar(caja((0, 1.0, zt + .03), (1.2, 1.5, .16), "franja", .04), nombre="techo_eq"); M.sumar(caja((0, -3.0, zt + .02), (.7, .7, .12), "franja", .03), nombre="techo_eq")
    # interior: asientos, barras y puesto del conductor
    zi = p["piso"]
    puertas = [(a, b) for a, b, t in p["modulos"] if t == "D"]
    y, paso = p["modulos"][1][0] - .3, .80 if not trole else 1.20
    y_fin = -L + .8
    while y > y_fin:
        fu = p.get("fuelle", (99, 99))
        if not (fu[1] - .4 < y < fu[0] + .3):
            for sg in (-1, 1):
                if sg > 0 and any(b - .35 < y < a + .2 for a, b in puertas): continue
                M.sumar(caja((sg * .72, y, zi + .42), (.84, .40, .08), "interior"), nombre="asientos")
                M.sumar(caja((sg * .72, y - .22, zi + .74), (.84, .06, .62), "interior"), nombre="asientos")
        y -= paso
    asiento(M, -.70, L - 1.15, zi + .45); volante(M, -.70, L - .62, zi + .72, .22, 35, .015, (10, 3))
    M.sumar(caja((0, L - .42, zi + .28), (2.1, .40, .50), "interior", .05), nombre="interior")
    for y in [q for a, b in puertas for q in (a, b)]:
        M.sumar(tubo([(.55, y, zi), (.55, y, 2.46)], .018, 4, "luz_ambar", tapas=False), nombre="barras")
    if trole:   # eje central fijo: el contrato solo tiene cuatro ruedas moviles
        for sg in (-1, 1):
            w = rueda(p["r"], p["w"], p["rl"], **p["llanta"])
            for v in w.bm.verts: v.co = Vector((-v.co.x * -sg if sg > 0 else v.co.x, v.co.y, v.co.z)) if sg < 0 else Vector((-v.co.x, v.co.y, v.co.z))
            if sg > 0: bmesh.ops.reverse_faces(w.bm, faces=w.bm.faces[:])
            for v in w.bm.verts: v.co += Vector((sg * p["via"] / 2, p["ejes"][1], p["r"]))
            me = bpy.data.meshes.new("t"); w.bm.to_mesh(me); w.bm.free(); M.bm.from_mesh(me); M.partes["eje_medio"] = triangulos(me)
    return M, c


def camion(p, det):
    M, c, cols = bloque(p, det)
    W, y1, y0 = 2.08, 1.26, 1.26 - p["largo_caja"]
    z0, z1, ym = .92, 2.96, (y1 + y0) / 2
    M.sumar(caja((0, ym, (z0 + z1) / 2), (W, y1 - y0, z1 - z0), "caja_carga" if "caja_carga" in IDX else "franja", .03 if det else 0), nombre="caja")
    if not det:
        for sg in (1, -1):
            bm = nueva(); r = p["r"]
            tapar(bm, [bm.verts.new((sg * .96, p["yt"] + r * math.cos(math.pi * i / 4), r + r * math.sin(math.pi * i / 4))) for i in range(8)], "goma")
            M.sumar(mirar(bm, lambda q, sg=sg: (sg, 0, 0)))
        M.sumar(caja((0, ym, .75), (.9, y1 - y0, .3), "plastico"))
        return M, c
    for sg in (1, -1):
        M.sumar(caja((sg * .38, -.35, .76), (.09, 5.0, .20), "plastico"), nombre="chasis")
        for z in (z0 + .03, z1 - .03): M.sumar(caja((sg * (W / 2 + .004), ym, z), (.03, y1 - y0, .07), "metal"), nombre="caja")
        for y in (y0 + .02, y1 - .02): M.sumar(caja((sg * (W / 2 + .004), y, (z0 + z1) / 2), (.03, .06, z1 - z0), "metal"), nombre="caja")
        for i in range(1, 7):
            y = y0 + (y1 - y0) * i / 7
            if i in (1, 6): M.sumar(caja((sg * (W / 2 + .003), y, (z0 + z1) / 2), (.018, .05, z1 - z0 - .12), "franja"), nombre="caja")
        M.sumar(cartel((sg * (W / 2 + .008), ym, 2.15), (0, sg, 0), (0, 0, 1), 2.6, .447, uv("texto")), nombre="rotulo")
        # guardabarros traseros, barra lateral, luces y bisagras
        yt, R = p["yt"], p["r"] + .07
        f = [[Vector((x * sg, yt + R * math.cos(math.pi * i / 6), p["r"] + R * math.sin(math.pi * i / 6))) for x in (.60, 1.02)] for i in range(7)]
        bm = nueva(); rejilla(bm, f, "plastico"); M.sumar(mirar(bm, lambda q: (0, q.y - yt, q.z - p["r"])), 40, nombre="guardabarros")
        M.sumar(caja((sg * .97, .38, .66), (.04, 1.35, .10), "metal"), nombre="chasis")
        M.sumar(caja((sg * .80, y0 + .02, .68), (.34, .06, .12), "luz_trasera"), nombre="luces"); M.sumar(caja((sg * .56, y0 + .02, .68), (.10, .06, .12), "luz_ambar"), nombre="luces")
        M.sumar(tubo([(sg * .22, y0 - .022, z0 + .06), (sg * .22, y0 - .022, z1 - .06)], .016, 5, "metal"), nombre="caja")
        M.sumar(caja((sg * .22, y0 - .04, 1.72), (.05, .04, .22), "plastico"), nombre="caja")
        for z in (1.2, 1.94, 2.68): M.sumar(caja((sg * (W / 2 - .05), y0 - .010, z), (.14, .03, .06), "metal"), nombre="caja")
    M.sumar(caja((0, y0 - .004, (z0 + z1) / 2), (.012, .012, z1 - z0 - .1), "plastico"), nombre="caja")
    M.sumar(cartel((-.60, y0 - .008, 2.30), (1, 0, 0), (0, 0, 1), .66, .193, uv("letrero")), nombre="rotulo")
    M.sumar(caja((0, y0 + .04, .50), (1.9, .10, .12), "plastico"), nombre="chasis")
    M.sumar(caja((-.62, .55, .66), (.42, .80, .36), "metal", .05), nombre="chasis")     # deposito
    M.sumar(tubo([(0, 1.6, .55), (0, p["yt"], .42)], .05, 6, "plastico"), nombre="chasis"); M.sumar(tubo([(-.85, p["yt"], .385), (.85, p["yt"], .385)], .08, 6, "plastico"), nombre="chasis")
    placa(M, c.P(0, .62).y + .014, .62, uv("placa"), True); placa(M, y0 - .012, .68, uv("placa"), False)
    espejos_grandes(M, .97, 2.80, 1.62, .32)
    manija(M, c, 1.84, 1.10, "plastico")
    asiento(M, -.48, 1.95, 1.05); asiento(M, .45, 1.95, 1.05, .70)
    volante(M, -.48, 2.42, 1.32, .20, 40); M.sumar(caja((0, 2.72, 1.12), (1.7, .30, .24), "interior", .04), nombre="interior")
    for x in (-.4, .35):
        q = lambda x, z: Vector((x, c.P(c.s_x(abs(x)), z).y + .012, z))
        M.sumar(tubo([q(x, 1.26), q(x + .35, 1.36)], .008, 3, "plastico"), nombre="limpias")
    return M, c


def ruedas_camion(p):
    """Delante sencillas; detras gemelas (mas anchas)."""
    def f(mats):
        a = rueda(p["r"], p["w"], p["rl"], **p["llanta"]).malla("rueda_izq", mats); b = rueda(p["r"], .44, p["rl"], **p["llanta"]).malla("rueda_gemela", mats)
        for n, m, x, y, v in (("DI", a, -1, "yd", p["via"]), ("DD", rueda_derecha(a), 1, "yd", p["via"]), ("TI", b, -1, "yt", 1.50), ("TD", rueda_derecha(b), 1, "yt", 1.50)):
            yield "rueda_" + n, m, (x * v / 2, p[y], p["r"])
    return f


# ---------------------------------------------------------------- moto
MOTO = dict(ancho=.78, largo=2.02, yd=.70, yt=-.66, r=.305, via=0)


def rueda_moto(ancho):
    M = Modelo(); r, s = .305, 24
    P = [(-ancho * .32, .215), (-ancho * .5, .250), (-ancho * .36, .290), (0, r), (ancho * .36, .290), (ancho * .5, .250), (ancho * .32, .215)]
    M.sumar(mirar(torno(P, s, "goma"), lambda q: q - Vector((0, q.y, q.z)).normalized() * .25), 60)
    M.sumar(mirar(torno([(ancho * .32, .216), (ancho * .25, .196), (-ancho * .25, .196), (-ancho * .32, .216)], s, "metal"), lambda q: (q.x * 8, -q.y, -q.z)), 50)
    for k in range(6):
        a = math.pi * 2 * k / 6
        M.sumar(caja((0, .115 * math.cos(a), .115 * math.sin(a)), (.030, .17, .034), "metal", rot=Matrix.Rotation(a, 4, "X"), forma=lambda v: (v.x, v.y, v.z * (1 - .5 * v.y))))
    M.sumar(torno([(-.05, .0001), (-.05, .04), (.05, .04), (.05, .0001)], 10, "plastico"))
    M.sumar(mirar(torno([(.052, .06), (.052, .125)], 20, "metal"), lambda q: (1, 0, 0)))
    bm = M.bm; bm.normal_update()
    return M


def moto(p, det):
    M = Modelo(); L = 8 if det else 4
    T = lambda P, R, m, n=6, ry=None, ang=60, **k: M.sumar(tubo(P, R, n if det else min(n, 4), m, ry=ry, **k), ang if det else 70, nombre=k.get("nom", "moto") if 0 else "moto")
    # piloto
    T([(0, -.36, .84), (0, -.30, .98), (0, -.22, 1.14), (0, -.11, 1.32), (0, -.05, 1.42), (0, -.02, 1.47)] if det else [(0, -.33, .84), (0, -.16, 1.2), (0, -.04, 1.45)],
      [.165, .160, .178, .196, .135, .065] if det else [.17, .19, .10], "ropa", 10, [.13, .115, .125, .125, .09, .06] if det else [.13, .12, .08])
    for sg in (1, -1):
        T([(sg * .10, -.075, 1.375), (sg * .19, -.060, 1.360), (sg * .245, -.01, 1.29), (sg * .325, .10, 1.13), (sg * .345, .14, 1.10), (sg * .335, .36, 1.09)] if det else [(sg * .17, -.08, 1.385), (sg * .335, .12, 1.11), (sg * .335, .40, 1.08)],
          [.040, .068, .066, .052, .052, .038] if det else [.065, .05, .04], "ropa", 7)
        T([(sg * .09, -.28, .87), (sg * .15, -.08, .86), (sg * .215, .15, .80), (sg * .22, .19, .73), (sg * .21, .02, .53), (sg * .20, -.13, .36)] if det else [(sg * .09, -.28, .87), (sg * .215, .17, .77), (sg * .20, -.13, .34)],
          [.105, .098, .078, .072, .066, .050] if det else [.10, .08, .055], "ropa2", 8)
        if det:
            M.sumar(caja((sg * .335, .405, 1.085), (.085, .11, .075), "plastico", .025), 60)      # guante
            M.sumar(caja((sg * .20, -.055, .315), (.10, .29, .10), "plastico", .03, forma=lambda v: (v.x, v.y, v.z * (1 - .5 * max(0, v.y)))), 60)
            M.sumar(tubo([(sg * .10, -.10, .27), (sg * .27, -.10, .27)], .016, 5, "metal"))
    n, m = (12, 7) if det else (6, 3)
    cas = [(.02 + .150 * math.sin(math.pi * (i + .001) / (m + .002)) * 0 - .145 * math.cos(math.pi * i / m), max(.0005, .132 * math.sin(math.pi * i / m))) for i in range(m + 1)]
    g = torno([(z, r) for z, r in cas], n, "casco", (0, 0, 0), "z")
    for v in g.verts:
        v.co = Vector((v.co.x * .96, v.co.y * 1.14 + .035, v.co.z + 1.60)) + (Vector((0, .02, -.01)) if v.co.y > .05 and v.co.z < 0 else Vector())
    M.sumar(mirar(g, lambda q: q - Vector((0, .035, 1.62))), 60)
    if det:
        f = [[Vector((.131 * math.sin(a) * k, .035 + .154 * math.cos(a) * k, z)) for z, k in ((1.575, .985), (1.625, 1.03), (1.675, .97))] for a in lin(-1.05, 1.05, 7)]
        bm = nueva(); rejilla(bm, f, "vidrio"); bm2 = nueva(); rejilla(bm2, [[q - Vector((q.x, q.y - .03, 0)).normalized() * .004 for q in x] for x in f], "plastico")
        M.sumar(mirar(bm2, lambda q: (q.x, q.y, 0)), 60)
        bm.free()
    # deposito, asiento, cola
    T([(0, .40, .87), (0, .34, .895), (0, .20, .915), (0, .04, .89), (0, -.10, .84)] if det else [(0, .40, .87), (0, .15, .90), (0, -.12, .84)], [.045, .115, .150, .125, .065] if det else [.09, .14, .07], "pintura", 10, [.04, .085, .115, .10, .05] if det else [.07, .11, .05])
    T([(0, -.06, .79), (0, -.20, .775), (0, -.42, .80), (0, -.66, .87), (0, -.76, .885)] if det else [(0, -.06, .79), (0, -.76, .88)], [.08, .125, .13, .10, .06] if det else .11, "plastico", 8, [.03, .05, .05, .042, .025] if det else .05)
    T([(0, -.30, .70), (0, -.55, .76), (0, -.84, .86), (0, -.93, .89)] if det else [(0, -.30, .70), (0, -.93, .88)], [.09, .10, .065, .035] if det else .08, "pintura", 8, [.05, .055, .04, .02] if det else .05)
    # motor, escape, chasis, horquilla
    if not det:
        M.sumar(caja((0, .06, .45), (.26, .46, .40), "plastico")); M.sumar(caja((0, .60, .62), (.16, .10, .62), "metal", rot=Matrix.Rotation(.30, 4, "X")))
        M.sumar(caja((0, .52, 1.03), (.70, .05, .05), "plastico")); M.sumar(caja((0, .62, .93), (.17, .10, .16), "luz_delantera")); M.sumar(caja((0, -.94, .84), (.14, .05, .06), "luz_trasera"))
        M.sumar(caja((.16, -.45, .36), (.09, .60, .09), "metal"))
        for y in (p["yd"], p["yt"]): M.sumar(torno([(-.05, .0001), (-.05, p["r"]), (.05, p["r"]), (.05, .0001)], 10, "goma", (0, y, p["r"])))
        for y in (0,): pass
        return M
    M.sumar(caja((0, .02, .40), (.27, .40, .24), "metal", .04), 45); M.sumar(caja((0, .02, .385), (.33, .26, .16), "plastico", .05), 45)
    for i in range(5): M.sumar(caja((0, .15 + i * .012, .53 + i * .035), (.20, .20, .016), "metal", rot=Matrix.Rotation(-.3, 4, "X")))
    M.sumar(caja((0, .16, .62), (.14, .14, .24), "plastico", rot=Matrix.Rotation(-.3, 4, "X")))
    T([(.07, .27, .60), (.10, .36, .50), (.11, .30, .30), (.13, .02, .235), (.16, -.24, .27), (.175, -.34, .315)], .021, "metal", 7)
    T([(.175, -.32, .31), (.18, -.40, .335), (.19, -.78, .47), (.19, -.84, .49)], [.028, .050, .055, .040], "metal", 9)
    for sg in (1, -1):
        T([(sg * .085, .475, 1.03), (sg * .085, .565, .72), (sg * .085, .70, .305)], [.022, .027, .030], "metal", 8)
        T([(sg * .055, .42, .88), (sg * .12, .10, .74), (sg * .11, -.18, .64), (sg * .09, -.70, .78)], .017, "plastico", 5)
        T([(sg * .05, .42, .82), (sg * .10, .36, .44), (sg * .11, .10, .24), (sg * .11, -.20, .34), (sg * .10, -.18, .66)], .016, "plastico", 5)
        T([(sg * .09, -.16, .36), (sg * .095, -.66, .305)], [.026, .020], "metal", 6)
        T([(sg * .10, -.40, .345), (sg * .11, -.46, .74)], .024, "luz_trasera" if 0 else "metal", 6)
        T([(0, .47, 1.03), (sg * .12, .47, 1.06), (sg * .26, .43, 1.085), (sg * .39, .37, 1.075)], [.016, .016, .016, .019], "plastico", 6)
        T([(sg * .24, .45, 1.09), (sg * .29, .47, 1.23)], .007, "plastico", 4)
        M.sumar(caja((sg * .30, .475, 1.265), (.13, .025, .08), "plastico", .015), 60); M.sumar(cartel((sg * .30, .461, 1.265), (1, 0, 0), (0, 0, 1), .11, .06, (0, 0, 0, 0), "metal"))
        T([(sg * .05, .56, .88), (sg * .16, .57, .88)], .008, "plastico", 4); M.sumar(caja((sg * .18, .57, .88), (.05, .05, .04), "luz_ambar", .012), 60)
        T([(sg * .04, -.86, .82), (sg * .14, -.88, .82)], .008, "plastico", 4); M.sumar(caja((sg * .155, -.885, .82), (.05, .05, .04), "luz_ambar", .012), 60)
        M.sumar(caja((sg * .115, .06, .72), (.018, .30, .12), "pintura", rot=Matrix.Rotation(-.25, 4, "X")))
    T([(-.115, -.05, .38), (-.115, -.60, .315)], .028, "plastico", 5, .040)      # cadena
    M.sumar(mirar(torno([(.52, .075), (.60, .098), (.665, .092)], 14, "pintura", (0, 0, .94), "y"), lambda q: (q.x, -.1, q.z - .94)), 60)
    M.sumar(mirar(torno([(.660, .092), (.675, .078), (.688, .0001)], 14, "luz_delantera", (0, 0, .94), "y"), lambda q: (0, 1, 0)), 60)
    M.sumar(caja((0, .53, 1.075), (.20, .06, .10), "plastico", .02), 60)                      # tablero
    f = [[Vector((x * w, .60 - .16 * u - .10 * x * x, 1.02 + .20 * u)) for x in (-1, -.5, 0, .5, 1)] for u, w in ((0, .11), (.5, .12), (1, .08))]
    bm = nueva(); rejilla(bm, f, "vidrio"); M.sumar(mirar(bm, lambda q: (0, 1, .3)), 60)
    for yc, a0, a1, w, m in ((p["yd"], .35, 2.35, .062, "pintura"), (p["yt"], 1.2, 2.6, .075, "plastico")):   # guardabarros
        f = [[Vector((x * w, yc + (.335 - .018 * x * x) * math.cos(a), p["r"] + (.335 - .018 * x * x) * math.sin(a))) for x in (-1, -.4, .4, 1)] for a in lin(a0, a1, 8)]
        bm = nueva(); rejilla(bm, f, m); b2 = bm.copy(); mirar(bm, lambda q: (0, q.y - yc, q.z - p["r"])); mirar(b2, lambda q: (0, yc - q.y, p["r"] - q.z)); M.sumar(bm, 60); M.sumar(b2, 60)
    M.sumar(caja((0, -.945, .865), (.14, .05, .055), "luz_trasera", .015), 60)
    M.sumar(caja((0, -.95, .74), (.05, .03, .20), "plastico")); M.sumar(cartel((0, -.975, .70), (1, 0, .0), (0, .18, 1), .20, .11, uv("placa")))
    M.sumar(cartel((0, -.972, .70), (-1, 0, .0), (0, .18, 1), .20, .11, uv("placa"), "plastico"))
    return M


# ---------------------------------------------------------------- registro
def _faros(c, p, x, z): y = c.P(c.s_x(x), z).y; return [(-x, y, z), (x, y, z)]
def h_bus(P, tipo):
    def f(guardar, cuatro):
        M, c = bus(P, True); L, _ = bus(P, False)
        guardar(tipo, M, L, cuatro(P), P, dict(asiento=(-.70, P["planta"][0][1] - 1.15, 1.30), faros=_faros(c, P, .85, .78)))
    return f
def h_camion(guardar, cuatro):
    M, c = camion(CAMION, True); L, _ = camion(CAMION, False)
    guardar("camion", M, L, ruedas_camion(CAMION), dict(CAMION, ancho=2.08, colores=dict(franja=(.72, .73, .72))), dict(asiento=(-.48, 1.90, 1.12), faros=_faros(c, CAMION, .66, .89)))
def h_moto(guardar, cuatro):
    def ruedas(mats):
        yield "rueda_D", rueda_moto(.105).malla("rueda_del", mats), (0, MOTO["yd"], MOTO["r"])
        yield "rueda_T", rueda_moto(.135).malla("rueda_tra", mats), (0, MOTO["yt"], MOTO["r"])
    guardar("moto", moto(MOTO, True), moto(MOTO, False), ruedas, MOTO, dict(asiento=(0, -.33, .86), faros=[(0, .69, .94)]))
HACER = dict(bus=h_bus(BUS, "bus"), trole=h_bus(TROLE, "trole"), camion=h_camion, moto=h_moto)
