import test from "node:test";
import assert from "node:assert/strict";
import {
  buildCloudinarySearchExpression,
  escapeCloudinarySearchTerm,
} from "./cloudinary-query.ts";

test("Cloudinary image searches place the supported Google Reviews exclusion last", () => {
  const expression = buildCloudinarySearchExpression("image", [
    "asset_folder:posts/*",
    "tags=editorial",
  ]);
  assert.equal(
    expression,
    "resource_type:image AND type:upload AND asset_folder:posts/* AND tags=editorial AND -asset_folder:google-reviews",
  );
  assert.equal(expression.includes("-asset_folder="), false);
  assert.equal(expression.includes("-folder:"), false);
});

test("Cloudinary all-media search keeps image and video scope with one final exclusion", () => {
  const expression = buildCloudinarySearchExpression("all");
  assert.equal(
    expression,
    "(resource_type:image OR resource_type:video) AND type:upload AND -asset_folder:google-reviews",
  );
});

test("Cloudinary search values escape quotes and backslashes", () => {
  assert.equal(escapeCloudinarySearchTerm('frame "classic"\\edition'), 'frame \\"classic\\"\\\\edition');
});
