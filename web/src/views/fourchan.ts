import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { api, mascotSay, type SourceComment, type SourceFeed, type SourceItem } from "../api.js";
import { runDownload } from "../downloads.js";
import {
  BOARD_SORTS, ago, answers, dealColumns, matches, parsePlace, sortThreads, threadWords, type BoardSort,
} from "../fourchan.js";
import { isTypingTarget } from "../media-meta.js";
import { iconStyles, motionStyles } from "../theme.js";
import { layoutWall, tileRatio } from "../wall.js";
import { dockStyles } from "./dock.js";

const SOURCE = "4chan";

/** Where you were, kept while the app is open: the board, how it was ordered, and how many
 *  posts each thread had when it was last opened, which is what "12 new" is counted from.
 *  In memory only. A list on disk of every thread somebody read is not this app's to keep. */
const memory = { board: "", sort: "active" as BoardSort, read: new Map<string, number>() };

type Filter = "all" | "image" | "video";

/**
 * 4chan, as a board and its threads rather than as a grid of files.
 *
 * Three places. The board is its whole catalogue at once, each thread a card with its
 * picture whole and how it opens. A thread is its files on a wall and its posts beside
 * them, since neither makes much sense without the other. And a file is on the whole
 * screen with the post it came with next to it.
 *
 * It was the same grid every other site gets: cropped squares fifteen at a time, a menu
 * for the boards, and the conversation in a drawer over the top of the pictures.
 *
 * Nothing is imported until it is saved, and every picture comes through the server's
 * proxy, as everywhere in Browse.
 */
@customElement("oppai-fourchan")
export class OppaiFourchan extends LitElement {
  @property({ attribute: false }) boards: SourceFeed[] = [];

  @state() private board = "";
  @state() private sort: BoardSort = memory.sort;
  @state() private threads: SourceItem[] = [];
  @state() private loading = false;
  @state() private error = "";

  @state() private thread: SourceItem | null = null;
  @state() private files: SourceItem[] = [];
  @state() private posts: SourceComment[] = [];
  @state() private threadLoading = false;
  @state() private threadError = "";
  @state() private filter: Filter = "all";
  /** Which half a narrow screen shows. A wide one shows both. */
  @state() private half: "files" | "posts" = "files";
  /** The post just gone to, lit for a moment so it can be found among the others. */
  @state() private lit = 0;

  @state() private open: SourceItem | null = null;
  @state() private words = "";
  @state() private saving = false;
  @state() private wide = 0;

  /** Stamps each request, so a board that answers late cannot land under another's name. */
  private request = 0;
  private boardScroll = 0;
  private litTimer = 0;
  private observer = new ResizeObserver(([entry]) => {
    const width = Math.floor(entry.contentRect.width);
    if (width > 0) this.wide = width;
  });

