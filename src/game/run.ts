// The rules of a run, and nothing about how it looks or sounds. Ingots come
// down to the shield; a swing sends the one at the shield to the mould the
// player faces. An ingot that is missed, or sent to another metal's mould,
// ends on the floor, and the third one there ends the run.
import { METALS } from './metals';
import { CASTING, EARLY, FLOOR_LIMIT, LATE, PERFECT, dropSize, fallSeconds, gapSeconds, largestDrop, metalsAt, multiplierAt, spacingSeconds, speedAt } from './pace';

export type IngotState = 'falling' | 'batted' | 'spilled' | 'floor' | 'gone';

export interface Ingot {
  id: number;
  metal: number;
  state: IngotState;
  x: number; y: number; z: number;
  /** When it reaches the shield, and how long the way down takes. */
  hitAt: number;
  fall: number;
  spotX: number; spotZ: number;
  /** The flight it is on: where from, where to, how far along (0 to 1). */
  fromX: number; fromY: number; fromZ: number;
  toX: number; toZ: number;
  flight: number;
  /** The mould it was sent to, or -1. */
  target: number;
  perfect: boolean;
  /** Which of the three places on the floor it lies in, and for how long it has. */
  slot: number;
  lain: number;
}

export interface RunEvents {
  /** A drop of this size has started to fall. `first` marks the first drop that large. */
  dropped(size: number, first: boolean): void;
  hit(ingot: Ingot, perfect: boolean, pair: boolean): void;
  whiffed(): void;
  poured(ingot: Ingot, points: number, casting: boolean): void;
  /** Sent to a mould of another metal. */
  refused(ingot: Ingot): void;
  floored(ingot: Ingot, count: number): void;
  /** Still in the air when the run was lost: it goes out. */
  snuffed(ingot: Ingot): void;
  failed(): void;
}

export interface Run {
  readonly ingots: Ingot[];
  time: number;
  speed: number;
  score: number;
  streak: number;
  bestStreak: number;
  onFloor: number;
  poured: number;
  perfects: number;
  castings: number;
  /** How many ingots each mould holds towards its next casting. */
  readonly filled: number[];
  /** The third ingot is down. The run closes a moment later, so the player sees it land. */
  failing: number;
  over: boolean;
  /** How the last ingot was lost. */
  lostBy: 'missed' | 'wrong mould';
  lostMetal: number;
  /** How far the moulds stand from the middle. */
  reachX: number;
  reachZ: number;
  /** The ingot the next swing would meet, or null. */
  next(): Ingot | null;
  swing(mould: number): void;
  update(dt: number): void;
}

export const TOP = 11;
export const STRIKE = 1.95;
export const REST = 0.17;
const FLIGHT = 0.36;
const SPILL = 0.42;
const RECOVER_HIT = 0.09;
const RECOVER_MISS = 0.3;
const BUFFER = 0.14;
const CLOSING = 1.1;
/** Where the lost ingots lie: between the moulds, never on top of each other. */
const SLOTS: ReadonlyArray<readonly [number, number]> = [[1.75, 1.75], [-1.75, 1.75], [1.9, -1.5]];

