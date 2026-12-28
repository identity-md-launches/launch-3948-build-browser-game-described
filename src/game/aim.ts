// Which of the four moulds the player faces, from whatever they are holding.
//
// Keys and the left stick point straight at a mould. The mouse, a drag on the
// right of a touch screen and the right stick push a small imaginary stick:
// a flick to the right faces right, from wherever the player was facing.
import type { InputState } from '../platform/kit/types';

export interface Aim {
  /** The mould faced: an index into METALS (right, left, far, near). */
  readonly mould: number;
  reset(): void;
  update(dt: number, input: InputState): void;
}

/** How far the imaginary stick can be pushed, in radians of look. */
const THROW = 0.2;
const DEAD = 0.07;
/** How fast it comes back to the middle once the player stops pushing, per second. */
const BACK = 7;
/** Where one direction shades into the next: the lesser axis over the greater. */
const CORNER = 0.55;

export function createAim(): Aim {
  let mould = 0;
  let x = 0;
  let y = 0;
  let cornered = false;

  const face = (dx: number, dy: number): void => {
    const ax = Math.abs(dx);
    const ay = Math.abs(dy);
    let across = ax >= ay;
    if (Math.min(ax, ay) > Math.max(ax, ay) * CORNER) {
      // Between two moulds: the direction that was added last is the one meant, so a player rolling
      // from one key to the next faces the new mould at once.
      const wasAcross = mould < 2;
      across = cornered ? wasAcross : !wasAcross;
      cornered = true;
    } else {
      cornered = false;
    }
    if (across) mould = dx > 0 ? 0 : 1;
    else mould = dy > 0 ? 2 : 3;
  };

  return {
    get mould() { return mould; },
    reset() { mould = 0; x = 0; y = 0; cornered = false; },
    update(dt, input) {
      const { move, look } = input;
      if (Math.hypot(move.x, move.y) > 0.35) {
        x = 0;
        y = 0;
        face(move.x, move.y);
        return;
      }
      if (look.x === 0 && look.y === 0) {
        // Let go, the imaginary stick comes back to the middle, as a real one does.
        const kept = Math.exp(-dt * BACK);
        x *= kept;
        y *= kept;
        return;
      }
      // A flick back the other way counts from the middle, not from where the last one ended.
      if (x * look.x + y * look.y < 0) { x = 0; y = 0; }
      x += look.x;
      y += look.y;
      const length = Math.hypot(x, y);
      if (length > THROW) { x *= THROW / length; y *= THROW / length; }
      if (length > DEAD) face(x, y);
    },
  };
}