  static styles = [
    iconStyles,
    dockStyles,
    motionStyles,
    css`
      :host { display: block; color: var(--oppai-text); }
      button { font: inherit; }
      :is(button, a):focus-visible { outline: 3px solid var(--oppai-primary); outline-offset: 2px; }

      /* The boards, in one line that scrolls. */
      .boards { display: flex; gap: 4px; overflow-x: auto; scrollbar-width: none; margin: 0 -28px; padding: 2px 28px 4px; }
      .boards::-webkit-scrollbar { display: none; }
      .board {
        flex-shrink: 0;
        height: 40px;
        padding: 0 13px;
        border: 0;
        border-radius: 10px;
        background: none;
        color: var(--oppai-text-dim);
        font-size: 16px;
        font-weight: 600;
        cursor: pointer;
      }
      .board:hover { background: var(--oppai-nav-hover); color: var(--oppai-text); }
      .board.on { background: var(--oppai-primary); color: var(--oppai-on-primary); }
      .about { display: flex; align-items: baseline; flex-wrap: wrap; gap: 6px 18px; margin: 14px 0 16px; }
      h1 { margin: 0; font-size: clamp(22px, 2vw, 28px); font-weight: 700; letter-spacing: -0.02em; line-height: 1.2; }
      .n { font-size: 15px; color: var(--oppai-text-muted); font-variant-numeric: tabular-nums; }
      .sorts { margin-left: auto; display: flex; gap: 2px; flex-wrap: wrap; }
      .text-btn {
        height: 36px;
        padding: 0 10px;
        border: 0;
        border-radius: 9px;
        background: none;
        color: var(--oppai-text-dim);
        font-size: 15px;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        cursor: pointer;
        white-space: nowrap;
        text-decoration: none;
      }
      .text-btn .material-symbols-rounded { font-size: 20px; }
      .text-btn:hover { background: var(--oppai-nav-hover); color: var(--oppai-text); }
      .text-btn[aria-pressed="true"] { color: var(--oppai-text); text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 7px; }
      .text-btn:disabled { opacity: 0.5; cursor: default; }

      /* The catalogue. Columns dealt by script (see dealColumns), because CSS columns fill
         one to the bottom before starting the next, which puts the busiest thread's
         neighbours at the foot of the page. */
      .columns { display: flex; gap: 14px; align-items: flex-start; }
      .column { flex: 1 1 0; min-width: 0; display: grid; gap: 14px; }
      .card {
        display: block;
        width: 100%;
        padding: 0;
        border: 0;
        border-radius: 12px;
        overflow: hidden;
        background: var(--oppai-surface);
        color: inherit;
        text-align: left;
        cursor: pointer;
        transition: background 0.15s ease;
      }
      .card:hover { background: var(--oppai-surface-2); }
      .card img { display: block; width: 100%; aspect-ratio: var(--r); object-fit: contain; background: var(--oppai-surface-2); }
      .card-body { display: grid; gap: 5px; padding: 11px 13px 12px; }
      .card-title { font-size: 16px; font-weight: 700; line-height: 1.25; letter-spacing: -0.01em; overflow-wrap: anywhere; }
      .card-text {
        font-size: 14px;
        line-height: 1.42;
        color: var(--oppai-text-dim);
        overflow-wrap: anywhere;
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: 5;
        -webkit-box-orient: vertical;
      }
      .card-text.lead { color: var(--oppai-text); font-size: 15px; }
      .card-foot { display: flex; flex-wrap: wrap; gap: 2px 12px; font-size: 13px; font-weight: 600; color: var(--oppai-text-muted); font-variant-numeric: tabular-nums; }
      .card-foot .fresh { color: var(--oppai-primary-bright); }
      .card.read .card-title, .card.read .card-text { color: var(--oppai-text-muted); }
      .green { color: var(--fc-green); }
      :host { --fc-green: light-dark(#4C6B16, #A9C46C); }

      /* A thread. */
      .head { display: flex; align-items: flex-start; gap: 6px 14px; flex-wrap: wrap; margin: 4px 0 14px; }
      .back { width: 44px; height: 44px; flex-shrink: 0; margin-left: -8px; border: 0; border-radius: 12px; background: none; color: inherit; display: grid; place-items: center; cursor: pointer; }
      .back .material-symbols-rounded, .v-btn .material-symbols-rounded { font-size: 24px; }
      .back:hover { background: var(--oppai-nav-hover); }
      .head-words { flex: 1 1 260px; min-width: 0; display: grid; gap: 3px; padding-top: 5px; }
      .head h1 { overflow-wrap: anywhere; }
      .acts { display: flex; gap: 6px; flex-wrap: wrap; }
      .btn {
        height: 42px;
        padding: 0 15px;
        border: 0;
        border-radius: 11px;
        background: var(--oppai-surface-2);
        color: var(--oppai-text);
        font-size: 15px;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        text-decoration: none;
        white-space: nowrap;
      }
      .btn .material-symbols-rounded { font-size: 20px; }
      .btn:hover { filter: brightness(1.08); }
      .btn:disabled { opacity: 0.55; cursor: default; }
      .btn.go { background: var(--oppai-primary); color: var(--oppai-on-primary); }
      .btn.square { width: 42px; padding: 0; justify-content: center; }
      .halves { display: flex; gap: 18px; margin: 0 0 10px; }
      .halves .word { font-size: 21px; }
      .split { display: grid; gap: 24px; align-items: start; }
      .split.two { grid-template-columns: minmax(0, 1fr) clamp(340px, 34%, 480px); }
      .filters { display: flex; gap: 2px; margin: 0 0 8px -10px; }
      .wall { display: grid; gap: 4px; }
      .row { display: flex; gap: 4px; }
      .file { position: relative; min-width: 0; padding: 0; border: 0; background: var(--oppai-surface-2); overflow: hidden; cursor: pointer; }
      .file img { display: block; width: 100%; height: 100%; object-fit: contain; }
      .file:focus-visible { outline-offset: -4px; }
      .badge { position: absolute; right: 6px; bottom: 6px; padding: 2px 7px; border-radius: 6px; background: var(--oppai-pic-veil); color: var(--oppai-on-pic); font-size: 12px; font-weight: 700; }
      /* Its own scroll, beside a wall that is usually far longer than it or far shorter. */
      .two .posts { position: sticky; top: 76px; max-height: calc(100dvh - 76px - var(--oppai-dock-clear)); overflow-y: auto; scrollbar-width: thin; padding-right: 6px; }
      .post { padding: 12px 14px; border-radius: 12px; background: var(--oppai-surface); scroll-margin: 90px; transition: box-shadow 0.3s ease; }
      .post + .post { margin-top: 6px; }
      .post.lit { box-shadow: inset 0 0 0 3px var(--oppai-primary); }
      .post-head { display: flex; flex-wrap: wrap; gap: 1px 10px; font-size: 13px; color: var(--oppai-text-muted); font-variant-numeric: tabular-nums; }
      .post-head b { color: var(--oppai-text); font-weight: 600; }
      .post-sub { margin-top: 4px; font-size: 16px; font-weight: 700; }
      .post-body { display: flow-root; margin-top: 7px; font-size: 15px; line-height: 1.45; overflow-wrap: anywhere; }
      .post-body > div { min-height: 1.45em; }
      .shot { position: relative; float: left; margin: 2px 14px 6px 0; padding: 0; border: 0; border-radius: 8px; overflow: hidden; background: var(--oppai-surface-2); cursor: pointer; line-height: 0; }
      .shot img { display: block; max-width: 132px; max-height: 176px; }
      .link { padding: 0; border: 0; background: none; color: var(--oppai-primary-bright); font-weight: 600; cursor: pointer; text-decoration: underline; text-underline-offset: 3px; }
      .answers { margin-top: 7px; display: flex; flex-wrap: wrap; gap: 2px 10px; font-size: 13px; color: var(--oppai-text-muted); clear: both; }

      .empty { padding: 80px 20px; text-align: center; color: var(--oppai-text-muted); font-size: 16px; }
      .empty .btn { margin-top: 16px; }
      .dock {
        position: fixed;
        left: 50%;
        bottom: max(18px, calc(env(safe-area-inset-bottom) + 10px));
        transform: translateX(-50%);
        z-index: 25;
        width: min(1000px, calc(100% - 32px));
      }

      /* One file, on the whole screen. */
      .viewer {
        position: fixed;
        inset: 0;
        z-index: 50;
        display: grid;
        grid-template: auto minmax(0, 1fr) auto / minmax(0, 1fr) auto;
        background: #2C140E;
        color: var(--oppai-on-pic);
        --oppai-text: var(--oppai-on-pic);
      }
      .viewer:focus { outline: none; }
      .v-bar { grid-column: 1 / -1; display: flex; align-items: center; gap: 4px; padding: 8px 12px; }
      .v-bar .name { flex: 1; min-width: 0; padding: 0 8px; font-size: 16px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .v-bar .n { color: inherit; padding-right: 8px; white-space: nowrap; }
      .v-btn { height: 42px; min-width: 42px; padding: 0 12px; border: 0; border-radius: 11px; background: none; color: inherit; font-size: 15px; font-weight: 600; display: inline-flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer; text-decoration: none; }
      .v-btn:hover { background: rgba(248, 236, 222, 0.14); }
      .v-btn:disabled { opacity: 0.35; cursor: default; background: none; }
      .v-btn:focus-visible, .film button:focus-visible { outline-color: var(--oppai-on-pic); outline-offset: -3px; }
      .v-stage { position: relative; min-height: 0; display: grid; place-items: center; }
      .v-stage > :is(img, video) { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
      .v-side { width: clamp(300px, 26vw, 400px); overflow-y: auto; scrollbar-width: thin; padding: 4px 16px 16px; color: var(--oppai-on-pic); }
      .v-side .post { background: rgba(248, 236, 222, 0.09); }
      .v-side .post-head, .v-side .answers { color: rgba(248, 236, 222, 0.76); }
      .v-side .post-head b { color: inherit; }
      .v-side .link { color: #E7CEB4; }
      .v-side .green { color: #A9C46C; }
      .v-side h2 { margin: 18px 0 8px; font-size: 15px; font-weight: 600; }
      .film { grid-column: 1 / -1; display: flex; gap: 3px; overflow-x: auto; scrollbar-width: none; padding: 8px 12px max(8px, env(safe-area-inset-bottom)); }
      .film::-webkit-scrollbar { display: none; }
      .film button { position: relative; flex: 0 0 auto; height: 52px; padding: 0; border: 0; background: rgba(248, 236, 222, 0.1); opacity: 0.6; cursor: pointer; overflow: hidden; }
      .film button:hover { opacity: 1; }
      .film button.on { opacity: 1; box-shadow: 0 0 0 3px var(--oppai-on-pic); }
      .film img { display: block; height: 100%; width: 100%; object-fit: cover; }
      .film .material-symbols-rounded { position: absolute; inset: 0; display: grid; place-items: center; font-size: 22px; color: #fff; text-shadow: 0 0 8px rgba(0, 0, 0, 0.8); }

      @media (max-width: 1000px) { .v-side { display: none; } }
      @media (max-width: 700px) {
        .boards { margin: 0 -14px; padding-inline: 14px; }
        .board { height: 44px; }
        .about { margin: 10px 0 12px; }
        .sorts { margin-left: -10px; flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; max-width: calc(100vw - 18px); }
        .text-btn { height: 44px; }
        .columns, .column { gap: 8px; }
        .card-body { padding: 9px 10px 11px; }
        .card-title { font-size: 15px; }
        .dock { width: calc(100% - 20px); bottom: calc(env(safe-area-inset-bottom) + 10px); }
        .dock .dock-field { height: 48px; }
        .v-bar { padding: 6px; }
        .v-btn .long { display: none; }
      }
      @media (orientation: landscape) and (max-height: 500px) { .film { display: none; } }
      @media (prefers-reduced-motion: reduce) { .card, .post { transition: none; } }
    `,
  ];

