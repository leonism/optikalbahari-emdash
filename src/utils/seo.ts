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

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Apakah periksa mata di Optikal Bahari gratis?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ya, Optikal Bahari memberikan layanan periksa mata gratis kepada para pembeli kacamata dan lensa di Optikal Bahari."
      }
    },
    {
      "@type": "Question",
      "name": "Apakah di Optikal Bahari memberikan garansi atas pembelian kacamata & lensa?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ya, Optikal Bahari memberikan garansi untuk setiap pembelian kacamata dan lensa di Optikal Bahari."
      }
    },
    {
      "@type": "Question",
      "name": "Apakah di Optikal Bahari memberikan layanan kacamata cicilan atau kredit?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ya, Optikal Bahari memberikan layanan kacamata cicilan atau kredit, tanpa credit card, tanpa bunga, tanpa DP, tanpa denda dan bunga 0%."
      }
    },
    {
      "@type": "Question",
      "name": "Dimanakah lokasi Optikal Bahari?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Optikal Bahari, berlokasi di Jalan Bendungan Jago No 447, Kemayoran, Jakarta Pusat."
      }
    },
    {
      "@type": "Question",
      "name": "Apakah di Optikal Bahari menerima pembayaran melalui KJP?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ya, Optikal Bahari turut mensukseskan program KJP pemerintah, hubungi staff kami untuk pertanyaan lebih lanjut."
      }
    }
  ]
} as const;
const OPTICIAN_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Optician",
  "name": "Optikal Bahari",
  "@id": SITE.url,
  "url": SITE.url,
  "telephone": "+6281932235445",
  "priceRange": "$",
  "currenciesAccepted": "IDR",
  "paymentAccepted": "Cash, Debit Card, NFC, QRIS",
  "image": [
    "https://assets.optikalbahari.com/image/upload/dpr_auto,f_auto,q_auto/v1/posts/periksa-mata/periksa-mata-gratis-optikal-bahari-14?_a=BACJ3SGT.jpg",
    "https://assets.optikalbahari.com/image/upload/dpr_auto,f_auto,q_auto/v1/posts/periksa-mata/periksa-mata-gratis-optikal-bahari-2?_a=BACJ3SGT.jpg",
    "https://assets.optikalbahari.com/image/upload/dpr_auto,f_auto,q_auto/v1/posts/periksa-mata/periksa-mata-gratis-optikal-bahari-10?_a=BACJ3SGT.jpg",
    "https://assets.optikalbahari.com/image/upload/dpr_auto,f_auto,q_auto/v1/posts/periksa-mata/periksa-mata-gratis-optikal-bahari-11?_a=BACJ3SGT.jpg",
    "https://assets.optikalbahari.com/image/upload/dpr_auto,f_auto,q_auto/bg-index?_a=BACJ3SGT.jpg"
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jalan Bendungan Jago No 447, Kemayoran",
    "addressLocality": "Jakarta Pusat",
    "postalCode": "10650",
    "addressCountry": "ID"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -6.1619969,
    "longitude": 106.857886
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday"
    ],
    "opens": "08:30",
    "closes": "22:00"
  },
  "sameAs": [
    "https://www.facebook.com/optikalbahari",
    "https://x.com/optikalbahari",
    "https://id.pinterest.com/optikalbahari",
    "https://www.youtube.com/@optikalbahari",
    SITE.url
  ]
} as const;
const PRODUCT_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Produk Periksa Mata dan Service Kacamata di Optikal Bahari",
  "description": "Dapatkan pemeriksaan mata gratis, garansi 1 tahun, program cicilan tanpa bunga & riba, service & reparasi kacamata gratis, bisa bayar menggunakan KJP, tersertifikasi Dinkes & Kemenkes, dan bonus goodie bag di Optikal Bahari.",
  "image": [
    "https://assets.optikalbahari.com/image/upload/dpr_auto,f_jpg,q_auto/bg-stories-index?_a=BACJ3SGT.jpg"
  ],
  "sku": "OB-SERVICE-001",
  "mpn": "OB-SERVICE-001",
  "brand": {
    "@type": "Brand",
    "name": "Optikal Bahari"
  },
  "review": [
    {
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5",
        "bestRating": "5",
        "worstRating": "1"
      },
      "author": {
        "@type": "Person",
        "name": "Ramdani Yusuf"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Optikal Bahari"
      },
      "datePublished": "2024-04-09",
      "reviewBody": "Garansinya beneran lho, pelayanan baik dan ramah ngga nyesel deh kesini yuk cuzz yang lagi cari kacamata meluncurrr❤"
    }
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5",
    "reviewCount": 512
  },
  "offers": [
    {
      "@type": "Offer",
      "itemCondition": "https://schema.org/NewCondition",
      "priceCurrency": "IDR",
      "price": "0",
      "priceValidUntil": "2026-12-31",
      "availability": "https://schema.org/InStock",
      "url": `${SITE.url}/periksa-mata-gratis/`,
      "hasMerchantReturnPolicy": {
        "@type": "MerchantReturnPolicy",
        "applicableCountry": "ID",
        "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
        "returnFees": "https://schema.org/FreeReturn",
        "returnMethod": "https://schema.org/ReturnByMail",
        "refundType": "https://schema.org/FullRefund",
        "merchantReturnDays": 30
      },
      "shippingDetails": {
        "@type": "OfferShippingDetails",
        "shippingRate": {
          "@type": "MonetaryAmount",
          "value": "0",
          "currency": "IDR"
        },
        "shippingDestination": {
          "@type": "DefinedRegion",
          "addressCountry": "ID",
          "addressRegion": "DKI Jakarta"
        },
        "deliveryTime": {
          "@type": "ShippingDeliveryTime",
          "handlingTime": {
            "@type": "QuantitativeValue",
            "unitCode": "DAY",
            "minValue": 0,
            "maxValue": 1
          },
          "transitTime": {
            "@type": "QuantitativeValue",
            "unitCode": "DAY",
            "minValue": 1,
            "maxValue": 3
          }
        }
      }
    }
  ]
} as const;
const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Optikal Bahari",
  "image": [
    "https://assets.optikalbahari.com/image/upload/dpr_auto,f_auto,q_auto/bg-stories-index?_a=BACJ3SGT.jpg"
  ],
  "@id": `${SITE.url}/`,
  "url": `${SITE.url}/`,
  "telephone": "+6281932235445",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jalan Bendungan Jago No 447, Kemayoran",
    "addressLocality": "Jakarta Pusat",
    "addressRegion": "Daerah Khusus Ibukota Jakarta",
    "postalCode": "10650",
    "addressCountry": "ID"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -6.1619969,
    "longitude": 106.857886
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5.0",
    "reviewCount": "515"
  },
  "review": [
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Ramdani Yusuf"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Google",
        "url": "https://www.google.com/"
      },
      "datePublished": "2024-04-09",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5",
        "bestRating": "5",
        "worstRating": "1"
      },
      "reviewBody": "Garansinya beneran lho, pelayanan baik dan ramah ngga nyesel deh kesini yuk cuzz yang lagi cari kacamata meluncurrr❤"
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Budi Santoso"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Google",
        "url": "https://www.google.com/"
      },
      "datePublished": "2024-01-15",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5",
        "bestRating": "5",
        "worstRating": "1"
      },
      "reviewBody": "Pelayanan sangat memuaskan, kacamata selesai dengan cepat dan harganya terjangkau."
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Dewi Sartika"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Google",
        "url": "https://www.google.com/"
      },
      "datePublished": "2024-03-20",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5",
        "bestRating": "5",
        "worstRating": "1"
      },
      "reviewBody": "Kualitas lensa sangat bagus, periksa matanya juga detail banget. Terima kasih Optikal Bahari."
    }
  ]
} as const;
const WEBSITE_SCHEMA = {
  "@context": "http://schema.org",
  "@type": "WebSite",
  "name": "Optikal Bahari",
  "url": `${SITE.url}/`,
  "description": "Periksa Mata & Service Kacamata Gratis, Garansi, Cicilan 0%, Aman Riba, Tanpa Denda, Izin Dinkes/Kemenkes & Terima KJP. Pertama & Terpercaya Sejak 1978",
  "dateModified": "2026-05-20T02:54:59+00:00",
  "creator": {
    "@type": "Organization",
    "name": "Optikal Bahari"
  }
} as const;

