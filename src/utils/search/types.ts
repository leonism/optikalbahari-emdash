export type SearchSort = "relevance" | "newest" | "oldest";
export type SearchMatch = "keyword" | "semantic" | "hybrid";

export interface SearchTerm {
  name: string;
  slug: string;
}

export interface SearchFacetItem extends SearchTerm {
  count: number;
}

export interface SearchDocumentRow {
  id: number;
  document_id: string;
  collection: string;
  entry_id: string;
  slug: string;
  url: string;
  title: string;
  excerpt: string;
  body: string;
  image: string | null;
  published_at: string | null;
  updated_at: string | null;
  locale: string;
  content_hash: string;
  indexed_at: string;
}

export interface SearchResult {
  id: string;
  slug: string;
  url: string;
  title: string;
  titleHtml: string;
  excerpt: string;
  snippetHtml: string;
  image: string | null;
  publishedAt: string | null;
  categories: SearchTerm[];
  tags: SearchTerm[];
  score: number;
  match: SearchMatch;
}

export interface SearchResponse {
  query: string;
  page: number;
  pageSize: number;
  total: number;
  tookMs: number;
  semantic: boolean;
  semanticOnly: boolean;
  results: SearchResult[];
  facets: {
    categories: SearchFacetItem[];
    tags: SearchFacetItem[];
  };
}

export interface SearchParams {
  q: string;
  category?: string[];
  tag?: string[];
  sort?: SearchSort;
  page?: number;
  pageSize?: number;
}

export interface AiEmbeddingBinding {
  run(
    model: "@cf/baai/bge-m3",
    input: { text: string | string[] },
  ): Promise<{ data?: number[][] } | number[][]>;
}

export interface RateLimitBindingLike {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

export interface SearchDeps {
  db: unknown;
  ai?: AiEmbeddingBinding | null;
  rateLimiter?: RateLimitBindingLike | null;
  clientKey?: string;
  now?: Date;
}

export interface ReindexResult {
  indexed: number;
  deleted: number;
  embedded: number;
  failed: number;
  total: number;
}
