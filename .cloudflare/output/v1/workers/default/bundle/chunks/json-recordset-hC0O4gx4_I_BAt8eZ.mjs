globalThis.process ??= {};
globalThis.process.env ??= {};
import { u as isPostgres } from "./dialect-helpers-4AEEkN4w_DETIsme7.mjs";
import { t as sql } from "./dist_B-Est-AP.mjs";
// node_modules/emdash/dist/json-recordset-hC0O4gx4.mjs
function jsonTextValues(db, values) {
	const payload = JSON.stringify([...new Set(values)]);
	return isPostgres(db) ? sql`SELECT value::text AS value FROM jsonb_array_elements_text(${payload}::jsonb) AS value` : sql`SELECT value AS value FROM json_each(${payload})`;
}
export { jsonTextValues as t };
