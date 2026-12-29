globalThis.process ??= {};
globalThis.process.env ??= {};
import { waitUntil } from "cloudflare:workers";
// \0virtual:emdash/wait-until
var longLivedProcess = false;
export { longLivedProcess, waitUntil };
