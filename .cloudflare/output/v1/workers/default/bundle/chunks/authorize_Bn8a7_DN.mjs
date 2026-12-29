globalThis.process ??= {};
globalThis.process.env ??= {};
import { r as __exportAll } from "./rolldown-runtime_Cd8Nj-XA.mjs";
import { r as getSiteOrigin, t as getBrowserOrigin } from "./site-origin_bUPFBCB4.mjs";
import { a as withBase } from "./public-url-CSExTYxe_C0VpJ1xJ.mjs";
import { t as BodyTooLargeError } from "./read-limited-DIfy387U_CBSlXT1c.mjs";
import { o as readRequestFormData } from "./request-body_CqAyRk9V.mjs";
import { t as escapeHtml } from "./escape-Dqc0-mV6_Cd89lsNg.mjs";
import { i as getApproveGuardVersion, n as APPROVE_GUARD_PATH, t as APPROVE_GUARD_MS } from "./oauth-approve-guard-U_Pd29cr_SRjV2NHZ.mjs";
import { h as isValidScope } from "./passkey_DgeaDMq_.mjs";
import { n as isSameOriginFormPost } from "./csrf-BaYzb-OZ_ZMBNNQpq.mjs";
import { c as validateRedirectUri, o as lookupOAuthClient, s as validateClientRedirectUri } from "./oauth-clients-CPiHR3eQ_3ZniHFNR.mjs";
import { n as handleAuthorizationApproval, t as buildDeniedRedirect } from "./oauth-authorization-C0hR1WmY_B9Bsqltj.mjs";
// node_modules/emdash/dist/astro/routes/api/oauth/authorize.mjs
var authorize_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST,
	prerender: () => false
});
var CSRF_SESSION_KEY = "oauthConsentCsrf";
/** Generate a 32-byte random token as hex. */
function generateCsrfToken() {
	const bytes = /* @__PURE__ */ new Uint8Array(32);
	crypto.getRandomValues(bytes);
	return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}
