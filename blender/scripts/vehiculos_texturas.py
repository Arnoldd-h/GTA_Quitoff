"""Rotulos de los vehiculos (placa, TAXI, POLICIA, letreros de ruta). Con Python normal y PIL:
   python blender/scripts/vehiculos_texturas.py      -> blender/out/tex_vehiculos/<tipo>.png
Las zonas en pixeles (x, y, ancho, alto) sirven tambien para calcular las UV desde Blender."""
import os
W, H = 1024, 512
Z = {
    "placa": (0, 0, 416, 160), "letrero": (0, 170, 512, 150), "cuadros": (0, 330, 1024, 64),
    "numero": (440, 0, 160, 160), "texto": (0, 400, 640, 110), "techo": (620, 0, 400, 160), "ruta": (520, 170, 500, 100),
}
PLACAS = dict(sedan="PBA-1234", hatchback="PCD-5710", suv="PDF-3082", camioneta="PCT-6419", taxi="PAA-1427", bus="PAB-2305",
              trole="PMA-1018", patrullero="PEI-1052", camion="PAC-7361", moto="IU482P", deportivo="PDK-9006")


def uv(zona, margen=1):
    x, y, w, h = Z[zona]
    return ((x + margen) / W, 1 - (y + h - margen) / H, (x + w - margen) / W, 1 - (y + margen) / H)


def principal():
    from PIL import Image, ImageDraw, ImageFont
    dest = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "out", "tex_vehiculos")
    os.makedirs(dest, exist_ok=True)
    F = lambda t, n="arialbd": ImageFont.truetype(f"C:/Windows/Fonts/{n}.ttf", t)

    def texto(d, zona, s, fondo, color, fuente="arialbd", borde=None, llenar=.86):
        x, y, w, h = Z[zona]
        d.rectangle((x, y, x + w - 1, y + h - 1), fill=fondo)
        if borde: d.rectangle((x + 3, y + 3, x + w - 4, y + h - 4), outline=borde, width=5)
        t = 200
        while True:
            c = d.textbbox((0, 0), s, font=F(t, fuente))
            if c[2] - c[0] < w * llenar and c[3] - c[1] < h * .74: break
            t -= 2
        d.text((x + w / 2 - (c[0] + c[2]) / 2, y + h / 2 - (c[1] + c[3]) / 2), s, font=F(t, fuente), fill=color)

    for tipo, num in PLACAS.items():
        im = Image.new("RGB", (W, H), (40, 40, 42)); d = ImageDraw.Draw(im)
        publico = tipo in ("taxi", "bus", "camion")
        x, y, w, h = Z["placa"]
        d.rectangle((x, y, x + w, y + h), fill=(236, 236, 232))
        d.rectangle((x, y, x + w, y + 42), fill=(232, 120, 30) if publico else (236, 236, 232))
        d.text((x + w / 2, y + 24), "ECUADOR", font=F(32), fill=(20, 20, 24), anchor="mm")
        t = 96
        while d.textlength(num, font=F(t)) > w * .92: t -= 2
        d.text((x + w / 2, y + 100), num, font=F(t), fill=(18, 18, 22), anchor="mm")
        d.rectangle((x + 2, y + 2, x + w - 3, y + h - 3), outline=(30, 30, 34), width=4)
        if tipo == "taxi":
            texto(d, "letrero", "TAXI", (250, 205, 20), (15, 15, 15), borde=(15, 15, 15), llenar=.7)
            x, y, w, h = Z["cuadros"]; l = 32
            for i in range(w // l):
                for j in range(h // l):
                    d.rectangle((x + i * l, y + j * l, x + i * l + l - 1, y + j * l + l - 1), fill=(16, 16, 16) if (i + j) % 2 else (240, 240, 236))
            x, y, w, h = Z["numero"]
            d.rectangle((x, y, x + w, y + h), fill=(246, 190, 8)); d.ellipse((x + 6, y + 6, x + w - 7, y + h - 7), fill=(244, 244, 240), outline=(16, 16, 16), width=6)
            d.text((x + w / 2, y + h / 2), "0427", font=F(56), fill=(16, 16, 16), anchor="mm")
        if tipo == "patrullero":
            texto(d, "texto", "POLICÍA", (238, 240, 242), (10, 28, 84), llenar=.94)
            texto(d, "techo", "0418", (238, 240, 242), (10, 28, 84), llenar=.8)
            texto(d, "letrero", "POLICÍA", (20, 110, 190), (245, 245, 245), llenar=.9)
        if tipo in ("bus", "trole"):
            am = (255, 170, 30)
            texto(d, "letrero", "PANECILLO" if tipo == "bus" else "C1 LABRADOR", (10, 10, 12), am, "bahnschrift")
            texto(d, "ruta", "LA CAROLINA" if tipo == "bus" else "QUITUMBE", (10, 10, 12), am, "bahnschrift")
            fondo = (16, 70, 160) if tipo == "bus" else (18, 48, 140)
            texto(d, "texto", "SERVICIO URBANO" if tipo == "bus" else "TROLEBÚS", fondo, (245, 245, 245), llenar=.92)
            texto(d, "techo", "0231" if tipo == "bus" else "T-018", fondo, (245, 245, 245), llenar=.7)
        if tipo == "camion":
            texto(d, "texto", "FLETES Y MUDANZAS", (24, 62, 118), (245, 245, 245), llenar=.94)
            texto(d, "letrero", "REPARTO URBANO", (24, 62, 118), (245, 245, 245), llenar=.9)
        im.save(os.path.join(dest, tipo + ".png"), optimize=True)
    print("texturas:", len(PLACAS))


if __name__ == "__main__": principal()
