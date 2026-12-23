export const SITE = {
  name: "Optikal Bahari",
  url: "https://www.optikalbahari.com",
  locale: "id_ID",
  lang: "id-ID",
  phone: "+6281932235445",
  email: "",
  logo: "https://www.optikalbahari.com/favicon.ico",
  address: {
    streetAddress: "Jl. Bend. Jago No.447, RT.15/RW.1, Utan Panjang",
    addressLocality: "Kemayoran",
    addressRegion: "Jakarta Pusat",
    postalCode: "10650",
    addressCountry: "ID",
  },
  geo: { latitude: -6.166, longitude: 106.846 }, // verify from source reviews
  openingHours: "Mo-Su 09:00-21:00",
  sameAs: [] as string[],
};

export function absoluteUrl(path: string) {
  if (!path) return SITE.url;
  if (path.startsWith("http")) return path;
  return SITE.url.replace(/\/$/, "") + (path.startsWith("/") ? path : `/${path}`);
}

import reviewsSummary from "../data/reviews-summary.json";

export function reviewsSchema() {
  const r:any = reviewsSummary as any;
  if (!r?.ratingValue || !r?.reviewCount) return null;
  return {
    "@type": "AggregateRating",
    ratingValue: r.ratingValue,
    reviewCount: r.reviewCount,
    bestRating: 5,
    worstRating: 1,
  };
}

export function orgSchema() {
  const aggregateRating = reviewsSchema();
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness", "Optician"],
    "@id": `${SITE.url}/#organization`,
    name: SITE.name,
    url: SITE.url,
    logo: SITE.logo,
    image: SITE.logo,
    telephone: SITE.phone,
    address: { "@type": "PostalAddress", ...SITE.address },
    geo: { "@type": "GeoCoordinates", ...SITE.geo },
    openingHours: SITE.openingHours,
    areaServed: "Jakarta",
    ...(aggregateRating ? { aggregateRating } : {}),
  };
}

export function webPageSchema(opts: { title: string; description?: string | null; url: string; image?: string | null }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: opts.title,
    description: opts.description ?? undefined,
    url: opts.url,
    image: opts.image ?? undefined,
    isPartOf: { "@id": `${SITE.url}/#website` },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    inLanguage: SITE.lang,
    publisher: { "@id": `${SITE.url}/#organization` },
  };
}

export function breadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
  };
}

export function articleSchema(opts: { title: string; description?: string | null; url: string; image?: string | null; published?: string | null; modified?: string | null; author?: string | null }) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: opts.title,
    description: opts.description ?? undefined,
    image: opts.image ?? undefined,
    url: opts.url,
    datePublished: opts.published ?? undefined,
    dateModified: opts.modified ?? undefined,
    author: { "@type": "Organization", name: opts.author || SITE.name },
    publisher: { "@id": `${SITE.url}/#organization` },
    mainEntityOfPage: opts.url,
  };
}
