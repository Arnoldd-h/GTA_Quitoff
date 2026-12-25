"""Rehace los 8 anuncios de las vallas y su atlas. Desde la raiz del proyecto:
    python datos/vallas/vallas.py            los ocho y el atlas (public/assets/vallas/vallas.jpg)
    python datos/vallas/vallas.py 4 7        solo esos (y rehace el atlas con lo que haya)
Los anuncios 0 a 3 usan las fotos de datos/vallas/fotos; para repetirlas:
    python blender/bl.py blender/scripts/vallas_render.py datos/vallas/fotos final
Todas las medidas estan en pixeles del anuncio (1024x512); se dibuja a escala K y se reduce con LANCZOS."""
import sys, os, math, pathlib, functools
import numpy as np
from PIL import Image, ImageCms, ImageDraw, ImageFont, ImageFilter
AQUI = pathlib.Path(__file__).resolve().parent; RAIZ = AQUI.parents[1]; FOTOS = pathlib.Path(os.environ.get("VALLAS_FOTOS", AQUI / "fotos")); ATLAS = RAIZ / "public" / "assets" / "vallas" / "vallas.jpg"
W, H, MARGEN = 1024, 512, 8
# tres familias: Franklin Gothic (civico), Rockwell (piedra y cafe), Cooper Black (sol y helados)
F = {"fh": "FRAHV.TTF", "fd": "FRADM.TTF", "fc": "FRADMCN.TTF", "rx": "ROCKEB.TTF", "rb": "ROCKB.TTF", "rc": "ROCCB___.TTF", "co": "COOPBL.TTF"}

@functools.lru_cache(None)
def fuente(f, t): return ImageFont.truetype("C:/Windows/Fonts/" + F[f], t)
@functools.lru_cache(None)
def razon(f): b = fuente(f, 1000).getbbox("H", anchor="ls"); return -b[1] / 1000          # alto de la mayuscula / cuerpo
def rgb(c): return tuple(int(c[i:i + 2], 16) for i in (1, 3, 5)) if isinstance(c, str) else tuple(c)
def mezcla(a, b, t): a, b = rgb(a), rgb(b); return tuple(round(x + (y - x) * t) for x, y in zip(a, b))

