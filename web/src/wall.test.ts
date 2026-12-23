import { test } from "node:test";
import assert from "node:assert/strict";
import { BLOCK_REACH, boxed, layoutWall, railStops, rowTarget, shapeDiffers, stopAt, tileRatio, WALL_GAP } from "./wall.ts";

const mixed = [1.78, 0.8, 1, 0.67, 1.78, 1.5, 0.8, 0.8, 1.33, 1.78, 0.56, 2.2, 1, 0.8, 1.6, 0.75];

const total = (ratios: number[]) => ratios.reduce((a, b) => a + b, 0);
const near = (a: number, b: number, what: string) => assert.ok(Math.abs(a - b) < 0.001, `${what}: ${a} is not ${b}`);
/** Any order of the same shapes, for the layouts one order would never reach. */
const shuffled = (seed: number) => Array.from({ length: 90 }, (_, i) => mixed[(i * 7 + seed * (i % 5) + seed) % mixed.length]);

test("every picture is hung whole: each row and block fills the wall exactly", () => {
  let blocks = 0;
  for (const width of [360, 820, 1370, 2500]) {
    for (let seed = 0; seed < 12; seed++) {
      const wall = shuffled(seed);
      for (const row of layoutWall(wall, width, width < 700 ? 156 : 244)) {
        if (!row.full) continue;
        const across = (from: number, to: number, height: number) =>
          total(wall.slice(from, to)) * height + WALL_GAP * (to - from - 1);
        if (!row.block) {
          near(across(row.start, row.end, row.height), width, "row");
          continue;
        }
        blocks++;
        const b = row.block;
        near(b.heroWidth, wall[row.start] * row.height, "the tall picture's shape");
        near(b.heroWidth + WALL_GAP + b.besideWidth, width, "block");
        near(across(row.start + 1, b.split, b.topHeight), b.besideWidth, "upper row");
        near(across(b.split, row.end, b.bottomHeight), b.besideWidth, "lower row");
        near(b.topHeight + WALL_GAP + b.bottomHeight, row.height, "heights");
      }
    }
  }
  assert.ok(blocks > 40, `only ${blocks} blocks`);
});

test("blocks take turns with plain rows and change sides down the wall", () => {
  const rows = layoutWall(shuffled(3), 1370, 244);
  const sides = rows.flatMap((r) => (r.block ? [r.block.side] : []));
  assert.ok(sides.length >= 3);
  sides.forEach((side, i) => assert.equal(side, i % 2 ? "right" : "left"));
  rows.forEach((r, i) => assert.ok(!(r.block && rows[i - 1]?.block), "two blocks together"));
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

test("another page of pictures changes only the foot of the wall", () => {
  for (let seed = 0; seed < 12; seed++) {
    const first = shuffled(seed);
    const before = layoutWall(first, 1370, 244);
    const after = layoutWall([...first, ...shuffled(seed + 1)], 1370, 244);
    const settled = before.filter((r) => r.start + BLOCK_REACH <= first.length && r.full);
    assert.ok(settled.length > 3);
    assert.deepEqual(after.slice(0, settled.length), settled);
  }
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

test("a picture keeps its shape, and one too long for a tile is shown whole inside it", () => {
  assert.equal(tileRatio({ kind: "image", width: 1500, height: 1000 }), 1.5);
  assert.equal(tileRatio({ kind: "image", width: 4000, height: 1000 }), 4);
  assert.ok(!boxed({ kind: "image", width: 4000, height: 1000 }));
  assert.equal(tileRatio({ kind: "image", width: 9000, height: 1000 }), 6);
  assert.ok(boxed({ kind: "image", width: 9000, height: 1000 }));
  assert.equal(tileRatio({ kind: "comic", width: 800, height: 9000 }), 0.3);
  assert.ok(boxed({ kind: "comic", width: 800, height: 9000 }));
});

test("the shape of the picture that arrived beats the size on record", () => {
  assert.equal(tileRatio({ kind: "image", width: 4000, height: 3000 }, 0.75), 0.75);
  assert.equal(tileRatio({ kind: "comic" }, 0.7), 0.7);
});

test("a thumbnail a pixel off its original is not a reason to hang the wall again", () => {
  const photo = { kind: "image", width: 1921, height: 1080 };
  assert.ok(!shapeDiffers(photo, 0, 640 / 360));
  assert.ok(shapeDiffers(photo, 0, 1080 / 1921));
  assert.ok(!shapeDiffers(photo, 1080 / 1921, 360 / 640));
  assert.ok(!shapeDiffers(photo, 0, NaN));
});

test("an item with no known size takes its kind's shape", () => {
  assert.equal(tileRatio({ kind: "video" }), 16 / 9);
  assert.equal(tileRatio({ kind: "image", width: 0, height: 0 }), 0.8);
});

const months = [
  { month: "2026-12", count: 10 }, { month: "2026-10", count: 5 },
  { month: "2025-06", count: 7 }, { month: "2025-01", count: 1 }, { month: "2024-03", count: 2 },
];

test("a tile that may not lead is never the tall one, and nothing is left out for it", () => {
  const ratios = shuffled(3);
  for (const row of layoutWall(ratios, 1370, 244, WALL_GAP, () => false)) assert.equal(row.block, undefined);
  const led = layoutWall(ratios, 1370, 244, WALL_GAP, (i) => i % 2 === 1);
  for (const row of led) if (row.block) assert.equal(row.start % 2, 1);
  assert.deepEqual(led.flatMap((r) => Array.from({ length: r.end - r.start }, (_, n) => r.start + n)), ratios.map((_, i) => i));
});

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
