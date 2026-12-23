import { LitElement, html, css, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { guard } from "lit/directives/guard.js";
import { keyed } from "lit/directives/keyed.js";
import {
  api,
  mascotSay,
  MEDIA_PAGE_SIZE,
  type ChatCharacter,
  type Collection,
  type FreshPick,
  type LibraryStats,
  type Media,
  type MediaQuery,
  type MediaSort,
  type MonthCount,
  type Bookmark,
  type GalleryImage,
  type RemoteSource,
  type SourceItem,
  type TagCount,
  type User,
} from "../api.js";
import { canShare, saveForCharacter, shareWithCharacter } from "../chat-share.js";
import { attachLongPress } from "../long-press.js";
import { isPickClick, pickClick } from "../pick-range.js";
import { formatMoment, OPEN_MEDIA_EVENT } from "../chat-links.js";
import { isExplicit, loadSafeMode, safeKeyAction, saveSafeMode } from "../safe-mode.js";
import {
  activeFilterCount, buildQuery, filterScope, filtersApply, NO_FILTERS, type LibraryFilters,
} from "../library-filters.js";
import { libbyReact, type LibbyItemFacts } from "../libby-voice.js";
import { libbyHidden } from "../libby.js";
import {
  compactCount, DENSITY_LABEL, DENSITY_MIN, DENSITY_PHONE_COLUMNS, dockPlaceFor, isLibrarySection, loadDensity,
  saveDensity, type Density,
} from "../shell-prefs.js";
import { boxed, layoutWall, railStops, rowTarget, shapeDiffers, stopAt, tileRatio, type RailStop, type WallRow } from "../wall.js";
import { GO_LINK_PARAMS, readGoLink } from "../deep-link.js";
import type { SettingsPart, SettingsTab } from "./settings.js";
import { iconStyles, motionStyles, loadTheme, saveTheme, applyTheme } from "../theme.js";
import { dismissDownload, downloadTasks, type DownloadTask } from "../downloads.js";
import { uploads } from "../uploads.js";
import { fadeIn } from "../motion.js";
import { profileUpdates } from "../ui-metrics.js";
import { menuDivider, nativeMenuWanted, openMenu, type MenuItem } from "../context-menu.js";
import { saveToPC } from "../save-to-pc.js";
import {
  KIND_META,
  KIND_ORDER,
  type Kind,
  swatchFor,
  hasThumbnail,
  statFor,
  loadFavorites,
  saveFavorites,
  isTypingTarget,
  coverURL,
  formatBytes,
  studioEditable,
} from "../media-meta.js";
import { loadRecents, noteOpened } from "../recents.js";
import { freshLine } from "../fresh.js";
import { launchyGameLink } from "../launchy.js";
import { chipRow, CHIPS_SHOWN, tagLabel, toggleTag } from "../tag-chips.js";
import { newShuffleSeed, suggestionLine } from "../suggested.js";
import "../context-menu.js";
import { DOCK_GO, dockStyles, homeMark, type DockPlace } from "./dock.js";
import { libbyWhere } from "./libby-drawer.js";
import "./libby-drawer.js";

/**
 * The screens, loaded when they are first needed.
 *
 * These were static imports, which put every screen in the first bundle: the studio
 * and the chat view alone are some twelve thousand lines, and they were parsed before
 * the login form could paint, for someone who only wanted to look at a thumbnail. One
 * chunk of 1.2 MB became the price of opening the app at all.
 *
 * A custom element can be written into the template before its module has loaded — the
 * browser upgrades the element when the definition arrives — so the section switches
 * immediately and fills in a moment later. Nothing waits on the import; there is
 * nothing to wait for.
 *
 * Keyed by section so each module is fetched once, and the promise is kept rather than
 * a boolean: two quick taps on Chat must not start two fetches.
 */
const VIEW_MODULES: Record<ViewKey, () => Promise<unknown>> = {
  settings: () => import("./settings.js"),
  browse: () => import("./browse.js"),
  imagegen: () => import("./imagegen.js"),
  chat: () => import("./chat.js"),
  // Not sections, but loaded the same way and on the same terms: the viewer the first
  // time an item is opened, the import dialog when one is opened. Separately, so
  // opening a picture does not also fetch the dialog's text fields and chips.
  viewer: () => import("./viewer.js"),
  scrape: () => import("./scrape-dialog.js"),
  // The Games section's other faces — itch.io, F95zone, updates waiting — are one
  // module, fetched when a face other than the library is first picked.
  gamebrowse: () => import("./game-browse.js"),
};

/** Which chunk a section lives in. Create and the studio are one module in two modes,
 *  so both map to the same key. */
type ViewKey = "settings" | "browse" | "imagegen" | "chat" | "viewer" | "scrape" | "gamebrowse";
function viewKey(section: string): ViewKey | null {
  if (section === "studio") return "imagegen";
  return section in VIEW_MODULES ? (section as ViewKey) : null;
}

const loadedViews = new Map<string, Promise<unknown>>();

/** Starts a chunk loading (or returns the load already in flight). */
function loadView(section: string): Promise<unknown> {
  const key = viewKey(section);
  if (!key) return Promise.resolve();
  const existing = loadedViews.get(key);
  if (existing) return existing;
  const load = VIEW_MODULES[key];
  const p = load().catch((err) => {
    // A failed chunk must be retryable: leaving the rejected promise in the map would
    // make the section permanently blank.
    loadedViews.delete(key);
    throw err;
  });
  loadedViews.set(key, p);
  return p;
}

/** Where the shell can be.
 *
 * "together" is deliberately absent. Browsing with her used to be a destination *and* a
 * drawer available on every screen, which is one idea with two entrances. The drawer is
 * the better of the two: it opens over the real library grid, where the screen had to
 * render a second copy of it. Old state naming that section is handled in selectSection.
 */
type Section =
  | "home"
  | "favorites"
  | "collections"
  | "browse"
  | "imagegen"
  | "studio"
  | "chat"
  | "settings"
  | Kind;

type GameFace = "library" | "itch" | "f95" | "updates";

const GAME_FACES: { id: GameFace; label: string; icon: string }[] = [
  { id: "library", label: "Library", icon: "sports_esports" },
  { id: "itch", label: "itch.io", icon: "travel_explore" },
  { id: "f95", label: "F95zone", icon: "travel_explore" },
  { id: "updates", label: "Updates", icon: "update" },
];

/** Image and Video are one studio element in two modes; the nav names both. */
type CreateMode = "image" | "video";

// Search itself lives on the server now — see media_search.go. It matches the same
// fields this file used to (title, notes, tag names, tag categories) and ANDs the
// terms the same way, but against the whole collection rather than against whatever
// the browser had downloaded.

/** The sorts, in the words the wall's menu uses. None by title: titles are encrypted, so
 *  the server cannot sort by one. For you and Shuffle are the two that are not facts
 *  about the files; see media_feed.go. */
const SORTS: { id: MediaSort; label: string }[] = [
  { id: "newest", label: "Newest first" },
  { id: "oldest", label: "Oldest first" },
  { id: "rating", label: "Highest rated" },
  { id: "largest", label: "Largest first" },
  { id: "foryou", label: "For you" },
  { id: "shuffle", label: "Shuffle" },
];

/** How many of the wall's own pictures hang between one inserted row and the next. */
const STRIP_EVERY = 14;

// Main application shell for the OppaiLib Media Server UI: the header's large words, a
// wall of pictures under them, and one dock along the foot that goes everywhere and
// searches. It routes between the home wall, the kinds, favourites, collections and
// searches, the single-item viewer, and the workspaces (Chat, the studios), which bring
// headers and docks of their own (see dock.ts).
@customElement("oppai-library")
export class OppaiLibrary extends LitElement {
  @property({ attribute: false }) user!: User;

  /** The pages of the current query that have been loaded — what the grid draws.
   *
   *  Not the library. This held every row until the server learned to search and
   *  filter (see reload / media_search.go), which put the whole collection in one
   *  tab's memory and made every screen wait for all of it. */
  @state() private items: Media[] = [];
  /** How many items the current query matches in total, from the server. What makes
   *  "1–60 of 4,312" sayable, and what tells the sentinel whether to ask for more. */
  @state() private total = 0;
  /** The order the grid is in. Title is absent on purpose: titles are encrypted, so
   *  the server cannot sort by one. */
  @state() private sort: MediaSort = "newest";
  /** The shuffle's seed. Held still while it is the sort, so loading more is the rest
   *  of the same shuffle; a new one is a reshuffle. */
  @state() private shuffleSeed = newShuffleSeed();
  /** The library's shape, for Home's counts. Null until it arrives. */
  @state() private stats: LibraryStats | null = null;
  /** Home's shelves, each a bounded query rather than a slice of everything. */
  @state() private home: {
    /** Fresh finds: the videos to put on next, and why each is there (media_fresh.go). */
    fresh: Media[];
    picks: Map<number, FreshPick>;
    /** Libby Suggested: what she picked, and the tags that did the most to pick it. */
    suggested: Media[];
    because: string[];
    /** Rediscover: loved a while ago and not opened lately (media_feed.go). */
    rediscover: Media[];
    favorites: Media[];
    /** The latest bookmarked moments across the library. See handlers_bookmarks.go. */
    moments: Bookmark[];
    /** The newest pictures and clips made in Create, and the sites Browse has. */
    made: GalleryImage[];
    sources: RemoteSource[];
  } | null = null;
  /** Which of the day's rows of Fresh finds is up: the first, or one asked for after it. */
  private freshTurn = 0;
  @state() private freshBusy = false;
  /** A moment to open the next viewer at — a bookmark handed over in chat, or one
      picked off the Moments row. Cleared once the viewer has it. */
  @state() private viewerStartAt = 0;
  /** The safe toggle: explicit tiles veiled, Libby off screen. Per device. */
  @state() private safe = loadSafeMode();
  /** The filter chips for the current kind, counted by the server. */
  @state() private chipTags: TagCount[] = [];
  /** The menu that searches the rest of them, when it is open. `items` is null until the
   *  first answer. */
  @state() private tagMenu: { words: string; items: TagCount[] | null } | null = null;
  private tagSearch?: { timer: number; abort?: AbortController };
  /** Named, ordered lists. The tables were in the schema from the first commit with
   *  nothing to reach them; see handlers_collections.go. */
  @state() private collections: Collection[] = [];
  /** Which face of the Games section is showing: the shelf, one of the two
   *  catalogues, or the updates waiting. The catalogues are not the library — nothing
   *  is in it until added — but they are how games get onto the shelf, and a game's
   *  update is a fact about the shelf, so all four live under the one tab. */
  @state() private gameFace: GameFace = "library";

  /** Which collection is open, when the section is "collections". */
  @state() private openCollection: Collection | null = null;
  /** What has been opened on this device, newest first. Tells Fresh finds and
      Libby Suggested what has been seen. Per-device and client-owned; see recents.ts. */
  @state() private recents = loadRecents();
  @state() private loading = false;
  /** A further page on its way. Separate from `loading` so appending never blanks
   *  what is already on screen. */
  @state() private loadingMore = false;
  /** Which lazily-loaded screens are ready to render.
   *
   *  A view is rendered only once its chunk is in. Writing the element out early and
   *  letting the browser upgrade it looks free, but Lit runs connectedCallback at
   *  upgrade time and only re-applies the property bindings afterwards — so a view that
   *  reads a property on connect (the viewer does, to fetch the item) sees undefined
   *  and throws. */
  @state() private viewReady = new Set<ViewKey>();
  /** Cancels the page the query has moved on from. */
  private pageAbort?: AbortController;
  /** The current query's items by month, for the rail beside the wall. */
  @state() private months: MonthCount[] = [];
  /** Where in the query's order the loaded items begin: 0, unless the rail jumped. */
  @state() private startAt = 0;
  /** The rail stop the top of the wall is in. */
  @state() private railOn = "";
  /** The wall's width, which its rows are worked out from. */
  @state() private wallWidth = 0;
  private wallObserver?: ResizeObserver;
  private homeAbort?: AbortController;
  /** Waits for the typing to stop before asking the server. */
  private searchDebounce?: number;
  /** Watches the end of the grid, to ask for the next page before it is reached. */
  private moreObserver?: IntersectionObserver;
  @state() private section: Section = "home";
  /** Grid tile size, per device. */
  @state() private density: Density = loadDensity();
  /** A mode the nav asked the studio for, not yet taken up. See go(). */
  @state() private createRequest: { mode: CreateMode; prompt?: string; gallery?: boolean } | null = null;
  /** The site Browse was asked to open on, from Home's row of them. */
  @state() private browseAt = "";
  /** The phone's More sheet. */
  @state() private moreOpen = false;
  /** Where the phone's Library and Create tabs go back to. */
  private lastLibrary: Section = "home";
  private lastCreate: Section = "imagegen";
  @state() private selectedId: number | null = null;
  /** A library picture handed to the Create screen to be redone. See studioEditable. */
  @state() private editMediaId = 0;
  /** The Settings panel to open on, when another screen sends someone to one. */
  @state() private settingsTab: SettingsTab | "" = "";
  /** And which part of it, for a page that has parts: the Video studio's setup is one. */
  @state() private settingsPart: SettingsPart | "" = "";
  /** The chat is being opened for Libby's settings rather than to talk. */
  @state() private chatSettings = false;
  @state() private search = "";
  /** The tags picked over each kind's wall. */
  @state() private filters: Record<string, string[]> = {};
  /** The header's Filters menu: kind, favourites and a minimum rating, on top of
   *  whatever the section and the chip decide. See library-filters.ts. */
  @state() private refine: LibraryFilters = NO_FILTERS;
  @state() private filtersOpen = false;
  @state() private favorites = loadFavorites();
  @state() private uploadOpen = false;
  @state() private dragActive = false;
  @state() private selectMode = false;
  @state() private selected = new Set<number>();
  /** The tile a Shift-click range runs from; see pick-range.ts. */
  private pickAnchor: number | null = null;
  @state() private busy = false;
  @state() private downloads: DownloadTask[] = downloadTasks();
  /** Remote tiles currently visible in Browse. They are separate from downloaded
      Media records because saving is the action that turns one into library content. */
  @state() private browseFrame: { items: SourceItem[]; focused: SourceItem | null; where: string } = {
    items: [], focused: null, where: "Browse",
  };
  /** Ids of uploads that have landed but not yet been announced — see onUploadDone. */
  private pendingUploads: (number | undefined)[] = [];
  private uploadSettle?: number;
  /** Unwires hold-to-menu; see attachLongPress. */
  private detachLongPress?: () => void;

  static styles = [
    iconStyles,
    motionStyles,
    dockStyles,
    css`
      :host {
        display: flex;
        width: 100vw;
        height: 100vh;
        height: 100dvh;
        background: var(--oppai-bg);
        color: var(--oppai-text);
        overflow: hidden;
        position: relative;
        font-family: var(--oppai-font);
        --wall-gap: 4px;
      }
      button {
        font-family: inherit;
      }
      input::placeholder {
        color: var(--oppai-text-muted);
      }

      .avatar {
        width: 34px;
        height: 34px;
        flex-shrink: 0;
        border-radius: 50%;
        background: var(--oppai-primary);
        color: var(--oppai-on-primary);
        display: grid;
        place-items: center;
        font-size: 13px;
        font-weight: 700;
      }
      .account-text { min-width: 0; display: grid; }
      .account-name { font-size: 15px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .account-sub { font-size: 13px; color: var(--oppai-text-muted); }
      .search-clear {
        width: 40px;
        height: 40px;
        flex-shrink: 0;
        border-radius: 10px;
        background: none;
        color: var(--oppai-field-dim);
      }
      .search-clear:hover { color: var(--oppai-field-ink); }
      .icon-btn {
        border: none;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }

      /* ── The main column ─────────────────────────────────────────────── */
      .main-col {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        height: 100%;
        position: relative;
      }
      /* The library's header: the kinds as large words, its other places beside them, and
         how the wall is ordered. The workspaces (Chat, the studios) bring headers of
         their own in the same words. */
      header.top {
        flex-shrink: 0;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px 16px;
        padding: 14px 20px 12px;
      }
      header.top .words { flex: 0 1 auto; }
      .back-word { display: inline-flex; align-items: center; gap: 4px; }
      .back-word .material-symbols-rounded { font-size: 24px; }
      .h-title {
        font-size: clamp(21px, 1.85vw, 28px);
        font-weight: 600;
        letter-spacing: -0.02em;
        line-height: 44px;
        margin: 0;
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      header.viewing { flex-wrap: nowrap; }
      header.viewing .h-title { flex: 1; }
      .place {
        height: 40px;
        padding: 0 8px;
        border: 0;
        border-radius: 10px;
        background: none;
        color: var(--oppai-text);
        font: inherit;
        font-size: 15px;
        font-weight: 600;
        white-space: nowrap;
        cursor: pointer;
        transition: background 0.15s ease;
      }
      .place:hover { background: var(--oppai-nav-hover); }
      .place.on { background: var(--oppai-primary); color: var(--oppai-on-primary); }
      .place:disabled { opacity: 0.45; cursor: default; background: none; }
      :is(.place, .tool):focus-visible { outline: 3px solid var(--oppai-primary); outline-offset: 1px; }
      .places { display: flex; align-items: center; gap: 0; }
      .h-spacer { flex: 1; }
      .tools { display: flex; align-items: center; gap: 2px; flex-shrink: 0; }
      .tool {
        height: 40px;
        padding: 0 8px;
        border: 0;
        border-radius: 10px;
        background: none;
        color: var(--oppai-text-dim);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        font: inherit;
        font-size: 15px;
        font-weight: 500;
        white-space: nowrap;
        cursor: pointer;
        flex-shrink: 0;
        transition: background 0.15s ease, color 0.15s ease;
      }
      .tool:hover { color: var(--oppai-text); background: var(--oppai-nav-hover); }
      .tool.icon { width: 40px; padding: 0; }
      .tool .material-symbols-rounded { font-size: 22px; }
      .tool.on { background: var(--oppai-primary); color: var(--oppai-on-primary); }
      .tool.who { width: 44px; }
      /* The Filters menu hangs off its button, under the header, so it never pushes
         the grid around while it is open. */
      .filters-wrap { position: relative; flex-shrink: 0; }
      .fbadge {
        min-width: 18px; height: 18px; padding: 0 5px; border-radius: 9px;
        background: var(--oppai-primary); color: var(--oppai-on-primary);
        font-size: 11px; font-weight: 700; display: grid; place-items: center;
      }
      .filters-pop {
        position: absolute; right: 0; top: 46px; z-index: 40;
        width: min(360px, calc(100vw - 32px));
        background: var(--oppai-surface-2); color: var(--oppai-text);
        border-radius: 16px;
        box-shadow: var(--oppai-shadow-pop);
        padding: 12px 14px 10px;
        animation: fpop .16s var(--oppai-ease-spring, ease-out);
      }
      @keyframes fpop { from { opacity: 0; transform: translateY(-6px); } }
      @media (prefers-reduced-motion: reduce) { .filters-pop { animation: none; } }
      .frow-label {
        font-size: 14px; font-weight: 600;
        color: var(--oppai-text-muted); margin: 14px 0 6px;
      }
      .frow-label:first-child { margin-top: 0; }
      .frow { display: flex; flex-wrap: wrap; gap: 6px; }
      .fchip {
        height: 36px; padding: 0 12px; border-radius: 10px; font: inherit; font-size: 14px; font-weight: 500;
        display: inline-flex; align-items: center; gap: 5px; cursor: pointer;
        background: var(--oppai-surface); color: var(--oppai-text-dim);
        border: 0;
      }
      .fchip:hover { color: var(--oppai-text); }
      .fchip.on {
        background: var(--oppai-primary); color: var(--oppai-on-primary);
      }
      .ffoot {
        display: flex; align-items: center; justify-content: space-between;
        margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--oppai-border-strong);
        font-size: 14px; color: var(--oppai-text-muted);
      }
      .flink {
        border: none; background: none; color: var(--oppai-primary-bright); font: inherit;
        font-size: 14px; font-weight: 600; cursor: pointer; padding: 8px 6px;
      }
      .flink:disabled { color: var(--oppai-text-muted); cursor: default; }
      /* What is under the header: the screen, and the month rail beside a wall. */
      .body { flex: 1; min-height: 0; display: flex; }
      main {
        flex: 1;
        min-width: 0;
        overflow-y: auto;
        padding: 8px 28px var(--oppai-dock-clear);
      }
      /* A wall runs to the edges; its words keep the header's margin. */
      main.wall-main { padding: 0 4px var(--oppai-dock-clear); scrollbar-width: thin; }
      .rail {
        width: 60px;
        flex-shrink: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        padding: 4px 0 var(--oppai-dock-clear);
        overflow-y: auto;
        scrollbar-width: none;
      }
      .rail::-webkit-scrollbar { display: none; }
      .rail button {
        flex: 0 1 44px;
        min-height: 28px;
        padding: 0 9px;
        border: 0;
        border-radius: 8px;
        background: none;
        color: var(--oppai-text-muted);
        font: inherit;
        font-size: 13px;
        font-weight: 500;
        cursor: pointer;
      }
      .rail button:hover { color: var(--oppai-text); }
      .rail button.on { flex-basis: 30px; margin: 4px 0; background: var(--oppai-primary); color: var(--oppai-on-primary); font-weight: 700; }
      .rail button:focus-visible { outline: 3px solid var(--oppai-primary); outline-offset: 1px; }
      /* The shell's own dock, over the library's screens, Settings and Browse. */
      .shell-dock {
        position: absolute;
        left: 50%;
        bottom: max(18px, calc(env(safe-area-inset-bottom) + 10px));
        transform: translateX(-50%);
        z-index: 25;
        width: min(1000px, calc(100% - 32px));
      }
      .shell-dock.short { width: auto; }
      /* Chat and the studios are full-bleed clients, not cards inside the library
         shell: they own their own scrolling regions, so the shell's padding and
         scrollbar would produce a nested-scroller feel and a visible inset frame. */
      /* An open item owns its foot, so its dock can stick to it. */
      main.viewing { padding: 0; }
      /* Browse keeps its sites in view at the top while its feed scrolls under them. */
      main.browsing { padding-top: 0; }
      main.flush {
        padding: 0;
        overflow: hidden;
      }

      /* ── Home ───────────────────────────────────────────────────────────
         One wall. It opens on something to watch, a row of videos hung larger than the
         rest, and then it is everything, newest first, with a row of something else hung
         between the rows now and then. */
      /* Fresh finds. The titles are always there: a row to choose from is read, not
         hovered over. */
      .strip.fresh { margin: 0 0 var(--wall-gap); }
      .strip.fresh .strip-title { font-size: 25px; font-weight: 700; letter-spacing: -0.02em; }
      .strip.fresh .strip-head { align-items: center; padding-bottom: 12px; }
      .strip.fresh .strip-row { scroll-snap-type: x proximity; scroll-padding-left: 0; }
      .strip.fresh .tile { scroll-snap-align: start; }
      .find-over {
        position: absolute;
        inset: auto 0 0 0;
        z-index: 1;
        display: flex;
        align-items: flex-end;
        gap: 14px;
        padding: 80px 18px 16px;
        color: var(--oppai-on-pic);
        background: linear-gradient(transparent, var(--oppai-pic-veil));
        pointer-events: none;
      }
      .find-play {
        width: 46px;
        height: 46px;
        flex-shrink: 0;
        border-radius: 50%;
        display: grid;
        place-items: center;
        background: var(--oppai-on-pic);
        color: #3D1F17;
      }
      .find-play .material-symbols-rounded { font-size: 26px; }
      .find-text { flex: 1; min-width: 0; display: grid; gap: 2px; }
      .find-title { font-size: 19px; font-weight: 700; letter-spacing: -0.015em; line-height: 1.2; }
      .find-title, .find-why { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .find-why { font-size: 14px; }
      .find-long { flex-shrink: 0; font-size: 14px; font-weight: 600; font-variant-numeric: tabular-nums; }

      /* A row hung between the wall's own: its own heading, scrolled sideways. */
      .strip { margin: 22px 0 26px; }
      .strip-head { display: flex; align-items: baseline; gap: 12px; padding: 0 16px 10px; }
      .strip-title { margin: 0; font-size: 21px; font-weight: 600; letter-spacing: -0.015em; white-space: nowrap; }
      .strip-sub {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        color: var(--oppai-text-muted);
        font-size: 14px;
      }
      .strip-row { display: flex; gap: var(--wall-gap); overflow-x: auto; scrollbar-width: thin; }
      .strip-row > * { flex-shrink: 0; }
      .made {
        padding: 0; border: 0; overflow: hidden; cursor: pointer;
        background: var(--oppai-surface); color: var(--oppai-text-muted);
        display: grid; place-items: center;
      }
      .made img { width: 100%; height: 100%; object-fit: cover; display: block; }
      .made:focus-visible { outline: 3px solid var(--oppai-primary); outline-offset: -3px; }
      .make {
        width: min(330px, 78vw); box-sizing: border-box; padding: 10px;
        display: flex; flex-direction: column; gap: 8px;
        background: var(--oppai-dock); color: var(--oppai-dock-ink);
      }
      .make textarea {
        flex: 1; min-height: 0; resize: none; padding: 12px 14px; border: 0; border-radius: 12px; outline: none;
        background: var(--oppai-field); color: var(--oppai-field-ink); font: inherit; font-size: 16px;
      }
      .make textarea::placeholder { color: var(--oppai-field-dim); opacity: 1; }
      .make textarea:focus-visible { box-shadow: inset 0 0 0 3px var(--oppai-dock); }
      .make button {
        height: 44px; border: 0; border-radius: 12px; cursor: pointer; flex-shrink: 0;
        display: flex; align-items: center; justify-content: center; gap: 8px;
        background: var(--oppai-dock-ink); color: var(--oppai-dock); font: inherit; font-size: 15px; font-weight: 600;
      }
      .make button:focus-visible { outline: 3px solid var(--oppai-field); outline-offset: 2px; }
      .make .material-symbols-rounded { font-size: 20px; }
      .sites { display: flex; flex-wrap: wrap; gap: 8px; padding: 0 16px; }
      .site {
        height: 52px; padding: 0 20px; border: 0; border-radius: 14px; cursor: pointer;
        background: var(--oppai-surface); color: var(--oppai-text); font: inherit; font-size: 17px; font-weight: 600;
      }
      .site:hover { background: var(--oppai-nav-hover); }
      .site:focus-visible { outline: 3px solid var(--oppai-primary); outline-offset: 2px; }
      .see-all {
        margin-left: auto;
        padding: 6px 4px;
        background: none;
        border: none;
        color: var(--oppai-primary-bright);
        font: inherit;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 2px;
        flex-shrink: 0;
      }
      .empty-home {
        display: grid;
        justify-items: center;
        gap: 10px;
        padding: 80px 20px;
        text-align: center;
        color: var(--oppai-text-muted);
      }
      .empty-home h2 { margin: 0; color: var(--oppai-text); font-size: 28px; font-weight: 600; letter-spacing: -0.02em; }
      .empty-home .material-symbols-rounded { font-size: 44px; color: var(--oppai-primary); }
      .empty-home .btn-filled { margin-top: 8px; display: inline-flex; align-items: center; gap: 6px; }
      .empty-home .btn-filled .material-symbols-rounded { font-size: 20px; color: inherit; }

      /* ── The wall ────────────────────────────────────────────────────── */
      .wall { display: flex; flex-direction: column; gap: var(--wall-gap); }
      /* A row off the screen is not laid out or painted until it is near it. Its height is
         written on it, so the scrollbar and the month rail are none the wiser, and a wall
         of a thousand pictures scrolls like one of thirty. */
      .wall-row { display: flex; gap: var(--wall-gap); content-visibility: auto; }
      /* One picture as tall as two rows, and the two rows. */
      .wall-row.right { flex-direction: row-reverse; }
      .block-hero { display: flex; flex: 0 0 auto; }
      .block-rows { flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: var(--wall-gap); }
      .block-rows > div { display: flex; gap: var(--wall-gap); min-height: 0; }
      /* Above a wall: its tag chips, or how many a search found. */
      .wall-bar { display: flex; align-items: center; gap: 10px 14px; flex-wrap: wrap; padding: 0 16px 12px; }
      .wall-bar .chips { margin: 0; }
      /* The tags: a menu that searches all of them, and two rows of the most used. What
         does not fit in two rows is in the menu, so nothing is lost by cutting there. */
      .wall-bar.tags { flex-wrap: nowrap; align-items: flex-start; gap: 6px; }
      .wall-bar.tags .chips { flex: 1; min-width: 0; max-height: 78px; overflow: hidden; }
      .tag-wrap { position: relative; flex-shrink: 0; }
      .tag-open { background: var(--oppai-surface-2); color: var(--oppai-text); }
      .tag-menu {
        position: absolute; left: 0; top: calc(100% + 6px); z-index: 40;
        width: min(340px, calc(100vw - 32px)); box-sizing: border-box;
        padding: 10px; border-radius: 16px;
        background: var(--oppai-surface-2); color: var(--oppai-text);
        box-shadow: var(--oppai-shadow-pop);
        animation: fpop .16s var(--oppai-ease-spring, ease-out);
      }
      .tag-field { position: relative; display: block; }
      .tag-field .material-symbols-rounded {
        position: absolute; left: 12px; top: 12px; font-size: 20px; color: var(--oppai-field-dim); pointer-events: none;
      }
      .tag-field input {
        width: 100%; box-sizing: border-box; height: 44px; padding: 0 12px 0 40px; border: 0; border-radius: 12px;
        background: var(--oppai-field); color: var(--oppai-field-ink); font: inherit; font-size: 16px; outline: none;
      }
      .tag-field input::placeholder { color: var(--oppai-field-dim); opacity: 1; }
      .tag-field input:focus-visible { box-shadow: 0 0 0 3px var(--oppai-primary); }
      .tag-list { margin-top: 8px; max-height: min(340px, 46dvh); overflow-y: auto; scrollbar-width: thin; }
      .tag-list button {
        width: 100%; min-height: 40px; padding: 6px 10px; border: 0; border-radius: 10px; cursor: pointer;
        display: flex; align-items: center; gap: 10px; background: none; color: inherit;
        font: inherit; font-size: 15px; text-align: left;
      }
      .tag-list button:hover, .tag-list button:focus-visible { background: var(--oppai-nav-hover); outline: none; }
      .tag-list .material-symbols-rounded { font-size: 20px; color: var(--oppai-text-muted); }
      .tag-list [aria-checked="true"] .material-symbols-rounded { color: var(--oppai-primary); }
      .tag-list .name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .tag-list .n { color: var(--oppai-text-muted); font-size: 13px; font-variant-numeric: tabular-nums; }
      .tag-none { padding: 14px 10px; color: var(--oppai-text-muted); font-size: 14px; }
      .wall-note { font-size: 15px; color: var(--oppai-text-dim); }
      .wall-note strong { color: var(--oppai-text); font-weight: 600; }

      /* ── The grid, which collections still are: covers of one shape ───── */
      .grid-head {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 18px;
        flex-wrap: wrap;
      }
      .grid-title {
        font-size: 20px;
        font-weight: 600;
        margin: 0;
      }
      .grid-count {
        font-size: 13px;
        color: var(--oppai-text-muted);
      }
      /* The end of what has loaded. The sentinel is what the observer watches; the
         button behind it is for anyone the observer does not reach. */
      .more-sentinel,
      .more-end {
        display: grid;
        place-items: center;
        padding: 28px 0 8px;
        font-size: 13px;
        color: var(--oppai-text-muted);
      }
      .more-btn {
        height: 40px;
        padding: 0 20px;
        border-radius: 12px;
        border: 0;
        background: var(--oppai-surface-2);
        color: var(--oppai-text);
        font-family: inherit;
        font-size: 15px;
        font-weight: 600;
        cursor: pointer;
      }
      .more-btn:hover {
        background: var(--oppai-nav-hover);
      }
      .chips {
        display: flex;
        gap: 6px;
        margin: 0 0 18px;
        flex-wrap: wrap;
      }
      /* The Games section's face strip sits above the tag chips. */
      .chips.game-faces {
        margin: 0 0 14px;
      }
      .chip {
        height: 36px;
        padding: 0 13px;
        border-radius: 10px;
        border: 0;
        background: var(--oppai-surface);
        color: var(--oppai-text-dim);
        font: inherit;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 6px;
        white-space: nowrap;
        transition: background 0.15s ease, color 0.15s ease;
      }
      .chip:hover { color: var(--oppai-text); background: var(--oppai-nav-hover); }
      .chip .material-symbols-rounded { font-size: 17px; }
      /* A picked chip is inverted rather than tinted: on a wall of thumbnails, a tint is
         one more colour among many, and the inverse is the one thing that stands out. */
      .chip[aria-pressed="true"] {
        background: var(--oppai-primary);
        color: var(--oppai-on-primary);
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(var(--tile-min, 210px), 1fr));
        gap: 20px 14px;
      }
      .empty {
        text-align: center;
        padding: 80px 0;
        color: var(--oppai-text-muted);
      }

      /* Tiles. A hold opens the menu (see long-press.ts), so the browser's own
         hold behaviours — the image callout, a text selection — are switched off
         here rather than fighting it. */
      .tile {
        cursor: pointer;
        -webkit-touch-callout: none;
        -webkit-user-select: none;
        user-select: none;
        min-width: 0;
      }
      /* A focused tile has to be visible as such, now that one can be reached by
         keyboard. focus-visible rather than focus, so a mouse click does not leave a
         ring behind it. */
      .tile:focus {
        outline: none;
      }
      .tile:focus-visible .tile-media {
        outline: 3px solid var(--oppai-primary);
        outline-offset: 3px;
      }
      /* On a wall the pictures touch, so the ring goes inside: outside, its neighbours
         would cover two sides of it. */
      :is(.wall, .strip) .tile:focus-visible .tile-media::after {
        opacity: 1;
        box-shadow: inset 0 0 0 4px var(--oppai-on-pic), inset 0 0 0 7px #3D1F17;
      }
      :is(.wall, .strip) .tile:focus-visible .tile-media { outline: none; }
      .tile-media {
        position: relative;
        width: 100%;
        overflow: hidden;
      }
      .grid .tile-media { border-radius: 4px; }
      :is(.wall, .strip) .tile-media { height: 100%; }
      /* A shade along the foot, for the title and the badge to be read on. It comes with
         the title: at rest the wall is only pictures. */
      .tile-media::after {
        content: "";
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(44, 20, 14, 0.4) 0%, transparent 30%, transparent 55%, var(--oppai-pic-veil) 100%);
        opacity: 0;
        transition: opacity 0.2s ease;
        pointer-events: none;
      }
      .tile:hover .tile-media::after, .tile.named .tile-media::after { opacity: 1; }
      .tile-media img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s var(--oppai-ease-emphasized);
      }
      /* Not on a wall: there a picture is hung whole, and growing it would trim it. */
      .grid .tile:hover .tile-media img { transform: scale(1.03); }
      /* One too long or too tall for any tile, and a comic's pages turning on its cover's. */
      .tile.whole .tile-media img { object-fit: contain; }
      .tile-name {
        position: absolute;
        left: 12px;
        right: 12px;
        bottom: 9px;
        z-index: 1;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        color: var(--oppai-on-pic);
        font-size: 14px;
        font-weight: 600;
        opacity: 0;
        transition: opacity 0.2s ease;
        pointer-events: none;
      }
      /* The badge has the corner; a title stops short of it. */
      .tile-name.badged { right: 84px; }
      .tile:hover .tile-name, .tile:focus-visible .tile-name, .tile.named .tile-name { opacity: 1; }
      .moment-tile {
        position: relative;
        flex: 0 0 auto;
        width: 232px;
        padding: 0;
        border: 0;
        overflow: hidden;
        background: var(--oppai-surface);
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
      .moment-tile img { display: block; width: 232px; height: 130px; object-fit: cover; background: #000; }
      .moment-tile.veiled img { filter: blur(22px) saturate(.6); }
      .moment-caption { display: flex; flex-direction: column; gap: 2px; padding: 8px 10px 10px; }
      .moment-caption strong { font-size: 14px; font-variant-numeric: tabular-nums; color: var(--oppai-primary-bright); }
      .moment-caption span {
        font-size: 12px; color: var(--oppai-text-muted);
        overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      /* The safe toggle: a rated-explicit tile is a blur until it is switched off. */
      .tile.veiled .tile-media img {
        filter: blur(22px) saturate(.6);
        transform: scale(1.15);
      }
      .tile.veiled:hover .tile-media img { transform: scale(1.15); }
      .viewer-veil { filter: blur(30px) saturate(.5); pointer-events: none; }
      .tile-overlay {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        gap: 6px;
        opacity: 0.6;
      }
      .type-label {
        font: 600 10px ui-monospace, monospace;
        color: #fff;
        letter-spacing: 1px;
      }
      .fav-btn {
        position: absolute;
        top: 8px;
        right: 8px;
        z-index: 1;
        width: 32px;
        height: 32px;
        border-radius: 10px;
        background: rgba(44, 20, 14, 0.7);
        border: none;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        opacity: 0;
        transform: scale(0.85);
        transition: opacity 0.2s ease, transform 0.2s var(--oppai-ease-spring),
          background 0.2s ease;
      }
      .tile:hover .fav-btn,
      .tile:focus-visible .fav-btn,
      .fav-btn.is-fav {
        opacity: 1;
        transform: scale(1);
      }
      .fav-btn:hover {
        background: rgba(44, 20, 14, 0.92);
      }
      .fav-btn:active .material-symbols-rounded {
        animation: oppai-pop 0.35s var(--oppai-ease-spring);
      }
      .tile-stat {
        position: absolute;
        z-index: 1;
        bottom: 8px;
        right: 8px;
        font-size: 13px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        color: var(--oppai-on-pic);
        background: var(--oppai-pic-veil);
        padding: 3px 8px;
        border-radius: 6px;
      }
      .tile-meta {
        padding: 8px 2px 0;
      }
      .tile-title {
        font-size: 15px;
        font-weight: 600;
        color: var(--oppai-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .tile-tag {
        font-size: 13px;
        color: var(--oppai-text-muted);
        margin-top: 1px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* ── The phone's More sheet ─────────────────────────────────────── */
      /* Above Libby's drawer (60), whose tab otherwise sat over the sheet's rows, and
         below the upload manager (150) and the menu (400). */
      .sheet-scrim {
        position: absolute;
        inset: 0;
        z-index: 80;
        background: var(--oppai-scrim);
        display: flex;
        align-items: flex-end;
        animation: oppai-fade-in 0.18s var(--oppai-ease-standard) both;
      }
      .sheet {
        width: 100%;
        max-height: 80%;
        overflow-y: auto;
        padding: 8px 12px calc(16px + env(safe-area-inset-bottom));
        border-radius: 24px 24px 0 0;
        background: var(--oppai-surface);
        box-shadow: var(--oppai-shadow-pop);
        animation: oppai-fade-in-up 0.26s var(--oppai-ease-emphasized) both;
      }
      .sheet-grip {
        width: 36px;
        height: 4px;
        margin: 4px auto 10px;
        border-radius: 2px;
        background: var(--oppai-border-strong);
      }
      .sheet-who {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 6px 8px 14px;
        border-bottom: 1px solid var(--oppai-border);
        margin-bottom: 6px;
      }
      .sheet-item {
        display: flex;
        align-items: center;
        gap: 14px;
        width: 100%;
        height: 50px;
        padding: 0 10px;
        border: none;
        border-radius: 12px;
        background: none;
        color: var(--oppai-text);
        font: inherit;
        font-size: 15px;
        text-align: left;
        cursor: pointer;
      }
      .sheet-item:hover { background: var(--oppai-surface-2); }
      .sheet-item .material-symbols-rounded { font-size: 22px; color: var(--oppai-text-dim); }
      .sheet-item.on .material-symbols-rounded { color: var(--oppai-primary-bright); }
      .sheet-item .sheet-note { margin-left: auto; font-size: 14px; color: var(--oppai-text-muted); }
      .sheet-item.danger, .sheet-item.danger .material-symbols-rounded { color: var(--oppai-error); }

      /* Upload dialog */
      .scrim {
        position: absolute;
        inset: 0;
        background: var(--oppai-scrim);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 80;
        animation: oppai-fade-in 0.2s var(--oppai-ease-standard) both;
      }
      .dialog {
        width: 480px;
        max-width: calc(100vw - 32px);
        background: var(--oppai-surface-2);
        border-radius: 28px;
        padding: 28px;
        box-shadow: 0 16px 48px rgba(0, 0, 0, 0.5);
        animation: oppai-scale-in 0.32s var(--oppai-ease-spring) both;
      }
      .dialog h2 {
        font-size: 20px;
        font-weight: 500;
        margin: 0 0 20px;
      }
      .dropzone {
        border: 1.5px dashed var(--oppai-border-strong);
        border-radius: 16px;
        padding: 40px 20px;
        text-align: center;
        color: var(--oppai-text-dim);
        cursor: pointer;
        transition: border-color 0.12s ease, background 0.12s ease;
      }
      .dropzone.drag {
        border-color: var(--oppai-primary);
        background: color-mix(in srgb, var(--oppai-primary) 12%, transparent);
      }
      .dialog-actions {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        margin-top: 24px;
      }
      .btn-text {
        height: 40px;
        padding: 0 20px;
        border-radius: 20px;
        background: none;
        border: none;
        color: var(--oppai-primary-bright);
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
      }
      .btn-filled {
        height: 40px;
        padding: 0 20px;
        border-radius: 12px;
        background: var(--oppai-primary);
        border: none;
        color: var(--oppai-on-primary);
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
      }
      .link-btn {
        display: block;
        margin: 14px auto 0;
        background: none;
        border: none;
        color: var(--oppai-primary-bright);
        font-size: 13px;
        cursor: pointer;
      }
      input[type="file"] {
        display: none;
      }

      /* Selection mode */
      .tile.selected .tile-media::after {
        opacity: 1;
        box-shadow: inset 0 0 0 5px var(--oppai-on-pic);
      }
      .select-check {
        position: absolute;
        top: 8px;
        left: 8px;
        width: 26px;
        height: 26px;
        border-radius: 50%;
        background: rgba(44, 20, 14, 0.6);
        border: 2px solid var(--oppai-on-pic);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2;
      }
      .select-check.on { background: var(--oppai-on-pic); }
      .select-check .material-symbols-rounded {
        font-size: 18px;
        color: #3D1F17;
      }
      /* With something selected, the dock is what to do with it: there is one bar, and it
         is for whatever you are doing. */
      .bulk-bar {
        position: absolute;
        left: 50%;
        bottom: max(18px, calc(env(safe-area-inset-bottom) + 10px));
        transform: translateX(-50%);
        z-index: 25;
        max-width: calc(100% - 32px);
        overflow-x: auto;
        scrollbar-width: none;
      }
      .bulk-count { padding: 0 8px 0 12px; font-size: 16px; font-weight: 600; white-space: nowrap; }
      .download-area {
        position: absolute; right: 22px; bottom: var(--oppai-dock-clear); z-index: 24;
        width: min(360px, calc(100vw - 44px)); padding: 12px;
        border-radius: 18px; background: var(--oppai-surface-2); box-shadow: var(--oppai-shadow-pop);
        animation: oppai-scale-in .24s var(--oppai-ease-spring) both;
      }
      .download-heading { font-size: 12px; font-weight: 700; opacity: .72; padding: 0 4px 7px; }
      .download-row { display: flex; align-items: center; gap: 11px; min-height: 48px; padding: 5px 4px; }
      .download-row + .download-row { border-top: 1px solid var(--oppai-border); }
      .download-ring {
        width: 36px; height: 36px; flex: 0 0 36px; border-radius: 50%;
        display: grid; place-items: center; color: var(--oppai-primary-bright);
        background: conic-gradient(var(--oppai-primary) calc(var(--p) * 1turn), var(--oppai-border) 0);
        transition: background .8s linear; position: relative;
      }
      .download-ring::before { content: ""; position: absolute; inset: 3px; border-radius: 50%; background: var(--oppai-surface-2); }
      .download-ring span { position: relative; z-index: 1; font-size: 19px; }
      .download-copy { min-width: 0; flex: 1; }
      .download-title { font-size: 13px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .download-status { font-size: 11px; opacity: .68; margin-top: 2px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .download-dismiss { border: 0; background: none; color: inherit; opacity: .66; cursor: pointer; padding: 5px; }

      /* A phone: the header is the words alone, on one line that scrolls, and everything
         else is in the dock's two rows — the search with the wall's own menu in it, and
         under it the way around, Add, and More. Dynamic viewport units follow collapsing
         browser chrome; safe-area padding keeps the dock above home indicators. */
      .phone-only { display: none !important; }
      @media (max-width: 1240px) {
        header.top .words { flex: 1 1 auto; }
        /* The order's name is on the button and in its menu; spelled out in the header it
           pushed the tools onto a second row. */
        .tools .sort-name { display: none; }
      }
      @media (max-width: 1120px) {
        header.top { column-gap: 8px; }
        header.top .word { font-size: 19px; }
        header.top .word sup { display: none; }
      }
      /* Two rows on purpose, rather than wherever the words happened to run out: the kinds,
         and under them the other places with the tools at the far end. */
      @media (min-width: 701px) and (max-width: 960px) {
        header.top:not(.viewing) .words { flex: 1 0 calc(100% - 60px); }
        header.top:not(.viewing) .h-spacer { display: none; }
        header.top:not(.viewing) .tools { margin-left: auto; }
      }
      @media (max-width: 700px) {
        :host {
          height: 100dvh;
          min-height: -webkit-fill-available;
          --oppai-dock-clear: calc(164px + env(safe-area-inset-bottom));
        }
        .phone-only { display: flex !important; }
        .desk-only { display: none !important; }
        header.top {
          flex-wrap: nowrap;
          gap: 12px;
          padding: calc(env(safe-area-inset-top) + 8px) 0 8px 14px;
        }
        header.top .words { padding-right: 14px; }
        header.viewing { padding-right: 8px; }
        .places { display: contents; }
        .places .place { padding: 0; font-size: 24px; letter-spacing: -0.02em; line-height: 44px; color: var(--oppai-word-off); }
        .places .place.on { background: none; color: var(--oppai-text); }
        main { padding: 4px 14px var(--oppai-dock-clear); }
        main.wall-main { padding: 0 0 var(--oppai-dock-clear); }
        main.flush { padding: 0; }
        .rail { display: none; }
        .shell-dock, .shell-dock.short { width: calc(100% - 20px); bottom: calc(env(safe-area-inset-bottom) + 10px); }
        .dock-field { height: 48px; }
        .shell-dock .dock-btn { width: 48px; height: 48px; }
        .shell-dock.short .dock-btn { display: none; }
        .shell-dock .filters-wrap { margin-right: -8px; position: static; }
        .shell-dock .filters-pop { left: 0; right: 0; top: auto; bottom: calc(100% + 8px); width: auto; max-height: 62dvh; overflow-y: auto; }
        .shell-dock .tool { color: var(--oppai-field-ink); }
        .shell-dock .tool.on { background: var(--oppai-go); color: var(--oppai-go-ink); }
        .grid { grid-template-columns: repeat(var(--tile-cols, 2), minmax(0, 1fr)); gap: 14px 8px; }
        .strip.fresh { margin-top: 2px; }
        .strip.fresh .strip-title { font-size: 21px; }
        .find-over { gap: 11px; padding: 56px 13px 12px; }
        .find-play { width: 38px; height: 38px; }
        .find-play .material-symbols-rounded { font-size: 22px; }
        .find-title { font-size: 16px; }
        .find-why { font-size: 13px; }
        .wall-bar { padding: 0 12px 10px; }
        .wall-bar .chips { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; }
        .wall-bar.tags { flex-wrap: nowrap; padding-right: 0; }
        .wall-bar.tags .chips { max-height: none; padding-right: 12px; }
        .chip { height: 40px; }
        .tag-menu { left: 0; width: calc(100vw - 24px); }
        .bulk-bar { width: calc(100% - 20px); max-width: none; flex-wrap: wrap; justify-content: center; }
        .download-area { right: 10px; }
      }
    `,
  ];

  // Ordered ids of the list the viewer was opened from, so arrow keys can page
  // between neighbours (see onKey / stepItem).
  private viewerList: number[] = [];
  /**
   * The items of that list, by id, for the ones the grid's page does not hold.
   *
   * The viewer used to look its item up in `items` alone, which is the grid's current
   * page. Home's rows are their own queries, so a tile there was only found when it
   * happened to be on that page too: Recently added mostly was, and Libby Suggested,
   * which is by design what you have not opened, mostly was not — "Item not found".
   */
  private viewerItems = new Map<number, Media>();

  connectedCallback() {
    super.connectedCallback();
    profileUpdates(this, "library");
    // Hearts from before favourites were server-side go up first, so the first page
    // that comes back already knows about them.
    void this.migrateLocalFavorites().then(() => this.refresh());
    // The shell's menu is the fallback for the whole app: it catches right-clicks
    // that bubble out of any view, including through a child's shadow root. A view
    // that built its own menu has already called preventDefault, which is how the
    // two stay out of each other's way (see onContextMenu).
    this.addEventListener("contextmenu", this.onContextMenu);
    // And a press-and-hold is the same request from a finger.
    this.detachLongPress = attachLongPress(this);
    // Anything nested can ask for a library item to be opened — a link Libby put in
    // a reply, a tile in the browse-together shelf. The shell owns the viewer, so
    // the request rises to here rather than each view learning how to route.
    this.addEventListener(OPEN_MEDIA_EVENT, this.onOpenMedia);
    window.addEventListener("keydown", this.onKey);
    window.addEventListener("oppai-downloads", this.onDownloads as EventListener);
    window.addEventListener("oppai-download-complete", this.onDownloadComplete);
    window.addEventListener("oppai-upload-complete", this.onUploadDone);
    // The disguise can be switched on from Settings without a reload; repaint the
    // few shell labels that describe its public identity.
    window.addEventListener("oppai-incognito", this.onIncognito);
    window.addEventListener("popstate", this.onPopState);
    this.addEventListener(DOCK_GO, this.onDockGo);
    this.openFromLink();
  }

  /** `?open=<id>` opens that item: how Koko's overview page (its Firefox View) links
   *  into the library. `?go=<where>` opens a screen (see deep-link.ts): how Koko's
   *  menu reaches every part of the app. The parameters are taken off the address
   *  straight away, so a reload or a bookmark lands on the library rather than the
   *  item or screen again. */
  private openFromLink() {
    let id = 0;
    let link: ReturnType<typeof readGoLink> = null;
    try {
      const url = new URL(location.href);
      const params = ["open", ...GO_LINK_PARAMS].filter((name) => url.searchParams.has(name));
      if (!params.length) return;
      id = Number(url.searchParams.get("open"));
      link = readGoLink(url.searchParams);
      for (const name of params) url.searchParams.delete(name);
      history.replaceState(history.state, "", url.pathname + (url.search || "") + url.hash);
    } catch {
      return;
    }
    if (link) {
      this.go(link.section, link.mode);
      if (link.face) this.pickGameFace(link.face);
      // After go(): changing section clears the panel Settings was last sent to.
      if (link.tab) this.settingsTab = link.tab as SettingsTab;
      if (link.upload && !this.uploadOpen) this.toggleUpload();
    }
    if (Number.isInteger(id) && id > 0) this.openItem(id);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener("popstate", this.onPopState);
    this.removeEventListener(DOCK_GO, this.onDockGo);
    this.wallObserver?.disconnect();
    window.clearTimeout(this.shapeTimer);
    this.stopFlip();
    this.removeEventListener("contextmenu", this.onContextMenu);
    this.detachLongPress?.();
    this.removeEventListener(OPEN_MEDIA_EVENT, this.onOpenMedia);
    window.removeEventListener("keydown", this.onKey);
    window.removeEventListener("oppai-downloads", this.onDownloads as EventListener);
    window.removeEventListener("oppai-download-complete", this.onDownloadComplete);
    window.removeEventListener("oppai-upload-complete", this.onUploadDone);
    window.removeEventListener("oppai-incognito", this.onIncognito);
    document.removeEventListener("pointerdown", this.onFiltersOutside, true);
    document.removeEventListener("pointerdown", this.onTagsOutside, true);
    window.clearTimeout(this.tagSearch?.timer);
    this.tagSearch?.abort?.abort();
    if (this.uploadSettle) clearTimeout(this.uploadSettle);
    // Nothing in flight should outlive the view: an abandoned page would land on a
    // disconnected element, and the observer would keep the grid's last node alive.
    if (this.searchDebounce) clearTimeout(this.searchDebounce);
    this.pageAbort?.abort();
    this.homeAbort?.abort();
    this.moreObserver?.disconnect();
  }

  /**
   * Keeps the "load more" sentinel observed as the grid re-renders.
   *
   * An observer rather than a button or a scroll handler: it fires once, early, off
   * the main thread, and asks for the next page before the end of this one is reached.
   * rootMargin gives it a screen of warning so the grid rarely shows a gap.
   */
  protected updated(changed: Map<string, unknown>) {
    super.updated?.(changed as never);
    if (!this.wallObserver) {
      const main = this.renderRoot.querySelector("main");
      if (main) {
        // The content box, so a scrollbar that takes width is already out of it. Rounded
        // down: a fraction over would be a row a pixel too wide, and a sideways scroll.
        this.wallObserver = new ResizeObserver(([entry]) => {
          const width = Math.floor(entry.contentRect.width);
          if (width > 0 && width !== this.wallWidth) this.wallWidth = width;
        });
        this.wallObserver.observe(main);
      }
    }
    if (changed.has("filtersOpen")) {
      if (this.filtersOpen) document.addEventListener("pointerdown", this.onFiltersOutside, true);
      else document.removeEventListener("pointerdown", this.onFiltersOutside, true);
    }
    if (changed.has("tagMenu") && !this.tagMenu !== !changed.get("tagMenu")) {
      if (this.tagMenu) document.addEventListener("pointerdown", this.onTagsOutside, true);
      else document.removeEventListener("pointerdown", this.onTagsOutside, true);
    }
    // Back from an item to where the wall was. It used to be put back at the top, which
    // in a long library is a long way from the picture you had just opened.
    if (changed.has("selectedId") && this.selectedId == null && this.wallScroll) {
      const main = this.renderRoot.querySelector("main");
      if (main) main.scrollTop = this.wallScroll;
      this.wallScroll = 0;
    }
    const sentinel = this.renderRoot?.querySelector(".more-sentinel");
    if (!sentinel) {
      this.moreObserver?.disconnect();
      this.moreObserver = undefined;
      return;
    }
    if (!this.moreObserver) {
      this.moreObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) void this.loadMore();
        },
        { rootMargin: "600px 0px" },
      );
    } else if (sentinel === this.sentinel && !["items", "loading", "loadingMore", "wallWidth"].some((k) => changed.has(k))) {
      // Watched already, and nothing that would move it has changed. Watching it again is
      // how a sentinel still on screen after a page arrives asks for the next, but this
      // runs on every render, and a render per keystroke has nothing to ask.
      return;
    }
    this.sentinel = sentinel;
    this.moreObserver.disconnect();
    this.moreObserver.observe(sentinel);
  }

  private sentinel: Element | null = null;
  /** How far down the wall was when an item was opened off it. */
  private wallScroll = 0;

  private onIncognito = () => {
    this.requestUpdate();
  };

  /**
   * The application-wide right-click menu.
   *
   * Three cases, most specific first: a library tile acts on that item, the open
   * item in the viewer acts on that item, and anything else gets the shell menu. A
   * view that owns its own menu (Chat) has already handled the event, and text
   * fields keep the browser's own menu so Paste stays reachable.
   *
   * The viewer case is what makes "send this to Libby" reachable from the place
   * you are actually looking at a picture. Before, the picture you had open was the
   * one thing on screen with no menu: right-clicking it gave the shell's, and the
   * item had to be closed and found again in the grid to be shared.
   */
  private onContextMenu = (event: MouseEvent) => {
    if (event.defaultPrevented || nativeMenuWanted(event)) return;
    const path = event.composedPath();
    const at = (selector: string) =>
      path.find((node) => (node as HTMLElement)?.classList?.contains?.(selector)) as HTMLElement | undefined;
    const inViewer = path.some((node) => (node as HTMLElement)?.tagName?.toLowerCase?.() === "oppai-viewer");

    const tileID = Number(at("tile")?.dataset.id);
    let items: MenuItem[];
    if (Number.isFinite(tileID) && tileID > 0) items = this.tileMenuItems(tileID, event);
    else if (inViewer && this.selectedId != null) items = this.tileMenuItems(this.selectedId, event, true);
    else items = this.shellMenuItems();
    if (!items.length) return;
    event.preventDefault();
    openMenu({ x: event.clientX, y: event.clientY, items });
  };

  private tileMenuItems(id: number, event: MouseEvent, open = false): MenuItem[] {
    const item = this.knownItem(id);
    if (!item) return [];
    const fav = this.favorites.has(id);
    const shareable = canShare(item);
    return [
      ...(open ? [] : [{ label: "Open", icon: "open_in_full", run: () => this.openItem(id) }]),
      ...(item.kind === "game"
        ? [{ label: "Open in Launchy", icon: "sports_esports", hint: "on this PC", run: () => { location.href = launchyGameLink(id); } }]
        : []),
      // The app's menu stands where the browser's would, so its "Save image as" is
      // here; Shift with the right-click still brings the browser's own.
      ...(item.kind === "image" || item.kind === "gif" || item.kind === "video"
        ? [{ label: "Save to PC", icon: "download", hint: "Shift+right-click: browser menu", run: () => saveToPC(api.downloadURL(id)) }]
        : []),
      { label: fav ? "Remove from favorites" : "Add to favorites", icon: fav ? "heart_minus" : "favorite", run: () => this.toggleFavorite(id) },
      ...(open ? [] : [{ label: this.selectMode ? "Toggle selection" : "Select items", icon: "check_box", run: () => this.selectMode ? this.toggleSelected(id) : this.toggleSelectMode() }]),
      // A list in an order you chose, which is the one thing the tags cannot express.
      { label: "Add to collection…", icon: "playlist_add",
        run: () => this.openCollectionMenu([id], event.clientX, event.clientY) },
      // Only while looking at one: "remove from collection" needs a collection to
      // mean, and on any other screen it would be a menu entry with no referent.
      ...(this.openCollection
        ? [{ label: `Take off "${this.openCollection.name}"`, icon: "playlist_remove",
             run: () => void this.removeFromOpenCollection(id) }]
        : []),
      menuDivider,
      // The two ways to hand her a picture, one entry each and Libby's by name. Both
      // disabled rather than hidden when there is nothing showable, so the entry not
      // being there reads as "this build can't do it" instead of "not this item".
      // There is no "Share with…" any more: the library is Libby's, and a card
      // character is a SillyTavern card with no part in it.
      { label: "Show Libby now", icon: "send", disabled: shareable ? false : true,
        hint: "attach to a message",
        run: () => void this.share(item, { id: "libby", name: "Libby" } as ChatCharacter) },
      { label: "Save for Libby to send later", icon: "add_photo_alternate", disabled: shareable ? false : true,
        hint: "her gallery",
        run: () => void this.saveForLater(item) },
      // Who the picture is *of*, which is a different question from what is in it.
      // Only offered for stills: a video is not a portrait of anyone, and tagging one
      // as her would put her face on something she is not in for most of its length.
      ...((item.kind === "image" || item.kind === "gif")
        ? [{ label: "Is this Libby?", icon: "face_retouching_natural",
             run: () => this.openIdentityMenu(item, event.clientX, event.clientY) }]
        : []),
      // A picture made here, or one of hers, can be redone with its own recipe.
      ...(studioEditable(item)
        ? [{ label: "Edit in the studio", icon: "brush", run: () => this.editInStudio(item.id) }]
        : []),
      { label: "Copy title", icon: "content_copy", run: () => void navigator.clipboard.writeText(item.title) },
      { label: "Open the file", icon: "open_in_new", run: () => window.open(api.streamURL(id), "_blank") },
      menuDivider,
      { label: "Delete", icon: "delete", danger: true, run: () => void this.deleteOne(id) },
    ];
  }

  /**
   * Second step of "Is this Libby?": the verdict.
   *
   * Three answers rather than a toggle, because "yes, and this is one of the pictures
   * that define what she looks like" is a genuinely different thing to say than "yes".
   * "No" is an answer too, not an absence — it is recorded, so recognition does not put
   * the tag straight back on the next pass.
   */
  private openIdentityMenu(item: Media, x: number, y: number) {
    const decide = async (isLibby: boolean, reference = false) => {
      try {
        await api.markLibbyIdentity({ mediaId: item.id, isLibby, reference });
        mascotSay(isLibby
          ? (reference ? `Saved as one of the pictures of me.` : `Noted — that one's me.`)
          : `Noted — that one isn't me.`);
        // The tag lives on the item, so what the grid shows is now out of date.
        void this.refresh();
      } catch (error) {
        mascotSay((error as Error).message || "Couldn't save that.", "error");
      }
    };
    openMenu({
      x, y, title: `"${item.title}"`,
      items: [
        { label: "Yes, that's Libby", icon: "check", run: () => void decide(true) },
        { label: "Yes — and use it as a reference", icon: "star", run: () => void decide(true, true) },
        menuDivider,
        { label: "No, that isn't her", icon: "close", run: () => void decide(false) },
      ],
    });
  }

  private async share(item: Media, character: ChatCharacter) {
    try {
      await shareWithCharacter(item, character.id);
      // Only switch once the bytes are in hand: landing in Chat and then failing
      // would leave the user in the wrong view with nothing to show for it.
      this.closeItem();
      this.selectSection("chat");
    } catch (error) {
      mascotSay((error as Error).message || `Couldn't share with ${character.name}.`, "error");
    }
  }

  /**
   * Gives her the picture to keep, staying where you are.
   *
   * The scan is local and takes a moment, so it is announced; the result says which
   * shelf it landed on, because that decides whether she can ever send it — a
   * picture filed as "someone else" is one she remembers but never sends as herself,
   * and the Images panel in Chat is where to correct that.
   */
  private async saveForLater(item: Media) {
    mascotSay(`Saving "${item.title}" for me…`);
    try {
      const image = await saveForCharacter(item, "libby");
      mascotSay(image.subject === "other"
        ? `Kept it. It doesn't look like me, so it's on my "someone else" shelf — tell me otherwise under Chat › Images.`
        : `Kept it — I can send that one later.`);
    } catch (error) {
      mascotSay((error as Error).message || "Couldn't save that for Libby.", "error");
    }
  }

  private shellMenuItems(): MenuItem[] {
    const dark = loadTheme() !== "light";
    return [
      { label: "Add media", icon: "add", run: () => this.toggleUpload() },
      { label: "Import from a URL", icon: "link", run: () => this.openScrape() },
      { label: "Refresh library", icon: "refresh", run: () => void this.refresh() },
      menuDivider,
      { label: "Home", icon: "home", run: () => this.selectSection("home") },
      { label: "Favourites", icon: "favorite", run: () => this.selectSection("favorites") },
      { label: "Chat", icon: "chat_bubble", run: () => this.selectSection("chat") },
      { label: "Create", icon: "auto_awesome", run: () => this.selectSection("imagegen") },
      { label: "Sprite studio", icon: "face_retouching_natural", run: () => this.selectSection("studio") },
      menuDivider,
      { label: dark ? "Switch to light theme" : "Switch to dark theme", icon: dark ? "light_mode" : "dark_mode", run: () => this.flipTheme() },
      { label: "Settings", icon: "settings", run: () => this.selectSection("settings") },
    ];
  }

  private flipTheme() {
    const next = loadTheme() === "light" ? "dark" : "light";
    saveTheme(next);
    applyTheme(next);
  }

  /** Deletes one item, used by the tile menu — the bulk bar handles selections. */
  private async deleteOne(id: number) {
    const item = this.knownItem(id);
    if (!item || !confirm(`Delete "${item.title}"? This cannot be undone.`)) return;
    this.busy = true;
    try {
      await api.deleteMedia(id);
      if (this.selectedId === id) this.closeItem();
      await this.refresh();
    } catch (err) {
      mascotSay(`Couldn't delete that: ${(err as Error).message}`, "error");
    } finally {
      this.busy = false;
    }
  }

  private onDownloads = (event: CustomEvent<DownloadTask[]>) => {
    this.downloads = event.detail;
  };

  private onDownloadComplete = () => this.refresh();

  // In the viewer, Left/Right page between items and Escape closes it. Guarded so
  // it never fires while typing in the search box or with the upload dialog open.
  // Comics are the exception: there the arrows turn pages (the viewer owns them),
  // so the shell stands down and only Escape still closes.
  private onKey = (e: KeyboardEvent) => {
    if (isTypingTarget(e)) return;
    // The safe keys work everywhere, viewer or not: they exist for the moment
    // somebody walks in, which is not a moment to be on the right screen first.
    switch (safeKeyAction(e)) {
      case "toggle":
        e.preventDefault();
        this.toggleSafe();
        return;
      case "lock":
        e.preventDefault();
        this.logout();
        return;
    }
    if (e.key === "/" && this.selectedId == null && isLibrarySection(this.section)
      && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const box = this.renderRoot.querySelector<HTMLInputElement>(".dock-field input");
      if (box) {
        e.preventDefault();
        box.focus();
        return;
      }
    }
    if (e.key === "Escape" && this.uploadOpen) {
      this.toggleUpload();
      return;
    }
    if (e.key === "Escape" && this.filtersOpen) {
      this.filtersOpen = false;
      return;
    }
    if (this.selectedId == null || this.uploadOpen) return;
    const reading = this.knownItem(this.selectedId)?.kind === "comic";
    switch (e.key) {
      case "ArrowRight":
        if (reading) return;
        e.preventDefault();
        this.stepItem(1);
        break;
      case "ArrowLeft":
        if (reading) return;
        e.preventDefault();
        this.stepItem(-1);
        break;
      case "Escape":
        this.closeItem();
        break;
    }
  };

  private stepItem = (dir: number) => {
    if (this.selectedId == null) return;
    const i = this.viewerList.indexOf(this.selectedId);
    if (i < 0) return;
    const j = i + dir;
    if (j < 0 || j >= this.viewerList.length) return;
    this.selectedId = this.viewerList[j];
  };

  /**
   * The query the grid is currently showing, as the server takes it.
   *
   * One place decides what is on screen, so the loader, the "load more" and the
   * cancellation all agree about what they are loading. Section, search box, sort
   * and filter chip are the whole of it.
   */
  private get query(): MediaQuery {
    const q = buildQuery(this.section, this.search, this.filters[this.section], this.refine, this.sort);
    if (q.sort === "shuffle") q.seed = this.shuffleSeed;
    return q;
  }

  /** A string that changes exactly when the query does, for deciding whether a
   *  page that has arrived still belongs on screen. */
  private queryKey(q: MediaQuery): string {
    return [q.kind ?? "", q.q ?? "", (q.tags ?? []).join("\u0001"), q.favorite ? "fav" : "", q.minRating ?? 0, q.sort ?? "newest", q.seed ?? 0].join("|");
  }

  /**
   * Loads the first page of the current query, replacing what is on screen.
   *
   * This used to be the whole library: pages of 200 in a loop until the server ran
   * out, held in one tab's memory, because search and favourites were filters applied
   * in the browser. Both are the server's now (see media_search.go), so a screen costs
   * a screenful — and the collection is allowed to be as large as the disk.
   *
   * The in-flight page is cancelled when a newer one starts. Without that, typing in
   * the search box raced its own requests and the grid could settle on the results for
   * a prefix of what had been typed.
   */
  private async reload(startAt = 0) {
    const q = this.query;
    const key = this.queryKey(q);
    this.startAt = startAt;
    void this.loadMonths(q, key);
    this.pageAbort?.abort();
    const abort = new AbortController();
    this.pageAbort = abort;
    this.loading = true;
    try {
      const page = await api.listMedia({ ...q, limit: MEDIA_PAGE_SIZE, offset: startAt, signal: abort.signal });
      if (this.queryKey(this.query) !== key) return;
      this.items = page.items ?? [];
      this.total = page.total ?? this.items.length;
      this.noteServerFavorites(this.items);
    } catch (err) {
      if (abort.signal.aborted) return;
      mascotSay((err as Error).message || "Couldn't load the library.", "error");
    } finally {
      if (this.pageAbort === abort) this.loading = false;
    }
  }

  /** Whether the last page is in. */
  private get atEnd(): boolean {
    return this.startAt + this.items.length >= this.total;
  }

  /** Whether the order on screen is by date, which is what the month rail is a rail of. */
  private get dated(): boolean {
    return !this.search.trim() && (this.sort === "newest" || this.sort === "oldest");
  }

  /** The rail's counts for a query. Its absence costs the rail and nothing else. */
  private async loadMonths(q: MediaQuery, key: string) {
    if (!this.dated) {
      this.months = [];
      return;
    }
    try {
      const { months } = await api.mediaMonths(q);
      if (this.queryKey(this.query) === key) this.months = months ?? [];
    } catch {
      this.months = [];
    }
  }

  /**
   * Goes to a month on the wall.
   *
   * One already loaded is scrolled to. One further on is not reached by loading
   * everything between: the server's counts say how many items come before it, so the
   * wall starts again from there, and says so (see renderBackToStart).
   */
  private async goToStop(stop: RailStop) {
    this.railOn = stop.key;
    const loaded = stop.offset >= this.startAt && stop.offset < this.startAt + this.items.length;
    if (!loaded) {
      this.items = [];
      await this.reload(stop.offset);
      await this.updateComplete;
    }
    const main = this.renderRoot.querySelector("main");
    const row = this.wallRowAt(stop.offset);
    if (!main) return;
    const top = row && stop.offset > 0 && loaded
      ? main.scrollTop + row.getBoundingClientRect().top - main.getBoundingClientRect().top
      : 0;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    main.scrollTo({ top, behavior: loaded && !still ? "smooth" : "auto" });
  }

  /** The row on screen that holds an item, by its place in the query's order. */
  private wallRowAt(offset: number): HTMLElement | null {
    let found: HTMLElement | null = null;
    for (const row of this.renderRoot.querySelectorAll<HTMLElement>(".wall-row[data-at]")) {
      if (Number(row.dataset.at) > offset) break;
      found = row;
    }
    return found;
  }

  /** The shapes of the pictures the tiles were actually given, where they turned out not to
   *  be what the server had on record (or it had nothing). See wall.ts tileRatio. */
  private seenShapes = new Map<number, number>();
  private shapeTimer = 0;
  /** Counts the times that map has changed: the wall is only worked out again when
   *  something it is drawn from has (see hang). */
  private shapesRead = 0;
  private shape = (m: Media) => tileRatio(m, this.seenShapes.get(m.id));

  /** A wall of these, one tile a picture. Only something with a picture stands two rows
   *  tall: a game nobody has art for was as likely as any to be the largest thing there. */
  private rowsOf(items: readonly Media[]) {
    return layoutWall(items.map(this.shape), this.wallWidth, rowTarget(this.density, this.wallWidth), undefined, (i) => hasThumbnail(items[i]));
  }

  /** Hangs the wall again around a picture that arrived in another shape. A page of them
   *  arrives together, so they are gathered up rather than each moving the rest. */
  private noteShape(m: Media, img: HTMLImageElement) {
    const arrived = img.naturalWidth / img.naturalHeight;
    if (this.flip?.id === m.id || !shapeDiffers(m, this.seenShapes.get(m.id) ?? 0, arrived)) return;
    this.seenShapes.set(m.id, arrived);
    if (this.shapeTimer) return;
    this.shapeTimer = window.setTimeout(() => {
      this.shapeTimer = 0;
      this.shapesRead++;
      this.requestUpdate();
    }, 120);
  }

  /** The comic under the pointer, and which of its pages its tile is showing. */
  @state() private flip: { id: number; page: number } | null = null;
  private flipTimer = 0;

  /** Turns a comic's pages on its tile while the pointer rests on it. Each page is fetched
   *  before it is shown, so a slow one holds the last page rather than flashing empty. */
  private startFlip(m: Media, e: PointerEvent) {
    if (m.kind !== "comic" || (m.pageCount ?? 0) < 2 || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    this.stopFlip();
    let page = 1;
    const tile = e.currentTarget as HTMLElement;
    const next = () => {
      // Opening the comic takes the tile away without the pointer ever leaving it.
      if (!tile.isConnected) return this.stopFlip();
      const turn = page >= m.pageCount! ? 1 : page + 1;
      const img = new Image();
      const token = this.flipTimer;
      img.onload = img.onerror = () => {
        // The pointer has gone to another tile, or off the wall.
        if (this.flipTimer !== token) return;
        page = turn;
        this.flip = { id: m.id, page };
        this.flipTimer = window.setTimeout(next, 1100);
      };
      img.src = api.pageURL(m.id, turn);
    };
    this.flipTimer = window.setTimeout(next, 500);
  }

  private stopFlip() {
    window.clearTimeout(this.flipTimer);
    this.flipTimer = 0;
    this.flip = null;
  }

  /** Lights the month the top of the wall is in. Once a frame at most, and a halving
   *  search over the rows rather than a walk: a long session has hundreds. */
  private railFrame = 0;
  private onWallScroll = () => {
    if (this.railFrame || !this.months.length) return;
    this.railFrame = requestAnimationFrame(() => {
      this.railFrame = 0;
      const main = this.renderRoot.querySelector("main");
      const rows = this.renderRoot.querySelectorAll<HTMLElement>(".wall-row[data-at]");
      if (!main || !rows.length) return;
      const line = main.getBoundingClientRect().top + 60;
      let low = 0;
      let high = rows.length - 1;
      while (low < high) {
        const middle = (low + high) >> 1;
        if (rows[middle].getBoundingClientRect().bottom < line) low = middle + 1;
        else high = middle;
      }
      this.railOn = stopAt(this.stops, Number(rows[low].dataset.at))?.key ?? "";
    });
  };

  private get stops(): RailStop[] {
    return this.dated ? railStops(this.months, this.sort === "oldest" ? "oldest" : "newest") : [];
  }

  /** Appends the next page. Called by the sentinel at the end of the grid. */
  private async loadMore() {
    if (this.loading || this.loadingMore || this.atEnd) return;
    const q = this.query;
    const key = this.queryKey(q);
    const from = this.startAt;
    this.loadingMore = true;
    try {
      const page = await api.listMedia({ ...q, limit: MEDIA_PAGE_SIZE, offset: from + this.items.length });
      // A page that arrives after the query moved on is discarded rather than mixed
      // into results it does not belong to.
      if (this.queryKey(this.query) !== key || this.startAt !== from) return;
      const seen = new Set(this.items.map((m) => m.id));
      this.items = [...this.items, ...(page.items ?? []).filter((m) => !seen.has(m.id))];
      this.total = page.total ?? this.total;
      this.noteServerFavorites(page.items ?? []);
    } catch {
      /* A page that failed to load is retried by scrolling; nothing to say. */
    } finally {
      this.loadingMore = false;
    }
  }

  /**
   * Home's shelves, each a bounded query rather than a slice of the whole library.
   *
   * A handful of small requests in parallel, every one of them indexed and none of them
   * larger than a row of tiles. The wall they hang on is the ordinary query (reload).
   *
   * What is asked of the library itself is waited for together, so the page is not dealt
   * out a shelf at a time under the reader. What is asked of something else is given a
   * moment and then done without: the gallery's answer goes by way of the generator, and
   * with that switched off Home used to say "Opening the vault…" until the call gave up.
   */
  private async loadHome() {
    const abort = new AbortController();
    this.homeAbort?.abort();
    this.homeAbort = abort;
    const seen = this.recents.map((r) => r.id);
    // Refused where no generator is set up, and by InvokeAI, which has no "all".
    const made = api.galleryImages("all", 0, 14, "newest", undefined, true).then((r) => r.items ?? []).catch(() => [] as GalleryImage[]);
    // The server's own list of them: naming the sites asks nothing of the sites.
    const sources = api.sources().then((r) => r.sources ?? []).catch(() => [] as RemoteSource[]);
    const soon = <T,>(answer: Promise<T>, meanwhile: T) =>
      Promise.race([answer, new Promise<T>((resolve) => window.setTimeout(resolve, 700, meanwhile))]);
    try {
      const [stats, fresh, suggested, rediscover, favorites, moments, madeSoon, sourcesSoon] = await Promise.all([
        api.libraryStats(abort.signal).catch(() => null),
        api.freshMedia(seen, this.freshTurn, abort.signal).catch(() => ({ items: [] as Media[], picks: [] as FreshPick[] })),
        api.suggestedMedia(seen, abort.signal).catch(() => ({ items: [] as Media[], because: [] as string[] })),
        api.rediscoverMedia(seen, abort.signal).then((r) => r.items ?? []).catch(() => [] as Media[]),
        api.listMedia({ favorite: true, limit: 16, signal: abort.signal }).then((p) => p.items ?? []).catch(() => [] as Media[]),
        api.recentBookmarks(12, abort.signal).then((r) => r.bookmarks ?? []).catch(() => [] as Bookmark[]),
        soon(made, this.home?.made ?? []),
        soon(sources, this.home?.sources ?? []),
      ]);
      if (abort.signal.aborted) return;
      this.stats = stats;
      const freshItems = fresh.items ?? [];
      const inFresh = new Set(freshItems.map((m) => m.id));
      this.home = {
        fresh: freshItems, picks: new Map((fresh.picks ?? []).map((p) => [p.id, p])), favorites, moments, rediscover,
        // Both rows are for what you have not seen, and the same video in each is one of
        // them wasted.
        suggested: (suggested.items ?? []).filter((m) => !inFresh.has(m.id)), because: suggested.because ?? [],
        made: madeSoon, sources: sourcesSoon,
      };
      this.noteServerFavorites([...favorites, ...freshItems, ...(suggested.items ?? []), ...rediscover]);
      const late = await Promise.all([made, sources]);
      if (abort.signal.aborted || !this.home) return;
      if (late[0] !== madeSoon || late[1] !== sourcesSoon) this.home = { ...this.home, made: late[0], sources: late[1] };
    } catch {
      /* Home degrades to whatever shelves did arrive. */
    }
  }

  /** Another row of Fresh finds than the day's first. */
  private async showOthers() {
    if (this.freshBusy) return;
    this.freshBusy = true;
    try {
      const fresh = await api.freshMedia(this.recents.map((r) => r.id), this.freshTurn + 1);
      this.freshTurn++;
      if (this.home && fresh.items?.length) {
        this.home = { ...this.home, fresh: fresh.items, picks: new Map((fresh.picks ?? []).map((p) => [p.id, p])) };
        this.noteServerFavorites(fresh.items);
        await this.updateComplete;
        const row = this.renderRoot.querySelector(".strip.fresh .strip-row");
        if (row) row.scrollLeft = 0;
        fadeIn(row);
      }
    } catch { /* said already */ } finally {
      this.freshBusy = false;
    }
  }

  /** The filter chips for a kind: the tags most of that kind's items carry.
   *
   *  Asked of the server, which can count them. The client used to work them out from
   *  every row it had downloaded, so which chips appeared depended on how much had
   *  loaded. */
  private async loadChips(kind: Kind) {
    try {
      const { items } = await api.topTags(kind, CHIPS_SHOWN);
      if (this.section === kind) this.chipTags = items ?? [];
    } catch {
      this.chipTags = [];
    }
  }

  /**
   * Starts a screen's chunk loading and re-renders when it arrives.
   *
   * Idempotent, and safe to call on every navigation: loadView keeps one promise per
   * chunk, so two quick taps on Chat do not start two fetches.
   */
  private ensureView(section: string) {
    const key = viewKey(section);
    if (!key || this.viewReady.has(key)) return;
    void loadView(section)
      .then(() => {
        // A new Set rather than a mutation: Lit compares by identity.
        this.viewReady = new Set(this.viewReady).add(key);
      })
      .catch(() => {
        mascotSay("That screen failed to load. Try again?", "error");
      });
  }

  /** Whether a screen can be rendered yet. */
  private ready(section: string): boolean {
    const key = viewKey(section);
    return !key || this.viewReady.has(key);
  }

  /** Reloads whatever the current screen is, after something changed it. */
  private refresh() {
    void this.loadHome();
    void this.reload();
    if (KIND_ORDER.includes(this.section as Kind)) void this.loadChips(this.section as Kind);
    void this.loadCollections();
  }

  // --- Navigation / state -------------------------------------------------
  /** The studio's mode switch crossing between Create and Sprites, which are two
      elements behind one header. */
  private onStudioMode = (e: CustomEvent<{ section: "imagegen" | "studio" }>) => this.selectSection(e.detail.section);

  /** The studio saying which of Image and Video it is showing, which means a request for
      one of them has been taken up and must not be re-applied to the next studio built. */
  private onCreateMode = () => {
    this.createRequest = null;
  };

  /** The Video studio's setup card, sending someone to where ComfyUI is set up. */
  private openImageGenSettings = () => {
    this.selectSection("settings");
    this.settingsTab = "imagegen";
    this.settingsPart = "video";
  };

  /** Libby's own settings are in her chat; Settings has a row that leads there. */
  private openLibbySettings = () => {
    this.selectSection("chat");
    this.chatSettings = true;
  };

  private selectSection(id: Section) {
    if (isLibrarySection(id)) this.lastLibrary = id;
    else if (id === "imagegen" || id === "studio") this.lastCreate = id;
    if (id === this.section) return;
    this.settingsTab = "";
    this.settingsPart = "";
    this.chatSettings = false;
    if (id !== "browse") this.browseAt = "";
    // A picture being edited belongs to one visit to Create; coming back later
    // should not reopen it.
    if (id !== "imagegen") this.editMediaId = 0;
    // Fetch the screen's code as the section changes, not before.
    this.ensureView(id);
    this.section = id;
    this.selectedId = null;
    this.search = "";
    // A new section is a new query, so what is on screen goes rather than lingering
    // under the next heading while its replacement loads.
    this.items = [];
    this.total = 0;
    this.startAt = 0;
    this.railOn = "";
    this.months = [];
    this.openCollection = null;
    this.tagMenu = null;
    this.wallScroll = 0;
    // After the assignments above: the loads read the section from the element.
    if (id === "home") void this.loadHome();
    if (id === "collections") void this.loadCollections();
    else void this.reload();
    if (KIND_ORDER.includes(id as Kind)) void this.loadChips(id as Kind);
    void this.updateComplete.then(() => fadeIn(this.renderRoot.querySelector("main")));
  }
  /**
   * Opens an item something else asked for.
   *
   * The queue is the whole library rather than whatever grid happens to be on
   * screen: what she linked need not be in the current section at all, and arrow
   * keys paging into a list the item is not part of would be worse than a broad
   * one. Refreshes first if it is unknown here — a link can name something added
   * since this view last loaded.
   */
  private onOpenMedia = async (event: Event) => {
    const { id, at } = (event as CustomEvent<{ id: number; at?: number }>).detail;
    this.viewerStartAt = at && at > 0 ? at : 0;
    let queue = this.items;
    if (!queue.some((item) => item.id === id)) {
      // One item, by id. This used to reload the library to find out whether the id
      // existed — which, while the client held all of it, meant a link Libby sent
      // could cost a full re-fetch of the collection.
      try {
        const item = await api.getMedia(id);
        // Beside the loaded items rather than among them: those are the wall, and an
        // item put on it here would hang at the top of a month it does not belong to.
        queue = [item, ...queue];
        this.noteServerFavorites([item]);
      } catch {
        mascotSay("That one isn't in the library any more.", "error");
        return;
      }
    }
    this.openItem(id, queue);
  };

  /** Opens the Create screen with a library picture's settings loaded. */
  private editInStudio(id: number) {
    this.editMediaId = id;
    this.selectedId = null;
    this.selectSection("imagegen");
  }

  private openItem(id: number, list?: Media[]) {
    this.ensureView("viewer");
    if (list && list.length) {
      this.viewerList = list.map((m) => m.id);
      this.viewerItems = new Map(list.map((m) => [m.id, m]));
    } else if (!this.viewerList.includes(id)) {
      this.viewerList = [id];
    }
    // Opening the viewer is a place you can go back from. One history entry per
    // viewer session, however many items are paged through inside it, so the back
    // button — or the phone's back gesture — closes the viewer and lands where you
    // opened it: the chat, with the conversation still there, rather than leaving
    // the app. See onPopState and willUpdate.
    if (!this.viewerPushed) {
      try { history.pushState({ oppaiViewer: true }, ""); this.viewerPushed = true; } catch { /* file: URLs, sandboxed frames */ }
    }
    // What the suggestions leave out. Recorded here rather than in the viewer
    // because this is the one place an item is opened from, whichever screen
    // asked for it. See recents.ts.
    this.recents = noteOpened(id);
    if (this.selectedId == null) this.wallScroll = this.renderRoot.querySelector("main")?.scrollTop ?? 0;
    this.selectedId = id;
  }
  private closeItem = () => {
    this.selectedId = null;
  };
  /**
   * The viewer's More like this. The item picked need not be in the list the viewer
   * was opened on, so the row comes with it, to be known (knownItem), and the item goes
   * in after the current one — the arrow keys then go on along the list you came from,
   * and back lands where you were.
   */
  private onOpenSimilar = (event: Event) => {
    const { id, from } = (event as CustomEvent<{ id: number; from: Media[] }>).detail;
    const items = new Map(this.viewerItems);
    for (const m of from) if (!items.has(m.id)) items.set(m.id, m);
    this.viewerItems = items;
    if (!this.viewerList.includes(id)) {
      const list = [...this.viewerList];
      list.splice(list.indexOf(this.selectedId ?? -1) + 1, 0, id);
      this.viewerList = list;
    }
    this.noteServerFavorites(from);
    this.recents = noteOpened(id);
    this.selectedId = id;
  };
  /** Whether the open viewer put an entry on the history stack. */
  private viewerPushed = false;
  /** Back closes the viewer. The flag is cleared first so willUpdate does not pop
      the entry the browser has just popped. */
  private onPopState = () => {
    if (!this.viewerPushed) return;
    this.viewerPushed = false;
    if (this.selectedId != null) this.selectedId = null;
  };
  protected willUpdate(changed: Map<PropertyKey, unknown>) {
    // Every other way of closing the viewer — its own close button, a search, a
    // section change — retires the history entry too, so back never has a dead
    // press to spend on an entry the viewer left behind.
    if (changed.has("selectedId") && this.selectedId == null && this.viewerPushed) {
      this.viewerPushed = false;
      try { history.back(); } catch { /* nothing to go back to */ }
    }
  }
  /**
   * Typing in the search box.
   *
   * Debounced, because each query is now a request: firing one per keystroke would
   * send six for "beach" and leave the grid settling on whichever came back last.
   * reload() cancels the previous request as well, so the pair of them means the
   * server is asked once, for what was actually typed.
   */
  private onSearchInput(e: Event) {
    this.search = (e.target as HTMLInputElement).value;
    this.selectedId = null;
    if (this.searchDebounce) clearTimeout(this.searchDebounce);
    this.searchDebounce = window.setTimeout(() => void this.reload(), 250);
  }
  private clearSearch() {
    if (this.searchDebounce) clearTimeout(this.searchDebounce);
    this.search = "";
    void this.reload();
  }
  private setTags(section: string, tags: string[]) {
    this.filters = { ...this.filters, [section]: tags };
    void this.reload();
  }

  private toggleTagMenu = () => {
    if (this.tagMenu) {
      this.tagMenu = null;
      return;
    }
    this.tagMenu = { words: "", items: null };
    void this.searchTags("");
    void this.updateComplete.then(() => (this.renderRoot.querySelector(".tag-field input") as HTMLInputElement | null)?.focus());
  };

  private onTagsOutside = (e: PointerEvent) => {
    if (!e.composedPath().some((n) => (n as HTMLElement)?.classList?.contains?.("tag-wrap"))) this.tagMenu = null;
  };

  /** The tags with these words in them, asked for once the typing stops. */
  private searchTags(words: string) {
    window.clearTimeout(this.tagSearch?.timer);
    this.tagSearch?.abort?.abort();
    const kind = this.section;
    const search: { timer: number; abort?: AbortController } = { timer: 0 };
    this.tagSearch = search;
    search.timer = window.setTimeout(async () => {
      search.abort = new AbortController();
      const found = await api.topTags(kind, 80, words, search.abort.signal).then((r) => r.items ?? []).catch(() => null);
      // Closed since, or typed on: that answer is to an old question.
      if (this.tagSearch === search && this.tagMenu && found) this.tagMenu = { words, items: found };
    }, words ? 160 : 0);
  }
  private setSort(sort: MediaSort) {
    if (sort === this.sort) {
      // Picking Shuffle again is asking for another one.
      if (sort === "shuffle") this.reshuffle();
      return;
    }
    this.sort = sort;
    void this.reload();
  }
  private reshuffle() {
    this.shuffleSeed = newShuffleSeed();
    void this.reload();
  }
  private setRefine(change: Partial<LibraryFilters>) {
    this.refine = { ...this.refine, ...change };
    void this.reload();
  }
  private clearRefine() {
    if (this.refine === NO_FILTERS) return;
    this.refine = NO_FILTERS;
    void this.reload();
  }
  /** Closes the Filters menu on a click outside it. Listening only while it is open
   *  keeps a document-wide listener off every other click. */
  private onFiltersOutside = (e: Event) => {
    if (e.composedPath().some((n) => n instanceof HTMLElement && n.classList.contains("filters-wrap"))) return;
    this.filtersOpen = false;
  };
  private toggleFilters() {
    this.filtersOpen = !this.filtersOpen;
  }
  /**
   * Stars an item, on the server.
   *
   * Favourites used to be a Set in localStorage, which made them per-device: a heart
   * tapped on the desktop was not a heart on the phone, and the Favorites section
   * could only be a filter the browser applied over the whole downloaded library. The
   * media table has had a `favorite` column and the PATCH has accepted it all along.
   *
   * The local Set stays as a mirror of what the loaded rows say, so the heart is drawn
   * without a lookup, and it is updated before the request so the tap feels immediate.
   * A failure puts it back.
   */
  private async toggleFavorite(id: number, e?: Event) {
    e?.stopPropagation();
    const wanted = !this.favorites.has(id);
    this.setLocalFavorite(id, wanted);
    try {
      await api.updateMedia(id, { favorite: wanted });
      // The Favorites grid is a server query now, so an item removed there has to
      // leave the page rather than sit on it with an empty heart.
      if (!wanted && this.query.favorite) {
        this.items = this.items.filter((m) => m.id !== id);
        this.total = Math.max(0, this.total - 1);
      }
      if (this.stats) {
        this.stats = { ...this.stats, favorites: Math.max(0, this.stats.favorites + (wanted ? 1 : -1)) };
      }
    } catch (err) {
      this.setLocalFavorite(id, !wanted);
      mascotSay((err as Error).message || "Couldn't save that.", "error");
    }
  }

  /** Moves the heart without asking the server. */
  private setLocalFavorite(id: number, on: boolean) {
    const next = new Set(this.favorites);
    on ? next.add(id) : next.delete(id);
    this.favorites = next;
    this.items = this.items.map((m) => (m.id === id ? { ...m, favorite: on } : m));
  }

  /** Folds what the server says about a page of rows into the local mirror. */
  private noteServerFavorites(rows: Media[]) {
    if (!rows.length) return;
    const next = new Set(this.favorites);
    let changed = false;
    for (const m of rows) {
      const had = next.has(m.id);
      if (m.favorite && !had) {
        next.add(m.id);
        changed = true;
      } else if (!m.favorite && had) {
        next.delete(m.id);
        changed = true;
      }
    }
    if (changed) this.favorites = next;
  }

  /**
   * Moves a localStorage favourites list onto the server, once.
   *
   * Runs before the first load so the hearts someone spent time on do not vanish the
   * release favourites became server-side. One bulk PATCH, and the local key is
   * cleared so a later device with its own list is migrated on its own first run
   * rather than this one re-uploading a stale set.
   */
  private async migrateLocalFavorites() {
    const local = loadFavorites();
    if (local.size === 0) return;
    try {
      await api.bulkMedia("update", [...local], { favorite: true });
      saveFavorites(new Set());
    } catch {
      /* Left in place to try again next time rather than lost. */
    }
  }

  // --- Collections --------------------------------------------------------
  private async loadCollections() {
    try {
      const { items } = await api.listCollections();
      this.collections = items ?? [];
    } catch {
      this.collections = [];
    }
  }

  private async newCollection(withItems: number[] = []) {
    const name = prompt("Name this collection:");
    if (name == null || !name.trim()) return;
    try {
      const { id } = await api.createCollection(name.trim());
      if (withItems.length) await api.addToCollection(id, withItems);
      await this.loadCollections();
      mascotSay(withItems.length
        ? `Made "${name.trim()}" with ${withItems.length} item${withItems.length === 1 ? "" : "s"}.`
        : `Made "${name.trim()}".`, "success");
    } catch (err) {
      mascotSay((err as Error).message || "Couldn't make that collection.", "error");
    }
  }

  /** The "add to collection" menu: the existing lists, plus making a new one. */
  private openCollectionMenu(ids: number[], x: number, y: number) {
    const add = async (collection: Collection) => {
      try {
        const { added } = await api.addToCollection(collection.id, ids);
        await this.loadCollections();
        mascotSay(added === 0
          ? `Already on "${collection.name}".`
          : `Added ${added} to "${collection.name}".`, "success");
      } catch (err) {
        mascotSay((err as Error).message || "Couldn't add that.", "error");
      }
    };
    openMenu({
      x, y,
      title: ids.length === 1 ? "Add to collection" : `Add ${ids.length} items to…`,
      items: [
        ...this.collections.map((c) => ({
          label: c.name,
          icon: "playlist_add",
          hint: `${c.count} item${c.count === 1 ? "" : "s"}`,
          run: () => void add(c),
        })),
        ...(this.collections.length ? [menuDivider] : []),
        { label: "New collection…", icon: "create_new_folder", run: () => void this.newCollection(ids) },
      ],
    });
  }

  private async openCollectionItems(c: Collection) {
    this.openCollection = c;
    this.search = "";
    this.section = "collections";
    this.loading = true;
    try {
      const page = await api.collectionItems(c.id, MEDIA_PAGE_SIZE, 0);
      this.items = page.items ?? [];
      this.total = page.total ?? this.items.length;
      this.openCollection = page.collection ?? c;
      this.noteServerFavorites(this.items);
    } catch (err) {
      mascotSay((err as Error).message || "Couldn't open that collection.", "error");
    } finally {
      this.loading = false;
    }
  }

  private async removeFromOpenCollection(mediaId: number) {
    const c = this.openCollection;
    if (!c) return;
    try {
      await api.removeFromCollection(c.id, mediaId);
      this.items = this.items.filter((m) => m.id !== mediaId);
      this.total = Math.max(0, this.total - 1);
      await this.loadCollections();
    } catch (err) {
      mascotSay((err as Error).message || "Couldn't take that off.", "error");
    }
  }

  private async renameOpenCollection(c: Collection) {
    const name = prompt("Rename this collection:", c.name);
    if (name == null || !name.trim() || name.trim() === c.name) return;
    try {
      await api.renameCollection(c.id, name.trim());
      this.openCollection = { ...c, name: name.trim() };
      await this.loadCollections();
    } catch (err) {
      mascotSay((err as Error).message || "Couldn't rename that.", "error");
    }
  }

  private async deleteCollection(c: Collection) {
    if (!confirm(`Delete the collection "${c.name}"? The items stay in your library.`)) return;
    try {
      await api.deleteCollection(c.id);
      if (this.openCollection?.id === c.id) {
        this.openCollection = null;
        this.items = [];
        this.total = 0;
      }
      await this.loadCollections();
    } catch (err) {
      mascotSay((err as Error).message || "Couldn't delete that.", "error");
    }
  }

  // --- Bulk selection -----------------------------------------------------
  private toggleSelectMode = () => {
    this.selectMode = !this.selectMode;
    if (!this.selectMode) this.selected = new Set();
    this.pickAnchor = null;
  };
  private exitSelect() {
    this.selectMode = false;
    this.selected = new Set();
    this.pickAnchor = null;
  }
  private toggleSelected(id: number, e?: Event) {
    e?.stopPropagation();
    const next = new Set(this.selected);
    next.has(id) ? next.delete(id) : next.add(id);
    this.selected = next;
    this.pickAnchor = id;
  }
  /** A tile's click: opens it, or picks it in select mode — and Ctrl or Shift with
      the click picks from anywhere, starting select mode on the way. */
  private clickTile(e: MouseEvent, id: number, list?: Media[]) {
    if (!this.selectMode && !isPickClick(e)) {
      this.openItem(id, list);
      return;
    }
    // Shift-click is also the browser's extend-the-text-selection.
    if (e.shiftKey) window.getSelection()?.removeAllRanges();
    this.selectMode = true;
    const order = (list ?? this.items).map((m) => m.id);
    const next = pickClick(order, { selected: this.selected, anchor: this.pickAnchor }, id, e);
    this.selected = next.selected;
    this.pickAnchor = next.anchor;
  }
  private async bulkDelete() {
    const ids = [...this.selected];
    if (!ids.length) return;
    if (!confirm(`Delete ${ids.length} item${ids.length === 1 ? "" : "s"}? This cannot be undone.`))
      return;
    this.busy = true;
    try {
      await api.bulkMedia("delete", ids);
      const line = libbyReact("libraryDelete", { count: ids.length });
      mascotSay(line.message, "success", { emotion: line.emotion, intensity: line.intensity });
      // The favourite went with the row (it is a column on it), so only the local
      // mirror needs clearing.
      const favs = new Set(this.favorites);
      ids.forEach((id) => favs.delete(id));
      this.favorites = favs;
      this.exitSelect();
      await this.refresh();
    } catch (err) {
      console.error("bulk delete", err);
    } finally {
      this.busy = false;
    }
  }
  private async bulkTags(mode: "add" | "remove") {
    const ids = [...this.selected];
    if (!ids.length) return;
    const raw = prompt(
      mode === "add" ? "Add tags (comma-separated):" : "Remove tags (comma-separated):",
    );
    if (raw == null) return;
    const tags = raw
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    if (!tags.length) return;
    this.busy = true;
    try {
      await api.bulkMedia("update", ids, mode === "add" ? { addTags: tags } : { removeTags: tags });
      await this.refresh();
    } catch (err) {
      console.error("bulk tags", err);
    } finally {
      this.busy = false;
    }
  }
  private async bulkChangeKind() {
    const ids = [...this.selected];
    if (!ids.length) return;
    const kind = prompt("Change type to (video, gif, image, comic, game):");
    if (kind == null) return;
    const k = kind.trim().toLowerCase();
    if (!KIND_ORDER.includes(k as Kind)) {
      alert(`Unknown type "${k}".`);
      return;
    }
    this.busy = true;
    try {
      await api.bulkMedia("update", ids, { kind: k as Media["kind"] });
      this.exitSelect();
      await this.refresh();
    } catch (err) {
      console.error("bulk kind", err);
    } finally {
      this.busy = false;
    }
  }
  private async bulkFavorite() {
    // One PATCH for the selection. Favourites are the server's now, so this is the
    // same thing the heart on a tile does, in bulk.
    const ids = [...this.selected];
    if (!ids.length) return;
    ids.forEach((id) => this.setLocalFavorite(id, true));
    try {
      await api.bulkMedia("update", ids, { favorite: true });
      if (this.stats) this.stats = { ...this.stats, favorites: this.stats.favorites + ids.length };
    } catch (err) {
      ids.forEach((id) => this.setLocalFavorite(id, false));
      mascotSay((err as Error).message || "Couldn't star those.", "error");
    }
    this.exitSelect();
  }
  private logout() {
    this.dispatchEvent(new CustomEvent("logout", { bubbles: true, composed: true }));
  }

  /** Veils explicit tiles and takes Libby off the screen, or puts it all back. */
  private toggleSafe() {
    this.safe = !this.safe;
    saveSafeMode(this.safe);
    // Whatever is playing goes quiet with the screen.
    if (this.safe) {
      for (const video of this.renderRoot.querySelectorAll("video")) video.muted = true;
      this.renderRoot.querySelector("oppai-viewer")?.renderRoot?.querySelectorAll("video").forEach((video) => (video.muted = true));
    }
  }

  /** Where the open viewer's video is, for the Libby drawer's "watching together". */
  private viewerPlayback = () => this.renderRoot.querySelector("oppai-viewer")?.playback() ?? null;

  // --- Upload -------------------------------------------------------------
  private toggleUpload = () => {
    this.uploadOpen = !this.uploadOpen;
    this.dragActive = false;
  };
  private browse() {
    (this.renderRoot.querySelector("#file") as HTMLInputElement)?.click();
  }
  /**
   * Hands the chosen files to the upload manager.
   *
   * This used to be a loop of whole-file POSTs awaited right here, which is why a
   * long video could not survive leaving the screen and why nothing said how far it
   * had got. The queue owns all of that now — progress, retries, resume, and the
   * fact that it keeps going while the user browses somewhere else. Libby's remark
   * and the grid refresh happen when an upload actually lands (see onUploadDone),
   * rather than being the reason to block here.
   */
  private onFiles(files: FileList | File[]) {
    const list = Array.from(files);
    if (!list.length) return;
    this.uploadOpen = false;
    uploads.add(list);
  }

  /**
   * One upload finished. Refreshes the grid, and lets Libby remark on it.
   *
   * Batched through a short timer because a queue of ten files produces ten of these
   * within a minute, and refetching the library ten times — or having her comment ten
   * times — is worse than useless.
   */
  private onUploadDone = (event: Event) => {
    const detail = (event as CustomEvent<{ id: number; name: string }>).detail;
    this.pendingUploads.push(detail?.id);
    if (this.uploadSettle) clearTimeout(this.uploadSettle);
    this.uploadSettle = window.setTimeout(() => void this.announceUploads(), 900);
  };

  private async announceUploads() {
    const ids = this.pendingUploads.filter((id): id is number => typeof id === "number" && id > 0);
    this.pendingUploads = [];
    if (!ids.length) return;
    // Fetched rather than guessed from the File: the server decides the kind and the
    // title, and one upload is the case where Libby has something specific to say
    // about it — worth a round trip to let her say it. A failure here is not an
    // upload failure, so it costs the detail and nothing else.
    const only = ids.length === 1 ? await api.getMedia(ids[0]).catch(() => undefined) : undefined;
    this.dispatchEvent(new CustomEvent<LibbyItemFacts>("imported", {
      detail: {
        count: ids.length,
        title: only?.title,
        kind: only?.kind,
        tags: only?.tags?.map((tag) => tag.name),
      },
      bubbles: true, composed: true,
    }));
    this.refresh();
  }
  private onFileInput(e: Event) {
    const input = e.target as HTMLInputElement;
    if (input.files) this.onFiles(input.files);
    input.value = "";
  }
  private onDrop(e: DragEvent) {
    e.preventDefault();
    this.dragActive = false;
    if (e.dataTransfer?.files?.length) this.onFiles(e.dataTransfer.files);
  }
  private openScrape() {
    this.ensureView("scrape");
    this.uploadOpen = false;
    (this.renderRoot.querySelector("oppai-scrape-dialog") as any)?.open();
  }

  // --- Derived view state -------------------------------------------------
  /**
   * The run of items the viewer is paging through, as records rather than ids — what
   * the arrow keys walk and what the viewer's "up next" carousel is made of.
   *
   * An id whose item has since been deleted is dropped rather than rendered as a hole.
   */
  /**
   * What Libby's drawer is looking at, for whichever screen is showing.
   *
   * The same lists the grid draws, so "what is on screen" means literally that rather
   * than the whole library. Screens with no shelf of their own (settings, the studio,
   * an outside site) fall back to the collection, which is still true — she is beside
   * the user in their library — and is what makes "pick something for me" work from
   * anywhere.
   */
  private onScreenItems(): Media[] {
    // Every wall — home, a kind, favourites, a search, a collection — is the same thing:
    // the page the server returned for this query.
    return this.items;
  }

  private get viewerQueue(): Media[] {
    return this.viewerList
      .map((id) => this.knownItem(id))
      .filter((m): m is Media => m != null);
  }

  /** An item on screen somewhere: the grid's copy when it has one, being the one a
      refresh keeps current, else the copy from the row the viewer was opened from,
      else one of Home's rows (whose tiles have menus too). */
  private knownItem(id: number): Media | null {
    const found = this.items.find((m) => m.id === id) ?? this.viewerItems.get(id);
    if (found || !this.home) return found ?? null;
    const h = this.home;
    for (const list of [h.fresh, h.suggested, h.rediscover, h.favorites]) {
      const m = list.find((x) => x.id === id);
      if (m) return m;
    }
    return null;
  }

  /** After an edit in the viewer: a row's copy is not refreshed with the grid, so the
      edited item is asked for again rather than shown as it was before. */
  private async refetchViewerItem(id: number) {
    if (!this.viewerItems.has(id)) return;
    try {
      const fresh = await api.getMedia(id);
      this.viewerItems = new Map(this.viewerItems).set(id, fresh);
    } catch { /* deleted meanwhile; the viewer's own deleted event closes it */ }
  }

  render() {
    const hasSearch = this.search.trim().length > 0;
    const isViewer = this.selectedId != null;
    const isSettings = !isViewer && this.section === "settings" && !hasSearch;
    const isBrowse = !isViewer && this.section === "browse" && !hasSearch;
    const isImageGen = !isViewer && this.section === "imagegen" && !hasSearch;
    const isStudio = !isViewer && this.section === "studio" && !hasSearch;
    // Chat stays mounted underneath the viewer rather than being torn down: a link
    // opened from a conversation must come back to that conversation, scrolled where
    // it was, with a reply still generating if one was. It is hidden, not removed.
    const chatMounted = this.section === "chat" && !hasSearch;
    const isChat = !isViewer && chatMounted;
    const isFavorites = !isViewer && this.section === "favorites" && !hasSearch;
    const isCollections = !isViewer && this.section === "collections" && !hasSearch;
    const isHome = !isViewer && this.section === "home" && !hasSearch && !isFavorites;
    const isSearch = !isViewer && hasSearch;
    const isGrid =
      !isViewer && !isHome && !isFavorites && !isCollections && !isSearch && !isSettings &&
      !isBrowse && !isImageGen && !isStudio && !isChat;

    const activeItem = isViewer && this.selectedId != null ? this.knownItem(this.selectedId) : null;

    // The library's screens and the viewer have the shell's header, and the library's have
    // its dock. Browse and the workspaces bring both; Settings brings neither, being a page
    // of its own, and gets the header's words and a short dock to leave by.
    const libraryScreen = !isViewer && !isBrowse && !isImageGen && !isStudio && !isChat;
    const isWall = isHome || isGrid || isFavorites || isSearch;
    const gameSite = isGrid && this.section === "game" && this.gameFace !== "library";
    const rail = isWall && !gameSite && (isHome ? (this.stats?.total ?? 0) > 0 : true) ? this.stops : [];

    return html`
      <div class="main-col">
        ${isViewer ? this.renderViewerHeader(activeItem) : libraryScreen ? this.renderHeader(isWall && !gameSite) : nothing}
        <div class="body">
        <main class=${isChat || isImageGen || isStudio ? "flush" : isWall && !gameSite ? "wall-main" : isViewer ? "viewing" : isBrowse ? "browsing" : ""}
          @scroll=${isWall ? this.onWallScroll : nothing}>
          ${isHome ? this.renderHome() : nothing}
          ${isSettings
            ? this.ready("settings")
              ? html`<oppai-settings .user=${this.user} .startTab=${this.settingsTab} .startPart=${this.settingsPart}
                  @open-libby-settings=${this.openLibbySettings}
                  @open-studio=${() => this.selectSection("studio")}></oppai-settings>`
              : this.renderViewLoading()
            : nothing}
          ${isBrowse
            ? this.ready("browse")
              ? html`<oppai-browse
                  ?can-add-sites=${!!this.user?.isAdmin}
                  .startAt=${this.browseAt}
                  @imported=${() => this.refresh()}
                  @browse-frame-changed=${(event: CustomEvent<typeof this.browseFrame>) => {
                    this.browseFrame = event.detail;
                  }}
                ></oppai-browse>`
              : this.renderViewLoading()
            : nothing}
          ${isImageGen
            ? this.ready("imagegen")
              ? html`<oppai-imagegen .editMedia=${this.editMediaId} .startMode=${this.createRequest}
                  @create-mode=${this.onCreateMode} @imported=${() => this.refresh()}
                  @open-chat=${() => this.selectSection("chat")} @studio-mode=${this.onStudioMode}
                  @open-settings=${this.openImageGenSettings}></oppai-imagegen>`
              : this.renderViewLoading()
            : nothing}
          <!-- Keyed so switching between Create and the studio rebuilds the element
               rather than reusing one whose studio setup ran (or did not run) for the
               other mode. They share a draft on purpose; they must not share an
               instance. -->
          ${isStudio
            ? this.ready("studio")
              ? keyed("studio", html`<oppai-imagegen studio @imported=${() => this.refresh()}
                  @open-chat=${() => this.selectSection("chat")} @studio-mode=${this.onStudioMode}></oppai-imagegen>`)
              : this.renderViewLoading()
            : nothing}
          ${chatMounted
            ? this.ready("chat")
              ? html`<oppai-chat .user=${this.user} .startInSettings=${this.chatSettings} style=${isViewer ? "display:none" : ""}
                  @open-section=${(e: CustomEvent<{ section: "studio" | "settings" }>) => this.selectSection(e.detail.section)} @open-studio=${() => this.selectSection("studio")}></oppai-chat>`
              : this.renderViewLoading()
            : nothing}
          ${isCollections ? this.renderCollections() : nothing}
          ${isGrid || isFavorites || isSearch
            ? this.renderGrid(isGrid, isFavorites, isSearch)
            : nothing}
          ${isViewer && activeItem && !this.ready("viewer") ? this.renderViewLoading() : nothing}
          ${isViewer && activeItem && this.ready("viewer")
            ? html`<oppai-viewer
                .media=${activeItem}
                .queue=${this.viewerQueue}
                .startAt=${this.viewerStartAt}
                .favorite=${this.favorites.has(activeItem.id)}
                @toggle-favorite=${() => this.toggleFavorite(activeItem.id)}
                @navigate=${(e: CustomEvent<{ dir: number }>) => this.stepItem(e.detail.dir)}
                @jump=${(e: CustomEvent<{ id: number }>) => (this.selectedId = e.detail.id)}
                @open-similar=${this.onOpenSimilar}
                .place=${dockPlaceFor(this.section)}
                @add-to-collection=${(e: CustomEvent<{ id: number; x: number; y: number }>) =>
                  this.openCollectionMenu([e.detail.id], e.detail.x, e.detail.y)}
                @changed=${() => { this.refresh(); void this.refetchViewerItem(activeItem.id); }}
                @deleted=${() => {
                  this.closeItem();
                  this.refresh();
                }}
                @edit-in-studio=${(e: CustomEvent<{ id: number }>) => this.editInStudio(e.detail.id)}
              ></oppai-viewer>`
            : nothing}
          ${isViewer && !activeItem
            ? html`<div class="empty">Item not found.</div>`
            : nothing}
        </main>
        ${this.renderRail(rail)}
        </div>
        ${this.renderBulkBar()}
        ${libraryScreen ? this.renderDock(!isSettings) : nothing}
      </div>
      ${this.renderMoreSheet()}
      <!-- Libby, available from anywhere rather than only on the screen named after
           her. She is told what is on screen so she can react to it; the Chat and
           screen suppresses her, since it already is the conversation. Together is no
           longer a screen — this drawer is the only way in now, which is why it must
           stay available everywhere else. -->
      <oppai-libby-drawer
        .items=${isBrowse
          ? []
          : activeItem
            ? [activeItem, ...this.onScreenItems()]
            : this.onScreenItems()}
        .focused=${activeItem}
        .playback=${this.viewerPlayback}
        .externalItems=${isBrowse ? this.browseFrame.items : []}
        .externalFocused=${isBrowse ? this.browseFrame.focused : null}
        .where=${isBrowse ? this.browseFrame.where : libbyWhere(isSearch ? "search" : this.section)}
        ?suppressed=${isChat}
        ?studio=${isStudio || isImageGen}
        ?covered=${this.filtersOpen}
        ?player=${isViewer && activeItem?.kind === "video"}
      ></oppai-libby-drawer>
      ${this.renderUpload()}
      ${this.renderDownloads()}
      ${this.ready("scrape")
        ? html`<oppai-scrape-dialog @imported=${() => this.refresh()}></oppai-scrape-dialog>`
        : nothing}
      <oppai-context-menu></oppai-context-menu>
      <!-- display:none, and only ever reached through the "Add media" button, but a
           control with no name is a control with no name if anything does reach it. -->
      <input id="file" type="file" multiple aria-label="Choose files to add" @change=${this.onFileInput} />
    `;
  }

  private renderDownloads() {
    if (this.downloads.length === 0) return nothing;
    return html`<aside class="download-area" aria-label="Downloads">
      <div class="download-heading">Downloads</div>
      ${this.downloads.slice(0, 5).map((task) => html`
        <div class="download-row">
          <div class="download-ring" style=${`--p:${task.progress}`}>
            <span aria-hidden="true" class="material-symbols-rounded">${task.state === "done" ? "check" : task.state === "error" ? "error" : "download"}</span>
          </div>
          <div class="download-copy">
            <div class="download-title">${task.label}</div>
            <div class="download-status">${task.state === "running"
              ? `${Math.round(task.progress * 100)}% · running in background`
              : task.state === "done" ? "Complete" : task.error || "Failed"}</div>
          </div>
          ${task.state !== "running" ? html`<button class="download-dismiss" title="Dismiss" @click=${() => dismissDownload(task.id)}>
            <span aria-hidden="true" class="material-symbols-rounded">close</span>
          </button>` : nothing}
        </div>`)}
    </aside>`;
  }

  private renderBulkBar() {
    if (!this.selectMode || this.selected.size === 0) return nothing;
    const n = this.selected.size;
    return html`
      <div class="dock bulk-bar" role="toolbar" aria-label="Selected items">
        <span class="bulk-count">${n} selected</span>
        <button class="dock-chip" ?disabled=${this.busy} @click=${() => this.bulkTags("add")}>
          <span aria-hidden="true" class="material-symbols-rounded" style="font-size:18px;">sell</span>Add tags
        </button>
        <button class="dock-chip" ?disabled=${this.busy} @click=${() => this.bulkTags("remove")}>
          <span aria-hidden="true" class="material-symbols-rounded" style="font-size:18px;">label_off</span>Remove tags
        </button>
        <button class="dock-chip" ?disabled=${this.busy} @click=${this.bulkChangeKind}>
          <span aria-hidden="true" class="material-symbols-rounded" style="font-size:18px;">category</span>Type
        </button>
        <button class="dock-chip" ?disabled=${this.busy} @click=${this.bulkFavorite}>
          <span aria-hidden="true" class="material-symbols-rounded" style="font-size:18px;">favorite</span>Favorite
        </button>
        <button
          class="dock-chip"
          ?disabled=${this.busy}
          @click=${(e: MouseEvent) => this.openCollectionMenu([...this.selected], e.clientX, e.clientY)}
        >
          <span aria-hidden="true" class="material-symbols-rounded" style="font-size:18px;">playlist_add</span>Collection
        </button>
        <button class="dock-chip" ?disabled=${this.busy} @click=${this.bulkDelete}>
          <span aria-hidden="true" class="material-symbols-rounded" style="font-size:18px;">delete</span>Delete
        </button>
        <button class="dock-chip" title="Stop selecting" aria-label="Stop selecting" @click=${() => this.exitSelect()}>
          <span aria-hidden="true" class="material-symbols-rounded" style="font-size:18px;">close</span>
        </button>
      </div>
    `;
  }

  /** Whether her picture may be on screen: not while she is hidden, and not under the
   *  safe view, which takes her off screen with everything else that would give the
   *  app away. */
  private get libbyShown(): boolean {
    return !libbyHidden() && !this.safe;
  }

  /**
   * Goes somewhere from the navigation.
   *
   * The one entrance every nav control uses, so they all agree on two things the bare
   * selectSection does not do: a studio mode named by the control (Image and Video are
   * one element), and a viewer open over the section you are already in, which going to
   * that section should close rather than do nothing about.
   */
  private go(id: Section, mode?: CreateMode) {
    this.moreOpen = false;
    if (mode) {
      // A new object per request, so asking for Image again after the studio's own
      // switch went to Video still lands: the property changes even when the mode
      // asked for is the one last asked for.
      this.createRequest = { mode };
    }
    if (id === this.section && this.selectedId != null) {
      this.closeItem();
      return;
    }
    this.selectSection(id);
  }

  /** The dock's navigation, from whichever screen's dock it was pressed in. */
  private onDockGo = (e: Event) => {
    const { to } = (e as CustomEvent<{ to: DockPlace }>).detail;
    switch (to) {
      case "home": return this.go("home");
      // From the library, Library is home; from anywhere else it is where you left off.
      case "library": return this.go(this.selectedId == null && isLibrarySection(this.section) ? "home" : this.lastLibrary);
      case "browse": return this.go("browse");
      case "create": return this.go(this.lastCreate);
      case "chat": return this.go("chat");
      case "more": this.moreOpen = true;
    }
  };

  private setDensity(d: Density) {
    this.density = d;
    saveDensity(d);
  }

  /** The account button's menu: who is signed in, and the ways out. */
  private openAccountMenu = (e: MouseEvent) => {
    openMenu({
      x: e.clientX,
      y: e.clientY,
      title: [this.user?.username ?? "", this.vaultLine].filter(Boolean).join(" · "),
      items: [
        { label: "Settings", icon: "settings", run: () => this.go("settings") },
        {
          label: this.safe ? "Turn safe view off" : "Turn safe view on",
          icon: this.safe ? "visibility" : "visibility_off",
          hint: "`",
          run: () => this.toggleSafe(),
        },
        {
          label: loadTheme() === "light" ? "Dark theme" : "Light theme",
          icon: loadTheme() === "light" ? "dark_mode" : "light_mode",
          run: () => this.flipTheme(),
        },
        menuDivider,
        { label: "Sign out", icon: "logout", hint: "~", run: () => this.logout() },
      ],
    });
  };

  /** What the vault holds, in a line, and that it is locked: the brand's one promise. */
  private get vaultLine(): string {
    const s = this.stats;
    return s ? `${s.total.toLocaleString()} ${s.total === 1 ? "item" : "items"}, ${formatBytes(s.bytes)}, encrypted` : "";
  }

  /** The shell's dock. `search` is off on Settings, which is not the library. */
  private renderDock(search: boolean) {
    // Selecting has a dock of its own; see renderBulkBar.
    if (this.selectMode && this.selected.size > 0) return nothing;
    const active = this.section === "settings" ? "" : dockPlaceFor(this.section);
    return html`<div class="dock shell-dock ${search ? "" : "short"}">
      <oppai-dock-nav active=${active}></oppai-dock-nav>
      ${search
        ? html`<div class="dock-field">
            <span aria-hidden="true" class="material-symbols-rounded">search</span>
            <input
              type="search"
              aria-label="Search the library"
              title="Press / to search"
              .value=${this.search}
              @input=${this.onSearchInput}
              @keydown=${(e: KeyboardEvent) => {
                // Escape empties it, and from empty lets go, so the wall's own keys work again.
                if (e.key !== "Escape") return;
                if (this.search) this.clearSearch();
                else (e.target as HTMLInputElement).blur();
              }}
              placeholder="Search titles, tags and notes"
            />
            ${this.search.trim()
              ? html`<button class="icon-btn search-clear" aria-label="Clear the search" title="Clear the search"
                  @click=${this.clearSearch}>
                  <span aria-hidden="true" class="material-symbols-rounded" style="font-size:20px;">close</span>
                </button>`
              : nothing}
            ${filtersApply(this.section, this.search) ? this.renderFilters("phone-only") : nothing}
          </div>`
        : nothing}
      <button class="dock-btn" aria-label="Add media" title="Add media" @click=${this.toggleUpload}>
        <span aria-hidden="true" class="material-symbols-rounded">add</span>
      </button>
    </div>`;
  }

  /** The month rail: the wall's own scrollbar, in words. */
  private renderRail(stops: RailStop[]) {
    // One stop is a rail to where you already are.
    if (stops.length < 2) return nothing;
    const on = this.railOn || (stopAt(stops, this.startAt)?.key ?? "");
    return html`<nav class="rail" aria-label="Jump to when it was added">
      ${stops.map((s) => html`<button class=${s.key === on ? "on" : ""} aria-current=${s.key === on ? "true" : nothing}
        title=${`Added ${s.key.length > 4 ? `${s.label} ${s.key.slice(0, 4)}` : s.label}`}
        @click=${() => void this.goToStop(s)}>${s.label}</button>`)}
    </nav>`;
  }

  /** The phone's More sheet: what the header holds on a desktop, and the studios by
   *  name, since Sprites would otherwise be two taps behind Create. */
  private renderMoreSheet() {
    if (!this.moreOpen) return nothing;
    const close = () => (this.moreOpen = false);
    const name = this.user?.username ?? "?";
    const row = (icon: string, label: string, run: () => void, opts: { on?: boolean; note?: string } = {}) => html`<button
      class="sheet-item ${opts.on ? "on" : ""}" @click=${() => { close(); run(); }}>
      <span aria-hidden="true" class="material-symbols-rounded">${icon}</span>${label}
      ${opts.note ? html`<span class="sheet-note">${opts.note}</span>` : nothing}
    </button>`;
    return html`<div class="sheet-scrim" @click=${(e: Event) => { if (e.target === e.currentTarget) close(); }}>
      <div class="sheet" role="dialog" aria-label="More" @keydown=${(e: KeyboardEvent) => { if (e.key === "Escape") close(); }}>
        <div class="sheet-grip" aria-hidden="true"></div>
        <div class="sheet-who">
          <span class="avatar" aria-hidden="true">${name.slice(0, 2).toUpperCase()}</span>
          <span class="account-text">
            <span class="account-name">${name}</span>
            <span class="account-sub">${this.vaultLine}</span>
          </span>
        </div>
        ${row("add", "Add media", () => this.toggleUpload())}
        ${row("image", "Image studio", () => this.go("imagegen", "image"))}
        ${row("movie", "Video studio", () => this.go("imagegen", "video"))}
        ${row("face_retouching_natural", "Sprites", () => this.go("studio"))}
        ${row(this.safe ? "visibility_off" : "visibility", "Safe view", () => this.toggleSafe(), { on: this.safe, note: this.safe ? "On" : "Off" })}
        ${row("settings", "Settings", () => this.go("settings"))}
        ${row("logout", "Sign out", () => this.logout())}
      </div>
    </div>`;
  }

  /**
   * The library's header: the kinds as large words, its other places, and how the wall
   * is ordered. On a phone it is the words alone, places included, on one line that
   * scrolls; the rest is in the dock and its More.
   */
  private renderHeader(wall: boolean) {
    const byKind = this.stats?.byKind ?? {};
    const searching = this.search.trim().length > 0;
    const word = (id: Section, label: string, count?: number) => {
      const on = !searching && this.section === id;
      return html`<button class="word ${on ? "on" : ""}" aria-current=${on ? "page" : nothing}
        aria-label=${count ? `${label}, ${count.toLocaleString()}` : label}
        @click=${() => this.go(id)}>${label}${count ? html`<sup aria-hidden="true">${compactCount(count)}</sup>` : nothing}</button>`;
    };
    const place = (id: Section, label: string) => {
      const on = !searching && this.section === id;
      return html`<button class="place ${on ? "on" : ""}" aria-current=${on ? "page" : nothing}
        @click=${() => this.go(id)}>${label}</button>`;
    };
    const places = html`${place("favorites", "Favourites")}${place("collections", "Collections")}`;
    const name = this.user?.username ?? "?";
    return html`
      <header class="top">
        <span class="desk-only">${homeMark(this)}</span>
        <nav class="words" aria-label="Library">
          ${word("home", "Everything", this.stats?.total)}
          ${KIND_ORDER.map((k) => word(k, KIND_META[k].label, byKind[k]))}
          <span class="places phone-only">${places}</span>
        </nav>
        <span class="h-spacer desk-only"></span>
        <span class="places desk-only">${places}</span>
        <div class="tools desk-only">
          ${filtersApply(this.section, this.search) ? this.renderFilters() : nothing}
          ${wall || this.openCollection
            ? html`<button class="tool icon ${this.selectMode ? "on" : ""}" title="Select several" aria-label="Select several"
                aria-pressed=${this.selectMode ? "true" : "false"} @click=${this.toggleSelectMode}>
                <span aria-hidden="true" class="material-symbols-rounded">${this.selectMode ? "check_circle" : "check_box_outline_blank"}</span>
              </button>`
            : nothing}
          ${this.renderSafeTool()}
          <button class="tool icon who" title="Settings, theme and sign out" aria-label="Account" aria-haspopup="menu"
            @click=${this.openAccountMenu}><span class="avatar" aria-hidden="true">${name.slice(0, 2).toUpperCase()}</span></button>
        </div>
      </header>
    `;
  }

  private renderSafeTool() {
    return html`<button class="tool icon ${this.safe ? "on" : ""}"
      title=${this.safe ? "Safe view is on. Press ` to show everything" : "Safe view: veil explicit tiles (`), or ~ to lock"}
      aria-label="Safe view" aria-pressed=${this.safe ? "true" : "false"} @click=${() => this.toggleSafe()}>
      <span aria-hidden="true" class="material-symbols-rounded">${this.safe ? "visibility_off" : "visibility"}</span>
    </button>`;
  }

  /** An open item's header: the screen you came from as the way back, then its title. */
  private renderViewerHeader(item: Media | null) {
    const at = this.viewerList.indexOf(this.selectedId ?? -1);
    const from = this.section === "chat" ? "Chat"
      : this.search.trim() ? "Search"
      : this.section === "favorites" ? "Favourites"
      : this.section === "collections" ? this.openCollection?.name ?? "Collections"
      : KIND_META[this.section as Kind]?.label ?? "Everything";
    return html`<header class="top viewing">
      <span class="desk-only">${homeMark(this)}</span>
      <button class="word back-word" title="Back" aria-label=${`Back to ${from}`} @click=${this.closeItem}>
        <span aria-hidden="true" class="material-symbols-rounded">arrow_back</span><span class="desk-only">${from}</span>
      </button>
      <h1 class="h-title">${item?.title ?? "Library"}</h1>
      ${this.viewerList.length > 1
        ? html`<button class="place" ?disabled=${at <= 0} @click=${() => this.stepItem(-1)}>Previous</button>
            <button class="place" ?disabled=${at < 0 || at >= this.viewerList.length - 1} @click=${() => this.stepItem(1)}>Next</button>`
        : nothing}
      ${this.renderSafeTool()}
    </header>`;
  }

  /**
   * The Filters menu. It offers exactly what the screen cannot already say: the kind
   * on Favorites and in a search, favourites-only on a kind section and in a search,
   * and a minimum rating everywhere. The order and the tile size are in it too: it is the
   * one menu about how the wall is shown, so its button is named for the order.
   *
   * Drawn in two places, of which the stylesheet shows one: the header, and on a phone
   * the dock's field, where it opens upwards.
   */
  private renderFilters(where = "") {
    const scope = filterScope(this.section, this.search);
    const active = activeFilterCount(this.refine, scope);
    const chip = (on: boolean, label: unknown, click: () => void) => html`<button
      class="fchip ${on ? "on" : ""}" aria-pressed=${on ? "true" : "false"} @click=${click}>${label}</button>`;
    return html`<div class="filters-wrap ${where}">
      <button
        class="tool ${active || this.filtersOpen ? "on" : ""}"
        aria-haspopup="dialog"
        aria-expanded=${this.filtersOpen ? "true" : "false"}
        aria-label=${`Order and filters: ${SORTS.find((s) => s.id === this.sort)?.label ?? ""}`}
        title="Order, filters and tile size"
        @click=${this.toggleFilters}
      >
        <span aria-hidden="true" class="material-symbols-rounded">tune</span>
        <span class="desk-only sort-name">${SORTS.find((s) => s.id === this.sort)?.label}</span>
        ${active ? html`<span class="fbadge">${active}</span>` : nothing}
      </button>
      ${this.filtersOpen
        ? html`<div class="filters-pop" role="dialog" aria-label="Filters"
            @keydown=${(e: KeyboardEvent) => { if (e.key === "Escape") this.filtersOpen = false; }}>
            ${scope.kind
              ? html`<div class="frow-label">Kind</div>
                  <div class="frow">
                    ${chip(!this.refine.kind, "All", () => this.setRefine({ kind: "" }))}
                    ${KIND_ORDER.map((k) => chip(this.refine.kind === k, html`<span aria-hidden="true"
                      class="material-symbols-rounded" style="font-size:16px;">${KIND_META[k].icon}</span>${KIND_META[k].label}`,
                      () => this.setRefine({ kind: this.refine.kind === k ? "" : k })))}
                  </div>`
              : nothing}
            <div class="frow-label">Rating</div>
            <div class="frow">
              ${chip(this.refine.minRating === 0, "Any", () => this.setRefine({ minRating: 0 }))}
              ${[3, 4, 5].map((n) => chip(this.refine.minRating === n, html`<span aria-hidden="true"
                class="material-symbols-rounded" style="font-size:16px;">star</span>${n === 5 ? "5" : n + "+"}`,
                () => this.setRefine({ minRating: this.refine.minRating === n ? 0 : n })))}
            </div>
            ${scope.favorite
              ? html`<div class="frow-label">Only</div>
                  <div class="frow">
                    ${chip(this.refine.favorite, html`<span aria-hidden="true" class="material-symbols-rounded"
                      style="font-size:16px;">favorite</span>Favourites`, () => this.setRefine({ favorite: !this.refine.favorite }))}
                  </div>`
              : nothing}
            <div class="frow-label">Order</div>
            <div class="frow">
              ${SORTS.map((s) => chip(this.sort === s.id, s.label, () => this.setSort(s.id)))}
              ${this.sort === "shuffle" ? html`<button class="fchip" title="Shuffle again" @click=${() => this.reshuffle()}>
                <span aria-hidden="true" class="material-symbols-rounded" style="font-size:16px;">casino</span>Again</button>` : nothing}
            </div>
            <div class="frow-label">Tiles</div>
            <div class="frow">
              ${(["s", "m", "l"] as Density[]).map((d) => chip(this.density === d, DENSITY_LABEL[d], () => this.setDensity(d)))}
            </div>
            <div class="ffoot">
              <span>${this.loading ? "Loading…" : `${this.total.toLocaleString()} ${this.total === 1 ? "item" : "items"}`}</span>
              <button class="flink phone-only" @click=${() => { this.filtersOpen = false; this.toggleSelectMode(); }}>
                ${this.selectMode ? "Stop selecting" : "Select several"}</button>
              <button class="flink" ?disabled=${!active} @click=${() => this.clearRefine()}>Clear filters</button>
            </div>
          </div>`
        : nothing}
    </div>`;
  }

  /**
   * Home: everything, on one wall.
   *
   * It opens on something to watch, picked for you (renderFresh), and then it is the whole
   * library in the order chosen, with a row of something else between the pictures now and
   * then: her picks, your favourites, the ones worth another look, the moments you marked.
   * Each is drawn only when it has something in it.
   *
   * It used to open on what you had been in the middle of, which was mostly a list of what
   * you had just finished with. Where you were in a video is still kept, and is where it
   * opens; it is only no longer what the library greets you with.
   *
   * Asking for an order or a filter is asking a question, so then it is the answer and
   * nothing hung between it.
   */
  private renderHome() {
    const total = this.stats?.total ?? this.total;
    if (!this.home || (this.loading && !this.items.length && !this.startAt)) {
      return html`<div class="empty" aria-busy="true">Opening the vault…</div>`;
    }
    if (total === 0) {
      return html`<div class="empty-home anim-rise">
        <span aria-hidden="true" class="material-symbols-rounded fill-icon">lock</span>
        <h2>The vault is empty</h2>
        <div>Everything you add is encrypted before it reaches the disk.</div>
        <button class="btn-filled" @click=${this.toggleUpload}>
          <span aria-hidden="true" class="material-symbols-rounded">add</span>Add media
        </button>
        <button class="link-btn" @click=${this.openScrape}>or import from a URL</button>
      </div>`;
    }

    const plain = this.sort === "newest" && this.startAt === 0
      && activeFilterCount(this.refine, filterScope(this.section, this.search)) === 0;
    if (!plain) return html`${this.renderWallNote()}${this.hang(() => this.renderWall(this.items))}${this.renderMore()}`;

    return html`${this.renderFresh()}${this.hang(() => {
      const home = this.home!;
      const strips = [
        this.renderMade(),
        this.renderStrip(this.libbyShown ? "Libby suggests" : "You might like", home.suggested,
          { sub: suggestionLine(home.because, this.safe) }),
        this.renderSites(),
        this.renderStrip("Favourites", home.favorites, { all: () => this.go("favorites") }),
        this.renderStrip("Rediscover", home.rediscover, { sub: "Loved a while ago, not opened since" }),
        this.renderMoments(home.moments),
      ].filter((s) => s !== nothing);
      return this.renderWall(this.items, strips);
    })}${this.renderMore()}`;
  }

  /**
   * Draws a wall, or leaves the one that is up alone when nothing it is made of changed.
   *
   * The shell renders for a great many things a wall has no part in: a letter typed in the
   * search box, a download's progress, the month the rail is on, a menu opening. Each used
   * to lay the whole wall out again and walk every tile on it, which on a wall that had
   * been scrolled a while was several frames of nothing moving. Whatever a tile or a strip
   * reads has to be in this list, or it will show its old self until something else is.
   */
  private hang(draw: () => unknown) {
    return guard([
      this.section, this.items, this.total, this.startAt, this.wallWidth, this.density, this.shapesRead, this.favorites,
      this.selectMode, this.selected, this.safe, this.flip, this.home, this.libbyShown,
    ], draw);
  }

  /** The top of Home: videos to put on, each with why it is there. */
  private renderFresh() {
    const { fresh, picks } = this.home!;
    if (!fresh.length) return nothing;
    // Larger than a row of the wall, and never so tall that nothing else is on the screen.
    // On a phone it is one video and the edge of the next, which is how it is seen to scroll.
    const phone = this.wallWidth < 700;
    const height = Math.round(phone ? Math.min(230, this.wallWidth * 0.5)
      : Math.min(rowTarget(this.density, this.wallWidth) * 1.35, 380, window.innerHeight * 0.4));
    return html`<section class="strip fresh" aria-label="Fresh finds">
      <div class="strip-head">
        <h2 class="strip-title">Fresh finds</h2>
        <button class="see-all" ?disabled=${this.freshBusy} @click=${() => void this.showOthers()}>
          <span aria-hidden="true" class="material-symbols-rounded" style="font-size:18px;">casino</span>&nbsp;Show me others</button>
      </div>
      <div class="strip-row" style=${`height:${height}px`}>
        ${fresh.map((m) => this.renderTile(m, {
          // Never narrower than its name and why it is there, which a tall video's shape was.
          style: `width:${Math.round(Math.min(Math.max(height * this.shape(m), height * 0.82), this.wallWidth * 0.9))}px;`, list: fresh, find: picks.get(m.id) ?? { id: m.id, why: "unseen" },
        }))}
      </div>
    </section>`;
  }

  /**
   * The latest out of the studios, behind a box to ask for the next one in.
   *
   * It is the first thing hung in the wall, but it hangs in the wall: the library is what
   * this screen is, and it has the top of it. Nothing at all under the safe view, since a
   * made picture carries no rating to veil it by.
   */
  private renderMade() {
    const made = this.home?.made ?? [];
    if (this.safe || !made.length) return nothing;
    const height = rowTarget(this.density, this.wallWidth);
    const ask = (e: Event) => {
      e.preventDefault();
      const box = (e.currentTarget as HTMLFormElement).querySelector("textarea")!;
      this.createRequest = { mode: "image", prompt: box.value.trim() || undefined };
      this.selectSection("imagegen");
    };
    return html`<section class="strip" aria-label="Fresh from Create">
      <div class="strip-head">
        <h2 class="strip-title">Fresh from Create</h2>
        <button class="see-all" @click=${() => this.openGallery()}>See all</button>
      </div>
      <div class="strip-row" style=${`height:${height}px`}>
        <form class="make" @submit=${ask}>
          <textarea aria-label="Describe a picture to make" placeholder="Describe a picture"
            @keydown=${(e: KeyboardEvent) => {
              if (e.key !== "Enter" || e.shiftKey || e.isComposing) return;
              e.preventDefault();
              (e.target as HTMLTextAreaElement).form?.requestSubmit();
            }}></textarea>
          <button type="submit"><span aria-hidden="true" class="material-symbols-rounded">auto_awesome</span>Take it to Create</button>
        </form>
        ${made.map((m) => {
          const ratio = tileRatio({ kind: m.kind ?? "image", width: m.width, height: m.height });
          return html`<button class="made" style=${`width:${Math.round(height * ratio)}px`} title=${m.label ?? "Open the gallery"}
            aria-label=${m.kind === "video" ? "A clip from the gallery" : "A picture from the gallery"} @click=${() => this.openGallery()}>
            ${m.kind === "video" && !m.tile
              ? html`<span aria-hidden="true" class="material-symbols-rounded">movie</span>`
              : html`<img src=${api.galleryThumbURL(m.name)} alt="" loading="lazy" />`}
          </button>`;
        })}
      </div>
    </section>`;
  }

  private openGallery() {
    this.createRequest = { mode: "image", gallery: true };
    this.selectSection("imagegen");
  }

  /** The sites Browse has, by name: straight to one, without opening on another first.
   *  Names and nothing else, so that opening your own library asks nothing of them. */
  private renderSites() {
    const sites = this.home?.sources ?? [];
    if (this.safe || !sites.length) return nothing;
    return html`<section class="strip" aria-label="Browse">
      <div class="strip-head">
        <h2 class="strip-title">Find something new</h2>
        <button class="see-all" @click=${() => this.go("browse")}>Browse</button>
      </div>
      <div class="sites">
        ${sites.map((s) => html`<button class="site" @click=${() => { this.browseAt = s.id; this.go("browse"); }}>${s.name}</button>`)}
      </div>
    </section>`;
  }

  /** A row hung between the wall's own, scrolled sideways. */
  private renderStrip(title: string, items: Media[], opts: { sub?: string; all?: () => void } = {}) {
    if (!items.length) return nothing;
    const height = rowTarget(this.density, this.wallWidth);
    return html`<section class="strip" aria-label=${title}>
      <div class="strip-head">
        <h2 class="strip-title">${title}</h2>
        ${opts.sub ? html`<span class="strip-sub">${opts.sub}</span>` : nothing}
        ${opts.all ? html`<button class="see-all" @click=${opts.all}>See all</button>` : nothing}
      </div>
      <div class="strip-row" style=${`height:${height}px`}>
        ${items.map((m) => this.renderTile(m, { style: `width:${Math.round(height * this.shape(m))}px;`, list: items }))}
      </div>
    </section>`;
  }

  /**
   * The wall: the loaded pictures in rows, with `strips` hung between them.
   *
   * A strip only ever goes after a complete row. Between two halves of one it would
   * leave a hole in the wall, and the last row is not complete until the library is.
   */
  private renderWall(items: Media[], strips: unknown[] = []) {
    const rows = this.rowsOf(items);
    const waiting = [...strips];
    const out: unknown[] = [];
    let run: WallRow[] = [];
    let since = 0;
    const flush = () => {
      if (!run.length) return;
      const batch = run;
      run = [];
      out.push(html`<div class="wall" role="list">${batch.map((row) => this.renderWallRow(items, row))}</div>`);
    };
    for (const row of rows) {
      run.push(row);
      since += row.end - row.start;
      if (row.full && waiting.length && since >= STRIP_EVERY) {
        flush();
        out.push(waiting.shift());
        since = 0;
      }
    }
    flush();
    // A library too small to space them out still gets every one, at the end.
    if (this.atEnd) out.push(...waiting);
    return out;
  }

  private renderWallRow(items: Media[], row: WallRow) {
    const hang = (from: number, to: number, height: number, full = true) => items.slice(from, to).map((m) => {
      const ratio = this.shape(m);
      return this.renderTile(m, {
        // Ten times over, because shares that add up to less than one (an upright picture
        // alone in its half of a block) are only given that much of the room.
        style: full ? `flex:${(ratio * 10).toFixed(3)} 1 0;` : `width:${(ratio * height).toFixed(1)}px;`,
        list: items,
        role: "listitem",
        across: ratio * height,
      });
    });
    const at = this.startAt + row.start;
    const block = row.block;
    if (!block) {
      return html`<div class="wall-row" role="presentation" data-at=${at} style=${`height:${row.height.toFixed(2)}px`}>
        ${hang(row.start, row.end, row.height, row.full)}
      </div>`;
    }
    // The tall picture is first in the page whichever side it hangs on, because it is first
    // in the library: Tab and a screen reader go newest to oldest like everything else.
    return html`<div class="wall-row block ${block.side}" role="presentation" data-at=${at} style=${`height:${row.height.toFixed(2)}px`}>
      <div class="block-hero" role="presentation" style=${`width:${block.heroWidth.toFixed(2)}px`}>${hang(row.start, row.start + 1, row.height)}</div>
      <div class="block-rows" role="presentation">
        <div role="presentation" style=${`height:${block.topHeight.toFixed(2)}px`}>${hang(row.start + 1, block.split, block.topHeight)}</div>
        <div role="presentation" style=${`height:${block.bottomHeight.toFixed(2)}px`}>${hang(block.split, row.end, block.bottomHeight)}</div>
      </div>
    </div>`;
  }

  /**
   * The file a tile shows. The thumbnail is 640 across, which is plenty for most of them
   * and soft on a picture hung larger, so those get the picture itself, unless it is so
   * heavy that the wall would wait on it.
   */
  private tileSource(m: Media, across: number): string {
    if (this.flip?.id === m.id) return api.pageURL(m.id, this.flip.page);
    const large = across * window.devicePixelRatio > 800 && m.kind === "image" && m.size < 5 << 20;
    return large ? api.streamURL(m.id) : coverURL(m);
  }

  /** Above a wall that is an answer rather than a place: what was asked, how many there
   *  are, and the way back to the start when the rail has jumped past it. */
  private renderWallNote() {
    const term = this.search.trim();
    const n = this.total;
    const narrowed = activeFilterCount(this.refine, filterScope(this.section, this.search)) > 0;
    const count = this.loading && !this.items.length ? "" : `${n.toLocaleString()} ${n === 1 ? "item" : "items"}`;
    const note = term
      ? html`<span class="wall-note" role="status"><strong>“${term}”</strong> ${count}</span>`
      : narrowed ? html`<span class="wall-note" role="status">${count} with these filters</span>` : nothing;
    const back = this.startAt > 0
      ? html`<button class="chip" @click=${() => { this.railOn = ""; void this.reload(); }}>
          <span aria-hidden="true" class="material-symbols-rounded">arrow_upward</span>Back to the ${this.sort === "oldest" ? "oldest" : "newest"}</button>`
      : nothing;
    if (note === nothing && back === nothing) return nothing;
    return html`<div class="wall-bar">${back}${note}</div>`;
  }

  /**
   * The Moments row: the latest bookmarked parts of videos, each opening the video
   * at that second. Frames rather than posters, because the point of a bookmark is
   * that it is *not* the start of the thing.
   */
  private renderMoments(moments: Bookmark[]) {
    if (!moments.length) return nothing;
    return html`
      <section class="strip" aria-label="Moments">
        <div class="strip-head">
          <h2 class="strip-title">Moments</h2>
          <span class="strip-sub">The parts you marked. Press B in a video to add one</span>
        </div>
        <div class="strip-row">
          ${moments.map((mark) => html`
            <button class="moment-tile ${this.safe ? "veiled" : ""}" title=${`${mark.title ?? ""} at ${formatMoment(mark.position)}`}
              @click=${() => { this.viewerStartAt = mark.position; void this.onOpenMedia(new CustomEvent(OPEN_MEDIA_EVENT, { detail: { id: mark.mediaId, at: mark.position } })); }}>
              <img src=${api.bookmarkThumbURL(mark.id)} alt="" loading="lazy" />
              <span class="moment-caption">
                <strong>${formatMoment(mark.position)}</strong>
                <span>${mark.label || mark.title || ""}</span>
              </span>
            </button>`)}
        </div>
      </section>`;
  }

  /**
   * The grid: one page of a server-side query, with the rest fetched as it is
   * reached.
   *
   * Everything here used to be worked out from the whole library in memory — the
   * filter, the favourites, the search, the item count, even which filter chips
   * existed. All five are the server's answers now, which is what lets this screen
   * cost a screenful instead of a collection.
   */
  private renderGrid(isGrid: boolean, isFavorites: boolean, isSearch: boolean) {
    const kind = isGrid ? (this.section as Kind) : null;
    const faces = kind === "game" ? this.renderGameFaces() : nothing;
    if (kind === "game" && this.gameFace !== "library") {
      return html`
        <div>
          <div class="wall-bar" style="padding-inline:0">${faces}</div>
          ${this.ready("gamebrowse")
            ? html`<oppai-game-browse .site=${this.gameFace} @imported=${() => this.refresh()}></oppai-game-browse>`
            : this.renderViewLoading()}
        </div>
      `;
    }

    return html`
      ${kind === "game" ? html`<div class="wall-bar">${faces}</div>` : nothing}
      ${kind ? this.renderTagBar(kind) : nothing}
      ${this.renderWallNote()}
      ${this.items.length === 0
        ? this.loading
          ? html`<div class="empty" aria-busy="true">Loading…</div>`
          : html`<div class="empty">
              <span aria-hidden="true" class="material-symbols-rounded" style="font-size:40px; display:block; margin-bottom:12px;"
                >${isFavorites ? "favorite_border" : "search_off"}</span>
              ${isFavorites
                ? "No favourites yet. Tap the heart on any item."
                : isSearch ? "Nothing matches that search." : "Nothing here yet."}
            </div>`
        : html`<div aria-busy=${this.loading ? "true" : "false"}>${this.hang(() => this.renderWall(this.items))}</div>${this.renderMore()}`}
    `;
  }

  /** The tags over a kind's wall: a menu that searches them all, and the most used. */
  private renderTagBar(kind: Kind) {
    const picked = this.filters[kind] ?? [];
    if (!this.chipTags.length && !picked.length) return nothing;
    const flip = (name: string) => this.setTags(kind, toggleTag(picked, name));
    return html`<div class="wall-bar tags">
      <div class="tag-wrap" @keydown=${this.onTagKey}>
        <button class="chip tag-open" aria-haspopup="dialog" aria-expanded=${this.tagMenu ? "true" : "false"} @click=${this.toggleTagMenu}>
          <span aria-hidden="true" class="material-symbols-rounded">sell</span>All tags
          <span aria-hidden="true" class="material-symbols-rounded">expand_more</span></button>
        ${this.tagMenu ? this.renderTagMenu(picked, flip) : nothing}
      </div>
      <div class="chips" role="group" aria-label="Filter by tag">
        ${chipRow(this.chipTags, picked).map((c) => html`<button class="chip" aria-pressed=${c.on ? "true" : "false"}
          @click=${() => flip(c.name)}>${tagLabel(c.name)}${c.on
            ? html`<span aria-hidden="true" class="material-symbols-rounded">close</span>` : nothing}</button>`)}
      </div>
    </div>`;
  }

  private renderTagMenu(picked: readonly string[], flip: (name: string) => void) {
    const { words, items } = this.tagMenu!;
    return html`<div class="tag-menu" role="dialog" aria-label="Find a tag">
      <label class="tag-field">
        <span aria-hidden="true" class="material-symbols-rounded">search</span>
        <input type="text" placeholder="Search tags" aria-label="Search tags" autocomplete="off" spellcheck="false"
          @input=${(e: Event) => this.searchTags((e.target as HTMLInputElement).value)} />
      </label>
      <div class="tag-list" role="group" aria-label="Tags">
        ${items === null ? html`<div class="tag-none">Loading…</div>`
          : items.length === 0 ? html`<div class="tag-none">${words ? `No tag has “${words}” in it.` : "Nothing here is tagged yet."}</div>`
          : items.map((t) => {
              const on = picked.includes(t.name);
              return html`<button role="menuitemcheckbox" aria-checked=${on ? "true" : "false"} @click=${() => flip(t.name)}>
                <span aria-hidden="true" class="material-symbols-rounded">${on ? "check_box" : "check_box_outline_blank"}</span>
                <span class="name">${tagLabel(t.name)}</span><span class="n">${t.count.toLocaleString()}</span></button>`;
            })}
      </div>
      ${picked.length ? html`<div class="ffoot"><span>${picked.length} picked</span>
        <button class="flink" @click=${() => this.setTags(this.section, [])}>Clear</button></div>` : nothing}
    </div>`;
  }

  /** The arrows walk the list from the box, and Escape shuts it and goes back to the button. */
  private onTagKey = (e: KeyboardEvent) => {
    if (!this.tagMenu) return;
    if (e.key === "Escape") {
      e.stopPropagation();
      this.tagMenu = null;
      (this.renderRoot.querySelector(".tag-open") as HTMLElement | null)?.focus();
      return;
    }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const stops = [...this.renderRoot.querySelectorAll<HTMLElement>(".tag-field input, .tag-list button")];
    const at = stops.indexOf((this.renderRoot as ShadowRoot).activeElement as HTMLElement);
    stops[Math.min(stops.length - 1, Math.max(0, at + (e.key === "ArrowDown" ? 1 : -1)))]?.focus();
  };

  /** The Games section's face strip. Picking a catalogue starts its chunk loading;
   *  the element is written out once the chunk is in (see ready). */
  private renderGameFaces() {
    return html`<div class="chips game-faces" role="tablist" aria-label="Games">
      ${GAME_FACES.map((f) => html`<button
        class="chip"
        role="tab"
        aria-selected=${this.gameFace === f.id ? "true" : "false"}
        aria-pressed=${this.gameFace === f.id ? "true" : "false"}
        @click=${() => this.pickGameFace(f.id)}
      >
        <span aria-hidden="true" class="material-symbols-rounded">${f.icon}</span>
        ${f.label}
      </button>`)}
    </div>`;
  }

  private pickGameFace(face: GameFace) {
    if (face !== "library") this.ensureView("gamebrowse");
    this.gameFace = face;
  }

  /** The gap between asking for a screen and having its code. */
  private renderViewLoading() {
    return html`<div class="empty" role="status" aria-live="polite">
      <md-circular-progress indeterminate style="--md-circular-progress-size:36px"></md-circular-progress>
    </div>`;
  }

  /**
   * The end of the loaded pages.
   *
   * A sentinel the observer in updated() watches, so the next page is asked for before
   * this one runs out, with a button behind it for anyone whose browser or settings
   * make the observer moot. It is also the honest place to say there is no more, which
   * a grid that had quietly stopped at its first 50 rows could not.
   */
  private renderMore() {
    if (this.atEnd) {
      return this.total > MEDIA_PAGE_SIZE
        ? html`<div class="more-end" role="status">That is everything: ${this.total.toLocaleString()} items.</div>`
        : nothing;
    }
    return html`<div class="more-sentinel" role="status" aria-live="polite">
      ${this.loadingMore
        ? html`<span>Loading more…</span>`
        : html`<button class="more-btn" @click=${() => void this.loadMore()}>Show more</button>`}
    </div>`;
  }

  /**
   * Collections: the lists, or the one that is open.
   *
   * The open list is drawn with the same tiles as every other grid, in the collection's
   * own order — which is the whole point of it, and the one thing a tag cannot say.
   * Items can be taken off here; deleting the collection never touches what was on it.
   */
  private renderCollections() {
    const open = this.openCollection;
    if (open) {
      return html`
        <div>
          <div class="grid-head">
            <h1 class="grid-title">${open.name}</h1>
            <span class="grid-count">${open.count} ${open.count === 1 ? "item" : "items"}</span>
            <button
              class="see-all"
              @click=${() => {
                this.openCollection = null;
                this.items = [];
                this.total = 0;
              }}
            >
              <span aria-hidden="true" class="material-symbols-rounded" style="font-size:16px;">chevron_left</span>All
              collections
            </button>
            <button class="see-all" @click=${() => void this.renameOpenCollection(open)}>Rename</button>
            <button class="see-all" @click=${() => void this.deleteCollection(open)}>Delete</button>
          </div>
          ${this.items.length === 0
            ? html`<div class="empty">
                ${this.loading
                  ? "Loading…"
                  : "Nothing on this collection yet — add items from a tile's menu."}
              </div>`
            : html`<div class="collection-wall">${this.hang(() => this.renderWall(this.items))}</div>`}
        </div>
      `;
    }
    return html`
      <div>
        <div class="grid-head">
          <button class="see-all" style="margin-left:0" @click=${() => void this.newCollection()}>
            <span aria-hidden="true" class="material-symbols-rounded" style="font-size:16px;">add</span>New
          </button>
        </div>
        ${this.collections.length === 0
          ? html`<div class="empty">
              <span
                aria-hidden="true" class="material-symbols-rounded"
                style="font-size:40px; display:block; margin-bottom:12px;"
                >bookmarks</span
              >
              <div style="font-size:14px;">
                No collections yet. A collection is a list in an order you choose — a series to
                read through, a set to work along.
              </div>
            </div>`
          : html`<div class="grid" style=${this.gridStyle} role="list" aria-label="Collections">
              ${this.collections.map(
                (c) => html`<div
                  class="tile"
                  role="listitem"
                  tabindex="0"
                  aria-label=${`${c.name}, ${c.count} ${c.count === 1 ? "item" : "items"}`}
                  @click=${() => void this.openCollectionItems(c)}
                  @keydown=${(e: KeyboardEvent) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      void this.openCollectionItems(c);
                    }
                  }}
                  @contextmenu=${(e: MouseEvent) => {
                    e.preventDefault();
                    openMenu({
                      x: e.clientX, y: e.clientY, title: c.name,
                      items: [
                        { label: "Open", icon: "open_in_full", run: () => void this.openCollectionItems(c) },
                        { label: "Rename…", icon: "edit", run: () => void this.renameOpenCollection(c) },
                        menuDivider,
                        { label: "Delete collection", icon: "delete", danger: true,
                          hint: "the items stay in your library",
                          run: () => void this.deleteCollection(c) },
                      ],
                    });
                  }}
                >
                  <div
                    class="tile-media"
                    style="width:100%; aspect-ratio:1; background:var(--oppai-surface-2); display:grid; place-items:center;"
                  >
                    ${c.cover
                      ? html`<img src=${api.thumbURL(c.cover)} alt="" loading="lazy" />`
                      : html`<span aria-hidden="true" class="material-symbols-rounded" style="font-size:34px; color:var(--oppai-text-dim);"
                          >bookmarks</span
                        >`}
                  </div>
                  <div class="tile-meta">
                    <div class="tile-title">${c.name}</div>
                    <div class="tile-tag">${c.count} ${c.count === 1 ? "item" : "items"}</div>
                  </div>
                </div>`,
              )}
            </div>`}
      </div>
    `;
  }

  /** The grid's column sizing for the chosen density, as custom properties the
   *  stylesheet reads: a minimum width on a wide screen, a column count on a phone. */
  private get gridStyle(): string {
    return `--tile-min:${DENSITY_MIN[this.density]}px; --tile-cols:${DENSITY_PHONE_COLUMNS[this.density]};`;
  }

  /**
   * One picture on a wall.
   *
   * `style` is its share of the row, worked out by whoever hung it, and `list` is what
   * the viewer pages through from it. The title is there on hover and focus, and always
   * on a game or a tile with no picture: those are found by name.
   */
  private renderTile(m: Media, opts: { style: string; list: Media[]; role?: "listitem"; find?: FreshPick; across?: number }) {
    const meta = KIND_META[m.kind];
    const fav = this.favorites.has(m.id);
    const stat = statFor(m);
    const isSel = this.selected.has(m.id);
    const veiled = this.safe && isExplicit(m.tags);
    const pictured = hasThumbnail(m);
    // A photo's badge was its size in kilobytes, on every tile, which is noise in a photo
    // library. Time and page counts are what a badge is for, and a GIF says it is one.
    const flipping = this.flip?.id === m.id ? this.flip.page : 0;
    const badge = m.kind === "image" ? "" : m.kind === "gif" ? "GIF" : flipping ? `${flipping} / ${m.pageCount}` : stat;
    const cls = `tile ${this.selectMode ? "selecting" : ""} ${isSel ? "selected" : ""} ${veiled ? "veiled" : ""} ${
      flipping || boxed(m, this.seenShapes.get(m.id)) ? "whole" : ""} ${
      !opts.find && (m.kind === "game" || !pictured) ? "named" : ""}`;
    return html`
      <div
        class=${cls}
        data-id=${m.id}
        role=${opts.role ?? "button"}
        tabindex="0"
        aria-label=${`${m.title}${opts.find ? `. ${freshLine(opts.find, this.safe)}` : ""}${stat ? `, ${stat}` : ""}, ${meta.typeLabel}`}
        aria-pressed=${this.selectMode ? (isSel ? "true" : "false") : nothing}
        @click=${(e: MouseEvent) => this.clickTile(e, m.id, opts.list)}
        @keydown=${(e: KeyboardEvent) => {
          // Enter and Space open, the same as a click. A grid of items you can see but
          // cannot reach without a mouse is not a grid a keyboard user can use at all.
          if (e.key !== "Enter" && e.key !== " ") return;
          e.preventDefault();
          if (this.selectMode) this.toggleSelected(m.id);
          else this.openItem(m.id, opts.list);
        }}
        style=${opts.style}
        @pointerenter=${m.kind === "comic" && !veiled ? (e: PointerEvent) => this.startFlip(m, e) : nothing}
        @pointerleave=${m.kind === "comic" ? () => this.stopFlip() : nothing}
      >
        <div class="tile-media" style="background:${swatchFor(m)};">
          ${pictured
            ? html`<img loading="lazy" decoding="async" src=${this.tileSource(m, opts.across ?? 0)} alt=""
                @load=${(e: Event) => this.noteShape(m, e.currentTarget as HTMLImageElement)}
                @error=${(e: Event) => {
                  // A photo in a format this browser cannot draw still has its thumbnail.
                  const img = e.currentTarget as HTMLImageElement;
                  const small = api.thumbURL(m.id);
                  if (img.getAttribute("src") !== small) img.src = small;
                }} />`
            : html`<div class="tile-overlay">
                <span aria-hidden="true" class="material-symbols-rounded" style="font-size:30px; color:#fff;"
                  >${meta.icon}</span
                >
              </div>`}
          ${this.selectMode
            ? html`<div class="select-check ${isSel ? "on" : ""}">
                ${isSel
                  ? html`<span aria-hidden="true" class="material-symbols-rounded">check</span>`
                  : nothing}
              </div>`
            : html`<button
                class="fav-btn ${fav ? "is-fav" : ""}"
                aria-label=${fav ? `Remove ${m.title} from favourites` : `Add ${m.title} to favourites`}
                aria-pressed=${fav ? "true" : "false"}
                title=${fav ? "Remove from favourites" : "Add to favourites"}
                @click=${(e: Event) => this.toggleFavorite(m.id, e)}
              >
                <span
                  aria-hidden="true" class="material-symbols-rounded ${fav ? "fill-icon" : ""}"
                  style="font-size:18px; color:${fav ? "#FF9DAE" : "var(--oppai-on-pic)"};"
                  >${fav ? "favorite" : "favorite_border"}</span
                >
              </button>`}
          ${opts.find
            ? this.renderFind(m, opts.find)
            : html`<span class="tile-name ${badge ? "badged" : ""}" aria-hidden="true">${m.title}</span>
              ${badge ? html`<span class="tile-stat">${badge}</span>` : nothing}`}
        </div>
      </div>
    `;
  }

  /** What a Fresh find says over its picture: what it is, why it is there and how long. */
  private renderFind(m: Media, pick: FreshPick) {
    const long = statFor(m);
    return html`<span class="find-over" aria-hidden="true">
      <span class="find-play"><span class="material-symbols-rounded fill-icon">play_arrow</span></span>
      <span class="find-text"><span class="find-title">${m.title}</span><span class="find-why">${freshLine(pick, this.safe)}</span></span>
      ${long ? html`<span class="find-long">${long}</span>` : nothing}
    </span>`;
  }

  private renderUpload() {
    if (!this.uploadOpen) return nothing;
    return html`
      <div class="scrim" @click=${this.toggleUpload}>
        <div class="dialog" @click=${(e: Event) => e.stopPropagation()}>
          <h2>Upload media</h2>
          <div
            class="dropzone ${this.dragActive ? "drag" : ""}"
            @click=${this.browse}
            @dragover=${(e: DragEvent) => {
              e.preventDefault();
              this.dragActive = true;
            }}
            @dragleave=${() => (this.dragActive = false)}
            @drop=${this.onDrop}
          >
            <span aria-hidden="true" class="material-symbols-rounded" style="font-size:36px; display:block; margin-bottom:10px;"
              >upload_file</span
            >
            <div style="font-size:14px;">Drag files here, or click to browse</div>
            <div style="font-size:12px; color:var(--oppai-text-muted); margin-top:4px;">
              Photos, GIFs, videos, games, comics
            </div>
          </div>
          <button class="link-btn" @click=${this.openScrape}>or import from a URL</button>
          <div class="dialog-actions">
            <button class="btn-text" @click=${this.toggleUpload}>Cancel</button>
            <button class="btn-filled" @click=${this.browse}>Choose files</button>
          </div>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "oppai-library": OppaiLibrary;
  }
}