  connectedCallback() {
    super.connectedCallback();
    this.observer.observe(this);
    window.addEventListener("keydown", this.onKey, true);
    this.board = memory.board || this.boards[0]?.id || "gif";
    void this.loadBoard();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.observer.disconnect();
    window.removeEventListener("keydown", this.onKey, true);
    window.clearTimeout(this.litTimer);
  }

  updated(changed: Map<string, unknown>) {
    if (changed.has("open") && this.open) {
      const film = this.renderRoot.querySelector<HTMLElement>(".film");
      const on = film?.querySelector<HTMLElement>("button.on");
      if (film && on) film.scrollLeft = on.offsetLeft - (film.clientWidth - on.offsetWidth) / 2;
      // Opened rather than stepped along: the keys are the viewer's now.
      if (!changed.get("open")) this.renderRoot.querySelector<HTMLElement>(".viewer")?.focus({ preventScroll: true });
    }
    if (changed.has("board")) {
      this.renderRoot.querySelector(".board.on")?.scrollIntoView({ inline: "center", block: "nearest" });
    }
    if (["open", "files", "threads", "thread", "board"].some((k) => changed.has(k))) this.announce();
  }

  /** Tells the shell what is on screen, which is what she is shown when she is asked. */
  private announce() {
    this.dispatchEvent(new CustomEvent("browse-frame-changed", {
      detail: {
        items: (this.thread ? this.files : this.threads).slice(0, 16),
        focused: this.open,
        where: this.thread ? `4chan · ${this.thread.title}` : `4chan · /${this.board}/`,
      },
      bubbles: true,
      composed: true,
    }));
  }

