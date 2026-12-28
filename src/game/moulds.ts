// The four moulds and what the floor says about them: each a cast iron box with
// the shape of its metal cut in the top. The lane on the floor shows which one
// the player faces, and the shape fills with metal as ingots go in. One ingot
// short of a casting, the rim beats.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { METALS, cavityGeometry } from './metals';
import { CASTING } from './pace';
import { gauged, glowTexture, moltenTexture } from './textures';

export interface Moulds {
  setReach(x: number, z: number): void;
  pour(metal: number, casting: boolean): void;
  refuse(metal: number): void;
  /** Something struck this mould and bounced off it. */
  knock(metal: number): void;
  /** Slag went in: what it held goes dark. */
  spoil(metal: number): void;
  reset(): void;
  update(dt: number, faced: number, filled: readonly number[]): void;
}

interface Mould {
  group: THREE.Group;
  /** The iron and what is in it: the part that moves when the mould is knocked. */
  box: THREE.Group;
  cavity: THREE.MeshStandardMaterial;
  metal: THREE.Mesh;
  rim: THREE.MeshStandardMaterial;
  glow: THREE.MeshBasicMaterial;
  lane: THREE.Mesh;
  laneMaterial: THREE.MeshBasicMaterial;
  light: THREE.PointLight;
  color: THREE.Color;
  /** Flashes that fall back to 0: a pour, a refusal, being faced. */
  lit: number;
  refused: number;
  faced: number;
  level: number;
  knocked: number;
  /** 1 as slag goes in, back to 0 as the crust clears. */
  spoilt: number;
}

