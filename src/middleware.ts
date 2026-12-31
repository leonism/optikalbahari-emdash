import { defineMiddleware } from "astro:middleware";
import { env } from "cloudflare:workers";
import { decodeSlug, getEmDashEntry } from "emdash";
import legacyRedirects from "@migration/redirects-source.txt?raw";

type RedirectRule = {
  source: string;
  destination: string;
  status: number;
};

const redirectRules: RedirectRule[] = legacyRedirects
  .split(/\r?\n/)
  .flatMap((line) => {
    const normalized = line.trim();
    if (!normalized || normalized.startsWith("#")) return [];

    const [source, destination, status] = normalized.split(/\s+/);
    if (!source?.startsWith("/") || !destination) return [];

    return [{
      source,
      destination,
      status: Number(status) || 301,
    }];
  });

const reservedSlugs = new Set([
  "posts",
  "pages",
  "category",
  "tag",
  "search",
  "api",
  "rss.xml",
  "404",
  "sitemap.xml",
  "sitemap-images.xml",
  "robots.txt",
  "llms.txt",
  "llms-full.txt",
]);

const markdownRewriteHeader = "x-optikal-markdown-rewrite";

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self' https://*.google.com https://*.google.co.id",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://*.googletagmanager.com https://www.google-analytics.com https://maps.googleapis.com https://widgets.sociablekit.com https://static.cloudflareinsights.com https://cdn.jsdelivr.net https://analytics.ahrefs.com https://media-library.cloudinary.com https://media-editor.cloudinary.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://*.cloudinary.com",
  "img-src 'self' data: https://assets.optikalbahari.com https://res.cloudinary.com https://*.google-analytics.com https://*.analytics.google.com https://stats.g.doubleclick.net https://www.googletagmanager.com https://maps.gstatic.com https://maps.googleapis.com https://*.ggpht.com https://www.google.com https://www.google.co.id https://*.sociablekit.com https://*.googleusercontent.com",
  "font-src 'self' data: https://fonts.gstatic.com https://ka-f.fontawesome.com https://*.cloudinary.com",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.google.com https://*.google.co.id https://stats.g.doubleclick.net https://maps.googleapis.com https://*.sociablekit.com https://*.cloudflareinsights.com https://cloudflareinsights.com https://analytics.ahrefs.com https://api.cloudinary.com https://*.cloudinary.com",
  "frame-src 'self' https://www.google.com https://www.googletagmanager.com https://widgets.sociablekit.com https://*.cloudinary.com https://cloudinary.com",
  "upgrade-insecure-requests",
].join("; ");

function findLegacyRedirect(pathname: string) {
  for (const rule of redirectRules) {
    const wildcardIndex = rule.source.indexOf("*");

    if (wildcardIndex === -1) {
      if (pathname === rule.source) {
        return { destination: rule.destination, status: rule.status };
      }
      continue;
    }

    const prefix = rule.source.slice(0, wildcardIndex);
    const suffix = rule.source.slice(wildcardIndex + 1);
    if (!pathname.startsWith(prefix) || !pathname.endsWith(suffix)) continue;

    const remainder = pathname.slice(
      prefix.length,
      suffix ? pathname.length - suffix.length : undefined,
    );

    return {
      destination: rule.destination.replace(":splat", remainder),
      status: rule.status,
    };
  }

  return null;
}

function acceptsMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;

  return acceptHeader.split(",").some((item) => {
    const [mediaType, ...parameters] = item.trim().split(";");
    if (mediaType.toLowerCase() !== "text/markdown") return false;

    const quality = parameters
      .map((parameter) => parameter.trim())
      .find((parameter) => parameter.startsWith("q="));

    return !quality || Number(quality.slice(2)) > 0;
  });
}

function markdownSlugFromPath(pathname: string): string | null {
  if (pathname === "/") return "";
  if (pathname.startsWith("/_emdash/") || pathname.startsWith("/api/")) {
    return null;
  }

  let rawSlug: string;
  if (pathname.endsWith("/")) {
    rawSlug = pathname.slice(1, -1);
  } else if (pathname.endsWith(".html")) {
    rawSlug = pathname.slice(1, -".html".length);
  } else {
    return null;
  }

  if (!rawSlug || rawSlug.includes("/")) return null;

  const slug = decodeSlug(rawSlug);
  if (!slug || reservedSlugs.has(slug)) return null;

  return slug;
}

function appendVaryAccept(headers: Headers) {
  const vary = headers.get("Vary");
  if (vary === "*") return;

  const values = new Set(
    (vary ?? "")
      .split(",")
      .map((value) => value.trim().toLowerCase())
      .filter(Boolean),
  );

  if (!values.has("accept")) {
    headers.append("Vary", "Accept");
  }
}

