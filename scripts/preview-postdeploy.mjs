#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { access, readFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import path from "node:path";
import process from "node:process";

const previewUrl = process.env.PREVIEW_URL;
if (!previewUrl) throw new Error("PREVIEW_URL is required for preview post-deploy validation.");
const url = new URL(previewUrl);
if (
  url.protocol !== "https:" ||
  !/^(?:[a-z0-9-]+-)?optikalbahari-emdash-preview\.gerryleonugroho\.workers\.dev$/i.test(url.hostname)
) {
  throw new Error("Refusing post-deploy actions against a non-preview URL: " + url.origin);
}

function run(command, args, env = process.env) {
  execFileSync(command, args, { stdio: "inherit", env });
}

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}


async function publishArtifacts() {
  const files = [
    "migration/stage5-output/taxonomy-plan.json",
    "migration/stage5-output/import-report.json",
    "migration/stage5-output/content-map.json",
    "migration/stage5-output/seo-field-map.csv",
    "migration/stage5-output/seo-diff-sample.csv",
    "migration/stage5-output/cloudinary-url-map.csv",
    "migration/stage5-output/image-check.csv",
    "migration/stage5-output/reviews-import.json",
    "migration/stage5-output/reviews-import-plan.json",
    "migration/stage5-output/reviews-import-report.json",
    "migration/stage5-output/reviews-content-map.json",
    "migration/stage5-output/database-migration-report.json",
    "migration/stage6-output/parity-report.md",
    "migration/stage6-output/url-audit.csv",
    "migration/stage6-output/redirect-audit.csv",
    "migration/stage6-output/broken-links-images.csv",
    "migration/stage6-output/seo-diff-sample.csv",
  ];

  for (const relative of files) {
    const absolute = path.resolve(relative);
    if (!(await exists(absolute))) {
      console.log("MIGRATION_ARTIFACT_MISSING " + relative);
      continue;
    }
    const raw = await readFile(absolute);
    const compressed = gzipSync(raw).toString("base64");
    const chunkSize = 3000;
    const chunks = [];
    for (let offset = 0; offset < compressed.length; offset += chunkSize) {
      chunks.push(compressed.slice(offset, offset + chunkSize));
    }
    console.log("MIGRATION_ARTIFACT_META " + relative + " " + chunks.length + " " + raw.length);
    chunks.forEach((chunk, index) => {
      console.log("MIGRATION_ARTIFACT_CHUNK " + relative + " " + (index + 1) + "/" + chunks.length + " " + chunk);
    });
  }
}

const migrationScript = path.resolve("scripts/migrate-preview-database.mjs");
if (await exists(migrationScript)) {
  console.log("Applying/verifying the EmDash preview D1 migration manifest.");
  run("node", [migrationScript]);
} else {
  console.log("No EmDash D1 migration script on this branch; skipping the Stage 5 migration step.");
}

console.log("Running authenticated Stage 4 preview smoke checks.");
run("node", ["scripts/verify-stage4-preview.mjs"], { ...process.env, PREVIEW_URL: url.origin });

if (process.env.RUN_STAGING_IMPORT === "1") {
  if (!process.env.EMDASH_TOKEN) throw new Error("RUN_STAGING_IMPORT=1 requires the EMDASH_TOKEN secret.");
  if (!(await exists(path.resolve("scripts/import-jekyll-to-emdash.mjs")))) {
    throw new Error("Staging import was requested on a branch without the migration importer.");
  }

  const sourceRoot = path.resolve("..", "optikalbahari");
  if (!(await exists(path.join(sourceRoot, "_config.yml")))) {
    run("git", ["clone", "--depth=1", "https://github.com/leonism/optikalbahari", sourceRoot]);
  }

  console.log("Running the guarded, idempotent staging content and review import.");
  run("npm", ["run", "migration:staging"], { ...process.env, EMDASH_URL: url.origin });
  console.log("Running offline Stage 5/6 evidence validation.");
  run("npm", ["run", "migration:audit:offline"]);
  console.log("Running the live Stage 6 preview parity audit.");
  run("npm", ["run", "migration:audit"], { ...process.env, PREVIEW_URL: url.origin });
  console.log("Publishing generated migration and parity evidence into build logs.");
  await publishArtifacts();
} else {
  console.log("RUN_STAGING_IMPORT is not enabled; no content or review data was written.");
}
