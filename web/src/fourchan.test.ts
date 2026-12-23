import { test } from "node:test";
import assert from "node:assert/strict";
import { ago, answers, dealColumns, matches, parsePlace, sortThreads, threadWords } from "./fourchan.ts";

const thread = (id: string, more = {}) => ({ id, title: id, kind: "thread" as const, thumbUrl: "", ...more });

test("a board is read from any way of writing it", () => {
  for (const raw of ["/wg/", "wg", " /WG ", "https://boards.4chan.org/wg/", "boards.4chan.org/wg/catalog"]) {
    assert.deepEqual(parsePlace(raw), { board: "wg" }, raw);
  }
});

test("a thread is read from its address, with a post on the end or without", () => {
  for (const raw of [
    "https://boards.4chan.org/wg/thread/7654321", "https://boards.4chan.org/wg/thread/7654321/some-words#p7654399",
    "/wg/7654321", "wg/thread/7654321", "wg:t7654321",
  ]) {
    assert.deepEqual(parsePlace(raw), { board: "wg", thread: 7654321 }, raw);
  }
});

test("words to look for are not taken for a board", () => {
  assert.equal(parsePlace("mountains"), null);
  assert.equal(parsePlace("blue sky"), null);
  assert.equal(parsePlace(""), null);
  assert.equal(parsePlace("sky"), null);
  assert.deepEqual(parsePlace("/sky/"), { board: "sky" });
  assert.deepEqual(parsePlace("newone", ["newone"]), { board: "newone" });
});

test("a board is ordered by replies, files or age, and left as it came for the last post", () => {
  const board = [
    thread("a", { replies: 5, count: 9, posted: 100 }),
    thread("b", { replies: 50, count: 1, posted: 300 }),
    thread("c", { replies: 20, count: 30, posted: 200 }),
  ];
  const ids = (sort: Parameters<typeof sortThreads>[1]) => sortThreads(board, sort).map((t) => t.id).join("");
  assert.equal(ids("active"), "abc");
  assert.equal(ids("replies"), "bca");
  assert.equal(ids("files"), "cab");
  assert.equal(ids("new"), "bca");
});

test("a search finds a thread by any of its words in any order", () => {
  assert.ok(matches("sky BLUE", "Skylines", "a very blue one"));
  assert.ok(!matches("sky red", "Skylines", "a very blue one"));
  assert.ok(matches("", undefined));
});

test("a post knows which posts answered it", () => {
  const posts = [{ no: 1, time: 0, text: "" }, { no: 2, time: 0, text: "", quotes: [1] }, { no: 3, time: 0, text: "", quotes: [1, 2] }];
  const got = answers(posts);
  assert.deepEqual(got.get(1), [2, 3]);
  assert.deepEqual(got.get(2), [3]);
  assert.equal(got.get(3), undefined);
});

test("time is told in the largest unit that fits", () => {
  const now = 1_700_000_000_000;
  const back = (s: number) => ago(1_700_000_000 - s, now);
  assert.deepEqual([back(20), back(12 * 60), back(5 * 3600), back(3 * 86400)], ["just now", "12m", "5h", "3d"]);
  assert.equal(ago(undefined), "");
});

test("a thread titled by its own first words does not say them twice", () => {
  assert.deepEqual(threadWords(thread("x", { title: "post your walls…", text: "post your walls\nmountains only" })),
    { title: "", text: "post your walls\nmountains only" });
  assert.deepEqual(threadWords(thread("x", { title: "Walls", text: "mountains only" })), { title: "Walls", text: "mountains only" });
  assert.deepEqual(threadWords(thread("x", { title: "Walls" })), { title: "Walls", text: "" });
});

test("threads fill the shortest column, so the first ones are across the top", () => {
  assert.deepEqual(dealColumns([100, 50, 80, 10, 10], 3), [[0], [1, 3, 4], [2]]);
  assert.deepEqual(dealColumns([1, 2], 0), [[0, 1]]);
});
