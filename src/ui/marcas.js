// Símbolos del mapa, dibujados una vez en lienzos pequeños y copiados con drawImage.
const COLOR = { cobalto: '#123c8c', noche: '#081d4a', loza: '#f7f8f3', taxi: '#ffc61a', rojo: '#d3202c', verde: '#1f7a4d' };

// Estrella de ocho puntas, la de los azulejos coloniales.
export function estrella(ctx, x, y, r) {
  ctx.beginPath();
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8, q = i % 2 ? r * 0.72 : r;
    ctx.lineTo(x + Math.sin(a) * q, y - Math.cos(a) * q);
  }
  ctx.closePath();
}

function placa(ctx, fondo, tinta, dibujo) {          // cuadro de azulejo de 20 x 20
  ctx.fillStyle = COLOR.noche;
  ctx.fillRect(1, 1, 22, 22);
  ctx.fillStyle = fondo;
  ctx.fillRect(2.5, 2.5, 19, 19);
  ctx.fillStyle = ctx.strokeStyle = tinta;
  ctx.lineWidth = 2.2;
  dibujo(ctx);
}

const DIBUJOS = {
  policia: (c) => placa(c, COLOR.rojo, COLOR.loza, () => { estrella(c, 12, 12, 7); c.fill(); }),
  policia2: (c) => placa(c, COLOR.cobalto, COLOR.loza, () => { estrella(c, 12, 12, 7); c.fill(); }),
  interior: (c) => placa(c, '#9d4727', COLOR.loza, () => {
    c.beginPath(); c.moveTo(7, 19); c.lineTo(7, 10); c.arc(12, 10, 5, Math.PI, 2 * Math.PI);
    c.lineTo(17, 19); c.stroke(); c.fillRect(12, 12, 2, 2);
  }),
  comercio: (c) => placa(c, '#14716b', COLOR.loza, () => {
    c.fillRect(5, 6, 14, 4);
    c.fillRect(6, 11, 3, 7);
    c.fillRect(10, 11, 8, 7);
    c.fillStyle = '#14716b';
    c.fillRect(12, 13, 4, 3);
  }),
  mision: (c) => placa(c, COLOR.taxi, COLOR.noche, () => { c.fillRect(10.4, 5.5, 3.2, 8); c.fillRect(10.4, 15.4, 3.2, 3.2); }),
  taxi: (c) => placa(c, COLOR.taxi, COLOR.noche, () => {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2) c.fillRect(4 + i * 4, 8 + j * 4, 4, 4);
  }),
  taller: (c) => placa(c, COLOR.verde, COLOR.loza, () => {   // llave inglesa
    c.beginPath(); c.moveTo(7, 17); c.lineTo(14, 10); c.stroke();
    c.beginPath(); c.arc(15.5, 8.5, 3.2, -0.2, 4.9); c.stroke();
  }),
  hito: (c) => {
    c.fillStyle = COLOR.noche; estrella(c, 12, 12, 9.5); c.fill();
    c.fillStyle = COLOR.loza; estrella(c, 12, 12, 7.4); c.fill();
    c.fillStyle = COLOR.cobalto; c.beginPath(); c.arc(12, 12, 2.6, 0, 7); c.fill();
  },
  destino: (c) => {                                   // banderín
    c.fillStyle = COLOR.noche; c.fillRect(5, 1, 4.6, 22);
    c.beginPath(); c.moveTo(7, 0.5); c.lineTo(23, 7.5); c.lineTo(7, 15); c.fill();
    c.fillStyle = COLOR.loza; c.fillRect(6.3, 2, 2, 20);
    c.fillStyle = COLOR.taxi; c.beginPath(); c.moveTo(8.3, 2.8); c.lineTo(20, 7.6); c.lineTo(8.3, 12.6); c.fill();
  },
};

const guardados = new Map();
export function simbolo(tipo, px) {
  const clave = tipo + px;
  let l = guardados.get(clave);
  if (!l) {
    l = document.createElement('canvas');
    l.width = l.height = px;
    const c = l.getContext('2d');
    c.scale(px / 24, px / 24);
    (DIBUJOS[tipo] || DIBUJOS.mision)(c);
    guardados.set(clave, l);
  }
  return l;
}

// Flecha del jugador apuntando hacia arriba, centrada en 0,0.
export function flecha(ctx, r) {
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.lineTo(r * 0.72, r * 0.8);
  ctx.lineTo(0, r * 0.38);
  ctx.lineTo(-r * 0.72, r * 0.8);
  ctx.closePath();
  ctx.fillStyle = COLOR.taxi;
  ctx.strokeStyle = COLOR.noche;
  ctx.lineWidth = r * 0.3;
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.fill();
}

export function pintarRuta(ctx, trazo, zoom, grosor) {   // ctx en coordenadas de mundo
  ctx.lineJoin = ctx.lineCap = 'round';
  ctx.strokeStyle = COLOR.noche;
  ctx.lineWidth = (grosor + 3) / zoom;
  ctx.stroke(trazo);
  ctx.strokeStyle = COLOR.taxi;
  ctx.lineWidth = grosor / zoom;
  ctx.stroke(trazo);
}
