// Paneles del menú que muestran datos del juego: paseos, personaje, garaje, álbum y partidas. Se rehacen cada vez que se abren.
import * as THREE from 'three';
import { PASEOS, FICHAS_LUGAR } from '../juego/lugares.js';
import { TIPOS, COLORES, SIN_COLOR } from '../juego/garaje.js';
import { FICHAS } from '../juego/vehiculo.js';
import { fotos, borra } from '../juego/foto.js';
import { Figuras, andares, MODELOS } from '../mundo/figura.js';

const nodo = (tag, props = {}, ...hijos) => { const n = document.createElement(tag); for (const k in props) { if (k === 'clase') n.className = props[k]; else if (k.startsWith('on')) n.addEventListener(k.slice(2), props[k]); else if (k in n) n[k] = props[k]; else n.setAttribute(k, props[k]); } n.append(...hijos.filter((h) => h !== null && h !== undefined)); return n; };
const cuantos = (n, q) => `${n} ${q}${n === 1 ? '' : /r$/.test(q) ? 'es' : 's'}`;
// rehace una parte del panel sin perder el foco del teclado
const rehace = (n, f) => { const l = () => [...n.querySelectorAll('button')], i = l().indexOf(document.activeElement); f(); if (i >= 0) { const q = l(); (q[i] || q[0])?.focus(); } };
const boton = (t, f, extra = {}) => nodo('button', { type: 'button', clase: 'iu-boton', textContent: t, onclick: f, ...extra });
const hex = (c) => '#' + c.toString(16).padStart(6, '0');
const muestras = (l, sel, nombre, elige) => nodo('div', { clase: 'iu-muestras', role: 'group', 'aria-label': nombre }, ...l.map(([c, n]) => { const b = nodo('button', { type: 'button', title: n, 'aria-label': n, 'aria-pressed': String(c === sel), clase: c < 0 ? 'iu-original' : '' }); if (c >= 0) b.style.background = hex(c); b.addEventListener('click', () => { for (const q of b.parentNode.children) q.setAttribute('aria-pressed', String(q === b)); elige(c); }); return b; }));
const NOMBRES_COLOR = ['Blanco', 'Gris', 'Negro', 'Rojo', 'Azul', 'Verde', 'Naranja', 'Amarillo', 'Morado'];
const ROPA_A = [[-1, 'Original'], [0x2f5d62, 'Petróleo'], [0x8b2f36, 'Vino'], [0x2f4f7a, 'Azul'], [0x4a6b4f, 'Verde'], [0xc9a24a, 'Mostaza'], [0xd8d4c8, 'Crudo'], [0x26282d, 'Negro'], [0x7a4a6d, 'Morado']], ROPA_B = [[-1, 'Original'], [0x3a4a63, 'Mezclilla'], [0x23262b, 'Negro'], [0x4a4038, 'Café'], [0x6b6257, 'Caqui'], [0x5c6670, 'Gris']];
import { PRIMERO, VECINOS } from '../mundo/vecinos.js';
const PERSONAJES = [[8, 'Mateo'], [9, 'Camila'], ...VECINOS.map((nombre,i) => [PRIMERO+i,nombre]), [0, 'Oficinista'], [1, 'Estudiante'], [2, 'Mochilero'], [7, 'Deportista'], [3, 'Doña Rosa'], [5, 'Don Segundo'], [4, 'Vendedor'], [6, 'Guardia']];

import { PREMIO_SELLOS } from '../juego/actividades.js';

export class Paneles {
  constructor(J, volver) { this.J = J; this.volver = volver; this.urls = []; }
  abre(id, s) { this.cierra(); this.s = s; if (this[`_${id}`]) { s.replaceChildren(); this[`_${id}`](s); } }
  cierra() { cancelAnimationFrame(this.cuadro); this.cuadro = 0; for (const u of this.urls) URL.revokeObjectURL(u); this.urls = []; }

