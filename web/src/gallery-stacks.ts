// Stacks in the studio's gallery.
//
// An upscale, a face fix, a repaint, a pixel copy, a cut-out and a clip are each kept
// as a version of the picture they were made from, and the grid shows that picture
// once for all of them (backend db/gen_stacks.go). The grid's tiles are originals; the
// viewer can show a version that has no tile of its own, so where it sits on the grid
// is where its original does.

import type { GalleryImage } from "./api.js";

type Stacked = Pick<GalleryImage, "name" | "source" | "derived" | "kind" | "upscaled">;

const LABELS: Record<string, string> = {
  upscale: "Upscaled",
  faces: "Fixed",
  inpaint: "Repainted",
  pixelate: "Pixel art",
  cutout: "Cut out",
  animate: "Clip",
  "clip-upscale": "Clip · upscaled",
  "clip-cutout": "Clip · cut out",
};

/** What one item of a stack is, said under its thumbnail in the viewer. */
export function versionLabel(item: Stacked): string {
  if (!item.source) return "Original";
  const label = LABELS[item.derived ?? ""];
  if (label) return label;
  // A kind a newer server names that this client does not: say what can be seen.
  if (item.kind === "video") return "Clip";
  return item.upscaled ? "Upscaled" : "Version";
}

/** The mark on a tile with versions: how many more there are behind it. */
export function versionsBadge(n: number | undefined): string {
  return n && n > 0 ? `+${n}` : "";
}

/** "3 versions", for a tooltip or a confirm. */
export function versionsCount(n: number): string {
  return n === 1 ? "1 version" : `${n} versions`;
}

/** The grid index an item is shown at: its own tile, or for a version its original's
    — the tile it was opened from. -1 when neither is loaded. */
export function tileIndex(items: readonly Pick<GalleryImage, "name">[], item: Pick<GalleryImage, "name" | "source"> | null | undefined): number {
  if (!item) return -1;
  const own = items.findIndex((i) => i.name === item.name);
  if (own >= 0 || !item.source) return own;
  return items.findIndex((i) => i.name === item.source);
}

/** The tiles a set of names stands on: each name's own, or its original's when it is
    a version. A version moved or deleted takes its stack's tile off a folder with it. */
export function tileNames(names: readonly string[], stack: readonly Stacked[]): Set<string> {
  const out = new Set<string>();
  for (const name of names) {
    out.add(stack.find((i) => i.name === name)?.source || name);
  }
  return out;
}

/** What to show after an item leaves its stack (deleted, or moved to the library): the
    stack's next original — the oldest version, when the original itself went — else
    nothing, when it stood alone. */
export function afterLeaving<T extends Stacked>(stack: readonly T[], gone: string): T | undefined {
  const rest = stack.filter((i) => i.name !== gone);
  if (!rest.length) return undefined;
  const first = rest[0];
  // The original went: the oldest version is the stack's original now.
  return stack[0]?.name === gone ? { ...first, source: undefined } : first;
}
