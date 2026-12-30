import { fileURLToPath } from "node:url";
import type { MediaProviderDescriptor } from "emdash/media";

export interface CloudinaryMediaConfig {
  cloudName?: string;\n  cloudNameEnvVar?: string;
  apiKeyEnvVar?: string;
  apiSecretEnvVar?: string;
  defaultFolder?: string;\n  defaultFolderEnvVar?: string;
  defaultTags?: string[];\n  defaultTagsEnvVar?: string;
  deliveryQuality?: "auto" | "auto:best" | "auto:good" | "auto:eco" | "auto:low" | number;
  deliveryFormat?: "auto" | "avif" | "webp" | "jpg" | "png";
  allowDelete?: boolean;
}

const entrypoint = fileURLToPath(new URL("./cloudinary-runtime.ts", import.meta.url));

/**
 * Adds Cloudinary images and videos as a source in EmDash's built-in Media Library.
 *
 * Credentials are resolved at request time from Worker bindings or process.env.
 * They are never serialized into the build output.
 */
export function cloudinaryMedia(
  config: CloudinaryMediaConfig = {},
): MediaProviderDescriptor<CloudinaryMediaConfig> {
  return {
    id: "cloudinary",
    name: "Cloudinary",
    icon: "☁️",
    entrypoint,
    capabilities: {
      browse: true,
      search: true,
      upload: true,
      delete: config.allowDelete === true,
    },
    config: {
      cloudName: config.cloudName,\n      cloudNameEnvVar: config.cloudNameEnvVar ?? "CLOUDINARY_CLOUD_NAME",
      apiKeyEnvVar: config.apiKeyEnvVar ?? "CLOUDINARY_API_KEY",
      apiSecretEnvVar: config.apiSecretEnvVar ?? "CLOUDINARY_API_SECRET",
      defaultFolder: config.defaultFolder,\n      defaultFolderEnvVar: config.defaultFolderEnvVar ?? "CLOUDINARY_MEDIA_DEFAULT_FOLDER",
      defaultTags: config.defaultTags,\n      defaultTagsEnvVar: config.defaultTagsEnvVar ?? "CLOUDINARY_MEDIA_DEFAULT_TAGS",
      deliveryQuality: config.deliveryQuality ?? "auto",
      deliveryFormat: config.deliveryFormat ?? "auto",
      allowDelete: config.allowDelete ?? false,
    },
  };
}