  _actividades(s, seccion = 'misiones') {
    const J = this.J, M = J.mis, a = M.act;
    const titulo = (t) => nodo('h3', { textContent: t });
    const texto = (t) => nodo('span', { textContent: t });
    const fila = (n, d, extra, b) => nodo('li', {}, nodo('div', {}, nodo('strong', { textContent: n }), texto(d)), extra, b);
    const aviso = nodo('p', { clase: 'iu-nota', role: 'status' });
    const mostrar = (p) => {
      s.replaceChildren();
      this._actividades(s, p);
      s.querySelector('[aria-pressed=true]').focus();
      s.parentElement.scrollTop = 0;
    };
    const actuar = (f) => {
      const error = f();
      if (!error) { this.volver(); return; }
      aviso.textContent = error;
      aviso.scrollIntoView({ block: 'nearest' });
      J.son.ui('alerta');
    };
    s.append(nodo('div', { clase:'iu-saldo' }, nodo('h2', { textContent:'Actividades' }), texto('$' + J.dinero)),
      nodo('div', { clase: 'iu-secciones' },
        boton('Misiones · ' + M.hechas.size + '/' + M.lista.length, () => mostrar('misiones'), {'aria-pressed':String(seccion==='misiones')}),
        boton('Pasaporte · ' + M.sellos.size + '/' + M.locales.length, () => mostrar('pasaporte'), {'aria-pressed':String(seccion==='pasaporte')}),
        boton('Interiores', () => mostrar('interiores'), {'aria-pressed':String(seccion==='interiores')})),
      aviso);
    if (seccion === 'interiores') {
      aviso.textContent = 'La Ronda · Camina hasta la puerta y pulsa E. Dentro, usa W A S D para caminar y el ratón para mirar. Pulsa E en la salida o Esc para volver a la calle.';
      s.append(nodo('ul', { clase:'iu-lista' }, ...J.interiores.locales.map(l =>
        fila(l.nombre, l.descripcion, null, a ? null : boton('Visitar', () => actuar(() => {
          if (M.nivel) return 'Primero despista a la policía.';
          J.paseos.deja(); J.ui.irA(null);
          J.reaparecer(l.x,l.z);
          J.aPie(l.llegada,l.puerta);
          J.ui.titular(l.nombre, 'La Ronda · Acércate a la puerta y pulsa E');
          J.guardar();
        }))))));
      if (a) s.append(texto('Termina tu actividad para viajar directamente a una puerta.'));
      return;
    }
    if (seccion === 'pasaporte') {
      aviso.textContent = 'Compra con E en cada mostrador para reunir los ocho sellos. El último te da $' + PREMIO_SELLOS + ' extra. Cada compra recupera hasta 25 de salud.';
      s.append(nodo('ul', { clase:'iu-lista' }, ...M.locales.map(l => {
        const listo = M.sellos.has(l.id);
        return fila(l.nombre + ' · ' + l.zona, l.producto + ' · $' + l.precio,
          listo ? nodo('b',{ clase:'iu-sello', textContent:'✓ Sello' }) : null,
          a ? null : boton('Ir al local', () => actuar(() => {
            if (M.nivel) return 'Primero despista a la policía.';
            J.paseos.deja(); J.ui.irA(null);
            J.reaparecer(l.x,l.z);
            const q = l.s ? J.suelo.calle.punto(l.s-5) :
              { x:l.x+Math.sin(l.giro)*5, z:l.z+Math.cos(l.giro)*5 };
            J.aPie(q,l);
            J.ui.titular(l.nombre,l.zona + ' · Acércate al mostrador');
            J.guardar();
          })));
      })));
      if (a) s.append(texto('Termina tu actividad para viajar directamente a un local.'));
      return;
    }
    if (a) {
      const e = M.estado();
      aviso.textContent = 'En curso · ' + e.titulo;
      s.append(nodo('div',{ clase:'iu-encargo' }, nodo('strong',{textContent:e.objetivo}), texto(a.m.desc),
        nodo('div',{}, boton('Continuar', () => this.volver()), boton('Cancelar actividad', (ev) => {
          if (!ev.target.dataset.seguro) { ev.target.dataset.seguro = '1'; ev.target.textContent = 'Confirmar cancelación'; return; }
          M.fin(false);
          mostrar('misiones');
        }))));
      return;
    }
    aviso.textContent = 'Al empezar viajas al inicio del recorrido. Sigue el punto amarillo y pulsa E para interactuar. Usa F para bajar o subir.';
    const lista = (misiones) => nodo('ul', { clase:'iu-lista iu-ofertas' }, ...misiones.map(m => {
      const hecha = M.hechas.has(m.id), disponible = M.disponible(m);
      const precio = m.id === 'taxi' ? '$45 × 3' : '$' + m.pago;
      return fila((hecha ? '✓ ' : '') + m.titulo, m.desc, disponible ? nodo('b',{ clase:'iu-sello', textContent:precio }) : null,
        disponible ? boton(hecha ? 'Repetir' : 'Empezar', () => actuar(() => M.empezar(m,true)), { 'data-mision':m.id }) :
          nodo('b',{ clase:'iu-cerrado', textContent:'Bloqueado' }));
    }));
    s.append(titulo('Historia'), lista(M.lista.slice(0,1)),
      titulo('Trabajos con vehículo incluido'));
    if (!M.hechas.has('ronda')) s.append(nodo('p',{clase:'iu-nota',textContent:'Completa Una noche en La Ronda para abrir los dos turnos.'}));
    s.append(lista(M.lista.filter(m => m.tipo)), titulo('Recorridos y desafíos'), lista(M.lista.slice(1).filter(m => !m.tipo)));
  }

