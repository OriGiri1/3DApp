export type Lang = "vi" | "en";

const EN_WORDS = /\b(what|how|why|where|which|who|does|is|are|of|and|the|to|heart|blood|show|explain|tell|many|make|can|you|this|it|through|invisible|transparent)\b/gi;
// Common unaccented Vietnamese words; "the"/"to" are ambiguous, so unaccented text is decided by majority.
const VI_WORDS = /\b(nao|la|gi|cua|khong|nhu|cho|toi|bao|nhieu|hoat|dong|tim|mau|van|tam|that|nhi|lam|hay|sao|di|ve)\b/gi;

/** Vietnamese diacritics (or đ) → vi; otherwise English-only words must outnumber Vietnamese ones; ties default to vi. */
export function detectLang(text: string): Lang {
  if (/[̀-ͯ]|đ/i.test(text.normalize("NFD"))) return "vi";
  const en = text.match(EN_WORDS)?.length ?? 0;
  const vi = text.match(VI_WORDS)?.length ?? 0;
  return en > vi ? "en" : "vi";
}

/** Language of a generated answer: English answers often quote the Vietnamese term in parentheses, so ignore those. */
export const detectAnswerLang = (text: string): Lang => detectLang(text.replace(/\([^)]*\)/g, ""));

export const SPEECH_LOCALE: Record<Lang, string> = { vi: "vi-VN", en: "en-US" };

/** Exact locale (vi-VN / en-US) first, then any voice of that language; never another language's voice. */
export function pickVoice(voices: readonly Pick<SpeechSynthesisVoice, "lang">[], lang: Lang) {
  const norm = (l: string) => l.toLowerCase().replace("_", "-");
  return voices.find((v) => norm(v.lang) === norm(SPEECH_LOCALE[lang])) ?? voices.find((v) => norm(v.lang).startsWith(`${lang}-`) || norm(v.lang) === lang);
}

/** Whisper's verbose_json reports the language by name ("vietnamese", "english"). Anything else: unknown. */
export function langFromWhisper(language: string | undefined): Lang | null {
  const l = language?.toLowerCase() ?? "";
  return l.startsWith("vi") ? "vi" : l.startsWith("en") ? "en" : null;
}
