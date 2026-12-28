import type { APIRoute } from "astro";
import { getSiteSettings } from "emdash";
import { resolveBlogSiteIdentity } from "../utils/site-identity";
import { SITE } from "../utils/seo";

const services: Array<[string, string]> = [
  ["Periksa Mata Gratis", "/periksa-mata-gratis/"],
  ["Kacamata Cicilan", "/kacamata-cicilan/"],
  ["Koleksi Frame dan Lensa", "/kacamata-murah/"],
  ["Lokasi Optikal Bahari", "/lokasi/"],
];

export const GET: APIRoute = async () => {
  let settings: any;
  try {
    settings = await getSiteSettings();
  } catch (error) {
    console.error("[index.md] site settings lookup failed", error);
  }

  const identity = resolveBlogSiteIdentity(settings);
  const title = identity.siteTitle || SITE.name;
  const description =
    identity.siteTagline ||
    "Optikal Bahari menyediakan pemeriksaan mata gratis, kacamata cicilan 0%, serta pilihan frame dan lensa di Kemayoran, Jakarta Pusat.";

  const serviceLinks = services
    .map(([label, href]) => "- [" + label + "](" + (import.meta.env.SITE_URL || import.meta.env.EMDASH_SITE_URL || "https://v2.optikalbahari.com").replace(/\/$/, "") + href + ")")
    .join("\n");

  const markdown = [
    "---",
    "title: " + JSON.stringify(title),
    "description: " + JSON.stringify(description),
    "lang: id-ID",
    "url: " + (import.meta.env.SITE_URL || import.meta.env.EMDASH_SITE_URL || "https://v2.optikalbahari.com").replace(/\/$/, "") + "/",
    "---",
    "",
    "# " + title,
    "",
    description,
    "",
    "## Layanan",
    "",
    serviceLinks,
    "",
    "## Informasi lokasi",
    "",
    "Jl. Bend. Jago No.447, Kemayoran, Jakarta Pusat.",
    "Telepon/WhatsApp: +62 819-3223-5445.",
    "Jam operasional: setiap hari, 09.00–21.00 WIB.",
    "",
    "Website: " + (import.meta.env.SITE_URL || import.meta.env.EMDASH_SITE_URL || "https://v2.optikalbahari.com").replace(/\/$/, "") + "/",
    "",
  ].join("\n");

  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "X-Markdown-Tokens": "true",
      "Vary": "Accept",
    },
  });
};
