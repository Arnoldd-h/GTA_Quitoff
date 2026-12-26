// Página "así se hizo": luz de día o de noche, papeles sueltos, comparaciones con el taxi y la línea del trole.
(() => {
  const raiz = document.documentElement;
  const $ = (q, en = document) => en.querySelector(q);
  const $$ = (q, en = document) => [...en.querySelectorAll(q)];
  const quieto = matchMedia('(prefers-reduced-motion: reduce)');
  const entre = (v, a, b) => Math.max(a, Math.min(b, v));
  const dibujo = (id, clase) => `<svg class="${clase}" viewBox="${$('#' + id).getAttribute('viewBox')}" aria-hidden="true">${$('#' + id).innerHTML}</svg>`;

  /* ---------- Día y noche ---------- */

  const luz = $('.luz');
  const rotular = () => { luz.textContent = raiz.dataset.luz === 'noche' ? 'Hacer de día' : 'Hacer de noche'; };
  luz.addEventListener('click', () => {
    raiz.dataset.luz = raiz.dataset.luz === 'noche' ? 'dia' : 'noche';
    try { localStorage.setItem('quito-luz', raiz.dataset.luz); } catch { /* sin almacenamiento: no se recuerda */ }
    rotular();
  });
  rotular();

  const hora = new Intl.DateTimeFormat('es-EC', { timeZone: 'America/Guayaquil', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
  const hm = $('.reloj .hm'), seg = $('.reloj .seg');
  const marcar = () => {
    const [h, m, s] = hora.format(new Date()).split(':');
    hm.textContent = `${h}:${m}`;
    seg.textContent = `:${s}`;
  };
  marcar();
  setInterval(marcar, 1000);

  /* ---------- Papeles sueltos de la portada ---------- */

  const amplia = matchMedia('(min-width: 1100px)');
  const portada = $('.portada');
  for (const papel of $$('.suelto')) {
    let mx = 0, my = 0;
    const poner = (x, y) => { mx = x; my = y; papel.style.setProperty('--mx', `${x}px`); papel.style.setProperty('--my', `${y}px`); };
    papel.addEventListener('pointerdown', (e) => {
      if (!amplia.matches || e.button || e.target.closest('a')) return;
      e.preventDefault();
      papel.setPointerCapture(e.pointerId);
      papel.classList.add('va');
      const x0 = e.clientX - mx, y0 = e.clientY - my, p = portada.getBoundingClientRect(), r = papel.getBoundingClientRect();
      const lim = [mx + p.left - r.left, mx + p.right - r.right, my + p.top - r.top, my + p.bottom - r.bottom];
      const mover = (q) => poner(entre(q.clientX - x0, lim[0], lim[1]), entre(q.clientY - y0, lim[2], lim[3]));
      const soltar = () => {
        papel.classList.remove('va');
        papel.removeEventListener('pointermove', mover);
        papel.removeEventListener('pointerup', soltar);
        papel.removeEventListener('pointercancel', soltar);
      };
      papel.addEventListener('pointermove', mover);
      papel.addEventListener('pointerup', soltar);
      papel.addEventListener('pointercancel', soltar);
    });
    amplia.addEventListener('change', () => poner(0, 0));
  }

  /* ---------- Comparaciones: el taxi separa las dos imágenes ---------- */

  const cuerpo = document.body;
  const vistas = $$('.vista').map((v) => {
    const nombre = v.dataset.nombre, [izq, der] = (v.dataset.lados || 'foto,juego').split(',');
    v.insertAdjacentHTML('beforeend', `<div class="linea">${dibujo('taxi', 'taxi')}</div><input type="range" min="0" max="100" step="1">`);
    const mando = $('input', v);
    mando.setAttribute('aria-label', `${nombre}: comparar ${izq} y ${der}`);
    const inicio = +v.dataset.x || 50;   // cada taxi empieza sobre lo que hay que mirar
    let x = inicio, cuadro = 0;
    const poner = (n) => {
      n = entre(n, 0, 100);
      if (Math.abs(n - x) > .25) v.classList.toggle('atras', n < x);
      x = n;
      v.style.setProperty('--x', n.toFixed(2));
      v.classList.toggle('sin-foto', n < 20);
      v.classList.toggle('sin-juego', n > 80);
      mando.value = Math.round(n);
      mando.setAttribute('aria-valuetext', `${Math.round(n)} % ${izq}, ${100 - Math.round(n)} % ${der}`);
    };
    const parar = () => { cancelAnimationFrame(cuadro); cuadro = 0; };
    const andar = (hasta, ms) => {
      parar();
      if (quieto.matches) return poner(hasta);
      const desde = x, t0 = performance.now();
      const paso = (t) => {
        const k = entre((t - t0) / ms, 0, 1);
        poner(desde + (hasta - desde) * (k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2));
        if (k < 1) cuadro = requestAnimationFrame(paso);
      };
      cuadro = requestAnimationFrame(paso);
    };
    mando.addEventListener('input', () => { parar(); poner(+mando.value); });
    for (const t of ['keydown', 'blur']) mando.addEventListener(t, () => v.classList.remove('con-raton'));   // el marco de foco es para el teclado
    v.addEventListener('pointerdown', (e) => {
      if (cuerpo.classList.contains('lado-a-lado') || e.button) return;
      parar();
      const r = v.getBoundingClientRect(), dedo = e.pointerType === 'touch', x0 = e.clientX;
      const en = (q) => (q.clientX - r.left) / r.width * 100;
      let movio = !dedo;   // con el dedo se espera a saber si quiere bajar por la página o mover el taxi
      if (!dedo) { e.preventDefault(); v.classList.add('con-raton'); mando.focus({ preventScroll: true }); poner(en(e)); }
      v.setPointerCapture(e.pointerId);
      const mover = (q) => { if (movio || Math.abs(q.clientX - x0) > 6) { movio = true; poner(en(q)); } };
      const soltar = (q) => {
        if (q.type === 'pointerup' && !movio) andar(en(q), 450);
        v.removeEventListener('pointermove', mover);
        v.removeEventListener('pointerup', soltar);
        v.removeEventListener('pointercancel', soltar);
      };
      v.addEventListener('pointermove', mover);
      v.addEventListener('pointerup', soltar);
      v.addEventListener('pointercancel', soltar);
    });
    poner(inicio);
    return { v, poner, andar, inicio };
  });

  // La primera comparación enseña cómo se usa: el taxi entra una sola vez.
  if (vistas.length && !quieto.matches && 'IntersectionObserver' in window) {
    const { v, poner, andar, inicio } = vistas[0];
    let usada = false;
    v.addEventListener('pointerdown', () => { usada = true; }, { once: true });
    poner(7);
    v.classList.remove('atras');
    const ojo = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      ojo.disconnect();
      if (!usada) setTimeout(() => usada || andar(inicio, 2100), 350);
    }, { threshold: .55 });
    ojo.observe(v);
  }

  const modos = $$('.modo button');
  for (const b of modos) {
    b.addEventListener('click', () => {
      cuerpo.classList.toggle('lado-a-lado', b.dataset.modo === 'lado');
      for (const q of modos) q.setAttribute('aria-pressed', q === b);
    });
  }

  /* ---------- Cómo se hizo: siete paradas ---------- */

  const capas = $('.capas');
  if (capas) {
    const paradas = $$('li', capas), n = paradas.length;
    const nombres = paradas.map((li) => $('h3', li).textContent);
    const en = (k) => `${k / (n - 1) * 100}%`;
    capas.insertAdjacentHTML('beforeend', `<div class="recorrido"><div class="via">${nombres.map((t, k) => `<span class="parada" style="left:${en(k)}"></span><span class="nombre" style="left:${en(k)}">${t}</span>`).join('')}${dibujo('trole', 'trole')}<input type="range" min="1" max="${n}" value="1" step="1" aria-label="Capas de la ciudad"></div></div>`);
    const via = $('.via', capas), mando = $('input', via), boton = $('.seguir button');
    let va = -1, reloj = 0;
    const ir = (k) => {
      if (k === va) return;
      clearTimeout(reloj);
      paradas.forEach((li, i) => { li.classList.toggle('iba', i === va); li.classList.toggle('va', i === k); });
      reloj = setTimeout(() => paradas.forEach((li) => li.classList.remove('iba')), 620);
      va = k;
      via.style.setProperty('--p', k + 1);
      $$('.parada', via).forEach((p, i) => p.classList.toggle('pasada', i <= k));
      $$('.nombre', via).forEach((p, i) => p.classList.toggle('va', i === k));
      mando.value = k + 1;
      mando.setAttribute('aria-valuetext', nombres[k]);
      boton.textContent = k < n - 1 ? `Siguiente parada: ${nombres[k + 1].toLowerCase()}` : 'Volver a la primera parada';
    };
    mando.addEventListener('input', () => ir(mando.value - 1));
    boton.addEventListener('click', () => ir((va + 1) % n));
    ir(0);
  }
})();
