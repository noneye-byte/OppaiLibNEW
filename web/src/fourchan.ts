// What the 4chan screen works out before it draws anything: which board a scrap of text
// means, how a board is ordered, who answered whom, and how threads are dealt into
// columns. Kept apart from the element so each can be tested without one.

import type { SourceComment, SourceItem } from "./api.js";

/** What someone typed or pasted into the box: a board, a thread on one, or neither. */
export type FourChanPlace = { board: string; thread?: number };

/** Every board there is, as of December 2026. One the list has missed still opens, written
 *  with its slashes. */
const BOARDS = new Set(("3 a aco adv an b bant biz c cgl ck cm co d diy e f fa fit g gd gif h hc his hm hr i ic int j jp k "
  + "lgbt lit m mlp mu n news o out p po pol pw qa qst r r9k s s4s sci soc sp t tg toy trash trv tv u v vg vip vm vmg vp "
  + "vr vrpg vst vt w wg wsg wsr x xs y").split(" "));

/**
 * Reads the ways people write a place on 4chan: "/b/", "b", a board's address, a thread's
 * address (with a post on the end or without), or this app's own "b:t123".
 *
 * The same box searches, so a word with no slashes is a board only when there is a board
 * called that: "sky" is something to look for, and "wg" is somewhere to go.
 */
export function parsePlace(raw: string, known: readonly string[] = []): FourChanPlace | null {
  const text = raw.trim();
  const thread = text.match(/^(?:https?:\/\/)?boards\.4chan(?:nel)?\.org\/([a-z0-9]+)\/(?:thread\/)?(\d+)/i)
    ?? text.match(/^\/?([a-z0-9]{1,5})\/(?:thread\/)?(\d+)\/?$/i)
    ?? text.match(/^([a-z0-9]{1,5}):t?(\d+)$/i);
  if (thread) return { board: thread[1].toLowerCase(), thread: Number(thread[2]) };
  const board = text.match(/^(?:https?:\/\/)?boards\.4chan(?:nel)?\.org\/([a-z0-9]+)\/?(?:catalog)?$/i)
    ?? text.match(/^\/([a-z0-9]{1,5})\/?$/i);
  if (board) return { board: board[1].toLowerCase() };
  const word = text.toLowerCase();
  if (known.includes(word) || BOARDS.has(word)) return { board: word };
  return null;
}

export type BoardSort = "active" | "replies" | "files" | "new";

export const BOARD_SORTS: { id: BoardSort; label: string; title: string }[] = [
  { id: "active", label: "Active", title: "Last posted in first" },
  { id: "replies", label: "Most replies", title: "Most posts first" },
  { id: "files", label: "Most files", title: "Most pictures and videos first" },
  { id: "new", label: "Newest", title: "Started most recently first" },
];

/** A board in an order. The site's own is by last post, so that one is left as it came,
 *  pinned threads at the end and all. */
export function sortThreads(threads: readonly SourceItem[], sort: BoardSort): SourceItem[] {
  if (sort === "active") return [...threads];
  const by: Record<Exclude<BoardSort, "active">, (t: SourceItem) => number> = {
    replies: (t) => t.replies ?? 0,
    files: (t) => t.count ?? 0,
    new: (t) => t.posted ?? t.postNo ?? 0,
  };
  return [...threads].sort((a, b) => by[sort](b) - by[sort](a));
}

/** Every word somewhere in what is given, in any order and any case. */
export function matches(words: string, ...parts: (string | number | undefined)[]): boolean {
  const text = parts.filter((p) => p !== undefined).join(" ").toLowerCase();
  return words.toLowerCase().split(/\s+/).every((w) => text.includes(w));
}

/** Who answered each post: the posts that quote it, in order. The site shows these under a
 *  post, and they are the only way to follow a conversation forwards. */
export function answers(posts: readonly SourceComment[]): Map<number, number[]> {
  const out = new Map<number, number[]>();
  for (const post of posts) {
    for (const quoted of post.quotes ?? []) {
      const list = out.get(quoted);
      if (list) list.push(post.no);
      else out.set(quoted, [post.no]);
    }
  }
  return out;
}

/** "just now", "12m", "5h", "3d": how long ago, in as few letters as a tile has room for. */
export function ago(unix: number | undefined, now = Date.now()): string {
  if (!unix) return "";
  const minutes = Math.floor((now / 1000 - unix) / 60);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m`;
  if (minutes < 60 * 24) return `${Math.floor(minutes / 60)}h`;
  return `${Math.floor(minutes / 60 / 24)}d`;
}

/** A thread's title and the words under it. An opening post with no subject is titled by
 *  its first words, which should not then be read out again. */
export function threadWords(thread: SourceItem): { title: string; text: string } {
  const text = (thread.text ?? "").trim();
  const flat = text.replace(/\s+/g, " ");
  const title = thread.title.replace(/…$/, "").trim();
  return flat && flat.startsWith(title) ? { title: "", text } : { title: thread.title, text };
}

/** Which column each thing goes in: the shortest so far, so what comes first is at the
 *  top and the foot is as level as it can be. */
export function dealColumns(heights: readonly number[], columns: number): number[][] {
  const out: number[][] = Array.from({ length: Math.max(1, columns) }, () => []);
  const tall = out.map(() => 0);
  heights.forEach((height, i) => {
    let to = 0;
    for (let c = 1; c < tall.length; c++) if (tall[c] < tall[to] - 0.5) to = c;
    out[to].push(i);
    tall[to] += height;
  });
  return out;
}
