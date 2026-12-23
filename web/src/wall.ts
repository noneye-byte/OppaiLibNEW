// The picture wall: a collage, every picture whole and at its own shape. Rows of one
// height each, and between them blocks where one picture stands as tall as two rows.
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

/** The widest and tallest a tile may be, set where a tile stops being something to press.
 *  Past them the whole picture is still shown, inside a tile of this shape (see `boxed`):
 *  these used to be close to square and to crop, which cut the sides off every panorama. */
const MIN_RATIO = 0.3;
const MAX_RATIO = 6;

type Shaped = { kind: string; width?: number; height?: number };

/** `seen` is the shape of the picture the tile was actually given, once it has loaded. It
 *  wins: a size recorded before a phone's quarter turn was read is on its side. */
export function tileRatio(m: Shaped, seen = 0): number {
  return Math.min(MAX_RATIO, Math.max(MIN_RATIO, trueRatio(m, seen)));
}

/** Whether a picture is too long or too tall for its tile, and is shown inside it. */
export function boxed(m: Shaped, seen = 0): boolean {
  const ratio = trueRatio(m, seen);
  return ratio < MIN_RATIO || ratio > MAX_RATIO;
}

/** Whether a picture that has just arrived is a different shape from the tile it was given,
 *  by more than the rounding of a thumbnail's last pixel. */
export function shapeDiffers(m: Shaped, seen: number, arrived: number): boolean {
  return arrived > 0 && Math.abs(arrived / trueRatio(m, seen) - 1) > 0.02;
}

function trueRatio(m: Shaped, seen: number): number {
  if (seen > 0) return seen;
  const own = m.width && m.height ? m.width / m.height : 0;
  return own > 0 ? own : KIND_RATIO[m.kind] ?? 1;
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
  /** Set when this is a block rather than a row: the first item stands the whole height,
   *  and the rest are in two rows beside it. */
  block?: WallBlock;
}

export interface WallBlock {
  /** Which side the tall picture is on. They alternate down the wall. */
  side: "left" | "right";
  heroWidth: number;
  /** The width of the two rows beside it. */
  besideWidth: number;
  /** The first item of the lower row; the upper one runs from start + 1 to here. */
  split: number;
  topHeight: number;
  bottomHeight: number;
}

/** The most pictures either row of a block may hold. */
const BLOCK_ROW_MAX = 5;
/** How far along the wall the choice of a block can look, the tall picture included. */
export const BLOCK_REACH = 1 + 2 * BLOCK_ROW_MAX;

/**
 * Finds a block starting at `start`: one picture beside two rows of the ones after it,
 * all of them whole.
 *
 * The three heights and two widths are not free. The tall picture is as high as the two
 * rows and the gap, both rows are as wide as each other, and everything together is as
 * wide as the wall, which leaves one answer for any way of dealing the pictures out. So
 * the ways are tried, and the one whose rows come nearest the usual height is taken; none
 * at all if every one of them would be a strip or a poster.
 */
function blockAt(
  ratios: readonly number[], start: number, width: number, target: number, gap: number, side: "left" | "right",
): WallRow | null {
  const hero = ratios[start];
  if (hero < 0.5 || hero > 1.8) return null;
  let best: { row: WallRow; off: number } | null = null;
  let topSum = 0;
  for (let a = 1; a <= BLOCK_ROW_MAX && start + 1 + a < ratios.length; a++) {
    topSum += ratios[start + a];
    let bottomSum = 0;
    for (let b = 1; b <= BLOCK_ROW_MAX && start + a + b < ratios.length; b++) {
      bottomSum += ratios[start + a + b];
      const k = 1 / topSum + 1 / bottomSum;
      const height = (gap + (width - gap) * k - (gap * (a - 1)) / topSum - (gap * (b - 1)) / bottomSum) / (1 + hero * k);
      const heroWidth = height * hero;
      const besideWidth = width - gap - heroWidth;
      if (besideWidth <= 0 || heroWidth > width * 0.68) continue;
      const topHeight = (besideWidth - gap * (a - 1)) / topSum;
      const bottomHeight = (besideWidth - gap * (b - 1)) / bottomSum;
      if (Math.min(topHeight, bottomHeight) < target * 0.62 || Math.max(topHeight, bottomHeight) > target * 1.45) continue;
      const off = Math.abs(topHeight - target) + Math.abs(bottomHeight - target);
      if (best && best.off <= off) continue;
      best = {
        off,
        row: {
          start, end: start + 1 + a + b, height, full: true,
          block: { side, heroWidth, besideWidth, split: start + 1 + a, topHeight, bottomHeight },
        },
      };
    }
  }
  return best?.row ?? null;
}

/**
 * Cuts a run of pictures into rows, with a block after every plain one.
 *
 * Greedy, and deliberately so: a row depends only on what came before it and a block on
 * at most the next few pictures, so when the next page of the library arrives everything
 * already on screen keeps its place and only the foot of the wall changes. A cleverer
 * balance would move pictures under the reader's eye.
 *
 * `mayLead` says whether the tile at an index may be the tall one of a block.
 */
export function layoutWall(
  ratios: readonly number[], width: number, target: number, gap = WALL_GAP, mayLead: (index: number) => boolean = () => true,
): WallRow[] {
  const rows: WallRow[] = [];
  if (width <= 0) return rows;
  let start = 0;
  let sum = 0;
  let side: "left" | "right" = "left";
  const heightOf = (ratioSum: number, count: number) => (width - gap * (count - 1)) / ratioSum;
  for (let i = 0; i < ratios.length; i++) {
    // At the start of a row, and the last thing hung was not a block.
    if (i === start && !rows[rows.length - 1]?.block && mayLead(i)) {
      const block = blockAt(ratios, i, width, target, gap, side);
      if (block) {
        rows.push(block);
        side = side === "left" ? "right" : "left";
        start = block.end;
        i = start - 1;
        continue;
      }
    }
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