export function createRun(events: RunEvents, random: () => number = Math.random): Run {
  let made = 0;
  let nextHit = 3.4;
  let recover = 0;
  let queued = 0;
  let queuedMould = 0;
  let largest = 1;
  let lastMetal = -1;
  let repeats = 0;
  let known = 0;
  let lastAngle = 0;
  let taken = 0;

  const pickMetal = (): number => {
    const count = metalsAt(run.time);
    // A metal that has just joined is the next to fall, so the player meets it on its own.
    if (count > known) {
      const metal = known === 0 ? 0 : count - 1;
      known = count;
      lastMetal = metal;
      repeats = 0;
      return metal;
    }
    let metal = Math.floor(random() * count) % count;
    if (metal === lastMetal && repeats >= 1) metal = (metal + 1 + Math.floor(random() * (count - 1))) % count;
    repeats = metal === lastMetal ? repeats + 1 : 0;
    lastMetal = metal;
    return metal;
  };

  const drop = (): void => {
    const top = largestDrop(run.speed);
    const first = top > largest;
    const size = first ? top : dropSize(run.speed, random());
    if (first) largest = top;
    const fall = fallSeconds(run.speed);
    const spacing = spacingSeconds(run.speed);
    for (let i = 0; i < size; i += 1) {
      // Around the player, each well away from the one before it.
      lastAngle += Math.PI * (0.65 + random() * 0.7);
      const spotX = Math.sin(lastAngle) * 1.2;
      const spotZ = Math.cos(lastAngle) * 0.75 + 0.15;
      made += 1;
      run.ingots.push({
        id: made, metal: pickMetal(), state: 'falling', x: spotX, y: TOP + 6, z: spotZ,
        hitAt: nextHit + i * spacing, fall, spotX, spotZ,
        fromX: 0, fromY: 0, fromZ: 0, toX: 0, toZ: 0, flight: 0, target: -1, perfect: false, slot: -1, lain: 0,
      });
    }
    nextHit += (size - 1) * spacing + gapSeconds(run.speed);
    events.dropped(size, first);
  };

  const launch = (ingot: Ingot, toX: number, toZ: number): void => {
    ingot.fromX = ingot.x;
    ingot.fromY = ingot.y;
    ingot.fromZ = ingot.z;
    ingot.toX = toX;
    ingot.toZ = toZ;
    ingot.flight = 0;
  };

  const lose = (ingot: Ingot, how: 'missed' | 'wrong mould'): void => {
    run.streak = 0;
    run.lostBy = how;
    run.lostMetal = ingot.metal;
  };

  const land = (ingot: Ingot): void => {
    ingot.state = 'floor';
    ingot.lain = 0;
    run.onFloor += 1;
    events.floored(ingot, run.onFloor);
    if (run.onFloor < FLOOR_LIMIT) return;
    // The third. Nothing after it counts, so whatever else was on its way down goes out.
    run.failing = CLOSING;
    for (const other of run.ingots) {
      if (other.state !== 'falling' && other.state !== 'spilled') continue;
      other.state = 'gone';
      events.snuffed(other);
    }
  };

  const strike = (mould: number): void => {
    const lead = run.next();
    if (!lead || lead.hitAt - run.time > EARLY) {
      recover = RECOVER_MISS;
      events.whiffed();
      return;
    }
    recover = RECOVER_HIT;
    // One swing sends one ingot, and with it any other of the same metal that is at the shield too.
    const met = run.ingots.filter((o) => o === lead || (o.state === 'falling' && o.metal === lead.metal && o.hitAt - run.time <= EARLY));
    for (const ingot of met) {
      ingot.perfect = Math.abs(ingot.hitAt - run.time) <= PERFECT;
      ingot.state = 'batted';
      ingot.target = mould;
      launch(ingot, METALS[mould].x * run.reachX, METALS[mould].z * run.reachZ);
      events.hit(ingot, ingot.perfect, met.length > 1);
    }
  };

  const arrive = (ingot: Ingot): boolean => {
    if (ingot.target !== ingot.metal) {
      ingot.state = 'spilled';
      ingot.slot = taken;
      taken += 1;
      const [x, z] = SLOTS[ingot.slot % SLOTS.length];
      ingot.x = ingot.toX;
      ingot.y = 0.6;
      ingot.z = ingot.toZ;
      launch(ingot, x, z);
      lose(ingot, 'wrong mould');
      events.refused(ingot);
      return true;
    }
    run.streak += 1;
    run.bestStreak = Math.max(run.bestStreak, run.streak);
    run.poured += 1;
    if (ingot.perfect) run.perfects += 1;
    run.filled[ingot.metal] += 1;
    const casting = run.filled[ingot.metal] >= CASTING;
    if (casting) { run.filled[ingot.metal] = 0; run.castings += 1; }
    const points = ((ingot.perfect ? 20 : 10) + (casting ? 50 : 0)) * multiplierAt(run.streak);
    run.score += points;
    events.poured(ingot, points, casting);
    return false;
  };

  /** Moves one ingot. False once it is gone. */
  const move = (ingot: Ingot, dt: number): boolean => {
    if (ingot.state === 'gone') return false;
    if (ingot.state === 'falling') {
      const u = 1 - (ingot.hitAt - run.time) / ingot.fall;
      ingot.y = TOP - (TOP - STRIKE) * (0.5 * u + 0.5 * u * Math.abs(u));
      if (ingot.y <= REST) {
        ingot.y = REST;
        ingot.slot = taken;
        taken += 1;
        const [x, z] = SLOTS[ingot.slot % SLOTS.length];
        launch(ingot, x, z);
        lose(ingot, 'missed');
        land(ingot);
      }
      return true;
    }
    if (ingot.state === 'batted') {
      ingot.flight = Math.min(1, ingot.flight + dt / FLIGHT);
      // Too late to matter: the run was lost while it flew to the wrong mould.
      if (run.failing > 0 && ingot.target !== ingot.metal && ingot.flight >= 1) { events.snuffed(ingot); return false; }
      const f = ingot.flight;
      ingot.x = ingot.fromX + (ingot.toX - ingot.fromX) * f;
      ingot.z = ingot.fromZ + (ingot.toZ - ingot.fromZ) * f;
      ingot.y = ingot.fromY + (0.45 - ingot.fromY) * f + Math.sin(f * Math.PI) * 1.1;
      return f < 1 || arrive(ingot);
    }
    if (ingot.state === 'spilled') {
      ingot.flight = Math.min(1, ingot.flight + dt / SPILL);
      const f = ingot.flight;
      ingot.x = ingot.fromX + (ingot.toX - ingot.fromX) * f;
      ingot.z = ingot.fromZ + (ingot.toZ - ingot.fromZ) * f;
      ingot.y = ingot.fromY + (REST - ingot.fromY) * f + Math.sin(f * Math.PI) * 1.5;
      if (f >= 1) { ingot.fromX = ingot.x; ingot.fromZ = ingot.z; land(ingot); }
      return true;
    }
    // On the floor: it skids to its place, with one small bounce, and stays.
    ingot.lain += dt;
    const s = Math.min(1, ingot.lain / 0.4);
    const e = 1 - (1 - s) * (1 - s);
    ingot.x = ingot.fromX + (ingot.toX - ingot.fromX) * e;
    ingot.z = ingot.fromZ + (ingot.toZ - ingot.fromZ) * e;
    ingot.y = REST + Math.sin(s * Math.PI) * 0.35 * (1 - s);
    return true;
  };

  const run: Run = {
    ingots: [],
    time: 0, speed: 1, score: 0, streak: 0, bestStreak: 0, onFloor: 0, poured: 0, perfects: 0, castings: 0,
    filled: METALS.map(() => 0),
    failing: 0, over: false, lostBy: 'missed', lostMetal: 0, reachX: 4.4, reachZ: 4.2,
    next() {
      let lead: Ingot | null = null;
      for (const ingot of run.ingots) {
        if (ingot.state !== 'falling' || run.time - ingot.hitAt > LATE) continue;
        if (!lead || ingot.hitAt < lead.hitAt) lead = ingot;
      }
      return lead;
    },
    swing(mould) {
      if (run.over || run.failing > 0) return;
      if (recover > 0) { queued = BUFFER; queuedMould = mould; return; }
      strike(mould);
    },
    update(dt) {
      if (run.over) return;
      run.time += dt;
      if (run.failing > 0) {
        run.failing -= dt;
        if (run.failing <= 0) { run.over = true; events.failed(); return; }
      } else {
        run.speed = speedAt(run.time);
        while (run.time >= nextHit - fallSeconds(run.speed)) drop();
        recover = Math.max(0, recover - dt);
        queued = Math.max(0, queued - dt);
        if (queued > 0 && recover <= 0) { queued = 0; strike(queuedMould); }
      }
      for (let i = run.ingots.length - 1; i >= 0; i -= 1) if (!move(run.ingots[i], dt)) run.ingots.splice(i, 1);
    },
  };
  return run;
}
