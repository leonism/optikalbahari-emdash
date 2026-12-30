import { describe, expect, it } from "vitest";
import { mergeScores, normalizeBm25 } from "@/utils/search/score";

describe("score", () => {
  it("normalizes bm25 monotonically and clamps", () => {
    const strong = normalizeBm25(-10);
    const weak = normalizeBm25(-1);
    const veryWeak = normalizeBm25(0);
    expect(strong).toBeGreaterThan(weak);
    expect(weak).toBeGreaterThan(veryWeak);
    expect(strong).toBeLessThanOrEqual(1);
    expect(veryWeak).toBeGreaterThanOrEqual(0);
  });

  it("weights title hits above body and renormalizes when semantic unavailable", () => {
    const title = mergeScores({ keyword: 0.8, semantic: 0, term: 0, semanticAvailable: true });
    const body = mergeScores({ keyword: 0.4, semantic: 0, term: 0, semanticAvailable: true });
    expect(title).toBeGreaterThan(body);

    const noSemantic = mergeScores({ keyword: 0.8, semantic: 0.9, term: 0.2, semanticAvailable: false });
    const withSemantic = mergeScores({ keyword: 0.8, semantic: 0.9, term: 0.2, semanticAvailable: true });
    expect(noSemantic).toBeGreaterThan(0);
    expect(noSemantic).not.toBe(withSemantic);
  });
});
