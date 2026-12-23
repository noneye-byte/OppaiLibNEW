import { test } from "node:test";
import assert from "node:assert/strict";
import { layoutWall, railStops, rowTarget, stopAt, tileRatio, WALL_GAP } from "./wall.ts";

const mixed = [1.78, 0.8, 1, 0.67, 1.78, 1.5, 0.8, 0.8, 1.33, 1.78, 0.56, 2.2, 1, 0.8, 1.6, 0.75];

test("every full row is exactly as wide as the wall", () => {
  for (const width of [360, 820, 1370, 2500]) {
    for (const row of layoutWall(mixed, width, 244)) {
      if (!row.full) continue;
      const sum = mixed.slice(row.start, row.end).reduce((a, b) => a + b, 0);
      const across = sum * row.height + WALL_GAP * (row.end - row.start - 1);
      assert.ok(Math.abs(across - width) < 0.001, `${across} is not ${width}`);
    }
  }
});

test("the rows hold every picture once, in order", () => {
  const rows = layoutWall(mixed, 1370, 244);
  let next = 0;
  for (const row of rows) {
    assert.equal(row.start, next);
    assert.ok(row.end > row.start);
    next = row.end;
  }
  assert.equal(next, mixed.length);
});

test("another page of pictures changes only the unfinished last row", () => {
  const before = layoutWall(mixed, 1370, 244);
  const after = layoutWall([...mixed, 1.2, 0.8, 1.78, 1, 1], 1370, 244);
  assert.ok(!before[before.length - 1].full);
  assert.deepEqual(after.slice(0, before.length - 1), before.slice(0, -1));
});

test("a last row that does not reach the edge keeps the height asked for", () => {
  const rows = layoutWall([0.8, 0.8], 1370, 244);
  assert.deepEqual(rows, [{ start: 0, end: 2, height: 244, full: false }]);
});

test("a wide picture on a phone takes a row to itself rather than being squeezed", () => {
  const rows = layoutWall([2.2, 0.8, 0.8, 0.8], 200, 156);
  assert.equal(rows[0].end, 1);
  assert.ok(rows[0].full);
});

test("nothing is laid out before the wall has a width", () => {
  assert.deepEqual(layoutWall(mixed, 0, 244), []);
});

test("a phone's rows are shorter, and a bigger tile size is a taller row", () => {
  assert.ok(rowTarget("m", 390) < rowTarget("m", 1400));
  assert.ok(rowTarget("s", 1400) < rowTarget("m", 1400));
  assert.ok(rowTarget("m", 1400) < rowTarget("l", 1400));
});

test("a picture keeps its shape unless it is a ribbon or a sliver", () => {
  assert.equal(tileRatio({ kind: "image", width: 1500, height: 1000 }), 1.5);
  assert.equal(tileRatio({ kind: "image", width: 9000, height: 1000 }), 2.2);
  assert.equal(tileRatio({ kind: "comic", width: 800, height: 9000 }), 0.56);
});

test("an item with no known size takes its kind's shape", () => {
  assert.equal(tileRatio({ kind: "video" }), 16 / 9);
  assert.equal(tileRatio({ kind: "image", width: 0, height: 0 }), 0.8);
});

const months = [
  { month: "2026-12", count: 10 }, { month: "2026-10", count: 5 },
  { month: "2025-06", count: 7 }, { month: "2025-01", count: 1 }, { month: "2024-03", count: 2 },
];

test("the rail names recent months and gives older ones by the year", () => {
  assert.deepEqual(railStops(months, "newest", 2), [
    { label: "Dec", key: "2026-12", offset: 0 },
    { label: "Oct", key: "2026-10", offset: 10 },
    { label: "2025", key: "2025", offset: 15 },
    { label: "2024", key: "2024", offset: 23 },
  ]);
});

test("a wall sorted oldest first counts its offsets from the other end", () => {
  const stops = railStops(months, "oldest", 2);
  assert.deepEqual(stops.map((s) => [s.key, s.offset]), [["2024", 0], ["2025", 2], ["2026-10", 10], ["2026-12", 15]]);
});

test("the rail lights the stop the top of the wall is in", () => {
  const stops = railStops(months, "newest", 2);
  assert.equal(stopAt(stops, 0)?.key, "2026-12");
  assert.equal(stopAt(stops, 9)?.key, "2026-12");
  assert.equal(stopAt(stops, 10)?.key, "2026-10");
  assert.equal(stopAt(stops, 200)?.key, "2024");
  assert.equal(stopAt([], 3), null);
});
