import { WEIGHTS_KEYWORD_ONLY, WEIGHTS_WITH_SEMANTIC } from "./constants";

export function clamp01(value: number): number {
  if (Number.isNaN(value) || !Number.isFinite(value)) return 0;
  if (value < 0) return 0;
  if (value > 1) return 1;
  return value;
}

export function normalizeBm25(bm25: number): number {
  // FTS5 bm25() returns negative values; more negative is a better match.
  const positive = -bm25;
  if (!Number.isFinite(positive) || positive <= 0) return 0;
  return clamp01(positive / (positive + 8));
}

export function mergeScores(input: {
  keyword: number;
  semantic: number;
  term: number;
  semanticAvailable: boolean;
}): number {
  const keyword = clamp01(input.keyword);
  const semantic = clamp01(input.semantic);
  const term = clamp01(input.term);
  const score = input.semanticAvailable
    ? WEIGHTS_WITH_SEMANTIC.keyword * keyword +
      WEIGHTS_WITH_SEMANTIC.semantic * semantic +
      WEIGHTS_WITH_SEMANTIC.term * term
    : WEIGHTS_KEYWORD_ONLY.keyword * keyword + WEIGHTS_KEYWORD_ONLY.term * term;
  return score <= 0 ? 0 : clamp01(score);
}
