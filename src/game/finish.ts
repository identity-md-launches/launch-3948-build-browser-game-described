// The last steps of the picture: bloom on what glows, a darker rim that keeps
// the eye on the floor, and the output curve. At low quality none of it runs
// and the scene is drawn straight to the view.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Kit } from '../platform/kit/types';

export interface Finish { render(renderer: THREE.WebGLRenderer): void }

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const fragmentShader = `
uniform sampler2D tDiffuse;
varying vec2 vUv;
void main() {
  vec4 seen = texture2D(tDiffuse, vUv);
  vec2 off = vUv - 0.5;
  float rim = 1.0 - smoothstep(0.18, 0.62, dot(off, off) * 1.35) * 0.62;
  gl_FragColor = vec4(seen.rgb * rim, seen.a);
}`;

export function createFinish(kit: Kit, scene: THREE.Scene, camera: THREE.Camera): Finish {
  let composer: EffectComposer | null = null;
  let madeFor = '';
  let sizedTo = '';
  const size = new THREE.Vector2();

  const make = (renderer: THREE.WebGLRenderer): EffectComposer => {
    // The stencil is for the floor's reflections: see gloss.ts.
    const target = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0, stencilBuffer: true });
    const made = new EffectComposer(renderer, target);
    made.addPass(new RenderPass(scene, camera));
    made.addPass(new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.46, 0.55, 0.95));
    made.addPass(new ShaderPass(new THREE.ShaderMaterial({ uniforms: { tDiffuse: { value: null } }, vertexShader, fragmentShader })));
    made.addPass(new OutputPass());
    return made;
  };

  return {
    render(renderer) {
      if (kit.quality === 'low') { renderer.render(scene, camera); return; }
      renderer.getDrawingBufferSize(size);
      if (!composer || madeFor !== kit.quality) {
        // The player changed the quality: the targets are made again with or without smoothing.
        if (composer) { for (const pass of composer.passes) pass.dispose(); composer.dispose(); }
        composer = make(renderer);
        madeFor = kit.quality;
        sizedTo = '';
      }
      const key = `${size.x}x${size.y}`;
      if (key !== sizedTo) { sizedTo = key; composer.setSize(size.x, size.y); }
      composer.render();
    },
  };
}
