import { langFromWhisper, type Lang } from "@/lib/lang";

const WHISPER = "https://api.groq.com/openai/v1/audio/transcriptions";
const MAX_AUDIO_BYTES = 5 * 1024 * 1024; // a held-to-talk question is a few hundred KB
// Biases Whisper toward the domain vocabulary in both languages (Whisper prompts are limited to ~224 tokens).
const WHISPER_PROMPT =
  "Giải phẫu tim: tâm thất trái, tâm thất phải, tâm nhĩ, van hai lá, van ba lá, van động mạch chủ, động mạch vành, bó His, nút xoang nhĩ. " +
  "Heart anatomy: left ventricle, mitral valve, tricuspid valve, aorta, coronary artery, bundle of His, Purkinje fibres.";

/** Speech → text with the language detected by Whisper itself (no VI/EN toggle needed). */
async function whisper(audio: Blob): Promise<{ text: string; lang: Lang | null }> {
  const key = process.env.GROQ_API_KEY?.trim();
  if (!key) throw new Error("GROQ_API_KEY not configured");
  const form = new FormData();
  // Whisper decodes by file extension: Chrome records WebM/Opus, Safari MP4.
  form.append("file", audio, audio.type.includes("mp4") ? "speech.mp4" : audio.type.includes("ogg") ? "speech.ogg" : audio.type.includes("mpeg") ? "speech.mp3" : "speech.webm");
  form.append("model", "whisper-large-v3-turbo");
  form.append("response_format", "verbose_json");
  form.append("temperature", "0");
  form.append("prompt", WHISPER_PROMPT);
  const res = await fetch(WHISPER, { method: "POST", headers: { Authorization: `Bearer ${key}` }, body: form, signal: AbortSignal.timeout(20_000) });
  const data = (await res.json().catch(() => null)) as { text?: string; language?: string; error?: { message?: string } } | null;
  if (!res.ok) throw new Error(`whisper HTTP ${res.status}: ${data?.error?.message?.slice(0, 200) ?? ""}`);
  return { text: (data?.text ?? "").trim(), lang: langFromWhisper(data?.language) };
}

/** POST multipart {audio} → { text, lang } exactly as Whisper heard it. */
export async function POST(req: Request): Promise<Response> {
  const form = await req.formData().catch(() => null);
  const audio = form?.get("audio");
  if (!(audio instanceof Blob) || audio.size === 0 || audio.size > MAX_AUDIO_BYTES)
    return Response.json({ error: "Thiếu hoặc sai tệp âm thanh." }, { status: 400 });
  try {
    return Response.json(await whisper(audio));
  } catch (err) {
    console.error("[api/transcribe]", err instanceof Error ? err.message : err, `(type=${audio.type || "?"} bytes=${audio.size})`);
    return Response.json({ error: "Không nhận dạng được giọng nói." }, { status: 502 });
  }
}
