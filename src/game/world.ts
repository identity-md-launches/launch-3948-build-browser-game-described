// The casting hall: the iron floor, the brick walls, the furnace at the far
// end, the gantry the ingots drop from, and the light all of it stands in.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { brickSurface, fireTexture, floorSurface, metalSurface, seeded, type Surface } from './textures';

export interface World {
  /** The rough cast iron the moulds and machines share. */
  iron: THREE.MeshStandardMaterial;
  steel: THREE.MeshStandardMaterial;
  /** heat: 0 to 1, how far the run has sped up. The furnace burns higher with it. */
  update(dt: number, heat: number): void;
  /** A new heat begins: the furnace flares and the hall lights up. */
  surge(): void;
}

/** A small sky for metal to reflect: a dark hall with a fire at one end and a lamp overhead. */
function reflections(kit: Kit): THREE.Texture {
  const scene = new THREE.Scene();
  const glow = (r: number, g: number, b: number): THREE.MeshBasicMaterial => {
    const material = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
    material.color.setRGB(r, g, b);
    return material;
  };
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 12), glow(0.05, 0.04, 0.045)));
  const patch = (x: number, y: number, z: number, w: number, h: number, material: THREE.Material): void => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
    mesh.position.set(x, y, z);
    mesh.lookAt(0, 0, 0);
    scene.add(mesh);
  };
  patch(0, 3, -14, 9, 6, glow(7, 2.6, 0.7));
  patch(3, 15, 4, 8, 5, glow(2.6, 2.4, 2.3));
  patch(-14, 7, 4, 3, 9, glow(0.7, 0.9, 1.5));
  patch(13, 6, 8, 3, 8, glow(1.6, 0.9, 0.5));
  const generator = new THREE.PMREMGenerator(kit.renderer);
  const texture = generator.fromScene(scene, 0.04).texture;
  generator.dispose();
  return texture;
}

