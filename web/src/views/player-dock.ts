import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { iconStyles } from "../theme.js";
import { formatMoment } from "../chat-links.js";
import { dockStyles } from "./dock.js";

/** Something to show on the timeline: a moment you marked, or one a tag was seen at. */
export interface TimelineMark {
  at: number;
  label: string;
  /** A tag's sightings are lighter than your own marks. */
  soft?: boolean;
}

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];

/**
 * The viewer's dock while a video is open, on one thin line: before, play, next, the
 * timeline between its two times, sound and full screen. What is used once in a while
 * (speed, marking a moment, watching with her, the slideshow) is behind the last button,
 * in the `extra` slot, and the videos either side are a row it opens, in `queue`.
 *
 * It was two rows of large buttons with the way round the app among them, and on a phone
 * four, which took a quarter of the screen from the film. The screen's own header already
 * goes back and home.
 *
 * An element of its own because it changes four times a second. Kept in the viewer, the
 * clock would re-render the tags, the moments and both strips with every tick.
 *
 * It drives the <video> it is handed rather than owning one, so the viewer's own
 * handlers (resume, watching together, the slideshow) stay where they are. Full screen
 * is the browser's, with the browser's controls: this bar is not on that screen.
 */
@customElement("oppai-player-dock")
export class OppaiPlayerDock extends LitElement {
  @property({ attribute: false }) marks: TimelineMark[] = [];
  /** The library's figure, until the file has said its own. */
  @property({ type: Number }) expected = 0;
  /** Whether there is one before this in the list, and one after. */
  @property({ type: Boolean }) hasPrevious = false;
  @property({ type: Boolean }) hasNext = false;
  /** Whether there is a row of the videos either side to open, and whether it is. */
  @property({ type: Boolean }) queued = false;
  @property({ type: Boolean }) queueOpen = false;

  @state() private at = 0;
  @state() private length = 0;
  @state() private paused = true;
  @state() private muted = false;
  @state() private volume = 1;
  @state() private rate = 1;
  @state() private more = false;
  private video: HTMLVideoElement | null = null;