  private get scroller(): HTMLElement | null {
    const host = (this.getRootNode() as ShadowRoot).host;
    return host?.closest("main") ?? null;
  }

  // ── Loading ────────────────────────────────────────────────────────────

  private async loadBoard() {
    const at = ++this.request;
    this.loading = true;
    this.error = "";
    memory.board = this.board;
    try {
      const { items } = await api.browseSource(SOURCE, { feed: this.board });
      if (at === this.request) this.threads = items ?? [];
    } catch (e) {
      if (at === this.request) this.error = e instanceof Error ? e.message : `Couldn’t load /${this.board}/`;
    } finally {
      if (at === this.request) this.loading = false;
    }
  }

  private pickBoard(id: string) {
    this.words = "";
    this.thread = null;
    this.open = null;
    if (id === this.board && this.threads.length) return;
    this.board = id;
    this.threads = [];
    this.scroller?.scrollTo({ top: 0 });
    void this.loadBoard();
  }

  private openThread(thread: SourceItem) {
    if (!this.thread) this.boardScroll = this.scroller?.scrollTop ?? 0;
    this.thread = thread;
    this.files = [];
    this.posts = [];
    this.words = "";
    this.filter = "all";
    this.half = "files";
    this.scroller?.scrollTo({ top: 0 });
    void this.loadThread();
  }

  private async loadThread() {
    const id = this.thread?.feedId;
    if (!id) return;
    this.threadLoading = true;
    this.threadError = "";
    // Two readings of one page: its files, and its posts. Either is worth having alone.
    const [files, posts] = await Promise.allSettled([api.browseSource(SOURCE, { feed: id }), api.sourceComments(SOURCE, id)]);
    if (this.thread?.feedId !== id) return;
    this.threadLoading = false;
    if (files.status === "fulfilled") this.files = files.value.items ?? [];
    if (posts.status === "fulfilled") {
      this.posts = posts.value.comments ?? [];
      memory.read.set(id, this.posts.length - 1);
      // Come at by its address, it has had no name until now.
      const op = this.posts[0];
      if (op && !this.thread.posted) {
        this.thread = { ...this.thread, title: op.subject || op.text.split("\n")[0].slice(0, 120) || this.thread.title, posted: op.time };
      }
    }
    if (files.status === "rejected" && posts.status === "rejected") {
      this.threadError = /404/.test(String(files.reason)) ? "This thread is gone. Threads are deleted when they fall off the board." : String((files.reason as Error)?.message ?? files.reason);
    }
  }

  private leaveThread = () => {
    this.thread = null;
    this.open = null;
    this.words = "";
    const back = this.boardScroll;
    // Reached by a link, with no board behind it yet.
    if (!this.threads.length) void this.loadBoard();
    void this.updateComplete.then(() => this.scroller?.scrollTo({ top: back }));
  };

  /** The box in the dock: a place to go if it names one, and otherwise what to look for,
   *  which has been happening since the first letter. */
  private submit = (e: Event) => {
    e.preventDefault();
    const place = parsePlace(this.words, this.boards.map((b) => b.id));
    if (!place) return;
    if (!place.thread) return this.pickBoard(place.board);
    const id = `${place.board}:t${place.thread}`;
    if (place.board !== this.board) {
      this.board = place.board;
      this.threads = [];
    }
    this.openThread({
      id, feedId: id, threadId: id, kind: "thread", thumbUrl: "", postNo: place.thread,
      title: `/${place.board}/ ${place.thread}`,
      pageUrl: `https://boards.4chan.org/${place.board}/thread/${place.thread}`,
    });
  };

