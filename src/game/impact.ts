// The answer to a blow, on the frame it lands: a ring of light that runs out
// from the point of it, and one lamp that flares there and dies away.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { glowTexture } from './textures';

export interface Impact {
  /** A ring that spreads flat from a point to `size` units across in `seconds`. */
  ring(x: number, y: number, z: number, color: THREE.Color, size: number, seconds: number): void;
  /** Light thrown on everything near. */
  flare(x: number, y: number, z: number, color: THREE.Color, strength: number): void;
  clear(): void;
  update(dt: number, camera: THREE.Camera): void;
}

interface Wave { mesh: THREE.Mesh; material: THREE.MeshBasicMaterial; age: number; seconds: number; size: number }

const MOST = 14;
const WHITE = new THREE.Color(0xffffff);

export function createImpact(kit: Kit, scene: THREE.Scene): Impact {
  // Bright at its outer edge, gone at the inner one.
  const shape = new THREE.RingGeometry(0.8, 1, 64, 1).rotateX(-Math.PI / 2);
  const places = shape.getAttribute('position');
  const shades = new Float32Array(places.count * 3);
  for (let i = 0; i < places.count; i += 1) shades.fill(Math.hypot(places.getX(i), places.getZ(i)) > 0.9 ? 1 : 0, i * 3, i * 3 + 3);
  shape.setAttribute('color', new THREE.BufferAttribute(shades, 3));

  const waves: Wave[] = [];
  for (let i = 0; i < MOST; i += 1) {
    const material = new THREE.MeshBasicMaterial({ vertexColors: true, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(shape, material);
    mesh.visible = false;
    scene.add(mesh);
    waves.push({ mesh, material, age: 1, seconds: 1, size: 1 });
  }
  let next = 0;
  const lamp = new THREE.PointLight(0xffffff, 0, 9, 1.5);
  scene.add(lamp);
  let power = 0;
  // The burst of light itself: a soft disc, there for a few frames.
  const burst = new THREE.MeshBasicMaterial({ map: glowTexture(kit), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false });
  const star = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), burst);
  star.visible = false;
  scene.add(star);
  let shine = 0;
  let across = 1;

  return {
    ring(x, y, z, color, size, seconds) {
      const wave = waves[next];
      next = (next + 1) % MOST;
      wave.mesh.position.set(x, y, z);
      wave.material.color.copy(color);
      wave.age = 0;
      wave.size = size;
      wave.seconds = seconds;
    },
    flare(x, y, z, color, strength) {
      lamp.position.set(x, y, z);
      lamp.color.copy(color);
      power = kit.reducedMotion ? strength * 0.3 : strength;
      star.position.set(x, y - 0.3, z);
      burst.color.copy(color).lerp(WHITE, 0.35);
      shine = kit.reducedMotion ? 0 : 1;
      across = 1.2 + strength * 0.015;
    },
    clear() {
      power = 0;
      shine = 0;
      for (const wave of waves) wave.age = wave.seconds;
    },
    update(dt, camera) {
      shine = Math.max(0, shine - dt * 7);
      star.visible = shine > 0;
      star.quaternion.copy(camera.quaternion);
      star.scale.setScalar(across * (1.25 - shine * 0.25));
      burst.opacity = shine * shine * 0.6;
      power *= Math.exp(-dt * 11);
      lamp.intensity = power;
      for (const wave of waves) {
        wave.mesh.visible = wave.age < wave.seconds;
        if (!wave.mesh.visible) continue;
        const f = wave.age / wave.seconds;
        // With less motion asked for, the ring stands where it would end and only fades.
        wave.mesh.scale.setScalar((kit.reducedMotion ? 0.7 : 0.15 + 0.85 * (1 - (1 - f) * (1 - f))) * wave.size * 0.5);
        wave.material.opacity = (1 - f) * (kit.reducedMotion ? 0.5 : 0.9);
        wave.age += dt;
      }
    },
  };
}
