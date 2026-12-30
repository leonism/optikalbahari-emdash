import { describe, expect, it } from "vitest";
import { cosineSimilarity, decodeVector, encodeVector, embedTexts } from "@/utils/search/embed";

describe("embed", () => {
  it("round-trips float32 vectors", () => {
    const vec = new Float32Array([0.1, -2, 3.5, 0]);
    const decoded = decodeVector(encodeVector(vec));
    expect(Array.from(decoded)).toHaveLength(4);
    expect(decoded[0]).toBeCloseTo(0.1, 5);
    expect(decoded[1]).toBeCloseTo(-2, 5);
    expect(decoded[2]).toBeCloseTo(3.5, 5);
  });

  it("computes cosine similarity", () => {
    expect(cosineSimilarity(new Float32Array([1, 0]), new Float32Array([1, 0]))).toBeCloseTo(1, 5);
    expect(cosineSimilarity(new Float32Array([1, 0]), new Float32Array([0, 1]))).toBeCloseTo(0, 5);
    expect(cosineSimilarity(new Float32Array([1, 0]), new Float32Array([-1, 0]))).toBeCloseTo(-1, 5);
  });

  it("returns empty when AI missing or invalid", async () => {
    await expect(embedTexts(null, ["hello"])).resolves.toEqual([]);
    const badAi = { run: async () => ({ data: [[1, 2, 3]] }) } as any;
    await expect(embedTexts(badAi, ["hello"])).resolves.toEqual([]);
  });
});
