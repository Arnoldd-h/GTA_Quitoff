# GTA_Quitoff

Quito para recorrer en auto o a pie, en el navegador y a escala real: del Panecillo a La Carolina, con unos 630 km de calles y 77.000 edificios. Es un mundo abierto para explorar; todavía no tiene misiones.

![Una calle del centro de Quito junto a la parada Santo Domingo del trolebús](docs/paradas/santo_domingo_dia.jpg)

## Jugar

1. Instala [Node.js](https://nodejs.org).
2. Descarga el proyecto. Incluye los datos y los modelos de Blender, así que pesa más de 1 GB:

   ```
   git clone https://github.com/Arnoldd-h/GTA_Quitoff.git
   ```

3. Abre la carpeta y haz doble clic en `Jugar.bat`, o escribe en ella `node jugar.mjs`.

El juego ya viene compilado: no hace falta instalar nada más ni tener internet mientras juegas.

## Cómo se hizo

**[Ver la página](https://arnoldd-h.github.io/GTA_Quitoff/)**: 25 fotos reales de Quito junto a la misma vista en el juego, y la ciudad armada capa por capa. En tu copia del proyecto es [docs/index.html](docs/index.html).

## Guía completa

En [LEEME.md](LEEME.md) están los controles, qué partes de la ciudad son reales y cuáles estimadas, para qué sirve cada carpeta y cómo cambiar la ciudad o las texturas.

## Créditos

- Calles, edificios y barrios: © colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright), licencia ODbL.
- Edificios añadidos: Microsoft Global ML Building Footprints, licencia ODbL.
- Relieve: AWS Terrain Tiles / SRTM.
- Texturas: ambientCG, CC0.
- Motor gráfico: Three.js, licencia MIT.
- Fotos de `docs/`: Wikimedia Commons, cada una con su licencia ([lista](docs/pagina/foto/LICENCIAS.md)).
