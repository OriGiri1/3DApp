"use client";

import { CircleHelp, Droplets, Play, RotateCcw, ScanEye, Square, UserRound, Volume2, VolumeX } from "lucide-react";
import type { ReactNode } from "react";
import { useShallow } from "zustand/react/shallow";
import type { TtsVoice } from "@/services/tts/speech";
import { useAnatomyStore } from "@/store/useAnatomyStore";
import { BTN, BTN_OFF, BTN_ON, Kbd, Label, PANEL, useT } from "./primitives";

/** The neural voices behind each gender: Vietnamese replies use the first, English replies the second. */
const VOICE_NAMES: Record<TtsVoice, string> = { "vi-VN-HoaiMyNeural": "Hoài My · Aria", "vi-VN-NamMinhNeural": "Nam Minh · Guy" };

function Slider({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  const pct = Math.round(value * 100);
  return (
    <label className="block">
      <span className="flex items-baseline justify-between text-[13px] text-ink">
        {label}
        <span className="font-mono text-[11px] tabular-nums text-muted">{String(pct).padStart(3, " ")}%</span>
      </span>
      <input
        type="range"
        min={0}
        max={100}
        value={pct}
        onChange={(e) => onChange(Number(e.target.value) / 100)}
        className="hx-range mt-1 w-full"
        style={{ "--fill": `${pct}%` } as React.CSSProperties}
      />
    </label>
  );
}

function Btn({ on, k, icon, children, ...rest }: { on?: boolean; k: string; icon: ReactNode; children: ReactNode } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" aria-keyshortcuts={k} {...rest} className={`${BTN} ${on ? BTN_ON : BTN_OFF} ${rest.className ?? ""}`}>
      {icon}
      <span className="min-w-0 flex-1 truncate text-left">{children}</span>
      <Kbd>{k}</Kbd>
    </button>
  );
}

/** Right dock: model controls, then voice, then view/meta. Every button shows its shortcut. */
export function ControlDock({ onMute, onReplayStop, onHelp }: { onMute: () => void; onReplayStop: () => void; onHelp: () => void }) {
  const t = useT();
  // Only what the dock shows: a whole-store subscription re-rendered it on every hover and stats tick.
  const s = useAnatomyStore(
    useShallow((st) => ({
      explodeFactor: st.explodeFactor,
      peel: st.peel,
      xray: st.xray,
      bloodFlow: st.bloodFlow,
      ttsTier: st.ttsTier,
      ttsState: st.ttsState,
      muted: st.muted,
      voice: st.voice,
      lastSpeech: st.lastSpeech,
      panelId: st.panelId,
      zoom: st.zoom,
      toggleXray: st.toggleXray,
      reset: st.reset,
      toggleBlood: st.toggleBlood,
      toggleVoice: st.toggleVoice,
      toggleUiLang: st.toggleUiLang,
    })),
  );
  const set = useAnatomyStore.setState;
  const speaking = s.ttsState !== "idle";

  return (
    <div className={`${PANEL} w-[288px] space-y-3 p-4`}>
      <Label>{t.model}</Label>
      <Slider label={t.explode} value={s.explodeFactor} onChange={(explodeFactor) => set({ explodeFactor })} />
      <Slider label={t.peel} value={s.peel} onChange={(peel) => set({ peel })} />
      <div className="grid grid-cols-2 gap-2">
        <Btn k="X" on={s.xray > 0} aria-pressed={s.xray > 0} onClick={s.toggleXray} icon={<ScanEye size={15} />}>
          X-Ray
        </Btn>
        <Btn k="R" onClick={s.reset} icon={<RotateCcw size={15} />}>
          {t.reset}
        </Btn>
      </div>
      <Btn k="B" on={s.bloodFlow} aria-pressed={s.bloodFlow} onClick={s.toggleBlood} icon={<Droplets size={15} />} className="w-full">
        {t.bloodFlow}
      </Btn>

      <div className="flex items-center justify-between border-t border-line pt-3">
        <Label>{t.voiceSection}</Label>
        {s.ttsTier && (
          <span data-testid="tts-tier" className={`font-mono text-[10px] uppercase tracking-[0.06em] ${s.ttsTier === "neural" ? "text-muted" : "text-accent"}`}>
            {t.tier[s.ttsTier]}
          </span>
        )}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Btn k="M" aria-pressed={!s.muted} onClick={onMute} title={s.muted ? t.unmute : t.mute} icon={s.muted ? <VolumeX size={15} /> : <Volume2 size={15} />}>
          {s.muted ? t.unmute : t.mute}
        </Btn>
        <Btn
          k="G"
          onClick={s.toggleVoice}
          disabled={s.muted}
          title={VOICE_NAMES[s.voice]}
          aria-label={`${t.voiceSection}: ${s.voice === "vi-VN-HoaiMyNeural" ? t.voiceFemale : t.voiceMale}`}
          icon={<UserRound size={15} />}
        >
          {s.voice === "vi-VN-HoaiMyNeural" ? t.voiceFemale : t.voiceMale}
        </Btn>
      </div>
      <Btn
        k="P"
        onClick={onReplayStop}
        disabled={!speaking && ((!s.panelId && !s.lastSpeech) || s.muted)}
        on={speaking}
        icon={speaking ? <Square size={13} /> : <Play size={15} />}
        className="w-full"
      >
        {speaking ? t.stopSpeech : t.replay}
      </Btn>

      <div className="flex items-center gap-2 border-t border-line pt-3">
        <span className="mr-auto font-mono text-[11px] text-muted">
          {t.zoom} <span className="text-ink tabular-nums">{s.zoom.toFixed(1)}×</span>
        </span>
        <button type="button" onClick={s.toggleUiLang} aria-keyshortcuts="L" title={t.languageLabel} className={`${BTN} ${BTN_OFF} h-8 px-2 font-mono`}>
          {t.language} <Kbd>L</Kbd>
        </button>
        <button type="button" onClick={onHelp} aria-keyshortcuts="H" title={t.shortcuts} aria-label={t.shortcuts} className={`${BTN} ${BTN_OFF} h-8 px-2`}>
          <CircleHelp size={15} /> <Kbd>H</Kbd>
        </button>
      </div>
    </div>
  );
}