  _paseos(s) {
    if (this.J.mis.act) {
      s.append(nodo('h2', { textContent:'Paseos' }), nodo('p', { textContent:'Termina o cancela tu actividad antes de iniciar un paseo.' }));
      return;
    }
    const P = this.J.paseos; s.append(nodo('h2', { textContent: 'Paseos' }), nodo('p', { clase: 'iu-nota', textContent: 'Rutas sin tiempo límite. En cada parada se detiene la guía y sale una ficha del lugar.' }), nodo('ul', { clase: 'iu-lista' }, ...PASEOS.map((p) => {
      const act = P.act && P.act.p === p; return nodo('li', {}, nodo('div', {}, nodo('strong', { textContent: p.n }), nodo('span', { textContent: `${p.d} ${p.l.length} paradas.${P.hechos.has(p.id) ? ' Ya lo completaste.' : ''}${act ? ` Vas por la ${P.act.i + 1}.` : ''}` })), act ? boton('Dejar', () => { P.deja(); rehace(s, () => this.abre('paseos', s)); }) : boton('Empezar', () => { this.volver(); P.empieza(p.id); })); })));
  }

  _garaje(s) {
    const J = this.J, G = J.garaje, aviso = nodo('p', { clase: 'iu-nota', role: 'status', textContent: `Tienes ${Object.keys(G.l).length} de ${TIPOS.length}. Un vehículo entra al garaje la primera vez que lo manejas.` });
    s.append(nodo('h2', { textContent: 'Garaje' }), aviso, nodo('ul', { clase: 'iu-lista' }, ...TIPOS.map((k) => {
      const F = FICHAS[k], hay = k in G.l; return nodo('li', { clase: hay ? '' : 'iu-falta' }, nodo('div', {}, nodo('strong', { textContent: F.nombre }), nodo('span', { textContent: hay ? `Hasta ${Math.round(F.vmax * 3.2)} km/h` : 'Aún no lo has manejado' }), hay && !SIN_COLOR.test(k) ? muestras(COLORES.map((c, i) => [c, NOMBRES_COLOR[i]]), G.l[k], `Color: ${F.nombre}`, (c) => { J.son.ui('mover'); G.pinta(k, c); }) : null),
        hay ? boton('Sacar', () => { const e = G.saca(k); if (e) { aviso.textContent = e; J.son.ui('alerta'); } else this.volver(); }) : null); })));
  }

  _album(s) {
    const J = this.J, F = J.foto, caja = nodo('div', { clase: 'iu-fotos' }), lug = nodo('ul', { clase: 'iu-lista iu-lugares' }); s.append(nodo('h2', { textContent: 'Álbum' }), nodo('p', { clase: 'iu-nota', textContent: `Pulsa P mientras juegas para tomar fotos. Has fotografiado ${F.vistos.size} de los ${J.mapa.hitos.length} lugares destacados.` }), caja, nodo('h3', { textContent: 'Lugares' }), lug);
    lug.append(...J.mapa.hitos.map((h) => { const v = F.vistos.has(h.k); return nodo('li', { clase: v ? '' : 'iu-falta' }, nodo('div', {}, nodo('strong', { textContent: h.n }), nodo('span', { textContent: v ? FICHAS_LUGAR[h.k] : 'Tómale una foto para leer su historia.' })), boton('Guiarme', () => { this.volver(); const o = J.grafo.proyecta(h.x, h.z, 260) || h; J.ui.irA({ x: o.x, z: o.z }, h.n); })); }));
    fotos().then((l) => { if (this.s !== s) return; if (!l.length) { caja.append(nodo('p', { textContent: 'Todavía no hay fotos.' })); return; } for (const f of l) { const u = URL.createObjectURL(f.blob); this.urls.push(u); const fig = nodo('figure', {}, nodo('img', { src: u, alt: f.titulo, loading: 'lazy' }), nodo('figcaption', { textContent: f.titulo }), nodo('div', {}, nodo('a', { clase: 'iu-boton', href: u, download: `quito-${f.id}.jpg`, textContent: 'Descargar' }), boton('Borrar', async (e) => { const b = e.target; if (b.dataset.seguro) { await borra(f.id); fig.remove(); } else { b.dataset.seguro = '1'; b.textContent = '¿Seguro?'; } }))); caja.append(fig); } }, () => caja.append(nodo('p', { textContent: 'Este navegador no deja guardar fotos.' })));
  }