class Lienzo:
    """Dibuja en pixeles del anuncio sobre una imagen K veces mayor."""
    def __init__(s, fondo, K=4):
        s.K = K; s.im = fondo.convert("RGB") if isinstance(fondo, Image.Image) else Image.new("RGB", (W * K, H * K), rgb(fondo)); s.d = ImageDraw.Draw(s.im)
    def _p(s, l): return [(x * s.K, y * s.K) for x, y in l]
    def poli(s, l, c): s.d.polygon(s._p(l), fill=rgb(c))
    def rect(s, x0, y0, x1, y1, c, r=0): s.d.rounded_rectangle([x0 * s.K, y0 * s.K, x1 * s.K - 1, y1 * s.K - 1], r * s.K, fill=rgb(c))
    def elip(s, x, y, a, b, c): s.d.ellipse([(x - a) * s.K, (y - b) * s.K, (x + a) * s.K, (y + b) * s.K], fill=rgb(c))
    def linea(s, l, g, c):
        """Trazo de grosor g con puntas y codos redondos."""
        P = s._p(l); s.d.line(P, fill=rgb(c), width=round(g * s.K), joint="curve"); r = g * s.K / 2
        for x, y in P: s.d.ellipse([x - r, y - r, x + r, y + r], fill=rgb(c))
    def pega(s, capa, x=0, y=0): s.im.paste(capa.convert("RGB"), (round(x * s.K), round(y * s.K)), capa.getchannel("A"))
    # ---- texto: 'alto' es el alto de las mayusculas en pixeles del anuncio
    def pasos(s, t, f, alto, aire=0):
        ft = fuente(f, round(alto * s.K / razon(f))); x = 0; o = []
        for i, c in enumerate(t):
            o.append((x, c)); sig = t[i + 1] if i + 1 < len(t) else ""; x += (ft.getlength(c + sig) - ft.getlength(sig) if sig else ft.getlength(c)) + aire * alto * s.K
        return ft, o, (x - aire * alto * s.K) / s.K
    def ancho(s, t, f, alto, aire=0): return s.pasos(t, f, alto, aire)[2]
    def cabe(s, t, f, ancho, aire=0): return 100 * ancho / s.ancho(t, f, 100, aire)      # alto que da ese ancho
    def texto(s, x, y, t, f, alto, c, aire=0, a="i"):
        ft, o, w = s.pasos(t, f, alto, aire); x -= {"i": 0, "c": w / 2, "d": w}[a]
        for dx, g in o: s.d.text((x * s.K + dx, y * s.K), g, font=ft, fill=rgb(c), anchor="ls")
        return w
    def capa_texto(s, x, y, t, f, alto, c, aire=0, a="i"):
        """El mismo texto en una capa transparente del tamano del anuncio."""
        b = Lienzo.__new__(Lienzo); b.K = s.K; b.im = Image.new("RGBA", s.im.size, rgb(c) + (0,)); b.d = ImageDraw.Draw(b.im); ft, o, w = s.pasos(t, f, alto, aire); x -= {"i": 0, "c": w / 2, "d": w}[a]
        for dx, g in o: b.d.text((x * s.K + dx, y * s.K), g, font=ft, fill=rgb(c) + (255,), anchor="ls")
        return b.im
    def arco(s, cx, y, R, t, f, alto, c, aire=0):
        """Texto centrado en cx sobre un arco de radio R cuya cima esta en y."""
        ft, o, w = s.pasos(t, f, alto, aire); K = s.K; T = int(alto * K * 2.6); cy = y + R
        for dx, g in o:
            m = ft.getlength(g) / 2; ang = (dx + m - w * K / 2) / (R * K); q = Image.new("L", (T, T), 0); ImageDraw.Draw(q).text((T / 2 - m, T / 2), g, font=ft, fill=255, anchor="ls")
            q = q.rotate(-math.degrees(ang), Image.BICUBIC, center=(T / 2, T / 2)); px, py = (cx + R * math.sin(ang)) * K, (cy - R * math.cos(ang)) * K
            s.im.paste(rgb(c), (round(px - T / 2), round(py - T / 2)), q)
    def inclinado(s, x, y, t, f, alto, c, grados, aire=0):
        """Texto que sube: la linea base empieza en (x, y) y gira 'grados'."""
        ft, o, w = s.pasos(t, f, alto, aire); K = s.K; T = int(2.1 * max(w, alto * 2) * K); q = Image.new("L", (T, T), 0); d = ImageDraw.Draw(q)
        for dx, g in o: d.text((T / 2 + dx, T / 2), g, font=ft, fill=255, anchor="ls")
        q = q.rotate(grados, Image.BICUBIC, center=(T / 2, T / 2)); s.im.paste(rgb(c), (round(x * K - T / 2), round(y * K - T / 2)), q); return w
    def foto(s, im, x, y, w):
        """Pega una foto con transparencia: esquina (x, y) y ancho w en pixeles del anuncio."""
        n = (round(w * s.K), round(w * s.K * im.height / im.width)); im = im.convert("RGBa").resize(n, Image.LANCZOS).convert("RGBA"); s.pega(im, x, y); return im
    def fin(s, borde, nitidez=0):
        """Reduce y deja el margen muerto de 8 px en color liso."""
        i = s.im.resize((W, H), Image.LANCZOS)
        if nitidez: i = i.filter(ImageFilter.UnsharpMask(1.0, nitidez, 2))
        d = ImageDraw.Draw(i); m = MARGEN
        for r in ((0, 0, W, m), (0, H - m, W, H), (0, 0, m, H), (W - m, 0, W, H)): d.rectangle([r[0], r[1], r[2] - 1, r[3] - 1], fill=rgb(borde))
        return i

def curva(l, n=24):
    """Catmull-Rom por los puntos dados."""
    P = [l[0], *l, l[-1]]; o = []
    for a, b, c, d in zip(P, P[1:], P[2:], P[3:]):
        for k in range(n):
            t = k / n; o.append(tuple(.5 * (2 * b[i] + (c[i] - a[i]) * t + (2 * a[i] - 5 * b[i] + 4 * c[i] - d[i]) * t * t + (3 * b[i] - a[i] - 3 * c[i] + d[i]) * t ** 3) for i in (0, 1)))
    return o + [l[-1]]

