"use client";

import { anatomy } from "@/store/useAnatomyStore";

/** Where the visualizer's bars come from this frame. */
export type LevelSource = "mic" | "tts" | "synthetic" | "idle";

let ttsAnalyser: AnalyserNode | null = null;
let micAnalyser: AnalyserNode | null = null;
let lastBoundary = 0;
let bins = new Uint8Array(0);

/** One analyser per AudioContext, created on first use (the TTS graph taps into it). */
export function makeAnalyser(ctx: BaseAudioContext): AnalyserNode {
  const a = ctx.createAnalyser();
  a.fftSize = 256; // 128 bins ≈ 188 Hz each at 48 kHz
  a.smoothingTimeConstant = 0.6;
  return a;
}

export const setTtsAnalyser = (a: AnalyserNode | null) => void (ttsAnalyser = a);
export const setMicAnalyser = (a: AnalyserNode | null) => void (micAnalyser = a);
/** speechSynthesis exposes no audio, only word boundaries; each one bumps the synthetic level. */
export const markBoundary = () => void (lastBoundary = performance.now());

/**
 * Fills `out` with 0–1 bar heights. Priority: live mic → live TTS audio → synthetic (browser voice) → idle.
 * Bars cover ~190 Hz–7.5 kHz on a log scale, where speech energy lives.
 */
export function readLevels(out: Float32Array, now = performance.now()): LevelSource {
  const { ttsState, ttsTier } = anatomy();
  const live = micAnalyser ?? (ttsState === "speaking" && ttsTier === "neural" ? ttsAnalyser : null);
  if (live) {
    if (bins.length !== live.frequencyBinCount) bins = new Uint8Array(live.frequencyBinCount);
    live.getByteFrequencyData(bins);
    const hi = Math.min(40, bins.length - 1);
    for (let i = 0; i < out.length; i++) {
      const lo = Math.max(1, Math.round(Math.pow(hi, i / out.length)));
      const up = Math.max(lo + 1, Math.round(Math.pow(hi, (i + 1) / out.length)));
      let peak = 0;
      for (let b = lo; b < up; b++) peak = Math.max(peak, bins[b]);
      out[i] = peak / 255;
    }
    return micAnalyser ? "mic" : "tts";
  }
  if (ttsState === "speaking") {
    const energy = 0.35 + 0.65 * Math.exp(-(now - lastBoundary) / 220);
    for (let i = 0; i < out.length; i++) out[i] = energy * (0.35 + 0.65 * Math.abs(Math.sin(now / 140 + i * 0.9) * Math.sin(now / 370 + i * 0.37)));
    return "synthetic";
  }
  out.fill(0);
  return "idle";
}
