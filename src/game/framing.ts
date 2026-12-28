// The camera. It never moves during play: it stands where the whole floor, the
// moulds and enough of the drop above them fit in the part of the view the
// kit's own display leaves free, on a wide screen and on a phone either way up.
import * as THREE from 'three';
import type { HudLayout } from '../platform/kit/types';

export interface Framing {
  readonly camera: THREE.PerspectiveCamera;
  /** How far the moulds stand from the middle in this view. An upright phone has them closer at the sides. */
  readonly reachX: number;
  readonly reachZ: number;
  shake(amount: number): void;
  /** A short push towards the floor, 0 to 1. */
  punch(amount: number): void;
  /** `menu`: a kit screen covers the left of a wide view, so the floor is set to the right of it. */
  update(dt: number, layout: HudLayout, menu: boolean, still: boolean): void;
}

const FOV = 38;

export function createFraming(): Framing {
  const camera = new THREE.PerspectiveCamera(FOV, 16 / 9, 0.5, 80);
  const tan = Math.tan((FOV * Math.PI) / 360);
  let reachX = 4.4;
  let reachZ = 4.2;
  let from: HudLayout | null = null;
  let fromMenu = false;
  let size = '';
  let shaking = 0;
  let pushed = 0;
  let clock = 0;
  const want = new THREE.Vector3();
  const at = new THREE.Vector3();
  const spot = new THREE.Vector3();
  let pitch = 0.65;

  const solve = (layout: HudLayout, menu: boolean): void => {
    const { width, height, free, shape } = layout;
    const aspect = width / Math.max(1, height);
    const narrow = aspect < 0.8;
    reachX = narrow ? 3 : 4.4;
    reachZ = narrow ? 4.3 : 4.2;
    pitch = narrow ? 0.8 : 0.65;
    // The box the floor has to fit, in the view's own -1 to 1.
    let left = free.left + 10;
    const right = free.right - (menu ? 28 : 10);
    // On an upright phone the menu's panel stands across the middle: the floor is set a little higher than
    // in play, so that the furnace and the falling ingots show above it.
    const strip = menu && shape === 'upright';
    const top = strip ? -30 : free.top + 6;
    let bottom = free.bottom;
    if (menu) {
      if (shape !== 'upright') left = width * 0.46;
      bottom = strip ? height * 0.68 : height - 10;
    } else if (shape === 'wide' && layout.say) {
      // Notices are short and rare, and the corners below hold only the counters: the near mould may use some of that room.
      bottom = Math.min(height - 60, (layout.say.top + layout.say.bottom) / 2);
    }
    const x0 = (left / width) * 2 - 1;
    const x1 = (Math.max(right, left + 40) / width) * 2 - 1;
    const y1 = 1 - (top / height) * 2;
    const y0 = 1 - (Math.max(bottom, top + 40) / height) * 2;
    const points: Array<readonly [number, number, number]> = [
      [-reachX - 1.05, 0, 0.6], [reachX + 1.05, 0, 0.6], [0, 0, reachZ + 1.05], [0, 0, -reachZ - 1], [0, narrow ? 7.5 : 5.6, 0],
    ];
    const sin = Math.sin(pitch);
    const cos = Math.cos(pitch);
    let distance = 20;
    let sx = 0;
    let sy = 1;
    for (let round = 0; round < 40; round += 1) {
      let minX = 9; let maxX = -9; let minY = 9; let maxY = -9;
      for (const [px, py, pz] of points) {
        const depth = Math.max(0.5, distance - py * sin - pz * cos);
        const vx = (px - sx) / (depth * tan * aspect);
        const vy = (py * cos - pz * sin - sy) / (depth * tan);
        minX = Math.min(minX, vx); maxX = Math.max(maxX, vx);
        minY = Math.min(minY, vy); maxY = Math.max(maxY, vy);
      }
      const scale = Math.max((maxX - minX) / (x1 - x0), (maxY - minY) / (y1 - y0));
      sx += ((minX + maxX) / 2 - (x0 + x1) / 2) * distance * tan * aspect;
      sy += ((minY + maxY) / 2 - (y0 + y1) / 2) * distance * tan;
      distance *= 1 + (scale - 1) * 0.8;
    }
    // sy runs along the camera's own up; put the camera back in the world with it.
    want.set(sx, sin * distance + cos * sy, cos * distance - sin * sy);
  };

  return {
    camera,
    get reachX() { return reachX; },
    get reachZ() { return reachZ; },
    shake(amount) { shaking = Math.max(shaking, amount); },
    punch(amount) { pushed = Math.max(pushed, amount); },
    update(dt, layout, menu, still) {
      clock += dt;
      const key = `${layout.width}x${layout.height}`;
      if (layout !== from || menu !== fromMenu) {
        solve(layout, menu);
        from = layout;
        fromMenu = menu;
        if (key !== size) at.copy(want);
        size = key;
      }
      at.lerp(want, 1 - Math.exp(-dt * 6));
      shaking *= Math.exp(-dt * 9);
      pushed *= Math.exp(-dt * 8);
      spot.copy(at);
      spot.x += Math.sin(clock * 71) * shaking * 0.22;
      spot.y += Math.sin(clock * 83 + 1) * shaking * 0.22;
      // Along the way the camera looks, so the picture swells and does not slide.
      spot.y -= Math.sin(pitch) * pushed * 0.5;
      spot.z -= Math.cos(pitch) * pushed * 0.5;
      if (menu && !still) {
        spot.x += Math.sin(clock * 0.23) * 0.35;
        spot.y += Math.sin(clock * 0.31) * 0.16;
      }
      camera.position.copy(spot);
      camera.rotation.set(-pitch, 0, 0);
    },
  };
}
