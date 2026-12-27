// Los 18 lugares modelados: su ficha y los paseos que los unen. Fechas contrastadas con prensa y guias el 2026-12-27, salvo Catedral, Carondelet, Casa de la Cultura y el traslado del Palacio de Cristal; si se corrige una, basta con cambiarla aqui.
export const FICHAS_LUGAR = {
  basilica: 'Iglesia neogótica. Se empezó a construir en 1892 y se inauguró en 1988. En lugar de gárgolas tiene animales del Ecuador, como iguanas, tortugas y armadillos.',
  virgen: 'Estatua de aluminio de los años setenta, obra del español Agustín de la Herrán. Copia en grande la Virgen de Quito que Bernardo de Legarda talló en 1734.',
  san_francisco: 'Conjunto empezado en la década de 1530, poco después de fundarse la ciudad. Reúne iglesia, capillas, claustros y una de las grandes plazas de piedra del Centro.',
  compania: 'Los jesuitas la levantaron entre 1605 y 1765. La fachada es de piedra volcánica tallada y por dentro está cubierta de pan de oro.',
  catedral: 'Templo del siglo XVI, reconstruido varias veces por los terremotos. Aquí está la tumba del mariscal Antonio José de Sucre.',
  carondelet: 'Sede del Gobierno. Lleva el nombre del barón de Carondelet, presidente de la Real Audiencia de Quito a comienzos del siglo XIX.',
  independencia: 'Recuerda a los próceres del 10 de agosto de 1809. Se inauguró en 1906, en el centro de la Plaza Grande.',
  santo_domingo: 'Iglesia y convento de los dominicos. En la plaza, la estatua de Sucre señala hacia el Pichincha, donde ganó la batalla de 1822.',
  teatro_sucre: 'Teatro de fachada neoclásica, abierto en 1886 sobre una antigua plaza de carnicerías.',
  casa_cultura: 'Institución fundada en 1944 por Benjamín Carrión. Reúne teatros, salas de cine y museos junto al parque El Arbolito.',
  asamblea: 'Palacio Legislativo, terminado en 1960. El gran friso de piedra de la fachada cuenta la historia del Ecuador.',
  observatorio: 'Fundado en 1873, en el parque La Alameda. Es uno de los observatorios más antiguos de Sudamérica.',
  circasiana: 'Arco de piedra que era la entrada de la mansión La Circasiana. Hoy es la puerta norte del parque El Ejido.',
  palacio_cristal: 'Estructura de hierro de un antiguo mercado del Centro, trasladada a la loma del Itchimbía y cubierta de vidrio.',
  cruz_papa: 'Marca el lugar donde Juan Pablo II celebró una misa en 1985, durante su visita al Ecuador.',
  iqon: 'Torre del estudio danés BIG, terminada en 2022 frente a La Carolina. Sus cajones apilados sostienen árboles en las terrazas.',
  santa_teresita: 'Iglesia neogótica de los carmelitas, en La Mariscal, levantada entre 1938 y 1956.',
  estadio: 'Abierto en 1951. Aquí la selección del Ecuador consiguió, en 2001, su primera clasificación a un Mundial.',
};
export const PASEOS = [
  { id: 'centro', n: 'Centro Histórico', d: 'De la Plaza Grande a la Basílica, por las iglesias coloniales.', l: ['independencia', 'carondelet', 'catedral', 'compania', 'san_francisco', 'santo_domingo', 'teatro_sucre', 'basilica'] },
  { id: 'miradores', n: 'Miradores', d: 'La ciudad desde arriba: Panecillo, Itchimbía y Basílica.', l: ['virgen', 'palacio_cristal', 'basilica'] },
  { id: 'parques', n: 'De La Alameda a La Mariscal', d: 'Parques, museos y edificios públicos.', l: ['observatorio', 'asamblea', 'casa_cultura', 'circasiana', 'santa_teresita'] },
  { id: 'norte', n: 'El norte moderno', d: 'La Carolina, la torre IQON y el estadio.', l: ['cruz_papa', 'iqon', 'estadio'] },
];
const CLAVE = 'quito.paseos.v1', lee = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, pon = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sin almacenamiento */ } };

export class Paseos {
  constructor(J) { this.J = J; this.H = Object.fromEntries(J.mapa.hitos.map((h) => [h.k, h])); const q = lee(CLAVE, []); this.hechos = new Set(Array.isArray(q) ? q.filter((i) => PASEOS.some((p) => p.id === i)) : []); this.act = null; this.t = 0; }
  empieza(id) { const p = PASEOS.find((q) => q.id === id); if (!p) return; this.act = { p, i: 0, pausa: 0 }; this._guia(); this.J.ui.titular(p.n, `${p.l.length} paradas, sin prisa. Primera: ${this.H[p.l[0]].n}`); }
  deja() { if (!this.act) return; this._suelta(); this.act = null; }
  /** Quita la guia del paseo, pero no un destino que haya puesto el jugador. */
  _suelta() { if (this.J.destino && this.J.destino === this.act.d) this.J.ui.irA(null); }
  _guia() { const h = this.H[this.act.p.l[this.act.i]], o = this.J.grafo.proyecta(h.x, h.z, 260) || h; this.act.x = o.x; this.act.z = o.z; this.J.ui.irA(this.act.d = { x: o.x, z: o.z }, h.n); }
  actualizar(dt, f) {
    const a = this.act; if (!a) return; if (a.pausa > 0) { a.pausa -= dt; if (a.pausa <= 0) { if (++a.i >= a.p.l.length) { this.act = null; this.hechos.add(a.p.id); pon(CLAVE, [...this.hechos]); this.J.ui.titular('Paseo completo', a.p.n); this.J.son.ui('exito'); } else { if (!this.J.destino) this._guia(); else { const h = this.H[a.p.l[a.i]], o = this.J.grafo.proyecta(h.x, h.z, 260) || h; a.x = o.x; a.z = o.z; } this.J.ui.mensaje(`Siguiente: ${this.H[a.p.l[a.i]].n}`, { tipo: 'info', ms: 4000 }); } } return; }
    this.t -= dt; if (this.t > 0) return; this.t = .3; if (!this.J.destino) this._guia(); const h = this.H[a.p.l[a.i]]; if (Math.hypot(h.x - f.x, h.z - f.z) < 55 || Math.hypot(a.x - f.x, a.z - f.z) < 28) { a.pausa = 13; this._suelta(); this.J.ui.ficha(h.n, FICHAS_LUGAR[h.k], `${a.i + 1} de ${a.p.l.length}`, 12500); this.J.son.ui('punto'); }
  }
}
