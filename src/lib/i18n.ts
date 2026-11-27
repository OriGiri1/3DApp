import type { Lang } from "./lang";

type Row = [string[], string];
type Group = { title: string; rows: Row[] };

const vi = {
  lockedHint: ["Góc nhìn thứ nhất · WASD di chuyển · Nhấn", "Esc", "hoặc", "Chuột phải", "để thoát"],
  freeCursor: "Con trỏ tự do",
  freeCursorHint: "Kéo: xoay · Chuột phải: dời · Nhấp: chọn",
  lockButton: "Góc nhìn thứ nhất",
  close: "Đóng",
  listening: "Đang nghe…",
  holdToTalk: "Giữ để nói",
  transcribing: "Đang nhận dạng…",
  notHeard: "Không nghe rõ, hãy nói lại.",
  micDenied: "Không truy cập được micro.",
  serverError: (status: number): string => `Máy chủ trả về lỗi HTTP ${status}`,
  networkError: (msg: string): string => `Không kết nối được máy chủ: ${msg}`,
  listenPart: "Nghe mô tả",
  stopReading: "Dừng đọc",
  placeholder: 'Hỏi bằng tiếng Việt hoặc English — "Van hai lá nằm ở đâu?"',
  question: "Câu hỏi",
  send: "Gửi",
  panelTitle: "Khám phá giải phẫu",
  aimPrompt: "Chọn một bộ phận",
  aimHelp: "Rê chuột lên tim để xem tên, chức năng và các bộ phận liên quan; nhấp để chọn. Hoặc đặt câu hỏi ở thanh bên dưới.",
  fn: "Chức năng",
  keyFacts: "Điểm chính",
  connections: "Liên kết với",
  model: "Mô hình",
  voiceSection: "Giọng đọc",
  explode: "Tách lớp",
  peel: "Làm mờ lớp ngoài",
  reset: "Ghép lại",
  bloodFlow: "Dòng máu",
  zoom: "Thu phóng",
  shortcuts: "Phím tắt",
  language: "EN",
  languageLabel: "Switch to English",
  voiceFemale: "Nữ",
  voiceMale: "Nam",
  mute: "Tắt âm",
  unmute: "Bật âm",
  replay: "Nghe lại",
  stopSpeech: "Dừng",
  tier: { neural: "Neural", browser: "Trình duyệt", subtitle: "Phụ đề" },
  ttsFellBack: "Giọng neural không khả dụng — đang dùng giọng của trình duyệt.",
  ttsSilent: "Không phát được giọng đọc — chỉ hiển thị phụ đề.",
  aiFallback: "Mô hình AI đang lỗi — câu trả lời lấy trực tiếp từ cơ sở tri thức.",
  tech: "Thông số kỹ thuật",
  helpTitle: "Điều khiển & Phím tắt",
  help: [
    {
      title: "Góc nhìn",
      rows: [
        [["Kéo trái"], "Xoay quanh mô hình"],
        [["Kéo phải", "Shift + Kéo"], "Dời khung nhìn"],
        [["Cuộn", "+", "-"], "Thu phóng"],
        [["Nhấp"], "Chọn bộ phận (camera trượt tới bộ phận)"],
      ],
    },
    {
      title: "Góc nhìn thứ nhất",
      rows: [
        [["Nút ở giữa trên"], "Khóa chuột, nhìn bằng chuột"],
        [["W", "A", "S", "D"], "Đi tới / trái / lùi / phải"],
        [["Space", "Shift"], "Nhảy / chạy nhanh"],
        [["Esc", "Chuột phải"], "Trở lại con trỏ tự do"],
      ],
    },
    {
      title: "Giải phẫu",
      rows: [
        [["X"], "X-Ray: làm mờ các bộ phận khác (hoặc hỏi: \"xray 50%\")"],
        [["B"], "Dòng máu: xanh = nghèo oxy, đỏ = giàu oxy"],
        [["R"], "Ghép lại: đưa mô hình về ban đầu"],
      ],
    },
    {
      title: "Trợ lý AI & Giọng đọc",
      rows: [
        [["V"], "Giữ để nói (tự nhận tiếng Việt / English)"],
        [["Enter"], "Gõ / gửi câu hỏi"],
        [["M"], "Bật / tắt giọng đọc"],
        [["G"], "Đổi giọng Nữ / Nam"],
        [["P"], "Đọc bộ phận đang chọn / dừng đọc"],
        [["L"], "Đổi ngôn ngữ giao diện"],
        [["H"], "Mở / đóng trợ giúp"],
        [["Tab"], "Thông số kỹ thuật"],
      ],
    },
  ] as Group[],
};

