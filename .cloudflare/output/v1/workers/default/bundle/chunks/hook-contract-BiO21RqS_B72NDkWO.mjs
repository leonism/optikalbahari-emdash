globalThis.process ??= {};
globalThis.process.env ??= {};
import { M as unknown } from "./schemas_BUx4pITq.mjs";
import { t as normalizePluginCapabilities } from "./types-ClZ64PiM_CMZqfyXY.mjs";
// node_modules/emdash/dist/hook-contract-BiO21RqS.mjs
/**
* Declared hook contracts.
*
* Each hook has one declaration stating the capability needed to register it,
* the payload fields it delivers with the capability each needs, and the value
* a handler may return. The hook pipeline builds payloads and reads results
* from these declarations for native and sandboxed plugins alike.
*/
function definePluginHook(declaration) {
	return declaration;
}
function field(schema, options = {}) {
	return {
		schema,
		...options
	};
}
/**
* A result of one contribution, several, or `null`, for spreading into a
* declaration. Each contribution is parsed on its own: one that does not match
* is dropped and the rest are kept.
*/
function contributionList(item) {
	return {
		result: unknown().transform((value) => keptContributions(item, value).kept),
		contributionItem: item
	};
}
function keptContributions(item, value) {
	if (value == null) return {
		kept: null,
		dropped: []
	};
	const entries = Array.isArray(value) ? value : [value];
	const kept = [];
	const dropped = [];
	for (const [index, entry] of entries.entries()) {
		const parsed = item.safeParse(entry);
		if (parsed.success) {
			collectDroppedPaths(entry, parsed.data, `[${index}]`, dropped);
			kept.push(parsed.data);
		} else dropped.push(`[${index}]`);
	}
	return {
		kept: kept.length > 0 ? kept : null,
		dropped
	};
}
function isPlainObject(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
function compileFields(fields, capabilities) {
	const copied = [];
	const computed = [];
	for (const [key, nested] of Object.entries(fields)) {
		if (nested.requires && !capabilities.has(nested.requires)) continue;
		if (nested.compute) computed.push([key, nested.compute]);
		else copied.push([key, compileValue(nested, capabilities)]);
	}
	return (value) => {
		if (!isPlainObject(value)) return value;
		const out = {};
		for (const [key, project] of copied) if (Object.hasOwn(value, key)) out[key] = project(value[key]);
		for (const [key, compute] of computed) out[key] = compute();
		return out;
	};
}
function compileValue(nested, capabilities) {
	const projectFields = nested.fields ? compileFields(nested.fields, capabilities) : void 0;
	const deliver = nested.deliver;
	if (!projectFields) return deliver ? (value) => deliver(value, capabilities) : (value) => value;
	if (!deliver) return projectFields;
	return (value) => deliver(projectFields(value), capabilities);
}
/**
* Build the payload projection for a plugin's capability set. Call once per
* plugin and hook; delivering a hook is then a copy of the selected fields.
*/
function compilePayloadProjection(declaration, capabilities) {
	const project = compileFields(declaration.payload, new Set(normalizePluginCapabilities(capabilities)));
	return (event) => project(event);
}
/** A handler returned a value its hook's result schema does not accept. */
var HookResultError = class extends Error {
	constructor(hookName, pluginId) {
		super(`Plugin "${pluginId}" returned an invalid ${hookName} result`);
	}
};
var WARNED_DROPPED_RESULT_PROPERTIES = Symbol.for("emdash:warned-dropped-hook-result-properties");
function warnedDroppedResultProperties() {
	const store = globalThis;
	return store[WARNED_DROPPED_RESULT_PROPERTIES] ??= /* @__PURE__ */ new Set();
}
function collectDroppedPaths(input, output, prefix, out) {
	if (Array.isArray(input) && Array.isArray(output) && input.length === output.length) {
		for (let i = 0; i < input.length; i++) collectDroppedPaths(input[i], output[i], `${prefix}[${i}]`, out);
		return;
	}
	if (!isPlainObject(input) || !isPlainObject(output)) return;
	for (const key of Object.keys(input)) {
		const path = prefix ? `${prefix}.${key}` : key;
		if (!Object.hasOwn(output, key)) out.push(path);
		else collectDroppedPaths(input[key], output[key], path, out);
	}
}
/**
* Log, once per plugin and hook and in development only, the properties of a
* returned value that the host did not apply.
*/
function warnDroppedResultProperties(hookName, pluginId, paths) {
	if (paths.length === 0 || !Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": void 0,
		"SSR": true
	}, { _: "/Volumes/DATA/emdash/optikalbahari/node_modules/.bin/astro" })?.DEV) return;
	warnOnce(`${pluginId}\u0000${hookName}`, `[hooks] Plugin "${pluginId}" returned properties from ${hookName} that are not applied: ${paths.join(", ")}`);
}
function warnIgnoredResult(hookName, pluginId) {
	if (!Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": void 0,
		"SSR": true
	}, { _: "/Volumes/DATA/emdash/optikalbahari/node_modules/.bin/astro" })?.DEV) return;
	warnOnce(`${pluginId}\u0000${hookName}\u0000invalid`, `[hooks] Plugin "${pluginId}" returned a value from ${hookName} that it does not accept; it is ignored`);
}
function warnOnce(key, message) {
	const warned = warnedDroppedResultProperties();
	if (warned.has(key)) return;
	warned.add(key);
	console.warn(message);
}
/**
* Parse a handler's return value with its hook's result schema. Undeclared
* properties are dropped. A value of the wrong type throws a
* {@link HookResultError}, which the hook's `errorPolicy` handles, unless the
* declaration ignores invalid results.
*/
function parseHookResult(declaration, pluginId, value) {
	if (!declaration.result) return void 0;
	if (declaration.contributionItem) {
		const { kept, dropped } = keptContributions(declaration.contributionItem, value);
		warnDroppedResultProperties(declaration.name, pluginId, dropped);
		return kept;
	}
	const parsed = declaration.result.safeParse(value);
	if (!parsed.success) {
		if (declaration.invalidResult !== "ignore") throw new HookResultError(declaration.name, pluginId);
		warnIgnoredResult(declaration.name, pluginId);
		return;
	}
	const dropped = [];
	collectDroppedPaths(value, parsed.data, "", dropped);
	warnDroppedResultProperties(declaration.name, pluginId, dropped);
	return parsed.data;
}
export { field as a, definePluginHook as i, compilePayloadProjection as n, parseHookResult as o, contributionList as r, warnDroppedResultProperties as s, HookResultError as t };
