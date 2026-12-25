// El horizonte de Quito: las cumbres que se ven desde la ciudad, en su rumbo real.
// Rodea el minimapa (gira con él), dibuja la pantalla de carga y da forma al velocímetro.
export const CUMBRES = [
  { n: 'Cotacachi', g: 14, alto: 0.42, ancho: 20, filo: 1.25 },
  { n: 'Cayambe', g: 65, alto: 0.68, ancho: 36, filo: 1.15, nieve: 0.26, truncado: 0.05 },
  { n: 'Antisana', g: 128, alto: 0.58, ancho: 26, filo: 1, nieve: 0.2, dientes: 0.1 },
  { n: 'Cotopaxi', g: 173, alto: 0.8, ancho: 31, filo: 1.5, nieve: 0.3, truncado: 0.06 },
  { n: 'Atacazo', g: 220, alto: 0.5, ancho: 34, filo: 1.05 },
  { n: 'Guagua Pichincha', g: 284, alto: 0.86, ancho: 46, filo: 0.95, dientes: 0.08 },
  { n: 'Rucu Pichincha', g: 308, alto: 0.98, ancho: 40, filo: 1, dientes: 0.1 },
];

const GRADOS = Math.PI / 180;
// Ondulación periódica (frecuencias enteras: 0° y 360° coinciden).
const rizo = (g) => 0.5 + 0.22 * Math.sin(g * GRADOS * 23) + 0.16 * Math.sin(g * GRADOS * 41 + 1.3) + 0.12 * Math.sin(g * GRADOS * 97 + 0.4);

// Altura relativa (0..1) del horizonte en un rumbo, en grados. `detalle` baja la rugosidad a tamaños pequeños.
export function altura(g, detalle = 1) {
  let h = 0.1 + 0.09 * detalle * rizo(g);
  for (const c of CUMBRES) {
    const lejos = Math.abs(((g - c.g + 540) % 360) - 180);
    if (lejos >= c.ancho) continue;
    let t = 1 - Math.max(lejos / c.ancho, c.truncado || 0);
    t = t ** c.filo * c.alto;
    if (c.dientes) t -= c.dientes * detalle * rizo(g * 2) * Math.min(1, lejos / 2);
    h = Math.max(h, t + 0.05 * detalle * rizo(g * 2) * (1 - t));
  }
  return h;
}

// Anillo de cumbres alrededor del minimapa, listo para girarlo con CSS.
export function dibujarAnillo(lienzo, px, radio) {
  lienzo.width = lienzo.height = px;
  const ctx = lienzo.getContext('2d');
  const m = px / 2, libre = m - radio - px * 0.012;
  const punto = (g, r) => [m + Math.sin(g * GRADOS) * r, m - Math.cos(g * GRADOS) * r];
  const base = radio + libre * 0.1, alto = (g) => altura(g, 0.3);
  ctx.beginPath();
  for (let g = 0; g < 360; g += 0.75) ctx.lineTo(...punto(g, base + alto(g) * (libre * 0.9)));
  ctx.closePath();
  ctx.arc(m, m, radio - 1, 0, 7);
  ctx.fillStyle = '#123c8c';
  ctx.fill('evenodd');
  ctx.strokeStyle = '#f7f8f3';
  ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(1.2, px * 0.007);
  ctx.beginPath();
  for (let g = 0; g < 360; g += 0.75) ctx.lineTo(...punto(g, base + alto(g) * (libre * 0.9)));
  ctx.closePath();
  ctx.stroke();
  ctx.fillStyle = '#f7f8f3';
  for (const c of CUMBRES) {                       // nevados
    if (!c.nieve) continue;
    const corte = c.alto - c.nieve;
    ctx.beginPath();
    for (let g = c.g - c.ancho; g <= c.g + c.ancho; g += 0.5) {
      if (alto(g) > corte) ctx.lineTo(...punto(g, base + alto(g) * libre * 0.9));
    }
    for (let g = c.g + c.ancho; g >= c.g - c.ancho; g -= 0.5) {
      if (alto(g) > corte) ctx.lineTo(...punto(g, base + corte * libre * 0.9));
    }
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(m, m, radio, 0, 7);
  ctx.lineWidth = Math.max(1.5, px * 0.009);
  ctx.stroke();
}

// Panorama desplegado de norte a norte, como las placas de los miradores. Devuelve trazados SVG en 0..ancho, 0..alto.
export function panorama(ancho, alto) {
  const y = (g) => alto - altura(g) * alto * 0.94;
  const x = (g) => (g / 360) * ancho;
  let linea = '';
  for (let g = 0; g <= 360; g += 0.6) linea += `${linea ? 'L' : 'M'}${x(g).toFixed(1)} ${y(g).toFixed(1)}`;
  let nieve = '';
  for (const c of CUMBRES) {
    if (!c.nieve) continue;
    const corte = c.alto - c.nieve;
    let ida = '', vuelta = '';
    for (let g = c.g - c.ancho; g <= c.g + c.ancho; g += 0.6) {
      if (altura(g) <= corte) continue;
      ida += `${ida ? 'L' : 'M'}${x(g).toFixed(1)} ${y(g).toFixed(1)}`;
      vuelta = `L${x(g).toFixed(1)} ${(alto - (corte + 0.08 * rizo(g * 9)) * alto * 0.94).toFixed(1)}` + vuelta;
    }
    nieve += ida + vuelta + 'Z';
  }
  const nombres = CUMBRES.map((c) => ({ n: c.n, x: x(c.g), y: y(c.g) }));
  return { linea, relleno: `${linea}L${ancho} ${alto}L0 ${alto}Z`, nieve, nombres };
}