  // ── Files ──────────────────────────────────────────────────────────────

  private get shown(): SourceItem[] {
    const words = this.words.trim();
    const text = new Map(words ? this.posts.map((p) => [p.no, p.text]) : []);
    return this.files.filter((f) =>
      (this.filter === "all" || (this.filter === "video") === (f.kind === "video"))
      && (!words || matches(words, f.title, f.postNo, text.get(f.postNo ?? 0))));
  }

  /** What the viewer goes along: the wall as it is filtered, unless the open file is not
   *  on it, having been opened from a post. */
  private get run(): SourceItem[] {
    const shown = this.shown;
    return !this.open || shown.some((f) => f.id === this.open!.id) ? shown : this.files;
  }

  private step(by: number) {
    const run = this.run;
    const next = run[run.findIndex((f) => f.id === this.open?.id) + by];
    if (!next) return;
    this.open = next;
    const after = run[run.indexOf(next) + by];
    if (after && after.kind !== "video" && after.mediaUrl) new Image().src = api.sourceStreamURL(after.mediaUrl);
  }

  private openPostFile(post: SourceComment) {
    this.open = this.files.find((f) => f.id === post.itemId) ?? {
      id: post.itemId ?? `post-${post.no}`, title: post.subject || `No. ${post.no}`, kind: post.kind ?? "image",
      thumbUrl: post.thumbUrl ?? "", mediaUrl: post.mediaUrl, postNo: post.no, threadId: this.thread?.threadId,
    };
  }

  private goToPost(no: number) {
    this.words = "";
    this.half = "posts";
    this.open = null;
    this.lit = no;
    window.clearTimeout(this.litTimer);
    this.litTimer = window.setTimeout(() => (this.lit = 0), 2200);
    void this.updateComplete.then(() => {
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      this.renderRoot.querySelector(`#p${no}`)?.scrollIntoView({ block: "center", behavior: still ? "auto" : "smooth" });
    });
  }

  /** Saves one file, or a whole thread's pictures as a comic. */
  private save(item: SourceItem) {
    if (this.saving) return;
    const whole = item.kind === "thread";
    this.saving = true;
    runDownload(item.title || "4chan", async (report) => {
      try {
        report(0.08);
        await api.saveFromSource(SOURCE, {
          itemId: whole ? item.id : undefined,
          mediaUrl: whole ? undefined : item.mediaUrl,
          pageUrl: item.pageUrl,
          title: item.title,
          kind: whole ? "comic" : item.kind,
          tags: item.tags,
        });
        report(1);
        this.dispatchEvent(new CustomEvent("imported", { bubbles: true, composed: true }));
      } finally {
        this.saving = false;
      }
    });
    mascotSay(whole ? "Saving the thread’s pictures as a comic." : "Saving it to your library.");
  }

  /** Before the shell's own keys, which would otherwise leave Browse on the first Escape. */
  private onKey = (e: KeyboardEvent) => {
    if (isTypingTarget(e) || e.ctrlKey || e.metaKey || e.altKey) return;
    const done = () => { e.preventDefault(); e.stopPropagation(); };
    if (this.open) {
      if (e.key === "Escape") { done(); this.open = null; }
      else if (e.key === "ArrowRight") { done(); this.step(1); }
      else if (e.key === "ArrowLeft") { done(); this.step(-1); }
      else if (e.key === "s") { done(); this.save(this.open); }
    } else if (this.thread && e.key === "Escape") { done(); this.leaveThread(); }
  };

  // ── Drawing ────────────────────────────────────────────────────────────

  private icon = (name: string) => html`<span aria-hidden="true" class="material-symbols-rounded">${name}</span>`;

  /** A post's words: greentext in green, and a quoted number as the way to that post. */
  private renderWords(text: string, links = true) {
    return text.split("\n").map((line) => {
      const green = line.startsWith(">") && !/^>>\d/.test(line);
      const parts = links ? line.split(/(>>\d+)/g) : [line];
      return html`<div class=${green ? "green" : ""}>${parts.map((part) => /^>>\d+$/.test(part) && links
        ? html`<button class="link" @click=${() => this.goToPost(Number(part.slice(2)))}>${part}</button>` : part)}</div>`;
    });
  }

  private renderBoards() {
    const listed = this.boards.some((b) => b.id === this.board);
    return html`<nav class="boards" aria-label="Boards">
      ${this.boards.map((b) => html`<button class="board ${b.id === this.board ? "on" : ""}" title=${b.label}
        aria-current=${b.id === this.board ? "page" : nothing} @click=${() => this.pickBoard(b.id)}>/${b.id}/</button>`)}
      ${listed || !this.board ? nothing : html`<button class="board on" aria-current="page">/${this.board}/</button>`}
    </nav>`;
  }