def cielo(tramos, K, halos=()):
    """Degradado vertical [(altura 0..1, color)] con halos (x, y, rx, ry, color, fuerza); lleva grano para que no haga bandas."""
    y = (np.arange(H * K) + .5) / (H * K); a = np.stack([np.interp(y, [q for q, _ in tramos], [rgb(c)[i] for _, c in tramos]) for i in range(3)], -1).astype(np.float32); a = np.repeat(a[:, None], W * K, 1)
    X, Y = (np.arange(W * K, dtype=np.float32) + .5)[None] / K, (np.arange(H * K, dtype=np.float32) + .5)[:, None] / K
    for cx, cy, rx, ry, c, f in halos: q = f * np.exp(-((X - cx) / rx) ** 2 - ((Y - cy) / ry) ** 2); a += (np.array(rgb(c), np.float32) - a) * q[..., None]
    a += np.random.default_rng(1).normal(0, 1.1, a.shape[:2]).astype(np.float32)[..., None]; return Image.fromarray(a.clip(0, 255).astype(np.uint8))
def revela(k, luz=1, contraste=.5, color=1, tinte=(1, 1, 1)):
    """Abre la foto de un hito y la revela: exposicion, curva en S, saturacion y tinte."""
    A = np.asarray(Image.open(FOTOS / f"{k}_v.png").convert("RGBA"), np.float32) / 255; c = A[..., :3] * luz * np.array(tinte, np.float32); g = c.mean(-1, keepdims=True); c = (g + (c - g) * color).clip(0, 1); c += (c * c * (3 - 2 * c) - c) * contraste
    return Image.fromarray((np.dstack([c.clip(0, 1), A[..., 3]]) * 255 + .5).astype(np.uint8), "RGBA")
def velo(L, y0, y1, c, f0, f1):
    """Oscurece o tinta una franja horizontal, de fuerza f0 (arriba) a f1 (abajo)."""
    K = L.K; h = (y1 - y0) * K; m = Image.fromarray((np.linspace(f0, f1, h)[:, None] * 255).astype(np.uint8)).resize((W * K, h)); L.im.paste(rgb(c), (0, y0 * K), m)

# ---------------------------------------------------------------- 0 ciudad patrimonio
def patrimonio():
    noche, crema, oro = "#0A2038", "#FFF1D4", "#FFC45C"; K = 2
    L = Lienzo(cielo([(0, noche), (.30, "#12465F"), (.55, "#4F9197"), (.70, "#EFD3A0"), (.80, "#F9A850"), (1, "#E07A34")], K, [(20, 420, 250, 210, "#FFB65A", .95), (1000, 440, 200, 90, "#FFA24A", .7)]), K)
    r = np.random.default_rng(4); x = np.linspace(0, W, 120); y = np.interp(x, [0, 160, 330, 480, 640, 760, 850, 905, 960, 1024], [392, 380, 380, 340, 310, 322, 296, 330, 312, 352]) + np.convolve(r.normal(0, 4, 124), np.ones(5) / 5, "valid"); L.poli(list(zip(x, y)) + [(W, H), (0, H)], "#2C6577")
    L.foto(revela("san_francisco", 1.16, .55, 1.2, (1.07, .97, .85)), 0, 0, W); velo(L, 432, 512, noche, 0, .9)
    X, T = 508, 476; L.texto(X, 158, "Quito,", "rb", L.cabe("Quito,", "rb", T, -.02), crema, -.02); L.texto(X + 2, 232, "ciudad patrimonio", "rc", L.cabe("ciudad patrimonio", "rc", T - 4), oro)
    return L.fin(noche, 60)

# ---------------------------------------------------------------- 1 Panecillo
def panecillo():
    azul, blanco, pan, corteza = "#0A4796", "#FFFFFF", "#FFBE2E", "#F09A1A"; K = 2; L = Lienzo(cielo([(0, azul), (.55, "#1A72C6"), (1, "#58B0EA")], K, [(800, 200, 330, 260, "#4FA9EA", .75)]), K)
    T = 505; L.foto(revela("virgen", 1.13, .95, 1.25, (1.03, 1, .95)), 1024 - T + 46, -24, T)
    c = curva([(-30, 494), (180, 474), (420, 440), (640, 402), (800, 384), (920, 388), (1054, 412)]); L.poli(c + [(1054, 520), (-30, 520)], pan); L.poli([(x, y + 30 + (x - 60) * .035) for x, y in c] + [(1054, 520), (-30, 520)], corteza)
    g = 8.2; L.inclinado(42, 262, "Sube al", "fc", 128, blanco, g); L.inclinado(50, 432, "Panecillo", "fc", L.cabe("Panecillo", "fc", 652), blanco, g)
    return L.fin(azul, 60)

