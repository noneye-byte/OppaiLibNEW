import { test } from "node:test";
import assert from "node:assert/strict";
import { deskShapes, shapeGlyph, smallModel } from "./image-desk.ts";
import { RESOLUTIONS } from "./gen-options.ts";

test("an SDXL model is offered its own sizes, without the prefix", () => {
  const shapes = deskShapes(RESOLUTIONS, "Illustrious", 832, 1216);
  assert.deepEqual(shapes.map((s) => s.label), ["Portrait", "Square", "Landscape"]);
  assert.deepEqual(shapes[0], { label: "Portrait", w: 832, h: 1216 });
});

test("an SD 1.5 model is offered the small ones", () => {
  assert.ok(deskShapes(RESOLUTIONS, "SD 1.5", 512, 768).every((s) => Math.max(s.w, s.h) < 1024));
});

test("a model that never says what it is keeps the family of the size in use", () => {
  assert.ok(deskShapes(RESOLUTIONS, "", 1024, 1024).some((s) => s.w === 832));
  assert.ok(!deskShapes(RESOLUTIONS, undefined, 512, 512).some((s) => s.w === 832));
  assert.ok(!deskShapes(RESOLUTIONS, "?", 512, 512).some((s) => s.w === 832));
});

test("a size that is none of them is shown as yours, and first", () => {
  assert.deepEqual(deskShapes(RESOLUTIONS, "SDXL", 512, 768)[0], { label: "Yours", w: 512, h: 768 });
});

test("SDXL and SD 3 are not mistaken for the small families", () => {
  assert.equal(smallModel("SDXL 1.0"), false);
  assert.equal(smallModel("SD 3.5"), false);
  assert.equal(smallModel("SD 2.1"), true);
  assert.equal(smallModel("SD1"), true);
});

test("a glyph fits its box and never vanishes", () => {
  assert.deepEqual(shapeGlyph({ w: 512, h: 768 }, 30), { width: 20, height: 30 });
  assert.equal(shapeGlyph({ w: 64, h: 2048 }, 30).width, 4);
});
