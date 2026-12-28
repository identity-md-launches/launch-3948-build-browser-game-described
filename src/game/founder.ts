// The founder: boots, leather apron, face shield, and the round steel shield
// that does the work. The shield goes to the ingot first and then sweeps round
// to the mould it is sent to, so the picture says what the rule did.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { STRIKE } from './run';
import { metalSurface } from './textures';

export interface Founder {
  /** Swing. `from` is the way to the ingot that was met, or null for a swing at nothing. */
  swing(from: number | null, glow: THREE.Color): void;
  /** facing: the way to the mould, as an angle (0 is towards the camera). beaten: 0 to 1, the run is lost. */
  /** look: 0 to 1, how high the next ingot is; the head follows it down. */
  update(dt: number, facing: number, beaten: number, look: number): void;
  reset(): void;
}

const SWING = 0.22;

function turn(from: number, to: number): number {
  let d = to - from;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

export function buildFounder(kit: Kit, scene: THREE.Scene, steel: THREE.MeshStandardMaterial): Founder {
  const grain = metalSurface(kit, 97, false);
  const cloth = (color: number, roughness: number, metalness = 0): THREE.MeshStandardMaterial =>
    new THREE.MeshStandardMaterial({ color, map: grain.map, bumpMap: grain.relief, bumpScale: 0.7, roughness, metalness });
  const leather = cloth(0x9a5a30, 0.8);
  const shirt = cloth(0x5d7088, 0.95);
  const boot = cloth(0x2a211d, 0.7);
  const glove = cloth(0xc98a4a, 0.85);
  const scarf = cloth(0xb9a184, 0.95);
  const helmet = cloth(0xd8a23c, 0.45, 0.4);
  const visor = new THREE.MeshStandardMaterial({ color: 0x14100e, roughness: 0.15, metalness: 0.7, bumpMap: grain.relief, bumpScale: 0.1, emissive: 0xff7a2a, emissiveIntensity: 0.12 });

  const root = new THREE.Group();
  root.position.y = 0.07;
  scene.add(root);
  const body = new THREE.Group();
  root.add(body);
  const part = (parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number): THREE.Mesh => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  // Legs stay planted while the body above turns.
  const legs: THREE.Group[] = [];
  for (const s of [-1, 1]) {
    const leg = new THREE.Group();
    leg.position.set(s * 0.2, 0.72, 0);
    part(leg, new THREE.CapsuleGeometry(0.135, 0.42, 6, 14), shirt, 0, -0.26, 0);
    const foot = part(leg, new THREE.SphereGeometry(0.17, 16, 12), boot, 0, -0.61, 0.07);
    foot.scale.set(0.9, 0.62, 1.45);
    root.add(leg);
    legs.push(leg);
  }
  const torso = part(body, new THREE.CapsuleGeometry(0.33, 0.42, 8, 22), shirt, 0, 1.08, 0);
  torso.scale.set(1, 1, 0.8);
  const apron = part(body, new THREE.CylinderGeometry(0.33, 0.45, 0.95, 22, 1, true, -1.15, 2.3), leather, 0, 0.92, 0.03);
  apron.material = leather;
  leather.side = THREE.DoubleSide;
  part(body, new THREE.TorusGeometry(0.335, 0.03, 8, 28), boot, 0, 0.98, 0).rotation.x = Math.PI / 2;
  const head = new THREE.Group();
  head.position.y = 1.67;
  body.add(head);
  part(head, new THREE.SphereGeometry(0.255, 24, 18), helmet, 0, 0.03, 0);
  part(head, new THREE.CylinderGeometry(0.33, 0.35, 0.035, 28), helmet, 0, 0.08, 0.02);
  part(head, new THREE.SphereGeometry(0.262, 24, 14, Math.PI * 0.12, Math.PI * 0.76, Math.PI * 0.42, Math.PI * 0.36), visor, 0, 0.02, 0.02);

  // A lamp on the brim, a kerchief, pads on the shoulders and the straps of the apron.
  part(head, new THREE.CylinderGeometry(0.07, 0.085, 0.08, 16).rotateX(Math.PI / 2), boot, 0, 0.17, 0.24);
  part(head, new THREE.CircleGeometry(0.06, 18), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2, 1.4) }), 0, 0.17, 0.285).castShadow = false;
  part(body, new THREE.TorusGeometry(0.19, 0.07, 10, 22), scarf, 0, 1.47, 0.02).rotation.x = Math.PI / 2;
  for (const at of [-1, 1]) {
    const pad = part(body, new THREE.SphereGeometry(0.16, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), leather, at * 0.34, 1.33, 0);
    pad.rotation.z = -at * 0.5;
    const strap = part(body, new THREE.BoxGeometry(0.07, 0.5, 0.03), leather, at * 0.15, 1.25, 0.265);
    strap.rotation.x = -0.12;
  }
  // The shield: a dished steel round with a rolled rim and a boss.
  const reach = new THREE.Group();
  root.add(reach);
  const shield = new THREE.Group();
  reach.add(shield);
  const dish = [[0, 0.17], [0.12, 0.165], [0.17, 0.1], [0.4, 0.07], [0.62, 0]].map(([r, y]) => new THREE.Vector2(r, y));
  const plate = steel.clone();
  plate.side = THREE.DoubleSide;
  plate.emissive = new THREE.Color(0x000000);
  const face = part(shield, new THREE.LatheGeometry(dish, 44), plate, 0, 0, 0);
  face.rotation.x = Math.PI / 2;
  part(shield, new THREE.TorusGeometry(0.62, 0.045, 10, 48), steel, 0, 0, 0);
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    part(shield, new THREE.SphereGeometry(0.032, 10, 8), steel, Math.cos(a) * 0.5, Math.sin(a) * 0.5, 0.06);
  }
  // Two arms that reach from the shoulders to the back of the shield, wherever it is.
  const arms = [-1, 1].map((s) => {
    const arm = part(root, new THREE.CylinderGeometry(0.075, 0.09, 1, 12), shirt, 0, 0, 0);
    const hand = part(root, new THREE.SphereGeometry(0.115, 14, 10), glove, 0, 0, 0);
    return { s, arm, hand };
  });

  // The arc of light the shield leaves behind.
  const sweep = new THREE.BufferGeometry();
  const STEPS = 28;
  const places = new THREE.BufferAttribute(new Float32Array((STEPS + 1) * 6), 3);
  const shades = new THREE.BufferAttribute(new Float32Array((STEPS + 1) * 6), 3);
  const order: number[] = [];
  for (let i = 0; i < STEPS; i += 1) order.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  sweep.setAttribute('position', places);
  sweep.setAttribute('color', shades);
  sweep.setIndex(order);
  const trail = new THREE.Mesh(sweep, new THREE.MeshBasicMaterial({ vertexColors: true, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
  trail.frustumCulled = false;
  scene.add(trail);
  const trailColor = new THREE.Color();

  let angle = Math.PI / 2;
  let bodyAngle = angle;
  let swung = SWING;
  let start = 0;
  let through = 0;
  let clock = 0;
  let hot = 0;
  let gaze = 0;
  let side = 1;
  const shoulder = new THREE.Vector3();
  const grip = new THREE.Vector3();
  const UP = new THREE.Vector3(0, 1, 0);

  return {
    swing(from, glow) {
      swung = 0;
      side = -side;
      start = from === null ? angle - side * 1.3 : from;
      hot = from === null ? 0 : 1;
      trailColor.copy(glow).multiplyScalar(from === null ? 0.12 : 0.9);
      plate.emissive.copy(glow);
    },
    reset() {
      swung = SWING;
      hot = 0;
      angle = Math.PI / 2;
      bodyAngle = angle;
    },
    update(dt, facing, beaten, look) {
      clock += dt;
      swung = Math.min(SWING, swung + dt);
      const s = swung / SWING;
      hot = Math.max(0, hot - dt * 4);
      plate.emissiveIntensity = hot * 0.9;
      let out = 0.62;
      let height = 1.12;
      if (s < 1) {
        // Out to the ingot at once, then round to the mould.
        const e = 1 - Math.pow(1 - s, 3);
        const far = turn(start, facing);
        through = far;
        angle = start + far * e;
        out = 0.62 + 0.62 * (1 - e * e);
        height = 1.12 + (STRIKE - 1.12) * (1 - e * e);
      } else {
        angle += turn(angle, facing) * (1 - Math.exp(-dt * 26));
      }
      bodyAngle += turn(bodyAngle, angle) * (1 - Math.exp(-dt * 22));
      const breath = kit.reducedMotion ? 0 : Math.sin(clock * 2.6) * 0.012;
      const slump = beaten * 0.28;
      // A blow is taken in the knees and through the hips.
      const blow = kit.reducedMotion ? 0 : (1 - s) * (0.4 + hot * 0.6);
      gaze += (look - gaze) * (1 - Math.exp(-dt * 10));
      body.rotation.set(slump + blow * 0.12, bodyAngle, side * blow * 0.16, 'YXZ');
      body.position.y = breath - slump * 0.3 - blow * 0.09;
      head.rotation.x = slump * 1.4 - gaze * 0.5 * (1 - beaten);
      head.rotation.z = kit.reducedMotion ? 0 : Math.sin(clock * 0.9) * 0.05;
      const step = Math.sin(bodyAngle) * 0.09;
      legs[0].rotation.set(step, bodyAngle * 0.25, 0);
      legs[1].rotation.set(-step, bodyAngle * 0.25, 0);

      reach.rotation.y = angle;
      shield.position.set(0, height + breath - slump * 1.6, out);
      shield.rotation.set(-0.42 - (1 - s) * 0.5 + slump * 2.2, 0, 0);

      for (const { s: at, arm, hand } of arms) {
        shoulder.set(Math.cos(bodyAngle) * at * 0.36, 1.34 + body.position.y, -Math.sin(bodyAngle) * at * 0.36);
        const gx = at * 0.24;
        const gz = out - 0.08;
        grip.set(Math.cos(angle) * gx + Math.sin(angle) * gz, shield.position.y - 0.05, -Math.sin(angle) * gx + Math.cos(angle) * gz);
        hand.position.copy(grip);
        arm.position.copy(shoulder).add(grip).multiplyScalar(0.5);
        grip.sub(shoulder);
        arm.scale.set(1, Math.max(0.2, grip.length()), 1);
        arm.quaternion.setFromUnitVectors(UP, grip.normalize());
      }

      // The trail runs back from the shield towards where the swing began, and fades.
      trail.visible = s < 1;
      if (trail.visible) {
        const back = through * (1 - Math.pow(1 - s, 3));
        for (let i = 0; i <= STEPS; i += 1) {
          const f = i / STEPS;
          const a = angle - back * f;
          const near = 0.75;
          const far = 0.75 + 0.85 * (1 - f * 0.4);
          const y = height + 0.05;
          places.setXYZ(i * 2, Math.sin(a) * near, y, Math.cos(a) * near);
          places.setXYZ(i * 2 + 1, Math.sin(a) * far, y, Math.cos(a) * far);
          const k = (1 - f) * (1 - s);
          shades.setXYZ(i * 2, 0, 0, 0);
          shades.setXYZ(i * 2 + 1, trailColor.r * k, trailColor.g * k, trailColor.b * k);
        }
        places.needsUpdate = true;
        shades.needsUpdate = true;
      }
    },
  };
}
