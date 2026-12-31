export const prerender = false;

import type { APIRoute } from "astro";
import { getEmDashCollection } from "emdash";

type ReviewData = {
  reviewer_name?: string;
  source_review_id?: string;
  reviewer_photo_url?: string;
  review_text?: string;
  rating?: number;
  published_at_source?: string;
  review_url?: string;
  review_photos?: unknown;
  owner_response?: string;
};

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function asPhotos(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((v): v is string => typeof v === "string" && /^https?:\/\//.test(v));
}

export const GET: APIRoute = async () => {
  try {
    const { entries } = await getEmDashCollection("reviews", {
      status: "published",
      limit: 1000,
      orderBy: { created_at: "desc" },
    });

    const items = entries.map((entry) => {
      const d = (entry.data || {}) as ReviewData;
      return {
        name: asString(d.reviewer_name) || "Google reviewer",
        reviewId: asString(d.source_review_id) || entry.id,
        reviewerPhotoUrl: asString(d.reviewer_photo_url),
        text: asString(d.review_text),
        stars: Math.max(0, Math.min(5, Math.trunc(Number(d.rating || 0)))),
        publishedAtDate: asString(d.published_at_source),
        reviewUrl: asString(d.review_url),
        reviewImageUrls: asPhotos(d.review_photos),
        responseFromOwnerText: asString(d.owner_response),
        totalScore: 0,
      };
    });

    items.sort((a, b) => (Date.parse(b.publishedAtDate) || 0) - (Date.parse(a.publishedAtDate) || 0));
    const avg = items.length ? items.reduce((s, r) => s + (Number(r.stars) || 0), 0) / items.length : 5;
    const totalScore = Number(avg.toFixed(1));
    for (const item of items) item.totalScore = totalScore;

    return Response.json(items, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("[reviews] failed to load published reviews", error);
    return Response.json({ error: "Failed to load reviews" }, { status: 500, headers: { "Cache-Control": "no-store" } });
  }
};
