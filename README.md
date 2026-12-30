<p>
  <a href="https://arnoldd-h.github.io/GTA_Quitoff/">
    <picture>
      <source media="(max-width: 600px)" srcset="docs/readme/portada-telefono.webp">
      <img src="docs/readme/portada.webp" width="824" alt="Quito, a escala real, en tu navegador. Una vista de la Basílica en siete franjas: el relieve, las calles, las casas, los monumentos, las fachadas, la vida y la noche.">
    </picture>
  </a>
</p>

# GTA_Quitoff

Quito a escala real en el navegador, para recorrerlo en auto o a pie: del Panecillo a La Carolina, con unos 630 km de calles y 77.000 edificios. Es un mundo abierto para explorar: se puede tomar el trolebús, fotografiar lugares, seguir paseos guiados, juntar vehículos, sentarse en una plaza y conversar con la gente. El menú **Actividades** ofrece ocho misiones y un pasaporte de comercios. Empieza por **Una noche en La Ronda** para desbloquear el taxi y la moto de reparto.

La geometría sale de datos abiertos procesados con Python, los modelos y las fachadas se generan con scripts de Blender, y el juego está escrito en JavaScript con Three.js y GLSL. No usa motor de videojuego: la física, el tráfico, el sonido y la interfaz están programados en este repositorio.

<a href="https://arnoldd-h.github.io/GTA_Quitoff/"><img src="docs/readme/boton-como-se-hizo.png" height="46" alt="Ver cómo se hizo"></a>&nbsp; <a href="#jugar"><img src="docs/readme/boton-jugar.png" height="46" alt="Jugar"></a>&nbsp; <a href="LEEME.md"><img src="docs/readme/boton-guia.png" height="46" alt="Guía completa"></a>

<p>
  <picture>
    <source media="(max-width: 600px), (prefers-reduced-motion: reduce)" srcset="docs/readme/jugando-quieto.webp">
    <img src="docs/readme/jugando.webp" width="824" alt="El juego en marcha: un auto rojo baja por la calle García Moreno detrás de un taxi y entra en la Plaza Grande, con el Palacio de Carondelet a la derecha y la Catedral al fondo.">
  </picture>
</p>

## Actividades y comercios

**Actividades → Interiores → Visitar** te deja a pie ante una de tres puertas de La Ronda. Pulsa **E** para entrar al Café del Zaguán, el Taller de Barro o la Galería del Arco. Cada [interior](src/mundo/interiores.js) se construye en la primera visita. La [lógica de visita](src/juego/interiores.js) conserva la posición exterior, las colisiones del mobiliario y las interacciones propias de cada sala.

Entra en **Actividades** desde el inicio o con **Esc**. Pulsa **Empezar** para ir a la salida y sigue el indicador amarillo. Usa **E** en las paradas y **F** para entrar o salir de un vehículo. Las partidas antiguas siguen siendo válidas. El [manual de juego](LEEME.md) explica los trabajos, el dinero y los sellos.

El [catálogo de actividades](src/juego/actividades.js) reúne los objetivos y premios. El [sistema de misiones](src/juego/misiones.js) controla el progreso, las rutas, los pasajeros, los pagos y la policía. Los [puestos y quioscos](src/mundo/mercado.js) se generan sobre el terreno existente y usan sus mismas colisiones. Sus nombres, productos y encargos son ficticios.

## Jugar

