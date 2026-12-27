// Ricochet Foundry. Stand on the casting floor, face the mould that matches the
// ingot coming down, and swing as the ring closes on it. Three ingots on the
// floor end the run, and the foundry never stops getting faster.
//
// This file puts the parts together. The rules are in run.ts and pace.ts, the
// controls in aim.ts, the camera in framing.ts, and what is seen and heard in
// world.ts, founder.ts, moulds.ts, ingots.ts, sparks.ts, overlay.ts, audio.ts.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { createAim } from './aim';
import { createSound } from './audio';
import { buildFounder } from './founder';
import { createFraming } from './framing';
import { createIngotViews } from './ingots';
import { METALS } from './metals';
import { buildMoulds } from './moulds';
import { createOverlay } from './overlay';
import { FLOOR_LIMIT, multiplierAt } from './pace';
import { createRun, type Run, type RunEvents } from './run';
import { createSparks } from './sparks';
import { buildWorld } from './world';

const BEST = 'best';

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const world = buildWorld(kit, scene);
  const moulds = buildMoulds(kit, scene, world.iron);
  const founder = buildFounder(kit, scene, world.steel);
  const ingots = createIngotViews(kit, scene, world.iron.bumpMap);
  const sparks = createSparks(kit, scene);
  const framing = createFraming();
  const overlay = createOverlay(kit);
  const sound = createSound(kit);
  const aim = createAim();
  const { camera } = framing;

  const facingOf = (mould: number): number => Math.atan2(METALS[mould].x, METALS[mould].z);
  const pale = new THREE.Color(0xfff0dc);
  const dull = new THREE.Color(0x6a5a50);
  let best = 0;
  let beaten = false;
  let practising = false;
  let progress = 0;

  // What each thing that happens in a run looks and sounds like. `quiet` is the title screen's own
  // run, which plays itself behind the menu.
  const eventsFor = (quiet: boolean): RunEvents => ({
    dropped(size, first) {
      if (quiet) return;
      sound.drop(size);
      if (first) kit.hud.say(size === 2 ? 'They come in pairs now.' : 'Threes now. Take the lowest first.', 2.5);
    },
    hit(ingot, perfect, pair) {
      const color = ingots.colors[ingot.metal];
      founder.swing(Math.atan2(ingot.x, ingot.z), color);
      const { x, z } = METALS[ingot.target];
      sparks.burst(ingot.x, ingot.y, ingot.z, perfect ? 46 : 26, color, x * 6, 3.4, z * 6, perfect ? 4.2 : 3);
      if (perfect) sparks.burst(ingot.x, ingot.y, ingot.z, 12, pale, 0, 2, 0, 5);
      if (quiet) return;
      sound.hit(perfect);
      if (!kit.reducedMotion) framing.shake(perfect ? 0.32 : 0.18);
      if (perfect || pair) overlay.pop(ingot.x, ingot.y + 0.5, ingot.z, pair ? 'Pair' : 'Perfect', '#fff0dc', false);
    },
    whiffed() {
      founder.swing(null, dull);
      if (!quiet) sound.whiff();
    },
    poured(ingot, points, casting) {
      const { x, z, css } = METALS[ingot.metal];
      const color = ingots.colors[ingot.metal];
      moulds.pour(ingot.metal, casting);
      sparks.burst(ingot.x, 0.7, ingot.z, casting ? 60 : 22, color, x * 0.5, 4.2, z * 0.5, casting ? 3.6 : 1.9);
      if (quiet) return;
      sound.pour(run.streak);
      if (casting) sound.casting();
      overlay.pop(ingot.x, 1.1, ingot.z, casting ? `Casting +${points}` : `+${points}`, css, casting);
      if (!beaten && best > 0 && run.score > best) {
        beaten = true;
        kit.hud.say('New best. Keep it going.', 2.5);
      }
    },
    refused(ingot) {
      moulds.refuse(ingot.target);
      sparks.burst(ingot.x, 0.8, ingot.z, 16, dull, 0, 3, 0, 2.6);
      if (quiet) return;
      sound.refuse();
      overlay.pop(ingot.x, 1.1, ingot.z, 'Wrong mould', '#fff0dc', false);
    },
    floored(ingot, count) {
      sparks.burst(ingot.x, 0.2, ingot.z, 34, ingots.colors[ingot.metal], 0, 2.6, 0, 3.4);
      if (quiet) return;
      sound.floor(count);
      overlay.hurt();
      if (!kit.reducedMotion) framing.shake(0.8);
      if (count === 2) kit.hud.say('Two on the floor. One more ends the run.', 3);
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
      if (run.score > best) { best = run.score; kit.store.set(BEST, best); }
      kit.end({
        won: false,
        title: 'The floor is full',
        reason: run.lostBy === 'missed'
          ? `Three ingots reached the floor. The last was ${name}, and the shield missed it.`
          : `Three ingots reached the floor. The last was ${name}, sent to the wrong mould.`,
        results: [
          { label: 'Ingots poured', value: String(run.poured) },
          { label: 'Perfect hits', value: String(run.perfects) },
          { label: 'Best streak', value: String(run.bestStreak) },
          { label: 'Castings', value: String(run.castings) },
          { label: 'Top speed', value: `${run.speed.toFixed(1)}x` },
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
    framing.update(dt, kit.hud.layout(), menu);
    shown.reachX = framing.reachX;
    shown.reachZ = framing.reachZ;
    moulds.setReach(framing.reachX, framing.reachZ);
    moulds.update(dt, faced, shown.filled);
    founder.update(dt, facingOf(faced), shown.failing > 0 || shown.over ? 1 : 0);
    ingots.update(dt, shown);
    world.update(dt, progress);
    sparks.update(dt);
  };

  const swingWord = (input: InputState): string => {
    if (input.device === 'touch') return 'Drag on the left to face the mould of the same colour. Tap Swing as the ring closes.';
    if (input.device === 'gamepad') return 'Face the mould of the same colour with the left stick. Press A as the ring closes.';
    return 'Face the mould of the same colour with the arrow keys or the mouse. Click or press Space as the ring closes.';
  };

  let composer: EffectComposer | null = null;
  const sized = new THREE.Vector2();
  let composedAt = '';

  return {
    scene,
    camera,
    render(renderer) {
      if (kit.quality === 'low') { renderer.render(scene, camera); return; }
      renderer.getDrawingBufferSize(sized);
      if (!composer) {
        const target = new THREE.WebGLRenderTarget(sized.x, sized.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 });
        composer = new EffectComposer(renderer, target);
        composer.addPass(new RenderPass(scene, camera));
        composer.addPass(new UnrealBloomPass(new THREE.Vector2(sized.x / 2, sized.y / 2), 0.42, 0.55, 0.95));
        composer.addPass(new OutputPass());
      }
      const key = `${sized.x}x${sized.y}`;
      if (key !== composedAt) { composedAt = key; composer.setSize(sized.x, sized.y); }
      composer.render();
    },
    start() {
      run = createRun(eventsFor(false));
      best = Number(kit.store.get(BEST)) || 0;
      beaten = false;
      practising = true;
      progress = 0;
      aim.reset();
      founder.reset();
      moulds.reset();
      sparks.clear();
      overlay.clear();
      sound.begin();
    },
    update(dt, input) {
      if (practising) {
        practising = false;
        kit.hud.say(swingWord(input), 5);
      }
      aim.update(input);
      // Space and the controller's A swing too: the thumb is quicker than reaching for F.
      if (input.pressed('primary') || input.pressed('jump')) run.swing(aim.mould);
      run.update(dt);
      progress = Math.max(progress, 1 - 1 / run.speed);
      show(dt, run, aim.mould, false);
      if (run.over) { overlay.clear(); return; }

      const hud = kit.hud;
      hud.objective('Match the mould');
      hud.counter('floor', 'On floor', `${run.onFloor} / ${FLOOR_LIMIT}`);
      hud.counter('streak', 'Multiplier', `x${multiplierAt(run.streak)}`);
      hud.counter('best', 'Best', String(Math.max(best, run.score)));
      hud.counter('score', 'Score', String(run.score));
      overlay.draw(dt, camera, hud.layout(), run.onFloor);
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
        if (next && next.hitAt - demo.time < 0.5) demoFacing = next.metal;
        if (next && demo.time >= next.hitAt - 0.02) demo.swing(next.metal);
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
          speed: Math.round(run.speed * 100) / 100,
          lives: Math.max(0, FLOOR_LIMIT - run.onFloor),
          multiplier: multiplierAt(run.streak),
          streak: run.streak,
          bestStreak: run.bestStreak,
          poured: run.poured,
          perfects: run.perfects,
          castings: run.castings,
          facing: aim.mould,
        },
      };
    },
  };
}

export const gameDefinition: GameDefinition = {
  title: 'Ricochet Foundry',
  tagline: 'Match the metal. Swing on the ring.',
  briefing: 'Glowing ingots drop around you. Face the mould of the same colour and shape, and swing your shield as the ring closes. The foundry keeps getting faster, and three ingots on the floor end the run.',
  theme: { accent: '#ff7d3a', ink: '#f7ebdf', surface: '#120b08' },
  actions: { primary: 'Swing' },
  setup,
};
