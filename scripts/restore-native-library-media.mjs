import { readFile } from "node:fs/promises";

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

  const form = new FormData();
  form.append("file", new Blob([imageBytes], { type: contentType }), seedItem.filename);
  form.append("width", String(item.width || 1200));
  form.append("height", String(item.height || 800));

  const replaceResponse = await fetch(
    baseUrl + "/_emdash/api/media/" + encodeURIComponent(item.id) + "/replace",
    { method: "PUT", headers, body: form },
  );
  const replaceData = await readJson(replaceResponse, "Replace " + seedItem.filename);
  const updated = replaceData.item;
  if (!updated || updated.id !== item.id || updated.storageKey !== item.storageKey || updated.status !== "ready") {
    throw new Error("Replacement did not preserve the existing media record for " + seedItem.filename + ".");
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
