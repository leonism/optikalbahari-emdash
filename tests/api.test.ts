import { describe, expect, it, vi } from "vitest";

vi.mock("@/utils/search/runtime", () => ({
  getSearchDeps: vi.fn(async () => ({ db: {} })),
  getClientKey: vi.fn(() => "1.2.3.4"),
}));

import { GET } from "@/pages/api/search";
import { searchPosts } from "@/utils/search/service";

vi.mock("@/utils/search/service", () => ({
  searchPosts: vi.fn(async () => ({
    query: "kacamata",
    page: 1,
    pageSize: 10,
    total: 0,
    tookMs: 1,
    semantic: false,
    semanticOnly: false,
    results: [],
    facets: { categories: [], tags: [] },
  })),
}));

describe("search api", () => {
  it("returns 400 for too-long query", async () => {
    const res = await GET({ url: new URL("http://localhost/api/search?q=" + "a".repeat(201)), request: new Request("http://localhost/api/search") } as any);
    expect(res.status).toBe(400);
  });

  it("returns JSON results", async () => {
    const res = await GET({ url: new URL("http://localhost/api/search?q=kacamata"), request: new Request("http://localhost/api/search") } as any);
    expect(res.status).toBe(200);
    expect(res.headers.get("Cache-Control")).toBe("no-store");
    const body = await res.json() as any;
    expect(body.query).toBe("kacamata");
    expect(searchPosts).toHaveBeenCalled();
  });
});
