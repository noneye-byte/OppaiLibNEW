// The picture wall: rows of one height each, every picture at its own shape.
//
// Worked out here rather than left to a flex-wrap because a wrap cannot be asked where
// its rows end. The home wall hangs other rows between complete ones (what she
// suggests, what you were part-way through), the last row of what has loaded must not
// be stretched to a full width it does not have, and the month rail has to know which
// row is at the top. All three are questions about rows, so rows are what this returns.

import type { Density } from "./shell-prefs.js";

/** Gap between pictures, in CSS pixels. The stylesheet's --wall-gap is the same. */
export const WALL_GAP = 4;

/** A picture's shape, by kind, for an item whose size the server does not know. */
const KIND_RATIO: Record<string, number> = { image: 0.8, gif: 1, video: 16 / 9, game: 4 / 3, comic: 2 / 3 };

/** The widest and tallest a tile may be. A panorama at its own shape is a ribbon and a
 *  webtoon page a sliver, so past these the picture is cropped instead. */
const MIN_RATIO = 0.56;
const MAX_RATIO = 2.2;

export function tileRatio(m: { kind: string; width?: number; height?: number }): number {
  const own = m.width && m.height ? m.width / m.height : 0;
  const ratio = own > 0 ? own : KIND_RATIO[m.kind] ?? 1;
  return Math.min(MAX_RATIO, Math.max(MIN_RATIO, ratio));
}

/** How tall a row aims to be, per tile size. A phone asks for shorter rows, which is
 *  what puts two or three pictures across it rather than one. */
export function rowTarget(density: Density, width: number): number {
  if (width < 700) return { s: 104, m: 156, l: 250 }[density];
  return { s: 164, m: 244, l: 350 }[density];
}

export interface WallRow {
  /** The items in this row: from `start`, up to but not including `end`. */
  start: number;
  end: number;
  /** Row height in CSS pixels. */
  height: number;
  /** Whether the row reaches the right edge. Only the last one may not, and its tiles
   *  keep their own widths rather than being stretched across the space left over. */
  full: boolean;
}

/**
 * Cuts a run of pictures into rows.
 *
 * Greedy, and deliberately so: a row depends only on what came before it, so when the
 * next page of the library arrives every row already on screen keeps its pictures and
 * only the unfinished last one changes. A cleverer balance would move pictures under
 * the reader's eye.
 */
export function layoutWall(ratios: readonly number[], width: number, target: number, gap = WALL_GAP): WallRow[] {
  const rows: WallRow[] = [];
  if (width <= 0) return rows;
  let start = 0;
  let sum = 0;
  const heightOf = (ratioSum: number, count: number) => (width - gap * (count - 1)) / ratioSum;
  for (let i = 0; i < ratios.length; i++) {
    const count = i - start + 1;
    const withThis = heightOf(sum + ratios[i], count);
    if (withThis > target) {
      sum += ratios[i];
      continue;
    }
    // The row is full with this one in it, a little under the height asked for. It may
    // be nearer that height without it, in which case this picture starts the next row.
    const without = count > 1 ? heightOf(sum, count - 1) : Infinity;
    if (without - target < target - withThis) {
      rows.push({ start, end: i, height: without, full: true });
      start = i;
      sum = ratios[i];
      // One very wide picture can fill the next row by itself.
      if (heightOf(sum, 1) <= target) {
        rows.push({ start: i, end: i + 1, height: heightOf(sum, 1), full: true });
        start = i + 1;
        sum = 0;
      }
    } else {
      rows.push({ start, end: i + 1, height: withThis, full: true });
      start = i + 1;
      sum = 0;
    }
  }
  if (start < ratios.length) rows.push({ start, end: ratios.length, height: target, full: false });
  return rows;
}

/** A place on the month rail: a month, or a whole year once they are far enough back. */
export interface RailStop {
  label: string;
  /** "2026-12", or "2024" for a year. */
  key: string;
  /** How many items come before it, in the order the wall is in. */
  offset: number;
}

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/**
 * The month rail's stops, from the server's counts (newest month first).
 *
 * The most recent dozen months are named and everything older is by the year: a library
 * ten years deep would otherwise be a rail of a hundred and twenty words. An item with
 * no month (a row from before dates were kept) still counts towards the offsets.
 */
export function railStops(
  months: readonly { month: string; count: number }[],
  order: "newest" | "oldest" = "newest",
  named = 12,
): RailStop[] {
  const list = order === "newest" ? [...months] : [...months].reverse();
  const recent = new Set(months.slice(0, named).map((m) => m.month));
  const stops: RailStop[] = [];
  let offset = 0;
  for (const { month, count } of list) {
    const [year, number] = month.split("-");
    if (recent.has(month)) {
      stops.push({ label: MONTH_NAMES[Number(number) - 1] ?? month, key: month, offset });
    } else if (stops[stops.length - 1]?.key !== year) {
      stops.push({ label: year, key: year, offset });
    }
    offset += count;
  }
  return stops;
}

/** Which stop an item at this place in the list belongs to: the last one that starts at
 *  or before it. */
export function stopAt(stops: readonly RailStop[], index: number): RailStop | null {
  let found: RailStop | null = null;
  for (const stop of stops) {
    if (stop.offset > index) break;
    found = stop;
  }
  return found;
}
