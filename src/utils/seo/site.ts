const SITE_URL = (import.meta.env.SITE_URL || import.meta.env.EMDASH_SITE_URL || "https://v2.optikalbahari.com").replace(/\/$/, "");

export const SITE = {
  name: "Optikal Bahari",
  url: SITE_URL,
  locale: "id_ID",
  lang: "id-ID",
  phone: "+6281932235445",
  email: "optikalbahari@gmail.com",
  logo: `${SITE_URL}/favicon.ico`,
  address: {
    streetAddress: "Jl. Bend. Jago No.447, RT.15/RW.1, Utan Panjang",
    addressLocality: "Kemayoran",
    addressRegion: "Jakarta Pusat",
    postalCode: "10650",
    addressCountry: "ID",
  },
  geo: { latitude: -6.1619969, longitude: 106.857886 },
  openingHours: "Mo-Su 08:30-22:00",
  sameAs: [
    "https://www.facebook.com/OptikalBahari",
    "https://id.pinterest.com/optikalbahari/",
    "https://www.youtube.com/@optikalbahari/",
    "https://www.instagram.com/optikalbahari/",
    "https://twitter.com/OptikalBahari",
  ],
};

export function absoluteUrl(path: string) {
  if (!path) return SITE.url;
  if (path.startsWith("http")) return path;
  return SITE.url.replace(/\/$/, "") + (path.startsWith("/") ? path : `/${path}`);
}

export function truncate(text: string | null | undefined, max: number, suffix = "...") {
  const s = String(text ?? "");
  if (s.length <= max) return s;
  const cut = Math.max(0, max - suffix.length);
  return s.slice(0, cut) + suffix;
}

export function legacyTitle(rawTitle: string | null | undefined, isHome = false) {
  const raw = String(rawTitle ?? "").trim();
  if (isHome) {
    return {
      ogTitle: "Pertama Di Kemayoran, Terpercaya Sejak 1978",
      fullTitle: "Pertama Di Kemayoran, Terpercaya Sejak 1978 - Optikal Bahari",
    };
  }
  const full = truncate(raw, 60);
  return { ogTitle: raw, fullTitle: `${full} - Optikal Bahari` };
}

export function legacyDescription(desc: string | null | undefined, fallback?: string | null) {
  const raw = String(desc ?? "").trim();
  const base = raw.length > 10 ? raw : String(fallback ?? raw).trim();
  return truncate(base, 160);
}

export function legacyOgDescription(desc: string | null | undefined, fallback?: string | null) {
  return truncate(legacyDescription(desc, fallback), 140);
}

function cloudinaryRest(src: string | null | undefined): string | null {
  if (!src) return null;
  const s = String(src);
  const m = s.match(/https?:\/\/assets\.optikalbahari\.com\/image\/upload\/(.+)/);
  if (!m) return null;
  let rest = m[1];
  // remove leading transform segment(s) up to v1/ or known path start
  // DB: c_fill,...,q_auto:good/v1/...?_a=BACJ3SGT,w_768,h_432
  // baseline: c_fill,...,w_1200/v1/...?_a=BACJ3SGT.jpg
  const v = rest.indexOf("/v1/");
  const bg = rest.indexOf("/bg-");
  let idx = -1;
  if (v >= 0 && (bg < 0 || v < bg)) idx = v + 1;
  else if (bg >= 0) idx = bg + 1;
  else {
    // fallback: strip first segment
    const slash = rest.indexOf("/");
    idx = slash >= 0 ? slash + 1 : 0;
  }
  rest = rest.slice(idx);
  // normalize trailing query junk like ?_a=BACJ3SGT,w_768,h_432
  rest = rest.replace(/\?_a=BACJ3SGT.*$/, "?_a=BACJ3SGT.jpg");
  if (!rest.includes("?")) rest = rest + "?_a=BACJ3SGT.jpg";
  if (rest.endsWith("?_a=BACJ3SGT")) rest = rest + ".jpg";
  return rest;
}

export function cloudinaryMasthead(src: string | null | undefined) {
  const rest = cloudinaryRest(src);
  if (!rest) return null;
  const base = rest.endsWith("?_a=BACJ3SGT.jpg") ? rest.slice(0, -4) : rest;
  const prefix = "https://assets.optikalbahari.com/image/upload/";
  return {
    mobile: `${prefix}c_fill,dpr_auto,f_avif,g_auto,h_600,q_auto:eco,w_1200/${base}`,
    desktop: `${prefix}c_fill,dpr_auto,f_avif,g_auto,h_700,q_auto:eco,w_1400/${base}`,
    placeholder: `${prefix}c_fill,dpr_auto,e_blur:1000,f_avif,h_10,q_auto:low,w_10/${base}`,
  };
}

export function cloudinaryOgImage(src: string | null | undefined) {
  const rest = cloudinaryRest(src);
  if (!rest) return src ?? null;
  return `https://assets.optikalbahari.com/image/upload/c_fill,dpr_auto,f_jpg,h_630,q_auto,w_1200/${rest}`;
}

export function cloudinaryTwitterImage(src: string | null | undefined) {
  const rest = cloudinaryRest(src);
  if (!rest) return src ?? null;
  return `https://assets.optikalbahari.com/image/upload/c_fill,dpr_auto,f_jpg,h_600,q_auto,w_1200/${rest}`;
}

export function cloudinarySchemaImage(src: string | null | undefined) {
  const rest = cloudinaryRest(src);
  if (!rest) return src ?? null;
  return `https://assets.optikalbahari.com/image/upload/dpr_auto,f_jpg,q_auto/${rest}`;
}

export function cloudinaryImageObjectUrl(src: string | null | undefined) {
  return cloudinarySchemaImage(src);
}

export function normalizeImageSrc(img: unknown, origin?: string): string | undefined {
  if (!img) return undefined;
  if (typeof img === "string") return img;
  if (typeof img !== "object") return undefined;
  const image = img as Record<string, unknown>;
  if (typeof image.src === "string" && image.src) {
    const src = image.src;
    if (src.startsWith("http")) return src;
    if (origin) return `${origin}${src}`;
    return src;
  }
  const meta = image.meta as Record<string, unknown> | undefined;
  const storageKey = (typeof meta?.storageKey === "string" ? meta.storageKey : undefined) || (typeof image.id === "string" ? image.id : undefined);
  if (storageKey && origin) return `${origin}/_emdash/api/media/file/${storageKey}`;
  return undefined;
}

