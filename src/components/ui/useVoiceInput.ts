"use client";

import { useCallback, useRef, useState } from "react";
import { DICT } from "@/lib/i18n";
import { SPEECH_LOCALE, type Lang } from "@/lib/lang";
import { makeAnalyser, setMicAnalyser } from "@/services/tts/levels";
import { anatomy } from "@/store/useAnatomyStore";

/** A spoken question ready to ask, in the language it was spoken. */
export type VoiceResult = { query: string; lang: Lang };
const MIN_AUDIO_BYTES = 1000;
const MIN_SPEECH_MS = 500;

/** Whisper transcript + detected language, or null when the server couldn't transcribe. */
async function transcribe(audio: Blob): Promise<{ text: string; lang: Lang | null } | null> {
  const form = new FormData();
  form.append("audio", audio, "speech");
  const res = await fetch("/api/transcribe", { method: "POST", body: form }).catch(() => null);
  return res?.ok ? ((await res.json().catch(() => null)) as { text: string; lang: Lang | null } | null) : null;
}

/**
 * Hold-to-talk in either language. The audio goes to /api/transcribe, where Whisper detects vi/en itself.
 * Browser speech recognition runs alongside only as a fallback, in the language the user last used,
 * for when the server can't transcribe.
 */
export function useVoiceInput(onFinal: (r: VoiceResult) => void, fallbackLang: Lang) {
  const [listening, setListening] = useState(false);
  const [transcribing, setTranscribing] = useState(false);
  const [error, setError] = useState("");
  const stopRef = useRef<(() => void) | null>(null);

  const start = useCallback(() => {
    if (stopRef.current) return;
    const t = DICT[anatomy().uiLang];
    let stopped = false;
    const startedAt = performance.now();
    let finish = () => {};
    stopRef.current = () => {
      stopped = true;
      finish();
    };
    setError("");
    setListening(true);

    // Fallback transcript from the browser recognizer, if it has one.
    let browserText = "";
    const Ctor = window.SpeechRecognition ?? window.webkitSpeechRecognition;
    const rec = Ctor ? new Ctor() : null;
    if (rec) {
      rec.lang = SPEECH_LOCALE[fallbackLang];
      rec.interimResults = false;
      rec.continuous = true;
      rec.onresult = (e) => {
        browserText = Array.from({ length: e.results.length }, (_, i) => e.results[i][0].transcript).join(" ");
      };
      rec.onerror = () => {};
      try {
        rec.start();
      } catch {}
    }

    const done = async (audio: Blob | null) => {
      rec?.stop();
      stopRef.current = null;
      setListening(false);
      setTranscribing(true);
      let r: VoiceResult | null = null;
      // A tap (or release before the mic opened) gives a header-only file Whisper rejects: use the browser text instead.
      if (audio && audio.size > MIN_AUDIO_BYTES && performance.now() - startedAt > MIN_SPEECH_MS) {
        const w = await transcribe(audio);
        if (w?.text.trim()) r = { query: w.text.trim(), lang: w.lang ?? fallbackLang };
      }
      // Server could not transcribe: use what the browser heard.
      if (!r && browserText.trim()) r = { query: browserText.trim(), lang: fallbackLang };
      setTranscribing(false);
      if (r) onFinal(r);
      else setError(t.notHeard);
    };

    navigator.mediaDevices
      ?.getUserMedia({ audio: true })
      .then((stream) => {
        const ctx = new AudioContext();
        const analyser = makeAnalyser(ctx);
        ctx.createMediaStreamSource(stream).connect(analyser);
        setMicAnalyser(analyser);
        const chunks: Blob[] = [];
        const recorder = new MediaRecorder(stream);
        recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
        recorder.onstop = () => {
          setMicAnalyser(null);
          stream.getTracks().forEach((tr) => tr.stop());
          void ctx.close();
          void done(new Blob(chunks, { type: recorder.mimeType }));
        };
        recorder.start();
        finish = () => recorder.state !== "inactive" && recorder.stop();
        if (stopped) finish(); // released before the mic opened
      })
      .catch(() => {
        // No mic access: the browser recognizer (if any) still works.
        finish = () => void done(null);
        if (!rec) {
          stopRef.current = null;
          setListening(false);
          setError(t.micDenied);
        } else if (stopped) finish();
      });
  }, [onFinal, fallbackLang]);

  const stop = useCallback(() => stopRef.current?.(), []);

  return { listening, transcribing, error, start, stop };
}
