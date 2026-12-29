globalThis.process ??= {};
globalThis.process.env ??= {};
// node_modules/emdash/dist/types-BSTW1Un3.mjs
/**
* Storage error with additional context
*/
var EmDashStorageError = class extends Error {
	constructor(message, code, cause) {
		super(message);
		this.code = code;
		this.cause = cause;
		this.name = "EmDashStorageError";
	}
};
export { EmDashStorageError as t };
