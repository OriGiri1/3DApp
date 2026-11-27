"use client";

import { DICT } from "@/lib/i18n";
import { detectLang, type Lang } from "@/lib/lang";
import type { AskResponse } from "@/lib/schema";
import { say } from "@/services/tts/speech";
import { anatomy, useAnatomyStore } from "@/store/useAnatomyStore";

const set = useAnatomyStore.setState;

/**
 * Ask the anatomy assistant: POST /api/ask → apply the scene command → subtitle + voice.
 * A spoken question passes the language Whisper detected; the reply and voice follow it.
 */
export async function askAnatomy(question: string, spokenLang?: Lang): Promise<void> {
  const q = question.trim();
  const { busy, hoveredId, focusId, explodeFactor, applyCommand, uiLang } = anatomy();
  if (!q || busy) return;
  const t = DICT[uiLang];
  const fail = (latencyMs: number | null, msg: string) => set((s) => ({ api: { ...s.api, latencyMs, error: msg }, error: msg }));
  const askLang = spokenLang ?? detectLang(q);
  set({ busy: true, error: null, micLang: askLang }); // the fallback recognizer follows the last language used
  const t0 = performance.now();
  try {
    const res = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question: q,
        ...(spokenLang && { lang: askLang }),
        target_id: hoveredId ?? focusId,
        current_state: { is_exploded: explodeFactor > 0, explode_factor: explodeFactor },
      }),
    });
    const latencyMs = Math.round(performance.now() - t0);
    const data: unknown = await res.json().catch(() => null);
    if (!res.ok) {
      fail(latencyMs, typeof data === "object" && data && "error" in data ? String(data.error) : t.serverError(res.status));
      return;
    }
    const { command: cmd, lang, latency_ms, served_model } = data as AskResponse;
    set({ api: { matchedSourceId: cmd.matched_source_id, servedModel: served_model, latencyMs, serverMs: latency_ms, raw: cmd, error: null } });
    if (served_model.startsWith("knowledge-base")) set({ toast: t.aiFallback });
    applyCommand(cmd);
    const line = { text: cmd.speech_text, lang, targetId: cmd.target_id };
    set({ subtitle: cmd.speech_text, lastSpeech: line, query: "" });
    say(line);
  } catch (err) {
    fail(null, t.networkError(err instanceof Error ? err.message : String(err)));
  } finally {
    set({ busy: false });
  }
}
