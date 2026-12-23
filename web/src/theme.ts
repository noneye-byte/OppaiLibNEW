import { css } from "lit";

// Design tokens for the OppaiLib UI: "One dock", built from the house pair #653025
// (brown) and #E7CEB4 (tan), which Launchy and Koko share.
//
// Two rooms in the same two colours. Dark is the brown one: walls a shade under #653025,
// warm cream text, and the tan kept for the dock, the one bar that holds everything you
// press. Light is the tan one: #E7CEB4 itself is the wall and the dock is #653025. The
// dock is deliberately the strongest thing on any screen, because there is only ever one
// of it; the chrome round the pictures stays flat and takes no colour of its own.
//
// @material/web components read the --md-sys-color-* custom properties; the
// hand-authored views read the parallel --oppai-* tokens. Both are defined for a full
// dark scheme and a full light override under [data-theme="light"]. Custom properties
// inherit through shadow boundaries, so these values reach every component's shadow
// root. Material You (material-you.ts) writes the same names in a later stylesheet,
// which is why nothing here may be renamed: a token it does not know about would keep
// this palette's value under someone else's colours. The few tokens below that it
// does not write are derived from ones it does, with color-mix, so they follow it.
//
// NOTE: a COMPLETE --md-sys-color-* set is intentional. Material Web filled
// fields fall back to their light-theme defaults for any token you leave
// undefined (surface-container-highest in particular), which is what produced
// the old "white text field on a white fill" login boxes.
export const globalStyles = `
  :root {
    color-scheme: dark;
    /* Material's own buttons are pills; everything beside them here has a 12px corner. */
    --md-filled-button-container-shape: 12px;
    --md-filled-tonal-button-container-shape: 12px;
    --md-outlined-button-container-shape: 12px;
    --md-text-button-container-shape: 12px;

    /* ── M3 tokens · dark ────────────────────────────────────────── */
    --md-sys-color-primary: #E7CEB4;
    --md-sys-color-on-primary: #3D1F17;
    --md-sys-color-primary-container: #713C2D;
    --md-sys-color-on-primary-container: #F8ECDF;
    --md-sys-color-secondary: #D8BBA5;
    --md-sys-color-on-secondary: #3D1F17;
    --md-sys-color-secondary-container: #653025;
    --md-sys-color-on-secondary-container: #F8ECDF;
    --md-sys-color-tertiary: #E3C58C;
    --md-sys-color-on-tertiary: #3F2E04;

    --md-sys-color-surface: #3D1F17;
    --md-sys-color-surface-dim: #351A12;
    --md-sys-color-surface-bright: #713C2D;
    --md-sys-color-surface-container-lowest: #2C140E;
    --md-sys-color-surface-container-low: #44241B;
    --md-sys-color-surface-container: #4A281E;
    --md-sys-color-surface-container-high: #573023;
    --md-sys-color-surface-container-highest: #63382A;

    --md-sys-color-on-surface: #F8ECDF;
    --md-sys-color-on-surface-variant: #E3CBB8;
    --md-sys-color-outline: #B9917A;
    --md-sys-color-outline-variant: #8A5A47;
    --md-sys-color-error: #FFB4AB;
    --md-sys-color-on-error: #690005;
    --md-sys-color-background: #3D1F17;
    --md-sys-color-on-background: #F8ECDF;
    --md-icon-font: 'Material Symbols Rounded';

    /* ── Raw shell palette (parallel to the M3 tokens above) ─────── */
    --oppai-bg: #3D1F17;
    --oppai-nav: #351A12;
    --oppai-nav-hover: #5C3024;
    --oppai-surface: #4A281E;
    --oppai-surface-2: #573023;
    --oppai-accent: #653025;
    --oppai-on-accent: #F8ECDF;
    --oppai-primary: #E7CEB4;
    --oppai-primary-bright: #F8ECDF;
    --oppai-primary-container: #713C2D;
    --oppai-on-primary: #3D1F17;
    --oppai-text: #F8ECDF;
    --oppai-text-dim: #E3CBB8;
    --oppai-text-muted: #CDAC95;
    --oppai-border: #5A3225;
    --oppai-border-strong: #8A5A47;
    --oppai-fav: #FF9DAE;
    --oppai-scrim: rgba(28, 12, 8, 0.66);

    /* The dock's field: near-white in both schemes, so what you type sits on paper
       rather than on another shade of brown. Mixed from the accent, so it follows a
       Material You palette with the dock round it. */
    --oppai-field: color-mix(in srgb, var(--oppai-primary) 40%, #FFFFFF);
    --oppai-field-ink: var(--oppai-on-primary);
    /* The one button inside that field (Make, Send): the darker half of the pair. */
    --oppai-go: var(--oppai-primary-container);
    --oppai-go-ink: var(--md-sys-color-on-primary-container);

    /* Motion — Material 3 easing sets */
    --oppai-ease-emphasized: cubic-bezier(0.2, 0, 0, 1);
    --oppai-ease-standard: cubic-bezier(0.2, 0, 0, 1);
    --oppai-ease-spring: cubic-bezier(0.34, 1.4, 0.64, 1);

    --oppai-radius: 16px;
    /* One name for the typeface, so the next change of it is this line and the
       @font-face in index.html rather than a search through every view. */
    --oppai-font: "Hanken Grotesk", system-ui, -apple-system, sans-serif;
    --md-ref-typeface-plain: var(--oppai-font);
    --md-ref-typeface-brand: var(--oppai-font);
    font-family: var(--oppai-font);
  }

  :root[data-theme="light"] {
    color-scheme: light;

    /* ── M3 tokens · light ───────────────────────────────────────── */
    --md-sys-color-primary: #653025;
    --md-sys-color-on-primary: #F8ECDF;
    --md-sys-color-primary-container: #D3A987;
    --md-sys-color-on-primary-container: #3D1F17;
    --md-sys-color-secondary: #7A4B3A;
    --md-sys-color-on-secondary: #F8ECDF;
    --md-sys-color-secondary-container: #DDBE9F;
    --md-sys-color-on-secondary-container: #3D1F17;
    --md-sys-color-tertiary: #5D4A1D;

    --md-sys-color-surface: #E7CEB4;
    --md-sys-color-surface-dim: #D3B391;
    --md-sys-color-surface-bright: #F8ECDF;
    --md-sys-color-surface-container-lowest: #FBF4EB;
    --md-sys-color-surface-container-low: #ECD8C2;
    --md-sys-color-surface-container: #F1E0CD;
    --md-sys-color-surface-container-high: #F4E5D4;
    --md-sys-color-surface-container-highest: #F8ECDF;

    --md-sys-color-on-surface: #3D1F17;
    --md-sys-color-on-surface-variant: #5A3024;
    --md-sys-color-outline: #8C5A46;
    --md-sys-color-outline-variant: #B8906F;
    --md-sys-color-error: #951010;
    --md-sys-color-background: #E7CEB4;
    --md-sys-color-on-background: #3D1F17;

    /* ── Raw shell palette · light ───────────────────────────────── */
    --oppai-bg: #E7CEB4;
    --oppai-nav: #DDBF9F;
    --oppai-nav-hover: #D9BA99;
    --oppai-surface: #F1E0CD;
    --oppai-surface-2: #F8ECDF;
    --oppai-accent: #DDBE9F;
    --oppai-on-accent: #3D1F17;
    --oppai-primary: #653025;
    --oppai-primary-bright: #653025;
    --oppai-primary-container: #D3A987;
    --oppai-on-primary: #F8ECDF;
    --oppai-text: #3D1F17;
    --oppai-text-dim: #5A3024;
    --oppai-text-muted: #6E3D2E;
    --oppai-border: #D3B391;
    --oppai-border-strong: #B08565;
    --oppai-fav: #9A0F34;
    --oppai-scrim: rgba(61, 31, 23, 0.44);

    --oppai-field: var(--oppai-on-primary);
    --oppai-field-ink: var(--oppai-text);
    --oppai-go: var(--oppai-primary);
    --oppai-go-ink: var(--oppai-on-primary);
  }

  /* ── Derived tokens ─────────────────────────────────────────────────
     Names the views had been reading with an inline fallback each, so the same
     "error" was five different reds across the app, and names the redesign adds.
     All are mixed from the tokens above rather than given colours of their own, so a
     Material You palette (which writes only those) carries them along. They sit in
     their own :root rule after both schemes; a var() in a custom property resolves
     against whichever scheme won, so one definition serves dark and light. */
  :root {
    --oppai-error: var(--md-sys-color-error);
    --oppai-danger: var(--md-sys-color-error);
    --oppai-success: color-mix(in srgb, #4CC38A 78%, var(--oppai-text));
    --oppai-warning: color-mix(in srgb, #F2B84B 82%, var(--oppai-text));
    --oppai-outline: var(--oppai-border-strong);
    --oppai-on-primary-container: var(--md-sys-color-on-primary-container);
    --oppai-hover: var(--oppai-nav-hover);
    --oppai-surface-1: var(--oppai-surface);
    --oppai-surface-3: color-mix(in srgb, var(--oppai-surface-2) 84%, var(--oppai-text));
    /* Where you are: the selected row, tab or chip. A tint of the accent rather than a
       container fill, so it reads as "lit" on any surface it lands on. */
    --oppai-selected: color-mix(in srgb, var(--oppai-primary) 15%, transparent);
    --oppai-selected-strong: color-mix(in srgb, var(--oppai-primary) 24%, transparent);
    /* The dock (views/dock.ts): the accent as a solid, with its own ink. Where you are
       on it is the container tone, which is the opposite end of the pair in both schemes. */
    --oppai-dock: var(--oppai-primary);
    --oppai-dock-ink: var(--oppai-on-primary);
    --oppai-dock-on: var(--oppai-primary-container);
    --oppai-dock-on-ink: var(--md-sys-color-on-primary-container);
    --oppai-dock-hover: color-mix(in srgb, var(--oppai-dock) 88%, var(--oppai-dock-ink));
    --oppai-field-dim: color-mix(in srgb, var(--oppai-field-ink) 74%, var(--oppai-field));
    /* Words you could switch to: the header's other places, large and quiet. */
    --oppai-word-off: color-mix(in srgb, var(--oppai-text) 70%, var(--oppai-bg));
    /* Over a picture nothing follows the scheme: cream on a dark brown veil is the pair
       that reads on any photograph. */
    --oppai-on-pic: #F8ECDE;
    --oppai-pic-veil: rgba(44, 20, 14, 0.88);
    /* Room for the floating dock at the end of anything that scrolls under it. */
    --oppai-dock-clear: 112px;
    /* Frosted bars over content. */
    --oppai-glass: color-mix(in srgb, var(--oppai-bg) 78%, transparent);
    --oppai-shadow-pop: 0 18px 48px rgba(0, 0, 0, 0.42), 0 2px 6px rgba(0, 0, 0, 0.2);
    --oppai-radius-sm: 8px;
    --oppai-radius-md: 12px;
    --oppai-radius-lg: 20px;
  }

  * { box-sizing: border-box; }
  html, body { margin: 0; height: 100%; }
  body {
    background: var(--md-sys-color-background);
    color: var(--md-sys-color-on-surface);
    font-family: var(--oppai-font);
    transition: background 0.3s var(--oppai-ease-standard), color 0.3s var(--oppai-ease-standard);
  }
  ::-webkit-scrollbar { width: 8px; height: 8px; }
  ::-webkit-scrollbar-thumb { background: var(--oppai-border-strong); border-radius: 8px; }
  ::-webkit-scrollbar-track { background: transparent; }
`;

