"""Junta renders en una hoja (Python normal). Uso: vehiculos_hoja.py carpeta salida.png columnas a_34 a_lado ..."""
import sys, os
from PIL import Image
d, sal, n, *f = sys.argv[1:]; n = int(n)
I = [Image.open(os.path.join(d, x + ".png")).convert("RGB") for x in f]
w, h = I[0].size; H = Image.new("RGB", (w * n, h * -(-len(I) // n)))
for i, im in enumerate(I): H.paste(im, (i % n * w, i // n * h))
H.save(os.path.join(d, sal)); print(H.size)
