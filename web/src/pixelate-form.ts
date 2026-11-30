// The gallery's Pixelate dialog, apart from its drawing.
//
// A gallery picture is made pixel art on the server (POST /api/imagegen/pixelate,
// backend/internal/pixelart): the grid is the one a pixel-art run is drawn on, so
// whatever is done after — a cutout put on its cells, a clip's cut — reads it back the
// same way (pixel-grid.ts's gridFor). What lives here is what the dialog decides for
// itself: what it remembers between pictures, what the result will measure, how big to
// show it so every cell is a whole number of screen pixels, and what a download is
// called. It imports nothing at run time, so its test runs under node by itself.

/** A cell's side, in the picture's pixels: the server's ends. */
export const PIXELATE_MIN = 2;
export const PIXELATE_MAX = 32;

/** The palettes offered; 0 leaves the colours be. */
export const PIXELATE_PALETTES = [0, 128, 64, 32, 16, 8, 4] as const;

export interface PixelateOptions {
  size: number;
  palette: number;
  /** Each cell its commonest colour rather than its average. */
  crisp: boolean;
  /** Kept at one pixel a cell, the size a sprite sheet wants. */
  cells: boolean;
}

export const PIXELATE_DEFAULTS: PixelateOptions = { size: 8, palette: 32, crisp: false, cells: false };

/** Options as some stored copy of them says, each field held to what the dialog offers
    and the default for anything else: localStorage is whatever an older page wrote. */
export function readPixelateOptions(v: unknown): PixelateOptions {
  const o = (v && typeof v === "object" ? v : {}) as Record<string, unknown>;
  const size = typeof o.size === "number" && Number.isFinite(o.size)
    ? Math.min(PIXELATE_MAX, Math.max(PIXELATE_MIN, Math.round(o.size)))
    : PIXELATE_DEFAULTS.size;
  const palette = typeof o.palette === "number" && (PIXELATE_PALETTES as readonly number[]).includes(o.palette)
    ? o.palette
    : PIXELATE_DEFAULTS.palette;
  return {
    size,
    palette,
    crisp: typeof o.crisp === "boolean" ? o.crisp : PIXELATE_DEFAULTS.crisp,
    cells: typeof o.cells === "boolean" ? o.cells : PIXELATE_DEFAULTS.cells,
  };
}

/** What a width×height picture comes out as: its grid — pixel-grid.ts's gridFor, the
    server's int(width/size) — and the size of the result, the picture's own or the
    grid's at one pixel a cell. */
export function pixelateOutput(width: number, height: number, o: PixelateOptions) {
  const cols = Math.max(1, Math.trunc(width / o.size)), rows = Math.max(1, Math.trunc(height / o.size));
  return o.cells ? { cols, rows, width: cols, height: rows } : { cols, rows, width, height };
}

/**
 * How many screen pixels to draw each of the result's pixels with inside a box: a
 * whole number when it is smaller than the box, so no cell is drawn a pixel wider than
 * the one beside it — which at one pixel a cell is every cell. A result larger than
 * the box is shrunk to fit, where whole numbers are no longer possible.
 */
export function previewZoom(width: number, height: number, boxWidth: number, boxHeight: number): number {
  if (width <= 0 || height <= 0 || boxWidth <= 0 || boxHeight <= 0) return 1;
  const fit = Math.min(boxWidth / width, boxHeight / height);
  return fit >= 1 ? Math.floor(fit) : fit;
}

/** A download's name: what it was, and how it was pixelated. */
export function pixelateFileName(label: string, o: PixelateOptions): string {
  const base = label.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "picture";
  const parts = [base, `pixel-${o.size}px`];
  if (o.palette) parts.push(`${o.palette}c`);
  if (o.cells) parts.push("cells");
  return `${parts.join("-")}.png`;
}
