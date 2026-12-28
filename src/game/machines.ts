// What works in the hall besides the player: two trip hammers that come down on
// the beat of the music, two flywheels that turn faster with every heat, and
// the caged lamps on the columns. None of it can be touched.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { gauged } from './textures';

export interface Machines {
  /** speed: the pace of the run. phase: 0 to 1, how far the music is from one hammer blow to the next. */
  update(dt: number, speed: number, phase: number): void;
}

const box = (w: number, h: number, d: number, x: number, y: number, z: number): THREE.BufferGeometry => gauged(new THREE.BoxGeometry(w, h, d).translate(x, y, z), 0.8);
const joined = (parts: THREE.BufferGeometry[]): THREE.BufferGeometry => mergeGeometries(parts.map((part) => (part.index ? part.toNonIndexed() : part)));

/** How high the hammer hangs: drawn up slowly, let fall at once. */
function lift(phase: number): number {
  if (phase > 0.86) return 1 - Math.pow((phase - 0.86) / 0.14, 2);
  if (phase < 0.12) return 0;
  const f = (phase - 0.12) / 0.74;
  return f * f * (3 - 2 * f);
}

export function buildMachines(
  kit: Kit, scene: THREE.Scene, iron: THREE.MeshStandardMaterial, steel: THREE.MeshStandardMaterial, brass: THREE.MeshStandardMaterial,
  struck: (x: number, y: number, z: number) => void,
): Machines {
  const add = (geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number): THREE.Mesh => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
  };

  // Trip hammers. The block of steel under each is warm, not bright: it is scenery.
  const frame = joined([
    box(1.5, 0.3, 1.2, 0, 0.15, 0), box(0.75, 0.45, 0.75, 0, 0.5, 0),
    box(0.16, 2.5, 0.2, -0.6, 1.4, 0), box(0.16, 2.5, 0.2, 0.6, 1.4, 0), box(1.5, 0.24, 0.5, 0, 2.66, 0),
  ]);
  const ram = joined([box(0.8, 0.55, 0.7, 0, 0.28, 0), gauged(new THREE.CylinderGeometry(0.11, 0.11, 1.5, 14).translate(0, 1.2, 0), 1)]);
  const billet = new THREE.MeshStandardMaterial({ color: 0x3a2018, roughness: 0.8, bumpMap: iron.bumpMap, bumpScale: 1, emissive: 0xb8431a, emissiveIntensity: 0.55 });
  const hammers = [-1, 1].map((side) => {
    add(frame, iron, side * 6.6, 0, -4.6);
    add(box(0.5, 0.13, 0.42, 0, 0, 0), billet, side * 6.6, 0.79, -4.6);
    return { x: side * 6.6, head: add(ram, steel, side * 6.6, 0.86, -4.6) };
  });

  // Flywheels on the back wall.
  const spokes = joined([
    new THREE.TorusGeometry(1.25, 0.13, 10, 48), new THREE.CylinderGeometry(0.24, 0.24, 0.4, 18).rotateX(Math.PI / 2),
    ...[0, 1, 2].map((i) => new THREE.BoxGeometry(2.4, 0.13, 0.1).rotateZ((i * Math.PI) / 3)),
  ]);
  const wheels = [-1, 1].map((side) => {
    add(box(0.5, 1.3, 0.4, 0, 0, 0), iron, side * 7.6, 0.65, -10.1);
    return { side, wheel: add(spokes, side < 0 ? brass : steel, side * 7.6, 1.5, -9.75) };
  });

  // Lamps on the near columns: a caged bulb with a brass hood. The bulb is a light, so it is plain.
  const bulb = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.5, 0.85) });
  for (const side of [-1, 1]) {
    add(new THREE.ConeGeometry(0.34, 0.24, 20, 1, true), brass, side * 8.85, 2.75, -1.5);
    add(new THREE.SphereGeometry(0.13, 14, 10), bulb, side * 8.85, 2.6, -1.5).castShadow = false;
    add(new THREE.BoxGeometry(0.5, 0.06, 0.06), iron, side * 9.1, 2.88, -1.5);
  }

  let before = 0;
  return {
    update(dt, speed, phase) {
      const amount = kit.reducedMotion ? 0.25 : 0.95;
      for (const { head } of hammers) head.position.y = 0.86 + lift(phase) * amount;
      if (phase < before - 0.5 && !kit.reducedMotion) for (const { x } of hammers) struck(x, 0.88, -4.3);
      before = phase;
      if (!kit.reducedMotion) for (const { side, wheel } of wheels) wheel.rotation.z += side * dt * (0.5 + speed * 0.9);
    },
  };
}
