// The rules of a run, and nothing about how it looks or sounds. Ingots come
// down to the shield; a swing sends the one at the shield to the mould the
// player faces. A ricochet bounces it off that mould into the opposite one: it
// has to be timed closer, pays three times as much, and takes a lost ingot back
// off the floor when it finishes a casting. An ingot that is missed,
// or sent to another metal's mould, ends on the floor, and the third one there
// ends the run. Slag falls among the ingots and is to be left alone: it breaks
// up by itself, and batted into a mould it spoils the casting and the streak.
import { METALS, SLAG } from './metals';
import {
  BANK, BANK_PAYS, CASTING, EARLY, FLOOR_LIMIT, LATE, PERFECT, SLAG_FROM, difficultyOf, dropSize, fallSeconds, gapSeconds, heatAt,
  largestDrop, metalsAt, multiplierAt, slagChance, spacingSeconds, speedAt, type Difficulty,
} from './pace';

export type IngotState = 'falling' | 'batted' | 'spilled' | 'floor' | 'gone';

export interface Ingot {
  id: number;
  /** An index into METALS, or SLAG. */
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
  /** The mould it is on its way to bounce off, or -1; and whether it was a ricochet at all. */
  bank: number;
  banked: boolean;
  perfect: boolean;
  /** Which of the three places on the floor it lies in, and for how long it has. */
  slot: number;
  lain: number;
}

export interface RunEvents {
  /** The next heat has begun: everything is faster from here. */
  heated(heat: number): void;
  /** This many pieces have started to fall. */
  dropped(size: number): void;
  /** The shield met a piece. The mould is the one it was sent towards. */
  hit(ingot: Ingot, mould: number, pair: boolean): void;
  /** The shield met nothing. `off` is by how many seconds the swing was early (or, below 0, late), or null with nothing near. */
  whiffed(off: number | null, ricochet: boolean): void;
  /** A ricochet has reached the first mould and turned back. */
  bounced(ingot: Ingot, mould: number): void;
  poured(ingot: Ingot, points: number, casting: boolean): void;
  /** Slag has gone into a mould: what the mould held and the streak are gone. */
  spoiled(ingot: Ingot, lost: number): void;
  /** Slag was let past and has broken up on the plate. */
  crumbled(ingot: Ingot): void;
  /** Sent to a mould of another metal. */
  refused(ingot: Ingot): void;
  floored(ingot: Ingot, count: number): void;
  /** A casting was finished by a ricochet, and this ingot is taken off the floor for it. */
  cleared(ingot: Ingot, count: number): void;
  /** Still in the air when the run was lost: it goes out. */
  snuffed(ingot: Ingot): void;
  failed(): void;
}

export interface Run {
  readonly ingots: Ingot[];
  readonly difficulty: Difficulty;
  time: number;
  heat: number;
  speed: number;
  score: number;
  streak: number;
  bestStreak: number;
  onFloor: number;
  poured: number;
  perfects: number;
  castings: number;
  ricochets: number;
  spoils: number;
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
  /** The next ingot to bat, or null. Never slag. */
  next(): Ingot | null;
  swing(mould: number, ricochet: boolean): void;
  update(dt: number): void;
}

export const TOP = 11;
export const STRIKE = 1.95;
export const REST = 0.17;
const FLIGHT = 0.36;
const TO_BANK = 0.24;
const FROM_BANK = 0.46;
const SPILL = 0.42;
const RECOVER_HIT = 0.09;
const RECOVER_MISS = 0.3;
/** Slag jars the shield. */
const RECOVER_SLAG = 0.42;
const BUFFER = 0.14;
const CLOSING = 1.1;
/** The extra moment before the first drop of a new heat. */
const BREATH = 0.3;
/** Slag comes apart here, just above the plate the player stands on. */
const CRUMBLE = 0.32;
/** Where the lost ingots lie: between the moulds, never on top of each other. */
const SLOTS: ReadonlyArray<readonly [number, number]> = [[1.75, 1.75], [-1.75, 1.75], [1.9, -1.5]];

/** The mould across the floor: right and left, far and near. */
export const across = (mould: number): number => (mould % 2 === 0 ? mould + 1 : mould - 1);

