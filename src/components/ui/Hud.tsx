"use client";

import { AlertTriangle, Info, ScanLine, X } from "lucide-react";
import { useEffect } from "react";
import { localize } from "@/lib/i18n";
import type { KnowledgeEntry } from "@/lib/schema";
import { useAnatomyStore } from "@/store/useAnatomyStore";
import { Kbd, PANEL, useT } from "./primitives";

/** Reads the hovered part itself, so a hover change re-renders only this, not the whole HUD (jank there made first-person mouse-look jump). */
export function Crosshair({ byId }: { byId: Map<string, KnowledgeEntry> }) {
  const label = useAnatomyStore((s) => {
    const e = s.hoveredId ? byId.get(s.hoveredId) : undefined;
    return e ? localize(e, s.uiLang).name : s.hoveredId;
  });
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <div className="relative">
        <div className={`h-5 w-5 rounded-full border-[1.5px] ${label ? "border-accent" : "border-ink/70"}`} />
        <div className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink" />
        {label && <div className={`${PANEL} absolute left-8 top-1/2 -translate-y-1/2 whitespace-nowrap px-2.5 py-1 text-[13px] font-medium text-ink`}>{label}</div>}
      </div>
    </div>
  );
}

/** Top-centre mode pill: free cursor (orbit) with a button into first-person, or the escape hint while locked. */
export function ModePill({ onLock }: { onLock: () => void }) {
  const t = useT();
  const locked = useAnatomyStore((s) => s.locked);
  const [pre, esc, or, rmb, post] = t.lockedHint;
  return (
    <div data-hud="pill" className={`${PANEL} absolute left-1/2 top-4 flex h-10 -translate-x-1/2 items-center gap-3 whitespace-nowrap pl-3.5 pr-1 text-[12.5px] text-ink-2`}>
      <span className={`h-1.5 w-1.5 rounded-full ${locked ? "bg-accent" : "bg-ink"}`} />
      {locked ? (
        <span className="pr-3">
          {pre} <Kbd>{esc}</Kbd> {or} <Kbd>{rmb}</Kbd> {post}
        </span>
      ) : (
        <>
          <span className="font-medium text-ink">{t.freeCursor}</span>
          <span className="hidden font-mono text-[11px] text-muted min-[1400px]:inline">{t.freeCursorHint}</span>
          <button type="button" onClick={onLock} className="flex h-8 items-center gap-1.5 rounded-md bg-ink px-3 font-medium text-white hover:bg-ink-2">
            <ScanLine size={14} /> {t.lockButton}
          </button>
        </>
      )}
    </div>
  );
}

/** Error banner + transient toast, stacked under the pill. */
export function Notices() {
  const t = useT();
  const error = useAnatomyStore((s) => s.error);
  const toast = useAnatomyStore((s) => s.toast);
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => useAnatomyStore.setState({ toast: null }), 5000);
    return () => clearTimeout(id);
  }, [toast]);
  if (!error && !toast) return null;
  return (
    <div className="absolute left-1/2 top-[68px] flex w-[min(520px,calc(100%-2rem))] -translate-x-1/2 flex-col gap-2">
      {error && (
        <div role="alert" className={`${PANEL} flex items-start gap-2.5 border-accent/40 px-4 py-3 text-[13px] text-ink`}>
          <AlertTriangle size={16} className="mt-0.5 shrink-0 text-accent" />
          <p className="flex-1">{error}</p>
          <button type="button" onClick={() => useAnatomyStore.setState({ error: null })} aria-label={t.close} className="rounded p-0.5 text-muted hover:text-ink">
            <X size={15} />
          </button>
        </div>
      )}
      {toast && (
        <div role="status" data-testid="toast" className={`${PANEL} flex items-center gap-2.5 px-4 py-2.5 text-[12.5px] text-ink-2`}>
          <Info size={15} className="shrink-0 text-muted" />
          {toast}
        </div>
      )}
    </div>
  );
}

export function Subtitles({ text }: { text: string | null }) {
  if (!text) return null;
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-[92px] flex justify-center px-4">
      <p data-testid="subtitle" className="max-w-[540px] rounded-md bg-ink/90 px-4 py-2.5 text-center text-[15px] leading-snug text-white">
        {text}
      </p>
    </div>
  );
}
