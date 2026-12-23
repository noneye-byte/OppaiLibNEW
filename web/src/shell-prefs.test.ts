import { test } from "node:test";
import assert from "node:assert/strict";
import { compactCount, dockPlaceFor, isLibrarySection, parseDensity } from "./shell-prefs.ts";

test("a stored density that is not one reads as medium", () => {
  assert.equal(parseDensity("xl"), "m");
  assert.equal(parseDensity(null), "m");
  assert.equal(parseDensity("s"), "s");
  assert.equal(parseDensity("l"), "l");
});

test("the dock lights Library for every part of the library", () => {
  for (const s of ["home", "image", "video", "gif", "comic", "game", "favorites", "collections"]) {
    assert.equal(dockPlaceFor(s), "library", s);
    assert.ok(isLibrarySection(s), s);
  }
});

test("browsing the sources is a place of its own, not a corner of the library", () => {
  assert.equal(dockPlaceFor("browse"), "browse");
  assert.ok(!isLibrarySection("browse"));
});

test("the dock lights Create for the image, video and sprite studios alike", () => {
  assert.equal(dockPlaceFor("imagegen"), "create");
  assert.equal(dockPlaceFor("studio"), "create");
  assert.equal(dockPlaceFor("chat"), "chat");
  assert.equal(dockPlaceFor("settings"), "");
  assert.ok(!isLibrarySection("chat"));
  assert.ok(!isLibrarySection("settings"));
});

test("a count beside a kind stays short however large the library grows", () => {
  assert.equal(compactCount(7), "7");
  assert.equal(compactCount(1204), "1,204");
  assert.equal(compactCount(12_400), "12.4k");
  assert.equal(compactCount(12_490), "12.4k");
  assert.equal(compactCount(250_000), "250k");
  assert.equal(compactCount(3_210_000), "3.2M");
});
