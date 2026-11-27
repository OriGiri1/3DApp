"use client";

import { useEffect, useRef } from "react";
import { readLevels, type LevelSource } from "@/services/tts/levels";

const BARS = 20;

/**
 * Live voice meter. Real spectrum from the Web Audio AnalyserNode (neural TTS or the mic);
 * a synthetic, word-boundary-driven envelope when the browser's speechSynthesis is speaking (it exposes no audio).
 * Bars are written straight to the DOM each frame, so React never re-renders for it.
 */
export function AudioVisualizer({ className = "" }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const bars = [...el.children] as HTMLElement[];
    const levels = new Float32Array(BARS);
    const shown = new Float32Array(BARS);
    let source: LevelSource | null = null;
    let raf = 0;
    const tick = () => {
      const s = readLevels(levels);
      if (s !== source) el.dataset.source = source = s;
      for (let i = 0; i < BARS; i++) {
        // Fast attack, slow release reads as "speech" rather than flicker.
        shown[i] = levels[i] > shown[i] ? levels[i] : shown[i] * 0.86;
        bars[i].style.transform = `scaleY(${Math.max(0.08, shown[i]).toFixed(3)})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      ref={root}
      aria-hidden
      data-testid="audio-visualizer"
      className={`group flex h-6 items-center gap-[2px] text-line-strong data-[source=mic]:text-accent data-[source=synthetic]:text-ink-2 data-[source=tts]:text-ink ${className}`}
    >
      {Array.from({ length: BARS }, (_, i) => (
        <span key={i} className="h-full w-[2px] origin-center rounded-[1px] bg-current" style={{ transform: "scaleY(0.08)" }} />
      ))}
    </div>
  );
}
