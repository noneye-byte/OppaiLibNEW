import { LitElement, html, css, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { iconStyles } from "../theme.js";
import { api } from "../api.js";
import {
  PIXELATE_MAX, PIXELATE_MIN, PIXELATE_PALETTES, pixelateFileName, pixelateOutput, previewZoom, readPixelateOptions,
  type PixelateOptions,
} from "../pixelate-form.js";

/** What the dialog last used, so the next picture starts from it. A convenience: a
    browser that keeps nothing starts from the defaults every time. */
const OPTIONS_KEY = "oppai.pixelate";

/** How long the controls hold still before the preview is redrawn: a slider dragged
    across sends one request, not thirty. */
const PREVIEW_DELAY = 220;

/**
 * Pixelate: a gallery picture tried as pixel art before it is kept.
 *
 * The preview is the server's (pixelart, the same code a pixel-art run goes through),
 * not a canvas imitation of it, so what is shown is what is kept. It is drawn at a
 * whole number of screen pixels a pixel wherever it fits, so cells read as cells.
 */
@customElement("oppai-pixelate")
export class OppaiPixelate extends LitElement {
  /** The gallery picture, by name. */
  @property() name = "";
  /** What the gallery calls it: the dialog's title and the download's name. */
  @property() label = "";
  @property({ type: Number }) width = 0;
  @property({ type: Number }) height = 0;
  /** Whether a copy can be filed beside it: not in InvokeAI's gallery. */
  @property({ type: Boolean }) canKeep = true;

  @state() private opts: PixelateOptions = readStored();
  @state() private previewURL = "";
  @state() private loading = false;
  @state() private error = "";
  @state() private keeping = false;
  @state() private box = { width: 480, height: 480 };

  private timer: ReturnType<typeof setTimeout> | undefined;
  private inflight: AbortController | null = null;
  private blob: Blob | null = null;
  private resize?: ResizeObserver;
  private readonly onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") this.close();
  };
  /** A click on the dim around the dialog closes it; the dialog's own stop here. */
  private readonly onBackdrop = () => this.close();

  static styles = [iconStyles, css`
    :host { position: fixed; inset: 0; z-index: 80; display: grid; place-items: center; background: rgba(4, 4, 8, 0.72); }
    .dialog {
      width: min(1100px, calc(100vw - 32px)); height: min(760px, calc(100vh - 32px)); display: grid;
      grid-template-columns: minmax(0, 1fr) 300px; background: var(--oppai-surface); color: var(--oppai-text);
      border: 1px solid var(--oppai-border); border-radius: 14px; overflow: hidden;
    }
    .stage { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 1px; background: var(--oppai-border); min-height: 0; }
    .pane { position: relative; display: grid; place-items: center; background: rgb(8, 8, 12) repeating-conic-gradient(#16161c 0 25%, #101015 0 50%) 0 0 / 16px 16px; overflow: hidden; min-height: 0; }
    .pane img { display: block; max-width: none; }
    .pane .orig { max-width: 100%; max-height: 100%; object-fit: contain; }
    .pane .result { image-rendering: pixelated; }
    .tag { position: absolute; top: 8px; left: 8px; padding: 2px 8px; border-radius: 999px; font-size: 12px; background: rgba(0, 0, 0, 0.6); color: #fff; }
    .busy { position: absolute; bottom: 8px; right: 8px; font-size: 12px; color: var(--oppai-text-muted); }
    aside { display: flex; flex-direction: column; gap: 16px; padding: 18px; overflow-y: auto; min-height: 0; }
    h2 { margin: 0; font-size: 16px; font-weight: 600; display: flex; align-items: center; gap: 8px; }
    h2 span.t { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .x { background: none; border: 0; color: var(--oppai-text-muted); cursor: pointer; padding: 4px; border-radius: 8px; }
    .x:hover { color: var(--oppai-text); background: var(--oppai-surface-2); }
    label.k { display: flex; justify-content: space-between; font-size: 12px; color: var(--oppai-text-muted); margin-bottom: 6px; }
    label.k b { color: var(--oppai-text); font-weight: 600; }
    input[type="range"] { width: 100%; accent-color: var(--oppai-primary); }
    select { width: 100%; padding: 8px; border-radius: 8px; background: var(--oppai-surface-2); color: var(--oppai-text); border: 1px solid var(--oppai-border); font: inherit; }
    .switch { display: flex; gap: 10px; align-items: flex-start; font-size: 14px; cursor: pointer; }
    .switch input { margin-top: 3px; accent-color: var(--oppai-primary); }
    .switch small { display: block; color: var(--oppai-text-muted); font-size: 12px; margin-top: 2px; }
    .out { font-size: 13px; color: var(--oppai-text-muted); line-height: 1.5; }
    .out b { color: var(--oppai-text); font-weight: 600; }
    .err { font-size: 13px; color: var(--oppai-accent); }
    .actions { margin-top: auto; display: flex; flex-direction: column; gap: 8px; }
    .actions button {
      display: flex; align-items: center; justify-content: center; gap: 8px; padding: 10px 12px; border-radius: 10px;
      border: 1px solid var(--oppai-border-strong); background: var(--oppai-surface-2); color: var(--oppai-text); font: inherit; cursor: pointer;
    }
    .actions button.primary { background: var(--oppai-primary); border-color: var(--oppai-primary); color: var(--oppai-on-primary); }
    .actions button:disabled { opacity: 0.5; cursor: default; }
    .actions .material-symbols-rounded { font-size: 18px; }
    @media (max-width: 760px) {
      :host { place-items: stretch; }
      .dialog { width: 100vw; height: 100vh; border-radius: 0; border: 0; grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr) auto; }
      .stage { grid-template-columns: minmax(0, 1fr); }
      .pane.original { display: none; }
      aside { padding: 16px; max-height: 50vh; }
    }
  `];

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener("keydown", this.onKey);
    this.addEventListener("click", this.onBackdrop);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener("keydown", this.onKey);
    this.removeEventListener("click", this.onBackdrop);
    clearTimeout(this.timer);
    this.inflight?.abort();
    this.resize?.disconnect();
    if (this.previewURL) URL.revokeObjectURL(this.previewURL);
  }

  firstUpdated() {
    const pane = this.renderRoot.querySelector(".pane.result-pane");
    if (pane && "ResizeObserver" in window) {
      this.resize = new ResizeObserver(([entry]) => {
        const r = entry.contentRect;
        if (r.width > 0 && r.height > 0) this.box = { width: r.width - 16, height: r.height - 16 };
      });
      this.resize.observe(pane);
    }
  }

  protected updated(changed: PropertyValues) {
    if (changed.has("name")) this.schedulePreview(0);
    else if (changed.has("opts")) this.schedulePreview(PREVIEW_DELAY);
  }

  private set(patch: Partial<PixelateOptions>) {
    this.opts = { ...this.opts, ...patch };
    try {
      localStorage.setItem(OPTIONS_KEY, JSON.stringify(this.opts));
    } catch { /* a browser that keeps nothing */ }
  }

  private schedulePreview(delay: number) {
    clearTimeout(this.timer);
    if (!this.name) return;
    this.timer = setTimeout(() => void this.loadPreview(), delay);
  }

  private async loadPreview() {
    this.inflight?.abort();
    const ctl = new AbortController();
    this.inflight = ctl;
    this.loading = true;
    this.error = "";
    try {
      const blob = await api.pixelatePreview({ name: this.name, ...this.opts }, ctl.signal);
      if (ctl.signal.aborted) return;
      if (this.previewURL) URL.revokeObjectURL(this.previewURL);
      this.blob = blob;
      this.previewURL = URL.createObjectURL(blob);
    } catch (e) {
      if (ctl.signal.aborted || (e as Error)?.name === "AbortError") return;
      this.error = (e as Error)?.message || "The preview could not be drawn.";
    } finally {
      if (this.inflight === ctl) {
        this.inflight = null;
        this.loading = false;
      }
    }
  }

  private download() {
    if (!this.blob) return;
    const a = document.createElement("a");
    a.href = this.previewURL;
    a.download = pixelateFileName(this.label || `picture ${this.name}`, this.opts);
    a.click();
  }

  private async keep() {
    this.keeping = true;
    this.error = "";
    try {
      const kept = await api.pixelatePicture({ name: this.name, ...this.opts });
      this.dispatchEvent(new CustomEvent("pixelated", { detail: kept, bubbles: true, composed: true }));
      this.close();
    } catch (e) {
      this.error = (e as Error)?.message || "It could not be kept.";
    } finally {
      this.keeping = false;
    }
  }

  private close() {
    this.dispatchEvent(new CustomEvent("close"));
  }

  render() {
    const out = pixelateOutput(this.width, this.height, this.opts);
    const zoom = previewZoom(out.width, out.height, this.box.width, this.box.height);
    const o = this.opts;
    return html`<div class="dialog" role="dialog" aria-label=${`Pixelate ${this.label}`} @click=${(e: Event) => e.stopPropagation()}>
      <div class="stage">
        <div class="pane original">
          <span class="tag">Original</span>
          <img class="orig" src=${api.galleryFullURL(this.name)} alt="" />
        </div>
        <div class="pane result-pane">
          <span class="tag">Pixel art${zoom >= 2 ? ` · ${zoom}×` : ""}</span>
          ${this.previewURL ? html`<img class="result" src=${this.previewURL} alt="The picture as pixel art"
            width=${Math.max(1, Math.round(out.width * zoom))} height=${Math.max(1, Math.round(out.height * zoom))} />` : nothing}
          ${this.loading ? html`<span class="busy">Drawing…</span>` : nothing}
        </div>
      </div>
      <aside>
        <h2><span class="material-symbols-rounded">grid_view</span><span class="t">Pixelate</span>
          <button class="x" title="Close (Esc)" @click=${() => this.close()}><span class="material-symbols-rounded">close</span></button></h2>
        <div>
          <label class="k" for="size">Cell size <b>${o.size} px</b></label>
          <input id="size" type="range" min=${PIXELATE_MIN} max=${PIXELATE_MAX} step="1" .value=${String(o.size)}
            @input=${(e: Event) => this.set({ size: Number((e.target as HTMLInputElement).value) })} />
        </div>
        <div>
          <label class="k" for="palette">Colours</label>
          <select id="palette" @change=${(e: Event) => this.set({ palette: Number((e.target as HTMLSelectElement).value) })}>
            ${PIXELATE_PALETTES.map((p) => html`<option value=${p} ?selected=${p === o.palette}>${p ? `${p} colours` : "Any colours"}</option>`)}
          </select>
        </div>
        <label class="switch"><input type="checkbox" .checked=${o.crisp} @change=${(e: Event) => this.set({ crisp: (e.target as HTMLInputElement).checked })} />
          <span>Crisp cells<small>Each cell takes its commonest colour, so edges stay sharp; off averages them, which keeps lines thinner than a cell.</small></span></label>
        <label class="switch"><input type="checkbox" .checked=${o.cells} @change=${(e: Event) => this.set({ cells: (e.target as HTMLInputElement).checked })} />
          <span>One pixel per cell<small>The sprite's true size, for a sheet or a game, instead of blown back up to the picture's.</small></span></label>
        <div class="out">
          <b>${out.cols} × ${out.rows}</b> cells${o.cells ? nothing : html`, kept at <b>${out.width} × ${out.height}</b>`}
        </div>
        ${this.error ? html`<div class="err" role="alert">${this.error}</div>` : nothing}
        <div class="actions">
          ${this.canKeep ? html`<button class="primary" ?disabled=${this.keeping || !this.previewURL} @click=${() => void this.keep()}
            title="Keep the pixel-art copy in the gallery, beside the original">
            <span class="material-symbols-rounded">check</span>${this.keeping ? "Keeping…" : "Keep in gallery"}</button>` : nothing}
          <button ?disabled=${!this.blob} @click=${() => this.download()} title="Save the pixel-art PNG to this device">
            <span class="material-symbols-rounded">download</span>Download PNG</button>
        </div>
      </aside>
    </div>`;
  }
}

function readStored(): PixelateOptions {
  try {
    return readPixelateOptions(JSON.parse(localStorage.getItem(OPTIONS_KEY) ?? "null"));
  } catch {
    return readPixelateOptions(null);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "oppai-pixelate": OppaiPixelate;
  }
}
