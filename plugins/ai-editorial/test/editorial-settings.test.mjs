import test from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_EDITORIAL_SETTINGS, normalizeEditorialSettings, buildEditorialPromptRules } from "../src/editorial-settings.ts";

test("defaults target substantial Indonesian editorial articles", () => {
  const settings = normalizeEditorialSettings(undefined);
  assert.equal(settings.language, "id");
  assert.equal(settings.wordCountMin, 1500);
  assert.equal(settings.wordCountTarget, 2000);
  assert.equal(settings.wordCountMax, 2500);
  assert.equal(settings.dailyEnabled, true);
  assert.deepEqual(settings.trustedSourceUrls, []);
});

test("normalizes bounds and preserves configurable voice and SEO controls", () => {
  const settings = normalizeEditorialSettings({
    wordCountMin: 2200,
    wordCountTarget: 1800,
    wordCountMax: 2000,
    articlesPerWeek: 9,
    toneOfVoice: "Hangat dan lugas",
    includeFaq: false,
    researchDepth: "standard"
  });
  assert.equal(settings.wordCountMin, 2200);
  assert.equal(settings.wordCountTarget, 2200);
  assert.equal(settings.wordCountMax, 2200);
  assert.equal(settings.articlesPerWeek, 7);
  assert.equal(settings.toneOfVoice, "Hangat dan lugas");
  assert.equal(settings.includeFaq, false);
  assert.equal(settings.researchDepth, "standard");
});

test("builds model instructions from configurable article settings", () => {
  const rules = buildEditorialPromptRules({
    ...DEFAULT_EDITORIAL_SETTINGS,
    wordCountTarget: 1800,
    toneOfVoice: "Editorial, analitis, dan ramah",
    searchIntent: "Commercial investigation",
    includeFaq: false,
    includeSchema: false
  }).join("\n");
  assert.match(rules, /1800 kata/);
  assert.match(rules, /Editorial, analitis, dan ramah/);
  assert.match(rules, /Commercial investigation/);
  assert.match(rules, /Jangan sertakan FAQ/);
  assert.match(rules, /Jangan membuat rekomendasi structured data/);
});

test("accepts only HTTPS trusted research URLs and limits the list", () => {
  const settings = normalizeEditorialSettings({ trustedSourceUrls: [
    "https://www.aao.org/eye-health",
    "http://example.com/not-secure",
    "https://127.0.0.1/private",
    "https://169.254.169.254/latest/meta-data",
    "javascript:alert(1)",
    ...Array.from({length: 12}, (_, index) => "https://example.org/source-" + index)
  ] });
  assert.equal(settings.trustedSourceUrls.length, 10);
  assert.ok(settings.trustedSourceUrls.every((url) => url.startsWith("https://")));
});
