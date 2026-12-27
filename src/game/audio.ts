// Every sound, made from oscillators and noise. Under everything the hall
// breathes and a trip hammer keeps time, quicker as the run speeds up. Each
// pour rings the next note of a scale, so a streak plays a tune.
import type { Kit } from '../platform/kit/types';

export interface Sound {
  /** speed: the pace of the run. playing: the hammer is going. danger: 0 to 1, how full the floor is. */
  update(speed: number, playing: boolean, danger: number): void;
  hit(perfect: boolean): void;
  whiff(): void;
  pour(streak: number): void;
  casting(): void;
  refuse(): void;
  /** A ricochet strikes the first mould. */
  bounce(): void;
  /** The shield meets slag, slag goes into a mould, and slag let past breaks up. */
  slag(): void;
  spoil(): void;
  crumble(): void;
  /** The multiplier goes up to this. */
  step(multiplier: number): void;
  /** The next heat begins. */
  heat(heat: number): void;
  /** An ingot is taken off the floor. */
  clear(): void;
  floor(count: number): void;
  drop(size: number): void;
  begin(): void;
  fail(): void;
}

const ROOT = 110;
const SCALE = [0, 3, 5, 7, 10, 12, 15, 17, 19, 22, 24];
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

  const tone = (type: OscillatorType, from: number, to: number, start: number, length: number, peak: number, echo: number): void => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, start);
    if (to !== from) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), start + length);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(gain).connect(mix);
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
    source.connect(filter).connect(gain).connect(mix);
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

  let beatAt = 0;
  let beat = 0;
  return {
    update(speed, playing, danger) {
      const now = ctx.currentTime;
      roar.gain.setTargetAtTime(0.2 + Math.min(0.16, (speed - 1) * 0.04), now, 0.5);
      humGain.gain.setTargetAtTime(playing ? 0.05 + danger * 0.05 : 0.035, now, 0.3);
      hum.frequency.setTargetAtTime((ROOT / 2) * (danger > 0.6 ? 1.059 : 1), now, 0.2);
      if (ctx.state !== 'running') return;
      if (beatAt < now) beatAt = now + 0.05;
      const length = 30 / (92 * Math.pow(speed, 0.35));
      while (beatAt < now + 0.12) {
        if (playing) {
          const place = beat % 8;
          if (place === 0 || place === 4 || (place === 7 && speed > 2)) {
            tone('sine', 104, 42, beatAt, 0.16, 0.34, 0.12);
            rush('lowpass', 700, 160, beatAt, 0.07, 0.14, 0.1);
          }
          if (place === 2 || place === 6) tone('triangle', 1960, 1950, beatAt, 0.07, 0.028, 0.7);
          if (speed > 1.36 && place % 2 === 1) rush('highpass', 6000, 5000, beatAt, 0.03, 0.03, 0);
          if (place === 0 || place === 3 || place === 6) {
            const low = beat % 32 < 16 ? 0 : beat % 32 < 24 ? -4 : -2;
            tone('sawtooth', note(low - 12), note(low - 12), beatAt, 0.2, 0.05, 0);
          }
        }
        beat += 1;
        beatAt += length;
      }
    },
    hit(perfect) {
      clang(perfect ? 540 : 430, perfect ? 0.26 : 0.2, perfect ? 0.75 : 0.45);
      tone('sine', 170, 60, ctx.currentTime, 0.12, 0.3, 0);
    },
    whiff() { rush('bandpass', 500, 1500, ctx.currentTime, 0.16, 0.12, 0); },
    pour(streak) {
      const now = ctx.currentTime;
      const step = SCALE[Math.min(SCALE.length - 1, (streak - 1) % 12)];
      tone('triangle', note(12 + step), note(12 + step), now, 0.5, 0.17, 0.6);
      tone('sine', note(24 + step), note(24 + step), now, 0.3, 0.06, 0.6);
      rush('bandpass', 2600, 700, now, 0.35, 0.09, 0.2);
    },
    casting() {
      const now = ctx.currentTime;
      [0, 7, 12, 16].forEach((n, i) => tone('triangle', note(24 + n), note(24 + n), now + 0.05 + i * 0.055, 0.5, 0.09, 0.8));
      tone('sine', 90, 45, now, 0.3, 0.35, 0.3);
    },
    refuse() {
      const now = ctx.currentTime;
      tone('square', 150, 92, now, 0.2, 0.09, 0.2);
      tone('square', 159, 97, now, 0.2, 0.09, 0.2);
    },
    bounce() {
      clang(760, 0.2, 0.6);
      tone('triangle', 620, 1240, ctx.currentTime, 0.34, 0.06, 0.6);
    },
    slag() {
      const now = ctx.currentTime;
      tone('square', 118, 52, now, 0.24, 0.16, 0.2);
      rush('lowpass', 1500, 200, now, 0.22, 0.32, 0.2);
    },
    spoil() {
      const now = ctx.currentTime;
      rush('highpass', 1800, 5200, now, 0.6, 0.12, 0.3);
      [3, 2, 1].forEach((n, i) => tone('triangle', note(n), note(n - 0.4), now + i * 0.08, 0.24, 0.12, 0.3));
    },
    crumble() { rush('bandpass', 420, 180, ctx.currentTime, 0.22, 0.16, 0.2); },
    step(multiplier) {
      const now = ctx.currentTime;
      [0, 7].forEach((n, i) => tone('triangle', note(22 + multiplier + n), note(22 + multiplier + n), now + i * 0.07, 0.36, 0.1, 0.7));
    },
    heat(heat) {
      // The shift whistle: two notes, a little higher each heat, over a rush from the furnace.
      const now = ctx.currentTime;
      const lift = Math.min(12, heat - 1);
      tone('sawtooth', note(12 + lift), note(12 + lift), now, 0.2, 0.05, 0.7);
      tone('sawtooth', note(17 + lift), note(17 + lift), now + 0.17, 0.42, 0.06, 0.7);
      rush('lowpass', 240, 1700, now, 0.75, 0.24, 0.3);
    },
    clear() {
      const now = ctx.currentTime;
      rush('bandpass', 500, 3600, now, 0.4, 0.14, 0.4);
      [12, 15, 19, 24].forEach((n, i) => tone('sine', note(12 + n), note(12 + n), now + i * 0.06, 0.5, 0.09, 0.8));
    },
    floor(count) {
      const now = ctx.currentTime;
      tone('sine', 96, 34, now, 0.42, 0.55, 0.3);
      rush('lowpass', 900, 120, now, 0.3, 0.4, 0.3);
      rush('highpass', 5200, 2600, now + 0.05, 0.7, 0.07, 0.3);
      if (count === 2) { tone('sawtooth', 220, 220, now + 0.12, 0.16, 0.07, 0.3); tone('sawtooth', 220, 220, now + 0.34, 0.16, 0.07, 0.3); }
    },
    drop(size) {
      const now = ctx.currentTime;
      for (let i = 0; i < size; i += 1) tone('sine', 1250 - i * 130, 420, now + i * 0.07, 0.3, 0.022, 0.5);
    },
    begin() {
      const now = ctx.currentTime;
      clang(330, 0.18, 0.9);
      [0, 7, 12].forEach((n, i) => tone('triangle', note(n), note(n), now + i * 0.09, 0.6, 0.1, 0.6));
    },
    fail() {
      const now = ctx.currentTime;
      [12, 7, 3, 0].forEach((n, i) => tone('triangle', note(n), note(n - 0.3), now + i * 0.2, 0.9, 0.13, 0.8));
      tone('sine', 70, 28, now, 1.4, 0.45, 0.5);
    },
  };
}
