"use client";

import type { PositionalAudio } from "three";
import { DICT, localize } from "@/lib/i18n";
import { pickVoice, SPEECH_LOCALE, type Lang } from "@/lib/lang";
import type { KnowledgeEntry } from "@/lib/schema";
import { anatomy, useAnatomyStore, type Speech } from "@/store/useAnatomyStore";
import { makeAnalyser, markBoundary, setTtsAnalyser } from "./levels";

export type TtsState = "idle" | "loading" | "speaking";
/** The user picks a Vietnamese voice; English replies use its same-gender English counterpart. */
export type TtsVoice = "vi-VN-HoaiMyNeural" | "vi-VN-NamMinhNeural";
export const EN_COUNTERPART: Record<TtsVoice, string> = { "vi-VN-HoaiMyNeural": "en-US-AriaNeural", "vi-VN-NamMinhNeural": "en-US-GuyNeural" };

/**
 * Fallback chain, tried in order per utterance:
 *   neural   — /api/tts (Edge neural MP3 for vi-VN and en-US), played spatially or via <audio>
 *   browser  — window.speechSynthesis, only with a voice that matches the reply locale
 *   subtitle — silent: the subtitle stays on screen and a toast explains, so the UI never hangs
 */
export type TtsTier = "neural" | "browser" | "subtitle";

/** Registered by the scene: a PositionalAudio on the camera's AudioListener, plus a way to move it onto a part. */
export type SpatialOutput = { audio: PositionalAudio; placeAt: (targetId: string | null) => void };

const BROWSER_START_TIMEOUT_MS = 4000; // Chrome sometimes queues an utterance forever without starting it
/** After a neural failure, skip straight to the browser voice for this long (a failed neural attempt costs ~10 s). */
const NEURAL_COOLDOWN_MS = 60_000;
const neuralDownUntil: Record<Lang, number> = { vi: 0, en: 0 };

let spatial: SpatialOutput | null = null;
let turn = 0; // a newer request supersedes any older one still decoding
let fetchCtl: AbortController | null = null;
let element: HTMLAudioElement | null = null;
let blobUrl: string | null = null;
let analyser: AnalyserNode | null = null;

const setState = (ttsState: TtsState) => useAnatomyStore.setState({ ttsState });

/** Record which tier is speaking; tell the user once whenever we land lower than before. */
function setTier(tier: TtsTier) {
  const { ttsTier: prev, uiLang } = anatomy();
  const t = DICT[uiLang];
  const toast = tier === "subtitle" ? t.ttsSilent : tier === "browser" && prev !== "browser" ? t.ttsFellBack : null;
  useAnatomyStore.setState({ ttsTier: tier, ...(toast && { toast }) });
}

export function setSpatialOutput(out: SpatialOutput | null) {
  spatial = out;
  // Tap the spatial voice for the HUD visualizer (an analyser needs no path to the speakers).
  analyser = out ? makeAnalyser(out.audio.context) : null;
  if (out && analyser) out.audio.getOutput().connect(analyser);
  setTtsAnalyser(analyser);
}

export function stopSpeech() {
  turn++;
  fetchCtl?.abort();
  fetchCtl = null;
  if (spatial?.audio.isPlaying) spatial.audio.stop();
  if (element) {
    element.onended = element.onerror = null;
    element.pause();
    element = null;
  }
  if (blobUrl) URL.revokeObjectURL(blobUrl);
  blobUrl = null;
  if (typeof window !== "undefined") window.speechSynthesis?.cancel();
  setState("idle");
}

/** Speaks a line with the user's voice settings; muted → never calls /api/tts. */
export function say(line: Speech) {
  const { muted, voice } = anatomy();
  if (muted) return;
  void speak(line.text, { lang: line.lang, voice, targetId: line.targetId });
}

/** Reads a part's title, summary and function aloud in the interface language (Vietnamese if it has no English text). */
export function readEntry(e: KnowledgeEntry, uiLang: Lang) {
  const lang: Lang = uiLang === "en" && e.en ? "en" : "vi";
  const l = localize(e, lang);
  say({ text: `${l.name}. ${l.summary} ${l.function}`, lang, targetId: e.id });
}

type Options = { lang: Lang; voice: TtsVoice; targetId?: string | null };

