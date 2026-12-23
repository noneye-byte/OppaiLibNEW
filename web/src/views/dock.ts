import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { iconStyles } from "../theme.js";
import { DEFAULT_LIBBY_PFP, libbyHidden } from "../libby.js";
import { isIncognito } from "../incognito.js";
import { logoSVG } from "../logo.js";

// The dock: one bar along the foot of every screen, holding the way around the app and
// whatever that screen is for — the library's search, her message box, the studio's
// prompt, a video's timeline.
//
// It is not one element the shell floats over everything. Chat, the studios and the
// viewer each already had a bar of their own at the bottom, wired to their own state, and
// a second one on top would have been two docks. So what is shared is the two things that
// must be the same everywhere: how a dock looks (`dockStyles`), and the navigation in it
// (`<oppai-dock-nav>`), which each bar includes. Pressing it raises `dock-go`, which the
// shell (library.ts) answers from wherever it came.

/** Where the dock's navigation can send you. "library" and "create" are the last screen
 *  of theirs you were on; "home" is the wall itself. */
export type DockPlace = "home" | "library" | "browse" | "create" | "chat" | "more";
export const DOCK_GO = "dock-go";

/** Asks the shell to go somewhere, from any depth of shadow root. */
export function dockGo(from: EventTarget, to: DockPlace): void {
  from.dispatchEvent(new CustomEvent<{ to: DockPlace }>(DOCK_GO, { detail: { to }, bubbles: true, composed: true }));
}

/** The mark at the top left of the workspaces, which draw their own headers. */
export function homeMark(from: EventTarget) {
  return html`<button class="home-mark" title=${isIncognito() ? "Home" : "OppaiLib"} aria-label="Home"
    @click=${() => dockGo(from, "home")}>${logoSVG}</button>`;
}

/**
 * The dock's look, for the shadow root of any screen that has one.
 *
 * Classes: `.dock` the bar, `.dock-field` the paper you type on, `.dock-btn` a square
 * button on the bar, `.dock-chip` a labelled one, `.dock-go` the button that does it.
 * Position is the screen's own business: the shell floats its dock over the wall, a
 * conversation ends where its dock begins.
 */
export const dockStyles = css`
  .dock {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px;
    border-radius: 20px;
    background: var(--oppai-dock);
    color: var(--oppai-dock-ink);
    box-shadow: 0 16px 44px rgba(20, 8, 5, 0.42);
  }
  .dock-field {
    flex: 1;
    min-width: 0;
    height: 52px;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 14px;
    border-radius: 14px;
    background: var(--oppai-field);
    color: var(--oppai-field-ink);
  }
  .dock-field > .material-symbols-rounded { font-size: 21px; flex-shrink: 0; }
  .dock-field input {
    flex: 1;
    width: 100%;
    min-width: 0;
    border: 0;
    outline: 0;
    background: none;
    color: inherit;
    font: inherit;
    font-size: 16px;
    font-weight: 500;
  }
  /* The dock draws its own way to clear the box; the browser's would be a second cross. */
  .dock-field input::-webkit-search-cancel-button { display: none; }
  .dock-field input::placeholder { color: var(--oppai-field-dim); opacity: 1; }
  .dock-field:focus-within { box-shadow: 0 0 0 2px var(--oppai-dock), 0 0 0 4px var(--oppai-dock-ink); }
  .dock-btn, .dock-chip, .dock-go {
    border: 0;
    border-radius: 14px;
    font: inherit;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    transition: background 0.15s ease, transform 0.15s var(--oppai-ease-standard);
  }
  .dock-btn { width: 52px; height: 52px; background: var(--oppai-dock-hover); color: var(--oppai-dock-ink); }
  .dock-btn .material-symbols-rounded { font-size: 24px; }
  .dock-chip { height: 44px; padding: 0 13px; background: var(--oppai-dock-hover); color: var(--oppai-dock-ink); white-space: nowrap; }
  .dock-chip .material-symbols-rounded { font-size: 19px; }
  .dock-btn:hover, .dock-chip:hover { background: color-mix(in srgb, var(--oppai-dock) 78%, var(--oppai-dock-ink)); }
  .dock-btn.on, .dock-chip.on, .dock-btn[aria-pressed="true"], .dock-chip[aria-pressed="true"] {
    background: var(--oppai-dock-on);
    color: var(--oppai-dock-on-ink);
  }
  /* The bar's own two colours turned over. Not --oppai-go, which is for a button on the
     paper: in the light theme that is the colour of the bar itself. */
  .dock-go { height: 52px; padding: 0 20px; background: var(--oppai-dock-ink); color: var(--oppai-dock); }
  .dock-go:hover { filter: brightness(1.1); }
  .dock-btn:active, .dock-chip:active, .dock-go:active { transform: scale(0.96); }
  .dock-btn:disabled, .dock-chip:disabled, .dock-go:disabled { opacity: 0.5; cursor: default; transform: none; filter: none; }
  .dock :is(button, a, select):focus-visible { outline: 3px solid var(--oppai-dock-ink); outline-offset: 2px; }
  .home-mark {
    width: 44px;
    height: 44px;
    padding: 3px;
    border: 0;
    border-radius: 12px;
    background: none;
    color: var(--oppai-primary);
    cursor: pointer;
    flex-shrink: 0;
  }
  /* The mark fills a bit over half of its own square, which is right for an app icon and
     leaves it a speck beside words this size. */
  .home-mark svg { display: block; width: 100%; height: 100%; transform: scale(1.6); }
  .home-mark:hover { color: var(--oppai-primary-bright); }
  .home-mark:focus-visible { outline: 3px solid var(--oppai-primary); outline-offset: 2px; }
  /* Large words across the top: where you are, and what else is beside it. */
  .words {
    display: flex;
    align-items: baseline;
    gap: 2px clamp(12px, 1.4vw, 20px);
    min-width: 0;
  }
  .word {
    padding: 0;
    border: 0;
    border-radius: 6px;
    background: none;
    color: var(--oppai-word-off);
    font: inherit;
    font-size: clamp(21px, 1.85vw, 28px);
    font-weight: 600;
    letter-spacing: -0.02em;
    line-height: 44px;
    white-space: nowrap;
    cursor: pointer;
    transition: color 0.15s ease;
  }
  .word:hover, .word.on { color: var(--oppai-text); }
  .word:focus-visible { outline: 3px solid var(--oppai-primary); outline-offset: 2px; }
  .word sup {
    margin-left: 4px;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0;
    line-height: 1;
    vertical-align: 0.75em;
    color: var(--oppai-text-muted);
    font-variant-numeric: tabular-nums;
  }
  /* On a phone the bar is two rows: what the screen is for, and under it the way around. */
  @media (max-width: 700px) {
    .dock { flex-wrap: wrap; border-radius: 20px; }
    .dock > oppai-dock-nav { order: 9; flex: 1 0 100%; }
    .words { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; }
    .words::-webkit-scrollbar { display: none; }
    .word { font-size: 24px; flex-shrink: 0; }
  }
`;

