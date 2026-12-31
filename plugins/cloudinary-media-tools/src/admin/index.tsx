import type { PluginAdminExports } from "emdash";
import { CloudinaryWorkspacePage } from "./CloudinaryWorkspacePage.js";

export const pages: PluginAdminExports["pages"] = {
  "/workspace": CloudinaryWorkspacePage,
};
