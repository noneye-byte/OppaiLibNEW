// The shell's per-device choices, and the small questions about where a section sits.
//
// Kept out of library.ts so they can be tested: the shell is three thousand lines of
// component, and the answers here — what the dock lights for a screen, what a
// stored density of "xl" means — are the kind of thing that quietly goes wrong in one.
// Per device rather than per library, like the theme: a phone wants a denser grid than
// the television the same library is opened on.

/** How big the wall's tiles are. */
export type Density = "s" | "m" | "l";

/** The narrowest a grid column may be, per density, in CSS pixels. The collections are
 *  a grid; the walls ask wall.ts for a row height instead. */
export const DENSITY_MIN: Record<Density, number> = { s: 148, m: 210, l: 300 };

/** On a phone a minimum width is the wrong question — a column count is what a thumb
 *  feels — so each density is a number of columns there instead. */
export const DENSITY_PHONE_COLUMNS: Record<Density, number> = { s: 3, m: 2, l: 1 };

export const DENSITY_LABEL: Record<Density, string> = { s: "Small", m: "Medium", l: "Large" };

const DENSITY_KEY = "oppai_density";

/** A stored density, or medium for anything that is not one. */
export function parseDensity(value: unknown): Density {
  return value === "s" || value === "m" || value === "l" ? value : "m";
}

export function loadDensity(): Density {
  try {
    return parseDensity(localStorage.getItem(DENSITY_KEY));
  } catch {
    return "m";
  }
}

export function saveDensity(d: Density): void {
  try {
    localStorage.setItem(DENSITY_KEY, d);
  } catch {
    /* private mode / quota: the choice lasts the visit */
  }
}

/** What the dock lights for a section. Everything that is the library — its kinds,
 *  favourites and collections — is Library. The sources things are browsed in from are a
 *  place of their own beside it. Settings is none of them. */
export function dockPlaceFor(section: string): "library" | "browse" | "create" | "chat" | "" {
  if (section === "chat") return "chat";
  if (section === "browse") return "browse";
  if (section === "imagegen" || section === "studio") return "create";
  if (section === "settings") return "";
  return "library";
}

/** Whether a section is the library itself: the screens the search belongs to. */
export function isLibrarySection(section: string): boolean {
  return dockPlaceFor(section) === "library";
}

/** A count beside a word in the header, where a row of them has to stay narrow: 1,204
 *  is fine as it is, 12,400 reads better as 12.4k. */
export function compactCount(n: number): string {
  if (n < 10_000) return n.toLocaleString("en");
  if (n < 1_000_000) return `${(Math.floor(n / 100) / 10).toString()}k`;
  return `${(Math.floor(n / 100_000) / 10).toString()}M`;
}
