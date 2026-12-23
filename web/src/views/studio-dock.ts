import { css } from "lit";

/**
 * The studios under one dock: Image, Video and Sprites in the shell's vocabulary, with
 * what each makes from — a prompt and its recipe, a motion, a set of squares — held in
 * the bar along the foot.
 *
 * It comes last in both elements' styles (imagegen.ts after studio-styles.ts, and the
 * Video studio), so it wins wherever they meet, their own @media rules included: what a
 * phone needs is said again at the foot.
 *
 * The dock is the one place in the studios drawn on the accent rather than on the page,
 * and a dozen parts end up in it — the source picture, the people, the trigger words —
 * that take their colours from the page's tokens. Rather than restyle each for the bar,
 * the tokens themselves are pointed at the bar's colours inside it, and given back to
 * what opens out of it (--page-*, computed on the host before the bar changes them).
 */
export const studioDock = css`
  :host {
    --page-text: var(--oppai-text);
    --page-dim: var(--oppai-text-dim);
    --page-muted: var(--oppai-text-muted);
    --page-bg: var(--oppai-bg);
    --page-surface: var(--oppai-surface);
    --page-surface-2: var(--oppai-surface-2);
    --page-border: var(--oppai-border);
    --page-border-strong: var(--oppai-border-strong);
    --page-primary: var(--oppai-primary);
    --page-bright: var(--oppai-primary-bright);
    --page-on-primary: var(--oppai-on-primary);
    --page-selected: var(--oppai-selected);
    --page-selected-strong: var(--oppai-selected-strong);
    --page-error: var(--oppai-error);
  }

  /* ── the header: the studios as words ───────────────────────────────── */
  .studio-head { height: 68px; padding: 0 14px 0 20px; border-bottom: 0; }
  .head-home { display: inline-flex; margin-right: 8px; }
  .word { display: inline-flex; align-items: center; gap: 6px; }
  .mode-badge { min-width: 22px; height: 22px; padding: 0 6px; border-radius: 11px; font-size: 13px; line-height: 22px; font-weight: 600; letter-spacing: 0; background: var(--oppai-primary); color: var(--oppai-on-primary); }
  .sub-switch button { height: 40px; border-radius: 10px; font-size: 15px; font-weight: 500; }
  .sub-switch button.on { background: var(--oppai-surface-2); border-color: transparent; color: var(--oppai-text); font-weight: 600; }
  .gen-pill { height: 44px; padding: 4px 10px 4px 4px; border: 0; background: var(--oppai-surface); border-radius: 12px; }
  .gen-pill:not(.static):hover { background: var(--oppai-surface-2); }
  .gen-pill img, .gen-icon { width: 36px; height: 36px; flex-basis: 36px; background: var(--oppai-surface-2); border-radius: 9px; }
  .gen-kicker { font-size: 13px; font-weight: 500; letter-spacing: 0; text-transform: none; }
  .gen-name { font-size: 14px; font-weight: 600; }
  .status-dot { background: var(--oppai-success); box-shadow: none; }
  .head-btn { height: 40px; border: 0; border-radius: 10px; color: var(--oppai-text-dim); font-weight: 600; font-size: 15px; }
  .head-btn:hover { background: var(--oppai-nav-hover); color: var(--oppai-text); }
  .head-btn.lit { background: var(--oppai-surface-2); color: var(--oppai-text); }
  .head-icon { width: 40px; height: 40px; border-radius: 10px; color: var(--oppai-text-dim); }
  .head-icon:hover { background: var(--oppai-nav-hover); }
  .head-icon.on { background: var(--oppai-surface-2); color: var(--oppai-text); }
  .head-sep { display: none; }
  .closed { flex: 1; min-height: 0; display: grid; place-items: center; }
  .pop { background: var(--oppai-surface-2); border: 0; border-radius: 16px; box-shadow: var(--oppai-shadow-pop); }
  .pop-head { font-size: 15px; }
  .pop-note, .pop-empty, .recent-text, .q-what { font-size: 14px; }
  .pop-head > .material-symbols-rounded { color: var(--oppai-primary); }

  /* ── the rail and the drawers ───────────────────────────────────────── */
  .create-rail, .rail { background: none; border-right: 0; }
  .rail-tab { color: var(--oppai-text-muted); font-weight: 500; font-size: 13px; }
  .rail-tab:hover .rail-icon { background: var(--oppai-nav-hover); }
  .rail-tab.on { color: var(--oppai-text); font-weight: 600; }
  .rail-tab.on .rail-icon, .rail .rail-tab.on .rail-icon { background: var(--oppai-primary); color: var(--oppai-on-primary); }
  .rail-badge { min-width: 18px; height: 18px; font-size: 12px; font-weight: 600; line-height: 18px; background: var(--oppai-primary-container); color: var(--md-sys-color-on-primary-container); }
  .create-drawer, .drawer, .inspector, .right { background: var(--oppai-nav); border-color: transparent; }
  .drawer-head { height: 56px; flex-basis: 56px; font-size: 20px; font-weight: 600; letter-spacing: -0.015em; border-bottom: 0; }
  .drawer-head > .material-symbols-rounded { display: none; }
  .drawer-action { width: 40px; height: 40px; border-radius: 10px; }
  .drawer-action:hover { background: var(--oppai-nav-hover); }
  .pane-title, .k, .focus-tag, .field-tag { font-size: 14px; font-weight: 600; letter-spacing: 0; text-transform: none; color: var(--oppai-text-dim); }
  .pane-title::after { display: none; }
  .picker-search input, .lora-search input { height: 44px; border-radius: 12px; border: 0; background: var(--oppai-field); color: var(--oppai-field-ink); font-size: 15px; }
  .picker-search input::placeholder, .lora-search input::placeholder { color: var(--oppai-field-dim); opacity: 1; }
  .picker-search .material-symbols-rounded { top: 12px; color: var(--oppai-field-ink); }
  .picker-search input:focus-visible, .lora-search input:focus-visible { outline: 3px solid var(--oppai-primary); outline-offset: 2px; }
  .create-drawer .card, .drawer .card { border-radius: 12px; background: var(--oppai-surface); box-shadow: none; }
  .create-drawer .card:hover, .drawer .card:hover { transform: none; border-color: var(--oppai-border-strong); }
  .create-drawer .card.on, .drawer .card.on { border-color: var(--oppai-primary); box-shadow: 0 0 0 2px var(--oppai-primary); }
  .create-drawer .card-name, .drawer .card-name { font-size: 14px; }
  .manage-note { background: var(--oppai-surface); border: 0; border-radius: 12px; font-size: 14px; }
  .manage-note .material-symbols-rounded { color: var(--oppai-primary); }

  /* ── chips and switches ─────────────────────────────────────────────── */
  .chip { border-radius: 10px; border-color: transparent; background: var(--oppai-surface-2); color: var(--oppai-text); font-weight: 500; }
  .chip:hover { border-color: transparent; background: var(--oppai-nav-hover); color: var(--oppai-text); }
  .chip.on, .chip.primary { background: var(--oppai-primary); color: var(--oppai-on-primary); border-color: transparent; }
  .count-seg, .seg { border: 0; border-radius: 12px; background: var(--oppai-surface-2); }
  .count-seg button + button, .seg button + button { border-left: 0; }
  .count-seg button, .seg button { border-radius: 10px; }
  .count-seg button.on, .seg button.on { background: var(--oppai-primary); color: var(--oppai-on-primary); }
  .modes { background: var(--oppai-surface); }
  .modes button.on { background: var(--oppai-primary); color: var(--oppai-on-primary); box-shadow: none; }
  .btn { border-radius: 10px; }
  .btn.primary, .btn.primary:hover:not(:disabled) { background: var(--oppai-primary); color: var(--oppai-on-primary); }
  .trig-chip, .drop-lora, .q-n { background: var(--oppai-selected-strong); color: var(--oppai-text); }
  .people-layout span { background: var(--oppai-selected); }
  .make { border-radius: 14px; box-shadow: none; }
  .make.wide { border-radius: 14px; }
  .vb { font-size: 14px; border-radius: 9px; }
  .vb.on { background: var(--oppai-primary); color: var(--oppai-on-primary); }
  .vb.save { border-radius: 9px; }

  /* ── the stage ──────────────────────────────────────────────────────── */
  .create-stage, .workbench, .main { background: var(--oppai-bg); }
  .canvas-stage { background-image: none; }
  .canvas-wrap > .canvas-stage.viewer-stage, .main > .stage { background: var(--md-sys-color-surface-container-lowest); }
  .recipe { background: var(--oppai-bg); border-bottom: 0; }
  .session-strip { background: var(--oppai-bg); border-top: 0; }
  .transport, .reel { background: var(--oppai-bg); border-top: 0; }
  .strip-label { font-size: 13px; font-weight: 500; letter-spacing: 0; text-transform: none; width: 60px; }
  .strip-clear { width: 40px; height: 40px; border-radius: 10px; }
  .strip-clear .material-symbols-rounded { font-size: 21px; }
  .reel-label { font-size: 13px; font-weight: 500; letter-spacing: 0; text-transform: none; }
  .strip-thumb, .strip-live, .strip-q, .take { border-radius: 6px; }
  .strip-thumb.on, .take.on { border-color: transparent; box-shadow: 0 0 0 3px var(--oppai-primary); }
  .view-img, .player video, .player img.still, .waiting { border-radius: 0; box-shadow: none; }
  .view-bar { background: var(--oppai-surface); border: 0; border-radius: 12px; }
  .canvas-empty { border-color: var(--oppai-border-strong); background: none; border-radius: 16px; }
  .canvas-empty.welcome { background: var(--oppai-surface); border-color: transparent; }
  .welcome-glyph, .hero .glyph { background: var(--oppai-primary); color: var(--oppai-on-primary); border-radius: 16px; }
  .welcome-tips > span { background: var(--oppai-surface-2); border: 0; }
  .canvas-empty .welcome-tips .material-symbols-rounded { color: var(--oppai-primary); }
  .hero, .steps div, .welcome-tips > span, .canvas-empty { font-size: 15px; }
  .hero strong { font-size: 24px; font-weight: 600; letter-spacing: -0.02em; }
  .steps div { border: 0; border-radius: 12px; }
  .chip { font-size: 14px; }
  .recent-line:hover { border-color: transparent; background: var(--oppai-surface-2); }
  .restored { border: 0; border-radius: 14px; box-shadow: var(--oppai-shadow-pop); }

  /* ── the sprite board ───────────────────────────────────────────────────
     Its squares are the wall's tiles: flat, close together, the picked one ringed. */
  .wardrobe-pick, .sheet-tabs, .zoom-tabs { height: 40px; box-sizing: border-box; border: 0; border-radius: 12px; background: var(--oppai-surface); }
  .wardrobe-pick { color: var(--oppai-text); }
  .wardrobe-pick select { max-width: 190px; font-size: 14px; font-weight: 600; }
  .studio-toolbar .toolbar-clear { width: 40px; height: 40px; border: 0; border-radius: 12px; background: var(--oppai-surface); color: var(--oppai-text); }
  .sheet-tab { font-size: 14px; font-weight: 500; }
  .zoom-tab { height: 34px; min-width: 34px; font-size: 14px; font-weight: 500; }
  .sheet-tab.on, .zoom-tab.on { background: var(--oppai-primary); color: var(--oppai-on-primary); font-weight: 600; }
  .bf { height: 40px; padding: 0 10px; border: 0; border-radius: 12px; background: var(--oppai-surface); color: var(--oppai-text); font-size: 14px; font-weight: 500; }
  .bf b { font-weight: 600; }
  .bf.on { background: var(--oppai-primary); color: var(--oppai-on-primary); }
  .matrix-corner, .matrix-col-head { background: var(--oppai-bg); }
  .matrix-col-head, .face-matrix.fit .matrix-col-head { font-size: 13px; font-weight: 500; letter-spacing: 0; }
  .matrix-col-head.on { color: var(--oppai-text); font-weight: 600; }
  .face-matrix { gap: 4px; }
  .matrix-row-head { border: 0; border-radius: 8px; font-size: 14px; }
  .matrix-row-head.on { background: var(--oppai-surface-2); color: var(--oppai-text); }
  .matrix-row-name { letter-spacing: 0; text-transform: capitalize; font-size: 15px; font-weight: 600; }
  .row-heat i.lit { background: var(--oppai-primary); }
  .sheet-tier { border: 0; border-radius: 12px; }
  .sheet-tier-head { border-bottom: 0; font-size: 15px; font-weight: 600; letter-spacing: 0; text-transform: none; }
  .sheet-cell { border: 0; border-radius: 6px; }
  .sheet-cell:hover { transform: none; background: var(--oppai-surface-2); }
  .sheet-cell.current { box-shadow: 0 0 0 3px var(--oppai-primary); }
  .sheet-cell .art-empty { border: 0; margin: 0; }
  .sheet-cell .cell-foot { font-size: 13px; font-weight: 500; }
  /* The column already says it, and at a twelfth of the board's width the word was cut
     off; the foot is left for the state's dot and the motion marks, over the picture, so
     that the five rows fit above the dock. */
  .face-matrix.fit .cell-name { display: none; }
  .face-matrix.fit .cell-foot { position: absolute; right: 0; bottom: 0; }
  .focus-head { border-bottom: 0; }
  .focus-primary .btn { white-space: nowrap; padding: 0 10px; font-size: 14px; }
  .focus-kicker { font-size: 14px; font-weight: 500; letter-spacing: 0; text-transform: capitalize; }
  .focus-title strong { font-size: 24px; font-weight: 600; letter-spacing: -0.02em; }
  .focus-status { height: 30px; border: 0; border-radius: 10px; background: var(--oppai-surface); font-size: 14px; font-weight: 500; color: var(--oppai-text); }
  .focus-status.ready, .focus-status.needs, .focus-status.stale { color: var(--oppai-text); }
  .focus-views { border: 0; background: var(--oppai-surface); }
  .fv { height: 36px; font-size: 14px; font-weight: 500; }
  .fv.on { background: var(--oppai-primary); color: var(--oppai-on-primary); font-weight: 600; }
  .focus-art { border: 0; border-radius: 8px; }
  .focus-empty { font-size: 15px; color: #fff; }
  .focus-empty small { font-size: 14px; color: rgba(255, 255, 255, 0.86); }
  .flip-btn { height: 34px; border-radius: 10px; background: var(--oppai-pic-veil); color: var(--oppai-on-pic); font-size: 14px; }
  .rung { border: 0; border-radius: 6px; background: var(--oppai-surface); }
  .rung.on { box-shadow: 0 0 0 3px var(--oppai-primary); }
  .rung-empty { display: none; }
  .rung-label { font-size: 12px; font-weight: 600; }
  .motion-steps { border: 0; background: var(--oppai-surface); }
  .ms-head { font-size: 15px; font-weight: 600; letter-spacing: 0; text-transform: none; color: var(--oppai-text); }
  .btn { min-height: 40px; border-color: transparent; background: var(--oppai-surface-2); font-size: 15px; }
  .motion-steps .btn { background: var(--oppai-surface-2); }
  .link-btn, .focus-meta, .focus-prompt pre { font-size: 14px; }

  /* ── the dock ───────────────────────────────────────────────────────────
     Across the whole studio, under the drawers and the gallery as well as the stage, so
     it is in the same place whichever of those is open. */
  .create-shell, .sprite-shell, .shell { grid-template-rows: minmax(0, 1fr) auto; }
  .create-shell > .prompt-dock, .sprite-shell > .sprite-dock, .shell > .prompt-dock { grid-column: 1 / -1; grid-row: 2; }
  .prompt-dock, .sprite-dock {
    flex: none; box-sizing: border-box; width: min(1180px, 100% - 32px); margin: 0 auto; padding: 8px 0 18px;
    background: none; border: 0; position: relative; z-index: 5;
  }
  .prompt-dock { container-type: inline-size; }
  .dock.short { width: fit-content; margin: 0 auto; }
  .composer, .batch-bar {
    --oppai-text: var(--oppai-dock-ink);
    --oppai-text-dim: var(--oppai-dock-ink);
    --oppai-text-muted: color-mix(in srgb, var(--oppai-dock-ink) 84%, var(--oppai-dock));
    --oppai-bg: var(--oppai-dock-hover);
    --oppai-surface: var(--oppai-dock-hover);
    --oppai-surface-2: var(--oppai-dock-hover);
    --oppai-border: color-mix(in srgb, var(--oppai-dock-ink) 20%, transparent);
    --oppai-border-strong: color-mix(in srgb, var(--oppai-dock-ink) 40%, transparent);
    --oppai-error: var(--oppai-dock-ink);
    color: var(--oppai-dock-ink);
    border: 0;
    border-radius: 20px;
    background: var(--oppai-dock);
    box-shadow: 0 16px 44px rgba(20, 8, 5, 0.42);
    padding: 8px;
    gap: 8px;
  }
  .composer:focus-within { border-color: transparent; box-shadow: 0 16px 44px rgba(20, 8, 5, 0.42); }
  .composer .pop, .composer .complete {
    --oppai-text: var(--page-text);
    --oppai-text-dim: var(--page-dim);
    --oppai-text-muted: var(--page-muted);
    --oppai-bg: var(--page-bg);
    --oppai-surface: var(--page-surface);
    --oppai-surface-2: var(--page-surface-2);
    --oppai-border: var(--page-border);
    --oppai-border-strong: var(--page-border-strong);
    --oppai-primary: var(--page-primary);
    --oppai-primary-bright: var(--page-bright);
    --oppai-on-primary: var(--page-on-primary);
    --oppai-selected: var(--page-selected);
    --oppai-selected-strong: var(--page-selected-strong);
    --oppai-error: var(--page-error);
    color: var(--page-text);
    background: var(--page-surface-2);
  }
  .composer :focus-visible, .batch-bar :focus-visible { outline: 3px solid var(--oppai-dock-ink); outline-offset: 2px; }

  /* The paper: what to draw, what to leave out, and the button, on one sheet. */
  .composer-fields {
    grid-template-columns: minmax(0, 1.8fr) minmax(170px, 0.8fr) auto; gap: 0; align-items: center;
    padding: 4px 8px 4px 4px; border-radius: 14px; background: var(--oppai-field); color: var(--oppai-field-ink);
  }
  .composer .prompt-field textarea, .composer .prompt-field textarea:focus {
    display: block; min-height: 64px; height: 64px; padding: 8px 14px; border: 0; border-radius: 10px; background: none; color: var(--oppai-field-ink);
    font-size: 17px; font-weight: 500; line-height: 1.4; outline: 0;
  }
  .composer .prompt-field textarea::placeholder, .composer textarea.motion::placeholder { color: var(--oppai-field-dim); opacity: 1; }
  .composer .prompt-field textarea:focus-visible, .composer textarea.motion:focus-visible { box-shadow: 0 0 0 2px var(--oppai-field-ink); outline: 0; }
  .prompt-field.negative { border-left: 1px solid color-mix(in srgb, var(--oppai-field-ink) 22%, transparent); }
  .composer .prompt-field.negative textarea { padding-top: 26px; font-size: 15px; }
  .field-tag, .field-tag.negative { top: 5px; left: 14px; color: var(--oppai-field-dim); font-size: 13px; }
  .composer-go { display: flex; align-items: center; gap: 6px; padding-left: 8px; }
  .composer .generate, .composer .make {
    min-width: 0; height: 52px; margin: 0; padding: 0 22px; border: 0; border-radius: 14px; box-shadow: none; letter-spacing: 0;
    background: var(--oppai-go); color: var(--oppai-go-ink); font-size: 16px; font-weight: 700;
  }
  .composer .generate:hover:not(:disabled), .composer .make:hover:not(:disabled) { transform: none; filter: brightness(1.12); }
  .composer .generate.cancel { background: transparent; border: 2px solid var(--oppai-field-ink); color: var(--oppai-field-ink); }
  .composer .generate, .composer .make { font-family: inherit; }
  .queue-btn, .queue-btn.hot:not(:disabled), .queue-btn:hover:not(:disabled) { height: 52px; padding: 0 12px; border: 0; border-radius: 14px; background: color-mix(in srgb, var(--oppai-field-ink) 12%, transparent); color: var(--oppai-field-ink); }
  .queue-label { display: none; }
  .queue-btn b { background: var(--oppai-go); color: var(--oppai-go-ink); font-size: 12px; }

  /* Under it, the way around, the tools, and the recipe, which scrolls past its end. */
  .composer-bar, .comp-bar { gap: 6px; min-height: 44px; }
  .composer-bar oppai-dock-nav, .comp-bar oppai-dock-nav, .batch-bar oppai-dock-nav { padding-right: 8px; border-right: 1px solid var(--oppai-border); margin-right: 2px; }
  .composer .mic { width: 44px; height: 44px; border: 0; border-radius: 12px; background: none; color: var(--oppai-dock-ink); }
  .composer .mic:hover { background: var(--oppai-dock-hover); }
  .composer .mic.on { background: var(--oppai-dock-on); color: var(--oppai-dock-on-ink); }
  .composer .mic.live { background: var(--oppai-dock-ink); color: var(--oppai-dock); }
  .composer .mic .material-symbols-rounded { font-size: 22px; }
  .composer .speech-hint { flex: 1; font-size: 15px; }
  .composer .count-seg { background: var(--oppai-dock-hover); }
  .composer .count-seg button { height: 44px; font-size: 15px; font-weight: 600; color: var(--oppai-dock-ink); }
  .composer .count-seg button:hover:not(:disabled) { background: color-mix(in srgb, var(--oppai-dock) 78%, var(--oppai-dock-ink)); }
  .composer .count-seg button.on, .composer .people-cycle.on { background: var(--oppai-dock-on); color: var(--oppai-dock-on-ink); }
  .composer .people-cycle { height: 44px; border: 0; border-radius: 12px; background: var(--oppai-dock-hover); font-size: 15px; }
  .composer .chip, .batch-bar .btn, .batch-bar select, .batch-bar .switch {
    border: 0; border-radius: 12px; background: var(--oppai-dock-hover); color: var(--oppai-dock-ink); font-weight: 600;
  }
  .composer .chip:hover, .batch-bar .btn:hover:not(:disabled) { background: color-mix(in srgb, var(--oppai-dock) 78%, var(--oppai-dock-ink)); }
  .composer .chip.on, .composer .modes button.on { background: var(--oppai-dock-on); color: var(--oppai-dock-on-ink); }
  .composer .modes { background: var(--oppai-dock-hover); padding: 0; gap: 0; border-radius: 12px; }
  .composer .modes button { height: 44px; border-radius: 12px; font-size: 15px; color: var(--oppai-dock-ink); }
  .composer .pop .chip { background: var(--page-surface); color: var(--page-text); }
  .composer .pop .chip.on { background: var(--page-primary); color: var(--page-on-primary); }
  .composer .trig-open, .composer .trig-more { border: 0; border-radius: 10px; background: var(--oppai-dock-hover); font-size: 14px; }
  .composer .trig-chip { background: var(--oppai-dock-hover); font-size: 14px; }
  .composer .source-bar, .composer .editing-bar, .composer .people-strip { border: 0; border-radius: 14px; background: var(--oppai-dock-hover); }
  .composer .people-strip .pass-card { background: none; }
  .composer .advice-row { background: none; border-color: var(--oppai-border-strong); font-size: 14px; }
  .composer .advice-row > .material-symbols-rounded { color: inherit; }
  .composer input[type="range"] { accent-color: var(--oppai-dock-ink); }
  .recipe-chip { height: 34px; border: 0; border-radius: 10px; background: var(--oppai-surface); font-size: 14px; }
  .recipe-chip:hover { background: var(--oppai-surface-2); }
  .recipe-chip.on, .recipe-chip.lora { background: var(--oppai-surface-2); color: var(--oppai-text); }
  .recipe-chip.add { border: 0; }
  .composer .recipe-chips { gap: 6px; padding: 0; }
  .composer .recipe-chip { height: 44px; border-radius: 12px; font-size: 15px; font-weight: 600; background: none; color: var(--oppai-dock-ink); }
  .composer .recipe-chip:hover, .composer .recipe-chip.on, .composer .recipe-chip.lora { background: var(--oppai-dock-hover); }
  .comp-sum { font-size: 15px; font-weight: 600; color: var(--oppai-dock-ink); }
  .comp-bar .t-meta { font-size: 14px; }

  /* Video: the picture it starts from, then the motion, on the same paper. */
  .comp-main { align-items: center; padding: 6px 8px 6px 6px; border-radius: 14px; background: var(--oppai-field); color: var(--oppai-field-ink); }
  .composer textarea.motion, .composer textarea.motion:focus { min-height: 72px; border: 0; border-radius: 10px; background: none; color: var(--oppai-field-ink); font-size: 17px; font-weight: 500; line-height: 1.4; outline: 0; }
  .start { width: 60px; height: 76px; border-radius: 10px; border-color: color-mix(in srgb, var(--oppai-field-ink) 45%, transparent); background: none; }
  .start-empty { color: var(--oppai-field-ink); font-size: 12px; }
  .start-empty:hover { color: var(--oppai-field-ink); }
  .comp-main .note { background: none; border: 0; color: var(--oppai-field-ink); font-size: 15px; }

  /* Sprites: how far the set has come, and what to do to all of it. */
  .batch-bar { display: flex; align-items: center; flex-wrap: wrap; }
  .batch-ring .r-track { stroke: var(--oppai-border); }
  .batch-ring .r-made { stroke: color-mix(in srgb, var(--oppai-dock-ink) 55%, var(--oppai-dock)); }
  .batch-ring .r-done { stroke: var(--oppai-dock-ink); }
  .batch-ring b { font-size: 13px; }
  .batch-ring b small { font-size: 10px; opacity: 1; }
  .batch-head { font-size: 16px; font-weight: 600; }
  .batch-count { font-size: 14px; }
  .batch-count em, .batch-note { color: inherit; font-weight: 600; }
  .batch-bar .btn, .batch-bar select { height: 44px; font-size: 15px; padding: 0 14px; }
  .batch-bar .switch { background: none; font-size: 15px; }
  .batch-bar .switch input { accent-color: var(--oppai-dock-ink); }
  .batch-bar .btn.primary, .batch-bar .btn.primary:hover:not(:disabled) { background: var(--oppai-dock-ink); color: var(--oppai-dock); }
  .batch-zip { width: 44px; height: 44px; border-radius: 12px; color: var(--oppai-dock-ink); }
  .batch-zip:hover:not(:disabled) { background: var(--oppai-dock-hover); }

  @container (max-width: 560px) {
    /* The prompt on a line of its own, and what to leave out beside the button. The
       recipe is left to the tabs over the picture, which are the same settings: with it
       the bar took two fifths of a phone. */
    .composer-fields { grid-template-columns: minmax(0, 1fr) auto; gap: 4px; padding: 4px; }
    .prompt-field.positive { grid-column: 1 / -1; }
    .composer .prompt-field textarea { height: 54px; min-height: 54px; font-size: 16px; }
    .prompt-field.negative { border-left: 0; }
    .composer .prompt-field.negative textarea, .composer .prompt-field.negative textarea:focus { height: 44px; min-height: 44px; padding: 10px 14px; resize: none; }
    .field-tag.negative { display: none; }
    .composer-go { padding: 0; }
    .composer .generate, .queue-btn, .queue-btn.hot:not(:disabled), .queue-btn:hover:not(:disabled) { order: 0; height: 46px; }
    .composer .generate { padding: 0 14px; }
    .composer-bar .recipe-chips { display: none; }
    .composer-bar oppai-dock-nav, .comp-bar oppai-dock-nav { order: 9; flex: 1 0 100%; padding: 0; margin: 0; border: 0; }
    .comp-main { flex-wrap: wrap; }
    .comp-main .make { flex: 1 1 100%; }
    .comp-sum { flex: 1 1 100%; text-align: left; order: 3; }
  }
  @media (max-width: 1180px) {
    .studio-head { height: auto; min-height: 68px; flex-wrap: wrap; }
    .studio-head .words { flex-shrink: 0; }
  }
  /* Floating over the picture, a drawer stops where the dock starts: placed in the grid's
     first row it is measured from that row, and not from the whole shell. (Both lines have
     to be named: left out, the far one is the shell's own edge.) */
  @media (min-width: 901px) and (max-width: 1180px) {
    .create-drawer, .drawer { grid-row: 1 / 2; grid-column: 1 / -1; }
  }
  @media (max-width: 900px) {
    .studio-head { height: auto; padding: 10px 12px; background: var(--oppai-bg); }
    .head-home { display: none; }
    .studio-head .words { order: -2; flex: 1 1 100%; }
    .prompt-dock, .sprite-dock { position: sticky; bottom: 0; z-index: 6; width: calc(100% - 20px); padding: 8px 0 calc(10px + env(safe-area-inset-bottom, 0px)); background: none; }
    .create-shell > .prompt-dock { order: 0; }
    .create-gallery { order: 5; }
    .create-rail, .rail { border-bottom: 0; }
    .right { border-top: 0; }
  }
  @media (max-width: 700px) {
    .batch-actions { flex: 1 1 100%; flex-wrap: nowrap; justify-content: flex-start; overflow-x: auto; scrollbar-width: none; }
    .batch-group { flex: none; }
    .batch-bar oppai-dock-nav { order: 9; flex: 1 0 100%; padding: 0; margin: 0; border: 0; }
    .dock.short { width: 100%; }
  }
`;
