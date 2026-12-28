// Ricochet Foundry. Stand on the casting floor, face the mould that matches the
// ingot coming down, and swing as the ring closes on it, or send it off the
// opposite mould for three times the points. Leave the slag alone. Three ingots
// on the floor end the run, and every heat is faster than the last.
//
// This file puts the parts together. The rules are in run.ts and pace.ts, the
// controls in aim.ts, the camera in framing.ts, and what is seen and heard in
// world.ts, machines.ts, air.ts, gloss.ts, founder.ts, moulds.ts, ingots.ts,
// sparks.ts, impact.ts, overlay.ts, finish.ts and audio.ts.
import * as THREE from 'three';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { createAim } from './aim';
import { createAir } from './air';
import { createSound } from './audio';
import { buildFounder } from './founder';
import { createFraming } from './framing';
import { createFinish } from './finish';
import { createGloss } from './gloss';
import { createImpact } from './impact';
import { createIngotViews } from './ingots';
import { buildMachines } from './machines';
import { METALS, SLAG } from './metals';
import { buildMoulds } from './moulds';
import { createOverlay } from './overlay';
import { DIFFICULTIES, FLOOR_LIMIT, PAIRS_FROM, SLAG_FROM, THREES_FROM, difficultyOf, heatPart, multiplierAt } from './pace';
import { across, createRun, type Run, type RunEvents } from './run';
import { createSparks } from './sparks';
import { buildWorld } from './world';

/** What is kept between visits: the best score, the best of the runs that were played to their end, and that the player has played a run and landed a ricochet. */
const BEST = 'best';
const FINISHED = 'finished';
const PLAYED = 'played';
const RICOCHETED = 'ricocheted';

