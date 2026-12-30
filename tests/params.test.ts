import { describe, expect, it } from "vitest";
import { parseSearchParams } from "@/utils/search/params";

describe("parseSearchParams", () => {
  it("parses query, facets, sort, and clamps page values", () => {
    const params = parseSearchParams(new URLSearchParams("q=kacamata&category=tips,baru&tag=minus&sort=newest&page=2&pageSize=20"));
    expect(params).toEqual({
      q: "kacamata",
      category: ["tips", "baru"],
      tag: ["minus"],
      sort: "newest",
      page: 2,
      pageSize: 20,
    });
  });

  it("defaults invalid values safely", () => {
    const params = parseSearchParams(new URLSearchParams("q=%20%20&sort=bad&page=0&pageSize=999"));
    expect(params.q).toBe("");
    expect(params.sort).toBe("relevance");
    expect(params.page).toBe(1);
    expect(params.pageSize).toBe(50);
  });
});