export function buildWorld(kit: Kit, scene: THREE.Scene): World {
  scene.background = new THREE.Color(0x0b0807);
  scene.fog = new THREE.Fog(0x120b08, 18, 48);
  scene.environment = reflections(kit);
  scene.environmentIntensity = 0.55;

  const lit = (surface: Surface, color: number, roughness: number, metalness: number, bump: number): THREE.MeshStandardMaterial =>
    new THREE.MeshStandardMaterial({ map: surface.map, bumpMap: surface.relief, bumpScale: bump, roughnessMap: surface.relief, color, roughness, metalness });
  const cast = metalSurface(kit, 41, false);
  const hammered = metalSurface(kit, 73, true);
  const iron = lit(cast, 0x4d4845, 0.95, 0.55, 1.6);
  const steel = lit(hammered, 0xb9c0c8, 0.55, 0.95, 1.4);
  const brass = lit(hammered, 0xa8793a, 0.6, 0.85, 1);

  const add = (geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number, shadow = true): THREE.Mesh => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = shadow;
    mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
  };

  // The floor. Low roughness: it is worn to a shine and takes the glow of everything above it.
  const plates = floorSurface(kit);
  const floorMaterial = lit(plates, 0xffffff, 0.64, 0.4, 1.5);
  const floor = add(new THREE.PlaneGeometry(36, 36), floorMaterial, 0, 0, 0, false);
  floor.rotation.x = -Math.PI / 2;

  // The round plate the player stands on.
  const dais = add(new THREE.CylinderGeometry(1.3, 1.36, 0.07, 56), iron, 0, 0.035, 0, false);
  dais.receiveShadow = true;
  const rim = add(new THREE.TorusGeometry(1.3, 0.045, 10, 72), brass, 0, 0.07, 0, false);
  rim.rotation.x = Math.PI / 2;

  // Walls.
  const back = brickSurface(kit, 9, 4);
  const side = brickSurface(kit, 9, 4);
  const WALL = -10.5;
  add(new THREE.PlaneGeometry(36, 16), lit(back, 0xffffff, 1, 0, 3), 0, 8, WALL, false);
  for (const s of [-1, 1]) {
    const wall = add(new THREE.PlaneGeometry(36, 16), lit(side, 0xd8d0cc, 1, 0, 3), s * 13.5, 8, 0, false);
    wall.rotation.y = -s * Math.PI / 2;
  }

  // The furnace: an iron-banded stack with an arched mouth full of fire.
  const stack = add(new THREE.CylinderGeometry(2.5, 3.1, 9, 28), lit(brickSurface(kit, 5, 2), 0xe8d8d0, 1, 0, 3), 0, 4.5, WALL + 0.2);
  stack.castShadow = false;
  for (const y of [0.6, 3.6, 6.4]) {
    const band = add(new THREE.TorusGeometry(3.05 - y * 0.065, 0.13, 8, 48), iron, 0, y, WALL + 0.2);
    band.rotation.x = Math.PI / 2;
  }
  const arch = new THREE.Shape();
  arch.moveTo(-1, 0).lineTo(-1, 1).absarc(0, 1, 1, Math.PI, 0, true).lineTo(1, 0).closePath();
  const fireMap = fireTexture(kit);
  fireMap.repeat.set(0.5, 0.5);
  fireMap.offset.set(0.5, 0);
  const fire = new THREE.MeshBasicMaterial({ map: fireMap });
  const mouth = add(new THREE.ShapeGeometry(arch, 24), fire, 0, 0.85, WALL + 3.32, false);
  mouth.receiveShadow = false;
  const lip = new THREE.Shape();
  lip.moveTo(-1.3, -0.15).lineTo(-1.3, 1).absarc(0, 1, 1.3, Math.PI, 0, true).lineTo(1.3, -0.15).closePath();
  const hole = new THREE.Path();
  hole.moveTo(-1, 0).lineTo(-1, 1).absarc(0, 1, 1, Math.PI, 0, true).lineTo(1, 0).closePath();
  lip.holes.push(hole);
  add(new THREE.ExtrudeGeometry(lip, { depth: 0.6, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2, curveSegments: 24 }), iron, 0, 0.85, WALL + 2.95);
  const fireLight = new THREE.PointLight(0xff7a2a, 34, 18, 1.4);
  fireLight.position.set(0, 3, WALL + 4);
  scene.add(fireLight);

  // Columns, the beams they carry and the pipes along the wall.
  for (const s of [-1, 1]) {
    for (const z of [-8.4, -1.5]) {
      add(new THREE.BoxGeometry(0.7, 14, 0.24), iron, s * 9.4, 7, z);
      add(new THREE.BoxGeometry(0.24, 14, 0.7), iron, s * 9.4, 7, z);
      add(new THREE.BoxGeometry(1.3, 0.3, 1.3), iron, s * 9.4, 0.15, z);
    }
    const pipe = add(new THREE.CylinderGeometry(0.26, 0.26, 12, 16), brass, s * 4.8, 6, WALL + 0.45);
    pipe.castShadow = false;
    for (const y of [2.4, 6.2]) add(new THREE.CylinderGeometry(0.36, 0.36, 0.22, 16), iron, s * 4.8, y, WALL + 0.45, false);
  }

  // Finished ingots stacked against the walls.
  const random = seeded(3);
  const stacked = new THREE.InstancedMesh(new THREE.BoxGeometry(1.05, 0.26, 0.42), steel, 66);
  const place = new THREE.Object3D();
  let count = 0;
  for (const [cx, cz] of [[-7.6, -7], [7.6, -7.2], [-11, 1.6]]) {
    for (let layer = 0; layer < 4; layer += 1) {
      for (let i = 0; i < 6 - layer; i += 1) {
        const across = layer % 2 === 0;
        const slide = (i - (5 - layer) / 2) * (across ? 0.5 : 0.5);
        place.position.set(cx + (across ? 0 : slide), 0.14 + layer * 0.27, cz + (across ? slide : 0));
        place.rotation.set(0, (across ? 0 : Math.PI / 2) + (random() - 0.5) * 0.12, 0);
        place.updateMatrix();
        stacked.setMatrixAt(count, place.matrix);
        count += 1;
      }
    }
  }
  stacked.count = count;
  stacked.castShadow = true;
  stacked.receiveShadow = true;
  scene.add(stacked);

  // The gantry overhead, and the ladle the ingots drop from.
  for (const z of [-0.95, 0.95]) add(new THREE.BoxGeometry(20, 0.4, 0.22), iron, 0, 10.4, z, false);
  add(new THREE.CylinderGeometry(1.7, 1.25, 1.5, 32, 1, true), iron, 0, 11.6, 0, false);

  // Light from above for form and shadow, a cool edge from the left, and a little from everywhere.
  scene.add(new THREE.HemisphereLight(0xffd9bd, 0x1c1410, 0.55));
  const key = new THREE.DirectionalLight(0xffe6cf, 2.5);
  key.position.set(3.5, 13, 5.5);
  key.castShadow = true;
  const detail = kit.quality === 'high' ? 2048 : 1024;
  key.shadow.mapSize.set(detail, detail);
  key.shadow.camera.left = -9;
  key.shadow.camera.right = 9;
  key.shadow.camera.top = 9;
  key.shadow.camera.bottom = -9;
  key.shadow.camera.near = 2;
  key.shadow.camera.far = 30;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.03;
  scene.add(key);
  const edge = new THREE.DirectionalLight(0x7fa6ff, 0.55);
  edge.position.set(-9, 5, 3);
  scene.add(edge);

  // A work lamp on the founder, so the figure stands out from the floor whichever way it faces.
  const lamp = new THREE.SpotLight(0xfff0dd, 90, 14, 0.3, 0.7, 1.7);
  lamp.position.set(-1.5, 7.5, 6);
  lamp.target.position.set(0, 1.1, 0);
  scene.add(lamp, lamp.target);

  let clock = 0;
  let flared = 0;
  return {
    iron,
    steel,
    surge() { flared = 1; },
    update(dt, heat) {
      clock += dt;
      flared = Math.max(0, flared - dt * 0.9);
      const flare = flared * flared * (kit.reducedMotion ? 0.35 : 1);
      const flicker = kit.reducedMotion ? 0 : Math.sin(clock * 9.7) * 0.05 + Math.sin(clock * 23.1) * 0.035;
      fire.color.setScalar(1.15 + heat * 0.7 + flicker + flare * 2.2);
      fireMap.offset.y = kit.reducedMotion ? 0 : (Math.sin(clock * 2.3) + 1) * 0.02;
      fireLight.intensity = 28 + heat * 34 + flicker * 80 + flare * 190;
    },
  };
}
