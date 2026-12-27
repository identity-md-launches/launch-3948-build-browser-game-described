// How a run speeds up. Everything here is a plain function of the time played
// and grows without a limit, so a run always ends by failing.

/** How long before and after the exact moment a swing still meets the ingot, in seconds. */
export const EARLY = 0.2;
export const LATE = 0.14;
/** A swing this close to the exact moment is a perfect hit. */
export const PERFECT = 0.065;
/** How many ingots the floor takes. */
export const FLOOR_LIMIT = 3;
/** Ingots a mould takes before it is a finished casting. */
export const CASTING = 4;

/** 1 at the start, 2 after 45 seconds, 3 after 90, and so on for as long as the player lasts. */
export const speedAt = (time: number): number => 1 + time / 45;

/** Seconds an ingot takes to come down to the shield. */
export const fallSeconds = (speed: number): number => 2.3 / Math.pow(speed, 0.6);

/** Seconds from the last ingot of one drop to the first of the next. */
export const gapSeconds = (speed: number): number => 2.3 / Math.pow(speed, 0.9);

/** Seconds between the ingots of a pair or a three. */
export const spacingSeconds = (speed: number): number => 0.64 / Math.pow(speed, 0.6);

/** How many of the four metals are falling. */
export function metalsAt(time: number): number {
  if (time < 9) return 2;
  return time < 24 ? 3 : 4;
}

const PAIRS_FROM = 1.36;
const THREES_FROM = 2;

/** The largest drop there can be at this speed: ones, then pairs, then threes. */
export function largestDrop(speed: number): number {
  if (speed < PAIRS_FROM) return 1;
  return speed < THREES_FROM ? 2 : 3;
}

/** How many ingots fall in the next drop. The mix leans towards the largest as the speed rises. */
export function dropSize(speed: number, roll: number): number {
  const largest = largestDrop(speed);
  if (largest === 1) return 1;
  if (largest === 2) return roll < 0.45 + (speed - PAIRS_FROM) * 0.6 ? 2 : 1;
  if (roll < Math.min(0.85, 0.3 + (speed - THREES_FROM) * 0.3)) return 3;
  return roll < 0.92 ? 2 : 1;
}

export function multiplierAt(streak: number): number {
  return Math.min(8, 1 + Math.floor(streak / 6));
}
