globalThis.process ??= {};
globalThis.process.env ??= {};
import { c as isValidatedTarget, h as validateProxiedUrl, i as getDefaultHostTransport, o as isLoopbackHost, p as resolveAndValidateExternalUrlTarget, r as createFetchHostTransport, s as isOutboundProxyConfigured, t as SsrfError, u as parseHttpUrl } from "./validate-DcBphqcV_BdOplGqV.mjs";
// node_modules/emdash/dist/host-fetch-CyU4WbI_.mjs
/**
* `hostFetch` is the one way EmDash server code makes an outbound HTTP
* request. Every request names a policy for which hosts it may reach, and
* every request gets the same redirect, size, and time rules.
*
* On Node.js, a request to a public host connects only to the addresses that
* passed validation, on every redirect hop, and the connected socket's peer
* address is checked against them. On Cloudflare Workers the platform
* resolves names itself and does not report the peer address: the host
* validates the DNS answer and every redirect target, but cannot bind the
* connection to the validated address. When Node.js is configured to send
* `fetch` through a forward proxy, requests go through the proxy, which
* resolves the name itself, so the address check before each hop is all
* that applies, as for Workers.
*/
function publicHosts(options = {}) {
	return Object.freeze({
		kind: "public",
		dns: options.dns ?? "doh",
		devLoopback: options.devLoopback ?? false
	});
}
var PUBLIC_HOSTS = publicHosts();
/** Allow exactly the origins of the given URLs. */
function configuredOrigin(...urls) {
	const origins = new Set(urls.map((url) => new URL(url).origin));
	return {
		kind: "configured-origin",
		allows: (url) => origins.has(url.origin)
	};
}
/** Allow URLs an operator-configured rule accepts, such as image remote patterns. */
function configuredUrls(allows) {
	return {
		kind: "configured-origin",
		allows
	};
}
var DEV_SERVER = Symbol.for("emdash.egress.devServer");
function isDevServer() {
	return Reflect.get(globalThis, DEV_SERVER) === true;
}
/** Total time for a request, including every redirect and the response body. */
var DEFAULT_TIMEOUT_MS = 9e5;
/** Response body bytes read before the body errors. */
var DEFAULT_MAX_RESPONSE_BYTES = 0x40000000;
var REDIRECT_STATUSES = /* @__PURE__ */ new Set([
	301,
	302,
	303,
	307,
	308
]);
var NULL_BODY_STATUSES = /* @__PURE__ */ new Set([
	101,
	103,
	204,
	205,
	304
]);
var CREDENTIAL_HEADERS = [
	"authorization",
	"cookie",
	"proxy-authorization"
];
var REQUEST_BODY_HEADERS = [
	"content-encoding",
	"content-language",
	"content-location",
	"content-type",
	"content-length"
];
var fetchTransport = createFetchHostTransport();
async function approveHop(url, policy, options) {
	const parsed = parseHttpUrl(url);
	if (options.httpsOnly && parsed.protocol !== "https:") throw new SsrfError("Only HTTPS URLs are allowed");
	if (policy.kind === "configured-origin") {
		if (!policy.allows(parsed)) throw new SsrfError(options.redirected ? `Redirect to ${parsed.origin} leaves the configured origin` : `${parsed.origin} is not a configured origin`);
		return {
			url: parsed,
			addresses: null
		};
	}
	if (policy.devLoopback && isDevServer() && isLoopbackHost(parsed.hostname)) return {
		url: parsed,
		addresses: null
	};
	if (options.proxied && policy.dns === "system" && !options.resolver) return {
		url: await validateProxiedUrl(parsed, { dns: policy.dns }),
		addresses: null
	};
	const target = await resolveAndValidateExternalUrlTarget(parsed, {
		resolver: options.resolver,
		dns: policy.dns
	});
	return {
		url: target.url,
		addresses: target.addresses
	};
}
function canonicalAddress(address) {
	if (!address.includes(":")) return address;
	try {
		return new URL(`http://[${address}]/`).hostname.slice(1, -1);
	} catch {
		return address;
	}
}
async function dispatchHop(hop, request) {
	const result = await (hop.addresses === null ? fetchTransport : request.transport ?? await getDefaultHostTransport()).fetch({
		url: hop.url,
		method: request.method,
		headers: request.headers,
		body: request.body,
		allowedAddresses: hop.addresses ?? [],
		signal: request.signal,
		maxResponseBytes: request.maxResponseBytes,
		init: request.init
	});
	if (hop.addresses !== null && result.connectedAddress !== null && !hop.addresses.map(canonicalAddress).includes(canonicalAddress(result.connectedAddress))) {
		await result.response.body?.cancel().catch(() => void 0);
		throw new SsrfError(`${request.label} transport connected outside the validated address set`);
	}
	return result.response;
}
/** Settle with `work`, or reject with the signal's reason as soon as it aborts. */
function untilAborted(work, signal) {
	if (!signal) return work();
	if (signal.aborted) return Promise.reject(signal.reason);
	return new Promise((resolve, reject) => {
		const onAbort = () => reject(signal.reason);
		signal.addEventListener("abort", onAbort, { once: true });
		work().then(resolve, reject).finally(() => signal.removeEventListener("abort", onAbort));
	});
}
function readOrAbort(reader, signal) {
	return untilAborted(() => reader.read(), signal);
}
/**
* Enforce the byte cap and the deadline on a response body. A reader sees at
* most one byte past the cap, so one that counts bytes itself can report the
* overflow, and the next read errors.
*/
function limitBody(body, maxBytes, label, signal) {
	const reader = body.getReader();
	let received = 0;
	return new ReadableStream({
		async pull(controller) {
			if (received > maxBytes) {
				await reader.cancel().catch(() => void 0);
				reader.releaseLock();
				controller.error(/* @__PURE__ */ new RangeError(`${label} response exceeds its byte limit`));
				return;
			}
			let result;
			try {
				result = await readOrAbort(reader, signal);
			} catch (error) {
				await reader.cancel(error).catch(() => void 0);
				reader.releaseLock();
				controller.error(error);
				return;
			}
			if (result.done) {
				reader.releaseLock();
				controller.close();
				return;
			}
			const allowed = maxBytes + 1 - received;
			const chunk = result.value.byteLength > allowed ? result.value.subarray(0, allowed) : result.value;
			received += chunk.byteLength;
			controller.enqueue(chunk);
		},
		cancel(reason) {
			return reader.cancel(reason);
		}
	}, { highWaterMark: 0 });
}
function finalizeResponse(response, url, redirected, request) {
	if (!(response instanceof Response)) throw new TypeError(`${request.label} transport did not return a Response`);
	const body = response.body && !NULL_BODY_STATUSES.has(response.status) ? limitBody(response.body, request.maxResponseBytes, request.label, request.signal) : null;
	const limited = new Response(body, {
		status: response.status,
		statusText: response.statusText,
		headers: response.headers
	});
	Object.defineProperty(limited, "url", { value: url.href });
	Object.defineProperty(limited, "redirected", { value: redirected });
	return limited;
}
function withoutHeaders(headers, names) {
	const next = new Headers(headers);
	for (const name of names) next.delete(name);
	return next;
}
function assertLimit(name, value) {
	if (!Number.isSafeInteger(value) || value < 0) throw new TypeError(`Outbound request ${name} is invalid`);
}
function deadlineSignal(timeoutMs, signal) {
	if (timeoutMs === null) return signal ?? void 0;
	const deadline = AbortSignal.timeout(timeoutMs);
	return signal ? AbortSignal.any([signal, deadline]) : deadline;
}
/**
* Make an outbound HTTP request under `policy`.
*
* Every hop is checked against the policy before dispatch. Cross-origin
* redirects drop credential headers, and 303s (and 301/302 after a POST)
* become GETs without a body, as in the Fetch standard. The deadline covers
* every hop and the response body; the byte cap errors the body stream.
*
* @throws SsrfError when the policy refuses a hop
*/
async function hostFetch(input, policy, options = {}) {
	const { redirect = "follow", maxRedirects = 20, maxResponseBytes = DEFAULT_MAX_RESPONSE_BYTES, timeoutMs = DEFAULT_TIMEOUT_MS, httpsOnly = false, resolver, label = "Outbound", transport, signal: callerSignal, method: initialMethod, headers: initialHeaders, body: initialBody, ...init } = options;
	assertLimit("redirect limit", maxRedirects);
	assertLimit("response limit", maxResponseBytes);
	if (timeoutMs !== null) assertLimit("timeout", timeoutMs);
	const signal = deadlineSignal(timeoutMs, callerSignal);
	const proxied = !transport && isOutboundProxyConfigured();
	let url = parseHttpUrl(input);
	let method = initialMethod?.toUpperCase();
	let headers = initialHeaders;
	let body = initialBody;
	if (body instanceof ReadableStream) {
		const stream = body;
		body = await untilAborted(async () => new Uint8Array(await new Response(stream).arrayBuffer()), signal);
	}
	const request = {
		method,
		headers,
		body,
		signal,
		init,
		maxResponseBytes,
		label,
		transport
	};
	for (let hop = 0;; hop++) {
		const hopUrl = url;
		const approved = await untilAborted(() => approveHop(hopUrl, policy, {
			httpsOnly,
			resolver,
			redirected: hop > 0,
			proxied
		}), signal);
		const response = await dispatchHop(approved, {
			...request,
			method,
			headers,
			body
		});
		const location = REDIRECT_STATUSES.has(response.status) ? response.headers.get("location") : null;
		if (location === null || redirect === "manual") return finalizeResponse(response, approved.url, hop > 0, request);
		await response.body?.cancel().catch(() => void 0);
		if (redirect === "error") throw new SsrfError(`${label} request was redirected`);
		if (hop >= maxRedirects) throw new SsrfError(`Too many redirects (max ${maxRedirects})`);
		let next;
		try {
			next = new URL(location, approved.url);
		} catch {
			throw new SsrfError("Invalid redirect URL");
		}
		if (response.status === 303 && method !== "HEAD" || (response.status === 301 || response.status === 302) && method === "POST") {
			method = "GET";
			body = void 0;
			headers = withoutHeaders(headers, REQUEST_BODY_HEADERS);
		}
		if (next.origin !== approved.url.origin) headers = withoutHeaders(headers, CREDENTIAL_HEADERS);
		url = next;
	}
}
/**
* Dispatch one request to a target returned by
* `resolveAndValidateExternalUrlTarget`, without resolving the name again.
* The response is returned as received, including a 3xx; the caller handles
* redirects. For plugin HTTP access, which keeps its own redirect rules.
*/
async function fetchResolvedTarget(target, init = {}) {
	if (!isValidatedTarget(target)) throw new TypeError("Outbound target was not validated");
	const { method, headers, body, signal: callerSignal, ...rest } = init;
	const request = {
		method: method?.toUpperCase(),
		headers,
		body,
		signal: deadlineSignal(DEFAULT_TIMEOUT_MS, callerSignal),
		init: rest,
		maxResponseBytes: DEFAULT_MAX_RESPONSE_BYTES,
		label: "Outbound"
	};
	return finalizeResponse(await dispatchHop({
		url: target.url,
		addresses: target.addresses
	}, request), target.url, false, request);
}
/**
* A `fetch` implementation bound to a policy, for libraries that accept one.
* The library's `redirect` mode is honoured; every hop still goes through
* the policy.
*/
function createGuardedFetch(policy, defaults = {}) {
	return async (input, init) => {
		let url;
		let options;
		if (input instanceof Request) {
			url = input.url;
			const bufferSignal = deadlineSignal(defaults.timeoutMs === void 0 ? DEFAULT_TIMEOUT_MS : defaults.timeoutMs, init?.signal ?? input.signal);
			options = {
				method: input.method,
				headers: input.headers,
				body: input.body ? await untilAborted(() => input.arrayBuffer(), bufferSignal) : void 0,
				redirect: input.redirect,
				signal: input.signal
			};
		} else {
			url = input;
			options = {};
		}
		const merged = {
			...defaults,
			...options,
			...init
		};
		Reflect.deleteProperty(merged, "window");
		return hostFetch(url, policy, merged);
	};
}
export { fetchResolvedTarget as a, createGuardedFetch as i, configuredOrigin as n, hostFetch as o, configuredUrls as r, PUBLIC_HOSTS as t };
