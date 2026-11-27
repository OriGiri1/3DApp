"use client";

import { useEffect, useRef } from "react";
import knowledge from "../../data/knowledge.json";
import topics from "../../data/topics.json";
import { DICT } from "@/lib/i18n";
import type { KnowledgeEntry } from "@/lib/schema";
import { askAnatomy } from "@/services/ai/client";
import { readEntry, say, stopSpeech } from "@/services/tts/speech";
import { anatomy, useAnatomyStore } from "@/store/useAnatomyStore";
import { HeartScene } from "./canvas/HeartScene";
import { isTyping } from "./canvas/Player";
import { AnatomyCard } from "./ui/AnatomyCard";
import { ChatBar } from "./ui/ChatBar";
import { ControlDock } from "./ui/ControlDock";
import { HelpModal } from "./ui/HelpModal";
import { Crosshair, ModePill, Notices, Subtitles } from "./ui/Hud";
import { TelemetryPanel } from "./ui/TelemetryPanel";
import { useVoiceInput, type VoiceResult } from "./ui/useVoiceInput";

const ENTRIES: KnowledgeEntry[] = [...knowledge, ...topics];
const BY_ID = new Map(ENTRIES.map((e) => [e.id, e]));
const set = useAnatomyStore.setState;
/**
 * Raw (unaccelerated) mouse input: the OS acceleration path is where Chrome on Windows produces sudden huge deltas.
 * Platforms without it reject with NotSupportedError → retry plain. Chrome also rejects a re-lock for ~1 s after Esc;
 * that is ignored (the user just clicks again). three-stdlib lock() would leave these rejections unhandled.
 */
function requestLock() {
  const canvas = document.querySelector<HTMLCanvasElement>("#scene canvas");
  canvas
    ?.requestPointerLock({ unadjustedMovement: true })
    ?.catch((e: unknown) => (e instanceof DOMException && e.name === "NotSupportedError" ? canvas.requestPointerLock()?.catch(() => {}) : undefined));
}
/** Module-level so useVoiceInput gets a stable callback (an inline one re-subscribed every listener on each render). */
function askFromVoice(r: VoiceResult) {
  set({ query: r.query });
  void askAnatomy(r.query, r.lang);
}
const unlock = () => {
  if (document.pointerLockElement) document.exitPointerLock();
};

function toggleMute() {
  if (!anatomy().muted) stopSpeech();
  anatomy().toggleMute();
}
/** P / Replay: stop if speaking; otherwise read the selected part in the interface language, else replay the last answer. */
function replayStop() {
  const { ttsState, lastSpeech, panelId, uiLang } = anatomy();
  const entry = panelId ? BY_ID.get(panelId) : undefined;
  if (ttsState !== "idle") stopSpeech();
  else if (entry) readEntry(entry, uiLang);
  else if (lastSpeech) say(lastSpeech);
}
function toggleHelp() {
  unlock(); // never leave the help card behind a locked cursor
  set((s) => ({ showHelp: !s.showHelp }));
}

/** Composition root: the 3D canvas plus four HUD zones (card · pill · dock · chat bar). State lives in the store. */
export default function Explorer() {
  const locked = useAnatomyStore((s) => s.locked);
  const showTech = useAnatomyStore((s) => s.showTech);
  const showHelp = useAnatomyStore((s) => s.showHelp);
  const subtitle = useAnatomyStore((s) => s.subtitle);
  const uiLang = useAnatomyStore((s) => s.uiLang);
  const micLang = useAnatomyStore((s) => s.micLang);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => void useAnatomyStore.persist.rehydrate(), []);

  const voice = useVoiceInput(askFromVoice, micLang);
  const { start: micStart, stop: micStop } = voice;

  useEffect(() => {
    const rightClickEscape = (e: MouseEvent) => {
      if (e.button === 2) unlock();
    };
    document.addEventListener("mousedown", rightClickEscape);
    return () => document.removeEventListener("mousedown", rightClickEscape);
  }, []);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.code === "Tab") {
        e.preventDefault();
        set((st) => ({ showTech: !st.showTech }));
        return;
      }
      if (isTyping(e.target)) return;
      if (e.code === "KeyH" && !e.repeat) toggleHelp();
      if (e.code === "Escape") set({ showHelp: false });
      if (e.code === "KeyV" && !e.repeat) micStart();
      if (!e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const a = anatomy();
        const action: Record<string, () => void> = {
          KeyX: a.toggleXray,
          KeyB: a.toggleBlood,
          KeyR: a.reset,
          KeyL: a.toggleUiLang,
          KeyM: toggleMute,
          KeyG: a.toggleVoice,
          KeyP: replayStop,
        };
        action[e.code]?.();
      }
      if (e.code === "Enter") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    const up = (e: KeyboardEvent) => {
      if (e.code === "KeyV") micStop();
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [micStart, micStop]);

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-paper select-none">
      <HeartScene />
      {locked && <Crosshair byId={BY_ID} />}

      {/* Left column stops above the chat bar; subtitles are narrower than the gap between column and dock. */}
      <div data-hud="left" className="pointer-events-none absolute bottom-[92px] left-4 top-4 flex w-[340px] flex-col gap-3 *:pointer-events-auto">
        <AnatomyCard byId={BY_ID} />
        {showTech && <TelemetryPanel />}
      </div>
      <ModePill onLock={requestLock} />
      <div data-hud="dock" className="absolute right-4 top-4">
        <ControlDock onMute={toggleMute} onReplayStop={replayStop} onHelp={toggleHelp} />
      </div>

      <Notices />
      <Subtitles
        text={voice.listening ? DICT[uiLang].listening : voice.transcribing ? DICT[uiLang].transcribing : voice.error || subtitle}
      />
      <ChatBar ref={inputRef} listening={voice.listening} onMicDown={voice.start} onMicUp={voice.stop} onFocus={unlock} />
      {showHelp && <HelpModal onClose={() => set({ showHelp: false })} />}
    </main>
  );
}
