"use client";

import { Square, Volume2 } from "lucide-react";
import { localize } from "@/lib/i18n";
import type { KnowledgeEntry } from "@/lib/schema";
import { readEntry, stopSpeech } from "@/services/tts/speech";
import { useAnatomyStore } from "@/store/useAnatomyStore";
import { Kbd, Label, PANEL, useT } from "./primitives";

/** Top-left discovery card: whatever the cursor is on, or what the AI / user last focused, in the interface language. */
export function AnatomyCard({ byId }: { byId: Map<string, KnowledgeEntry> }) {
  const t = useT();
  const lang = useAnatomyStore((s) => s.uiLang);
  const entry = useAnatomyStore((s) => (s.panelId ? (byId.get(s.panelId) ?? null) : null));
  const focusId = useAnatomyStore((s) => s.focusId);
  const focus = useAnatomyStore((s) => s.focus);
  const speaking = useAnatomyStore((s) => s.ttsState !== "idle");
  const muted = useAnatomyStore((s) => s.muted);
  const nameOf = (id: string) => {
    const e = byId.get(id);
    return e ? localize(e, lang).name : id;
  };
  const text = entry ? localize(entry, lang) : null;

  return (
    <aside className={`${PANEL} flex min-h-0 flex-col overflow-hidden text-ink-2`} aria-live="polite">
      <header className="border-b border-line px-5 pb-3 pt-4">
        <div className="flex items-center justify-between gap-3">
          <Label>{t.panelTitle}</Label>
          {entry && <span className="truncate font-mono text-[10.5px] text-muted">{entry.id}</span>}
        </div>
        <div className="mt-1.5 flex items-start justify-between gap-3">
          <h2 className="min-w-0 break-words text-[20px] font-semibold leading-tight tracking-[-0.01em] text-ink">{text ? text.name : t.aimPrompt}</h2>
          {entry && (
            <button
              type="button"
              onClick={() => (speaking ? stopSpeech() : readEntry(entry, lang))}
              disabled={muted && !speaking}
              aria-label={speaking ? t.stopReading : t.listenPart}
              title={`${speaking ? t.stopReading : t.listenPart} (P)`}
              className={`flex h-8 shrink-0 items-center gap-1.5 rounded-md border px-2 transition-colors disabled:opacity-40 ${
                speaking ? "border-ink bg-ink text-white" : "border-line text-ink-2 hover:border-ink"
              }`}
            >
              {speaking ? <Square size={13} /> : <Volume2 size={15} />}
              <Kbd>P</Kbd>
            </button>
          )}
        </div>
      </header>
      {entry && text ? (
        <div className="min-h-0 space-y-4 overflow-y-auto px-5 py-4 text-[13.5px] leading-relaxed">
          <p className="text-ink">{text.summary}</p>
          <section>
            <Label className="mb-1.5">{t.fn}</Label>
            <p>{text.function}</p>
          </section>
          <section>
            <Label className="mb-1.5">{t.keyFacts}</Label>
            <ul className="space-y-1.5">
              {text.key_facts.map((f) => (
                <li key={f} className="relative pl-3.5 before:absolute before:left-0 before:top-[0.6em] before:h-px before:w-2 before:bg-line-strong">
                  {f}
                </li>
              ))}
            </ul>
          </section>
          {entry.connections.length > 0 && (
            <section>
              <Label className="mb-2">{t.connections}</Label>
              <div className="flex flex-wrap gap-1.5">
                {entry.connections.map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => focus(id)}
                    aria-pressed={id === focusId}
                    className={`rounded-[4px] border px-2 py-1 text-[12px] transition-colors ${
                      id === focusId ? "border-ink bg-ink text-white" : "border-line bg-panel text-ink-2 hover:border-ink"
                    }`}
                  >
                    {nameOf(id)}
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      ) : (
        <p className="px-5 py-4 text-[13.5px] leading-relaxed text-muted">{t.aimHelp}</p>
      )}
    </aside>
  );
}
