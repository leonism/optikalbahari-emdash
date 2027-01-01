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

const STOP_WORDS = new Set(["yang","dan","atau","untuk","dengan","dari","pada","dalam","ini","itu","ke","di","The","the","a","an","of","to","in","on","for","and","or","is","are","how","what","why","when","your","cara","apa","mengapa","kapan","dapat","bisa","akan","lebih","juga","saat","agar","secara"]);

function plainText(value: unknown): string {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.map((item: any) => {
    if (typeof item === "string") return item;
    if (item && typeof item === "object") {
      if (typeof item.text === "string") return item.text;
      if (Array.isArray(item.children)) return plainText(item.children);
      if (typeof item.heading === "string") return item.heading;
      if (Array.isArray(item.paragraphs)) return item.paragraphs.join(" ");
    }
    return "";
  }).join(" ");
  if (value && typeof value === "object") return JSON.stringify(value);
  return "";
}
function normalize(value: string): string {
  return value.toLocaleLowerCase("id").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}
function tokens(value: string): string[] {
  return normalize(value).split(/\s+/).filter((word) => word.length > 2 && !STOP_WORDS.has(word));
}
function unique(values: string[]): string[] { return [...new Set(values.map((value) => value.trim()).filter(Boolean))]; }
function extractLinks(value: unknown): string[] {
  const links: string[] = [];
  const visit = (node: any) => {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) { node.forEach(visit); return; }
    if (typeof node.href === "string") links.push(node.href);
    if (typeof node.url === "string") links.push(node.url);
    for (const child of Object.values(node)) visit(child);
  };
  visit(value);
  return links;
}
function contentText(record: ContentRecord): string {
  const data = record.data ?? {};
  return [String(data.title ?? ""),String(data.subtitle ?? ""),String(data.excerpt ?? ""),plainText(data.content ?? data.body ?? "")].join(" ");
}
function recordTitle(record: ContentRecord): string { return String(record.data?.title ?? record.slug ?? "Untitled"); }
function recordUrl(record: ContentRecord): string {
  const slug = String(record.slug ?? "");
  return slug ? "/" + slug.replace(/^\/+/, "") + "/" : "";
}
function overlapScore(left: string[], right: string[]): number {
  const a = new Set(left); const b = new Set(right);
  if (!a.size || !b.size) return 0;
  let intersection = 0; for (const item of a) if (b.has(item)) intersection++;
  return intersection / Math.sqrt(a.size * b.size);
}

