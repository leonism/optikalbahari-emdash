globalThis.process ??= {};
globalThis.process.env ??= {};
import { t as OptionsRepository } from "./options-DhrI7eMv_DJ2cfD5g.mjs";
// node_modules/emdash/dist/ownership-COPyVysP.mjs
var AUTO_SEED_COMPLETE_OPTION = "emdash:seed_complete";
async function claimExplicitSeedOwnership(db, seed) {
	if (!seed.collections?.length) return;
	await new OptionsRepository(db).set(AUTO_SEED_COMPLETE_OPTION, true);
}
export { claimExplicitSeedOwnership as n, AUTO_SEED_COMPLETE_OPTION as t };