# ---------------------------------------------------------------- 2 Basilica
def torres():
    verde, crema, sol = "#0B4437", "#FFF3D6", "#FFD04A"; K = 2; L = Lienzo(cielo([(0, verde), (.5, "#17664F"), (1, "#3B9673")], K, [(525, 250, 260, 250, "#58B38C", .7)]), K)
    L.foto(revela("basilica", 1.45, .8, 1.15, (1.05, 1, .92)), 45, 8, 960); velo(L, 380, 446, verde, 0, .93); velo(L, 446, 484, verde, .93, 1); velo(L, 484, 512, verde, 1, 1)
    for i, q in enumerate(("Mira", "la", "ciudad")): L.texto(32, 130 + 105 * i, q, "fc", 91, crema, -.02)
    for i, q in enumerate(("desde", "las", "torres")): L.texto(990, 180 + 105 * i, q, "fc", 91, sol, -.02, "d")
    L.texto(525, 488, "Basílica del Voto Nacional", "fc", 42, crema, .04, "c")
    return L.fin(verde, 60)

# ---------------------------------------------------------------- 3 Itchimbia
def atardecer():
    vino, sol = "#3A0A10", "#FFD044"; K = 2; L = Lienzo("#DE3A1C", K); cx, cy = 531, 396
    for r, c in ((612, "#EC5A1F"), (532, "#F67F24"), (456, "#FFAA30"), (392, sol)): L.elip(cx, cy, r, r, c)
    L.foto(revela("palacio_cristal", 1.05, .6, 1.12), 0, 8, W); velo(L, 432, 462, vino, 0, .86); velo(L, 462, 512, vino, .86, 1)
    L.texto(512, 154, "Itchimbía", "co", 110, vino, a="c"); L.texto(512, 488, "el mejor atardecer", "co", 42, sol, .02, "c")
    return L.fin(vino, 60)

