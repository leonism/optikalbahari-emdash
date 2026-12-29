globalThis.process ??= {};
globalThis.process.env ??= {};
import { k as defineMiddleware, t as sequence } from "./chunks/sequence_BGAV426n.mjs";
import { a as markDraftAccess, i as applyEmDashContentSecurityPolicy, t as onRequest$7 } from "./chunks/middleware_DPtGYopz.mjs";
import { env } from "cloudflare:workers";
import { t as decodeSlug } from "./chunks/slugify-Dtb-uML2_Bj89SNJD.mjs";
import { i as getEmDashEntry } from "./chunks/query_10-vWKdV.mjs";
import { n as getRequestContext, r as runWithContext } from "./chunks/request-context_C2ticOgw.mjs";
import { t as after } from "./chunks/after-C3fg9Hyh_DqZAfp96.mjs";
import { n as peekRequestCache } from "./chunks/request-cache-BYMs-BGX_gcExNyCq.mjs";
import { i as stripBasePath } from "./chunks/public-url-CSExTYxe_C0VpJ1xJ.mjs";
import { t as isSiteRelativeDestination } from "./chunks/destination-AckaY8QI_Dq6_J6Dd.mjs";
import { r as isTerminalStatus } from "./chunks/status-YNeMN6hW_C4-UDcCB.mjs";
import { t as RedirectRepository } from "./chunks/redirect-B8EFXtwZ_C_WHDdht.mjs";
import { n as siteSettingsVersionQuery, t as normalizeSiteSettingsVersion } from "./chunks/version-JTdqtrq-_5NIWXy_R.mjs";
import { i as matchCachedPatterns, r as loadCachedRedirects } from "./chunks/cache-DXO1SIEO_DXki_jMP.mjs";
import { n as createRedirectSource } from "./chunks/artifacts-MuTxIhBZ_Bo_Kdk7a.mjs";
import { p as getDb } from "./chunks/loader-tx8N9m3W_BLHKH3Br.mjs";
import { o as invalidateSiteSettingsSnapshot, s as peekSiteSettingsSnapshot } from "./chunks/settings_DgZQMRUJ.mjs";
import { t as config_default } from "./chunks/config_Ddj08dox.mjs";
import { t as apiError } from "./chunks/error-Cg2g6bA0_MsZasuB-.mjs";
import { t as getAuthMode } from "./chunks/mode-BBBazBDw_DqWsH15S.mjs";
import { i as markSetupComplete, n as isSetupKnownComplete, r as isSetupOnlyRoute, t as clearSetupComplete } from "./chunks/setup-state-BMkNi6_m_LVNGZU9U.mjs";
import { r as getSiteOrigin, t as getBrowserOrigin } from "./chunks/site-origin_bUPFBCB4.mjs";
import { r as getRegistryConfigInput } from "./chunks/config-BdQzFtmR_Dze15Edm.mjs";
import "./chunks/types-ndj-bYfi_DbRI2GJl.mjs";
import { i as deleteUnprefixedSessionCookie } from "./chunks/auth-cookie_C_L1qS6N.mjs";
import { f as hasScope, r as TRANSFER_SCOPES } from "./chunks/passkey_DgeaDMq_.mjs";
import { n as resolveSessionUser } from "./chunks/session-user-BhP4ddG__hL0soQe1.mjs";
import { t as checkPublicCsrf } from "./chunks/csrf-BaYzb-OZ_ZMBNNQpq.mjs";
import "./chunks/setup-complete-DPfc74yj_Dx1MpAun.mjs";
import { a as resolveOAuthToken, i as resolveApiToken } from "./chunks/api-tokens-DabbhhyQ_Don09Fma.mjs";
import "./chunks/start-user-session-Ctpkf_at_BFIyOmL7.mjs";
import "./chunks/browser_B86sym2S.mjs";
import "./chunks/dist_D1hTyQAw.mjs";
import { t as createKyselyAdapter } from "./chunks/kysely_DAeWrDcy.mjs";
import { a as readSiteWriteFence, o as recordSiteWrite } from "./chunks/fence-CJJNUEum_ln52j0Fw.mjs";
import { a as resolveSecretsCached } from "./chunks/secrets-DD0Q8LdL_mgIcdn5C.mjs";
import { d as matchInternalMediaKey } from "./chunks/image-endpoint_CY_KIuS6.mjs";
import { n as parseContentId, r as verifyPreviewToken } from "./chunks/tokens-CtoMDKOS_v-1JZSZp.mjs";
import { t as escapeHtml } from "./chunks/escape-Dqc0-mV6_Cd89lsNg.mjs";
import { n as generateVisualEditingActionToken, t as VISUAL_ACTION_TOKEN_INVALID } from "./chunks/action-token-BvqpqSsY_fXLPJwaK.mjs";
// src/middleware.ts
var redirectRules = "# --- 1. SPESIFIK & TRAILING SLASH (PERFORMA TERTINGGI) ---\n# Aturan spesifik wajib ditaruh paling atas agar tidak terkena dampak wildcard.\n\n# Fix Typo Spasi & URL Aneh dari Log\n/mengenal-lebih-dekat-jenis-lensa-progresif-untuk-penderita-presbiopia /mengenal-lebih-dekat-jenis-lensa-progresif-untuk-penderita-presbiopia/ 301\n/jenis-tipe-lensa-kacamata-terbaikokasi /lokasi/ 301\n/www.optikalbahari.com/profil /profil/ 301\n\n# Penyeragaman Slash (Deduped)\n/jenis-tipe-lensa-kacamata-terbaik       /jenis-tipe-lensa-kacamata-terbaik/       301\n/8-merk-kacamata-terkenal-dunia          /8-merk-kacamata-terkenal-dunia/          301\n/kacamata-retro-kembali-populer          /kacamata-retro-kembali-populer/          301\n/tips-kacamata-gaya-rambut               /tips-kacamata-gaya-rambut/               301\n/tips-kacamata                           /tips-kacamata/                           301\n/optik-periksa-mata-gratis-terdekat      /optik-periksa-mata-gratis-terdekat/      301\n/cara-merawat-menjaga-kacamata           /cara-merawat-menjaga-kacamata/           301\n/toko-kacamata                           /toko-kacamata/                           301\n/lokasi                                  /lokasi/                                  301\n/tips-kacamata-pemula-nyaman-dipakai     /tips-kacamata-pemula-nyaman-dipakai/     301\n/kacamata-cicilan                        /kacamata-cicilan/                        301\n/kredit-kacamata-terdekat                /kredit-kacamata-terdekat/                301\n/testimoni                               /testimoni/                               301\n/periksa-mata                            /periksa-mata/                            301\n/optikal-bahari-kjp-kartu-jakarta-pintar /optikal-bahari-kjp-kartu-jakarta-pintar/ 301\n/profil                                  /profil/                                  301\n/periksa-mata-di-optik                   /periksa-mata-di-optik/                   301\n/kacamata-minus-trendy-kekinian          /kacamata-minus-trendy-kekinian/          301\n/periksa-mata-gratis                     /periksa-mata-gratis/                     301\n/rekomendasi-optik-di-jakarta            /rekomendasi-optik-di-jakarta/            301\n/style-kacamata-bulat-selebriti-korea-selatan /style-kacamata-bulat-selebriti-korea-selatan/ 301\n/keuntungan-kacamata-gaya-penampilan     /keuntungan-kacamata-gaya-penampilan/     301\n/optik-kemayoran                         /optik-kemayoran/                         301\n/optik-kacamata-kjp-kartu-jakarta-pintar /optik-kacamata-kjp-kartu-jakarta-pintar/ 301\n/5-tanda-sudah-waktunya-kamu-ganti-lensa-kacamata /5-tanda-sudah-waktunya-kamu-ganti-lensa-kacamata/ 301\n/gaya-kacamata-thug-life                 /gaya-kacamata-thug-life/                 301\n/periksa-mata-terdekat-gratis-kemayoran  /periksa-mata-terdekat-gratis-kemayoran/  301\n/tips-kacamata-untuk-wajah-bulat         /tips-kacamata-untuk-wajah-bulat/         301\n/optik-terbaik-di-jakarta                /optik-terbaik-di-jakarta/                301\n/optik-terdekat                          /optik-terdekat/                          301\n/kenapa-optikal-bahari                   /kenapa-optikal-bahari/                   301\n/periksa-mata-terdekat                   /periksa-mata-terdekat/                   301\n/tips-trik-kacamata                      /tips-trik-kacamata/                      301\n/kacamata-anti-radiasi-matahari-gadget   /kacamata-anti-radiasi-matahari-gadget/   301\n/optik-murah-kemayoran                   /optik-murah-kemayoran/                   301\n/kebijakan-situs                         /kebijakan-situs/                         301\n/anti-lensa-blue-ray-optik-bahari        /anti-lensa-blue-ray-optik-bahari/        301\n/posts                                   /posts/                                   301\n/posts/index.html                        /posts/                                   301\n/kacamata-k-ion-nano                     /kacamata-k-ion-nano/                     301\n/kontak                                  /kontak/                                  301\n/kacamata-jelly                          /kacamata-jelly/                          301\n/tren-kacamata-kekinian-penampilan-stylish /tren-kacamata-kekinian-penampilan-stylish/ 301\n/model-kacamata                          /model-kacamata/                          301\n/kemayoran                               /kemayoran/                               301\n/periksa-mata-kemayoran                  /periksa-mata-kemayoran/                  301\n/lensa-photocromic-optik-bahari          /lensa-photocromic-optik-bahari/          301\n/kacamata-murah-jakarta                  /kacamata-murah-jakarta/                  301\n/kacamata-murah-di-jakarta               /kacamata-murah-di-jakarta/               301\n/melihat-ke-masa-depan-seperti-apa-industri-kacamata-dalam-10-tahun /melihat-ke-masa-depan-seperti-apa-industri-kacamata-dalam-10-tahun/ 301\n/perawatan-kacamata-anak                 /perawatan-kacamata-anak/                 301\n\n# --- 2. SEO KEYWORDS & LEGACY (Deduped) ---\n# Mengarahkan keyword lama ke halaman landing utama\n\n/optik-mata-terdekat                     /kenapa-optikal-bahari/                   301\n/toko-kacamata-terdekat                  /kenapa-optikal-bahari/                   301\n/optik-kacamata-terdekat                 /kenapa-optikal-bahari/                   301\n\n# --- 3. FIX BROKEN JEKYLL PATHS (WILDCARD) ---\n# Aturan ini ditaruh di bawah karena menggunakan wildcard/patterns\n\n/posts/posts/page/2/index.html           /posts/                                    301\n/posts/posts/* /posts/                                    301\n".split(/\r?\n/).flatMap((line) => {
	const normalized = line.trim();
	if (!normalized || normalized.startsWith("#")) return [];
	const [source, destination, status] = normalized.split(/\s+/);
	if (!source?.startsWith("/") || !destination) return [];
	return [{
		source,
		destination,
		status: Number(status) || 301
	}];
});
var reservedSlugs = /* @__PURE__ */ new Set([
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
	"llms-full.txt"
]);
var markdownRewriteHeader = "x-optikal-markdown-rewrite";
var contentSecurityPolicy = [
	"default-src 'self'",
	"base-uri 'self'",
	"form-action 'self' https://*.google.com https://*.google.co.id",
	"script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://*.googletagmanager.com https://www.google-analytics.com https://maps.googleapis.com https://widgets.sociablekit.com https://static.cloudflareinsights.com https://cdn.jsdelivr.net https://analytics.ahrefs.com",
	"style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
	"img-src 'self' data: https://assets.optikalbahari.com https://res.cloudinary.com https://*.google-analytics.com https://*.analytics.google.com https://stats.g.doubleclick.net https://www.googletagmanager.com https://maps.gstatic.com https://maps.googleapis.com https://*.ggpht.com https://www.google.com https://www.google.co.id https://*.sociablekit.com https://*.googleusercontent.com",
	"font-src 'self' data: https://fonts.gstatic.com https://ka-f.fontawesome.com",
	"connect-src 'self' https://*.algolia.net https://*.algolianet.com https://*.algolia.io https://*.google-analytics.com https://*.analytics.google.com https://*.google.com https://*.google.co.id https://stats.g.doubleclick.net https://maps.googleapis.com https://*.sociablekit.com https://*.cloudflareinsights.com https://cloudflareinsights.com https://analytics.ahrefs.com",
	"frame-src 'self' https://www.google.com https://www.googletagmanager.com https://widgets.sociablekit.com",
	"upgrade-insecure-requests"
].join("; ");
function findLegacyRedirect(pathname) {
	for (const rule of redirectRules) {
		const wildcardIndex = rule.source.indexOf("*");
		if (wildcardIndex === -1) {
			if (pathname === rule.source) return {
				destination: rule.destination,
				status: rule.status
			};
			continue;
		}
		const prefix = rule.source.slice(0, wildcardIndex);
		const suffix = rule.source.slice(wildcardIndex + 1);
		if (!pathname.startsWith(prefix) || !pathname.endsWith(suffix)) continue;
		const remainder = pathname.slice(prefix.length, suffix ? pathname.length - suffix.length : void 0);
		return {
			destination: rule.destination.replace(":splat", remainder),
			status: rule.status
		};
	}
	return null;
}
function acceptsMarkdown(acceptHeader) {
	if (!acceptHeader) return false;
	return acceptHeader.split(",").some((item) => {
		const [mediaType, ...parameters] = item.trim().split(";");
		if (mediaType.toLowerCase() !== "text/markdown") return false;
		const quality = parameters.map((parameter) => parameter.trim()).find((parameter) => parameter.startsWith("q="));
		return !quality || Number(quality.slice(2)) > 0;
	});
}
function markdownSlugFromPath(pathname) {
	if (pathname === "/") return "";
	if (pathname.startsWith("/_emdash/") || pathname.startsWith("/api/")) return null;
	let rawSlug;
	if (pathname.endsWith("/")) rawSlug = pathname.slice(1, -1);
	else if (pathname.endsWith(".html")) rawSlug = pathname.slice(1, -5);
	else return null;
	if (!rawSlug || rawSlug.includes("/")) return null;
	const slug = decodeSlug(rawSlug);
	if (!slug || reservedSlugs.has(slug)) return null;
	return slug;
}
function appendVaryAccept(headers) {
	const vary = headers.get("Vary");
	if (vary === "*") return;
	if (!new Set((vary ?? "").split(",").map((value) => value.trim().toLowerCase()).filter(Boolean)).has("accept")) headers.append("Vary", "Accept");
}
function addHomepageLinks(headers) {
	for (const link of [
		"</llms.txt>; rel=\"service-doc\"",
		"</sitemap.xml>; rel=\"sitemap\"",
		"</.well-known/api-catalog>; rel=\"api-catalog\"",
		"</.well-known/oauth-protected-resource>; rel=\"service-desc\"",
		"</.well-known/agent-card.json>; rel=\"agent-card\"",
		"</.well-known/agent-skills/index.json>; rel=\"agent-skills\""
	]) headers.append("Link", link);
}
var GOOGLE_VERIFICATIONS = {
	"/google0c190acaa31b5633.html": "google-site-verification: google0c190acaa31b5633.html",
	"/google4916a5a4d16ee0e6.html": "google-site-verification: google4916a5a4d16ee0e6.html"
};
var onRequest$6 = defineMiddleware(async (context, next) => {
	const { request, url } = context;
	const verification = GOOGLE_VERIFICATIONS[url.pathname];
	if (verification) return new Response(verification, {
		status: 200,
		headers: { "content-type": "text/plain; charset=utf-8" }
	});
	const redirect = findLegacyRedirect(url.pathname);
	if (redirect) {
		const target = new URL(redirect.destination, url);
		if (!target.search && url.search) target.search = url.search;
		return new Response(null, {
			status: redirect.status,
			headers: { Location: target.toString() }
		});
	}
	if (!request.headers.has(markdownRewriteHeader) && ["GET", "HEAD"].includes(request.method) && acceptsMarkdown(request.headers.get("Accept"))) {
		const slug = markdownSlugFromPath(url.pathname);
		if (slug !== null) try {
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
				const markdownPath = slug ? "/" + encodeURIComponent(slug) + "/index.md" : "/index.md";
				const markdownUrl = new URL(markdownPath + url.search, url);
				const rewrittenRequest = new Request(markdownUrl, request);
				rewrittenRequest.headers.set(markdownRewriteHeader, "1");
				return context.rewrite(rewrittenRequest);
			}
		} catch (error) {
			console.error("[middleware] Markdown negotiation lookup failed", error);
		}
	}
	const response = await next();
	const headers = new Headers(response.headers);
	appendVaryAccept(headers);
	const runtimeEnv = env;
	if (typeof runtimeEnv.EMDASH_SITE_URL === "string" && runtimeEnv.EMDASH_SITE_URL.length > 0) headers.set("X-Robots-Tag", "noindex, nofollow");
	if ((headers.get("content-type") ?? "").toLowerCase().includes("text/html")) {
		headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
		headers.set("X-Frame-Options", "SAMEORIGIN");
		headers.set("X-Content-Type-Options", "nosniff");
		headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
		headers.set("Permissions-Policy", "geolocation=(), microphone=(), camera=()");
		if (!headers.has("Cache-Control")) headers.set("Cache-Control", "public, max-age=0, must-revalidate");
		headers.delete("X-Powered-By");
		if (!url.pathname.startsWith("/_emdash/")) headers.set("Content-Security-Policy", contentSecurityPolicy);
		if (url.pathname === "/" || url.pathname === "/index.html") addHomepageLinks(headers);
	}
	return new Response(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers
	});
});
// node_modules/emdash/dist/astro/middleware/redirect.mjs
/** Paths that should never be intercepted by redirects */
var SKIP_PREFIXES = ["/_emdash", "/_image"];
var SERVER_ISLAND_LOCALS_KEY = Symbol.for("emdash.serverIslandRequest");
function isServerIslandRequest(context) {
	if (Reflect.get(context.locals, SERVER_ISLAND_LOCALS_KEY) === true) return true;
	if (context.isPrerendered) return false;
	const configured = config_default?.serverIslandRoute;
	if (typeof configured !== "string" || configured.length === 0) return false;
	if (context.routePattern === configured) {
		Reflect.set(context.locals, SERVER_ISLAND_LOCALS_KEY, true);
		return true;
	}
	return false;
}
var FILE_EXTENSION = /\.\w{1,10}$/;
function isRedirectCode(code) {
	return code === 301 || code === 302 || code === 303 || code === 307 || code === 308;
}
function warnUnsafeDestination(id) {
	console.warn(`[emdash:redirects] Skipping redirect ${id}: destination is not a site-relative path`);
}
function recordHitInBackground(repo, id) {
	after(async () => {
		try {
			await repo.recordHit(id);
		} catch (error) {
			console.error("[emdash:redirects] failed to record redirect hit:", error);
		}
	});
}
/** Exact rules first, with or without a trailing slash, then patterns in precedence order. */
function matchRedirect(cached, pathname, includePatterns = true) {
	let exact = cached.exact.get(pathname);
	if (!exact && pathname.length > 1) {
		const alt = pathname.endsWith("/") ? pathname.slice(0, -1) : `${pathname}/`;
		exact = cached.exact.get(alt);
	}
	if (exact) return {
		redirect: exact,
		destination: exact.destination
	};
	return includePatterns ? matchCachedPatterns(cached.patterns, pathname) : null;
}
/** The response for a matched rule, or null when its destination is not safe to send. */
function redirectResponse(context, repo, { redirect, destination }) {
	if (isTerminalStatus(redirect.type)) {
		recordHitInBackground(repo, redirect.id);
		return new Response(null, { status: redirect.type });
	}
	if (!isSiteRelativeDestination(destination)) {
		warnUnsafeDestination(redirect.id);
		return null;
	}
	recordHitInBackground(repo, redirect.id);
	const code = isRedirectCode(redirect.type) ? redirect.type : 301;
	if (config_default?.routeCacheProvider === "memory" && context.cache?.enabled) context.cache.set(false);
	if (context.url.search) {
		const hashIndex = destination.indexOf("#");
		const pathAndQuery = hashIndex === -1 ? destination : destination.slice(0, hashIndex);
		const fragment = hashIndex === -1 ? "" : destination.slice(hashIndex);
		if (!pathAndQuery.includes("?")) destination = `${pathAndQuery}${context.url.search}${fragment}`;
	}
	return context.redirect(encodeLocation(destination), code);
}
var NON_ASCII = /[^\p{ASCII}]+/gu;
/**
* Percent-encode non-ASCII characters, since a Location header only accepts
* ByteStrings. Everything else is left as is so the path is not re-resolved.
*/
function encodeLocation(destination) {
	return destination.replace(NON_ASCII, encodeURIComponent);
}
/** Whether Astro's route cache will store the response: it does once a max age or a tag is set. */
function routeCacheStores(cache) {
	if (!cache?.enabled) return false;
	const { maxAge, tags } = cache.options;
	return maxAge !== void 0 || (tags?.length ?? 0) > 0;
}
var onRequest$5 = defineMiddleware(async (context, next) => {
	const { pathname } = context.url;
	const isServerIsland = isServerIslandRequest(context);
	const skipPath = stripBasePath(pathname);
	if (!isServerIsland && SKIP_PREFIXES.some((prefix) => skipPath.startsWith(prefix))) return next();
	const routeCache = context.cache?.enabled ? context.cache : void 0;
	if (isServerIsland && !routeCache) return next();
	const isFilePath = FILE_EXTENSION.test(pathname);
	const resolveDb = async () => {
		const existing = context.locals.emdash?.db;
		if (existing) return existing;
		return getDb();
	};
	let db = isServerIsland ? void 0 : context.locals.emdash?.db;
	if (!isServerIsland && !db) try {
		db = await getDb();
	} catch {
		return next();
	}
	const renderedSettings = /* @__PURE__ */ new Set();
	let currentSettingsVersion;
	const checkSettings = () => {
		if (currentSettingsVersion === void 0 || renderedSettings.size === 0) return;
		if (currentSettingsVersion === null) routeCache?.set(false);
		else if ([...renderedSettings].some((v) => v !== currentSettingsVersion)) {
			routeCache?.set(false);
			invalidateSiteSettingsSnapshot();
		}
	};
	const requestSettings = { onRead(version) {
		renderedSettings.add(version);
		checkSettings();
	} };
	const finalizeSettings = async () => {
		if (!routeCacheStores(routeCache)) return;
		if (requestSettings.live) {
			if (currentSettingsVersion == null) routeCache?.set(false);
			return;
		}
		const prefetched = await peekRequestCache("siteSettingsSnapshot");
		if (prefetched) requestSettings.onRead(prefetched.version);
		const snapshot = peekSiteSettingsSnapshot();
		if (currentSettingsVersion == null) routeCache?.set(false);
		else if (!snapshot) requestSettings.version = currentSettingsVersion;
		else if (snapshot.version !== currentSettingsVersion) {
			routeCache?.set(false);
			invalidateSiteSettingsSnapshot();
		} else requestSettings.snapshot = snapshot;
	};
	const run = async () => {
		if (isServerIsland) {
			const response = await next();
			try {
				if (response.status === 404 && routeCacheStores(routeCache)) routeCache?.set({
					maxAge: Math.min(routeCache.options.maxAge ?? 60, 60),
					swr: 0
				});
				if (routeCacheStores(routeCache)) {
					const islandDb = await resolveDb();
					const row = await islandDb.selectNoFrom(siteSettingsVersionQuery(islandDb).as("settings_version")).executeTakeFirst().catch(() => void 0);
					currentSettingsVersion = typeof row?.settings_version === "string" ? normalizeSiteSettingsVersion(row.settings_version) : null;
					checkSettings();
					await finalizeSettings();
				}
			} catch {
				routeCache?.set(false);
			}
			return response;
		}
		if (!db) return next();
		let repo;
		let source;
		let cached;
		let match = null;
		let verified = false;
		try {
			repo = new RedirectRepository(db);
			source = createRedirectSource(db, routeCache?.enabled ? (version) => {
				currentSettingsVersion = version;
				checkSettings();
			} : void 0);
			cached = await loadCachedRedirects(source);
			verified = currentSettingsVersion !== void 0;
			match = matchRedirect(cached, pathname, !isFilePath);
			if (config_default?.routeCacheProvider === "memory" && match && !isTerminalStatus(match.redirect.type) && isSiteRelativeDestination(match.destination)) routeCache?.set(false);
			if (!verified && match && routeCacheStores(routeCache)) {
				cached = await loadCachedRedirects(source, { verify: true });
				verified = true;
				match = matchRedirect(cached, pathname, !isFilePath);
			}
		} catch {
			currentSettingsVersion = null;
			routeCache?.set(false);
			return next();
		}
		if (match) {
			const redirected = redirectResponse(context, repo, match);
			if (redirected) return redirected;
		}
		const response = await next();
		if (isFilePath && !routeCacheStores(routeCache)) return response;
		try {
			if (!isFilePath && response.status === 404 && routeCacheStores(routeCache)) routeCache?.set({
				maxAge: Math.min(routeCache.options.maxAge ?? 60, 60),
				swr: 0
			});
			if (!verified && routeCacheStores(routeCache) && source && cached) {
				currentSettingsVersion = void 0;
				const current = await loadCachedRedirects(source, { verify: true }).catch(() => cached);
				if (currentSettingsVersion === void 0) {
					currentSettingsVersion = null;
					checkSettings();
				}
				const late = current === cached ? null : matchRedirect(current, pathname, !isFilePath);
				const redirected = late && redirectResponse(context, repo, late);
				if (redirected) {
					routeCache?.set(false);
					after(() => response.body?.pipeTo(new WritableStream()));
					return redirected;
				}
			}
			if (isFilePath) return response;
			try {
				await finalizeSettings();
			} catch {
				routeCache?.set(false);
			}
			const location = response.headers.get("location");
			const missedByRedirect = isRedirectCode(response.status) && (location === "/404" || location === "/404/");
			const missedDirectly = response.status === 404 && pathname !== "/404" && pathname !== "/404/";
			if (config_default?.notFoundLog !== false && (missedDirectly || missedByRedirect)) {
				const referrer = context.isPrerendered ? null : context.request.headers.get("referer") ?? null;
				const userAgent = context.isPrerendered ? null : context.request.headers.get("user-agent") ?? null;
				after(async () => {
					try {
						await repo.log404({
							path: pathname,
							referrer,
							userAgent
						});
					} catch (error) {
						console.error("[emdash:redirects] failed to log 404:", error);
					}
				});
			}
		} catch (error) {
			console.error("[emdash:redirects] post-response step failed:", error);
		}
		return response;
	};
	if (!routeCache?.enabled) return run();
	const parent = getRequestContext();
	if (parent) {
		const previousSettings = parent.siteSettings;
		requestSettings.live = parent.routeCacheFill === true;
		parent.siteSettings = requestSettings;
		try {
			return await run();
		} finally {
			if (previousSettings) parent.siteSettings = previousSettings;
		}
	}
	return runWithContext({
		editMode: false,
		siteSettings: requestSettings
	}, run);
});
// node_modules/emdash/dist/astro/middleware/setup.mjs
/**
* Setup detection middleware
*
* Redirects to setup wizard if the site hasn't been set up yet.
* Checks both "emdash:setup_complete" option AND user existence.
*
* Detection logic (in order):
* 1. Does options table exist? No → setup needed
* 2. Is setup_complete true? No → setup needed
* 3. In passkey mode: Are there any users? No → setup needed
*    In Access mode: Skip user check (first user created on first login)
* 4. Proceed to admin
*/
var onRequest$4 = defineMiddleware(async (context, next) => {
	const pathname = stripBasePath(context.url.pathname);
	if (isSetupKnownComplete() && isSetupOnlyRoute(pathname)) return apiError("NOT_FOUND", "Not found", 404);
	const isAdminRoute = pathname.startsWith("/_emdash/admin");
	const isSetupRoute = pathname.startsWith("/_emdash/admin/setup");
	if (isAdminRoute && !isSetupRoute) {
		const { emdash } = context.locals;
		if (!emdash?.db) return next();
		try {
			const setupComplete = await emdash.db.selectFrom("options").select("value").where("name", "=", "emdash:setup_complete").executeTakeFirst();
			if (!(setupComplete && (() => {
				try {
					const parsed = JSON.parse(setupComplete.value);
					return parsed === true || parsed === "true";
				} catch {
					return false;
				}
			})())) {
				clearSetupComplete();
				return context.redirect("/_emdash/admin/setup");
			}
			if (getAuthMode(emdash.config).type === "passkey") {
				const userCount = await emdash.db.selectFrom("users").select((eb) => eb.fn.countAll().as("count")).executeTakeFirstOrThrow();
				if (Number(userCount.count) === 0) {
					clearSetupComplete();
					return context.redirect("/_emdash/admin/setup");
				}
			}
			markSetupComplete();
		} catch (error) {
			if (error instanceof Error && error.message.includes("no such table")) {
				clearSetupComplete();
				return context.redirect("/_emdash/admin/setup");
			}
			console.error("Setup middleware error:", error);
		}
	}
	return next();
});
// node_modules/emdash/dist/astro/middleware/auth.mjs
/** Entrypoint constant used by the `s3()` adapter (see `astro/storage/adapters.ts`). */
var S3_ADAPTER_ENTRYPOINT = "emdash/storage/s3";
/**
* Storage entrypoints are free to shape their config however they like, so
* `endpoint` isn't a known field on `StorageDescriptor["config"]` -- only
* S3-compatible adapters (R2, S3, Minio, ...) set it. Anything else (e.g.
* local filesystem storage) simply has no `endpoint` to allow.
*
* The `s3()` adapter resolves any field omitted from its config -- including
* `endpoint` -- from the matching `S3_*` env var at runtime (see
* `storage/s3.ts`'s `resolveS3Config`). A site configured as `s3({ ... })`
* with only `S3_ENDPOINT` set has no `endpoint` in the descriptor's config,
* so fall back to that env var for S3-adapter storage. Custom adapters can
* expose their runtime upload origin through `getClientUploadOrigin()`.
*/
function getConfiguredStorageEndpoint(storage, runtimeStorage) {
	const config = storage?.config;
	if (typeof config === "object" && config !== null && "endpoint" in config) {
		const endpoint = config.endpoint;
		if (typeof endpoint === "string") return endpoint;
	}
	if (storage?.entrypoint === S3_ADAPTER_ENTRYPOINT) {
		const envEndpoint = typeof process !== "undefined" && process.env ? process.env.S3_ENDPOINT : void 0;
		if (envEndpoint) return envEndpoint;
	}
	return runtimeStorage?.getClientUploadOrigin?.();
}
function getRegistryAggregatorOrigin(registry) {
	const aggregatorUrl = typeof registry === "string" ? registry : registry?.aggregatorUrl;
	if (!aggregatorUrl) return void 0;
	try {
		const url = new URL(aggregatorUrl);
		if (url.protocol !== "http:" && url.protocol !== "https:") return void 0;
		return url.origin;
	} catch {
		return;
	}
}
function getHttpOrigin(rawUrl) {
	if (!rawUrl) return void 0;
	try {
		const url = new URL(rawUrl);
		if (url.protocol !== "http:" && url.protocol !== "https:") return void 0;
		return url.origin;
	} catch {
		return;
	}
}
function buildEmDashCsp(registry, storageEndpoint) {
	const connectSrc = ["connect-src 'self'"];
	const origins = /* @__PURE__ */ new Set();
	const registryAggregatorOrigin = getRegistryAggregatorOrigin(registry);
	if (registryAggregatorOrigin) origins.add(registryAggregatorOrigin);
	const storageOrigin = getHttpOrigin(storageEndpoint);
	if (storageOrigin) origins.add(storageOrigin);
	connectSrc.push(...origins);
	return [
		"default-src 'self'",
		"script-src 'self' 'unsafe-inline'",
		"style-src 'self' 'unsafe-inline'",
		connectSrc.join(" "),
		"form-action 'self'",
		"frame-src 'self' https:",
		"frame-ancestors 'none'",
		"img-src 'self' https: data: blob:",
		"media-src 'self' blob: https:",
		"object-src 'none'",
		"base-uri 'self'"
	].join("; ");
}
/**
* Auth middleware for admin routes
*
* Checks if the user is authenticated and has appropriate permissions.
* Supports two auth modes:
* - Passkey (default): Session-based auth with passkey login
* - External providers: JWT-based auth (Cloudflare Access, etc.)
*
* This middleware runs AFTER the setup middleware - so if we get here,
* we know setup is complete and users exist.
*/
/** Cache headers for middleware error responses (matches API_CACHE_HEADERS in api/error.ts) */
var MW_CACHE_HEADERS = { "Cache-Control": "private, no-store" };
var MCP_ENDPOINT_PATH = "/_emdash/api/mcp";
var OAUTH_CONSENT_ROUTE = "/_emdash/oauth/authorize";
var COMMENT_SUBMISSION_PATH = /^\/_emdash\/api\/comments\/[^/]+\/[^/]+\/?$/;
function isUnsafeMethod(method) {
	return method !== "GET" && method !== "HEAD" && method !== "OPTIONS";
}
function csrfRejectedResponse() {
	return apiError("CSRF_REJECTED", "Missing required header", 403);
}
function mcpUnauthorizedResponse(url, config) {
	const origin = getSiteOrigin(url, config);
	const response = apiError("NOT_AUTHENTICATED", "Not authenticated", 401);
	response.headers.set("WWW-Authenticate", `Bearer resource_metadata="${origin}/.well-known/oauth-protected-resource"`);
	return response;
}
/**
* API routes that skip auth — each handles its own access control.
*
* Prefix entries match any path starting with that prefix.
* Entries in PUBLIC_API_EXACT match that path with or without a trailing slash.
*/
var PUBLIC_API_PREFIXES = [
	"/_emdash/api/setup",
	"/_emdash/api/auth/login",
	"/_emdash/api/auth/register",
	"/_emdash/api/auth/dev-bypass",
	"/_emdash/api/auth/signup/",
	"/_emdash/api/auth/magic-link/",
	"/_emdash/api/auth/oauth/",
	"/_emdash/api/oauth/device/token",
	"/_emdash/api/oauth/device/code",
	"/_emdash/api/oauth/token",
	"/_emdash/api/oauth/register",
	"/_emdash/api/comments/",
	"/_emdash/api/media/file/",
	"/_emdash/.well-known/"
];
var PUBLIC_API_EXACT = /* @__PURE__ */ new Set([
	"/_emdash/api/auth/invite/accept",
	"/_emdash/api/auth/invite/register-options",
	"/_emdash/api/auth/invite/complete",
	"/_emdash/api/auth/passkey/options",
	"/_emdash/api/auth/passkey/verify",
	"/_emdash/api/auth/mode",
	"/_emdash/api/health",
	"/_emdash/api/site/domain-proof",
	"/_emdash/api/oauth/token",
	"/_emdash/api/snapshot",
	"/_emdash/api/visual-editing/toolbar-labels",
	"/_emdash/api/search",
	"/_emdash/api/search/suggest"
]);
var { exact: _providerExactRoutes, prefixes: _providerPrefixRoutes } = (() => {
	const exact = /* @__PURE__ */ new Set();
	const prefixes = [];
	if (!config_default?.authProviders) return {
		exact,
		prefixes
	};
	for (const route of config_default.authProviders.flatMap((p) => p.publicRoutes ?? [])) if (route.endsWith("/")) prefixes.push(route);
	else exact.add(route);
	return {
		exact,
		prefixes
	};
})();
/**
* OAuth protocol endpoints that are CSRF-exempt by design.
*
* These are RFC-defined endpoints (RFC 6749 §3.2, RFC 7591 §3, RFC 8628 §3.1/§3.4)
* specified to be called cross-origin by external clients (MCP clients, CLIs,
* native apps). They authenticate each request on its own merits:
*
* - /oauth/token: requires PKCE code_verifier, device_code, or refresh_token
* - /oauth/register: RFC 7591 dynamic client registration — anonymous by design
* - /oauth/device/code: RFC 8628 device flow initiation — anonymous by design
* - /oauth/device/token: requires device_code the client already holds
*
* None of these rely on ambient cookie credentials, so browser-based CSRF
* attacks have nothing to exploit. The endpoints themselves advertise
* `Access-Control-Allow-Origin: *`. Note: /oauth/device/authorize (the user
* consent step) is NOT in this list — it is session-authenticated.
*/
var CSRF_EXEMPT_PUBLIC_ROUTES = /* @__PURE__ */ new Set([
	"/_emdash/api/oauth/token",
	"/_emdash/api/oauth/register",
	"/_emdash/api/oauth/device/code",
	"/_emdash/api/oauth/device/token"
]);
function stripTrailingSlash(pathname) {
	return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}
