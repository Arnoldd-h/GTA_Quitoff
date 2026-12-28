// Cuerpo articulado del jugador a pie: carga assets/models/personaje.glb con sus animaciones o arma un modelo propio. El movimiento esta en personaje.js.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { BASE } from '../mundo/datos.js';
import { U } from '../mundo/ciudad.js';

const ALTURA_OBJETIVO = 1.75;
const TIEMPO_FADE = 0.22;

export class Personaje3D {
  constructor(escena) {
    this.escena = escena || null;
    this.raiz = new THREE.Group();
    this.raiz.visible = false;
    if (this.escena) this.escena.add(this.raiz);

    this.modelo = null;
    this.mixer = null;
    this.acciones = {};
    this.accionActual = null;
    this.estadoActual = null;
    this.esFallback = false;
    this.partes = null;
    this._fase = 0;
    this._uVelPie = { value: 0 };
    this.bufanda = null;
  }

  async cargar() {
    const loader = new GLTFLoader();
    try {
      const gltf = await loader.loadAsync(`${BASE}models/personaje.glb`);
      if (!gltf || !gltf.scene) throw new Error('GLTF inválido');
      this._configurarGLTF(gltf);
    } catch {
      console.info('[Personaje] assets/models/personaje.glb no encontrado, usando modelo fallback.');
      this._construirFallback();
    }
    return this;
  }

  _habilitarSombras(objeto) {
    objeto.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
  }

  _configurarGLTF(gltf) {
    const modelo = gltf.scene;
    this._habilitarSombras(modelo);

    modelo.updateMatrixWorld(true);
    let box = new THREE.Box3().setFromObject(modelo);
    const size = new THREE.Vector3();
    box.getSize(size);
    if (size.y > 0 && (size.y < 1.4 || size.y > 2.1)) {
      const escala = ALTURA_OBJETIVO / size.y;
      modelo.scale.multiplyScalar(escala);
    }

    modelo.updateMatrixWorld(true);
    box = new THREE.Box3().setFromObject(modelo);
    const centro = new THREE.Vector3();
    box.getCenter(centro);
    modelo.position.x -= centro.x;
    modelo.position.z -= centro.z;
    modelo.position.y -= box.min.y;

    this.raiz.add(modelo);
    this.modelo = modelo;
    this.esFallback = false;

    this.mixer = new THREE.AnimationMixer(modelo);
    const clips = Array.isArray(gltf.animations) ? gltf.animations : [];
    const buscar = (re) => clips.find((c) => re.test(c.name || ''));

    const clipIdle = buscar(/idle|stand|reposo|quieto/i) || clips[0] || null;
    const clipWalk = buscar(/walk|camina|andar/i) || null;
    const clipRun = buscar(/run|sprint|corre/i) || null;

    this.acciones = {};
    if (clipIdle) this.acciones.idle = this.mixer.clipAction(clipIdle);
    if (clipWalk) this.acciones.walk = this.mixer.clipAction(clipWalk);
    if (clipRun) this.acciones.run = this.mixer.clipAction(clipRun);

    if (this.acciones.idle) {
      this.acciones.idle.play();
      this.accionActual = this.acciones.idle;
      this.estadoActual = 'idle';
    }
  }