// Material Symbols Rounded icon helper, included in each shadow root that
// renders <span class="material-symbols-rounded">. The @font-face itself is
// declared document-side in index.html (self-hosted from /fonts) and applies
// inside shadow DOM.
export const iconStyles = css`
  .material-symbols-rounded {
    font-family: "Material Symbols Rounded";
    font-weight: normal;
    font-style: normal;
    line-height: 1;
    letter-spacing: normal;
    text-transform: none;
    display: inline-block;
    white-space: nowrap;
    word-wrap: normal;
    direction: ltr;
    font-feature-settings: "liga";
    -webkit-font-smoothing: antialiased;
    user-select: none;
  }
  /* The filled weight is its own face, not an axis sweep. It was written as
     font-variation-settings, which never did anything: the font the page loaded
     was pinned to FILL 0 and carried no axis to move, so a filled star rendered
     outlined. Switching families is what actually fills it. */
  .fill-icon {
    font-family: "Material Symbols Rounded Fill";
  }
`;

// Shared motion primitives: M3-flavoured keyframes + easing helpers. Included
// in each component's shadow root (keyframes don't cross shadow boundaries).
// Honors prefers-reduced-motion by collapsing every animation to a no-op.
export const motionStyles = css`
  @keyframes oppai-fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes oppai-fade-in-up {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes oppai-scale-in {
    from { opacity: 0; transform: scale(0.94) translateY(8px); }
    to { opacity: 1; transform: scale(1) translateY(0); }
  }
  @keyframes oppai-pop {
    0% { transform: scale(1); }
    40% { transform: scale(1.28); }
    100% { transform: scale(1); }
  }
  /* Exits. Faster than the matching entrance on purpose: an entrance is the interface
     arriving and can afford to be seen, while an exit is time between the user asking
     for something and getting it. */
  @keyframes oppai-fade-out {
    to { opacity: 0; }
  }
  @keyframes oppai-scale-out {
    to { opacity: 0; transform: scale(0.97) translateY(4px); }
  }
  @keyframes oppai-slide-out-down {
    to { opacity: 0; transform: translateY(10px); }
  }
  /* Arrival: a new message or tile. Transform and opacity only — animating height or
     margin would reflow everything below it on every frame. */
  @keyframes oppai-arrive {
    from { opacity: 0; transform: translateY(8px) scale(0.995); }
    to { opacity: 1; transform: none; }
  }

  .anim-fade { animation: oppai-fade-in 0.28s var(--oppai-ease-standard) both; }
  .anim-rise { animation: oppai-fade-in-up 0.42s var(--oppai-ease-emphasized) both; }
  .anim-pop { animation: oppai-scale-in 0.32s var(--oppai-ease-spring) both; }
  .anim-arrive { animation: oppai-arrive 0.26s var(--oppai-ease-emphasized) both; }
  /* Applied by motion.ts's playExit, which awaits it before the element is removed. */
  .anim-exit { animation: oppai-scale-out 0.16s var(--oppai-ease-standard) forwards; }
  .anim-exit-fade { animation: oppai-fade-out 0.16s var(--oppai-ease-standard) forwards; }
  .anim-exit-down { animation: oppai-slide-out-down 0.18s var(--oppai-ease-standard) forwards; }

  /* Collapse and expand, without measuring anything.
     A 0fr→1fr grid row animates the same effect as a height transition with no JS, no
     forced layout per frame, and no need to know the content's size in advance. The
     inner element needs min-height:0 or it refuses to shrink below its content. */
  .collapsible {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.24s var(--oppai-ease-emphasized);
  }
  .collapsible > * {
    overflow: hidden;
    min-height: 0;
  }
  .collapsible.open {
    grid-template-rows: 1fr;
  }

  /* Reduced motion is a request for no motion, not less of it — so this removes
     animation and transition outright rather than shortening them. The collapsible has
     to be pinned open/closed instantly rather than left mid-transition. */
  @media (prefers-reduced-motion: reduce) {
    *, .anim-fade, .anim-rise, .anim-pop, .anim-arrive,
    .anim-exit, .anim-exit-fade, .anim-exit-down, .collapsible {
      animation: none !important;
      transition: none !important;
    }
  }
`;

