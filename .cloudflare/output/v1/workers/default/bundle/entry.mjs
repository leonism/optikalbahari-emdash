globalThis.process ??= {};
globalThis.process.env ??= {};
import { DurableObject, WorkerEntrypoint, exports } from "cloudflare:workers";
import { t as createPluginSecretRedactor } from "./chunks/secret-redactor_q2Vuji-X.mjs";
import { i as ROOM_STATE_LIFETIME_MS, r as MAX_UPDATE_BYTES, t as COMPACTION_BYTES } from "./chunks/limits-p0G_EfGa_Dq9Ojjku.mjs";
import "./chunks/version_DxCr1z_C.mjs";
import { a as roomIdFromPath, n as isRoomToken, r as parseRoomId, t as RoomSaveError } from "./chunks/types-Do1gYEap_Br7BjRxk.mjs";
import { n as DefaultFetchHandler, r as manifest, t as App } from "./chunks/entrypoints_485vzqbV.mjs";
import "./chunks/_astro_assets_BRMV-Eae.mjs";
import "./chunks/assets_ia9WgAgL.mjs";
// node_modules/unenv/dist/runtime/_internal/utils.mjs
/* @__NO_SIDE_EFFECTS__ */
function createNotImplementedError(name) {
	return /* @__PURE__ */ new Error(`[unenv] ${name} is not implemented yet!`);
}
// node_modules/unenv/dist/runtime/node/internal/perf_hooks/performance.mjs
var _timeOrigin = globalThis.performance?.timeOrigin ?? Date.now();
var _performanceNow = globalThis.performance?.now ? globalThis.performance.now.bind(globalThis.performance) : () => Date.now() - _timeOrigin;
var nodeTiming = {
	name: "node",
	entryType: "node",
	startTime: 0,
	duration: 0,
	nodeStart: 0,
	v8Start: 0,
	bootstrapComplete: 0,
	environment: 0,
	loopStart: 0,
	loopExit: 0,
	idleTime: 0,
	uvMetricsInfo: {
		loopCount: 0,
		events: 0,
		eventsWaiting: 0
	},
	detail: void 0,
	toJSON() {
		return this;
	}
};
var PerformanceEntry = class {
	__unenv__ = true;
	detail;
	entryType = "event";
	name;
	startTime;
	constructor(name, options) {
		this.name = name;
		this.startTime = options?.startTime || _performanceNow();
		this.detail = options?.detail;
	}
	get duration() {
		return _performanceNow() - this.startTime;
	}
	toJSON() {
		return {
			name: this.name,
			entryType: this.entryType,
			startTime: this.startTime,
			duration: this.duration,
			detail: this.detail
		};
	}
};
var PerformanceMark = class PerformanceMark extends PerformanceEntry {
	entryType = "mark";
	constructor() {
		super(...arguments);
	}
	get duration() {
		return 0;
	}
};
var PerformanceMeasure = class extends PerformanceEntry {
	entryType = "measure";
};
var PerformanceResourceTiming = class extends PerformanceEntry {
	entryType = "resource";
	serverTiming = [];
	connectEnd = 0;
	connectStart = 0;
	decodedBodySize = 0;
	domainLookupEnd = 0;
	domainLookupStart = 0;
	encodedBodySize = 0;
	fetchStart = 0;
	initiatorType = "";
	name = "";
	nextHopProtocol = "";
	redirectEnd = 0;
	redirectStart = 0;
	requestStart = 0;
	responseEnd = 0;
	responseStart = 0;
	secureConnectionStart = 0;
	startTime = 0;
	transferSize = 0;
	workerStart = 0;
	responseStatus = 0;
};
var PerformanceObserverEntryList = class {
	__unenv__ = true;
	getEntries() {
		return [];
	}
	getEntriesByName(_name, _type) {
		return [];
	}
	getEntriesByType(type) {
		return [];
	}
};
var Performance = class {
	__unenv__ = true;
	timeOrigin = _timeOrigin;
	eventCounts = /* @__PURE__ */ new Map();
	_entries = [];
	_resourceTimingBufferSize = 0;
	navigation = void 0;
	timing = void 0;
	timerify(_fn, _options) {
		throw /* @__PURE__ */ createNotImplementedError("Performance.timerify");
	}
	get nodeTiming() {
		return nodeTiming;
	}
	eventLoopUtilization() {
		return {};
	}
	markResourceTiming() {
		return new PerformanceResourceTiming("");
	}
	onresourcetimingbufferfull = null;
	now() {
		if (this.timeOrigin === _timeOrigin) return _performanceNow();
		return Date.now() - this.timeOrigin;
	}
	clearMarks(markName) {
		this._entries = markName ? this._entries.filter((e) => e.name !== markName) : this._entries.filter((e) => e.entryType !== "mark");
	}
	clearMeasures(measureName) {
		this._entries = measureName ? this._entries.filter((e) => e.name !== measureName) : this._entries.filter((e) => e.entryType !== "measure");
	}
	clearResourceTimings() {
		this._entries = this._entries.filter((e) => e.entryType !== "resource" || e.entryType !== "navigation");
	}
	getEntries() {
		return this._entries;
	}
	getEntriesByName(name, type) {
		return this._entries.filter((e) => e.name === name && (!type || e.entryType === type));
	}
	getEntriesByType(type) {
		return this._entries.filter((e) => e.entryType === type);
	}
	mark(name, options) {
		const entry = new PerformanceMark(name, options);
		this._entries.push(entry);
		return entry;
	}
	measure(measureName, startOrMeasureOptions, endMark) {
		let start;
		let end;
		if (typeof startOrMeasureOptions === "string") {
			start = this.getEntriesByName(startOrMeasureOptions, "mark")[0]?.startTime;
			end = this.getEntriesByName(endMark, "mark")[0]?.startTime;
		} else {
			start = Number.parseFloat(startOrMeasureOptions?.start) || this.now();
			end = Number.parseFloat(startOrMeasureOptions?.end) || this.now();
		}
		const entry = new PerformanceMeasure(measureName, {
			startTime: start,
			detail: {
				start,
				end
			}
		});
		this._entries.push(entry);
		return entry;
	}
	setResourceTimingBufferSize(maxSize) {
		this._resourceTimingBufferSize = maxSize;
	}
	addEventListener(type, listener, options) {
		throw /* @__PURE__ */ createNotImplementedError("Performance.addEventListener");
	}
	removeEventListener(type, listener, options) {
		throw /* @__PURE__ */ createNotImplementedError("Performance.removeEventListener");
	}
	dispatchEvent(event) {
		throw /* @__PURE__ */ createNotImplementedError("Performance.dispatchEvent");
	}
	toJSON() {
		return this;
	}
};
var PerformanceObserver = class {
	__unenv__ = true;
	static supportedEntryTypes = [];
	_callback = null;
	constructor(callback) {
		this._callback = callback;
	}
	takeRecords() {
		return [];
	}
	disconnect() {
		throw /* @__PURE__ */ createNotImplementedError("PerformanceObserver.disconnect");
	}
	observe(options) {
		throw /* @__PURE__ */ createNotImplementedError("PerformanceObserver.observe");
	}
	bind(fn) {
		return fn;
	}
	runInAsyncScope(fn, thisArg, ...args) {
		return fn.call(thisArg, ...args);
	}
	asyncId() {
		return 0;
	}
	triggerAsyncId() {
		return 0;
	}
	emitDestroy() {
		return this;
	}
};
var performance = globalThis.performance && "addEventListener" in globalThis.performance ? globalThis.performance : new Performance();
// node_modules/@cloudflare/unenv-preset/dist/runtime/polyfill/performance.mjs
if (!("__unenv__" in performance)) {
	const proto = Performance.prototype;
	for (const key of Object.getOwnPropertyNames(proto)) if (key !== "constructor" && !(key in performance)) {
		const desc = Object.getOwnPropertyDescriptor(proto, key);
		if (desc) Object.defineProperty(performance, key, desc);
	}
}
globalThis.performance = performance;
globalThis.Performance = Performance;
globalThis.PerformanceEntry = PerformanceEntry;
globalThis.PerformanceMark = PerformanceMark;
globalThis.PerformanceMeasure = PerformanceMeasure;
globalThis.PerformanceObserver = PerformanceObserver;
globalThis.PerformanceObserverEntryList = PerformanceObserverEntryList;
globalThis.PerformanceResourceTiming = PerformanceResourceTiming;
// node_modules/@emdash-cms/cloudflare/dist/sandbox/bridge.mjs
/**
* PluginBridge WorkerEntrypoint
*
* Provides the context API to sandboxed plugins over Workers RPC. The
* sandbox gets a SERVICE BINDING to this entrypoint, not direct DB access.
* Each method passes its arguments to core's shared plugin operation
* dispatcher, which checks the operation's capability and scopes the
* operation to the plugin.
*/
var bridgeHostPromise;
function isPlainRecord(value) {
	return value !== null && typeof value === "object" && !Array.isArray(value);
}
/** A plugin's options argument, where a value that is not an object means no options. */
function optionsObject(value) {
	return isPlainRecord(value) ? value : {};
}
function loadBridgeHost() {
	bridgeHostPromise ??= import("./chunks/bridge-host-B6vbrwzB_9cY9sqJC.mjs");
	return bridgeHostPromise;
}
var emailSendCallback = null;
var CONTENT_CREATE_CALLBACKS_KEY = Symbol.for("emdash:sandbox-content-create-callbacks");
var TAXONOMY_WRITE_CALLBACKS_KEY = Symbol.for("emdash:sandbox-taxonomy-write-callbacks");
var CONTENT_ACTION_CALLBACKS_KEY = Symbol.for("emdash:sandbox-content-action-callbacks");
var cronRescheduleCallback = null;
var cronNowCallback = null;
var commentModerateCallback = null;
var httpFetchCallbacks = /* @__PURE__ */ new Map();
var mediaStorageCallbacks = /* @__PURE__ */ new Map();
function contentCreateCallbacks() {
	const store = globalThis;
	const existing = store[CONTENT_CREATE_CALLBACKS_KEY];
	if (existing instanceof Map) return existing;
	const callbacks = /* @__PURE__ */ new Map();
	store[CONTENT_CREATE_CALLBACKS_KEY] = callbacks;
	return callbacks;
}
function taxonomyWriteCallbacks() {
	const store = globalThis;
	const existing = store[TAXONOMY_WRITE_CALLBACKS_KEY];
	if (existing instanceof Map) return existing;
	const callbacks = /* @__PURE__ */ new Map();
	store[TAXONOMY_WRITE_CALLBACKS_KEY] = callbacks;
	return callbacks;
}
function contentActionCallbacks() {
	const store = globalThis;
	const existing = store[CONTENT_ACTION_CALLBACKS_KEY];
	if (existing instanceof Map) return existing;
	const callbacks = /* @__PURE__ */ new Map();
	store[CONTENT_ACTION_CALLBACKS_KEY] = callbacks;
	return callbacks;
}
/**
* PluginBridge WorkerEntrypoint
*
* Usage:
* 1. Export this class from your worker entrypoint
* 2. Sandboxed plugins get a binding to it via ctx.exports.PluginBridge({...})
* 3. Plugins call bridge methods, which run the matching plugin operation
*
* Workers RPC lets the plugin call every method on this class's prototype.
* Internal helpers and state must be ECMAScript-private (`#name`): TypeScript's
* `private` is erased at build time and stays callable through the binding.
*/
var PluginBridge = class extends WorkerEntrypoint {
	#secretRedactor = createPluginSecretRedactor();
	async #run(name, args) {
		const { createCloudflareOperationContext, runCloudflareOperation } = await loadBridgeHost();
		const props = this.ctx.props;
		const { withBridgeDb } = await import("./chunks/bridge-db-B9ycyhVb_Bu9V3jQn.mjs");
		return withBridgeDb(props.database, async (db) => {
			return runCloudflareOperation(name, args, createCloudflareOperationContext(this.env, {
				pluginId: props.pluginId,
				capabilities: props.capabilities,
				allowedHosts: props.allowedHosts,
				storageCollections: props.storageCollections,
				storageConfig: props.storageConfig,
				settingsSchema: props.settingsSchema,
				secretRedactor: this.#secretRedactor,
				i18nConfig: props.i18nConfig,
				siteInfo: props.siteInfo
			}, {
				contentCreate: () => props.contentCreateRuntimeId ? contentCreateCallbacks().get(props.contentCreateRuntimeId) ?? null : null,
				contentActions: () => props.contentActionsRuntimeId ? contentActionCallbacks().get(props.contentActionsRuntimeId) ?? null : null,
				taxonomyWrite: () => props.taxonomyWriteRuntimeId ? taxonomyWriteCallbacks().get(props.taxonomyWriteRuntimeId) ?? null : null,
				commentModerate: () => commentModerateCallback,
				emailSend: () => emailSendCallback,
				httpFetch: () => {
					if (!props.httpFetchKey) return void 0;
					const fetchImpl = httpFetchCallbacks.get(props.httpFetchKey);
					if (!fetchImpl) throw new Error("Plugin HTTP transport is unavailable");
					return fetchImpl;
				},
				mediaStorage: () => props.mediaStorageKey ? mediaStorageCallbacks.get(props.mediaStorageKey) ?? null : null,
				cronReschedule: () => cronRescheduleCallback?.(),
				now: cronNowCallback ?? void 0
			}, db, props.database));
		}, this.env.DB);
	}
	kvGet(key) {
		return this.#run("kv/get", { key });
	}
	kvSet(key, value) {
		return this.#run("kv/set", {
			key,
			value
		});
	}
	kvGetVersioned(key) {
		return this.#run("kv/getVersioned", { key });
	}
	kvCompareAndSet(key, expectedRevision, value) {
		return this.#run("kv/compareAndSet", {
			key,
			expectedRevision,
			value
		});
	}
	kvCompareAndDelete(key, expectedRevision) {
		return this.#run("kv/compareAndDelete", {
			key,
			expectedRevision
		});
	}
	kvDelete(key) {
		return this.#run("kv/delete", { key });
	}
	kvList(prefix) {
		return this.#run("kv/list", { prefix });
	}
	settingsGet(key) {
		return this.#run("settings/get", { key });
	}
	settingsSet(key, value) {
		return this.#run("settings/set", {
			key,
			value
		});
	}
	settingsGetVersioned(key) {
		return this.#run("settings/getVersioned", { key });
	}
	settingsCompareAndSet(key, expectedRevision, value) {
		return this.#run("settings/compareAndSet", {
			key,
			expectedRevision,
			value
		});
	}
	settingsCompareAndDelete(key, expectedRevision) {
		return this.#run("settings/compareAndDelete", {
			key,
			expectedRevision
		});
	}
	settingsDelete(key) {
		return this.#run("settings/delete", { key });
	}
	settingsList(prefix) {
		return this.#run("settings/list", { prefix });
	}
	storageGet(collection, id) {
		return this.#run("storage/get", {
			collection,
			id
		});
	}
	storagePut(collection, id, data) {
		return this.#run("storage/put", {
			collection,
			id,
			data
		});
	}
	storageGetVersioned(collection, id) {
		return this.#run("storage/getVersioned", {
			collection,
			id
		});
	}
	storageCompareAndSet(collection, id, expectedRevision, data) {
		return this.#run("storage/compareAndSet", {
			collection,
			id,
			expectedRevision,
			data
		});
	}
	storageCompareAndDelete(collection, id, expectedRevision) {
		return this.#run("storage/compareAndDelete", {
			collection,
			id,
			expectedRevision
		});
	}
	storageUpdateIf(collection, id, args) {
		return this.#run("storage/updateIf", {
			collection,
			id,
			args
		});
	}
	storageDelete(collection, id) {
		return this.#run("storage/delete", {
			collection,
			id
		});
	}
	storageQuery(collection, opts = {}) {
		return this.#run("storage/query", {
			...opts,
			collection
		});
	}
	storageCount(collection, where) {
		return this.#run("storage/count", {
			collection,
			where
		});
	}
	storageGetMany(collection, ids) {
		return this.#run("storage/getMany", {
			collection,
			ids
		});
	}
	storagePutMany(collection, items) {
		return this.#run("storage/putMany", {
			collection,
			items
		});
	}
	storageDeleteMany(collection, ids) {
		return this.#run("storage/deleteMany", {
			collection,
			ids
		});
	}
	contentGet(collection, id) {
		return this.#run("content/get", {
			collection,
			id
		});
	}
	contentList(collection, opts = {}) {
		return this.#run("content/list", {
			...opts,
			collection
		});
	}
	contentTranslations(collection, id) {
		return this.#run("content/translations", {
			collection,
			id
		});
	}
	contentPublicUrl(collection, id) {
		return this.#run("content/publicUrl", {
			collection,
			id
		});
	}
	contentListRevisions(collection, id, options) {
		return this.#run("content/listRevisions", {
			collection,
			id,
			options
		});
	}
	contentGetRevision(collection, id, revisionId) {
		return this.#run("content/getRevision", {
			collection,
			id,
			revisionId
		});
	}
	contentCreate(collection, data, options, invocationId) {
		return this.#run("content/create", {
			collection,
			data,
			options,
			invocationId
		});
	}
	contentUpdate(collection, id, data) {
		return this.#run("content/update", {
			collection,
			id,
			data
		});
	}
	contentDelete(collection, id, invocationId) {
		return this.#run("content/delete", {
			collection,
			id,
			invocationId
		});
	}
	contentGetVersioned(collection, id) {
		return this.#run("content/getVersioned", {
			collection,
			id
		});
	}
	contentPublish(collection, id, revision, invocationId) {
		return this.#run("content/publish", {
			collection,
			id,
			revision,
			invocationId
		});
	}
	contentUnpublish(collection, id, revision, invocationId) {
		return this.#run("content/unpublish", {
			collection,
			id,
			revision,
			invocationId
		});
	}
	contentSchedule(collection, id, scheduledAt, revision, invocationId) {
		return this.#run("content/schedule", {
			collection,
			id,
			scheduledAt,
			revision,
			invocationId
		});
	}
	contentUnschedule(collection, id, revision, invocationId) {
		return this.#run("content/unschedule", {
			collection,
			id,
			revision,
			invocationId
		});
	}
	contentGetTrashedVersioned(collection, id) {
		return this.#run("content/getTrashedVersioned", {
			collection,
			id
		});
	}
	contentRestore(collection, id, revision, invocationId) {
		return this.#run("content/restore", {
			collection,
			id,
			revision,
			invocationId
		});
	}
	schemaListCollections() {
		return this.#run("schema/listCollections", {});
	}
	schemaGetCollection(slug) {
		return this.#run("schema/getCollection", { slug });
	}
	commentGet(id) {
		return this.#run("comments/get", { id });
	}
	commentList(opts = {}) {
		return this.#run("comments/list", optionsObject(opts));
	}
	commentCount(opts = {}) {
		return this.#run("comments/count", optionsObject(opts));
	}
	commentSetStatus(id, status, expectedStatus) {
		return this.#run("comments/setStatus", {
			id,
			status,
			expectedStatus
		});
	}
	taxonomyList(opts = {}) {
		return this.#run("taxonomy/list", { locale: opts.locale });
	}
	taxonomyTerms(taxonomy, opts = {}) {
		return this.#run("taxonomy/terms", {
			taxonomy,
			locale: opts.locale
		});
	}
	taxonomyEntryTerms(collection, entryId, opts = {}) {
		return this.#run("taxonomy/entryTerms", {
			collection,
			entryId,
			taxonomy: opts.taxonomy,
			locale: opts.locale
		});
	}
	taxonomyCreateTerm(taxonomy, input) {
		return this.#run("taxonomy/createTerm", {
			taxonomy,
			input
		});
	}
	taxonomyAddEntryTerms(collection, entryId, taxonomy, termIds) {
		return this.#run("taxonomy/addEntryTerms", {
			collection,
			entryId,
			taxonomy,
			termIds
		});
	}
	taxonomyRemoveEntryTerms(collection, entryId, taxonomy, termIds) {
		return this.#run("taxonomy/removeEntryTerms", {
			collection,
			entryId,
			taxonomy,
			termIds
		});
	}
	bylineGet(id) {
		return this.#run("bylines/get", { id });
	}
	bylineList(opts = {}) {
		return this.#run("bylines/list", {
			locale: opts.locale,
			limit: opts.limit,
			cursor: opts.cursor
		});
	}
	bylineEntriesBylines(collection, entryIds) {
		return this.#run("bylines/entriesBylines", {
			collection,
			entryIds
		});
	}
	redirectList(options = {}) {
		return this.#run("redirect/list", options);
	}
	redirectGet(id) {
		return this.#run("redirect/get", { id });
	}
	redirectCreate(input) {
		return this.#run("redirect/create", { input });
	}
	redirectUpdate(id, input) {
		return this.#run("redirect/update", {
			id,
			input
		});
	}
	redirectDelete(id, revision) {
		return this.#run("redirect/delete", {
			id,
			revision
		});
	}
	mediaGet(id) {
		return this.#run("media/get", { id });
	}
	mediaList(opts = {}) {
		return this.#run("media/list", {
			limit: opts.limit,
			cursor: opts.cursor,
			mimeType: opts.mimeType
		});
	}
	mediaReadBytes(id, maxBytes) {
		return this.#run("media/readBytes", {
			id,
			maxBytes
		});
	}
	mediaUpdateMetadata(id, patch) {
		return this.#run("media/updateMetadata", {
			id,
			patch
		});
	}
	mediaUpload(filename, contentType, bytes) {
		return this.#run("media/upload", {
			filename,
			contentType,
			bytes
		});
	}
	mediaDelete(id, invocationId) {
		return this.#run("media/delete", {
			id,
			invocationId
		});
	}
	httpFetch(url, init) {
		return this.#run("http/fetch", {
			url,
			init
		});
	}
	userGet(id) {
		return this.#run("users/get", { id });
	}
	userGetByEmail(email) {
		return this.#run("users/getByEmail", { email });
	}
	userList(opts = {}) {
		return this.#run("users/list", {
			role: opts.role,
			limit: opts.limit,
			cursor: opts.cursor
		});
	}
	emailSend(message) {
		return this.#run("email/send", { message });
	}
	cronSchedule(name, opts = {}) {
		return this.#run("cron/schedule", {
			name,
			schedule: opts.schedule,
			data: opts.data
		});
	}
	cronCancel(name) {
		return this.#run("cron/cancel", { name });
	}
	cronList() {
		return this.#run("cron/list", {});
	}
	log(level, msg, data) {
		return this.#run("log", {
			level,
			msg,
			data
		});
	}
};
// node_modules/@emdash-cms/cloudflare/dist/binding-DGvTZV9i.mjs
/** The room binding in a Worker's bindings, or null when it has none. */
function roomsBinding(bindings) {
	if (typeof bindings !== "object" || bindings === null || !("EMDASH_ROOMS" in bindings)) return null;
	return bindings.EMDASH_ROOMS ?? null;
}
// node_modules/@emdash-cms/internal-utils/dist/co-editing-types.mjs
var CLOSE_CODES = {
	rejoin: 4400,
	reset: 4401,
	deleted: 4402,
	busy: 4403
};
// node_modules/emdash/dist/parts-DR4Ha604.mjs
/**
* Values over 1 MB are stored in parts, on every host: Durable Object SQLite rows max out at
* 2 MB, and smaller rows keep each database write bounded.
*/
function splitBytes(bytes) {
	const parts = [bytes.subarray(0, COMPACTION_BYTES)];
	for (let start = COMPACTION_BYTES; start < bytes.byteLength; start += COMPACTION_BYTES) parts.push(bytes.subarray(start, start + COMPACTION_BYTES));
	return parts;
}
/** Parts of at most `COMPACTION_BYTES` bytes of UTF-8, never splitting a surrogate pair. */
function splitText(text) {
	const parts = [];
	let start = 0;
	let bytes = 0;
	for (let index = 0; index < text.length; index++) {
		const code = text.charCodeAt(index);
		const pair = isHighSurrogate(code) && isLowSurrogate(text.charCodeAt(index + 1));
		const size = pair ? 4 : utf8Length(code);
		if (bytes + size > 1048576) {
			parts.push(text.slice(start, index));
			start = index;
			bytes = 0;
		}
		bytes += size;
		if (pair) index++;
	}
	parts.push(text.slice(start));
	return parts;
}
/** UTF-8 length of a code unit outside a surrogate pair. A lone surrogate encodes as U+FFFD. */
function utf8Length(code) {
	if (code < 128) return 1;
	if (code < 2048) return 2;
	return 3;
}
function isHighSurrogate(code) {
	return code >= 55296 && code <= 56319;
}
function isLowSurrogate(code) {
	return code >= 56320 && code <= 57343;
}
/**
* Drivers read bytes back as a `Uint8Array` (node:sqlite), an `ArrayBuffer` (libSQL, Durable
* Object SQLite) or a pooled `Buffer` (pg) whose `buffer` holds other values too, so the parts
* are always copied.
*/
function joinParts(parts) {
	const views = parts.map(asBytes);
	const joined = new Uint8Array(views.reduce((total, view) => total + view.byteLength, 0));
	let offset = 0;
	for (const view of views) {
		joined.set(view, offset);
		offset += view.byteLength;
	}
	return joined;
}
function asBytes(value) {
	if (ArrayBuffer.isView(value)) return new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
	if (value instanceof ArrayBuffer) return new Uint8Array(value);
	throw new TypeError("Room storage read back a value that isn't bytes");
}
// node_modules/@emdash-cms/cloudflare/dist/store-CDtaXEMK.mjs
/**
* Room storage in the Durable Object's own SQLite, with the same two tables rooms use on Node.js.
* `room_id` is the object's room ID, the same in every row. Every write sets the drop alarm an
* hour ahead.
*/
var RECORDS = "_emdash_rooms";
var DurableObjectRoomStore = class {
	#storage;
	#roomId;
	/**
	* Tables are created by this instance's first write, never at construction, so objects that
	* notifications and lock checks reach without a room leave no storage behind.
	*/
	#created = false;
	constructor(storage, roomId) {
		this.#storage = storage;
		this.#roomId = roomId;
	}
	async load() {
		if (!this.#hasTables()) return {
			record: null,
			updates: [],
			updatedAt: null
		};
		const sql = this.#storage.sql;
		const recordRows = sql.exec("SELECT record, updated_at FROM _emdash_rooms WHERE room_id = ? ORDER BY part", this.#roomId).toArray();
		const parts = /* @__PURE__ */ new Map();
		for (const row of sql.exec("SELECT seq, data FROM _emdash_room_updates WHERE room_id = ? ORDER BY seq, part", this.#roomId)) {
			const list = parts.get(row.seq) ?? [];
			list.push(row.data);
			parts.set(row.seq, list);
		}
		const updates = Array.from(parts.values(), joinParts);
		const head = recordRows[0];
		if (!head || head.record === null) return {
			record: null,
			updates,
			updatedAt: null
		};
		return {
			record: JSON.parse(recordRows.map((row) => row.record ?? "").join("")),
			updates,
			updatedAt: head.updated_at
		};
	}
	async append(updates) {
		await this.#write(() => this.#insertUpdates(updates));
	}
	async writeRecord(record, update) {
		const [head = "", ...rest] = splitText(JSON.stringify(record));
		await this.#write((now) => {
			const sql = this.#storage.sql;
			sql.exec(`INSERT INTO _emdash_rooms (room_id, part, record, updated_at) VALUES (?, 0, ?, ?)
				ON CONFLICT (room_id, part) DO UPDATE SET record = excluded.record`, this.#roomId, head, now);
			sql.exec("DELETE FROM _emdash_rooms WHERE room_id = ? AND part > 0", this.#roomId);
			for (const [index, value] of rest.entries()) sql.exec("INSERT INTO _emdash_rooms (room_id, part, record, updated_at) VALUES (?, ?, ?, ?)", this.#roomId, index + 1, value, now);
			if (update) this.#insertUpdates([update]);
		});
	}
	async compact(state) {
		await this.#write(() => {
			this.#storage.sql.exec("DELETE FROM _emdash_room_updates WHERE room_id = ?", this.#roomId);
			this.#insertUpdates([state]);
		});
	}
	/** Deletes the tables too, so a room that dropped its state leaves no storage behind. */
	async drop() {
		await this.#storage.deleteAll();
		await this.#storage.deleteAlarm();
		this.#created = false;
	}
	async touch() {
		await this.#write(() => {});
	}
	async claim() {
		return true;
	}
	async renew() {
		return true;
	}
	async release() {}
	/** Whether storage holds a room record or updates, for the alarm. */
	holdsState() {
		if (!this.#hasTables()) return false;
		return this.#storage.sql.exec(`SELECT EXISTS (SELECT 1 FROM _emdash_rooms WHERE room_id = ? AND record IS NOT NULL)
				OR EXISTS (SELECT 1 FROM _emdash_room_updates WHERE room_id = ?) AS held`, this.#roomId, this.#roomId).one().held === 1;
	}
	#hasTables() {
		return this.#storage.sql.exec("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?", RECORDS).toArray().length > 0;
	}
	/** Runs `run` and restarts the stored state's hour in one transaction, then sets the alarm. */
	async #write(run) {
		const now = Date.now();
		this.#storage.transactionSync(() => {
			if (!this.#created) createTables(this.#storage.sql);
			run(now);
			this.#storage.sql.exec("UPDATE _emdash_rooms SET updated_at = ? WHERE room_id = ? AND part = 0", now, this.#roomId);
		});
		this.#created = true;
		await this.#storage.setAlarm(now + ROOM_STATE_LIFETIME_MS);
	}
	/** Inserts updates, each split into parts, after the stored ones. */
	#insertUpdates(updates) {
		const sql = this.#storage.sql;
		const last = sql.exec("SELECT max(seq) AS seq FROM _emdash_room_updates WHERE room_id = ?", this.#roomId).one();
		let seq = last.seq === null ? 0 : last.seq + 1;
		for (const update of updates) {
			for (const [part, data] of splitBytes(update).entries()) sql.exec("INSERT INTO _emdash_room_updates (room_id, seq, part, data) VALUES (?, ?, ?, ?)", this.#roomId, seq, part, copy(data));
			seq++;
		}
	}
};
function createTables(sql) {
	sql.exec(`CREATE TABLE IF NOT EXISTS _emdash_room_updates (
		room_id TEXT NOT NULL,
		seq INTEGER NOT NULL,
		part INTEGER NOT NULL,
		data BLOB NOT NULL,
		PRIMARY KEY (room_id, seq, part)
	)`);
	sql.exec(`CREATE TABLE IF NOT EXISTS _emdash_rooms (
		room_id TEXT NOT NULL,
		part INTEGER NOT NULL,
		record TEXT,
		host TEXT,
		claimed_at INTEGER,
		updated_at INTEGER NOT NULL,
		PRIMARY KEY (room_id, part)
	)`);
}
/** SQLite binds an `ArrayBuffer` whole, so a view into a larger buffer is copied out first. */
function copy(bytes) {
	return bytes.slice().buffer;
}
// node_modules/@emdash-cms/cloudflare/dist/rooms/object.mjs
/**
* `EmDashRoom`: one co-editing room per Durable Object, named by its room ID. Sockets hibernate,
* and each one's connection info lives in its attachment so it survives. The room calls back
* into its own Worker through the `EmDashRoomSite` entrypoint.
*/
/** Node.js closes larger frames with 1009 too, through `ws`'s `maxPayload`. */
var MAX_MESSAGE_BYTES = 2 * MAX_UPDATE_BYTES;
var MESSAGE_TOO_BIG = 1009;
var GOING_AWAY = 1001;
/**
* A Durable Object can't ping its sockets, so one silent this long is gone. Clients renew their
* presence every 15 s, but browsers run a hidden tab's timers only about once a minute.
*/
var SILENT_SOCKET_MS = 18e4;
/** A socket's attachment rewrites its last message time only once the stored one is this old. */
var SEEN_STORE_MS = 3e4;
var EmDashRoom = class extends DurableObject {
	#store;
	#sockets = /* @__PURE__ */ new Map();
	#room = null;
	#loading = null;
	constructor(ctx, env) {
		super(ctx, env);
		this.#store = new DurableObjectRoomStore(ctx.storage, ctx.id.name ?? "");
		for (const ws of ctx.getWebSockets()) {
			const attachment = ws.deserializeAttachment();
			if (attachment) this.#socket(ws, attachment.info, attachment.seenAt);
		}
	}
	async issueToken(claims) {
		await this.#closeSilent();
		return (await this.#loadRoom()).issueToken(claims);
	}
	async isOpen() {
		await this.#closeSilent();
		if (this.#holdsNothing()) return false;
		return (await this.#loadRoom()).isOpen();
	}
	async save(actorId, rev) {
		if (this.#holdsNothing()) return null;
		const room = await this.#loadRoom();
		try {
			return await room.save(actorId, rev);
		} catch (error) {
			if (!(error instanceof RoomSaveError)) throw error;
			return { failed: {
				reason: error.reason,
				code: error.code,
				message: error.message
			} };
		}
	}
	async release(hold, options) {
		if (this.#holdsNothing()) return;
		return (await this.#loadRoom()).release(hold, options);
	}
	async notify(outside) {
		if (this.#holdsNothing()) return;
		return (await this.#loadRoom()).notify(outside);
	}
	async forgetTokens(userId) {
		if (this.#holdsNothing()) return;
		return (await this.#loadRoom()).forgetTokens(userId);
	}
	async fetch(request) {
		if (request.headers.get("Upgrade")?.toLowerCase() !== "websocket") return new Response(null, { status: 400 });
		const token = new URL(request.url).searchParams.get("token") ?? "";
		const { 0: client, 1: server } = new WebSocketPair();
		this.ctx.acceptWebSocket(server);
		if (!this.#room) {
			server.close(CLOSE_CODES.busy, "No valid token");
			return new Response(null, {
				status: 101,
				webSocket: client
			});
		}
		const socket = this.#socket(server, null, Date.now());
		const info = this.#room.connect(socket.connection, token);
		if (info) {
			socket.info = info;
			try {
				this.#attach(server, socket);
			} catch (error) {
				console.error("[co-editing] couldn't keep a socket's connection info:", error);
				socket.connection.close(CLOSE_CODES.busy, "The room couldn't take the socket");
				this.#room.disconnect(socket.connection);
			}
		}
		return new Response(null, {
			status: 101,
			webSocket: client
		});
	}
	async webSocketMessage(ws, message) {
		const socket = this.#sockets.get(ws);
		if (!socket) return;
		this.#seen(ws, socket);
		await this.#closeSilent();
		if (messageBytes(message) > MAX_MESSAGE_BYTES) {
			closeSocket(ws, socket, MESSAGE_TOO_BIG, "The message is too big");
			await this.#forget(ws);
			return;
		}
		if (typeof message === "string") return;
		(this.#room ?? await this.#loadRoom()).receive(socket.connection, new Uint8Array(message));
		if (socket.info && socket.info.clientId !== socket.attachedClientId) this.#attach(ws, socket);
	}
	async webSocketClose(ws, code) {
		await this.#forget(ws);
		try {
			ws.close(code === 1005 || code === 1006 ? 1e3 : code);
		} catch {}
	}
	async webSocketError(ws) {
		await this.#forget(ws);
	}
	async alarm() {
		try {
			return;
		} finally {
			if (this.#store.holdsState()) await this.ctx.storage.setAlarm(Date.now() + ROOM_STATE_LIFETIME_MS);
		}
	}
	#socket(ws, info, seenAt) {
		const socket = {
			info,
			attachedClientId: info?.clientId ?? null,
			seenAt,
			storedSeenAt: seenAt,
			closed: false,
			connection: {
				send(message) {
					try {
						ws.send(message);
					} catch {}
				},
				close: (code, reason) => closeSocket(ws, socket, code, reason)
			}
		};
		this.#sockets.set(ws, socket);
		return socket;
	}
	#attach(ws, socket) {
		if (!socket.info || socket.closed) return;
		const attachment = {
			info: socket.info,
			seenAt: socket.seenAt
		};
		ws.serializeAttachment(attachment);
		socket.attachedClientId = socket.info.clientId;
		socket.storedSeenAt = socket.seenAt;
	}
	#seen(ws, socket) {
		socket.seenAt = Date.now();
		if (socket.seenAt - socket.storedSeenAt > SEEN_STORE_MS) this.#attach(ws, socket);
	}
	/**
	* Whether the room is closed without loading it: tokens, holds and close times live only in a
	* loaded room's memory, so an instance without one and without sockets has none.
	*/
	#holdsNothing() {
		return this.#room === null && this.#sockets.size === 0;
	}
	/** Closes the sockets that went silent, and forgets them as closed. */
	async #closeSilent() {
		const silentSince = Date.now() - SILENT_SOCKET_MS;
		const silent = [...this.#sockets].filter(([, socket]) => socket.seenAt < silentSince);
		for (const [ws, socket] of silent) {
			closeSocket(ws, socket, GOING_AWAY, "The connection went silent");
			await this.#forget(ws);
		}
	}
	/** Loads the room first, so it handles the close of a socket it resumes. */
	async #forget(ws) {
		if (!this.#sockets.has(ws)) return;
		const room = this.#room ?? await this.#loadRoom();
		const socket = this.#sockets.get(ws);
		if (!socket) return;
		this.#sockets.delete(ws);
		room.disconnect(socket.connection);
	}
	/**
	* The room engine, imported and built on first use, which resumes the sockets that outlived
	* this instance. Nothing else runs while it loads.
	*/
	#loadRoom() {
		this.#loading ??= this.ctx.blockConcurrencyWhile(async () => {
			const name = this.ctx.id.name ?? "";
			if (!parseRoomId(name)) throw new Error(`[co-editing] ${name} isn't a room ID`);
			throw new Error("[co-editing] Co-editing is off");
		});
		return this.#loading;
	}
};
/** A message's size as sent, which is UTF-8 for text. */
function messageBytes(message) {
	return typeof message === "string" ? new TextEncoder().encode(message).byteLength : message.byteLength;
}
function closeSocket(ws, socket, code, reason) {
	socket.closed = true;
	try {
		ws.serializeAttachment(null);
		ws.close(code, reason);
	} catch {}
}
// \0virtual:astro-cloudflare:config
var sessionKVBindingName = "SESSION";
// \0virtual:astro:fetchable
var _virtual_astro_fetchable_default = new DefaultFetchHandler();
// node_modules/astro/dist/core/app/entrypoints/virtual/prod.js
var createApp$1 = ({ streaming } = {}) => {
	const app = new App(manifest, streaming);
	app.setFetchHandler(_virtual_astro_fetchable_default);
	return app;
};
// node_modules/astro/dist/core/app/entrypoints/virtual/index.js
var createApp = createApp$1;
// node_modules/@astrojs/internal-helpers/dist/request.js
/**
* Utilities for extracting information from `Request`
*/
function getFirstForwardedValue(multiValueHeader) {
	return multiValueHeader?.toString()?.split(",").map((e) => e.trim())?.[0];
}
var IP_RE = /^[0-9a-fA-F.:]{1,45}$/;
/**
* Checks whether a string looks like an IP address (contains only characters
* that can appear in IPv4/IPv6 addresses and is within a reasonable length).
*
* This is a permissive allowlist — it won't catch every malformed IP, but it
* reliably rejects injection payloads. Does NOT use Node.js APIs so it works
* in all runtimes (Workers, Deno, etc.).
*/
function isValidIpAddress(value) {
	return IP_RE.test(value);
}
/**
* Extracts the first value from a potentially multi-value header and validates
* that it is a syntactically valid IP address.
*
* Useful for adapters that read client IP from a platform-specific header
*/
function getValidatedIpFromHeader(headerValue) {
	const raw = getFirstForwardedValue(headerValue);
	if (raw && isValidIpAddress(raw)) return raw;
}
// node_modules/@astrojs/cloudflare/dist/utils/cf-helpers.js
/**
* Pure Cloudflare helpers with no virtual module dependencies.
* Shared by `handler.ts`, `@astrojs/cloudflare/fetch`, and `@astrojs/cloudflare/hono`.
* Testable without a Vite build context.
*/
/**
* Returns a `Response` from the ASSETS binding if the request pathname
* is a known static asset. Returns `undefined` otherwise.
*/
function matchStaticAsset(manifest, requestUrl, env) {
	const { pathname } = new URL(requestUrl);
	if (manifest.assets.has(pathname)) return env.ASSETS.fetch(requestUrl.replace(/\.html$/, ""));
}
/**
* Tries the ASSETS binding as a fallback for an unmatched route.
* Returns the asset `Response` if found (non-404), `undefined` otherwise.
*/
async function fallbackToAssets(requestUrl, env) {
	const asset = await env.ASSETS.fetch(requestUrl.replace(/index.html$/, "").replace(/\.html$/, ""));
	if (asset.status !== 404) return asset;
}
/**
* Creates a fetch function for prerendered error pages via the ASSETS binding.
*/
function createErrorPageFetch(env) {
	return async (url) => {
		return env.ASSETS.fetch(url.replace(/\.html$/, ""));
	};
}
/**
* Creates the Cloudflare-specific locals object with `cfContext`
* and deprecated `runtime` property getters.
*/
function createLocals(ctx) {
	const locals = { cfContext: ctx };
	Object.defineProperty(locals, "runtime", {
		enumerable: false,
		value: {
			get env() {
				throw new Error(`Astro.locals.runtime.env has been removed in Astro v6. Use 'import { env } from "cloudflare:workers"' instead.`);
			},
			get cf() {
				throw new Error(`Astro.locals.runtime.cf has been removed in Astro v6. Use 'Astro.request.cf' instead.`);
			},
			get caches() {
				throw new Error(`Astro.locals.runtime.caches has been removed in Astro v6. Use the global 'caches' object instead.`);
			},
			get ctx() {
				throw new Error(`Astro.locals.runtime.ctx has been removed in Astro v6. Use 'Astro.locals.cfContext' instead.`);
			}
		}
	});
	return locals;
}
/**
* Extracts the client IP address from the `cf-connecting-ip` header.
*/
function getClientAddress(request) {
	return getValidatedIpFromHeader(request.headers.get("cf-connecting-ip"));
}
// node_modules/@astrojs/cloudflare/dist/utils/cf.js
/**
* Shared Cloudflare helpers used by `handler.ts` (the `handle()` entrypoint),
* `@astrojs/cloudflare/fetch`, and `@astrojs/cloudflare/hono`.
*
* Re-exports all pure helpers from `cf-helpers.ts` and adds
* `injectSessionBinding` which depends on the virtual module.
*/
/**
* Injects the SESSION KV binding into the app manifest's session config.
* Idempotent — safe to call on every request.
*/
function injectSessionBinding(manifest, env) {
	if (env["SESSION"]) {
		const sessionConfigOptions = manifest.sessionConfig?.options ?? {};
		Object.assign(sessionConfigOptions, { binding: env[sessionKVBindingName] });
	}
}
// node_modules/@astrojs/cloudflare/dist/utils/response.js
function applyCloudflareResponseHeaders(response, setCookieHeaders, cacheProviderEnabled) {
	const cookies = [...setCookieHeaders];
	const needsNoStoreDefault = cacheProviderEnabled && !response.headers.has("Cloudflare-CDN-Cache-Control");
	if (cookies.length > 0 || needsNoStoreDefault) {
		const applyHeaders = (target) => {
			for (const cookie of cookies) target.headers.append("Set-Cookie", cookie);
			if (needsNoStoreDefault) target.headers.set("Cloudflare-CDN-Cache-Control", "no-store");
		};
		try {
			applyHeaders(response);
		} catch {
			response = new Response(response.body, response);
			applyHeaders(response);
		}
	}
	return response;
}
var app = createApp();
async function handle(request, env, context) {
	injectSessionBinding(app.manifest, env);
	const staticAsset = matchStaticAsset(app.manifest, request.url, env);
	if (staticAsset) return staticAsset;
	let routeData = void 0;
	if (app.isDev()) {
		const result = await app.devMatch(app.getPathnameFromRequest(request));
		if (result) routeData = result.routeData;
	} else routeData = app.match(request);
	if (!routeData) {
		const asset = await fallbackToAssets(request.url, env);
		if (asset) return asset;
	}
	const locals = createLocals(context);
	const waitUntil = context.waitUntil.bind(context);
	const response = await app.render(request, {
		routeData,
		locals,
		waitUntil,
		prerenderedErrorPageFetch: createErrorPageFetch(env),
		clientAddress: getClientAddress(request)
	});
	return applyCloudflareResponseHeaders(response, app.setCookieHeaders ? [...app.setCookieHeaders(response)] : [], false);
}
// node_modules/@astrojs/cloudflare/dist/entrypoints/server.js
var server_default = { fetch: handle };
// node_modules/@emdash-cms/cloudflare/dist/worker.mjs
/**
* Forwards a room's WebSocket upgrade to its Durable Object, or returns null for any other
* request. A Worker with its own `fetch` calls this first.
*/
function handleRoomUpgrade(request, env) {
	if (request.method !== "GET" || request.headers.get("Upgrade")?.toLowerCase() !== "websocket") return null;
	const url = new URL(request.url);
	const token = url.searchParams.get("token");
	if (token === null) return null;
	const roomId = roomIdFromPath(url.pathname);
	const rooms = roomsBinding(env);
	if (!roomId || !parseRoomId(roomId) || !rooms) return null;
	if (!isRoomToken(token)) return Promise.resolve(refuseSocket());
	return rooms.getByName(roomId).fetch(request);
}
/** Closes the socket with `busy`, as a room does for a token it doesn't hold. */
function refuseSocket() {
	const { 0: client, 1: server } = new WebSocketPair();
	server.accept();
	server.close(CLOSE_CODES.busy, "No valid token");
	return new Response(null, {
		status: 101,
		webSocket: client
	});
}
/**
* Cloudflare Worker entry for EmDash sites.
*
* Wraps the Astro Cloudflare server handler with a `scheduled()` handler for
* general maintenance, and forwards co-editing room upgrades to their Durable
* Object. Re-exports the `PluginBridge` Durable Object so the sandbox binding
* resolves against the entry module, and the co-editing room classes so the
* `EMDASH_ROOMS` binding and the rooms' site loopback do too.
*
* The `@astrojs/cloudflare/entrypoints/server` import is resolved by the
* consuming app's Astro build (it pulls the build-time `virtual:astro:app`
* module), so this package keeps the adapter external.
*/
var APP_KEY = Symbol.for("@emdash-cms/cloudflare:astro-app");
var CACHE_PROVIDER_KEY = Symbol.for("@emdash-cms/cloudflare:cache-provider");
var runtimeGlobals = globalThis;
function getApp() {
	const existing = runtimeGlobals[APP_KEY];
	if (existing) return existing;
	const app = createApp();
	runtimeGlobals[APP_KEY] = app;
	return app;
}
async function loadCacheProvider() {
	const app = getApp();
	return (await app.manifest.cacheProvider?.())?.default?.(app.manifest.cacheConfig?.options) ?? null;
}
function getCacheProvider() {
	const existing = runtimeGlobals[CACHE_PROVIDER_KEY];
	if (existing) return existing;
	const provider = loadCacheProvider().catch((error) => {
		if (runtimeGlobals[CACHE_PROVIDER_KEY] === provider) delete runtimeGlobals[CACHE_PROVIDER_KEY];
		throw error;
	});
	runtimeGlobals[CACHE_PROVIDER_KEY] = provider;
	return provider;
}
async function invalidateContentTags(tags) {
	if (tags.length === 0) return;
	const provider = await getCacheProvider();
	if (!provider) return;
	await provider.invalidate({ tags });
}
async function invalidateDefaultEntrypointTags(tags) {
	if (tags.length === 0) return;
	const entrypoint = exports?.default;
	if (!entrypoint) throw new Error("Default-entrypoint cache invalidation requires Cloudflare loopback exports");
	await entrypoint.emdashInvalidateCache(tags);
}
/**
* How long each Cron Trigger run waits for upcoming scheduled content, so it
* goes live at its scheduled time rather than whenever the next trigger
* starts. Just over the one-minute trigger interval, so runs overlap as little
* as possible.
*/
var PUBLISH_UPCOMING_WITHIN_MS = 7e4;
function createScheduledHandler(options) {
	const generalCron = options?.generalCron?.trim();
	if (options?.generalCron !== void 0 && !generalCron) throw new Error("Configured scheduled-handler expressions must be non-empty");
	const invalidate = options?.invalidateViaDefaultEntrypoint ? invalidateDefaultEntrypointTags : invalidateContentTags;
	return (controller, _env, ctx) => {
		if (generalCron !== void 0 && controller.cron !== generalCron) {
			console.warn(`[scheduled] Ignoring unexpected Cron expression: ${controller.cron}`);
			return;
		}
		ctx.waitUntil((async () => {
			try {
				const { runScheduledTasks } = await import("./chunks/middleware_D1IC0qkG.mjs");
				const { published } = await runScheduledTasks({
					onPublished: (refs) => invalidate([...new Set(refs.flatMap((ref) => [ref.collection, ref.id]))]),
					invalidateContentCache: invalidate,
					publishUpcomingWithinMs: PUBLISH_UPCOMING_WITHIN_MS
				});
				if (published.length > 0) console.log(`[scheduled] Published ${published.length} scheduled item(s)`);
			} catch (error) {
				console.error("[scheduled] runScheduledTasks failed:", error);
			}
		})());
	};
}
var handler = server_default;
function workerFetch(request, env, ctx) {
	const upgrade = handleRoomUpgrade(request, env);
	if (upgrade) return upgrade;
	if (!handler.fetch) throw new Error("The Astro handler has no fetch");
	return handler.fetch(request, env, ctx);
}
createScheduledHandler();
var rpcScheduledHandler = createScheduledHandler({ invalidateViaDefaultEntrypoint: true });
({ ...handler });
/**
* Export as the site's default entrypoint to invalidate Workers Cache from Cron Triggers.
* Extend this class when the site needs custom fetch or scheduled handling.
*/
var EmDashWorker = class extends WorkerEntrypoint {
	fetch(request) {
		return workerFetch(request, this.env, this.ctx);
	}
	scheduled(controller) {
		return rpcScheduledHandler(controller, this.env, this.ctx);
	}
	async emdashInvalidateCache(tags) {
		await invalidateContentTags(tags);
	}
};
// \0virtual:cloudflare/worker-entry
var worker_entry_default = EmDashWorker ?? {};
export { EmDashRoom, PluginBridge, worker_entry_default as default };
