/** SSML text content: only &, < and > need escaping. */
export const xmlEscape = (s: string): string => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Marks English medical terms inside (already escaped) Vietnamese text so a vi-VN voice reads them in English:
 * an ASCII-only phrase in parentheses ("(pericardium)"), or any known English term. Longest terms match first.
 */
export function codeSwitch(escaped: string, englishTerms: readonly string[]): string {
  const terms = [...new Set(englishTerms.filter((t) => t.length >= 4))].sort((a, b) => b.length - a.length).map(escapeRe);
  const re = new RegExp(`\\(([A-Za-z][A-Za-z' -]*[A-Za-z])\\)${terms.length ? `|\\b(${terms.join("|")})\\b` : ""}`, "gi");
  const tag = (s: string) => `<lang xml:lang="en-US">${s}</lang>`;
  return escaped.replace(re, (_m, paren: string | undefined, term: string | undefined) => (paren ? `(${tag(paren)})` : tag(term ?? "")));
}
