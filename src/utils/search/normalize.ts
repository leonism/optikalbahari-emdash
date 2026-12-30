const STOPWORDS = new Set([
  // Indonesian
  "dan", "yang", "di", "ke", "dari", "untuk", "dengan", "pada", "atau", "itu",
  "ini", "adalah", "karena", "dalam", "juga", "saat", "agar", "bagi", "kami",
  "anda", "kamu", "mereka", "dia", "jadi", "lebih", "bisa", "akan", "tidak",
  "tak", "ya", "ada", "apa", "bagaimana", "cara", "the", "a", "an", "of", "to",
  "for", "and", "or", "in", "on", "is", "are", "how", "what",
]);

export function normalizeText(input: string): string {
  return input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function tokenize(input: string): string[] {
  const normalized = normalizeText(input);
  if (!normalized) return [];
  return normalized.split(/\s+/).filter(Boolean);
}

export function queryTokens(input: string): string[] {
  const tokens = tokenize(input);
  if (tokens.length === 0) return [];
  const filtered = tokens.filter((t) => !STOPWORDS.has(t));
  return filtered.length > 0 ? filtered : tokens;
}

export function stripHtml(input: string): string {
  return input.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}
