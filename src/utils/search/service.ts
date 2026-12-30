import {
  DEFAULT_PAGE_SIZE,
  FUZZY_FIELDS,
  KEYWORD_CANDIDATE_LIMIT,
  MAX_PAGE_SIZE,
  MAX_QUERY_LENGTH,
  MAX_QUERY_TOKENS,
  SEMANTIC_MIN_COSINE,
  SEMANTIC_TOP_K,
} from "./constants";
import { cosineSimilarity, decodeVector, embedTexts } from "./embed";
import { isFuzzyMatch, fuzzySimilarity, paddedTrigrams } from "./fuzzy";
import { normalizeText, queryTokens, tokenize } from "./normalize";
import { clamp01, mergeScores, normalizeBm25 } from "./score";
import { buildSnippet, buildTitleHtml } from "./snippets";
import { createKyselySearchDb, type SearchDb } from "./repository";
import type { SearchDeps, SearchFacetItem, SearchParams, SearchResponse, SearchResult, SearchSort, SearchTerm } from "./types";

type DocRow = {
  id: number;
  document_id: string;
  slug: string;
  url: string;
  title: string;
  excerpt: string;
  body: string;
  image: string | null;
  published_at: string | null;
};
type TermRow = { document_id: string; taxonomy: "category" | "tag"; term_name: string; term_slug: string };
type FtsRow = { rowid: number; bm25: number };
type FuzzyRow = { trigram: string; token: string; document_id: string; fields: number };
type EmbeddingRow = { document_id: string; vector: ArrayBuffer | Uint8Array | number[]; content_hash: string; doc_hash: string };

function asSearchDb(db: unknown): SearchDb {
  if (db && typeof (db as any).all === "function" && typeof (db as any).run === "function") return db as SearchDb;
  return createKyselySearchDb(db);
}

function parseList(value: unknown): string[] {
  if (Array.isArray(value)) return value.flatMap((v) => String(v).split(",")).map((s) => s.trim()).filter(Boolean);
  if (typeof value === "string") return value.split(",").map((s) => s.trim()).filter(Boolean);
  return [];
}

function clampInt(value: unknown, fallback: number, min: number, max: number): number {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, Math.floor(n)));
}

function normalizeSort(value: unknown): SearchSort {
  return value === "newest" || value === "oldest" ? value : "relevance";
}

function emptyResponse(query: string, pageSize: number): SearchResponse {
  return { query, page: 1, pageSize, total: 0, tookMs: 0, semantic: false, semanticOnly: false, results: [], facets: { categories: [], tags: [] } };
}

function makeFtsQuery(tokens: string[]): string | null {
  const safe = tokens
    .map((t) => normalizeText(t))
    .filter((t) => /^[a-z0-9]+$/.test(t))
    .slice(0, MAX_QUERY_TOKENS);
  if (safe.length === 0) return null;
  return safe.map((t) => `"${t.replace(/"/g, '""')}"*`).join(" OR ");
}

function fieldWeight(bitmask: number): number {
  let w = 0;
  if (bitmask & FUZZY_FIELDS.title) w = Math.max(w, 1);
  if (bitmask & FUZZY_FIELDS.excerpt) w = Math.max(w, 0.65);
  if (bitmask & FUZZY_FIELDS.body) w = Math.max(w, 0.45);
  return w;
}

function termScoreForDoc(queryTokenList: string[], terms: SearchTerm[]): number {
  if (queryTokenList.length === 0 || terms.length === 0) return 0;
  const hay = terms.map((t) => `${normalizeText(t.name)} ${normalizeText(t.slug)}`.trim());
  let matched = 0;
  for (const qt of queryTokenList) {
    if (hay.some((h) => h.split(/\s+/).includes(qt) || h.includes(qt))) matched++;
  }
  return clamp01(matched / queryTokenList.length);
}

function hasAllQueryTokensInTitle(queryTokenList: string[], title: string): boolean {
  const titleTokens = new Set(tokenize(title));
  return queryTokenList.length > 0 && queryTokenList.every((t) => titleTokens.has(t) || normalizeText(title).includes(t));
}

