// Las coordenadas de un local señalan el espacio libre delante del mostrador.
// El eje +Z local apunta a la entrada. Los dos puestos de La Ronda siguen su perfil.
export function comercios(calle) {
  const puesto = (s, lado) => {
    const p = calle.punto(s, lado * 1.65), q = calle.punto(s);
    return { ...p, giro: Math.atan2(q.x - p.x, q.z - p.z), s };
  };
  return [
    { id: 'luz', zona: 'La Ronda', nombre: 'La Canela', producto: 'canelazo de naranjilla', precio: 4, color: 0xa3442e, ...puesto(189, -1) },
    { id: 'domingo', zona: 'Santo Domingo', nombre: 'Cacao de Oro', producto: 'chocolate', precio: 6, color: 0x883035, x: -1731, z: 2399, giro: -1.5 },
    { id: 'horno', zona: 'La Ronda', nombre: 'El Horno', producto: 'empanada de viento', precio: 5, color: 0x1a7064, ...puesto(267, 1) },
    { id: 'grande', zona: 'Plaza Grande', nombre: 'Papel y Tinta', producto: 'postal ilustrada', precio: 7, color: 0x214969, x: -1582, z: 1995, giro: 2.25 },
    { id: 'francisco', zona: 'San Francisco', nombre: 'Manos de Quito', producto: 'cerámica', precio: 12, color: 0x14645f, x: -1920, z: 2060, giro: .95 },
    { id: 'ejido', zona: 'El Ejido', nombre: 'El Caballete', producto: 'lámina de Quito', precio: 10, color: 0x725080, x: 36, z: 686, giro: 2.25 },
    { id: 'mariscal', zona: 'La Mariscal', nombre: 'Café Robles', producto: 'café pasado', precio: 5, color: 0x884320, x: 165, z: 317, giro: -.55 },
    { id: 'carolina', zona: 'La Carolina', nombre: 'La Frutera', producto: 'jugo de mora', precio: 4, color: 0x206741, x: 1205, z: -2020, giro: -1.5 },
  ];
}

export const PREMIO_SELLOS = 150;
export const COSTO_TALLER = 60;