export function faqSchema() { return FAQ_SCHEMA; }
export function opticianSchema() { return OPTICIAN_SCHEMA; }
export function productSchema() { return PRODUCT_SCHEMA; }
export function localBusinessSchema() { return LOCAL_BUSINESS_SCHEMA; }
export function websiteSchema() { return WEBSITE_SCHEMA; }

function formatDateCreated(raw: string | null | undefined) {
  if (!raw) return null;
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return raw;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())} +0000`;
}

export function webPageSchema(opts: { title: string; description?: string | null; authorName?: string | null; dateCreated?: string | null }) {
  const out: any = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: opts.title,
    description: opts.description ?? undefined,
    author: {
      "@type": "Person",
      name: " Optikal Bahari",
      url: SITE.url,
    },
  };
  const dc = formatDateCreated(opts.dateCreated);
  if (dc) out.dateCreated = dc;
  return out;
}

export function imageObjectGraphSchema(opts: { title: string; description?: string | null; image: string; uploadDate?: string | null }) {
  return {
    "@context": "https://schema.org",
    "@graph": [{
      "@type": "ImageObject",
      name: opts.title,
      url: opts.image,
      contentUrl: opts.image,
      encodingFormat: "image/jpeg",
      caption: opts.title,
      description: opts.description ?? "",
      uploadDate: opts.uploadDate ?? "",
      license: `${SITE.url}/kebijakan-situs/`,
      copyrightNotice: "© 2026 Optikal Bahari",
      acquireLicensePage: `${SITE.url}/kebijakan-situs/`,
      creditText: "Optikal Bahari",
      creator: { "@type": "Organization", name: "Optikal Bahari", url: SITE.url },
      inLanguage: "id-ID",
    }],
  };
}

export function organizationSchema(opts: { description?: string | null; image?: string | null }) {
  return {
    "@context": "http://schema.org",
    "@type": "Organization",
    image: opts.image || ".jpg",
    url: SITE.url,
    sameAs: SITE.sameAs,
    logo: {
      "@type": "ImageObject",
      url: "https://assets.optikalbahari.com/image/upload/dpr_auto,f_png,q_auto/v1/icons/optikalbahari?_a=BACJ3SGT.png",
      width: 600,
      height: 60,
    },
    name: "Optikal Bahari",
    description: opts.description ?? "",
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jalan Bendungan Jago No.447",
      addressLocality: "Utan Panjang, Kemayoran",
      addressRegion: "Jakarta Pusat",
      addressCountry: "ID",
      postalCode: "10650",
    },
  };
}

export function breadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
  };
}

export function legacyPageSchemas(opts: {
  title: string;
  description?: string | null;
  ogDescription?: string | null;
  canonical: string;
  image?: string | null;
  dateCreated?: string | null;
  breadcrumbs: Array<{ name: string; url: string }>;
  includeImageObject?: boolean;
}) {
  const schemaImage = opts.image ? cloudinarySchemaImage(opts.image) : null;
  const scripts: any[] = [];
  scripts.push(webPageSchema({ title: opts.title, description: opts.description, dateCreated: opts.dateCreated }));
  scripts.push(faqSchema());
  if (opts.includeImageObject !== false && schemaImage) {
    scripts.push(imageObjectGraphSchema({ title: opts.title, description: opts.description ?? "", image: schemaImage, uploadDate: opts.dateCreated ? new Date(opts.dateCreated).toISOString() : "" }));
  }
  scripts.push(opticianSchema());
  scripts.push(organizationSchema({ description: opts.description ? ` ${opts.description}` : "", image: schemaImage || ".jpg" }));
  scripts.push(productSchema());
  scripts.push(localBusinessSchema());
  scripts.push(breadcrumbSchema(opts.breadcrumbs));
  scripts.push(websiteSchema());
  return scripts;
}

export function legacyNotFoundSchemas(opts: { title: string; description?: string | null; canonical: string }) {
  return [
    webPageSchema({ title: opts.title, description: opts.description }),
    faqSchema(),
    opticianSchema(),
    organizationSchema({ description: opts.description ? ` ${opts.description}` : "", image: ".jpg" }),
    productSchema(),
    localBusinessSchema(),
    breadcrumbSchema([
      { name: "Optikal Bahari", url: `${SITE.url}/` },
      { name: `${opts.title} `, url: `${SITE.url}/404.html` },
    ]),
    websiteSchema(),
  ];
}