function sortResults<T extends SearchResult>(results: T[], sort: SearchSort): T[] {
  return [...results].sort((a, b) => {
    if (sort === "newest") return String(b.publishedAt ?? "").localeCompare(String(a.publishedAt ?? "")) || a.id.localeCompare(b.id);
    if (sort === "oldest") return String(a.publishedAt ?? "").localeCompare(String(b.publishedAt ?? "")) || a.id.localeCompare(b.id);
    if (b.score !== a.score) return b.score - a.score;
    return String(b.publishedAt ?? "").localeCompare(String(a.publishedAt ?? "")) || a.id.localeCompare(b.id);
  });
}

function buildFacets(
  candidates: Array<{ categories: SearchTerm[]; tags: SearchTerm[] }>,
  selectedCategories: string[],
  selectedTags: string[],
): { categories: SearchFacetItem[]; tags: SearchFacetItem[] } {
  // candidates passed here should already respect the opposite facet selection for each facet.
  const catCounts = new Map<string, SearchFacetItem>();
  const tagCounts = new Map<string, SearchFacetItem>();
  for (const c of candidates) {
    for (const term of c.categories) {
      const item = catCounts.get(term.slug) ?? { ...term, count: 0 };
      item.count++;
      catCounts.set(term.slug, item);
    }
    for (const term of c.tags) {
      const item = tagCounts.get(term.slug) ?? { ...term, count: 0 };
      item.count++;
      tagCounts.set(term.slug, item);
    }
  }
  for (const slug of selectedCategories) if (!catCounts.has(slug)) catCounts.set(slug, { name: slug, slug, count: 0 });
  for (const slug of selectedTags) if (!tagCounts.has(slug)) tagCounts.set(slug, { name: slug, slug, count: 0 });

  const sortFn = (a: SearchFacetItem, b: SearchFacetItem) => b.count - a.count || a.name.localeCompare(b.name);
  return {
    categories: [...catCounts.values()].sort(sortFn).slice(0, 20),
    tags: [...tagCounts.values()].sort(sortFn).slice(0, 20),
  };
}

function matchesFacet(docSlugs: string[], selected: string[]): boolean {
  if (selected.length === 0) return true;
  return selected.some((s) => docSlugs.includes(s));
}