// --- Theme preference -------------------------------------------------------
// "system" follows the OS setting and keeps following it as it changes; the two
// explicit modes pin the app. Persisted client-side (a theme is per-device, not
// per-library) and applied by stamping data-theme on <html>, which the token
// blocks above key off.

export type ThemePref = "dark" | "light" | "system";

const THEME_KEY = "oppai_theme";

export function loadTheme(): ThemePref {
  const v = localStorage.getItem(THEME_KEY);
  return v === "light" || v === "dark" || v === "system" ? v : "dark";
}

export function saveTheme(pref: ThemePref): void {
  try {
    localStorage.setItem(THEME_KEY, pref);
  } catch {
    /* ignore quota / private-mode errors */
  }
}

/** Resolve "system" against the OS and stamp the result on <html>. */
export function applyTheme(pref: ThemePref): void {
  const light =
    pref === "light" ||
    (pref === "system" && window.matchMedia("(prefers-color-scheme: light)").matches);
  document.documentElement.dataset.theme = light ? "light" : "";
  syncThemeColor();
}

// --- Material You ------------------------------------------------------------
// The palette worked out from a colour (material-you.ts), per device like the theme.
// Applied as a stylesheet after the base tokens, so clearing it is removing it.
//
// What is stored is the stylesheet itself, worked out when the colour was picked, beside
// the colour and style it came from. The colour maths is a library of some sixty
// kilobytes, and this file is in the bundle everyone downloads before anything draws;
// keeping the answer means the library is fetched only by the Settings screen, which
// picks colours, and never by a page that only shows them.

