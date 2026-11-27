import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import { NextResponse } from "next/server";
import { z } from "zod";
import knowledge from "../../../../data/knowledge.json";
import topics from "../../../../data/topics.json";
import { codeSwitch, xmlEscape } from "@/lib/ssml";

// No `export const runtime = "nodejs"`: cacheComponents forbids the runtime segment config, and Node.js is already the default.
const VOICES = ["vi-VN-HoaiMyNeural", "vi-VN-NamMinhNeural", "en-US-AriaNeural", "en-US-GuyNeural"] as const;
type Voice = (typeof VOICES)[number];
/** Same-language partner tried on the last attempt: Edge sometimes refuses one vi voice for minutes while the other works. */
const PARTNER: Record<Voice, Voice> = {
  "vi-VN-HoaiMyNeural": "vi-VN-NamMinhNeural",
  "vi-VN-NamMinhNeural": "vi-VN-HoaiMyNeural",
  "en-US-AriaNeural": "en-US-GuyNeural",
  "en-US-GuyNeural": "en-US-AriaNeural",
};
const MAX_CHARS = 1200;
// Connects take 0.3–5.3 s; a refused synthesis closes with 0 bytes ~2.5 s after the request.
// So: cap each phase per attempt, and give three attempts room to fit in the overall budget.
const TIMEOUT_MS = 20_000;
const CONNECT_MS = 6_000;
const SYNTH_MS = 4_000;

const Body = z.object({
  text: z.string().trim().min(1).transform((t) => t.slice(0, MAX_CHARS)),
  voice: z.enum(VOICES).default("vi-VN-HoaiMyNeural"),
});

/** English names of every part/topic: inside Vietnamese text these are read with an English accent (SSML <lang>). */
const EN_TERMS = ([...knowledge, ...topics] as { en?: { name: string } }[]).flatMap((e) => (e.en ? [e.en.name] : []));

const AZURE_TIMEOUT_MS = 8_000; // Azure answers in ~1 s; give up early enough to leave Edge its full budget

/**
 * Primary: Azure Speech REST (keyed, official; same HoaiMy/NamMinh/Aria/Guy voices; free F0 tier = 0.5M chars/month).
 * Returns null when no key is configured.
 */
class AzureError extends Error {}

async function synthesizeAzure(text: string, voice: Voice): Promise<Buffer> {
  const key = process.env.AZURE_SPEECH_KEY?.trim();
  const region = process.env.AZURE_SPEECH_REGION?.trim();
  if (!key || !region) throw new AzureError("not-configured");
  const lang = voice.slice(0, 5); // "vi-VN" | "en-US"
  const body = lang === "vi-VN" ? codeSwitch(xmlEscape(text), EN_TERMS) : xmlEscape(text);
  const res = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
    method: "POST",
    headers: {
      "Ocp-Apim-Subscription-Key": key,
      "Content-Type": "application/ssml+xml",
      "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3",
      "User-Agent": "heart-explorer",
    },
    body: `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${lang}"><voice name="${voice}">${body}</voice></speak>`,
    signal: AbortSignal.timeout(AZURE_TIMEOUT_MS),
  });
  // 401 = bad key, 429 = free-tier quota/rate limit; either way the Edge backup takes over.
  if (!res.ok) throw new AzureError(res.status === 401 || res.status === 403 ? `invalid-key HTTP ${res.status}` : `HTTP ${res.status}`);
  const audio = Buffer.from(await res.arrayBuffer());
  if (audio.length === 0) throw new AzureError("empty-audio");
  return audio;
}

/** Backup: the unofficial Edge read-aloud endpoint (no key, but intermittently refuses Vietnamese). */
async function synthesize(text: string, voice: string, signal: AbortSignal): Promise<Buffer> {
  const tts = new MsEdgeTTS({ connectionTimeoutMs: CONNECT_MS, synthesisTimeoutMs: SYNTH_MS });
  signal.addEventListener("abort", () => tts.close(), { once: true });
  try {
    await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioStream } = tts.toStream(xmlEscape(text));
    const chunks: Buffer[] = [];
    for await (const c of audioStream) {
      if (signal.aborted) throw new Error("timeout");
      chunks.push(c as Buffer);
    }
    return Buffer.concat(chunks);
  } finally {
    tts.close();
  }
}

/** Edge intermittently accepts a request then closes with 0 audio bytes (mostly vi-VN-HoaiMyNeural); a fresh connection usually succeeds. */
async function withRetry(run: (attempt: number) => Promise<Buffer>, signal: AbortSignal, attempts = 3): Promise<Buffer> {
  for (let i = 1; ; i++) {
    try {
      const audio = await run(i);
      if (audio.length === 0) throw new Error("empty audio");
      return audio;
    } catch (err) {
      if (i >= attempts || signal.aborted) throw err;
    }
  }
}

/** X-TTS-Provider makes the serving provider visible in the network panel. */
const mp3 = (audio: Buffer, by: "azure" | "edge", azure?: string) =>
  new NextResponse(new Uint8Array(audio), {
    status: 200,
    headers: { "Content-Type": "audio/mpeg", "Cache-Control": "no-store", "X-TTS-Provider": by, ...(azure && { "X-TTS-Azure": azure }) },
  });

export async function POST(req: Request): Promise<Response> {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Nội dung cần đọc không hợp lệ hoặc trống." }, { status: 400 });
  const { text, voice } = parsed.data;
  // Why Azure did not serve this request, sent back as X-TTS-Azure so a fallback is never silent.
  let azure: string;
  try {
    return mp3(await synthesizeAzure(text, voice), "azure");
  } catch (err) {
    azure = err instanceof AzureError ? err.message : err instanceof Error ? err.name : "error";
    if (azure !== "not-configured") console.error("[api/tts] azure failed, trying edge:", azure);
  }
  const signal = AbortSignal.timeout(TIMEOUT_MS);
  try {
    const audio = await Promise.race([
      withRetry((i) => synthesize(text, i === 3 ? PARTNER[voice] : voice, signal), signal),
      new Promise<never>((_, reject) => signal.addEventListener("abort", () => reject(new Error("timeout")), { once: true })),
    ]);
    return mp3(audio, "edge", azure);
  } catch (err) {
    console.error("[api/tts]", err);
    // The client falls back to the browser voice on any non-200.
    return signal.aborted
      ? NextResponse.json({ error: "Dịch vụ giọng đọc phản hồi quá lâu.", azure }, { status: 504, headers: { "X-TTS-Azure": azure } })
      : NextResponse.json({ error: "Không kết nối được dịch vụ giọng đọc.", azure }, { status: 502, headers: { "X-TTS-Azure": azure } });
  }
}
