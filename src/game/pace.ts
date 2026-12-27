// How a run speeds up, and what each difficulty changes. The foundry works in
// heats: the speed holds for one heat, steps up at the next, and has no top,
// so a run always ends by failing.

/** How long before and after the exact moment a swing still meets the ingot, in seconds. */
export const EARLY = 0.2;
export const LATE = 0.14;
/** A swing this close to the exact moment is a perfect hit. */
export const PERFECT = 0.065;
/** A ricochet has to be struck this close to it, before or after. The ring is white for just this long. */
export const BANK = 0.11;
/** How many ingots the floor takes. */
export const FLOOR_LIMIT = 3;
/** Ingots a mould takes before it is a finished casting. */
export const CASTING = 4;
/** What a ricochet multiplies an ingot's points by. */
export const BANK_PAYS = 3;

/** What the difficulty option changes. */
export interface Difficulty {
  /** The heat a run begins at. */
  readonly from: number;
  /** Seconds a heat lasts. */
  readonly heatSeconds: number;
  /** The speed of the first heat, and what the second one adds. */
  readonly base: number;
  readonly rise: number;
  /** Scales every timing window above. */
  readonly window: number;
  /** What an ingot is worth before anything multiplies it. */
  readonly points: number;
}

const NORMAL: Difficulty = { from: 1, heatSeconds: 10, base: 0.92, rise: 0.18, window: 1.12, points: 10 };
const EASY: Difficulty = { from: 1, heatSeconds: 12, base: 0.75, rise: 0.15, window: 1.35, points: 5 };
const HARD: Difficulty = { from: 4, heatSeconds: 10, base: 0.92, rise: 0.24, window: 0.85, points: 15 };

/** The choices on the title screen. The kit takes the first as the default. */
export const DIFFICULTIES: Array<{ id: string; label: string }> = [
  { id: 'normal', label: 'Normal' },
  { id: 'easy', label: 'Easy' },
  { id: 'hard', label: 'Hard' },
];

export function difficultyOf(id: string): Difficulty {
  if (id === 'easy') return EASY;
  return id === 'hard' ? HARD : NORMAL;
}

/** Which heat it is after this many seconds: a whole number that goes up for as long as the player lasts. */
export const heatAt = (time: number, difficulty: Difficulty): number => difficulty.from + Math.floor(time / difficulty.heatSeconds);

/** How far through its heat the run is, 0 to 1. */
export const heatPart = (time: number, difficulty: Difficulty): number => (time / difficulty.heatSeconds) % 1;

/** The steps get a little smaller as they go, and never stop. */
export const speedAt = (heat: number, difficulty: Difficulty): number => difficulty.base + Math.pow(heat - 1, 0.72) * difficulty.rise;

/** Seconds an ingot takes to come down to the shield. */
export const fallSeconds = (speed: number): number => 2.3 / Math.pow(speed, 0.6);

/** Seconds from the last ingot of one drop to the first of the next. */
export const gapSeconds = (speed: number): number => 2.2 / Math.pow(speed, 0.9);

/** Seconds between the pieces of one drop. */
export const spacingSeconds = (speed: number): number => 0.66 / Math.pow(speed, 0.6);

/** How many of the four metals are falling. */
export const metalsAt = (heat: number): number => Math.min(4, heat + 1);

export const PAIRS_FROM = 3;
export const SLAG_FROM = 4;
export const THREES_FROM = 5;

/** The largest drop there can be in this heat: ones, then pairs, then threes. */
export function largestDrop(heat: number): number {
  if (heat < PAIRS_FROM) return 1;
  return heat < THREES_FROM ? 2 : 3;
}

/** How many ingots fall in the next drop. The mix leans towards the largest as the heats go by. */
export function dropSize(heat: number, roll: number): number {
  const largest = largestDrop(heat);
  if (largest === 1) return 1;
  if (largest === 2) return roll < 0.4 + (heat - PAIRS_FROM) * 0.15 ? 2 : 1;
  if (roll < Math.min(0.85, 0.25 + (heat - THREES_FROM) * 0.05)) return 3;
  return roll < 0.92 ? 2 : 1;
}

/** The chance that a lump of slag falls among the ingots of a drop. */
export const slagChance = (heat: number): number => (heat < SLAG_FROM ? 0 : Math.min(0.5, 0.3 + (heat - SLAG_FROM) * 0.015));

export function multiplierAt(streak: number): number {
  return Math.min(8, 1 + Math.floor(streak / 6));
}
