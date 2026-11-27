# TTS & API Diagnostic Report — 2026-11-26

## 1. Vietnamese neural TTS (`vi-VN-HoaiMyNeural`, `vi-VN-NamMinhNeural`) — FAILING (upstream)

**Root cause.** Microsoft's Edge read-aloud service (reached via `msedge-tts` 2.1.1, the latest on npm) intermittently
accepts a Vietnamese request (`turn.start`, `response`) and then closes the socket ~2.5 s later with **0 audio bytes**.
Not caused by this app: auth (`Sec-MS-GEC` v2) succeeds, all four voice IDs exist in `getVoices()` (318 voices),
and MP3 48k / MP3 96k / WebM Opus all fail the same way. During testing it ranged from 6/9 attempts failing to 100%.

**Exact errors / status**

| Request | Before fix | After fix |
|---|---|---|
| HoaiMy ×3 | 504 `application/json` 62 B, 12.0–12.2 s | 502 `application/json` 67 B, 10.2–13.2 s |
| NamMinh | 200 `audio/mpeg` 20 448 B, 11.5 s (barely in budget) | 502, 10.2 s (service fully refusing vi at the time) |
| en-US Aria / Guy | **400** — route's zod enum rejected English voices | **200 `audio/mpeg` 28 080 B / 27 648 B, ~1.1 s** |
| unknown voice | 400 | 400 |

Server log strings: `Stream closed before the synthesis completed (no turn.end received)`,
`Edge TTS synthesis timed out after 4000 milliseconds without activity`, occasionally
`Edge TTS connection timed out after 6000 milliseconds` (seen once for English too; it recovered within a minute).

A secondary bug made it worse: websocket connects take 0.3–5.3 s, so three retries overran the old single 12 s
budget and returned 504 even when a retry might have succeeded.

**Affected files:** `src/app/api/tts/route.ts`, `src/services/tts/speech.ts`.

**Implemented**

- `route.ts`: per-attempt caps (connect 6 s, synthesis 4 s) inside a 20 s budget; an empty buffer counts as a failure and is retried; the 3rd attempt uses the same-language partner voice (HoaiMy ↔ NamMinh, Aria ↔ Guy); English voices accepted.
- `speech.ts`: explicit three-tier chain per utterance:
  1. **Neural** — `/api/tts` for both `vi-VN` and `en-US` (English uses the selected voice's same-gender counterpart). Response must be `200`, `audio/*`, non-empty. It plays through the spatial `PositionalAudio`, or through `<audio>` if the `AudioContext` is not running; an autoplay rejection drops to tier 2.
  2. **Browser** — `speechSynthesis`, only with a voice matching the reply locale (`pickVoice`: exact `vi-VN`/`en-US`, then same language, **never another language's voice**). It waits for `voiceschanged`, and a 4 s start watchdog catches Chrome's stuck queue.
  3. **Subtitle** — silent; the subtitle stays on screen and a toast explains. The UI never hangs.
- A per-language 60 s circuit breaker skips tier 1 after a neural failure, so later replies don't each wait ~10 s.
- The dock shows the active tier (`Neural` / `Trình duyệt` / `Phụ đề`); a toast fires when the voice drops a tier.

**Finding on this machine:** the test browser has **no `vi-VN` speechSynthesis voice** (only en-US David/Mark/Zira).
The old code then read Vietnamese with an English voice, which is unintelligible. Now it correctly lands on tier 3.
Installing the Windows "Vietnamese" speech pack (Settings → Time & language → Speech) adds *Microsoft An* and enables tier 2.

**Not fixable in-app:** Vietnamese neural depends on an unofficial, unauthenticated Microsoft endpoint. For reliable
Vietnamese neural voice, add a keyed provider as tier 1 (Azure Speech has the same HoaiMy/NamMinh voices; Google Cloud TTS has `vi-VN-Neural2`/`Wavenet`).

## 2. AI API (`/api/ask` → OpenRouter `openrouter/free`)

| Query | Result |
|---|---|
| "What does the left ventricle do?" | 200, 8.2 s, `EXPLODE_AND_FOCUS` `left_ventricle` 0.6 / xray 0.85 |
| "Máu chảy qua tim như thế nào?" | **502, 45.3 s — "malformed JSON"** (free router picked a model that broke the schema) |
| "xray the aorta 50%" | 200, 34.2 s, `SET_XRAY` `aorta` 0.5 — but **speech in Vietnamese while `lang=en`** (1.7B model ignored the instruction) |
| "Ghép lại mô hình" | 200, 21.8 s, `RESET` |
| empty question | 400 (validation) |

**Root causes:** `openrouter/free` routes each call to an arbitrary free model (seen: ernie-5.5-flash, lfm-3-1.7b,
nemotron-3.5-lightning). Small models sometimes return invalid JSON or answer in the wrong language; latency is 2–45 s.

**Implemented** (`src/app/api/ask/route.ts`, `src/services/ai/client.ts`)

- **Knowledge-base fallback:** on model-side failure (bad JSON, timeout, 5xx, 429), answer from the top retrieved entry with a deterministic command (`SHOW_BLOOD_FLOW` for circulation, `EXPLODE_AND_FOCUS` for a part, otherwise `EXPLAIN_ONLY`), `served_model = "knowledge-base (AI fallback)"`, plus a toast. A 401 (bad key) and "nothing retrieved" still return a clear error. Verified with a forced invalid model: blood flow → `SHOW_BLOOD_FLOW` in 1.2 s; "What does the mitral valve do?" → `EXPLODE_AND_FOCUS mitral_valve` in 0.35 s; gibberish → 502 with message.
- **Speech language = language of the answer text** (`detectLang(speech_text)`), so the TTS voice always matches what is actually written.

**Recommendation:** pin `OPENROUTER_MODEL` in `.env.local` to one reliable model with strict `json_schema` support to cut latency and format errors.

## 3. End-to-end run (Playwright, 1440×900, Chromium)

1. Click heart → `target_id = heart_wall`, card "Thành tim", camera glides to the part.
2. VI "Bộ phận này có chức năng gì?" → 37 s (free model) → `EXPLODE_AND_FOCUS heart_wall`, explode slider 60 %, ‖Δ‖ 1.200 → neural 502 → no vi browser voice → **subtitle tier + toast**. No voice: an upstream outage plus no local vi voice.
3. `L` → UI English.
4. EN "How does the aortic valve work?" → 7.1 s → focus `aortic_valve`, **neural tier, visualizer source `tts`, peak 0.90** (real `AnalyserNode` spectrum).
5. `R` → ‖Δ‖ 0.330 → 0.166 → 0.013 → 0.000, focus cleared, X-Ray off.

Console: 0 page errors; the only console error is the expected `/api/tts` 502 that triggers the fallback.

## 4. Resolution (2026-11-26, later)

- **TTS:** Azure Speech (keyed, free F0 tier) is now the primary provider in `src/app/api/tts/route.ts`, with the Edge endpoint kept as backup. Measured: all four voices 200 `audio/mpeg` in 0.16–0.33 s (`X-TTS-Provider: azure`); in the browser a Vietnamese answer spoke in about 1.6 s on the Neural tier.
- **LLM:** Groq (`openai/gpt-oss-120b`, backup `openai/gpt-oss-20b`) replaces `openrouter/free`; answers take about 1 s. The free tier allows 8K tokens/min per model at about 4K tokens per question, so a fast burst drops to the knowledge-base fallback, which is now correct for reset requests too.
- **Bug fixed:** Groq sends `error.code` as text, which hid 429s from the backup-model retry.
