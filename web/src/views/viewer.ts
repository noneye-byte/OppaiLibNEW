import { LitElement, html, css, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { keyed } from "lit/directives/keyed.js";
import {
  api,
  mascotSay,
  type Bookmark,
  type ComicInfo,
  type GamePlayInfo,
  type GameSave,
  type Media,
  type MediaTag,
  type GameSourceReport,
  type LaunchyRequest,
  type LaunchyStatus,
} from "../api.js";
import { awaitOutcome, launchyCan, launchyGameLink, launchyRunning } from "../launchy.js";
import { libbyReact } from "../libby-voice.js";
import { formatMoment } from "../chat-links.js";
import { loadSlideshow, nextSlide, saveSlideshow, type SlideshowPrefs } from "../slideshow.js";
import { iconStyles, motionStyles } from "../theme.js";
import { profileUpdates } from "../ui-metrics.js";
import { VIDEO_TRIES, letGo, noTrouble, retryDelay, troubleAt, troubleWords, videoStuck } from "../video-care.js";
import { WATCH_LINE_MS, frameSize, loadWatchPref, saveWatchPref, watchDue } from "../watch-together.js";
import { LIBBY_MESSAGE_EVENT } from "../libby-turn.js";
import { dockStyles } from "./dock.js";
import type { dockPlaceFor } from "../shell-prefs.js";
import type { TimelineMark } from "./player-dock.js";
import "./player-dock.js";
import {
  KIND_META,
  KIND_ORDER,
  type ComicFit,
  type ComicLayout,
  swatchFor,
  hasThumbnail,
  coverURL,
  hasGameFile,
  statFor,
  isTypingTarget,
  formatTimecode,
  formatBytes,
  loadComicFit,
  saveComicFit,
  loadComicLayout,
  loadComicPage,
  saveComicLayout,
  saveComicPage,
  studioEditable,
} from "../media-meta.js";

// Inline single-item viewer, rendered inside the library content column (the
// app bar's back button closes it). Renders a kind-specific stage — video/GIF
// player, photo, comic reader, or game detail — plus shared metadata, the tag
// list, and the auto-tag action.
/** Whether the player's row of what is next was left open. */
const QUEUE_KEY = "oppai_queue_open";

/**
 * Whether a picture can be opened in the image studio to be redone: a still that was
 * generated here, or one of Libby's own — hers carry the identity tag, and every one
 * she made herself is tagged as hers too. A photo from elsewhere has no recipe to
 * load, so the button would only open an empty form.
 */
// studioEditable now lives in media-meta.ts, so asking the question does not mean
// importing this module — which is what kept the shell from loading its screens on
// demand. Re-exported because that is where callers have always found it.
export { studioEditable };

@customElement("oppai-viewer")
export class OppaiViewer extends LitElement {
  @property({ attribute: false }) media!: Media;
  @property({ type: Boolean }) favorite = false;
  /** Which part of the app this was opened from, for the dock to light. */
  @property({ attribute: false }) place: ReturnType<typeof dockPlaceFor> = "library";
  /**
   * The run of items the viewer was opened from — the same list the arrow keys page
   * through. It's what the "up next" carousel under a video is made of; empty (or
   * one-long) and no carousel is drawn.
   */
  @property({ attribute: false }) queue: Media[] = [];
  /**
   * A moment to open a video at, in seconds — a bookmark Libby handed over, or one
   * picked from the moments shelf. Consulted once when the video is ready and then
   * forgotten, so paging on to the next item starts that one where it was left.
   */
  @property({ type: Number }) startAt = 0;

  @state() private full: Media | null = null;
  /** The marked moments of the open video, in timeline order. */
  @state() private bookmarks: Bookmark[] = [];
  /** More like this: what shares what is distinctive about the open item, from the
   *  server's index (GET /api/media/{id}/similar). Empty until it arrives. */
  @state() private similar: Media[] = [];
  @state() private marking = false;
  /** Hands-free browsing: advancing on a timer (stills) or at the end (videos). */
  @state() private slideshow: SlideshowPrefs = loadSlideshow();
  @state() private slideshowOn = false;
  private slideTimer = 0;
  // Id of the tag whose detections are drawn on the video timeline, if any.
  @state() private activeTag: number | null = null;
  @state() private tagging = false;
  @state() private editing = false;
  @state() private saving = false;
  @state() private editTitle = "";
  @state() private editNotes = "";
  @state() private editDescription = "";
  @state() private describing = false;
  @state() private editKind: Media["kind"] = "image";
  @state() private editTags: string[] = [];
  @state() private newTag = "";
  @state() private screenshot = "";
  @state() private coverBusy = false;
  /** Screenshots the site no longer has. They live there and not here, and one that has
   *  gone is left out rather than drawn as a broken picture. */
  @state() private lostShots: ReadonlySet<string> = new Set();
  /** Watching together: on, what she last said over the video, and the pacing. See
      watch-together.ts. */
  @state() private watchWith = loadWatchPref();
  @state() private watchLine = "";
  private watchLast = Date.now();
  private watchInFlight = false;
  private watchLineTimer = 0;
  @state() private userGallery: Media[] = [];
  @state() private galleryUploading = false;

  // Save-file backup (games). Loaded alongside the gallery when a game is opened.
  @state() private saves: GameSave[] = [];
  @state() private saveUploading = false;
  @state() private saveError = "";

  // HTML5 builds. `play` stays null until the probe answers, so the Play button
  // appears once rather than flickering in for every game and then out again.
  @state() private play: GamePlayInfo | null = null;
  @state() private playing = false;

  // The desktop launcher. `launchy` is whether it is connected right now; a launch
  // is a request queued on the server, so `launching` holds the request id while
  // the outcome is polled. `checking` is a read of the game's page for a new
  // version; `sources` the builds that page lists, fetched on demand.
  @state() private launchy: LaunchyStatus | null = null;
  @state() private launching = "";
  /** Which of the other PC buttons is waiting on Launchy — "stop", "backup",
   *  "restore:<save>", "download:<source>" — so only that one says so. */
  @state() private pcBusy = "";
  @state() private checking = false;
  @state() private sources: GameSourceReport | null = null;
  @state() private sourcesLoading = false;

  // Poster picker (videos only). `posterFrames` is empty until the strip is asked
  // for — reading it costs a full decrypt of the video server-side, so it is never
  // fetched just because the edit form was opened.
  @state() private posterFrames: { at: number; image: string }[] = [];
  @state() private posterLoading = false;
  @state() private posterSaving = -1;
  @state() private posterChosen = -1;
  @state() private posterError = "";
  /** Cache-buster for the thumbnail URL, bumped once a new poster is stored. */
  @state() private posterVersion = 0;

  // Comic reader: null while the archive is being probed, then either a page
  // count to read or readable=false (a .cbr/.pdf we can't open in-app).
  @state() private comic: ComicInfo | null = null;
  @state() private page = 1;
  @state() private fit: ComicFit = loadComicFit();
  @state() private layout: ComicLayout = loadComicLayout();

  /** Whether the row of what is either side is open over the player. */
  @state() private queueOpen = localStorage.getItem(QUEUE_KEY) === "1";

  static styles = [
    iconStyles,
    motionStyles,
    dockStyles,
    css`
      /* A container, so the details go beside the picture by the width the viewer
         actually has rather than by the window's. */
      :host {
        display: flex;
        flex-direction: column;
        min-height: 100%;
        container-type: inline-size;
        /* What is left between the header and the dock. The dock says how tall it is. */
        --dock-h: 60px;
        --stage-h: calc(100dvh - 72px - var(--dock-h) - 34px);
        --stage-bg: var(--md-sys-color-surface-container-lowest);
      }
      :host(.thin) { --dock-h: 48px; }
      /* The one place the light scheme keeps a dark ground: a picture is judged against
         what is round it, and a bright wall washes every one of them out. */
      .stage-fit, .video-stage { --stage-bg: #2C140E; }
      .wrap {
        width: 100%;
        flex: 1;
        animation: oppai-fade-in 0.25s var(--oppai-ease-standard) both;
      }
      .wrap:not(.split) { max-width: 1240px; margin: 0 auto; padding: 0 16px; box-sizing: border-box; }
      @container (min-width: 980px) {
        .wrap.split {
          display: grid;
          grid-template-columns: minmax(0, 1fr) clamp(300px, 24%, 420px);
          column-gap: 28px;
          align-items: start;
        }
        .wrap.split > * { grid-column: 1; }
        /* Already beside it. */
        .foot .about { display: none; }
        .wrap.split > .side {
          grid-column: 2;
          grid-row: 1 / span 8;
          position: sticky;
          top: 0;
          max-height: var(--stage-h);
          overflow-y: auto;
          scrollbar-width: thin;
          padding: 2px 20px 12px 0;
        }
      }
      /* The viewer's dock: the timeline for a video, the pages of a comic, or only the
         way round the app. It ends the column and stays at the foot while it scrolls. */
      .foot {
        position: sticky;
        bottom: max(12px, calc(env(safe-area-inset-bottom) + 8px));
        z-index: 5;
        width: min(1080px, calc(100% - 32px));
        margin: 12px auto max(12px, env(safe-area-inset-bottom));
      }
      /* A comic's, on one thin line like a video's. */
      .foot.pager { padding: 4px; gap: 2px; border-radius: 14px; flex-wrap: nowrap; }
      .foot.pager input { margin: 0 8px; }
      .foot.pager .dock-chip { height: 40px; border-radius: 10px; background: none; font-size: 14px; }
      .foot.pager .dock-chip:hover:not(:disabled) { background: var(--oppai-dock-hover); }
      .foot.pager .square { width: 40px; }
      .foot.pager .pages { font-size: 14px; }
      .foot.pager .icon-only { display: none; }
      .foot.pager.stills { width: fit-content; max-width: calc(100% - 20px); }
      .foot.pager.stills select { height: 36px; border-radius: 9px; font-size: 14px; }
      .foot.pager.stills .dwell { font-size: 14px; padding: 0 2px 0 8px; }
      .foot.pager.stills [aria-pressed="true"] { background: var(--oppai-dock-on); }
      /* What the player keeps behind its last button: a list, one to a line. */
      .foot [slot="extra"].dock-chip { height: 42px; justify-content: flex-start; border-radius: 10px; }
      .foot.short { width: fit-content; max-width: calc(100% - 32px); }
      .foot input[type="range"] { flex: 1; min-width: 90px; accent-color: var(--oppai-dock-on); }
      .foot .pages { padding: 0 8px; font-size: 16px; font-weight: 600; white-space: nowrap; font-variant-numeric: tabular-nums; }
      .foot .square { width: 44px; padding: 0; }
      .foot .dwell { display: inline-flex; align-items: center; gap: 8px; padding: 0 8px; font-size: 15px; font-weight: 500; white-space: nowrap; }
      .foot select {
        height: 44px;
        padding: 0 8px;
        border: 0;
        border-radius: 12px;
        background: var(--oppai-field);
        color: var(--oppai-field-ink);
        font: inherit;
        font-weight: 600;
      }
      .round-btn,
      .icon-round,
      .btn-primary,
      .btn-outline {
        transition: transform 0.18s var(--oppai-ease-spring), filter 0.15s ease,
          background 0.2s ease;
      }
      .round-btn:hover:not([disabled]),
      .icon-round:hover,
      .btn-outline:hover {
        transform: translateY(-1px);
        filter: brightness(1.08);
      }
      .btn-primary:hover {
        transform: translateY(-1px);
        filter: brightness(1.05);
      }
      .btn-primary:active,
      .btn-outline:active,
      .icon-round:active {
        transform: scale(0.96);
      }
      .stage { overflow: hidden; position: relative; }
      .stage video {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: contain;
        cursor: pointer;
      }
      .video-stage { height: var(--stage-h); min-height: 240px; background: var(--stage-bg); }
      .video-trouble { position: absolute; inset: 0; display: grid; place-content: center; justify-items: center; gap: 16px; padding: 24px;
        background: var(--oppai-pic-veil); color: var(--oppai-on-pic); text-align: center; }
      .video-trouble p { margin: 0; max-width: 420px; font-size: 18px; line-height: 1.4; }
      .video-trouble div { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
      /* What she said while watching, over the bottom of the picture like a caption. */
      .watch-line { position: absolute; left: 50%; bottom: 24px; transform: translateX(-50%); max-width: min(80%, 560px);
        padding: 10px 16px; border-radius: 14px; background: var(--oppai-pic-veil); color: var(--oppai-on-pic); font-size: 16px; line-height: 1.35;
        pointer-events: none; animation: watch-rise .25s ease both; }
      .watch-line strong { color: #E7CEB4; margin-right: 4px; }
      @keyframes watch-rise { from { opacity: 0; transform: translate(-50%, 8px); } to { opacity: 1; transform: translate(-50%, 0); } }
      /* Photos and GIFs are laid out around the image rather than inside a fixed
         frame: the picture keeps its own aspect ratio and the container shrinks
         to it, so nothing is letterboxed and no filler bars are drawn. */
      .stage-fit {
        display: flex;
        align-items: center;
        justify-content: center;
        height: var(--stage-h);
        min-height: 280px;
        background: var(--stage-bg);
      }
      /* Contained, not drawn at its own size: a small picture was a postage stamp in
         the corner of a big screen, and this is a screen for looking at pictures. */
      .stage-fit img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: contain;
        /* A hold opens the app's menu on the picture (long-press.ts); the
           browser's own save-image callout would sit on top of it. */
        -webkit-touch-callout: none;
        -webkit-user-select: none;
        user-select: none;
      }
      .placeholder {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        gap: 8px;
        color: #fff;
      }
      .mono {
        font: 600 12px ui-monospace, monospace;
        color: var(--oppai-text-dim);
        letter-spacing: 1px;
      }

      /* Comic reader */
      .reader {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
        container-type: inline-size;
      }
      /* Every page, one after another. Each is as wide and tall as it will be before it has
         loaded, by --r, the first page's shape until its own is known: without that, all of
         them are nothing tall, are all on screen at once, and are all fetched at once. */
      .pages-run { width: 100%; display: flex; flex-direction: column; align-items: center; gap: 8px; }
      .pages-run img {
        display: block;
        aspect-ratio: var(--r);
        background: var(--oppai-surface);
      }
      .pages-run.fit-page img:not(.long) { height: min(var(--stage-h), calc(100cqw / var(--r))); }
      .pages-run.fit-width img, .pages-run img.long { width: min(100%, 1000px); height: auto; }
      .pages-run.fit-width { gap: 4px; }
      .reader-stage {
        position: relative;
        width: 100%;
        display: flex;
        justify-content: center;
        min-height: 240px;
      }
      .page-img {
        display: block;
        width: auto;
        height: auto;
      }
      .page-img.fit-page {
        max-width: 100%;
        max-height: var(--stage-h);
      }
      .page-img.fit-width {
        width: 100%;
        max-width: 1000px;
      }
      /* Click the left/right of the page to turn it, like any reader. The zones
         sit over the image and only show their chevron on hover. */
      .turn {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 30%;
        border: none;
        background: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.18s ease;
      }
      .turn:hover:not([disabled]) {
        opacity: 1;
      }
      .turn[disabled] {
        cursor: default;
      }
      .turn.prev {
        left: 0;
        justify-content: flex-start;
      }
      .turn.next {
        right: 0;
        justify-content: flex-end;
      }
      .turn span {
        background: rgba(0, 0, 0, 0.45);
        border-radius: 50%;
        padding: 8px;
        color: #fff;
      }
      .reader-fallback {
        width: 340px;
        max-width: 60vw;
        aspect-ratio: 2 / 3;
        border-radius: 16px;
        margin: 0 auto;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        gap: 8px;
        text-align: center;
        padding: 0 20px;
      }
      .round-btn {
        width: 44px;
        height: 44px;
        border-radius: 22px;
        background: var(--oppai-surface-2);
        border: none;
        color: var(--oppai-text);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        flex-shrink: 0;
      }
      .game {
        display: flex;
        gap: 32px;
        flex-wrap: wrap;
      }
      /* The cover at its own shape. It was cut to a tall box, which suits a box shot and
         is a sliver of the wide banner nearly every game on F95zone has. */
      .game-art { width: min(460px, 100%); flex-shrink: 0; align-self: flex-start; display: grid; gap: 10px; }
      .game-art.tall { width: min(300px, 100%); }
      .game-cover {
        position: relative;
        width: 100%;
        max-height: 70dvh;
        padding: 0;
        border: 0;
        border-radius: 14px;
        overflow: hidden;
        display: grid;
        place-items: center;
        cursor: zoom-in;
      }
      .game-cover.none { aspect-ratio: 16 / 9; cursor: default; }
      .game-cover img { display: block; width: 100%; height: 100%; object-fit: contain; }
      .game-cover:focus-visible { outline: 3px solid var(--oppai-primary); outline-offset: 2px; }
      .game h2 {
        font-size: 26px;
        font-weight: 500;
        margin: 0 0 8px;
      }
      .sub {
        font-size: 13px;
        color: var(--oppai-text-muted);
        margin-bottom: 18px;
      }
      .actions {
        display: flex;
        gap: 12px;
        margin-bottom: 20px;
        flex-wrap: wrap;
      }
      .btn-primary {
        height: 44px;
        padding: 0 18px;
        border-radius: 12px;
        background: var(--oppai-primary);
        color: var(--oppai-on-primary);
        border: none;
        font: inherit;
        font-size: 15px;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 8px;
        text-decoration: none;
      }
      .btn-outline {
        height: 44px;
        padding: 0 16px;
        border-radius: 12px;
        background: var(--oppai-surface-2);
        color: var(--oppai-text);
        border: 0;
        text-decoration: none;
        font: inherit;
        font-size: 15px;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .desc {
        font-size: 14px;
        line-height: 1.6;
        color: var(--oppai-text-dim);
        max-width: 640px;
      }
      /* The vision model's prose, set off from a hand-written note by a rule. */
      .desc.described {
        border-left: 3px solid var(--oppai-primary);
        padding-left: 12px;
        color: var(--oppai-text);
      }
      .meta-head {
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .meta-title {
        font-size: 21px;
        font-weight: 600;
        letter-spacing: -0.015em;
        line-height: 1.25;
        margin: 0;
        flex: 1;
        overflow-wrap: anywhere;
      }
      .icon-round {
        width: 40px;
        height: 40px;
        border-radius: 12px;
        background: var(--oppai-surface-2);
        border: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      .icon-round.lit { background: var(--oppai-primary); color: var(--oppai-on-primary); }
      .acts { display: flex; flex-wrap: wrap; gap: 6px; }
      .acts .icon-round { width: 44px; height: 44px; }
      .acts .wide {
        flex: 1 1 150px;
        height: 44px;
        border: 0;
        border-radius: 12px;
        background: var(--oppai-surface-2);
        color: var(--oppai-text);
        font: inherit;
        font-size: 15px;
        font-weight: 600;
        cursor: pointer;
        max-width: 280px;
      }
      .acts .wide:hover, .icon-round:hover:not(.lit) { background: var(--oppai-nav-hover); }
      .side { display: grid; gap: 22px; align-content: start; }
      .side h3 { margin: 0 0 8px; font-size: 18px; font-weight: 600; letter-spacing: -0.01em; }
      .chips {
        display: flex;
        gap: 8px;
        margin-top: 14px;
        flex-wrap: wrap;
      }
      .chip {
        font-size: 14px;
        font-weight: 600;
        padding: 8px 12px;
        border-radius: 10px;
      }
      .chip-accent {
        background: var(--oppai-selected);
        color: var(--oppai-primary-bright);
      }
      .chip-muted {
        background: var(--oppai-surface-2);
        color: var(--oppai-text-dim);
      }
      /* How much of a clip a tag describes, when it is less than all of it. */
      .chip-share {
        margin-left: 6px;
        font-size: 10px;
        font-weight: 600;
        opacity: 0.7;
        letter-spacing: 0.02em;
      }
      /* A tag whose detections can be shown on the timeline. */
      button.chip {
        border: none;
        font: inherit;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        transition: background 0.18s ease, color 0.18s ease, transform 0.18s var(--oppai-ease-spring);
      }
      button.chip:hover {
        transform: translateY(-1px);
      }
      button.chip.on {
        background: var(--oppai-primary);
        color: var(--oppai-on-primary);
      }

      /* The moments you marked: a frame, its name and when. */
      .moments { display: grid; gap: 4px; }
      .moment { display: flex; align-items: center; gap: 4px; }
      .moment-open {
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 0 8px 0 0;
        border: 0;
        background: none;
        color: inherit;
        font: inherit;
        font-size: 15px;
        text-align: left;
        cursor: pointer;
      }
      .moment-open:hover { background: var(--oppai-nav-hover); }
      .moment-open img { width: 84px; height: 48px; flex-shrink: 0; object-fit: cover; background: #2C140E; }
      .moment-label { flex: 1; min-width: 0; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .moment-time { color: var(--oppai-text-muted); font-variant-numeric: tabular-nums; }
      .moment-drop {
        width: 32px;
        height: 44px;
        padding: 0;
        border: 0;
        border-radius: 8px;
        background: none;
        color: var(--oppai-text-muted);
        display: grid;
        place-items: center;
        cursor: pointer;
      }
      .moment-drop:hover { color: var(--oppai-text); background: var(--oppai-nav-hover); }

      /* Timeline of AI detections for the selected tag. */
      .timeline {
        margin: 12px 12px 0;
        animation: oppai-fade-in 0.3s var(--oppai-ease-standard) both;
      }
      .rail {
        position: relative;
        height: 22px;
        border-radius: 11px;
        background: var(--oppai-surface-2);
        overflow: hidden;
      }
      .marker {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 8px;
        margin-left: -4px; /* centre the marker on its timestamp */
        padding: 0;
        border: none;
        border-radius: 4px;
        background: var(--oppai-primary);
        cursor: pointer;
        transition: transform 0.15s var(--oppai-ease-spring), filter 0.15s ease;
      }
      .marker:hover,
      .marker:focus-visible {
        transform: scaleX(1.6);
        filter: brightness(1.2);
        outline: none;
      }
      .rail-legend {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        color: var(--oppai-text-muted);
        margin-top: 8px;
      }
      .meta-note {
        font-size: 14px;
        color: var(--oppai-text-muted);
        margin-top: 12px;
      }

      /* Edit form */
      .edit {
        margin-top: 20px;
        display: flex;
        flex-direction: column;
        gap: 14px;
        max-width: 560px;
      }
      .edit label {
        font-size: 12px;
        font-weight: 600;
        color: var(--oppai-text-dim);
        display: block;
        margin-bottom: 6px;
      }
      .edit input,
      .edit textarea,
      .edit select {
        width: 100%;
        box-sizing: border-box;
        background: var(--oppai-surface-2);
        border: 1px solid var(--oppai-border-strong);
        border-radius: 12px;
        color: var(--oppai-text);
        font: inherit;
        font-size: 14px;
        padding: 10px 12px;
        outline: none;
      }
      .edit input:focus,
      .edit textarea:focus,
      .edit select:focus {
        border-color: var(--oppai-primary);
      }
      .edit textarea {
        resize: vertical;
        min-height: 72px;
      }
      .tag-edit {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        align-items: center;
      }
      .tag-pill {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        background: var(--oppai-surface-2);
        color: var(--oppai-text-dim);
        border-radius: 14px;
        padding: 6px 8px 6px 12px;
        font-size: 12px;
        font-weight: 500;
      }
      .tag-pill button {
        background: none;
        border: none;
        color: var(--oppai-text-muted);
        cursor: pointer;
        display: flex;
        padding: 0;
      }
      .tag-add {
        flex: 1;
        min-width: 120px;
      }
      .edit-actions {
        display: flex;
        gap: 10px;
        margin-top: 4px;
      }
      /* Poster picker: the current thumbnail, and a horizontal strip of candidate
         frames laid out in time order so it reads as a timeline you scrub. */
      .poster-picker {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .poster-head {
        display: flex;
        gap: 12px;
        align-items: center;
      }
      .poster-current {
        width: 108px;
        aspect-ratio: 16 / 9;
        object-fit: cover;
        border-radius: 8px;
        background: var(--oppai-surface-2, rgba(255, 255, 255, 0.05));
      }
      .poster-copy {
        display: flex;
        flex-direction: column;
        gap: 8px;
        align-items: flex-start;
        font-size: 13px;
        color: var(--oppai-text-muted);
      }
      .poster-error {
        font-size: 12px;
        color: var(--oppai-danger, #ff6b6b);
      }
      .poster-strip {
        display: flex;
        gap: 8px;
        overflow-x: auto;
        padding-bottom: 6px;
        scroll-snap-type: x proximity;
      }
      .poster-frame {
        flex: 0 0 auto;
        position: relative;
        width: 132px;
        padding: 0;
        border: 2px solid transparent;
        border-radius: 10px;
        overflow: hidden;
        background: none;
        cursor: pointer;
        scroll-snap-align: start;
        transition: border-color 0.12s;
      }
      .poster-frame:hover:not(:disabled) { border-color: var(--oppai-border-strong); }
      .poster-frame.on { border-color: var(--oppai-accent); }
      .poster-frame:disabled { cursor: default; opacity: 0.6; }
      .poster-frame img {
        display: block;
        width: 100%;
        aspect-ratio: 16 / 9;
        object-fit: cover;
      }
      /* The timestamp sits on the frame: it is what tells you where in the video you
         are looking, and a strip of unlabelled stills is a guessing game. */
      .poster-time {
        position: absolute;
        right: 4px;
        bottom: 4px;
        background: rgba(0, 0, 0, 0.66);
        color: #fff;
        font-size: 11px;
        padding: 1px 5px;
        border-radius: 5px;
      }
      /* "Up next": the rest of the queue as a strip under the stage. */
      .upnext {
        margin: 12px 12px 0;
      }
      .strip {
        display: flex;
        gap: 4px;
        overflow-x: auto;
        scroll-snap-type: x proximity;
        scrollbar-width: none;
      }
      .strip::-webkit-scrollbar { display: none; }
      .strip-item {
        position: relative;
        flex: 0 0 auto;
        height: 56px;
        aspect-ratio: 16 / 10;
        border: 3px solid transparent;
        overflow: hidden;
        padding: 0;
        background: var(--oppai-surface-2) padding-box;
        cursor: pointer;
        scroll-snap-align: start;
        transition: transform 0.18s var(--oppai-ease-spring), border-color 0.18s ease;
      }
      .strip-item.portrait { aspect-ratio: 4 / 5; }
      /* More like this, in the column beside: three across. */
      .alike { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; }
      .alike .strip-item { height: auto; width: 100%; aspect-ratio: 4 / 3; border: 0; }
      .alike .strip-item img { opacity: 1; }
      .strip-item:focus-visible, .moment-open:focus-visible, .acts button:focus-visible { outline: 3px solid var(--oppai-primary); outline-offset: 2px; }
      .strip-item.on {
        border-color: var(--oppai-primary);
      }
      .strip-item:not(.on) img { opacity: 0.72; transition: opacity 0.15s ease; }
      .strip-item:hover img { opacity: 1; }
      .strip-item img,
      .strip-blank {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .strip-play {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        font-size: 22px;
        color: #fff;
        text-shadow: 0 0 8px rgba(0, 0, 0, 0.8);
      }
      /* On the bar, the one playing is picked out in the bar's ink. */
      .foot .strip-item.on { border-color: var(--oppai-dock-ink); }
      /* Above a phone the stage is as tall as the window, and the strip starts a scroll
         below it: level with the dock, it was half hidden behind it. */
      @media (min-width: 701px) {
        .upnext { margin-top: calc(var(--dock-h) + 34px); }
      }
      /* On a phone the picture is as wide as the screen and as tall as it is, rather
         than centred in a tall box that is mostly letterbox, and the dock is a few short rows. */
      @media (max-width: 700px) {
        :host { --dock-h: 60px; }
        :host(.thin) { --dock-h: 48px; }
        :host(.plays) { --dock-h: 80px; }
        .foot.pager .words-only { display: none; }
        .foot.pager .icon-only { display: inline; }
        .foot.pager .layout { width: 40px; padding: 0; }
        .foot.pager input { min-width: 60px; }
        .stage-fit { height: auto; min-height: 0; background: none; }
        .stage-fit img { height: auto; max-height: 72vh; }
        .video-stage { height: auto; min-height: 0; aspect-ratio: var(--shape, 16 / 9); max-height: 66vh; }
        .side { padding: 14px 14px 0; }
        .foot:not(.stills) { width: calc(100% - 20px); max-width: none; }
        .foot { bottom: calc(env(safe-area-inset-bottom) + 10px); }
        .foot.dock { justify-content: center; }
      }
      /* Held sideways there is room for the film and nothing else: the browser's own
         controls stand in for the dock, which would cover a third of the picture.
         The strip goes too; the queue is still there to swipe through. */
      @media (orientation: landscape) and (max-height: 500px) {
        .upnext { display: none; }
        .foot.plays { display: none; }
        .video-stage { height: calc(100dvh - 60px); max-height: none; }
      }

      /* Game gallery */
      .shots {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
        gap: 10px;
        margin-top: 18px;
        max-width: 640px;
      }
      .shot {
        border: 0;
        padding: 0;
        background: none;
        cursor: zoom-in;
      }
      .shots img {
        width: 100%;
        aspect-ratio: 16 / 9;
        object-fit: cover;
        border-radius: 10px;
        background: var(--oppai-surface-2);
      }
      .cover-shot {
        position: absolute; left: 6px; bottom: 6px; width: 34px; height: 34px; padding: 0; border: 0; border-radius: 10px;
        display: grid; place-items: center; cursor: pointer;
        background: rgba(44, 20, 14, 0.78); color: #fff; opacity: 0; transition: opacity 0.15s ease;
      }
      .cover-shot .material-symbols-rounded { font-size: 19px; }
      .shot:hover > .cover-shot, .cover-shot:focus-visible { opacity: 1; }
      .cover-shot:focus-visible { outline: 3px solid var(--oppai-primary); }
      @media (hover: none) { .cover-shot { opacity: 1; } }
      .cover-pick { justify-content: center; }
      .shot-lightbox {
        position: fixed;
        inset: 0;
        z-index: 100;
        display: grid;
        place-items: center;
        padding: 24px;
        border: 0;
        background: rgba(0, 0, 0, 0.92);
        cursor: zoom-out;
      }
      .shot-lightbox img {
        display: block;
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
      }
      .gallery-upload { margin-top:12px; display:inline-flex; align-items:center; gap:6px; cursor:pointer; }
      .user-shot { position:relative; }
      .user-shot video { width:100%; height:100%; object-fit:cover; background:#000; }
      .remove-shot { position:absolute; right:4px; top:4px; border:0; border-radius:50%; color:#fff;
        background:rgba(0,0,0,.7); width:26px; height:26px; cursor:pointer; }

      .section-label { margin: 26px 0 8px; font-size: 18px; font-weight: 650; letter-spacing: -0.01em; }

      /* Save files */
      .saves { margin-top:10px; max-width:640px; display:flex; flex-direction:column; gap:6px; }
      .save-row {
        display:flex; align-items:center; gap:10px;
        padding:8px 10px; border-radius:10px; background:var(--oppai-surface-2);
      }
      .save-name { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
      .save-meta { color:var(--oppai-text-dim); font-size:12px; white-space:nowrap; }
      .save-act {
        border:0; background:none; cursor:pointer; color:var(--oppai-text-dim);
        display:inline-flex; align-items:center; padding:4px; border-radius:8px;
      }
      .save-act:hover { color:var(--oppai-text); background:rgba(255,255,255,.08); }
      .save-empty { color:var(--oppai-text-dim); font-size:13px; margin-top:8px; }
      .save-error { color:var(--oppai-danger, #ff6b6b); font-size:13px; margin-top:8px; }

      /* Where the game came from, and the PC it lives on. */
      .remote {
        margin: 4px 0 18px; padding: 12px 14px; border-radius: 14px; max-width: 640px;
        background: var(--oppai-surface-1); border: 1px solid var(--oppai-border, rgba(255,255,255,.08));
        font-size: 13px; color: var(--oppai-text-dim);
      }
      .remote.update { border-color: var(--oppai-accent); }
      .remote-head { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
      .remote-head b { color: var(--oppai-text); font-weight: 500; }
      .remote-acts { margin-left: auto; display: flex; gap: 4px; }
      .remote .log { white-space: pre-wrap; margin-top: 8px; max-height: 160px; overflow: auto; font-size: 12px; }
      .remote .srcs { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
      .remote .src {
        display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 10px;
        background: var(--oppai-surface-2); color: var(--oppai-text); text-decoration: none; font-size: 12px;
        border: 1px solid var(--oppai-border-strong);
      }
      .remote .src:hover { background: var(--oppai-nav-hover); }
      /* "on PC" beside a link: the same chip, as a button. */
      .remote button.src { font: inherit; font-size: 12px; cursor: pointer; }
      .remote button.src[disabled] { opacity: 0.6; cursor: default; }
      .pc-stat { display: inline-flex; align-items: center; gap: 4px; margin-right: 12px; }

      /* HTML5 game player */
      .play-stage {
        position:relative; margin-top:14px; width:100%; max-width:960px;
        aspect-ratio:16 / 9; border-radius:12px; overflow:hidden;
        background:#000; border:1px solid var(--oppai-surface-2);
      }
      .play-stage iframe { width:100%; height:100%; border:0; display:block; background:#000; }
      .play-close {
        position:absolute; right:8px; top:8px; z-index:2;
        border:0; border-radius:50%; width:32px; height:32px; cursor:pointer;
        color:#fff; background:rgba(0,0,0,.75);
      }
      .play-note { color:var(--oppai-text-dim); font-size:12px; margin-top:6px; max-width:640px; }
    `,
  ];

  connectedCallback() {
    super.connectedCallback();
    profileUpdates(this, "viewer");
    this.loadItem();
    // Put back on the page after being taken off it: its video was let go of then.
    const kept = this.hasUpdated ? this.videoEl() : null;
    if (kept && !kept.hasAttribute("src")) kept.src = api.streamURL(this.media.id);
    this.stuckTimer = window.setInterval(this.watchForStall, 2000);
    window.addEventListener("pointerdown", this.onPointer, true);
    window.addEventListener("keydown", this.onKey);
    // The page behind scrolls, not this element, and a scroll does not bubble or leave the
    // shadow root it happens in, so it is caught on the way down there.
    this.scrollRoot = this.getRootNode();
    this.scrollRoot.addEventListener("scroll", this.onReaderScroll, true);
    this.bareQuery.addEventListener("change", this.onBare);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.clearTimeout(this.watchLineTimer);
    window.clearTimeout(this.retryTimer);
    window.clearInterval(this.stuckTimer);
    window.removeEventListener("pointerdown", this.onPointer, true);
    this.releaseVideo(null);
    window.removeEventListener("keydown", this.onKey);
    this.scrollRoot?.removeEventListener("scroll", this.onReaderScroll, true);
    this.flushPage();
    this.bareQuery.removeEventListener("change", this.onBare);
    this.clearMediaSession();
    this.stopSlideshow();
  }

  /**
   * Where the open video is, for whoever is watching alongside — the Libby drawer
   * reads this so she reacts to *this* moment rather than to the title. Null when
   * nothing playable is on stage.
   */
  playback(): { position: number; duration: number; paused: boolean } | null {
    const v = this.videoEl();
    if (!v) return null;
    return { position: v.currentTime, duration: Number.isFinite(v.duration) ? v.duration : 0, paused: v.paused };
  }

  // Re-fetch when the shell swaps in a different item without remounting.
  updated(changed: Map<string, unknown>) {
    const kind = (this.full ?? this.media).kind;
    this.classList.toggle("plays", kind === "video");
    this.classList.toggle("thin", kind !== "game");
    this.renderRoot.querySelector("oppai-player-dock")?.attach(this.bare ? null : this.videoEl());
    this.releaseVideo(this.videoEl());
    if (changed.has("media")) {
      const prev = changed.get("media") as Media | undefined;
      if (prev && prev.id !== this.media.id) {
        window.clearTimeout(this.retryTimer);
        this.trouble = noTrouble;
        this.wantsPlay = true;
        this.troubleSays = "";
        this.heardAt = Date.now();
        this.editing = false;
        this.activeTag = null;
        this.loadItem();
      }
    }
    if (changed.has("media") || changed.has("queue") || changed.has("queueOpen")) this.centerCurrentInQueue();
    // Opened, or switched to, part of the way through: go to where the page is.
    if (this.scrollToPage && this.renderRoot.querySelector(".pages-run")) {
      this.scrollToPage = false;
      this.showPage(this.page, "auto");
    }
    // (Re)bind OS/hardware media controls to whatever video is now on stage.
    this.setupMediaSession();
    // A new still on stage restarts the dwell; a video waits for its own end.
    if (changed.has("media") && this.slideshowOn) this.armSlide();
  }

  /** Keep the playing video in view with its neighbours on both sides.
   *
   * The queue is intentionally left in navigation order; moving scrollLeft rather
   * than reordering it means “previous” stays on the left and “next” on the right.
   */
  private centerCurrentInQueue() {
    const strip = this.renderRoot.querySelector<HTMLElement>(".strip");
    const current = strip?.querySelector<HTMLElement>(".strip-item.on");
    if (!strip || !current) return;
    strip.scrollLeft = Math.max(0, current.offsetLeft - (strip.clientWidth - current.offsetWidth) / 2);
  }

  // Fetch the full record (tags, notes) and, for a comic, probe its archive.
  private loadItem() {
    const m = this.media;
    this.full = m;
    api
      .getMedia(m.id)
      .then((x) => (this.full = x))
      .catch(() => (this.full = m));
    this.comic = null;
    if (m.kind === "comic") this.loadComic(m.id);
    this.similar = [];
    api.similarMedia(m.id, 12)
      .then((res) => { if (this.media.id === m.id) this.similar = res.items ?? []; })
      .catch(() => {});
    this.bookmarks = [];
    if (m.kind === "video" || m.kind === "gif") {
      api.bookmarks(m.id).then((res) => { if (this.media.id === m.id) this.bookmarks = res.bookmarks; }).catch(() => {});
    }
    this.userGallery = [];
    this.lostShots = new Set();
    this.saves = [];
    this.saveError = "";
    this.play = null;
    this.playing = false;
    this.sources = null;
    this.launching = "";
    if (m.kind === "game") {
      void this.loadGameGallery(m.id);
      void this.loadSaves(m.id);
      void this.probePlayable(m.id);
      api.launchyStatus().then((st) => (this.launchy = st)).catch(() => (this.launchy = null));
    }
  }

  /** Reads the game's page now and refreshes what the site said. */
  private async checkRemote(id: number) {
    this.checking = true;
    try {
      const result = await api.checkGameRemote(id);
      if (result.error) mascotSay(result.error, "error");
      else mascotSay(result.changed ? `A newer version is out: ${result.remote.latestVersion}.` : "You have the latest version.");
      if (this.full && this.full.id === id) this.full = { ...this.full, remote: result.remote };
      this.dispatchEvent(new CustomEvent("changed", { bubbles: true, composed: true }));
    } catch (err) {
      mascotSay((err as Error).message, "error");
    } finally {
      this.checking = false;
    }
  }

  private async acknowledgeRemote(id: number) {
    try {
      const remote = await api.acknowledgeGameRemote(id);
      if (this.full && this.full.id === id) this.full = { ...this.full, remote };
      this.dispatchEvent(new CustomEvent("changed", { bubbles: true, composed: true }));
    } catch (err) {
      mascotSay((err as Error).message, "error");
    }
  }

  private async loadSources(id: number) {
    this.sourcesLoading = true;
    try {
      this.sources = await api.gameSources(id);
    } catch (err) {
      mascotSay((err as Error).message, "error");
    } finally {
      this.sourcesLoading = false;
    }
  }

  /** Asks Launchy to start the game, then watches the request until it reports. */
  private async launchOnPC(id: number) {
    try {
      const cmd = await api.launchyLaunch(id);
      this.launching = cmd.id;
      const started = Date.now();
      while (this.launching === cmd.id && Date.now() - started < 30_000) {
        await new Promise((r) => setTimeout(r, 1500));
        const st = await api.launchyLaunchStatus(cmd.id);
        if (st.status === "done") { mascotSay("Launchy started it."); break; }
        if (st.status === "failed") { mascotSay(st.error || "Launchy could not start it.", "error"); break; }
      }
    } catch (err) {
      mascotSay((err as Error).message, "error");
    } finally {
      this.launching = "";
      api.launchyStatus().then((st) => (this.launchy = st)).catch(() => {});
    }
  }

  /** Any other request of Launchy about this game: queues it, waits for the PC's
   *  answer, and says it. `key` names the button, so only that one shows it is busy. */
  private async pcRequest(key: string, req: LaunchyRequest, done: string) {
    this.pcBusy = key;
    try {
      const cmd = await api.launchyRequest(req);
      const out = await awaitOutcome(api.launchyRequestStatus, cmd.id);
      if (out.status === "done") mascotSay(out.message || done);
      else mascotSay(out.error || "Launchy could not do that.", "error");
      if (req.action === "backup-saves" && out.status === "done") void this.loadSaves(req.gameId ?? 0);
    } catch (err) {
      mascotSay((err as Error).message, "error");
    } finally {
      if (this.pcBusy === key) this.pcBusy = "";
      api.launchyStatus().then((st) => (this.launchy = st)).catch(() => {});
    }
  }

  private async loadSaves(id: number) {
    try {
      const result = await api.gameSaves(id);
      if (this.media.id === id) this.saves = result.items;
    } catch {
      if (this.media.id === id) this.saves = [];
    }
  }

  /** A 404 here is the normal answer for a game that is only a download, so it is
   *  a "no", not an error worth showing. */
  private async probePlayable(id: number) {
    try {
      const info = await api.gamePlayInfo(id);
      if (this.media.id === id) this.play = info.playable ? info : null;
    } catch {
      if (this.media.id === id) this.play = null;
    }
  }

  private async uploadSave(e: Event, gameID: number) {
    const input = e.target as HTMLInputElement;
    const files = [...(input.files ?? [])];
    input.value = "";
    if (!files.length || this.saveUploading) return;
    this.saveUploading = true;
    this.saveError = "";
    try {
      for (const file of files) {
        const created = await api.uploadGameSave(gameID, file);
        // Newest first, matching the order the server lists them in.
        this.saves = [created, ...this.saves];
      }
    } catch (err) {
      this.saveError = err instanceof Error ? err.message : "Couldn't upload that save.";
    } finally {
      this.saveUploading = false;
    }
  }

  private async deleteSave(gameID: number, saveID: number) {
    try {
      await api.deleteGameSave(gameID, saveID);
      this.saves = this.saves.filter((s) => s.id !== saveID);
    } catch (err) {
      this.saveError = err instanceof Error ? err.message : "Couldn't delete that save.";
    }
  }

  private async loadGameGallery(id: number) {
    try {
      const result = await api.gameGallery(id);
      if (this.media.id === id) this.userGallery = result.items;
    } catch { this.userGallery = []; }
  }

  private async uploadGameGallery(e: Event, gameID: number) {
    const input = e.target as HTMLInputElement;
    const files = [...(input.files ?? [])]; input.value = "";
    if (!files.length || this.galleryUploading) return;
    this.galleryUploading = true;
    try {
      for (const file of files) this.userGallery = [...this.userGallery, await api.uploadGameGallery(gameID, file)];
    } finally { this.galleryUploading = false; }
  }

  private async removeGameGallery(gameID: number, mediaID: number) {
    await api.removeGameGallery(gameID, mediaID);
    this.userGallery = this.userGallery.filter((item) => item.id !== mediaID);
  }

  // --- Comic reader -------------------------------------------------------
  private async loadComic(id: number) {
    try {
      const info = await api.comicInfo(id);
      // A slow probe can land after the user has already paged to another item.
      if (this.media.id !== id) return;
      this.comic = info;
      if (info.readable && info.pages > 0) {
        // The device's own memory opens the reader immediately; the server's answer —
        // which is the same on the phone and the desktop — corrects it a moment later.
        this.page = Math.min(Math.max(loadComicPage(id), 1), info.pages);
        this.scrollToPage = this.page > 1;
        this.preloadPage(id, this.page + 1);
        try {
          const saved = await api.getProgress(id);
          const page = Math.round(saved.position);
          if (this.media.id === id && page >= 1 && page <= info.pages && page !== this.page) {
            this.page = page;
            this.scrollToPage = true;
            this.preloadPage(id, page + 1);
          }
        } catch {
          /* The local page stands. */
        }
      }
    } catch (e) {
      if (this.media.id !== id) return;
      this.comic = { readable: false, pages: 0, reason: (e as Error).message };
    }
  }

  // Warm the next page so a page turn is instant. The browser cache does the
  // rest — pages are immutable, so flipping back is free too.
  private preloadPage(id: number, n: number) {
    if (!this.comic?.readable || n < 1 || n > this.comic.pages) return;
    new Image().src = api.pageURL(id, n);
  }

  private goPage(n: number) {
    if (!this.comic?.readable) return;
    const m = this.full ?? this.media;
    const next = Math.min(Math.max(n, 1), this.comic.pages);
    if (next === this.page) return;
    // One page on is worth watching go by. Twenty, from the slider, is not.
    const near = Math.abs(next - this.page) === 1;
    this.turnedTo(next);
    if (this.layout === "scroll") {
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      this.showPage(next, near && !still ? "smooth" : "auto");
      return;
    }
    this.preloadPage(m.id, next + 1);
    // In width-fit the page is taller than the viewport; start the new one at
    // its top rather than wherever the last one was scrolled to.
    if (this.fit === "width") {
      this.renderRoot.querySelector(".reader-stage")?.scrollIntoView({ block: "start" });
    }
  }

  /** Notes the page reached, here at once and on the server once the turning stops, so
   *  the page you reached is the page any device opens on. */
  private turnedTo(page: number) {
    const id = this.media.id;
    this.page = page;
    saveComicPage(id, page);
    if (this.pageSave && this.pageSave.id !== id) this.flushPage();
    window.clearTimeout(this.pageSave?.timer);
    this.pageSave = { id, page, timer: window.setTimeout(() => this.flushPage(), 700) };
  }

  private pageSave: { id: number; page: number; timer: number } | null = null;
  private flushPage() {
    const save = this.pageSave;
    if (!save) return;
    this.pageSave = null;
    window.clearTimeout(save.timer);
    void api.setProgress(save.id, save.page).catch(() => {});
  }

  private scrollRoot?: Node;
  /** Set when the page is known before the pages are drawn. See updated(). */
  private scrollToPage = false;
  /** Until when the page is being gone to, rather than scrolled past. */
  private goingUntil = 0;
  private readerFrame = 0;

  private showPage(page: number, behavior: ScrollBehavior) {
    this.goingUntil = performance.now() + (behavior === "smooth" ? 700 : 120);
    this.renderRoot.querySelector(`.pages-run img[data-page="${page}"]`)?.scrollIntoView({ block: "start", behavior });
  }

  /** Reads which page is on screen while the comic is scrolled: the last one to have
   *  come past the middle of the window. */
  private onReaderScroll = () => {
    if (this.readerFrame || this.layout !== "scroll" || performance.now() < this.goingUntil) return;
    this.readerFrame = requestAnimationFrame(() => {
      this.readerFrame = 0;
      const pages = this.renderRoot.querySelectorAll<HTMLElement>(".pages-run img");
      if (!pages.length) return;
      const line = window.innerHeight * 0.5;
      let low = 0;
      let high = pages.length - 1;
      while (low < high) {
        const middle = (low + high + 1) >> 1;
        if (pages[middle].getBoundingClientRect().top <= line) low = middle;
        else high = middle - 1;
      }
      if (low + 1 !== this.page) this.turnedTo(low + 1);
    });
  };

  private setFit(fit: ComicFit) {
    this.fit = fit;
    saveComicFit(fit);
    this.scrollToPage = this.layout === "scroll";
  }

  private setLayout(layout: ComicLayout) {
    this.layout = layout;
    saveComicLayout(layout);
    this.scrollToPage = layout === "scroll";
    if (layout === "single") this.closest("main")?.scrollTo({ top: 0 });
  }

  private setQueueOpen(open: boolean) {
    this.queueOpen = open;
    try { localStorage.setItem(QUEUE_KEY, open ? "1" : "0"); } catch { /* it opens shut next time */ }
  }

  // --- Resume -------------------------------------------------------------
  // Where you were, kept on the server so it is the same wherever you come back.
  // Videos had no memory at all before this: every reopen started from zero, however
  // long the film.

  /** How often a playing video reports in. Ten seconds is often enough that a crash
   *  or a closed lid loses almost nothing, and rare enough that a two-hour film costs
   *  a few hundred tiny writes rather than one per frame. */
  private static readonly PROGRESS_INTERVAL = 10;
  /** Below this, there is nothing to resume: a few seconds in is the beginning. */
  private static readonly PROGRESS_FLOOR = 15;
  /** Past this share of the duration it is finished, and resuming would drop you at
   *  the credits. Matches the server's own finish line in db.ResumeIDs. */
  private static readonly PROGRESS_DONE = 0.97;
  private lastReported = 0;

  // --- When a video goes wrong ------------------------------------------------
  // See video-care.ts for what this is about.

  private held: HTMLVideoElement | null = null;
  private heldId = 0;
  private trouble = noTrouble;
  private retryTimer = 0;
  private stuckTimer = 0;
  /** When the video last had a byte, or a frame, to show for itself. */
  private heardAt = Date.now();
  /** Said over the picture once trying again has not helped. */
  @state() private troubleSays = "";

  /** Lets go of a video that is no longer the one on stage. */
  private releaseVideo(now: HTMLVideoElement | null) {
    const was = this.held;
    if (was && was !== now) {
      // Its place is written down first. Letting go takes it back to the start, and the
      // pause that follows would report that.
      if (was.currentTime > 0 && !was.ended) this.saveProgress(was.currentTime, was.duration, this.heldId);
      letGo(was);
    }
    this.held = now;
    this.heldId = this.media.id;
  }

  private onVideoHeard = () => (this.heardAt = Date.now());

  private onVideoPlaying = () => { this.heardAt = Date.now(); this.troubleSays = ""; };

  /** Whether it is meant to be moving, which a video that has failed cannot say. */
  private wantsPlay = true;
  private onVideoPlay = () => { this.wantsPlay = true; this.heardAt = Date.now(); };

  private onVideoError = (e: Event) => {
    const video = e.target as HTMLVideoElement;
    if (video === this.held && video.error) void this.videoTroubled(video);
  };

  /** A stream can also die without a word, and then there is no event to answer. */
  private watchForStall = () => {
    const video = this.held;
    if (!video || this.troubleSays || document.hidden) return;
    // Asked of what is wanted: a video still loading calls itself paused.
    const { ended, readyState } = video;
    if (!videoStuck({ paused: !this.wantsPlay, ended, readyState }, Date.now() - this.heardAt)) return;
    this.heardAt = Date.now();
    void this.videoTroubled(video);
  };

  private async videoTroubled(video: HTMLVideoElement) {
    const id = this.media.id;
    const mine = (this.trouble = troubleAt(this.trouble, video.currentTime || this.trouble.at));
    if (this.trouble.tries < VIDEO_TRIES) {
      window.clearTimeout(this.retryTimer);
      this.retryTimer = window.setTimeout(() => this.reopenVideo(), retryDelay(this.trouble.tries));
      return;
    }
    const status = await fetch(api.streamURL(id), { headers: { Range: "bytes=0-0" }, signal: AbortSignal.timeout(6000) })
      .then((r) => r.status, () => 0);
    // Tried again, or gone on to something else, while that was being asked.
    if (this.trouble === mine && this.held === video) this.troubleSays = troubleWords(status);
  }

  /** Asks for the video afresh and goes on from where it was. */
  private reopenVideo() {
    const video = this.held;
    if (!video) return;
    this.troubleSays = "";
    this.heardAt = Date.now();
    this.startAt = video.currentTime || this.trouble.at;
    // autoplay takes it from there: load() makes it a new video as far as that goes. One
    // that was paused is paused again as soon as it is ready.
    video.load();
  }

  private tryVideoAgain = () => {
    this.trouble = { tries: 0, at: this.trouble.at };
    this.wantsPlay = true;
    this.reopenVideo();
  };

  /** Plays or pauses, or tries again when there is nothing there to play. */
  private toggleVideo(v: HTMLVideoElement) {
    if (v.error || this.troubleSays) this.tryVideoAgain();
    else if (v.paused) void v.play().catch(() => {});
    else v.pause();
  }

  /** Seeks a freshly loaded video to where it was left. */
  private onVideoReady = async (e: Event) => {
    const video = e.target as HTMLVideoElement;
    const id = this.media.id;
    this.lastReported = 0;
    if (!this.wantsPlay) video.pause();
    // A moment asked for outright wins over where it was left: this is "open the
    // bit at 4:10", not "carry on".
    if (this.startAt > 0) {
      video.currentTime = this.startAt;
      this.startAt = 0;
      return;
    }
    try {
      const saved = await api.getProgress(id);
      // The item may have been paged past while the request was out.
      if (this.media.id !== id || saved.position < OppaiViewer.PROGRESS_FLOOR) return;
      const duration = video.duration || saved.duration;
      if (duration > 0 && saved.position > duration * OppaiViewer.PROGRESS_DONE) return;
      video.currentTime = saved.position;
      mascotSay(`Picking up where you left off.`);
    } catch {
      /* No saved position, or no answer: start at the beginning. */
    }
  };

  /** Reports the position as it plays, at most once per interval. */
  private onVideoTime = (e: Event) => {
    const video = e.target as HTMLVideoElement;
    const at = video.currentTime;
    this.heardAt = Date.now();
    if (watchDue({ on: this.watchWith, playing: !video.paused, inFlight: this.watchInFlight, now: Date.now(), last: this.watchLast })) {
      void this.showHerTheScreen(video);
    }
    if (Math.abs(at - this.lastReported) < OppaiViewer.PROGRESS_INTERVAL) return;
    this.lastReported = at;
    this.saveProgress(at, video.duration);
  };

  /** A pause is the most likely moment someone walks away, so it is worth a write
   *  even if the interval has not elapsed. */
  private flushProgress = (e: Event) => {
    const video = e.target as HTMLVideoElement;
    if (video !== this.held) return;
    if (!video.error) this.wantsPlay = false;
    this.lastReported = video.currentTime;
    this.saveProgress(video.currentTime, video.duration);
  };

  /** Finishing clears the position: nothing to carry on with, and leaving it set
   *  would put a watched film back on the resume shelf. */
  private onVideoEnded = () => {
    this.lastReported = 0;
    void api.clearProgress(this.media.id).catch(() => {});
    if (this.slideshowOn) this.advanceSlide();
  };

  // --- Slideshow ------------------------------------------------------------
  //
  // Hands-free browsing: a still stays for the dwell and a video plays through,
  // then the next item comes on — the queue in order, or a draw from it. The state
  // lives here rather than in the shell because the viewer is what knows when a
  // video has ended, and it survives the shell swapping the item on stage.

  private toggleSlideshow() {
    if (this.slideshowOn) this.stopSlideshow();
    else {
      this.slideshowOn = true;
      this.armSlide();
      mascotSay(this.slideshow.shuffle ? "Shuffling through." : "Playing through, in order.");
    }
  }

  private stopSlideshow() {
    window.clearTimeout(this.slideTimer);
    this.slideTimer = 0;
    this.slideshowOn = false;
  }

  private setSlideshow(patch: Partial<SlideshowPrefs>) {
    this.slideshow = saveSlideshow({ ...this.slideshow, ...patch });
    if (this.slideshowOn) this.armSlide();
  }

  /** Starts the dwell for a still; a video advances from its own ended event. */
  private armSlide() {
    window.clearTimeout(this.slideTimer);
    this.slideTimer = 0;
    const m = this.full ?? this.media;
    if (m.kind === "video") return;
    this.slideTimer = window.setTimeout(() => this.advanceSlide(), this.slideshow.dwellSec * 1000);
  }

  private advanceSlide() {
    if (!this.slideshowOn) return;
    const next = nextSlide(this.queue.map((item) => item.id), this.media.id, this.slideshow.shuffle);
    if (next == null) {
      this.stopSlideshow();
      mascotSay("That's the end of the run.");
      return;
    }
    this.jumpTo(next);
  }

  /** The slideshow's controls, as pieces of the dock. */
  private renderSlideshow(slot = "") {
    const m = this.full ?? this.media;
    if (m.kind === "comic" || m.kind === "game" || this.queue.length < 2) return nothing;
    const at = slot || nothing;
    return html`
      <button slot=${at} class="dock-chip" aria-pressed=${this.slideshowOn ? "true" : "false"}
        title=${this.slideshowOn ? "Stop the slideshow" : "Play through from here: stills for a few seconds each, videos to their end"}
        @click=${() => this.toggleSlideshow()}>${this.slideshowOn ? "Stop slideshow" : "Slideshow"}</button>
      ${this.slideshowOn || m.kind !== "video"
        ? html`<button slot=${at} class="dock-chip square" aria-pressed=${this.slideshow.shuffle ? "true" : "false"} aria-label="Shuffle the slideshow"
              title=${this.slideshow.shuffle ? "Shuffling: click for in order" : "In order: click to shuffle"}
              @click=${() => this.setSlideshow({ shuffle: !this.slideshow.shuffle })}>
              <span aria-hidden="true" class="material-symbols-rounded">casino</span>${slot ? "Shuffle" : nothing}
            </button>
            <label slot=${at} class="dwell">Stills for
              <select .value=${String(this.slideshow.dwellSec)} @change=${(e: Event) => this.setSlideshow({ dwellSec: Number((e.target as HTMLSelectElement).value) })}>
                ${[3, 5, 8, 12, 20, 30].map((s) => html`<option value=${s} ?selected=${s === this.slideshow.dwellSec}>${s}s</option>`)}
              </select>
            </label>`
        : nothing}
    `;
  }

  /** What the timeline is marked with: your moments, and the open tag's sightings. */
  private get timelineMarks(): TimelineMark[] {
    const m = this.full ?? this.media;
    const tag = (m.tags ?? []).find((t) => t.id === this.activeTag);
    return [
      ...(tag?.moments ?? []).map((at) => ({ at, label: tag!.name, soft: true })),
      ...this.bookmarks.map((b) => ({ at: b.position, label: b.label ?? "" })),
    ];
  }

  /** The viewer's dock: what this kind of thing is worked with, and the way round. */
  private renderDock(m: Media) {
    const nav = html`<oppai-dock-nav compact active=${this.place}></oppai-dock-nav>`;
    if (m.kind === "video") {
      const at = this.queue.findIndex((x) => x.id === m.id);
      return html`<oppai-player-dock class="foot plays" .marks=${this.timelineMarks} .expected=${m.duration ?? 0}
        .hasPrevious=${at > 0} .hasNext=${at >= 0 && at < this.queue.length - 1}
        .queued=${this.upNext(m).length > 1} .queueOpen=${this.queueOpen}
        @step=${(e: CustomEvent<number>) => this.emitNavigate(e.detail)} @queue=${() => this.setQueueOpen(!this.queueOpen)} @again=${this.tryVideoAgain}>
        ${this.queueOpen ? html`<div slot="queue">${this.renderStrip(m)}</div>` : nothing}
        <button slot="extra" class="dock-chip" aria-pressed=${this.watchWith ? "true" : "false"}
          title="She sees what is on screen and says something when it gets to her" @click=${() => this.toggleWatchWith()}>Watch with Libby</button>
        <button slot="extra" class="dock-chip" title="Mark this moment (b)" ?disabled=${this.marking} @click=${() => void this.markMoment()}>Mark this moment</button>
        ${this.renderSlideshow("extra")}
      </oppai-player-dock>`;
    }
    if (m.kind === "comic" && this.comic?.readable) {
      const pages = this.comic.pages;
      const all = this.layout === "scroll";
      return html`<div class="dock foot pager">
        <button class="dock-chip square" title="Previous page" aria-label="Previous page" ?disabled=${this.page <= 1} @click=${() => this.goPage(this.page - 1)}>
          <span aria-hidden="true" class="material-symbols-rounded">chevron_left</span></button>
        <input type="range" min="1" max=${pages} .value=${String(this.page)} aria-label="Page"
          @input=${(e: Event) => this.goPage(Number((e.target as HTMLInputElement).value))} />
        <span class="pages">${this.page} of ${pages}</span>
        <button class="dock-chip square" title="Next page" aria-label="Next page" ?disabled=${this.page >= pages} @click=${() => this.goPage(this.page + 1)}>
          <span aria-hidden="true" class="material-symbols-rounded">chevron_right</span></button>
        <button class="dock-chip words-only" @click=${() => this.setFit(this.fit === "width" ? "page" : "width")}>${this.fit === "width" ? "Fit the page" : "Fit the width"}</button>
        <button class="dock-chip layout" aria-label=${all ? "One page at a time" : "All pages"} title=${all ? "Show one page at a time, and turn them" : "Show every page, one after another"}
          @click=${() => this.setLayout(all ? "single" : "scroll")}><span class="words-only">${all ? "One at a time" : "All pages"}</span>
          <span aria-hidden="true" class="material-symbols-rounded icon-only">${all ? "auto_stories" : "view_day"}</span></button>
        <button class="dock-chip square about" title="About this comic" aria-label="About this comic"
          @click=${() => this.renderRoot.querySelector(".side")?.scrollIntoView({ block: "start" })}>
          <span aria-hidden="true" class="material-symbols-rounded">info</span></button>
      </div>`;
    }
    // The header goes back and home, so where there is something to look at the bar is only
    // what looks at it, and with one picture and nothing either side there is none.
    if (m.kind === "game") return html`<div class="dock foot short">${nav}</div>`;
    const at = this.queue.findIndex((x) => x.id === m.id);
    if (this.queue.length < 2) return nothing;
    const step = (dir: number, icon: string, label: string, off: boolean) => html`<button class="dock-chip square"
      title=${label} aria-label=${label.replace(/ \(.*\)$/, "")} ?disabled=${off} @click=${() => this.emitNavigate(dir)}>
      <span aria-hidden="true" class="material-symbols-rounded">${icon}</span></button>`;
    return html`<div class="dock foot pager stills">
      ${step(-1, "chevron_left", "Previous (←)", at <= 0)}
      ${this.renderSlideshow()}
      ${step(1, "chevron_right", "Next (→)", at < 0 || at >= this.queue.length - 1)}
    </div>`;
  }

  // --- Bookmarks ------------------------------------------------------------

  /** Marks the moment the video is at, with a name if one is given. */
  private async markMoment() {
    const v = this.videoEl();
    const m = this.full ?? this.media;
    const at = v ? v.currentTime : 0;
    const label = window.prompt(`Bookmark ${formatMoment(at)} of “${m.title}” as…`, "")?.trim();
    if (label === undefined) return;
    this.marking = true;
    try {
      const made = await api.addBookmark(m.id, at, label);
      if (this.media.id === m.id) this.bookmarks = [...this.bookmarks, made].sort((a, b) => a.position - b.position);
      mascotSay(`Marked ${formatMoment(at)}.`);
    } catch (e) {
      mascotSay((e as Error).message, "error");
    } finally {
      this.marking = false;
    }
  }

  private async dropBookmark(mark: Bookmark) {
    try {
      await api.deleteBookmark(mark.id);
      this.bookmarks = this.bookmarks.filter((b) => b.id !== mark.id);
    } catch (e) {
      mascotSay((e as Error).message, "error");
    }
  }

  private renderBookmarks(m: Media) {
    if (m.kind !== "video" || this.bookmarks.length === 0) return nothing;
    return html`
      <section><h3>Moments you marked</h3>
      <div class="moments">
        ${this.bookmarks.map((mark) => html`
          <div class="moment">
            <button class="moment-open" title="Jump to ${formatMoment(mark.position)}" @click=${() => this.seekTo(mark.position)}>
              <img src=${api.bookmarkThumbURL(mark.id)} alt="" loading="lazy" @error=${(e: Event) => ((e.target as HTMLImageElement).style.visibility = "hidden")} />
              <span class="moment-label">${mark.label || "Moment"}</span>
              <span class="moment-time">${formatMoment(mark.position)}</span>
            </button>
            <button class="moment-drop" title="Remove this bookmark" aria-label=${`Remove the mark at ${formatMoment(mark.position)}`} @click=${() => void this.dropBookmark(mark)}>
              <span class="material-symbols-rounded" style="font-size:18px;">close</span>
            </button>
          </div>`)}
      </div></section>
    `;
  }

  private saveProgress(position: number, duration: number, id = this.media.id) {
    // The start is not a position, and neither is the end.
    if (position < OppaiViewer.PROGRESS_FLOOR || (duration > 0 && position > duration * OppaiViewer.PROGRESS_DONE)) {
      void api.clearProgress(id).catch(() => {});
      return;
    }
    void api.setProgress(id, position).catch(() => {});
  }

  /** A phone held sideways: the film alone, with the browser's own controls. The media
   *  query is the stylesheet's, which hides the dock on the same terms. */
  private bareQuery = window.matchMedia("(orientation: landscape) and (max-height: 500px)");
  @state() private bare = this.bareQuery.matches;
  private onBare = (e: MediaQueryListEvent) => (this.bare = e.matches);

  private videoEl(): HTMLVideoElement | null {
    return this.renderRoot?.querySelector("video") ?? null;
  }

  // Keyboard shortcuts for the stage. On a video, arrow keys are intentionally
  // left to the library shell (they page between items — see library.ts) and
  // seeking uses j/l plus the on-screen scrubber. In a comic they turn pages
  // instead, and the shell stands down for comics.
  /** Whether what has the focus was clicked rather than tabbed to. :focus-visible would
   *  say, but a browser changes its answer on the very key press being asked about. */
  private byPointer = false;
  private onPointer = () => (this.byPointer = true);

  private onKey = (e: KeyboardEvent) => {
    if (e.key === "Tab") this.byPointer = false;
    const on = e.composedPath()[0];
    // The timeline is an input, and Space is nothing to it: having dragged it must not be
    // the end of pausing with the keyboard.
    const slider = on instanceof HTMLInputElement && on.type === "range";
    if (isTypingTarget(e) && !(slider && e.key === " ")) return;
    // Tabbed to, a button is what Space is meant for. One merely clicked a while ago is
    // not, and lets go, or some browsers press it as well and undo what was done here.
    if (e.key === " " && on instanceof HTMLButtonElement) {
      if (!this.byPointer) return;
      on.blur();
    }
    const m = this.full ?? this.media;
    if (m.kind === "comic") {
      this.onComicKey(e);
      return;
    }
    if (m.kind !== "video") return;
    const v = this.videoEl();
    if (!v) return;
    switch (e.key) {
      case " ":
      case "k":
        e.preventDefault();
        this.toggleVideo(v);
        break;
      case "j":
        v.currentTime = Math.max(0, v.currentTime - 10);
        break;
      case "l":
        v.currentTime = Math.min(v.duration || Infinity, v.currentTime + 10);
        break;
      case "m":
        v.muted = !v.muted;
        break;
      case "b":
        void this.markMoment();
        break;
      case "f":
        e.preventDefault();
        if (document.fullscreenElement) void document.exitFullscreen();
        else void v.requestFullscreen?.();
        break;
    }
  };

  private onComicKey(e: KeyboardEvent) {
    if (!this.comic?.readable) return;
    // Pages wider than they are tall on screen are read by scrolling through them, so the
    // keys that scroll a page do that, and the arrows across still turn one.
    const main = this.closest("main");
    if (this.layout === "scroll" && main) {
      const by = { ArrowDown: 120, ArrowUp: -120 }[e.key]
        ?? (this.fit === "width" ? { " ": 1, PageDown: 1, PageUp: -1 }[e.key]! * main.clientHeight * 0.85 : NaN);
      if (Number.isFinite(by)) {
        e.preventDefault();
        main.scrollBy({ top: by });
        return;
      }
    }
    switch (e.key) {
      case "ArrowRight":
      case "PageDown":
      case " ":
        e.preventDefault();
        this.goPage(this.page + 1);
        break;
      case "ArrowLeft":
      case "PageUp":
        e.preventDefault();
        this.goPage(this.page - 1);
        break;
      case "Home":
        e.preventDefault();
        this.goPage(1);
        break;
      case "End":
        e.preventDefault();
        this.goPage(this.comic.pages);
        break;
    }
  }

  private emitNavigate(dir: number) {
    this.dispatchEvent(
      new CustomEvent("navigate", { detail: { dir }, bubbles: true, composed: true }),
    );
  }

  // Wire the current video to the OS media-session (lock screen / hardware media
  // keys / notification transport). Prev/next-track page through the library.
  private setupMediaSession() {
    const m = this.full ?? this.media;
    if (m.kind !== "video" || !("mediaSession" in navigator)) return;
    const v = this.videoEl();
    if (!v) return;
    const ms = navigator.mediaSession;
    try {
      ms.metadata = new MediaMetadata({ title: m.title, artist: "OppaiLib" });
    } catch {
      /* MediaMetadata unavailable */
    }
    const set = (a: MediaSessionAction, h: MediaSessionActionHandler | null) => {
      try {
        ms.setActionHandler(a, h);
      } catch {
        /* unsupported action on this platform */
      }
    };
    set("play", () => void v.play());
    set("pause", () => v.pause());
    set("seekbackward", (d) => {
      v.currentTime = Math.max(0, v.currentTime - (d.seekOffset ?? 10));
    });
    set("seekforward", (d) => {
      v.currentTime = Math.min(v.duration || Infinity, v.currentTime + (d.seekOffset ?? 10));
    });
    set("seekto", (d) => {
      if (d.seekTime != null) v.currentTime = d.seekTime;
    });
    set("previoustrack", () => this.emitNavigate(-1));
    set("nexttrack", () => this.emitNavigate(1));
  }

  private clearMediaSession() {
    if (!("mediaSession" in navigator)) return;
    const ms = navigator.mediaSession;
    const actions: MediaSessionAction[] = [
      "play",
      "pause",
      "seekbackward",
      "seekforward",
      "seekto",
      "previoustrack",
      "nexttrack",
    ];
    for (const a of actions) {
      try {
        ms.setActionHandler(a, null);
      } catch {
        /* ignore */
      }
    }
    ms.metadata = null;
  }

  private toggleFav() {
    this.dispatchEvent(new CustomEvent("toggle-favorite", { bubbles: true, composed: true }));
  }

  /** Asks the vision model for a fresh description of what is on screen. */
  private async describe() {
    this.describing = true;
    try {
      const res = await api.describe(this.media.id);
      if (this.full) this.full = { ...this.full, description: res.description };
      this.dispatchEvent(new CustomEvent("changed", { bubbles: true, composed: true }));
      mascotSay("Described.", "success");
    } catch (e) {
      console.error("describe", e);
      mascotSay(`Describing failed: ${(e as Error).message}`, "error");
    } finally {
      this.describing = false;
    }
  }

  private async retag() {
    this.tagging = true;
    try {
      const res = await api.autotag(this.media.id);
      if (this.full) this.full = { ...this.full, tags: res.tags };
      // The previous run's moments are gone; a stale selection would point at a
      // tag id that no longer carries a timeline.
      this.activeTag = null;
      this.dispatchEvent(new CustomEvent("changed", { bubbles: true, composed: true }));
      mascotSay(res.tags.length ? `Tags refreshed — ${res.tags.length} found.` : "Tagging finished, but nothing cleared your confidence threshold.", "success");
    } catch (e) {
      console.error("autotag", e);
      mascotSay(`Auto-tagging failed: ${(e as Error).message}`, "error");
    } finally {
      this.tagging = false;
    }
  }

  // --- Tag timeline -------------------------------------------------------
  // The AI records which sampled frames each tag appeared in. For a video whose
  // duration we know, those offsets can be drawn on a rail beneath the player,
  // so clicking a tag answers "where does this actually happen?" and clicking a
  // marker jumps there.
  private hasTimeline(t: MediaTag): boolean {
    const m = this.full ?? this.media;
    return m.kind === "video" && !!m.duration && !!t.moments?.length;
  }

  private toggleTagTimeline(t: MediaTag) {
    if (!this.hasTimeline(t)) return;
    this.activeTag = this.activeTag === t.id ? null : t.id;
  }

  private seekTo(seconds: number) {
    const v = this.videoEl();
    if (!v) return;
    v.currentTime = seconds;
    void v.play();
  }

  private renderTimeline(m: Media) {
    if (m.kind !== "video" || !m.duration) return nothing;
    const tag = (m.tags ?? []).find((t) => t.id === this.activeTag);
    if (!tag?.moments?.length) return nothing;
    const duration = m.duration;
    return html`
      <div class="timeline">
        <div class="rail">
          ${tag.moments.map(
            (t) => html`<button
              class="marker"
              style="left:${Math.min(100, (t / duration) * 100)}%"
              title="Jump to ${formatTimecode(t)}"
              aria-label="Jump to ${formatTimecode(t)}"
              @click=${() => this.seekTo(t)}
            ></button>`,
          )}
        </div>
        <div class="rail-legend">
          <span class="material-symbols-rounded" style="font-size:16px;">auto_awesome</span>
          <span
            >“${tag.name}” detected at ${tag.moments.map((t) => formatTimecode(t)).join(", ")} — click a
            marker to jump.</span
          >
        </div>
      </div>
    `;
  }

  // --- Edit / delete ------------------------------------------------------
  private startEdit() {
    const m = this.full ?? this.media;
    this.editTitle = m.title;
    this.editNotes = m.notes ?? "";
    this.editDescription = m.description ?? "";
    this.editKind = m.kind;
    this.editTags = (m.tags ?? []).map((t) => t.name);
    this.newTag = "";
    this.editing = true;
  }
  private cancelEdit = () => {
    this.editing = false;
  };
  private removeEditTag(name: string) {
    this.editTags = this.editTags.filter((t) => t !== name);
  }
  private commitNewTag() {
    const t = this.newTag.trim();
    if (t && !this.editTags.includes(t)) this.editTags = [...this.editTags, t];
    this.newTag = "";
  }
  private onTagKeydown(e: KeyboardEvent) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      this.commitNewTag();
    }
  }
  private async saveEdit() {
    const m = this.full ?? this.media;
    this.commitNewTag();
    const orig = (m.tags ?? []).map((t) => t.name);
    const addTags = this.editTags.filter((t) => !orig.includes(t));
    const removeTags = orig.filter((t) => !this.editTags.includes(t));
    this.saving = true;
    try {
      const updated = await api.updateMedia(m.id, {
        title: this.editTitle,
        notes: this.editNotes,
        ...(this.editDescription !== (m.description ?? "") ? { description: this.editDescription } : {}),
        kind: this.editKind,
        addTags,
        removeTags,
      });
      this.full = updated;
      this.editing = false;
      this.dispatchEvent(new CustomEvent("changed", { bubbles: true, composed: true }));
    } catch (e) {
      console.error("save edit", e);
    } finally {
      this.saving = false;
    }
  }
  private async doDelete() {
    const m = this.full ?? this.media;
    if (!confirm(`Delete "${m.title}"? This cannot be undone.`)) return;
    try {
      await api.deleteMedia(m.id);
      const line = libbyReact("libraryDelete");
      mascotSay(line.message, "success", { emotion: line.emotion, intensity: line.intensity });
      this.dispatchEvent(new CustomEvent("deleted", { detail: { id: m.id }, bubbles: true, composed: true }));
    } catch (e) {
      console.error("delete", e);
    }
  }

  private renderEdit() {
    const m = this.full ?? this.media;
    return html`
      <div class="edit">
        <div>
          <label>Title</label>
          <input
            .value=${this.editTitle}
            @input=${(e: Event) => (this.editTitle = (e.target as HTMLInputElement).value)}
          />
        </div>
        <div>
          <label>Type</label>
          <select
            .value=${this.editKind}
            @change=${(e: Event) => (this.editKind = (e.target as HTMLSelectElement).value as Media["kind"])}
          >
            ${KIND_ORDER.map(
              (k) => html`<option value=${k} ?selected=${k === this.editKind}>${KIND_META[k].label}</option>`,
            )}
          </select>
        </div>
        <div>
          <label>Notes</label>
          <textarea
            .value=${this.editNotes}
            @input=${(e: Event) => (this.editNotes = (e.target as HTMLTextAreaElement).value)}
          ></textarea>
        </div>
        ${m.kind !== "comic" && m.kind !== "game"
          ? html`<div>
              <label>Description</label>
              <textarea
                placeholder="What the picture shows — written by the vision model, or by you"
                .value=${this.editDescription}
                @input=${(e: Event) => (this.editDescription = (e.target as HTMLTextAreaElement).value)}
              ></textarea>
            </div>`
          : nothing}
        <div>
          <label>Tags</label>
          <div class="tag-edit">
            ${this.editTags.map(
              (t) => html`<span class="tag-pill"
                >${t}
                <button title="Remove" @click=${() => this.removeEditTag(t)}>
                  <span class="material-symbols-rounded" style="font-size:16px;">close</span>
                </button></span
              >`,
            )}
            <input
              class="tag-add"
              placeholder="Add tag…"
              .value=${this.newTag}
              @input=${(e: Event) => (this.newTag = (e.target as HTMLInputElement).value)}
              @keydown=${this.onTagKeydown}
              @blur=${() => this.commitNewTag()}
            />
          </div>
        </div>
        ${(this.full ?? this.media).kind === "video" ? this.renderPosterPicker() : nothing}
        <div class="edit-actions">
          <button class="btn-primary" @click=${this.saveEdit} ?disabled=${this.saving}>
            <span class="material-symbols-rounded" style="font-size:20px;">save</span>
            ${this.saving ? "Saving…" : "Save"}
          </button>
          <button class="btn-outline" @click=${this.cancelEdit} ?disabled=${this.saving}>Cancel</button>
        </div>
      </div>
    `;
  }

  // --- Poster frame -------------------------------------------------------

  /**
   * Choosing which frame represents a video.
   *
   * The automatic poster is a frame 10% in, which is a decent guess and regularly the
   * wrong one — a title card, a fade, the back of somebody's head. This is a strip of
   * frames spread across the running time that you scroll through and click.
   *
   * It is behind a button rather than loading with the form because the server has to
   * decrypt the whole video to read any frame from it. That is a real cost on a
   * feature-length file, and most edits are a title or a tag.
   */
  private async loadPosterFrames() {
    const m = this.full ?? this.media;
    if (this.posterLoading) return;
    this.posterLoading = true;
    this.posterError = "";
    try {
      const res = await api.posterFrames(m.id);
      // The viewer pages with the arrow keys, so the user may well have moved on
      // during a decrypt. Dropping a late response beats showing one video's frames
      // under another's title.
      if ((this.full ?? this.media).id !== m.id) return;
      this.posterFrames = res.frames;
    } catch (e) {
      this.posterError = (e as Error).message || "Couldn't read frames from this video.";
    } finally {
      this.posterLoading = false;
    }
  }

  private async choosePoster(index: number) {
    const m = this.full ?? this.media;
    const frame = this.posterFrames[index];
    if (!frame || this.posterSaving >= 0) return;
    this.posterSaving = index;
    this.posterError = "";
    try {
      await api.setPoster(m.id, frame.at);
      this.posterChosen = index;
      // The thumbnail URL is stable, so the grid and this form would both keep the
      // picture the browser already has. The bump is what makes the change visible.
      this.posterVersion = Date.now();
      const line = libbyReact("save");
      mascotSay("New thumbnail set.", "success", { emotion: line.emotion, intensity: line.intensity });
    } catch (e) {
      this.posterError = (e as Error).message || "Couldn't set that frame as the thumbnail.";
    } finally {
      this.posterSaving = -1;
    }
  }

  private renderPosterPicker() {
    const m = this.full ?? this.media;
    return html`<div class="poster-picker">
      <label>Thumbnail</label>
      <div class="poster-head">
        <img
          class="poster-current"
          src=${`${api.thumbURL(m.id)}${this.posterVersion ? `?v=${this.posterVersion}` : ""}`}
          alt="Current thumbnail"
          @error=${(e: Event) => ((e.target as HTMLImageElement).style.visibility = "hidden")}
        />
        <div class="poster-copy">
          <span>Pick the frame this video shows in the library.</span>
          ${this.posterFrames.length
            ? nothing
            : html`<button class="btn-outline" ?disabled=${this.posterLoading} @click=${() => this.loadPosterFrames()}>
                ${this.posterLoading ? "Reading frames…" : "Choose a frame"}
              </button>`}
        </div>
      </div>
      ${this.posterError ? html`<div class="poster-error" role="alert">${this.posterError}</div>` : nothing}
      ${this.posterFrames.length
        ? html`<div class="poster-strip">
            ${this.posterFrames.map((frame, i) => html`<button
              class="poster-frame ${this.posterChosen === i ? "on" : ""}"
              title=${`Use the frame at ${formatTimecode(frame.at)}`}
              ?disabled=${this.posterSaving >= 0}
              @click=${() => this.choosePoster(i)}
            >
              <img src=${frame.image} alt="" loading="lazy" />
              <span class="poster-time">
                ${this.posterSaving === i ? "Saving…" : formatTimecode(frame.at)}
              </span>
            </button>`)}
          </div>`
        : nothing}
    </div>`;
  }

  private favIcon() {
    return html`<span
      class="material-symbols-rounded ${this.favorite ? "fill-icon" : ""}"
      style="font-size:22px; color:${this.favorite ? "var(--oppai-fav)" : "var(--oppai-text)"};"
      >${this.favorite ? "favorite" : "favorite_border"}</span
    >`;
  }

  render() {
    const m = this.full ?? this.media;
    const url = api.streamURL(m.id);
    // What is looked at has its details beside it, a comic above all: under two hundred
    // pages is nowhere. A game is launched, and keeps its own single column.
    const split = m.kind !== "game";
    return html`
      <div class="wrap ${split ? "split" : ""}">
        ${this.renderStage(m, url)}
        ${this.renderTimeline(m)}
        ${m.kind === "image" ? this.renderUpNext(m) : nothing}
        ${m.kind === "game"
          ? this.renderSimilar()
          : html`<div class="side">${this.renderMeta(m)}${this.renderBookmarks(m)}${this.renderSimilar()}</div>`}
      </div>
      ${this.renderDock(m)}
      ${this.screenshot
        ? html`<button class="shot-lightbox" aria-label="Close screenshot" @click=${() => (this.screenshot = "")}>
            <img src=${this.screenshot} alt="Full-size game screenshot" />
          </button>`
        : nothing}
    `;
  }

  /**
   * The "up next" carousel: nearby videos and images as a strip of posters you can
   * scrub through and jump from, sat directly under the open item.
   *
   * It answers "what's after this?" without making you close the video and go back to
   * the grid to find out — the arrow keys already page through exactly this list, so
   * this is that list made visible. Under a picture it is always there; over a video it
   * is a row of the player's that is opened when it is wanted.
   */
  private renderUpNext(current: Media) {
    const strip = this.renderStrip(current);
    return strip === nothing ? nothing : html`<div class="upnext">${strip}</div>`;
  }

  private upNext(current: Media): Media[] {
    const media = this.queue.filter((x) => x.kind === "video" || x.kind === "image");
    if (!media.some((x) => x.id === current.id)) media.unshift(current);
    return media;
  }

  private renderStrip(current: Media) {
    const media = this.upNext(current);
    if (media.length < 2) return nothing;
    return html`
        <div class="strip" role="group" aria-label="Next in this list">
          ${media.map(
            (x) => html`
              <button
                class="strip-item ${x.id === current.id ? "on" : ""} ${x.kind === "image" ? "portrait" : ""}"
                title=${x.title}
                aria-current=${x.id === current.id}
                @click=${() => this.jumpTo(x.id)}
              >
                ${hasThumbnail(x)
                  ? html`<img src=${api.thumbURL(x.id)} loading="lazy" alt=${x.title} />`
                  : html`<span class="strip-blank" style="background:${swatchFor(x)};"></span>`}
                ${x.kind === "video"
                  ? html`<span class="strip-play material-symbols-rounded">play_circle</span>`
                  : nothing}
              </button>
            `,
          )}
        </div>
    `;
  }

  /**
   * More like this, beside the open item: a way out of the list you came from, where the
   * up-next strip is the way along it. Picking one hands the shell the row, so
   * the item it opens is one it knows (library.ts, onOpenSimilar).
   */
  private renderSimilar() {
    if (!this.similar.length) return nothing;
    const from = this.similar;
    return html`
      <section>
        <h3>More like this</h3>
        <div class="alike">
          ${from.map((x) => html`
            <button
              class="strip-item"
              title=${x.title}
              aria-label=${x.title}
              @click=${() => this.dispatchEvent(new CustomEvent("open-similar", { detail: { id: x.id, from }, bubbles: true, composed: true }))}
            >
              ${hasThumbnail(x)
                ? html`<img src=${api.thumbURL(x.id)} loading="lazy" alt=${x.title} />`
                : html`<span class="strip-blank" style="background:${swatchFor(x)};"></span>`}
              ${x.kind === "video" ? html`<span class="strip-play material-symbols-rounded">play_circle</span>` : nothing}
            </button>`)}
        </div>
      </section>
    `;
  }

  /**
   * Shows her what is on screen and lets her decide whether it is worth a word. The
   * frame is drawn from the playing video, so nothing is decoded twice; what she says
   * floats over the video and goes into her conversation, where the open chat picks it
   * up (LIBBY_MESSAGE_EVENT).
   */
  private async showHerTheScreen(video: HTMLVideoElement) {
    this.watchInFlight = true;
    this.watchLast = Date.now();
    const mediaId = this.media.id;
    try {
      const size = frameSize(video.videoWidth, video.videoHeight);
      const canvas = document.createElement("canvas");
      canvas.width = size.width; canvas.height = size.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(video, 0, 0, size.width, size.height);
      const frame = canvas.toDataURL("image/jpeg", 0.72);
      const out = await api.libbyWatch({ mediaId, position: video.currentTime, frame });
      if (!out.message || this.media.id !== mediaId) return;
      this.watchLine = out.message.content;
      window.clearTimeout(this.watchLineTimer);
      this.watchLineTimer = window.setTimeout(() => (this.watchLine = ""), WATCH_LINE_MS);
      if (out.conversationId) {
        window.dispatchEvent(new CustomEvent(LIBBY_MESSAGE_EVENT, { detail: { conversationId: out.conversationId, message: out.message, rev: out.rev } }));
      }
    } catch { /* A missed moment, not an error worth interrupting the video for. */ }
    finally { this.watchInFlight = false; }
  }

  private toggleWatchWith() {
    this.watchWith = !this.watchWith;
    saveWatchPref(this.watchWith);
    this.watchLast = Date.now();
    this.watchLine = this.watchWith ? "ooh, what are we watching?" : "";
    window.clearTimeout(this.watchLineTimer);
    if (this.watchWith) this.watchLineTimer = window.setTimeout(() => (this.watchLine = ""), 3500);
  }

  private jumpTo(id: number) {
    if (id === this.media.id) return;
    this.dispatchEvent(new CustomEvent("jump", { detail: { id }, bubbles: true, composed: true }));
  }

  private renderStage(m: Media, url: string) {
    switch (m.kind) {
      case "video":
        const aspect = m.width && m.height ? m.width / m.height : 16 / 9;
        return html`<div
          class="stage video-stage"
          style="--shape:${aspect.toFixed(4)};"
        >
          <video
            src=${url}
            poster=${m.hasThumb ? api.thumbURL(m.id) : nothing}
            ?controls=${this.bare}
            autoplay
            playsinline
            preload="metadata"
            @loadedmetadata=${this.onVideoReady}
            @timeupdate=${this.onVideoTime}
            @progress=${this.onVideoHeard}
            @playing=${this.onVideoPlaying}
            @play=${this.onVideoPlay}
            @seeking=${this.onVideoHeard}
            @error=${this.onVideoError}
            @pause=${this.flushProgress}
            @ended=${this.onVideoEnded}
          ></video>
          ${this.troubleSays ? html`<div class="video-trouble" role="alert">
            <p>${this.troubleSays}</p>
            <div>
              <button class="btn-primary" @click=${this.tryVideoAgain}>Try again</button>
              <a class="btn-outline" href=${api.downloadURL(m.id)} download>Download it</a>
            </div>
          </div>` : nothing}
          ${this.watchLine ? html`<div class="watch-line" role="status"><strong>Libby</strong> ${this.watchLine}</div>` : nothing}
        </div>`;
      case "gif":
      case "image":
        return html`<div class="stage-fit">
          <img src=${url} alt=${m.title} />
        </div>`;
      case "comic":
        return this.renderComic(m);
      case "game":
        return this.renderGame(m, url);
      default:
        return nothing;
    }
  }

  private renderComic(m: Media) {
    return html`
      <div class="reader">
        ${this.comic === null
          ? html`<div class="reader-fallback" style="background:${swatchFor(m)};">
              <span class="mono" style="color:#fff;">OPENING…</span>
            </div>`
          : this.comic.readable
            ? this.renderReader(m, this.comic)
            : this.renderComicFallback(m, this.comic)}
      </div>
    `;
  }

  /** Every page, down one scroll. The browser fetches each as it comes near. */
  private renderRun(m: Media, info: ComicInfo) {
    // Its cover's shape stands in for a page's until the page itself has come.
    const shape = m.width && m.height ? m.width / m.height : 0.7;
    // Keyed on the comic, because each page's own shape is written on its element.
    return keyed(m.id, html`<div class="pages-run ${this.fit === "width" ? "fit-width" : "fit-page"}">
      ${Array.from({ length: info.pages }, (_, i) => html`<img loading="lazy" data-page=${i + 1} style=${`--r:${shape.toFixed(4)}`}
        src=${api.pageURL(m.id, i + 1)} alt=${`Page ${i + 1} of ${m.title}`}
        @load=${(e: Event) => {
          const img = e.currentTarget as HTMLImageElement;
          const own = img.naturalWidth / img.naturalHeight;
          if (!(own > 0)) return;
          img.style.setProperty("--r", own.toFixed(4));
          // A webtoon's page fitted to the window's height is a thread.
          img.classList.toggle("long", own < 0.4);
        }} />`)}
    </div>`);
  }

  // The reader proper: pages streamed from the archive server-side.
  private renderReader(m: Media, info: ComicInfo) {
    if (this.layout === "scroll") return this.renderRun(m, info);
    const first = this.page <= 1;
    const last = this.page >= info.pages;
    return html`
      <div class="reader-stage">
        <img
          class="page-img ${this.fit === "width" ? "fit-width" : "fit-page"}"
          src=${api.pageURL(m.id, this.page)}
          alt="Page ${this.page} of ${m.title}"
        />
        <button
          class="turn prev"
          title="Previous page"
          ?disabled=${first}
          @click=${() => this.goPage(this.page - 1)}
        >
          ${first
            ? nothing
            : html`<span class="material-symbols-rounded" style="font-size:28px;">chevron_left</span>`}
        </button>
        <button
          class="turn next"
          title="Next page"
          ?disabled=${last}
          @click=${() => this.goPage(this.page + 1)}
        >
          ${last
            ? nothing
            : html`<span class="material-symbols-rounded" style="font-size:28px;">chevron_right</span>`}
        </button>
      </div>

    `;
  }

  // Archives we can't decode in-app (.cbr, .pdf) still get an honest way out.
  private renderComicFallback(m: Media, info: ComicInfo) {
    return html`
      <div class="reader-fallback" style="background:${swatchFor(m)};">
        <span class="material-symbols-rounded" style="font-size:40px; color:#fff;">auto_stories</span>
        <span class="mono" style="color:#fff;">CAN'T READ IN APP</span>
        <span style="font-size:12px; color:rgba(255,255,255,0.75);">
          ${info.reason ?? "Unsupported archive."} Only .cbz / .zip comics can be paged through here.
        </span>
        <a href=${api.streamURL(m.id)} download style="color:#fff; font-size:12px; font-weight:600; margin-top:6px;"
          >Download the file</a
        >
      </div>
    `;
  }

  /** Gives the game another picture, and lets the wall it came from know. */
  private async setCover(id: number, from: File | { screenshot: string } | { mediaId: number }) {
    if (this.coverBusy) return;
    this.coverBusy = true;
    try {
      const m = await api.setGameCover(id, from);
      if (this.full?.id === id) this.full = { ...this.full, hasThumb: m.hasThumb, width: m.width, height: m.height, updatedAt: m.updatedAt };
      mascotSay("That's its picture now.", "success");
      this.dispatchEvent(new CustomEvent("changed", { bubbles: true, composed: true }));
    } catch { /* said already, by the request */ } finally {
      this.coverBusy = false;
    }
  }

  /** The cover, whole, with the way to change it under it. */
  private renderGameArt(m: Media) {
    const ratio = m.width && m.height ? m.width / m.height : 0;
    return html`<div class="game-art ${ratio && ratio < 0.95 ? "tall" : ""}">
      ${m.hasThumb
        ? html`<button class="game-cover" title="See it full size" style=${`background:${swatchFor(m)};${ratio ? `aspect-ratio:${ratio.toFixed(4)}` : ""}`}
            @click=${() => (this.screenshot = coverURL(m))}><img src=${coverURL(m)} alt=${`Cover of ${m.title}`} /></button>`
        : html`<div class="game-cover none" style=${`background:${swatchFor(m)}`}>
            <span class="material-symbols-rounded" style="font-size:52px; color:#fff;">sports_esports</span></div>`}
      <label class="btn-outline cover-pick">
        <span class="material-symbols-rounded" style="font-size:20px;">add_photo_alternate</span>
        ${this.coverBusy ? "Changing…" : m.hasThumb ? "Change the picture" : "Add a picture"}
        <input type="file" accept="image/*" hidden ?disabled=${this.coverBusy} @change=${(e: Event) => {
          const input = e.target as HTMLInputElement;
          const file = input.files?.[0];
          input.value = "";
          if (file) void this.setCover(m.id, file);
        }} />
      </label>
    </div>`;
  }

  private renderGame(m: Media, url: string) {
    const host = m.download ? this.hostOf(m.download) : "";
    const onPC = m.launchy?.installed && this.launchy?.connected;
    // The first thing there is to do with it is the one drawn as the button to press.
    let led = false;
    const btn = () => { const cls = led ? "btn-outline" : "btn-primary"; led = true; return cls; };
    return html`
      <div class="game">
        ${this.renderGameArt(m)}
        <div style="flex:1; min-width:260px; padding-top:8px;">
          <div class="meta-head">
            <h2 class="meta-title">${m.title}</h2>
          </div>
          <div class="acts" style="margin:10px 0 14px; max-width:420px;">${this.renderActions(false)}</div>
          ${this.editing
            ? this.renderEdit()
            : html`
                <div class="sub">${KIND_META.game.label.replace(/s$/, "")}</div>
                <div class="actions">
                  ${this.play
                    ? html`<button class=${btn()} @click=${() => (this.playing = true)}>
                        <span class="material-symbols-rounded fill-icon" style="font-size:20px;">play_arrow</span>
                        Play in browser
                      </button>`
                    : nothing}
                  ${onPC
                    ? launchyRunning(this.launchy, m.id) && launchyCan(this.launchy, "stop")
                      ? html`<button class=${btn()} ?disabled=${this.pcBusy === "stop"} title="Close it on your PC"
                          @click=${() => {
                            if (confirm(`Close ${m.title || "this game"} on the PC? Anything unsaved in it is lost.`)) {
                              void this.pcRequest("stop", { action: "stop", gameId: m.id }, "Closed it on the PC.");
                            }
                          }}>
                          <span class="material-symbols-rounded fill-icon" style="font-size:20px;">stop_circle</span>
                          ${this.pcBusy === "stop" ? "Closing…" : "Close on PC"}
                        </button>`
                      : html`<button class=${btn()} ?disabled=${!!this.launching} title="Start it in Launchy on your PC"
                          @click=${() => void this.launchOnPC(m.id)}>
                          <span class="material-symbols-rounded fill-icon" style="font-size:20px;">${this.launching ? "hourglass_top" : "play_arrow"}</span>
                          ${this.launching ? "Starting…" : launchyRunning(this.launchy, m.id) ? "Running on PC" : "Launch on PC"}
                        </button>`
                    : nothing}
                  <a class=${btn()} href=${launchyGameLink(m.id)} title="Shows it in Launchy on this PC">
                    <span class="material-symbols-rounded" style="font-size:20px;">sports_esports</span>
                    Open in Launchy
                  </a>
                  ${m.download
                    ? html`<a class=${btn()} href=${m.download} target="_blank" rel="noreferrer">
                        <span class="material-symbols-rounded" style="font-size:20px;">open_in_new</span>
                        ${host ? `Get it on ${host}` : "Get it"}
                      </a>`
                    : hasGameFile(m)
                      ? html`<a class=${btn()} href=${url} download>
                          <span class="material-symbols-rounded" style="font-size:20px;">download</span>
                          Download
                        </a>`
                      : nothing}
                </div>
                ${this.playing ? this.renderPlayer(m) : nothing}
                ${this.renderRemote(m)}
                ${this.renderLaunchy(m)}
                ${m.description ? html`<p class="desc described">${m.description}</p>` : nothing}
                ${m.notes
                  ? html`<p class="desc">${m.notes}</p>`
                  : m.description ? nothing : html`<p class="desc">A title from your library.</p>`}
                ${this.renderTags(m)}
                ${this.renderSaves(m)}
                ${m.gallery && m.gallery.length
                   ? html`<div class="shots">
                      ${m.gallery.filter((u) => !this.lostShots.has(u)).map((u) => html`<div class="shot user-shot">
                        <button class="shot" title="See it full size" @click=${() => (this.screenshot = api.proxyURL(u))}>
                          <img loading="lazy" decoding="async" src=${api.proxyURL(u)} alt="Screenshot"
                            @error=${() => (this.lostShots = new Set(this.lostShots).add(u))} /></button>
                        <button class="cover-shot" ?disabled=${this.coverBusy} title="Use as the game's picture" aria-label="Use as the game's picture"
                          @click=${() => void this.setCover(m.id, { screenshot: u })}><span class="material-symbols-rounded">image</span></button>
                      </div>`)}
                    </div>`
                  : nothing}
                <div class="section-label">User gallery</div>
                <div class="shots">
                  ${this.userGallery.map((item) => html`<div class="shot user-shot">
                    ${item.kind === "video"
                      ? html`<video controls preload="metadata" src=${api.streamURL(item.id)}></video>`
                      : html`<button class="shot" title="Open full-size upload"
                          @click=${() => (this.screenshot = api.streamURL(item.id))}>
                          <img loading="lazy" src=${api.thumbURL(item.id)} alt=${item.title} />
                        </button>
                        <button class="cover-shot" ?disabled=${this.coverBusy} title="Use as the game's picture" aria-label="Use as the game's picture"
                          @click=${() => void this.setCover(m.id, { mediaId: item.id })}><span class="material-symbols-rounded">image</span></button>`}
                    <button class="remove-shot" title="Remove from game gallery"
                      @click=${() => void this.removeGameGallery(m.id, item.id)}>×</button>
                  </div>`)}
                </div>
                <label class="btn-outline gallery-upload">
                  <span class="material-symbols-rounded">add_photo_alternate</span>
                  ${this.galleryUploading ? "Uploading…" : "Add photos or videos"}
                  <input type="file" accept="image/*,video/*" multiple hidden ?disabled=${this.galleryUploading}
                    @change=${(e: Event) => void this.uploadGameGallery(e, m.id)} />
                </label>
                ${m.source
                  ? html`<div class="meta-note">
                      Source:
                      <a href=${m.source} target="_blank" rel="noreferrer" style="color:var(--oppai-primary-bright);">link</a>
                    </div>`
                  : nothing}
              `}
        </div>
      </div>
    `;
  }

  /** The HTML5 player.
   *
   *  The `sandbox` attribute is the security boundary, not a nicety. It deliberately
   *  omits allow-same-origin: without it the build runs in an opaque origin, so its
   *  scripts get no session cookie, no localStorage, no access to this page, and no
   *  credentialed reach into the API — which matters because the thing being run is
   *  a zip someone downloaded off the internet. Do not add allow-same-origin; with
   *  allow-scripts it cancels the sandbox entirely and hands the library to the game.
   *
   *  The trade-off is that storage APIs are unavailable to the game, so a build that
   *  autosaves to localStorage won't persist between sessions. That is what the save
   *  file backup below is for. */
  private renderPlayer(m: Media) {
    const info = this.play;
    if (!info) return nothing;
    const embed = info.mode === "embed" && info.embedUrl;
    return html`
      <div class="play-stage">
        <button class="play-close" title="Stop playing" @click=${() => (this.playing = false)}>×</button>
        ${embed
          ? // itch's own build, on itch's origin. `allow-same-origin` is correct here
            // and not a hole: the frame is cross-origin, so it grants the game its own
            // itch origin (letting it save), never ours — the browser still refuses it
            // any access to this page.
            html`<iframe
              src=${info.embedUrl}
              title=${m.title}
              allow="fullscreen; gamepad; autoplay; cross-origin-isolated"
              sandbox="allow-scripts allow-same-origin allow-pointer-lock allow-popups"
              referrerpolicy="no-referrer"
            ></iframe>`
          : html`<iframe
              src=${api.gamePlayURL(m.id)}
              title=${m.title}
              allow="fullscreen; gamepad; autoplay"
              sandbox="allow-scripts allow-pointer-lock allow-popups"
            ></iframe>`}
      </div>
      <p class="play-note">
        ${embed
          ? html`Streaming from itch.io — this game has no downloadable build, so it
              isn't stored in your library and needs a connection to play.`
          : html`Running sandboxed, so the game can't reach the rest of your library —
              which also means it can't save to browser storage. Back its saves up below.`}
      </p>
    `;
  }

  private renderSaves(m: Media) {
    return html`
      <div class="section-label">Save files</div>
      ${this.saves.length
        ? html`<div class="saves">
            ${this.saves.map(
              (s) => html`<div class="save-row">
                <span class="save-name" title=${s.label}>${s.label}</span>
                <span class="save-meta">${formatBytes(s.size)} · ${saveDate(s.createdAt)}</span>
                ${m.launchy && launchyCan(this.launchy, "saves")
                  ? html`<button class="save-act" title="Restore this save into the game on your PC"
                      ?disabled=${this.pcBusy === `restore:${s.id}`}
                      @click=${() => {
                        if (confirm(`Restore "${s.label}" into ${m.title || "the game"} on the PC? Save files there with the same names are overwritten.`)) {
                          void this.pcRequest(`restore:${s.id}`, { action: "restore-save", gameId: m.id, saveId: s.id }, "Restored it on the PC.");
                        }
                      }}>
                      <span class="material-symbols-rounded" style="font-size:20px;">${this.pcBusy === `restore:${s.id}` ? "hourglass_empty" : "history"}</span>
                    </button>`
                  : nothing}
                <a class="save-act" title="Download this save" href=${api.gameSaveURL(m.id, s.id)} download>
                  <span class="material-symbols-rounded" style="font-size:20px;">download</span>
                </a>
                <button class="save-act" title="Delete this save"
                  @click=${() => void this.deleteSave(m.id, s.id)}>
                  <span class="material-symbols-rounded" style="font-size:20px;">delete</span>
                </button>
              </div>`,
            )}
          </div>`
        : html`<div class="save-empty">No saves backed up yet.</div>`}
      ${this.saveError ? html`<div class="save-error">${this.saveError}</div>` : nothing}
      <label class="btn-outline gallery-upload">
        <span class="material-symbols-rounded">backup</span>
        ${this.saveUploading ? "Uploading…" : "Back up a save"}
        <input type="file" multiple hidden ?disabled=${this.saveUploading}
          @change=${(e: Event) => void this.uploadSave(e, m.id)} />
      </label>
      ${m.launchy && launchyCan(this.launchy, "saves")
        ? html`<button class="btn-outline gallery-upload" ?disabled=${this.pcBusy === "backup"}
            title="Zip the game's save folder on the PC and keep it here"
            @click=${() => void this.pcRequest("backup", { action: "backup-saves", gameId: m.id }, "Backed the saves up from the PC.")}>
            <span class="material-symbols-rounded">cloud_upload</span>
            ${this.pcBusy === "backup" ? "Backing up…" : "Back up from the PC"}
          </button>`
        : nothing}
    `;
  }

  /** Where the game came from, what version the site is on, and the builds its
   *  page lists. Nothing for a game that was uploaded rather than added from a site. */
  private renderRemote(m: Media) {
    const r = m.remote;
    if (!r) return nothing;
    return html`
      <div class="remote ${r.hasUpdate ? "update" : ""}">
        <div class="remote-head">
          <span class="material-symbols-rounded" style="font-size:18px; color:${r.hasUpdate ? "var(--oppai-accent)" : "inherit"};"
            >${r.hasUpdate ? "new_releases" : "check_circle"}</span>
          ${r.hasUpdate
            ? html`<b>Update available:</b> ${r.knownVersion || "your version"} → ${r.latestVersion}`
            : html`<b>${r.knownVersion || r.latestVersion || "Version unknown"}</b> on ${r.label}${r.checkedAt ? html` · checked ${saveDate(r.checkedAt)}` : nothing}`}
          <div class="remote-acts">
            <button class="icon-round" title="Check for a new version" ?disabled=${this.checking} @click=${() => void this.checkRemote(m.id)}>
              <span class="material-symbols-rounded" style="font-size:20px; color:var(--oppai-text-dim);">${this.checking ? "hourglass_empty" : "update"}</span>
            </button>
            ${r.hasUpdate
              ? html`<button class="icon-round" title="I have this version now" @click=${() => void this.acknowledgeRemote(m.id)}>
                  <span class="material-symbols-rounded" style="font-size:20px; color:var(--oppai-text-dim);">done</span>
                </button>`
              : nothing}
            <button class="icon-round" title="Where to get it" ?disabled=${this.sourcesLoading} @click=${() => void this.loadSources(m.id)}>
              <span class="material-symbols-rounded" style="font-size:20px; color:var(--oppai-text-dim);">${this.sourcesLoading ? "hourglass_empty" : "download"}</span>
            </button>
          </div>
        </div>
        ${r.hasUpdate && r.changelog ? html`<div class="log">${r.changelog}</div>` : nothing}
        ${this.sources
          ? this.sources.degraded
            ? html`<div class="log">${this.sources.reason || "The page could not be read just now."} — <a href=${r.url} target="_blank" rel="noreferrer" style="color:var(--oppai-primary-bright);">open it yourself</a>.</div>`
            : html`<div class="srcs">
                ${this.sources.sources.map((src) => html`<a class="src" href=${src.url} target="_blank" rel="noreferrer" title=${src.url}>
                  <span class="material-symbols-rounded" style="font-size:16px;">open_in_new</span>${src.label}
                </a>${launchyCan(this.launchy, "download")
                  ? html`<button class="src" title="Open this download in the browser on your PC — Launchy picks the file up and installs it"
                      ?disabled=${this.pcBusy === `download:${src.id}`}
                      @click=${() => void this.pcRequest(`download:${src.id}`, { action: "download", gameId: m.id, source: src }, "Started the download on the PC.")}>
                      <span class="material-symbols-rounded" style="font-size:16px;">download</span>${this.pcBusy === `download:${src.id}` ? "Opening…" : "on PC"}
                    </button>`
                  : nothing}`)}
                ${!this.sources.sources.length
                  ? this.sources.signedIn
                    ? html`<span>No downloads are listed on the page.</span>`
                    : html`<span>${r.label} hides its download links from guests — sign in on the Games tab to see them.</span>`
                  : nothing}
              </div>`
          : nothing}
      </div>
    `;
  }

  /** Launchy's side: installed, played this long. Shown once the game is paired,
   *  whether or not the launcher is connected right now. */
  private renderLaunchy(m: Media) {
    const l = m.launchy;
    if (!l) return nothing;
    const hours = l.playSeconds >= 3600 ? `${(l.playSeconds / 3600).toFixed(1)} h` : `${Math.round(l.playSeconds / 60)} min`;
    return html`
      <div class="remote">
        <div class="remote-head">
          <span class="material-symbols-rounded" style="font-size:18px;">${this.launchy?.connected ? "cloud_done" : "cloud_off"}</span>
          <b>${this.launchy?.connected ? "Launchy is connected" : "Launchy is offline"}</b>
          <span>· ${l.installed ? "installed on the PC" : "in Launchy, not installed"}${l.version ? ` · v${l.version}` : ""}</span>
        </div>
        <div style="margin-top:6px;">
          <span class="pc-stat"><span class="material-symbols-rounded" style="font-size:16px;">history</span>${hours} played</span>
          <span class="pc-stat"><span class="material-symbols-rounded" style="font-size:16px;">play_circle</span>${l.launchCount} launches</span>
          ${l.lastPlayed ? html`<span class="pc-stat">last played ${saveDate(l.lastPlayed)}</span>` : nothing}
        </div>
      </div>
    `;
  }

  private hostOf(u: string): string {
    try {
      return new URL(u).hostname.replace(/^www\./, "");
    } catch {
      return "";
    }
  }

  // Shared icon-button cluster (auto-tag, edit, delete, favorite) used by the
  // generic meta panel and the game detail view.
  private renderActions(showAutotag = true) {
    return html`
      <button class="icon-round" title=${this.favorite ? "Remove from favourites" : "Add to favourites"}
        aria-label="Favourite" aria-pressed=${this.favorite ? "true" : "false"} @click=${this.toggleFav}>${this.favIcon()}</button>
      <button class="wide" @click=${(e: MouseEvent) => this.dispatchEvent(new CustomEvent("add-to-collection", {
        detail: { id: this.media.id, x: e.clientX, y: e.clientY }, bubbles: true, composed: true }))}>Add to collection</button>
      ${showAutotag
        ? html`<button class="icon-round" title="Auto-tag" @click=${this.retag} ?disabled=${this.tagging}>
            <span class="material-symbols-rounded" style="font-size:22px; color:var(--oppai-text-dim);"
              >${this.tagging ? "hourglass_empty" : "auto_awesome"}</span
            >
          </button>`
        : nothing}
      ${showAutotag && this.media.kind !== "comic" && this.media.kind !== "game"
        ? html`<button class="icon-round" title=${this.full?.description ? "Describe again with the vision model" : "Describe with the vision model"}
            @click=${this.describe} ?disabled=${this.describing}>
            <span class="material-symbols-rounded" style="font-size:22px; color:var(--oppai-text-dim);"
              >${this.describing ? "hourglass_empty" : "description"}</span
            >
          </button>`
        : nothing}
      ${studioEditable(this.media)
        ? html`<button class="icon-round" title="Edit in the studio — regenerate it with its own settings"
            @click=${() => this.dispatchEvent(new CustomEvent("edit-in-studio", { detail: { id: this.media!.id }, bubbles: true, composed: true }))}>
            <span class="material-symbols-rounded" style="font-size:22px; color:var(--oppai-text-dim);">brush</span>
          </button>`
        : nothing}
      <button class="icon-round" title="Edit" @click=${() => this.startEdit()}>
        <span class="material-symbols-rounded" style="font-size:22px; color:var(--oppai-text-dim);">edit</span>
      </button>
      <button class="icon-round" title="Delete" @click=${this.doDelete}>
        <span class="material-symbols-rounded" style="font-size:22px; color:var(--oppai-error, #f2b8b5);">delete</span>
      </button>
    `;
  }

  private renderMeta(m: Media) {
    const meta = KIND_META[m.kind];
    return html`
      <div class="meta">
        <div class="acts">${this.renderActions()}</div>
        ${this.editing
          ? this.renderEdit()
          : html`
              <h2 class="meta-title" style="margin-top:16px;">${m.title}</h2>
              <div class="chips">
                <span class="chip chip-accent">${statFor(m) || meta.label}</span>
                <span class="chip chip-muted">${meta.typeLabel}</span>
              </div>
              ${this.renderTags(m)}
              ${m.description
                ? html`<p class="desc described" style="margin-top:16px;" title="What the vision model saw">${m.description}</p>`
                : nothing}
              ${m.notes
                ? html`<p class="desc" style="margin-top:16px;">${m.notes}</p>`
                : nothing}
              ${m.source
                ? html`<div class="meta-note">
                    Source:
                    <a href=${m.source} target="_blank" rel="noreferrer" style="color:var(--oppai-primary-bright);">link</a>
                  </div>`
                : nothing}
            `}
      </div>
    `;
  }

  private renderTags(m: Media) {
    // Most of the item first. The auto-tagger measures how much of a clip each tag
    // describes (the share of sampled frames it was seen in), so a video that is
    // mostly one thing with a moment of another lists them in that order rather than
    // alphabetically. Unmeasured tags — manual, scraped, older runs — read as the
    // whole item and keep their place at the front.
    const tags = [...(m.tags ?? [])].sort((a, b) => tagShare(b) - tagShare(a));
    if (tags.length === 0) {
      return html`<div class="meta-note" style="margin-top:14px;">
        No tags yet. The sparkle button above reads them off the picture.
      </div>`;
    }
    const anyTimeline = tags.some((t) => this.hasTimeline(t));
    return html`
      <div class="chips">
        ${tags.map((t) => this.renderTagChip(t))}
      </div>
      ${anyTimeline && this.activeTag == null
        ? html`<div class="meta-note" style="margin-top:10px;">
            Tap a ✨ tag to see where it appears in this video.
          </div>`
        : nothing}
    `;
  }

  private renderTagChip(t: MediaTag) {
    // A measured share under the whole item is worth showing: "beach 30%" says the
    // beach is a scene, not the video.
    const share = tagShare(t);
    const partial = share < 1;
    const percent = partial ? `${Math.max(1, Math.round(share * 100))}%` : "";
    const detail = `${t.category}${t.source ? " · " + t.source : ""}${partial ? ` · in about ${percent} of the sampled frames` : ""}`;
    if (!this.hasTimeline(t)) {
      return html`<span class="chip chip-muted" title=${detail}>${t.name}${partial ? html`<span class="chip-share">${percent}</span>` : nothing}</span>`;
    }
    const on = this.activeTag === t.id;
    const n = t.moments!.length;
    return html`<button
      class="chip ${on ? "on" : "chip-muted"}"
      title="${detail} · seen at ${n} point${n === 1 ? "" : "s"}"
      aria-pressed=${on}
      @click=${() => this.toggleTagTimeline(t)}
    >
      <span class="material-symbols-rounded" style="font-size:14px;">auto_awesome</span>
      ${t.name}${partial ? html`<span class="chip-share">${percent}</span>` : nothing}
    </button>`;
  }
}

/** How much of the item a tag describes, 0..1. Unmeasured reads as the whole item. */
function tagShare(t: MediaTag): number {
  return t.weight && t.weight > 0 ? Math.min(1, t.weight) : 1;
}

/** Timestamps arrive as unix seconds. Saves are picked from a list by "which one is
 *  which", so the date is shown short and local rather than absolute-precise. */
function saveDate(unixSeconds: number): string {
  if (!unixSeconds) return "";
  return new Date(unixSeconds * 1000).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

declare global {
  interface HTMLElementTagNameMap {
    "oppai-viewer": OppaiViewer;
  }
}
