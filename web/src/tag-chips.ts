/**
 * The tags over a kind's wall: which are offered as chips, and what picking one does.
 *
 * The row has the tags most used in that kind and a menu that searches the rest. Several
 * can be on at once, and a picture must then carry all of them.
 */

/** Past this many the row is a paragraph; the menu has the others. */
export const CHIPS_SHOWN = 24;

export interface TagChip {
  name: string;
  on: boolean;
}

/** A tag as it is read: the tagger writes long_hair. One that is all underscores and
 *  punctuation (^_^) is a face, and is left as it was drawn. */
export function tagLabel(name: string): string {
  return /[a-z0-9]_[a-z0-9(]/i.test(name) ? name.replaceAll("_", " ") : name;
}

/**
 * The row: what is picked first, then the most used of the rest.
 *
 * A tag found through the menu may be nowhere near the most used, and one that has been
 * picked and is not on screen is a wall of eleven pictures with no sign of why.
 */
export function chipRow(top: readonly { name: string }[], picked: readonly string[], most = CHIPS_SHOWN): TagChip[] {
  const on = new Set(picked);
  const rest = top.filter((t) => !on.has(t.name)).slice(0, Math.max(0, most - on.size));
  return [...picked.map((name) => ({ name, on: true })), ...rest.map((t) => ({ name: t.name, on: false }))];
}

/** Puts a tag on or takes it off, keeping the order they were picked in. */
export function toggleTag(picked: readonly string[], name: string): string[] {
  return picked.includes(name) ? picked.filter((t) => t !== name) : [...picked, name];
}
