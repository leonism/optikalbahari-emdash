export type EditorialAnalysisInput = {
  title?: string;
  metaTitle?: string;
  metaDescription?: string;
  primaryKeyword?: string;
  secondaryKeywords?: string[];
  content?: string | unknown[];
  imageAlt?: string;
};

type ContentRecord = { id?: string; slug?: string; status?: string; data?: Record<string, unknown> };
type LinkReference = { href: string; anchorText: string };

const SITE_ORIGIN = "https://www.optikalbahari.com";
const STOP_WORDS = new Set([
  "yang","dan","atau","untuk","dengan","dari","pada","dalam","ini","itu","ke","di",
  "the","a","an","of","to","in","on","for","and","or","is","are","how","what","why",
  "when","your","cara","apa","mengapa","kapan","dapat","bisa","akan","lebih","juga",
  "saat","agar","secara","dengan","oleh","sebagai","dapatkan","tentang"
]);

function plainText(value: unknown): string {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.map(plainText).filter(Boolean).join(" ");
  if (value && typeof value === "object") {
    const node = value as Record<string, unknown>;
    if (typeof node.text === "string") return node.text;
    if (typeof node.heading === "string") return node.heading;
    if (Array.isArray(node.paragraphs)) return node.paragraphs.map(plainText).join(" ");
    if (Array.isArray(node.children)) return plainText(node.children);
    return Object.values(node).map(plainText).filter(Boolean).join(" ");
  }
  return "";
}

function normalize(value: string): string {
  return value.toLocaleLowerCase("id").normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}
function tokens(value: string): string[] {
  return normalize(value).split(/\s+/).filter((word) => word.length > 2 && !STOP_WORDS.has(word));
}
function unique(values: string[]): string[] {
  return [...new Set(values.map((value) => value.trim()).filter(Boolean))];
}
function extractLinkReferences(value: unknown): LinkReference[] {
  const links: LinkReference[] = [];
  const visit = (node: unknown): void => {
    if (typeof node === "string") {
      const markdown = /\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)/g;
      const html = /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
      for (const match of node.matchAll(markdown)) links.push({ href: match[2], anchorText: match[1].slice(0, 180) });
      for (const match of node.matchAll(html)) links.push({ href: match[1], anchorText: match[2].replace(/<[^>]+>/g, " ").trim().slice(0, 180) });
      return;
    }
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) { node.forEach(visit); return; }
    const item = node as Record<string, unknown>;
    const href = typeof item.href === "string" ? item.href : typeof item.url === "string" ? item.url : "";
    if (href) {
      const anchorText = typeof item.text === "string" ? item.text
        : Array.isArray(item.children) ? plainText(item.children) : "";
      links.push({ href, anchorText: anchorText.slice(0, 180) });
    }
    for (const child of Object.values(item)) if (child && typeof child === "object") visit(child);
  };
  visit(value);
  return links;
}
function contentText(record: ContentRecord): string {
  const data = record.data ?? {};
  return [String(data.title ?? ""), String(data.subtitle ?? ""), String(data.excerpt ?? ""),
    plainText(data.content ?? data.body ?? "")].join(" ");
}
function recordTitle(record: ContentRecord): string {
  return String(record.data?.title ?? record.slug ?? "Untitled");
}
function recordUrl(record: ContentRecord): string {
  const slug = String(record.slug ?? "").trim();
  if (!slug) return "";
  return "/" + slug.replace(/^\/+|\/+$/g, "") + "/";
}
function canonicalInternalPath(raw: string): string | null {
  try {
    const url = new URL(raw, SITE_ORIGIN);
    const host = url.hostname.toLowerCase();
    if (host !== "www.optikalbahari.com" && host !== "optikalbahari.com") return null;
    const path = decodeURIComponent(url.pathname).replace(/\/{2,}/g, "/").replace(/\/$/, "") || "/";
    return path;
  } catch {
    return null;
  }
}
function overlapScore(left: string[], right: string[]): number {
  const a = new Set(left); const b = new Set(right);
  if (!a.size || !b.size) return 0;
  let intersection = 0;
  for (const item of a) if (b.has(item)) intersection++;
  return intersection / Math.sqrt(a.size * b.size);
}
function jaccard(left: string[], right: string[]): number {
  const a = new Set(left); const b = new Set(right);
  if (!a.size || !b.size) return 0;
  let intersection = 0;
  for (const item of a) if (b.has(item)) intersection++;
  return intersection / (a.size + b.size - intersection);
}