export async function speak(text: string, { lang, voice, targetId = null }: Options): Promise<void> {
  stopSpeech();
  if (typeof window === "undefined" || !text.trim()) return;
  const mine = turn;
  if (performance.now() < neuralDownUntil[lang]) return speakBrowser(text, lang, mine);
  const ctl = (fetchCtl = new AbortController());
  setState("loading");
  let mp3: ArrayBuffer;
  try {
    const res = await fetch("/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, voice: lang === "vi" ? voice : EN_COUNTERPART[voice] }),
      signal: ctl.signal,
    });
    if (!res.ok) throw new Error(`tts ${res.status}`);
    if (!res.headers.get("Content-Type")?.startsWith("audio/")) throw new Error("tts: not audio");
    mp3 = await res.arrayBuffer();
    if (mp3.byteLength === 0) throw new Error("tts: empty audio");
  } catch (err) {
    if (mine !== turn) return; // aborted by a newer request → stay silent
    console.warn("[tts] neural tier failed, falling back:", err instanceof Error ? err.message : err);
    neuralDownUntil[lang] = performance.now() + NEURAL_COOLDOWN_MS;
    return speakBrowser(text, lang, mine);
  }
  if (mine !== turn) return;
  fetchCtl = null;
  setTier("neural");
  if (await playSpatial(mp3.slice(0), targetId, mine)) return; // decodeAudioData detaches its buffer
  if (mine === turn) playElement(mp3, text, lang, mine);
}

async function playSpatial(mp3: ArrayBuffer, targetId: string | null, mine: number): Promise<boolean> {
  const out = spatial;
  if (!out || out.audio.context.state !== "running") return false;
  try {
    const buffer = await out.audio.context.decodeAudioData(mp3);
    if (mine !== turn) return true;
    out.placeAt(targetId);
    out.audio.setBuffer(buffer);
    out.audio.play();
    setState("speaking");
    const source = out.audio.source as AudioBufferSourceNode | null; // setBuffer() makes it a buffer source
    if (source)
      source.onended = () => {
        out.audio.onEnded();
        if (mine === turn) setState("idle");
      };
    return true;
  } catch {
    return false;
  }
}

/** Non-spatial neural playback; an autoplay block or decode error drops to the browser voice. */
function playElement(mp3: ArrayBuffer, text: string, lang: Lang, mine: number) {
  blobUrl = URL.createObjectURL(new Blob([mp3], { type: "audio/mpeg" }));
  const el = (element = new Audio(blobUrl));
  // Route through the shared context so the visualizer sees it; a suspended context would mute the element, so only when running.
  const ctx = spatial?.audio.context;
  if (ctx?.state === "running" && analyser) {
    const src = ctx.createMediaElementSource(el);
    src.connect(analyser);
    src.connect(ctx.destination);
  }
  const fallBack = () => {
    if (mine !== turn) return;
    el.onended = el.onerror = null;
    speakBrowser(text, lang, mine);
  };
  el.onended = () => mine === turn && stopSpeech();
  el.onerror = fallBack;
  setState("speaking");
  el.play().catch(fallBack);
}

/** getVoices() is empty until Chrome has loaded them; wait briefly for voiceschanged. */
function loadVoices(synth: SpeechSynthesis): Promise<SpeechSynthesisVoice[]> {
  const now = synth.getVoices();
  if (now.length) return Promise.resolve(now);
  return new Promise((resolve) => {
    const done = () => resolve(synth.getVoices());
    synth.addEventListener("voiceschanged", done, { once: true });
    setTimeout(done, 1000);
  });
}

async function speakBrowser(text: string, lang: Lang, mine: number): Promise<void> {
  const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
  const voice = synth ? pickVoice(await loadVoices(synth), lang) : undefined;
  if (mine !== turn) return;
  // An English voice reading Vietnamese is unintelligible, so no matching voice means subtitles only.
  if (!synth || !voice) return speakSilent(mine);
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = SPEECH_LOCALE[lang];
  u.voice = voice as SpeechSynthesisVoice;
  u.rate = 1.02;
  const watchdog = setTimeout(() => mine === turn && (synth.cancel(), speakSilent(mine)), BROWSER_START_TIMEOUT_MS);
  u.onstart = () => clearTimeout(watchdog);
  u.onboundary = markBoundary;
  u.onend = () => {
    clearTimeout(watchdog);
    if (mine === turn) setState("idle");
  };
  u.onerror = (e) => {
    clearTimeout(watchdog);
    if (mine !== turn || e.error === "interrupted" || e.error === "canceled") return;
    console.warn("[tts] browser tier failed:", e.error);
    speakSilent(mine);
  };
  setTier("browser");
  setState("speaking");
  synth.speak(u);
}

function speakSilent(mine: number) {
  if (mine !== turn) return;
  setTier("subtitle");
  setState("idle");
}
