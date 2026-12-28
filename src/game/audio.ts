// Every sound, made from oscillators and noise. Under everything the hall
// breathes, crackles and clanks, and a trip hammer keeps time, quicker as the
// run speeds up. Over it a bass and slow chords, joined by a plucked figure
// once the run is moving. Each pour rings the next note of the same scale, so a
// streak plays a tune. What happens on the left is heard on the left.
import type { Kit } from '../platform/kit/types';

export interface Sound {
  /** speed: the pace of the run. playing: the hammer is going. danger: 0 to 1, how full the floor is. */
  update(speed: number, playing: boolean, danger: number): void;
  /** How far it is from one blow of the hammer to the next, 0 to 1, for what moves with it. */
  readonly phase: number;
  /** x, here and below: where in the hall it happens, right of the middle being above 0. */
  hit(perfect: boolean, x: number): void;
  whiff(): void;
  pour(streak: number, x: number): void;
  casting(): void;
  refuse(x: number): void;
  /** A ricochet strikes the first mould. */
  bounce(x: number): void;
  /** The shield meets slag, slag goes into a mould, and slag let past breaks up. */
  slag(): void;
  spoil(x: number): void;
  crumble(x: number): void;
  /** The multiplier goes up to this. */
  step(multiplier: number): void;
  /** The next heat begins. */
  heat(heat: number): void;
  /** An ingot is taken off the floor. */
  clear(): void;
  floor(count: number, x: number): void;
  drop(size: number): void;
  begin(): void;
  fail(): void;
}

