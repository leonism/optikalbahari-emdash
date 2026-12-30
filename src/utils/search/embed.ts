import { SEARCH_EMBEDDING_DIMENSIONS, SEARCH_EMBEDDING_MODEL } from "./constants";
import type { AiEmbeddingBinding } from "./types";

export function encodeVector(vector: Float32Array): Uint8Array {
  return new Uint8Array(vector.buffer.slice(vector.byteOffset, vector.byteOffset + vector.byteLength));
}

export function decodeVector(blob: ArrayBuffer | Uint8Array | ArrayLike<number>): Float32Array {
  if (blob instanceof Uint8Array) {
    return new Float32Array(blob.buffer.slice(blob.byteOffset, blob.byteOffset + blob.byteLength));
  }
  if (blob instanceof ArrayBuffer) {
    return new Float32Array(blob.slice(0));
  }
  return Float32Array.from(blob as ArrayLike<number>);
}

export function cosineSimilarity(a: Float32Array, b: Float32Array): number {
  const len = Math.min(a.length, b.length);
  if (len === 0) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < len; i++) {
    const av = a[i]!;
    const bv = b[i]!;
    dot += av * bv;
    normA += av * av;
    normB += bv * bv;
  }
  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

function normalizeEmbeddingResult(result: unknown): number[][] {
  if (Array.isArray(result)) {
    if (result.length === 0) return [];
    if (Array.isArray(result[0])) return result as number[][];
    return [];
  }
  if (result && typeof result === "object" && "data" in result) {
    const data = (result as { data?: unknown }).data;
    if (Array.isArray(data)) return data as number[][];
  }
  return [];
}

export async function embedTexts(
  ai: AiEmbeddingBinding | null | undefined,
  texts: string[],
): Promise<Float32Array[]> {
  if (!ai || texts.length === 0) return [];
  const result = await ai.run(SEARCH_EMBEDDING_MODEL, { text: texts });
  const vectors = normalizeEmbeddingResult(result);
  if (vectors.length !== texts.length) return [];
  const out: Float32Array[] = [];
  for (const vec of vectors) {
    if (!Array.isArray(vec) || vec.length !== SEARCH_EMBEDDING_DIMENSIONS) return [];
    out.push(Float32Array.from(vec));
  }
  return out;
}
