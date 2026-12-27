// Sparks: thin slivers of hot metal that fly, fall, bounce once off the floor
// and burn out. One instanced mesh holds all of them.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

export interface Sparks {
  /** Throws `count` sparks from a point. dx, dy, dz is the way most of them go; spread is how far they stray. */
  burst(x: number, y: number, z: number, count: number, color: THREE.Color, dx: number, dy: number, dz: number, spread: number): void;
  clear(): void;
  update(dt: number): void;
}

const MOST = 520;

export function createSparks(kit: Kit, scene: THREE.Scene): Sparks {
  const material = new THREE.MeshBasicMaterial({ color: 0xffffff, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false });
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), material, MOST);
  mesh.frustumCulled = false;
  mesh.count = 0;
  scene.add(mesh);

  const at = new Float32Array(MOST * 3);
  const going = new Float32Array(MOST * 3);
  const life = new Float32Array(MOST);
  const full = new Float32Array(MOST);
  const tint = new Float32Array(MOST * 3);
  let next = 0;

  const place = new THREE.Object3D();
  const ahead = new THREE.Vector3();
  const shade = new THREE.Color();
  mesh.setColorAt(0, shade);

  return {
    burst(x, y, z, count, color, dx, dy, dz, spread) {
      const share = kit.quality === 'high' ? 1 : kit.quality === 'medium' ? 0.65 : 0.4;
      const made = Math.max(1, Math.round(count * share));
      for (let n = 0; n < made; n += 1) {
        const i = next;
        next = (next + 1) % MOST;
        const speed = 0.35 + Math.random() * 0.9;
        const around = Math.random() * Math.PI * 2;
        const up = Math.random() * 2 - 1;
        const flat = Math.sqrt(1 - up * up);
        at[i * 3] = x; at[i * 3 + 1] = y; at[i * 3 + 2] = z;
        going[i * 3] = dx * speed + Math.cos(around) * flat * spread * (0.4 + Math.random());
        going[i * 3 + 1] = dy * speed + up * spread * (0.4 + Math.random());
        going[i * 3 + 2] = dz * speed + Math.sin(around) * flat * spread * (0.4 + Math.random());
        full[i] = 0.3 + Math.random() * 0.55;
        life[i] = full[i];
        const white = Math.random() * 0.6;
        tint[i * 3] = color.r + white; tint[i * 3 + 1] = color.g + white * 0.8; tint[i * 3 + 2] = color.b + white * 0.5;
      }
    },
    clear() { life.fill(0); mesh.count = 0; },
    update(dt) {
      let shown = 0;
      for (let i = 0; i < MOST; i += 1) {
        if (life[i] <= 0) continue;
        life[i] -= dt;
        if (life[i] <= 0) continue;
        going[i * 3 + 1] -= 13 * dt;
        for (let axis = 0; axis < 3; axis += 1) at[i * 3 + axis] += going[i * 3 + axis] * dt;
        if (at[i * 3 + 1] < 0.03 && going[i * 3 + 1] < 0) {
          at[i * 3 + 1] = 0.03;
          going[i * 3 + 1] *= -0.4;
          going[i * 3] *= 0.6;
          going[i * 3 + 2] *= 0.6;
        }
        const left = life[i] / full[i];
        ahead.set(going[i * 3], going[i * 3 + 1], going[i * 3 + 2]);
        const speed = ahead.length();
        place.position.set(at[i * 3], at[i * 3 + 1], at[i * 3 + 2]);
        ahead.add(place.position);
        place.lookAt(ahead);
        place.scale.set(0.03 * left + 0.008, 0.03 * left + 0.008, 0.05 + speed * 0.045);
        place.updateMatrix();
        mesh.setMatrixAt(shown, place.matrix);
        mesh.setColorAt(shown, shade.setRGB(tint[i * 3] * left * 2.4, tint[i * 3 + 1] * left * 2.4, tint[i * 3 + 2] * left * 2.4));
        shown += 1;
      }
      mesh.count = shown;
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    },
  };
}
