export type TopicStrategy = {
  businessFocus: string;
  audience: string;
  categories: string[];
  focusKeywords: string[];
  searchDemand: Array<{keyword:string;clicks:number;impressions:number;ctrPercent:number;averagePosition:number}>;
  seedTopics: Array<{ title: string; primaryKeyword: string; category: string; secondaryKeywords?:string[]; searchIntent?:string; readerQuestion?:string; rationale?:string; source?:"editor"|"ai" }>;
  excludedTopics: string[];
  approvalMode: "manual" | "automatic";
  minimumOpportunityScore: number;
  maximumProposals: number;
};
export type ContentRecord = { id?: string; slug?: string; status?: string; data?: Record<string, unknown> };
export type TopicProposal = {
  id: string; title: string; primaryKeyword: string; secondaryKeywords: string[]; category: string; status: "proposed" | "approved" | "rejected";
  opportunityScore: number; rationale: string[]; evidence: { analysedContent: number; closestMatches: Array<{title:string;slug:string;similarity:number}>; demandEvidence: "not-connected" | "provided-by-editor"; searchSignals?: {clicks:number;impressions:number;ctrPercent:number;averagePosition:number} | null };
  createdAt: string; updatedAt: string; webSources?: Array<{title:string;url:string;snippet:string;query:string}>; searchIntent?:string; readerQuestion?:string; origin?:"ai"|"editor"|"web"; briefStatus?:"not-created"|"draft"|"approved"; contentBrief?: {objective:string;audience:string;searchIntent:string;angle:string;outline:Array<{heading:string;purpose:string}>;faqIdeas:string[];internalLinks:Array<{title:string;url:string}>;sourceUrls:string[];guardrails:string[];createdAt:string};
};
export const DEFAULT_TOPIC_STRATEGY: TopicStrategy = {
  businessFocus: "Optik ritel, pemilihan kacamata, lensa, frame, pengukuran optik, dan perawatan kacamata.",
  audience: "Pembaca Indonesia yang ingin memahami pilihan kacamata dan perawatan penglihatan secara umum.",
  categories: ["Pemilihan kacamata","Lensa dan teknologi","Frame dan kenyamanan","Perawatan kacamata","Literasi optik"],
  focusKeywords: [],
  searchDemand: [],
  seedTopics: [
    { title:"Cara membaca resep kacamata: memahami SPH, CYL, AXIS, dan ADD", primaryKeyword:"cara membaca resep kacamata", category:"Literasi resep dan pengukuran" },
    { title:"Apa itu pupil distance (PD) dan mengapa penting saat membuat kacamata?", primaryKeyword:"pupil distance kacamata", category:"Literasi resep dan pengukuran" },
    { title:"Perbedaan bahan lensa polycarbonate dan plastik standar untuk kacamata", primaryKeyword:"lensa polycarbonate vs plastik", category:"Lensa dan teknologi" },
    { title:"Cara merawat lapisan anti-reflective pada lensa kacamata", primaryKeyword:"cara merawat coating anti reflektif", category:"Perawatan kacamata" },
    { title:"Memahami indeks lensa 1.56, 1.60, dan 1.67 sebelum memilih kacamata", primaryKeyword:"indeks lensa kacamata 1.56 1.60 1.67", category:"Lensa dan teknologi" },
    { title:"Cara memilih ukuran frame kacamata agar tidak menekan pelipis", primaryKeyword:"ukuran frame kacamata yang pas", category:"Frame dan kenyamanan" },
    { title:"Perbedaan frame acetate dan metal: kenyamanan, bobot, dan perawatan", primaryKeyword:"frame acetate vs metal", category:"Frame dan kenyamanan" },
    { title:"Mengapa posisi optical center penting saat memasang lensa pada frame?", primaryKeyword:"optical center lensa kacamata", category:"Literasi resep dan pengukuran" },
    { title:"Tips menjaga engsel dan sekrup frame kacamata tetap awet", primaryKeyword:"cara merawat engsel kacamata", category:"Perawatan kacamata" },
    { title:"Kacamata sering melorot? Memahami nose pad dan bridge fit", primaryKeyword:"kacamata sering melorot", category:"Frame dan kenyamanan" },
    { title:"Cara membersihkan kacamata tanpa menggores lensa dan merusak coating", primaryKeyword:"cara membersihkan kacamata yang benar", category:"Perawatan kacamata" },
    { title:"Apa arti label UV400 pada kacamata hitam?", primaryKeyword:"arti UV400 pada kacamata", category:"Lensa dan teknologi" },
    { title:"Perbedaan lensa polarized dan lensa dengan perlindungan UV", primaryKeyword:"polarized vs UV protection", category:"Lensa dan teknologi" },
    { title:"Panduan memilih kacamata resep untuk aktivitas luar ruangan", primaryKeyword:"kacamata resep untuk aktivitas outdoor", category:"Gaya hidup dan aktivitas" },
    { title:"Cara menyimpan kacamata agar frame tidak mudah berubah bentuk", primaryKeyword:"cara menyimpan kacamata", category:"Perawatan kacamata" },
    { title:"Hal yang perlu diperiksa saat mengambil kacamata baru dari optik", primaryKeyword:"tips mengambil kacamata baru", category:"Literasi resep dan pengukuran" },
    { title:"Mengenal ukuran bridge, lens width, dan temple pada frame kacamata", primaryKeyword:"ukuran frame kacamata bridge temple", category:"Frame dan kenyamanan" },
    { title:"Tips memilih frame kacamata yang nyaman untuk anak sekolah", primaryKeyword:"frame kacamata nyaman untuk anak sekolah", category:"Frame dan kenyamanan" },
    { title:"Kapan sebaiknya memeriksa kembali ukuran resep kacamata?", primaryKeyword:"kapan cek ulang resep kacamata", category:"Literasi resep dan pengukuran" },
    { title:"Kebiasaan sederhana menjaga kenyamanan mata saat bekerja di depan layar", primaryKeyword:"menjaga kenyamanan mata di depan layar", category:"Gaya hidup dan aktivitas" },
    { title:"Mengenal perbedaan lensa single vision dan progressive untuk kebutuhan harian", primaryKeyword:"single vision vs progressive", category:"Lensa dan teknologi" },
    { title:"Mengapa lensa kacamata bisa tampak tebal dan apa pilihan yang tersedia?", primaryKeyword:"penyebab lensa kacamata tebal", category:"Lensa dan teknologi" },
    { title:"Tips memilih frame ringan untuk pemakaian kacamata sepanjang hari", primaryKeyword:"frame kacamata ringan untuk harian", category:"Frame dan kenyamanan" },
    { title:"Cara mengenali frame kacamata yang terlalu besar atau terlalu kecil", primaryKeyword:"ukuran frame kacamata terlalu besar", category:"Frame dan kenyamanan" },
    { title:"Apa yang perlu diketahui sebelum mengganti lensa pada frame lama?", primaryKeyword:"mengganti lensa pada frame lama", category:"Lensa dan teknologi" },
    { title:"Tips mengurangi pantulan cahaya saat menggunakan kacamata sehari-hari", primaryKeyword:"mengurangi pantulan cahaya pada kacamata", category:"Lensa dan teknologi" },
    { title:"Mengenal nose pad silikon dan pilihan bantalan hidung pada frame", primaryKeyword:"nose pad silikon kacamata", category:"Frame dan kenyamanan" },
    { title:"Panduan memilih kacamata pertama setelah mendapatkan resep mata", primaryKeyword:"panduan membeli kacamata pertama", category:"Literasi resep dan pengukuran" },
    { title:"Cara merawat kacamata saat bepergian dan beraktivitas di luar rumah", primaryKeyword:"merawat kacamata saat bepergian", category:"Perawatan kacamata" },
    { title:"Apa saja yang perlu ditanyakan saat konsultasi lensa dan frame di optik?", primaryKeyword:"pertanyaan saat konsultasi kacamata", category:"Literasi resep dan pengukuran" },
  ],
  excludedTopics: ["diagnosis penyakit mata","klaim penyembuhan","obat mata tanpa resep"],
  approvalMode: "manual",
  minimumOpportunityScore: 55,
  maximumProposals: 20,
};
const STOP = new Set(["yang","dan","atau","untuk","dengan","dari","pada","dalam","ini","itu","cara","apa","mengapa","kapan","the","and","for","with","from","how","what"]);
const clean = (value: unknown, max=300) => typeof value === "string" ? value.trim().slice(0,max) : "";
const tokens = (value: string) => new Set(value.toLocaleLowerCase("id").normalize("NFD").replace(/[\u0300-\u036f]/g,"").match(/[\p{L}\p{N}]{3,}/gu)?.filter(word=>!STOP.has(word)) ?? []);
function textOf(value: unknown): string {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.map(textOf).join(" ");
  if (value && typeof value === "object") return Object.values(value as Record<string,unknown>).map(textOf).join(" ");
  return "";
}
export function normalizeTopicStrategy(value: unknown): TopicStrategy {
  const raw = value && typeof value === "object" && !Array.isArray(value) ? value as Record<string,unknown> : {};
  const list = (key:string, max:number) => Array.isArray(raw[key]) ? [...new Set((raw[key] as unknown[]).map(item=>clean(item)).filter(Boolean))].slice(0,max) : [];
  const seedTopics = Array.isArray(raw.seedTopics) ? (raw.seedTopics as unknown[]).flatMap(item => {
    if (!item || typeof item !== "object" || Array.isArray(item)) return [];
    const row=item as Record<string,unknown>, title=clean(row.title,180), primaryKeyword=clean(row.primaryKeyword,120);
    return title && primaryKeyword ? [{title,primaryKeyword,category:clean(row.category,80)||"Umum",secondaryKeywords:Array.isArray(row.secondaryKeywords)?(row.secondaryKeywords as unknown[]).map(value=>clean(value,120)).filter(Boolean).slice(0,10):[],searchIntent:clean(row.searchIntent,240),readerQuestion:clean(row.readerQuestion,300),rationale:clean(row.rationale,500),source:row.source==="ai"?"ai" as const:"editor" as const}] : [];
  }).slice(0,50) : [];
  const mode = raw.approvalMode === "automatic" ? "automatic" : "manual";
  const score = Number(raw.minimumOpportunityScore);
  const count = Number(raw.maximumProposals);
  return {
    businessFocus:clean(raw.businessFocus,2000)||DEFAULT_TOPIC_STRATEGY.businessFocus,
    audience:clean(raw.audience,1000)||DEFAULT_TOPIC_STRATEGY.audience,
    categories:list("categories",30).length ? list("categories",30) : DEFAULT_TOPIC_STRATEGY.categories,
    focusKeywords:list("focusKeywords",100),
    searchDemand:Array.isArray(raw.searchDemand)?(raw.searchDemand as unknown[]).flatMap(item=>{if(!item||typeof item!=="object"||Array.isArray(item))return[];const row=item as Record<string,unknown>,keyword=clean(row.keyword,120),clicks=Number(row.clicks),impressions=Number(row.impressions),ctrPercent=Number(row.ctrPercent),averagePosition=Number(row.averagePosition);if(!keyword||![clicks,impressions,ctrPercent,averagePosition].every(Number.isFinite)||clicks<0||impressions<0||ctrPercent<0||ctrPercent>100||averagePosition<0)return[];return[{keyword,clicks,impressions,ctrPercent,averagePosition}];}).slice(0,500):[],
    seedTopics,
    excludedTopics:list("excludedTopics",100),
    approvalMode:mode,
    minimumOpportunityScore:Number.isFinite(score)?Math.max(0,Math.min(100,Math.round(score))):DEFAULT_TOPIC_STRATEGY.minimumOpportunityScore,
    maximumProposals:Number.isFinite(count)?Math.max(1,Math.min(50,Math.round(count))):DEFAULT_TOPIC_STRATEGY.maximumProposals,
  };
}
export function discoverTopicProposals(strategyInput: unknown, records: ContentRecord[], existing: TopicProposal[] = [], now = new Date().toISOString()): TopicProposal[] {
  const strategy=normalizeTopicStrategy(strategyInput);
  const published=records.filter(record=>String(record.status??record.data?.status??"").toLowerCase()==="published");
  const candidates=[...strategy.seedTopics];
  for (const keyword of strategy.focusKeywords) {
    if (!candidates.some(item=>item.primaryKeyword.toLowerCase()===keyword.toLowerCase())) {
      candidates.push({title:"Panduan "+keyword+" untuk kebutuhan sehari-hari",primaryKeyword:keyword,category:strategy.categories[0]??"Umum"});
    }
  }
  const prior=new Set(existing.map(item=>item.primaryKeyword.toLocaleLowerCase("id")));
  return candidates.filter(candidate=>{
    const haystack=(candidate.title+" "+candidate.primaryKeyword+" "+candidate.category).toLocaleLowerCase("id");
    return !prior.has(candidate.primaryKeyword.toLocaleLowerCase("id")) && !strategy.excludedTopics.some(term=>haystack.includes(term.toLocaleLowerCase("id")));
  }).map(candidate=>{
    const candidateTokens=tokens(candidate.title+" "+candidate.primaryKeyword);
    const matches=published.map(record=>{
      const title=clean(record.data?.title,180)||clean(record.slug,180)||"Untitled";
      const content=textOf(record.data?.content);
      const recordTokens=tokens(title+" "+content.slice(0,5000));
      const overlap=[...candidateTokens].filter(token=>recordTokens.has(token)).length;
      const similarity=candidateTokens.size?Math.round(overlap/candidateTokens.size*100):0;
      return {title,slug:clean(record.slug,180),similarity};
    }).sort((a,b)=>b.similarity-a.similarity).slice(0,3);
    const closest=matches[0]?.similarity??0;
    const relevanceTokens=tokens(strategy.businessFocus+" "+strategy.categories.join(" "));
    const relevance=[...candidateTokens].filter(token=>relevanceTokens.has(token)).length;
    const relevanceScore=candidateTokens.size?Math.min(100,Math.round(relevance/candidateTokens.size*100)):0;
    const gapScore=Math.max(0,100-closest);
    const demand=strategy.searchDemand.find(row=>row.keyword.toLocaleLowerCase("id")===candidate.primaryKeyword.toLocaleLowerCase("id")||row.keyword.toLocaleLowerCase("id").includes(candidate.primaryKeyword.toLocaleLowerCase("id")));
    const demandScore=demand?Math.min(100,Math.round(Math.log10(demand.impressions+1)/4*55+Math.min(1,demand.ctrPercent/5)*25+(demand.averagePosition>0?Math.max(0,20-(demand.averagePosition-1)):0))):0;
    const score=demand?Math.round(relevanceScore*0.4+gapScore*0.3+demandScore*0.3):Math.round(relevanceScore*0.55+gapScore*0.45);
    const rationale=[
      relevanceScore>=35?"Strong lexical relevance to the configured business focus or topic categories.":"Business relevance should be reviewed against the configured focus.",
      closest<25?"No close title/content match was found in the available published-content sample.":"Related existing content was found; check whether an update is better than a new article.",
      demand?"Search Console metrics were supplied by an editor and are included as a demand signal; verify the reporting period and query match.":"No matching Search Console query evidence was supplied; the score uses content fit only and is not a demand forecast."
    ];
    return {id:crypto.randomUUID(),title:candidate.title,primaryKeyword:candidate.primaryKeyword,secondaryKeywords:candidate.secondaryKeywords??[],category:candidate.category,searchIntent:candidate.searchIntent,readerQuestion:candidate.readerQuestion,origin:candidate.source??"editor",status:strategy.approvalMode==="automatic"?"approved" as const:"proposed" as const,opportunityScore:score,rationale:rationale.filter(Boolean),evidence:{analysedContent:published.length,closestMatches:matches,demandEvidence:demand?"provided-by-editor" as const:"not-connected" as const,searchSignals:demand?{clicks:demand.clicks,impressions:demand.impressions,ctrPercent:demand.ctrPercent,averagePosition:demand.averagePosition}:null},createdAt:now,updatedAt:now};
  }).filter(item=>item.opportunityScore>=strategy.minimumOpportunityScore).sort((a,b)=>b.opportunityScore-a.opportunityScore).slice(0,strategy.maximumProposals);
}
export function parseTopicProposal(value: unknown, previous?: TopicProposal, now = new Date().toISOString()): TopicProposal {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Topic proposal must be an object.");
  const row=value as Record<string,unknown>, title=clean(row.title,180), primaryKeyword=clean(row.primaryKeyword,120);
  if(!title||!primaryKeyword) throw new Error("A topic title and primary keyword are required.");
  const status=row.status==="approved"||row.status==="rejected"||row.status==="proposed"?row.status:previous?.status??"proposed";
  const secondaryKeywords=Array.isArray(row.secondaryKeywords)?[...new Set((row.secondaryKeywords as unknown[]).map(item=>clean(item,120)).filter(Boolean))].slice(0,10):previous?.secondaryKeywords??[];
  return {id:previous?.id ?? (clean(row.id,80) || crypto.randomUUID()),title,primaryKeyword,secondaryKeywords,category:clean(row.category,80)||"Umum",status,opportunityScore:previous?.opportunityScore??0,rationale:previous?.rationale??["Manually added by an editor."],evidence:previous?.evidence??{analysedContent:0,closestMatches:[],demandEvidence:"not-connected"},createdAt:previous?.createdAt??now,updatedAt:now,searchIntent:clean(row.searchIntent,240)||previous?.searchIntent,readerQuestion:clean(row.readerQuestion,300)||previous?.readerQuestion,origin:row.origin==="ai"||row.origin==="web"?row.origin:previous?.origin??"editor",webSources:Array.isArray(row.webSources)?(row.webSources as any[]).filter(item=>item&&typeof item.url==="string"&&typeof item.title==="string").slice(0,10):previous?.webSources??[],briefStatus:row.briefStatus==="draft"||row.briefStatus==="approved"?row.briefStatus:previous?.briefStatus??"not-created",contentBrief:row.contentBrief&&typeof row.contentBrief==="object"?row.contentBrief as any:previous?.contentBrief};
}
