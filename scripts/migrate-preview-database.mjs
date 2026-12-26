#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const EXPECTED_ACCOUNT_ID = "281c94c282b3dbbc3feaaf8705972800";
const EXPECTED_PREVIEW_D1_ID = "954f1451-3eb5-46a2-a756-c1ee6b102998";
const CONFIG_ARGS = ["--cloudflare-config", "cloudflare.config.ts", "--cloudflare-mode", "preview"];
const outputDir = path.resolve("migration/stage5-output");

if (process.env.CLOUDFLARE_ACCOUNT_ID !== EXPECTED_ACCOUNT_ID) {
  throw new Error("Refusing migration: CLOUDFLARE_ACCOUNT_ID does not match the authorized staging account.");
}
if (!process.env.CLOUDFLARE_API_TOKEN) {
  throw new Error("CLOUDFLARE_API_TOKEN is missing. Add the staging D1-edit token as a Cloudflare Build secret.");
}

const manifestPath = path.resolve(".emdash/migrations.json");
await access(manifestPath);
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
if (manifest.emdashVersion !== "1.8.0") {
  throw new Error("Refusing migration: expected EmDash 1.8.0 manifest, found " + manifest.emdashVersion);
}
if (
  manifest.database?.type !== "sqlite" ||
  manifest.database?.executorEntrypoint !== "@emdash-cms/cloudflare/internal/db/d1-migrations" ||
  !manifest.migrationSet?.fingerprint
) {
  throw new Error("Refusing migration: build manifest is not the expected Cloudflare D1 migration manifest.");
}

function run(args) {
  let stdout;
  try {
    stdout = execFileSync("npx", ["emdash", "migrate", ...args], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "inherit"],
      env: process.env,
    });
  } catch (error) {
    const details = String(error.stdout || "").trim();
    throw new Error("EmDash migration CLI failed (" + args.join(" ") + "). " + details);
  }
  return String(stdout || "").trim();
}

function status() {
  const output = run(["--status", "--json", ...CONFIG_ARGS]);
  let report;
  try {
    report = JSON.parse(output);
  } catch {
    throw new Error("EmDash migration status did not return valid JSON.");
  }
  const target = report.target || {};
  if (
    target.kind !== "d1" ||
    target.accountId !== EXPECTED_ACCOUNT_ID ||
    target.resourceId !== EXPECTED_PREVIEW_D1_ID
  ) {
    throw new Error(
      "Refusing migration: resolved target does not match preview D1. " +
        JSON.stringify({ kind: target.kind, accountId: target.accountId, resourceId: target.resourceId, label: target.label }),
    );
  }
  if (!target.fingerprint) throw new Error("Migration status did not provide a target fingerprint.");
  if ((report.unknownApplied || []).length) {
    throw new Error("Refusing migration: database contains unknown applied migration IDs.");
  }
  return report;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const first = status();
let current = first;
let lockAction = "none";

if (first.lock) {
  const lockId = String(first.lock.id || "");
  if (!lockId) throw new Error("Migration status reported a lock without an ID.");

  console.log(
    JSON.stringify({
      event: "stale-lock-observed",
      lockId,
      heldSince: first.lock.heldSince,
      heldForMs: Date.now() - Date.parse(first.lock.heldSince),
      pending: (first.pending || []).length,
    }),
  );
  console.log("Waiting 65 seconds and checking that the migration lock and applied set remain stable.");
  await sleep(65_000);

  const second = status();
  const firstApplied = JSON.stringify(first.knownApplied || []);
  const secondApplied = JSON.stringify(second.knownApplied || []);
  const firstPending = JSON.stringify(first.pending || []);
  const secondPending = JSON.stringify(second.pending || []);

  if (firstApplied !== secondApplied || firstPending !== secondPending) {
    throw new Error("Migration state changed while observing the lock. Refusing automatic takeover; retry after the active migration settles.");
  }

  if (second.lock) {
    if (String(second.lock.id || "") !== lockId) {
      throw new Error("Migration lock ID changed during observation. Refusing automatic takeover.");
    }
    const heldSinceMs = Date.parse(second.lock.heldSince);
    if (String(heldSinceMs) !== lockId) {
      throw new Error("Migration lock ID does not match its heldSince timestamp. Refusing automatic takeover.");
    }
    const heldForMs = Date.now() - heldSinceMs;
    if (!Number.isFinite(heldSinceMs) || heldForMs < 60_000) {
      throw new Error("Migration lock is not yet older than one minute. Refusing automatic takeover.");
    }
    current = second;
    const action = (current.pending || []).length ? "--take-over-lock" : "--release-lock";
    lockAction = action === "--take-over-lock" ? "take-over-and-apply" : "release-stale-empty-lock";
    run([
      action,
      lockId,
      "--expected-target-fingerprint",
      current.target.fingerprint,
      ...CONFIG_ARGS,
      "--json",
    ]);
  } else {
    current = second;
  }
}

if (!current.lock && (current.pending || []).length) {
  lockAction = "apply-pending";
  run([
    "--expected-target-fingerprint",
    current.target.fingerprint,
    ...CONFIG_ARGS,
    "--json",
  ]);
}

const finalStatus = status();
if ((finalStatus.pending || []).length || finalStatus.lock || (finalStatus.unknownApplied || []).length) {
  throw new Error(
    "EmDash migrations remain incomplete after apply. " +
      JSON.stringify({
        pending: finalStatus.pending || [],
        lock: finalStatus.lock?.id || null,
        unknownApplied: (finalStatus.unknownApplied || []).length,
      }),
  );
}

run(["--check", "--json", ...CONFIG_ARGS]);
const report = {
  generatedAt: new Date().toISOString(),
  emdashVersion: manifest.emdashVersion,
  migrationSetFingerprint: manifest.migrationSet.fingerprint,
  target: {
    kind: finalStatus.target.kind,
    accountId: finalStatus.target.accountId,
    resourceId: finalStatus.target.resourceId,
    label: finalStatus.target.label,
    fingerprint: finalStatus.target.fingerprint,
  },
  initialPending: first.pending || [],
  initialLock: first.lock
    ? { id: first.lock.id, heldSince: first.lock.heldSince, heldForMs: first.lock.heldForMs }
    : null,
  lockAction,
  finalPending: (finalStatus.pending || []).length,
  finalLock: finalStatus.lock?.id || null,
  unknownApplied: (finalStatus.unknownApplied || []).length,
  checkPassed: true,
};
await mkdir(outputDir, { recursive: true });
await writeFile(path.join(outputDir, "database-migration-report.json"), JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify(report, null, 2));
