import { describe, expect, it } from "vitest";
import { normalizeText, queryTokens, tokenize } from "@/utils/search/normalize";

describe("normalize", () => {
  it("normalizes diacritics, punctuation, case, spaces", () => {
    expect(normalizeText("  Kācamata  MINUS, baru!  ")).toBe("kacamata minus baru");
  });

  it("tokenizes and drops stopwords only when content remains", () => {
    expect(tokenize("Kacamata untuk anak-anak")).toEqual(["kacamata", "untuk", "anak", "anak"]);
    expect(queryTokens("cara memilih kacamata")).toEqual(["memilih", "kacamata"]);
    expect(queryTokens("dan untuk")).toEqual(["dan", "untuk"]);
  });
});
