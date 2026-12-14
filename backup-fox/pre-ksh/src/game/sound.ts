/** Tiny synthesized effects (no audio files needed). */
let enabled = true;
let ctx: AudioContext | null = null;

export function setSoundEnabled(on: boolean): void {
  enabled = on;
}

function audio(): AudioContext | null {
  if (!enabled) return null;
  try {
    if (!ctx) ctx = new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function blip(freq: number, dur: number, type: OscillatorType, gain: number, delay = 0): void {
  const a = audio();
  if (!a) return;
  const t = a.currentTime + delay;
  const osc = a.createOscillator();
  const amp = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(gain, t + 0.01);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(a.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

export const sfx = {
  hop: () => {
    blip(360, 0.09, 'triangle', 0.05);
    blip(540, 0.08, 'triangle', 0.04, 0.07);
  },
  win: () => {
    [523, 659, 784, 1047].forEach((f, i) => blip(f, 0.16, 'triangle', 0.05, i * 0.09));
  },
  bust: () => {
    blip(220, 0.22, 'sawtooth', 0.05);
    blip(150, 0.32, 'sawtooth', 0.05, 0.16);
  },
  perk: () => {
    blip(700, 0.1, 'square', 0.025);
    blip(940, 0.14, 'square', 0.025, 0.09);
  },
};