  private renderBoard() {
    const name = this.boards.find((b) => b.id === this.board)?.label.replace(/^\/\w+\/\s*[—-]\s*/, "") ?? `/${this.board}/`;
    const words = this.words.trim();
    const threads = sortThreads(this.threads, this.sort).filter((t) => !words || matches(words, t.title, t.text, t.postNo));
    return html`
      ${this.renderBoards()}
      <div class="about">
        <h1>${name}</h1>
        <span class="n" role="status">${this.loading && !this.threads.length ? "Loading…"
          : `${threads.length} ${threads.length === 1 ? "thread" : "threads"}${words ? ` with “${words}”` : ""}`}</span>
        <div class="sorts" role="group" aria-label="Order">
          ${BOARD_SORTS.map((s) => html`<button class="text-btn" title=${s.title} aria-pressed=${s.id === this.sort ? "true" : "false"}
            @click=${() => { this.sort = s.id; memory.sort = s.id; }}>${s.label}</button>`)}
          <button class="text-btn" title="Load the board again" aria-label="Refresh" ?disabled=${this.loading} @click=${() => void this.loadBoard()}>${this.icon("refresh")}</button>
        </div>
      </div>
      ${this.error ? this.renderEmpty(this.error, () => void this.loadBoard())
        : threads.length ? this.renderCards(threads)
        : this.loading ? nothing
        : this.renderEmpty(words ? `No thread on /${this.board}/ mentions “${words}”.` : "Nothing on this board.")}`;
  }

  private renderEmpty(text: string, again?: () => void) {
    return html`<div class="empty">${text}${again ? html`<div><button class="btn" @click=${again}>Try again</button></div>` : nothing}</div>`;
  }

  private renderCards(threads: SourceItem[]) {
    if (!this.wide) return nothing;
    const phone = this.wide < 600;
    const gap = phone ? 8 : 14;
    const columns = Math.max(2, Math.floor((this.wide + gap) / (phone ? 190 : 250)));
    const width = (this.wide - gap * (columns - 1)) / columns;
    // Near enough: the picture's height is known, and the words are counted into lines.
    const heights = threads.map((t) => {
      const { title, text } = threadWords(t);
      const lines = (s: string, size: number) => Math.ceil((s.length * size * 0.52) / (width - 26));
      return (t.thumbUrl ? width / this.cardRatio(t) : 0) + (title ? lines(title, 16) * 20 : 0) + Math.min(5, lines(text, 14)) * 20 + 60;
    });
    return html`<div class="columns">${dealColumns(heights, columns).map((column) =>
      html`<div class="column">${column.map((i) => this.renderCard(threads[i]))}</div>`)}</div>`;
  }

  /** Its own shape, but a screenshot of a whole conversation stops at twice as tall. */
  private cardRatio = (t: SourceItem) => Math.max(0.5, tileRatio({ kind: "image", width: t.width, height: t.height }));

  private renderCard(t: SourceItem) {
    const { title, text } = threadWords(t);
    const before = memory.read.get(t.feedId ?? t.id);
    const fresh = before === undefined ? 0 : Math.max(0, (t.replies ?? 0) - before);
    const last = ago(t.active || t.posted);
    return html`<button class="card ${before !== undefined && !fresh ? "read" : ""}" @click=${() => this.openThread(t)}>
      ${t.thumbUrl ? html`<img loading="lazy" style=${`--r:${this.cardRatio(t).toFixed(3)}`} src=${api.sourceStreamURL(t.thumbUrl)} alt="" />` : nothing}
      <span class="card-body">
        ${title ? html`<span class="card-title">${title}</span>` : nothing}
        ${text ? html`<span class="card-text ${title ? "" : "lead"}">${this.renderWords(text, false)}</span>` : nothing}
        <span class="card-foot">
          ${fresh ? html`<span class="fresh">${fresh} new</span>` : nothing}
          <span>${t.replies ?? 0} ${t.replies === 1 ? "reply" : "replies"}</span>
          <span>${t.count ?? 0} ${t.count === 1 ? "file" : "files"}</span>
          ${last ? html`<span title="Last post">${last}</span>` : nothing}
        </span>
      </span>
    </button>`;
  }

