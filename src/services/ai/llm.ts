import { ZodError } from "zod";
import { KNOWLEDGE, sceneCommandJsonSchema } from "@/lib/schema";

const TIMEOUT_MS = 45_000; // free routes occasionally hang; fail with a clear 503 instead of spinning forever

/** An OpenAI-compatible chat endpoint. Groq wins when its key is set (fast, one fixed model); OpenRouter otherwise. */
export type Provider = {
  name: string;
  envKey: string;
  endpoint: string;
  key: string;
  model: string;
  /** Tried once when the main model is rate-limited (Groq limits each model separately). */
  backupModel?: string;
  headers: Record<string, string>;
  /** Provider-specific request fields. */
  extra: Record<string, unknown>;
};

const clean = (v: string | undefined) => v?.trim().replace(/^["']|["']$/g, "") || undefined;

export function provider(): Provider | null {
  const groq = clean(process.env.GROQ_API_KEY);
  if (groq)
    return {
      name: "Groq",
      envKey: "GROQ_API_KEY",
      endpoint: "https://api.groq.com/openai/v1/chat/completions",
      key: groq,
      model: clean(process.env.GROQ_MODEL) ?? "openai/gpt-oss-120b",
      backupModel: "openai/gpt-oss-20b",
      headers: {},
      // Free tier = 8K tokens/minute per model, counting the reserved output too: keep the reservation small and the
      // reasoning short (the answer is one small JSON object).
      extra: { max_completion_tokens: 1200, reasoning_effort: "low" },
    };
  const openrouter = clean(process.env.OPENROUTER_API_KEY);
  if (openrouter)
    return {
      name: "OpenRouter",
      envKey: "OPENROUTER_API_KEY",
      endpoint: "https://openrouter.ai/api/v1/chat/completions",
      key: openrouter,
      model: clean(process.env.OPENROUTER_MODEL) ?? "openrouter/free",
      headers: { "HTTP-Referer": "http://localhost:3000", "X-Title": "3D Heart Explorer" },
      extra: {},
    };
  return null;
}
const PART_INDEX = KNOWLEDGE.map((e) => `${e.id} = ${e.name_vi}`).join("\n");

export const SYSTEM = `Bạn là trợ lý giải phẫu cho ứng dụng khám phá mô hình tim 3D. Bạn KHÔNG tính toạ độ hay vector; bạn chỉ trả về lệnh ngữ nghĩa JSON.

QUY TẮC TRI THỨC (bắt buộc):
- speech_text chỉ được dùng thông tin có trong mục NGỮ CẢNH. Tuyệt đối không bịa số liệu, tên gọi hay sự kiện.
- Nếu NGỮ CẢNH không có thông tin để trả lời, nói rõ "Tôi chưa có thông tin về nội dung này trong cơ sở tri thức." (tiếng Anh: "I don't have information about that in my knowledge base yet.") và đặt matched_source_id = null.
- speech_text: viết bằng NGÔN NGỮ TRẢ LỜI được ghi trong tin nhắn (vi = tiếng Việt, en = tiếng Anh; ngữ cảnh là tiếng Việt thì dịch chính xác sang tiếng Anh), ngắn gọn (1–3 câu, tối đa khoảng 60 từ), phù hợp để đọc thành tiếng.
- matched_source_id: id của mục NGỮ CẢNH đã dùng.

QUY TẮC LỆNH:
- Hỏi về chức năng/cấu tạo/vị trí của một bộ phận → EXPLODE_AND_FOCUS, explode_factor 0.6 (hoặc theo yêu cầu), xray_level = 0.85.
- Yêu cầu chỉ ra/làm nổi bật một bộ phận mà không cần tách → HIGHLIGHT_ONLY, giữ explode_factor hiện tại.
- Yêu cầu X-ray / làm trong suốt / làm mờ / làm vô hình (ví dụ "xray 50%", "make it invisible", "nhìn xuyên qua") → SET_XRAY. xray_level = mức trong suốt 0–1 ("50%" → 0.5, "một chút" → 0.4, "vô hình"/"invisible" → 1, "tắt x-ray" → 0, không nói mức → 0.85). Nếu nêu một bộ phận thì target_id là bộ phận đó (bộ phận đó giữ nguyên, phần còn lại mờ đi), nếu không thì target_id = null (làm mờ lớp vỏ ngoài). Giữ explode_factor hiện tại.
- Hỏi máu chảy thế nào, đường đi/hướng/vòng tuần hoàn của máu, hoặc yêu cầu xem dòng máu → SHOW_BLOOD_FLOW, target_id = null, xray_level = 0.7, giữ explode_factor hiện tại.
- Yêu cầu ghép lại, khôi phục, trở về ban đầu → RESET, target_id = null, explode_factor = 0, xray_level = 0.
- Câu hỏi chung không gắn với bộ phận cụ thể → EXPLAIN_ONLY, giữ explode_factor hiện tại.
- "tách rộng hơn"/"thu nhỏ khoảng cách" → điều chỉnh explode_factor so với trạng thái hiện tại (trong khoảng 0–1).
- target_id phải là một id trong DANH SÁCH BỘ PHẬN hoặc null. Nếu câu hỏi nói "bộ phận này" thì dùng ID ĐANG NHẮM.

ĐỊNH DẠNG ĐẦU RA: chỉ trả về MỘT đối tượng JSON hợp lệ theo JSON Schema dưới đây, không markdown, không giải thích thêm.
${JSON.stringify(sceneCommandJsonSchema)}

DANH SÁCH BỘ PHẬN:
${PART_INDEX}`;

export class UpstreamError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

type ChatResponse = {
  model?: string;
  choices?: { message?: { content?: string | null } }[];
  error?: { code?: number | string; message?: string };
};
export type Message = { role: "system" | "user"; content: string };

export async function chat(p: Provider, messages: Message[], strictSchema: boolean): Promise<{ text: string; model: string }> {
  const res = await fetch(p.endpoint, {
    method: "POST",
    headers: { Authorization: `Bearer ${p.key}`, "Content-Type": "application/json", ...p.headers },
    body: JSON.stringify({
      model: p.model,
      messages,
      temperature: 0.2,
      ...p.extra,
      ...(strictSchema && {
        response_format: { type: "json_schema", json_schema: { name: "heart_command", strict: true, schema: sceneCommandJsonSchema } },
      }),
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const data = (await res.json().catch(() => null)) as ChatResponse | null;
  // OpenRouter can report provider failures inside an HTTP 200 body; Groq puts a text code there ("rate_limit_exceeded"),
  // so only a numeric code may override the HTTP status.
  const code = data?.error?.code;
  if (!res.ok || data?.error) throw new UpstreamError(typeof code === "number" ? code : res.status, (data?.error?.message ?? "").slice(0, 300));
  const text = data?.choices?.[0]?.message?.content;
  if (typeof text !== "string" || !text.trim()) throw new SyntaxError("empty model output");
  return { text, model: data?.model ?? p.model };
}

export function describe(err: unknown, { name, envKey }: Pick<Provider, "name" | "envKey">): { status: number; error: string } {
  if (err instanceof UpstreamError) {
    if (err.status === 401 || err.status === 403)
      return { status: 401, error: `${envKey} không hợp lệ hoặc đã bị thu hồi. Hãy kiểm tra lại khóa trong .env.local rồi khởi động lại npm run dev.` };
    if (err.status === 429)
      return { status: 429, error: `Đã chạm giới hạn lượt gọi miễn phí của ${name}. Vui lòng đợi khoảng một phút rồi hỏi lại.` };
    if (err.status === 402)
      return { status: 502, error: `Tài khoản ${name} không đủ tín dụng cho yêu cầu này. Hãy kiểm tra số dư hoặc dùng mô hình miễn phí.` };
    if (err.status === 408 || err.status >= 500)
      return { status: 503, error: `Mô hình trên ${name} đang quá tải hoặc tạm thời gián đoạn. Vui lòng thử lại sau ít phút.` };
    return { status: 502, error: `${name} từ chối yêu cầu (HTTP ${err.status}). Vui lòng thử lại.` };
  }
  if (err instanceof DOMException && err.name === "TimeoutError")
    return { status: 503, error: `${name} phản hồi quá chậm (quá 45 giây). Vui lòng thử lại.` };
  if (err instanceof SyntaxError || err instanceof ZodError)
    return { status: 502, error: "Mô hình AI trả về phản hồi sai định dạng JSON. Vui lòng hỏi lại." };
  return { status: 502, error: `Không kết nối được tới ${name}. Hãy kiểm tra kết nối mạng của máy chủ.` };
}
