// What Settings holds and where, apart from the screen that draws it.
//
// There are sixty-odd settings on thirteen pages, and the way to one used to be to know
// which page it had been filed under. This is the list the search box looks through, and
// the pages the rail is drawn from. It is written by hand rather than read off the panels
// because a panel is only drawn once it is open; the test beside it fails when a name here
// is no longer a name on the screen.

export type SettingsTab =
  | "appearance" | "account" | "library" | "scraping" | "ai" | "imagegen" | "android" | "launchy" | "mcp"
  | "storage" | "privacy" | "diagnostics" | "about";

/** A page's parts, for the pages that are several things. One is shown at a time. */
export type SettingsPart = "tagging" | "describing" | "pictures" | "video" | "civitai" | "training";

export interface SettingsPage {
  id: SettingsTab;
  label: string;
  icon: string;
  group: string;
  /** What is on it, in a line: under its title, and beside its name in the phone's list. */
  about: string;
  /** Written back to the server by an admin, so read-only for everyone else. */
  server?: boolean;
  /** Hidden from everyone else rather than shown and refused. */
  adminOnly?: boolean;
  parts?: readonly { id: SettingsPart; label: string }[];
}

/**
 * The pages, grouped by what a setting is about rather than by where it is stored.
 *
 * "Image generation → Video" and the rest are the paths the app's own messages send people
 * down, on the server and on the phone, so a page or a part keeps its name.
 */
export const SETTINGS_PAGES: readonly SettingsPage[] = [
  { id: "appearance", label: "Appearance", icon: "palette", group: "You", about: "Theme, colours and how comics are shown. Kept on this device." },
  { id: "account", label: "Account", icon: "account_circle", group: "You", about: "Your password and passkeys." },
  { id: "library", label: "Library", icon: "inventory_2", group: "Library", about: "How much there is, by kind." },
  { id: "scraping", label: "Import & scraping", icon: "travel_explore", group: "Library", server: true, about: "How OppaiLib behaves toward the sites you save from." },
  {
    id: "ai", label: "Tagging & descriptions", icon: "smart_toy", group: "AI", server: true, about: "What is written about your pictures, all of it on your own machines.",
    parts: [{ id: "tagging", label: "Tagging" }, { id: "describing", label: "Descriptions" }],
  },
  {
    id: "imagegen", label: "Image generation", icon: "auto_awesome", group: "AI", server: true, about: "The generators behind Create and Libby's pictures. Prompts stay on your network.",
    parts: [
      { id: "pictures", label: "Pictures" }, { id: "video", label: "Video" },
      { id: "civitai", label: "Civitai" }, { id: "training", label: "LoRA training" },
    ],
  },
  { id: "android", label: "Android app", icon: "android", group: "Apps", about: "The phone app, straight from this server." },
  // Linking is per user (the key is yours), and the page is mostly the PC's live state,
  // which everyone signed in may look at and act on.
  { id: "launchy", label: "Launchy", icon: "sports_esports", group: "Apps", about: "The game launcher on your PC." },
  { id: "mcp", label: "MCP clients", icon: "key", group: "Apps", about: "Let another assistant read your shelves." },
  // Not admin-only: "why did my upload fail" is a question the person uploading needs
  // answered.
  { id: "storage", label: "Storage", icon: "hard_drive", group: "Server", about: "Where things are kept, and how much room is left." },
  // Incognito is not a preference: it changes what this host answers to everyone,
  // including people who never sign in.
  { id: "privacy", label: "Privacy", icon: "visibility_off", group: "Server", server: true, adminOnly: true, about: "What this server says it is. Every browser and device sees it." },
  // The snapshot names every route and every third-party host this install talks to.
  { id: "diagnostics", label: "Diagnostics", icon: "speed", group: "Server", adminOnly: true, about: "Where the server's time goes. Nothing here is sent anywhere." },
  { id: "about", label: "About", icon: "info", group: "Server", about: "The running build. Set by environment variables, so changing them needs a restart." },
];

export interface SettingEntry {
  tab: SettingsTab;
  part?: SettingsPart;
  /** The setting's name as the panel writes it, which is also how it is found there. */
  label: string;
  /** What else someone might call it. */
  words?: string;
}

