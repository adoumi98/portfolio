// Interface sounds, synthesised with the Web Audio API (no audio files to download).
// Off by default; the visitor turns them on with the speaker button, and the choice is remembered.

const KEY = "portfolio-sound";
const listeners = new Set<() => void>();
let enabled = false;
let loaded = false;
let ctx: AudioContext | null = null;

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    enabled = localStorage.getItem(KEY) === "on";
  } catch {
    enabled = false;
  }
}

export function subscribeSound(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function soundEnabled() {
  load();
  return enabled;
}

export const soundServerSnapshot = () => false;

export function setSoundEnabled(on: boolean) {
  enabled = on;
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    // Storage unavailable: the choice lasts for this page only.
  }
  listeners.forEach((l) => l());
  if (on) play("on");
}

type Kind = "hover" | "click" | "on";

// [frequency start, frequency end, duration s, peak gain, wave]
const VOICES: Record<Kind, [number, number, number, number, OscillatorType][]> = {
  hover: [[1500, 1500, 0.04, 0.025, "sine"]],
  click: [[620, 880, 0.09, 0.07, "triangle"]],
  on: [
    [660, 660, 0.12, 0.06, "sine"],
    [990, 990, 0.18, 0.05, "sine"],
  ],
};

export function play(kind: Kind) {
  if (!soundEnabled() || typeof window === "undefined") return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    const start = ctx.currentTime;
    VOICES[kind].forEach(([f0, f1, dur, peak, wave], i) => {
      const t = start + i * 0.09;
      const osc = ctx!.createOscillator();
      const gain = ctx!.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(f0, t);
      osc.frequency.exponentialRampToValueAtTime(f1, t + dur);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(peak, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain).connect(ctx!.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    });
  } catch {
    // Web Audio unavailable: stay silent.
  }
}
