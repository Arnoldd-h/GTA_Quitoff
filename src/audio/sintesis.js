// Piezas de síntesis compartidas por los efectos y la radio.
export const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);

export function ruido(ctx, segundos = 2, rosa = false) {
  const b = ctx.createBuffer(1, Math.round(ctx.sampleRate * segundos), ctx.sampleRate);
  const d = b.getChannelData(0);
  let a = 0, m = 0, l = 0;
  for (let i = 0; i < d.length; i++) {
    const w = Math.random() * 2 - 1;
    if (!rosa) { d[i] = w; continue; }
    a = 0.997 * a + 0.03 * w; m = 0.963 * m + 0.1 * w; l = 0.57 * l + 0.35 * w;
    d[i] = (a + m + l) * 0.55;
  }
  return b;
}

export function ganancia(ctx, valor, destino) {
  const g = ctx.createGain();
  g.gain.value = valor;
  if (destino) g.connect(destino);
  return g;
}

export function filtro(ctx, tipo, f, q, destino) {
  const n = ctx.createBiquadFilter();
  n.type = tipo;
  n.frequency.value = f;
  n.Q.value = q;
  if (destino) n.connect(destino);
  return n;
}

export function saturador(ctx, fuerza, destino) {
  const n = ctx.createWaveShaper(), c = new Float32Array(1024);
  for (let i = 0; i < 1024; i++) c[i] = Math.tanh(((i / 511.5) - 1) * fuerza);
  n.curve = c;
  if (destino) n.connect(destino);
  return n;
}

// Rodadura: cuánto suena cada superficie según lo que pisa cada rueda. Solo cuentas, para poder probarla sin sonido.
// pisa: capa de suelo bajo las cuatro ruedas, o null en el aire. 2 adoquín; 4 lote, 5 césped, 6 tierra; lo demás, liso.
export function rodadura(pisa, kmh, mojado = 0) {
  const s = { liso: 0, adoquin: 0, campo: 0, agua: 0, juntas: 8 }, sube = (a, b) => Math.max(0, Math.min(1, (kmh - a) / (b - a)));
  if (!pisa) return s;
  for (const c of pisa) s[c === 2 ? 'adoquin' : c >= 4 && c <= 6 ? 'campo' : 'liso'] += 0.25;
  s.agua = mojado * (s.liso + s.adoquin) * sube(12, 85);
  s.liso *= sube(0, 90) * (1 - 0.4 * mojado);
  s.adoquin *= sube(2, 48);
  s.campo *= sube(3, 45);
  s.juntas = Math.max(8, Math.min(62, kmh / 3.6 / 0.24));        // una junta cada 24 cm
  return s;
}

// Bucle de ruido permanente con ganancia propia (empieza en silencio).
export function bucle(ctx, buffer, destino, desfase = 0) {
  const g = ganancia(ctx, 0, destino);
  const s = ctx.createBufferSource();
  s.buffer = buffer;
  s.loop = true;
  s.start(0, desfase % buffer.duration);
  return { entrada: s, g };
}

// Nota con envolvente. Los nodos se liberan solos al terminar el oscilador.
export function tono(ctx, destino, { f, t, dur, g, onda = 'sine', ataque = 0.005, caida = 0.08, desafino = 0, hasta = 0 }) {
  const o = ctx.createOscillator(), e = ctx.createGain();
  if (typeof onda === 'string') o.type = onda; else o.setPeriodicWave(onda);
  o.frequency.setValueAtTime(f, t);
  if (hasta) o.frequency.exponentialRampToValueAtTime(hasta, t + dur);
  o.detune.value = desafino;
  e.gain.setValueAtTime(0.0001, t);
  e.gain.linearRampToValueAtTime(g, t + ataque);
  e.gain.setValueAtTime(g, Math.max(t + ataque, t + dur - caida));
  e.gain.exponentialRampToValueAtTime(0.0001, t + dur + caida);
  o.connect(e).connect(destino);
  o.start(t);
  o.stop(t + dur + caida + 0.02);
  return o;
}

// Golpe de ruido filtrado: cajas, platillos, güira, pasos, choques.
export function chasquido(ctx, buffer, destino, { t, dur, g, f, q = 1, tipo = 'bandpass', hasta = 0, ataque = 0.001 }) {
  const s = ctx.createBufferSource(), n = filtro(ctx, tipo, f, q), e = ctx.createGain();
  s.buffer = buffer;
  if (hasta) { n.frequency.setValueAtTime(f, t); n.frequency.exponentialRampToValueAtTime(hasta, t + dur); }
  e.gain.setValueAtTime(0.0001, t);
  e.gain.linearRampToValueAtTime(g, t + ataque);
  e.gain.exponentialRampToValueAtTime(0.0001, t + ataque + dur);
  s.connect(n).connect(e).connect(destino);
  s.start(t, Math.random() * (buffer.duration - 0.6), dur + 0.1);
}

// Cuerda pulsada (Karplus-Strong) precalculada: guitarra de nailon o acero según `brillo`.
export function cuerda(ctx, midi, segundos, brillo) {
  const sr = ctx.sampleRate, n = Math.round(sr * segundos), b = ctx.createBuffer(1, n, sr), d = b.getChannelData(0);
  const N = Math.round(sr / hz(midi) - 0.5), anillo = new Float32Array(N);
  let previo = 0;
  for (let i = 0; i < N; i++) { previo += ((Math.random() * 2 - 1) - previo) * brillo; anillo[i] = previo; }
  for (let i = 0, k = 0, u = 0; i < n; i++) {
    const v = anillo[k], s = anillo[(k + 1) % N];
    anillo[k] = 0.4985 * (v + s);
    k = (k + 1) % N;
    u = v;
    d[i] = u * Math.min(1, (n - i) / (sr * 0.05));
  }
  let pico = 0;
  for (let i = 0; i < n; i++) pico = Math.max(pico, Math.abs(d[i]));
  for (let i = 0; i < n; i++) d[i] /= pico;
  b.raiz = midi - 12 * Math.log2((N + 0.5) * hz(midi) / sr);   // afinación real del buffer
  return b;
}

// Azar repetible: cada tema de la radio nace de una semilla.
export function azar(semilla) {
  let s = semilla >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
