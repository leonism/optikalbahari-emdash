globalThis.process ??= {};
globalThis.process.env ??= {};
import { a as isCloudflareWorkersRuntime, r as createFetchHostTransport, t as SsrfError } from "./validate-DcBphqcV_BdOplGqV.mjs";
import { n as configuredOrigin, o as hostFetch, t as PUBLIC_HOSTS } from "./host-fetch-CyU4WbI__BD4w10aM.mjs";
import { i as allocUnsafe, n as RECORD_SCOPED_BLOB_CACHE_TYPE } from "./dist_DQ41kcYn.mjs";
// node_modules/emdash/dist/checksum-D_LC9BC7.mjs
var UNSUPPORTED_AUTH_MESSAGE = "This release requires an authentication method the client does not support.";
function unsupportedAuthDetails(auth) {
	if (!isRecord$1(auth) || typeof auth.hint_url !== "string" || auth.hint_url.length > 2048) return;
	try {
		const url = new URL(auth.hint_url);
		if (url.protocol !== "https:" || url.username || url.password) return void 0;
		return { hintUrl: url.href };
	} catch {
		return;
	}
}
function isRecord$1(value) {
	return value !== null && typeof value === "object" && !Array.isArray(value);
}
function verificationError(code, message, details) {
	return {
		success: false,
		error: {
			code,
			message,
			...details === void 0 ? {} : { details }
		}
	};
}
var SHA2_256_CODE = 18;
var SHA2_256_LENGTH = 32;
var BASE32_ALPHABET = "abcdefghijklmnopqrstuvwxyz234567";
/** Derive the required artifact checksum from a raw sha2-256 blob CID. */
function multihashFromBlobCid(value) {
	if (!value.startsWith("b")) return verificationError("BLOB_REF_INVALID", "The blob reference CID is malformed.");
	const bytes = decodeBase32(value.slice(1));
	if (bytes === null || bytes.length !== 36 || bytes[0] !== 1 || bytes[1] !== 85) return verificationError("BLOB_REF_INVALID", "Blob references must use a CIDv1 raw sha2-256 CID.");
	const checksum = `b${encodeBase32(bytes.slice(2))}`;
	if (!decodeMultihash(checksum).success) return verificationError("BLOB_REF_INVALID", "Blob references must use a CIDv1 raw sha2-256 CID.");
	return {
		success: true,
		value: checksum
	};
}
/** Decodes a lowercase base32 multibase-encoded multihash. */
function decodeMultihash(value) {
	if (!value.startsWith("b")) return verificationError("INVALID_MULTIHASH", "Checksums must be lowercase base32 multibase-encoded multihashes.");
	const bytes = decodeBase32(value.slice(1));
	if (bytes === null) return verificationError("INVALID_MULTIHASH", "The multibase checksum is malformed.");
	const code = readVarint(bytes, 0);
	if (code === null) return verificationError("INVALID_MULTIHASH", "The multihash algorithm code is malformed.");
	const length = readVarint(bytes, code.nextOffset);
	if (length === null || length.value !== bytes.length - length.nextOffset) return verificationError("INVALID_MULTIHASH", "The multihash digest length is malformed.");
	if (code.value !== SHA2_256_CODE) return verificationError("UNSUPPORTED_MULTIHASH", "The multihash algorithm is not supported.");
	if (length.value !== SHA2_256_LENGTH) return verificationError("INVALID_MULTIHASH", "The sha2-256 digest must be 32 bytes.");
	return {
		success: true,
		value: {
			algorithm: "sha2-256",
			digest: bytes.slice(length.nextOffset)
		}
	};
}
async function computeArtifactDigestCandidates(bytes) {
	const [sha256, sha384, sha512] = await Promise.all([
		crypto.subtle.digest("SHA-256", new Uint8Array(bytes)),
		crypto.subtle.digest("SHA-384", new Uint8Array(bytes)),
		crypto.subtle.digest("SHA-512", new Uint8Array(bytes))
	]);
	return [
		new Uint8Array(sha256),
		new Uint8Array(sha384),
		new Uint8Array(sha512)
	];
}
async function verifyMultihash(bytes, expected) {
	const decoded = decodeMultihash(expected);
	if (!decoded.success) return decoded;
	const actual = await computeDigest(bytes, decoded.value.algorithm);
	if (!actual.success) return actual;
	if (!compareDigestBytes(actual.value, decoded.value.digest)) return verificationError("CHECKSUM_MISMATCH", "The resource bytes do not match the expected checksum.");
	return {
		success: true,
		value: true
	};
}
/**
* Compare public checksum digest bytes without early exit. Digests are public
* integrity metadata, so a portable byte loop is preferable to a Node-only
* timing primitive while still avoiding an ordinary equality short circuit.
*/
function compareDigestBytes(left, right) {
	let difference = left.length ^ right.length;
	const maximumLength = Math.max(left.length, right.length);
	for (let index = 0; index < maximumLength; index += 1) difference |= (left[index] ?? 0) ^ (right[index] ?? 0);
	return difference === 0;
}
async function computeDigest(bytes, algorithm) {
	if (algorithm !== "sha2-256") return verificationError("UNSUPPORTED_MULTIHASH", "The multihash algorithm is not supported.");
	try {
		return {
			success: true,
			value: new Uint8Array(await crypto.subtle.digest("SHA-256", new Uint8Array(bytes)))
		};
	} catch {
		return verificationError("UNSUPPORTED_MULTIHASH", "The sha2-256 algorithm is unavailable.");
	}
}
function readVarint(bytes, offset) {
	let value = 0;
	let shift = 0;
	for (let index = offset; index < bytes.length && index < offset + 5; index += 1) {
		const byte = bytes[index];
		if (byte === void 0) return null;
		value |= (byte & 127) << shift;
		if ((byte & 128) === 0) return {
			value,
			nextOffset: index + 1
		};
		shift += 7;
	}
	return null;
}
function encodeBase32(bytes) {
	let result = "";
	let buffer = 0;
	let bits = 0;
	for (const byte of bytes) {
		buffer = buffer << 8 | byte;
		bits += 8;
		while (bits >= 5) {
			result += BASE32_ALPHABET[buffer >>> bits - 5 & 31] ?? "";
			bits -= 5;
		}
	}
	if (bits > 0) result += BASE32_ALPHABET[buffer << 5 - bits & 31] ?? "";
	return result;
}
function decodeBase32(value) {
	if (value.length === 0) return null;
	let buffer = 0;
	let bits = 0;
	const output = [];
	for (const character of value) {
		const digit = BASE32_ALPHABET.indexOf(character);
		if (digit === -1) return null;
		buffer = buffer << 5 | digit;
		bits += 5;
		if (bits >= 8) {
			output.push(buffer >>> bits - 8 & 255);
			bits -= 8;
		}
	}
	if (bits > 0 && (buffer & (1 << bits) - 1) !== 0) return null;
	return new Uint8Array(output);
}
// node_modules/emdash/dist/artifact-fetch-MAmsEDLM.mjs
var DIGITS = /^\d+$/;
var IPV4_LITERAL = /^\d{1,3}(?:\.\d{1,3}){3}$/;
var IPV4_PART = /^\d{1,3}$/;
var IPV6_PART = /^[0-9a-f]{1,4}$/i;
var TRAILING_DOT$1 = /\.+$/;
var DEFAULT_FETCH_LIMITS = {
	headerTimeoutMs: 1e4,
	totalTimeoutMs: 3e4,
	maxBytes: 26214400,
	maxRedirects: 3
};
async function fetchVerifiedResource(value, options) {
	const limits = {
		headerTimeoutMs: options.headerTimeoutMs ?? DEFAULT_FETCH_LIMITS.headerTimeoutMs,
		totalTimeoutMs: options.totalTimeoutMs ?? DEFAULT_FETCH_LIMITS.totalTimeoutMs,
		maxBytes: options.maxBytes ?? DEFAULT_FETCH_LIMITS.maxBytes,
		maxRedirects: options.maxRedirects ?? DEFAULT_FETCH_LIMITS.maxRedirects
	};
	if (!areValidLimits(limits)) return verificationError("INVALID_URL", "Fetch limits must be positive integers.");
	const startedAt = Date.now();
	let currentUrl = parseAndValidateUrl(value, void 0, options.allowHttpLocalhost === true);
	if (!currentUrl.success) return currentUrl;
	for (let redirects = 0;; redirects += 1) {
		const remaining = limits.totalTimeoutMs - (Date.now() - startedAt);
		if (remaining <= 0) return verificationError("RESOURCE_TIMEOUT", "The resource fetch exceeded its total timeout.");
		const host = isAllowedLoopback(currentUrl.value, options.allowHttpLocalhost === true) ? {
			success: true,
			value: true
		} : await validateHost(currentUrl.value, options.resolveHostname, remaining);
		if (!host.success) return host;
		const remainingAfterResolution = limits.totalTimeoutMs - (Date.now() - startedAt);
		if (remainingAfterResolution <= 0) return verificationError("RESOURCE_TIMEOUT", "The resource fetch exceeded its total timeout.");
		const response = await fetchResponse(options.fetch, currentUrl.value, Math.min(remainingAfterResolution, limits.headerTimeoutMs));
		if (!response.success) return response;
		if (isRedirect(response.value.status)) {
			if (redirects >= limits.maxRedirects) return verificationError("REDIRECT_LIMIT_EXCEEDED", "The resource exceeded the redirect limit.");
			const location = response.value.headers.get("location");
			if (location === null) return verificationError("REDIRECT_LOCATION_MISSING", "The redirect response has no location header.");
			currentUrl = parseAndValidateUrl(location, currentUrl.value, options.allowHttpLocalhost === true);
			if (!currentUrl.success) return currentUrl;
			continue;
		}
		if (!response.value.ok && !options.allowedStatuses?.includes(response.value.status)) return verificationError("RESOURCE_STATUS_ERROR", `The resource returned HTTP ${response.value.status}.`);
		const contentLength = response.value.headers.get("content-length");
		if (contentLength !== null && (!DIGITS.test(contentLength) || Number(contentLength) > limits.maxBytes)) return verificationError("RESOURCE_SIZE_EXCEEDED", "The resource exceeds the byte limit.");
		const bytes = await readResponse(response.value, limits.maxBytes, startedAt, limits.totalTimeoutMs);
		if (!bytes.success) return bytes;
		return {
			success: true,
			value: {
				bytes: bytes.value,
				url: currentUrl.value,
				status: response.value.status,
				headers: response.value.headers
			}
		};
	}
}
function parseAndValidateUrl(value, base, allowHttpLocalhost = false) {
	let url;
	try {
		url = new URL(value, base);
	} catch {
		return verificationError("INVALID_URL", "The resource URL is invalid.");
	}
	if (url.protocol !== "https:" && !isAllowedLoopback(url, allowHttpLocalhost) || url.username !== "" || url.password !== "") return verificationError("INVALID_URL", "Resource URLs must use HTTPS and cannot include credentials.");
	if (!isAllowedLoopback(url, allowHttpLocalhost) && (isIpLiteral(url.hostname) || isLocalHostname(url.hostname))) return verificationError("HOST_REJECTED", "The resource host is not permitted.");
	return {
		success: true,
		value: url
	};
}
function isAllowedLoopback(url, enabled) {
	if (!enabled || url.protocol !== "http:" && url.protocol !== "https:") return false;
	const hostname = url.hostname.toLowerCase().replace(TRAILING_DOT$1, "");
	return hostname === "localhost" || hostname.endsWith(".localhost") || hostname === "127.0.0.1" || hostname === "[::1]" || hostname === "::1";
}
async function validateHost(url, resolver, timeoutMs) {
	try {
		const addresses = await withTimeout(Promise.resolve().then(() => resolver(url.hostname)), timeoutMs);
		if (addresses.length === 0 || addresses.some(isForbiddenAddress)) return verificationError("HOST_REJECTED", "The resource host resolved to a forbidden address.");
		return {
			success: true,
			value: true
		};
	} catch (error) {
		if (isAbortError(error)) return verificationError("RESOURCE_TIMEOUT", "The resource fetch exceeded its total timeout.");
		return verificationError("HOST_REJECTED", "The resource host could not be validated.");
	}
}
async function fetchResponse(fetchImplementation, url, timeoutMs) {
	const controller = new AbortController();
	try {
		return {
			success: true,
			value: await withTimeout(Promise.resolve().then(() => fetchImplementation(url, {
				method: "GET",
				redirect: "manual",
				signal: controller.signal
			})), timeoutMs, () => controller.abort())
		};
	} catch (error) {
		if (controller.signal.aborted || isAbortError(error)) return verificationError("RESOURCE_TIMEOUT", "The resource response headers timed out.");
		return verificationError("FETCH_FAILED", "The resource request failed.");
	}
}
async function readResponse(response, maximumBytes, startedAt, totalTimeoutMs) {
	if (response.body === null) return {
		success: true,
		value: /* @__PURE__ */ new Uint8Array()
	};
	const reader = response.body.getReader();
	const chunks = [];
	let length = 0;
	try {
		for (;;) {
			const remaining = totalTimeoutMs - (Date.now() - startedAt);
			if (remaining <= 0) {
				await reader.cancel();
				return verificationError("RESOURCE_TIMEOUT", "The resource fetch exceeded its total timeout.");
			}
			const chunk = await readWithTimeout(reader, remaining);
			if (!chunk.success) {
				await reader.cancel();
				return chunk;
			}
			if (chunk.value.done) break;
			const value = chunk.value.value;
			length += value.length;
			if (length > maximumBytes) {
				await reader.cancel();
				return verificationError("RESOURCE_SIZE_EXCEEDED", "The resource exceeds the byte limit.");
			}
			chunks.push(value);
		}
	} catch {
		return verificationError("FETCH_FAILED", "The resource response could not be read.");
	} finally {
		reader.releaseLock();
	}
	const output = new Uint8Array(length);
	let offset = 0;
	for (const chunk of chunks) {
		output.set(chunk, offset);
		offset += chunk.length;
	}
	return {
		success: true,
		value: output
	};
}
async function readWithTimeout(reader, timeoutMs) {
	try {
		return {
			success: true,
			value: await withTimeout(Promise.resolve().then(() => reader.read()), timeoutMs)
		};
	} catch (error) {
		if (isAbortError(error)) return verificationError("RESOURCE_TIMEOUT", "The resource fetch exceeded its total timeout.");
		return verificationError("FETCH_FAILED", "The resource response could not be read.");
	}
}
/**
* Every operation has both fulfillment and rejection handlers, so an operation
* that loses the timeout race cannot later become an unhandled rejection.
*/
function withTimeout(operation, timeoutMs, onTimeout) {
	return new Promise((resolve, reject) => {
		let settled = false;
		const timeout = setTimeout(() => {
			if (settled) return;
			settled = true;
			onTimeout?.();
			reject(new DOMException("Timed out", "AbortError"));
		}, timeoutMs);
		operation.then((value) => {
			if (settled) return void 0;
			settled = true;
			clearTimeout(timeout);
			resolve(value);
		}, (error) => {
			if (settled) return void 0;
			settled = true;
			clearTimeout(timeout);
			reject(error);
		});
	});
}
function areValidLimits(limits) {
	return Object.values(limits).every((value) => Number.isSafeInteger(value) && value > 0);
}
function isRedirect(status) {
	return status === 301 || status === 302 || status === 303 || status === 307 || status === 308;
}
function isAbortError(error) {
	return error instanceof DOMException && error.name === "AbortError";
}
function isIpLiteral(hostname) {
	return IPV4_LITERAL.test(hostname) || hostname.includes(":");
}
function isLocalHostname(hostname) {
	const normalized = hostname.toLowerCase();
	return normalized === "localhost" || normalized.endsWith(".localhost") || normalized.endsWith(".local") || normalized.endsWith(".internal");
}
function isForbiddenAddress(address) {
	const ipv4 = parseIpv4(address);
	if (ipv4 !== null) {
		const [a, b] = ipv4;
		return a === 0 || a === 10 || a === 127 || a === 100 && b >= 64 && b <= 127 || a === 169 && b === 254 || a === 172 && b >= 16 && b <= 31 || a === 192 && (b === 0 || b === 168) || a === 198 && (b === 18 || b === 19) || a >= 224;
	}
	const ipv6 = parseIpv6(address);
	if (ipv6 === null) return true;
	const first = ipv6[0];
	const isUnspecified = ipv6.every((part) => part === 0);
	const isLoopback = ipv6.slice(0, 7).every((part) => part === 0) && ipv6[7] === 1;
	const isPrivate = (first & 65024) === 64512;
	const isLinkLocal = (first & 65472) === 65152;
	const isMulticast = (first & 65280) === 65280;
	if (ipv6.slice(0, 5).every((part) => part === 0) && ipv6[5] === 65535) return isForbiddenAddress(`${ipv6[6] >>> 8}.${ipv6[6] & 255}.${ipv6[7] >>> 8}.${ipv6[7] & 255}`);
	return isUnspecified || isLoopback || isPrivate || isLinkLocal || isMulticast;
}
function parseIpv4(value) {
	const parts = value.split(".");
	if (parts.length !== 4) return null;
	const numbers = parts.map((part) => IPV4_PART.test(part) ? Number(part) : NaN);
	if (numbers.some((part) => !Number.isInteger(part) || part < 0 || part > 255)) return null;
	return [
		numbers[0],
		numbers[1],
		numbers[2],
		numbers[3]
	];
}
function parseIpv6(value) {
	if (value.includes(":::") || value.split("::").length > 2) return null;
	const [before = "", after = ""] = value.split("::");
	const head = before === "" ? [] : before.split(":");
	const tail = after === "" ? [] : after.split(":");
	const parts = [...head, ...tail];
	if (parts.some((part) => !IPV6_PART.test(part)) || parts.length > 8) return null;
	if (!value.includes("::") && parts.length !== 8) return null;
	const zeroes = value.includes("::") ? 8 - parts.length : 0;
	return [
		...head,
		...Array.from({ length: zeroes }).fill("0"),
		...tail
	].map((part) => Number.parseInt(part, 16));
}
var DID_DOCUMENT_MAX_BYTES = 262144;
var PLC_DID_PATTERN = /^did:plc:[a-z2-7]{24}$/;
var CID_PATTERN = /^b[a-z2-7]+$/;
var UNSAFE_PATH_SEGMENT = /[/\\?#]/;
async function fetchReleaseArtifact(input, options) {
	const deadline = Date.now() + (options.totalTimeoutMs ?? DEFAULT_FETCH_LIMITS.totalTimeoutMs);
	const { artifact } = input;
	if (!artifact.blob && !artifact.url) return verificationError("RELEASE_ARTIFACT_SOURCE_MISSING", "The release artifact must provide a blob or URL.");
	if (artifact.requiresAuth === true || input.auth !== void 0) return unsupportedAuth(input.auth);
	const blobCid = modernBlobCid(artifact.blob);
	const blobMetadata = blobCid && artifact.blob && "ref" in artifact.blob ? artifact.blob : void 0;
	if (artifact.blob && !blobCid) return verificationError("BLOB_REF_INVALID", "Legacy blob references are not supported.");
	if (blobCid) {
		const expected = multihashFromBlobCid(blobCid);
		if (!expected.success) return expected;
		if (expected.value !== artifact.checksum) return verificationError("CHECKSUM_MISMATCH", "The artifact checksum does not match its blob reference CID.");
	}
	let lastError;
	for (const cache of input.artifactCaches ?? []) {
		const serviceEndpoint = recordScopedCacheEndpoint(cache);
		if (!serviceEndpoint || !blobCid) continue;
		const cacheUrl = recordScopedBlobCacheUrl(serviceEndpoint, input.record, blobCid);
		if (!cacheUrl.success) {
			lastError = cacheUrl.error;
			continue;
		}
		const attemptOptions = withinDeadline(options, deadline);
		if (!attemptOptions) return timedOut();
		const result = await fetchAndVerify("artifact-cache", cacheUrl.value, artifact.checksum, withBlobSizeLimit(attemptOptions, blobMetadata), blobMetadata);
		if (result.success) return result;
		lastError = result.error;
	}
	if (blobCid) {
		const resolutionOptions = withinDeadline(options, deadline);
		if (!resolutionOptions) return timedOut();
		const pds = input.pdsEndpoint ? {
			success: true,
			value: input.pdsEndpoint
		} : await resolvePublisherPdsEndpoint(input.record.did, resolutionOptions);
		if (pds.success) {
			const url = blobUrl(pds.value, input.record.did, blobCid);
			if (url.success) {
				const attemptOptions = withinDeadline(options, deadline);
				if (!attemptOptions) return timedOut();
				const result = await fetchAndVerify("blob", url.value, artifact.checksum, withBlobSizeLimit(attemptOptions, blobMetadata), blobMetadata);
				if (result.success) return result;
				lastError = result.error;
			} else lastError = url.error;
		} else lastError = pds.error;
	}
	if (artifact.url) {
		const attemptOptions = withinDeadline(options, deadline);
		if (!attemptOptions) return timedOut();
		const result = await fetchAndVerify("url", artifact.url, artifact.checksum, withBlobSizeLimit(attemptOptions, blobMetadata), blobMetadata);
		if (result.success) return result;
		lastError = result.error;
	}
	return lastError ? {
		success: false,
		error: lastError
	} : verificationError("FETCH_FAILED", "The release artifact could not be fetched.");
}
function recordScopedBlobCacheUrl(serviceEndpoint, record, blobCid) {
	try {
		const endpoint = new URL(serviceEndpoint);
		if (endpoint.protocol !== "https:" || endpoint.username || endpoint.password || endpoint.pathname !== "/" || endpoint.search || endpoint.hash) throw new Error();
		const segments = [
			"r",
			record.did,
			record.collection,
			record.rkey,
			record.cid,
			blobCid
		];
		if (!CID_PATTERN.test(record.cid) || !CID_PATTERN.test(blobCid) || segments.some((segment) => !isSafePathSegment(segment))) throw new Error();
		return {
			success: true,
			value: new URL(segments.join("/"), endpoint)
		};
	} catch {
		return verificationError("INVALID_URL", "The record-scoped blob cache endpoint is invalid.");
	}
}
function recordScopedImageCacheUrl(serviceEndpoint, preset, record, blobCid) {
	const raw = recordScopedBlobCacheUrl(serviceEndpoint, record, blobCid);
	if (!raw.success) return raw;
	const url = new URL(raw.value);
	url.pathname = `/img/${preset}${url.pathname}`;
	return {
		success: true,
		value: url
	};
}
async function resolvePublisherPdsEndpoint(publisherDid, options) {
	const documentUrl = didDocumentUrl(publisherDid);
	if (!documentUrl) return verificationError("PDS_RESOLUTION_FAILED", "The publisher DID is not supported.");
	const fetched = await fetchVerifiedResource(documentUrl, {
		...options,
		maxBytes: DID_DOCUMENT_MAX_BYTES
	});
	if (!fetched.success) return verificationError("PDS_RESOLUTION_FAILED", "The publisher DID document could not be fetched.");
	let document;
	try {
		document = JSON.parse(new TextDecoder().decode(fetched.value.bytes));
	} catch {
		return verificationError("PDS_RESOLUTION_FAILED", "The publisher DID document is malformed.");
	}
	if (!isRecord(document) || document.id !== publisherDid || !Array.isArray(document.service)) return verificationError("PDS_RESOLUTION_FAILED", "The publisher DID document has no valid PDS service.");
	const service = document.service.find((value) => isRecord(value) && (value.id === `${publisherDid}#atproto_pds` || value.id === "#atproto_pds") && value.type === "AtprotoPersonalDataServer" && typeof value.serviceEndpoint === "string");
	if (!isRecord(service) || typeof service.serviceEndpoint !== "string") return verificationError("PDS_RESOLUTION_FAILED", "The publisher DID document has no valid PDS service.");
	try {
		const endpoint = new URL(service.serviceEndpoint);
		if (!(options.allowHttpLocalhost === true && endpoint.protocol === "http:" && (endpoint.hostname === "localhost" || endpoint.hostname === "127.0.0.1")) && endpoint.protocol !== "https:" || endpoint.username || endpoint.password) throw new Error();
		return {
			success: true,
			value: endpoint.href
		};
	} catch {
		return verificationError("PDS_RESOLUTION_FAILED", "The publisher DID document has no valid PDS service.");
	}
}
async function fetchAndVerify(source, url, checksum, options, blobMetadata) {
	const fetched = await fetchVerifiedResource(url, options);
	if (!fetched.success) return blobMetadata && fetched.error.code === "RESOURCE_SIZE_EXCEEDED" ? verificationError("BLOB_METADATA_MISMATCH", "The fetched artifact size does not match its signed blob metadata.") : fetched;
	const verified = await verifyMultihash(fetched.value.bytes, checksum);
	if (!verified.success) return verified;
	const contentType = fetched.value.headers.get("content-type")?.split(";", 1)[0]?.trim();
	if (blobMetadata && (fetched.value.bytes.byteLength !== blobMetadata.size || contentType !== void 0 && contentType !== blobMetadata.mimeType)) return verificationError("BLOB_METADATA_MISMATCH", "The fetched artifact does not match its signed blob metadata.");
	return {
		success: true,
		value: {
			bytes: fetched.value.bytes,
			source,
			url: fetched.value.url
		}
	};
}
function withBlobSizeLimit(options, blobMetadata) {
	if (!blobMetadata) return options;
	return {
		...options,
		maxBytes: Math.min(options.maxBytes ?? DEFAULT_FETCH_LIMITS.maxBytes, blobMetadata.size)
	};
}
function blobUrl(pdsEndpoint, publisherDid, cid) {
	try {
		const url = new URL("/xrpc/com.atproto.sync.getBlob", pdsEndpoint);
		url.searchParams.set("did", publisherDid);
		url.searchParams.set("cid", cid);
		return {
			success: true,
			value: url
		};
	} catch {
		return verificationError("PDS_RESOLUTION_FAILED", "The publisher PDS endpoint is invalid.");
	}
}
function didDocumentUrl(did) {
	if (PLC_DID_PATTERN.test(did)) return `https://plc.directory/${encodeURIComponent(did)}`;
	if (!did.startsWith("did:web:")) return null;
	try {
		const parts = did.slice(8).split(":").map(decodeURIComponent);
		const host = parts.shift();
		if (!host || parts.some((part) => part === "" || part === "." || part === "..")) return null;
		const path = parts.length === 0 ? "/.well-known/did.json" : `/${parts.join("/")}/did.json`;
		return new URL(path, `https://${host}`).href;
	} catch {
		return null;
	}
}
function unsupportedAuth(auth) {
	return verificationError("AUTH_METHOD_UNSUPPORTED", UNSUPPORTED_AUTH_MESSAGE, unsupportedAuthDetails(auth));
}
function withinDeadline(options, deadline) {
	const remaining = deadline - Date.now();
	if (remaining <= 0) return null;
	return {
		...options,
		totalTimeoutMs: remaining
	};
}
function timedOut() {
	return verificationError("RESOURCE_TIMEOUT", "Artifact retrieval exceeded its total timeout.");
}
function isRecord(value) {
	return value !== null && typeof value === "object" && !Array.isArray(value);
}
function modernBlobCid(blob) {
	if (!blob || !("ref" in blob) || typeof blob.ref?.$link !== "string") return null;
	return blob.ref.$link;
}
function recordScopedCacheEndpoint(value) {
	if (!isRecord(value) || value.$type !== RECORD_SCOPED_BLOB_CACHE_TYPE) return null;
	return typeof value.serviceEndpoint === "string" ? value.serviceEndpoint : null;
}
function isSafePathSegment(value) {
	if (value.length === 0 || UNSAFE_PATH_SEGMENT.test(value)) return false;
	for (const character of value) {
		const codePoint = character.codePointAt(0);
		if (codePoint !== void 0 && (codePoint <= 31 || codePoint === 127)) return false;
	}
	return true;
}
var TRAILING_DOT = /\.+$/;
var LOCALHOST_HOSTNAMES = /* @__PURE__ */ new Set([
	"localhost",
	"localhost.localdomain",
	"ip6-localhost",
	"ip6-loopback"
]);
var LABEL = "Registry artifact";
function isLocalhostHostname(hostname) {
	const normalized = hostname.toLowerCase().replace(TRAILING_DOT, "");
	return LOCALHOST_HOSTNAMES.has(normalized) || normalized.endsWith(".localhost") || normalized === "127.0.0.1" || normalized === "::1" || normalized === "[::1]" || normalized.startsWith("::ffff:127.") || normalized.startsWith("::ffff:7f00:");
}
/** Apply the artifact URL rules. Plain http is allowed only for localhost in dev. */
function checkArtifactUrl(urlString) {
	let url;
	try {
		url = new URL(urlString);
	} catch {
		throw new Error(`Invalid artifact URL: ${urlString}`);
	}
	if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error(`Artifact URL protocol not allowed: ${url.protocol}`);
	if (url.username || url.password) throw new Error("Artifact URL must not contain embedded credentials");
	const hostname = stripIpv6Brackets(url.hostname.toLowerCase().replace(TRAILING_DOT, ""));
	const localhost = isLocalhostHostname(hostname);
	if (url.protocol === "http:") throw new Error("Artifact URL must use https");
	if (localhost) throw new Error(`Artifact URL points to localhost: ${hostname}`);
	return {
		url,
		localhost
	};
}
function rejected(error) {
	return error instanceof SsrfError ? new Error(`Artifact URL rejected: ${error.message}`, { cause: error }) : error;
}
/**
* Fetch one registry artifact URL without following redirects; the caller
* validates each hop by calling again.
*/
async function fetchRegistryArtifactUrl(urlString, options) {
	if (!Number.isSafeInteger(options.maxResponseBytes) || options.maxResponseBytes < 0) throw new TypeError("Registry artifact response limit is invalid");
	const { url, localhost } = checkArtifactUrl(urlString);
	try {
		return await hostFetch(url, localhost ? configuredOrigin(url) : PUBLIC_HOSTS, {
			redirect: "manual",
			signal: options.signal,
			maxResponseBytes: options.maxResponseBytes,
			headers: { "Accept-Encoding": "identity" },
			label: LABEL,
			transport: isCloudflareWorkersRuntime() ? createWorkersRegistryArtifactTransport() : void 0
		});
	} catch (error) {
		throw rejected(error);
	}
}
function createWorkersRegistryArtifactTransport(workerFetch) {
	return createFetchHostTransport(workerFetch, { passUrlObject: true });
}
function stripIpv6Brackets(hostname) {
	return hostname.startsWith("[") && hostname.endsWith("]") ? hostname.slice(1, -1) : hostname;
}
// node_modules/@atcute/multibase/dist/bases/base32-encode.js
var ALPHABET$1 = "abcdefghijklmnopqrstuvwxyz234567";
var _cc = /*#__PURE__*/ (() => {
	const t = /* @__PURE__ */ new Uint8Array(32);
	for (let i = 0; i < 32; i++) t[i] = ALPHABET$1.charCodeAt(i);
	return t;
})();
var _fromCharCode = String.fromCharCode;
/**
* encodes a Uint8Array to an unpadded RFC 4648 base32 (lowercase) string
*
* @param bytes source buffer
* @returns base32 encoded string
*/
var toBase32 = (bytes) => {
	const len = bytes.length;
	const full = len / 5 | 0;
	const rem = len - full * 5;
	const cc = _cc;
	let str = "";
	let ip = 0;
	const pairs = full / 2 | 0;
	for (let g = 0; g < pairs; g++) {
		const a0 = bytes[ip], a1 = bytes[ip + 1], a2 = bytes[ip + 2], a3 = bytes[ip + 3], a4 = bytes[ip + 4];
		const b0 = bytes[ip + 5], b1 = bytes[ip + 6], b2 = bytes[ip + 7], b3 = bytes[ip + 8], b4 = bytes[ip + 9];
		str += _fromCharCode(cc[a0 >>> 3], cc[(a0 << 2 | a1 >>> 6) & 31], cc[a1 >>> 1 & 31], cc[(a1 << 4 | a2 >>> 4) & 31], cc[(a2 << 1 | a3 >>> 7) & 31], cc[a3 >>> 2 & 31], cc[(a3 << 3 | a4 >>> 5) & 31], cc[a4 & 31], cc[b0 >>> 3], cc[(b0 << 2 | b1 >>> 6) & 31], cc[b1 >>> 1 & 31], cc[(b1 << 4 | b2 >>> 4) & 31], cc[(b2 << 1 | b3 >>> 7) & 31], cc[b3 >>> 2 & 31], cc[(b3 << 3 | b4 >>> 5) & 31], cc[b4 & 31]);
		ip += 10;
	}
	if (full & 1) {
		const b0 = bytes[ip], b1 = bytes[ip + 1], b2 = bytes[ip + 2], b3 = bytes[ip + 3], b4 = bytes[ip + 4];
		str += _fromCharCode(cc[b0 >>> 3], cc[(b0 << 2 | b1 >>> 6) & 31], cc[b1 >>> 1 & 31], cc[(b1 << 4 | b2 >>> 4) & 31], cc[(b2 << 1 | b3 >>> 7) & 31], cc[b3 >>> 2 & 31], cc[(b3 << 3 | b4 >>> 5) & 31], cc[b4 & 31]);
		ip += 5;
	}
	if (rem > 0) {
		let buffer = 0;
		let bits = 0;
		for (let i = ip; i < len; i++) {
			buffer = buffer << 8 | bytes[i];
			bits += 8;
		}
		while (bits >= 5) {
			bits -= 5;
			str += _fromCharCode(cc[buffer >>> bits & 31]);
		}
		if (bits > 0) str += _fromCharCode(cc[buffer << 5 - bits & 31]);
	}
	return str;
};
// node_modules/@atcute/multibase/dist/bases/base32.js
var ALPHABET = "abcdefghijklmnopqrstuvwxyz234567";
var _decodeLut = /*#__PURE__*/ (() => {
	const t = (/* @__PURE__ */ new Uint8Array(128)).fill(255);
	for (let i = 0; i < 32; i++) t[ALPHABET.charCodeAt(i)] = i;
	return t;
})();
/**
* decodes an unpadded RFC 4648 base32 (lowercase) string to a Uint8Array
*
* @param str base32 encoded string
* @returns decoded buffer
* @throws {SyntaxError} on invalid characters or malformed trailing bits
*/
var fromBase32 = (str) => {
	const end = str.length;
	const bytes = allocUnsafe(end * 5 / 8 | 0);
	let written = 0;
	let i = 0;
	const fullGroups = end - end % 8;
	for (; i < fullGroups; i += 8) {
		const k0 = str.charCodeAt(i);
		const k1 = str.charCodeAt(i + 1);
		const k2 = str.charCodeAt(i + 2);
		const k3 = str.charCodeAt(i + 3);
		const k4 = str.charCodeAt(i + 4);
		const k5 = str.charCodeAt(i + 5);
		const k6 = str.charCodeAt(i + 6);
		const k7 = str.charCodeAt(i + 7);
		if ((k0 | k1 | k2 | k3 | k4 | k5 | k6 | k7) & -128) throw new SyntaxError(`invalid base string`);
		const c0 = _decodeLut[k0];
		const c1 = _decodeLut[k1];
		const c2 = _decodeLut[k2];
		const c3 = _decodeLut[k3];
		const c4 = _decodeLut[k4];
		const c5 = _decodeLut[k5];
		const c6 = _decodeLut[k6];
		const c7 = _decodeLut[k7];
		if ((c0 | c1 | c2 | c3 | c4 | c5 | c6 | c7) & 224) throw new SyntaxError(`invalid base string`);
		bytes[written] = c0 << 3 | c1 >>> 2;
		bytes[written + 1] = (c1 << 6 | c2 << 1 | c3 >>> 4) & 255;
		bytes[written + 2] = (c3 << 4 | c4 >>> 1) & 255;
		bytes[written + 3] = (c4 << 7 | c5 << 2 | c6 >>> 3) & 255;
		bytes[written + 4] = (c6 << 5 | c7) & 255;
		written += 5;
	}
	if (i < end) {
		let bits = 0;
		let buffer = 0;
		for (; i < end; ++i) {
			const code = str.charCodeAt(i);
			const value = code < 128 ? _decodeLut[code] : 255;
			if (value & 224) throw new SyntaxError(`invalid base string`);
			buffer = buffer << 5 | value;
			bits += 5;
			if (bits >= 8) {
				bits -= 8;
				bytes[written++] = 255 & buffer >> bits;
			}
		}
		if (bits >= 5 || (255 & buffer << 8 - bits) !== 0) throw new SyntaxError(`unexpected end of data`);
	}
	return bytes;
};
/**
* creates a CID from a pre-computed SHA-256 digest
*
* @param codec multicodec type for the data
* @param digest raw SHA-256 hash bytes (must be 32 bytes)
* @returns CID object
*/
var fromDigest = (codec, digest) => {
	if (digest.length !== 32) throw new RangeError(`invalid digest length`);
	const bytes = allocUnsafe(36);
	bytes[0] = 1;
	bytes[1] = codec;
	bytes[2] = 18;
	bytes[3] = 32;
	bytes.set(digest, 4);
	return {
		version: 1,
		codec,
		digest: {
			codec: 18,
			contents: bytes.subarray(4, 36)
		},
		bytes
	};
};
/**
* decodes a CID from bytes, returning the CID and any remaining bytes
*
* @param bytes raw CID bytes
* @returns tuple of decoded CID and remainder bytes
* @throws {RangeError} if the bytes are too short or contain invalid values
*/
var decodeFirst = (bytes) => {
	if (bytes.length < 36) throw new RangeError(`cid too short`);
	const version = bytes[0];
	const codec = bytes[1];
	const digestType = bytes[2];
	const digestSize = bytes[3];
	if (version !== 1) throw new RangeError(`incorrect cid version (got v${version})`);
	if (codec !== 113 && codec !== 85) throw new RangeError(`incorrect cid codec (got 0x${codec.toString(16)})`);
	if (digestType !== 18) throw new RangeError(`incorrect cid digest codec (got 0x${digestType.toString(16)})`);
	if (digestSize !== 32) throw new RangeError(`incorrect cid digest size (got ${digestSize})`);
	return [{
		version: 1,
		codec,
		digest: {
			codec: digestType,
			contents: bytes.subarray(4, 36)
		},
		bytes: bytes.subarray(0, 36)
	}, bytes.subarray(36)];
};
/**
* decodes a CID from bytes, expecting no remainder
*
* @param bytes raw CID bytes
* @returns decoded CID
* @throws {RangeError} if the bytes are invalid or contain extra data
*/
var decode = (bytes) => {
	const [cid, remainder] = decodeFirst(bytes);
	if (remainder.length !== 0) throw new RangeError(`cid bytes includes remainder`);
	return cid;
};
/**
* parses a CID from a multibase base32 string
*
* @param input base32-encoded CID string (with 'b' prefix)
* @returns decoded CID
* @throws {SyntaxError} if the string is not a valid multibase base32 string
* @throws {RangeError} if the string length is invalid
*/
var fromString = (input) => {
	if (input.length !== 59 || input[0] !== "b") throw new SyntaxError(`not a valid cid string`);
	return decode(fromBase32(input.slice(1)));
};
/**
* encodes a CID to a multibase base32 string
*
* @param cid CID to encode
* @returns base32-encoded string with 'b' prefix
*/
var toString = (cid) => {
	return `b${toBase32(cid.bytes)}`;
};
/**
* parses a CID from binary format (with 0x00 prefix)
*
* @param input binary CID bytes with 0x00 prefix
* @returns decoded CID
* @throws {RangeError} if the byte length is invalid
* @throws {SyntaxError} if the prefix byte is not 0x00
*/
var fromBinary = (input) => {
	if (input.length !== 37 || input[0] !== 0) throw new SyntaxError(`invalid binary cid`);
	return decode(input.subarray(1));
};
// node_modules/@emdash-cms/registry-moderation/dist/policy-CFRbtWTG.js
var DID_METHOD = "[a-z0-9]+";
var DID_ID_SEGMENT = "(?:[A-Za-z0-9._-]|%[0-9A-Fa-f]{2})+";
var DID = new RegExp(`^did:${DID_METHOD}:${DID_ID_SEGMENT}(?::${DID_ID_SEGMENT})*$`);
var RECORD_KEY = /^[A-Za-z0-9._~:-]{1,512}$/;
var RFC3339 = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?(Z|[+-]\d{2}:\d{2})$/;
function isDid(value) {
	return typeof value === "string" && DID.test(value);
}
function assertDid(value, field) {
	if (!isDid(value)) throw new TypeError(`${field} must be a valid DID`);
}
function assertCanonicalCid(value, field) {
	if (typeof value !== "string") throw new TypeError(`${field} must be a canonical CID`);
	try {
		if (toString(fromString(value)) !== value) throw new TypeError();
	} catch {
		throw new TypeError(`${field} must be a canonical CID`);
	}
}
function parseAtUri(value, field) {
	if (typeof value !== "string" || !value.startsWith("at://")) throw new TypeError(`${field} must be an at:// record URI`);
	const path = value.slice(5);
	const firstSlash = path.indexOf("/");
	const secondSlash = path.indexOf("/", firstSlash + 1);
	if (firstSlash <= 0 || secondSlash <= firstSlash + 1 || path.slice(secondSlash + 1).includes("/")) throw new TypeError(`${field} must include one collection and record key`);
	const authority = path.slice(0, firstSlash);
	const collection = path.slice(firstSlash + 1, secondSlash);
	const rkey = path.slice(secondSlash + 1);
	assertDid(authority, `${field} authority`);
	if (!RECORD_KEY.test(rkey) || rkey === "." || rkey === "..") throw new TypeError(`${field} must have a valid record key`);
	return {
		authority,
		collection,
		rkey
	};
}
function daysFromCivil(year, month, day) {
	const adjustedYear = year - (month <= 2n ? 1n : 0n);
	const era = (adjustedYear >= 0n ? adjustedYear : adjustedYear - 399n) / 400n;
	const yearOfEra = adjustedYear - era * 400n;
	const dayOfYear = (153n * (month + (month > 2n ? -3n : 9n)) + 2n) / 5n + day - 1n;
	const dayOfEra = yearOfEra * 365n + yearOfEra / 4n - yearOfEra / 100n + dayOfYear;
	return era * 146097n + dayOfEra - 719468n;
}
function isLeapYear(year) {
	return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}
function parseInstant(value, field) {
	if (value instanceof Date) {
		if (Number.isNaN(value.getTime())) throw new TypeError(`${field} must be a valid timestamp`);
		return {
			seconds: BigInt(Math.floor(value.getTime() / 1e3)),
			fraction: `${value.getMilliseconds()}`.padStart(3, "0")
		};
	}
	const match = RFC3339.exec(value);
	if (!match) throw new TypeError(`${field} must be a valid RFC 3339 timestamp`);
	const [, yearText, monthText, dayText, hourText, minuteText, secondText, fraction = "", zone] = match;
	const year = Number(yearText);
	const month = Number(monthText);
	const day = Number(dayText);
	const hour = Number(hourText);
	const minute = Number(minuteText);
	const second = Number(secondText);
	const monthLengths = [
		31,
		isLeapYear(year) ? 29 : 28,
		31,
		30,
		31,
		30,
		31,
		31,
		30,
		31,
		30,
		31
	];
	if (year === 0 || month < 1 || month > 12 || day < 1 || day > monthLengths[month - 1] || hour > 23 || minute > 59 || second > 59) throw new TypeError(`${field} must be a valid RFC 3339 timestamp`);
	let offset = 0n;
	if (zone !== "Z") {
		const zoneText = zone;
		const offsetHours = Number(zoneText.slice(1, 3));
		const offsetMinutes = Number(zoneText.slice(4, 6));
		if (offsetHours > 23 || offsetMinutes > 59 || zoneText === "-00:00") throw new TypeError(`${field} must be a valid RFC 3339 timestamp`);
		offset = BigInt(offsetHours * 3600 + offsetMinutes * 60) * (zoneText[0] === "+" ? 1n : -1n);
	}
	return {
		seconds: daysFromCivil(BigInt(year), BigInt(month), BigInt(day)) * 86400n + BigInt(hour * 3600 + minute * 60 + second) - offset,
		fraction
	};
}
function compareInstants(left, right) {
	if (left.seconds !== right.seconds) return left.seconds < right.seconds ? -1 : 1;
	const length = Math.max(left.fraction.length, right.fraction.length);
	for (let index = 0; index < length; index++) {
		const leftDigit = left.fraction[index] ?? "0";
		const rightDigit = right.fraction[index] ?? "0";
		if (leftDigit !== rightDigit) return leftDigit < rightDigit ? -1 : 1;
	}
	return 0;
}
var LISTING_LABELS = {
	passed: "listing-passed",
	pending: "listing-pending",
	review: "listing-review",
	error: "listing-error",
	blocked: "listing-blocked",
	overridden: "listing-overridden",
	takedown: "!takedown"
};
function listingLabelKey(label) {
	return `${label.src}\u0000${label.uri}\u0000${label.val}`;
}
function sameEvent(left, right) {
	return left.ver === right.ver && left.src === right.src && left.uri === right.uri && left.cid === right.cid && left.val === right.val && left.neg === true === (right.neg === true) && left.cts === right.cts && left.exp === right.exp;
}
function isActiveAt(label, now) {
	return label.neg !== true && (label.exp === void 0 || compareInstants(parseInstant(label.exp, "label.exp"), now) > 0);
}
function isListingLabelActive(label, evaluatedAt) {
	return isActiveAt(label, parseInstant(evaluatedAt, "evaluatedAt"));
}
function reduceListingLabels(labels, evaluatedAt) {
	const now = parseInstant(evaluatedAt, "evaluatedAt");
	const streams = /* @__PURE__ */ new Map();
	for (const label of labels) {
		const key = listingLabelKey(label);
		const entry = {
			label,
			cts: parseInstant(label.cts, "label.cts")
		};
		const stream = streams.get(key);
		if (stream) stream.push(entry);
		else streams.set(key, [entry]);
	}
	const states = [];
	for (const [key, stream] of streams) {
		const winners = stream.filter((candidate) => stream.every((other) => compareInstants(candidate.cts, other.cts) >= 0));
		const winner = winners[0];
		if (!winner) continue;
		const collision = winners.some((candidate) => !sameEvent(candidate.label, winner.label)) ? winners.map((candidate) => candidate.label) : [];
		states.push({
			key,
			winner: winner.label,
			active: collision.length === 0 && isActiveAt(winner.label, now),
			collision
		});
	}
	states.sort((left, right) => left.key.localeCompare(right.key));
	return {
		states,
		byKey: new Map(states.map((state) => [state.key, state]))
	};
}
LISTING_LABELS.passed, LISTING_LABELS.pending, LISTING_LABELS.review, LISTING_LABELS.error, LISTING_LABELS.blocked, LISTING_LABELS.overridden;
// node_modules/@emdash-cms/registry-moderation/dist/index.js
var LABEL_FIELDS = /* @__PURE__ */ new Set([
	"ver",
	"src",
	"uri",
	"cid",
	"val",
	"neg",
	"cts",
	"exp"
]);
var SIGNED_LABEL_FIELDS = /* @__PURE__ */ new Set([...LABEL_FIELDS, "sig"]);
var PRINTABLE_LABEL_VALUE = /^[^\p{Cc}]{1,128}$/u;
function utf8Length(value) {
	let length = 0;
	for (let index = 0; index < value.length; index++) {
		const codeUnit = value.charCodeAt(index);
		if (codeUnit <= 127) length++;
		else if (codeUnit <= 2047) length += 2;
		else if (codeUnit >= 55296 && codeUnit <= 56319 && value.charCodeAt(index + 1) >= 56320 && value.charCodeAt(index + 1) <= 57343) {
			length += 4;
			index++;
		} else length += 3;
	}
	return length;
}
function validateLabelValue(value) {
	if (typeof value !== "string" || value.length === 0 || !PRINTABLE_LABEL_VALUE.test(value) || utf8Length(value) > 128) throw new TypeError("label.val must be a non-empty printable string of at most 128 UTF-8 bytes");
}
function validateLabelUri(value) {
	if (isDid(value)) return;
	const subject = parseAtUri(value, "label.uri");
	if (subject.collection !== "com.emdashcms.experimental.package.profile" && subject.collection !== "com.emdashcms.experimental.package.release") throw new TypeError("label.uri must identify a plugin profile or release record");
}
function getField(value, field) {
	return Object.getOwnPropertyDescriptor(value, field)?.value;
}
function validateLabelObject(value, signed) {
	if (typeof value !== "object" || value === null || Array.isArray(value)) throw new TypeError("label must be an object");
	const fields = signed ? SIGNED_LABEL_FIELDS : LABEL_FIELDS;
	for (const field of Object.keys(value)) if (!fields.has(field)) throw new TypeError(`label contains unsupported field: ${field}`);
	if (getField(value, "ver") !== 1) throw new TypeError("label.ver must be 1");
	const src = getField(value, "src");
	const uri = getField(value, "uri");
	const cid = getField(value, "cid");
	const val = getField(value, "val");
	const neg = getField(value, "neg");
	const cts = getField(value, "cts");
	const exp = getField(value, "exp");
	assertDid(src, "label.src");
	validateLabelUri(uri);
	validateLabelValue(val);
	if (typeof cts !== "string") throw new TypeError("label.cts must be a valid RFC 3339 timestamp");
	parseInstant(cts, "label.cts");
	if (cid !== void 0) assertCanonicalCid(cid, "label.cid");
	if (isDid(uri) && cid !== void 0) throw new TypeError("DID-scoped labels must not have a CID");
	if (neg !== void 0 && typeof neg !== "boolean") throw new TypeError("label.neg must be a boolean");
	if (exp !== void 0) {
		if (typeof exp !== "string") throw new TypeError("label.exp must be a valid RFC 3339 timestamp");
		parseInstant(exp, "label.exp");
	}
	const canonical = {
		ver: 1,
		src,
		uri,
		...cid === void 0 ? {} : { cid },
		val,
		...neg === true ? { neg: true } : {},
		cts,
		...exp === void 0 ? {} : { exp }
	};
	if (!signed) return canonical;
	const sig = getField(value, "sig");
	if (!(sig instanceof Uint8Array) || sig.length !== 64) throw new TypeError("label.sig must be a 64-byte compact P-256 signature");
	return {
		...canonical,
		sig: Uint8Array.from(sig)
	};
}
function parseListingLabel(value) {
	return validateLabelObject(value, false);
}
LISTING_LABELS.passed, LISTING_LABELS.pending, LISTING_LABELS.review, LISTING_LABELS.error;
var RELEASE_WITHDRAWAL_VALUES = /* @__PURE__ */ new Set(["security:yanked", "security-yanked"]);
/** Evaluates labels loaded from a store that authenticated them before persistence. */
function evaluateHydratedReleaseWithdrawal(input) {
	return evaluateReleaseWithdrawalCore({
		...input,
		labels: input.labels.map((label) => parseListingLabel(label))
	});
}
function evaluateReleaseWithdrawalCore(input) {
	const acceptedSources = input.acceptedSources === void 0 ? null : new Set(input.acceptedSources);
	const applicableLabels = reduceListingLabels(input.labels, input.evaluatedAt).states.flatMap((state) => {
		return (state.collision.length > 0 ? state.collision : state.active ? [state.winner] : []).filter((label) => RELEASE_WITHDRAWAL_VALUES.has(label.val) && isListingLabelActive(label, input.evaluatedAt) && label.uri === input.uri && (label.cid === void 0 || label.cid === input.cid) && (acceptedSources === null || acceptedSources.has(label.src)));
	});
	return {
		withdrawn: applicableLabels.length > 0,
		applicableLabels
	};
}
// node_modules/@emdash-cms/registry-client/dist/withdrawal.js
function acceptedSources(policy) {
	if (!policy.acceptLabelers) return void 0;
	return policy.acceptLabelers.split(",").map((entry) => entry.trim().split(";", 1)[0]).filter((source) => Boolean(source));
}
/**
* Evaluates hydrated release-withdrawal labels through the shared moderation
* policy. Malformed hydrated labels fail closed instead of being skipped.
*/
function evaluateRegistryReleaseWithdrawal(release, policy, options = {}) {
	const labels = [];
	try {
		for (const label of release.labels ?? []) labels.push(parseListingLabel(label));
	} catch {
		return {
			withdrawn: true,
			applicableLabels: [],
			malformed: true
		};
	}
	return {
		...evaluateHydratedReleaseWithdrawal({
			uri: release.uri,
			cid: release.cid,
			labels,
			evaluatedAt: options.evaluatedAt ?? /* @__PURE__ */ new Date(),
			acceptedSources: acceptedSources(policy)
		}),
		malformed: false
	};
}
export { fromString as a, fetchRegistryArtifactUrl as c, recordScopedImageCacheUrl as d, resolvePublisherPdsEndpoint as f, verifyMultihash as g, verificationError as h, fromDigest as i, fetchReleaseArtifact as l, multihashFromBlobCid as m, decode as n, toString as o, computeArtifactDigestCandidates as p, fromBinary as r, toBase32 as s, evaluateRegistryReleaseWithdrawal as t, fetchVerifiedResource as u };
