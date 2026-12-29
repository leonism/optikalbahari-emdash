globalThis.process ??= {};
globalThis.process.env ??= {};
import { f as array, yt as formatError } from "./schemas_BUx4pITq.mjs";
import { t as PluginContextFactory, v as isPluginRouteError } from "./context-CCdOquOm_C5adncam.mjs";
import { t as SiteWriteBlockedError } from "./fence-CJJNUEum_ln52j0Fw.mjs";
import { t as BodyTooLargeError } from "./read-limited-DIfy387U_CBSlXT1c.mjs";
import { c as readRequestText } from "./request-body_CqAyRk9V.mjs";
import { t as extractRequestMeta } from "./request-meta-BUCLwzrB_DejZgheM.mjs";
import { n as parseDeclaredPluginRouteInput, t as PluginRouteRequestError } from "./route-wire-B9-7yLad_B1nbFUwo.mjs";
import { v as routeNameSchema } from "./dist_B5FOJ6ui.mjs";
// node_modules/emdash/dist/routes-B8AtRBFF.mjs
/**
* Body-reading methods on `ctx.request`. EmDash parses each route once before the handler runs and
* exposes the result as `ctx.input`. For webhooks, declare `request.body` (`text`, `bytes`, …) and
* verify HMAC on `ctx.input` — undeclared JSON routes consume the stream and cannot re-read raw bytes
* via `ctx.request`. The guard blocks spent-stream reads with a message pointing at `ctx.input`.
*/
var CONSUMED_BODY_METHODS = /* @__PURE__ */ new Set([
	"json",
	"text",
	"arrayBuffer",
	"blob",
	"formData",
	"bytes"
]);
/**
* Wrap the request handed to a plugin route handler so an accidental
* `ctx.request.json()` (or `.text()`, `.formData()`, …) fails with a message
* pointing at `ctx.input` rather than the runtime's cryptic "body already read"
* error. Every non-body member passes through unchanged; function members are
* bound to the underlying request so methods like `clone()` don't throw an
* "Illegal invocation" when called on the proxy.
*/
function guardConsumedRequestBody(request) {
	return new Proxy(request, { get(target, prop) {
		if (typeof prop === "string" && CONSUMED_BODY_METHODS.has(prop)) return () => {
			throw new Error(`[emdash] ctx.request.${prop}() is not available inside a plugin route handler: EmDash has already parsed the request body and exposes it as ctx.input. Read ctx.input instead of ctx.request.${prop}().`);
		};
		const value = Reflect.get(target, prop, target);
		return typeof value === "function" ? value.bind(target) : value;
	} });
}
var pluginPublicRouteAcknowledgementSchema = array(routeNameSchema);
/**
* Build RouteMeta from a route's `public`/`cacheControl` flags. Single source
* of truth for the "cacheControl is only ever exposed on public routes"
* invariant — used for trusted routes and manifest-declared sandboxed routes.
*/
function buildRouteMeta(route) {
	const meta = { public: route.public === true };
	if (route.permission !== void 0) meta.permission = route.permission;
	if (route.methods !== void 0) meta.methods = [...route.methods];
	if (route.request !== void 0) meta.request = {
		...route.request,
		...route.request.headers ? { headers: [...route.request.headers] } : {}
	};
	if (route.response !== void 0) meta.response = route.response;
	if (meta.public && typeof route.cacheControl === "string" && route.cacheControl.length > 0) meta.cacheControl = route.cacheControl;
	return meta;
}
/**
* HTTP methods that carry a request body. Everything else (GET, HEAD, DELETE)
* takes its route input from the URL query string.
*/
var BODY_METHODS = /* @__PURE__ */ new Set([
	"POST",
	"PUT",
	"PATCH"
]);
/**
* Body budget for a plugin route that does not declare `request.body`. Such
* routes take any JSON their input schema accepts, including base64 file
* payloads (the forms plugin sends each file of up to 10 MiB this way), so the
* budget sits well above the declared-route cap.
*/
var UNDECLARED_PLUGIN_ROUTE_BODY_BYTES = 0x6400000;
/**
* Parse a plugin route's input from the request, by method.
*
* Body methods (POST/PUT/PATCH) parse the JSON body, within
* `UNDECLARED_PLUGIN_ROUTE_BODY_BYTES`. Bodyless methods (GET/HEAD/DELETE)
* have no body, so parse the query string into an object instead. Repeated
* keys (`?tag=a&tag=b`) become an array so array schemas work; a single key
* stays a scalar.
*/
async function parseRouteInput(request, declaration) {
	if (declaration) return parseDeclaredPluginRouteInput(request, declaration);
	if (BODY_METHODS.has(request.method.toUpperCase())) {
		let text;
		try {
			text = await readRequestText(request, UNDECLARED_PLUGIN_ROUTE_BODY_BYTES);
		} catch (error) {
			if (error instanceof BodyTooLargeError) throw new PluginRouteRequestError(`Plugin route request body exceeds ${UNDECLARED_PLUGIN_ROUTE_BODY_BYTES} bytes`, 413);
			return;
		}
		try {
			return JSON.parse(text);
		} catch {
			return;
		}
	}
	const params = new URL(request.url).searchParams;
	const input = {};
	for (const key of new Set(params.keys())) {
		const values = params.getAll(key);
		input[key] = values.length > 1 ? values : values[0];
	}
	return input;
}
/**
* Convert the host's authenticated user into the read-only `UserInfo` shape
* exposed to plugins as `ctx.user`. Strips sensitive/irrelevant fields and
* keeps the value structured-clone-safe for sandboxed plugins.
*/
function toRouteCallerInfo(user) {
	return {
		id: user.id,
		email: user.email,
		name: user.name,
		role: user.role,
		createdAt: typeof user.createdAt === "string" ? user.createdAt : user.createdAt.toISOString()
	};
}
/**
* Route handler for a plugin
*/
var PluginRouteHandler = class {
	contextFactory;
	plugin;
	trustedProxyHeaders;
	constructor(plugin, factoryOptions) {
		this.plugin = plugin;
		this.contextFactory = new PluginContextFactory(factoryOptions);
		this.trustedProxyHeaders = factoryOptions.trustedProxyHeaders ?? [];
	}
	/**
	* Invoke a route by name
	*/
	async invoke(routeName, options) {
		const route = this.plugin.routes[routeName];
		if (!route) return {
			success: false,
			error: {
				code: "ROUTE_NOT_FOUND",
				message: `Route "${routeName}" not found in plugin "${this.plugin.id}"`
			},
			status: 404
		};
		let validatedInput;
		if (route.input) {
			const parseResult = route.input.safeParse(options.body);
			if (!parseResult.success) return {
				success: false,
				error: {
					code: "VALIDATION_ERROR",
					message: "Invalid request body",
					details: formatError(parseResult.error)
				},
				status: 400
			};
			validatedInput = parseResult.data;
		} else validatedInput = options.body;
		const routeContext = {
			...this.contextFactory.createContext(this.plugin),
			input: validatedInput,
			request: guardConsumedRequestBody(options.request),
			requestMeta: extractRequestMeta(options.request, this.trustedProxyHeaders),
			user: options.user,
			ui: options.ui
		};
		try {
			return {
				success: true,
				data: await route.handler(routeContext),
				status: 200
			};
		} catch (error) {
			if (error instanceof SiteWriteBlockedError) return {
				success: false,
				error: {
					code: error.code,
					message: error.message
				},
				status: error.status
			};
			if (isPluginRouteError(error)) return {
				success: false,
				error: {
					code: error.code,
					message: error.message,
					details: error.details
				},
				status: error.status
			};
			console.error(`[plugin:${this.plugin.id}] Route handler failed:`, error);
			return {
				success: false,
				error: {
					code: "INTERNAL_ERROR",
					message: "An internal error occurred"
				},
				status: 500
			};
		}
	}
	/**
	* Get all route names
	*/
	getRouteNames() {
		return Object.keys(this.plugin.routes);
	}
	/**
	* Check if a route exists
	*/
	hasRoute(name) {
		return name in this.plugin.routes;
	}
	/**
	* Get route metadata without invoking the handler.
	* Returns null if the route doesn't exist.
	*/
	getRouteMeta(name) {
		const route = this.plugin.routes[name];
		if (!route) return null;
		return buildRouteMeta(route);
	}
};
/**
* Registry for all plugin route handlers
*/
var PluginRouteRegistry = class {
	handlers = /* @__PURE__ */ new Map();
	constructor(factoryOptions) {
		this.factoryOptions = factoryOptions;
	}
	/**
	* Register a plugin's routes
	*/
	register(plugin) {
		const handler = new PluginRouteHandler(plugin, this.factoryOptions);
		this.handlers.set(plugin.id, handler);
	}
	/**
	* Unregister a plugin's routes
	*/
	unregister(pluginId) {
		this.handlers.delete(pluginId);
	}
	/**
	* Invoke a plugin route
	*/
	async invoke(pluginId, routeName, options) {
		const handler = this.handlers.get(pluginId);
		if (!handler) return {
			success: false,
			error: {
				code: "PLUGIN_NOT_FOUND",
				message: `Plugin "${pluginId}" not found`
			},
			status: 404
		};
		return handler.invoke(routeName, options);
	}
	/**
	* Get all registered plugin IDs
	*/
	getPluginIds() {
		return [...this.handlers.keys()];
	}
	/**
	* Get routes for a plugin
	*/
	getRoutes(pluginId) {
		return this.handlers.get(pluginId)?.getRouteNames() ?? [];
	}
	/**
	* Get route metadata for a specific plugin route.
	* Returns null if the plugin or route doesn't exist.
	*/
	getRouteMeta(pluginId, routeName) {
		const handler = this.handlers.get(pluginId);
		if (!handler) return null;
		return handler.getRouteMeta(routeName);
	}
};
export { toRouteCallerInfo as a, pluginPublicRouteAcknowledgementSchema as i, buildRouteMeta as n, parseRouteInput as r, PluginRouteRegistry as t };
