globalThis.process ??= {};
globalThis.process.env ??= {};
import { c as executeAtomicBatchIfSupported, u as isPostgres, x as supportsAtomicBatch } from "./dialect-helpers-4AEEkN4w_DETIsme7.mjs";
import { i as localeOrder, r as localeMatches } from "./query-DROyz6hk_CR2pvXAq.mjs";
import { f as invalidateMenuObjectCache } from "./object-cache-6lzunRUF_CYaAznvE.mjs";
import { t as chunks } from "./chunks-BkJrKZ3w_DMutlfJ1.mjs";
import { t as withTransaction } from "./transaction-Bm2waBam_mAdFXkEJ.mjs";
import { s as ulid } from "./browser_B86sym2S.mjs";
// node_modules/emdash/dist/menu-orf1xwZM.mjs
/**
* Thrown by a repository write when the menu the caller resolved earlier has
* since been deleted. Handlers translate this to a
* `NOT_FOUND` API response. Necessary because D1 disables FK enforcement
* (so `ON DELETE CASCADE` won't fire), and an unchecked `setItems` would
* happily insert items whose `menu_id` no longer exists, leaving orphans.
*/
var MenuGoneError = class extends Error {
	constructor(menuId) {
		super(`Menu ${menuId} was deleted while being modified`);
		this.menuId = menuId;
		this.name = "MenuGoneError";
	}
};
var MenuItemParentError = class extends Error {
	constructor(message) {
		super(message);
		this.name = "MenuItemParentError";
	}
};
/**
* Run the statements as one atomic batch where the adapter supports it (D1),
* otherwise inside a transaction. D1 has no interactive transactions, so a
* `withTransaction` there would commit each statement on its own. `check`
* runs inside the transaction, or just before the batch on D1, where a read
* can't be part of it.
*/
async function executeMenuWrite(db, buildStatements, check) {
	if (supportsAtomicBatch(db)) {
		await check?.(db);
		const statements = buildStatements(db);
		if (statements.length > 0) await executeAtomicBatchIfSupported(db, statements);
		return;
	}
	await withTransaction(db, async (trx) => {
		await check?.(trx);
		for (const statement of buildStatements(trx)) await statement.execute();
	});
}
function insertItemRows(target, rows) {
	const first = rows[0];
	if (!first) return [];
	if (isPostgres(target)) return [target.insertInto("_emdash_menu_items").values(rows)];
	return chunks(rows, Math.max(1, Math.floor(50 / Object.keys(first).length))).map((chunk) => target.insertInto("_emdash_menu_items").values(chunk));
}
async function validateItemParents(db, menuId, changes, newItemId) {
	const rows = await db.selectFrom("_emdash_menu_items").select(["id", "parent_id"]).where("menu_id", "=", menuId).execute();
	const parents = new Map(rows.map((row) => [row.id, row.parent_id]));
	if (newItemId !== void 0) parents.set(newItemId, null);
	const originalParents = new Map(parents);
	const scopedChanges = changes.filter((change) => parents.has(change.id));
	for (const change of scopedChanges) parents.set(change.id, change.parentId);
	const validated = /* @__PURE__ */ new Set();
	const changedIds = new Set(scopedChanges.map((change) => change.id));
	for (const id of changedIds) {
		const parentId = parents.get(id) ?? null;
		if (id !== newItemId && parentId === originalParents.get(id)) continue;
		if (parentId !== null && !parents.has(parentId)) throw new MenuItemParentError("Parent item must exist in the same menu");
		const path = /* @__PURE__ */ new Set();
		let cursor = id;
		while (cursor !== null && !validated.has(cursor)) {
			if (path.has(cursor)) throw new MenuItemParentError("A menu item cannot be its own ancestor");
			if (!parents.has(cursor)) break;
			path.add(cursor);
			cursor = parents.get(cursor) ?? null;
		}
		for (const ancestorId of path) validated.add(ancestorId);
	}
}
function rowToMenu(row) {
	return {
		id: row.id,
		name: row.name,
		label: row.label,
		createdAt: row.created_at,
		updatedAt: row.updated_at,
		locale: row.locale,
		translationGroup: row.translation_group
	};
}
function rowToMenuItem(row) {
	return {
		id: row.id,
		menuId: row.menu_id,
		parentId: row.parent_id,
		sortOrder: row.sort_order,
		type: row.type,
		referenceCollection: row.reference_collection,
		referenceId: row.reference_id,
		customUrl: row.custom_url,
		label: row.label,
		titleAttr: row.title_attr,
		target: row.target,
		cssClasses: row.css_classes,
		createdAt: row.created_at,
		locale: row.locale,
		translationGroup: row.translation_group
	};
}
var MenuRepository = class {
	constructor(db) {
		this.db = db;
	}
	/**
	* List menus with their item counts. When `locale` is omitted, returns
	* every locale variant as its own row (consistent with the admin listing
	* model: each translation is its own menu for editing purposes).
	*/
	async findMany(options = {}) {
		let query = this.db.selectFrom("_emdash_menus as m").leftJoin("_emdash_menu_items as i", "i.menu_id", "m.id").select(({ fn }) => [
			"m.id",
			"m.name",
			"m.label",
			"m.created_at",
			"m.updated_at",
			"m.locale",
			"m.translation_group",
			fn.count("i.id").as("itemCount")
		]).groupBy([
			"m.id",
			"m.name",
			"m.label",
			"m.created_at",
			"m.updated_at",
			"m.locale",
			"m.translation_group"
		]).orderBy("m.name", "asc");
		if (options.locale !== void 0) query = query.where(localeMatches("m.locale", options.locale));
		return (await query.execute()).map((row) => ({
			itemCount: typeof row.itemCount === "string" ? Number(row.itemCount) : row.itemCount,
			...rowToMenu({
				id: row.id,
				name: row.name,
				label: row.label,
				created_at: row.created_at,
				updated_at: row.updated_at,
				locale: row.locale,
				translation_group: row.translation_group
			})
		}));
	}
	/**
	* Find every menu row matching `name` (one per locale on multi-locale
	* installs). Callers use this both to look up a single menu (when locale
	* is supplied) and to detect AMBIGUOUS_LOCALE situations (`length > 1`).
	*/
	async findByName(name, options = {}) {
		let query = this.db.selectFrom("_emdash_menus").selectAll().where("name", "=", name);
		if (options.locale !== void 0) query = query.where(localeMatches("locale", options.locale)).orderBy(localeOrder("locale", options.locale), "asc").orderBy("id", "asc");
		else query = query.orderBy("locale", "asc");
		return (await query.execute()).map(rowToMenu);
	}
	async findById(id) {
		const row = await this.db.selectFrom("_emdash_menus").selectAll().where("id", "=", id).executeTakeFirst();
		return row ? rowToMenu(row) : null;
	}
	/** Fetch a menu plus its items, ordered by `sort_order`. */
	async findWithItems(menuId) {
		const menu = await this.findById(menuId);
		if (!menu) return null;
		const items = await this.findItems(menuId);
		return {
			...menu,
			items
		};
	}
	async findItems(menuId) {
		return (await this.db.selectFrom("_emdash_menu_items").selectAll().where("menu_id", "=", menuId).orderBy("sort_order", "asc").execute()).map(rowToMenuItem);
	}
	/** Batch variant of {@link findItems}: the items of several menus, unordered. */
	async findItemsForMenus(menuIds) {
		const items = [];
		for (const batch of chunks(menuIds, 50)) {
			const rows = await this.db.selectFrom("_emdash_menu_items").selectAll().where("menu_id", "in", batch).execute();
			for (const row of rows) items.push(rowToMenuItem(row));
		}
		return items;
	}
	/**
	* Returns true when a menu already exists for the given `(name, locale)`.
	* Used by the handler to surface a CONFLICT before attempting the insert.
	*/
	async existsByNameAndLocale(name, locale) {
		return await this.db.selectFrom("_emdash_menus").select("id").where("name", "=", name).where(localeMatches("locale", locale)).executeTakeFirst() !== void 0;
	}
	/**
	* Create a menu. When `translationOf` is supplied the new menu joins the
	* source menu's translation_group and clones its items (each clone gets a
	* fresh ULID, but inherits the source item's `translation_group` so a
	* given nav entry resolves to "the same item" across menu translations).
	*
	* If the source menu is missing this throws — callers should validate
	* existence via `findById` first to return a clean NOT_FOUND.
	*/
	async create(input) {
		const id = ulid();
		let translationGroup = id;
		let sourceItems = [];
		if (input.translationOf) {
			const source = await this.findById(input.translationOf);
			if (!source) throw new Error("Source menu for translation not found");
			translationGroup = source.translationGroup ?? source.id;
			sourceItems = await this.db.selectFrom("_emdash_menu_items").selectAll().where("menu_id", "=", source.id).orderBy("sort_order", "asc").execute();
		}
		const idMap = /* @__PURE__ */ new Map();
		for (const item of sourceItems) idMap.set(item.id, ulid());
		const itemRows = sourceItems.map((item) => ({
			id: idMap.get(item.id),
			menu_id: id,
			parent_id: item.parent_id ? idMap.get(item.parent_id) ?? null : null,
			sort_order: item.sort_order,
			type: item.type,
			reference_collection: item.reference_collection,
			reference_id: item.reference_id,
			custom_url: item.custom_url,
			label: item.label,
			title_attr: item.title_attr,
			target: item.target,
			css_classes: item.css_classes,
			...input.locale !== void 0 ? { locale: input.locale } : {},
			translation_group: item.translation_group ?? item.id
		}));
		await executeMenuWrite(this.db, (target) => [target.insertInto("_emdash_menus").values({
			id,
			name: input.name,
			label: input.label,
			...input.locale !== void 0 ? { locale: input.locale } : {},
			translation_group: translationGroup
		}), ...insertItemRows(target, itemRows)]);
		invalidateMenuObjectCache();
		const created = await this.findById(id);
		if (!created) throw new Error("Failed to create menu");
		return created;
	}
	async update(id, input) {
		if (!await this.findById(id)) return null;
		const values = {};
		if (input.label !== void 0) values.label = input.label;
		if (Object.keys(values).length > 0) {
			await this.db.updateTable("_emdash_menus").set(values).where("id", "=", id).execute();
			invalidateMenuObjectCache();
		}
		return await this.findById(id);
	}
	/**
	* Delete a menu. Items are deleted explicitly to avoid relying on the
	* `ON DELETE CASCADE` FK declared in migration 005, which migration 036
	* removed: that FK is what made #1021 destructive on D1 (the cascade
	* fired when the i18n migration dropped `_emdash_menus`), so dropping
	* the FK was the fix. The explicit delete keeps the runtime working
	* the same way before and after the migration.
	*/
	async delete(id) {
		if (!await this.findById(id)) return false;
		await executeMenuWrite(this.db, (target) => [target.deleteFrom("_emdash_menu_items").where("menu_id", "=", id), target.deleteFrom("_emdash_menus").where("id", "=", id)]);
		invalidateMenuObjectCache();
		return true;
	}
	/**
	* List every translation of a menu (by id or translation_group).
	*
	* Returns `null` when neither the id nor the group resolves to a menu,
	* mapped to NOT_FOUND by the handler.
	*/
	async listTranslations(idOrGroup) {
		const anchor = await this.db.selectFrom("_emdash_menus").selectAll().where((eb) => eb.or([eb("id", "=", idOrGroup), eb("translation_group", "=", idOrGroup)])).executeTakeFirst();
		if (!anchor) return null;
		const group = anchor.translation_group ?? anchor.id;
		return {
			translationGroup: group,
			translations: (await this.db.selectFrom("_emdash_menus").selectAll().where("translation_group", "=", group).orderBy("locale", "asc").execute()).map((row) => ({
				id: row.id,
				name: row.name,
				locale: row.locale,
				label: row.label,
				updatedAt: row.updated_at
			}))
		};
	}
	/**
	* Insert a menu item. `locale` is propagated from the parent menu so
	* `_emdash_menu_items.locale` mirrors the menu's locale (queries can scope
	* by locale without a join).
	*
	* When `sortOrder` is omitted, the next position within the same parent
	* scope is used (max + 1). The fresh `translation_group` defaults to the
	* item's own id, matching the migration 036 backfill.
	*/
	async createItem(menuId, locale, input) {
		const id = ulid();
		if (input.parentId !== void 0) await validateItemParents(this.db, menuId, [{
			id,
			parentId: input.parentId
		}], id);
		let sortOrder = input.sortOrder ?? 0;
		if (input.sortOrder === void 0) {
			const query = this.db.selectFrom("_emdash_menu_items").select(({ fn }) => fn.max("sort_order").as("max")).where("menu_id", "=", menuId);
			sortOrder = ((await (input.parentId == null ? query.where("parent_id", "is", null) : query.where("parent_id", "=", input.parentId)).executeTakeFirst())?.max ?? -1) + 1;
		}
		await this.db.insertInto("_emdash_menu_items").values({
			id,
			menu_id: menuId,
			parent_id: input.parentId ?? null,
			sort_order: sortOrder,
			type: input.type,
			reference_collection: input.referenceCollection ?? null,
			reference_id: input.referenceId ?? null,
			custom_url: input.customUrl ?? null,
			label: input.label,
			title_attr: input.titleAttr ?? null,
			target: input.target ?? null,
			css_classes: input.cssClasses ?? null,
			locale,
			translation_group: id
		}).execute();
		invalidateMenuObjectCache();
		return rowToMenuItem(await this.db.selectFrom("_emdash_menu_items").selectAll().where("id", "=", id).executeTakeFirstOrThrow());
	}
	/**
	* Update a menu item. Caller must ensure the item belongs to the menu —
	* the `where("menu_id", "=", menuId)` guard prevents cross-menu writes.
	* Returns `null` if the item is not found within the menu.
	*/
	async updateItem(menuId, itemId, input) {
		if (!await this.db.selectFrom("_emdash_menu_items").select("id").where("id", "=", itemId).where("menu_id", "=", menuId).executeTakeFirst()) return null;
		if (input.parentId !== void 0) await validateItemParents(this.db, menuId, [{
			id: itemId,
			parentId: input.parentId
		}]);
		const values = {};
		if (input.label !== void 0) values.label = input.label;
		if (input.type !== void 0) {
			values.type = input.type;
			values.reference_collection = input.referenceCollection ?? null;
			values.reference_id = input.referenceId ?? null;
			values.custom_url = input.customUrl ?? null;
		} else if (input.customUrl !== void 0) values.custom_url = input.customUrl;
		if (input.target !== void 0) values.target = input.target;
		if (input.titleAttr !== void 0) values.title_attr = input.titleAttr;
		if (input.cssClasses !== void 0) values.css_classes = input.cssClasses;
		if (input.parentId !== void 0) values.parent_id = input.parentId;
		if (input.sortOrder !== void 0) values.sort_order = input.sortOrder;
		if (Object.keys(values).length > 0) {
			await this.db.updateTable("_emdash_menu_items").set(values).where("id", "=", itemId).execute();
			invalidateMenuObjectCache();
		}
		return rowToMenuItem(await this.db.selectFrom("_emdash_menu_items").selectAll().where("id", "=", itemId).executeTakeFirstOrThrow());
	}
	/**
	* Delete an item scoped to its menu, together with every item nested under
	* it. Returns false if nothing was deleted.
	*
	* SQLite and D1 have no `parent_id` cascade since migration 036, so the
	* nested items are deleted explicitly. The recursion stays inside the menu:
	* an item whose parent is in another menu is top level in its own menu.
	* `union` (not `unionAll`) keeps the recursion finite when legacy data has
	* a parent cycle. The CTE stays inside the subquery so the statement starts
	* with DELETE: the playground database (`EmDashPreviewDB`) counts statements
	* that start with WITH as reads and reports no deleted rows for them.
	*/
	async deleteItem(menuId, itemId) {
		const subtree = this.db.withRecursive("subtree(id)", (db) => db.selectFrom("_emdash_menu_items").select("id").where("id", "=", itemId).where("menu_id", "=", menuId).union(db.selectFrom("_emdash_menu_items as child").innerJoin("subtree", "subtree.id", "child.parent_id").select("child.id").where("child.menu_id", "=", menuId))).selectFrom("subtree").select("subtree.id");
		const deleted = (await this.db.deleteFrom("_emdash_menu_items").where("id", "in", subtree).execute())[0]?.numDeletedRows !== 0n;
		if (deleted) invalidateMenuObjectCache();
		return deleted;
	}
	/**
	* Atomic replace: delete every existing item and re-insert in order.
	* `parentIndex` (validated by the caller) is resolved against the live
	* insert order so children always reference real parent ids.
	*
	* Returns the count of inserted items (matches the existing handler API).
	*/
	async setItems(menuId, locale, items) {
		const insertedIds = [];
		const itemRows = [];
		for (let i = 0; i < items.length; i++) {
			const item = items[i];
			if (!item) continue;
			const id = ulid();
			const parentId = item.parentIndex !== void 0 ? insertedIds[item.parentIndex] ?? null : null;
			itemRows.push({
				id,
				translation_group: id,
				menu_id: menuId,
				parent_id: parentId,
				sort_order: i,
				type: item.type,
				reference_collection: item.referenceCollection ?? null,
				reference_id: item.referenceId ?? null,
				custom_url: item.customUrl ?? null,
				label: item.label,
				title_attr: item.titleAttr ?? null,
				target: item.target ?? null,
				css_classes: item.cssClasses ?? null,
				locale
			});
			insertedIds.push(id);
		}
		await executeMenuWrite(this.db, (target) => [
			target.deleteFrom("_emdash_menu_items").where("menu_id", "=", menuId),
			...insertItemRows(target, itemRows),
			target.updateTable("_emdash_menus").set({ updated_at: (/* @__PURE__ */ new Date()).toISOString() }).where("id", "=", menuId)
		], async (target) => {
			if (!await target.selectFrom("_emdash_menus").select("id").where("id", "=", menuId).executeTakeFirst()) throw new MenuGoneError(menuId);
		});
		invalidateMenuObjectCache();
		return { itemCount: items.length };
	}
	/**
	* Batch reorder items. Each entry is applied scoped to the menu so a
	* malicious payload cannot move foreign items into this menu's siblings.
	*/
	async reorderItems(menuId, items) {
		await executeMenuWrite(this.db, (target) => items.map((item) => target.updateTable("_emdash_menu_items").set({
			parent_id: item.parentId,
			sort_order: item.sortOrder
		}).where("id", "=", item.id).where("menu_id", "=", menuId)), (target) => validateItemParents(target, menuId, items));
		invalidateMenuObjectCache();
		return this.findItems(menuId);
	}
};
export { MenuItemParentError as n, MenuRepository as r, MenuGoneError as t };