const SETTINGS: readonly SettingEntry[] = [
  { tab: "appearance", label: "Theme", words: "dark light system mode" },
  { tab: "appearance", label: "Colours", words: "colors palette accent material you" },
  { tab: "appearance", label: "Palette style", words: "tonal vibrant expressive" },
  { tab: "appearance", label: "Comic page size", words: "reader fit width" },
  { tab: "account", label: "Password", words: "change sign in login" },
  { tab: "account", label: "Passkeys", words: "fingerprint face pin sign in login" },
  { tab: "scraping", label: "Respect robots.txt", words: "crawl" },
  { tab: "scraping", label: "Delay between requests", words: "rate limit slow" },
  { tab: "scraping", label: "User agent", words: "browser" },
  { tab: "scraping", label: "Rule34.xxx API", words: "key user id" },
  { tab: "scraping", label: "F95zone", words: "login games" },
  { tab: "ai", part: "tagging", label: "Enable auto-tagging", words: "tags ai" },
  { tab: "ai", part: "tagging", label: "Tag on import", words: "upload automatic" },
  { tab: "ai", part: "tagging", label: "Minimum confidence", words: "score threshold tags" },
  { tab: "ai", part: "tagging", label: "Maximum tags per item", words: "limit" },
  { tab: "ai", part: "describing", label: "Vision model", words: "description caption ollama llava qwen api key" },
  { tab: "ai", part: "describing", label: "Describe on import", words: "caption automatic" },
  { tab: "ai", part: "describing", label: "Describe what has none", words: "backfill caption" },
  { tab: "imagegen", part: "pictures", label: "Draw pictures with ComfyUI", words: "generator" },
  { tab: "imagegen", part: "pictures", label: "Generator", words: "automatic1111 a1111 forge invokeai url address" },
  { tab: "imagegen", part: "pictures", label: "Automatic1111 models folder", words: "checkpoints loras path" },
  { tab: "imagegen", part: "pictures", label: "Forge Neo models folder", words: "checkpoints loras path" },
  { tab: "imagegen", part: "pictures", label: "Transfer models", words: "move copy checkpoints loras vae" },
  { tab: "imagegen", part: "pictures", label: "Test everything", words: "check generator connection" },
  { tab: "imagegen", part: "video", label: "ComfyUI", words: "address url clips wan" },
  { tab: "imagegen", part: "video", label: "Give clips the whole card", words: "vram memory gpu unload" },
  { tab: "imagegen", part: "video", label: "Cut clips' backgrounds in ComfyUI", words: "rmbg background removal" },
  { tab: "imagegen", part: "video", label: "Wan models folder", words: "install diffusion unet" },
  { tab: "imagegen", part: "video", label: "Checkpoints folder", words: "install" },
  { tab: "imagegen", part: "video", label: "LoRA folder", words: "install" },
  { tab: "imagegen", part: "video", label: "VAE folder", words: "install" },
  { tab: "imagegen", part: "video", label: "From a picture", words: "image to video i2v wan model workflow steps cfg" },
  { tab: "imagegen", part: "video", label: "From words", words: "text to video t2v wan model workflow" },
  { tab: "imagegen", part: "video", label: "Test ComfyUI", words: "check connection" },
  { tab: "imagegen", part: "civitai", label: "Civitai API", words: "key token models" },
  { tab: "imagegen", part: "training", label: "Trainer", words: "lora train token" },
  { tab: "android", label: "Install on a phone", words: "apk download app" },
  { tab: "launchy", label: "Link Launchy", words: "pc launcher games pair" },
  { tab: "mcp", label: "New key", words: "claude api tools" },
  { tab: "storage", label: "Reclaim space", words: "disk full clean up temp" },
  { tab: "privacy", label: "Appear as a Nextcloud instance", words: "incognito disguise hide" },
  { tab: "about", label: "Version", words: "build update" },
  { tab: "about", label: "Session length", words: "sign out login" },
];

/** The pages this person can open. */
export function pagesFor(isAdmin: boolean): SettingsPage[] {
  return SETTINGS_PAGES.filter((page) => !page.adminOnly || isAdmin);
}

/** Where a setting is, in words. */
export function settingPlace(entry: SettingEntry): string {
  const page = SETTINGS_PAGES.find((p) => p.id === entry.tab)!;
  const part = page.parts?.find((p) => p.id === entry.part);
  return part ? `${page.label} → ${part.label}` : page.label;
}

/** Without the marks and case nobody types into a search box: "clips backgrounds" has to
 *  find "Cut clips' backgrounds", and "rule34" has to find "Rule34.xxx". */
const plain = (s: string) => s.toLowerCase().replace(/['’.]/g, "").replace(/[^a-z0-9]+/g, " ").trim();

/**
 * The settings that answer what was typed, the ones named for it first.
 *
 * Every word has to begin a word somewhere in the name, the other names for it or the
 * page it is on, so a page can be asked for ("storage") as well as a setting.
 */
export function searchSettings(query: string, isAdmin: boolean): SettingEntry[] {
  const words = plain(query).split(" ").filter(Boolean);
  if (!words.length) return [];
  const open = new Set(pagesFor(isAdmin).map((page) => page.id));
  const starts = (text: string, word: string) => ` ${text}`.includes(` ${word}`);
  const found: { entry: SettingEntry; rank: number }[] = [];
  for (const entry of SETTINGS) {
    if (!open.has(entry.tab)) continue;
    const label = plain(entry.label);
    const all = `${label} ${plain(entry.words ?? "")} ${plain(settingPlace(entry))}`;
    if (!words.every((word) => starts(all, word))) continue;
    found.push({ entry, rank: words.filter((word) => !starts(label, word)).length });
  }
  return found.sort((a, b) => a.rank - b.rank).map((f) => f.entry);
}

/** Pages found by their own name, for the ones that are not a list of settings. */
export function searchPages(query: string, isAdmin: boolean): SettingsPage[] {
  const words = plain(query).split(" ").filter(Boolean);
  if (!words.length) return [];
  return pagesFor(isAdmin).filter((page) => words.every((word) => ` ${plain(page.label)}`.includes(` ${word}`)));
}

/** What is in Libby's settings, which are in her chat: enough for the search here to know
 *  that something is hers and send people there. */
const LIBBYS = "libby voice speak engine piper kokoro model context window memory eyes outfit mood hide live2d stickers reactions stories board chat llm";

/** Whether what was typed is something Libby's own settings hold. */
export function asksForLibby(query: string): boolean {
  const words = plain(query).split(" ").filter(Boolean);
  return words.length > 0 && words.every((word) => word.length > 2 && ` ${LIBBYS}`.includes(` ${word}`));
}

/** Every setting the search knows of, for the test that holds it to the screen. */
export const SETTING_ENTRIES = SETTINGS;
