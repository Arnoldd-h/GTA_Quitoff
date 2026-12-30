# Estado de Quito · 29 de diciembre de 2026

## Viviendas, calles y comercios

La compilación local se abre con [Jugar.bat](Jugar.bat). Para observar los cambios en el Centro Histórico, prueba el anochecer en La Ronda y los balcones de las calles Chile y Bolívar. El comparador [Casas y edificios de Quito](output/playwright/Arquitectura-Quito.html) muestra catorce pares de capturas. [El recorrido del barrio](output/playwright/Visitar-Quito.html) ofrece dieciocho vistas, incluidas las tres salas caminables.

### Arquitectura

La referencia técnica fue [Asia-One](https://github.com/w1379/Asia-One), en particular su [construcción modular de viviendas](https://github.com/w1379/Asia-One/blob/main/production/v2/residence.py) y sus [habitaciones iluminadas](https://github.com/w1379/Asia-One/blob/main/production/v2/inhabited_rooms.py). El juego aprovecha las fachadas existentes de Quito. La nueva geometría y los materiales son propios. Las viviendas se detallan por proximidad y por presupuesto de piezas. Los edificios lejanos conservan el modelo base.

- Los vanos del atlas determinan el emplazamiento de cornisas, balcones, celosías, marcos, condensadoras y bajantes. Una máscara retira la baranda pintada cuando ya se dibujan los barrotes tridimensionales. Hay vidrio en las barandas modernas y aros de hierro en las coloniales.
- Los mapas de cal, hormigón, barro y zinc comparten datos de microrrelieve, pigmento y rugosidad. Las paredes tienen escorrentías y zócalos húmedos. Los tejados cercanos incorporan remates de teja, depósitos y cuartos de servicio.
- Las cortinas, las lámparas, los cuadros y el mobiliario que se ven por las ventanas simulan profundidad según la posición de la cámara. Los diez escaparates de La Ronda tienen estanterías, textiles y cerámica modelada. Se añadieron herrajes a 88 puertas.
- Se comprobaron 2.905 fachadas de 21 capas en ocho teselas con nueve cámaras de prueba. Las pruebas de azoteas reconocieron 1.175 cumbreras, 179 casetas y 106 depósitos en seis teselas. Es una muestra de las geometrías disponibles, sin relación directa con la cantidad visible en un cuadro.

### Vida del barrio

El Café del Zaguán, el Taller de Barro y la Galería del Arco tienen interiores jugables originales. Desde **Actividades → Interiores → Visitar** se llega a pie a la puerta. Se entra con **E** y se vuelve a la calle con **Esc** o con **E** junto a la puerta. La simulación exterior se pausa durante la visita. El resto de las viviendas se observa desde fuera.

El tráfico anticipa las frenadas, respeta turnos en los cruces y cede a peatones. La separación responde al peso del vehículo y a la lluvia. El viento afecta a ocho especies y a sus sombras. Los bordes de piedra de los árboles de aceras y parterres respetan el margen de los carriles.

El recorte del pasto en La Carolina pasó de 520.225 a 209.225 triángulos de hierba y matorral para la cámara de `node pruebas/vegetacion.mjs --medir`. La cifra corresponde sólo a esa vegetación. El horizonte se ajusta a la resolución y las sombras de fondo se renuevan según el movimiento, el sol y la carga de nuevos sectores.

### Verificación local

Las instrucciones de regeneración están en [README.md](README.md#regenerar-y-validar-el-acabado-gráfico). La secuencia es `npm test`, `npm run build`, `npm run arquitectura`, `npm run distrito` y `npm run rendimiento`. Para empaquetar y revisar las capturas, ejecuta `python pruebas/comparar.py --arquitectura`, `python pruebas/visita.py` y `python pruebas/galerias.py`.

La compilación y las 24 comprobaciones de Node pasaron. Chromium verificó los cuatro perfiles en una Intel UHD 620, las 14 comparaciones y los dos HTML en escritorio y con un ancho de 375 píxeles. En el recorrido con teclado se completaron la compra, el torno, la exposición y la vuelta al punto de entrada. En la avenida Río Amazonas hubo 44 vehículos circulando, de los cuales 41 superaban 1 m/s en la muestra.

En Alta, a 960 × 600 y con cámara fija, se midieron estos valores para las escenas de [referencia](output/playwright/rendimiento-base-alta.json) y la [compilación actual](output/playwright/rendimiento-actual-alta.json). Las mediciones incluyen una lectura sincronizada de la GPU. La columna final fuerza la actualización de las sombras de fondo. Los tiempos varían con la carga del equipo y no predicen la tasa de cuadros de una partida.

| Vista | Triángulos de referencia | Triángulos actuales | Tiempo anterior | Tiempo actual | Con renovación de sombras |
|---|---:|---:|---:|---:|---:|
| Plaza Grande | 778.750 | 531.900 | 70,9 ms | 50,8 ms | 54,1 ms |
| La Carolina | 902.158 | 534.120 | 67,7 ms | 58,1 ms | 62,8 ms |
| La Ronda | 910.235 | 631.978 | 75,3 ms | 68,2 ms | 78,1 ms |

En La Ronda queda margen para reducir el coste de renovar las sombras. En el grafo de la ciudad persisten tres tramos con un carril estrecho y 24 puntos de muestreo en contacto con muros. La revisión de calles no encontró tramos completamente bloqueados.

## Fases 1 a 5 y actualizaciones anteriores

## Actualización gráfica posterior a la fase 5

Se generaron atlas de color y normales 2K y un mapa de materiales para cada uno de los tres vecinos. Los modelos originales y sus animaciones se conservan. En el nivel cercano de Andrés se retraen tres vértices de piel 8 mm al cargar la geometría, sólo si las coordenadas coinciden con la malla conocida, para que el hombro no atraviese la chaqueta. Los diez peatones base mantienen el atlas compartido.

La actualización incluye acabados para edificios, hitos, quioscos y La Ronda, nubes coordinadas con el sol, precipitación independiente de la humedad residual, brillos de faroles y corrección de color. Alta y Ultra añaden dispersión volumétrica del sol y reflejos en pantalla. El cristal utiliza una aproximación del entorno. En los bordes de la imagen se desvanece la contribución de las superficies que salen de cuadro.

`node pruebas/graficos.mjs` comprueba la resolución de los atlas, la presencia del canal alfa, la profundidad HDR y 960 estados de clima entre los cuatro perfiles. Las pruebas visuales en Chromium se ejecutan sobre `dist` con `npm run graficos`. El tiempo por cuadro de la serie incluye una lectura sincronizada de la GPU en escenas estáticas. No equivale al rendimiento durante una partida.

La compilación local pasó las 16 comprobaciones de `npm test`. En Chromium con Intel UHD 620 se verificaron diez escenas en Alta y el cambio entre los cuatro perfiles. En Media se probó la selección de los tres vecinos, el recorrido diurno y nocturno por La Ronda, la recarga de partida, las compras y los trabajos.

La comparación interactiva está en `output/playwright/Comparar-Quito.html`. Incluye ocho pares de capturas a 960 × 600 y se abre sin servidor. Para actualizarla, conserva las capturas `luz-antes-alta-*.png`, ejecuta `npm run build`, `npm run graficos` y luego `python pruebas/comparar.py`. Para reconstruir la referencia, usa `python pruebas/arranque.py --graficos antes --calidad alta --carpeta RUTA` con la ruta a la compilación anterior de la fase 5.

## Fase 4 · Misiones y economía

Hay ocho actividades seleccionables. Una noche en La Ronda abre dos turnos con vehículo incluido. El turno de taxi liquida cada carrera al bajar el pasajero. La moto cobra al completar las dos entregas. El corredor se puede hacer sin reloj. Los otros cuatro desafíos aprovechan el grafo de vehículos y la policía existentes. Las compras y reparaciones requieren una acción explícita.

Las partidas de la clave `quito.partida.v1` admiten datos opcionales de actividad, tiempo, objetivos, salud, daños, desplazamiento a pie y sellos. Las ranuras y los archivos transportan estos datos. Los encargos se reconstruyen desde el catálogo local.

## Fase 5 · Centro Histórico y barrios

La Ronda tiene dos puestos. Santo Domingo, Plaza Grande y San Francisco tienen quioscos con espacio interior abierto, vendedores y comercio. El recorrido los enlaza con La Compañía. Hay tres quioscos adicionales en El Ejido, La Mariscal y La Carolina. Los ocho forman el pasaporte urbano. Se reutilizan las calles, plazas y monumentos existentes. Estos locales son ficticios y se construyen en tiempo de ejecución. No se amplió el límite geográfico del mapa.

`pruebas/actividades.mjs` comprueba el acceso con las colisiones reales, la conexión vial, los requisitos, el saldo, las recompensas y el guardado. En Chromium, `npm run actividades` abre la misión desde el menú, llega a Luz a pie, recarga la partida y usa la entrada de movimiento para ir a Santo Domingo y regresar a El Horno. El saldo de la prueba pasa de $120 a $240. En los seis quioscos comprueba la entrada caminando y la compra en el mostrador. Para el turno de taxi, el reparto y el corredor desplaza al jugador entre las paradas y comprueba las acciones y pagos. Queda pendiente recorrer los trayectos completos de conducción con tráfico normal.

## Fases 1 a 3 · Base del proyecto

El juego compilado está en `dist/`. Ábrelo con `Jugar.bat`. Para modificar el código usa `npm run dev`. La rama local de trabajo es `texturas-pbr`.

## Ciudad y modelos actuales

La Ronda ocupa dos cuadras de 208 m y 116 m, separadas por la calle Guayaquil. El índice en formato 2 tiene seis tramos con 7, 9, 4, 4, 8 y 7 casas, respectivamente. Las 41 huellas de colisión son las 39 casas y los dos apoyos del arco. La calle incluye 37 faroles, 13 capas de textura y 1.001 copias de piezas arquitectónicas. La integración conserva las mallas lejanas mientras se cargan los detalles. El arco es una aproximación de menor fondo para respetar el cruce a nivel del juego.

Los tres vecinos se pueden elegir en el menú o encontrar caminando. Comparten patrón de sastrería. Cada uno tiene sus propias proporciones, texturas, simulación de ropa y esqueleto. La animación del juego usa los huesos directamente para adaptar el paso, los gestos y la postura a la simulación. El GLB incluye además un ciclo de marcha para otros visores.

| Modelo | Cerca | Medio | Lejos |
|---|---:|---:|---:|
| Jorge · p01 | 15.020 | 3.940 | 957 |
| Andrés · p02 | 15.006 | 3.939 | 955 |
| Manuel · p03 | 15.027 | 3.938 | 956 |

## Pruebas y compilación

```powershell
npm test
npm run build
python -m pip install playwright
python -m playwright install chromium
npm run arranque
npm run recorrido
npm run actividades
```

Las dos instalaciones de Playwright se necesitan solo la primera vez para las pruebas de navegador. Se abre un perfil temporal con radio apagada. Las capturas quedan en `output/playwright/`. Los tiempos son medias de ocho cuadros de la escena fija con tres personajes en primer plano, a media distancia y de lejos. La escala de renderizado puede variar. No son los FPS de una partida completa.

La prueba de calles de la ciudad genérica conserva 24 puntos de carril que tocan un muro, tres tramos estrechos, 23 segmentos de pendiente superior al 38 % y 124 muestras con diferencia de altura. El eje de La Ronda se verifica aparte en `pruebas/ronda.mjs`, con las casas y ambos apoyos del arco.

## Regeneración actual

Se necesita Blender 5.0, Python con `requirements.txt` y las herramientas indicadas abajo. Los recursos de juego están incluidos. Estos comandos se usan solo al cambiar los modelos.

```powershell
python pipeline/4e_ronda.py
python pipeline/6_suelo.py t -8,9 -8,10 -7,9 -7,10
python pipeline/6b_marco.py t -8,9 -8,10 -7,9 -7,10
python pipeline/7_edificios.py t -8,9 -8,10 -7,9 -7,10
python pipeline/1d_actualizar_tapas.py t -8,9 -8,10 -7,9 -7,10
python pipeline/10_lejana.py
python pipeline/9c_ronda.py b
python blender/scripts/ronda_piezas.py
npm run ronda:exportar -- --rapido
npm run ronda:empaquetar
npm run ronda:verificar
npm run personas
npm run build
```

Si cambian los límites de la calle, usa las teselas que imprime `4e_ronda.py`. Para rehacer un solo tramo usa `npm run ronda:exportar -- 5 --rapido`. Sin la opción rápida, Cycles usa más muestras. El empaquetador necesita las seis exportaciones completas en `blender/out/ronda/`. Para rehacer solo un vecino usa `npm run personas -- p01`. El paso final `personas_hornea.py` crea los atlas, los tres niveles, el archivo editable en `blender/out/persona_p01.blend` y el GLB en `public/assets/modelos/peatones/`.

Los datos de trabajo quedan en `blender/trabajo/`. Los directorios locales `People_Models/` y `GTA_Quitoff_solo_cambios/` quedan excluidos de Git. No se incorporan referencias privadas en los modelos.

---

# Archivo histórico del piloto · 28 de diciembre de 2026

Las notas siguientes documentan las medidas, fotos y decisiones originales. Los estados pendientes y comandos del piloto quedaron sustituidos por los de arriba.

Notas para retomar el trabajo en otra sesión. Lo que ya está terminado del juego se describe en `README.md` y `LEEME.md`.

## Orden acordado

1. Calle La Ronda (tramo piloto de 60 m, piezas repetidas, empedrado, resto de la calle).
2. Personas realistas, **al final** (decisión del 28 de diciembre de 2026). La primera quedó a medio hacer; ver abajo.

## Personas: aparcadas

Primera persona, `p01`: vecino de unos 50 años, 1,64 m en reposo, chaqueta, camisa a cuadros y mezclilla.

| Paso | Script | Estado |
|---|---|---|
| Ficha de cada persona | `blender/scripts/personas_fichas.py` | hecho para `p01` |
| 1. Cuerpo, rasgos, esqueleto y movimiento | `python blender/bl.py blender/scripts/personas_cuerpo.py p01` | hecho |
| 2. Ropa simulada como tela | `python blender/scripts/personas_tela.py p01 8` | hecho (unos 50 s) |
| 3. Malla detallada y ligera | `python blender/bl.py blender/scripts/personas_malla.py p01` | hecho: 15.018 triángulos |
| 4. Texturas de origen | `python blender/scripts/personas_piel.py p01` | hecho, con retoques pendientes |
| 5. Renders de control | `python blender/bl.py blender/scripts/personas_ver.py p01 alta 32 c cara` | hecho |
| 6. Mapa UV único, horneado y niveles lejanos (4.000 y 1.000) | por escribir: `personas_hornea.py` | pendiente |
| 7. Exportar GLB con esqueleto y poses | — | pendiente |
| 8. Esqueleto y animación en el juego | — | pendiente; es la parte con más riesgo |

Defectos vistos en el último render de `p01`:

- Los ojos salen negros: el recurso trae la córnea como pieza aparte y opaca. Hay que quitarla también en la versión detallada (en la ligera ya se quita).
- El pelo parece un casco: falta deshacer el borde y las canas salen en manchas grandes.
- Los surcos de la nariz a la boca son demasiado rectos.
- Las comisuras de la boca dejan ver un hilo blanco.

Decisiones:

- `People_Models/` es solo referencia de calidad. Su licencia (Renderpeople) impide dejar esos datos, ni modificados, donde se puedan descargar, y este repositorio es público: no se usan ni se suben.
- Base anatómica: MPFB 2.0.18 (GPL, solo la herramienta) y los recursos básicos de MakeHuman (CC0). Están fuera del proyecto, en la carpeta `Tools` hermana de la que contiene el proyecto, o en la que diga la variable `QUITO_TOOLS`.
- `blender/bl.py` lanza Blender con un perfil aparte (`Tools/blender-perfil`), para no tocar la configuración de cada uno.
- La tela se simula con un programa propio (Numba): el de Blender no terminaba una prenda en 9 minutos en este equipo.
- Los intermedios van en `blender/trabajo/`, que git ignora.

## La Ronda

Tramo piloto: de la calle Guayaquil hacia la Venezuela, unos 50 m, ocho casas. `s` = metros desde la av. Maldonado por el eje de la calle (Guayaquil 218, Venezuela 341, García Moreno 451).

### De dónde salen las medidas

- **Exacto (±0,3 m):** línea de las fachadas y largo de cada acera, de OpenStreetMap.
- **Medido en fotos (±8 %):** huecos, alturas y balcones. `blender/trabajo/ronda/endereza.py` busca los puntos de fuga de una foto, ajusta giro y distorsión con la focal de esa cámara (28,3 mm la de 2013; 26,7 mm la de 2015) y saca la fachada de frente. La escala de cada una se cruzó con cuatro cosas: altura de la cámara (1,5–1,6 m), un policía que aparece en dos fotos, las placas de número (en Quito el número son los metros desde la esquina) y el largo de la manzana.
- Los límites entre casas de OpenStreetMap no coinciden con las fachadas de las fotos; se conservan los totales y se reparten con lo medido.
- **Estimado:** lo que ninguna foto enseña (fachada de la esquina amarilla hacia La Ronda, traseras, cubiertas, fachada de la casa azul a la calle Guayaquil salvo su primer tramo).

| Casa | Lado | s | Ancho | Alto de pared | Fotos (Wikimedia Commons, solo consulta) |
|---|---|---|---|---|---|
| Azul, esquina con chaflán | norte | 224,5–244,2 | 19,7 m | 11,4 m | 82, 90, 128, 131 |
| Rosada | norte | 244,2–253,6 | 9,4 m | 11,7 m | 90, 118, 128, 131 |
| Blanca con rojo | norte | 253,6–263,5 | 9,9 m | 9,9 m | 105, 118, 119, 120 |
| Crema con zócalo gris | norte | 263,5–275,5 | 12,0 m | 7,0 m | 57, 60, 105, 116, 117 |
| Amarilla, esquina baja | sur | 223,6–231,0 | 7,4 m | 3,4 m | 81, 82, 91 |
| Ocre con pretil | sur | 231,0–242,0 | 11,0 m | 5,1 m + pretil | 91, 97, 129 |
| Naranja | sur | 242,0–254,4 | 12,4 m | 7,8 m | 97, 129, 130 |
| Crema, sobresale 1 m | sur | 254,4–269,5 | 15,1 m | 7,6 m | 85, 101–103, 113–115, 132 |

### Decisiones

- La calle es llana de lado a lado; el relieve de 8 m la dejaba con 0,7 m de desnivel entre aceras. La calle lleva su propio perfil.
- Colores de las fotos de 2013.
- Rótulos de negocios: genéricos; las placas de número son las reales.

### Cómo se rehace

| Paso | Orden | Qué deja |
|---|---|---|
| Trazado, lotes y perfil | `python pipeline/4e_ronda.py` | `datos/ronda.json`; quita de `prep.pkl` las casas genéricas (copia de las originales en `datos/ronda_osm.pkl`) |
| Suelo y casas genéricas | `6_suelo.py t -8,9 -7,9`, `6b_marco.py t …`, `7_edificios.py t …`, `10_lejana.py`, `1d_actualizar_tapas.py` | teselas; `1d` reescribe todas las `m_`: devolver con git las que no cambian de contenido |
| Texturas | `python pipeline/9c_ronda.py b` | `public/assets/tex/r00…r11.bin` |
| Piezas (Sculta) | `python blender/scripts/ronda_piezas.py` | `blender/out/ronda/piezas/*.glb`, dos niveles de detalle; avisa si alguna no cierra |
| Muestrario | `python blender/bl.py blender/scripts/ronda_muestra.py` | `blender/out/ronda_piezas.blend` y láminas |
| Casas en Blender | `python blender/bl.py blender/scripts/ronda_construye.py --alzados --guarda` | `blender/out/ronda_piloto.blend` editable y alzados |
| Horneado y exportación | `python blender/bl.py blender/scripts/ronda_exporta.py [--rapido]` (unos 4 min) | mapa de sombra y de luz de faroles, mallas |
| Empaquetado | `python pipeline/11b_ronda.py` (7 s) | `public/assets/ronda/` |

En el juego: `src/mundo/ronda.js`. Vistas y calibración: `pruebas/escena.js` (`vista`, `vistas`, `captura`, `colorPared`, `calibra`); `blender/trabajo/ronda/recibe.py` guarda las capturas.

### Aprendido

- `BatchedMesh` de three.js en Windows (ANGLE) hace una llamada por copia: costaba unos 6 ms. Con `InstancedMesh` por tipo, unos 4 en la gráfica Intel.
- En GLSL, una lectura de textura con derivadas implícitas dentro de un `if` obliga a calcular los dos lados: usar `textureGrad` o `textureLod`.
- La sombra por vértice se toma algo hacia dentro de cada cara; en la esquina exacta siempre hay algo pegado y la cara entera salía gris.
- Sculta comparte mallas iguales con escala y traslación en el GLB: copiar la malla antes de aplicarle la matriz.
- El juego oscurece y satura; los colores de las paredes se calibraron para que, nublado y a mediodía, se vean como en su foto.

### Resto de la calle: qué casa es cada una

Número de placa: en la cuadra de abajo, metros desde la Maldonado (= `s`); en la de arriba, metros desde la Guayaquil (`s` ≈ 224 + número). Fotos 124–163: paseo en blanco y negro de 2015; las de color, 2013.

| s | Lado | OSM | Casa y fotos |
|---|---|---|---|
| 5–19 | sur | 1051428168 | esquina «La Caverna», dos pisos, tres balcones (161, 162) |
| 19–25, 25–39 | sur | 769766198, 769766197 | dos pisos, balcones con ménsulas (160, 162) |
| 39–54 | sur | 769766196 | almohadillado, zócalo de piedra laja, «Empanadas de morocho» (158) |
| 54–67 | sur | 769766195 | «La Torera», «La Barra del Fraile», portada de piedra (155, 156) |
| 67–79 | sur | 769766194 | Hostal Los Shyris, dos balcones y portones (153, 154) |
| 79–106 | sur | 769766193 | baja, puertas de madera con dintel (151, 153) |
| 113–132 | sur | 769766191 | un piso, zócalo de piedra laja, «Cuchara de Palo» (147, 150) |
| 132–142 | sur | 769766190 | «La Leyenda» Oe1-131, zócalo de laja (146) |
| 142–157 | sur | 769766189 | almohadillada con molduras blancas (144) |
| 170–188 | sur | 769766185 | un piso, puerta y alero (139, 172) |
| 188–208 | sur | 769766184 | «La Rondalla», esquina, salmón con frontones (111, 137, 138, 165) |
| 17–52 | norte | 769506267 | tres pisos lisos, cinco puertas con tejadillo (159) |
| 52–66 | norte | 769506268 | (76: morada con pasamanos negro, por confirmar) |
| 66–77 | norte | 769506269 | curva, almohadillada crema (68, 152, 157) |
| 77–92 | norte | 769506270 | blanca con molduras verde menta, Oe1-84 (68, 152, 157) |
| 92–98, 98–109 | norte | 769506271, 769506272 | (148, 149, por confirmar) |
| 109–130 | norte | 769506273 | muro liso con balaustrada arriba (148, 149) |
| 130–150 | norte | 769506274 | «Los Geranios» y «Casa 762», muro irregular (143, 145) |
| 150–180 | norte | 769506276 | La Casona de la Ronda, tres pisos (66, 140–143, 171, 173–175, 178) |
| 180–214 | norte | 769506277 | casa del reloj, esquina (83, 112, 126, 136) |
| 275–283–295 | norte | 769511810 (resto), 769511809 | menta, «Pondo de Barro», Oe3-50 a 56 (40, 56, 106–108, 121) |
| 295–307 | norte | 769511808 | rosada «Casa del Pozo», Oe3-64, puertas celestes (24, 43–45, 87, 121) |
| 307–334 | norte | 769506247 | por confirmar (25, 30, 42) |
| 270–283 | sur | 769726950 | blanca con zócalo rojo, puerta con dintel (26) |
| 283–299 | sur | 769726949, 769726948 | por confirmar (41, «Misioneras») |
| 299–314 | sur | 769726947 | rosada, portada de piedra Oe3-89 (46–48, 92) |
| 314–337 | sur | 769726946 | beige con balaustres Oe3-99 y verde «Callejón Colonial» (49, 51, 53) |
| 341 | — | — | arco de piedra de la calle Venezuela (23, 27, 28, 32, 34, 180) |
