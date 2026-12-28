// Every surface of the foundry is drawn here, on canvases, from noise and a few
// strokes: a colour map, and a second map read as relief (red) and roughness (green).
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

export interface Surface { map: THREE.Texture; relief: THREE.Texture }

/** A repeatable random, so the hall looks the same every time. */
export function seeded(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s & 0xfffffff) / 0x10000000;
  };
}

function finish(canvas: HTMLCanvasElement, colour: boolean, repeatX: number, repeatY: number): THREE.Texture {
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  texture.anisotropy = 8;
  if (colour) texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function speckle(ctx: CanvasRenderingContext2D, size: number, random: () => number, count: number, dark: string, light: string, large: number): void {
  for (let i = 0; i < count; i += 1) {
    ctx.fillStyle = random() < 0.5 ? dark : light;
    const r = 0.5 + random() * random() * large;
    ctx.beginPath();
    ctx.arc(random() * size, random() * size, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Cast iron floor plates, bolted down, worn along the edges. */
export function floorSurface(kit: Kit): Surface {
  const size = 512;
  const random = seeded(11);
  const colour = kit.canvas2d(size, size);
  const height = kit.canvas2d(size, size);
  const c = colour.getContext('2d');
  const h = height.getContext('2d');
  if (c && h) {
    c.fillStyle = '#4a4643';
    c.fillRect(0, 0, size, size);
    h.fillStyle = '#909090';
    h.fillRect(0, 0, size, size);
    const half = size / 2;
    for (let i = 0; i < 4; i += 1) {
      const x = (i % 2) * half;
      const y = Math.floor(i / 2) * half;
      const shade = 58 + Math.floor(random() * 16);
      c.fillStyle = `rgb(${shade + 6}, ${shade + 2}, ${shade})`;
      c.fillRect(x + 3, y + 3, half - 6, half - 6);
    }
    speckle(c, size, random, 2600, 'rgba(14, 11, 10, 0.16)', 'rgba(170, 150, 135, 0.07)', 6);
    speckle(h, size, random, 2600, 'rgba(60, 60, 60, 0.14)', 'rgba(215, 215, 215, 0.12)', 5);
    for (let i = 0; i < 46; i += 1) {
      const x = random() * size;
      const y = random() * size;
      const a = random() * Math.PI;
      const l = 12 + random() * 60;
      for (const [ctx, style] of [[c, 'rgba(190, 172, 155, 0.10)'], [h, 'rgba(40, 40, 40, 0.3)']] as const) {
        ctx.strokeStyle = style;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
        ctx.stroke();
      }
    }
    for (let i = 0; i < 4; i += 1) {
      const x = (i % 2) * half;
      const y = Math.floor(i / 2) * half;
      c.strokeStyle = 'rgba(10, 8, 8, 0.9)';
      c.lineWidth = 5;
      c.strokeRect(x, y, half, half);
      // Relief is read from red and roughness from green: the seams are deep, but not shiny.
      h.strokeStyle = 'rgb(16, 225, 16)';
      h.lineWidth = 6;
      h.strokeRect(x, y, half, half);
      for (const [bx, by] of [[22, 22], [half - 22, 22], [22, half - 22], [half - 22, half - 22]]) {
        c.fillStyle = 'rgba(120, 110, 102, 0.8)';
        h.fillStyle = '#c2c2c2';
        for (const ctx of [c, h]) { ctx.beginPath(); ctx.arc(x + bx, y + by, 7, 0, Math.PI * 2); ctx.fill(); }
      }
    }
  }
  const surface = { map: finish(colour, true, 6, 6), relief: finish(height, false, 6, 6) };
  // The middle of a plate, not a seam, is under the player.
  for (const texture of [surface.map, surface.relief]) texture.offset.set(0.25, 0.25);
  return surface;
}

/** Sooty brick. */
export function brickSurface(kit: Kit, repeatX: number, repeatY: number): Surface {
  const size = 512;
  const random = seeded(29);
  const colour = kit.canvas2d(size, size);
  const height = kit.canvas2d(size, size);
  const c = colour.getContext('2d');
  const h = height.getContext('2d');
  if (c && h) {
    c.fillStyle = '#241d1b';
    c.fillRect(0, 0, size, size);
    h.fillStyle = 'rgb(48, 225, 48)';
    h.fillRect(0, 0, size, size);
    const rows = 12;
    const tall = size / rows;
    const wide = size / 6;
    for (let row = 0; row < rows; row += 1) {
      for (let col = -1; col < 7; col += 1) {
        const x = col * wide + (row % 2) * (wide / 2);
        const tone = 0.75 + random() * 0.5;
        c.fillStyle = `rgb(${Math.floor(88 * tone)}, ${Math.floor(66 * tone)}, ${Math.floor(56 * tone)})`;
        c.fillRect(x + 2, row * tall + 2, wide - 4, tall - 4);
        const lift = Math.floor(150 + random() * 60);
        h.fillStyle = `rgb(${lift}, ${lift}, ${lift})`;
        h.fillRect(x + 3, row * tall + 3, wide - 6, tall - 6);
      }
    }
    speckle(c, size, random, 2200, 'rgba(8, 6, 6, 0.22)', 'rgba(200, 160, 140, 0.05)', 7);
    speckle(h, size, random, 1800, 'rgba(30, 30, 30, 0.25)', 'rgba(230, 230, 230, 0.12)', 4);
  }
  return { map: finish(colour, true, repeatX, repeatY), relief: finish(height, false, repeatX, repeatY) };
}

/** Rough casting or hammered steel: mostly relief, so one map serves many colours. */
export function metalSurface(kit: Kit, seed: number, hammered: boolean): Surface {
  const size = 256;
  const random = seeded(seed);
  const colour = kit.canvas2d(size, size);
  const height = kit.canvas2d(size, size);
  const c = colour.getContext('2d');
  const h = height.getContext('2d');
  if (c && h) {
    c.fillStyle = '#d6d2cd';
    c.fillRect(0, 0, size, size);
    h.fillStyle = '#8a8a8a';
    h.fillRect(0, 0, size, size);
    speckle(c, size, random, 900, 'rgba(60, 50, 44, 0.16)', 'rgba(255, 255, 255, 0.12)', 4);
    if (hammered) {
      for (let i = 0; i < 130; i += 1) {
        const x = random() * size;
        const y = random() * size;
        const r = 8 + random() * 10;
        const dent = h.createRadialGradient(x, y, 0, x, y, r);
        dent.addColorStop(0, 'rgba(40, 40, 40, 0.5)');
        dent.addColorStop(0.8, 'rgba(180, 180, 180, 0.25)');
        dent.addColorStop(1, 'rgba(180, 180, 180, 0)');
        h.fillStyle = dent;
        h.fillRect(x - r, y - r, r * 2, r * 2);
      }
    } else {
      speckle(h, size, random, 2600, 'rgba(20, 20, 20, 0.3)', 'rgba(240, 240, 240, 0.25)', 3);
    }
  }
  return { map: finish(colour, true, 1, 1), relief: finish(height, false, 1, 1) };
}

/** A soft round glow, white in the middle, for light lying on the floor. */
export function glowTexture(kit: Kit): THREE.Texture {
  const size = 128;
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(255, 255, 255, 1)');
    g.addColorStop(0.25, 'rgba(255, 255, 255, 0.48)');
    g.addColorStop(0.6, 'rgba(255, 255, 255, 0.11)');
    g.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  return finish(canvas, true, 1, 1);
}

/** Hot metal: brightest at the heart, darker towards the edge, with a broken skin of cooling crust. */
export function moltenTexture(kit: Kit): THREE.Texture {
  const size = 256;
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size * 0.54);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.45, '#c8c8c8');
    g.addColorStop(1, '#5a5a5a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    speckle(ctx, size, seeded(61), 520, 'rgba(20, 20, 20, 0.2)', 'rgba(255, 255, 255, 0.2)', 9);
  }
  const texture = finish(canvas, true, 1, 1);
  // The ingots' shapes are drawn from -0.5 to 0.5.
  texture.offset.set(0.5, 0.5);
  return texture;
}

/** Slag: black crust with a few dull cracks of heat in it. */
export function slagTexture(kit: Kit): THREE.Texture {
  const size = 256;
  const random = seeded(29);
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0c0a09';
    ctx.fillRect(0, 0, size, size);
    speckle(ctx, size, random, 700, 'rgba(0, 0, 0, 0.4)', 'rgba(255, 255, 255, 0.07)', 7);
    for (let i = 0; i < 15; i += 1) {
      let x = random() * size;
      let y = random() * size;
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let step = 0; step < 5; step += 1) {
        x += (random() - 0.5) * 70;
        y += (random() - 0.5) * 70;
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
      ctx.lineWidth = 7;
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }
  return finish(canvas, true, 1, 1);
}

/** The mouth of the furnace: fire seen through an arch. */
export function fireTexture(kit: Kit): THREE.Texture {
  const canvas = kit.canvas2d(256, 256);
  const ctx = canvas.getContext('2d');
  const random = seeded(5);
  if (ctx) {
    const g = ctx.createLinearGradient(0, 256, 0, 0);
    g.addColorStop(0, '#fff0b8');
    g.addColorStop(0.35, '#ff9a2e');
    g.addColorStop(0.75, '#a82a08');
    g.addColorStop(1, '#2a0803');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 60; i += 1) {
      const x = random() * 256;
      const w = 8 + random() * 22;
      const top = 40 + random() * 150;
      ctx.fillStyle = `rgba(255, ${Math.floor(120 + random() * 110)}, 60, 0.16)`;
      ctx.beginPath();
      ctx.moveTo(x - w, 256);
      ctx.quadraticCurveTo(x - w * 0.4, (256 + top) / 2, x, top);
      ctx.quadraticCurveTo(x + w * 0.5, (256 + top) / 2, x + w, 256);
      ctx.fill();
    }
  }
  return finish(canvas, true, 1, 1);
}

/** A puff of steam or smoke: soft lumps, white on nothing. */
export function puffTexture(kit: Kit): THREE.Texture {
  const size = 128;
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d');
  const random = seeded(17);
  if (ctx) {
    for (let i = 0; i < 26; i += 1) {
      const away = random() * size * 0.24;
      const angle = random() * Math.PI * 2;
      const x = size / 2 + Math.cos(angle) * away;
      const y = size / 2 + Math.sin(angle) * away;
      const r = size * (0.1 + random() * 0.16);
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
      g.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
  }
  return finish(canvas, true, 1, 1);
}

/** A beam of daylight seen from the side: brightest at the top, soft at both edges, gone at the foot. */
export function shaftTexture(kit: Kit): THREE.Texture {
  const canvas = kit.canvas2d(64, 128);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    for (let x = 0; x < 64; x += 1) {
      const edge = Math.sin((x / 63) * Math.PI);
      const bars = 0.75 + 0.25 * Math.sin((x / 63) * Math.PI * 6);
      const g = ctx.createLinearGradient(0, 0, 0, 128);
      g.addColorStop(0, `rgba(255, 255, 255, ${(edge * edge * bars).toFixed(3)})`);
      g.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(x, 0, 1, 128);
    }
  }
  return finish(canvas, true, 1, 1);
}

/** The light a tall barred window throws on the floor. */
export function paneTexture(kit: Kit): THREE.Texture {
  const canvas = kit.canvas2d(128, 256);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    for (let row = 0; row < 4; row += 1) {
      for (let col = 0; col < 3; col += 1) {
        // Each pane twice, a little larger and fainter the second time, so its edge is soft.
        for (const [grow, alpha] of [[5, 0.16], [2, 0.3], [-2, 0.5]]) {
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha * (1 - row * 0.17)})`;
          ctx.fillRect(18 + col * 33 - grow, 22 + row * 55 - grow, 25 + grow * 2, 46 + grow * 2);
        }
      }
    }
  }
  return finish(canvas, true, 1, 1);
}

/** A worn band of warning paint round the plate the player stands on. */
export function warningTexture(kit: Kit): THREE.Texture {
  const size = 512;
  const random = seeded(83);
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const half = size / 2;
    const stripes = 44;
    ctx.lineWidth = half * 0.115;
    for (let i = 0; i < stripes; i += 1) {
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(206, 158, 66, 0.8)' : 'rgba(18, 15, 13, 0.8)';
      ctx.beginPath();
      ctx.arc(half, half, half * 0.92, (i / stripes) * Math.PI * 2, ((i + 1) / stripes) * Math.PI * 2);
      ctx.stroke();
    }
    // Feet and dropped metal have taken a good part of it off.
    ctx.globalCompositeOperation = 'destination-out';
    speckle(ctx, size, random, 2600, 'rgba(0, 0, 0, 0.55)', 'rgba(0, 0, 0, 0.25)', 9);
    ctx.globalCompositeOperation = 'source-over';
  }
  return finish(canvas, true, 1, 1);
}

/** A burn on the floor where hot metal lay. */
export function scorchTexture(kit: Kit): THREE.Texture {
  const size = 128;
  const random = seeded(47);
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(6, 4, 3, 0.92)');
    g.addColorStop(0.45, 'rgba(10, 6, 5, 0.6)');
    g.addColorStop(1, 'rgba(12, 8, 6, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = 'rgba(8, 5, 4, 0.4)';
    for (let i = 0; i < 40; i += 1) {
      const a = random() * Math.PI * 2;
      const away = size * (0.18 + random() * 0.24);
      ctx.beginPath();
      ctx.arc(size / 2 + Math.cos(a) * away, size / 2 + Math.sin(a) * away, 1 + random() * 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  return finish(canvas, true, 1, 1);
}

/**
 * Lays a texture on a solid by its size, `per` repeats to a unit, looking along whichever axis each
 * face turns to. A long beam and a short block then have the same grain.
 */
export function gauged(geometry: THREE.BufferGeometry, per: number): THREE.BufferGeometry {
  const flat = geometry.index ? geometry.toNonIndexed() : geometry;
  const at = flat.getAttribute('position');
  const facing = flat.getAttribute('normal');
  const uv = flat.getAttribute('uv');
  for (let i = 0; i < at.count; i += 3) {
    const nx = Math.abs(facing.getX(i) + facing.getX(i + 1) + facing.getX(i + 2));
    const ny = Math.abs(facing.getY(i) + facing.getY(i + 1) + facing.getY(i + 2));
    const nz = Math.abs(facing.getZ(i) + facing.getZ(i + 1) + facing.getZ(i + 2));
    for (let k = i; k < i + 3; k += 1) {
      const x = at.getX(k);
      const y = at.getY(k);
      const z = at.getZ(k);
      if (ny >= nx && ny >= nz) uv.setXY(k, x * per, z * per);
      else if (nx >= nz) uv.setXY(k, z * per, y * per);
      else uv.setXY(k, x * per, y * per);
    }
  }
  return flat;
}
