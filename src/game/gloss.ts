// The floor as a mirror. Each ingot is drawn a second time upside down below
// the floor, faint and smeared, and only where the floor itself is what the
// eye meets: the floor marks its pixels in the stencil as it is drawn, last of
// the solid things. The canvas at low quality has no stencil, so there the
// floor keeps only the pools of light.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { SLAG } from './metals';
import type { Run } from './run';
import { glowTexture } from './textures';

export interface Gloss {
  update(run: Run, meshes: readonly THREE.Mesh[], colors: readonly THREE.Color[], fire: number): void;
}

const MARK = 1;
const MOST = 10;

/** Makes the floor leave its mark. Everything solid is drawn before it, so the mark is on what shows. */
export function markFloor(floor: THREE.Mesh, material: THREE.Material): void {
  floor.renderOrder = 1;
  material.stencilWrite = true;
  material.stencilRef = MARK;
  material.stencilFunc = THREE.AlwaysStencilFunc;
  material.stencilZPass = THREE.ReplaceStencilOp;
}

export function createGloss(kit: Kit, scene: THREE.Scene): Gloss {
  const group = new THREE.Group();
  scene.add(group);
  const soft = glowTexture(kit);
  const onFloor = {
    blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, depthTest: false,
    stencilWrite: true, stencilRef: MARK, stencilFunc: THREE.EqualStencilFunc,
  } as const;
  const smear: THREE.BufferGeometry = new THREE.PlaneGeometry(1, 1);
  const flip = new THREE.Matrix4().makeScale(1, -1, 1);
  const images = Array.from({ length: MOST }, () => {
    const sharp = new THREE.MeshBasicMaterial({ ...onFloor });
    const mirror = new THREE.Mesh(smear, sharp);
    mirror.matrixAutoUpdate = false;
    mirror.frustumCulled = false;
    mirror.renderOrder = -2;
    const blur = new THREE.MeshBasicMaterial({ ...onFloor, map: soft });
    const streak = new THREE.Mesh(smear, blur);
    streak.renderOrder = -2;
    group.add(mirror, streak);
    return { mirror, sharp, streak, blur };
  });
  // The furnace mouth, drawn out along the floor in front of it.
  const burn = new THREE.MeshBasicMaterial({ ...onFloor, map: soft, color: 0xff7d30 });
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 8.5), burn);
  glow.position.set(0, -1.9, -7.1);
  glow.renderOrder = -2;
  group.add(glow);

  return {
    update(run, meshes, colors, fire) {
      group.visible = kit.quality !== 'low';
      if (!group.visible) return;
      burn.opacity = 0.3 * fire;
      images.forEach((image, i) => {
        const ingot = i < run.ingots.length ? run.ingots[i] : null;
        const height = ingot ? 1 - ingot.y / 7.5 : 0;
        const on = ingot !== null && height > 0;
        image.mirror.visible = on;
        image.streak.visible = on;
        if (!ingot || !on) return;
        const mesh = meshes[i];
        mesh.updateMatrix();
        const { mirror, streak, sharp, blur } = image;
        mirror.geometry = mesh.geometry;
        mirror.matrix.multiplyMatrices(flip, mesh.matrix);
        const dim = ingot.metal === SLAG ? 0.12 : ingot.state === 'floor' ? 0.55 : 1;
        sharp.color.copy(colors[ingot.metal]);
        sharp.opacity = 0.26 * height * dim;
        blur.color.copy(colors[ingot.metal]);
        blur.opacity = 0.5 * height * dim;
        streak.position.set(ingot.x, -ingot.y - 0.35, ingot.z);
        streak.scale.set(1.5, 3.6, 1);
      });
    },
  };
}
