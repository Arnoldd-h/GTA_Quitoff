"""Partes de los coches: piel, tapas, cabina, faros, ruedas, interior."""
from vehiculos_base import *


def piel(c, cols, ts, mat="pintura", regiones=(), ang=38, M=None):
    """Chapa lateral, frente y cola. regiones: [{s:(s0,s1), t:(t0,t1), mat, lados, marco, prof, mat_marco}]"""
    bm = nueva()
    fondos = [c.fondo(c.en(s)[0].y) for s in cols]
    G = [[c.P(s, max(c.z(s, t), f)) for t in ts] for s, f in zip(cols, fondos)]
    for sg, lado in ((1, "D"), (-1, "I")):
        V = [[bm.verts.new((p.x * sg, p.y, p.z)) for p in col] for col in G]
        for i in range(len(cols) - 1):
            for j in range(len(ts) - 1):
                sm, tm = (cols[i] + cols[i + 1]) / 2, (ts[j] + ts[j + 1]) / 2
                r = next((k for k, R in enumerate(regiones, 1) if lado in R.get("lados", "DI")
                          and R["s"][0] <= sm <= R["s"][1] and R["t"][0] <= tm <= R["t"][1]), 0)
                q = [V[i][j], V[i][j + 1], V[i + 1][j + 1], V[i + 1][j]]
                if sg < 0: q.reverse()
                cara(bm, q, regiones[r - 1]["mat"] if r else mat, reg=r)
    bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=.0008)
    hundir(bm, regiones)
    if M: M.sumar(bm, ang, nombre="piel")
    return bm


def hundir(bm, regiones):
    """Mete hacia dentro los cristales y deja un marco oscuro alrededor."""
    capa = bm.faces.layers.int["reg"]
    for k, R in enumerate(regiones, 1):
        if not R.get("marco"): continue
        fs = [f for f in bm.faces if f[capa] == k]
        bm.normal_update()
        r = bmesh.ops.inset_region(bm, faces=fs, thickness=R["marco"], depth=-R.get("prof", .008),
                                   use_boundary=True, use_even_offset=True)
        for f in r["faces"]:
            f.material_index = IDX[R.get("mat_marco", "plastico")]; f[capa] = 0


def tapa(c, borde, lado, y_centro, corona, mat="pintura", atras=False, costura_f=(), costura_i=(), nervio=0):
    """Capo o maletero. borde: s del centro a la esquina; lado: s de la esquina a la cabina (incluye la esquina)."""
    fila0 = [c.P(s, c.techo(s)) for s in borde]
    e0, e1 = fila0[-1], c.P(lado[-1], c.techo(lado[-1]))
    fs = [p.x / e0.x for p in fila0]
    g0 = [(p.y - e0.y) / (fila0[0].y - e0.y) for p in fila0]
    filas = [fila0]
    for s in lado[1:]:
        e = c.P(s, c.techo(s))
        a = (e0.y - e.y) / (e0.y - e1.y)
        arco = (1 - a) * (fila0[0].y - e0.y) + a * (y_centro - e1.y)
        k = min(1, a * 3.0); k = k * k * (3 - 2 * k)
        filas.append([])
        for f, g, p0 in zip(fs, g0, fila0):
            alto = (1 - k) * (p0.z - e0.z) + k * corona * (1 - abs(f) ** 2.6)
            alto += k * nervio * math.exp(-((f - .74) / .07) ** 2)
            filas[-1].append(Vector((e.x * f, e.y + arco * ((1 - a) * g + a * (1 - f * f)), e.z + alto)))
    bm = nueva()
    n = len(fs)
    rejilla(bm, filas, lambda i, j: "plastico" if j in costura_f or i in costura_i else mat)
    espejar(bm)
    return mirar(bm, lambda p: (0, 0, 1))


def repisa(c, ss, mat="pintura", ancho=.10):
    """Borde superior de las puertas, bajo las ventanillas."""
    bm = nueva()
    a = [c.P(s, c.techo(s)) for s in ss]
    rejilla(bm, [a, [p + Vector((-ancho, 0, .004)) for p in a]], mat)
    espejar(bm)
    return mirar(bm, lambda p: (0, 0, 1))


