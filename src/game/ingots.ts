// How the ingots look: glowing solids with a streak above them as they fall, a
// ring that closes on each one until the moment to swing, light on the floor
// below, and the slow cooling of the ones that were lost. Slag is told apart by
// what it lacks: it is black, jagged and tumbling, and no ring closes on it.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { METALS, SLAG, ingotGeometry, slagGeometry } from './metals';
import { BANK, LATE } from './pace';
import { STRIKE, type Ingot, type Run } from './run';
import { glowTexture, moltenTexture, slagTexture } from './textures';

export interface IngotViews {
  /** The glow of each metal, and after them that of slag. */
  readonly colors: readonly THREE.Color[];
  /** The solids, one to each place in the run's list. */
  readonly meshes: readonly THREE.Mesh[];
  update(dt: number, run: Run): void;
}

interface View {
  mesh: THREE.Mesh;
  material: THREE.MeshStandardMaterial;
  streak: THREE.Mesh;
  streakMaterial: THREE.MeshBasicMaterial;
  ring: THREE.Mesh;
  ringMaterial: THREE.MeshBasicMaterial;
  mark: THREE.Mesh;
  markMaterial: THREE.MeshBasicMaterial;
  pool: THREE.Mesh;
  poolMaterial: THREE.MeshBasicMaterial;
}

const MOST = 16;
/** The ring starts to close this long before the moment to swing. */
const WARN = 0.95;
const LIGHTS = 3;
/** The size of a ring that has closed. */
const CLOSED = 0.62;

