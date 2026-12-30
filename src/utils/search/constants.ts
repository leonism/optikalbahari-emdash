export const SEARCH_EMBEDDING_MODEL = "@cf/baai/bge-m3";
export const SEARCH_EMBEDDING_DIMENSIONS = 1024;

export const FTS_WEIGHTS = { title: 10.0, excerpt: 3.0, body: 1.0 } as const;

export const WEIGHTS_WITH_SEMANTIC = { keyword: 0.55, semantic: 0.3, term: 0.15 } as const;
export const WEIGHTS_KEYWORD_ONLY = { keyword: 0.75, term: 0.25 } as const;

export const SEMANTIC_MIN_COSINE = 0.45;
export const SEMANTIC_TOP_K = 20;

export const MAX_QUERY_LENGTH = 200;
export const MAX_QUERY_TOKENS = 12;
export const DEFAULT_PAGE_SIZE = 10;
export const MAX_PAGE_SIZE = 50;

export const KEYWORD_CANDIDATE_LIMIT = 200;
export const FUZZY_FIELDS = { title: 1, excerpt: 2, body: 4 } as const;

export const MIN_PREFIX_LENGTH = 3;
export const MIN_TYPO_TOKEN_LENGTH = 4;
