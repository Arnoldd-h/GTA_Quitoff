# Quito: mundo abierto

Recorrido libre en auto, en helicóptero o a pie por Quito a escala real, del Panecillo a La Carolina: unos 7 km de sur a norte y 6 km de este a oeste. Funciona en el navegador y no necesita internet, salvo para las radios en vivo.

Puedes explorar libremente o elegir una de las ocho misiones en **Actividades**.

## Abrir el juego

Haz doble clic en `Jugar.bat`. Necesita [Node.js](https://nodejs.org). Se abre una ventana negra y, enseguida, el navegador. Deja la ventana negra abierta mientras juegas; para terminar, ciérrala.

También puedes escribir `node jugar.mjs` en esta carpeta. El juego queda en `http://localhost:5190/`. Si ese puerto está ocupado, usa el siguiente libre y lo muestra en la ventana.

Si va a tirones: Esc, Opciones, y baja la calidad gráfica, la distancia de dibujado o el tráfico. *Mostrar cuadros por segundo* te dice si mejora. La calidad Media permite ver las texturas y los brillos de los faroles con menor carga gráfica. Alta y Ultra usan texturas 2K para Jorge, Andrés y Manuel, luz volumétrica y reflejos de la escena en calles mojadas. Ultra prolonga las sombras y mejora la precisión de los reflejos. Las dos son más exigentes. La calidad Baja quita, además, el grano y el brillo fino de las superficies. Las texturas de cada nivel de calidad se cargan al volver a abrir el juego. En un portátil con dos tarjetas gráficas, pide a Windows que el navegador use la dedicada (Configuración, Pantalla, Gráficos).

## Ver las casas y los edificios

Elige **Media**, **Alta** o **Ultra** en **Esc → Opciones**. Reabre el juego para cargar las texturas de ese nivel. En la calle Chile, mira de lado los balcones y los soportes de piedra. En La Ronda, acércate a las vitrinas de cerámica. En los edificios modernos, prueba a caminar junto a una ventana iluminada al anochecer para ver cómo cambia la perspectiva.

Las habitaciones visibles desde la calle son decorativas. Puedes entrar en los tres locales de La Ronda marcados en el mapa. Si eliges **Baja**, las fachadas conservan el dibujo de balcones y ventanas y se omiten las piezas adicionales de las azoteas.

## Probar el clima y las luces

En **Esc → Opciones** elige la calidad y vuelve a abrir el juego para cargar las texturas correspondientes. Activa las sombras para que los tejados recorten los haces de luz. Pulsa **C** para alternar entre sol, atardecer, niebla, tormenta, noche y ciclo automático. Durante la tormenta espera unos segundos a que se moje la calle. Al pasar a la noche podrás ver el reflejo de los faroles mientras el piso se seca.

## La Ronda y los vecinos

En el menú **Personaje** puedes elegir a Jorge, Andrés o Manuel. Gira el modelo con el ratón y prueba **Caminar** o **Correr**. La elección se guarda en este navegador. Pulsa **F** con el vehículo detenido para salir y caminar. Estos tres vecinos tienen ropa propia. Para cambiar colores o usar la opción de mochila y bufanda, elige uno de los modelos anteriores.

Busca la calle Morales (La Ronda) en el Centro Histórico. Desde Guayaquil puedes caminar hacia el arco de Venezuela o bajar hasta la avenida Maldonado. Hay dos cuadras modeladas y un cruce con tráfico. Los faroles se encienden al anochecer.

## Entrar a los locales de La Ronda

Abre **Actividades → Interiores** en el inicio o en pausa. **Visitar** te deja en la acera. También puedes llegar caminando. El mapa distingue las puertas con un arco blanco en fondo terracota. Acércate al letrero y pulsa **E**.

Dentro, camina con **W A S D**, mira con el ratón y usa **E** cuando aparezca la indicación. El mando usa el botón **X**. Para volver a la calle, da la vuelta y pulsa **E** junto a la entrada o usa **Esc** desde cualquier punto de la sala.

| Lugar | Qué puedes hacer |
|---|---|
| Café del Zaguán | Acércate a la barra y pide un café pasado por $4. Recuperas hasta 25 puntos de salud. |
| Taller de Barro | Moldea la vasija en el torno, aplica el esmalte y pulsa otra vez para cambiar de color. |
| Galería del Arco | Acércate al cordón del fondo y alterna entre tres paisajes andinos. |

Los locales son interpretaciones originales. Cada visita pausa la simulación exterior. La partida conserva el saldo y la posición en la calle. El esmalte y la obra elegida duran la sesión. El café es independiente del pasaporte de ocho sellos. Durante un encargo con reloj o una persecución, primero termina el encargo o despista a la policía. El viaje directo está disponible fuera de las misiones.

## Empezar una actividad

Abre **Actividades** desde el inicio o con **Esc** durante la partida. **Empezar** te lleva a la salida. Busca el indicador amarillo, sigue la ruta y pulsa **E** cuando aparezca la acción. Con **F** subes al vehículo o bajas de él. El panel también permite continuar o cancelar una actividad.

- **Una noche en La Ronda** comienza a pie junto a La Canela. Habla con Luz, recoge el chocolate en Cacao de Oro, en Santo Domingo, y vuelve por Guayaquil. Cruza hacia el arco y entrégalo en El Horno. Recibes $120 y desbloqueas dos trabajos. Puedes caminar o conducir entre paradas. Los mostradores se atienden a pie.
- **Turno de taxi** incluye el taxi. Detente en el punto amarillo y pulsa **E** para recoger o dejar a cada pasajero. Hay tres carreras con tiempo independiente. Cada una paga $45 al llegar. Si se acaba el tiempo conservas lo cobrado.
- **Reparto en moto** incluye la moto. Recoge dos paquetes en El Ejido y entrégalos en La Mariscal y La Carolina antes del cierre. El turno paga $180.
- **Corredor patrimonial** recorre Santo Domingo, Plaza Grande, La Compañía y San Francisco. Visita los mostradores que indique la guía. No hace falta comprar. Completarlo paga $300.
- También puedes subir una encomienda al Panecillo, correr una contrarreloj en La Carolina, cruzar del Centro al norte o escapar de una persecución en la Occidental.

## Pasaporte y dinero

En **Actividades → Pasaporte** elige **Ir al local** cuando no tengas una misión en curso. Hay dos puestos en La Ronda y seis quioscos abiertos en Santo Domingo, Plaza Grande, San Francisco, El Ejido, La Mariscal y La Carolina. Acércate al mostrador para ver el precio y pulsa **E** para comprar. Las compras recuperan hasta 25 puntos de salud. La primera compra en cada lugar suma un sello y los ocho juntos dan $150 una sola vez.

Una partida nueva empieza con $120. El taller cobra $60, el hospital hasta $80 y un arresto puede descontar una multa. Los trabajos incluyen sus vehículos, que quedan en **Garaje**. Si te quedas sin dinero puedes volver a realizar las misiones.

Al completar un objetivo o hacer una compra se guardan el saldo, el paso actual, el tiempo restante y los sellos. También se guardan al pausar. **Partidas** permite conservar tres ranuras y exportar una copia. Las partidas anteriores conservan su dinero y empiezan con el pasaporte vacío.

## Controles

| Acción | Teclado | Mando |
|---|---|---|
| Conducir o caminar | W A S D o flechas | Palanca izquierda; RT acelera, LT frena |
| Mirar alrededor | Ratón | Palanca derecha |
| Acercar o alejar la cámara | Rueda | |
| Mirar atrás | X o botón central | Pulsar la palanca derecha |
| Freno de mano (a pie, saltar) | Espacio | A o RB |
| Subir o bajar del vehículo | F | Y |
| Correr a pie | Mayús | Pulsar la palanca izquierda |
| Caminar despacio (sí o no) | Bloq Mayús | Palanca a medias |
| Agacharse | Z | B |
| Mirar sobre el hombro, a pie | Botón derecho | LT |
| Cambiar de hombro, a pie | Q | |
| Entrar o salir, interactuar, entregar, comprar, reparar o tomar el trole | E | X |
| Modo foto | P | |
| Cambiar de cámara | V | Vista (Back) |
| Cambiar el clima | C | |
| Pedir un helicóptero | G | |
| Helicóptero: subir / bajar | Espacio o E / Mayús o Q | A / B |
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

- **Volar en helicóptero**: pulsa G y aparece uno contigo dentro. También hay tres estacionados: en La Carolina, El Panecillo y el Itchimbía. Al soltar los mandos se queda quieto en el aire. Puede posarse en las azoteas, pero para bajarte tienes que aterrizar en el suelo.
- **Cambiar de cámara** (V): cercana, media, lejana, primera persona, cinemática y, en vehículo, cenital.
- **Cambiar el clima** (C): soleado, atardecer, niebla, tormenta y noche; una vez más y vuelve a cambiar solo, con la pauta histórica. Bajo la hora se ven la temperatura, la densidad del aire, la presión y la altura.
- **Tomar el trolebús**: sube a pie a un andén y pulsa E cuando se detenga una unidad. Recorre la línea de La Y a Recoleta y para en todas las estaciones. Con V cambias de vista y con E pides bajar en la próxima parada. Si esperas en el andén, el juego dice cuánto falta para el siguiente.
- **Modo foto** (P): el juego se detiene y la cámara queda libre. Eliges hora, clima, zoom, inclinación y filtro. Las fotos van al *Álbum*, que guarda hasta 60; de ahí se descargan o se borran. Al fotografiar uno de los 18 lugares destacados, sin nada que lo tape, se desbloquea su ficha.
- **Paseos**: cuatro rutas sin límite de tiempo por el Centro, los miradores, los parques y el norte. En cada parada sale una ficha del lugar. Si pones otro destino en el mapa, el paseo espera y retoma su guía cuando lo quitas.
- **Personaje**: trece para elegir, seis de ellos con ropa de color a tu gusto. *Cuerpo 3D articulado* lo cambia, al caminar, por uno con mochila y una bufanda que mueve el viento.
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
- Los conductores reducen la velocidad al girar, guardan más distancia con lluvia y frenan ante peatones que se disponen a cruzar. Los vehículos pesados necesitan más espacio. En los semáforos, los conductores calculan si pueden detenerse a tiempo cuando se enciende el ámbar.
- Las ráfagas mueven copas, arbustos y pasto. Prueba el cambio de tiempo con **C** en La Carolina o El Ejido. La lluvia modifica el movimiento y las sombras de las copas acompañan a las ramas.
- 27 andenes del trolebús, en 18 paradas de La Y a Recoleta, con su nombre y con luz por la noche. Los trolebuses paran en 26 de ellos y se puede subir como pasajero.
- Pasto y matorral en 3D hasta 1 km, y el cañón del Machángara con sus peñas. La vegetación sale de una imagen de satélite.
- El Cotopaxi en el horizonte, al sur, en los días claros.
- Árboles que caen si los golpeas con fuerza suficiente: cuanto más pesado y rápido el vehículo, menos te frena.
- Día y noche y diez emisoras reales de Ecuador, en vivo por internet. Sin conexión, o si una no responde, suena música que genera el juego. La hora se cambia en Opciones.
- Clima con la pauta histórica de Quito: mañanas claras, aguaceros por la tarde, meses secos de junio a agosto, rachas de días lluviosos o secos y temporadas mejores o peores que lo normal. Hay llovizna, tormentas con truenos, algo de granizo y niebla al amanecer. El tablero muestra el tiempo y la temperatura, y a las 6:00 sale el pronóstico del día. En Opciones se puede fijar un clima o elegir otro mes.
- En los talleres del círculo verde, detente con un vehículo dañado y pulsa **E** para repararlo por $60.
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
- El Cotopaxi: su forma y su tamaño en el horizonte son aproximados.
- El cañón del Machángara: los datos de elevación lo suavizan, y se profundizó hasta unos 50 m de caída. Las calles se aplanaron a lo ancho.
- Dónde hay pasto, matorral o bosque: clasificado por color en la imagen de satélite, de unos 5 m por píxel.
- La pendiente de algunas calles de ladera: los datos de elevación les daban cuestas imposibles, de más del 36 %, y se rebajaron a cerca del 29 %.
- La altura de los edificios que no la tienen registrada.
- Las fachadas y los colores.
- La división en casas de las manzanas que solo tienen un contorno.
- El ancho de algunas calles, las rampas de los pasos a desnivel y los detalles de los 18 lugares.
- El diseño de las paradas del trolebús y su punto exacto: cada andén está en el hueco libre más cercano al que marca el mapa. Faltan dos por falta de sitio: Cumandá, sobre un viaducto, y el andén oeste de Recoleta, con una vereda de 1 m.

Inventado: rótulos de negocios, personajes, conversaciones, las frases de los locutores y la música de respaldo.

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
| `pruebas/` | Comprobaciones de física, manejo, vuelo, personaje, clima, trolebús, partidas, vida en las plazas, calles y alturas |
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
python pipeline/8_objetos.py
python pipeline/8b_parques.py
python pipeline/4d_rasantes.py
python pipeline/1b_banquear_vias.py
python pipeline/1c_actualizar_y.py
python pipeline/4d_rasantes.py
python pipeline/4e_ronda.py
python pipeline/5_marcas.py
python pipeline/5b_canchas.py
python pipeline/6_suelo.py 0 1
python pipeline/6b_marco.py 0 1
python pipeline/7_edificios.py 0 1
python pipeline/1d_actualizar_tapas.py
python pipeline/trole.py
python pipeline/9_texturas.py
python pipeline/9b_superficie.py
python pipeline/bajar_satelite.py
python pipeline/8c_satelite_veg.py
python pipeline/10_lejana.py
python pipeline/10_comprimir.py
python pipeline/11_hitos.py
npm run build
```

- `4b_huellas.py` añade huellas reales de edificios donde OpenStreetMap no las tiene.
- `4c_retoques.py` corrige a mano lo que no cuadraba con las fotos: quita casas que no existen, baja las casetas de los parques y marca las plazas de piedra. Al terminar dice qué zonas hay que rehacer.
- `8b_parques.py` pone los árboles, setos, faroles y bancas de La Carolina, la Plaza Grande y otros sitios comparados con fotos. Se puede repetir: antes de empezar quita lo que él mismo había puesto.
- `4d_rasantes.py` rebaja las calles de ladera que salían con pendientes imposibles. Suaviza el relieve solo debajo de ellas y mueve a la misma altura las marcas, los objetos y el tráfico; en planta no cambia nada. Se puede repetir. Al terminar escribe en `datos/teselas_rasantes.txt` las zonas que hay que rehacer con `6_suelo.py t`, `6b_marco.py t` y `7_edificios.py t`, y después `10_lejana.py`. `quito_ciudad.blend` no lleva este cambio hasta que se rehace.
- `1b_banquear_vias.py` aplana las calles a lo ancho y talla el cañón del Machángara y las quebradas. No mueve los lugares modelados, las paradas del trolebús ni la base de los edificios. Guarda el relieve de partida en `datos/terreno_orig.npz` y siempre empieza desde ahí. `1c_actualizar_y.py` lleva los objetos y el tráfico a la altura nueva, y el segundo `4d_rasantes.py` suaviza los cruces que quedaron empinados.
- `8c_satelite_veg.py` clasifica la imagen de satélite (`datos/sat/`), escribe `bioma_sat.png`, da color a las laderas lejanas y añade árboles, arbustos y agaves. Se puede repetir: antes quita los que él mismo había puesto.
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
| Rugosidad, oclusión y grano de cerca | Se calculan de las texturas de suelo y fachadas | `python pipeline/9b_superficie.py` (alrededor de un minuto; con `m`, solo el grano) |
| Fachadas y tejados (26, numerados del 00 al 25) | `datos/fachadas2k/` | `python blender/bl.py blender/scripts/fachadas_capas.py 05`, `python blender/scripts/fachadas_post.py 05` y `python pipeline/10_comprimir.py f 05` |
| Personas: tela, piel y pelo | Los pinta el propio script | `python blender/scripts/peatones_texturas.py` |
| Lugares modelados: piedra, teja, madera | `datos/hitos1k/` | `python blender/scripts/hitos_texturas.py 1024` y luego `python pipeline/11_hitos.py t` |

- Con números solo se rehacen esas capas; sin números, todas.
- Después de exportar un lugar desde Blender hay que pasar `python pipeline/11_hitos.py g`.
- El aspecto de película (color, bruma dorada, resplandor y desenfoque de velocidad) está en `src/mundo/cine.js` y `src/mundo/bordes.js`; los colores de cada hora, en la tabla `K` de `src/mundo/cielo.js`; las posturas de la gente, en `src/mundo/figura.js`.
- El brillo, la suciedad y los reflejos de autos, mobiliario y lugares se calculan en `src/mundo/acabado.js`; el desgaste de calles y paredes, en `src/mundo/ciudad.js`.
- Al terminar, `npm run build`.
- Si la tarjeta gráfica no admite las texturas comprimidas, el juego usa las de reserva (`public/assets/fachadas/`, `suelo/` y `hitos/`), que ocupan más memoria.

## Licencias

- Jorge, Andrés y Manuel se generaron con MPFB y recursos básicos de MakeHuman (CC0). Las referencias privadas de Renderpeople quedan fuera del juego y del repositorio.

- Calles, edificios y barrios: © colaboradores de OpenStreetMap, licencia ODbL.
- Edificios añadidos: Microsoft Global ML Building Footprints, licencia ODbL.
- Relieve: AWS Terrain Tiles / SRTM.
- Clima: Organización Meteorológica Mundial e INAMHI (normales); ERA5, Copernicus Climate Change Service, por Open-Meteo, CC BY 4.0.
- Texturas: ambientCG, CC0.
- Motor gráfico: Three.js, licencia MIT.

Si publicas el juego, mantén estos créditos.
