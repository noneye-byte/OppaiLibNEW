// Links into a place in the app rather than to an item: `/?go=<where>`.
//
// Koko (the browser) lists all of OppaiLib in its menu, and each entry opens the web
// app here. The app had no addresses for its screens — the shell keeps the section in
// state, not in the URL — so the menu could only ever land on the overview. These are
// read once, at load, and taken off the address like `?open=<id>`, so a reload lands
// where the person has got to rather than back where the link pointed.
//
//   go=home | image | gif | video | game | comic | favorites | collections | browse
//      | chat | studio | settings
//   go=create-image | create-video   the image or video studio
//   go=add                           the library, with the Add media sheet open
//   go=game&face=itch|f95|updates    one of the Games section's other faces
//   go=settings&tab=<panel>          one panel of Settings (an admin-only one falls
//                                    back to the first panel for everyone else)
//
// Anything unknown is ignored rather than guessed at: a link from a newer Koko to an
// older OppaiLib should land on the overview, not on the wrong screen.

export type GoSection =
  | "home" | "image" | "gif" | "video" | "game" | "comic" | "favorites" | "collections"
  | "browse" | "chat" | "imagegen" | "studio" | "settings";

export interface GoLink {
  section: GoSection;
  mode?: "image" | "video";
  face?: "itch" | "f95" | "updates";
  tab?: string;
  upload?: boolean;
}

const PLAIN: readonly GoSection[] = [
  "home", "image", "gif", "video", "game", "comic", "favorites", "collections",
  "browse", "chat", "studio", "settings",
];
const FACES = ["itch", "f95", "updates"] as const;
export const SETTINGS_LINK_TABS = [
  "appearance", "account", "library", "scraping", "ai", "imagegen", "android", "launchy", "mcp",
  "storage", "privacy", "diagnostics", "about",
] as const;

/** Where `?go=` asks to go, or null when it is absent or names nowhere known. */
export function readGoLink(params: URLSearchParams): GoLink | null {
  const go = (params.get("go") ?? "").trim().toLowerCase();
  if (!go) return null;
  if (go === "create-image") return { section: "imagegen", mode: "image" };
  if (go === "create-video") return { section: "imagegen", mode: "video" };
  if (go === "add") return { section: "home", upload: true };
  if (!(PLAIN as readonly string[]).includes(go)) return null;
  const link: GoLink = { section: go as GoSection };
  if (go === "game") {
    const face = params.get("face");
    if ((FACES as readonly string[]).includes(face ?? "")) link.face = face as GoLink["face"];
  }
  if (go === "settings") {
    const tab = params.get("tab");
    if ((SETTINGS_LINK_TABS as readonly string[]).includes(tab ?? "")) link.tab = tab!;
  }
  return link;
}

/** The parameters readGoLink reads, so the caller can take exactly those off the address. */
export const GO_LINK_PARAMS = ["go", "face", "tab"] as const;