export type Dict = typeof vi;

const en: Dict = {
  lockedHint: ["First-person · WASD to move · Press", "Esc", "or", "Right-click", "to exit"],
  freeCursor: "Free cursor",
  freeCursorHint: "Drag: orbit · Right-drag: pan · Click: select",
  lockButton: "First-person",
  close: "Close",
  listening: "Listening…",
  holdToTalk: "Hold to talk",
  transcribing: "Transcribing…",
  notHeard: "Didn't catch that, please try again.",
  micDenied: "Can't access the microphone.",
  serverError: (status: number) => `The server returned HTTP ${status}`,
  networkError: (msg: string) => `Can't reach the server: ${msg}`,
  listenPart: "Listen to description",
  stopReading: "Stop reading",
  placeholder: 'Ask in English or Vietnamese — "How does blood move through the heart?"',
  question: "Question",
  send: "Send",
  panelTitle: "Anatomy explorer",
  aimPrompt: "Select a part",
  aimHelp: "Hover the heart to see a part's name, function and connections; click to select it. Or ask a question in the bar below.",
  fn: "Function",
  keyFacts: "Key facts",
  connections: "Connected to",
  model: "Model",
  voiceSection: "Voice",
  explode: "Separate parts",
  peel: "Fade outer layers",
  reset: "Reassemble",
  bloodFlow: "Blood flow",
  zoom: "Zoom",
  shortcuts: "Shortcuts",
  language: "VI",
  languageLabel: "Chuyển sang Tiếng Việt",
  voiceFemale: "Female",
  voiceMale: "Male",
  mute: "Mute",
  unmute: "Unmute",
  replay: "Replay",
  stopSpeech: "Stop",
  tier: { neural: "Neural", browser: "Browser", subtitle: "Subtitles" },
  ttsFellBack: "Neural voice unavailable — using the browser's voice.",
  ttsSilent: "Voice playback failed — showing subtitles only.",
  aiFallback: "The AI model failed — this answer comes straight from the knowledge base.",
  tech: "Technical stats",
  helpTitle: "Controls & Shortcuts",
  help: [
    {
      title: "View",
      rows: [
        [["Left-drag"], "Orbit around the model"],
        [["Right-drag", "Shift + Drag"], "Pan the view"],
        [["Scroll", "+", "-"], "Zoom"],
        [["Click"], "Select a part (the camera glides to it)"],
      ],
    },
    {
      title: "First-person",
      rows: [
        [["Top-centre button"], "Lock the mouse, look around"],
        [["W", "A", "S", "D"], "Forward / left / back / right"],
        [["Space", "Shift"], "Jump / sprint"],
        [["Esc", "Right-click"], "Back to the free cursor"],
      ],
    },
    {
      title: "Anatomy",
      rows: [
        [["X"], "X-Ray: fade the other parts (or ask: \"xray 50%\")"],
        [["B"], "Blood flow: blue = oxygen-poor, red = oxygen-rich"],
        [["R"], "Reassemble: return the model to its start state"],
      ],
    },
    {
      title: "AI assistant & Voice",
      rows: [
        [["V"], "Hold to talk (Vietnamese or English, detected automatically)"],
        [["Enter"], "Type / send a question"],
        [["M"], "Mute / unmute the voice"],
        [["G"], "Switch female / male voice"],
        [["P"], "Read the selected part / stop"],
        [["L"], "Switch interface language"],
        [["H"], "Open / close help"],
        [["Tab"], "Technical stats"],
      ],
    },
  ],
};

export const DICT: Record<Lang, Dict> = { vi, en };

type Localized = { name: string; summary: string; function: string; key_facts: string[] };
type Entry = { name_vi: string; summary: string; function: string; key_facts: string[]; en?: Localized };

/** An entry's display text in the interface language; Vietnamese when no English version exists. */
export const localize = (e: Entry, lang: Lang): Localized =>
  lang === "en" && e.en ? e.en : { name: e.name_vi, summary: e.summary, function: e.function, key_facts: e.key_facts };
