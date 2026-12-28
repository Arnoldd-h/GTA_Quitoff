// ClimaTools: modelo atmosférico real para Quito (2.800+ m s.n.m.).
// Calcula temperatura, presión barométrica, humedad, punto de rocío, densidad del aire y viento.

const COTA_BASE = 2800;       // Quito: y = 0 equivale a 2.800 m s.n.m.
const P0 = 101325;            // Presión estándar a nivel del mar (Pa)
const T0 = 288.15;            // Temperatura estándar a nivel del mar (K)
const L_ISA = 0.0065;         // Gradiente térmico vertical (K/m)
const G_ISA = 9.80665;
const R_AIRE = 287.058;       // Constante específica aire seco (J/(kg·K))
const R_VAPOR = 461.495;      // Constante específica vapor de agua (J/(kg·K))
const RHO_MAR = 1.225;        // Densidad estándar a nivel del mar (kg/m³)

export class ClimaTools {
  constructor() {
    this.tiempo = 0;
    this.datos = {
      altitud: COTA_BASE,
      tempC: 16.0,
      presionHPa: 726.0,
      humedad: 55,
      rocioC: 7.0,
      densidadAire: 0.89,
      densidadRel: 0.89 / RHO_MAR,
      vientoX: 1.2,
      vientoZ: 0.6,
      vientoVel: 1.34,
    };
  }

  /**
   * Actualiza los parámetros atmosféricos según altura, hora, lluvia y clima activo.
   * @param {number} dt Delta de tiempo (s)
   * @param {number} altY Altura local del jugador (y sobre 2.800 m)
   * @param {number} hora Hora del día (0..24)
   * @param {number} lluvia Intensidad de lluvia (0..1)
   * @param {object|null} clima Estado interpolado de WeatherSystem
   * @param {object|null} real Tiempo de juego/clima.js {temp en °C, viento en km/h}; con el, temperatura y viento salen de los datos historicos
   */
  actualizar(dt, altY = 0, hora = 12, lluvia = 0, clima = null, real = null) {
    this.tiempo += Math.max(0, dt || 0);
    const altitud = Math.max(1500, Math.min(4800, COTA_BASE + (Number.isFinite(altY) ? altY : 0)));

    // Ciclo térmico diario ecuatorial en Quito (~8.5 °C madrugada a ~20.5 °C mediodía)
    const fase = ((hora - 14.2) / 24) * Math.PI * 2;
    const cicloDia = Math.cos(fase); // +1 a las 14:12, -1 a las 02:12
    const tempBase = 14.5 + cicloDia * 5.8;

    // Ajuste térmico por altura relativa a 2800 m y condiciones de nubosidad/lluvia
    const nub = clima?.activo ? (clima.nubosidad ?? 0.35) : (0.25 + lluvia * 0.65);
    const ajusteAltura = -(altitud - COTA_BASE) * L_ISA;
    const ajusteClima = -nub * 2.6 - lluvia * 3.4;
    const tempObj = real ? real.temp + ajusteAltura : tempBase + ajusteAltura + ajusteClima;

    // Humedad relativa (0..100 %)
    const humBase = 54 - cicloDia * 18;
    const nieblaDensa = clima?.activo ? Math.min(1, Math.max(0, ((clima.niebla ?? 0) - 0.001) / 0.004)) : 0;
    const humObj = Math.max(30, Math.min(99, humBase + nub * 22 + lluvia * 28 + nieblaDensa * 32));

    // Presión barométrica ISA con caída ligera en tormenta/baja presión
    const presionISA = P0 * Math.pow(1 - (L_ISA * altitud) / T0, (G_ISA / (R_AIRE * L_ISA)));
    const presionPa = presionISA - lluvia * 750 - nub * 220;

    // Presión de saturación (Tetens) para calcular densidad real del aire húmedo
    const tempK = tempObj + 273.15;
    const esPa = 610.78 * Math.exp((17.27 * tempObj) / (tempObj + 237.3));
    const pvPa = (humObj / 100) * esPa;
    const pdPa = Math.max(1000, presionPa - pvPa);
    const densidadObj = pdPa / (R_AIRE * tempK) + pvPa / (R_VAPOR * tempK);

    // Punto de rocío (Magnus)
    const gamma = Math.log(Math.max(0.01, humObj / 100)) + (17.27 * tempObj) / (237.3 + tempObj);
    const rocioObj = (237.3 * gamma) / (17.27 - gamma);

    // Viento dinámico según clima y ráfagas suaves
    const baseViento = real ? real.viento / 3.6 : 1.4 + lluvia * 7.2 + nub * 1.8;
    const rafaga = Math.sin(this.tiempo * 0.45) * 0.35 + Math.cos(this.tiempo * 1.13) * 0.2;
    const angViento = 0.65 + Math.sin(this.tiempo * 0.09) * 0.45;
    const velV = Math.max(0.3, baseViento + rafaga * (1 + lluvia * 2.5));
    const vxObj = Math.cos(angViento) * velV;
    const vzObj = Math.sin(angViento) * velV;

    // Suavizado exponencial
    const a = dt > 0 ? 1 - Math.exp(-dt * 2.5) : 1;
    const d = this.datos;
    d.altitud += (altitud - d.altitud) * a;
    d.tempC += (tempObj - d.tempC) * a;
    d.presionHPa += (presionPa / 100 - d.presionHPa) * a;
    d.humedad += (humObj - d.humedad) * a;
    d.rocioC += (rocioObj - d.rocioC) * a;
    d.densidadAire += (densidadObj - d.densidadAire) * a;
    d.densidadRel = d.densidadAire / RHO_MAR;
    d.vientoX += (vxObj - d.vientoX) * a;
    d.vientoZ += (vzObj - d.vientoZ) * a;
    d.vientoVel = Math.hypot(d.vientoX, d.vientoZ);

    return d;
  }
}