function isPublicEmDashRoute(pathname) {
	const exactPathname = stripTrailingSlash(pathname);
	if (PUBLIC_API_EXACT.has(exactPathname)) return true;
	if (PUBLIC_API_PREFIXES.some((p) => pathname.startsWith(p))) return true;
	if (_providerExactRoutes.has(exactPathname)) return true;
	if (_providerPrefixRoutes.some((p) => pathname.startsWith(p))) return true;
	return false;
}
/**
* Sign-in routes for the built-in OAuth providers and for auth provider
* plugins. They create users and sessions without the external provider.
*/
function isAlternativeSignInRoute(pathname) {
	if (pathname.startsWith("/_emdash/api/auth/oauth/")) return true;
	if (_providerExactRoutes.has(stripTrailingSlash(pathname))) return true;
	return _providerPrefixRoutes.some((p) => pathname.startsWith(p));
}
function isCsrfExemptPublicRoute(pathname) {
	return CSRF_EXEMPT_PUBLIC_ROUTES.has(stripTrailingSlash(pathname));
}
var onRequest$3 = defineMiddleware(async (context, next) => {
	const { url } = context;
	const pathname = stripBasePath(url.pathname);
	const isAdminRoute = pathname.startsWith("/_emdash/admin");
	const isSetupRoute = pathname.startsWith("/_emdash/admin/setup");
	const isApiRoute = pathname.startsWith("/_emdash/api");
	const isPublicApiRoute = isPublicEmDashRoute(pathname);
	const isPublicRoute = !isAdminRoute && !isApiRoute;
	if (isAlternativeSignInRoute(pathname) && getAuthMode(context.locals.emdash?.config).type === "external") return apiError("NOT_SUPPORTED", "Users sign in through an external provider", 400);
	if (isPublicApiRoute) {
		const method = context.request.method.toUpperCase();
		if (isUnsafeMethod(method) && !isCsrfExemptPublicRoute(pathname)) {
			const publicOrigin = getBrowserOrigin(url, context.locals.emdash?.config);
			const csrfError = checkPublicCsrf(context.request, url, publicOrigin);
			if (csrfError) return csrfError;
		}
		if (method === "POST" && COMMENT_SUBMISSION_PATH.test(pathname)) return handlePublicRouteAuth(context, next);
		if (stripTrailingSlash(pathname) === "/_emdash/api/search") return handlePublicRouteAuth(context, next);
		return next();
	}
	if (pathname.startsWith("/_emdash/api/plugins/")) {
		const method = context.request.method.toUpperCase();
		if (method !== "GET" && method !== "HEAD" && method !== "OPTIONS") {
			const publicOrigin = getBrowserOrigin(url, context.locals.emdash?.config);
			const csrfError = checkPublicCsrf(context.request, url, publicOrigin);
			if (csrfError) return csrfError;
		}
		return handlePluginRouteAuth(context, next);
	}
	if (isSetupRoute) {
		const method = context.request.method.toUpperCase();
		if (method !== "GET" && method !== "HEAD" && method !== "OPTIONS") {
			if (context.request.headers.get("X-EmDash-Request") !== "1") return apiError("CSRF_REJECTED", "Missing required header", 403);
		}
		const response = await next();
		applyEmDashContentSecurityPolicy(response.headers, buildEmDashCsp(getRegistryConfigInput(context.locals.emdash?.config.registry), getConfiguredStorageEndpoint(context.locals.emdash?.config.storage, context.locals.emdash?.storage)));
		return response;
	}
	const isOAuthConsent = context.routePattern === OAUTH_CONSENT_ROUTE || stripTrailingSlash(pathname) === OAUTH_CONSENT_ROUTE;
	const emdash = context.locals.emdash;
	if (isOAuthConsent && emdash?.db) {
		const authMode = getAuthMode(emdash.config);
		if (authMode.type === "external") return handleExternalAuth(context, next, emdash, authMode, false);
	}
	if (isPublicRoute) return handlePublicRouteAuth(context, next);
	const bearerResult = await handleBearerAuth(context);
	if (bearerResult === "invalid") {
		const response = apiError("INVALID_TOKEN", "Invalid or expired token", 401);
		if (pathname === "/_emdash/api/mcp") {
			const origin = getSiteOrigin(url, context.locals.emdash?.config);
			response.headers.set("WWW-Authenticate", `Bearer resource_metadata="${origin}/.well-known/oauth-protected-resource"`);
		}
		return response;
	}
	const isTokenAuth = bearerResult === "authenticated";
	const method = context.request.method.toUpperCase();
	if (pathname === MCP_ENDPOINT_PATH && !isTokenAuth) return mcpUnauthorizedResponse(url, context.locals.emdash?.config);
	if (isApiRoute && !isTokenAuth && !isOAuthConsent && isUnsafeMethod(method) && !isPublicApiRoute) {
		if (context.request.headers.get("X-EmDash-Request") !== "1") return csrfRejectedResponse();
	}
	if (isTokenAuth) {
		const scopeError = enforceTokenScope(pathname, method, context.locals.tokenScopes);
		if (scopeError) return scopeError;
		const response = await next();
		applyEmDashContentSecurityPolicy(response.headers, buildEmDashCsp(getRegistryConfigInput(context.locals.emdash?.config.registry), getConfiguredStorageEndpoint(context.locals.emdash?.config.storage, context.locals.emdash?.storage)));
		return response;
	}
	const response = await handleEmDashAuth(context, next);
	applyEmDashContentSecurityPolicy(response.headers, buildEmDashCsp(getRegistryConfigInput(context.locals.emdash?.config.registry), getConfiguredStorageEndpoint(context.locals.emdash?.config.storage, context.locals.emdash?.storage)));
	return response;
});
/**
* Auth handling for /_emdash routes. Returns a Response from either
* an auth error/redirect or the downstream route handler.
*/
async function handleEmDashAuth(context, next) {
	const { url, locals } = context;
	const { emdash } = locals;
	const pathname = stripBasePath(url.pathname);
	const isPublicAdminRoute = pathname.startsWith("/_emdash/admin/login") || pathname.startsWith("/_emdash/admin/signup") || pathname.startsWith("/_emdash/admin/invite/accept");
	const isApiRoute = pathname.startsWith("/_emdash/api");
	if (!emdash?.db) return next();
	const authMode = getAuthMode(emdash.config);
	if (authMode.type === "external") return handleExternalAuth(context, next, emdash, authMode, isApiRoute);
	if (isPublicAdminRoute) return next();
	return handlePasskeyAuth(context, next, emdash, isApiRoute);
}
/**
* Plugin-route auth. Resolves the user in three steps, stopping at the first that
* applies:
*
* 1. Bearer token (all modes). A valid token authenticates; an invalid/expired one
*    returns 401 (we never silently downgrade a bad token to anonymous).
* 2. External provider — only for a *private* route in production external-auth
*    mode. Here `handleExternalAuth` is the sole authority: the provider (e.g.
*    Cloudflare Access) is re-verified on every request, so it hard-blocks with
*    401 on failure. It does persist an EmDash session (so public pages can
*    identify the user), but on these routes that session is deliberately NOT
*    consulted as a fallback — the provider check is authoritative every time.
* 3. Session — everything else (non-external mode, DEV, and all public routes).
*    This is soft: it sets `locals.user` if a session exists but never blocks.
*
* Public routes are always allowed through. The catch-all handler still enforces
* the `plugins:manage` permission and CSRF for private invocations.
*/
async function handlePluginRouteAuth(context, next) {
	const { locals, url } = context;
	const { emdash } = locals;
	const pathname = stripBasePath(url.pathname);
	try {
		const bearerResult = await handleBearerAuth(context);
		if (bearerResult === "authenticated") return next();
		if (bearerResult === "invalid") return apiError("INVALID_TOKEN", "Invalid or expired token", 401);
	} catch (error) {
		console.error("Plugin route bearer auth error:", error);
	}
	const authMode = getAuthMode(emdash?.config);
	if (emdash && authMode.type === "external" && !isPublicPluginApiRoute(pathname, emdash)) return handleExternalAuth(context, next, emdash, authMode, true);
	try {
		const { session } = context;
		const sessionUser = await resolveSessionUser(session);
		if (sessionUser?.id && emdash?.db) {
			const user = await createKyselyAdapter(emdash.db).getUserById(sessionUser.id);
			if (user && !user.disabled) locals.user = user;
		}
	} catch (error) {
		console.error("Plugin route session auth error:", error);
	}
	return next();
}
function isPublicPluginApiRoute(pathname, emdash) {
	const route = pathname.slice(21);
	const slashIndex = route.indexOf("/");
	if (slashIndex <= 0 || !emdash?.getPluginRouteMeta) return false;
	return emdash.getPluginRouteMeta(route.slice(0, slashIndex), route.slice(slashIndex))?.public === true;
}
/**
* Soft auth check for public routes with edit mode cookie.
* Checks the session and sets locals.user if valid, but never blocks the request.
*/
async function handlePublicRouteAuth(context, next) {
	if (context.isPrerendered || context.cookies.get(config_default?.sessionCookieName ?? "astro-session") === void 0) return next();
	const { locals, session } = context;
	const { emdash } = locals;
	try {
		const sessionUser = await resolveSessionUser(session);
		if (sessionUser?.id && emdash?.db) {
			const user = await createKyselyAdapter(emdash.db).getUserById(sessionUser.id);
			if (user && !user.disabled) locals.user = user;
		}
	} catch {}
	return next();
}
/**
* Handle external auth provider authentication (Cloudflare Access, etc.)
*/
async function handleExternalAuth(context, next, emdash, authMode, _isApiRoute) {
	const { locals, request } = context;
	try {
		throw new Error(`Auth provider ${authMode.entrypoint} does not export an authenticate function`);
	} catch (error) {
		console.error("[external-auth] Auth error:", error);
		return new Response("Authentication failed", {
			status: 401,
			headers: {
				"Content-Type": "text/plain",
				...MW_CACHE_HEADERS
			}
		});
	}
}
/**
* Try to authenticate via Bearer token (API token or OAuth token).
*
* Returns:
* - "authenticated" if token is valid and user is resolved
* - "invalid" if a token was provided but is invalid/expired
* - "none" if no Bearer token was provided
*/
async function handleBearerAuth(context) {
	const authHeader = context.request.headers.get("Authorization");
	if (!authHeader?.startsWith("Bearer ")) return "none";
	const token = authHeader.slice(7);
	if (!token) return "none";
	const { locals } = context;
	const { emdash } = locals;
	if (!emdash?.db) return "none";
	let resolved = null;
	if (token.startsWith("ec_pat_")) resolved = await resolveApiToken(emdash.db, token);
	else if (token.startsWith("ec_oat_")) resolved = await resolveOAuthToken(emdash.db, token);
	else return "invalid";
	if (!resolved) return "invalid";
	const user = await createKyselyAdapter(emdash.db).getUserById(resolved.userId);
	if (!user || user.disabled) return "invalid";
	locals.user = user;
	locals.tokenScopes = resolved.scopes;
	locals.tokenId = resolved.tokenId;
	return "authenticated";
}
/**
* Handle passkey (session-based) authentication
*/
async function handlePasskeyAuth(context, next, emdash, isApiRoute) {
	const { url, locals, session } = context;
	try {
		const sessionUser = await resolveSessionUser(session);
		if (!sessionUser?.id) {
			if (isApiRoute) return apiError("NOT_AUTHENTICATED", "Not authenticated", 401);
			const loginUrl = new URL("/_emdash/admin/login", getSiteOrigin(url, emdash?.config));
			loginUrl.searchParams.set("redirect", url.pathname + url.search);
			return context.redirect(loginUrl.toString());
		}
		const user = await createKyselyAdapter(emdash.db).getUserById(sessionUser.id);
		if (!user) {
			session?.destroy();
			deleteUnprefixedSessionCookie(context.cookies, config_default?.sessionCookieCarryOver);
			if (isApiRoute) return apiError("NOT_FOUND", "User not found", 401);
			const loginUrl = new URL("/_emdash/admin/login", getSiteOrigin(url, emdash?.config));
			return context.redirect(loginUrl.toString());
		}
		if (user.disabled) {
			session?.destroy();
			deleteUnprefixedSessionCookie(context.cookies, config_default?.sessionCookieCarryOver);
			if (isApiRoute) return apiError("ACCOUNT_DISABLED", "Account disabled", 403);
			const loginUrl = new URL("/_emdash/admin/login", getSiteOrigin(url, emdash?.config));
			loginUrl.searchParams.set("error", "account_disabled");
			return context.redirect(loginUrl.toString());
		}
		locals.user = user;
	} catch (error) {
		console.error("Auth middleware error:", error);
		return context.redirect("/_emdash/admin/login");
	}
	return next();
}
/**
* Scope rules: ordered list of (pathPrefix, method, requiredScope) tuples.
* First matching rule wins. Methods: "*" = any, "WRITE" = POST/PUT/PATCH/DELETE.
* A list of scopes is satisfied by holding any one of them.
*
* Routes not matched by any rule default to "admin" scope (fail-closed).
*/
var SCOPE_RULES = [
	[
		"/_emdash/api/content",
		"GET",
		"content:read"
	],
	[
		"/_emdash/api/content",
		"WRITE",
		"content:write"
	],
	[
		"/_emdash/api/media/file",
		"*",
		"media:read"
	],
	[
		"/_emdash/api/media",
		"GET",
		"media:read"
	],
	[
		"/_emdash/api/media",
		"WRITE",
		"media:write"
	],
	[
		"/_emdash/api/schema",
		"GET",
		"schema:read"
	],
	[
		"/_emdash/api/schema",
		"WRITE",
		"schema:write"
	],
	[
		"/_emdash/api/taxonomies",
		"GET",
		"content:read"
	],
	[
		"/_emdash/api/taxonomies/bulk-tag",
		"WRITE",
		"content:write"
	],
	[
		"/_emdash/api/taxonomies",
		"WRITE",
		"taxonomies:manage"
	],
	[
		"/_emdash/api/menus",
		"GET",
		"content:read"
	],
	[
		"/_emdash/api/menus",
		"WRITE",
		"menus:manage"
	],
	[
		"/_emdash/api/sections",
		"GET",
		"content:read"
	],
	[
		"/_emdash/api/sections",
		"WRITE",
		"content:write"
	],
	[
		"/_emdash/api/widget-areas",
		"GET",
		"content:read"
	],
	[
		"/_emdash/api/widget-areas",
		"WRITE",
		"content:write"
	],
	[
		"/_emdash/api/revisions",
		"GET",
		"content:read"
	],
	[
		"/_emdash/api/revisions",
		"WRITE",
		"content:write"
	],
	[
		"/_emdash/api/search",
		"GET",
		"content:read"
	],
	[
		"/_emdash/api/search",
		"WRITE",
		"admin"
	],
	[
		"/_emdash/api/admin/transfer",
		"*",
		TRANSFER_SCOPES
	],
	[
		"/_emdash/api/import",
		"*",
		"admin"
	],
	[
		"/_emdash/api/admin",
		"*",
		"admin"
	],
	[
		"/_emdash/api/plugins",
		"*",
		"admin"
	],
	[
		"/_emdash/api/redirects/404s",
		"GET",
		"settings:read"
	],
	[
		"/_emdash/api/redirects/404s",
		"WRITE",
		"settings:manage"
	],
	[
		"/_emdash/api/redirects",
		"GET",
		"content:read"
	],
	[
		"/_emdash/api/redirects",
		"WRITE",
		"settings:manage"
	],
	[
		"/_emdash/api/settings/backups",
		"*",
		"admin"
	],
	[
		"/_emdash/api/settings",
		"GET",
		"settings:read"
	],
	[
		"/_emdash/api/settings",
		"WRITE",
		"settings:manage"
	]
];
var WRITE_METHODS = /* @__PURE__ */ new Set([
	"POST",
	"PUT",
	"PATCH",
	"DELETE"
]);
/**
* Enforce API token scopes based on the request URL and HTTP method.
* Returns a 403 Response if the scope is insufficient, or null if allowed.
*
* Session-authenticated requests (tokenScopes === undefined) are never checked.
*/
function enforceTokenScope(pathname, method, tokenScopes) {
	if (!tokenScopes) return null;
	if (pathname === MCP_ENDPOINT_PATH) return null;
	const isWrite = WRITE_METHODS.has(method);
	for (const [prefix, ruleMethod, scope] of SCOPE_RULES) {
		if (pathname !== prefix && !pathname.startsWith(prefix + "/")) continue;
		if (ruleMethod === "*" || ruleMethod === "WRITE" && isWrite || ruleMethod === method) {
			const anyOf = typeof scope === "string" ? [scope] : scope;
			if (anyOf.some((required) => hasScope(tokenScopes, required))) return null;
			return apiError("INSUFFICIENT_SCOPE", `Token lacks required scope: ${anyOf.join(" or ")}`, 403);
		}
	}
	if (hasScope(tokenScopes, "admin")) return null;
	return apiError("INSUFFICIENT_SCOPE", "Token lacks required scope: admin", 403);
}
// node_modules/emdash/dist/astro/middleware/media-usage-write-fence.mjs
var API_PREFIX = "/_emdash/api/";
/** Write paths that media usage activation fences, in addition to transfer imports. */
var MEDIA_USAGE_FENCED_PATHS = [
	"/_emdash/api/content",
	"/_emdash/api/schema",
	"/_emdash/api/admin/media-usage/repair",
	"/_emdash/api/revisions",
	"/_emdash/api/import"
];
/**
* API write paths a transfer import does not fence: the transfer API itself,
* sign-in and identity management, and dev-only tooling. The MCP endpoint
* fences each tool call itself (`mcp/server.ts`), since every MCP request is
* a POST whether the tool reads or writes.
*/
var TRANSFER_EXEMPT_PATHS = [
	"/_emdash/api/admin/transfer",
	"/_emdash/api/mcp",
	"/_emdash/api/auth",
	"/_emdash/api/oauth",
	"/_emdash/api/well-known",
	"/_emdash/api/admin/users",
	"/_emdash/api/admin/api-tokens",
	"/_emdash/api/admin/oauth-clients",
	"/_emdash/api/admin/allowed-domains",
	"/_emdash/api/setup/dev-bypass",
	"/_emdash/api/setup/dev-reset",
	"/_emdash/api/dev",
	"/_emdash/api/typegen",
	"/_emdash/api/settings/cache/invalidate"
];
/**
* Entry edit locks coordinate editors and hold no portable data, so neither a
* transfer import nor a running export cares about them.
*/
var ENTRY_LOCK_PATTERN = /^\/_emdash\/api\/content\/[^/]+\/[^/]+\/lock$/;
/** Joining a co-editing room writes no content. */
var ROOM_JOIN_PATTERN = /^\/_emdash\/api\/content\/[^/]+\/[^/]+\/room$/;
/** Renewing a visual editing action token writes no site data. */
var VISUAL_ACTION_TOKEN_PATH = "/_emdash/api/visual-editing/action-token";
/** Editorial comment threads are neither imported nor exported, and hold no media. */
var EDITORIAL_THREAD_PATTERN = /^\/_emdash\/api\/content\/[^/]+\/[^/]+\/threads(?:\/|$)/;
/**
* Plugin lifecycle routes check the site write fence themselves, after
* authorization; fencing them here as well would query it twice. Their
* successful writes are still recorded for running exports.
*/
var ROUTE_CHECKED_PATTERNS = [
	/^\/_emdash\/api\/admin\/plugins\/[^/]+\/(?:enable|disable|uninstall|update)$/,
	/^\/_emdash\/api\/admin\/plugins\/marketplace\/[^/]+\/install$/,
	/^\/_emdash\/api\/admin\/plugins\/registry\/[^/]+\/(?:uninstall|update)$/,
	/^\/_emdash\/api\/admin\/plugins\/registry\/install$/
];
var SAFE_METHODS = /* @__PURE__ */ new Set([
	"GET",
	"HEAD",
	"OPTIONS"
]);
var SLASH = 47;
function underPrefix(pathname, prefix) {
	return pathname === prefix || pathname.startsWith(`${prefix}/`);
}
function normalizePathname(pathname) {
	let decoded = pathname;
	try {
		decoded = decodeURI(pathname);
	} catch {}
	return trimTrailingSlashes(decoded.toLowerCase());
}
function trimTrailingSlashes(path) {
	let end = path.length;
	while (end > 0 && path.charCodeAt(end - 1) === SLASH) end--;
	return path.slice(0, end);
}
/** Which fences apply to a request, or null when it is not a site write. */
function siteWriteFenceScope(method, pathname) {
	if (SAFE_METHODS.has(method.toUpperCase())) return null;
	const path = normalizePathname(pathname);
	if (!path.startsWith(API_PREFIX)) return null;
	if (ROOM_JOIN_PATTERN.test(path) || EDITORIAL_THREAD_PATTERN.test(path)) return null;
	if (path === VISUAL_ACTION_TOKEN_PATH) return null;
	if (ROUTE_CHECKED_PATTERNS.some((pattern) => pattern.test(path))) return {
		transfer: false,
		mediaUsage: false,
		recordWrite: true
	};
	const entryLock = ENTRY_LOCK_PATTERN.test(path);
	const transfer = !entryLock && !TRANSFER_EXEMPT_PATHS.some((prefix) => underPrefix(path, prefix));
	const mediaUsage = MEDIA_USAGE_FENCED_PATHS.some((prefix) => underPrefix(path, prefix));
	if (!transfer && !mediaUsage) return null;
	return {
		transfer,
		mediaUsage,
		recordWrite: !entryLock
	};
}
var onRequest$2 = defineMiddleware(async (context, next) => {
	const scope = siteWriteFenceScope(context.request.method, stripBasePath(context.url.pathname));
	if (!scope) return next();
	const db = context.locals.emdash?.db;
	if (!db) return next();
	if (!scope.transfer && !scope.mediaUsage) {
		const response = await next();
		if (response.ok) await recordSiteWrite(db);
		return response;
	}
	const fence = await readSiteWriteFence(db, scope);
	if (fence.error) return apiError(fence.error.code, fence.error.message, fence.error.status);
	const response = await next();
	if (scope.recordWrite && fence.exportRunning && response.ok) await recordSiteWrite(db);
	return response;
});
// node_modules/emdash/dist/toolbar-CAoRky7-.mjs
/**
* EmDash Toolbar Bootstrap (toolbar: "client")
*
* A tiny script injected into every public HTML response when the client
* toolbar mode is enabled. It is identical for every visitor, so the HTML
* stays fully cacheable by shared caches (Workers Cache, Cache Everything,
* Fastly, Varnish, …).
*
* Behavior: if this browser has logged into the admin (non-secret
* localStorage flag set by the admin SPA), render a small "Edit" pill.
* Clicking it verifies the session server-side and reloads the page with the
* `_edit` query param — that URL is always rendered fresh with the full
* server-side toolbar. Logged-out browsers pay one localStorage read and
* nothing else.
*/
/**
* Non-secret localStorage flag set by the admin SPA when an editor session
* exists in this browser. It only means "a session may exist" — the click
* handler verifies the real session before entering edit mode. The literal
* is duplicated in `@emdash-cms/admin` (Shell/Header), which cannot import
* from core.
*/
var EDITOR_FLAG_KEY = "emdash-editor";
/**
* localStorage flag set when the user dismisses the toolbar in this browser.
* Cleared the next time an editor opens the admin. Also duplicated in
* `@emdash-cms/admin`.
*/
var TOOLBAR_DISMISSED_KEY = "emdash-toolbar-dismissed";
/** Localized bootstrap labels written by the admin SPA for this browser. */
var TOOLBAR_LABELS_KEY = "emdash-toolbar-labels";
/**
* Query param that requests a fresh (never cached) editor render. Presence is
* verified server-side: non-editors are redirected to the canonical URL.
*/
var EDIT_PARAM = "_edit";
var TOOLBAR_BOOTSTRAP_SCRIPT = `
(function mountToolbar() {
  var flag, dismissed, labelsRaw;
  var labels = null;
  try {
    flag = localStorage.getItem("${EDITOR_FLAG_KEY}");
    dismissed = localStorage.getItem("${TOOLBAR_DISMISSED_KEY}");
    labelsRaw = localStorage.getItem("${TOOLBAR_LABELS_KEY}");
  } catch (e) {
    return;
  }
  if (!flag || dismissed) return;
  if (labelsRaw) {
    try {
      var storedLabels = JSON.parse(labelsRaw);
      if (storedLabels && typeof storedLabels.editMode === "string" && typeof storedLabels.hideToolbar === "string") {
        labels = storedLabels;
      }
    } catch (e) {}
  }
  if (!labels) {
    fetch("/_emdash/api/visual-editing/toolbar-labels", { credentials: "same-origin" })
      .then(function(response) { return response.ok ? response.json() : null; })
      .then(function(body) {
        var fetched = body && body.data;
        if (!fetched || typeof fetched.editMode !== "string" || typeof fetched.hideToolbar !== "string") return;
        try { localStorage.setItem("${TOOLBAR_LABELS_KEY}", JSON.stringify(fetched)); } catch (e) { return; }
        mountToolbar();
      })
      .catch(function() {});
    return;
  }
  // The server toolbar is present on _edit / edit-mode / preview renders.
  if (document.getElementById("emdash-toolbar")) return;

  var root = document.createElement("div");
  root.id = "emdash-toolbar-bootstrap";
  root.style.cssText = "position:fixed;bottom:16px;left:50%;transform:translateX(-50%);z-index:999999;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;font-size:13px;line-height:1;-webkit-font-smoothing:antialiased;";

  var inner = document.createElement("div");
  inner.style.cssText = "display:flex;align-items:center;gap:10px;padding:8px 16px;background:#1a1a1a;color:#e0e0e0;border-radius:999px;box-shadow:0 4px 24px rgba(0,0,0,0.3),0 0 0 1px rgba(255,255,255,0.08);white-space:nowrap;user-select:none;";

  var logo = document.createElement("span");
  logo.textContent = "EmDash";
  logo.style.cssText = "font-weight:600;font-size:12px;letter-spacing:0.02em;color:#fff;opacity:0.7;";

  var divider = document.createElement("span");
  divider.style.cssText = "width:1px;height:16px;background:rgba(255,255,255,0.15);";

  var editBtn = document.createElement("button");
  editBtn.textContent = labels.editMode;
  editBtn.style.cssText = "padding:4px 12px;background:#3b82f6;color:#fff;border:none;border-radius:999px;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;";

  var closeBtn = document.createElement("button");
  closeBtn.textContent = "\\u00d7";
  closeBtn.title = labels.hideToolbar;
  closeBtn.setAttribute("aria-label", labels.hideToolbar);
  closeBtn.style.cssText = "background:none;border:none;color:#666;cursor:pointer;font-size:16px;padding:0 2px;line-height:1;font-family:inherit;";

  editBtn.addEventListener("click", function() {
    editBtn.disabled = true;
    fetch("/_emdash/api/auth/me", {
      credentials: "same-origin",
      headers: { "X-EmDash-Request": "1" }
    })
    .then(function(r) { return r.ok ? r.json() : null; })
    .then(function(body) {
      var user = body && body.data;
      if (user && user.role >= 30) {
        var u = new URL(location.href);
        u.searchParams.set("${EDIT_PARAM}", "1");
        location.href = u.toString();
      } else if (user) {
        // Logged in but not an editor — the flag is stale for this browser.
        try { localStorage.removeItem("${EDITOR_FLAG_KEY}"); } catch (e) {}
        root.remove();
      } else {
        // No session — go to the admin login page.
        location.href = "/_emdash/admin/login";
      }
    })
    .catch(function() {
      editBtn.disabled = false;
    });
  });

  closeBtn.addEventListener("click", function() {
    try { localStorage.setItem("${TOOLBAR_DISMISSED_KEY}", "1"); } catch (e) {}
    root.remove();
  });

  inner.appendChild(logo);
  inner.appendChild(divider);
  inner.appendChild(editBtn);
  inner.appendChild(closeBtn);
  root.appendChild(inner);
  document.body.appendChild(root);
})();
`;
function renderToolbarBootstrap() {
	return `
<!-- EmDash Toolbar Bootstrap -->
<script>${TOOLBAR_BOOTSTRAP_SCRIPT}<\/script>
`;
}
var TOOLBAR_STYLE = `
  .emdash-img-upload-label {
    cursor: pointer;
  }

  #emdash-toolbar {
    position: fixed;
    bottom: 16px;
    left: 50%;
    transform: translateX(-50%);
    width: max-content;
    max-width: calc(100% - 32px);
    z-index: 999999;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    font-size: 13px;
    line-height: 1;
    -webkit-font-smoothing: antialiased;
  }

  .emdash-tb-inner {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 10px;
    padding: 8px 16px;
    background: #1a1a1a;
    color: #e0e0e0;
    border-radius: 999px;
    box-shadow: 0 4px 24px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.08);
    white-space: nowrap;
    user-select: none;
  }

  @media (max-width: 639px) {
    .emdash-tb-inner {
      border-radius: 12px;
    }
  }

  .emdash-tb-logo {
    font-weight: 600;
    font-size: 12px;
    letter-spacing: 0.02em;
    color: #fff;
    opacity: 0.7;
  }

  .emdash-tb-divider {
    width: 1px;
    height: 16px;
    background: rgba(255,255,255,0.15);
  }

  /* Toggle switch */
  .emdash-tb-toggle {
    display: flex;
    align-items: center;
    gap: 6px;
    cursor: pointer;
  }

  .emdash-tb-toggle input {
    position: absolute;
    opacity: 0;
    width: 0;
    height: 0;
  }

  .emdash-tb-toggle-track {
    position: relative;
    width: 32px;
    height: 18px;
    background: #444;
    border-radius: 9px;
    transition: background 0.2s;
  }

  .emdash-tb-toggle input:checked + .emdash-tb-toggle-track {
    background: #3b82f6;
  }

  .emdash-tb-toggle-thumb {
    position: absolute;
    top: 2px;
    left: 2px;
    width: 14px;
    height: 14px;
    background: #fff;
    border-radius: 50%;
    transition: transform 0.2s;
  }

  .emdash-tb-toggle input:checked + .emdash-tb-toggle-track .emdash-tb-toggle-thumb {
    transform: translateX(14px);
  }

  .emdash-tb-toggle-label {
    font-size: 12px;
    color: #aaa;
  }

  .emdash-tb-toggle input:checked ~ .emdash-tb-toggle-label {
    color: #fff;
  }

  /* Status area — flex for multiple badges */
  .emdash-tb-status {
    display: inline-flex;
    gap: 6px;
    align-items: center;
    min-width: 0;
    white-space: normal;
    overflow-wrap: anywhere;
  }

  /* Badges */
  .emdash-tb-badge {
    display: inline-flex;
    align-items: center;
    padding: 3px 8px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.02em;
    text-transform: uppercase;
  }

  .emdash-tb-badge--preview {
    background: rgba(139,92,246,0.2);
    color: #a78bfa;
  }

  .emdash-tb-badge--draft {
    background: rgba(245,158,11,0.2);
    color: #fbbf24;
  }

  .emdash-tb-badge--published {
    background: rgba(34,197,94,0.2);
    color: #4ade80;
  }

  .emdash-tb-badge--pending {
    background: rgba(59,130,246,0.2);
    color: #60a5fa;
  }

  .emdash-tb-badge--unsaved {
    background: rgba(245,158,11,0.2);
    color: #fbbf24;
  }

  .emdash-tb-badge--saving {
    background: rgba(148,163,184,0.2);
    color: #94a3b8;
  }

  .emdash-tb-badge--saved {
    background: rgba(34,197,94,0.2);
    color: #4ade80;
    transition: opacity 0.3s;
  }

  .emdash-tb-badge--error {
    background: rgba(239,68,68,0.2);
    color: #f87171;
  }

  /* Admin link */
  .emdash-tb-admin {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: #888;
    text-decoration: none;
    padding: 2px;
    border-radius: 4px;
    transition: color 0.15s;
  }

  .emdash-tb-admin:hover {
    color: #fff;
  }

  /* Publish button */
  .emdash-tb-publish {
    padding: 4px 12px;
    background: #3b82f6;
    color: #fff;
    border: none;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.15s;
    font-family: inherit;
  }

  .emdash-tb-publish:hover {
    background: #2563eb;
  }

  .emdash-tb-publish:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Dismiss button */
  .emdash-tb-dismiss {
    background: none;
    border: none;
    color: #666;
    cursor: pointer;
    font-size: 16px;
    line-height: 1;
    padding: 0 2px;
    font-family: inherit;
    transition: color 0.15s;
  }

  .emdash-tb-dismiss:hover {
    color: #fff;
  }

  /* Edit mode: editable hover styles — uses :has() to check toolbar state */
  body:has(#emdash-toolbar[data-edit-mode="true"]) [data-emdash-ref] {
    transition: box-shadow 0.15s, background-color 0.15s;
  }

  body:has(#emdash-toolbar[data-edit-mode="true"]) [data-emdash-ref]:hover {
    box-shadow: 0 0 0 2px rgba(59,130,246,0.5);
    border-radius: 4px;
    background-color: rgba(59,130,246,0.04);
    cursor: text;
  }

  /* Active editing state — override hover pencil cursor */
  [data-emdash-editing] {
    box-shadow: 0 0 0 2px #3b82f6 !important;
    border-radius: 4px !important;
    background-color: rgba(59,130,246,0.04) !important;
    cursor: text !important;
  }

  /* Suppress browser focus ring on contenteditable and tiptap editor */
  [data-emdash-editing]:focus,
  [data-emdash-ref] .tiptap:focus,
  [data-emdash-ref] .ProseMirror:focus {
    outline: none !important;
  }

  /* Image editor popover */
  .emdash-img-popover {
    position: fixed;
    z-index: 1000000;
    background: #1a1a1a;
    border-radius: 12px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.08);
    color: #e0e0e0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    font-size: 13px;
    width: 320px;
    overflow: hidden;
    animation: emdash-img-fadein 0.15s ease-out;
  }

  @keyframes emdash-img-fadein {
    from { opacity: 0; transform: translateY(4px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .emdash-img-popover-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 12px;
    border-bottom: 1px solid rgba(255,255,255,0.08);
  }

  .emdash-img-popover-title {
    font-weight: 600;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: #999;
  }

  .emdash-img-popover-close {
    background: none;
    border: none;
    color: #666;
    cursor: pointer;
    padding: 2px;
    line-height: 1;
    font-size: 16px;
    border-radius: 4px;
    transition: color 0.15s;
  }

  .emdash-img-popover-close:hover {
    color: #fff;
  }

  .emdash-img-popover-body {
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .emdash-img-preview {
    width: 100%;
    max-height: 160px;
    object-fit: contain;
    border-radius: 6px;
    background: #111;
  }

  .emdash-img-empty {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 80px;
    border: 2px dashed rgba(255,255,255,0.15);
    border-radius: 6px;
    color: #666;
    font-size: 12px;
  }

  .emdash-img-field {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .emdash-img-field label {
    font-size: 11px;
    font-weight: 600;
    color: #888;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .emdash-img-field input[type="text"] {
    background: #111;
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 6px;
    color: #e0e0e0;
    padding: 6px 8px;
    font-size: 13px;
    font-family: inherit;
    outline: none;
    transition: border-color 0.15s;
  }

  .emdash-img-field input[type="text"]:focus {
    border-color: #3b82f6;
  }

  .emdash-img-actions {
    display: flex;
    gap: 6px;
  }

  .emdash-img-btn {
    flex: 1;
    padding: 6px 10px;
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 6px;
    background: #222;
    color: #e0e0e0;
    font-size: 12px;
    font-family: inherit;
    cursor: pointer;
    transition: background 0.15s, border-color 0.15s;
    text-align: center;
    white-space: nowrap;
  }

  .emdash-img-btn:hover {
    background: #333;
    border-color: rgba(255,255,255,0.2);
  }

  .emdash-img-btn--primary {
    background: #3b82f6;
    border-color: #3b82f6;
    color: #fff;
  }

  .emdash-img-btn--primary:hover {
    background: #2563eb;
    border-color: #2563eb;
  }

  .emdash-img-btn--danger {
    color: #f87171;
    border-color: rgba(248,113,113,0.3);
  }

  .emdash-img-btn--danger:hover {
    background: rgba(248,113,113,0.1);
    border-color: rgba(248,113,113,0.5);
  }

  /* Media browser within the popover */
  .emdash-img-browser {
    border-top: 1px solid rgba(255,255,255,0.08);
    padding: 12px;
  }

  .emdash-img-browser-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 8px;
  }

  .emdash-img-browser-title {
    font-size: 12px;
    font-weight: 600;
    color: #999;
  }

  .emdash-img-browser-back {
    background: none;
    border: none;
    color: #3b82f6;
    cursor: pointer;
    font-size: 12px;
    font-family: inherit;
    padding: 2px 4px;
  }

  .emdash-img-browser-back:hover {
    text-decoration: underline;
  }

  .emdash-img-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 6px;
    max-height: 240px;
    overflow-y: auto;
  }

  .emdash-img-grid-item {
    aspect-ratio: 1;
    border-radius: 4px;
    overflow: hidden;
    cursor: pointer;
    border: 2px solid transparent;
    transition: border-color 0.15s;
    background: #111;
  }

  .emdash-img-grid-item:hover {
    border-color: rgba(59,130,246,0.5);
  }

  .emdash-img-grid-item--selected {
    border-color: #3b82f6;
  }

  .emdash-img-grid-item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .emdash-img-loading {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 80px;
    color: #666;
    font-size: 12px;
  }

  .emdash-img-drop {
    border: 2px dashed #3b82f6;
    background: rgba(59,130,246,0.05);
  }

  .emdash-img-uploading {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 0;
    color: #999;
    font-size: 12px;
  }

  .emdash-img-popover-backdrop {
    position: fixed;
    inset: 0;
    z-index: 999999;
  }

  /* Editorial comments */
  .emdash-cm-layer {
    position: absolute;
    top: 0;
    left: 0;
    width: 0;
    height: 0;
    z-index: 999998;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    -webkit-font-smoothing: antialiased;
  }

  .emdash-cm-trigger {
    position: absolute;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 3px;
    min-width: 24px;
    height: 24px;
    padding: 0 6px;
    border: none;
    border-radius: 999px;
    /* The comment popover's dark surface, text and line. */
    background: oklch(20.5% 0 0);
    color: oklch(97% 0 0);
    box-shadow: 0 2px 8px rgba(0,0,0,0.3), 0 0 0 1px oklch(32% 0 0);
    font: 600 11px/1 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    font-variant-numeric: tabular-nums;
    cursor: pointer;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.15s;
  }

  .emdash-cm-trigger[hidden] {
    display: none;
  }

  .emdash-cm-trigger--has-threads {
    background: #f59e0b;
    color: oklch(20.5% 0 0);
    box-shadow: 0 2px 8px rgba(0,0,0,0.3);
  }

  .emdash-cm-trigger--has-threads,
  .emdash-cm-trigger[data-active],
  .emdash-cm-trigger[data-focus-within],
  .emdash-cm-trigger[aria-expanded="true"],
  .emdash-cm-trigger:focus-visible {
    opacity: 1;
    pointer-events: auto;
  }

  /* The comment popover's focus ring, light or dark with the page. */
  .emdash-cm-trigger:focus-visible {
    outline: 2px solid light-dark(oklch(57.72% 0.2324 260), oklch(70.7% 0.165 254.624));
    outline-offset: 1px;
  }

  #emdash-toolbar .emdash-tb-hidden {
    display: none !important;
  }
`;
var TOOLBAR_SCRIPT = `
(function() {
  var toolbar = document.getElementById("emdash-toolbar");
  var toggle = document.getElementById("emdash-edit-toggle");
  var statusEl = document.getElementById("emdash-tb-status");
  var saveStatusEl = document.getElementById("emdash-tb-save-status");
  var publishBtn = document.getElementById("emdash-tb-publish");
  if (!toolbar || !toggle || !statusEl || !publishBtn || !saveStatusEl) return;

  // Dismissed in this browser (localStorage flag, cleared on the next admin
  // visit). Remove the toolbar entirely instead of rendering it.
  try {
    if (localStorage.getItem("emdash-toolbar-dismissed")) {
      toolbar.remove();
      return;
    }
  } catch (e) {
    // localStorage unavailable — render normally
  }

  var isEditMode = toolbar.getAttribute("data-edit-mode") === "true";
  var visualActionToken = toolbar.getAttribute("data-action-token") || "";
  var visualActionTokenErrorCode = ${JSON.stringify(VISUAL_ACTION_TOKEN_INVALID)};
  var toolbarLabels = JSON.parse(toolbar.getAttribute("data-labels") || "{}");
  var visualActionRefreshTimer = null;

  function showVisualActionRecovery() {
    waitingForPublish = false;
    if (visualActionRefreshTimer !== null) clearTimeout(visualActionRefreshTimer);
    visualActionRefreshTimer = null;
    statusEl.innerHTML = badgeHtml("error", toolbarLabels.sessionExpired);
    publishBtn.disabled = true;
    publishBtn.textContent = toolbarLabels.refreshPage;
  }

  function showPublishError(message) {
    waitingForPublish = false;
    statusEl.textContent = message || toolbarLabels.publishFailed;
    publishBtn.disabled = false;
    publishBtn.textContent = toolbarLabels.publish;
  }

  function scheduleVisualActionTokenRefresh(delay) {
    if (visualActionRefreshTimer !== null) clearTimeout(visualActionRefreshTimer);
    visualActionRefreshTimer = setTimeout(function() {
      visualActionRefreshTimer = null;
      refreshVisualActionToken();
    }, delay);
  }

  function refreshVisualActionToken() {
    return ecFetch("/_emdash/api/visual-editing/action-token", {
      method: "POST",
      credentials: "same-origin",
      headers: { "X-EmDash-Visual-Action": visualActionToken },
    })
    .then(function(res) {
      if (res.status === 401 || res.status === 403) {
        showVisualActionRecovery();
        return null;
      }
      if (!res.ok) throw new Error("Visual action token renewal failed");
      return res.json();
    })
    .then(function(body) {
      if (!body) return;
      if (!body.data || !body.data.token) throw new Error("Visual action token renewal returned no token");
      visualActionToken = body.data.token;
      scheduleVisualActionTokenRefresh(240000);
    })
    .catch(function(error) {
      console.error("Visual action token renewal failed:", error);
      scheduleVisualActionTokenRefresh(30000);
    });
  }

  if (visualActionToken) scheduleVisualActionTokenRefresh(240000);

  var dismissBtn = document.getElementById("emdash-tb-dismiss");
  if (dismissBtn) {
    dismissBtn.addEventListener("click", function() {
      try { localStorage.setItem("emdash-toolbar-dismissed", "1"); } catch (e) {}
      // Dismissing while edit mode is on would strand the user in edit mode
      // with no UI to leave it — clear the cookie too.
      if (isEditMode) {
        document.cookie = "emdash-edit-mode=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT";
        toolbar.remove();
        location.replace(location.href);
        return;
      }
      toolbar.remove();
    });
  }

  // CSRF-protected fetch — adds X-EmDash-Request header to all API calls
  function ecFetch(url, init) {
    init = init || {};
    init.headers = Object.assign({ "X-EmDash-Request": "1" }, init.headers || {});
    return fetch(url, init);
  }

  // --- Save status tracking ---
  var saveState = "idle"; // idle | unsaved | saving | saved | error
  var saveHideTimer = null;
  var pendingSaves = [];
  var waitingForPublish = false;

  function trackSave(save) {
    var settled = save.then(untrack, untrack);
    function untrack() {
      pendingSaves = pendingSaves.filter(function(pending) { return pending !== settled; });
    }
    pendingSaves.push(settled);
  }

  function badgeHtml(kind, label) {
    return '<span class="emdash-tb-badge emdash-tb-badge--' + kind + '">' + escapeAttr(label) + '</span>';
  }

  function setSaveState(state) {
    saveState = state;
    clearTimeout(saveHideTimer);

    switch (state) {
      case "unsaved":
        saveStatusEl.innerHTML = badgeHtml("unsaved", toolbarLabels.unsaved);
        break;
      case "saving":
        saveStatusEl.innerHTML = badgeHtml("saving", toolbarLabels.saving);
        break;
      case "saved":
        saveStatusEl.innerHTML = badgeHtml("saved", toolbarLabels.saved);
        saveHideTimer = setTimeout(function() {
          saveStatusEl.innerHTML = "";
          saveState = "idle";
        }, 2000);
        break;
      case "error":
        saveStatusEl.innerHTML = badgeHtml("error", toolbarLabels.saveFailed);
        saveHideTimer = setTimeout(function() {
          saveStatusEl.innerHTML = "";
          saveState = "idle";
        }, 3000);
        break;
      default:
        saveStatusEl.innerHTML = "";
    }
  }

  // Listen for save events from inline editors (e.g. PT editor)
  document.addEventListener("emdash:save", function(e) {
    var detail = e.detail || {};
    if (detail.state) {
      setSaveState(detail.state);
    }
  });

  // The inline Portable Text editor sends its own save requests and reports
  // each one here, so publish() can wait for it.
  document.addEventListener("emdash:save-pending", function(e) {
    if (e.detail && e.detail.done) {
      trackSave(e.detail.done);
    }
  });

  document.addEventListener("emdash:content-changed", function(e) {
    var detail = e.detail || {};
    if (detail.collection && detail.id) {
      showUnpublishedChanges(detail.collection, detail.id);
    }
  });

  // --- Entry status ---
  var pendingEntries = new Map();

  function entryKey(collection, id) {
    return JSON.stringify([collection, id]);
  }

  function updateStatus() {
    if (!isEditMode) {
      statusEl.innerHTML = "";
      publishBtn.classList.add("emdash-tb-hidden");
      return;
    }

    var hasDraft = false;
    var hasPublished = false;
    var adminRef = null;
    document.querySelectorAll("[data-emdash-ref]").forEach(function(element) {
      try {
        var ref = JSON.parse(element.getAttribute("data-emdash-ref"));
        if (!ref || !ref.collection || !ref.id || !ref.status) return;
        if (!adminRef) adminRef = ref;
        if (ref.status === "draft" || (ref.status === "published" && ref.hasDraft)) {
          pendingEntries.set(entryKey(ref.collection, ref.id), ref);
        }
        if (ref.status === "draft") hasDraft = true;
        if (ref.status === "published") hasPublished = true;
      } catch (e) {
        // ignore parse errors
      }
    });

    var adminLink = document.getElementById("emdash-tb-admin");
    if (adminLink && adminRef) {
      adminLink.href = "/_emdash/admin/content/" + encodeURIComponent(adminRef.collection) + "/" + encodeURIComponent(adminRef.id);
      adminLink.target = adminWindowName(adminRef.collection, adminRef.id);
      adminLink.classList.remove("emdash-tb-hidden");
    }

    if (hasDraft) {
      statusEl.innerHTML = badgeHtml("draft", toolbarLabels.draft);
    } else if (pendingEntries.size) {
      statusEl.innerHTML = badgeHtml("pending", toolbarLabels.unpublishedChanges);
    } else if (hasPublished) {
      statusEl.innerHTML = badgeHtml("published", toolbarLabels.published);
    } else {
      statusEl.innerHTML = "";
    }
    publishBtn.classList.toggle("emdash-tb-hidden", !pendingEntries.size);
  }

  publishBtn.onclick = function() { publish(); };

  // Publish action
  function publish(failedEntries, publishError) {
    failedEntries = failedEntries || new Set();
    waitingForPublish = true;
    publishBtn.disabled = true;
    publishBtn.textContent = toolbarLabels.publishing;

    if (pendingSaves.length) {
      Promise.all(pendingSaves).then(function() { publish(failedEntries, publishError); });
      return;
    }

    var next = Array.from(pendingEntries.entries()).find(function(entry) {
      return !failedEntries.has(entry[0]);
    });
    if (!next) {
      if (failedEntries.size) {
        showPublishError(publishError);
        return;
      }
      if (document.startViewTransition) {
        document.startViewTransition(function() { location.reload(); });
      } else {
        location.reload();
      }
      return;
    }

    var key = next[0];
    var ref = next[1];
    ecFetch("/_emdash/api/visual-editing/content/" + encodeURIComponent(ref.collection) + "/" + encodeURIComponent(ref.id) + "/publish", {
      method: "POST",
      credentials: "same-origin",
      headers: { "X-EmDash-Visual-Action": visualActionToken },
    })
    .then(function(res) {
      if (res.ok) {
        // A save during the request replaces the ref and still needs publishing.
        if (pendingEntries.get(key) === ref) pendingEntries.delete(key);
        publish(failedEntries, publishError);
      } else {
        if (res.status === 401) {
          showVisualActionRecovery();
          return;
        }
        return res.json().catch(function() { return null; }).then(function(body) {
          if (body && body.error && body.error.code === visualActionTokenErrorCode) {
            showVisualActionRecovery();
            return;
          }
          failedEntries.add(key);
          console.error("Publish failed:", res.status);
          publish(failedEntries, publishError || (body && body.error && body.error.message) || toolbarLabels.publishFailed);
        });
      }
    })
    .catch(function(err) {
      failedEntries.add(key);
      console.error("Publish failed:", err);
      publish(failedEntries, publishError || toolbarLabels.publishFailed);
    });
  }

  // Edit mode toggle
  toggle.addEventListener("change", function() {
    if (toggle.checked) {
      document.cookie = "emdash-edit-mode=true;path=/;samesite=lax";
    } else {
      document.cookie = "emdash-edit-mode=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT";
    }

    if (document.startViewTransition) {
      document.startViewTransition(function() { location.replace(location.href); });
    } else {
      location.replace(location.href);
    }
  });

  // --- Inline editing ---

  // Cached manifest (fetched once on first edit click)
  var manifestCache = null;
  var manifestPromise = null;

  function fetchManifest() {
    if (manifestCache) return Promise.resolve(manifestCache);
    if (manifestPromise) return manifestPromise;
    manifestPromise = ecFetch("/_emdash/api/manifest", { credentials: "same-origin" })
      .then(function(r) { return r.json(); })
      .then(function(m) {
        // The manifest endpoint wraps the payload in a { success, data } envelope (ApiResponse shape).
        // Unwrap it so getFieldKind can read manifest.collections directly.
        manifestCache = m && m.data ? m.data : m;
        return manifestCache;
      });
    return manifestPromise;
  }

  function getFieldKind(manifest, collection, field) {
    var col = manifest.collections && manifest.collections[collection];
    if (!col || !col.fields) return null;
    var f = col.fields[field];
    return f ? f.kind : null;
  }

  // Load manifest early so the first click can resolve field kinds without racing the event.
  if (isEditMode) {
    fetchManifest();
  }

  // Save a single field value. Never rejects: resolves to whether the save
  // succeeded, after the save badge already shows the outcome.
  function saveField(collection, id, field, value) {
    setSaveState("saving");
    var saved = ecFetch("/_emdash/api/content/" + encodeURIComponent(collection) + "/" + encodeURIComponent(id), {
      method: "PUT",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: { [field]: value } }),
    })
    .then(function(res) {
      if (res.ok) {
        setSaveState("saved");
        // A save creates/updates a draft — show unpublished changes
        showUnpublishedChanges(collection, id);
        return true;
      }
      setSaveState("error");
      console.error("Save failed:", res.status);
      return false;
    })
    .catch(function(err) {
      setSaveState("error");
      console.error("Save failed:", err);
      return false;
    });
    trackSave(saved);
    return saved;
  }

  function showUnpublishedChanges(collection, id) {
    pendingEntries.set(entryKey(collection, id), { collection: collection, id: id });
    statusEl.innerHTML = badgeHtml("pending", toolbarLabels.unpublishedChanges);
    publishBtn.classList.remove("emdash-tb-hidden");
    if (!waitingForPublish) {
      publishBtn.disabled = false;
      publishBtn.textContent = toolbarLabels.publish;
    }
  }

  // Plain text inline editing (contenteditable)
  var currentlyEditing = null;

  // Browsers add line breaks while editing as <br> or <div> elements (Shift+Enter,
  // pasted lines), which textContent drops.
  function editableText(element) {
    var text = "";
    (function walk(node) {
      for (var child = node.firstChild; child; child = child.nextSibling) {
        if (child.nodeType === Node.TEXT_NODE) {
          text += child.data;
        } else if (child.nodeName === "BR") {
          text += "\\n";
        } else {
          if (child.nodeName === "DIV" && text && text.slice(-1) !== "\\n") text += "\\n";
          walk(child);
        }
      }
    })(element);
    return text;
  }

  function caretRangeAt(x, y) {
    if (document.caretPositionFromPoint) {
      var position = document.caretPositionFromPoint(x, y);
      // Over a text input the offset counts into its value, which a range can't hold.
      if (!position || position.offsetNode.nodeType !== Node.TEXT_NODE) return null;
      var range = document.createRange();
      range.setStart(position.offsetNode, position.offset);
      return range;
    }
    return document.caretRangeFromPoint ? document.caretRangeFromPoint(x, y) : null;
  }

  function selectionPoints() {
    var selection = window.getSelection();
    return [selection.anchorNode, selection.anchorOffset, selection.focusNode, selection.focusOffset];
  }

  // A click on text moves the selection to where it landed (a caret, or the
  // end of a drag), and focusing the field keeps it there. A click on a link
  // leaves the selection where it was.
  var selectionAtMousedown = null;

  // Where to put the caret for a click, or null when the click placed it.
  function caretForClick(e) {
    var moved = !selectionAtMousedown || selectionPoints().some(function(point, i) {
      return point !== selectionAtMousedown[i];
    });
    return moved ? null : caretRangeAt(e.clientX, e.clientY);
  }

  function startTextEdit(element, annotation, caret, multiline) {
    if (currentlyEditing === element) return;
    if (currentlyEditing) endCurrentEdit();

    // Line breaks only belong in multi-line fields.
    function readText() {
      return multiline ? editableText(element) : element.textContent || "";
    }

    currentlyEditing = element;
    var originalText = readText();

    element.setAttribute("data-emdash-editing", "");
    element.contentEditable = "plaintext-only";
    element.focus();
    if (caret && element.contains(caret.startContainer)) {
      window.getSelection().collapse(caret.startContainer, caret.startOffset);
    }

    // Track dirty state via input events
    function handleInput() {
      var current = readText().trim();
      if (current !== originalText.trim()) {
        setSaveState("unsaved");
      } else {
        setSaveState("idle");
      }
    }

    function handleBlur() {
      element.removeEventListener("blur", handleBlur);
      element.removeEventListener("keydown", handleKeydown);
      element.removeEventListener("input", handleInput);
      element.contentEditable = "false";
      element.removeAttribute("data-emdash-editing");
      currentlyEditing = null;

      var newValue = readText().trim();
      if (newValue !== originalText.trim()) {
        saveField(annotation.collection, annotation.id, annotation.field, newValue);
      } else {
        setSaveState("idle");
      }
    }

    function handleKeydown(e) {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        element.blur();
      }
      if (e.key === "Escape") {
        element.textContent = originalText;
        setSaveState("idle");
        element.blur();
      }
    }

    element.addEventListener("input", handleInput);
    element.addEventListener("blur", handleBlur);
    element.addEventListener("keydown", handleKeydown);
  }

  function endCurrentEdit() {
    if (currentlyEditing) {
      currentlyEditing.blur();
    }
  }

  // Text fields are often rendered transformed (Markdown to HTML, truncated
  // excerpts). Saving the page text over the stored value would lose content,
  // so they are edited in place only when the page shows the stored text.
  function startTextEditIfShownAsStored(element, annotation, caret) {
    // Rendered markup means the text was transformed. Open the admin before the
    // lookup, while the click still lets popup blockers allow window.open().
    if (element.children.length > 0) {
      openAdmin(annotation);
      return;
    }
    ecFetch("/_emdash/api/content/" + encodeURIComponent(annotation.collection) + "/" + encodeURIComponent(annotation.id), {
      credentials: "same-origin"
    })
    .then(function(r) { return r.json(); })
    .then(function(body) {
      var item = body && body.data && body.data.item;
      var stored = item && item.data ? item.data[annotation.field] : null;
      if (typeof stored === "string" && stored.trim() === (element.textContent || "").trim()) {
        startTextEdit(element, annotation, caret, true);
      } else {
        openAdmin(annotation);
      }
    })
    .catch(function() {
      openAdmin(annotation);
    });
  }

  function adminWindowName(collection, id) {
    return "emdash-admin-" + encodeURIComponent(collection) + "/" + encodeURIComponent(id);
  }

  // Fallback: open admin
  function openAdmin(annotation) {
    var url = "/_emdash/admin/content/" + encodeURIComponent(annotation.collection) + "/" + encodeURIComponent(annotation.id);
    if (annotation.field) {
      url += "?field=" + encodeURIComponent(annotation.field);
    }
    window.open(url, adminWindowName(annotation.collection, annotation.id));
  }

  // --- Inline image editing ---
  var activeImagePopover = null;

  function closeImagePopover() {
    if (activeImagePopover) {
      activeImagePopover.backdrop.remove();
      activeImagePopover.popover.remove();
      if (activeImagePopover.escapeHandler) {
        document.removeEventListener("keydown", activeImagePopover.escapeHandler);
      }
      activeImagePopover = null;
    }
  }

  function startImageEdit(element, annotation) {
    closeImagePopover();

    // Find the current image value by fetching the entry
    var collection = annotation.collection;
    var id = annotation.id;
    var field = annotation.field;

    // Find img element inside the annotated container (or the element itself if it's an img)
    var imgEl = element.tagName === "IMG" ? element : element.querySelector("img");

    // Fetch current field value from the content API
    ecFetch("/_emdash/api/content/" + encodeURIComponent(collection) + "/" + encodeURIComponent(id), {
      credentials: "same-origin"
    })
    .then(function(r) { return r.json(); })
    .then(function(body) {
      if (!body || !body.success) throw new Error("Failed to load entry");
      showImagePopover(element, imgEl, annotation, body.data.item.data[field]);
    })
    .catch(function() {
      // If fetch fails, still show popover with what we can infer from DOM
      showImagePopover(element, imgEl, annotation, null);
    });
  }

  function showImagePopover(element, imgEl, annotation, currentValue) {
    closeImagePopover();

    var collection = annotation.collection;
    var id = annotation.id;
    var field = annotation.field;

    // Position near the element
    var rect = element.getBoundingClientRect();
    var viewportH = window.innerHeight;
    var viewportW = window.innerWidth;

    // Create backdrop for click-outside-to-close
    var backdrop = document.createElement("div");
    backdrop.className = "emdash-img-popover-backdrop";
    backdrop.addEventListener("click", function(e) {
      if (e.target === backdrop) closeImagePopover();
    });

    // Create popover
    var popover = document.createElement("div");
    popover.className = "emdash-img-popover";

    // Local images are stored without a URL (the site builds it at render
    // time), so preview what the page shows when the value carries none.
    var currentSrc = (currentValue && (currentValue.previewUrl || currentValue.src)) || (imgEl ? imgEl.src : null);
    var currentAlt = currentValue ? (currentValue.alt || "") : (imgEl ? (imgEl.alt || "") : "");

    // Build popover HTML
    var html = '';
    html += '<div class="emdash-img-popover-header">';
    html += '  <span class="emdash-img-popover-title">' + escapeAttr(toolbarLabels.image) + '</span>';
    html += '  <button class="emdash-img-popover-close" data-action="close">&times;</button>';
    html += '</div>';
    html += '<div class="emdash-img-popover-body" id="emdash-img-main">';

    if (currentSrc) {
      html += '<img class="emdash-img-preview" src="' + escapeAttr(currentSrc) + '" alt="" />';
    } else {
      html += '<div class="emdash-img-empty">' + escapeAttr(toolbarLabels.noImageSelected) + '</div>';
    }

    html += '<div class="emdash-img-field">';
    html += '  <label for="emdash-img-alt">' + escapeAttr(toolbarLabels.altText) + '</label>';
    html += '  <input type="text" id="emdash-img-alt" value="' + escapeAttr(currentAlt) + '" placeholder="' + escapeAttr(toolbarLabels.altTextPlaceholder) + '" />';
    html += '</div>';

    html += '<div class="emdash-img-actions">';
    html += '  <button class="emdash-img-btn emdash-img-btn--primary" data-action="browse">' + escapeAttr(toolbarLabels.replaceImage) + '</button>';
    html += '  <label class="emdash-img-btn emdash-img-upload-label">';
    html += '    ' + escapeAttr(toolbarLabels.uploadImage);
    html += '    <input type="file" accept="image/*" id="emdash-img-upload" hidden />';
    html += '  </label>';
    if (currentSrc) {
      html += '  <button class="emdash-img-btn emdash-img-btn--danger" data-action="remove">' + escapeAttr(toolbarLabels.removeImage) + '</button>';
    }
    html += '</div>';
    html += '</div>';

    popover.innerHTML = html;

    backdrop.appendChild(popover);
    document.body.appendChild(backdrop);

    // Position the popover
    positionPopover(popover, rect, viewportW, viewportH);

    // Escape key handler
    function handleEscape(e) {
      if (e.key === "Escape") {
        closeImagePopover();
        document.removeEventListener("keydown", handleEscape);
      }
    }
    document.addEventListener("keydown", handleEscape);

    activeImagePopover = {
      backdrop: backdrop,
      popover: popover,
      annotation: annotation,
      currentValue: currentValue,
      element: element,
      imgEl: imgEl,
      escapeHandler: handleEscape
    };

    // Event handlers
    popover.querySelector('[data-action="close"]').addEventListener("click", closeImagePopover);

    popover.querySelector('[data-action="browse"]').addEventListener("click", function() {
      showMediaBrowser(popover, annotation, currentValue, element, imgEl);
    });

    var uploadInput = popover.querySelector("#emdash-img-upload");
    uploadInput.addEventListener("change", function(e) {
      var file = e.target.files && e.target.files[0];
      if (file) handleImageUpload(file, popover, annotation, currentValue, element, imgEl);
    });

    var removeBtn = popover.querySelector('[data-action="remove"]');
    if (removeBtn) {
      removeBtn.addEventListener("click", function() {
        saveField(collection, id, field, null).then(function(saved) {
          if (saved && imgEl) {
            imgEl.style.display = "none";
          }
          closeImagePopover();
        });
      });
    }

    // Save alt text on change (debounced)
    var altInput = popover.querySelector("#emdash-img-alt");
    var altTimer = null;
    altInput.addEventListener("input", function() {
      clearTimeout(altTimer);
      altTimer = setTimeout(function() {
        var newAlt = altInput.value;
        if (currentValue) {
          var updated = Object.assign({}, currentValue, { alt: newAlt });
          saveField(collection, id, field, updated).then(function(saved) {
            if (saved && imgEl) imgEl.alt = newAlt;
          });
        }
      }, 500);
    });

    // Handle drag and drop on the popover body
    var body = popover.querySelector(".emdash-img-popover-body");
    body.addEventListener("dragover", function(e) {
      e.preventDefault();
      body.classList.add("emdash-img-drop");
    });
    body.addEventListener("dragleave", function() {
      body.classList.remove("emdash-img-drop");
    });
    body.addEventListener("drop", function(e) {
      e.preventDefault();
      body.classList.remove("emdash-img-drop");
      var file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file && file.type.startsWith("image/")) {
        handleImageUpload(file, popover, annotation, currentValue, element, imgEl);
      }
    });
  }

  function positionPopover(popover, targetRect, viewportW, viewportH) {
    var popoverW = 320;
    var gap = 8;

    // Try to place to the right of the element
    var left = targetRect.right + gap;
    var top = targetRect.top;

    // If it overflows right, place to the left
    if (left + popoverW > viewportW - 16) {
      left = targetRect.left - popoverW - gap;
    }
    // If it still overflows (narrow viewport), center below
    if (left < 16) {
      left = Math.max(16, (viewportW - popoverW) / 2);
      top = targetRect.bottom + gap;
    }
    // Clamp vertically
    if (top + 400 > viewportH - 80) { // 80 for toolbar
      top = Math.max(16, viewportH - 480);
    }
    if (top < 16) top = 16;

    popover.style.left = left + "px";
    popover.style.top = top + "px";
  }

  function escapeAttr(str) {
    return String(str || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function showMediaBrowser(popover, annotation, currentValue, element, imgEl) {
    var mainBody = popover.querySelector("#emdash-img-main");
    if (mainBody) mainBody.style.display = "none";

    // Remove existing browser if any
    var existing = popover.querySelector(".emdash-img-browser");
    if (existing) existing.remove();

    var browser = document.createElement("div");
    browser.className = "emdash-img-browser";

    browser.innerHTML = '<div class="emdash-img-browser-header">' +
      '<span class="emdash-img-browser-title">' + escapeAttr(toolbarLabels.mediaLibrary) + '</span>' +
      '<button class="emdash-img-browser-back">' + escapeAttr(toolbarLabels.back) + '</button>' +
      '</div>' +
      '<div class="emdash-img-loading">' + escapeAttr(toolbarLabels.loading) + '</div>';

    popover.appendChild(browser);

    browser.querySelector(".emdash-img-browser-back").addEventListener("click", function() {
      browser.remove();
      if (mainBody) mainBody.style.display = "";
    });

    // Fetch media
    ecFetch("/_emdash/api/media?mimeType=image/&limit=30", { credentials: "same-origin" })
    .then(function(r) { return r.json(); })
    .then(function(body) {
      if (!body || !body.success) throw new Error((body && body.error && body.error.message) || "Failed to load media");
      var items = body.data.items || [];
      var loadingEl = browser.querySelector(".emdash-img-loading");
      if (loadingEl) loadingEl.remove();

      if (items.length === 0) {
        var empty = document.createElement("div");
        empty.className = "emdash-img-loading";
        empty.textContent = toolbarLabels.noImagesFound;
        browser.appendChild(empty);
        return;
      }

      var grid = document.createElement("div");
      grid.className = "emdash-img-grid";

      items.forEach(function(item) {
        var thumb = document.createElement("div");
        thumb.className = "emdash-img-grid-item";
        if (currentValue && currentValue.id === item.id) {
          thumb.classList.add("emdash-img-grid-item--selected");
        }
        var thumbUrl = item.url || item.previewUrl || ("/_emdash/api/media/file/" + item.storageKey);
        thumb.innerHTML = '<img src="' + escapeAttr(thumbUrl) + '" alt="' + escapeAttr(item.alt || item.filename || "") + '" loading="lazy" />';

        thumb.addEventListener("click", function() {
          selectMediaItem(item, annotation, currentValue, element, imgEl);
        });

        grid.appendChild(thumb);
      });

      browser.appendChild(grid);
    })
    .catch(function(err) {
      var loadingEl = browser.querySelector(".emdash-img-loading");
      if (loadingEl) loadingEl.textContent = toolbarLabels.mediaLoadFailed;
      console.error("Media fetch error:", err);
    });
  }

  function selectMediaItem(item, annotation, currentValue, element, imgEl) {
    var collection = annotation.collection;
    var id = annotation.id;
    var field = annotation.field;

    var isLocal = !item.provider || item.provider === "local";
    var itemUrl = item.url || item.previewUrl || ("/_emdash/api/media/file/" + item.storageKey);

    var newValue = {
      id: item.id,
      provider: item.provider || "local",
      src: isLocal ? itemUrl : undefined,
      previewUrl: isLocal ? undefined : itemUrl,
      alt: item.alt || "",
      width: item.width,
      height: item.height,
      focalX: item.focalX == null ? undefined : item.focalX,
      focalY: item.focalY == null ? undefined : item.focalY,
      meta: item.meta,
      // The save replaces the whole field, so a dark variant not sent is deleted.
      darkVariant: currentValue ? currentValue.darkVariant : undefined
    };

    // Clean undefined fields
    Object.keys(newValue).forEach(function(k) {
      if (newValue[k] === undefined) delete newValue[k];
    });

    saveField(collection, id, field, newValue).then(function(saved) {
      // Update the image in the DOM
      if (saved && imgEl) {
        replacePageImageSource(imgEl, itemUrl);
        imgEl.alt = item.alt || "";
        imgEl.style.display = "";
      }
      closeImagePopover();
    });
  }

  // The rendered srcset/sizes (and any <picture> sources) still describe the
  // previous media and take precedence over src, so they have to go. The next
  // server render restores responsive variants for the new image.
  function replacePageImageSource(img, url) {
    var picture = img.parentElement;
    if (picture && picture.tagName === "PICTURE") {
      Array.prototype.forEach.call(picture.querySelectorAll("source"), function(source) {
        source.removeAttribute("srcset");
        source.removeAttribute("sizes");
      });
    }
    img.removeAttribute("srcset");
    img.removeAttribute("sizes");
    img.src = url;
  }

  function handleImageUpload(file, popover, annotation, currentValue, element, imgEl) {
    var collection = annotation.collection;
    var id = annotation.id;
    var field = annotation.field;

    // Show uploading state
    var mainBody = popover.querySelector("#emdash-img-main");
    var browserEl = popover.querySelector(".emdash-img-browser");
    if (browserEl) browserEl.remove();
    if (mainBody) {
      mainBody.innerHTML = '<div class="emdash-img-uploading">' +
        '<span>' + escapeAttr(toolbarLabels.uploadingFile.replace("{filename}", function() { return file.name; })) + '</span>' +
        '</div>';
      mainBody.style.display = "";
    }

    // Detect dimensions before upload
    var dimPromise = new Promise(function(resolve) {
      if (!file.type.startsWith("image/")) return resolve({});
      var img = new Image();
      img.onload = function() {
        resolve({ width: img.naturalWidth, height: img.naturalHeight });
        URL.revokeObjectURL(img.src);
      };
      img.onerror = function() {
        resolve({});
        URL.revokeObjectURL(img.src);
      };
      img.src = URL.createObjectURL(file);
    });

    dimPromise.then(function(dims) {
      // Generate a small thumbnail for server-side blurhash generation.
      // Thumbnail fits within a 64x64 box so extreme aspect ratios do not
      // create a large canvas client-side.
      var thumbPromise;
      if (dims.width && dims.height) {
        thumbPromise = new Promise(function(resolve) {
          try {
            var maxDim = Math.max(dims.width, dims.height);
            var scale = Math.min(1, 64 / maxDim);
            var thumbW = Math.max(1, Math.round(dims.width * scale));
            var thumbH = Math.max(1, Math.round(dims.height * scale));
            var canvas = document.createElement("canvas");
            canvas.width = thumbW;
            canvas.height = thumbH;
            var ctx = canvas.getContext("2d");
            if (ctx) {
              var img = new Image();
              img.onload = function() {
                try {
                  ctx.drawImage(img, 0, 0, thumbW, thumbH);
                  canvas.toBlob(function(blob) {
                    URL.revokeObjectURL(img.src);
                    resolve(blob);
                  }, "image/png");
                } catch (e) {
                  URL.revokeObjectURL(img.src);
                  resolve(null);
                }
              };
              img.onerror = function() {
                URL.revokeObjectURL(img.src);
                resolve(null);
              };
              img.src = URL.createObjectURL(file);
            } else {
              resolve(null);
            }
          } catch (e) {
            resolve(null);
          }
        });
      } else {
        thumbPromise = Promise.resolve(null);
      }

      return thumbPromise.then(function(thumbnail) {
        var formData = new FormData();
        formData.append("file", file);
        if (dims.width) formData.append("width", String(dims.width));
        if (dims.height) formData.append("height", String(dims.height));
        if (thumbnail) formData.append("thumbnail", thumbnail, "thumb.png");

        return ecFetch("/_emdash/api/media", {
          method: "POST",
          credentials: "same-origin",
          body: formData
        });
      });
    })
    .then(function(r) { return r.json(); })
    .then(function(body) {
      var item = body && body.success && body.data && body.data.item;
      if (!item) throw new Error((body && body.error && body.error.message) || "Upload failed");
      selectMediaItem(item, annotation, currentValue, element, imgEl);
    })
    .catch(function(err) {
      console.error("Upload error:", err);
      setSaveState("error");
      closeImagePopover();
    });
  }

  // Click handler for edit mode
  if (isEditMode) {
    document.addEventListener("mousedown", function() {
      selectionAtMousedown = selectionPoints();
    }, true);

    document.addEventListener("click", function(e) {
      var target = e.target;

      // Clicks inside the field being edited only move the caret; cancel them so
      // a link wrapping the field isn't followed.
      if (target.closest && target.closest("[data-emdash-editing]")) {
        e.preventDefault();
        return;
      }

      // Walk up to find annotated element
      while (target && target !== document.body) {
        var ref = target.getAttribute && target.getAttribute("data-emdash-ref");
        if (ref) {
          try {
            var annotation = JSON.parse(ref);

            // Entry-level annotation (no field) — keep walking for a field-level ancestor
            if (!annotation.field) {
              target = target.parentElement;
              continue;
            }

            // Read now: editing may only start once the manifest or the stored
            // value has loaded, and the page can scroll in the meantime.
            var caret = caretForClick(e);

            function dispatchInline(kind) {
              closeImagePopover();
              // Portable Text is edited in-page by InlinePortableTextEditor — do not open admin
              if (kind === "portableText") {
                return;
              }
              e.preventDefault();
              e.stopPropagation();
              if (kind === "string" || kind === "text") {
                startTextEdit(target, annotation, caret);
              } else if (kind === "richText") {
                startTextEditIfShownAsStored(target, annotation, caret);
              } else if (kind === "image") {
                startImageEdit(target, annotation);
              } else {
                openAdmin(annotation);
              }
            }

            if (manifestCache) {
              dispatchInline(getFieldKind(manifestCache, annotation.collection, annotation.field));
            } else {
              // The click can only be cancelled now, so a link wrapping the field
              // isn't followed while the manifest loads.
              e.preventDefault();
              fetchManifest().then(function(manifest) {
                dispatchInline(getFieldKind(manifest, annotation.collection, annotation.field));
              });
            }
          } catch (err) {
            console.error("Failed to parse emdash ref:", err);
          }
          return;
        }
        target = target.parentElement;
      }
    }, true);
  }

  // --- Editorial comments ---
  // Controls live in a layer outside the annotated elements, because inline
  // editing reads and saves those elements' text.
  var COMMENT_ICON = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
  var COMMENT_REQUEST_LIMIT = 4;
  var threadsByEntry = new Map();
  var failedCommentEntries = new Set();
  var commentTargets = [];
  var commentTargetsByElement = new Map();
  var commentLayer = null;
  var openCommentTarget = null;
  var openCommentThreadId = null;
  // Whether the open popover shows only one text's threads or a draft, not the whole list.
  var openCommentScoped = false;
  var openCommentToken = 0;
  var commentOpenCount = 0;
  var hoveredCommentTarget = null;
  var focusedCommentTarget = null;
  var commentLayoutFrame = null;

  function fillLabel(label, values) {
    return String(label).replace(/\\{(\\w+)\\}/g, function(match, name) {
      return Object.prototype.hasOwnProperty.call(values, name) ? values[name] : match;
    });
  }

  function parseAnnotation(element) {
    try {
      var ref = JSON.parse(element.getAttribute("data-emdash-ref"));
      return ref && typeof ref.collection === "string" && typeof ref.id === "string" ? ref : null;
    } catch (e) {
      return null;
    }
  }

  // Threads anchor to top-level fields, so a nested ref such as "seo.title"
  // collects the threads of "seo".
  function anchorField(annotation) {
    return annotation.field ? String(annotation.field).split(".")[0] : null;
  }

  // A field's threads go to the entry's badge when the page shows no badge
  // for the field, so they can still be reached.
  function fieldHasBadge(key, field) {
    return commentTargets.some(function(target) {
      return target.visible !== false && anchorField(target.annotation) === field &&
        entryKey(target.annotation.collection, target.annotation.id) === key;
    });
  }

  function threadsFor(annotation) {
    var field = anchorField(annotation);
    var key = entryKey(annotation.collection, annotation.id);
    var threads = threadsByEntry.get(key) || [];
    return threads.filter(function(thread) {
      var anchor = thread.anchor || {};
      if (field) return anchor.type !== "entry" && anchor.field === field;
      return anchor.type === "entry" || !anchor.field || !fieldHasBadge(key, anchor.field);
    });
  }

  function fieldLabel(annotation) {
    var field = anchorField(annotation);
    var collection = manifestCache && manifestCache.collections && manifestCache.collections[annotation.collection];
    var definition = collection && collection.fields && collection.fields[field];
    return (definition && definition.label) || field;
  }

  function threadsUrl(annotation) {
    return "/_emdash/api/content/" + encodeURIComponent(annotation.collection) + "/" + encodeURIComponent(annotation.id) + "/threads";
  }

  function fetchOpenThreads(annotation) {
    var items = [];
    function page(cursor) {
      var url = threadsUrl(annotation) + "?status=open&limit=100" + (cursor ? "&cursor=" + encodeURIComponent(cursor) : "");
      return ecFetch(url, { credentials: "same-origin" })
        .then(function(res) {
          if (!res.ok) {
            var error = new Error("Thread list failed: " + res.status);
            error.status = res.status;
            throw error;
          }
          return res.json();
        })
        .then(function(body) {
          var data = body && body.data;
          if (!data || !Array.isArray(data.items)) throw new Error("Thread list returned no items");
          items = items.concat(data.items);
          return data.nextCursor ? page(data.nextCursor) : items;
        });
    }
    return page(null);
  }

  // Entries waiting for their threads, loaded at most COMMENT_REQUEST_LIMIT at a time.
  var commentLoadQueue = [];
  var commentLoadsInFlight = 0;

  function queueEntryThreads(entry) {
    if (entry.state !== null) return;
    entry.state = "queued";
    commentLoadQueue.push(entry);
    pumpEntryThreads();
  }

  function pumpEntryThreads() {
    while (commentLoadsInFlight < COMMENT_REQUEST_LIMIT && commentLoadQueue.length > 0) {
      commentLoadsInFlight++;
      loadEntryThreads(commentLoadQueue.shift()).then(finishEntryThreads, finishEntryThreads);
    }
  }

  function finishEntryThreads() {
    commentLoadsInFlight--;
    pumpEntryThreads();
  }

  function sendThreadRequest(url, method, payload) {
    return ecFetch(url, {
      method: method,
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
    .then(function(res) {
      return res.json().catch(function() { return null; }).then(function(body) {
        if (!res.ok || !body || !body.data) throw new Error("Thread request failed: " + res.status);
        return body.data;
      });
    });
  }

  function storeThread(annotation, thread) {
    var key = entryKey(annotation.collection, annotation.id);
    var threads = (threadsByEntry.get(key) || []).filter(function(existing) { return existing.id !== thread.id; });
    if (thread.status === "open") {
      var index = (threadsByEntry.get(key) || []).findIndex(function(existing) { return existing.id === thread.id; });
      if (index === -1) threads.push(thread);
      else threads.splice(index, 0, thread);
    }
    threadsByEntry.set(key, threads);
    commentTargets.forEach(function(target) {
      if (entryKey(target.annotation.collection, target.annotation.id) === key && target.button) renderCommentTrigger(target);
    });
    scheduleCommentLayout();
    sendThreadsToEditors(annotation.collection, annotation.id);
  }

  function sameAnnotation(a, b) {
    return a.collection === b.collection && a.id === b.id && (a.field || null) === (b.field || null);
  }

  // Inline editors highlight the text and block threads of their field, and
  // can start new ones once this entry's threads have loaded.
  function sendThreadsToEditors(collection, id) {
    var key = entryKey(collection, id);
    var canComment = threadsByEntry.has(key) && !failedCommentEntries.has(key);
    commentTargets.forEach(function(target) {
      var annotation = target.annotation;
      if (!target.inlineEditor || entryKey(annotation.collection, annotation.id) !== key) return;
      document.dispatchEvent(new CustomEvent("emdash:editorial-threads", {
        detail: {
          collection: annotation.collection,
          id: annotation.id,
          field: annotation.field,
          threads: threadsFor(annotation),
          labels: canComment ? toolbarLabels : null,
        },
      }));
    });
  }

  function commentTitle(annotation) {
    return annotation.field
      ? fillLabel(toolbarLabels.commentsOnField, { field: fieldLabel(annotation) })
      : toolbarLabels.commentsOnEntry;
  }

  function renderCommentTrigger(target) {
    var annotation = target.annotation;
    var count = threadsFor(annotation).length;
    var button = target.button;
    if (!button) {
      button = document.createElement("button");
      button.type = "button";
      button.className = "emdash-cm-trigger";
      button.setAttribute("aria-haspopup", "dialog");
      button.setAttribute("aria-expanded", "false");
      button.addEventListener("click", function(e) {
        e.preventDefault();
        toggleComments(target);
      });
      button.hidden = true;
      target.button = button;
      if (hoveredCommentTarget === target) button.setAttribute("data-active", "");
      if (focusedCommentTarget === target) button.setAttribute("data-focus-within", "");
      // Keep buttons in the document order of their targets, so tabbing
      // through the layer follows the page.
      var index = commentTargets.indexOf(target);
      var next = null;
      for (var i = index + 1; i < commentTargets.length && !next; i++) next = commentTargets[i].button;
      commentLayer.insertBefore(button, next);
    }
    var name;
    if (count) {
      name = annotation.field
        ? fillLabel(toolbarLabels.commentsOnFieldCount, { field: fieldLabel(annotation), count: String(count) })
        : fillLabel(toolbarLabels.commentsOnEntryCount, { count: String(count) });
    } else {
      name = annotation.field
        ? fillLabel(toolbarLabels.commentOnField, { field: fieldLabel(annotation) })
        : toolbarLabels.commentOnEntry;
    }
    button.innerHTML = COMMENT_ICON;
    if (count) {
      var countEl = document.createElement("span");
      countEl.textContent = String(count);
      button.appendChild(countEl);
    }
    button.classList.toggle("emdash-cm-trigger--has-threads", count > 0);
    button.setAttribute("aria-label", name);
    button.title = name;
  }

  function scheduleCommentLayout() {
    if (commentLayoutFrame !== null) return;
    commentLayoutFrame = requestAnimationFrame(function() {
      commentLayoutFrame = null;
      layoutComments();
    });
  }

  function isRtl(element) {
    return getComputedStyle(element).direction === "rtl";
  }

  var COMMENT_BADGE_EDGE = 8;

  function clampX(x, width) {
    return Math.max(COMMENT_BADGE_EDGE, Math.min(x, document.documentElement.clientWidth - width - COMMENT_BADGE_EDGE));
  }

  var COMMENT_BADGE_GAP = 4;

  function isShown(element) {
    if (!element.isConnected) return false;
    if (typeof element.checkVisibility === "function" && !element.checkVisibility({ visibilityProperty: true })) return false;
    var rect = element.getBoundingClientRect();
    return rect.width > 0 || rect.height > 0;
  }

  // True when an ancestor that clips its overflow, short of the page's own
  // scroller, has the point outside its padding box.
  function isClipped(element, x, y) {
    var scroller = document.scrollingElement || document.documentElement;
    for (var node = element.parentElement; node && node !== scroller && node !== document.body; node = node.parentElement) {
      var style = getComputedStyle(node);
      var clipsX = style.overflowX !== "visible";
      var clipsY = style.overflowY !== "visible";
      if (!clipsX && !clipsY) continue;
      var box = node.getBoundingClientRect();
      var left = box.left + node.clientLeft;
      var top = box.top + node.clientTop;
      if (clipsX && (x < left - 1 || x > left + node.clientWidth + 1)) return true;
      if (clipsY && (y < top - 1 || y > top + node.clientHeight + 1)) return true;
    }
    return false;
  }

  function overlaps(a, b) {
    return a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
  }

  // Each badge sits on its element's top end corner, kept inside the page's
  // edges. A badge that would cover one already placed, such as a field's on
  // its entry's shared corner, moves towards the start of the line until it is
  // clear, or to a row below when that would take it off screen. Layout is
  // read in passes between the writes, so a scroll frame forces at most one
  // reflow.
  function layoutComments() {
    if (!commentLayer) return;
    var origin = commentLayer.getBoundingClientRect();
    var items = [];
    commentTargets.forEach(function(target) {
      if (!target.button) return;
      var rect = target.element.getBoundingClientRect();
      var rtl = isRtl(target.element);
      var visible = isShown(target.element);
      var shown = visible && !isClipped(target.element, rtl ? rect.left : rect.right, rect.top);
      items.push({ target: target, rect: rect, rtl: rtl, visible: visible, shown: shown });
    });
    var changedEntries = new Set();
    items.forEach(function(item) {
      if ((item.target.visible !== false) !== item.visible) {
        item.target.visible = item.visible;
        changedEntries.add(entryKey(item.target.annotation.collection, item.target.annotation.id));
      }
      item.target.button.hidden = !item.shown;
      if (!item.shown && openCommentTarget === item.target && commentsPopover) {
        commentsPopover.then(function(popover) { popover.close(); });
      }
    });
    items.forEach(function(item) {
      var annotation = item.target.annotation;
      if (!annotation.field && changedEntries.has(entryKey(annotation.collection, annotation.id))) {
        renderCommentTrigger(item.target);
      }
    });
    var shown = items.filter(function(item) { return item.shown; });
    shown.forEach(function(item) {
      item.width = item.target.button.offsetWidth;
      item.height = item.target.button.offsetHeight;
    });
    var placed = [];
    shown.forEach(function(item) {
      var rect = item.rect;
      var rtl = item.rtl;
      var startX = clampX(rtl ? rect.left - item.width / 2 : rect.right - item.width / 2, item.width);
      var startY = Math.max(origin.top + COMMENT_BADGE_EDGE, rect.top - item.height / 2);
      var box = { x: startX, y: startY, width: item.width, height: item.height };
      for (var i = 0; i < placed.length; i++) {
        if (!overlaps(box, placed[i])) continue;
        var x = rtl ? placed[i].x + placed[i].width + COMMENT_BADGE_GAP : placed[i].x - box.width - COMMENT_BADGE_GAP;
        if (clampX(x, box.width) === x) {
          box.x = x;
        } else {
          box.x = startX;
          box.y = placed[i].y + placed[i].height + COMMENT_BADGE_GAP;
        }
        i = -1;
      }
      placed.push(box);
      item.target.button.style.left = (box.x - origin.left) + "px";
      item.target.button.style.top = (box.y - origin.top) + "px";
    });
  }

  function setFocusedCommentTarget(target) {
    if (focusedCommentTarget === target) return;
    if (focusedCommentTarget && focusedCommentTarget.button) focusedCommentTarget.button.removeAttribute("data-focus-within");
    focusedCommentTarget = target;
    if (target && target.button) target.button.setAttribute("data-focus-within", "");
  }

  function setHoveredCommentTarget(target) {
    if (hoveredCommentTarget === target) return;
    if (hoveredCommentTarget && hoveredCommentTarget.button) hoveredCommentTarget.button.removeAttribute("data-active");
    hoveredCommentTarget = target;
    if (target && target.button) target.button.setAttribute("data-active", "");
  }

  var COMMENTS_ISLAND_PAGE = "/_emdash/visual-editing/comments";
  var commentsPopover = null;
  var commentsUnavailable = false;

  // The popover is a React island on COMMENTS_ISLAND_PAGE, which the site's
  // Astro build bundles. Astro renders a client:only island as
  // <astro-island component-url="..." component-export="..."
  // before-hydration-url="...">, and those attributes are the only part of
  // Astro's island markup the toolbar reads. Like Astro's own island loader,
  // it imports before-hydration-url first when present: in astro dev that
  // installs the React refresh preamble the component's module checks for.
  function findCommentsIsland(html) {
    var island = new DOMParser().parseFromString(html, "text/html").querySelector("astro-island[component-url]");
    if (!island) return null;
    var beforeHydration = island.getAttribute("before-hydration-url");
    return {
      url: new URL(island.getAttribute("component-url"), location.href).href,
      exportName: island.getAttribute("component-export") || "default",
      beforeHydrationUrl: beforeHydration ? new URL(beforeHydration, location.href).href : null,
    };
  }

  // Fetches the island page and imports the popover once per page; clicks
  // made while it loads share the same promise.
  function loadCommentsPopover() {
    if (!commentsPopover) {
      commentsPopover = ecFetch(COMMENTS_ISLAND_PAGE, { credentials: "same-origin" })
        .then(function(res) {
          if (!res.ok) throw new Error(COMMENTS_ISLAND_PAGE + " returned " + res.status);
          return res.text();
        })
        .then(function(html) {
          var island = findCommentsIsland(html);
          if (!island) throw new Error("No island with a component-url on " + COMMENTS_ISLAND_PAGE);
          var ready = island.beforeHydrationUrl ? import(island.beforeHydrationUrl) : Promise.resolve();
          return ready.then(function() { return import(island.url); }).then(function(module) {
            var host = module[island.exportName];
            if (!host || typeof host.mount !== "function") {
              throw new Error(island.url + " has no " + island.exportName + ".mount()");
            }
            return host.mount();
          });
        });
    }
    return commentsPopover;
  }

  function adminEntryUrl(annotation) {
    return "/_emdash/admin/content/" + encodeURIComponent(annotation.collection) + "/" + encodeURIComponent(annotation.id);
  }

  // Where a badge leads when the popover can't load: its first open thread,
  // or the entry.
  function commentFallbackUrl(target) {
    var threads = threadsFor(target.annotation);
    return threads.length
      ? adminEntryUrl(target.annotation) + "?thread=" + encodeURIComponent(threads[0].id)
      : adminEntryUrl(target.annotation);
  }

  function useCommentLinks() {
    commentsUnavailable = true;
    commentTargets.forEach(function(target) {
      if (target.button) target.button.removeAttribute("aria-haspopup");
    });
  }

  function toggleComments(target) {
    if (commentsUnavailable) {
      openComments(target, null);
      return;
    }
    loadCommentsPopover().then(
      function(popover) {
        // A badge clicked while its popover shows one text's threads switches to the whole list.
        if (openCommentTarget === target && !openCommentScoped) popover.close();
        else showComments(popover, target, null);
      },
      function() { openComments(target, null); }
    );
  }

  function dispatchCommentsClosed(target) {
    if (!target.inlineEditor) return;
    document.dispatchEvent(new CustomEvent("emdash:editorial-closed", {
      detail: { collection: target.annotation.collection, id: target.annotation.id, field: target.annotation.field },
    }));
  }

  // request: null for the badge, { threadId, threadIds } to show the threads on
  // one text, marking threadId, or { draft: { anchor } } to start a thread on
  // text in an inline editor.
  // Requests from an inline editor can add the text's position and, when
  // focus should move into the popover, the element to give it back to.
  function openComments(target, request) {
    if (commentsUnavailable) {
      window.open(commentFallbackUrl(target), adminWindowName(target.annotation.collection, target.annotation.id));
      return;
    }
    loadCommentsPopover()
      .then(function(popover) { showComments(popover, target, request); })
      .catch(function(err) {
        console.error("[emdash] The comment popover failed to load; comment badges now open the admin:", err);
        useCommentLinks();
        window.open(commentFallbackUrl(target), adminWindowName(target.annotation.collection, target.annotation.id));
      });
  }

  function showComments(popover, target, request) {
    var threadId = request && typeof request.threadId === "string" ? request.threadId : null;
    // A request that moves focus into the popover opens it again, so focus gets there.
    var takesFocus = Boolean(request && request.returnFocus);
    if (openCommentTarget === target && threadId && openCommentThreadId === threadId && !takesFocus) return;
    var token = ++commentOpenCount;
    openCommentToken = token;
    openCommentTarget = target;
    openCommentThreadId = threadId;
    openCommentScoped = Boolean(threadId || (request && request.draft));
    target.button.setAttribute("aria-expanded", "true");
    var annotation = target.annotation;
    var threads = threadsFor(annotation);
    var fieldLabels = {};
    threads.forEach(function(thread) {
      var field = thread.anchor && thread.anchor.field;
      if (field) fieldLabels[field] = fieldLabel({ collection: annotation.collection, field: field });
    });
    popover.open({
      anchor: target.button,
      position: request && request.position ? request.position : null,
      returnFocus: request && request.returnFocus ? request.returnFocus : null,
      title: commentTitle(annotation),
      field: anchorField(annotation),
      threads: threads,
      fieldLabels: fieldLabels,
      loadFailed: failedCommentEntries.has(entryKey(annotation.collection, annotation.id)),
      labels: toolbarLabels,
      threadsUrl: threadsUrl(annotation),
      adminUrl: adminEntryUrl(annotation),
      adminTarget: adminWindowName(annotation.collection, annotation.id),
      draft: request && request.draft ? request.draft : null,
      focusThreadId: threadId,
      threadIds: threadId && request.threadIds ? request.threadIds : null,
      request: sendThreadRequest,
      onThreadChange: function(thread) { storeThread(annotation, thread); },
      onClose: function() {
        // A popover that replaced this one on the same target keeps it open.
        if (openCommentToken !== token && openCommentTarget === target) return;
        target.button.setAttribute("aria-expanded", "false");
        if (openCommentToken === token) {
          openCommentToken = 0;
          openCommentTarget = null;
          openCommentThreadId = null;
          openCommentScoped = false;
        }
        dispatchCommentsClosed(target);
      },
    });
  }

  var commentEntries = new Map();
  var commentObserver = null;
  var commentManifest = null;

  function addCommentTarget(element, annotation) {
    var target = { element: element, annotation: annotation, button: null, inlineEditor: false };
    var next = commentTargets.findIndex(function(other) {
      return other.element.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_PRECEDING;
    });
    if (next === -1) commentTargets.push(target);
    else commentTargets.splice(next, 0, target);
    commentTargetsByElement.set(element, target);
    if (commentObserver) commentObserver.observe(element);
    var key = entryKey(annotation.collection, annotation.id);
    if (!commentEntries.has(key)) commentEntries.set(key, { annotation: annotation, targets: [], state: null });
    commentEntries.get(key).targets.push(target);
    return target;
  }

  function showEntryComments(entry) {
    return commentManifest.then(function() {
      entry.targets.forEach(renderCommentTrigger);
      scheduleCommentLayout();
      sendThreadsToEditors(entry.annotation.collection, entry.annotation.id);
    });
  }

  function loadEntryThreads(entry) {
    var key = entryKey(entry.annotation.collection, entry.annotation.id);
    entry.state = "loading";
    return fetchOpenThreads(entry.annotation)
      .then(function(threads) {
        threadsByEntry.set(key, threads);
        failedCommentEntries.delete(key);
        entry.state = "done";
        return showEntryComments(entry);
      })
      .catch(function(err) {
        console.error("Failed to load comments:", err);
        // 401 and 403 mean this user can't take part in editorial comments.
        if (err && (err.status === 401 || err.status === 403)) {
          entry.state = "forbidden";
          return;
        }
        entry.state = "done";
        if (!threadsByEntry.has(key)) failedCommentEntries.add(key);
        return showEntryComments(entry);
      });
  }

  function commentTargetFor(node) {
    for (var element = node; element && element !== document.body; element = element.parentElement) {
      var target = commentTargetsByElement.get(element);
      if (target) return target;
    }
    return null;
  }

  function registerInlineEditor(detail) {
    if (!detail || !(detail.element instanceof Element)) return;
    if (typeof detail.collection !== "string" || typeof detail.id !== "string" || typeof detail.field !== "string") return;
    var annotation = { collection: detail.collection, id: detail.id, field: detail.field };
    var target = commentTargets.find(function(candidate) {
      return candidate.element === detail.element ||
        (sameAnnotation(candidate.annotation, annotation) && candidate.element.contains(detail.element));
    });
    var added = !target;
    if (added) target = addCommentTarget(detail.element, annotation);
    target.inlineEditor = true;
    var entry = commentEntries.get(entryKey(annotation.collection, annotation.id));
    if (entry.state === null) {
      queueEntryThreads(entry);
    } else if (entry.state === "done") {
      if (added) showEntryComments(entry);
      else sendThreadsToEditors(annotation.collection, annotation.id);
    }
  }

  function inlineEditorTarget(detail) {
    if (!detail) return null;
    return commentTargets.find(function(target) {
      return target.inlineEditor && target.button &&
        target.annotation.collection === detail.collection &&
        target.annotation.id === detail.id &&
        target.annotation.field === detail.field;
    }) || null;
  }

  function startEditorialComments() {
    commentLayer = document.createElement("div");
    commentLayer.className = "emdash-cm-layer";
    document.body.appendChild(commentLayer);
    commentManifest = fetchManifest().catch(function() { return null; });
    if (typeof ResizeObserver === "function") {
      commentObserver = new ResizeObserver(scheduleCommentLayout);
      commentObserver.observe(document.body);
    }

    document.querySelectorAll("[data-emdash-ref]").forEach(function(element) {
      if (toolbar.contains(element)) return;
      var annotation = parseAnnotation(element);
      if (annotation) addCommentTarget(element, annotation);
    });
    commentEntries.forEach(queueEntryThreads);

    document.addEventListener("emdash:inline-editor-ready", function(e) {
      registerInlineEditor(e.detail);
    });
    document.addEventListener("emdash:editorial-open", function(e) {
      var target = inlineEditorTarget(e.detail);
      if (!target) return;
      var detail = e.detail;
      var request = detail.draft && detail.draft.anchor ? { draft: { anchor: detail.draft.anchor } } : { threadId: detail.threadId };
      if (detail.position && typeof detail.position.getBoundingClientRect === "function") request.position = detail.position;
      if (detail.returnFocus instanceof HTMLElement) request.returnFocus = detail.returnFocus;
      if (Array.isArray(detail.threadIds)) {
        request.threadIds = detail.threadIds.filter(function(id) { return typeof id === "string"; });
      }
      openComments(target, request);
    });
    document.addEventListener("emdash:editorial-anchors-changed", function(e) {
      var detail = e.detail;
      var entry = detail && commentEntries.get(entryKey(detail.collection, detail.id));
      if (entry && entry.state === "done") loadEntryThreads(entry);
    });

    document.addEventListener("mouseover", function(e) {
      var node = e.target;
      if (!node || !node.closest) return;
      var trigger = node.closest(".emdash-cm-trigger");
      var target = null;
      if (trigger) {
        target = commentTargets.find(function(candidate) { return candidate.button === trigger; }) || null;
      } else if (!node.closest("[data-emdash-comments]")) {
        target = commentTargetFor(node);
      } else {
        return;
      }
      setHoveredCommentTarget(target);
    });

    document.addEventListener("focusin", function(e) {
      var node = e.target;
      if (!node || !node.closest || node.closest(".emdash-cm-trigger, [data-emdash-comments]")) return;
      setFocusedCommentTarget(commentTargetFor(node));
    });
    document.addEventListener("focusout", function(e) {
      if (!e.relatedTarget) setFocusedCommentTarget(null);
    });

    document.addEventListener("scroll", scheduleCommentLayout, { capture: true, passive: true });
    window.addEventListener("resize", scheduleCommentLayout);
    window.addEventListener("load", scheduleCommentLayout);
    // Inline editors hydrate after this script; any already on the page announce themselves.
    document.dispatchEvent(new CustomEvent("emdash:editorial-comments-start"));
  }

  if (isEditMode) {
    startEditorialComments();
  }

  updateStatus();
})();
`;
function renderToolbar(config) {
	const { editMode, isPreview, actionToken = "", labels, hidden = false } = config;
	return `
<!-- EmDash Visual Editing Toolbar -->
<div id="emdash-toolbar" data-edit-mode="${editMode}" data-preview="${isPreview}" data-action-token="${escapeHtml(actionToken)}" data-labels="${escapeHtml(JSON.stringify(labels))}"${hidden ? " hidden" : ""}>
  <div class="emdash-tb-inner">
    <span class="emdash-tb-logo">EmDash</span>

    <div class="emdash-tb-divider"></div>

    <label class="emdash-tb-toggle" title="${escapeHtml(labels.editMode)}">
      <input type="checkbox" id="emdash-edit-toggle" ${editMode ? "checked" : ""} />
      <span class="emdash-tb-toggle-track">
        <span class="emdash-tb-toggle-thumb"></span>
      </span>
      <span class="emdash-tb-toggle-label">${escapeHtml(labels.editMode)}</span>
    </label>

    <span class="emdash-tb-status" id="emdash-tb-status"></span>

    <span class="emdash-tb-save-status" id="emdash-tb-save-status"></span>

    <a class="emdash-tb-admin emdash-tb-hidden" id="emdash-tb-admin" href="#" title="${escapeHtml(labels.openInAdmin)}">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
    </a>

    <button class="emdash-tb-publish emdash-tb-hidden" id="emdash-tb-publish">${escapeHtml(labels.publish)}</button>

    <button class="emdash-tb-dismiss" id="emdash-tb-dismiss" title="${escapeHtml(labels.hideToolbar)}" aria-label="${escapeHtml(labels.hideToolbar)}">&times;</button>
  </div>
</div>

<style>${TOOLBAR_STYLE}</style>

<script>${TOOLBAR_SCRIPT}<\/script>
`;
}
// node_modules/emdash/dist/astro/middleware/request-context.mjs
var toolbarMode = config_default?.toolbar ?? "server";
async function loadToolbarLabels(request) {
	const { loadVisualEditingToolbarLabels } = await import("./chunks/server_DxOmEpBw.mjs");
	return loadVisualEditingToolbarLabels(request);
}
async function renderEditorToolbar(context, config) {
	const labels = await loadToolbarLabels(context.request);
	const { emdash, user } = context.locals;
	if (!emdash?.db || !user) return renderToolbar({
		...config,
		labels
	});
	const { previewSecret } = await resolveSecretsCached(emdash.db);
	const actionToken = await generateVisualEditingActionToken(previewSecret, user.id);
	return renderToolbar({
		...config,
		actionToken,
		labels
	});
}
/**
* Opt the current request out of Astro's route cache (e.g. Workers Cache on
* Cloudflare). `Cache-Control` headers do NOT cover this: the adapter derives
* the shared-cache TTL from the route-cache options (on Cloudflare via
* `Cloudflare-CDN-Cache-Control`), so session-specific responses must
* explicitly disable it or they get stored in the shared cache and served to
* anonymous visitors without ever invoking the middleware again. With no cache
* provider configured, or no cache handle on the request, this is a no-op.
*/
function optOutOfRouteCache(cache) {
	cache?.set(false);
}
/**
* The content a valid `_preview` token grants draft access to. The preview
* secret is resolved via `resolveSecretsCached`: env wins, otherwise a
* DB-stored value is read (or generated on first need).
*/
async function verifyPreview(db, url) {
	const { previewSecret } = await resolveSecretsCached(db);
	const result = await verifyPreviewToken({
		url,
		secret: previewSecret
	});
	return result.valid ? parseContentId(result.payload.cid) : void 0;
}
/**
* Whether the request asks the image endpoint EmDash installs for a stored
* media file. That response is built from the file's bytes alone and is the
* same for every viewer. Any other source is fetched with the request's
* cookies, so it can be a route that renders draft content.
*/
function isStoredMediaImageRequest(context) {
	const route = config_default?.imageEndpointRoute;
	return typeof route === "string" && context.routePattern === route && matchInternalMediaKey(context.url.searchParams.get("href")) !== null;
}
/**
* Preview and edit-mode responses must not be cached, whatever their content
* type -- a feed or JSON route reads the same drafts as a page, and a cached
* copy could reach anonymous visitors or outlive the preview token.
* `Cache-Control` only governs browsers/downstream proxies; the shared edge
* cache follows the route-cache options, so opt out of those too -- otherwise
* the draft response is stored in the shared cache and served on cache hits
* until TTL/purge. Opt out for any request carrying a `_preview` param (valid
* or not): those URLs are per-token, so cached copies are useless at best and
* drafts at worst.
*/
function keepDraftsUncached(response, opts) {
	if (opts.hasPreviewToken || opts.servesDrafts) optOutOfRouteCache(opts.routeCache);
	if (!opts.servesDrafts) return response;
	markDraftAccess(opts.locals);
	const uncached = new Response(response.body, response);
	uncached.headers.set("Cache-Control", "private, no-store");
	return uncached;
}
function isHtmlResponse(response) {
	return response.headers.get("content-type")?.includes("text/html") ?? false;
}
var DOCUMENT_START_RE = /^\s*<(?:!doctype|html)\b/i;
/**
* Inject HTML before the page's closing `</body>` if the response is a whole
* HTML document with one. Does not touch cache headers — callers decide
* whether the result is still shareable. `injected` tells the caller whether
* the result carries the injected HTML.
*
* `Astro.rewrite()` runs this middleware again for the rewritten route inside
* the original request, so the response can already contain the HTML; `marker`
* identifies it so it is injected only once.
*/
async function injectBeforeBodyEnd(response, renderHtmlToInject, marker) {
	if (!isHtmlResponse(response)) return {
		response,
		injected: false
	};
	const html = await response.text();
	if (html.includes(marker)) return {
		response: new Response(html, response),
		injected: true
	};
	const bodyEnd = DOCUMENT_START_RE.test(html) ? html.lastIndexOf("</body>") : -1;
	if (bodyEnd === -1) return {
		response: new Response(html, response),
		injected: false
	};
	const htmlToInject = typeof renderHtmlToInject === "function" ? await renderHtmlToInject() : renderHtmlToInject;
	const injected = html.slice(0, bodyEnd) + htmlToInject + html.slice(bodyEnd);
	return {
		response: new Response(injected, {
			status: response.status,
			headers: response.headers
		}),
		injected: true
	};
}
/**
* Inject toolbar HTML into a response if it's an HTML page.
* Returns the original response if not HTML, without calling
* `renderToolbarHtml`, which loads labels and, for an editor, resolves the
* preview secret.
*/
async function injectToolbar(response, renderToolbarHtml, routeCache) {
	if (!isHtmlResponse(response)) return response;
	const result = await injectBeforeBodyEnd(response, renderToolbarHtml, "id=\"emdash-toolbar\"");
	if (result.injected) {
		result.response.headers.set("Cache-Control", "private, no-store");
		optOutOfRouteCache(routeCache);
	}
	return result.response;
}
/**
* Inject the client-toolbar bootstrap script. Identical for every visitor, so
* cache headers and route-cache options are left untouched and the response
* stays fully shareable.
*/
async function injectBootstrap(response) {
	return (await injectBeforeBodyEnd(response, renderToolbarBootstrap(), "<!-- EmDash Toolbar Bootstrap -->")).response;
}
/**
* Redirect an `_edit` URL to its canonical form (same URL without the param).
* Applied when the requester is not an authenticated editor, so a shared
* `?_edit` link degrades gracefully for everyone else.
*/
function redirectToCanonical(url) {
	const canonical = new URL(url);
	canonical.searchParams.delete(EDIT_PARAM);
	return new Response(null, {
		status: 302,
		headers: {
			Location: canonical.pathname + canonical.search + canonical.hash,
			"Cache-Control": "private, no-store"
		}
	});
}
var onRequest$1 = defineMiddleware(async (context, next) => {
	const { cookies, url } = context;
	if (stripBasePath(url.pathname).startsWith("/_emdash")) return next();
	const { user } = context.locals;
	const isEditor = !!user && user.role >= 30;
	const playgroundDb = context.locals.__playgroundDb;
	if (playgroundDb) {
		const hasEditCookie = !context.isPrerendered && cookies.get("emdash-edit-mode")?.value === "true";
		const hasPreviewToken = url.searchParams.has("_preview");
		let preview;
		if (hasPreviewToken) preview = await verifyPreview(playgroundDb, url);
		return runWithContext({
			editMode: hasEditCookie,
			preview,
			db: playgroundDb,
			dbIsIsolated: true
		}, async () => {
			const response = keepDraftsUncached(await next(), {
				hasPreviewToken,
				servesDrafts: !!preview || hasEditCookie && !isStoredMediaImageRequest(context),
				routeCache: context.cache,
				locals: context.locals
			});
			if (!hasEditCookie || toolbarMode === false) return response;
			return injectToolbar(response, async () => renderToolbar({
				editMode: true,
				isPreview: false,
				labels: await loadToolbarLabels(context.request),
				hidden: true
			}), context.cache);
		});
	}
	const hasEditCookie = !context.isPrerendered && cookies.get("emdash-edit-mode")?.value === "true";
	const hasPreviewToken = url.searchParams.has("_preview");
	const hasEditParam = toolbarMode === "client" && url.searchParams.has("_edit");
	if (hasEditParam) {
		optOutOfRouteCache(context.cache);
		if (!isEditor) return redirectToCanonical(url);
	}
	if (!hasEditCookie && !hasPreviewToken && !isEditor) {
		const render = async () => {
			const response = await next();
			return toolbarMode === "client" ? injectBootstrap(response) : response;
		};
		if (config_default?.objectCacheEnabled && context.cache?.enabled) {
			const parent = getRequestContext();
			if (parent?.siteSettings) parent.siteSettings.live = true;
			if (parent?.routeCacheFill) return render();
			return runWithContext({
				...parent,
				editMode: false,
				routeCacheFill: true
			}, render);
		}
		return render();
	}
	const editMode = hasEditCookie && isEditor;
	const locale = context.currentLocale;
	const routeCache = context.cache;
	let preview;
	if (hasPreviewToken) {
		const db = context.locals.emdash?.db;
		if (db) preview = await verifyPreview(db, url);
		else console.warn("[emdash] Preview token present but EmDash runtime not initialized; preview disabled.");
	}
	if (hasEditCookie || hasPreviewToken) return runWithContext({
		...getRequestContext(),
		editMode,
		preview,
		locale
	}, async () => {
		const response = keepDraftsUncached(await next(), {
			hasPreviewToken,
			servesDrafts: !!preview || editMode && !isStoredMediaImageRequest(context),
			routeCache,
			locals: context.locals
		});
		if (isEditor && toolbarMode !== false) return injectToolbar(response, () => renderEditorToolbar(context, {
			editMode,
			isPreview: !!preview
		}), routeCache);
		if (toolbarMode === "client" && !isEditor && !preview) return injectBootstrap(response);
		return response;
	});
	if (isEditor) {
		if (toolbarMode === false) return next();
		if (toolbarMode === "client" && !hasEditParam) return injectBootstrap(await next());
		return injectToolbar(await next(), () => renderEditorToolbar(context, {
			editMode: false,
			isPreview: false
		}), routeCache);
	}
	return next();
});
// \0virtual:astro:middleware
var onRequest = sequence(onRequest$7, onRequest$5, onRequest$4, onRequest$3, onRequest$2, onRequest$1, onRequest$6);
export { onRequest };
