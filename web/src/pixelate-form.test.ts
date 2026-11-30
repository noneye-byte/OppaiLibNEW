import { test } from "node:test";
import assert from "node:assert/strict";

const { PIXELATE_DEFAULTS, pixelateFileName, pixelateOutput, previewZoom, readPixelateOptions } = await import("./pixelate-form.ts");

test("nothing stored reads as the defaults", () => {
  assert.deepEqual(readPixelateOptions(null), PIXELATE_DEFAULTS);
  assert.deepEqual(readPixelateOptions("8"), PIXELATE_DEFAULTS);
});

test("a stored cell is held to the server's ends and a palette to the ones offered", () => {
  assert.equal(readPixelateOptions({ size: 1 }).size, 2);
  assert.equal(readPixelateOptions({ size: 64 }).size, 32);
  assert.equal(readPixelateOptions({ size: 6.6 }).size, 7);
  assert.equal(readPixelateOptions({ palette: 17 }).palette, PIXELATE_DEFAULTS.palette);
  assert.equal(readPixelateOptions({ palette: 0 }).palette, 0);
});

test("the switches are kept only when they are switches", () => {
  const o = readPixelateOptions({ crisp: true, cells: "yes" });
  assert.equal(o.crisp, true);
  assert.equal(o.cells, false);
});

test("the result keeps the picture's size unless it is kept at one pixel a cell", () => {
  assert.deepEqual(pixelateOutput(832, 1216, { ...PIXELATE_DEFAULTS, size: 8 }), { cols: 104, rows: 152, width: 832, height: 1216 });
  assert.deepEqual(pixelateOutput(832, 1216, { ...PIXELATE_DEFAULTS, size: 8, cells: true }), { cols: 104, rows: 152, width: 104, height: 152 });
});

test("the grid is rounded down, as the server cuts it", () => {
  const out = pixelateOutput(100, 30, { ...PIXELATE_DEFAULTS, size: 8, cells: true });
  assert.equal(out.width, 12);
  assert.equal(out.height, 3);
});

test("a small result is drawn at a whole number of screen pixels a pixel", () => {
  assert.equal(previewZoom(104, 152, 500, 500), 3);
  assert.equal(previewZoom(10, 10, 15, 15), 1);
});

test("a result larger than the box is shrunk to fit", () => {
  assert.equal(previewZoom(1000, 500, 500, 500), 0.5);
});

test("a size the zoom cannot use draws at one to one", () => {
  assert.equal(previewZoom(0, 10, 100, 100), 1);
});

test("a download says what it was and how it was pixelated", () => {
  assert.equal(pixelateFileName("Picture 12", { size: 8, palette: 16, crisp: true, cells: true }), "picture-12-pixel-8px-16c-cells.png");
  assert.equal(pixelateFileName("  ", { size: 4, palette: 0, crisp: false, cells: false }), "picture-pixel-4px.png");
});
