import { coerceIds, extractJson, isResetRequest, knowledgeFallback, RESET_SPEECH } from "@/lib/llmJson";
import { detectAnswerLang, detectLang } from "@/lib/lang";
import { retrieve } from "@/lib/rag";
import { AskRequestSchema, KNOWLEDGE, SceneCommandSchema, SOURCES, type AskResponse, type SceneCommand } from "@/lib/schema";
import { chat, describe, provider, SYSTEM, UpstreamError, type Message, type Provider } from "@/services/ai/llm";

const IDS: ReadonlySet<string> = new Set(KNOWLEDGE.map((e) => e.id));
const SOURCE_IDS: ReadonlySet<string> = new Set(SOURCES.map((e) => e.id));
const json = (body: unknown, status = 200) => Response.json(body, { status });
/** served_model value when the reply came from the knowledge base because the LLM failed. */
const KB_FALLBACK_MODEL = "knowledge-base (AI fallback)";

export async function POST(req: Request): Promise<Response> {
  const t0 = performance.now();
  const parsed = AskRequestSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return json({ error: "Yêu cầu không hợp lệ", issues: parsed.error.issues }, 400);
  const llm = provider();
  if (!llm) return json({ error: "Chưa cấu hình GROQ_API_KEY hoặc OPENROUTER_API_KEY. Hãy thêm khóa vào .env.local rồi khởi động lại npm run dev." }, 500);

  const { question, current_state } = parsed.data;
  const targetId = parsed.data.target_id && IDS.has(parsed.data.target_id) ? parsed.data.target_id : null;
  const context = retrieve(SOURCES, question, targetId);
  const lang = parsed.data.lang ?? detectLang(question);

  const messages: Message[] = [
    { role: "system", content: SYSTEM },
    {
      role: "user",
      content: `NGỮ CẢNH (nguồn tri thức duy nhất được phép dùng):
${JSON.stringify(context, (k, v) => (k === "keywords" || k === "en" ? undefined : v))}

ID ĐANG NHẮM (tâm ngắm): ${targetId ?? "null"}
TRẠNG THÁI: is_exploded=${current_state.is_exploded}, explode_factor=${current_state.explode_factor}
NGÔN NGỮ TRẢ LỜI: ${lang}
CÂU HỎI: ${question}`,
    },
  ];

  let command: SceneCommand;
  let servedModel: string;
  try {
    let out: { text: string; model: string };
    const ask = async (p: Provider) => {
      try {
        return await chat(p, messages, true);
      } catch (err) {
        // Some free providers reject strict json_schema; the system prompt already enforces the shape.
        if (!(err instanceof UpstreamError && (err.status === 400 || err.status === 422))) throw err;
        return chat(p, messages, false);
      }
    };
    try {
      out = await ask(llm);
    } catch (err) {
      if (!(err instanceof UpstreamError && err.status === 429 && llm.backupModel)) throw err;
      out = await ask({ ...llm, model: llm.backupModel });
    }
    servedModel = out.model;
    command = SceneCommandSchema.parse(coerceIds(extractJson(out.text), IDS, SOURCE_IDS, context.find((e) => IDS.has(e.id))?.id ?? null));
  } catch (err) {
    const { status, error } = describe(err, llm);
    // Log status/message only; upstream errors never echo the key.
    console.error("[api/ask]", err instanceof UpstreamError ? `${llm.name} ${err.status}: ${err.message}` : err);
    // Model-side failure (bad JSON, timeout, overload, rate limit): answer straight from the retrieved entry so the
    // scene still reacts. A bad key (401) stays an error — that is configuration the user has to fix.
    const lead = context[0];
    if (status === 401) return json({ error }, status);
    if (isResetRequest(question))
      command = { action: "RESET", target_id: null, explode_factor: 0, xray_level: 0, speech_text: RESET_SPEECH[lang], matched_source_id: null };
    else if (lead) command = knowledgeFallback(lead, IDS.has(lead.id), current_state.explode_factor, lang);
    else return json({ error }, status);
    servedModel = KB_FALLBACK_MODEL;
  }

  // Deterministic guards: the model may only cite retrieved sources and must name a part for focus actions.
  const contextIds = new Set(context.map((e) => e.id));
  if (command.matched_source_id && !contextIds.has(command.matched_source_id)) command.matched_source_id = null;
  if ((command.action === "EXPLODE_AND_FOCUS" || command.action === "HIGHLIGHT_ONLY") && !command.target_id) command.action = "EXPLAIN_ONLY";
  if (command.action === "RESET") Object.assign(command, { target_id: null, explode_factor: 0, xray_level: 0 });
  // Free models often answer a circulation question as plain text; the animation is the point, so force it.
  if (command.matched_source_id === "blood_circulation" && command.action === "EXPLAIN_ONLY")
    Object.assign(command, { action: "SHOW_BLOOD_FLOW", xray_level: 0.7 });
  if (command.action === "SHOW_BLOOD_FLOW") command.target_id = null;
  // A plain explanation of a specific part should still show that part (small models often skip the focus action).
  if (command.action === "EXPLAIN_ONLY" && command.matched_source_id && IDS.has(command.matched_source_id))
    Object.assign(command, { action: "EXPLODE_AND_FOCUS", target_id: command.matched_source_id, explode_factor: Math.max(current_state.explode_factor, 0.6), xray_level: 0.85 });

  // Speak in the language the answer is actually written in: small free models sometimes ignore the requested one.
  // The knowledge-base fallback is already in `lang`.
  const spokenLang = servedModel === KB_FALLBACK_MODEL ? lang : detectAnswerLang(command.speech_text);
  const body: AskResponse = { command, lang: spokenLang, latency_ms: Math.round(performance.now() - t0), served_model: servedModel };
  return json(body);
}
