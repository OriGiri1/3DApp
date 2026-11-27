"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Lang } from "@/lib/lang";
import type { SceneCommand } from "@/lib/schema";
import type { TtsState, TtsTier, TtsVoice } from "@/services/tts/speech";

/** The X-Ray button's strength (faded parts at 16% opacity). */
export const XRAY_DEFAULT = 0.84;

export type Speech = { text: string; lang: Lang; targetId: string | null };
export type Stats = { fps: number; displacement: number };
export type ApiTelemetry = {
  matchedSourceId: string | null;
  servedModel: string | null;
  latencyMs: number | null;
  serverMs: number | null;
  raw: SceneCommand | null;
  error: string | null;
};

type State = {
  // 3D view
  explodeFactor: number;
  peel: number;
  /** X-ray strength 0–1: 0 = off, 1 = faded parts fully invisible. */
  xray: number;
  bloodFlow: boolean;
  focusId: string | null;
  /** Bumped whenever a focus should play the spatial audio cue. */
  cue: number;
  hoveredId: string | null;
  /** Part shown in the discovery card; keeps the last one when the cursor leaves the heart. */
  panelId: string | null;
  locked: boolean;
  zoom: number;
  stats: Stats;
  // HUD
  uiLang: Lang;
  /** Language of the last question typed or spoken: the browser-recognition fallback listens in it. */
  micLang: Lang;
  showHelp: boolean;
  showTech: boolean;
  query: string;
  busy: boolean;
  subtitle: string | null;
  error: string | null;
  /** Short-lived notice (e.g. the voice fell back to a lower TTS tier). */
  toast: string | null;
  api: ApiTelemetry;
  // Voice
  voice: TtsVoice;
  muted: boolean;
  ttsState: TtsState;
  ttsTier: TtsTier | null;
  lastSpeech: Speech | null;
};

type Actions = {
  hover: (id: string | null) => void;
  focus: (id: string | null, withCue?: boolean) => void;
  reset: () => void;
  toggleXray: () => void;
  toggleBlood: () => void;
  toggleUiLang: () => void;
  toggleMute: () => void;
  toggleVoice: () => void;
  applyCommand: (cmd: SceneCommand) => void;
};

export const useAnatomyStore = create<State & Actions>()(
  persist(
    (set, get): State & Actions => ({
      explodeFactor: 0,
      peel: 0,
      xray: 0,
      bloodFlow: false,
      focusId: null,
      cue: 0,
      hoveredId: null,
      panelId: null,
      locked: false,
      zoom: 1,
      stats: { fps: 0, displacement: 0 },
      uiLang: "vi",
      micLang: "vi",
      showHelp: false,
      showTech: false,
      query: "",
      busy: false,
      subtitle: null,
      error: null,
      toast: null,
      api: { matchedSourceId: null, servedModel: null, latencyMs: null, serverMs: null, raw: null, error: null },
      voice: "vi-VN-HoaiMyNeural",
      muted: false,
      ttsState: "idle",
      ttsTier: null,
      lastSpeech: null,

      hover: (id) => set(id ? { hoveredId: id, panelId: id } : { hoveredId: null }),
      focus: (id, withCue = true) =>
        set((s) => ({ focusId: id, ...(id && { panelId: id }), ...(id && withCue && { cue: s.cue + 1 }) })),
      reset: () => set({ explodeFactor: 0, peel: 0, focusId: null, xray: 0, bloodFlow: false }),
      toggleXray: () => set((s) => ({ xray: s.xray > 0 ? 0 : XRAY_DEFAULT })),
      toggleBlood: () => set((s) => ({ bloodFlow: !s.bloodFlow })),
      // The mic follows the interface language until the user types in the other one.
      toggleUiLang: () => set((s) => ({ uiLang: s.uiLang === "vi" ? "en" : "vi", micLang: s.uiLang === "vi" ? "en" : "vi" })),
      toggleMute: () => set((s) => ({ muted: !s.muted })),
      toggleVoice: () => set((s) => ({ voice: s.voice === "vi-VN-HoaiMyNeural" ? "vi-VN-NamMinhNeural" : "vi-VN-HoaiMyNeural" })),

      applyCommand: (cmd) => {
        const { reset, focus } = get();
        if (cmd.action === "RESET") reset();
        else if (cmd.action === "EXPLODE_AND_FOCUS" || cmd.action === "HIGHLIGHT_ONLY") {
          if (cmd.action === "EXPLODE_AND_FOCUS") set({ explodeFactor: cmd.explode_factor });
          set({ xray: cmd.xray_level });
          focus(cmd.target_id);
        } else if (cmd.action === "SET_XRAY") {
          set({ xray: cmd.xray_level });
          focus(cmd.target_id, false);
        } else if (cmd.action === "SHOW_BLOOD_FLOW") {
          set({ bloodFlow: true, xray: cmd.xray_level });
          focus(null);
          if (cmd.matched_source_id) set({ panelId: cmd.matched_source_id });
        } else if (cmd.matched_source_id) set({ panelId: cmd.matched_source_id });
      },
    }),
    {
      name: "hx-prefs",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ uiLang: s.uiLang, voice: s.voice, muted: s.muted }),
      // Rehydrated after mount (see Explorer) so the server render and hydration agree.
      skipHydration: true,
      onRehydrateStorage: () => (s) => s && useAnatomyStore.setState({ micLang: s.uiLang }),
    },
  ),
);

/** Lock-free reads/writes for three.js frame loops and services. */
export const anatomy = () => useAnatomyStore.getState();
