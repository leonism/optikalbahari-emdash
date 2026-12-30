const CICILAN_FALLBACK_IMAGE =
  "https://assets.optikalbahari.com/image/upload/c_limit,dpr_auto,e_sharpen:60,f_avif,h_450,q_auto:eco,w_800/v1/posts/malay-hijab-01/malay-hijab-01?_a=BACJ3SGT";
const DEFAULT_FALLBACK_IMAGE =
  "https://assets.optikalbahari.com/image/upload/c_limit,dpr_auto,e_sharpen:60,f_avif,h_450,q_auto:eco,w_800/v1/posts/hijabi-girls-01/kacamata-untuk-hijabers-014?_a=BACJ3SGT";

export function formatPostDate(data: any): string {
  const raw =
    data?.published_at_override ||
    data?.publishedAt ||
    data?.published_at ||
    data?.updatedAt ||
    data?.updated_at;
  if (!raw) return "";
  try {
    return new Date(raw).toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

export function getPostReadingMinutes(post: any): number {
  const blocks = post?.data?.content || [];
  const text = Array.isArray(blocks)
    ? blocks
        .map((block: any) =>
          (block?.children || []).map((child: any) => child?.text || "").join(" "),
        )
        .join(" ")
    : "";
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function resolvePostImage(post: any): string {
  const data = post?.data || {};
  const contentBlocks = Array.isArray(data.content) ? data.content : [];
  const firstContentImage = contentBlocks
    .find((block: any) => block?._type === "image")?.asset?.url ||
    contentBlocks.find((block: any) => block?._type === "image")?.url ||
    contentBlocks.find((block: any) => block?._type === "image")?.src;
  const featuredImage =
    data.featured_image?.src ||
    data.featured_image?.url ||
    data.featured_image?.asset?.url ||
    (typeof data.featured_image === "string" ? data.featured_image : "") ||
    data.background?.src ||
    data.background?.asset?.url ||
    data.background ||
    firstContentImage ||
    "";

  if (featuredImage) return featuredImage;
  if (String(post?.id || "").includes("cicilan")) return CICILAN_FALLBACK_IMAGE;
  return DEFAULT_FALLBACK_IMAGE;
}