1. Instala [Node.js](https://nodejs.org).
2. Descarga el proyecto. Incluye los datos y los modelos de Blender, así que pesa más de 1 GB:

   ```
   git clone https://github.com/Arnoldd-h/GTA_Quitoff.git
   ```

3. Abre la carpeta y haz doble clic en `Jugar.bat`, o escribe en ella `node jugar.mjs`.

El juego ya viene compilado: no hace falta instalar nada más. Internet solo se usa para las radios en vivo.

## Tecnologías

Al ejecutarse, el juego depende de una sola librería, Three.js. Vite solo hace falta para desarrollar y compilar.

| Tecnología | Qué hace aquí |
|---|---|
| **JavaScript** ES2022 | Todo el juego: 8.000 líneas en módulos ES, sin framework ([`src/`](src)) |
| **Three.js** 0.188 | Escena, cámara, sombras, instancias y modelos GLB sobre WebGL 2 ([`src/mundo/`](src/mundo)) |
| **GLSL** ES 3.00 | Fachadas, asfalto, charcos, ventanas encendidas, cielo, lluvia y reflejos ([`ciudad.js`](src/mundo/ciudad.js), [`cielo.js`](src/mundo/cielo.js), [`acabado.js`](src/mundo/acabado.js)) |
| **Web Audio** | Motor, rotor, neumáticos y lluvia sintetizados, y la música de respaldo de la radio ([`src/audio/`](src/audio)) |
| **Canvas 2D**, HTML y CSS | Tablero, plano, mapa y menús ([`src/ui/`](src/ui)) |
| **Node.js** | Servidor local sin dependencias ([`jugar.mjs`](jugar.mjs)) y pruebas de física, clima y calles ([`pruebas/`](pruebas)) |
| **Vite** 8 | Servidor de desarrollo y compilación de `dist/` ([`vite.config.js`](vite.config.js)) |
| **Python** 3.13 | 36 scripts que convierten los datos en teselas binarias ([`pipeline/`](pipeline)) |
| **NumPy** y **SciPy** | Relieve, vértices, normales e índices ([`1_terreno.py`](pipeline/1_terreno.py), [`7_edificios.py`](pipeline/7_edificios.py)) |
| **Shapely** 2.1 | Bordes de calzada, veredas, cruces, puentes y recortes ([`4_prep.py`](pipeline/4_prep.py), [`6_suelo.py`](pipeline/6_suelo.py)) |
| **Numba** 0.61 | Compresor propio de texturas BC7 y BC5 ([`bc.py`](pipeline/bc.py)) |
| **Blender** 5.0 | 56 scripts para lugares, vehículos, peatones, mobiliario y fachadas; las fachadas se renderizan con Cycles ([`blender/scripts/`](blender/scripts)) |
| **OpenCV** y **Pillow** | Revoque, grietas, humedad y grafitis de las fachadas ([`fachadas_post.py`](blender/scripts/fachadas_post.py)) |

## Cómo funciona

Python convierte los datos abiertos en geometría, Blender genera los modelos y las texturas, y el navegador carga solo lo que está cerca del jugador.

<p>
  <picture>
    <source media="(max-width: 600px)" srcset="docs/readme/plano-telefono.webp">
    <img src="docs/readme/plano.webp" width="824" alt="Plano de líneas, como el de un transporte público. Línea Python: datos, relieve, calles, edificios y grafo. Línea Blender: monumentos, autos y gente, fachadas y compresión. Las dos llegan a public/assets, de donde sale la línea JavaScript: carga, dibujo, física, tráfico y sonido.">
  </picture>
</p>

### Datos y geometría

Las calles vienen de OpenStreetMap, los edificios de OpenStreetMap y de Microsoft, y el relieve de imágenes de elevación en formato Terrarium. Todo pasa a metros con una proyección local: `x` hacia el este, `z` hacia el sur y la altura contada desde los 2.800 m.

- **Relieve:** una malla de 8 m, suavizada con SciPy. Debajo de las calles de ladera, un sistema disperso de mínimos cuadrados rebaja las cuestas imposibles moviendo lo menos posible el terreno ([`4d_rasantes.py`](pipeline/4d_rasantes.py)). Antes, [`1b_banquear_vias.py`](pipeline/1b_banquear_vias.py) aplana la sección transversal de las calles (de una mediana de 6,8 % a 3,4 %) y talla el cañón del Machángara, de 26 a 54 m de caída mediana.
- **Calles:** Shapely convierte los ejes en calzadas, veredas y cruces que no se solapan, y los corta en celdas de 8 m para que sigan el relieve.
- **Edificios:** 51.723 contornos de Microsoft y 25.248 de OpenStreetMap. Cada muro se reparte en módulos y pisos, con su planta baja y su tejado.
- **Tráfico:** un grafo de 8.019 tramos y 5.881 nodos con carriles, sentidos, velocidades y semáforos.

El resultado son 750 teselas de 256 m, con hasta cuatro archivos cada una:

| Archivo | Contenido | Toda la ciudad |
|---|---|---|
| `s_x_z.bin` | Suelo y marcas viales, y un byte por m² con el tipo de superficie | 46 MB |
| `e_x_z.bin` | Edificios: muros, tejados y contornos para los choques | 57 MB |
| `m_x_z.bin` | Marco de calle: dónde quedan el eje, el bordillo y la pared en cada punto | 27 MB |
| `o_x_z.bin` | Objetos de la calle y cables | 4,5 MB |

El formato es propio: el largo de la cabecera, un JSON con el índice y los arreglos alineados a 4 bytes, todo en gzip. El navegador lo abre con `DecompressionStream` y crea vistas sobre el mismo `ArrayBuffer`, sin copiar los datos:

```js
// src/mundo/datos.js
const n = new DataView(b).getUint32(0, true),
  c = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))),
  s = { extra: c.extra || {} };
// cada entrada: [tipo, componentes, desplazamiento, cuenta]
for (const k in c) if (k !== 'extra') {
  const [t, , o, l] = c[k];
  s[k] = new TIPOS[t](b, 4 + n + o, l);
}
```

Un vértice de edificio ocupa 20 bytes: posición en centímetros, capa de textura, normal, semilla, coordenadas de textura y tinte.

### Modelos y texturas

Los 94 modelos GLB (18 lugares, 11 vehículos, 13 personas, un perro y 51 objetos de la calle) se arman por piezas con `bpy`. Los lugares, los vehículos y los personajes originales llevan dos niveles de detalle.

En La Ronda hay 39 casas en seis tramos. Las piezas repetidas comparten geometría y los mapas de luz conservan las sombras y el color de los faroles. El juego carga de forma prioritaria el tramo más próximo a la cámara. Los peatones tienen recorridos propios a ambos lados del cruce de Guayaquil.

Jorge, Andrés y Manuel tienen 53 huesos cada uno. Sus GLB incluyen color y normales de 1024 × 1024. En Alta y Ultra se cargan los atlas externos de 2048 × 2048. Desde Media, un mapa lineal de 512 × 512 distingue piel, ojos, pelo, cuero y tela y conserva la rugosidad que se definió en Blender. Cada esqueleto se anima por separado en [vecinos.js](src/mundo/vecinos.js). Los modelos cambian de detalle a 11 y 28 metros de cámara (6 y 28 en calidad baja).

Cada fachada se modela en 3D y un render de Cycles saca a la vez sus tres mapas, alineados al píxel. Después, NumPy y OpenCV la envejecen.

<p>
  <picture>
    <source media="(max-width: 600px)" srcset="docs/readme/fachada-telefono.webp">
    <img src="docs/readme/fachada.webp" width="824" alt="Los tres mapas de una fachada con cuatro balcones: el color; las normales, en tonos lila; y la máscara, con el muro en magenta, los vidrios en verde y la piedra, la madera y el hierro en azul.">
  </picture>
</p>

En la máscara, el canal rojo marca lo que se puede teñir, para que cada casa tenga su color, y el verde marca el vidrio, que se enciende de noche. El juego lleva los dos en el canal alfa del color. El azul es la rugosidad y solo se usa en Blender.

Las 26 capas de fachada y las 14 de suelo pasan por un compresor propio de BC7 y BC5. Ocupan un byte por píxel, cuatro veces menos que sin comprimir, y la gráfica las lee tal cual. Si no admite esos formatos, el juego carga las versiones en JPG y PNG.

### Casas, comercios y azoteas de cerca

El juego toma como referencia el [modelado modular de viviendas](https://github.com/w1379/Asia-One/blob/main/production/v2/residence.py) y el [tratamiento de habitaciones iluminadas](https://github.com/w1379/Asia-One/blob/main/production/v2/inhabited_rooms.py) de Asia-One. Las piezas, los materiales y los cálculos de perspectiva se hicieron aquí para las dimensiones y texturas de Quito.

- [Relieve de las fachadas](src/mundo/relieveEdificios.js) interpreta las coordenadas del atlas para situar balcones, cornisas, celosías, bajantes y equipos de climatización. [Las barandas](src/mundo/barandas.js) tienen paños de vidrio o aros de hierro. Cuando el pasamanos está completo, se retira su dibujo del fondo.
- [Materiales](src/mundo/oficios.js) genera cuatro mapas repetibles de 256 × 256 para cal, hormigón, barro y zinc. Los canales guardan la normal, el cambio de color y la rugosidad. La altura del zócalo y la escorrentía se miden desde los bordes de cada pared.
- [Ventanas](src/mundo/habitaciones.js) calcula qué parte del interior se ve desde la cámara. Las cortinas, los estores y las luminarias cambian según la vivienda. Las [vitrinas de La Ronda](src/mundo/carpinteriaRonda.js) incluyen estantes y vasijas con volumen. Sólo los tres locales marcados ofrecen salas caminables.
- [Azoteas](src/mundo/azoteas.js) reconoce los tejados y los volúmenes de servicio ya presentes en los datos del edificio. Agrupa las cumbreras, casetas y depósitos cercanos en tres lotes.

| Calidad | Relieve de fachada | Máximo de piezas de fachada | Perspectiva tras el vidrio | Detalle de azotea |
|---|---:|---:|---:|---:|
| Baja | Atlas | 0 | Sin profundidad | Modelo base |
| Media | 36 m | 1.250 | 38 m | 52 m |
| Alta | 54 m | 2.400 | 64 m | 88 m |
| Ultra | 72 m | 3.400 | 64 m | 118 m |

### Carga por teselas

<p>
  <picture>
    <source media="(max-width: 600px)" srcset="docs/readme/teselas-telefono.webp">
    <img src="docs/readme/teselas.webp" width="824" alt="Mapa de teselas alrededor del auto, con anillos de distancia: a 130 m, sombras de edificios; a 170, cables; a 270, marco de calle; a 380, marcas viales; a 700 se carga la tesela y a 840 se descarga.">
  </picture>
</p>

Con la distancia de dibujado por defecto, 700 m, hay unas 40 teselas montadas a la vez. Cada 160 ms el juego busca las que faltan, las ordena según dónde estará el auto dentro de 3 segundos y descarga hasta cuatro a la vez. Monta una por cuadro para no dar tirones.

Más lejos, cada edificio es una caja. El shader de vértices esconde las cajas de las teselas ya cargadas, sin tocar la geometría:

```glsl
// src/mundo/ciudad.js
int tt = int(tes + .5);
if (texelFetch(cargadas, ivec2(tt % 25, tt / 25), 0).r > .5) gl_Position = vec4(2., 2., 2., 1.);
```

### Dibujo y shaders

La avenida 6 de Diciembre desde el mismo punto, por dentro y terminada:

<p>
  <img src="docs/readme/vista-malla.webp" width="410" alt="La malla de triángulos: el suelo en azul claro, los edificios en azul, las plantas en verde y los vehículos en rojo.">
  <img src="docs/readme/vista-capas.webp" width="410" alt="Las capas de textura: cada fachada en un color plano, con la cuadrícula de módulos y pisos.">
  <img src="docs/readme/vista-marco.webp" width="410" alt="El marco de calle: ejes de calzada en rojo, líneas cada cinco metros, bordillos en azul oscuro y cruces en amarillo.">
  <img src="docs/readme/vista-final.webp" width="410" alt="La imagen final: la avenida con tráfico, palmeras, asfalto gastado y edificios.">
</p>

- **Malla:** los edificios suman casi 4 millones de triángulos en toda la ciudad. Los de cada tesela son una sola malla.
- **Capas de textura:** cada vértice lleva el número de su capa y el shader la lee de un `sampler2DArray`, sin cambiar de material.
- **Marco de calle:** cada píxel de la calzada sabe a qué distancia quedan el eje, el bordillo y la pared. De ahí salen las rodadas, las grietas, los parches, el aceite y los charcos. Los datos van en tres texturas: `RG16UI` con los tramos de cada metro, `RGBA32F` con su geometría y `RG8` con las distancias.
- **Superficies:** [`9b_superficie.py`](pipeline/9b_superficie.py) genera un mapa de rugosidad y otro de oclusión ambiental para cada uno de los 14 suelos y las 26 fachadas: un arreglo BC5 de 40 capas. La oclusión sale de integrar el mapa de normales a una altura (Poisson con FFT). El brillo del sol usa GGX con esa rugosidad ([`superficie.js`](src/mundo/superficie.js)).
- **Grano de cerca:** a menos de 20 m, una textura de ruido procedural añade microrrelieve al revoque, la piedra y el asfalto.
- **Sombras suaves:** cinco lecturas del mapa de sombras deciden si el punto está de lleno al sol o a la sombra. Solo en los bordes se toman ocho más, en un disco que se ensancha cuanto más lejos está lo que tapa el sol.
- **Imagen final:** `MeshLambertMaterial` ampliado con `onBeforeCompile`, sombras alrededor del jugador, niebla y tono ACES. El etalonaje va aparte, una vez por píxel, en la pasada final de Media, Alta y Ultra ([`cine.js`](src/mundo/cine.js)): sombras hacia el turquesa, luces hacia el ámbar y verdes contenidos. El mobiliario, los árboles, los peatones y los autos lejanos se dibujan con `InstancedMesh`; el viento se anima en el shader de vértices.
- **Vegetación:** pasto y matorral en tres anillos de `InstancedMesh` hasta 1 km ([`vegetacion.js`](src/mundo/vegetacion.js)). Dónde crece cada especie lo dice `bioma_sat.png`, una imagen satelital clasificada en cuatro biomas. Replantar un anillo es un generador que avanza 1,5 ms por cuadro, para no dar tirones.
- **Peñas:** en las laderas empinadas el suelo cambia a cangahua estratificada, con grietas y musgo, calculada en el shader.
- **Horizonte:** el Cotopaxi es una malla con mapa de desplazamiento a 44 km ([`distantTerrain.js`](src/mundo/distantTerrain.js)).
- **Hora dorada:** la luz del sol se dispersa en el aire solo al mirar hacia él, con un término añadido a `opaque_fragment`. El cielo suma una franja rosa y cúmulos de ruido periódico sobre las montañas ([`cielo.js`](src/mundo/cielo.js)).
- **Alta y Ultra** usan dos o tres cascadas de sombras, hasta 240 m. [Atmósfera](src/mundo/atmosfera.js) reconstruye la posición a partir de la profundidad y evalúa la dispersión del sol a lo largo del rayo de cámara, con el mapa de sombras cercano. El alfa de las superficies opacas de suelo identifica la película de agua. Las superficies húmedas reflejan la escena visible mediante trazado en espacio de pantalla. El cristal de las ventanas refleja un entorno procedural.
- **Acabado**. El [compositor](src/mundo/postproceso.js) aplica resplandor en HDR, nitidez limitada y balance de color en función del clima y la hora. En Media se usa la pasada ligera de [bordes](src/mundo/bordes.js) y los reflejos locales de los faroles. Se puede cambiar la calidad al jugar. Las texturas se eligen en la carga inicial.
- **Clima**. [Cielo](src/mundo/cielo.js) comparte un campo periódico de nubes con el cálculo de la luz solar. [Meteoros](src/mundo/meteoros.js) separa lluvia, hielo y polvo. Las gotas siguen la velocidad relativa y el viento. Las ondas de impacto se apagan cuando para la lluvia, aunque el suelo conserve humedad.
- **Piel, pelo y tela:** el shader sabe por la casilla de la hoja qué está pintando. La piel deja pasar luz rojiza en el borde de la sombra, el pelo tiene dos brillos a lo ancho del mechón y la tela, pelusa al trasluz.
- **Movimiento:** la cadera viaja sobre el pie que apoya, el cuerpo se inclina al arrancar, frenar y girar, y parado el peso cambia de pierna. La gente mira el teléfono, conversa con las manos y cae suelta. La cámara respira, acompaña el paso y se ladea en las curvas; con `prefers-reduced-motion` se queda fija.
- **Personas:** no llevan esqueleto. Cadera, rodilla, hombro, codo y cuello se doblan en el shader de vértices a partir de la fase del paso, así que cada modelo se dibuja en una sola llamada por nivel de detalle ([`figura.js`](src/mundo/figura.js)). Comparten una hoja de tela, piel y pelo, y solo se envían a la gráfica las que entran en la cámara.

<p>
  <img src="docs/paradas/la_colon_noche.jpg" width="410" alt="La parada La Colón del trolebús de noche, con ventanas encendidas en los edificios y luz de farolas en la calzada.">
  <img src="docs/paradas/plaza_chica_noche.jpg" width="410" alt="La parada Plaza Chica de noche, en el Centro Histórico, bajo un cielo con estrellas.">
</p>

Las farolas no son luces de Three.js. Su luz se acumula en una textura de 256 × 256 que cubre 384 m alrededor del jugador, y cada píxel la consulta una sola vez. Qué ventanas se encienden lo decide un hash de la ventana y la semilla del edificio.

Para no dibujar de más:

- **Objetos y árboles:** en cada cuadro solo se envían los que entran en la vista o le dan sombra. El mapa de sombras dibuja aparte los que están a menos de 105 m.
- **Autos cercanos:** proyectan la sombra con su modelo sencillo, de una sola malla.
- **Ciudad lejana:** las cajas van ordenadas por tamaño y se omiten las que medirían menos de cinco píxeles.
- **Bordes:** en calidad Media se suavizan después de dibujar, con un filtro propio de tipo FXAA ([`bordes.js`](src/mundo/bordes.js)). La misma pasada añade resplandor, leído de los niveles reducidos de la imagen, rayos de sol y desenfoque de velocidad desde 50 km/h. Las calidades Alta y Ultra usan multimuestreo de 4x.
- **Resolución:** baja hasta el 80 % si no se llega a unos 45 cuadros por segundo, y hasta el 60 % por debajo de 27. Cuando sobra tiempo, vuelve a subir.

### Física

El auto avanza en pasos fijos de 1/60 s, aunque el dibujo vaya más lento:

```js
// src/main.js
acu += dt; let n = 0;
while (acu >= PASO && n < 6) { n++; recuerda(J.auto || J.pie); mundo(PASO, e); acu -= PASO; }
if (acu >= PASO) acu = 0;
medio = intermedia(J.auto || J.pie, acu / PASO);
```

En cada paso, el vehículo lee la altura y la superficie bajo sus cuatro ruedas, calcula el ángulo de deriva de cada eje y le aplica una curva de neumático de tipo Pacejka, con la carga que pasa de un eje a otro al frenar y acelerar; por eso patina y derrapa. El freno de mano deja el agarre trasero en el 34 % y la lluvia quita un 22 %. La densidad del aire, que cambia con la altura y el clima ([`climatools.js`](src/mundo/climatools.js)), influye en el motor y en la resistencia. Los choques comparan una fila de círculos a lo largo del vehículo con los contornos de los edificios, indexados en celdas de 16 m.

Lo que se dibuja es la postura intermedia entre los dos últimos pasos, para que el avance sea parejo aunque los cuadros no coincidan con la física. El volante y la cámara siguen su meta con un muelle de amortiguación crítica ([`conduccion.js`](src/juego/conduccion.js)).

Un árbol se rompe si el momento del vehículo, masa por velocidad, supera el umbral de su especie. Cuanto más lo supera, menos velocidad pierde el vehículo.

El helicóptero tiene su propio paso de física en [`vehiculo.js`](src/juego/vehiculo.js): el rotor tarda en tomar vueltas, al soltar los mandos mantiene la altura, cerca del suelo baja más despacio y puede posarse en una azotea, cuya cota sale del mismo índice de edificios que los choques.

### Personaje y cámara

A pie, el movimiento es relativo a la cámara y tiene inercia: arranca, frena y gira en unos pasos ([`personaje.js`](src/juego/personaje.js)). La cámara orbita sobre el hombro con el ratón. Si hay una pared cerca, un rayo mide el sitio libre, una búsqueda binaria afina el punto exacto y, si hace falta, la cámara cambia de hombro ([`control.js`](src/juego/control.js)).

### Vida en las calles

- **Bancas:** cada una tiene dos asientos calculados a partir de su posición y su giro ([`bancas.js`](src/juego/bancas.js)). Un hash del asiento y de la media hora decide cuáles ocupa la gente.
- **Palomas:** hasta tres bandadas sobre la piedra de las plazas, que se lee del mapa de superficies ([`palomas.js`](src/juego/palomas.js)). El vuelo es un arco entre dos puntos libres de muros. Las alas se pliegan y baten en el shader de vértices, con una sola malla por instancias ([`aves.js`](src/mundo/aves.js)).
- **Perros:** una máquina de estados sobre el grafo de calles: pasear, olfatear, sentarse, seguir y huir ([`perros.js`](src/juego/perros.js)). El modelo se articula en el shader y su pelaje sale de máscaras guardadas en el color de los vértices, así que un solo GLB da seis pelajes ([`canes.js`](src/mundo/canes.js)).
- **Conversaciones:** cada tema lleva una condición y un peso, y se sortea entre los que vienen al caso: el pronóstico real del día, la hora, la parada cercana o un lugar sin fotografiar ([`charlas.js`](src/juego/charlas.js)).

### Clima

Cada día se sortea a partir de los datos históricos de Quito ([`clima.js`](src/juego/clima.js)). Que llueva depende del mes, de si llovió el día anterior y de una anomalía de temporada que cambia despacio. La hora del aguacero sale del reparto horario de ERA5, y su cantidad, de las normales de la estación INAMHI. En 300 años simulados, los días de lluvia de cada mes se apartan como mucho 1,2 de los reales. Los milímetros por hora mueven a la vez el cielo, los charcos, el agarre, el tráfico, los peatones y el sonido.

Con C se elige un clima a mano ([`mundo/clima.js`](src/mundo/clima.js)), que lleva por su cuenta la hora, la luz y los rayos hasta que se vuelve al histórico.

### Tráfico y rutas

<p>
  <picture>
    <source media="(max-width: 600px)" srcset="docs/readme/ruta-telefono.webp">
    <img src="docs/readme/ruta.webp" width="824" alt="La ruta de la Plaza Grande a La Carolina, en amarillo, sobre el mapa de calles. Las calles que A* llegó a mirar van del blanco al azul según el orden en que las exploró.">
  </picture>
</p>

El navegador busca la ruta con A* sobre el grafo de calles. El costo de cada tramo es lo que se tarda en recorrerlo, más 1,5 s por cruce. La ruta de la imagen mide 6,3 km: A* abre 2.554 de los 5.881 nodos y tarda unos 3 ms en un portátil.

Los autos siguen un modelo de conductor de tipo IDM: aceleran hacia la velocidad de la vía y frenan según la distancia con lo que tienen delante y lo rápido que se acercan.

```js
// src/juego/trafico.js, resumido
let a = 2.4 * (1 - Math.pow(v.v / Math.max(1, lim), 4));
const st = 1.6 + v.v * 1.05 + v.v * (v.v - Math.max(0, vo)) / 6.5;
a -= 2.6 * Math.pow(Math.max(0, st) / Math.max(.4, hueco), 2);
```

Los semáforos no guardan estado. Su color es una función del reloj que se calcula igual en JavaScript, para que los autos frenen, y en GLSL, para encender la luz.

### Trolebús

[`trole.py`](pipeline/trole.py) une las 26 paradas por las vías de OpenStreetMap, carril exclusivo incluido, y deja una línea cerrada de unos 15 km. Las nueve unidades la recorren siempre, pero solo se convierten en vehículos con física cuando el jugador está a menos de 250 m ([`trole.js`](src/juego/trole.js)). Frenan por los semáforos, el tráfico y las curvas, y se detienen en cada andén.

Los ejes siguen la línea, así que en las curvas el morro y la cola se abren. El generador mide ese barrido con la carrocería entera, de 18 m, y corrige el trazado hasta que no toca casas ni andenes. En siete tramos del recorrido no caben dos trolebuses: pasa primero el sentido que llega antes y el otro espera.

### Modo foto

Al disparar, la escena se dibuja a 1.920 px de ancho y se guarda como JPEG en IndexedDB ([`foto.js`](src/juego/foto.js)). Un lugar cuenta como fotografiado si ocupa bastante cuadro y alguna de nueve líneas de vista llega hasta él sin chocar con edificios ni con el relieve.

### Sonido

No hay archivos de audio. Los efectos se sintetizan con Web Audio:

- **Motor:** una `PeriodicWave` con los órdenes 0,5 a 6 de un cuatro cilindros, en dos osciladores algo desafinados y con saturación.
- **Rodadura:** cambia con lo que pisa cada rueda. El asfalto zumba, el adoquín retumba al ritmo de sus juntas, el césped roza y la calzada mojada salpica.
- **Ambiente:** ruido blanco y rosa filtrado para el viento y la lluvia.
- **Radio:** diez emisoras reales de Ecuador en vivo, con un `<audio>` que lee su señal pública. Si una no responde, el juego compone la música mientras suena: cada tema sale de una semilla que elige tono, acordes, ritmo y melodía; las guitarras son cuerdas Karplus-Strong.

### Interfaz

<p>
  <img src="docs/readme/tablero.webp" width="410" alt="El tablero sobre la avenida 12 de Octubre: el plano, el nombre de la calle y del barrio, la marcha, la velocidad y la hora.">
  <img src="docs/capturas/mapa_calles_recorridas.jpg" width="410" alt="El mapa del juego en el barrio Las Casas, con las calles ya recorridas en verde.">
</p>

El tablero es HTML y CSS. El plano y el mapa son Canvas 2D: las calles se dibujan en teselas de 512 px, en los ratos libres del navegador (`requestIdleCallback`). El borde del plano es el perfil de las cumbres que rodean Quito, cada una en su rumbo real. Las calles recorridas quedan en verde y se guardan en `localStorage`. El progreso se puede copiar a un archivo JSON; al cargarlo se comprueba la forma de cada dato, y si no cabe en el navegador se deja todo como estaba.

## La ciudad frente a las fotos

En **[arnoldd-h.github.io/GTA_Quitoff](https://arnoldd-h.github.io/GTA_Quitoff/)** hay 25 fotos reales de Quito junto a la misma vista en el juego, y la ciudad armada capa por capa. Aquí van cuatro; haz clic en una para verla entera y mover la línea.

<p>
  <a href="https://arnoldd-h.github.io/GTA_Quitoff/#teatro_sucre"><img src="docs/readme/teatro_sucre.webp" width="410" alt="El Teatro Sucre: a la izquierda, una foto real; a la derecha, el juego."></a>
  <a href="https://arnoldd-h.github.io/GTA_Quitoff/#asamblea"><img src="docs/readme/asamblea.webp" width="410" alt="La Asamblea Nacional: a la izquierda, una foto real; a la derecha, el juego."></a>
  <a href="https://arnoldd-h.github.io/GTA_Quitoff/#santo_domingo"><img src="docs/readme/santo_domingo.webp" width="410" alt="La plaza y la iglesia de Santo Domingo: a la izquierda, una foto real; a la derecha, el juego."></a>
  <a href="https://arnoldd-h.github.io/GTA_Quitoff/#estadio"><img src="docs/readme/estadio.webp" width="410" alt="El estadio Atahualpa desde el aire: a la izquierda, una foto real; a la derecha, el juego."></a>
</p>

<sub>Fotos, en orden: [Ymblanter](https://commons.wikimedia.org/wiki/File:Quito_Teatro_Nacional_Sucre_seen_upfront.jpg), CC BY-SA 4.0; [Asamblea Nacional del Ecuador](https://commons.wikimedia.org/wiki/File:Fachada_de_la_Asamblea_Nacional,_Quito,_20_de_agosto_de_2019_-_04.jpg), CC BY-SA 2.0; [Diego Delso](https://commons.wikimedia.org/wiki/File:Iglesia_de_Santo_Domingo,_Quito,_Ecuador,_2015-07-22,_DD_193.JPG), CC BY-SA 4.0; [Agencia de Noticias ANDES](https://commons.wikimedia.org/wiki/File:MIRANDO_A_QUITO_DESDE_LAS_ALTURAS_%2837628605982%29.jpg), CC BY-SA 2.0. Cada tarjeta lleva la licencia de su foto ([detalles](docs/pagina/foto/LICENCIAS.md)).</sub>

La página también viene en tu copia del proyecto: abre [docs/index.html](docs/index.html).

## Código

```
src/
  main.js          arranque, bucle de juego y opciones
  mundo/           teselas, shaders, texturas, cielo, objetos y lugares
  juego/           vehículos, tráfico, personas, trolebús, cámara, foto y exploración
  ui/              tablero, plano, mapa, menús y paneles
  audio/           motor, ambiente y radio
pipeline/          Python: de los datos abiertos a las teselas
blender/scripts/   Python para Blender: modelos y fachadas
blender/out/       113 archivos .blend editables
public/assets/     ciudad, modelos y texturas que carga el juego
datos/             datos de partida e intermedios
pruebas/           comprobaciones de física, manejo, vuelo, personaje, clima, trolebús, partidas, vida en las plazas, calles y alturas
dist/              juego compilado
docs/              página de cómo se hizo e imágenes
```

Para rehacer la ciudad a partir de los datos se ejecutan 26 scripts de `pipeline/`, en el orden de [Regenerar la ciudad](LEEME.md#regenerar-la-ciudad).

## Desarrollo

Con Node.js 22.12 o posterior:

```
npm install
npm run dev
npm run build
```

`npm run dev` sirve el juego en `http://localhost:5180` y lo actualiza al guardar. `npm run build` compila en `dist/`, que es lo que abre `Jugar.bat`.

Antes de compilar se validan las seis mallas cercanas, las seis lejanas, el perfil de la calle, el paso por el arco, las texturas y los tres personajes. `npm test` ejecuta todas las comprobaciones de Node, incluidas las de acceso a los comercios, economía y rutas. Con la versión compilada, `npm run actividades` prueba el encargo, la recarga, los comercios y los trabajos en Chromium. Tras compilar, `npm run arranque` comprueba el inicio en Chromium y `npm run recorrido` prueba también el selector, los seis tramos, la noche y las animaciones. Las dos últimas necesitan Python, Playwright y su Chromium. [Instrucciones de generación y pruebas](PROGRESS.md).

También se puede ejecutar cada prueba de Node por separado.

```
node pruebas/fisica.mjs     # aceleración, frenado, rutas y semáforos
node pruebas/conduccion.mjs # volante, pedales, cámara y dibujo entre pasos
node pruebas/animacion.mjs  # posturas, gestos, cámara en mano y efectos de lente
node pruebas/vuelo.mjs      # helicóptero, árboles, clima a mano, empujones y vistas
node pruebas/personaje.mjs  # barandas, cámara junto a paredes y mando
node pruebas/trole.mjs      # recorrido, andenes, muros, objetos y cruces del trolebús
node pruebas/vida.mjs       # bancas, palomas, perros y conversaciones
node pruebas/partidas.mjs   # archivos rotos, falta de espacio y paseos
node pruebas/clima.mjs      # clima simulado frente al histórico
node pruebas/calles.mjs     # calles tapadas por edificios u objetos
node pruebas/niveles.mjs    # saltos, pendientes y uniones de túneles y rampas
```

## Regenerar y validar el acabado gráfico

El [viento](src/mundo/follaje.js) usa el mismo desplazamiento en el follaje y su sombra. La [vegetación](src/mundo/vegetacion.js) agrupa las instancias de pasto y matorral para recortar las que quedan fuera de cámara. El [horizonte](src/mundo/rendimiento.js) selecciona edificios por proyección, bruma y resolución. Las sombras del primer plano se actualizan cada cuadro y las cascadas de fondo se renuevan según el movimiento y el tiempo transcurrido.

El [tráfico urbano](src/juego/conduccionUrbana.js) calcula la velocidad y distancia de seguimiento según la visibilidad, la adherencia y el peso del vehículo. También evalúa cruces, peatones y luces de parada antes de iniciar el giro.

Conserva las capturas de la versión anterior si vas a comparar una nueva revisión. Para obtener la referencia de otra compilación usa `python pruebas/arranque.py --arquitectura antes --calidad alta --carpeta RUTA_ANTERIOR`. Ejecuta `npm run build` y `npm run arquitectura` en la versión actual. La prueba recorre 14 cámaras, toma tres primeros planos y alterna los cuatro perfiles. `python pruebas/comparar.py --arquitectura` crea `output/playwright/Arquitectura-Quito.html` con los 14 pares de imágenes incrustadas.

Después de compilar, ejecuta `npm run distrito` para probar los tres interiores con teclado y la vegetación en La Carolina. `npm run rendimiento` mide tres cámaras en Alta a 960 × 600 con y sin renovación de las sombras de fondo y verifica una escena con tráfico. Las capturas y el JSON quedan en `output/playwright/`. Las latencias incluyen la sincronización con la GPU. Después de las pruebas de distrito, rendimiento y arquitectura, `python pruebas/visita.py` reúne las escenas del barrio en `output/playwright/Visitar-Quito.html`. Con los dos HTML locales ya creados, `python pruebas/galerias.py` valida sus imágenes y controles en Chromium sin conexión.

Con los archivos de trabajo de Blender ya preparados, ejecuta `npm run personas:detalle` para volver a hornear los atlas de los tres vecinos o `npm run personas:detalle -- p02` para uno solo. El paso necesita los modelos intermedios `blender/trabajo/p0*_2.blend`, las texturas fuente y la biblioteca local de MakeHuman. `npm run personas` ejecuta también los pasos anteriores. Los archivos de ejecución se incluyen en `public/assets/modelos/peatones`.

Usa `npm run build` y después `npm run graficos` con Chromium y Playwright instalados. La serie usa diez escenas a 960 × 600, sombras activadas y desactivadas y cambios de perfil. Para comparar revisiones conserva primero las capturas de la compilación anterior con `python pruebas/arranque.py --graficos antes --calidad alta`. Tras probar la revisión nueva, `python pruebas/comparar.py` empaqueta las dos series en un HTML local.

## Guía completa

En [LEEME.md](LEEME.md) están:

- [los controles](LEEME.md#controles)
- [qué partes de la ciudad son reales y cuáles estimadas](LEEME.md#qué-es-real-y-qué-es-aproximado)
- [para qué sirve cada carpeta](LEEME.md#carpetas)
- cómo cambiar [la ciudad](LEEME.md#regenerar-la-ciudad) o [las texturas](LEEME.md#cambiar-las-texturas)

## Créditos

- Calles, edificios y barrios: © colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright), licencia ODbL.
- Edificios añadidos: Microsoft Global ML Building Footprints, licencia ODbL.
- Relieve: AWS Terrain Tiles / SRTM.
- Vegetación y color de las laderas: Esri World Imagery (Esri, Maxar, Earthstar Geographics).
- Clima: Organización Meteorológica Mundial e INAMHI (normales 1981-2010); ERA5, Copernicus Climate Change Service, por [Open-Meteo](https://open-meteo.com), CC BY 4.0.
- Texturas: ambientCG, CC0.
- Motor gráfico: Three.js, licencia MIT.
- Fotos de `docs/`: Wikimedia Commons, cada una con su licencia ([lista](docs/pagina/foto/LICENCIAS.md)).
