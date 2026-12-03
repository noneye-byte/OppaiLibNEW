import { test } from "node:test";
import assert from "node:assert/strict";
import { readGoLink } from "./deep-link.ts";

const go = (query: string) => readGoLink(new URLSearchParams(query));

test("no go parameter is no link", () => {
  assert.equal(go(""), null);
  assert.equal(go("open=12"), null);
  assert.equal(go("go="), null);
});

test("a section by its own name lands on that section", () => {
  assert.deepEqual(go("go=video"), { section: "video" });
  assert.deepEqual(go("go=collections"), { section: "collections" });
  assert.deepEqual(go("go=Chat"), { section: "chat" });
});

test("create-image and create-video are the one studio in two modes", () => {
  assert.deepEqual(go("go=create-image"), { section: "imagegen", mode: "image" });
  assert.deepEqual(go("go=create-video"), { section: "imagegen", mode: "video" });
});

test("add opens the library with the Add media sheet", () => {
  assert.deepEqual(go("go=add"), { section: "home", upload: true });
});

test("a game face and a settings panel ride along only on their own sections", () => {
  assert.deepEqual(go("go=game&face=f95"), { section: "game", face: "f95" });
  assert.deepEqual(go("go=settings&tab=launchy"), { section: "settings", tab: "launchy" });
  assert.deepEqual(go("go=video&face=f95&tab=launchy"), { section: "video" });
});

test("somewhere unknown is ignored rather than guessed at", () => {
  assert.equal(go("go=together"), null);
  assert.equal(go("go=imagegen"), null);
  assert.deepEqual(go("go=game&face=steam"), { section: "game" });
  assert.deepEqual(go("go=settings&tab=secrets"), { section: "settings" });
});
