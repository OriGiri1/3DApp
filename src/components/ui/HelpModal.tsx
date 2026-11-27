"use client";

import { X } from "lucide-react";
import { Kbd, Label, useT } from "./primitives";

/** Closed with H, Esc, × or a backdrop click (H/Esc handled by the caller). */
export function HelpModal({ onClose }: { onClose: () => void }) {
  const t = useT();
  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-ink/25 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="help-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-full w-[min(760px,100%)] overflow-y-auto rounded-[10px] border border-line bg-panel p-6 text-[13px] text-ink-2 shadow-[0_8px_30px_rgba(17,17,19,0.12)]"
      >
        <header className="mb-5 flex items-center justify-between">
          <h2 id="help-title" className="text-[18px] font-semibold tracking-[-0.01em] text-ink">
            {t.helpTitle}
          </h2>
          <button type="button" onClick={onClose} aria-label={t.close} autoFocus className="rounded-md p-1.5 text-muted hover:bg-paper hover:text-ink">
            <X size={18} />
          </button>
        </header>
        <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {t.help.map((g) => (
            <section key={g.title}>
              <Label className="mb-2 border-b border-line pb-1.5">{g.title}</Label>
              <ul className="space-y-1.5">
                {g.rows.map(([keys, desc]) => (
                  <li key={desc} className="flex items-start justify-between gap-3">
                    <span className="flex shrink-0 flex-wrap gap-1 text-ink">
                      {keys.map((k) => (
                        <Kbd key={k}>{k}</Kbd>
                      ))}
                    </span>
                    <span className="text-right">{desc}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
