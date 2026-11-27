"use client";

import { useShallow } from "zustand/react/shallow";
import { useAnatomyStore } from "@/store/useAnatomyStore";
import { Label, PANEL, useT } from "./primitives";

const Row = ({ k, v }: { k: string; v: string }) => (
  <div className="flex justify-between gap-4">
    <span className="text-muted">{k}</span>
    <span data-k={k} className="break-all text-right text-ink">
      {v}
    </span>
  </div>
);

/** Developer drawer, hidden by default and toggled with Tab. */
export function TelemetryPanel() {
  const t = useT();
  const s = useAnatomyStore(
    useShallow((st) => ({ api: st.api, stats: st.stats, hoveredId: st.hoveredId, focusId: st.focusId, ttsState: st.ttsState, ttsTier: st.ttsTier })),
  );
  const { api, stats } = s;
  return (
    <aside data-testid="telemetry" className={`${PANEL} shrink-0 p-4 font-mono text-[11px]`}>
      <Label className="mb-2">{t.tech}</Label>
      <div className="space-y-0.5">
        <Row k="FPS" v={String(stats.fps)} />
        <Row k="target_id" v={s.hoveredId ?? s.focusId ?? "null"} />
        <Row k="‖Δ explode‖" v={stats.displacement.toFixed(3)} />
        <Row k="tts" v={`${s.ttsState} · ${s.ttsTier ?? "—"}`} />
        <Row k="matched_source_id" v={api.matchedSourceId ?? "null"} />
        <Row k="served_model" v={api.servedModel ?? "—"} />
        <Row k="latency e2e / server" v={api.latencyMs === null ? "—" : `${api.latencyMs} / ${api.serverMs ?? "—"} ms`} />
      </div>
      {api.error && <p className="mt-2 text-accent">{api.error}</p>}
      <pre className="mt-2 max-h-32 overflow-auto whitespace-pre-wrap break-all rounded-[4px] border border-line bg-paper p-2 text-[10.5px] text-ink-2">
        {api.raw ? JSON.stringify(api.raw, null, 1) : "// —"}
      </pre>
    </aside>
  );
}