  _ruidoTela(mat, clave) {
    mat.onBeforeCompile = (s) => {
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', `#include <common>
          float pjH(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
          float pjN(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(pjH(i),pjH(i+vec2(1,0)),f.x),mix(pjH(i+vec2(0,1)),pjH(i+vec2(1,1)),f.x),f.y); }
          varying vec3 vPjPos;`)
        .replace('#include <color_fragment>', `#include <color_fragment>
          float pjF = pjN(vPjPos.xy*14.)*.55 + pjN(vPjPos.yz*26.)*.30 + pjN(vPjPos.xz*48.)*.15;
          diffuseColor.rgb *= (0.88 + 0.24 * pjF);`);
      s.vertexShader = s.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vPjPos;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvPjPos = transformed;');
    };
    mat.customProgramCacheKey = () => clave;
    return mat;
  }

  _construirFallback() {
    const modelo = new THREE.Group();

    // Materiales PBR físicos con sheen de tela, clearcoat en gafas y micro-ruido procedural
    const matChaqueta = this._ruidoTela(new THREE.MeshPhysicalMaterial({ color: 0x9b2226, roughness: 0.72, metalness: 0.04, sheen: 0.55, sheenRoughness: 0.72, sheenColor: new THREE.Color(0xc85552) }), 'pj_chaq');
    const matPantalon = this._ruidoTela(new THREE.MeshPhysicalMaterial({ color: 0x222a38, roughness: 0.84, metalness: 0.04, sheen: 0.35, sheenRoughness: 0.85, sheenColor: new THREE.Color(0x4a5b75) }), 'pj_pant');
    const matMochila = this._ruidoTela(new THREE.MeshPhysicalMaterial({ color: 0x3b352e, roughness: 0.78, metalness: 0.08, sheen: 0.3 }), 'pj_moch');
    const matBufanda = new THREE.MeshPhysicalMaterial({ color: 0x16428e, roughness: 0.85, metalness: 0.02, sheen: 0.6, side: THREE.DoubleSide });
    const matPiel = new THREE.MeshStandardMaterial({ color: 0xd9a077, roughness: 0.58, metalness: 0.02 });
    const matPelo = new THREE.MeshStandardMaterial({ color: 0x1e1a18, roughness: 0.82, metalness: 0.06 });
    const matZapato = new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.45, metalness: 0.14 });
    const matGafas = new THREE.MeshPhysicalMaterial({ color: 0x0b0e14, roughness: 0.08, metalness: 0.6, clearcoat: 1.0, clearcoatRoughness: 0.06 });

    // Torso orgánico con pivote en cintura (y = 0.88)
    const torsoY = 0.88;
    const torso = new THREE.Group();
    torso.position.set(0, torsoY, 0);

    const pecho = new THREE.Mesh(new THREE.CapsuleGeometry(0.175, 0.28, 8, 16), matChaqueta);
    pecho.scale.set(1.12, 1.0, 0.72);
    pecho.position.set(0, 0.31, 0);
    torso.add(pecho);

    const cadera = new THREE.Mesh(new THREE.SphereGeometry(0.165, 16, 12), matPantalon);
    cadera.scale.set(1.10, 0.68, 0.76);
    cadera.position.set(0, 0.04, 0);
    torso.add(cadera);

    const cuello = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.064, 0.10, 14), matPiel);
    cuello.position.set(0, 0.60, 0);
    torso.add(cuello);

    // Mochila ergonómica compacta en la espalda
    const mochila = new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.22, 6, 12), matMochila);
    mochila.scale.set(1.22, 1.0, 0.66);
    mochila.position.set(0, 0.32, -0.155);
    torso.add(mochila);

    // Bufanda / cinta de tela reactiva al viento y al movimiento (vertex shader cloth simulation)
    const gBuf = new THREE.PlaneGeometry(0.17, 0.46, 5, 10);
    gBuf.translate(0, -0.23, 0);
    matBufanda.onBeforeCompile = (s) => {
      s.uniforms.uTiempo = U.tiempo;
      s.uniforms.uViento = U.viento;
      s.uniforms.uVelPie = this._uVelPie;
      s.uniforms.uCalidadFx = U.calidadFx;
      s.vertexShader = s.vertexShader
        .replace('#include <common>', '#include <common>\nuniform float uTiempo, uVelPie, uCalidadFx;\nuniform vec2 uViento;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          float p = 1.0 - uv.y;
          float w = p * p;
          if (uCalidadFx >= 1.5) {
            float vM = length(uViento) + uVelPie * 1.4 + 0.6;
            float f = 3.2 + min(vM, 12.0) * 0.42;
            float sw = sin(uTiempo * f - p * 4.5 + uv.x * 2.0) * (0.04 + vM * 0.015);
            transformed.z -= (0.03 + clamp(uVelPie * 0.035, 0.0, 0.28) + abs(sw)) * w;
            transformed.x += sw * 1.1 * w + sin(uTiempo * 2.4) * 0.015 * p;
            transformed.y += abs(transformed.z) * 0.22 * p;
          }`);
    };
    matBufanda.customProgramCacheKey = () => 'pj_bufanda_cloth';
    const bufanda = new THREE.Mesh(gBuf, matBufanda);
    bufanda.position.set(0.03, 0.56, -0.11);
    bufanda.rotation.x = 0.25;
    torso.add(bufanda);
    this.bufanda = bufanda;

    // Cabeza (~1.50m a 1.75m)
    const cabeza = new THREE.Group();
    cabeza.position.set(0, 0.63, 0);

    const craneo = new THREE.Mesh(new THREE.SphereGeometry(0.118, 20, 16), matPiel);
    craneo.scale.set(0.95, 1.06, 0.98);
    craneo.position.set(0, 0.125, 0);
    cabeza.add(craneo);

