globalThis.process ??= {};
globalThis.process.env ??= {};
import { n as getRequestContext } from "./request-context_C2ticOgw.mjs";
// node_modules/emdash/dist/deferred-tasks-CaxPo6Oo.mjs
var DEFERRED_TASKS_KEY = Symbol.for("emdash:deferred-tasks");
var deferredTasks = globalThis[DEFERRED_TASKS_KEY] ?? (() => {
	const tasks = /* @__PURE__ */ new Set();
	globalThis[DEFERRED_TASKS_KEY] = tasks;
	return tasks;
})();
function trackDeferredTask(promise) {
	let tracked;
	tracked = promise.finally(() => deferredTasks.delete(tracked));
	deferredTasks.add(tracked);
	return tracked;
}
function createDeferredTaskTracker(onSettled) {
	let pending = 0;
	let responseSettled = false;
	let completed = false;
	let resolveSettled;
	const settled = new Promise((resolve) => {
		resolveSettled = resolve;
	});
	const completeIfSettled = () => {
		if (completed || !responseSettled || pending > 0) return;
		completed = true;
		try {
			onSettled();
		} finally {
			resolveSettled();
		}
	};
	return {
		settled,
		track(promise) {
			pending++;
			return promise.finally(() => {
				pending--;
				completeIfSettled();
			});
		},
		settle() {
			responseSettled = true;
			completeIfSettled();
		}
	};
}
// node_modules/emdash/dist/after-C3fg9Hyh.mjs
/**
* Defer work past the HTTP response.
*
* Use for bookkeeping that doesn't need to complete before the client
* gets bytes — writes that record state, maintenance queries, cache
* refreshes. `after()` hands the promise to a host lifetime extender. A
* per-request `waitUntil` on `locals` (Netlify's `locals.netlify.context`, or
* `locals.waitUntil` set by the site) takes precedence over Vercel's request
* context, then `virtual:emdash/wait-until` (Cloudflare), with a workerd
* runtime probe when the adapter did not provide a binding.
*
* With none of these the task runs without one, which is only safe when the
* process outlives the response (`@astrojs/node`). Import failures are
* caught so tools that load core in plain Node (`astro check`, Vitest, etc.)
* work without either host module.
*/
var hostReady = (async () => {
	let longLivedProcess = false;
	try {
		const mod = await import("./wait-until_DfkzWz5k.mjs");
		if (mod.waitUntil) return {
			waitUntil: mod.waitUntil,
			longLivedProcess: false
		};
		longLivedProcess = mod.longLivedProcess === true;
	} catch {}
	try {
		return {
			waitUntil: (await import("cloudflare:workers")).waitUntil ?? null,
			longLivedProcess
		};
	} catch {
		return {
			waitUntil: null,
			longLivedProcess
		};
	}
})();
hostReady.catch(() => {});
var VERCEL_REQUEST_CONTEXT = Symbol.for("@vercel/request-context");
function requestWaitUntil() {
	const fromRequest = getRequestContext()?.hostWaitUntil?.();
	if (fromRequest) return fromRequest;
	const context = globalThis[VERCEL_REQUEST_CONTEXT]?.get?.();
	const waitUntil = context?.waitUntil;
	return typeof waitUntil === "function" ? waitUntil.bind(context) : void 0;
}
/**
* Whether work passed to `after()` will finish after the response: the host
* provides a lifetime extender, or the process is long-lived.
*/
async function canRunAfterResponse() {
	if (requestWaitUntil()) return true;
	const host = await hostReady;
	return host.waitUntil !== null || host.longLivedProcess;
}
/**
* Schedule `fn` to run without blocking the response.
*
* Errors are caught and logged — a deferred task should never surface
* as an unhandled rejection because the response is long gone. Callers
* that care about errors should handle them inside `fn`.
*/
function after(fn) {
	const task = Promise.resolve().then(fn).catch((error) => {
		console.error("[emdash] deferred task failed:", error);
	});
	const promise = trackDeferredTask(getRequestContext()?.deferredTasks?.track(task) ?? task);
	const fromRequest = requestWaitUntil();
	if (fromRequest) {
		fromRequest(promise);
		return;
	}
	hostReady.then(({ waitUntil }) => {
		if (waitUntil) waitUntil(promise);
		return null;
	});
}
export { canRunAfterResponse as n, createDeferredTaskTracker as r, after as t };
