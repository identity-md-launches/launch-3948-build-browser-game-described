// What is drawn over the view: the points each pour is worth, where it landed,
// and the edges of the screen reddening as the floor fills. Everything but the
// edges keeps to the part of the view the kit leaves free.
import * as THREE from 'three';
import type { HudLayout, Kit } from '../platform/kit/types';

export interface Overlay {
  /** Words that rise from a place in the world and fade. */
  pop(x: number, y: number, z: number, text: string, css: string, large: boolean): void;
  hurt(): void;
  clear(): void;
  draw(dt: number, camera: THREE.PerspectiveCamera, layout: HudLayout, onFloor: number): void;
}

interface Pop { x: number; y: number; z: number; text: string; css: string; large: boolean; age: number }

const LIFE = 0.95;
const FACE = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';

export function createOverlay(kit: Kit): Overlay {
  const pops: Pop[] = [];
  const at = new THREE.Vector3();
  let flash = 0;
  let clock = 0;
  return {
    pop(x, y, z, text, css, large) {
      if (pops.length > 7) pops.shift();
      pops.push({ x, y, z, text, css, large, age: 0 });
    },
    hurt() { flash = 1; },
    clear() {
      pops.length = 0;
      flash = 0;
      const canvas = kit.hud.canvas;
      canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
    },
    draw(dt, camera, layout, onFloor) {
      const canvas = kit.hud.canvas;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      clock += dt;
      flash = Math.max(0, flash - dt * 2.2);
      ctx.clearRect(0, 0, w, h);

      // One more and the run is over: the edges glow and, if motion is allowed, beat.
      const beat = kit.reducedMotion ? 0.75 : 0.65 + 0.35 * Math.sin(clock * 6);
      const red = Math.min(0.6, (onFloor >= 2 ? 0.3 * beat : 0) + (kit.reducedMotion ? 0 : flash * 0.42));
      if (red > 0.01) {
        const edge = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.36, w / 2, h / 2, Math.hypot(w, h) * 0.54);
        edge.addColorStop(0, 'rgba(210, 36, 20, 0)');
        edge.addColorStop(1, `rgba(210, 36, 20, ${red.toFixed(3)})`);
        ctx.fillStyle = edge;
        ctx.fillRect(0, 0, w, h);
      }

      const { free, shape } = layout;
      const small = shape === 'wide' ? 20 : 16;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      for (let i = pops.length - 1; i >= 0; i -= 1) {
        const pop = pops[i];
        pop.age += dt;
        if (pop.age >= LIFE) { pops.splice(i, 1); continue; }
        const f = pop.age / LIFE;
        at.set(pop.x, pop.y, pop.z).project(camera);
        const size = pop.large ? small * 1.4 : small;
        ctx.font = `800 ${Math.round(size)}px ${FACE}`;
        const half = ctx.measureText(pop.text).width / 2 + 8;
        const rise = kit.reducedMotion ? 0 : (1 - (1 - f) * (1 - f)) * size * 1.8;
        const x = Math.min(free.right - half, Math.max(free.left + half, ((at.x + 1) / 2) * w));
        const y = Math.min(free.bottom - size, Math.max(free.top + size, ((1 - at.y) / 2) * h - rise));
        ctx.globalAlpha = f < 0.6 ? 1 : (1 - f) / 0.4;
        ctx.lineWidth = 5;
        ctx.strokeStyle = 'rgba(14, 8, 6, 0.85)';
        ctx.strokeText(pop.text, x, y);
        ctx.fillStyle = pop.css;
        ctx.fillText(pop.text, x, y);
      }
      ctx.globalAlpha = 1;
    },
  };
}