/** Build a mutable 302 redirect response (`Response.redirect()` returns immutable headers). */
function redirectResponse(location) {
	return new Response(null, {
		status: 302,
		headers: {
			Location: location,
			"Cache-Control": "no-store"
		}
	});
}
var SCOPE_LABELS = {
	"content:read": "Read content (posts, pages, etc.)",
	"content:write": "Create, edit, and delete content; manage menus and taxonomies",
	"media:read": "View media files",
	"media:write": "Upload and manage media files",
	"schema:read": "View collection schemas",
	"schema:write": "Create and modify collection schemas",
	"taxonomies:manage": "Manage taxonomies",
	"menus:manage": "Manage navigation menus",
	"settings:read": "View site settings",
	"settings:manage": "Modify site settings",
	"mcp:tools": "Use MCP tools from all enabled plugins",
	"transfer:export": "Export a copy of the entire site: all content, drafts, media, settings, and author names and emails",
	"transfer:analyze": "Upload site packages and check whether they can be imported into this site",
	"transfer:execute": "Import a site package into this empty site, overwriting its initial setup",
	admin: "Full administrative access"
};
var GET = async ({ url, locals, session }) => {
	const { emdash, user } = locals;
	const clientId = url.searchParams.get("client_id");
	const redirectUri = url.searchParams.get("redirect_uri");
	const responseType = url.searchParams.get("response_type");
	const codeChallenge = url.searchParams.get("code_challenge");
	const codeChallengeMethod = url.searchParams.get("code_challenge_method");
	const scope = url.searchParams.get("scope");
	const state = url.searchParams.get("state");
	if (!clientId || !redirectUri || responseType !== "code" || !codeChallenge) return new Response(renderErrorPage("Invalid authorization request. Missing required parameters."), {
		status: 400,
		headers: { "Content-Type": "text/html; charset=utf-8" }
	});
	if (codeChallengeMethod && codeChallengeMethod !== "S256") return new Response(renderErrorPage("Only S256 code challenge method is supported."), {
		status: 400,
		headers: { "Content-Type": "text/html; charset=utf-8" }
	});
	if (emdash?.db) {
		const client = await lookupOAuthClient(emdash.db, clientId);
		if (!client) return new Response(renderErrorPage("Unknown client application."), {
			status: 400,
			headers: { "Content-Type": "text/html; charset=utf-8" }
		});
		if (validateClientRedirectUri(redirectUri, client.redirectUris)) return new Response(renderErrorPage("The redirect URI is not registered for this client."), {
			status: 400,
			headers: { "Content-Type": "text/html; charset=utf-8" }
		});
	}
	if (!user) {
		const loginUrl = new URL("/_emdash/admin/login", getSiteOrigin(url, emdash?.config));
		loginUrl.searchParams.set("redirect", url.pathname + url.search);
		return redirectResponse(loginUrl.toString());
	}
	const requestedScopes = [...new Set((scope ?? "").split(" ").filter(Boolean).filter(isValidScope))];
	if (requestedScopes.length === 0) return new Response(renderErrorPage("No valid scopes requested."), {
		status: 400,
		headers: { "Content-Type": "text/html; charset=utf-8" }
	});
	const stored = await session?.get(CSRF_SESSION_KEY);
	let csrfToken = stored?.userId === user.id ? stored.token : void 0;
	if (!csrfToken) {
		csrfToken = generateCsrfToken();
		session?.set(CSRF_SESSION_KEY, {
			token: csrfToken,
			userId: user.id
		});
	}
	const html = renderConsentPage({
		clientId,
		scopes: requestedScopes,
		redirectUri,
		responseType,
		codeChallenge,
		codeChallengeMethod: codeChallengeMethod ?? "S256",
		state: state ?? "",
		resource: url.searchParams.get("resource") ?? "",
		userName: user.name ?? user.email,
		csrfToken,
		guardSrc: `${withBase(APPROVE_GUARD_PATH)}?v=${await getApproveGuardVersion()}`
	});
	return new Response(html, { headers: {
		"Content-Type": "text/html; charset=utf-8",
		"Content-Security-Policy": "frame-ancestors 'none'; script-src 'self'",
		"X-Frame-Options": "DENY"
	} });
};
var POST = async ({ request, locals, session }) => {
	const { emdash, user } = locals;
	if (!emdash?.db) return new Response(renderErrorPage("EmDash is not initialized."), {
		status: 500,
		headers: { "Content-Type": "text/html; charset=utf-8" }
	});
	if (!user) return new Response(renderErrorPage("Authentication required."), {
		status: 401,
		headers: { "Content-Type": "text/html; charset=utf-8" }
	});
	const requestUrl = new URL(request.url);
	if (!isSameOriginFormPost(request, requestUrl, getBrowserOrigin(requestUrl, emdash.config))) return new Response(renderErrorPage("Cross-origin request blocked."), {
		status: 403,
		headers: { "Content-Type": "text/html; charset=utf-8" }
	});
	let formData;
	try {
		formData = await readRequestFormData(request);
	} catch (error) {
		if (error instanceof BodyTooLargeError) return new Response(renderErrorPage("Request body too large."), {
			status: 413,
			headers: { "Content-Type": "text/html; charset=utf-8" }
		});
		throw error;
	}
	const field = (name, fallback = "") => {
		const v = formData.get(name);
		return typeof v === "string" ? v : fallback;
	};
	const requestedScopes = new Set((requestUrl.searchParams.get("scope") ?? "").split(" ").filter(Boolean).filter(isValidScope));
	const selectedScopes = [...new Set(formData.getAll("scope").filter((value) => typeof value === "string").filter(isValidScope).filter((scope) => requestedScopes.has(scope)))];
	const formCsrf = field("csrf_token");
	const stored = await session?.get(CSRF_SESSION_KEY);
	const sessionCsrf = stored?.userId === user.id ? stored.token : void 0;
	const csrfError = new Response(renderErrorPage("Invalid or missing CSRF token. Please try again."), {
		status: 403,
		headers: { "Content-Type": "text/html; charset=utf-8" }
	});
	if (!formCsrf || !sessionCsrf) return csrfError;
	const csrfEncoder = new TextEncoder();
	const [csrfHashA, csrfHashB] = await Promise.all([crypto.subtle.digest("SHA-256", csrfEncoder.encode(formCsrf)), crypto.subtle.digest("SHA-256", csrfEncoder.encode(sessionCsrf))]);
	const a = new Uint8Array(csrfHashA);
	const b = new Uint8Array(csrfHashB);
	let diff = 0;
	for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
	if (diff !== 0) return csrfError;
	const action = field("action");
	const redirectUri = field("redirect_uri");
	const state = field("state") || void 0;
	if (!redirectUri) return new Response(renderErrorPage("Missing redirect_uri."), {
		status: 400,
		headers: { "Content-Type": "text/html; charset=utf-8" }
	});
	const uriError = validateRedirectUri(redirectUri);
	if (uriError) return new Response(renderErrorPage(escapeHtml(uriError)), {
		status: 400,
		headers: { "Content-Type": "text/html; charset=utf-8" }
	});
	if (action === "deny") {
		const clientId = field("client_id");
		if (!clientId) return new Response(renderErrorPage("Missing client_id."), {
			status: 400,
			headers: { "Content-Type": "text/html; charset=utf-8" }
		});
		const client = await lookupOAuthClient(emdash.db, clientId);
		if (!client) return new Response(renderErrorPage("Unknown client application."), {
			status: 400,
			headers: { "Content-Type": "text/html; charset=utf-8" }
		});
		if (validateClientRedirectUri(redirectUri, client.redirectUris)) return new Response(renderErrorPage("The redirect URI is not registered for this client."), {
			status: 400,
			headers: { "Content-Type": "text/html; charset=utf-8" }
		});
		return redirectResponse(buildDeniedRedirect(redirectUri, state));
	}
	const result = await handleAuthorizationApproval(emdash.db, user.id, user.role, {
		response_type: field("response_type", "code"),
		client_id: field("client_id"),
		redirect_uri: redirectUri,
		scope: selectedScopes.join(" "),
		state,
		code_challenge: field("code_challenge"),
		code_challenge_method: field("code_challenge_method", "S256"),
		resource: field("resource") || void 0
	});
	if (!result.success) {
		const errMsg = result.error?.message ?? "Authorization failed";
		const invalidScope = result.error?.code === "INVALID_SCOPE";
		try {
			const errorUrl = new URL(redirectUri);
			errorUrl.searchParams.set("error", invalidScope ? "invalid_scope" : "server_error");
			errorUrl.searchParams.set("error_description", invalidScope ? "No selected permission can be granted" : "Authorization failed");
			if (state) errorUrl.searchParams.set("state", state);
			return redirectResponse(errorUrl.toString());
		} catch {
			return new Response(renderErrorPage(escapeHtml(errMsg)), {
				status: 400,
				headers: { "Content-Type": "text/html; charset=utf-8" }
			});
		}
	}
	return redirectResponse(result.data.redirect_url);
};
function renderConsentPage(params) {
	const scopeList = params.scopes.map((s) => {
		const label = SCOPE_LABELS[s] ?? getPluginScopeLabel(s) ?? s;
		return `<li><label><input type="checkbox" name="scope" value="${escapeHtml(s)}" checked><span>${escapeHtml(label)}</span></label></li>`;
	}).join("\n");
	return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="referrer" content="same-origin">
<title>Authorize Application — EmDash</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: system-ui, -apple-system, sans-serif; background: #0a0a0a; color: #e5e5e5; display: flex; justify-content: center; align-items: center; min-height: 100vh; padding: 1rem; }
  .card { background: #171717; border: 1px solid #262626; border-radius: 12px; max-width: 420px; width: 100%; padding: 2rem; }
  h1 { font-size: 1.25rem; font-weight: 600; margin-bottom: 0.5rem; }
  .client-id { color: #a3a3a3; font-size: 0.875rem; word-break: break-all; margin-bottom: 1.5rem; }
  .user { color: #a3a3a3; font-size: 0.875rem; margin-bottom: 1rem; }
  h2 { font-size: 0.875rem; font-weight: 500; color: #a3a3a3; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.75rem; }
  ul { list-style: none; margin-bottom: 1.5rem; }
  li { padding: 0.5rem 0; border-bottom: 1px solid #262626; font-size: 0.875rem; }
  li:last-child { border-bottom: none; }
  label { display: flex; align-items: flex-start; gap: 0.625rem; cursor: pointer; }
  input[type="checkbox"] { margin-top: 0.125rem; accent-color: #2563eb; }
  .actions { display: flex; gap: 0.75rem; }
  button { flex: 1; padding: 0.625rem 1rem; border-radius: 8px; border: none; font-size: 0.875rem; font-weight: 500; cursor: pointer; }
  .approve { background: #2563eb; color: white; }
  .approve:hover { background: #1d4ed8; }
  .approve { position: relative; overflow: hidden; }
  .approve::after { content: ""; position: absolute; inset-block: 0; inset-inline-end: 0; inline-size: 0; background: rgba(0, 0, 0, 0.5); }
  .approve[aria-disabled="true"] { cursor: default; }
  .approve[aria-disabled="true"]::after { inline-size: 100%; }
  .approve[data-filling]::after { inline-size: 0; transition: inline-size ${APPROVE_GUARD_MS}ms linear; }
  @media (prefers-reduced-motion: reduce) { .approve[data-filling]::after { inline-size: 100%; transition: none; } }
  .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  .help { color: #a3a3a3; font-size: 0.875rem; margin-top: 0.75rem; }
  .deny { background: #262626; color: #e5e5e5; }
  .deny:hover { background: #333; }
</style>
</head>
<body>
<div class="card">
  <h1>Authorize Application</h1>
  <p class="client-id">${escapeHtml(params.clientId)}</p>
  <p class="user">Signed in as <strong>${escapeHtml(params.userName)}</strong></p>
  <form method="POST">
    <h2>Permissions requested</h2>
    <ul>${scopeList}</ul>
    <input type="hidden" name="csrf_token" value="${escapeHtml(params.csrfToken)}">
    <input type="hidden" name="response_type" value="${escapeHtml(params.responseType)}">
    <input type="hidden" name="client_id" value="${escapeHtml(params.clientId)}">
    <input type="hidden" name="redirect_uri" value="${escapeHtml(params.redirectUri)}">
    <input type="hidden" name="state" value="${escapeHtml(params.state)}">
    <input type="hidden" name="code_challenge" value="${escapeHtml(params.codeChallenge)}">
    <input type="hidden" name="code_challenge_method" value="${escapeHtml(params.codeChallengeMethod)}">
    <input type="hidden" name="resource" value="${escapeHtml(params.resource)}">
    <div class="actions">
      <button type="submit" name="action" value="deny" class="deny">Deny</button>
      <button type="submit" name="action" value="approve" class="approve" disabled aria-disabled="true">Approve</button>
      <span id="approve-status" class="sr-only" role="status"></span>
    </div>
    <p id="approve-help" class="help">Approve is available once this page's script runs.</p>
  </form>
</div>
<script src="${escapeHtml(params.guardSrc)}"><\/script>
</body>
</html>`;
}
function getPluginScopeLabel(scope) {
	const pluginId = scope.startsWith("mcp:tools:") ? scope.slice(10) : "";
	return pluginId ? `Use MCP tools from ${pluginId}` : null;
}
function renderErrorPage(message) {
	return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Authorization Error — EmDash</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: system-ui, -apple-system, sans-serif; background: #0a0a0a; color: #e5e5e5; display: flex; justify-content: center; align-items: center; min-height: 100vh; padding: 1rem; }
  .card { background: #171717; border: 1px solid #262626; border-radius: 12px; max-width: 420px; width: 100%; padding: 2rem; }
  h1 { font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem; color: #ef4444; }
  p { font-size: 0.875rem; color: #a3a3a3; }
</style>
</head>
<body>
<div class="card">
  <h1>Authorization Error</h1>
  <p>${escapeHtml(message)}</p>
</div>
</body>
</html>`;
}
// \0virtual:astro:page:node_modules/emdash/dist/astro/routes/api/oauth/authorize@_@mjs
var page = () => authorize_exports;
export { page };