# ---------------------------------------------------------------- 4 cafe
def cafe():
    fondo, tinta, loza, sombra, teja, grano = "#E9C48E", "#2B140C", "#FFF6E4", "#E2C49A", "#BE4420", "#4B2413"
    L = Lienzo(fondo); cx, yb = 742, 304
    # plato y taza
    L.elip(cx, 474, 236, 17, "#CFA269"); L.elip(cx, 466, 226, 18, sombra); L.elip(cx, 462, 226, 17, loza)
    asa = [(cx + 150, 330), (cx + 205, 322), (cx + 226, 352), (cx + 196, 392), (cx + 118, 404)]; L.linea(curva(asa), 24, sombra); L.linea(curva([(x - 2, y - 3) for x, y in asa]), 17, loza)
    L.elip(cx + 4, 461, 112, 9, sombra)
    perfil = [(178, 304), (176, 335), (160, 380), (128, 425), (92, 452), (74, 460)]; d = curva(perfil); L.poli([(cx + x, y) for x, y in d] + [(cx - x, y) for x, y in d[::-1]], loza)
    L.elip(cx, 459.5, 74, 7, loza)
    L.poli([(cx + x, y) for x, y in d] + [(cx + x * .62, y) for x, y in d[::-1]], sombra)
    L.poli([(cx + 45.9, 459)] + [(cx + 74 * math.cos(u), 459.5 + 7 * math.sin(u)) for u in np.linspace(0, math.acos(.62), 20)], sombra)
    banda = [(x, y) for x, y in d if 350 <= y <= 384]; L.poli([(cx + x, y) for x, y in banda] + [(cx - x, y) for x, y in banda[::-1]], teja); L.poli([(cx + x, y) for x, y in banda] + [(cx + x * .62, y) for x, y in banda[::-1]], "#9C3417")
    L.elip(cx, yb, 178, 24, loza); L.elip(cx, yb, 166, 18, "#7A4424")
    # la loma: cafe que sube y el barrio encima
    loma = curva([(cx - 164, 306), (cx - 140, 268), (cx - 92, 190), (cx - 30, 142), (cx + 34, 140), (cx + 96, 186), (cx + 142, 262), (cx + 164, 306)]); L.poli(loma + [(cx + 120, 318), (cx, 322), (cx - 120, 318)], grano)
    def casa(x, y, w, h, muro, t=17, v=2, pta=False, bal=False):
        L.rect(x, y - h, x + w, y, muro); L.rect(x + w * .8, y - h, x + w, y, mezcla(muro, "#8A5A34", .28)); L.poli([(x - 5, y - h + 2), (x + 6, y - h - t), (x + w - 6, y - h - t), (x + w + 5, y - h + 2)], teja); L.rect(x - 5, y - h, x + w + 5, y - h + 3.4, "#8E2E13")
        n = v + pta; p = w / n
        for i in range(n):
            u = x + p * (i + .5)
            if pta and i == n // 2: L.rect(u - 5.5, y - 25, u + 5.5, y, "#6E2F17", 2)
            else:
                L.rect(u - 5, y - h + 11, u + 5, y - h + 27, tinta, 1)
                if bal: L.rect(u - 8, y - h + 26, u + 8, y - h + 29, teja)
    B, O, R, C = "#FFF6E4", "#F0B455", "#D9794A", "#F6DDB2"
    # iglesia en lo alto
    L.rect(cx - 13, 92, cx + 15, 172, B); L.rect(cx + 8, 92, cx + 15, 172, "#D9B98C"); L.elip(cx + 1, 92, 14, 17, teja); L.rect(cx - 1, 60, cx + 3, 78, tinta); L.rect(cx - 6, 65, cx + 8, 69, tinta); L.rect(cx - 16, 91, cx + 18, 96, "#8E2E13"); L.rect(cx - 5, 104, cx + 6, 124, tinta, 5)
    casa(cx - 62, 188, 46, 36, O); casa(cx + 20, 188, 48, 40, C, bal=True)
    casa(cx - 100, 238, 52, 40, B, bal=True); casa(cx - 42, 236, 44, 36, R, pta=True, v=1); casa(cx + 8, 238, 50, 42, B, bal=True); casa(cx + 64, 238, 42, 34, O)
    casa(cx - 144, 296, 50, 40, C); casa(cx - 88, 300, 58, 44, O, pta=True); casa(cx - 24, 302, 52, 42, B, bal=True); casa(cx + 34, 300, 52, 40, R, pta=True); casa(cx + 92, 296, 48, 38, B)
    # vapor
    for x, y in ((cx - 74, 122), (cx + 78, 116)): L.linea([(x + 9 * math.sin(u * 5.6) * (.5 + .5 * u), y - 92 * u) for u in np.linspace(0, 1, 60)], 9, loza)
    T = 486
    L.texto(44, 192, "Loma", "rb", L.cabe("Loma", "rb", T, -.02), tinta, -.02); L.texto(44, 324, "Grande", "rb", L.cabe("Grande", "rb", T, -.02), tinta, -.02)
    L.rect(48, 354, 44 + T, 360, "#A23412"); L.texto(47, 424, "Café tostado en el barrio", "rc", L.cabe("Café tostado en el barrio", "rc", T - 2), "#A23412")
    return L.fin(fondo)

