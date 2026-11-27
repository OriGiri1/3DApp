import type { Lang } from "./lang";
import type { KnowledgeEntry, SceneCommand } from "./schema";

/** Free-tier models wrap JSON in <think> blocks and ``` fences; keep only the outermost {...} object. */
export function extractJson(text: string): unknown {
  const cleaned = text
    .replace(/<think>[\s\S]*?(<\/think>|$)/gi, "")
    .replace(/```(?:json)?/gi, "");
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start < 0 || end <= start) throw new SyntaxError("no JSON object in model output");
  return JSON.parse(cleaned.slice(start, end + 1));
}

/** Replace ids the model invented with a safe value instead of failing Zod validation. */
export function coerceIds(raw: unknown, partIds: ReadonlySet<string>, sourceIds: ReadonlySet<string>, fallbackTarget: string | null): unknown {
  if (typeof raw !== "object" || raw === null) return raw;
  const o: Record<string, unknown> = { ...raw };
  const ok = (v: unknown, ids: ReadonlySet<string>) => v === null || (typeof v === "string" && ids.has(v));
  if (!ok(o.target_id, partIds)) o.target_id = fallbackTarget;
  if (!ok(o.matched_source_id, sourceIds)) o.matched_source_id = null;
  return o;
}

export const RESET_SPEECH: Record<Lang, string> = {
  vi: "Đã ghép mô hình tim về trạng thái ban đầu.",
  en: "The heart model has been put back together.",
};

/** When the LLM fails: a deterministic scene command built from the top retrieved entry, spoken in the question's language. */
export function knowledgeFallback(lead: KnowledgeEntry, isPart: boolean, explodeFactor: number, lang: Lang): SceneCommand {
  const blood = lead.id === "blood_circulation";
  return {
    action: blood ? "SHOW_BLOOD_FLOW" : isPart ? "EXPLODE_AND_FOCUS" : "EXPLAIN_ONLY",
    target_id: isPart ? lead.id : null,
    explode_factor: isPart ? 0.6 : explodeFactor,
    xray_level: isPart ? 0.85 : blood ? 0.7 : 0,
    speech_text: lang === "en" && lead.en ? `${lead.en.name}. ${lead.en.summary}` : `${lead.name_vi}. ${lead.summary}`,
    matched_source_id: lead.id,
  };
}

/** "Put it back together" in either language; retrieval can't map this to a knowledge entry, so the fallback checks it first. */
export const isResetRequest = (q: string): boolean =>
  /\b(reset|reassemble|put (it )?back( together)?|restore)\b|ghép lại|khôi phục|trở về ban đầu|về ban đầu/i.test(q.normalize("NFC"));