// Library leads and is what the app opens on. Browse and Create stand beside it because
// they are how it grows: each was a small link in some corner before.
@customElement("oppai-dock-nav")
export class OppaiDockNav extends LitElement {
  /** Which of them is lit. Empty in Settings, which is none of them. */
  @property() active: "library" | "browse" | "create" | "chat" | "" = "";
  /** Icons only, for a bar that needs its width for a recipe or a timeline. */
  @property({ type: Boolean, reflect: true }) compact = false;
  @state() private face = !libbyHidden();

  static styles = [
    iconStyles,
    css`
      :host { display: block; flex-shrink: 0; }
      nav { display: flex; align-items: center; gap: 2px; }
      button {
        height: 52px;
        min-width: 52px;
        padding: 0 16px;
        border: 0;
        border-radius: 14px;
        background: none;
        color: var(--oppai-dock-ink);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 9px;
        font: inherit;
        font-size: 16px;
        font-weight: 600;
        white-space: nowrap;
        cursor: pointer;
        transition: background 0.15s ease;
      }
      button:hover { background: var(--oppai-dock-hover); }
      button.on { background: var(--oppai-dock-on); color: var(--oppai-dock-on-ink); }
      button:focus-visible { outline: 3px solid var(--oppai-dock-ink); outline-offset: 2px; }
      button:active { transform: scale(0.97); }
      .material-symbols-rounded { font-size: 22px; }
      img {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        object-fit: cover;
        object-position: top;
        background: color-mix(in srgb, var(--oppai-dock) 82%, var(--oppai-dock-ink));
      }
      .faced { padding: 0 14px 0 8px; }
      .phone { display: none; }
      :host([compact]) nav { gap: 0; }
      :host([compact]) button { height: 44px; min-width: 44px; padding: 0 8px; }
      :host([compact]) .label { display: none; }
      :host([compact]) img { width: 30px; height: 30px; }
      @media (max-width: 1000px) {
        button, .faced { padding: 0 8px; }
        .label { display: none; }
      }
      @media (max-width: 700px) {
        nav { justify-content: space-between; }
        /* Named on a phone as well, under the icon: five bare pictures are a guess, and
           the width that keeps the words off a tablet's bar is not wanted here. */
        button, :host([compact]) button { flex: 1; min-width: 0; height: 54px; padding: 0; flex-direction: column; gap: 2px; }
        .phone { display: inline-flex; }
        .label, :host([compact]) .label { display: block; font-size: 13px; line-height: 16px; font-weight: 500; }
        button.on .label { font-weight: 700; }
        .material-symbols-rounded { font-size: 24px; }
        img, :host([compact]) img { width: 26px; height: 26px; }
      }
      @media (prefers-reduced-motion: reduce) { button { transition: none; } }
    `,
  ];

  connectedCallback() {
    super.connectedCallback();
    // The same event for hiding her and for the safe view, which takes her with it.
    window.addEventListener("oppai-libby-pref", this.onPref);
    this.onPref();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener("oppai-libby-pref", this.onPref);
  }

  private onPref = () => (this.face = !libbyHidden());

  render() {
    const b = (to: DockPlace, label: string, icon: string, extra = "") => {
      const on = this.active === to;
      return html`<button class="${extra} ${on ? "on" : ""}" title=${label} aria-label=${label}
        aria-current=${on ? "page" : nothing} @click=${() => dockGo(this, to)}>
        ${to === "chat" && this.face
          ? html`<img src=${DEFAULT_LIBBY_PFP} alt="" />`
          : html`<span aria-hidden="true" class="material-symbols-rounded ${on ? "fill-icon" : ""}">${icon}</span>`}
        <span class="label">${label}</span>
      </button>`;
    };
    return html`<nav aria-label="Main">
      ${b("library", "Library", "grid_view")}
      ${b("browse", "Browse", "explore")}
      ${b("create", "Create", "auto_awesome")}
      ${b("chat", this.face ? "Libby" : "Chat", "forum", this.face ? "faced" : "")}
      ${b("more", "More", "more_horiz", "phone")}
    </nav>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "oppai-dock-nav": OppaiDockNav;
  }
}