function buildKeywordClusters(records: ContentRecord[], currentText: string) {
  const phraseMap = new Map<string, { count: number; urls: Set<string>; titles: Set<string> }>();
  for (const record of records) {
    const text = normalize([String(record.data?.title ?? ""), String(record.data?.excerpt ?? "")].join(" "));
    const words = tokens(text);
    const phrases = new Set<string>();
    for (let size = 2; size <= 3; size++) {
      for (let i = 0; i <= words.length - size; i++) phrases.add(words.slice(i, i + size).join(" "));
    }
    for (const phrase of phrases) {
      const item = phraseMap.get(phrase) ?? { count: 0, urls: new Set<string>(), titles: new Set<string>() };
      item.count++;
      if (recordUrl(record)) item.urls.add(recordUrl(record));
      item.titles.add(recordTitle(record));
      phraseMap.set(phrase, item);
    }
  }
  const candidates = [...phraseMap.entries()]
    .filter(([, item]) => item.count >= 2)
    .sort((a, b) => b[1].count - a[1].count || a[0].localeCompare(b[0]))
    .slice(0, 60);
  const groups: Array<{ terms: string[]; urls: Set<string>; titles: Set<string>; count: number }> = [];
  for (const [phrase, item] of candidates) {
    const phraseTokens = tokens(phrase);
    const group = groups.find((candidate) =>
      candidate.terms.some((term) => jaccard(tokens(term), phraseTokens) >= 0.34 ||
        tokens(term).some((token) => phraseTokens.includes(token)))
    );
    if (group) {
      group.terms.push(phrase);
      group.count = Math.max(group.count, item.count);
      item.urls.forEach((url) => group.urls.add(url));
      item.titles.forEach((title) => group.titles.add(title));
    } else {
      groups.push({ terms: [phrase], urls: new Set(item.urls), titles: new Set(item.titles), count: item.count });
    }
  }
  const normalizedCurrent = normalize(currentText);
  return groups.slice(0, 10).map((group) => {
    const terms = unique(group.terms).slice(0, 6);
    const cluster = terms[0] ?? "General topic";
    const representedInCurrentArticle = terms.some((term) => normalizedCurrent.includes(term));
    return {
      cluster,
      keywords: terms,
      supportingArticles: group.titles.size,
      existingUrls: [...group.urls].slice(0, 8),
      representedInCurrentArticle,
      opportunity: representedInCurrentArticle ? "Expand this topic cluster with supporting details."
        : "Potential topic gap for this article; validate search demand before planning.",
    };
  });
}

