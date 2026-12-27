// The four metals. Each has its own colour and its own shape, so a player who
// cannot tell two colours apart can still match an ingot to its mould.
import * as THREE from 'three';

export interface Metal {
  name: string;
  /** The colour of the glow. */
  hex: number;
  /** The same colour for the HUD canvas. */
  css: string;
  /** Which way from the middle its mould stands: x is right, z is towards the camera. */
  x: number;
  z: number;
}

/** In the order right, left, far, near. A run brings them in in this order. */
export const METALS: readonly Metal[] = [
  { name: 'gold', hex: 0xff9408, css: '#ffc14d', x: 1, z: 0 },
  { name: 'crimson', hex: 0xff1430, css: '#ff6b7c', x: -1, z: 0 },
  { name: 'blue', hex: 0x0088ff, css: '#6bb8ff', x: 0, z: -1 },
  { name: 'green', hex: 0x14d050, css: '#66ec94', x: 0, z: 1 },
];

/** What a piece of slag has in place of a metal. The lists of colours and shapes hold it after the four. */
export const SLAG = METALS.length;

function outline(index: number): THREE.Shape {
  const shape = new THREE.Shape();
  if (index === 0) {
    // Gold: a bar with sloped ends, the classic ingot.
    shape.moveTo(-0.5, -0.27).lineTo(0.5, -0.27).lineTo(0.36, 0.27).lineTo(-0.36, 0.27).closePath();
  } else if (index === 1) {
    // Crimson: a wedge.
    shape.moveTo(0, 0.5).lineTo(-0.5, -0.36).lineTo(0.5, -0.36).closePath();
  } else if (index === 2) {
    // Blue: a round puck.
    shape.absarc(0, 0, 0.42, 0, Math.PI * 2, false);
  } else {
    // Green: a cross.
    const a = 0.17;
    const b = 0.48;
    shape.moveTo(-a, b).lineTo(-a, a).lineTo(-b, a).lineTo(-b, -a).lineTo(-a, -a).lineTo(-a, -b);
    shape.lineTo(a, -b).lineTo(a, -a).lineTo(b, -a).lineTo(b, a).lineTo(a, a).lineTo(a, b).closePath();
  }
  return shape;
}

/** The solid ingot of a metal, about one unit wide, centred, its shape facing +z. */
export function ingotGeometry(index: number): THREE.BufferGeometry {
  const geometry = new THREE.ExtrudeGeometry(outline(index), { depth: 0.2, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2, curveSegments: 20 });
  geometry.center();
  return geometry;
}

/** A lump of slag: jagged, lopsided and unlike any of the four shapes. */
export function slagGeometry(): THREE.BufferGeometry {
  const geometry = new THREE.IcosahedronGeometry(0.52, 1);
  const places = geometry.getAttribute('position');
  const at = new THREE.Vector3();
  for (let i = 0; i < places.count; i += 1) {
    at.fromBufferAttribute(places, i);
    // The same corner of two faces moves the same way, so the lump stays closed.
    const rough = Math.sin(at.x * 23.1 + at.y * 17.7 + at.z * 29.3);
    at.multiplyScalar(1 + rough * 0.24);
    places.setXYZ(i, at.x * 1.12, at.y * 0.88, at.z);
  }
  geometry.computeVertexNormals();
  return geometry;
}

/** The flat outline of a metal's shape, lying on the ground, for the cavity of its mould. */
export function cavityGeometry(index: number): THREE.BufferGeometry {
  const geometry = new THREE.ShapeGeometry(outline(index), 20);
  geometry.rotateX(-Math.PI / 2);
  return geometry;
}
