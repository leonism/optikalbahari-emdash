import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const baseUrl = (process.env.STAGING_URL || "").replace(/\/$/, "");
const token = process.env.EMDASH_TOKEN || "";
if (!baseUrl || !token) {
  throw new Error("STAGING_URL and EMDASH_TOKEN are required.");
}

const headers = {
  Authorization: "Bearer " + token,
  "X-EmDash-Request": "1",
  Accept: "application/json",
};

function collectSeedMedia(value, found = []) {
  if (Array.isArray(value)) {
    for (const item of value) collectSeedMedia(item, found);
  } else if (value && typeof value === "object") {
    if (value.$media && typeof value.$media === "object") found.push(value.$media);
    for (const child of Object.values(value)) collectSeedMedia(child, found);
  }
  return found;
}

async function readJson(response, label) {
  const text = await response.text();
  let payload;
  try {
    payload = JSON.parse(text);
  } catch {
    throw new Error(label + " returned non-JSON HTTP " + response.status + ": " + text.slice(0, 500));
  }
  if (!response.ok || payload.success === false) {
    throw new Error(label + " failed with HTTP " + response.status + ": " + JSON.stringify(payload).slice(0, 1000));
  }
  return payload.data ?? payload;
}

async function cloudinaryWorkspaceRequest(route, method = "GET", body) {
  const requestHeaders = body
    ? { ...headers, "Content-Type": "application/json" }
    : headers;
  const response = await fetch(
    baseUrl + "/_emdash/api/plugins/cloudinary-media-tools/" + route,
    {
      method,
      headers: requestHeaders,
      ...(body ? { body: JSON.stringify(body) } : {}),
    },
  );
  const data = await readJson(response, "Cloudinary workspace " + route);
  if (data.ok !== true) {
    throw new Error("Cloudinary workspace " + route + " returned an error: " + (data.error || "unknown error"));
  }
  return data;
}

function assertNoGoogleReviews(assets, label) {
  const leaked = assets.filter((asset) => {
    const folder = String(asset.asset_folder || "");
    return folder === "google-reviews" || folder.startsWith("google-reviews/");
  });
  if (leaked.length) {
    throw new Error(label + " included " + leaked.length + " Google Reviews assets.");
  }
}

