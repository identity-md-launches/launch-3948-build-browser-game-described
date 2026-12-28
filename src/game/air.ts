// The air of the hall: embers rising off the furnace, light falling through
// high windows, a low haze, steam where hot metal meets something cold, and
// the burns it leaves on the floor.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { paneTexture, puffTexture, scorchTexture, seeded, shaftTexture } from './textures';

export interface Air {
  /** Steam: `count` puffs from a point, tinted, rising. */
  steam(x: number, y: number, z: number, count: number, color: THREE.Color, size: number): void;
  /** A burn that stays for a while. */
  scorch(x: number, z: number): void;
  clear(): void;
  /** heat: 0 to 1, how far the run has sped up. More embers fly. */
  update(dt: number, heat: number, camera: THREE.Camera): void;
}

const EMBERS = 240;
const PUFFS = 48;
const BURNS = 6;
const HAZE = 9;
const BURN_LASTS = 9;

export function createAir(kit: Kit, scene: THREE.Scene): Air {
  const random = seeded(101);

  // Embers.
  const places = new THREE.BufferAttribute(new Float32Array(EMBERS * 3), 3);
  const shades = new THREE.BufferAttribute(new Float32Array(EMBERS * 3), 3);
  const drift = new Float32Array(EMBERS);
  const climb = new Float32Array(EMBERS);
  const born = (i: number, y: number): void => {
    // Two in three come from the furnace, the rest from anywhere on the floor.
    const near = i % 3 !== 0;
    places.setXYZ(i, near ? (random() - 0.5) * 6 : (random() - 0.5) * 20, y, near ? -7 + random() * 5 : -8 + random() * 13);
    drift[i] = random() * Math.PI * 2;
    climb[i] = 0.35 + random() * 0.9;
  };
  for (let i = 0; i < EMBERS; i += 1) born(i, random() * 7);
  const flock = new THREE.BufferGeometry();
  flock.setAttribute('position', places);
  flock.setAttribute('color', shades);
  const embers = new THREE.Points(flock, new THREE.PointsMaterial({ size: 0.075, vertexColors: true, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }));
  embers.frustumCulled = false;
  scene.add(embers);

  // Daylight through the windows high on the side walls: the beams, and the panes they draw on the floor.
  const beam = shaftTexture(kit);
  const panes = paneTexture(kit);
  const beams: THREE.MeshBasicMaterial[] = [];
  for (const [side, z, lean] of [[-1, 1.6, 0.86], [-1, 5.4, 0.86], [1, 3.4, 0.9]]) {
    const shaft = new THREE.MeshBasicMaterial({ map: beam, color: 0xaebccb, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, side: THREE.DoubleSide, opacity: 0.1, fog: false });
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 11), shaft);
    sheet.position.set(side * 10, 3.9, z);
    sheet.rotation.set(-0.35, 0, side * -lean, 'ZXY');
    scene.add(sheet);
    beams.push(shaft);
    const cast = new THREE.MeshBasicMaterial({ map: panes, color: 0x8f9fb0, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.2 });
    const patch = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 3.6), cast);
    patch.rotation.set(-Math.PI / 2, 0, side * 1.25);
    patch.position.set(side * 7.2, 0.014, z + 0.3);
    scene.add(patch);
  }

  // Haze and steam share one picture and face the camera.
  const puff = puffTexture(kit);
  const sheet = new THREE.PlaneGeometry(1, 1);
  const haze = new THREE.InstancedMesh(sheet, new THREE.MeshBasicMaterial({ map: puff, color: 0x5b4334, transparent: true, depthWrite: false, opacity: 0.3 }), HAZE);
  haze.frustumCulled = false;
  scene.add(haze);
  const steamed = new THREE.InstancedMesh(sheet, new THREE.MeshBasicMaterial({ map: puff, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }), PUFFS);
  steamed.frustumCulled = false;
  steamed.count = 0;
  scene.add(steamed);
  const at = new Float32Array(PUFFS * 3);
  const tint = new Float32Array(PUFFS * 3);
  const age = new Float32Array(PUFFS).fill(9);
  const lasts = new Float32Array(PUFFS).fill(1);
  const wide = new Float32Array(PUFFS);
  let next = 0;
  const place = new THREE.Object3D();
  const shade = new THREE.Color();
  steamed.setColorAt(0, shade);

  // Burns.
  const burnt = scorchTexture(kit);
  const burns = Array.from({ length: BURNS }, () => {
    const material = new THREE.MeshBasicMaterial({ map: burnt, transparent: true, depthWrite: false, opacity: 0 });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7), material);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = 0.008;
    mesh.visible = false;
    scene.add(mesh);
    return { mesh, material, left: 0 };
  });
  let burning = 0;
  let clock = 0;

  return {
    steam(x, y, z, count, color, size) {
      const made = kit.quality === 'low' ? Math.ceil(count / 3) : count;
      for (let n = 0; n < made; n += 1) {
        const i = next;
        next = (next + 1) % PUFFS;
        at[i * 3] = x + (Math.random() - 0.5) * 0.7;
        at[i * 3 + 1] = y;
        at[i * 3 + 2] = z + (Math.random() - 0.5) * 0.7;
        tint[i * 3] = 0.3 + color.r * 0.5;
        tint[i * 3 + 1] = 0.3 + color.g * 0.5;
        tint[i * 3 + 2] = 0.3 + color.b * 0.5;
        age[i] = -Math.random() * 0.12;
        lasts[i] = 0.7 + Math.random() * 0.8;
        wide[i] = size * (0.7 + Math.random() * 0.6);
      }
    },
    scorch(x, z) {
      const burn = burns[burning];
      burning = (burning + 1) % BURNS;
      burn.mesh.position.x = x;
      burn.mesh.position.z = z;
      burn.mesh.rotation.z = Math.random() * 6;
      burn.left = BURN_LASTS;
    },
    clear() {
      age.fill(9);
      for (const burn of burns) burn.left = 0;
    },
    update(dt, heat, camera) {
      clock += dt;
      const still = kit.reducedMotion;
      const shown = Math.floor(EMBERS * (kit.quality === 'high' ? 1 : kit.quality === 'medium' ? 0.6 : 0.3) * (0.45 + heat * 0.55));
      flock.setDrawRange(0, shown);
      for (let i = 0; i < shown; i += 1) {
        const y = places.getY(i) + climb[i] * dt * (still ? 0.3 : 0.8 + heat * 1.3);
        if (y > 7.5) { born(i, 0); continue; }
        places.setXYZ(i, places.getX(i) + Math.sin(clock * 0.9 + drift[i]) * dt * 0.35, y, places.getZ(i) + Math.cos(clock * 0.7 + drift[i]) * dt * 0.25);
        const glow = (still ? 0.7 : 0.6 + 0.4 * Math.sin(clock * 5 + drift[i] * 7)) * Math.min(1, y * 2) * (1 - y / 7.5);
        shades.setXYZ(i, 1.9 * glow, 0.72 * glow, 0.22 * glow);
      }
      places.needsUpdate = true;
      shades.needsUpdate = true;

      beams.forEach((material, i) => { material.opacity = still ? 0.1 : 0.1 + Math.sin(clock * 0.4 + i * 2) * 0.025; });

      haze.visible = kit.quality !== 'low';
      if (haze.visible) {
        for (let i = 0; i < HAZE; i += 1) {
          const slide = still ? 0 : Math.sin(clock * 0.07 + i * 2.1) * 1.8;
          place.position.set(-10 + i * 2.5 + slide, 1.1 + (i % 3) * 0.5, -6.4 - (i % 4) * 0.8);
          place.quaternion.copy(camera.quaternion);
          place.scale.set(6.5, 3.4, 1);
          place.updateMatrix();
          haze.setMatrixAt(i, place.matrix);
        }
        haze.instanceMatrix.needsUpdate = true;
      }

      let live = 0;
      for (let i = 0; i < PUFFS; i += 1) {
        age[i] += dt;
        if (age[i] < 0 || age[i] >= lasts[i]) continue;
        const f = age[i] / lasts[i];
        at[i * 3 + 1] += dt * (1.9 - f * 1.2);
        place.position.set(at[i * 3], at[i * 3 + 1], at[i * 3 + 2]);
        place.quaternion.copy(camera.quaternion);
        place.rotateZ(i * 1.7 + f * 0.8);
        const size = wide[i] * (0.5 + f * 1.4);
        place.scale.set(size, size, 1);
        place.updateMatrix();
        steamed.setMatrixAt(live, place.matrix);
        const k = Math.sin(Math.min(1, f * 5) * Math.PI / 2) * (1 - f) * 0.42;
        steamed.setColorAt(live, shade.setRGB(tint[i * 3] * k, tint[i * 3 + 1] * k, tint[i * 3 + 2] * k));
        live += 1;
      }
      steamed.count = live;
      steamed.instanceMatrix.needsUpdate = true;
      if (steamed.instanceColor) steamed.instanceColor.needsUpdate = true;

      for (const burn of burns) {
        burn.left = Math.max(0, burn.left - dt);
        burn.mesh.visible = burn.left > 0;
        burn.material.opacity = Math.min(0.85, burn.left / 3);
      }
    },
  };
}
