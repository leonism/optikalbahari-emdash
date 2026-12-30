import { describe, expect, it } from "vitest";
import { isFuzzyMatch, paddedTrigrams } from "@/utils/search/fuzzy";

describe("fuzzy", () => {
  it("builds padded trigrams and skips short tokens", () => {
    expect(paddedTrigrams("kacamata")).toContain("^ka");
    expect(paddedTrigrams("kacamata")).toContain("ata");
    expect(paddedTrigrams("kacamata")).toContain("ta$");
    expect(paddedTrigrams("a")).toEqual([]);
  });

  it("matches partial prefix and typos but rejects unrelated tokens", () => {
    expect(isFuzzyMatch("kacam", "kacamata")).toBe(true);
    expect(isFuzzyMatch("kacmata", "kacamata")).toBe(true);
    expect(isFuzzyMatch("kacamataa", "kacamata")).toBe(true);
    expect(isFuzzyMatch("lensa", "kacamata")).toBe(false);
    expect(isFuzzyMatch("ab", "abcde")).toBe(false);
  });
});