export async function searchPosts(params: SearchParams, deps: SearchDeps): Promise<SearchResponse> {
  const started = Date.now();
  const rawQuery = String(params.q ?? "").trim();
  const pageSize = clampInt(params.pageSize, DEFAULT_PAGE_SIZE, 1, MAX_PAGE_SIZE);
  if (!rawQuery) return { ...emptyResponse("", pageSize), tookMs: Date.now() - started };
  if (rawQuery.length > MAX_QUERY_LENGTH) {
    throw new Error(`Query too long (max ${MAX_QUERY_LENGTH} characters)`);
  }
  const qTokens = queryTokens(rawQuery).slice(0, MAX_QUERY_TOKENS);
  const sort = normalizeSort(params.sort);
  const requestedPage = clampInt(params.page, 1, 1, 10_000);
  const selectedCategories = parseList(params.category).map((s) => normalizeText(s)).filter(Boolean);
  const selectedTags = parseList(params.tag).map((s) => normalizeText(s)).filter(Boolean);

  const db = asSearchDb(deps.db);
  const docs = await db.all<DocRow>(
    `SELECT id, document_id, slug, url, title, excerpt, body, image, published_at
     FROM search_documents
     ORDER BY published_at DESC`,
  );
  if (docs.length === 0) return { ...emptyResponse(rawQuery, pageSize), tookMs: Date.now() - started };

  const termRows = await db.all<TermRow>(
    `SELECT document_id, taxonomy, term_name, term_slug FROM search_document_terms`,
  );
  const termsByDoc = new Map<string, { categories: SearchTerm[]; tags: SearchTerm[] }>();
  for (const row of termRows) {
    const entry = termsByDoc.get(row.document_id) ?? { categories: [], tags: [] };
    const item = { name: row.term_name, slug: row.term_slug };
    if (row.taxonomy === "category") entry.categories.push(item);
    else entry.tags.push(item);
    termsByDoc.set(row.document_id, entry);
  }

  const keywordByDoc = new Map<string, number>();
  const ftsQuery = makeFtsQuery(qTokens);
  if (ftsQuery) {
    const ftsRows = await db.all<FtsRow>(
      `SELECT rowid, bm25(search_fts, 10.0, 3.0, 1.0) as bm25
       FROM search_fts
       WHERE search_fts MATCH ?
       ORDER BY bm25
       LIMIT ?`,
      [ftsQuery, KEYWORD_CANDIDATE_LIMIT],
    );
    const byRowId = new Map(docs.map((d) => [d.id, d]));
    for (const row of ftsRows) {
      const doc = byRowId.get(Number(row.rowid));
      if (!doc) continue;
      let score = normalizeBm25(Number(row.bm25));
      const titleNorm = normalizeText(doc.title);
      const queryNorm = normalizeText(rawQuery);
      if (titleNorm === queryNorm) score += 0.5;
      else if (hasAllQueryTokensInTitle(qTokens, doc.title)) score += 0.3;
      keywordByDoc.set(doc.document_id, clamp01(score));
    }
  }

  // Fuzzy candidates
  const fuzzyByDoc = new Map<string, number>();
  const trigrams = [...new Set(qTokens.flatMap((t) => paddedTrigrams(t)))].slice(0, 200);
  if (trigrams.length > 0) {
    const placeholders = trigrams.map(() => "?").join(",");
    const fuzzyRows = await db.all<FuzzyRow>(
      `SELECT trigram, token, document_id, fields FROM search_fuzzy WHERE trigram IN (${placeholders})`,
      trigrams,
    );
    const grouped = new Map<string, FuzzyRow[]>();
    for (const row of fuzzyRows) {
      const key = `${row.document_id}\u0000${row.token}`;
      const arr = grouped.get(key) ?? [];
      arr.push(row);
      grouped.set(key, arr);
    }
    const bestByDocToken = new Map<string, number>();
    for (const [key, rows] of grouped.entries()) {
      const [documentId, candidateToken] = key.split("\u0000");
      let best = 0;
      for (const qt of qTokens) {
        if (!isFuzzyMatch(qt, candidateToken!)) continue;
        const sim = fuzzySimilarity(qt, candidateToken!);
        const bits = rows.reduce((m, r) => m | Number(r.fields), 0);
        best = Math.max(best, sim * fieldWeight(bits));
      }
      if (best > 0) {
        const prev = bestByDocToken.get(`${documentId}\u0000${candidateToken}`) ?? 0;
        if (best > prev) bestByDocToken.set(`${documentId}\u0000${candidateToken}`, best);
      }
    }
    for (const [key, score] of bestByDocToken.entries()) {
      const documentId = key.split("\u0000")[0]!;
      fuzzyByDoc.set(documentId, Math.max(fuzzyByDoc.get(documentId) ?? 0, score));
    }
  }
  for (const [docId, fuzzyScore] of fuzzyByDoc.entries()) {
    const current = keywordByDoc.get(docId) ?? 0;
    keywordByDoc.set(docId, clamp01(current + 0.6 * fuzzyScore));
  }

  // Semantic
  let semanticAvailable = false;
  const semanticByDoc = new Map<string, number>();
  let canUseSemantic = !!deps.ai;
  if (canUseSemantic && deps.rateLimiter) {
    try {
      const limited = await deps.rateLimiter.limit({ key: deps.clientKey ?? "anonymous" });
      canUseSemantic = !!limited?.success;
    } catch {
      canUseSemantic = false;
    }
  }
  if (canUseSemantic && deps.ai) {
    try {
      const [queryVector] = await embedTexts(deps.ai, [normalizeText(rawQuery)]);
      if (queryVector) {
        const embRows = await db.all<EmbeddingRow>(
          `SELECT e.document_id, e.vector, e.content_hash, d.content_hash as doc_hash
           FROM search_embeddings e
           JOIN search_documents d ON d.document_id = e.document_id`,
        );
        const scored: Array<{ document_id: string; score: number }> = [];
        for (const row of embRows) {
          if (row.content_hash !== row.doc_hash) continue;
          const vec = decodeVector(row.vector);
          const sim = cosineSimilarity(queryVector, vec);
          if (sim >= SEMANTIC_MIN_COSINE) scored.push({ document_id: row.document_id, score: sim });
        }
        scored.sort((a, b) => b.score - a.score);
        for (const row of scored.slice(0, SEMANTIC_TOP_K)) {
          semanticByDoc.set(row.document_id, clamp01(row.score));
        }
        semanticAvailable = true;
      }
    } catch {
      semanticAvailable = false;
    }
  }

  const merged: Array<SearchResult & { _catSlugs: string[]; _tagSlugs: string[]; _keyword: number }> = [];
  for (const doc of docs) {
    const termInfo = termsByDoc.get(doc.document_id) ?? { categories: [], tags: [] };
    const keyword = keywordByDoc.get(doc.document_id) ?? 0;
    const semantic = semanticByDoc.get(doc.document_id) ?? 0;
    const termScore = clamp01(
      0.5 * termScoreForDoc(qTokens, termInfo.categories) + 0.5 * termScoreForDoc(qTokens, termInfo.tags),
    );
    const score = mergeScores({ keyword, semantic, term: termScore, semanticAvailable });
    if (score <= 0) continue;
    const match: SearchResult["match"] = keyword > 0 && semantic > 0 ? "hybrid" : semantic > 0 ? "semantic" : "keyword";
    merged.push({
      id: doc.document_id,
      slug: doc.slug,
      url: doc.url,
      title: doc.title,
      titleHtml: buildTitleHtml(doc.title, qTokens),
      excerpt: doc.excerpt ?? "",
      snippetHtml: buildSnippet(doc.excerpt || doc.body || doc.title, qTokens),
      image: doc.image,
      publishedAt: doc.published_at,
      categories: termInfo.categories,
      tags: termInfo.tags,
      score,
      match,
      _catSlugs: termInfo.categories.map((c) => normalizeText(c.slug)),
      _tagSlugs: termInfo.tags.map((t) => normalizeText(t.slug)),
      _keyword: keyword,
    });
  }

  // Facets from query matches, excluding own facet
  const catFacetSource = merged.filter((r) => matchesFacet(r._tagSlugs, selectedTags));
  const tagFacetSource = merged.filter((r) => matchesFacet(r._catSlugs, selectedCategories));
  const facets = {
    categories: buildFacets(catFacetSource.map((r) => ({ categories: r.categories, tags: [] })), selectedCategories, []).categories,
    tags: buildFacets(tagFacetSource.map((r) => ({ categories: [], tags: r.tags })), [], selectedTags).tags,
  };

  const filtered = merged.filter((r) => matchesFacet(r._catSlugs, selectedCategories) && matchesFacet(r._tagSlugs, selectedTags));
  const semanticOnly = filtered.length > 0 && filtered.every((r) => r._keyword <= 0) && filtered.some((r) => r.match === "semantic");
  const sorted = sortResults(filtered, sort);
  const total = sorted.length;
  const start = (requestedPage - 1) * pageSize;
  const page = start >= total && total > 0 ? Math.max(1, Math.ceil(total / pageSize)) : requestedPage;
  const finalStart = (page - 1) * pageSize;
  const results = sorted.slice(finalStart, finalStart + pageSize).map(({ _catSlugs, _tagSlugs, _keyword, ...r }) => r);

  return {
    query: rawQuery,
    page,
    pageSize,
    total,
    tookMs: Date.now() - started,
    semantic: semanticAvailable,
    semanticOnly,
    results,
    facets,
  };
}