function addHomepageLinks(headers: Headers) {
  const links = [
    '</llms.txt>; rel="service-doc"',
    '</sitemap.xml>; rel="sitemap"',
    '</.well-known/api-catalog>; rel="api-catalog"',
    '</.well-known/oauth-protected-resource>; rel="service-desc"',
    '</.well-known/agent-card.json>; rel="agent-card"',
    '</.well-known/agent-skills/index.json>; rel="agent-skills"',
  ];

  for (const link of links) headers.append("Link", link);
}

const GOOGLE_VERIFICATIONS: Record<string, string> = {
  '/google0c190acaa31b5633.html': 'google-site-verification: google0c190acaa31b5633.html',
  '/google4916a5a4d16ee0e6.html': 'google-site-verification: google4916a5a4d16ee0e6.html',
};

export const onRequest = defineMiddleware(async (context, next) => {
  const { request, url } = context;
  const verification = GOOGLE_VERIFICATIONS[url.pathname];
  if (verification) {
    return new Response(verification, { status: 200, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  }

  const redirect = findLegacyRedirect(url.pathname);
  if (redirect) {
    const target = new URL(redirect.destination, url);
    if (!target.search && url.search) target.search = url.search;

    return new Response(null, {
      status: redirect.status,
      headers: { Location: target.toString() },
    });
  }

  if (
    !request.headers.has(markdownRewriteHeader) &&
    ["GET", "HEAD"].includes(request.method) &&
    acceptsMarkdown(request.headers.get("Accept"))
  ) {
    const slug = markdownSlugFromPath(url.pathname);
    if (slug !== null) {
      try {
        let hasMarkdownRoute = slug === "";
        if (slug) {
          let lookup = await getEmDashEntry("pages", slug);
          if (lookup.error) throw lookup.error;

          if (!lookup.entry) {
            lookup = await getEmDashEntry("posts", slug);
            if (lookup.error) throw lookup.error;
          }
          hasMarkdownRoute = !!lookup.entry;
        }

        if (hasMarkdownRoute) {
          const markdownPath = slug
            ? "/" + encodeURIComponent(slug) + "/index.md"
            : "/index.md";
          const markdownUrl = new URL(markdownPath + url.search, url);
          const rewrittenRequest = new Request(markdownUrl, request);
          rewrittenRequest.headers.set(markdownRewriteHeader, "1");

          return context.rewrite(rewrittenRequest);
        }
      } catch (error) {
        // Preserve the normal HTML response if content lookup for negotiation fails.
        console.error("[middleware] Markdown negotiation lookup failed", error);
      }
    }
  }

  const response = await next();
  const headers = new Headers(response.headers);
  appendVaryAccept(headers);
  const runtimeEnv = env as unknown as { EMDASH_SITE_URL?: string };
  const isPreview =
    typeof runtimeEnv.EMDASH_SITE_URL === "string" &&
    runtimeEnv.EMDASH_SITE_URL.length > 0;
  if (isPreview) headers.set("X-Robots-Tag", "noindex, nofollow");

  const contentType = headers.get("content-type") ?? "";
  if (contentType.toLowerCase().includes("text/html")) {
    headers.set(
      "Strict-Transport-Security",
      "max-age=31536000; includeSubDomains; preload",
    );
    headers.set("X-Frame-Options", "SAMEORIGIN");
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    headers.set(
      "Permissions-Policy",
      "geolocation=(), microphone=(), camera=()",
    );
    if (!headers.has("Cache-Control")) {
      headers.set("Cache-Control", "public, max-age=0, must-revalidate");
    }
    headers.delete("X-Powered-By");

    // EmDash applies a restrictive default CSP to admin pages. The dedicated
    // Cloudinary workspace needs its vendor scripts, frames, assets and API
    // connections, so apply the existing allowlist only to this one admin route.
    const isCloudinaryWorkspace =
      url.pathname === "/_emdash/admin/media" ||
      url.pathname.startsWith(
        "/_emdash/admin/plugins/cloudinary-media-tools/",
      );
    if (isCloudinaryWorkspace) {
      headers.set("Content-Security-Policy", contentSecurityPolicy);
    } else if (!url.pathname.startsWith("/_emdash/")) {
      headers.set("Content-Security-Policy", contentSecurityPolicy);
    }

    if (url.pathname === "/" || url.pathname === "/index.html") {
      addHomepageLinks(headers);
    }
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
});
