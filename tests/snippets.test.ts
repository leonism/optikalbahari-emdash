import { describe, expect, it } from "vitest";
import { buildSnippet, buildTitleHtml, escapeHtml } from "@/utils/search/snippets";

describe("snippets", () => {
  it("escapes HTML and highlights matched tokens safely", () => {
    const raw = '<script>alert("x")</script> kacamata & lensa';
    const escaped = escapeHtml(raw);
    expect(escaped).toContain("&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;");
    expect(escaped).toContain("&amp;");

    const html = buildSnippet(raw, ["kacamata"]);
    expect(html).toContain("<mark>kacamata</mark>");
    expect(html).not.toContain("<script>");
    expect(html).not.toContain("<mark><mark>");
  });

  it("builds title html and truncates long snippets at word boundary", () => {
    expect(buildTitleHtml("Kacamata minus", ["minus"])).toBe("Kacamata <mark>minus</mark>");
    const long = "kacamata " + "kata ".repeat(80) + "akhir";
    const snippet = buildSnippet(long, ["kacamata"]);
    expect(snippet.length).toBeLessThanOrEqual(260);
    expect(snippet).toContain("<mark>kacamata</mark>");
    expect(snippet.endsWith("…")).toBe(true);
  });
});
