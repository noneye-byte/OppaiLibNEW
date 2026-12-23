import { test } from "node:test";
import assert from "node:assert/strict";

const { chipRow, tagLabel, toggleTag } = await import("./tag-chips.ts");

const top = ["beach", "sunset", "city", "rain"].map((name) => ({ name }));
const names = (chips: { name: string }[]) => chips.map((c) => c.name);

test("the row is the most used, in the order the server counted them", () => {
  assert.deepEqual(names(chipRow(top, [])), ["beach", "sunset", "city", "rain"]);
});

test("a picked tag comes first and is not offered twice", () => {
  assert.deepEqual(chipRow(top, ["city"]).slice(0, 2), [{ name: "city", on: true }, { name: "beach", on: false }]);
  assert.equal(chipRow(top, ["city"]).length, 4);
});

test("a tag found by searching is on the row even though hardly anything has it", () => {
  assert.deepEqual(names(chipRow(top, ["lighthouse"], 3)), ["lighthouse", "beach", "sunset"]);
});

test("everything picked stays on the row however many there are", () => {
  assert.equal(chipRow(top, ["a", "b", "c", "d"], 3).length, 4);
});

test("picking a tag again takes it off and leaves the others in order", () => {
  assert.deepEqual(toggleTag(["a", "b"], "c"), ["a", "b", "c"]);
  assert.deepEqual(toggleTag(["a", "b", "c"], "b"), ["a", "c"]);
});

test("underscores are read as spaces, except where they are a face", () => {
  assert.equal(tagLabel("long_hair"), "long hair");
  assert.equal(tagLabel("saber_(fate)"), "saber (fate)");
  assert.equal(tagLabel("^_^"), "^_^");
});
