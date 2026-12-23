// What the Image studio's desk offers without opening anything: the shapes a picture can
// be, at the size the chosen model was taught at.
//
// Seven presets in two families sat in Settings, named "Portrait" and "XL Portrait", and
// picking the wrong family is the commonest way to get a bad picture out of a good model:
// an SDXL checkpoint at 512 draws mush, an SD 1.5 one at 1216 draws two of everybody. The
// model says which family it is, so the desk shows that one, and the size it is really
// set to whenever that is neither.

export interface DeskShape {
  label: string;
  w: number;
  h: number;
}

/** The size presets (gen-options.ts), handed in: the SDXL family is the "XL" ones. */
type Preset = Readonly<DeskShape>;

/** Whether a model of this base works at about 512 pixels. Null when its file never said. */
export function smallModel(base: string | undefined): boolean | null {
  const b = (base ?? "").trim();
  if (!b || b === "?" || /^unknown$/i.test(b)) return null;
  return /\b(sd|stable diffusion)[ ._-]*v?[12]\b|\b(1\.[45]|2\.[01])\b/i.test(b);
}

/**
 * The shapes to offer. A model that doesn't say what it is gets the family of the size
 * already set, which is right for someone who has been using it.
 */
export function deskShapes(presets: readonly Preset[], base: string | undefined, width: number, height: number): DeskShape[] {
  const small = smallModel(base) ?? Math.max(width, height) < 1024;
  const shapes = presets.filter((r) => r.label.startsWith("XL ") !== small)
    .map((r) => ({ label: r.label.replace(/^XL /, ""), w: r.w, h: r.h }));
  // Lit, and first: a size typed in by hand, or kept from another model, is the one the
  // next picture will really be, and a row with nothing lit reads as nothing chosen.
  if (!shapes.some((s) => s.w === width && s.h === height)) shapes.unshift({ label: "Yours", w: width, h: height });
  return shapes;
}

/** A shape as a glyph that fits a square box, for the tile it is picked with. */
export function shapeGlyph(s: { w: number; h: number }, box: number): { width: number; height: number } {
  const k = box / Math.max(1, s.w, s.h);
  return { width: Math.max(4, Math.round(s.w * k)), height: Math.max(4, Math.round(s.h * k)) };
}