  _partidas(s) {
    const P = this.J.partidas, aviso = nodo('p', { clase: 'iu-nota', role: 'status', textContent: 'El progreso se guarda solo. Aquí puedes tener copias aparte. Las fotos y las opciones no se incluyen.' }), lista = nodo('ul', { clase: 'iu-lista' });
    const seguro = (t, f) => boton(t, (e) => { const b = e.target; if (b.dataset.seguro) f(); else { b.dataset.seguro = '1'; b.textContent = '¿Seguro?'; } }), carga = (f) => { try { f(); } catch (e) { aviso.textContent = e.message; } }, pinta = () => lista.replaceChildren(...P.lista().map((p, i) => { const guarda = () => { try { P.guarda(i + 1); aviso.textContent = `Partida guardada en la ranura ${i + 1}.`; this.J.son.ui('exito'); } catch { aviso.textContent = 'No hay espacio en el navegador.'; } rehace(lista, pinta); }; return nodo('li', {}, nodo('div', {}, nodo('strong', { textContent: `Ranura ${i + 1}` }), nodo('span', { textContent: p ? `${new Date(p.fecha).toLocaleString('es-EC', { dateStyle: 'medium', timeStyle: 'short', hour12: false })}: ${p.resumen.pct} % de las calles, ${cuantos(p.resumen.barrios, 'barrio')}, ${cuantos(p.resumen.lugares, 'lugar')}${Number.isFinite(p.resumen.dinero) ? ` · $${p.resumen.dinero} · ${p.resumen.misiones} misiones` : ''}${p.resumen.activa ? ' · ' + p.resumen.activa : ''}` : 'Vacía' })), p ? seguro('Reemplazar', guarda) : boton('Guardar', guarda), p ? seguro('Cargar', () => carga(() => P.carga(i + 1))) : null); })); pinta();
    const arch = nodo('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: async () => { const f = arch.files[0]; arch.value = ''; if (!f) return; try { const pon = await P.importa(f); aviso.replaceChildren('La partida del archivo reemplazará a la actual. ', boton('Reemplazar y cargar', () => carga(pon))); aviso.lastChild.focus(); } catch (e) { aviso.textContent = e.message; } } });
    s.append(nodo('h2', { textContent: 'Partidas' }), aviso, lista, nodo('h3', { textContent: 'Llevarla a otro equipo' }), nodo('p', { clase: 'iu-fila' }, boton('Descargar copia', () => P.exporta()), boton('Cargar desde un archivo', () => arch.click()), arch));
  }

  _personaje(s) {
    const J = this.J, W = 330, H = 440, lz = nodo('canvas', { width: W, height: H, clase: 'iu-figura', 'aria-label': 'Vista del personaje. Arrastra para girarlo' }), Q = J.persona, lado = nodo('div', {});
    const elige = (k) => { Q.k = k;
      if (k >= PRIMERO) { Q.cuerpo3d = false; c3.setAttribute('aria-pressed', 'false'); }
      alternativo.hidden = k >= PRIMERO;
      J.ponPersona(); }, lista = nodo('div', { clase: 'iu-elige', role: 'group', 'aria-label': 'Personaje' }, ...PERSONAJES.map(([k, n]) => boton(n, (e) => { for (const b of lista.children) b.setAttribute('aria-pressed', String(b === e.target)); J.son.ui('mover'); elige(k); colores(); }, { 'aria-pressed': String(k === Q.k) })));
    const col = nodo('div', {}), colores = () => { col.replaceChildren(); if (Q.k >= PRIMERO) col.append(nodo('p', { clase: 'iu-nota', textContent: 'Este vecino tiene ropa propia y esqueleto articulado.' }));
      else if (![3, 4, 5, 6].includes(Q.k)) col.append(nodo('h3', { textContent: 'Prenda de arriba' }), muestras(ROPA_A, Q.ropa[0], 'Color de arriba', (c) => { Q.ropa[0] = c; J.ponPersona(); }), nodo('h3', { textContent: 'Prenda de abajo' }), muestras(ROPA_B, Q.ropa[1], 'Color de abajo', (c) => { Q.ropa[1] = c; J.ponPersona(); })); }; colores();
    const modo = nodo('div', { clase: 'iu-elige' }, ...[['Quieto', 0], ['Caminar', 1.4], ['Correr', 5.8]].map(([n, v]) => boton(n, (e) => { this.vel = v; for (const b of modo.children) b.setAttribute('aria-pressed', String(b === e.target)); }, { 'aria-pressed': String(v === 0) })));
    const c3 = boton('Cuerpo 3D articulado', async () => { c3.disabled = true; await J.ponCuerpo(!Q.cuerpo3d); c3.disabled = false; c3.setAttribute('aria-pressed', String(Q.cuerpo3d)); J.son.ui('mover'); }, { 'aria-pressed': String(!!Q.cuerpo3d) });
    const alternativo = nodo('div', { hidden: Q.k >= PRIMERO }, nodo('h3', { textContent: 'Al caminar' }),
      nodo('div', { clase: 'iu-elige' }, c3),
      nodo('p', { clase: 'iu-nota', textContent: 'Sustituye a tu personaje por uno con mochila y bufanda que se mueve con el viento. No usa las prendas de arriba.' }));
    lado.append(lista, col, nodo('h3', { textContent: 'Vista' }), modo, alternativo);
    s.append(nodo('h2', { textContent: 'Personaje' }), nodo('div', { clase: 'iu-dos' }, lz, lado));
    this.vel = 0;
    this._vista(lz, W, H);
  }
  /** Dibuja el personaje girando, con el mismo material del juego. */
  async _vista(lz, W, H) {
    const J = this.J, R = J.R, x = lz.getContext('2d'); if (!this.v) {
      const E = new THREE.Scene(), C = new THREE.PerspectiveCamera(27, W / H, .1, 20), f = new Figuras(E); E.background = new THREE.Color(0x24427c); E.add(new THREE.HemisphereLight(0xdfe9ff, 0x5a5148, 1.7)); const l = new THREE.DirectionalLight(0xfff0da, 2.6); l.position.set(-2, 3, -4); E.add(l); const l2 = new THREE.DirectionalLight(0x9fc0ff, 1.1); l2.position.set(3, 2, 3); E.add(l2); const piso = new THREE.Mesh(new THREE.CircleGeometry(.62, 40), new THREE.MeshLambertMaterial({ color: 0x35599f })); piso.rotation.x = -Math.PI / 2; E.add(piso);
      this.v = { E, C, f, g: .35, rt: new THREE.WebGLRenderTarget(W, H, { samples: 4 }), px: new Uint8Array(W * H * 4), p: { x: 0, y: 0, z: 0, rumbo: 0, fase: 0, amp: 0, corre: 0, inc: 0 } }; C.position.set(0, 1.12, -4.25); C.lookAt(0, .90, 0); this.v.listo = f.cargar();
    }
    const v = this.v, T = new Uint8ClampedArray(256); for (let i = 0; i < 256; i++) { const c = i / 255; T[i] = 255 * (c < .0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - .055); }
    await v.listo; if (!lz.isConnected || lz.closest('[hidden]')) return; let ant = performance.now(), tira = 0; lz.onpointerdown = (e) => { tira = 1; lz.setPointerCapture(e.pointerId); }; lz.onpointerup = () => { tira = 0; }; lz.onpointermove = (e) => { if (tira) v.g -= e.movementX * .012; };
    const im = x.createImageData(W, H), pinta = (t) => {
      this.cuadro = requestAnimationFrame(pinta); if (t - ant < 30) return; const dt = Math.min(.1, (t - ant) / 1000); ant = t; const p = v.p; p.k = J.persona.k; p.ropa = J.persona.ropa; if (!tira) v.g += dt * .35; p.rumbo = v.g; p.v = (p.v || 0) + (this.vel - (p.v || 0)) * Math.min(1, dt * 5); andares(p, dt); v.f.empieza(); v.f.pon(p, true); v.f.termina();
      const a = R.getRenderTarget(), som = R.shadowMap.autoUpdate; R.shadowMap.autoUpdate = false; R.setRenderTarget(v.rt); R.render(v.E, v.C); R.readRenderTargetPixels(v.rt, 0, 0, W, H, v.px); R.setRenderTarget(a); R.shadowMap.autoUpdate = som; const d = im.data, q = v.px; for (let j = 0; j < H; j++) for (let i = 0, o = (H - 1 - j) * W * 4, n = j * W * 4; i < W; i++, o += 4, n += 4) { d[n] = T[q[o]]; d[n + 1] = T[q[o + 1]]; d[n + 2] = T[q[o + 2]]; d[n + 3] = 255; } x.putImageData(im, 0, 0);
    }; this.cuadro = requestAnimationFrame(pinta);
  }
}
export { MODELOS };
