import { definePlugin } from "emdash";
import type { PluginDescriptor } from "emdash";
import { CLOUDINARY_CLOUD_NAME } from "./config.js";

export interface CloudinaryMediaToolsOptions {
  cloudName: string;
}

const PLUGIN_ID = "cloudinary-media-tools";
const PLUGIN_VERSION = "1.0.0";
const ADMIN_ENTRY = "@optikalbahari/cloudinary-media-tools/admin";

/**
 * Build-time descriptor. The package exports its runtime and admin entrypoints
 * separately so EmDash can bundle the trusted React page into the admin.
 */
export function cloudinaryMediaTools(): PluginDescriptor<CloudinaryMediaToolsOptions> {
  return {
    id: PLUGIN_ID,
    version: PLUGIN_VERSION,
    format: "native",
    entrypoint: "@optikalbahari/cloudinary-media-tools",
    adminEntry: ADMIN_ENTRY,
    options: { cloudName: CLOUDINARY_CLOUD_NAME },
  };
}

/** Runtime plugin loaded by EmDash from the package entrypoint. */
export function createPlugin(options: CloudinaryMediaToolsOptions = {
  cloudName: CLOUDINARY_CLOUD_NAME,
}) {
  if (options.cloudName !== CLOUDINARY_CLOUD_NAME) {
    throw new Error("Cloudinary Media Tools is configured for an unexpected product environment.");
  }

  return definePlugin({
    id: PLUGIN_ID,
    version: PLUGIN_VERSION,
    admin: {
      entry: ADMIN_ENTRY,
      pages: [
        {
          path: "/workspace",
          label: "Cloudinary Media Studio",
          icon: "image",
          group: "Media Tools",
        },
      ],
    },
  });
}
