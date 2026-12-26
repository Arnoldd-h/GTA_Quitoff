# Contrato técnico: Quito mundo abierto

Juego de conducción de mundo abierto en Three.js (WebGL2). Zona: Panecillo a La Carolina, Quito.
Datos reales de OpenStreetMap y relieve SRTM. Equipo objetivo: i7-8550U, 12 GB RAM (1-2 GB libres), GeForce MX130 / UHD 620.

## Coordenadas
- Juego (three.js): `x` = este, `y` = arriba (cota menos 2800 m), `z` = SUR (norte = -z). Metros.
- Blender: X = este, Y = norte, Z = arriba. Exportar GLB con `export_yup=True`: norte de Blender (+Y) pasa a -z.
- Vehículos y peatones miran hacia **+Y en Blender** (es decir, -z en el juego). Origen en el suelo, centrado.
- Hitos: origen en `centro_xz` de `datos/hitos.json`, z=0 en `suelo_y`. Ejes alineados al mundo: en el juego solo se trasladan.
  `huellas` ya está en metros de Blender (este, norte) relativos a ese origen.

## Rutas y dueños
| Ruta | Dueño |
|---|---|
| `pipeline/`, `src/` salvo lo de abajo, `public/assets/ciudad/`, `index.html`, `package.json` | principal |
| `blender/scripts/vehiculos*.py`, `blender/scripts/peatones*.py`, `public/assets/modelos/vehiculos/`, `public/assets/modelos/peatones/` | agente vehículos |
| `blender/scripts/hitos*.py`, `public/assets/modelos/hitos/` | agente hitos |
| `blender/scripts/mobiliario*.py`, `public/assets/modelos/mobiliario/` | agente mobiliario |
| `blender/scripts/fachadas*.py`, `public/assets/fachadas/` | agente fachadas |
| `src/ui/`, `src/audio/`, `public/assets/ui/` | agente interfaz |

Los `.blend` editables se guardan en `blender/out/`. Nadie toca lo de otro.

## Blender
Siempre con `python blender/bl.py blender/scripts/x.py args` (máximo 2 procesos a la vez en el equipo; espera turno solo).
GLB sin Draco ni meshopt, imágenes embebidas JPG/PNG de 1024 px como mucho.
Reutilizar materiales: cada material de un modelo es una llamada de dibujo.

## Vehículos: `modelos/vehiculos/<tipo>.glb`
- Nodos: `carroceria` (toda la parte fija, unida), `rueda_DI`, `rueda_DD`, `rueda_TI`, `rueda_TD` (origen en el buje, eje de giro = X). D/T = delantera/trasera, I/D = izquierda/derecha.
  Las ruedas de la derecha NO llevan escala negativa.
- Nodo `lod1`: una sola malla, un solo material con color por vértice, ruedas incluidas, 500 triángulos como mucho.
- Materiales con nombre exacto: `pintura` (el juego cambia su color), `vidrio`, `luz_delantera`, `luz_trasera`, `goma`, `metal`, `plastico`, y los propios que hagan falta.
- `modelos/vehiculos/vehiculos.json`: por tipo `{largo, ancho, alto, batalla, via, radio_rueda, asiento:[x,y,z], faros:[[x,y,z],..], tris, tris_lod1}` en ejes del juego.

## Peatones: `modelos/peatones/peaton_N.glb`
Una malla, un material con color por vértice, 1.000 triángulos como mucho. El juego los dibuja por instancias y anima en el shader:
segundo mapa UV llamado `parte`, `u = (id+0.5)/8`: 0 tronco y cabeza, 1 pierna izq., 2 pierna der., 3 brazo izq., 4 brazo der.
Cadera a z=0.92 y hombros a z=1.42 (persona de 1.72 m), brazos caídos junto al cuerpo. El vértice de cada extremidad pertenece solo a su parte.

## Mobiliario: `modelos/mobiliario/<tipo>.glb`
Una malla, 2 materiales como mucho, se dibujan por instancias (cientos). Origen en la base.
Lo que tiene cara (señales, semáforos, paradas) mira hacia **-Y en Blender** (+z en el juego), o sea, hacia quien lo ve viniendo desde el sur.

Semáforos: segundo mapa UV `lampara`, `u` = 0.125 roja, 0.375 ámbar, 0.625 verde, 0.875 todo lo demás. El shader enciende la que toca por instancia.
Farolas: el foco usa el material `luz_farola` (emisivo de noche).
Vegetación: segundo mapa UV `viento`, `u` = 0 en la base y 1 en las puntas.
`modelos/mobiliario/mobiliario.json`: por tipo `{alto, radio_colision, rompible: bool, tris, luz:[x,y,z]|null}` en ejes del juego.

## Hitos: `modelos/hitos/<clave>.glb` (claves de `datos/hitos.json`)
- Nodo `lod0` (25.000 triángulos, 28.000 en la Basílica, y 6 materiales como mucho) y nodo `lod1` (800 triángulos, 1 material con color por vértice) para verlo desde lejos.
- El terreno bajo la huella tiene pendiente (`suelo_min`..`suelo_max`): el zócalo baja 1.5 m por debajo de `suelo_min`.
- Materiales que brillan de noche: nombre que empieza por `luz_` (ventanas, focos). Vidrio: `vidrio`.
- `modelos/hitos/hitos_info.json`: por clave `{alto, tris, tris_lod1, colision:[[x,z,x,z,...],...]}`, polígonos en metros relativos al origen y ejes del juego (z = sur).

## Fachadas: `assets/fachadas/fNN_color.jpg`, `fNN_normal.jpg`, `fNN_mascara.png`
1024x1024, repetibles en horizontal y vertical. Forman un único texture array en la GPU.
`mascara`: R = zona teñible por el color del edificio (255 = pared), G = vidrio (255 = cristal, de noche se ilumina), B = rugosidad.

## Estado que recibe la interfaz cada cuadro
```js
estado = {
  modo: 'auto' | 'pie', pausa: bool, vehiculo: 'Sedán', velocidad: km/h, marcha: 'R'|'N'|1..6, rpm: 0..1, acelerador: 0..1, derrape: 0..1,
  vida: 0..100, danio: 0..100, dinero: number, busqueda: 0..5, x, z, rumbo /* rad, 0 = norte, horario */,
  calle: 'Av. Amazonas', barrio: 'La Mariscal', hora: 0..24, lluvia: 0..1,
  mision: null | { titulo, objetivo, x, z, tiempo /* s restantes o null */ },
  marcas: [{ x, z, tipo: 'policia'|'mision'|'taxi'|'taller' }], fps
}
```

## Mapa: `assets/ciudad/mapa.json`
`{limites:[x0,z0,x1,z1], vias:[{n,c,a,l,ow,niv,tun,pte,p:[x,z,x,z..]}], parques:[{k:'verde'|'agua',p}], barrios:[{n,x,z,p}], hitos:[{k,n,x,z}]}`
`c` = clase OSM, `a` = ancho en m, `l` = carriles, `ow` = sentido único.

## Créditos obligatorios
"© colaboradores de OpenStreetMap (ODbL)", "Relieve: AWS Terrain Tiles / SRTM", "Texturas CC0: ambientCG". Sin marcas comerciales reales en rótulos ni vehículos.
