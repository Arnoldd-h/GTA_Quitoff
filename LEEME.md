# Quito: mundo abierto

Recorrido libre en auto o a pie por Quito a escala real, del Panecillo a La Carolina: unos 7 km de sur a norte y 6 km de este a oeste. Funciona en el navegador y no necesita internet.

Esta versión no tiene misiones; llegarán más adelante. Por ahora se trata de explorar los barrios.

## Abrir el juego

Haz doble clic en `Jugar.bat`. Necesita [Node.js](https://nodejs.org). Se abre una ventana negra y, enseguida, el navegador. Deja la ventana negra abierta mientras juegas; para terminar, ciérrala.

También puedes escribir `node jugar.mjs` en esta carpeta. El juego queda en `http://localhost:5190/`. Si ese puerto está ocupado, usa el siguiente libre y lo muestra en la ventana.

Si va a tirones: Esc, Opciones, y baja la calidad gráfica, la distancia de dibujado o el tráfico. *Mostrar cuadros por segundo* te dice si mejora. Las texturas de cada nivel de calidad se cargan al volver a abrir el juego. En un portátil con dos tarjetas gráficas, pide a Windows que el navegador use la dedicada (Configuración, Pantalla, Gráficos).

## Controles

| Acción | Teclado | Mando |
|---|---|---|
| Conducir o caminar | W A S D o flechas | Palanca izquierda; RT acelera, LT frena |
| Mirar alrededor | Ratón | Palanca derecha |
| Acercar o alejar la cámara | Rueda | |
| Mirar atrás | V | Pulsar la palanca derecha |
| Freno de mano (a pie, saltar) | Espacio | A o RB |
| Subir o bajar del vehículo | F | Y |
| Correr a pie | Mayús | Pulsar la palanca izquierda |
| Caminar despacio (sí o no) | Bloq Mayús | Palanca a medias |
| Agacharse | Z | B |
| Mirar sobre el hombro, a pie | Botón derecho | LT |
| Cambiar de hombro, a pie | Q | |
| Conversar, sentarse, comprar, acariciar o tomar el trole | E | X, a pie |
| Modo foto | P | |
| Cambiar de cámara | C | Vista (Back) |
| Bocina, en vehículo | H | X |
| Luces | L | Cruceta arriba |
| Cambiar de emisora o apagar la radio (en vehículo) | R | Cruceta derecha |
| Guía a un barrio nuevo | N | Menú, Barrios |
| Abrir el mapa | M | Cruceta abajo |
| Reaparecer en la vía | T | Cruceta izquierda |
| Pausa | Esc | Menú (Start) |

Para bajar, el vehículo tiene que ir casi parado. Puedes subir a cualquiera que esté cerca y vaya despacio. Si vas a pie y pulsas T, reapareces en un auto como el último que manejaste.

A pie, el ratón gira la cámara y el personaje camina hacia donde miras. Al empezar, el juego captura el ratón: con Esc lo sueltas y sale la pausa. Si el navegador no lo captura, haz clic en la ciudad.

## Qué se puede hacer

- **Tomar el trolebús**: sube a pie a un andén y pulsa E cuando se detenga una unidad. Recorre la línea de La Y a Recoleta y para en todas las estaciones. Con C cambias de vista y con E pides bajar en la próxima parada. Si esperas en el andén, el juego dice cuánto falta para el siguiente.
- **Modo foto** (P): el juego se detiene y la cámara queda libre. Eliges hora, clima, zoom, inclinación y filtro. Las fotos van al *Álbum*, que guarda hasta 60; de ahí se descargan o se borran. Al fotografiar uno de los 18 lugares destacados, sin nada que lo tape, se desbloquea su ficha.
- **Paseos**: cuatro rutas sin límite de tiempo por el Centro, los miradores, los parques y el norte. En cada parada sale una ficha del lugar. Si pones otro destino en el mapa, el paseo espera y retoma su guía cuando lo quitas.
- **Personaje**: diez para elegir, seis de ellos con ropa de color a tu gusto.
- **Garaje**: cada tipo de vehículo que manejas queda guardado. Puedes sacarlo cuando quieras y pintarlo, salvo taxis, buses y patrulleros.
- **Partidas**: tres ranuras en el navegador y una copia en archivo para llevar el progreso a otro equipo. Las fotos y las opciones no se incluyen.
- **Bancas**: acércate a una y pulsa E para sentarte. Muévete o pulsa E para levantarte. De día, y si no llueve, también las usa la gente.
- **Palomas**: hay bandadas en las plazas. Levantan vuelo si corres, si pasa un auto o si tocas la bocina. Si te quedas sentado un rato, se acercan.
- **Perros callejeros**: pasean y descansan por las veredas. Con E los acaricias, y te siguen algo más de un minuto. Esquivan los autos: no se los puede atropellar.
- **Conversar**: pulsa E junto a alguien. Hablan de lo que pasa en ese momento: la lluvia que viene en el pronóstico, la hora pico, el trole que esperan o el perro que te sigue. A veces te recomiendan un lugar que aún no has fotografiado; si llegas al final de la charla, el mapa te guía hasta él. Entre ellos también se paran a platicar.
- **La gente**: compra algo con E en los puestos de comida, que abren de 6:30 a 21:00. En las horas pico hay más tráfico y más gente; de madrugada, casi nadie. Con lluvia salen los paraguas.

## Explorar los barrios

- **Tecla N**: marca la ruta al barrio más cercano que aún no conoces. Púlsala otra vez para pasar al siguiente. Cuando ya los conoces todos, te lleva al menos recorrido.
- **Panel Barrios** (en el menú de inicio y en la pausa): lista los 61 barrios que se pueden explorar, del más cercano al más lejano, con el porcentaje de calles que llevas en cada uno. *Guiarme* traza la ruta; *Viajar* te deja allí al instante.
- **Mapa**: las calles recorridas aparecen en verde. Arrastra para moverte, usa la rueda para acercar y haz clic para poner un destino.
- Una calle cuenta cuando avanzas por ella, no cuando solo la cruzas. Las vías de servicio no cuentan.

El avance se guarda en el navegador al pausar, al cambiar de ventana y al cerrar. En otro navegador o en otro puerto empiezas de cero, a menos que cargues una copia desde *Partidas*.

## Qué hay en la ciudad

- Unos 630 km de calles para recorrer, con sus nombres, sentidos, semáforos, puentes y túneles.
- Unos 77.000 edificios, dos tercios con su contorno real tomado de Microsoft porque OpenStreetMap no los tenía.
- 18 lugares modelados uno por uno, como la Basílica, la Virgen del Panecillo, la Plaza Grande o el estadio Atahualpa.
- Tráfico, buses, trolebuses, autos estacionados y peatones. Se puede conducir todo lo que circula.
- 27 andenes del trolebús, en 18 paradas de La Y a Recoleta, con su nombre y con luz por la noche. Los trolebuses paran en 26 de ellos y se puede subir como pasajero.
- Día y noche y cuatro emisoras de radio. La hora se cambia en Opciones.
- Clima con la pauta histórica de Quito: mañanas claras, aguaceros por la tarde, meses secos de junio a agosto, rachas de días lluviosos o secos y temporadas mejores o peores que lo normal. Hay llovizna, tormentas con truenos, algo de granizo y niebla al amanecer. El tablero muestra el tiempo y la temperatura, y a las 6:00 sale el pronóstico del día. En Opciones se puede fijar un clima o elegir otro mes.
- Talleres (círculo verde): entra con el auto y detente. La reparación es gratis.
- Policía: puede perseguirte si atropellas a alguien, chocas fuerte varias veces o te llevas un vehículo con conductor.

## Qué es real y qué es aproximado

Real:

- Calles, nombres, sentidos, barrios y parques: OpenStreetMap.
- Contorno de los edificios: OpenStreetMap y, donde le faltan, Microsoft.
- Nombre y lugar de las paradas del trolebús: OpenStreetMap.
- Relieve: datos de elevación.
- Clima: días de lluvia, milímetros y temperaturas de cada mes, de la estación INAMHI de Quito (normales 1981-2010, OMM). La hora de la lluvia, las rachas, las nubes y el viento salen del reanálisis ERA5 (2006-2025).

Estimado:

- La frecuencia de las tormentas, el granizo y la niebla.
- El recorrido del trolebús: sigue las vías reales del mapa, ajustadas para que quepa en las esquinas del Centro. La espera en cada parada y el número de unidades son del juego.
- Las fichas de los lugares: están contrastadas con prensa y guías, salvo las de la Catedral, Carondelet, la Casa de la Cultura y el traslado del Palacio de Cristal.
- La pendiente de algunas calles de ladera: los datos de elevación les daban cuestas imposibles, de más del 36 %, y se rebajaron a cerca del 29 %.
- La altura de los edificios que no la tienen registrada.
- Las fachadas y los colores.
- La división en casas de las manzanas que solo tienen un contorno.
- El ancho de algunas calles, las rampas de los pasos a desnivel y los detalles de los 18 lugares.
- El diseño de las paradas del trolebús y su punto exacto: cada andén está en el hueco libre más cercano al que marca el mapa. Faltan dos por falta de sitio: Cumandá, sobre un viaducto, y el andén oeste de Recoleta, con una vereda de 1 m.

Inventado: rótulos de negocios, personajes, conversaciones, emisoras y música.

## Carpetas

| Carpeta | Contenido |
|---|---|
| `dist/` | Juego compilado, lo que abre `Jugar.bat` |
| `src/` | Código del juego |
| `public/assets/` | Ciudad, modelos y texturas que carga el juego |
| `blender/out/quito_ciudad.blend` | La ciudad entera en un archivo editable: terreno, calles, edificios por sectores de 1 km y lugares |
| `blender/out/` | Archivos `.blend` editables por piezas: lugares, vehículos, peatones, el perro, mobiliario y fachadas |
| `blender/scripts/` | Scripts que crean esos modelos |
| `pipeline/` | Scripts que convierten los datos reales en la ciudad |
| `datos/` | Datos descargados e intermedios |
| `pruebas/` | Comprobaciones de física, manejo, personaje, clima, trolebús, partidas, vida en las plazas, calles y alturas |
| `docs/index.html` | Página de cómo se hizo: fotos reales junto a la misma vista en el juego. Se abre con doble clic |

## Actualizar la página

`docs/index.html` se edita a mano; los estilos y el código están en `docs/pagina/`. Si el juego cambia, `pruebas/comparar.js` vuelve a tomar las vistas del juego desde los mismos puntos (las instrucciones están al principio del archivo).

## Regenerar la ciudad

Solo hace falta si cambias los datos o los scripts. La primera vez, ejecuta `npm install` en esta carpeta. Necesita Python con las librerías de `requirements.txt` (`pip install -r requirements.txt`). Desde esta carpeta, en este orden:

```
python pipeline/1_terreno.py
python pipeline/2_hitos.py
python pipeline/2b_ajustes.py
python pipeline/3_mapa.py
python pipeline/4_prep.py
python pipeline/4b_huellas.py
python pipeline/4c_retoques.py
python pipeline/5_marcas.py
python pipeline/5b_canchas.py
python pipeline/6_suelo.py 0 1
python pipeline/6b_marco.py 0 1
python pipeline/7_edificios.py 0 1
python pipeline/8_objetos.py
python pipeline/8b_parques.py
python pipeline/4d_rasantes.py
python pipeline/trole.py
python pipeline/9_texturas.py
python pipeline/10_lejana.py
python pipeline/10_comprimir.py
python pipeline/11_hitos.py
npm run build
```

- `4b_huellas.py` añade huellas reales de edificios donde OpenStreetMap no las tiene.
- `4c_retoques.py` corrige a mano lo que no cuadraba con las fotos: quita casas que no existen, baja las casetas de los parques y marca las plazas de piedra. Al terminar dice qué zonas hay que rehacer.
- `8b_parques.py` pone los árboles, setos, faroles y bancas de La Carolina, la Plaza Grande y otros sitios comparados con fotos. Se puede repetir: antes de empezar quita lo que él mismo había puesto.
- `4d_rasantes.py` rebaja las calles de ladera que salían con pendientes imposibles. Suaviza el relieve solo debajo de ellas y mueve a la misma altura las marcas, los objetos y el tráfico; en planta no cambia nada. Se puede repetir. Al terminar escribe en `datos/teselas_rasantes.txt` las zonas que hay que rehacer con `6_suelo.py t`, `6b_marco.py t` y `7_edificios.py t`, y después `10_lejana.py`. `quito_ciudad.blend` no lleva este cambio hasta que se rehace.
- `6b_marco.py` calcula, metro a metro, dónde está el centro de cada calle y a qué distancia quedan el bordillo y las paredes. De ahí salen las rodadas, las grietas, los parches y las tapas de alcantarilla.
- En `6_suelo.py`, `6b_marco.py` y `7_edificios.py`, `0 1` significa "todo en un solo proceso". Para repartirlo en dos ventanas, usa `0 2` en una y `1 2` en la otra.
- La ciudad de Blender se rehace aparte: `python blender/scripts/ciudad_datos.py` y luego `blender -b --factory-startup -P blender/scripts/ciudad.py`. Es una versión simple, con colores lisos; las fachadas y los objetos de la calle solo están en el juego.
- `npm run build` actualiza `dist/`. Sin ese paso, `Jugar.bat` sigue abriendo la versión anterior. Para ver los cambios del código sin compilar: `npm run dev`.
- `pipeline/geo.py` tiene la lista `DUPLICADOS`: edificios de OpenStreetMap que ya están dentro de un lugar modelado. Si al añadir un lugar aparece un edificio encima, agrega ahí su número.
- `python pipeline/bajar_clima.py` vuelve a bajar los datos históricos del clima y escribe `src/juego/clima-datos.js`. No depende de los demás pasos.
- Si cambia el número de tramos de calle, el porcentaje recorrido vuelve a cero.

### Cambiar las paradas del trolebús

La lista está al principio de `pipeline/paradas.py`: nombre, tamaño del andén, lado de la calle y cuántos metros se puede mover. `8_objetos.py` la usa al crear la ciudad. Para cambiar solo las paradas, sin rehacer lo demás (un minuto, más o menos):

```
python pipeline/paradas.py pon
python pipeline/trole.py
node pruebas/trole.mjs
npm run build
```

- `pipeline/trole.py` calcula el recorrido de los trolebuses por las paradas nuevas, escribe `src/juego/trole-datos.js` y aparta los postes, señales y árboles que quedan en su camino. `pruebas/trole.mjs` comprueba que pare en todas, que no roce muros, andenes ni objetos y que dos unidades se cedan el paso donde no caben.
- Las salidas de Santo Domingo, Montúfar y La Y, con la curva pegada al andén, están trazadas punto por punto en `CURVAS`, dentro de `pipeline/trole.py`. Si mueves una de esas paradas, hay que volver a trazarla.
- `python pipeline/paradas.py`, sin `pon`, muestra dónde queda cada andén y no cambia nada.
- Los árboles, faroles o letreros que estorban a un andén se quitan. Si luego lo mueves, no vuelven solos: hay que pasar `8_objetos.py`.
- El modelo se rehace con `python blender/bl.py blender/scripts/mobiliario_urbano.py parada_trole parada_trole_c` y después `python blender/scripts/mobiliario_comprobar.py`. Los rótulos con los nombres, con `python blender/scripts/mobiliario_texturas.py paradas`.

## Cambiar las texturas

El juego usa texturas comprimidas para la tarjeta gráfica (`public/assets/tex/`). Se generan a partir de los originales, así que no edites esos archivos: cambia el original y vuelve a comprimir.

| Qué | Originales | Cómo se rehace |
|---|---|---|
| Suelo: asfalto, adoquín, aceras, césped | `datos/suelo1k/` | `python pipeline/9_texturas.py` y luego `python pipeline/10_comprimir.py s x` |
| Fachadas y tejados (26, numerados del 00 al 25) | `datos/fachadas2k/` | `python blender/bl.py blender/scripts/fachadas_capas.py 05`, `python blender/scripts/fachadas_post.py 05` y `python pipeline/10_comprimir.py f 05` |
| Personas: tela, piel y pelo | Los pinta el propio script | `python blender/scripts/peatones_texturas.py` |
| Lugares modelados: piedra, teja, madera | `datos/hitos1k/` | `python blender/scripts/hitos_texturas.py 1024` y luego `python pipeline/11_hitos.py t` |

- Con números solo se rehacen esas capas; sin números, todas.
- Después de exportar un lugar desde Blender hay que pasar `python pipeline/11_hitos.py g`.
- El brillo, la suciedad y los reflejos de autos, mobiliario y lugares se calculan en `src/mundo/acabado.js`; el desgaste de calles y paredes, en `src/mundo/ciudad.js`.
- Al terminar, `npm run build`.
- Si la tarjeta gráfica no admite las texturas comprimidas, el juego usa las de reserva (`public/assets/fachadas/`, `suelo/` y `hitos/`), que ocupan más memoria.

## Licencias

- Calles, edificios y barrios: © colaboradores de OpenStreetMap, licencia ODbL.
- Edificios añadidos: Microsoft Global ML Building Footprints, licencia ODbL.
- Relieve: AWS Terrain Tiles / SRTM.
- Clima: Organización Meteorológica Mundial e INAMHI (normales); ERA5, Copernicus Climate Change Service, por Open-Meteo, CC BY 4.0.
- Texturas: ambientCG, CC0.
- Motor gráfico: Three.js, licencia MIT.

Si publicas el juego, mantén estos créditos.