# ---------------------------------------------------------------- 5 radio
def radio():
    fondo, hueso, lima = "#121412", "#F5F1E6", "#C6F135"; K = 4; L = Lienzo(fondo, K)
    L.texto(38, 132, "Páramo", "fh", 92, hueso); L.texto(984, 82, "Rock", "fc", 42, lima, a="d"); L.texto(984, 132, "de altura", "fc", 42, lima, a="d")
    pt, hueco, base = 58, 13, 440; alto = (944 - pt - 2 * hueco) / (L.ancho("94", "rx", 100, -.03) + L.ancho("9", "rx", 100)) * 100
    c1 = L.capa_texto(40, base, "94", "rx", alto, "#ffffff", -.03); c2 = L.capa_texto(984, base, "9", "rx", alto, "#ffffff", a="d"); m = np.maximum(np.asarray(c1.getchannel("A")), np.asarray(c2.getchannel("A"))).astype(np.float32) / 255; del c1, c2
    xp = 40 + L.ancho("94", "rx", alto, -.03) + hueco + pt / 2; r = pt / 2
    # cresta del paramo: hueso arriba, lima abajo, y ondas que se aplanan hasta el dial
    P = [(0, 300), (60, 262), (105, 285), (170, 215), (205, 236), (262, 188), (330, 268), (372, 250), (430, 300), (500, 262), (560, 292), (640, 206), (676, 224), (720, 178), (790, 262), (830, 244), (900, 296), (960, 258), (1024, 290)]
    x = (np.arange(W * K) + .5) / K; y = ((np.arange(H * K) + .5) / K)[:, None]; cr = np.interp(x, *zip(*P)).astype(np.float32)[None]; y = y.astype(np.float32); fin_ = base + 6; t = (y - cr) / (fin_ - cr)
    n = 7; e = np.abs(((t * n) + .5) % 1 - .5) * (fin_ - cr) / n; raya = np.clip((3.0 - e) * K + .5, 0, 1) * (t > .5 / n); bajo = np.clip((y - cr) * K + .5, 0, 1)
    A = np.asarray(L.im, np.float32); col = np.array(rgb(hueso), np.float32) * (1 - bajo[..., None]) + np.array(rgb(lima), np.float32) * bajo[..., None]; col = col * (1 - raya[..., None]) + np.array(rgb(fondo), np.float32) * raya[..., None]
    A = A * (1 - m[..., None]) + col * m[..., None]; L.im = Image.fromarray(A.clip(0, 255).astype(np.uint8)); L.d = ImageDraw.Draw(L.im); del A, col, raya, bajo, t, e
    # el punto decimal es la cabeza de la aguja
    yd = 455; paso = 84
    for i in range(int((40 - xp) / paso * 5) - 1, int((984 - xp) / paso * 5) + 2):      # rayitas cada 0.2 MHz
        f = round(94.9 * 5 + i) / 5; u = xp + (f - 94.9) * paso
        if not 40 <= u <= 984: continue
        ent = abs(f - round(f)) < .01; L.rect(u - (2.2 if ent else 1.2), yd, u + (2.2 if ent else 1.2), yd + (20 if ent else 11), hueso)
        if ent and round(f) % 2 == 0 and abs(u - xp) > 40: L.texto(u, 497, str(round(f)), "fc", 17, hueso, a="c")
    L.rect(xp - r, base - 2 * r, xp + r, base, "#FF4A1C", 4); L.rect(xp - 4.5, base - r, xp + 4.5, 500, "#FF4A1C", 2)
    return L.fin(fondo)

# ---------------------------------------------------------------- 6 heladeria
def helados():
    fondo, vino, cobre, luz, osc, crema = "#FFBECB", "#7A0E37", "#C0652E", "#EBA468", "#83401B", "#FFF5E2"; L = Lienzo(fondo); cx, yr = 512, 352
    for s in (-1, 1): L.linea(curva([(cx + s * 404, 366), (cx + s * 446, 352), (cx + s * 452, 388), (cx + s * 392, 398)]), 13, osc)
    L.elip(cx, yr, 418, 30, luz); L.elip(cx, yr, 402, 23, "#5E2A12")
    def bola(x, y, r, c, pep=None, k=0):
        cl, os, me = mezcla(c, "#FFFFFF", .5), mezcla(c, "#5A0A2C", .24), mezcla(c, "#5A0A2C", .12); K = L.K; A = np.linspace(0, 2 * math.pi, 120, endpoint=False)
        def borde(x, y, r): return [((x + r * (1 + .013 * math.sin(5 * a + k) + .009 * math.sin(9 * a + 2 * k)) * math.cos(a)) * K, (y + r * (1 + .013 * math.sin(5 * a + k) + .009 * math.sin(9 * a + 2 * k)) * math.sin(a)) * K) for a in A]
        q = Image.new("L", L.im.size, 0); ImageDraw.Draw(q).polygon(borde(x, y, r), fill=255); L.im.paste(rgb(os), (0, 0), q); z = Image.new("L", L.im.size, 0); d = ImageDraw.Draw(z); d.polygon(borde(x - r * .15, y - r * .13, r * .97), fill=255)
        L.im.paste(rgb(c), (0, 0), Image.fromarray(np.minimum(np.asarray(q), np.asarray(z))))
        for j, v in enumerate((-.30, .02, .36)):      # surcos de la cuchara
            l = math.sqrt(1 - v * v) * .80; L.linea([(x + r * u - r * .07, y + r * (v + .16 * (1 - (u / l) ** 2) - .08 + .025 * math.sin(9 * u + k + j))) for u in np.linspace(-l * (.95 - .2 * (j == 0)), l * (.55 + .2 * j), 30)], r * .055, me)
        L.linea([(x + r * .76 * math.cos(math.radians(a)), y + r * .76 * math.sin(math.radians(a))) for a in range(200, 256, 6)], r * .12, cl)
        if pep:
            for i in range(8): a, u = i * 2.4 + k, r * .72 * math.sqrt((i + .6) / 8); L.elip(x + u * math.cos(a) - r * .05, y + u * math.sin(a), 2.8, 4.2, pep)
    mora, taxo, mara, guan, naran, fresa = "#8E1B5C", "#FF7F3B", "#FFC629", "#FFF7E8", "#A9CF46", "#F0436B"
    for x, y, r, c, p in ((318, 292, 70, mara, "#3A1A12"), (450, 268, 74, fresa, None), (588, 268, 74, guan, "#3A1A12"), (716, 292, 70, naran, "#5C7A1E"), (232, 334, 62, mora, None), (376, 336, 66, guan, None), (512, 332, 68, taxo, None), (650, 336, 66, mora, None), (792, 334, 62, mara, "#3A1A12")): bola(x, y, r, c, p, x)
    # frente de la paila
    d = curva([(418, 352), (410, 384), (372, 432), (300, 468), (220, 484)]); fr = [(cx + 418 * math.cos(a), yr + 30 * math.sin(a)) for a in np.linspace(0, math.pi, 60)]
    L.poli([(cx + x, y) for x, y in d] + [(cx - x, y) for x, y in d[::-1]] + fr[::-1], cobre); L.poli([(cx + x, y) for x, y in d if y > 446] + [(cx - x, y) for x, y in d[::-1] if y > 446], osc)
    L.linea(fr, 11, luz)
    L.texto(cx, 442, "helados de paila", "co", 40, crema, a="c")
    L.arco(cx, 152, 1200, "La Quiteñita", "co", 99, vino)
    return L.fin(fondo)

