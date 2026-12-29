globalThis.process ??= {};
globalThis.process.env ??= {};
// node_modules/emdash/dist/validate-DcBphqcV.mjs
/**
* The address classifier for outbound requests: decides whether a hostname or
* an IP address is a public destination.
*/
var IPV4_PART_PATTERN = /^(?:0|[1-9]\d{0,2})$/;
var IPV6_PART_PATTERN = /^[0-9a-f]{1,4}$/i;
function ip4ToNum(a, b, c, d) {
	return (a << 24 | b << 16 | c << 8 | d) >>> 0;
}
function ipv4Range(a, b, c, d, prefixLength) {
	const start = ip4ToNum(a, b, c, d);
	return {
		start,
		end: start + 2 ** (32 - prefixLength) - 1
	};
}
/** IPv4 ranges that are not globally reachable unicast destinations. */
var NON_PUBLIC_IPV4_RANGES = [
	ipv4Range(0, 0, 0, 0, 8),
	ipv4Range(10, 0, 0, 0, 8),
	ipv4Range(100, 64, 0, 0, 10),
	ipv4Range(127, 0, 0, 0, 8),
	ipv4Range(169, 254, 0, 0, 16),
	ipv4Range(172, 16, 0, 0, 12),
	ipv4Range(192, 0, 0, 0, 24),
	ipv4Range(192, 0, 2, 0, 24),
	ipv4Range(192, 88, 99, 0, 24),
	ipv4Range(192, 168, 0, 0, 16),
	ipv4Range(198, 18, 0, 0, 15),
	ipv4Range(198, 51, 100, 0, 24),
	ipv4Range(203, 0, 113, 0, 24),
	ipv4Range(224, 0, 0, 0, 3)
];
/** Globally reachable anycast addresses inside 192.0.0.0/24. */
var PUBLIC_IPV4_EXCEPTIONS = /* @__PURE__ */ new Set([ip4ToNum(192, 0, 0, 9), ip4ToNum(192, 0, 0, 10)]);
function ipv6Range(address, prefixLength) {
	const parsed = parseIpv6(address);
	if (parsed === null) throw new Error(`Invalid IPv6 range: ${address}/${prefixLength}`);
	return {
		address: parsed,
		prefixLength
	};
}
var IPV6_GLOBAL_UNICAST_RANGE = ipv6Range("2000::", 3);
var IPV4_COMPATIBLE_IPV6_RANGE = ipv6Range("::", 96);
var IPV4_EMBEDDED_IPV6_RANGES = [
	IPV4_COMPATIBLE_IPV6_RANGE,
	ipv6Range("::ffff:0:0", 96),
	ipv6Range("::ffff:0:0:0", 96),
	ipv6Range("64:ff9b::", 96)
];
/** Globally reachable allocations inside the otherwise reserved 2001::/23 block. */
var PUBLIC_IPV6_SPECIAL_RANGES = [
	ipv6Range("2001:1::1", 128),
	ipv6Range("2001:1::2", 128),
	ipv6Range("2001:1::3", 128),
	ipv6Range("2001:3::", 32),
	ipv6Range("2001:4:112::", 48),
	ipv6Range("2001:20::", 28),
	ipv6Range("2001:30::", 28)
];
/** Non-global allocations inside the ordinary IPv6 global-unicast range. */
var NON_PUBLIC_IPV6_GLOBAL_UNICAST_RANGES = [
	ipv6Range("2001::", 23),
	ipv6Range("2001:db8::", 32),
	ipv6Range("2002::", 16),
	ipv6Range("3ffe::", 16),
	ipv6Range("3fff::", 20)
];
/** Names that always mean this machine or a cloud metadata service. */
var INTERNAL_HOSTNAMES = /* @__PURE__ */ new Set([
	"localhost",
	"localhost.localdomain",
	"ip6-localhost",
	"ip6-loopback",
	"metadata.google.internal",
	"metadata.google"
]);
/**
* Special-use and private-use names: any subdomain of these, and the label
* itself, is a local or internal name.
*/
var INTERNAL_HOSTNAME_SUFFIXES = [
	"localhost",
	"local",
	"internal"
];
/**
* Wildcard DNS services that publicly resolve arbitrary IPs embedded in the
* hostname (127.0.0.1.nip.io resolves to 127.0.0.1). Matched as the apex and
* any subdomain.
*/
var WILDCARD_DNS_SUFFIXES = [
	"nip.io",
	"sslip.io",
	"xip.io",
	"traefik.me",
	"lvh.me",
	"localtest.me"
];
function parseIpv4(ip) {
	const parts = ip.split(".");
	if (parts.length !== 4) return null;
	const nums = parts.map((part) => IPV4_PART_PATTERN.test(part) ? Number(part) : NaN);
	if (nums.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return null;
	return ip4ToNum(nums[0], nums[1], nums[2], nums[3]);
}
/** Parse an IPv6 literal into its eight 16-bit groups. Returns null for anything else. */
function parseIpv6(ip) {
	let address = ip;
	if (address.includes(".")) {
		const separator = address.lastIndexOf(":");
		if (separator === -1) return null;
		const ipv4 = parseIpv4(address.slice(separator + 1));
		if (ipv4 === null) return null;
		address = `${address.slice(0, separator + 1)}${(ipv4 >>> 16).toString(16)}:${(ipv4 & 65535).toString(16)}`;
	}
	if (address.includes(":::") || address.split("::").length > 2) return null;
	const [before = "", after = ""] = address.split("::");
	const head = before === "" ? [] : before.split(":");
	const tail = after === "" ? [] : after.split(":");
	const parts = [...head, ...tail];
	if (parts.some((part) => !IPV6_PART_PATTERN.test(part)) || parts.length > 8) return null;
	if (address.includes("::") ? parts.length >= 8 : parts.length !== 8) return null;
	const zeroCount = address.includes("::") ? 8 - parts.length : 0;
	return [
		...head,
		...Array.from({ length: zeroCount }).fill("0"),
		...tail
	].map((part) => Number.parseInt(part, 16));
}
function isIpv6InRange(address, range) {
	const completeParts = Math.floor(range.prefixLength / 16);
	for (let i = 0; i < completeParts; i++) if (address[i] !== range.address[i]) return false;
	const remainingBits = range.prefixLength % 16;
	if (remainingBits === 0) return true;
	const mask = 65535 << 16 - remainingBits & 65535;
	return (address[completeParts] & mask) === (range.address[completeParts] & mask);
}
function extractEmbeddedIpv4(address) {
	if (!IPV4_EMBEDDED_IPV6_RANGES.some((range) => isIpv6InRange(address, range))) return null;
	const ipv4 = (address[6] << 16 | address[7]) >>> 0;
	if (ipv4 <= 1 && isIpv6InRange(address, IPV4_COMPATIBLE_IPV6_RANGE)) return null;
	return ipv4;
}
/** Convert a hex-form IPv6 address with an embedded IPv4 destination to dotted decimal. */
function normalizeIPv6MappedToIPv4(ip) {
	if (ip.includes(".")) return null;
	const address = parseIpv6(ip);
	if (address === null) return null;
	const ipv4 = extractEmbeddedIpv4(address);
	if (ipv4 === null) return null;
	return `${ipv4 >>> 24}.${ipv4 >>> 16 & 255}.${ipv4 >>> 8 & 255}.${ipv4 & 255}`;
}
/** True when a string is a valid IPv4 or IPv6 literal, without brackets. */
function isIpLiteral(host) {
	return parseIpv4(host) !== null || parseIpv6(host) !== null;
}
function isNonPublicIp(ip) {
	const parsedIpv4 = parseIpv4(ip);
	const ipv6 = parsedIpv4 === null ? parseIpv6(ip) : null;
	const ipv4 = ipv6 === null ? parsedIpv4 : extractEmbeddedIpv4(ipv6);
	if (ipv4 !== null) {
		if (PUBLIC_IPV4_EXCEPTIONS.has(ipv4)) return false;
		return NON_PUBLIC_IPV4_RANGES.some((range) => ipv4 >= range.start && ipv4 <= range.end);
	}
	if (ipv6 === null) return true;
	if (PUBLIC_IPV6_SPECIAL_RANGES.some((range) => isIpv6InRange(ipv6, range))) return false;
	if (!isIpv6InRange(ipv6, IPV6_GLOBAL_UNICAST_RANGE)) return true;
	return NON_PUBLIC_IPV6_GLOBAL_UNICAST_RANGES.some((range) => isIpv6InRange(ipv6, range));
}
function matchesSuffix(host, suffix) {
	return host === suffix || host.endsWith(`.${suffix}`);
}
function stripTrailingDots(value) {
	let end = value.length;
	while (end > 0 && value.charCodeAt(end - 1) === 46) end--;
	return end === value.length ? value : value.slice(0, end);
}
/**
* Normalize a hostname the way a URL does: lowercase, IDNA mapping (fullwidth
* letters), and the shorthand IPv4 forms `127.1`, `0x7f000001` and
* `2130706433`. Null when it is not a valid URL host.
*/
function canonicalHostname(host) {
	let normalized = stripTrailingDots(host.toLowerCase());
	if (normalized.startsWith("[") && normalized.endsWith("]")) normalized = normalized.slice(1, -1);
	if (normalized.includes(":")) return normalized;
	if (normalized === "") return null;
	try {
		return stripTrailingDots(new URL(`http://${normalized}/`).hostname);
	} catch {
		return null;
	}
}
/**
* Classify a URL hostname or a resolved address. Accepts bracketed IPv6,
* any letter case, trailing dots, and every form a URL parser accepts.
*/
function classifyHost(host) {
	const normalized = canonicalHostname(host);
	if (normalized === null) return "non-public-address";
	if (normalized.includes(":") || isIpLiteral(normalized)) return isNonPublicIp(normalized) ? "non-public-address" : "public-address";
	if (INTERNAL_HOSTNAMES.has(normalized)) return "internal-name";
	if (INTERNAL_HOSTNAME_SUFFIXES.some((suffix) => matchesSuffix(normalized, suffix))) return "internal-name";
	if (WILDCARD_DNS_SUFFIXES.some((suffix) => matchesSuffix(normalized, suffix))) return "wildcard-dns";
	return "hostname";
}
/** A name or address for this machine: `localhost`, `*.localhost`, 127.0.0.0/8, or `::1`. */
function isLoopbackHost(host) {
	const normalized = canonicalHostname(host);
	if (normalized === null) return false;
	if (matchesSuffix(normalized, "localhost")) return true;
	const ipv4 = parseIpv4(normalized);
	if (ipv4 !== null) return ipv4 >>> 24 === 127;
	const ipv6 = parseIpv6(normalized);
	return ipv6 !== null && ipv6.slice(0, 7).every((part) => part === 0) && ipv6[7] === 1;
}
/**
* A transport over the runtime's Fetch API. On Cloudflare Workers this is the
* only way out: the platform resolves the hostname itself and does not report
* the connected address, so the host can check the DNS answer and each
* redirect target but cannot bind the connection to the checked address.
*/
function createFetchHostTransport(fetchImpl, options = {}) {
	return { async fetch(input) {
		return {
			response: await (fetchImpl ?? globalThis.fetch)(options.passUrlObject ? input.url : input.url.href, {
				...input.init,
				method: input.method,
				headers: input.headers,
				body: input.body,
				redirect: "manual",
				signal: input.signal
			}),
			connectedAddress: null
		};
	} };
}
function isCloudflareWorkersRuntime() {
	return typeof navigator !== "undefined" && typeof navigator.userAgent === "string" && navigator.userAgent.includes("Cloudflare-Workers");
}
var PROXY_ENV_NAMES = [
	"HTTPS_PROXY",
	"https_proxy",
	"HTTP_PROXY",
	"http_proxy"
];
var UNDICI_GLOBAL_DISPATCHER = Symbol.for("undici.globalDispatcher.1");
function readEnv(name) {
	return typeof process === "undefined" ? void 0 : process.env?.[name];
}
/**
* Whether Node.js's global `fetch` sends requests through a forward proxy.
* `fetch` uses undici's global dispatcher: a default `Agent` connects
* directly, Node.js installs an `EnvHttpProxyAgent` for `NODE_USE_ENV_PROXY=1`
* or `--use-env-proxy`, and an application can install its own with
* `setGlobalDispatcher`.
*/
function isOutboundProxyConfigured() {
	if (isCloudflareWorkersRuntime()) return false;
	const dispatcher = Reflect.get(globalThis, UNDICI_GLOBAL_DISPATCHER);
	if (typeof dispatcher !== "object" || dispatcher === null) return false;
	const name = dispatcher.constructor?.name;
	if (name === "Agent") return false;
	if (name === "EnvHttpProxyAgent") return PROXY_ENV_NAMES.some((env) => Boolean(readEnv(env)));
	return true;
}
var DEFAULT_TRANSPORT = Symbol.for("emdash.egress.defaultTransport");
var RUNTIME_TRANSPORT = Symbol.for("emdash.egress.runtimeTransport");
function transportState() {
	return globalThis;
}
var fetchTransport = createFetchHostTransport();
/**
* The transport for address-restricted requests: an override if one is set;
* the Fetch API on Workers or when Node.js is configured to use a proxy;
* otherwise the pinned Node.js transport.
*/
async function getDefaultHostTransport() {
	const state = transportState();
	const override = state[DEFAULT_TRANSPORT];
	if (override) return override;
	if (isCloudflareWorkersRuntime() || isOutboundProxyConfigured()) return fetchTransport;
	state[RUNTIME_TRANSPORT] ??= import("./node-transport-CtqIqmRP_CXuMX-mF.mjs").then((n) => n.t).then(({ createNodeHostTransport }) => createNodeHostTransport());
	return state[RUNTIME_TRANSPORT];
}
/**
* URL and DNS checks for outbound requests to public hosts.
*/
var IPV6_BRACKET_PATTERN = /^\[|\]$/g;
var ALLOWED_SCHEMES = /* @__PURE__ */ new Set(["http:", "https:"]);
/** Error thrown when an outbound request is refused by its host policy. */
var SsrfError = class extends Error {
	code = "SSRF_BLOCKED";
	constructor(message) {
		super(message);
		this.name = "SsrfError";
	}
};
/** Parse a URL and require an http: or https: scheme. */
function parseHttpUrl(url) {
	let parsed;
	try {
		parsed = new URL(url);
	} catch {
		throw new SsrfError("Invalid URL");
	}
	if (!ALLOWED_SCHEMES.has(parsed.protocol)) throw new SsrfError(`Scheme '${parsed.protocol}' is not allowed`);
	return parsed;
}
/**
* Validate a URL's scheme, hostname, and literal address.
*
* A hostname that passes still needs DNS validation before dispatch; see
* `resolveAndValidateExternalUrlTarget`.
*
* @throws SsrfError if the URL targets a non-public host
*/
function validateExternalUrl(url) {
	const parsed = parseHttpUrl(url);
	switch (classifyHost(parsed.hostname)) {
		case "internal-name": throw new SsrfError("URLs targeting internal hosts are not allowed");
		case "wildcard-dns": throw new SsrfError("URLs targeting wildcard DNS services are not allowed");
		case "non-public-address": throw new SsrfError("URLs targeting non-public IP addresses are not allowed");
		case "public-address":
		case "hostname": return parsed;
	}
}
var defaultResolver = null;
var systemResolverOverride = null;
/** Timeout for a single DoH request, in milliseconds. */
var DOH_TIMEOUT_MS = 3e3;
/** Default DoH endpoint — Cloudflare's public resolver. */
var DEFAULT_DOH_URL = "https://cloudflare-dns.com/dns-query";
function hasProperty(obj, key) {
	return typeof obj === "object" && obj !== null && key in obj;
}
/**
* Narrow an unknown JSON body to a DohResponse. A malformed body is
* indistinguishable from a failure and must not be treated as empty.
*/
function parseDohResponse(raw) {
	if (!hasProperty(raw, "Status") || typeof raw.Status !== "number") throw new Error("DoH response missing Status field");
	const answers = [];
	if (hasProperty(raw, "Answer") && Array.isArray(raw.Answer)) {
		for (const entry of raw.Answer) if (hasProperty(entry, "type") && typeof entry.type === "number" && Number.isInteger(entry.type) && hasProperty(entry, "data") && typeof entry.data === "string") answers.push({
			type: entry.type,
			data: entry.data
		});
	}
	return {
		Status: raw.Status,
		Answer: answers
	};
}
/**
* Resolve a hostname via DNS over HTTPS (Cloudflare). Returns all A and AAAA
* records. Works in both Workers and Node without requiring node:dns.
*
* Fails closed: any network error, non-2xx response, or DNS rcode other than
* 0 or NXDOMAIN rejects, so the caller treats the host as refused.
*/
var cloudflareDohResolver = async (hostname) => {
	async function query(type) {
		const expectedAnswerType = type === "A" ? 1 : 28;
		const params = new URLSearchParams({
			name: hostname,
			type
		});
		const controller = new AbortController();
		const timeout = setTimeout(() => controller.abort(), DOH_TIMEOUT_MS);
		try {
			const response = await globalThis.fetch(`${DEFAULT_DOH_URL}?${params.toString()}`, {
				headers: { Accept: "application/dns-json" },
				signal: controller.signal
			});
			if (!response.ok) throw new Error(`DoH lookup failed: ${response.status}`);
			const body = parseDohResponse(await response.json());
			if (body.Status === 3) return [];
			if (body.Status !== 0) throw new Error(`DoH ${type} lookup failed: rcode=${body.Status}`);
			return body.Answer.filter((answer) => answer.type === expectedAnswerType).map((answer) => answer.data).filter(isIpLiteral);
		} finally {
			clearTimeout(timeout);
		}
	}
	const [a, aaaa] = await Promise.all([query("A"), query("AAAA")]);
	return [...a, ...aaaa];
};
var NOT_FOUND_CODES = /* @__PURE__ */ new Set(["ENOTFOUND", "ENODATA"]);
/** Every A and AAAA address the operating system's resolver returns. */
var systemDnsResolver = async (hostname) => {
	const { lookup } = await import("node:dns/promises");
	try {
		return (await lookup(hostname, {
			all: true,
			verbatim: true
		})).map((answer) => answer.address);
	} catch (error) {
		const code = error instanceof Error && "code" in error ? error.code : void 0;
		if (typeof code === "string" && NOT_FOUND_CODES.has(code)) return [];
		throw error;
	}
};
function selectResolver(options) {
	if (options?.resolver) return options.resolver;
	if (defaultResolver) return defaultResolver;
	if (options?.dns === "system" && !isCloudflareWorkersRuntime()) return systemResolverOverride ?? systemDnsResolver;
	return cloudflareDohResolver;
}
var VALIDATED_TARGETS = Symbol.for("emdash.egress.validatedTargets");
function validatedTargetSet() {
	let set = Reflect.get(globalThis, VALIDATED_TARGETS);
	if (!(set instanceof WeakSet)) {
		set = /* @__PURE__ */ new WeakSet();
		Reflect.set(globalThis, VALIDATED_TARGETS, set);
	}
	return set;
}
/** Whether a target came from `resolveAndValidateExternalUrlTarget`. */
function isValidatedTarget(target) {
	return validatedTargetSet().has(target);
}
/**
* Validate a URL that a forward proxy will connect to. Every address the
* hostname resolves to here must be public. A name that does not resolve here
* passes, because the proxy may resolve names this host cannot.
*/
async function validateProxiedUrl(url, options) {
	const parsed = validateExternalUrl(url);
	const hostname = parsed.hostname.replace(IPV6_BRACKET_PATTERN, "");
	if (isIpLiteral(hostname)) return parsed;
	let addresses;
	try {
		addresses = await selectResolver(options)(hostname);
	} catch {
		return parsed;
	}
	for (const ip of addresses) {
		if (!isIpLiteral(ip)) throw new SsrfError("Hostname resolver returned a non-IP address");
		if (classifyHost(ip) !== "public-address") throw new SsrfError("Hostname resolves to a non-public IP address");
	}
	return parsed;
}
/**
* Validate a URL and return the public addresses approved for the
* connection. Every address the hostname resolves to must be public.
*
* Fails closed: if resolution fails or returns no records, throws SsrfError.
* The addresses only protect the request if the connection uses them;
* `hostFetch` does that on Node.js.
*/
async function resolveAndValidateExternalUrlTarget(url, options) {
	const parsed = validateExternalUrl(url);
	const hostname = parsed.hostname.replace(IPV6_BRACKET_PATTERN, "");
	if (isIpLiteral(hostname)) {
		const target = {
			url: parsed,
			addresses: [hostname]
		};
		validatedTargetSet().add(target);
		return target;
	}
	const resolver = selectResolver(options);
	let addresses;
	try {
		addresses = await resolver(hostname);
	} catch (error) {
		throw new SsrfError(`Could not resolve hostname: ${error instanceof Error ? error.message : String(error)}`);
	}
	if (addresses.length === 0) throw new SsrfError("Hostname resolved to no addresses");
	for (const ip of addresses) {
		if (!isIpLiteral(ip)) throw new SsrfError("Hostname resolver returned a non-IP address");
		if (classifyHost(ip) !== "public-address") throw new SsrfError("Hostname resolves to a non-public IP address");
	}
	const target = {
		url: parsed,
		addresses
	};
	validatedTargetSet().add(target);
	return target;
}
/** Validate a URL and its DNS answer. See `resolveAndValidateExternalUrlTarget`. */
async function resolveAndValidateExternalUrl(url, options) {
	return (await resolveAndValidateExternalUrlTarget(url, options)).url;
}
export { isCloudflareWorkersRuntime as a, isValidatedTarget as c, parseIpv6 as d, resolveAndValidateExternalUrl as f, validateProxiedUrl as h, getDefaultHostTransport as i, normalizeIPv6MappedToIPv4 as l, validateExternalUrl as m, cloudflareDohResolver as n, isLoopbackHost as o, resolveAndValidateExternalUrlTarget as p, createFetchHostTransport as r, isOutboundProxyConfigured as s, SsrfError as t, parseHttpUrl as u };