export function analyzeEditorialContent(input: EditorialAnalysisInput, records: ContentRecord[]) {
  const title = String(input.title ?? "").trim();
  const metaTitle = String(input.metaTitle ?? "").trim() || title;
  const metaDescription = String(input.metaDescription ?? "").trim();
  const primaryKeyword = String(input.primaryKeyword ?? "").trim();
  const body = plainText(input.content);
  const secondaryKeywords = unique(Array.isArray(input.secondaryKeywords)
    ? input.secondaryKeywords.filter((value): value is string => typeof value === "string") : []);
  const allText = [title, metaTitle, metaDescription, body, secondaryKeywords.join(" ")].join(" ").trim();
  const normalizedBody = normalize(body);
  const contentWordCount = normalizedBody.split(/\s+/).filter(Boolean).length;
  const headings = Array.isArray(input.content)
    ? input.content.flatMap((item: any) => item && typeof item === "object" && typeof item.heading === "string" ? [item.heading] : [])
    : [...body.matchAll(/^\s{0,3}#{1,6}\s+(.+)$/gm)].map((match) => match[1]);
  const keyword = normalize(primaryKeyword);
  const keywordOccurrences = keyword && normalizedBody ? normalizedBody.split(keyword).length - 1 : 0;
  const density = contentWordCount ? keywordOccurrences / contentWordCount * 100 : 0;
  const currentLinks = extractLinkReferences(input.content);
  const checks = [
    { key:"titleLength",label:"SEO title length",passed:metaTitle.length>=30&&metaTitle.length<=60,detail:metaTitle.length+" characters; target 30–60.",weight:10 },
    { key:"titleKeyword",label:"Primary keyword in title",passed:Boolean(keyword&&normalize(metaTitle).includes(keyword)),detail:"Include the exact primary keyword naturally in the SEO title.",weight:12 },
    { key:"descriptionLength",label:"Meta description length",passed:metaDescription.length>=120&&metaDescription.length<=160,detail:metaDescription.length+" characters; target 120–160.",weight:10 },
    { key:"descriptionKeyword",label:"Primary keyword in description",passed:Boolean(keyword&&normalize(metaDescription).includes(keyword)),detail:"Mention the primary keyword naturally in the meta description.",weight:8 },
    { key:"contentLength",label:"Content depth",passed:contentWordCount>=700,detail:contentWordCount+" words detected; aim for at least 700 useful words.",weight:12 },
    { key:"headings",label:"Heading structure",passed:headings.length>=3,detail:headings.length+" section headings detected; use descriptive H2/H3 headings.",weight:12 },
    { key:"keywordPlacement",label:"Keyword placement",passed:Boolean(keyword&&normalize(title+" "+headings.join(" ")).includes(keyword)),detail:"Use the primary keyword in the title or a relevant section heading.",weight:12 },
    { key:"keywordDensity",label:"Keyword usage",passed:keywordOccurrences>0&&density<=2.5,detail:keywordOccurrences+" occurrences; "+density.toFixed(2)+"% approximate density. Avoid repetition.",weight:8 },
    { key:"imageAlt",label:"Featured image alt text",passed:Boolean(String(input.imageAlt??"").trim()),detail:input.imageAlt?"Alt text supplied.":"Add concise, descriptive alt text for the featured image.",weight:8 },
    { key:"internalLinks",label:"Internal links",passed:currentLinks.some((link)=>Boolean(canonicalInternalPath(link.href))),detail:"Add contextual links to relevant existing articles or pages.",weight:8 },
  ];
  const score = Math.round(checks.reduce((total, check) => total + (check.passed ? check.weight : 0), 0));
  const published = records.filter((record) => String(record.status ?? record.data?.status ?? "").toLowerCase() === "published");
  const currentInternalPaths = new Set(currentLinks.map((link) => canonicalInternalPath(link.href)).filter((path): path is string => Boolean(path)));
  const recordByPath = new Map<string, ContentRecord>();
  for (const record of published) {
    const path = canonicalInternalPath(recordUrl(record));
    if (path) recordByPath.set(path, record);
  }
  const brokenInternalLinks = currentLinks.flatMap((link) => {
    const path = canonicalInternalPath(link.href);
    if (!path || !path.startsWith("/") || recordByPath.has(path)) return [];
    return [{ href: link.href, path, anchorText: link.anchorText, reason: "Target was not found in the available published content sample.", requiresVerification: true }];
  }).slice(0, 20);
  const inbound = new Map<string, number>();
  for (const record of published) {
    for (const link of extractLinkReferences(record.data?.content ?? record.data?.body)) {
      const path = canonicalInternalPath(link.href);
      if (path && recordByPath.has(path)) inbound.set(path, (inbound.get(path) ?? 0) + 1);
    }
  }
  const orphaned = published.filter((record) => {
    const path = canonicalInternalPath(recordUrl(record));
    return path && (inbound.get(path) ?? 0) === 0;
  }).slice(0, 20).map((record) => ({
    title: recordTitle(record), slug: String(record.slug ?? ""), url: recordUrl(record),
    inboundLinks: 0,
  }));
  const candidates = published.map((record) => {
    const url = recordUrl(record);
    const path = canonicalInternalPath(url);
    const similarity = overlapScore(tokens(allText), tokens(contentText(record)));
    return { title: recordTitle(record), slug: String(record.slug ?? ""), url,
      score: Math.round(similarity * 100), alreadyLinked: Boolean(path && currentInternalPaths.has(path)) };
  }).filter((item) => item.score >= 12 && item.url && !item.alreadyLinked)
    .sort((a, b) => b.score - a.score).slice(0, 8)
    .map((item) => ({ ...item, anchorText: primaryKeyword || title || item.title,
      reason: "Related published content based on shared topic terms." }));
  const cannibalization = published.map((record) => {
    const strategicText = normalize(String(record.data?.title ?? "") + " " +
      String(record.data?.excerpt ?? "") + " " + String(record.data?.seo_keywords ?? ""));
    const candidateTokens = new Set(tokens(strategicText));
    const keywordTokens = tokens(primaryKeyword);
    const coverage = keywordTokens.length ? keywordTokens.filter((token) => candidateTokens.has(token)).length / keywordTokens.length : 0;
    const exact = Boolean(keyword && strategicText.includes(keyword));
    return { title: recordTitle(record), slug: String(record.slug ?? ""), url: recordUrl(record),
      score: exact ? 100 : Math.round(coverage * 100), exactMatch: exact };
  }).filter((item) => item.score >= 70 && item.url)
    .sort((a, b) => b.score - a.score).slice(0, 8);
  const keywordClusters = buildKeywordClusters(published, allText);
  const topicSuggestions = keywordClusters.flatMap((cluster) => cluster.keywords
    .filter((topic) => !normalize(allText).includes(topic))
    .map((topic) => ({ topic, supportingArticles: cluster.supportingArticles,
      reason: "Recurring phrase in published titles and excerpts; validate search demand and intent before creating a new page." })))
    .slice(0, 12);
  const titleBase = keyword && !normalize(title).includes(keyword) ? primaryKeyword + " | " + title : title;
  let suggestedMetaTitle = titleBase;
  if (suggestedMetaTitle.length < 30) suggestedMetaTitle += " | Optikal Bahari";
  suggestedMetaTitle = suggestedMetaTitle.slice(0, 60).trim();
  const descriptionSource = metaDescription || body.replace(/^\s{0,3}#{1,6}\s+/gm, "").replace(/\s+/g, " ").trim().slice(0, 180);
  const descriptionBase = keyword && !normalize(descriptionSource).includes(keyword)
    ? primaryKeyword + ": " + descriptionSource : descriptionSource;
  const suggestedMetaDescription = descriptionBase.slice(0, 160).trim();
  const secondaryKeywordCoverage = secondaryKeywords.map((value) => ({ keyword: value, found: normalizedBody.includes(normalize(value)) }));
  return {
    score, checks, suggestions: checks.filter((check) => !check.passed).map((check) => check.detail),
    wordCount: contentWordCount, headingCount: headings.length, keywordOccurrences,
    keywordDensity: Number(density.toFixed(2)), suggestedMetaTitle, suggestedMetaDescription,
    secondaryKeywordCoverage, internalLinks: candidates, brokenInternalLinks, orphanedContent: orphaned,
    topicSuggestions, keywordClusters, cannibalization,
    corpus: { publishedArticles: published.length, analysedArticles: records.length, note: "Analysis is limited to the records returned by EmDash for this request." },
  };
}