  static styles = [
    iconStyles,
    dockStyles,
    css`
      :host { display: block; position: relative; }
      .dock { display: block; padding: 4px; border-radius: 14px; }
      .line { display: flex; align-items: center; gap: 2px; min-width: 0; }
      .b {
        flex-shrink: 0;
        width: 40px;
        height: 40px;
        display: grid;
        place-items: center;
        padding: 0;
        border: 0;
        border-radius: 10px;
        background: none;
        color: var(--oppai-dock-ink);
        cursor: pointer;
        transition: background 0.15s ease;
      }
      .b .material-symbols-rounded { font-size: 23px; }
      .b:hover { background: var(--oppai-dock-hover); }
      .b[aria-expanded="true"] { background: var(--oppai-dock-on); color: var(--oppai-dock-on-ink); }
      .b:disabled { opacity: 0.35; cursor: default; background: none; }
      .b.play .material-symbols-rounded { font-size: 28px; }
      .time { flex-shrink: 0; min-width: 40px; font-size: 14px; font-weight: 600; text-align: center; white-space: nowrap; font-variant-numeric: tabular-nums; }
      /* A thin line in a tall box: it is drawn slight and pressed easily. */
      .track { position: relative; flex: 1; min-width: 60px; height: 40px; margin: 0 8px; }
      .rail, .played { position: absolute; left: 0; top: 50%; height: 6px; margin-top: -3px; border-radius: 3px; }
      .rail { right: 0; background: color-mix(in srgb, var(--oppai-dock) 66%, var(--oppai-dock-ink)); }
      .played { background: var(--oppai-dock-ink); }
      .needle { position: absolute; top: 50%; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%; background: var(--oppai-dock-ink); }
      .mark { position: absolute; top: 50%; width: 3px; height: 16px; margin: -8px 0 0 -1px; border-radius: 1px; background: var(--oppai-dock-ink); }
      .mark.soft { height: 10px; margin-top: 4px; opacity: 0.7; }
      /* The real control, laid over the drawing: a range is draggable, keyed and named
         for free, and none of those is worth rebuilding on a div. */
      input[type="range"] { cursor: pointer; }
      .track input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; }
      .track:has(input:focus-visible) { outline: 3px solid var(--oppai-dock-ink); outline-offset: -4px; border-radius: 10px; }
      /* The volume is there while the speaker is pointed at, or tabbed to. */
      .sound { display: flex; align-items: center; }
      .vol { width: 0; min-width: 0; margin: 0; opacity: 0; accent-color: var(--oppai-dock-ink); transition: width 0.18s ease, opacity 0.18s ease; }
      .sound:hover .vol, .vol:focus-visible { width: 76px; margin: 0 8px 0 2px; opacity: 1; }
      .queue { padding: 2px 2px 6px; }
      .menu {
        position: absolute;
        right: 0;
        bottom: calc(100% + 8px);
        z-index: 3;
        box-sizing: border-box;
        width: min(300px, 100%);
        display: grid;
        gap: 4px;
        padding: 8px;
        border-radius: 16px;
        background: var(--oppai-dock);
        color: var(--oppai-dock-ink);
        box-shadow: 0 16px 44px rgba(20, 8, 5, 0.42);
      }
      /* Clear of the button that floats over the corner of every screen. */
      @media (max-width: 1240px) { .menu { right: 62px; width: min(300px, calc(100% - 62px)); } }
      .menu[hidden], .queue[hidden] { display: none; }
      .speeds { display: flex; gap: 4px; }
      .speeds .dock-chip { flex: 1; height: 38px; padding: 0; font-size: 14px; border-radius: 10px; }
      .menu-label { padding: 2px 6px 0; font-size: 13px; font-weight: 600; }
      /* On a phone the timeline has a line to itself, and the buttons one under it. */
      @media (max-width: 700px) {
        .line { flex-wrap: wrap; justify-content: space-between; }
        .track { order: -1; flex: 1 0 calc(100% - 120px); height: 30px; margin: 0 6px; }
        .time.at { order: -2; }
        .time.of { order: -1; }
        .time { min-width: 44px; }
        .b { width: 46px; }
        .sound .vol { display: none; }
      }
      @media (hover: none) { .sound:hover .vol { width: 0; margin: 0; opacity: 0; } }
      @media (prefers-reduced-motion: reduce) { .vol, .b { transition: none; } }
    `,
  ];

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener("pointerdown", this.onOutside, true);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener("pointerdown", this.onOutside, true);
    this.attach(null);
  }

  /** Follows a video, or lets go of the one it had. */
  attach(video: HTMLVideoElement | null) {
    if (video === this.video) return;
    const events = ["timeupdate", "seeking", "play", "pause", "volumechange", "ratechange", "durationchange", "loadedmetadata", "emptied"];
    for (const e of events) this.video?.removeEventListener(e, this.read);
    this.video?.removeEventListener("click", this.toggle);
    this.video?.removeEventListener("dblclick", this.fullscreen);
    this.video?.removeEventListener("fullscreenchange", this.onFullscreen);
    this.video = video;
    if (!video) return;
    for (const e of events) video.addEventListener(e, this.read);
    video.addEventListener("click", this.toggle);
    video.addEventListener("dblclick", this.fullscreen);
    video.addEventListener("fullscreenchange", this.onFullscreen);
    this.read();
  }

  private read = () => {
    const v = this.video;
    if (!v) return;
    this.at = v.currentTime;
    // A stream still being indexed reports Infinity.
    this.length = Number.isFinite(v.duration) && v.duration > 0 ? v.duration : this.expected;
    this.paused = v.paused;
    this.muted = v.muted || v.volume === 0;
    this.volume = v.volume;
    this.rate = v.playbackRate;
  };

  private toggle = () => {
    const v = this.video;
    // In full screen the browser's own controls answer the click.
    if (!v || v.controls) return;
    // One that failed has nothing left to play: whoever owns it opens it again.
    if (v.error) this.dispatchEvent(new CustomEvent("again"));
    else if (v.paused) void v.play().catch(() => {});
    else v.pause();
  };

  private fullscreen = () => {
    const v = this.video as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!v) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else if (v.requestFullscreen) void v.requestFullscreen().catch(() => {});
    else v.webkitEnterFullscreen?.(); // an iPhone, where only the video itself can
  };

  /** The browser's controls belong to full screen and nowhere else. */
  private onFullscreen = () => {
    const v = this.video;
    // Asked of the shadow root the video is in: to the document, the thing on the whole
    // screen is the outermost host.
    if (v) v.controls = (v.getRootNode() as ShadowRoot | Document).fullscreenElement === v;
  };

  private onOutside = (e: Event) => {
    if (this.more && !e.composedPath().includes(this)) this.more = false;
  };

  private say(name: "step" | "queue", detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail }));
  }

  private toggleMute = () => {
    const v = this.video;
    if (!v) return;
    // Dragged to nothing, the button brings it back to something.
    if (v.volume === 0) { v.volume = 0.6; v.muted = false; }
    else v.muted = !v.muted;
  };

  render() {
    const length = this.length || this.expected;
    const share = (t: number) => `${length > 0 ? Math.min(100, Math.max(0, (t / length) * 100)).toFixed(3) : 0}%`;
    const clock = (t: number) => formatMoment(Math.floor(t));
    const button = (icon: string, label: string, press: () => void, opts: { cls?: string; off?: boolean; open?: boolean; fill?: boolean } = {}) =>
      html`<button class="b ${opts.cls ?? ""}" title=${label} aria-label=${label.replace(/ \(.*\)$/, "")} ?disabled=${opts.off ?? false}
        aria-expanded=${opts.open === undefined ? nothing : opts.open ? "true" : "false"} @click=${press}>
        <span aria-hidden="true" class="material-symbols-rounded ${opts.fill ? "fill-icon" : ""}">${icon}</span>
      </button>`;
    return html`
      <div class="menu" ?hidden=${!this.more} @keydown=${(e: KeyboardEvent) => { if (e.key === "Escape") { e.stopPropagation(); this.more = false; } }}>
        <slot name="extra"></slot>
        <span class="menu-label">Speed</span>
        <div class="speeds" role="group" aria-label="Speed">
          ${SPEEDS.map((r) => html`<button class="dock-chip" aria-pressed=${r === this.rate ? "true" : "false"}
            @click=${() => { if (this.video) this.video.playbackRate = r; }}>${r}×</button>`)}
        </div>
      </div>
      <div class="dock">
        <div class="queue" ?hidden=${!this.queueOpen || !this.queued}><slot name="queue"></slot></div>
        <div class="line">
          ${button("skip_previous", "Previous (←)", () => this.say("step", -1), { off: !this.hasPrevious, fill: true })}
          ${button(this.paused ? "play_arrow" : "pause", this.paused ? "Play (space)" : "Pause (space)", this.toggle, { cls: "play", fill: true })}
          ${button("skip_next", "Next (→)", () => this.say("step", 1), { off: !this.hasNext, fill: true })}
          <span class="time at">${clock(this.at)}</span>
          <div class="track">
            <span class="rail"></span>
            <span class="played" style=${`width:${share(this.at)}`}></span>
            ${this.marks.map((m) => html`<span class="mark ${m.soft ? "soft" : ""}" style=${`left:${share(m.at)}`}></span>`)}
            <span class="needle" style=${`left:${share(this.at)}`}></span>
            <input type="range" min="0" max=${length || 1} step="0.1" .value=${String(this.at)}
              aria-label="Position" aria-valuetext=${`${clock(this.at)} of ${clock(length)}`}
              @input=${(e: Event) => { if (this.video) this.video.currentTime = Number((e.target as HTMLInputElement).value); }} />
          </div>
          <span class="time of">${length ? clock(length) : ""}</span>
          <span class="sound">
            ${button(this.muted ? "volume_off" : "volume_up", this.muted ? "Sound on (m)" : "Mute (m)", this.toggleMute)}
            <input class="vol" type="range" min="0" max="1" step="0.05" aria-label="Volume" .value=${String(this.muted ? 0 : this.volume)}
              @input=${(e: Event) => { if (this.video) { this.video.volume = Number((e.target as HTMLInputElement).value); this.video.muted = false; } }} />
          </span>
          ${this.queued ? button("view_carousel", this.queueOpen ? "Hide what is next" : "Show what is next", () => this.say("queue"), { open: this.queueOpen }) : nothing}
          ${button("more_horiz", "More", () => (this.more = !this.more), { open: this.more })}
          ${button("fullscreen", "Full screen (f)", this.fullscreen)}
        </div>
      </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "oppai-player-dock": OppaiPlayerDock;
  }
}