def cabina(c, k, mat="pintura", det=True, M=None):
    """Techo, pilares y cristales. k: ver SEDAN['cabina'] en vehiculos.py"""
    xA = c.P(c.s_y(k["yA"]), c.cinta(k["yA"])).x - k["inset"]
    xC = c.P(c.s_y(k["yC"]), c.cinta(k["yC"])).x - k["inset"]
    cor, ct, zt = k["corona_base"], k["corona_techo"], curva(k["techo"])
    xt = curva(k["x_techo"])
    fr = k.get("fr", [0, .3, .6, .82, .945, 1]) if det else [0, 1]
    form = lambda f: 1 - abs(f) ** 2.6
    col = []   # (base, techo, etiqueta del tramo que empieza aqui, panza)
    for f in fr[:-1]:
        col.append((Vector((xA * f, k["yA"] + (k["yA0"] - k["yA"]) * (1 - f ** 2.2), c.cinta(k["yA"]) + cor * form(f) - .012)),
                    Vector((xt(k["yRA"]) * f, k["yRA"] + (k["yR0"] - k["yRA"]) * (1 - f * f), zt(k["yRA"]) + ct * form(f))),
                    "P" if f <= fr[-2] - .001 or not det else "a", k.get("panza_f", .02)))
    lados = k["lados"] if det else k["lados_lod"]
    for yb, yt, e in lados:
        s = c.s_y(yb)
        col.append((Vector((c.P(s, c.techo(s)).x - k["inset"], yb, c.cinta(yb) - .012)), Vector((xt(yt), yt, zt(yt))), e, k.get("panza", .022)))
    ft = [f * 1.0 for f in reversed(fr[:-1])]
    for f in ft:
        col.append((Vector((xC * f, k["yC"] + (k["yC0"] - k["yC"]) * (1 - f ** 2.2), c.cinta(k["yC"]) + k.get("corona_tras", cor) * form(f) - .012)),
                    Vector((xt(k["yRC"]) * f, k["yRC"] + (k["yRC0"] - k["yRC"]) * (1 - f * f), zt(k["yRC"]) + ct * form(f))),
                    "T", k.get("panza_t", .015)))
    vs = k.get("vs", [0, .055, .33, .64, .925, 1]) if det else [0, 1]
    n, medio = len(col), [(b + t) / 2 for b, t, _, _ in col]
    yc = (k["yA"] + k["yC"]) / 2
    G = []
    for j, (b, t, e, panza) in enumerate(col):
        tg = medio[min(j + 1, n - 1)] - medio[max(j - 1, 0)]
        nn = tg.cross(t - b)
        if j in (0, n - 1): nn.x = 0
        nn.normalize()
        if nn.dot(Vector((b.x, b.y - yc, 0))) < 0: nn = -nn
        G.append([b.lerp(t, v) + nn * panza * 4 * v * (1 - v) for v in vs])
    # regiones de cristal: tramos seguidos con la misma etiqueta que empiezan por V, P o T
    tags = [x[2] for x in col]
    ids, regs = {}, []
    for e in tags:
        if e[0] in "VPT" and e not in ids:
            ids[e] = len(ids) + 1
            regs.append(dict(marco=k.get("marco", .016) if det else 0, prof=.007))
    # el parabrisas y la luneta dejan un pilar de chapa junto a la esquina
    bm = nueva()
    V = [[bm.verts.new(p) for p in f] for f in G]
    for j in range(n - 1):
        e = tags[j]
        for i in range(len(vs) - 1):
            vidrio = e in ids and (not det or 0 < i < len(vs) - 2)
            m = "vidrio" if vidrio else ("plastico" if e == "n" else mat)
            q = [V[j][i], V[j][i + 1], V[j + 1][i + 1], V[j + 1][i]]
            cara(bm, q, m, reg=ids[e] if vidrio else 0)
    # techo
    nf, ns = len(fr), len(lados)
    filas = []
    for q in range(ns):
        b, t, _, _ = col[nf - 1 + q]
        a = q / (ns - 1)
        yy = (lados[0][1] - lados[q][1]) / (lados[0][1] - lados[-1][1])
        arco = (1 - yy) * (k["yR0"] - k["yRA"]) + yy * (k["yRC0"] - k["yRC"])
        filas.append([Vector((t.x * f, t.y + arco * (1 - f * f), t.z + ct * form(f))) for f in fr])
    mt = k.get("mat_techo", mat)
    rejilla(bm, filas, mt)
    espejar(bm)
    bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=.0008)
    mirar(bm, lambda p: (p.x * 1.0, (p.y - yc) * .6, (p.z - c.cinta(yc) + .1) * 2.0))
    forro = None
    if det:
        # forro interior sencillo: pilares y techo vistos desde dentro
        forro = nueva()
        for j in range(n - 1):
            if tags[j] in ids and j not in (nf - 2,): continue
            a0, a1 = col[j], col[j + 1]
            dd = Vector((a0[0].x + a1[0].x, a0[0].y + a1[0].y - 2 * yc, 0)).normalized() * .022
            cara(forro, [forro.verts.new(q - dd) for q in (a0[0], a0[1], a1[1], a1[0])], "interior")
        baja = Vector((0, 0, .022))
        rejilla(forro, [[filas[q][g] - baja for g in (0, nf // 2, nf - 1)] for q in sorted({0, ns // 3, 2 * ns // 3, ns - 1})], "interior")
        espejar(forro)
        mirar(forro, lambda p: (-p.x * 2, yc - p.y, (c.cinta(yc) + .1 - p.z) * 2))
    hundir(bm, regs)
    M.sumar(bm, 40, nombre="cabina")
    if not det: return col
    M.sumar(forro, 60, nombre="forro")
    # cubeta interior
    cub = nueva()
    zp = k.get("piso", .34)
    ar = [Vector((max(b.x - .02, 0), b.y - (.02 if b.y > yc else -.02), b.z)) for b, _, _, _ in col]
    abajo = [Vector((p.x, p.y, zp)) for p in ar]
    rejilla(cub, [ar, abajo], "interior")
    rejilla(cub, [abajo, [Vector((0, p.y, zp)) for p in abajo]], "interior")
    espejar(cub)
    mirar(cub, lambda p: (-p.x, yc - p.y, 0) if p.z > zp + .01 else (0, 0, 1))
    M.sumar(cub, 40, nombre="cubeta")
    return col


def pasos(c, cols, prof=.27, M=None):
    """Interior oscuro de los pasos de rueda y bajos."""
    for yc, R, H in c.arcos:
        ss = [s for s in cols if abs(c.en(s)[0].y - yc) <= R + .001]
        E = [c.P(s, c.fondo(c.en(s)[0].y)) for s in ss]
        xi = min(p.x for p in E) - prof
        I = [Vector((xi, p.y, p.z)) for p in E]
        bm = nueva()
        V = rejilla(bm, [E, I], "plastico")
        mirar(bm, lambda p: (0, yc - p.y, c.zs + H * .3 - p.z))
        f = cara(bm, [bm.verts.new(p) for p in I], "plastico")
        f.normal_update()
        if f.normal.x < 0: f.normal_flip()
        M.sumar(espejar(bm), 50, nombre="pasos")
    xi = min(c.P(s, c.zs).x for s in cols[8:-8]) - prof if c.arcos else 0
    bm = nueva()
    fila = []
    for s in cols:
        y = c.en(s)[0].y
        dentro = any(abs(y - yc) < R - .001 for yc, R, _ in c.arcos)
        p = c.P(s, c.zs)
        if dentro and fila and fila[-1][1]: continue
        fila.append((Vector((min(p.x, xi) if dentro else p.x, p.y, c.zs)), dentro))
    # en cada paso de rueda el fondo se estrecha: se repite el borde con la x interior
    pts = []
    for s in cols:
        y, p = c.en(s)[0].y, c.P(s, c.zs)
        arco = next((a for a in c.arcos if abs(y - a[0]) <= a[1] + .001), None)
        if not arco: pts.append(p); continue
        if abs(y - arco[0] - arco[1]) < .002: pts += [p, Vector((xi, p.y, c.zs))]
        elif abs(y - arco[0] + arco[1]) < .002: pts += [Vector((xi, p.y, c.zs)), p]
    rejilla(bm, [pts, [Vector((0, p.y, c.zs)) for p in pts]], "plastico")
    espejar(bm)
    M.sumar(mirar(bm, lambda p: (0, 0, -1)), nombre="bajos")


def parche(c, ss, z0, z1, mat, off=.008, nz=2, centro=False, lados="DI", uv=None, faldon=True, fondo=-.012):
    """Pieza que sigue la chapa: faros, parrilla, franjas. z0, z1: numero o funcion (u, s)."""
    bm = nueva()
    n = len(ss)
    F = lambda z, u, s: z(u, s) if callable(z) else z
    filas = []
    for i, s in enumerate(ss):
        u = i / (n - 1)
        a, b = F(z0, u, s), F(z1, u, s)
        filas.append([(s, a + (b - a) * j / nz, off) for j in range(nz + 1)])
    if faldon:
        filas = [[(f[0][0], f[0][1], fondo)] + f + [(f[-1][0], f[-1][1], fondo)] for f in filas]
        orla = lambda f: [(s, z, fondo) for s, z, _ in f]
        filas = ([] if centro else [orla(filas[0])]) + filas + [orla(filas[-1])]
    P = [[c.P(*q) for q in f] for f in filas]
    for sg, lado in ((1, "D"), (-1, "I")):
        if lado not in lados: continue
        u = None
        if uv: u = (uv[2], uv[1], uv[0], uv[3]) if sg > 0 else uv
        rejilla(bm, [[Vector((p.x * sg, p.y, p.z)) for p in f] for f in P], mat, girar=(sg > 0) != (ss[0] > ss[-1]), uv=u)
    return bm


# ---------------------------------------------------------------- ruedas
def rueda(r, w, rl, radios=5, doble=True, estilo="radios", seg=18, mat="metal"):
    """Rueda izquierda (cara exterior en -X), centrada en el buje."""
    M = Modelo()
    h = r - rl
    x0 = -w / 2
    g = torno([(x0 + .014, rl), (x0 + .001, rl + h * .30), (x0 + .006, rl + h * .72), (x0 + .030, r), (-x0 - .030, r),
               (-x0 - .010, rl + h * .2)], seg, "goma", giro=math.pi / 2)
    rm = rl + h * .4
    M.sumar(mirar(g, lambda p: Vector((p.x, p.y, p.z)) - Vector((0, p.y, p.z)).normalized() * rm), 50, nombre="neumatico")
    hacia_eje = lambda p: (-.35, -p.y, -p.z)
    M.sumar(mirar(torno([(x0 + .014, rl + .002), (x0 + .006, rl - .008), (x0 + .024, rl - .020)], seg, mat), lambda p: (-1, 0, 0)), 60, nombre="llanta")
    fondo_x = .02 if estilo == "radios" else x0 + .055
    M.sumar(mirar(torno([(x0 + .024, rl - .020), (fondo_x, rl - .034)], seg, "plastico"), hacia_eje), nombre="llanta")
    d = nueva()
    aro = [d.verts.new((fondo_x, (rl - .034) * math.cos(2 * math.pi * k / seg), (rl - .034) * math.sin(2 * math.pi * k / seg))) for k in range(seg)]
    tapar(d, aro, "plastico")
    M.sumar(mirar(d, lambda p: (-1, 0, 0)), nombre="llanta")
    if estilo == "radios":
        rb, xb = rl - .012, x0 + .020
        for k in range(radios * (2 if doble else 1)):
            b = 2 * math.pi * (k // 2 if doble else k) / radios
            des = (.20 if k % 2 else -.20) * (5 / radios) if doble else 0
            des0 = des * .55
            an = (.024, .017, .020) if doble else (.045, .032, .040)
            filas = []
            for q, (rr, xx) in enumerate(((.045, x0 + .030), ((.05 + rb) / 2, x0 + .024), (rb, xb))):
                a = b + des0 + (des - des0) * q / 2
                cen, tan = Vector((0, math.cos(a), math.sin(a))) * rr, Vector((0, -math.sin(a), math.cos(a)))
                e = an[q]
                filas.append([cen + tan * t * e + Vector((xx + dx, 0, 0)) for t, dx in ((-1.25, .035), (-.8, 0), (.8, 0), (1.25, .035))])
            br = nueva(); rejilla(br, filas, mat)
            M.sumar(mirar(br, lambda p: (-1, 0, 0)), 30, nombre="radios")
        M.sumar(mirar(torno([(x0 + .06, .062), (x0 + .024, .055), (x0 + .018, .040), (x0 + .018, .0001)], 10, mat), lambda p: (-1, p.y, p.z)), 40, nombre="radios")
    else:  # disco de acero con agujeros oscuros y tuercas
        rr = rl - .03
        M.sumar(mirar(torno([(x0 + .050, rr), (x0 + .030, rr * .86), (x0 + .060, rr * .62), (x0 + .062, rr * .42), (x0 + .012, rr * .34), (x0 + .006, .0001)], seg, mat),
                      lambda p: (-1, 0, 0)), 45, nombre="radios")
        for k in range(8):
            a = 2 * math.pi * k / 8
            M.sumar(cartel((x0 + .036, rr * .74 * math.cos(a), rr * .74 * math.sin(a)), (0, -math.cos(a), -math.sin(a)), (0, -math.sin(a), math.cos(a)), rr * .15, rr * .19, (0, 0, 0, 0), "plastico"), nombre="radios")
    return M


def rueda_derecha(me):
    """Malla reflejada de verdad (sin escala negativa) para el lado derecho."""
    m2 = me.copy(); m2.name = me.name + "_der"
    bm = bmesh.new(); bm.from_mesh(m2)
    for v in bm.verts: v.co.x = -v.co.x
    bmesh.ops.reverse_faces(bm, faces=bm.faces[:])
    bm.to_mesh(m2); bm.free()
    return m2


# ---------------------------------------------------------------- interior y accesorios
def asiento(M, x, y, z, ancho=.48, cabeza=True):
    r = Matrix.Rotation(math.radians(-14), 4, "X")
    M.sumar(caja((x, y, z), (ancho, .50, .16), "interior", .035), nombre="interior")
    M.sumar(caja((x, y - .29, z + .32), (ancho * .96, .13, .60), "interior", .04, rot=-r if 0 else Matrix.Rotation(math.radians(14), 4, "X")), nombre="interior")
    if cabeza: M.sumar(caja((x, y - .385, z + .68), (.25, .08, .15), "interior", .03, rot=Matrix.Rotation(math.radians(10), 4, "X")), nombre="interior")


def volante(M, x, y, z, r=.18, inclin=62, tubo_r=.014, lados=(10, 3)):
    n, m = lados
    R = Matrix.Translation((x, y, z)) @ Matrix.Rotation(math.radians(inclin), 4, "X")
    filas = [[R @ Vector(((r + tubo_r * math.cos(b)) * math.cos(a), (r + tubo_r * math.cos(b)) * math.sin(a), tubo_r * math.sin(b)))
              for b in [2 * math.pi * j / m for j in range(m)]] for a in [2 * math.pi * i / n for i in range(n + 1)]]
    bm = nueva(); rejilla(bm, filas, "plastico", cerrar=True)
    bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=.0005)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    M.sumar(bm, 70, nombre="interior")
    M.sumar(caja((0, 0, 0), (r * 1.9, .05, .02), "plastico", rot=R), nombre="interior")
    M.sumar(tubo([R @ Vector((0, 0, .01)), R @ Vector((0, 0, -.28))], .025, 5, "plastico", tapas=False), nombre="interior")


def retrovisor(M, x, y, z, mat="pintura", t=(.20, .09, .135)):
    for sg in (1, -1):
        cx = sg * (x + t[0] * .62)
        forma = lambda v: (v.x, v.y * (1 - .35 * max(0, v.y + .1)), v.z * (1 - .5 * max(0, v.y)) * (1 - .22 * sg * (v.x * -1 + .5 if sg > 0 else -(v.x * 1 + .5))))
        M.sumar(caja((cx, y, z), t, mat, .022, forma=lambda v: (v.x, v.y, v.z * (1 - .45 * max(0, v.y)))), 50, nombre="retrovisor")
        M.sumar(cartel((cx, y - t[1] / 2 - .002, z), (1, 0, 0), (0, 0, 1), t[0] * .80, t[2] * .72, (0, 0, 0, 0), "metal"), nombre="retrovisor")
        M.sumar(caja((sg * (x + .01), y + .01, z - t[2] * .30), (.10, .045, .03), "plastico"), nombre="retrovisor")


def manija(M, c, y, z, mat="pintura", largo=.17, lados="DI"):
    s = c.s_y(y)
    p, n = c.P(s, z, .016), c.normal(s, z)
    for sg, l in ((1, "D"), (-1, "I")):
        if l in lados:
            M.sumar(caja((p.x * sg, p.y, p.z), (.024, largo, .028), mat), 50, nombre="manijas")


def placa(M, y, z, uv, delante, w=.40, h=.154):
    """Placa con soporte. y = plano exterior de la chapa."""
    sg = 1 if delante else -1
    M.sumar(caja((0, y + sg * .004, z), (w + .02, .016, h + .02), "plastico"), nombre="placa")
    M.sumar(cartel((0, y + sg * .0145, z), (-sg, 0, 0), (0, 0, 1), w, h, uv), nombre="placa")
