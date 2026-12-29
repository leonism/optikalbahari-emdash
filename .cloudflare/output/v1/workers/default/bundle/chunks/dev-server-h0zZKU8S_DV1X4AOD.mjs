globalThis.process ??= {};
globalThis.process.env ??= {};
// node_modules/emdash/dist/dev-server-h0zZKU8S.mjs
var DEV_SERVER_KEY = Symbol.for("emdash:dev-server");
/**
* Record whether this process serves `astro dev`. The runtime sets it where
* `import.meta.env.DEV` and the `devServer` build flag are both known.
*/
function setDevServer(value) {
	globalThis[DEV_SERVER_KEY] = value;
}
/**
* Whether this process serves `astro dev`. Readable from every copy of this
* module, including one Node loads without Vite, where `import.meta.env` is
* undefined.
*/
function isDevServer() {
	return globalThis[DEV_SERVER_KEY] === true;
}
export { setDevServer as n, isDevServer as t };
