globalThis.process ??= {};
globalThis.process.env ??= {};
// node_modules/emdash/dist/types-CdwhxinM.mjs
var SANDBOX_ROUTE_ERROR_DEFINITIONS = {
	MEDIA_USAGE_ACTIVATION_IN_PROGRESS: {
		message: "Media usage activation is in progress",
		status: 503
	},
	MEDIA_USAGE_ACTIVATION_CHECK_FAILED: {
		message: "Unable to verify media usage activation state",
		status: 503
	},
	TRANSFER_IMPORT_IN_PROGRESS: {
		message: "A site import is in progress or incomplete; writes are disabled",
		status: 503
	},
	TRANSFER_FENCE_CHECK_FAILED: {
		message: "Unable to verify whether site writes are allowed",
		status: 503
	}
};
function isRecord(value) {
	return typeof value === "object" && value !== null;
}
function isSandboxRouteErrorCode(value) {
	return typeof value === "string" && value in SANDBOX_ROUTE_ERROR_DEFINITIONS;
}
function getSandboxRouteErrorDetails(error) {
	if (!isRecord(error)) return null;
	const propertyCode = isSandboxRouteErrorCode(error.code) ? error.code : null;
	const nameCode = error instanceof Error && isSandboxRouteErrorCode(error.name) ? error.name : null;
	if (propertyCode && nameCode && propertyCode !== nameCode) return null;
	const code = propertyCode ?? nameCode;
	if (!code || error.status !== void 0 && error.status !== 503) return null;
	return {
		code,
		...SANDBOX_ROUTE_ERROR_DEFINITIONS[code]
	};
}
function createSandboxRouteError(code) {
	const details = {
		code,
		...SANDBOX_ROUTE_ERROR_DEFINITIONS[code]
	};
	return Object.assign(new Error(details.message), details, { name: code });
}
function withUnavailableReason(message, runner) {
	const reason = runner?.unavailableReason?.();
	return reason ? `${message}: ${reason}` : message;
}
/**
* Error thrown when the sandbox runtime is unavailable.
* This happens when the sidecar process has crashed or hasn't started.
*/
var SandboxUnavailableError = class extends Error {
	constructor(pluginId, reason) {
		super(`Plugin sandbox unavailable for ${pluginId}: ${reason}`);
		this.name = "SandboxUnavailableError";
	}
};
export { withUnavailableReason as i, createSandboxRouteError as n, getSandboxRouteErrorDetails as r, SandboxUnavailableError as t };
