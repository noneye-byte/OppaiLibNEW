import { test } from "node:test";
import assert from "node:assert/strict";

const { freshLine } = await import("./fresh.ts");

test("a pick made on taste says which tag it went by", () => {
  assert.equal(freshLine({ id: 1, why: "taste", tag: "long hair" }, false), "Because you like long hair");
});

test("the safe screen is never told the tag", () => {
  assert.equal(freshLine({ id: 1, why: "taste", tag: "long hair" }, true), "Close to what you like");
});

test("a video with no reason sent, or one from a newer server, is only called unwatched", () => {
  assert.equal(freshLine(undefined, false), "Not watched yet");
  assert.equal(freshLine({ id: 1, why: "mood" as "new" }, false), "Not watched yet");
});
