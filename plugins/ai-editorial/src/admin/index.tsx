import type { PluginAdminExports } from "emdash";
import { EditorialPage } from "./EditorialPage.js";
export const pages: PluginAdminExports["pages"] = { "/editorial": EditorialPage };
