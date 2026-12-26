import assert from "node:assert/strict";
import https from "node:https";

const baseUrl = process.env.PREVIEW_URL;
const clientId = process.env.CF_ACCESS_CLIENT_ID;
const clientSecret = process.env.CF_ACCESS_CLIENT_SECRET;
assert.ok(baseUrl, "PREVIEW_URL is required");

const base = new URL(baseUrl);
const accessHeaders =
  clientId && clientSecret
    ? {
        "CF-Access-Client-Id": clientId,
        "CF-Access-Client-Secret": clientSecret,
      }
    : {};

async function get(path, extraHeaders = {}, redirect = "follow") {
  const response = await fetch(new URL(path, base), {
    method: "GET",
    redirect,
    headers: { ...accessHeaders, ...extraHeaders },
    signal: AbortSignal.timeout(15000),
  });
  return { response, body: await response.text() };
}

function rawHeaders(path) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, base);
    assert.equal(url.origin, base.origin, "Smoke tests must not send Access credentials off-origin");
    const request = https.request(
      url,
      {
        method: "GET",
        headers: { ...accessHeaders, "Accept-Encoding": "br, gzip" },
      },
      (response) => {
        response.resume();
        response.on("end", () =>
          resolve({
            status: response.statusCode ?? 0,
            headers: response.headers,
          }),
        );
      },
    );
    request.setTimeout(15000, () => request.destroy(new Error("Preview request timed out: " + path)));
    request.on("error", reject);
    request.end();
  });
}

function header(response, name) {
  return response.headers.get(name);
}

const checks = [];
const passed = (name) => checks.push(name);

const { response: home, body: html } = await get("/");
assert.equal(home.status, 200, "Homepage must return HTTP 200");
assert.match(header(home, "content-type") ?? "", /text\/html/i);
if (/Log in to All Workers|Sign in .*Cloudflare Access/i.test(html)) {
  throw new Error("Preview homepage is still gated by Cloudflare Access. Update CF_ACCESS_CLIENT_SECRET to match the configured preview service-token client ID.");
}
assert.match(header(home, "strict-transport-security") ?? "", /max-age=31536000/i);
assert.equal(header(home, "x-frame-options"), "SAMEORIGIN");
assert.equal(header(home, "x-content-type-options"), "nosniff");
assert.match(header(home, "content-security-policy") ?? "", /default-src 'self'/);
assert.match(header(home, "cache-control") ?? "", /max-age=0.*must-revalidate/i);
assert.match(header(home, "vary") ?? "", /accept/i);
assert.match(header(home, "x-robots-tag") ?? "", /noindex/i);
passed("homepage HTML, security headers, cache policy, Vary: Accept, and preview noindex");

const { response: robots, body: robotsBody } = await get("/robots.txt");
assert.equal(robots.status, 200, "robots.txt must return HTTP 200");
assert.match(header(robots, "content-type") ?? "", /text\/plain/i);
assert.match(robotsBody, /User-agent: \*\s+Disallow: \//);
assert.doesNotMatch(robotsBody, /\{\{|---/);
assert.match(header(robots, "x-robots-tag") ?? "", /noindex/i);

for (const path of ["/llms.txt", "/llms-full.txt"]) {
  const { response, body } = await get(path);
  assert.equal(response.status, 200, path + " must return HTTP 200");
  assert.ok(body.length > 0, path + " must not be empty");
}
passed("preview robots exclusion and LLM discovery files");

for (const path of ["/sitemap.xml", "/sitemap-images.xml"]) {
  const { response, body } = await get(path);
  assert.equal(response.status, 200, path + " must return HTTP 200");
  assert.match(header(response, "content-type") ?? "", /application\/xml/i);
  assert.match(body, /^\s*<\?xml/);
  assert.match(body, /<urlset\b/);
  assert.match(body, /<\/urlset>/);
}
passed("valid XML sitemap and image sitemap");

for (const [path, expectedType] of [
  ["/.well-known/agent-card.json", /application\/json/i],
  ["/.well-known/oauth-protected-resource", /application\/json/i],
  ["/.well-known/mcp/server-card.json", /application\/json/i],
  ["/.well-known/api-catalog", /application\/linkset\+json/i],
]) {
  const { response, body } = await get(path);
  assert.equal(response.status, 200, path + " must return HTTP 200");
  assert.match(header(response, "content-type") ?? "", expectedType);
  assert.doesNotThrow(() => JSON.parse(body), path + " must contain valid JSON");
}
passed("required .well-known resources and content types");

let adminFailure = null;
const { response: admin, body: adminHtml } = await get("/_emdash/admin");
if (admin.status !== 200) {
  adminFailure = "EmDash admin returned HTTP " + admin.status;
} else if (!/text\/html/i.test(header(admin, "content-type") ?? "")) {
  adminFailure = "EmDash admin did not return HTML.";
} else if (/Log in to All Workers|Sign in .*Cloudflare Access/i.test(adminHtml)) {
  adminFailure = "EmDash admin is still gated by Cloudflare Access. Update CF_ACCESS_CLIENT_SECRET for the authorized preview service token.";
} else {
  passed("EmDash admin route");
}

const { response: markdown, body: markdownBody } = await get("/", {
  Accept: "text/markdown",
});
assert.equal(markdown.status, 200, "Markdown homepage must return HTTP 200");
assert.match(header(markdown, "content-type") ?? "", /text\/markdown/i);
assert.equal(header(markdown, "x-markdown-tokens"), "true");
assert.ok(markdownBody.length > 0);
assert.match(header(markdown, "vary") ?? "", /accept/i);
passed("Markdown content negotiation and token header");

for (const [path, destination] of [
  ["/jenis-tipe-lensa-kacamata-terbaik", "/jenis-tipe-lensa-kacamata-terbaik/"],
  ["/posts/posts/example", "/posts/"],
]) {
  const { response } = await get(path, {}, "manual");
  assert.equal(response.status, 301, path + " must return HTTP 301");
  assert.equal(new URL(header(response, "location") ?? "", base).pathname, destination);
}
passed("legacy exact and wildcard SSR redirects");

function sameOriginAsset(regex) {
  for (const match of html.matchAll(regex)) {
    const candidate = match[1];
    const url = new URL(candidate, base);
    if (url.origin === base.origin) return url.pathname + url.search;
  }
  return null;
}

const cssPath = sameOriginAsset(/href=["']([^"']+\.css(?:\?[^"']*)?)["']/gi);
const jsPath = sameOriginAsset(/src=["']([^"']+\.js(?:\?[^"']*)?)["']/gi);
assert.ok(cssPath, "Homepage must reference a same-origin CSS asset");
assert.ok(jsPath, "Homepage must reference a same-origin JavaScript asset");

for (const [kind, path] of [["CSS", cssPath], ["JavaScript", jsPath]]) {
  const result = await rawHeaders(path);
  assert.equal(result.status, 200, kind + " asset must return HTTP 200");
  assert.match(String(result.headers["content-encoding"] ?? ""), /br|gzip/i);
  assert.match(String(result.headers["cache-control"] ?? ""), /immutable/i);
}
const htmlEncoding = await rawHeaders("/");
assert.equal(htmlEncoding.status, 200);
assert.match(String(htmlEncoding.headers["content-encoding"] ?? ""), /br|gzip/i);
passed("HTML, CSS, and JavaScript compression plus immutable asset caching");

console.log("Stage 4 preview smoke checks:");
for (const check of checks) console.log("- " + check);
if (adminFailure) throw new Error(adminFailure);
