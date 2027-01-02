export type CloudinaryResourceType = "image" | "video" | "all";

/** Escape a user-provided value for Cloudinary's Lucene-like search expression. */
export function escapeCloudinarySearchTerm(value: string): string {
  return value.replace(/\\\\/g, "\\\\\\\\").replace(/"/g, '\\"');
}

/**
 * Build a Cloudinary search expression.
 * Cloudinary requires the negative asset-folder predicate to be the final clause.
 * A single folder exclusion is sufficient because all Google Reviews uploads live
 * in the google-reviews asset_folder, including its nested public IDs.
 */
export function buildCloudinarySearchExpression(
  resourceType: CloudinaryResourceType,
  filters: string[] = [],
): string {
  const resourceFilter = resourceType === "all"
    ? "(resource_type:image OR resource_type:video)"
    : "resource_type:" + resourceType;
  return [resourceFilter, "type:upload", ...filters.filter(Boolean), "-asset_folder:google-reviews"].join(" AND ");
}
