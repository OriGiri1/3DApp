import type { KnowledgeEntry } from "./schema";

/** Diacritic fold so "van hai la" and "van hai lá" match the same entry. */
const fold = (s: string): string =>
  s.normalize("NFD").replace(/\p{M}/gu, "").replace(/[đĐ]/g, "d").toLowerCase();
const exact = (s: string): string => s.normalize("NFC").toLowerCase();
const tokenize = (s: string): string[] => s.split(/[^\p{L}\p{N}_]+/u).filter(Boolean);

const STOPWORDS = new Set(
  [
    "là", "gì", "của", "và", "có", "này", "đó", "cho", "tôi", "bộ", "phận", "các", "những", "một",
    "với", "được", "trong", "ra", "nào", "thế", "sao", "bao", "nhiêu", "hãy", "giúp", "về", "không",
  ].map(fold),
);

function ngrams(tokens: string[], n: number): string[] {
  const out: string[] = [];
  for (let i = 0; i + n <= tokens.length; i++) out.push(tokens.slice(i, i + n).join(" "));
  return out;
}

export function scoreEntry(entry: KnowledgeEntry, question: string): number {
  const q = fold(question);
  const qTokens = tokenize(q);
  const name = fold(entry.name_vi).replace(/^cac\s+/, ""); // "Các tĩnh mạch phổi" → "tinh mach phoi"
  const nameTokens = new Set(tokenize(name));
  const body = fold([entry.summary, entry.function, ...entry.key_facts].join(" "));
  // Full Vietnamese name is the strongest signal; an exact diacritic match breaks folded ties.
  let score = q.includes(name) ? 10 : 0;
  if (exact(question).includes(exact(entry.name_vi))) score += 2;
  if (q.includes(entry.id) || q.includes(entry.id.replace(/_/g, " "))) score += 10;
  for (const bg of ngrams(qTokens, 2)) {
    if (name.includes(bg)) score += 3;
    else if (body.includes(bg)) score += 0.5;
  }
  for (const kw of entry.keywords ?? []) if (q.includes(fold(kw))) score += 4;
  for (const t of qTokens) if (!STOPWORDS.has(t) && t.length >= 2 && nameTokens.has(t)) score += 1;
  return score;
}

/**
 * Exact target_id match first, then Vietnamese keyword scoring (top k),
 * then up to `expand` parts connected to the lead entry so flow/relationship questions stay grounded.
 */
export function retrieve(entries: KnowledgeEntry[], question: string, targetId: string | null, k = 3, expand = 3): KnowledgeEntry[] {
  const byId = new Map(entries.map((e) => [e.id, e]));
  const target = targetId ? byId.get(targetId) : undefined;
  const scored = entries
    .filter((e) => e !== target)
    .map((e) => ({ e, s: scoreEntry(e, question) }))
    .filter((x) => x.s >= 1)
    .sort((a, b) => b.s - a.s);
  // A part explicitly named in the question outranks the crosshair target.
  const named = scored.length && scored[0].s >= 10 ? [scored[0].e] : [];
  const primary = [...new Set([...named, ...(target ? [target] : []), ...scored.map((x) => x.e)])].slice(0, k);
  const lead = primary[0];
  const neighbours = lead
    ? lead.connections.map((id) => byId.get(id)).filter((e): e is KnowledgeEntry => !!e && !primary.includes(e)).slice(0, expand)
    : [];
  return [...primary, ...neighbours];
}