# ---------------------------------------------------------------- 7 seguridad vial
def baja():
    fondo, n, luz = "#FFC60B", "#141414", "#FFFBEA"; L = Lienzo(fondo); base, f, alto = 364, "fd", 322
    w = L.ancho("50.", f, alto, -.02); x0 = 990 - w; xc = x0 + L.ancho("5", f, alto, -.02) + alto * -.02 + L.ancho("0", f, alto) / 2; L.elip(xc, base - alto / 2, 60, 122, luz); L.texto(x0, base, "50.", f, alto, n, -.02)
    # quien espera: una nina saludando dentro del cero
    y = base - 46; L.elip(xc, y - 124, 15.5, 16.5, n); [L.linea(curva([(xc + s * 13, y - 128), (xc + s * 21, y - 124), (xc + s * 23, y - 109)]), 7, n) for s in (-1, 1)]
    L.poli([(xc - 10, y - 106), (xc + 10, y - 106), (xc + 14, y - 80), (xc + 25, y - 40), (xc - 25, y - 40), (xc - 14, y - 80)], n)
    for s in (-1, 1): L.linea([(xc + s * 9, y - 44), (xc + s * 9, y - 4)], 10, n); L.linea([(xc + s * 9, y - 3), (xc + s * 14, y - 3)], 8, n)
    L.linea([(xc - 9, y - 101), (xc - 21, y - 66)], 8, n); L.linea([(xc + 9, y - 100), (xc + 32, y - 112), (xc + 34, y - 140)], 8, n)
    L.texto(40, base, "Baja a", "fc", L.cabe("Baja a", "fc", x0 - 40 - 22), n); L.texto(40, 464, "Alguien te espera.", "fc", 74, n)
    return L.fin(fondo)

TODOS = {0: patrimonio, 1: panecillo, 2: torres, 3: atardecer, 4: cafe, 5: radio, 6: helados, 7: baja}
def atlas():
    """2 columnas x 4 filas, de izquierda a derecha y de arriba abajo, sin separacion."""
    A = Image.new("RGB", (2 * W, 4 * H))
    for i in range(8): A.paste(Image.open(AQUI / f"valla_{i}.png").convert("RGB"), (i % 2 * W, i // 2 * H))
    ATLAS.parent.mkdir(parents=True, exist_ok=True); A.save(ATLAS, quality=90, subsampling=0, optimize=True, icc_profile=ImageCms.ImageCmsProfile(ImageCms.createProfile("sRGB")).tobytes()); print("atlas", A.size, f"{ATLAS.stat().st_size / 1024:.0f} KB")
def main(a):
    for i in a or sorted(TODOS): TODOS[i]().save(AQUI / f"valla_{i}.png", optimize=True); print("valla", i)
    if all((AQUI / f"valla_{i}.png").exists() for i in range(8)): atlas()
if __name__ == "__main__": main([int(x) for x in sys.argv[1:]])