export function createIngotViews(kit: Kit, scene: THREE.Scene, relief: THREE.Texture | null): IngotViews {
  const colors = [...METALS.map((metal) => new THREE.Color(metal.hex)), new THREE.Color(0xc2461c)];
  const shapes = [...METALS.map((_, i) => ingotGeometry(i)), slagGeometry()];
  const soft = glowTexture(kit);
  const molten = moltenTexture(kit);
  const crust = slagTexture(kit);
  const ringShape = new THREE.RingGeometry(0.93, 1, 56).rotateX(-Math.PI / 2);
  // Where the ring is going: a thin circle that stands still.
  const markShape = new THREE.RingGeometry(0.93, 1, 48).rotateX(-Math.PI / 2);
  // A streak: a tall thin triangle, bright at the ingot and gone at the tip.
  const streakShape = new THREE.BufferGeometry();
  streakShape.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-0.36, 0, 0, 0.36, 0, 0, 0, 1, 0]), 3));
  streakShape.setAttribute('color', new THREE.BufferAttribute(new Float32Array([1, 1, 1, 1, 1, 1, 0, 0, 0]), 3));
  const poolShape = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const faint = { blending: THREE.AdditiveBlending, transparent: true, depthWrite: false } as const;

  const views: View[] = [];
  for (let i = 0; i < MOST; i += 1) {
    const material = new THREE.MeshStandardMaterial({ color: 0x2a2320, roughness: 0.55, metalness: 0.3, bumpMap: relief, bumpScale: 0.8, emissiveMap: molten });
    const mesh = new THREE.Mesh(shapes[0], material);
    mesh.castShadow = true;
    const streakMaterial = new THREE.MeshBasicMaterial({ ...faint, vertexColors: true, side: THREE.DoubleSide, opacity: 0.4 });
    const streak = new THREE.Mesh(streakShape, streakMaterial);
    const ringMaterial = new THREE.MeshBasicMaterial({ ...faint, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(ringShape, ringMaterial);
    const markMaterial = new THREE.MeshBasicMaterial({ ...faint, side: THREE.DoubleSide });
    const mark = new THREE.Mesh(markShape, markMaterial);
    const poolMaterial = new THREE.MeshBasicMaterial({ ...faint, map: soft });
    const pool = new THREE.Mesh(poolShape, poolMaterial);
    const view: View = { mesh, material, streak, streakMaterial, ring, ringMaterial, mark, markMaterial, pool, poolMaterial };
    for (const piece of [mesh, streak, ring, mark, pool]) { piece.visible = false; scene.add(piece); }
    views.push(view);
  }
  const lights: THREE.PointLight[] = [];
  for (let i = 0; i < LIGHTS; i += 1) {
    const light = new THREE.PointLight(0xffffff, 0, 6, 1.7);
    scene.add(light);
    lights.push(light);
  }
  const white = new THREE.Color(0xffffff);
  const cold = new THREE.Color(0x3a1408);
  let clock = 0;

  const show = (view: View, ingot: Ingot, run: Run, lead: boolean): void => {
    const color = colors[ingot.metal];
    const { mesh, material, streak, ring, pool } = view;
    if (mesh.geometry !== shapes[ingot.metal]) mesh.geometry = shapes[ingot.metal];
    mesh.visible = ingot.y < 14;
    mesh.position.set(ingot.x, ingot.y, ingot.z);
    material.emissive.copy(color);
    const slag = ingot.metal === SLAG;
    material.emissiveMap = slag ? crust : molten;
    material.roughness = slag ? 0.95 : 0.55;
    material.emissiveIntensity = slag ? 2.4 : 1.9;
    let rest = 0;
    if (slag && ingot.state === 'falling') {
      mesh.rotation.set(clock * 2.1 + ingot.id, clock * 1.3, ingot.id);
    } else if (ingot.state === 'falling') {
      // The shape is held to the camera and only rocks, so it can be read all the way down.
      mesh.rotation.set(-0.45, Math.sin(clock * 3 + ingot.id) * 0.3, Math.sin(clock * 2.3 + ingot.id * 2) * 0.22);
    } else if (ingot.state === 'floor') {
      rest = Math.min(1, ingot.lain / 0.4);
      mesh.rotation.set(-0.45 - (Math.PI / 2 - 0.45) * rest, 0, ingot.id * 1.3 * rest);
      const cool = Math.min(1, ingot.lain / 5);
      material.emissive.lerp(cold, cool * 0.75);
      material.emissiveIntensity = 1.9 - cool * 1.1;
    } else {
      mesh.rotation.set(ingot.flight * 9, 0, ingot.flight * 7);
    }

    const falling = ingot.state === 'falling';
    streak.visible = falling && mesh.visible;
    if (streak.visible) {
      streak.position.set(ingot.x, ingot.y + 0.1, ingot.z - 0.1);
      streak.scale.set(1, 1.1 + run.speed * 0.55, 1);
      view.streakMaterial.color.copy(color).multiplyScalar(slag ? 0.35 : 1);
    }
    const until = ingot.hitAt - run.time;
    ring.visible = falling && !slag && until < WARN && until > -LATE * run.difficulty.window;
    view.mark.visible = ring.visible && lead;
    if (ring.visible) {
      const open = Math.max(0, until / WARN);
      ring.position.set(ingot.spotX, STRIKE, ingot.spotZ);
      ring.scale.setScalar(CLOSED + open * 1.7);
      // White for as long as a ricochet would meet it, which a swing always does too.
      const now = until <= BANK * run.difficulty.window;
      view.ringMaterial.color.copy(color);
      if (now) view.ringMaterial.color.lerp(white, 0.75);
      view.ringMaterial.opacity = now ? 1 : (0.3 + (1 - open) * 0.6) * (lead ? 1 : 0.5);
      view.mark.position.copy(ring.position);
      view.mark.scale.setScalar(CLOSED);
      view.markMaterial.color.copy(color).lerp(white, 0.5);
      view.markMaterial.opacity = now ? 0 : 0.55;
    }
    // Light on the worn floor: wide and dim from high up, small and strong close to.
    const near = Math.max(0, 1 - ingot.y / 9);
    pool.visible = near > 0;
    pool.position.set(ingot.x, 0.085 + ingot.id % 7 * 0.002, ingot.z + 0.12);
    const wide = 1.5 + (1 - near) * 3;
    pool.scale.set(wide, 1, wide * 1.35);
    view.poolMaterial.color.copy(color);
    view.poolMaterial.opacity = (0.1 + near * 0.5) * (1 - rest * 0.45) * (slag ? 0.3 : 1);
  };

  return {
    colors,
    meshes: views.map((view) => view.mesh),
    update(dt, run) {
      clock += dt;
      const lead = run.next();
      for (let i = 0; i < views.length; i += 1) {
        const view = views[i];
        const ingot = i < run.ingots.length ? run.ingots[i] : null;
        if (ingot) show(view, ingot, run, ingot === lead);
        else for (const piece of [view.mesh, view.streak, view.ring, view.mark, view.pool]) piece.visible = false;
      }
      // The lights go to the ingots in the air that are nearest the floor.
      const lit = run.ingots.filter((o) => o.state !== 'floor' && o.metal !== SLAG && o.y < 8).sort((a, b) => a.y - b.y);
      lights.forEach((light, i) => {
        if (i >= lit.length) { light.intensity = 0; return; }
        light.color.copy(colors[lit[i].metal]);
        light.position.set(lit[i].x, Math.max(0.5, lit[i].y - 0.25), lit[i].z + 0.3);
        light.intensity = 11 * Math.max(0.1, 1 - lit[i].y / 9);
      });
    },
  };
}
