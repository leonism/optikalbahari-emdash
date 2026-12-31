import type { PluginAdminExports } from "emdash";
import { ReviewsAdminPage } from "./ReviewsAdminPage.js";

export const pages: PluginAdminExports["pages"] = {
  "/reviews": ReviewsAdminPage,
};