const YOU_KEY = "oppai_you";

/** The stored choice as written, for material-you.ts to read: {seed, style, css, v}. */
export function loadYouRaw(): string | null {
  try {
    return localStorage.getItem(YOU_KEY);
  } catch {
    return null;
  }
}

export function saveYouRaw(value: string): void {
  try {
    localStorage.setItem(YOU_KEY, value);
  } catch {
    /* ignore quota / private-mode errors */
  }
}

/** The stylesheet stored with the choice, "" for OppaiLib's own palette. */
export function storedYouCss(): string {
  try {
    const css = (JSON.parse(loadYouRaw() ?? "null") as { css?: unknown } | null)?.css;
    // Only ever a stylesheet this app wrote: token blocks on :root.
    return typeof css === "string" && css.startsWith(":root {") ? css : "";
  } catch {
    return "";
  }
}

export function applyYou(text: string): void {
  let sheet = document.getElementById("oppai-you") as HTMLStyleElement | null;
  if (!text) {
    sheet?.remove();
  } else {
    if (!sheet) {
      sheet = document.createElement("style");
      sheet.id = "oppai-you";
      document.head.appendChild(sheet);
    }
    sheet.textContent = text;
  }
  syncThemeColor();
}

/** The browser's own chrome (the address bar on a phone) takes the page's colour. */
function syncThemeColor(): void {
  const meta = document.querySelector('meta[name="theme-color"]');
  const bg = getComputedStyle(document.documentElement).getPropertyValue("--oppai-bg").trim();
  if (meta && bg) meta.setAttribute("content", bg);
}

/** Re-apply on OS changes while the preference is "system". */
export function watchSystemTheme(): void {
  window.matchMedia("(prefers-color-scheme: light)").addEventListener("change", () => {
    if (loadTheme() === "system") applyTheme("system");
  });
}
