// Edificios emblematicos: lod0 cerca, lod1 lejos, colisiones propias.
import * as THREE from 'three';
import { glb } from './objetos.js';
import { json } from './datos.js';
import { U } from './ciudad.js';
import { texturasHitos } from './texturas.js';
import { patina, vidrioHito } from './acabado.js';
const RELIEVE = 'vec3 mapN; mapN.xy=texture2D(normalMap,vNormalMapUv).xy*2.-1.; mapN.z=sqrt(max(.1,1.-dot(mapN.xy,mapN.xy))); normal=normalize(tbn*mapN);';
export class Hitos {
  constructor(escena, suelo) { Object.assign(this, { escena, suelo }); this.l = []; this.luces = []; }
  async cargar(R, lista, avance) {
    const TX = await texturasHitos(R, ['muro', 'sillar', 'teja', 'pizarra', 'hormigon', 'cesped']);
    const inf = await json('modelos/hitos/hitos_info.json').catch(() => ({})); let n = 0;
    await Promise.all(lista.map(async (h) => {
      const g = await glb(`hitos/${h.k}.glb`); avance && avance(++n / lista.length); if (!g) return; const s = g.scene, y = this.suelo.relieve(h.x, h.z); s.position.set(h.x, y, h.z);
      const a = s.getObjectByName('lod0') || s, b = s.getObjectByName('lod1');
      s.traverse((o) => { if (!o.isMesh) return; const m = o.material, tx = TX[m.userData.tex] || {}, luz = /^luz_/.test(m.name), v = m.name === 'vidrio'; o.material = new THREE.MeshLambertMaterial({ name: m.name, color: m.color, map: tx.c || m.map, normalMap: tx.n || m.normalMap, vertexColors: !!o.geometry.attributes.color, side: m.side, emissive: luz ? 0xffc98a : m.emissive, emissiveIntensity: luz ? 0 : m.emissiveIntensity, transparent: m.transparent, opacity: m.opacity, alphaTest: m.alphaTest }); if (m.name === 'muro') o.material.color.multiplyScalar(1.7); /* cal: la sombra de contacto la dejaba gris */ if (luz) this.luces.push(o.material); else if (v) vidrioHito(o.material); else patina(o.material, { y, alto: (inf[h.k] || {}).alto || 20, relieve: tx.n ? RELIEVE : '' }); o.castShadow = o.receiveShadow = true; o.renderOrder = -2; o.matrixAutoUpdate = false; o.updateMatrix(); });
      if (b) b.traverse((o) => { o.castShadow = false; }); this.escena.add(s); const q = inf[h.k] || {}; let ra = 8; for (const p of q.colision || []) for (let i = 0; i < p.length; i += 2) ra = Math.max(ra, Math.hypot(p[i], p[i + 1])); this.l.push({ h, s, a, b, alto: q.alto || 20, radio: ra });
      for (const p of q.colision || []) { const P = new Float32Array(p.length); for (let i = 0; i < p.length; i += 2) { P[i] = p[i] + h.x; P[i + 1] = p[i + 1] + h.z; } this.suelo._ponPoligono(P, y - 8, y + (q.alto || 20), 'h_' + h.k, []); }
    }));
  }
  actualizar(c) { for (const t of this.l) { if (!t.b) continue; const d = Math.hypot(c.x - t.h.x, c.z - t.h.z) < 260 + t.alto * 5; t.a.visible = d; t.b.visible = !d; } for (const m of this.luces) m.emissiveIntensity = U.noche.value * 1.6; }
}
