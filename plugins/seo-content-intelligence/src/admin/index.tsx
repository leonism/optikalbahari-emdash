import type { PluginAdminExports } from "emdash";
import { TopicIntelligencePage } from "./TopicIntelligencePage.js";
export const pages: PluginAdminExports["pages"] = { "/intelligence": TopicIntelligencePage };