export function analyzeEditorialContent(input: EditorialAnalysisInput, records: ContentRecord[]) {
  const title = String(input.title ?? "").trim();
  const metaTitle = String(input.metaTitle ?? "").trim() || title;
  const metaDescription = String(input.metaDescription ?? "").trim();
  const primaryKeyword = String(input.primaryKeyword ?? "").trim();
  const body = plainText(input.content);
  const secondaryKeywords = unique(Array.isArray(input.secondaryKeywords) ? input.secondaryKeywords.filter((value): value is string => typeof value === "string") : []);
  const allText = [title,metaTitle,metaDescription,body,secondaryKeywords.join(" ")].join(" ").trim();
  const normalizedBody = normalize(body);
  const wordList = tokens(body);
  const contentWordCount = normalizedBody.split(/\\s+/).filter(Boolean).length;
  const headings = Array.isArray(input.content)
    ? input.content.flatMap((item: any) => item && typeof item === "object" && typeof item.heading === "string" ? [item.heading] : [])
    : [...body.matchAll(/^\s{0,3}#{1,6}\s+(.+)$/gm)].map((match) => match[1]);
  const keyword = normalize(primaryKeyword);
  const keywordOccurrences = keyword && normalizedBody ? normalizedBody.split(keyword).length - 1 : 0;
  const density = contentWordCount ? keywordOccurrences / contentWordCount * 100 : 0;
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
    { key:"internalLinks",label:"Internal links",passed:/https?:\/\/www\.optikalbahari\.com|\]\(\//i.test(body)||extractLinks(input.content).some((url)=>url.includes("optikalbahari.com")||url.startsWith("/")),detail:"Add contextual links to relevant existing articles or pages.",weight:8 },
  ];
  const score = Math.round(checks.reduce((total,check)=>total+(check.passed?check.weight:0),0));
  const published = records.filter((record)=>String(record.status??record.data?.status??"").toLowerCase()==="published");
  const candidates = published.map((record)=>{
    const similarity=overlapScore(tokens(allText),tokens(contentText(record)));
    return {title:recordTitle(record),slug:String(record.slug??""),url:recordUrl(record),score:Math.round(similarity*100),status:"published"};
  }).filter((item)=>item.score>=12&&item.url).sort((a,b)=>b.score-a.score).slice(0,8);
  const inbound = new Map<string,number>();
  for(const record of published) for(const link of extractLinks(record.data?.content??record.data?.body)) {
    try { const path=new URL(link,"https://www.optikalbahari.com").pathname.replace(/\/$/,""); inbound.set(path,(inbound.get(path)??0)+1); } catch { /* Ignore malformed links. */ }
  }
  const orphaned=published.filter((record)=>{
    const url=recordUrl(record); return url&&(inbound.get(url.replace(/\/$/,""))??0)===0;
  }).slice(0,20).map((record)=>({title:recordTitle(record),slug:String(record.slug??""),url:recordUrl(record)}));
  const phraseCorpus=new Map<string,number>();
  for(const record of published){
    const titleAndExcerpt=normalize(String(record.data?.title??"")+" "+String(record.data?.excerpt??""));
    const words=tokens(titleAndExcerpt);
    const phrases=new Set<string>();
    for(let i=0;i<words.length-1;i++) phrases.add(words.slice(i,i+2).join(" "));
    for(let i=0;i<words.length-2;i++) phrases.add(words.slice(i,i+3).join(" "));
    for(const phrase of phrases) phraseCorpus.set(phrase,(phraseCorpus.get(phrase)??0)+1);
  }
  const currentTerms=new Set<string>();
  const currentWords=tokens(allText);
  for(let i=0;i<currentWords.length-1;i++) currentTerms.add(currentWords.slice(i,i+2).join(" "));
  for(let i=0;i<currentWords.length-2;i++) currentTerms.add(currentWords.slice(i,i+3).join(" "));
  const topicSuggestions=[...phraseCorpus.entries()].filter(([phrase,count])=>count>=2&&!currentTerms.has(phrase))
    .sort((a,b)=>b[1]-a[1]).slice(0,12)
    .map(([topic,supportingArticles])=>({topic,supportingArticles,reason:"Recurring subject phrase in published titles and excerpts; review as a potential content cluster or gap."}));
  const keywordTokens=tokens(primaryKeyword);
  const cannibalization=published.map((record)=>{
    const strategicText=normalize(String(record.data?.title??"")+" "+String(record.data?.excerpt??"")+" "+String(record.data?.seo_keywords??""));
    const exact=keyword&&strategicText.includes(keyword);
    const candidateTokens=new Set(tokens(strategicText));
    const coverage=keywordTokens.length?keywordTokens.filter((token)=>candidateTokens.has(token)).length/keywordTokens.length:0;
    const score=exact?100:Math.round(coverage*100);
    return {title:recordTitle(record),slug:String(record.slug??""),url:recordUrl(record),score};
  }).filter((item)=>item.score>=70).sort((a,b)=>b.score-a.score).slice(0,8);
  return {
  const titleBase = keyword && !normalize(title).includes(keyword) ? primaryKeyword + " | " + title : title;
  let suggestedMetaTitle = titleBase;
  if (suggestedMetaTitle.length < 30) suggestedMetaTitle = suggestedMetaTitle + " | Optikal Bahari";
  suggestedMetaTitle = suggestedMetaTitle.slice(0,60).trim();
  const descriptionSource = metaDescription || body.replace(/^\\s{0,3}#{1,6}\\s+/gm,"").replace(/\\s+/g," ").trim().slice(0,180);
  const descriptionBase = keyword && !normalize(descriptionSource).includes(keyword) ? primaryKeyword + ": " + descriptionSource : descriptionSource;
  let suggestedMetaDescription = descriptionBase.slice(0,160).trim();
  if (suggestedMetaDescription.length > 0 && suggestedMetaDescription.length < 120 && descriptionSource.length > suggestedMetaDescription.length) suggestedMetaDescription = descriptionSource.slice(0,160).trim();
  const secondaryKeywordCoverage = secondaryKeywords.map((value)=>({keyword:value,found:normalize(body).includes(normalize(value))}));
  score,checks,suggestions:checks.filter((check)=>!check.passed).map((check)=>check.detail),
    wordCount:contentWordCount,headingCount:headings.length,keywordOccurrences,keywordDensity:Number(density.toFixed(2)),
    suggestedMetaTitle,suggestedMetaDescription,secondaryKeywordCoverage,
    internalLinks:candidates.map((item)=>({...item,anchorText:primaryKeyword||title||item.title,reason:"Related published content based on shared topic terms."})),
    orphanedContent:orphaned,topicSuggestions,cannibalization,
    corpus:{publishedArticles:published.length,analysedArticles:records.length},
  };
}