export function buildMoulds(kit: Kit, scene: THREE.Scene, iron: THREE.MeshStandardMaterial): Moulds {
  const soft = glowTexture(kit);
  const skin = moltenTexture(kit);
  const dark = new THREE.MeshBasicMaterial({ color: 0x050302, map: soft, transparent: true, depthWrite: false, opacity: 0.9 });
  // A cast box with a foot, ribs down its sides and a lifting lug at each corner.
  const parts = [new THREE.CylinderGeometry(1.02, 1.14, 0.5, 4, 1).rotateY(Math.PI / 4).toNonIndexed(), new THREE.BoxGeometry(1.8, 0.12, 1.8).translate(0, -0.19, 0)];
  parts[0].computeVertexNormals();
  for (let side = 0; side < 4; side += 1) {
    const turn = (side * Math.PI) / 2;
    for (const x of [-0.45, 0, 0.45]) parts.push(new THREE.BoxGeometry(0.12, 0.42, 0.12).translate(x, 0, 0.78).rotateY(turn));
    parts.push(new THREE.CylinderGeometry(0.13, 0.15, 0.5, 14).translate(0.77, 0.06, 0.77).rotateY(turn));
  }
  const box = mergeGeometries(parts.map((part) => gauged(part, 0.9)));
  const bar = new THREE.BoxGeometry(1.62, 0.12, 0.14);
  const bed = new THREE.PlaneGeometry(1.36, 1.36).rotateX(-Math.PI / 2);
  // A lane one unit long that starts at the player and fades towards them, lying along +z.
  const laneShape = new THREE.PlaneGeometry(0.9, 1, 1, 1).rotateX(-Math.PI / 2).translate(0, 0, 0.5);
  laneShape.setAttribute('color', new THREE.BufferAttribute(new Float32Array([0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 1, 1, 1, 1, 1, 1]), 3));

  const moulds: Mould[] = METALS.map((metal, index) => {
    const color = new THREE.Color(metal.hex);
    const group = new THREE.Group();
    const body = new THREE.Group();
    group.add(body);
    scene.add(group);
    const solid = (geometry: THREE.BufferGeometry, material: THREE.Material, y: number): THREE.Mesh => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.y = y;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      body.add(mesh);
      return mesh;
    };
    solid(box, iron, 0.25);
    const rim = iron.clone();
    rim.emissive = color.clone();
    for (let i = 0; i < 4; i += 1) {
      const edge = solid(bar, rim, 0.55);
      edge.position.x = i % 2 === 0 ? 0 : (i - 2) * 0.74;
      edge.position.z = i % 2 === 0 ? (i - 1) * 0.74 : 0;
      edge.rotation.y = i % 2 === 0 ? 0 : Math.PI / 2;
    }
    const sand = new THREE.MeshStandardMaterial({ color: 0x1b1614, roughness: 1, bumpMap: iron.bumpMap, bumpScale: 2 });
    solid(bed, sand, 0.507).castShadow = false;
    // The cavity glows faintly in its colour while empty; the metal in it is a second, brighter shape that grows.
    const shape = cavityGeometry(index);
    const cavity = new THREE.MeshStandardMaterial({ color: 0x100c0a, emissive: color, emissiveIntensity: 0.5, emissiveMap: skin, roughness: 1, bumpMap: iron.bumpMap, bumpScale: 1 });
    const hollow = solid(shape, cavity, 0.52);
    hollow.castShadow = false;
    hollow.scale.set(1.18, 1, 1.18);
    const molten = new THREE.MeshStandardMaterial({ color: 0x100c0a, emissive: color, emissiveIntensity: 2, emissiveMap: skin, roughness: 0.5, bumpMap: iron.bumpMap, bumpScale: 0.6 });
    const metalMesh = solid(shape, molten, 0.54);
    metalMesh.castShadow = false;

    const glow = new THREE.MeshBasicMaterial({ map: soft, color, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.3 });
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.6).rotateX(-Math.PI / 2), glow);
    pool.position.y = 0.012;
    group.add(pool);
    const patch = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 3.3).rotateX(-Math.PI / 2), dark);
    patch.position.y = 0.01;
    patch.renderOrder = -1;
    group.add(patch);
    const light = new THREE.PointLight(metal.hex, 4, 5, 1.8);
    light.position.set(0, 0.95, 1);
    group.add(light);

    const laneMaterial = new THREE.MeshBasicMaterial({ color, vertexColors: true, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 });
    const lane = new THREE.Mesh(laneShape, laneMaterial);
    lane.position.y = 0.02;
    lane.rotation.y = Math.atan2(metal.x, metal.z);
    scene.add(lane);
    return { group, box: body, cavity, metal: metalMesh, rim, glow, lane, laneMaterial, light, color, lit: 0, refused: 0, faced: 0, level: 0, knocked: 0, spoilt: 0 };
  });
  let clock = 0;

  return {
    setReach(x, z) {
      moulds.forEach((mould, i) => {
        const { x: dx, z: dz } = METALS[i];
        mould.group.position.set(dx * x, 0, dz * z);
        const start = 1.42;
        mould.lane.position.set(dx * start, 0.02, dz * start);
        mould.lane.scale.z = Math.abs(dx) * x + Math.abs(dz) * z - start - 0.86;
      });
    },
    pour(metal, casting) { moulds[metal].lit = casting ? 1.8 : 1; if (casting) moulds[metal].level = 1; },
    refuse(metal) { moulds[metal].refused = 1; },
    knock(metal) { moulds[metal].knocked = 1; moulds[metal].lit = Math.max(moulds[metal].lit, 0.7); },
    spoil(metal) { moulds[metal].spoilt = 1; moulds[metal].refused = 1; },
    reset() { for (const mould of moulds) { mould.lit = 0; mould.refused = 0; mould.level = 0; mould.knocked = 0; mould.spoilt = 0; } },
    update(dt, faced, filled) {
      clock += dt;
      moulds.forEach((mould, i) => {
        mould.lit = Math.max(0, mould.lit - dt * 2.6);
        mould.refused = Math.max(0, mould.refused - dt * 3);
        mould.knocked = Math.max(0, mould.knocked - dt * 4.5);
        mould.spoilt = Math.max(0, mould.spoilt - dt * 0.9);
        const almost = filled[i] === CASTING - 1 ? (kit.reducedMotion ? 0.5 : 0.45 + 0.35 * Math.sin(clock * 7)) : 0;
        const alive = 1 - mould.spoilt;
        mould.faced += ((i === faced ? 1 : 0) - mould.faced) * (1 - Math.exp(-dt * 30));
        mould.level += (filled[i] / CASTING - mould.level) * (1 - Math.exp(-dt * 9));
        const size = Math.max(0.001, 0.35 + mould.level * 0.85);
        mould.metal.visible = mould.level > 0.04;
        mould.metal.scale.set(size, 1, size);
        const flash = kit.reducedMotion ? mould.lit * 0.4 : mould.lit;
        mould.cavity.emissiveIntensity = (0.85 + mould.faced * 0.6 + flash * 1.6) * alive;
        mould.rim.emissiveIntensity = mould.faced * 0.75 + flash * 0.7 + almost * 0.55;
        mould.glow.opacity = (0.2 + mould.faced * 0.2 + mould.level * 0.12 + almost * 0.15 + flash * 0.5) * (0.25 + alive * 0.75);
        // With the quality low the pool of light under each mould does this work alone.
        mould.light.visible = kit.quality !== 'low';
        mould.light.intensity = (3 + mould.faced * 4 + mould.level * 3 + flash * 26) * (0.2 + alive * 0.8);
        mould.laneMaterial.opacity = mould.faced * 0.42;
        mould.box.rotation.z = kit.reducedMotion ? 0 : Math.sin(mould.refused * 34) * mould.refused * 0.07;
        // Knocked back from the blow, and home again.
        const shove = kit.reducedMotion ? 0 : mould.knocked * mould.knocked * 0.28;
        mould.box.position.set(METALS[i].x * shove, 0, METALS[i].z * shove);
      });
    },
  };
}