  private renderThread(thread: SourceItem) {
    const two = this.wide >= 900;
    const board = (thread.feedId ?? "").split(":")[0];
    const started = ago(thread.posted);
    const facts = [`/${board}/`,
      this.files.length ? `${this.files.length} ${this.files.length === 1 ? "file" : "files"}` : "",
      this.posts.length ? `${this.posts.length} ${this.posts.length === 1 ? "post" : "posts"}` : "",
      started ? `started ${started === "just now" ? started : `${started} ago`}` : ""].filter(Boolean).join(" · ");
    const half = (id: "files" | "posts", label: string, n: number) => html`<button class="word ${this.half === id ? "on" : ""}"
      aria-pressed=${this.half === id ? "true" : "false"} @click=${() => (this.half = id)}>${label}<sup>${n}</sup></button>`;
    return html`
      <div class="head">
        <button class="back" title="Back to the board (Esc)" aria-label=${`Back to /${board}/`} @click=${this.leaveThread}>${this.icon("arrow_back")}</button>
        <div class="head-words"><h1>${thread.title}</h1><span class="n">${facts}</span></div>
        <div class="acts">
          <button class="btn go" ?disabled=${this.saving || !this.files.some((f) => f.kind !== "video")} title="Keep its pictures in your library as one comic" @click=${() => this.save(thread)}>${this.icon("download")}Save thread</button>
          <button class="btn square" title="Load it again" aria-label="Refresh" ?disabled=${this.threadLoading} @click=${() => void this.loadThread()}>${this.icon("refresh")}</button>
          ${thread.pageUrl ? html`<a class="btn square" title="Open on 4chan" aria-label="Open on 4chan" target="_blank" rel="noopener noreferrer" href=${thread.pageUrl}>${this.icon("open_in_new")}</a>` : nothing}
        </div>
      </div>
      ${this.threadError ? this.renderEmpty(this.threadError, () => void this.loadThread())
        : this.threadLoading && !this.files.length && !this.posts.length ? this.renderEmpty("Opening the thread…")
        : html`
          ${two ? nothing : html`<div class="halves words">${half("files", "Files", this.files.length)}${half("posts", "Posts", this.posts.length)}</div>`}
          <div class="split ${two ? "two" : ""}">
            ${two || this.half === "files" ? this.renderFiles(two) : nothing}
            ${two || this.half === "posts" ? this.renderPosts() : nothing}
          </div>`}`;
  }

  private renderFiles(two: boolean) {
    const files = this.shown;
    const videos = this.files.filter((f) => f.kind === "video").length;
    const mixed = videos > 0 && videos < this.files.length;
    // The posts' share of the width, as the stylesheet has it.
    const width = two ? this.wide - 24 - Math.min(480, Math.max(340, this.wide * 0.34)) : this.wide;
    const rows = layoutWall(files.map((f) => tileRatio(f)), Math.floor(width), width < 600 ? 150 : 210);
    const tile = (f: SourceItem, height: number, full = true) => {
      const ratio = tileRatio(f);
      return html`<button class="file" title=${f.title} aria-label=${`${f.kind === "video" ? "Video" : "Picture"}: ${f.title}`}
        style=${full ? `flex:${(ratio * 10).toFixed(2)} 1 0;height:${height.toFixed(1)}px` : `width:${(ratio * height).toFixed(1)}px;height:${height.toFixed(1)}px`}
        @click=${() => (this.open = f)}>
        <img loading="lazy" src=${api.sourceStreamURL(f.thumbUrl)} alt="" />
        ${f.kind === "video" ? html`<span class="badge">Video</span>` : f.kind === "gif" ? html`<span class="badge">GIF</span>` : nothing}
      </button>`;
    };
    return html`<section aria-label="Files">
      ${mixed ? html`<div class="filters" role="group" aria-label="Which files">
        ${([["all", "All"], ["image", "Pictures"], ["video", "Videos"]] as const).map(([id, label]) =>
          html`<button class="text-btn" aria-pressed=${this.filter === id ? "true" : "false"} @click=${() => (this.filter = id)}>${label}</button>`)}
      </div>` : nothing}
      ${files.length ? html`<div class="wall">${rows.map((row) => row.block
        ? html`<div class="row" style=${row.block.side === "right" ? "flex-direction:row-reverse" : ""}>
            <div class="row" style=${`width:${row.block.heroWidth.toFixed(1)}px;flex-shrink:0`}>${tile(files[row.start], row.height)}</div>
            <div class="wall" style="flex:1;min-width:0">
              <div class="row">${files.slice(row.start + 1, row.block.split).map((f) => tile(f, row.block!.topHeight))}</div>
              <div class="row">${files.slice(row.block.split, row.end).map((f) => tile(f, row.block!.bottomHeight))}</div>
            </div>
          </div>`
        : html`<div class="row">${files.slice(row.start, row.end).map((f) => tile(f, row.height, row.full))}</div>`)}</div>`
        : this.renderEmpty(this.words.trim() ? `No file here matches “${this.words.trim()}”.` : "No files in this thread.")}
    </section>`;
  }

  private renderPosts() {
    const words = this.words.trim();
    const posts = words ? this.posts.filter((p) => matches(words, p.no, p.name, p.subject, p.text)) : this.posts;
    const back = answers(this.posts);
    return html`<section class="posts" aria-label="Posts">
      ${posts.length ? posts.map((p) => this.renderPost(p, back.get(p.no)))
        : this.renderEmpty(words ? `No post mentions “${words}”.` : "No posts.")}
    </section>`;
  }