function readJpegDimensions(bytes) {
  const buffer = Buffer.from(bytes);
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8) return null;
  const startOfFrame = new Set([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);
  let offset = 2;
  while (offset + 4 < buffer.length) {
    if (buffer[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    const marker = buffer[offset + 1];
    offset += 2;
    if (marker === 0xd8 || marker === 0xd9 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    const segmentLength = buffer.readUInt16BE(offset);
    if (startOfFrame.has(marker)) {
      return {
        height: buffer.readUInt16BE(offset + 3),
        width: buffer.readUInt16BE(offset + 5),
      };
    }
    if (segmentLength < 2) break;
    offset += segmentLength;
  }
  return null;
}

const workspaceFolders = await cloudinaryWorkspaceRequest("folders");
const workspaceTags = await cloudinaryWorkspaceRequest("tags");
const workspaceAssets = await cloudinaryWorkspaceRequest("assets", "POST", { limit: 48 });
if (!Array.isArray(workspaceFolders.folders) || !Array.isArray(workspaceTags.tags) ||
    !Array.isArray(workspaceAssets.assets) || workspaceAssets.assets.length === 0 || workspaceFolders.folders.length === 0 || workspaceTags.tags.length === 0) {
  throw new Error("Cloudinary workspace did not return folders, tags, and image assets.");
}
if (workspaceFolders.folders.some((folder) => {
  const path = String(folder.path || "");
  return path === "google-reviews" || path.startsWith("google-reviews/");
})) {
  throw new Error("Cloudinary workspace folder listing leaked the Google Reviews folder.");
}
assertNoGoogleReviews(workspaceAssets.assets, "Cloudinary workspace image listing");

const firstWorkspaceAsset = workspaceAssets.assets[0];
if (typeof firstWorkspaceAsset.secure_url !== "string") {
  throw new Error("Cloudinary workspace asset response omitted its image URL.");
}
const cloudinaryImage = await fetch(firstWorkspaceAsset.secure_url);
const cloudinaryImageType = (cloudinaryImage.headers.get("content-type") || "").split(";")[0].trim();
const cloudinaryImageBytes = await cloudinaryImage.arrayBuffer();
if (!cloudinaryImage.ok || !cloudinaryImageType.startsWith("image/") || cloudinaryImageBytes.byteLength < 1024) {
  throw new Error("Cloudinary workspace image preview could not be downloaded successfully.");
}
const folderAsset = workspaceAssets.assets.find((asset) => typeof asset.asset_folder === "string" && asset.asset_folder);
if (folderAsset) {
  const folderAssets = await cloudinaryWorkspaceRequest("assets", "POST", {
    folder: folderAsset.asset_folder,
    limit: 10,
  });
  if (!folderAssets.assets.length) {
    throw new Error("Cloudinary workspace folder filtering returned no assets for a folder containing an image.");
  }
  assertNoGoogleReviews(folderAssets.assets, "Cloudinary workspace folder filter");
}
const taggedAsset = workspaceAssets.assets.find((asset) => Array.isArray(asset.tags) && asset.tags.length > 0);
const selectedTag = taggedAsset?.tags?.[0];
if (selectedTag) {
  const tagAssets = await cloudinaryWorkspaceRequest("assets", "POST", {
    tag: selectedTag,
    limit: 10,
  });
  if (!tagAssets.assets.length) {
    throw new Error("Cloudinary workspace tag filtering returned no assets for an image's existing tag.");
  }
  assertNoGoogleReviews(tagAssets.assets, "Cloudinary workspace tag filter");
}
const searchFilename = String(firstWorkspaceAsset.public_id || "").split("/").pop().split(".")[0].slice(0, 8);
if (searchFilename) {
  const searchedAssets = await cloudinaryWorkspaceRequest("assets", "POST", {
    search: searchFilename,
    limit: 10,
  });
  if (!searchedAssets.assets.length) {
    throw new Error("Cloudinary workspace filename search did not find its source image.");
  }
  assertNoGoogleReviews(searchedAssets.assets, "Cloudinary workspace search filter");
}
console.log("Cloudinary workspace folders, tags, default assets, folder filtering, tag filtering, search, and Google Reviews separation passed.");

const seed = JSON.parse(await readFile(new URL("../seed/seed.json", import.meta.url), "utf8"));
const seedMedia = [...new Map(collectSeedMedia(seed).filter((item) =>
  typeof item.filename === "string" && typeof item.url === "string"
).map((item) => [item.filename, item])).values()];

if (seedMedia.length !== 7) {
  throw new Error("Expected seven original EmDash seed media assets, found " + seedMedia.length + ".");
}

const mediaResponse = await fetch(baseUrl + "/_emdash/api/media?limit=100", { headers });
const mediaData = await readJson(mediaResponse, "Native media list");
const mediaItems = Array.isArray(mediaData.items) ? mediaData.items : [];
const byFilename = new Map(mediaItems.map((item) => [item.filename, item]));
const missing = seedMedia.filter((seedItem) => !byFilename.has(seedItem.filename));
if (missing.length) {
  throw new Error("Native Library records are missing for: " + missing.map((item) => item.filename).join(", "));
}

let restored = 0;
let alreadyAvailable = 0;

for (const seedItem of seedMedia) {
  const item = byFilename.get(seedItem.filename);
  if (!item?.id || !item?.storageKey) {
    throw new Error("Media record lacks its stable ID or storage key: " + seedItem.filename);
  }
  const storagePath = String(item.storageKey).split("/").map(encodeURIComponent).join("/");
  const fileUrl = baseUrl + "/_emdash/api/media/file/" + storagePath;

  const existing = await fetch(fileUrl, { headers: { Range: "bytes=0-0" } });
  if (existing.ok) {
    alreadyAvailable += 1;
    console.log("Already present: " + seedItem.filename);
    continue;
  }
  if (existing.status !== 404) {
    throw new Error("Could not verify " + seedItem.filename + ": HTTP " + existing.status);
  }

  const sourceResponse = await fetch(seedItem.url, {
    headers: { Accept: "image/jpeg", "User-Agent": "OptikalBahari-EmDash-Media-Restore/1.0" },
  });
  if (!sourceResponse.ok) {
    throw new Error("Original seed image download failed for " + seedItem.filename + ": HTTP " + sourceResponse.status);
  }
  const contentType = (sourceResponse.headers.get("content-type") || "").split(";")[0].trim();
  if (contentType !== "image/jpeg") {
    throw new Error("Unexpected source image type for " + seedItem.filename + ": " + contentType);
  }
  const imageBytes = await sourceResponse.arrayBuffer();
  if (imageBytes.byteLength < 1024) {
    throw new Error("Original seed image is unexpectedly small: " + seedItem.filename);
  }
  const sourceHash = "sha1:" + createHash("sha1").update(Buffer.from(imageBytes)).digest("hex");
  const dimensions = readJpegDimensions(imageBytes);
  if (!dimensions || dimensions.width !== (item.width || 1200) || dimensions.height !== (item.height || 800)) {
    throw new Error("Original seed image dimensions do not match the existing media record for " + seedItem.filename + ".");
  }
  if (item.contentHash && sourceHash !== item.contentHash) {
    console.warn("Source encoding differs from the stored checksum for " + seedItem.filename + "; the same seed URL and dimensions will be restored and EmDash will refresh the checksum.");
  }
  if (item.size && imageBytes.byteLength !== item.size) {
    console.warn("Source byte size differs from the stored record for " + seedItem.filename + "; EmDash will refresh the stored size.");
  }

  const form = new FormData();
  form.append("file", new Blob([imageBytes], { type: contentType }), seedItem.filename);
  form.append("width", String(dimensions.width));
  form.append("height", String(dimensions.height));

  const replaceResponse = await fetch(
    baseUrl + "/_emdash/api/media/" + encodeURIComponent(item.id) + "/replace",
    { method: "PUT", headers, body: form },
  );
  const replaceData = await readJson(replaceResponse, "Replace " + seedItem.filename);
  const updated = replaceData.item;
  if (!updated || updated.id !== item.id || updated.storageKey !== item.storageKey || updated.status !== "ready") {
    throw new Error("Replacement did not preserve the existing media record for " + seedItem.filename + ".");
  }
  if (updated.contentHash !== sourceHash || updated.size !== imageBytes.byteLength) {
    throw new Error("EmDash did not persist the restored image checksum and byte size for " + seedItem.filename + ".");
  }

  const verified = await fetch(fileUrl, { headers: { Range: "bytes=0-0" } });
  if (!verified.ok) {
    throw new Error("Restored media file still does not serve for " + seedItem.filename + ": HTTP " + verified.status);
  }
  const verifiedType = (verified.headers.get("content-type") || "").split(";")[0].trim();
  const verifiedBytes = await verified.arrayBuffer();
  if (verifiedType !== "image/jpeg" || verifiedBytes.byteLength < 1024) {
    throw new Error("Restored media file failed content verification for " + seedItem.filename + ".");
  }

  restored += 1;
  console.log("Restored and verified: " + seedItem.filename + " (" + verifiedBytes.byteLength + " bytes)");
}

console.log("Native EmDash Library recovery complete: " + restored + " restored, " + alreadyAvailable + " already available. Existing media IDs and storage keys were preserved.");
