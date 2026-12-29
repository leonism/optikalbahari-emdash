globalThis.process ??= {};
globalThis.process.env ??= {};
import { F as _coercedBoolean, I as _coercedNumber, n as ZodBoolean, s as ZodNumber } from "./schemas_BUx4pITq.mjs";
// node_modules/emdash/node_modules/zod/v4/classic/coerce.js
function number(params) {
	return _coercedNumber(ZodNumber, params);
}
function boolean(params) {
	return _coercedBoolean(ZodBoolean, params);
}
export { number as n, boolean as t };
