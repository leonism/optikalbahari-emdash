import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";

const read = (path) => readFile(path, "utf8");
const mustExist = async (path) => access(path);

const sourceRedirects = await read("migration/redirects-source.txt");
const supplementalRedirects = await read("migration/redirects-supplemental.txt");
const publicRedirects = await read("public/_redirects");
const expectedRedirects = sourceRedirects + (sourceRedirects.endsWith("\n") || !supplementalRedirects ? "" : "\n") + supplementalRedirects;
assert.equal(publicRedirects, expectedRedirects, "public/_redirects must preserve every legacy rule and append only reviewed supplemental rules");

const headers = await read("public/_headers");
assert.match(headers, /Cache-Control: public, max-age=0, must-revalidate/);
assert.match(headers, /Cache-Control: public, max-age=31536000, immutable/);
assert.match(headers, /Content-Type: application\/json/);
assert.match(headers, /Content-Type: application\/linkset\+json/);

const rules = publicRedirects
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith("#"))
  .map((line) => line.split(/\s+/));

function destinationFor(pathname) {
  for (const [source, destination] of rules) {
    const wildcard = source.indexOf("*");
    if (wildcard === -1 && source === pathname) return destination;
    if (wildcard === -1) continue;

    const prefix = source.slice(0, wildcard);
    const suffix = source.slice(wildcard + 1);
    if (pathname.startsWith(prefix) && pathname.endsWith(suffix)) {
      const remainder = pathname.slice(
        prefix.length,
        suffix ? pathname.length - suffix.length : undefined,
      );
      return destination.replace(":splat", remainder);
    }
  }
  return null;
}

assert.equal(
  destinationFor("/jenis-tipe-lensa-kacamata-terbaik"),
  "/jenis-tipe-lensa-kacamata-terbaik/",
);
assert.equal(
  destinationFor("/optik-mata-terdekat"),
  "/kenapa-optikal-bahari/",
);
assert.equal(
  destinationFor("/posts/posts/page/2/index.html"),
  "/posts/",
);
assert.equal(destinationFor("/posts/posts/anything"), "/posts/");
assert.equal(destinationFor("/8-merk-frame-kacamata-terkenal-dunia/"), "/8-merk-kacamata-terkenal-dunia/");

const astroConfig = await read("astro.config.mjs");
assert.doesNotMatch(astroConfig, /session:\s*false/, "Astro sessions must remain enabled for EmDash admin sign-in and PAT creation");

const cloudflareConfig = await read("cloudflare.config.ts");
assert.match(cloudflareConfig, /defineConfig\(/);
assert.match(cloudflareConfig, /accountId:\s*"281c94c282b3dbbc3feaaf8705972800"/);
assert.match(cloudflareConfig, /const isStaging = isPreview \|\| mode === "staging"/);
assert.match(cloudflareConfig, /workersDev:\s*true/);
assert.match(cloudflareConfig, /previewUrls:\s*true/);
assert.match(cloudflareConfig, /observability:\s*\{/);
assert.match(cloudflareConfig, /invocationLogs:\s*true/);
assert.match(cloudflareConfig, /name:\s*isStaging\s*\?\s*"optikalbahari-emdash-staging"\s*:\s*"optikalbahari-emdash"/);
assert.match(cloudflareConfig, /name:\s*isStaging\s*\?\s*"optikalbahari-emdashcms-staging"\s*:\s*"optikalbahari-emdashcms"/);
assert.match(cloudflareConfig, /id:\s*isStaging\s*\?\s*"02db9ec8-a955-4a70-be80-13fda4d3a885"\s*:\s*"f113a341-19e1-4548-9661-8f06141d6199"/);
assert.match(cloudflareConfig, /name:\s*isStaging\s*\?\s*"optikalbahari-emdashcms-media-staging"\s*:\s*"optikalbahari-emdashcms-media"/);
assert.match(cloudflareConfig, /id:\s*isStaging\s*\?\s*"f69bdd3898624196a3a5eff94503933a"\s*:\s*"99cfd0f15dbc4dcfb078178633219e2f"/);
assert.doesNotMatch(cloudflareConfig, /optikalbahari-emdash-preview/);
assert.doesNotMatch(cloudflareConfig, /emdashcms-preview/);
assert.doesNotMatch(cloudflareConfig, /previewUrl/);
assert.doesNotMatch(cloudflareConfig, /EMDASH_ROOMS/);
assert.match(
  cloudflareConfig,
  /EmDashRoom:\s*exports\.durableObject\(\{\s*state:\s*"deleted",?\s*\}\)/,
);
assert.match(cloudflareConfig, /SESSION/);

const middleware = await read("src/middleware.ts");
assert.match(middleware, /legacyRedirects/);
assert.match(middleware, /findLegacyRedirect/);
assert.match(middleware, /Content-Security-Policy/);
assert.match(middleware, /markdownRewriteHeader/);
assert.match(middleware, /X-Robots-Tag/);
assert.match(middleware, /EMDASH_SITE_URL/);
assert.match(middleware, /cloudflare:workers/);

const productionRobots = await read("migration/robots-production.txt");
assert.doesNotMatch(productionRobots, /\{\{\s*site\.url\s*\}\}/);
assert.match(productionRobots, /Sitemap: https:\/\/www\.optikalbahari\.com\/sitemap\.xml/);
assert.match(productionRobots, /Content-Signal: search=yes,ai-train=no/);
const robotsRoute = await read("src/pages/robots.txt.ts");
assert.match(robotsRoute, /EMDASH_SITE_URL/);
assert.match(robotsRoute, /cloudflare:workers/);
assert.ok(robotsRoute.includes("Disallow: /\\n"), "Preview robots policy must disallow crawling");

const markdownEndpoint = await read("src/pages/[slug]/index.md.ts");
assert.match(markdownEndpoint, /X-Markdown-Tokens/);
const homepageMarkdownEndpoint = await read("src/pages/index.md.ts");
assert.match(homepageMarkdownEndpoint, /X-Markdown-Tokens/);

const requiredFiles = [
  "public/_redirects",
  "public/_headers",
  "public/CNAME",
  "public/favicon.ico",
  "public/google0c190acaa31b5633.html",
  "public/google4916a5a4d16ee0e6.html",
  "public/llms.txt",
  "public/llms-full.txt",
  "migration/robots-production.txt",
  "src/pages/robots.txt.ts",
  "public/.well-known/agent-card.json",
  "public/.well-known/agent-skills/index.json",
  "public/.well-known/agent-skills/index.schema.json",
  "public/.well-known/api-catalog",
  "public/.well-known/http-message-signatures-directory",
  "public/.well-known/mcp/server-card.json",
];

for (const file of requiredFiles) await mustExist(file);

console.log(
  "Stage 4 parity checks passed: " +
    rules.length +
    " redirect rules including reviewed supplemental rules and " +
    requiredFiles.length +
    " static parity files verified.",
);
