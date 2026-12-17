import { test } from "node:test";
import assert from "node:assert/strict";

const { afterLeaving, tileIndex, tileNames, versionLabel, versionsBadge, versionsCount } = await import("./gallery-stacks.ts");

const original = { name: "10" };
const upscale = { name: "12", source: "10", derived: "upscale", upscaled: true };
const clip = { name: "14", source: "10", derived: "animate", kind: "video" as const };
const cut = { name: "15", source: "10", derived: "clip-cutout", kind: "video" as const };
const stack = [original, upscale, clip, cut];

test("each item of a stack says what it is, the original included", () => {
  assert.deepEqual(stack.map(versionLabel), ["Original", "Upscaled", "Clip", "Clip · cut out"]);
});

test("a kind this client has not heard of is named by what can be seen", () => {
  assert.equal(versionLabel({ name: "9", source: "1", derived: "sharpen", kind: "video" }), "Clip");
  assert.equal(versionLabel({ name: "9", source: "1", derived: "sharpen", upscaled: true }), "Upscaled");
  assert.equal(versionLabel({ name: "9", source: "1", derived: "sharpen" }), "Version");
});

test("a tile shows how many versions are behind it, and nothing when there are none", () => {
  assert.equal(versionsBadge(3), "+3");
  assert.equal(versionsBadge(0), "");
  assert.equal(versionsBadge(undefined), "");
  assert.equal(versionsCount(1), "1 version");
  assert.equal(versionsCount(4), "4 versions");
});

test("a version opened from its stack sits where its original's tile is", () => {
  const items = [{ name: "20" }, original, { name: "8" }];
  assert.equal(tileIndex(items, original), 1);
  assert.equal(tileIndex(items, clip), 1);
  assert.equal(tileIndex(items, { name: "30", source: "29" }), -1);
  assert.equal(tileIndex(items, null), -1);
});

test("moving a version takes its original's tile off the folder", () => {
  assert.deepEqual([...tileNames(["14", "20"], stack)], ["10", "20"]);
});

test("after a version goes the original is shown; after the original goes, the oldest version stands for the rest", () => {
  assert.equal(afterLeaving(stack, "14")?.name, "10");
  const next = afterLeaving(stack, "10");
  assert.equal(next?.name, "12");
  assert.equal(next?.source, undefined);
  assert.equal(afterLeaving([original], "10"), undefined);
});
