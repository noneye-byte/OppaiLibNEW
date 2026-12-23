import { test } from "node:test";
import assert from "node:assert/strict";
import { VIDEO_QUIET_MS, letGo, noTrouble, retryDelay, troubleAt, troubleWords, videoStuck } from "./video-care.ts";

test("failing again at the same spot counts up, and well past it starts over", () => {
  const one = troubleAt(noTrouble, 40);
  assert.deepEqual(one, { tries: 1, at: 40 });
  const two = troubleAt(one, 41);
  assert.equal(two.tries, 2);
  assert.equal(troubleAt(two, 300).tries, 1);
});

test("going back before the trouble does not clear it", () => {
  assert.equal(troubleAt({ tries: 2, at: 100 }, 5).tries, 3);
});

test("the first retry is at once and later ones wait longer", () => {
  assert.ok(retryDelay(1) < 500);
  assert.ok(retryDelay(3) > retryDelay(2));
});

test("only a video that should be moving and has heard nothing is stuck", () => {
  const waiting = { paused: false, ended: false, readyState: 2 };
  assert.equal(videoStuck(waiting, VIDEO_QUIET_MS), true);
  assert.equal(videoStuck(waiting, VIDEO_QUIET_MS - 1), false, "a slow connection is given time");
  assert.equal(videoStuck({ ...waiting, paused: true }, 60_000), false);
  assert.equal(videoStuck({ ...waiting, ended: true }, 60_000), false);
  assert.equal(videoStuck({ ...waiting, readyState: 4 }, 60_000), false);
});

test("a file the server sends and the browser refuses is the browser's trouble, not the server's", () => {
  assert.match(troubleWords(206), /browser/);
  assert.match(troubleWords(404), /missing/);
  assert.match(troubleWords(0), /answering/);
});

test("a video is let go by taking its address away and then telling it to look", () => {
  const did: string[] = [];
  letGo({ pause: () => void did.push("pause"), removeAttribute: (n) => void did.push(`no ${n}`), load: () => void did.push("load") });
  assert.deepEqual(did, ["pause", "no src", "load"]);
});