const ROOT = 110;
const SCALE = [0, 3, 5, 7, 10, 12, 15, 17, 19, 22, 24];
/** Four bars, a chord to each: what the bass plays, and the notes above it, in semitones over the root. */
const CHORDS: ReadonlyArray<{ readonly bass: number; readonly notes: readonly number[] }> = [
  { bass: 0, notes: [0, 3, 7] },
  { bass: 0, notes: [0, 5, 7] },
  { bass: -4, notes: [-4, 0, 3] },
  { bass: -2, notes: [-2, 2, 5] },
];
/** The order the plucked figure takes the notes of a chord in. */
const FIGURE = [0, 1, 2, 1, 0, 2, 1, 2];
/** Eighth notes from one blow of the hammer to the next. */
const BLOW = 4;
const note = (semitones: number): number => ROOT * Math.pow(2, semitones / 12);

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const mix = ctx.createDynamicsCompressor();
  mix.threshold.value = -14;
  mix.ratio.value = 5;
  mix.connect(out);

  // The hall: decaying noise as a room.
  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 1.7), ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3.4);
  }
  const room = ctx.createConvolver();
  room.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.26;
  room.connect(wet).connect(mix);

  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const grains = noise.getChannelData(0);
  for (let i = 0; i < grains.length; i += 1) grains[i] = Math.random() * 2 - 1;

  // The bed: the furnace roaring low, and air moving through the roof.
  const bed = (type: BiquadFilterType, frequency: number, level: number): GainNode => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    const gain = ctx.createGain();
    gain.gain.value = level;
    source.connect(filter).connect(gain).connect(mix);
    source.start();
    return gain;
  };
  const roar = bed('lowpass', 150, 0.24);
  bed('bandpass', 700, 0.018);
  const hum = ctx.createOscillator();
  hum.type = 'sawtooth';
  hum.frequency.value = ROOT / 2;
  const humFilter = ctx.createBiquadFilter();
  humFilter.type = 'lowpass';
  humFilter.frequency.value = 170;
  const humGain = ctx.createGain();
  humGain.gain.value = 0.05;
  hum.connect(humFilter).connect(humGain).connect(mix);
  hum.start();

  // Five places from left to right. A sound is made at whichever `out` was last set to.
  const places = [-0.7, -0.35, 0, 0.35, 0.7].map((pan) => {
    const panner = ctx.createStereoPanner();
    panner.pan.value = pan;
    panner.connect(mix);
    return panner;
  });
  let here = places[2];
  const from = (x: number): void => { here = places[2 + Math.round(Math.max(-1, Math.min(1, x / 4)) * 2)]; };

  const tone = (type: OscillatorType, from: number, to: number, start: number, length: number, peak: number, echo: number): void => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, start);
    if (to !== from) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), start + length);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(gain).connect(here);
    if (echo > 0) { const send = ctx.createGain(); send.gain.value = echo; gain.connect(send).connect(room); }
    osc.start(start);
    osc.stop(start + length + 0.03);
  };
  const rush = (type: BiquadFilterType, from: number, to: number, start: number, length: number, peak: number, echo: number): void => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.setValueAtTime(from, start);
    filter.frequency.exponentialRampToValueAtTime(to, start + length);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    source.connect(filter).connect(gain).connect(here);
    if (echo > 0) { const send = ctx.createGain(); send.gain.value = echo; gain.connect(send).connect(room); }
    source.start(start, Math.random());
    source.stop(start + length + 0.03);
  };
  /** Struck metal: partials that are not multiples of each other. */
  const clang = (base: number, peak: number, length: number): void => {
    const now = ctx.currentTime;
    const partials: ReadonlyArray<readonly [number, number]> = [[1, 1], [2.76, 0.6], [5.4, 0.34], [8.93, 0.16]];
    for (const [ratio, level] of partials) tone('sine', base * ratio, base * ratio * 0.995, now, length / Math.sqrt(ratio), peak * level, 0.5);
    rush('highpass', 3200, 1800, now, 0.05, peak * 0.9, 0.2);
  };

  /** A chord that swells and fades across a bar, dark at first and opening as the run speeds up. */
  const pad = (notes: readonly number[], start: number, length: number, peak: number, bright: number): void => {
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(bright * 0.6, start);
    filter.frequency.linearRampToValueAtTime(bright, start + length * 0.5);
    filter.frequency.linearRampToValueAtTime(bright * 0.6, start + length * 1.2);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(peak, start + length * 0.35);
    gain.gain.linearRampToValueAtTime(0.0001, start + length * 1.25);
    filter.connect(gain).connect(mix);
    gain.connect(room);
    for (const n of notes) {
      for (const cents of [-6, 6]) {
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.value = note(n);
        osc.detune.value = cents;
        osc.connect(filter);
        osc.start(start);
        osc.stop(start + length * 1.3);
      }
    }
  };
  /** The hall itself, now and then: a crack from the fire, a chain, a far-off blow, a valve letting go. */
  const stir = (start: number): void => {
    const kind = Math.random();
    here = places[Math.floor(Math.random() * 5)];
    if (kind < 0.4) for (let i = 0; i < 3; i += 1) tone('triangle', 2100 + Math.random() * 900, 1500, start + i * (0.05 + Math.random() * 0.05), 0.05, 0.012, 0.8);
    else if (kind < 0.75) { tone('sine', 310, 300, start, 0.9, 0.02, 1); tone('sine', 853, 840, start, 0.6, 0.012, 1); }
    else rush('highpass', 2600, 5200, start, 0.7, 0.018, 0.5);
  };

  let beatAt = 0;
  let beat = 0;
  let crackAt = 0;
  let stirAt = 0;
  let phase = 0;
  return {
    get phase() { return phase; },
    update(speed, playing, danger) {
      const now = ctx.currentTime;
      here = places[2];
      roar.gain.setTargetAtTime(0.2 + Math.min(0.16, (speed - 1) * 0.04), now, 0.5);
      humGain.gain.setTargetAtTime(playing ? 0.05 + danger * 0.05 : 0.035, now, 0.3);
      hum.frequency.setTargetAtTime((ROOT / 2) * (danger > 0.6 ? 1.059 : 1), now, 0.2);
      // Before the first touch the browser holds the sound back. The hammers in the hall go on without it.
      if (ctx.state !== 'running') { phase = (performance.now() / 3640) % 1; return; }
      if (beatAt < now) beatAt = now + 0.05;
      // Behind the menus the hall keeps its chords and an easy hammer.
      const length = 30 / ((playing ? 92 : 66) * Math.pow(speed, 0.35));
      while (beatAt < now + 0.12) {
        const place = beat % 8;
        const chord = CHORDS[Math.floor(beat / 8) % 4];
        if (place === 0) pad(chord.notes, beatAt, length * 8, playing ? 0.021 : 0.03, 420 + Math.min(1500, speed * 360));
        // The figure comes in with the first heats, and an octave joins it later.
        const plucked = playing ? speed > 1.05 : place % 2 === 0;
        if (plucked) {
          const n = chord.notes[FIGURE[place]] + 12;
          here = places[place % 2 === 0 ? 1 : 3];
          tone('triangle', note(n), note(n), beatAt, 0.22, playing ? 0.034 : 0.026, 0.7);
          if (playing && speed > 1.6) tone('sine', note(n + 12), note(n + 12), beatAt + length / 2, 0.14, 0.022, 0.7);
          here = places[2];
        }
        // Two on the floor: a warning bell on the off beat.
        if (playing && danger > 0.6 && place % 4 === 2) { tone('square', 466, 466, beatAt, 0.09, 0.022, 0.5); tone('square', 440, 440, beatAt + 0.1, 0.09, 0.022, 0.5); }
        if (!playing && place % BLOW === 0) tone('sine', 88, 40, beatAt, 0.18, 0.12, 0.5);
        if (playing) {
          if (place === 0 || place === 4 || (place === 7 && speed > 2)) {
            tone('sine', 104, 42, beatAt, 0.16, 0.34, 0.12);
            rush('lowpass', 700, 160, beatAt, 0.07, 0.14, 0.1);
          }
          if (place === 2 || place === 6) tone('triangle', 1960, 1950, beatAt, 0.07, 0.028, 0.7);
          if (speed > 1.36 && place % 2 === 1) rush('highpass', 6000, 5000, beatAt, 0.03, 0.03, 0);
          if (place === 0 || place === 3 || place === 6) {
            tone('sawtooth', note(chord.bass - 12), note(chord.bass - 12), beatAt, 0.2, 0.055, 0);
          }
        }
        beat += 1;
        beatAt += length;
      }
      // The next blow is on the next multiple of BLOW: it may already be waiting to be heard.
      const toBlow = (beatAt - now) / length + ((BLOW - (beat % BLOW)) % BLOW);
      phase = 1 - (toBlow % BLOW) / BLOW;
      // The fire spits a little more as it burns higher.
      if (crackAt < now) {
        crackAt = now + (0.08 + Math.random() * 0.5) / Math.sqrt(speed);
        here = places[1 + Math.floor(Math.random() * 3)];
        rush('bandpass', 1400 + Math.random() * 2600, 900, now, 0.025 + Math.random() * 0.03, 0.02 + Math.random() * 0.045, 0.3);
      }
      if (stirAt < now) {
        if (stirAt > 0) stir(now);
        stirAt = now + 3 + Math.random() * 5;
      }
    },
    hit(perfect, x) {
      from(x);
      clang(perfect ? 540 : 430, perfect ? 0.26 : 0.2, perfect ? 0.75 : 0.45);
      tone('sine', 170, 60, ctx.currentTime, 0.12, 0.3, 0);
    },
    whiff() { from(0); rush('bandpass', 500, 1500, ctx.currentTime, 0.16, 0.12, 0); },
    pour(streak, x) {
      from(x);
      const now = ctx.currentTime;
      const step = SCALE[Math.min(SCALE.length - 1, (streak - 1) % 12)];
      tone('triangle', note(12 + step), note(12 + step), now, 0.5, 0.17, 0.6);
      tone('sine', note(24 + step), note(24 + step), now, 0.3, 0.06, 0.6);
      rush('bandpass', 2600, 700, now, 0.35, 0.09, 0.2);
    },
    casting() {
      from(0);
      const now = ctx.currentTime;
      [0, 7, 12, 16].forEach((n, i) => tone('triangle', note(24 + n), note(24 + n), now + 0.05 + i * 0.055, 0.5, 0.09, 0.8));
      tone('sine', 90, 45, now, 0.3, 0.35, 0.3);
    },
    refuse(x) {
      from(x);
      const now = ctx.currentTime;
      tone('square', 150, 92, now, 0.2, 0.09, 0.2);
      tone('square', 159, 97, now, 0.2, 0.09, 0.2);
    },
    bounce(x) {
      from(x);
      clang(760, 0.2, 0.6);
      tone('triangle', 620, 1240, ctx.currentTime, 0.34, 0.06, 0.6);
    },
    slag() {
      from(0);
      const now = ctx.currentTime;
      tone('square', 118, 52, now, 0.24, 0.16, 0.2);
      rush('lowpass', 1500, 200, now, 0.22, 0.32, 0.2);
    },
    spoil(x) {
      from(x);
      const now = ctx.currentTime;
      rush('highpass', 1800, 5200, now, 0.6, 0.12, 0.3);
      [3, 2, 1].forEach((n, i) => tone('triangle', note(n), note(n - 0.4), now + i * 0.08, 0.24, 0.12, 0.3));
    },
    crumble(x) { from(x); rush('bandpass', 420, 180, ctx.currentTime, 0.22, 0.16, 0.2); },
    step(multiplier) {
      from(0);
      const now = ctx.currentTime;
      [0, 7].forEach((n, i) => tone('triangle', note(22 + multiplier + n), note(22 + multiplier + n), now + i * 0.07, 0.36, 0.1, 0.7));
    },
    heat(heat) {
      from(0);
      // The shift whistle: two notes, a little higher each heat, over a rush from the furnace.
      const now = ctx.currentTime;
      const lift = Math.min(12, heat - 1);
      tone('sawtooth', note(12 + lift), note(12 + lift), now, 0.2, 0.05, 0.7);
      tone('sawtooth', note(17 + lift), note(17 + lift), now + 0.17, 0.42, 0.06, 0.7);
      rush('lowpass', 240, 1700, now, 0.75, 0.24, 0.3);
    },
    clear() {
      from(0);
      const now = ctx.currentTime;
      rush('bandpass', 500, 3600, now, 0.4, 0.14, 0.4);
      [12, 15, 19, 24].forEach((n, i) => tone('sine', note(12 + n), note(12 + n), now + i * 0.06, 0.5, 0.09, 0.8));
    },
    floor(count, x) {
      from(x);
      const now = ctx.currentTime;
      tone('sine', 96, 34, now, 0.42, 0.55, 0.3);
      rush('lowpass', 900, 120, now, 0.3, 0.4, 0.3);
      rush('highpass', 5200, 2600, now + 0.05, 0.7, 0.07, 0.3);
      if (count === 2) { tone('sawtooth', 220, 220, now + 0.12, 0.16, 0.07, 0.3); tone('sawtooth', 220, 220, now + 0.34, 0.16, 0.07, 0.3); }
    },
    drop(size) {
      from(0);
      const now = ctx.currentTime;
      for (let i = 0; i < size; i += 1) tone('sine', 1250 - i * 130, 420, now + i * 0.07, 0.3, 0.022, 0.5);
    },
    begin() {
      from(0);
      beat = 0;
      const now = ctx.currentTime;
      clang(330, 0.18, 0.9);
      [0, 7, 12].forEach((n, i) => tone('triangle', note(n), note(n), now + i * 0.09, 0.6, 0.1, 0.6));
    },
    fail() {
      from(0);
      const now = ctx.currentTime;
      [12, 7, 3, 0].forEach((n, i) => tone('triangle', note(n), note(n - 0.3), now + i * 0.2, 0.9, 0.13, 0.8));
      tone('sine', 70, 28, now, 1.4, 0.45, 0.5);
    },
  };
}