    const pelo = new THREE.Mesh(
      new THREE.SphereGeometry(0.123, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.58),
      matPelo
    );
    pelo.scale.set(0.96, 1.05, 1.0);
    pelo.position.set(0, 0.128, -0.008);
    cabeza.add(pelo);

    const gafas = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.036, 0.034), matGafas);
    gafas.position.set(0, 0.135, 0.104);
    cabeza.add(gafas);

    torso.add(cabeza);

    // Brazos articulados (hombro -> brazo -> codo -> antebrazo -> mano)
    const crearBrazo = (lado) => {
      const pivote = new THREE.Group();
      pivote.position.set(lado * 0.235, 0.50, 0);

      const hombro = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), matChaqueta);
      pivote.add(hombro);

      const brazo = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.19, 6, 12), matChaqueta);
      brazo.position.set(0, -0.14, 0);
      pivote.add(brazo);

      const codo = new THREE.Group();
      codo.position.set(0, -0.27, 0);
      const antebrazo = new THREE.Mesh(new THREE.CapsuleGeometry(0.044, 0.18, 6, 12), matChaqueta);
      antebrazo.position.set(0, -0.12, 0);
      codo.add(antebrazo);

      const mano = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 10), matPiel);
      mano.position.set(0, -0.26, 0);
      codo.add(mano);

      pivote.add(codo);
      pivote.userData.codo = codo;
      return pivote;
    };

    const brazoIzq = crearBrazo(-1);
    const brazoDer = crearBrazo(1);
    torso.add(brazoIzq, brazoDer);
    modelo.add(torso);

    // Piernas articuladas (cadera -> muslo -> rodilla -> pantorrilla -> zapato; suela en y = 0)
    const crearPierna = (lado) => {
      const pivote = new THREE.Group();
      pivote.position.set(lado * 0.098, 0.88, 0);

      const muslo = new THREE.Mesh(new THREE.CapsuleGeometry(0.074, 0.29, 6, 12), matPantalon);
      muslo.position.set(0, -0.20, 0);
      pivote.add(muslo);

      const rodilla = new THREE.Group();
      rodilla.position.set(0, -0.42, 0);
      const pantorrilla = new THREE.Mesh(new THREE.CapsuleGeometry(0.060, 0.27, 6, 12), matPantalon);
      pantorrilla.position.set(0, -0.18, 0);
      rodilla.add(pantorrilla);

      const zapato = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.12, 6, 10), matZapato);
      zapato.rotation.x = Math.PI / 2;
      zapato.scale.set(1.12, 1.0, 0.72);
      zapato.position.set(0, -0.422, 0.042);
      rodilla.add(zapato);

      pivote.add(rodilla);
      pivote.userData.rodilla = rodilla;
      return pivote;
    };

    const piernaIzq = crearPierna(-1);
    const piernaDer = crearPierna(1);
    modelo.add(piernaIzq, piernaDer);

    this._habilitarSombras(modelo);
    this.raiz.add(modelo);
    this.modelo = modelo;
    this.esFallback = true;
    this.estadoActual = 'idle';
    this.partes = { cabeza, torso, brazoIzq, brazoDer, piernaIzq, piernaDer, torsoY };
  }

  transicionar(nombre) {
    if (!this.mixer) return;
    const siguiente =
      this.acciones[nombre] ||
      (nombre === 'run' ? this.acciones.walk : null) ||
      this.acciones.idle ||
      null;
    if (!siguiente) return;
    if (siguiente === this.accionActual) {
      this.estadoActual = nombre;
      return;
    }

    siguiente.reset();
    siguiente.setEffectiveTimeScale(1);
    siguiente.setEffectiveWeight(1);
    siguiente.play();
    if (this.accionActual) {
      this.accionActual.crossFadeTo(siguiente, TIEMPO_FADE, true);
    }
    this.accionActual = siguiente;
    this.estadoActual = nombre;
  }

  _animarFallback(dt, estado, v) {
    const { cabeza, torso, brazoIzq, brazoDer, piernaIzq, piernaDer, torsoY } = this.partes;
    const k = Math.min(1, dt * 12);

    if (estado === 'idle') {
      this._fase += dt * 2.2;
      const resp = Math.sin(this._fase) * 0.008;
      piernaIzq.rotation.x += (0 - piernaIzq.rotation.x) * k;
      piernaDer.rotation.x += (0 - piernaDer.rotation.x) * k;
      brazoIzq.rotation.x += (0 - brazoIzq.rotation.x) * k;
      brazoDer.rotation.x += (0 - brazoDer.rotation.x) * k;
      if (piernaIzq.userData.rodilla) piernaIzq.userData.rodilla.rotation.x += (0 - piernaIzq.userData.rodilla.rotation.x) * k;
      if (piernaDer.userData.rodilla) piernaDer.userData.rodilla.rotation.x += (0 - piernaDer.userData.rodilla.rotation.x) * k;
      if (brazoIzq.userData.codo) brazoIzq.userData.codo.rotation.x += (-0.12 - brazoIzq.userData.codo.rotation.x) * k;
      if (brazoDer.userData.codo) brazoDer.userData.codo.rotation.x += (-0.12 - brazoDer.userData.codo.rotation.x) * k;
      torso.rotation.x += (0 - torso.rotation.x) * k;
      torso.position.y += (torsoY + resp - torso.position.y) * k;
      cabeza.rotation.y += (Math.sin(this._fase * 0.45) * 0.04 - cabeza.rotation.y) * k;
    } else {
      const corre = estado === 'run';
      const freq = corre ? v * 2.4 : v * 3.1;
      this._fase += dt * freq;

      const ampPierna = corre ? 0.88 * Math.min(1.15, v / 5.5) : 0.55 * Math.min(1, v / 2.3);
      const ampBrazo = corre ? 0.82 * Math.min(1.15, v / 5.5) : 0.45 * Math.min(1, v / 2.3);
      const s = Math.sin(this._fase);
      const rebote = (0.5 - 0.5 * Math.cos(this._fase * 2.0)) * (corre ? 0.028 : 0.012);

      piernaIzq.rotation.x += (s * ampPierna - piernaIzq.rotation.x) * k;
      piernaDer.rotation.x += (-s * ampPierna - piernaDer.rotation.x) * k;
      brazoIzq.rotation.x += (-s * ampBrazo - brazoIzq.rotation.x) * k;
      brazoDer.rotation.x += (s * ampBrazo - brazoDer.rotation.x) * k;
      // Flexión natural de rodillas y codos en fase de zancada
      if (piernaIzq.userData.rodilla) piernaIzq.userData.rodilla.rotation.x += (Math.max(0, -s) * (corre ? 1.05 : 0.55) - piernaIzq.userData.rodilla.rotation.x) * k;
      if (piernaDer.userData.rodilla) piernaDer.userData.rodilla.rotation.x += (Math.max(0, s) * (corre ? 1.05 : 0.55) - piernaDer.userData.rodilla.rotation.x) * k;
      if (brazoIzq.userData.codo) brazoIzq.userData.codo.rotation.x += (-(corre ? 1.15 : 0.35) - Math.max(0, s) * 0.35 - brazoIzq.userData.codo.rotation.x) * k;
      if (brazoDer.userData.codo) brazoDer.userData.codo.rotation.x += (-(corre ? 1.15 : 0.35) - Math.max(0, -s) * 0.35 - brazoDer.userData.codo.rotation.x) * k;
      torso.rotation.x += ((corre ? 0.14 : 0.04) - torso.rotation.x) * k;
      torso.position.y += (torsoY + rebote - torso.position.y) * k;
      cabeza.rotation.y += (0 - cabeza.rotation.y) * k;
    }

    this.estadoActual = estado;
  }

  actualizar(dt, pie, ocultar) {
    if (!pie || ocultar) {
      this.raiz.visible = false;
      return;
    }

    this.raiz.visible = true;
    this.raiz.position.set(pie.x, pie.y + (pie.salto || 0), pie.z);
    this.raiz.rotation.y = -pie.rumbo + Math.PI;

    const v = pie.v || 0;
    this._uVelPie.value = v;
    if (this.bufanda) this.bufanda.castShadow = U.calidadFx.value >= 2.5;
    let estado = 'idle';
    let timeScale = 1;

    if (v < 0.25) {
      estado = 'idle';
      timeScale = 1;
    } else if (v < 3.8) {
      estado = 'walk';
      const t = Math.max(0, Math.min(1, (v - 0.25) / (3.8 - 0.25)));
      timeScale = 0.7 + t * (1.4 - 0.7);
    } else {
      estado = 'run';
      const t = Math.max(0, Math.min(1, (v - 3.8) / (6.5 - 3.8)));
      timeScale = 0.85 + t * (1.35 - 0.85);
    }

    if (this.mixer) {
      if (this.estadoActual !== estado) {
        this.transicionar(estado);
      }
      if (this.accionActual) {
        this.accionActual.setEffectiveTimeScale(timeScale);
      }
      this.mixer.update(dt);
    } else if (this.esFallback && this.partes) {
      this._animarFallback(dt, estado, v);
    }
  }
}
