import { z } from "zod";
import knowledgeRaw from "../../data/knowledge.json";
import topicsRaw from "../../data/topics.json";
import type { Lang } from "./lang";

export const ACTIONS = ["EXPLODE_AND_FOCUS", "HIGHLIGHT_ONLY", "SET_XRAY", "SHOW_BLOOD_FLOW", "RESET", "EXPLAIN_ONLY"] as const;

export const KnowledgeEntrySchema = z.object({
  id: z.string().regex(/^[a-z0-9_]+$/),
  name_vi: z.string(),
  summary: z.string(),
  function: z.string(),
  connections: z.array(z.string()),
  key_facts: z.array(z.string()),
  /** Extra retrieval phrases (English or Vietnamese), mainly for general topics that have no mesh. */
  keywords: z.array(z.string()).optional(),
  /** English version of the display text (the Vietnamese fields stay the source of truth for retrieval). */
  en: z.object({ name: z.string(), summary: z.string(), function: z.string(), key_facts: z.array(z.string()) }).optional(),
});

/** Validated once at import; every part id (and therefore every legal target) comes from data/knowledge.json. */
export const KNOWLEDGE = z
  .array(KnowledgeEntrySchema)
  .min(1)
  .superRefine((entries, ctx) => {
    const ids = new Set(entries.map((e) => e.id));
    if (ids.size !== entries.length) ctx.addIssue({ code: "custom", message: "duplicate knowledge id" });
    for (const e of entries)
      for (const c of e.connections) if (!ids.has(c)) ctx.addIssue({ code: "custom", message: `${e.id} → unknown connection ${c}` });
  })
  .parse(knowledgeRaw);

export const PART_IDS = KNOWLEDGE.map((e) => e.id) as [string, ...string[]];
const PartId = z.enum(PART_IDS);

/** General heart topics (chambers, wall layers, circulation…): retrievable sources, never scene targets. */
export const TOPICS = z
  .array(KnowledgeEntrySchema)
  .superRefine((entries, ctx) => {
    for (const e of entries) {
      if (PART_IDS.includes(e.id)) ctx.addIssue({ code: "custom", message: `topic id ${e.id} collides with a part` });
      for (const c of e.connections) if (!PART_IDS.includes(c)) ctx.addIssue({ code: "custom", message: `${e.id} → unknown part ${c}` });
    }
  })
  .parse(topicsRaw);
export const SOURCES = [...KNOWLEDGE, ...TOPICS];
const SourceId = z.enum(SOURCES.map((e) => e.id) as [string, ...string[]]);

export const AskRequestSchema = z.object({
  question: z.string().trim().min(1).max(500),
  /** Reply language when the client already knows it (e.g. detected from speech); otherwise inferred from the question. */
  lang: z.enum(["vi", "en"]).optional(),
  // Lenient on input: an unknown id is treated as "nothing aimed" by the route rather than rejected.
  target_id: z.string().max(64).nullable(),
  current_state: z.object({
    is_exploded: z.boolean(),
    explode_factor: z.number().min(0).max(1),
  }),
});

export const SceneCommandSchema = z.object({
  action: z.enum(ACTIONS).describe("Lệnh ngữ nghĩa cho cảnh 3D"),
  target_id: PartId.nullable().describe("ID bộ phận (snake_case) hoặc null"),
  explode_factor: z.number().min(0).max(1).describe("Mức tách rời 0.0–1.0"),
  xray_level: z.number().min(0).max(1).describe("Độ trong suốt của các bộ phận bị làm mờ: 0 = tắt X-ray, 1 = vô hình hoàn toàn"),
  speech_text: z.string().describe("Câu trả lời ngắn gọn bằng NGÔN NGỮ TRẢ LỜI, chỉ dựa trên ngữ cảnh"),
  matched_source_id: SourceId.nullable().describe("ID mục tri thức đã dùng để trả lời"),
});

export type AskRequest = z.infer<typeof AskRequestSchema>;
export type SceneCommand = z.infer<typeof SceneCommandSchema>;
export type KnowledgeEntry = z.infer<typeof KnowledgeEntrySchema>;

// Strict json_schema providers reject the "$schema" meta key, so drop it.
const sceneCommandJson: Record<string, unknown> = { ...z.toJSONSchema(SceneCommandSchema) };
delete sceneCommandJson.$schema;
export const sceneCommandJsonSchema = sceneCommandJson;

export type AskResponse = { command: SceneCommand; lang: Lang; latency_ms: number; served_model: string };
