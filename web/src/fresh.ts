import type { FreshPick } from "./api.js";

/**
 * Why a video is in Fresh finds, in a few words under its title.
 *
 * The reason names a tag, and tags can be as explicit as the library is, so the safe
 * screen is told only that there was one (as with suggestionLine).
 */
export function freshLine(pick: FreshPick | undefined, safe: boolean): string {
  switch (pick?.why) {
    case "taste": return safe || !pick.tag ? "Close to what you like" : `Because you like ${pick.tag}`;
    case "new": return "New in your library";
    case "again": return "Worth another look";
    default: return "Not watched yet";
  }
}