export function createRun(events: RunEvents, difficulty: Difficulty = difficultyOf('normal'), random: () => number = Math.random): Run {
  const early = EARLY * difficulty.window;
  const late = LATE * difficulty.window;
  const perfect = PERFECT * difficulty.window;
  const close = BANK * difficulty.window;
  const opening = speedAt(difficulty.from, difficulty);
  let made = 0;
  // The first ingot is on its way a fifth of a second after the run begins.
  let nextHit = fallSeconds(opening) + 0.2;
  let recover = 0;
  let queued = 0;
  let queuedMould = 0;
  let queuedRicochet = false;
  let largest = largestDrop(difficulty.from);
  let slagSeen = difficulty.from >= SLAG_FROM;
  let lastMetal = -1;
  let repeats = 0;
  let known = 0;
  let lastAngle = 0;

  const pickMetal = (): number => {
    const count = metalsAt(run.heat);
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

  const send = (metal: number, hitAt: number, fall: number): void => {
    // Around the player, each well away from the one before it.
    lastAngle += Math.PI * (0.65 + random() * 0.7);
    const spotX = Math.sin(lastAngle) * 1.2;
    const spotZ = Math.cos(lastAngle) * 0.75 + 0.15;
    made += 1;
    run.ingots.push({
      id: made, metal, state: 'falling', x: spotX, y: TOP + 6, z: spotZ, hitAt, fall, spotX, spotZ,
      fromX: 0, fromY: 0, fromZ: 0, toX: 0, toZ: 0, flight: 0, target: -1, bank: -1, banked: false, perfect: false, slot: -1, lain: 0,
    });
  };

  const drop = (): void => {
    const top = largestDrop(run.heat);
    const first = top > largest;
    if (first) largest = top;
    // The first slag of a run falls alone, so the player meets it on its own.
    const alone = !slagSeen && run.heat >= SLAG_FROM;
    const size = alone ? 0 : first ? top : dropSize(run.heat, random());
    const slagAt = alone ? 0 : random() < slagChance(run.heat) && slagSeen ? Math.floor(random() * (size + 1)) : -1;
    if (alone) slagSeen = true;
    const pieces = size + (slagAt >= 0 ? 1 : 0);
    const fall = fallSeconds(run.speed);
    const spacing = spacingSeconds(run.speed);
    for (let i = 0; i < pieces; i += 1) send(i === slagAt ? SLAG : pickMetal(), nextHit + i * spacing, fall);
    nextHit += (pieces - 1) * spacing + gapSeconds(run.speed);
    events.dropped(pieces);
  };

  const launch = (ingot: Ingot, toX: number, toZ: number): void => {
    ingot.fromX = ingot.x;
    ingot.fromY = ingot.y;
    ingot.fromZ = ingot.z;
    ingot.toX = toX;
    ingot.toZ = toZ;
    ingot.flight = 0;
  };

  /** The first of the places on the floor with nothing in it or on its way there. */
  const freeSlot = (): number => {
    for (let slot = 0; slot < SLOTS.length; slot += 1) {
      if (!run.ingots.some((o) => o.slot === slot && (o.state === 'floor' || o.state === 'spilled'))) return slot;
    }
    return 0;
  };

  const clearOne = (): void => {
    const lain = run.ingots.find((o) => o.state === 'floor');
    if (!lain) return;
    lain.state = 'gone';
    run.onFloor -= 1;
    events.cleared(lain, run.onFloor);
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

  /** The slag at the shield now, or null. */
  const slagNear = (): Ingot | null => {
    let near: Ingot | null = null;
    for (const piece of run.ingots) {
      const until = piece.hitAt - run.time;
      if (piece.metal !== SLAG || piece.state !== 'falling' || until > early * 0.7 || until < -late) continue;
      if (!near || Math.abs(until) < Math.abs(near.hitAt - run.time)) near = piece;
    }
    return near;
  };

  const bat = (piece: Ingot, mould: number, ricochet: boolean, pair: boolean): void => {
    piece.perfect = Math.abs(piece.hitAt - run.time) <= perfect;
    piece.state = 'batted';
    piece.target = ricochet ? across(mould) : mould;
    piece.bank = ricochet ? mould : -1;
    piece.banked = ricochet;
    // A ricochet strikes the near lip of the first mould, not its middle.
    const reach = ricochet ? 0.8 : 1;
    launch(piece, METALS[mould].x * run.reachX * reach, METALS[mould].z * run.reachZ * reach);
    events.hit(piece, mould, pair);
  };

  const strike = (mould: number, ricochet: boolean): void => {
    const lead = run.next();
    const off = lead ? lead.hitAt - run.time : Infinity;
    // The shield meets whatever is nearest its moment, and slag is as solid as anything.
    const slag = slagNear();
    if (slag && Math.abs(slag.hitAt - run.time) < Math.abs(off)) {
      recover = RECOVER_SLAG;
      bat(slag, mould, ricochet, false);
      return;
    }
    if (!lead || off > early || (ricochet && Math.abs(off) > close)) {
      recover = RECOVER_MISS;
      events.whiffed(off < 0.6 ? off : null, ricochet);
      return;
    }
    recover = RECOVER_HIT;
    // One swing sends one ingot, and with it any other of the same metal that is at the shield too.
    const met = run.ingots.filter((o) => o === lead || (o.state === 'falling' && o.metal === lead.metal && o.hitAt - run.time <= early));
    for (const ingot of met) bat(ingot, mould, ricochet, met.length > 1);
  };

  /** The end of a flight. False if the piece is gone with it. */
  const arrive = (ingot: Ingot): boolean => {
    if (ingot.bank >= 0) {
      const from = ingot.bank;
      ingot.bank = -1;
      launch(ingot, METALS[ingot.target].x * run.reachX, METALS[ingot.target].z * run.reachZ);
      events.bounced(ingot, from);
      return true;
    }
    if (ingot.metal === SLAG) {
      const lost = run.filled[ingot.target];
      run.filled[ingot.target] = 0;
      run.spoils += 1;
      events.spoiled(ingot, lost);
      run.streak = 0;
      return false;
    }
    if (ingot.target !== ingot.metal) {
      ingot.slot = freeSlot();
      ingot.state = 'spilled';
      const [x, z] = SLOTS[ingot.slot];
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
    if (ingot.banked) run.ricochets += 1;
    run.filled[ingot.metal] += 1;
    const casting = run.filled[ingot.metal] >= CASTING;
    if (casting) { run.filled[ingot.metal] = 0; run.castings += 1; }
    const worth = (ingot.perfect ? 2 : 1) * (ingot.banked ? BANK_PAYS : 1) + (casting ? 5 : 0);
    const points = difficulty.points * worth * multiplierAt(run.streak);
    run.score += points;
    events.poured(ingot, points, casting);
    if (casting && ingot.banked && run.failing <= 0) clearOne();
    return false;
  };

  /** Moves one ingot. False once it is gone. */
  const move = (ingot: Ingot, dt: number): boolean => {
    if (ingot.state === 'gone') return false;
    if (ingot.state === 'falling') {
      const u = 1 - (ingot.hitAt - run.time) / ingot.fall;
      ingot.y = TOP - (TOP - STRIKE) * (0.5 * u + 0.5 * u * Math.abs(u));
      if (ingot.metal === SLAG && ingot.y <= CRUMBLE) {
        ingot.y = CRUMBLE;
        events.crumbled(ingot);
        return false;
      }
      if (ingot.y <= REST) {
        ingot.y = REST;
        ingot.slot = freeSlot();
        const [x, z] = SLOTS[ingot.slot];
        launch(ingot, x, z);
        lose(ingot, 'missed');
        land(ingot);
      }
      return true;
    }
    if (ingot.state === 'batted') {
      const back = ingot.banked && ingot.bank < 0;
      ingot.flight = Math.min(1, ingot.flight + dt / (ingot.bank >= 0 ? TO_BANK : back ? FROM_BANK : FLIGHT));
      // Too late to matter: the run was lost while it flew to the wrong mould.
      if (run.failing > 0 && ingot.bank < 0 && ingot.target !== ingot.metal && ingot.flight >= 1) { events.snuffed(ingot); return false; }
      const f = ingot.flight;
      ingot.x = ingot.fromX + (ingot.toX - ingot.fromX) * f;
      ingot.z = ingot.fromZ + (ingot.toZ - ingot.fromZ) * f;
      // To the first mould nearly flat, back over the player's head in a high arc.
      const end = ingot.bank >= 0 ? 0.75 : 0.45;
      ingot.y = ingot.fromY + (end - ingot.fromY) * f + Math.sin(f * Math.PI) * (ingot.bank >= 0 ? 0.25 : back ? 2.9 : 1.1);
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
    difficulty,
    time: 0, heat: difficulty.from, speed: opening,
    score: 0, streak: 0, bestStreak: 0, onFloor: 0, poured: 0, perfects: 0, castings: 0, ricochets: 0, spoils: 0,
    filled: METALS.map(() => 0),
    failing: 0, over: false, lostBy: 'missed', lostMetal: 0, reachX: 4.4, reachZ: 4.2,
    next() {
      let lead: Ingot | null = null;
      for (const ingot of run.ingots) {
        if (ingot.state !== 'falling' || ingot.metal === SLAG || run.time - ingot.hitAt > late) continue;
        if (!lead || ingot.hitAt < lead.hitAt) lead = ingot;
      }
      return lead;
    },
    swing(mould, ricochet) {
      if (run.over || run.failing > 0) return;
      if (recover > 0) { queued = BUFFER; queuedMould = mould; queuedRicochet = ricochet; return; }
      strike(mould, ricochet);
    },
    update(dt) {
      if (run.over) return;
      run.time += dt;
      if (run.failing > 0) {
        run.failing -= dt;
        if (run.failing <= 0) { run.over = true; events.failed(); return; }
      } else {
        const heat = heatAt(run.time, difficulty);
        if (heat > run.heat) {
          run.heat = heat;
          run.speed = speedAt(heat, difficulty);
          nextHit += BREATH;
          events.heated(heat);
        }
        while (run.time >= nextHit - fallSeconds(run.speed)) drop();
        recover = Math.max(0, recover - dt);
        queued = Math.max(0, queued - dt);
        if (queued > 0 && recover <= 0) { queued = 0; strike(queuedMould, queuedRicochet); }
      }
      for (let i = run.ingots.length - 1; i >= 0; i -= 1) if (!move(run.ingots[i], dt)) run.ingots.splice(i, 1);
    },
  };
  return run;
}