const PALE = '#fff0dc';
const figure = (value: number): string => value.toLocaleString('en-US');

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const world = buildWorld(kit, scene);
  const moulds = buildMoulds(kit, scene, world.iron);
  const founder = buildFounder(kit, scene, world.steel);
  const ingots = createIngotViews(kit, scene, world.iron.bumpMap);
  const sparks = createSparks(kit, scene);
  const impact = createImpact(kit, scene);
  const air = createAir(kit, scene);
  const gloss = createGloss(kit, scene);
  const framing = createFraming();
  const overlay = createOverlay(kit);
  const sound = createSound(kit);
  const aim = createAim();
  const { camera } = framing;
  const finish = createFinish(kit, scene, camera);
  const ember = new THREE.Color(0xc2521c);
  const machines = buildMachines(kit, scene, world.iron, world.steel, world.brass, (x, y, z) => sparks.burst(x, y, z, 7, ember, 0, 1.6, 0.6, 1.5));

  const facingOf = (mould: number): number => Math.atan2(METALS[mould].x, METALS[mould].z);
  const pale = new THREE.Color(0xfff0dc);
  const dull = new THREE.Color(0x6a5a50);
  let best = 0;
  let beaten = false;
  let opening = false;
  let progress = 0;
  let device: InputState['device'] = 'keyboard';
  let multiplier = 1;
  let heatShown = 0;

  /** What a new heat brings, in a line. The second is quiet enough to teach the ricochet in. */
  const heatWords = (heat: number): string => {
    if (heat === 2 && kit.store.get(RICOCHETED) !== true) {
      const how = device === 'touch' ? 'tap Ricochet' : device === 'gamepad' ? 'press B' : 'right-click or press G';
      return `Heat 2. For triple points, face the opposite mould and ${how}.`;
    }
    if (heat === PAIRS_FROM) return `Heat ${heat}. They come in pairs now.`;
    if (heat === SLAG_FROM) return `Heat ${heat}. Black slag falls too. Let it pass.`;
    if (heat === THREES_FROM) return `Heat ${heat}. Threes now. Take the lowest first.`;
    return `Heat ${heat}. Faster.`;
  };

  // What each thing that happens in a run looks and sounds like. `quiet` is the title screen's own
  // run, which plays itself behind the menu.
  const eventsFor = (quiet: boolean): RunEvents => ({
    heated(heat) {
      world.surge();
      sparks.burst(0, 1.8, -7, 60, ingots.colors[0], 0, 6, 5, 3.4);
      if (quiet) return;
      sound.heat(heat);
      kit.hud.say(heatWords(heat), heat === 2 ? 5 : 2.4);
    },
    dropped(size) {
      if (!quiet) sound.drop(size);
    },
    hit(ingot, mould, pair) {
      const color = ingots.colors[ingot.metal];
      const slag = ingot.metal === SLAG;
      const strong = ingot.perfect || ingot.banked;
      const { x, z } = METALS[mould];
      founder.swing(Math.atan2(ingot.x, ingot.z), color);
      sparks.burst(ingot.x, ingot.y, ingot.z, strong ? 46 : 26, slag ? dull : color, x * 6, 3.4, z * 6, strong ? 4.2 : 3);
      impact.ring(ingot.x, ingot.y, ingot.z, slag ? dull : color, strong ? 4.4 : 2.8, 0.32);
      impact.flare(ingot.x, ingot.y + 0.4, ingot.z + 0.6, slag ? dull : color, strong ? 58 : 36);
      if (!kit.reducedMotion) framing.punch(strong ? 0.5 : 0.22);
      if (strong && !slag) sparks.burst(ingot.x, ingot.y, ingot.z, 12, pale, 0, 2, 0, 5);
      if (quiet) return;
      if (slag) {
        sound.slag();
        if (!kit.reducedMotion) framing.shake(0.5);
        overlay.pop(ingot.x, ingot.y + 0.5, ingot.z, 'Slag', PALE, false);
        return;
      }
      sound.hit(strong, METALS[mould].x * 2);
      if (!kit.reducedMotion) framing.shake(strong ? 0.34 : 0.18);
      if (pair || ingot.perfect) overlay.pop(ingot.x, ingot.y + 0.5, ingot.z, pair ? 'Pair' : 'Perfect', PALE, false);
    },
    whiffed(off, ricochet) {
      founder.swing(null, dull);
      if (quiet) return;
      sound.whiff();
      if (off !== null) overlay.pop(0, 2.3, 0, off < 0 ? 'Too late' : ricochet ? 'Too early: wait for white' : 'Too early', PALE, false);
    },
    bounced(ingot, mould) {
      const color = ingots.colors[ingot.metal];
      moulds.knock(mould);
      sparks.burst(ingot.x, ingot.y, ingot.z, 34, color, -METALS[mould].x * 4, 4.5, -METALS[mould].z * 4, 3);
      sparks.burst(ingot.x, ingot.y, ingot.z, 10, pale, 0, 3, 0, 4);
      impact.ring(ingot.x, ingot.y, ingot.z, color, 3.6, 0.34);
      impact.flare(ingot.x, ingot.y + 0.6, ingot.z + 0.5, color, 50);
      if (quiet) return;
      sound.bounce(ingot.x);
      if (!kit.reducedMotion) framing.shake(0.26);
    },
    poured(ingot, points, casting) {
      const { x, z, css } = METALS[ingot.metal];
      const color = ingots.colors[ingot.metal];
      const large = casting || ingot.banked;
      moulds.pour(ingot.metal, casting);
      air.steam(ingot.x, 0.8, ingot.z, casting ? 12 : 5, color, casting ? 2.1 : 1.4);
      sparks.burst(ingot.x, 0.7, ingot.z, large ? 60 : 22, color, x * 0.5, 4.2, z * 0.5, large ? 3.6 : 1.9);
      impact.ring(ingot.x, 0.62, ingot.z, color, casting ? 6.4 : ingot.banked ? 4.6 : 3, casting ? 0.55 : 0.36);
      if (quiet) return;
      sound.pour(run.streak, ingot.x);
      if (casting) sound.casting();
      overlay.pop(ingot.x, 1.1, ingot.z, `${ingot.banked ? 'Ricochet ' : casting ? 'Casting ' : ''}+${figure(points)}`, css, large);
      if (ingot.banked && kit.store.get(RICOCHETED) !== true) kit.store.set(RICOCHETED, true);
      if (run.score <= best) return;
      // Kept as it is made, so a run that is left half way still counts.
      kit.store.set(BEST, run.score);
      if (beaten || best === 0) return;
      beaten = true;
      kit.hud.say('New best. Keep it going.', 2.5);
    },
    refused(ingot) {
      moulds.refuse(ingot.target);
      sparks.burst(ingot.x, 0.8, ingot.z, 16, dull, 0, 3, 0, 2.6);
      if (quiet) return;
      sound.refuse(ingot.x);
      overlay.pop(ingot.x, 1.1, ingot.z, 'Wrong mould', PALE, false);
    },
    spoiled(ingot, lost) {
      moulds.spoil(ingot.target);
      air.steam(ingot.x, 0.7, ingot.z, 10, dull, 2);
      sparks.burst(ingot.x, 0.7, ingot.z, 40, dull, 0, 4, 0, 3);
      impact.ring(ingot.x, 0.62, ingot.z, dull, 4, 0.45);
      if (quiet) return;
      sound.spoil(ingot.x);
      overlay.pop(ingot.x, 1.1, ingot.z, lost > 0 ? 'Casting spoiled' : 'Slag in the mould', PALE, false);
    },
    crumbled(ingot) {
      air.steam(ingot.x, 0.3, ingot.z, 3, dull, 1.1);
      sparks.burst(ingot.x, 0.35, ingot.z, 26, dull, 0, 1.6, 0, 2.2);
      impact.ring(ingot.x, 0.12, ingot.z, dull, 1.9, 0.3);
      if (!quiet) sound.crumble(ingot.x);
    },
    floored(ingot, count) {
      const color = ingots.colors[ingot.metal];
      sparks.burst(ingot.x, 0.2, ingot.z, 34, color, 0, 2.6, 0, 3.4);
      impact.ring(ingot.x, 0.1, ingot.z, color, 5.5, 0.5);
      air.scorch(ingot.toX, ingot.toZ);
      air.steam(ingot.toX, 0.3, ingot.toZ, 9, color, 1.8);
      if (quiet) return;
      sound.floor(count, ingot.x);
      overlay.hurt();
      if (!kit.reducedMotion) framing.shake(0.8);
      if (count === 2) kit.hud.say('Two on the floor. One more ends the run.', 3);
    },
    cleared(ingot, count) {
      const color = ingots.colors[ingot.metal];
      sparks.burst(ingot.x, 0.3, ingot.z, 60, color, 0, 8, 0, 1.6);
      sparks.burst(ingot.x, 0.3, ingot.z, 20, pale, 0, 6, 0, 2.4);
      impact.ring(ingot.x, 0.1, ingot.z, pale, 5, 0.55);
      if (quiet) return;
      air.steam(ingot.x, 0.3, ingot.z, 8, pale, 1.6);
      sound.clear();
      overlay.pop(ingot.x, 0.8, ingot.z, 'Cleared', PALE, true);
      kit.hud.say(count === 0 ? 'The floor is clear.' : 'One off the floor.', 2);
    },
    snuffed(ingot) {
      sparks.burst(ingot.x, ingot.y, ingot.z, 14, ingots.colors[ingot.metal], 0, 0, 0, 2.4);
    },
    failed() {
      if (quiet) return;
      sound.fail();
      const minutes = Math.floor(run.time / 60);
      const seconds = String(Math.floor(run.time % 60)).padStart(2, '0');
      const name = METALS[run.lostMetal].name;
      best = Math.max(best, run.score);
      kit.store.set(PLAYED, true);
      // The end screen's own best knows only finished runs. When a run that was left early beats them all, say so.
      const finished = Math.max(Number(kit.store.get(FINISHED)) || 0, run.score);
      kit.store.set(FINISHED, finished);
      const aside = best > finished ? ` Your best is still ${figure(best)}, from a run you left early.` : '';
      kit.end({
        won: false,
        title: 'The floor is full',
        reason: `Three ingots on the floor. The last was ${name}, ${run.lostBy === 'missed' ? 'and the shield missed it' : 'sent to the wrong mould'}.${aside}`,
        results: [
          { label: 'Ingots poured', value: String(run.poured) },
          { label: 'Perfect hits', value: String(run.perfects) },
          { label: 'Ricochets', value: String(run.ricochets) },
          { label: 'Best streak', value: String(run.bestStreak) },
          { label: 'Heat reached', value: String(run.heat) },
          { label: 'Time', value: `${minutes}:${seconds}` },
        ],
      });
    },
  });

  let run: Run = createRun(eventsFor(false));
  let demo: Run = createRun(eventsFor(true));
  let demoFacing = 0;

  /** Moves everything that is seen to where the run says it is. */
  const show = (dt: number, shown: Run, faced: number, menu: boolean): void => {
    framing.update(dt, kit.hud.layout(), menu, kit.reducedMotion);
    shown.reachX = framing.reachX;
    shown.reachZ = framing.reachZ;
    moulds.setReach(framing.reachX, framing.reachZ);
    moulds.update(dt, faced, shown.filled);
    const lost = shown.failing > 0 || shown.over;
    const lead = lost ? null : shown.next();
    founder.update(dt, facingOf(faced), lost ? 1 : 0, lead ? Math.min(1, Math.max(0, (lead.y - 2.5) / 5)) : 0);
    ingots.update(dt, shown);
    world.update(dt, progress, lost);
    machines.update(dt, menu ? 1 : shown.speed, sound.phase);
    air.update(dt, progress, camera);
    gloss.update(shown, ingots.meshes, ingots.colors, world.fire);
    // A ricochet leaves sparks along its way, so the eye can follow it over the player's head.
    if (dt > 0) for (const o of shown.ingots) if (o.banked && o.state === 'batted') sparks.burst(o.x, o.y, o.z, 2, ingots.colors[o.metal], 0, 0, 0, 0.7);
    sparks.update(dt);
    impact.update(dt, camera);
  };

  const swingWord = (input: InputState): string => {
    if (input.device === 'touch') return 'Drag on the left to face the mould of the same colour. Tap Swing as the ring closes.';
    if (input.device === 'gamepad') return 'Face the mould of the same colour with the left stick. Press A as the ring closes.';
    return 'Face the mould of the same colour with the arrow keys or the mouse. Click or press Space as the ring closes.';
  };

  /** The kit's own read-outs: the goal, how it is going, and how soon it speeds up. */
  const readouts = (): void => {
    const { hud } = kit;
    const goal = beaten ? 'New best: keep it going' : best > 0 ? `Beat ${figure(best)}` : 'Match the mould';
    hud.objective(run.onFloor > 0 ? 'Casting by ricochet clears one' : goal);
    if (heatShown !== run.heat) {
      // The kit writes a meter's label once, so a new heat is a new meter.
      hud.meter('heat', '', null);
      heatShown = run.heat;
    }
    hud.meter('heat', `Heat ${run.heat}`, heatPart(run.time, run.difficulty));
    hud.counter('floor', 'On floor', `${run.onFloor} / ${FLOOR_LIMIT}`);
    hud.counter('streak', 'Multiplier', `x${multiplier}`);
    hud.counter('best', 'Best', figure(Math.max(best, run.score)));
    hud.counter('score', 'Score', figure(run.score));
  };

  /** Says when the multiplier moves, over the player's head. */
  const streaks = (): void => {
    const now = multiplierAt(run.streak);
    if (now === multiplier) return;
    if (now > multiplier) {
      sound.step(now);
      impact.ring(0, 0.12, 0, pale, 5.4, 0.5);
      overlay.pop(0, 2.6, 0, `x${now}`, PALE, true);
    } else {
      overlay.pop(0, 2.6, 0, 'Streak lost', PALE, false);
    }
    multiplier = now;
  };

  return {
    scene,
    camera,
    render(renderer) { finish.render(renderer); },
    start(options) {
      run = createRun(eventsFor(false), difficultyOf(options.difficulty));
      best = Number(kit.store.get(BEST)) || 0;
      beaten = false;
      opening = true;
      multiplier = 1;
      heatShown = 0;
      progress = 0;
      aim.reset();
      founder.reset();
      moulds.reset();
      sparks.clear();
      impact.clear();
      air.clear();
      overlay.clear();
      sound.begin();
    },
    update(dt, input) {
      device = input.device;
      if (opening) {
        opening = false;
        if (kit.store.get(PLAYED) !== true) kit.hud.say(swingWord(input), 5);
        else if (run.heat >= SLAG_FROM) kit.hud.say(`Heat ${run.heat} already. Let the black slag pass.`, 3);
      }
      aim.update(dt, input);
      // Space and the controller's A swing too, and Shift and B ricochet: both are under a thumb or finger already.
      if (input.pressed('secondary') || input.pressed('dash')) run.swing(aim.mould, true);
      else if (input.pressed('primary') || input.pressed('jump')) run.swing(aim.mould, false);
      run.update(dt);
      progress = Math.max(progress, 1 - 1 / (1 + (run.heat - 1 + heatPart(run.time, run.difficulty)) * 0.14));
      show(dt, run, aim.mould, false);
      if (run.over) { overlay.clear(); return; }

      streaks();
      readouts();
      overlay.draw(dt, camera, kit.hud.layout(), run.onFloor);
      sound.update(run.speed, run.failing <= 0, run.onFloor / FLOOR_LIMIT);
    },
    idle(dt) {
      if (run.over) {
        // The end screen: the lost run stays as it fell, cooling.
        for (const ingot of run.ingots) if (ingot.state === 'floor') ingot.lain += dt;
        show(dt, run, aim.mould, true);
      } else {
        // The title: the foundry works by itself, at an easy pace, and never fails.
        const next = demo.next();
        const ricochet = next !== null && next.id % 4 === 0;
        if (next && next.hitAt - demo.time < 0.5) demoFacing = ricochet ? across(next.metal) : next.metal;
        if (next && demo.time >= next.hitAt - 0.02) demo.swing(demoFacing, ricochet);
        if (demo.time > 40) demo = createRun(eventsFor(true));
        demo.update(dt);
        show(dt, demo, demoFacing, true);
      }
      sound.update(1, false, 0);
    },
    snapshot() {
      return {
        score: run.score,
        progress,
        health: Math.max(0, 1 - run.onFloor / FLOOR_LIMIT),
        stats: {
          heat: run.heat,
          speed: Math.round(run.speed * 100) / 100,
          lives: Math.max(0, FLOOR_LIMIT - run.onFloor),
          multiplier: multiplierAt(run.streak),
          streak: run.streak,
          bestStreak: run.bestStreak,
          poured: run.poured,
          perfects: run.perfects,
          castings: run.castings,
          ricochets: run.ricochets,
          spoils: run.spoils,
          facing: aim.mould,
        },
      };
    },
  };
}

export const gameDefinition: GameDefinition = {
  title: 'Ricochet Foundry',
  tagline: 'Match the metal. Swing on the ring.',
  briefing: 'Bat each falling ingot into the mould of its own colour: face the mould and swing as the ring closes. They come faster, in pairs, then in threes. Three ingots on the floor end the run.',
  theme: { accent: '#ff7d3a', ink: '#f7ebdf', surface: '#120b08' },
  actions: { primary: 'Swing', secondary: 'Ricochet' },
  options: [{ id: 'difficulty', label: 'Level', choices: DIFFICULTIES }],
  setup,
};
