export type EditorialSettings = {
  language: "id";
  dailyEnabled: boolean;
  articlesPerWeek: number;
  wordCountMin: number;
  wordCountTarget: number;
  wordCountMax: number;
  toneOfVoice: string;
  audience: string;
  articleType: string;
  searchIntent: string;
  researchDepth: "standard" | "deep";
  faqCount: number;
  includeFaq: boolean;
  includeSchema: boolean;
  includeInternalLinks: boolean;
  includeSourceResearch: boolean;
  useSearchConsole: boolean;
  useAnalytics: boolean;
  editorialGuardrails: string;
  trustedSourceUrls: string[];
};
export const DEFAULT_EDITORIAL_SETTINGS: EditorialSettings = {
  language: "id",
  dailyEnabled: true,
  articlesPerWeek: 7,
  wordCountMin: 1500,
  wordCountTarget: 2000,
  wordCountMax: 2500,
  toneOfVoice: "Profesional, berpengetahuan, edukatif, hangat, mudah dipahami, dan persuasif secara natural tanpa terdengar seperti iklan. Gunakan bahasa Indonesia yang luwes dan tidak terasa seperti terjemahan.",
  audience: "Konsumen Indonesia yang membutuhkan informasi tepercaya tentang kacamata, lensa, frame, dan kenyamanan penglihatan.",
  articleType: "Informational guide",
  searchIntent: "Informational",
  researchDepth: "deep",
  faqCount: 5,
  includeFaq: true,
  includeSchema: true,
  includeInternalLinks: true,
  includeSourceResearch: true,
  useSearchConsole: true,
  useAnalytics: true,
  editorialGuardrails: "Utamakan akurasi dan manfaat nyata. Jangan mengarang statistik, harga, spesifikasi, kutipan, sumber, atau klaim medis. Bedakan fakta, rekomendasi, dan opini. Jangan mendiagnosis atau meresepkan. Hindari keyword stuffing, pengulangan, paragraf generik, dan promosi berlebihan. Setiap bagian harus memberi informasi baru dan praktis.",
  trustedSourceUrls: []
};
function isSafeResearchUrl(value:string):boolean {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase().replace("[","").replace("]","");
    if (url.protocol !== "https:" || url.username || url.password || host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local") || host.endsWith(".internal")) return false;
    const parts = host.split(".").map(Number);
    if (parts.length === 4 && parts.every(n => Number.isInteger(n) && n >= 0 && n <= 255)) {
      const [a,b] = parts;
      return !(a === 0 || a === 10 || a === 127 || a >= 224 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127) || (a === 198 && (b === 18 || b === 19)));
    }
    if (host.includes(":")) return !(host === "::" || host === "::1" || host.startsWith("fc") || host.startsWith("fd") || host.startsWith("fe80"));
    return true;
  } catch {
    return false;
  }
}
export function normalizeEditorialSettings(value: unknown): EditorialSettings {
  const input = value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};
  const base = DEFAULT_EDITORIAL_SETTINGS;
  const bounded = (key: string, fallback: number, min: number, max: number) => {
    const n = Number(input[key] ?? fallback);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n))) : fallback;
  };
  const wordCountMin = bounded("wordCountMin", base.wordCountMin, 1000, 5000);
  const wordCountMax = bounded("wordCountMax", base.wordCountMax, wordCountMin, 6000);
  const wordCountTarget = Math.max(wordCountMin, Math.min(wordCountMax, bounded("wordCountTarget", base.wordCountTarget, 1000, 6000)));
  const text = (key: keyof EditorialSettings, fallback: string, max: number) => typeof input[key] === "string" ? String(input[key]).trim().slice(0, max) : fallback;
  return {
    language: "id",
    dailyEnabled: input.dailyEnabled !== false,
    articlesPerWeek: bounded("articlesPerWeek", base.articlesPerWeek, 1, 7),
    wordCountMin, wordCountTarget, wordCountMax,
    toneOfVoice: text("toneOfVoice", base.toneOfVoice, 2000),
    audience: text("audience", base.audience, 1000),
    articleType: text("articleType", base.articleType, 120),
    searchIntent: text("searchIntent", base.searchIntent, 80),
    researchDepth: input.researchDepth === "standard" ? "standard" : "deep",
    faqCount: bounded("faqCount", base.faqCount, 0, 10),
    includeFaq: input.includeFaq !== false,
    includeSchema: input.includeSchema !== false,
    includeInternalLinks: input.includeInternalLinks !== false,
    includeSourceResearch: input.includeSourceResearch !== false,
    useSearchConsole: input.useSearchConsole !== false,
    useAnalytics: input.useAnalytics !== false,
    editorialGuardrails: text("editorialGuardrails", base.editorialGuardrails, 3000),
    trustedSourceUrls: Array.isArray(input.trustedSourceUrls) ? input.trustedSourceUrls.filter((value):value is string=>typeof value==="string"&&isSafeResearchUrl(value)).map(value=>new URL(value).toString()).slice(0,10) : base.trustedSourceUrls
  };
}
export function buildEditorialPromptRules(settings: EditorialSettings): string[] {
  return [
    "Bahasa wajib: Indonesia. Jangan menghasilkan artikel dalam bahasa lain.",
    "Target panjang: " + settings.wordCountTarget + " kata; batas minimum " + settings.wordCountMin + " dan maksimum " + settings.wordCountMax + " kata. Hitung isi artikel, bukan metadata atau FAQ.",
    "Jenis artikel: " + settings.articleType + ". Search intent: " + settings.searchIntent + ".",
    "Tone of voice: " + settings.toneOfVoice,
    "Target pembaca: " + settings.audience,
    "Kedalaman riset: " + settings.researchDepth + ". Gunakan bukti, contoh praktis, penjelasan yang bernuansa, dan konteks yang membantu pembaca mengambil keputusan.",
    settings.includeFaq ? "Sertakan maksimal " + settings.faqCount + " FAQ yang benar-benar menjawab pertanyaan terkait." : "Jangan sertakan FAQ.",
    settings.includeInternalLinks ? "Sarankan tautan internal yang relevan dari daftar URL situs yang disediakan; jangan mengarang URL." : "Jangan menambahkan rekomendasi tautan internal.",
    settings.includeSchema ? "Sertakan rekomendasi jenis structured data yang sesuai (misalnya Article atau FAQPage hanya jika kontennya memenuhi pedoman); jangan mengklaim schema sudah dipasang." : "Jangan membuat rekomendasi structured data.",
    settings.editorialGuardrails
  ];
}
