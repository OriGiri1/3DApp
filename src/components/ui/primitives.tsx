import { DICT } from "@/lib/i18n";
import { useAnatomyStore } from "@/store/useAnatomyStore";
import type { ReactNode } from "react";

/** Shared HUD surface: white paper, hairline border, no glow. */
export const PANEL = "rounded-[10px] border border-line bg-panel/95 shadow-[0_1px_2px_rgba(17,17,19,0.05)] backdrop-blur-sm";
export const BTN =
  "flex h-9 items-center gap-2 rounded-md border px-2.5 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:opacity-40";
export const BTN_OFF = "border-line bg-panel text-ink-2 hover:border-line-strong hover:bg-paper";
export const BTN_ON = "border-ink bg-ink text-white";

export const Kbd = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <kbd
    className={`inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-[3px] border border-current/25 px-1 font-mono text-[10px] leading-none opacity-80 ${className}`}
  >
    {children}
  </kbd>
);

/** Mono, uppercase section label. */
export const Label = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p className={`font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-muted ${className}`}>{children}</p>
);

/** The current interface dictionary. */
export const useT = () => DICT[useAnatomyStore((s) => s.uiLang)];
