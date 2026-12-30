import { DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE } from "./constants";
import type { SearchParams, SearchSort } from "./types";

function parseList(value: string | null): string[] {
  if (!value) return [];
  return value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function parseSort(value: string | null): SearchSort {
  return value === "newest" || value === "oldest" ? value : "relevance";
}

function parsePage(value: string | null): number {
  const n = Number(value ?? "1");
  if (!Number.isFinite(n) || n < 1) return 1;
  return Math.floor(n);
}

function parsePageSize(value: string | null): number {
  const n = Number(value ?? String(DEFAULT_PAGE_SIZE));
  if (!Number.isFinite(n) || n < 1) return DEFAULT_PAGE_SIZE;
  return Math.min(MAX_PAGE_SIZE, Math.floor(n));
}

export function parseSearchParams(sp: URLSearchParams): SearchParams {
  return {
    q: (sp.get("q") ?? "").trim(),
    category: parseList(sp.get("category")),
    tag: parseList(sp.get("tag")),
    sort: parseSort(sp.get("sort")),
    page: parsePage(sp.get("page")),
    pageSize: parsePageSize(sp.get("pageSize")),
  };
}
