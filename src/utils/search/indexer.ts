async function sha256Hex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
import { SEARCH_EMBEDDING_DIMENSIONS, SEARCH_EMBEDDING_MODEL, FUZZY_FIELDS } from "./constants";
import { embedTexts, encodeVector } from "./embed";
import { tokenize } from "./normalize";
import { paddedTrigrams } from "./fuzzy";
import { extractText } from "@/utils/reading-time";
import { resolvePostImage } from "@/utils/content/posts";
import type { AiEmbeddingBinding, ReindexResult } from "./types";
import {
  deleteSearchDocument,
  getDocumentIdSet,
  listStaleEmbeddingDocs,
  loadPublicPosts,
  loadPublicTerms,
  loadSearchDocHashes,
  replaceDocumentFuzzy,
  replaceDocumentTerms,
  upsertEmbedding,
  upsertSearchDocument,
  type PublicPostRow,
  type PublicTermRow,
  type SearchDb,
} from "./repository";

function effectivePublishedAt(post: PublicPostRow): string | null {
  return post.published_at_override ?? post.published_at ?? null;
}

function parsePortableText(content: unknown): unknown {
  if (typeof content !== "string") return content;
  const trimmed = content.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
    try {
      return JSON.parse(trimmed);
    } catch {
      return content;
    }
  }
  return content;
}

function normalizeBody(content: unknown): string {
  const parsed = parsePortableText(content);
  if (typeof parsed === "string") return parsed.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  if (Array.isArray(parsed)) return extractText(parsed as any).replace(/\s+/g, " ").trim();
  if (parsed && typeof parsed === "object") {
    try {
      const maybe = extractText(parsed as any);
      if (maybe) return maybe.replace(/\s+/g, " ").trim();
    } catch {
      /* ignore */
    }
  }
  return "";
}

function normalizeExcerpt(excerpt: string | null): string {
  if (!excerpt) return "";
  return excerpt.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function termRowsForPost(terms: PublicTermRow[], entryId: string): PublicTermRow[] {
  return terms
    .filter((t) => t.entry_id === entryId)
    .sort((a, b) => a.taxonomy.localeCompare(b.taxonomy) || a.term_slug.localeCompare(b.term_slug));
}

async function hashPayload(payload: unknown): Promise<string> {
  return sha256Hex(JSON.stringify(payload));
}

function uniqueTokensByField(title: string, excerpt: string, body: string) {
  return {
    title: [...new Set(tokenize(title))],
    excerpt: [...new Set(tokenize(excerpt))],
    body: [...new Set(tokenize(body))],
  };
}

function fuzzyRowsForDocument(title: string, excerpt: string, body: string): Array<{ trigram: string; token: string; fields: number }> {
  const byField = uniqueTokensByField(title, excerpt, body);
  const map = new Map<string, { trigram: string; token: string; fields: number }>();
  (Object.keys(byField) as Array<keyof typeof byField>).forEach((field) => {
    const bit = FUZZY_FIELDS[field];
    for (const token of byField[field]) {
      for (const trigram of paddedTrigrams(token)) {
        const key = `${trigram}\u0000${token}`;
        const existing = map.get(key);
        if (existing) existing.fields |= bit;
        else map.set(key, { trigram, token, fields: bit });
      }
    }
  });
  return [...map.values()];
}

export async function reindexSearch(options: {
  db: SearchDb;
  ai?: AiEmbeddingBinding | null;
  now?: Date;
  locale?: string;
  embedLimit?: number;
}): Promise<ReindexResult> {
  const now = options.now ?? new Date();
  const nowIso = now.toISOString();
  const locale = options.locale ?? "en";
  const embedLimit = options.embedLimit ?? 10;

  const [posts, terms, existingHashes] = await Promise.all([
    loadPublicPosts(options.db, nowIso, locale),
    loadPublicTerms(options.db, nowIso, locale),
    loadSearchDocHashes(options.db),
  ]);
  const hashByDoc = new Map(existingHashes.map((r) => [r.document_id, r.content_hash]));

  let indexed = 0;
  let deleted = 0;
  let embedded = 0;
  let failed = 0;

  const seen = new Set<string>();

  for (const post of posts) {
    const documentId = `posts:${post.id}`;
    seen.add(documentId);
    const postTerms = termRowsForPost(terms, post.id);
    const title = (post.title ?? "").trim();
    const excerpt = normalizeExcerpt(post.excerpt);
    const body = normalizeBody(post.content);
    const publishedAt = effectivePublishedAt(post);
    const url = `/${post.slug}/`;
    const image = resolvePostImage({ ...post, featured_image: post.featured_image });
    const payload = {
      documentId,
      collection: "posts",
      entryId: post.id,
      slug: post.slug,
      url,
      title,
      excerpt,
      body,
      image: image || null,
      publishedAt,
      updatedAt: post.updated_at ?? null,
      locale,
      terms: postTerms.map((t) => ({ taxonomy: t.taxonomy, id: t.term_id, name: t.term_name, slug: t.term_slug })),
    };
    const contentHash = await hashPayload(payload);

    if (hashByDoc.get(documentId) === contentHash) continue;

    await upsertSearchDocument(options.db, {
      document_id: documentId,
      collection: "posts",
      entry_id: post.id,
      slug: post.slug,
      url,
      title,
      excerpt,
      body,
      image: image || null,
      published_at: publishedAt,
      updated_at: post.updated_at ?? null,
      locale,
      content_hash: contentHash,
      indexed_at: nowIso,
    });
    await replaceDocumentTerms(options.db, documentId, postTerms);
    await replaceDocumentFuzzy(options.db, documentId, fuzzyRowsForDocument(title, excerpt, body));
    indexed++;
  }

  const existingIds = await getDocumentIdSet(options.db);
  for (const documentId of existingIds) {
    if (!seen.has(documentId)) {
      await deleteSearchDocument(options.db, documentId);
      deleted++;
    }
  }

  const stale = await listStaleEmbeddingDocs(options.db, embedLimit);
  if (stale.length > 0 && options.ai) {
    try {
      const vectors = await embedTexts(
        options.ai,
        stale.map((d) => `${d.title}\n${d.excerpt}\n${d.body.slice(0, 2000)}`.trim()),
      );
      if (vectors.length === stale.length) {
        for (let i = 0; i < stale.length; i++) {
          const doc = stale[i]!;
          const vector = vectors[i]!;
          if (vector.length !== SEARCH_EMBEDDING_DIMENSIONS) {
            failed++;
            continue;
          }
          await upsertEmbedding(options.db, {
            document_id: doc.document_id,
            model: SEARCH_EMBEDDING_MODEL,
            dimensions: SEARCH_EMBEDDING_DIMENSIONS,
            vector: encodeVector(vector),
            content_hash: doc.content_hash,
            created_at: nowIso,
          });
          embedded++;
        }
      } else if (stale.length > 0) {
        failed += stale.length;
      }
    } catch (err) {
      console.warn("[search] embedding failed; keyword index remains usable", err);
      failed += stale.length;
    }
  } else if (stale.length > 0 && !options.ai) {
    // No AI binding: keyword-only mode, leave stale/missing embeddings for later.
  }

  return { indexed, deleted, embedded, failed, total: seen.size };
}
