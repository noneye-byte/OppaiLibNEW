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

const SPEEDS = [1, 1.25, 1.5, 2, 0.5, 0.75];

/**
 * The viewer's dock while a video is open: its timeline, with play, time, speed, sound
 * and full screen, and the way round the app in the `nav` slot.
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

  @state() private at = 0;
  @state() private length = 0;
  @state() private paused = true;
  @state() private muted = false;
  @state() private volume = 1;
  @state() private rate = 1;
  private video: HTMLVideoElement | null = null;

  static styles = [
    iconStyles,
    dockStyles,
    css`
      :host { display: block; }
      .dock { display: grid; gap: 8px; }
      .track {
        position: relative;
        height: 38px;
        border-radius: 12px;
        overflow: hidden;
        background: color-mix(in srgb, var(--oppai-dock) 72%, var(--oppai-dock-ink));
      }
      .played { position: absolute; inset: 0 auto 0 0; background: var(--oppai-dock-on); }
      .needle { position: absolute; top: 0; bottom: 0; width: 4px; margin-left: -2px; background: var(--oppai-field); }
      .mark { position: absolute; top: 0; width: 4px; height: 45%; margin-left: -2px; background: var(--oppai-field); }
      .mark.soft { top: auto; bottom: 0; height: 28%; opacity: 0.8; }
      /* The real control, laid over the drawing: a range is draggable, keyed and named
         for free, and none of those is worth rebuilding on a div. */
      input[type="range"] { cursor: pointer; }
      .track input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; }
      .track:has(input:focus-visible) { outline: 3px solid var(--oppai-dock-ink); outline-offset: 2px; }
      .controls { display: flex; align-items: center; gap: 6px; min-width: 0; }
      .play { width: 58px; height: 44px; padding: 0; }
      .play .material-symbols-rounded { font-size: 26px; }
      .time { padding: 0 8px; font-size: 16px; font-weight: 500; white-space: nowrap; font-variant-numeric: tabular-nums; }
      .time b { font-weight: 700; }
      .gap { flex: 1; }
      .square { width: 44px; padding: 0; }
      .vol { width: 84px; accent-color: var(--oppai-dock-on); }
      ::slotted([slot="extra"]) { flex-shrink: 0; }
      @media (max-width: 1100px) { .vol { display: none; } }
      @media (max-width: 700px) {
        .controls { flex-wrap: wrap; justify-content: space-between; }
        .controls ::slotted([slot="nav"]) { order: 9; flex: 1 0 100%; }
        .gap { display: none; }
        .play { width: 50px; }
        .dock-chip { padding: 0 10px; }
      }
    `,
  ];

  disconnectedCallback() {
    super.disconnectedCallback();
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
    if (v.paused) void v.play().catch(() => {});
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

  private nextSpeed = () => {
    if (!this.video) return;
    this.video.playbackRate = SPEEDS[(SPEEDS.indexOf(this.rate) + 1) % SPEEDS.length];
  };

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
    return html`<div class="dock">
      <div class="track">
        <span class="played" style=${`width:${share(this.at)}`}></span>
        ${this.marks.map((m) => html`<span class="mark ${m.soft ? "soft" : ""}" style=${`left:${share(m.at)}`}></span>`)}
        <span class="needle" style=${`left:${share(this.at)}`}></span>
        <input type="range" min="0" max=${length || 1} step="0.1" .value=${String(this.at)}
          aria-label="Position" aria-valuetext=${`${clock(this.at)} of ${clock(length)}`}
          @input=${(e: Event) => { if (this.video) this.video.currentTime = Number((e.target as HTMLInputElement).value); }} />
      </div>
      <div class="controls">
        <slot name="nav"></slot>
        <button class="dock-go play" title=${this.paused ? "Play (space)" : "Pause (space)"} aria-label=${this.paused ? "Play" : "Pause"} @click=${this.toggle}>
          <span aria-hidden="true" class="material-symbols-rounded fill-icon">${this.paused ? "play_arrow" : "pause"}</span>
        </button>
        <span class="time"><b>${clock(this.at)}</b>${length ? html` of ${clock(length)}` : nothing}</span>
        <span class="gap"></span>
        <slot name="extra"></slot>
        <button class="dock-chip" title="Playback speed" aria-label=${`Speed, ${this.rate} times`} @click=${this.nextSpeed}>${this.rate}×</button>
        <button class="dock-chip square" title=${this.muted ? "Sound on (m)" : "Mute (m)"} aria-label=${this.muted ? "Sound on" : "Mute"} @click=${this.toggleMute}>
          <span aria-hidden="true" class="material-symbols-rounded">${this.muted ? "volume_off" : "volume_up"}</span>
        </button>
        <input class="vol" type="range" min="0" max="1" step="0.05" aria-label="Volume" .value=${String(this.muted ? 0 : this.volume)}
          @input=${(e: Event) => { if (this.video) { this.video.volume = Number((e.target as HTMLInputElement).value); this.video.muted = false; } }} />
        <button class="dock-chip square" title="Full screen (f)" aria-label="Full screen" @click=${this.fullscreen}>
          <span aria-hidden="true" class="material-symbols-rounded">fullscreen</span>
        </button>
      </div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "oppai-player-dock": OppaiPlayerDock;
  }
}