export function actividades(J, locales) {
  const via = (x, z) => {
    const p = J.grafo.proyecta(x, z, 400);
    return { x: p.x, z: p.z, y: p.y };
  };
  const cerca = k => {
    const h = J.mapa.hitos.find(q => q.k === k);
    return via(h.x, h.z);
  };
  const aqui = (id, n, accion, aviso) => {
    const l = locales.find(q => q.id === id);
    return { x: l.x, z: l.z, local: id, n, accion, aviso, pie: true };
  };
  const calle = J.suelo.calle;
  const vehiculo = (n, p, accion) => ({ n, ...p, accion });
  return [
    {
      id: 'ronda', titulo: 'Una noche en La Ronda', pago: 120, ...calle.punto(189),
      desc: 'Conoce a Luz, recoge su chocolate en Santo Domingo y llévalo a El Horno. Sin límite de tiempo.',
      pasos: [
        aqui('luz', 'Habla con Luz en La Canela', 'aceptar el encargo de Luz', 'Luz · En Cacao de Oro me guardan un pedido. ¿Lo llevas a El Horno?'),
        aqui('domingo', 'Recoge el pedido en Cacao de Oro · Santo Domingo', 'recoger el chocolate', 'El pedido está listo. Vuelve por Guayaquil y cruza a la segunda cuadra de La Ronda.'),
        { n: 'Vuelve a La Ronda por Guayaquil', ...calle.punto(219), radio: 9, libre: true, aviso: 'Busca el toldo verde de El Horno hacia el arco.' },
        aqui('horno', 'Entrega el chocolate en El Horno', 'entregar el pedido'),
      ],
    },
    {
      id: 'taxi', titulo: 'Turno de taxi', requiere: 'ronda', tipo: 'taxi', pago: 45, ritmo: 7, ...cerca('teatro_sucre'),
      desc: 'Tres pasajeros desde el Teatro Sucre. Detente en cada parada. Cobras $45 por carrera.',
      pasos: [
        ['Teatro Sucre', cerca('teatro_sucre')], ['Santo Domingo', via(-1731, 2399)],
        ['Plaza Grande', via(-1582, 1995)], ['El Ejido', via(36, 686)],
        ['La Mariscal', via(165, 317)], ['La Carolina', via(1205, -2020)],
      ].map(([n, p], i) => vehiculo((i % 2 ? 'Destino · ' : 'Pasajero · ') + n, p, i % 2 ? 'dejar al pasajero' : 'recoger al pasajero')),
    },
    {
      id: 'reparto', titulo: 'Reparto en moto', requiere: 'ronda', tipo: 'moto', pago: 180, ritmo: 8, ...via(36, 686),
      desc: 'Recoge dos paquetes junto a El Ejido. Entrega en La Mariscal y La Carolina antes del cierre.',
      pasos: [
        vehiculo('El Ejido · Avenida Patria', via(36, 686), 'cargar los paquetes'),
        vehiculo('Café Robles · La Mariscal', via(165, 317), 'entregar el primer paquete'),
        vehiculo('La Frutera · La Carolina', via(1205, -2020), 'entregar el último paquete'),
      ],
    },
    {
      id: 'patrimonio', titulo: 'Corredor patrimonial', pago: 300, ...via(-1731, 2399),
      desc: 'Recorre las plazas, entra a sus comercios y visita La Compañía. Sin reloj ni compras obligatorias.',
      pasos: [
        aqui('domingo', 'Santo Domingo · Cacao de Oro', 'iniciar el recorrido', 'Sigue hasta Plaza Grande. Busca la papelería de toldo azul.'),
        aqui('grande', 'Plaza Grande · Papel y Tinta', 'recoger la guía', 'En la calle García Moreno te espera La Compañía.'),
        { n: 'La Compañía · fachada', ...cerca('compania'), libre: true, radio: 10, aviso: 'Sigue hasta la plaza de San Francisco y entra al taller de cerámica.' },
        aqui('francisco', 'San Francisco · Manos de Quito', 'terminar el recorrido'),
      ],
    },
    {
      id: 'encomienda', titulo: 'Encomienda al Panecillo', pago: 400, ritmo: 10, cuida: 45, ...via(-560, 1330),
      desc: 'Sube el paquete hasta la Virgen. Evita acumular más de 45 puntos de daño.',
      pasos: [vehiculo('Virgen del Panecillo', cerca('virgen'), 'entregar la encomienda')],
    },
    {
      id: 'carolina', titulo: 'Contrarreloj La Carolina', pago: 500, ritmo: 13.5, ...via(1040, -1500),
      desc: 'Completa una vuelta al parque por siete controles.',
      pasos: [[960, -2150], [1090, -2790], [1660, -2700], [1700, -2150], [1560, -1520], [1300, -1290], [1040, -1500]]
        .map(([x, z], i) => ({ n: 'Control ' + (i + 1), ...via(x, z), radio: 11 })),
    },
    {
      id: 'norte', titulo: 'Del Centro al norte', pago: 550, ritmo: 12, ...via(-1420, 2230),
      desc: 'Cruza Quito desde el Centro hasta el estadio Atahualpa pasando por dos parques.',
      pasos: [{ n: 'El Ejido', ...via(36, 686) }, { n: 'La Carolina', ...via(1205, -2020) }, { n: 'Estadio Olímpico Atahualpa', ...cerca('estadio') }],
    },
    {
      id: 'tunel', titulo: 'Fuga por los túneles', pago: 650, fuga: 2, ...via(-2030, 700),
      desc: 'Pierde dos niveles de búsqueda en la Occidental.',
      pasos: [{ n: 'Pierde a la policía' }],
    },
  ];
}