  private renderPost(p: SourceComment, back: number[] = [], shot = true) {
    return html`<article class="post ${this.lit === p.no ? "lit" : ""}" id=${`p${p.no}`}>
      <div class="post-head">
        ${p.name && p.name !== "Anonymous" ? html`<b>${p.name}</b>` : nothing}
        ${p.op ? html`<b>Started it</b>` : nothing}
        <span>${p.no}</span><span title=${new Date(p.time * 1000).toLocaleString()}>${ago(p.time)}</span>
      </div>
      ${p.subject ? html`<div class="post-sub">${p.subject}</div>` : nothing}
      ${p.text || (shot && p.thumbUrl) ? html`<div class="post-body">
        ${shot && p.thumbUrl ? html`<button class="shot" aria-label=${p.kind === "video" ? "Play its video" : "Open its picture"} @click=${() => this.openPostFile(p)}>
          <img loading="lazy" src=${api.sourceStreamURL(p.thumbUrl)} alt="" />${p.kind === "video" ? html`<span class="badge">Video</span>` : nothing}</button>` : nothing}
        ${this.renderWords(p.text)}</div>` : nothing}
      ${back.length ? html`<div class="answers">Answered by ${back.map((no) => html`<button class="link" @click=${() => this.goToPost(no)}>${no}</button>`)}</div>` : nothing}
    </article>`;
  }

  private renderViewer(item: SourceItem) {
    const run = this.run;
    const at = run.findIndex((f) => f.id === item.id);
    const post = this.posts.find((p) => p.no === item.postNo);
    const back = answers(this.posts);
    const replies = (back.get(item.postNo ?? 0) ?? []).flatMap((no) => this.posts.filter((p) => p.no === no));
    const src = api.sourceStreamURL(item.mediaUrl ?? item.thumbUrl);
    return html`<div class="viewer" role="dialog" aria-modal="true" aria-label=${item.title} tabindex="-1">
      <div class="v-bar">
        <button class="v-btn" title="Close (Esc)" aria-label="Close" @click=${() => (this.open = null)}>${this.icon("close")}</button>
        <span class="name">${item.title}</span>
        ${at >= 0 ? html`<span class="n">${at + 1} of ${run.length}</span>` : nothing}
        <button class="v-btn" title="Previous (←)" aria-label="Previous" ?disabled=${at <= 0} @click=${() => this.step(-1)}>${this.icon("chevron_left")}</button>
        <button class="v-btn" title="Next (→)" aria-label="Next" ?disabled=${at < 0 || at >= run.length - 1} @click=${() => this.step(1)}>${this.icon("chevron_right")}</button>
        ${post ? html`<button class="v-btn" title="Go to its post" aria-label="Go to its post" @click=${() => this.goToPost(post.no)}>${this.icon("forum")}</button>` : nothing}
        <button class="v-btn" title="Save to your library (s)" aria-label="Save to your library" ?disabled=${this.saving} @click=${() => this.save(item)}>${this.icon("download")}<span class="long">Save</span></button>
      </div>
      <div class="v-stage">
        ${item.kind === "video"
          ? html`<video src=${src} poster=${api.sourceStreamURL(item.thumbUrl)} controls autoplay loop playsinline></video>`
          : html`<img src=${src} alt=${item.title} />`}
      </div>
      ${post && (post.text || replies.length) ? html`<aside class="v-side" aria-label="Its post">
        ${this.renderPost(post, [], false)}
        ${replies.length ? html`<h2>${replies.length === 1 ? "An answer" : `${replies.length} answers`}</h2>${replies.map((p) => this.renderPost(p, back.get(p.no)))}` : nothing}
      </aside>` : nothing}
      ${run.length > 1 ? html`<div class="film">${run.map((f) => html`<button class=${f.id === item.id ? "on" : ""} title=${f.title} aria-label=${f.title}
        aria-current=${f.id === item.id ? "true" : nothing} style=${`width:${Math.round(52 * Math.min(1.8, Math.max(0.6, tileRatio(f))))}px`} @click=${() => (this.open = f)}>
        <img loading="lazy" src=${api.sourceStreamURL(f.thumbUrl)} alt="" />${f.kind === "video" ? html`<span class="material-symbols-rounded fill-icon">play_arrow</span>` : nothing}</button>`)}</div>` : nothing}
    </div>`;
  }

  render() {
    const place = this.thread ? null : parsePlace(this.words, this.boards.map((b) => b.id));
    const ask = this.thread ? "Search this thread" : `Search /${this.board}/, or paste a thread’s link`;
    return html`
      ${this.thread ? this.renderThread(this.thread) : this.renderBoard()}
      <form class="dock" @submit=${this.submit}>
        <oppai-dock-nav active="browse"></oppai-dock-nav>
        <div class="dock-field">
          ${this.icon("search")}
          <input type="search" enterkeyhint=${place ? "go" : "search"} autocapitalize="off" autocomplete="off" spellcheck="false"
            aria-label=${ask} placeholder=${ask} .value=${this.words}
            @input=${(e: Event) => (this.words = (e.target as HTMLInputElement).value)} />
        </div>
        ${place ? html`<button class="dock-go" type="submit">Open ${place.thread ? "thread" : `/${place.board}/`}</button>` : nothing}
      </form>
      ${this.open ? this.renderViewer(this.open) : nothing}`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "oppai-fourchan": OppaiFourchan;
  }
}
