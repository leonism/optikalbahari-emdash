import { tokenize } from "./normalize";

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function uniqueTokens(tokens: string[]): string[] {
  return [...new Set(tokens.filter((t) => t.length >= 2))];
}

function markPattern(tokens: string[]): RegExp | null {
  const uniq = uniqueTokens(tokens);
  if (uniq.length === 0) return null;
  const escaped = uniq
    .sort((a, b) => b.length - a.length)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return new RegExp(`(${escaped.join("|")})`, "ig");
}

export function highlightText(text: string, tokens: string[]): string {
  const escaped = escapeHtml(text);
  const pattern = markPattern(tokens);
  if (!pattern) return escaped;

  const counts = new Map<string, number>();
  return escaped.replace(pattern, (match) => {
    const key = match.toLowerCase();
    const count = counts.get(key) ?? 0;
    if (count >= 2) return match;
    counts.set(key, count + 1);
    return `<mark>${match}</mark>`;
  });
}

export function buildTitleHtml(title: string, tokens: string[]): string {
  return highlightText(title, tokens);
}

export function buildSnippet(text: string, tokens: string[], maxLength = 240): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return "";

  const normalizedTokens = uniqueTokens(tokenize(tokens.join(" ")).concat(tokens.map((t) => t.toLowerCase())));
  let start = 0;
  if (normalizedTokens.length > 0) {
    const lower = clean.toLowerCase();
    let first = -1;
    for (const token of normalizedTokens) {
      const idx = lower.indexOf(token.toLowerCase());
      if (idx !== -1 && (first === -1 || idx < first)) first = idx;
    }
    if (first > 80) start = Math.max(0, first - 60);
  }

  let end = Math.min(clean.length, start + maxLength);
  let slice = clean.slice(start, end);
  if (start > 0) {
    const firstSpace = slice.indexOf(" ");
    if (firstSpace > 0 && firstSpace < 30) slice = slice.slice(firstSpace + 1);
    slice = `…${slice.trimStart()}`;
  }
  if (end < clean.length) {
    const lastSpace = slice.lastIndexOf(" ");
    if (lastSpace > 80) slice = slice.slice(0, lastSpace);
    slice = `${slice.trimEnd()}…`;
  }

  return highlightText(slice, tokens);
}
