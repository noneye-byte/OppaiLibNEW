import { css } from "lit";

/**
 * The Image studio's desk: the panel a picture is asked for in, the stage beside it, and
 * the gallery that takes the stage's place.
 *
 * Last of the studio's stylesheets, and only for `.desk-shell`, so the Video and Sprites
 * studios keep the layouts the two before it give them.
 */
export const deskStyles = css`
  [hidden] { display: none !important; }

  .desk-shell {
    flex: 1; min-height: 0; display: grid; background: var(--oppai-bg);
    grid-template-columns: 412px minmax(0, 1fr); grid-template-rows: minmax(0, 1fr) auto;
  }
  .desk-shell.no-desk { grid-template-columns: minmax(0, 1fr); }
  .desk { grid-row: 1 / 3; grid-column: 1; min-width: 0; min-height: 0; display: flex; flex-direction: column; margin: 0 0 18px 18px; border-radius: 20px; background: var(--oppai-nav); overflow: hidden; }
  .desk-stage, .desk-gallery { grid-row: 1; grid-column: -2 / -1; min-width: 0; min-height: 0; }
  .desk-stage { display: flex; flex-direction: column; }
  .desk-gallery { overflow: hidden; }
  .desk-gallery > * { height: 100%; }
  .desk-dock { grid-row: 2; grid-column: -2 / -1; min-width: 0; padding: 10px 18px 18px; }

  /* ── the desk ───────────────────────────────────────────────────────── */
  .desk-home { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; padding: 14px 16px 20px; display: flex; flex-direction: column; gap: 20px; }
  .desk-part-of { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
  .desk-line { display: flex; align-items: center; gap: 4px; min-height: 40px; margin-bottom: -4px; }
  .desk-line .grow { flex: 1; }
  .desk-line label, .desk-k { font-size: 17px; font-weight: 600; letter-spacing: -0.01em; color: var(--oppai-text); }
  .desk-hint { margin: 0; font-size: 14px; line-height: 1.45; color: var(--oppai-text-muted); }
  .desk-v { padding: 8px 0; border: 0; background: none; color: var(--oppai-text-dim); font: inherit; font-size: 14px; font-weight: 500; font-variant-numeric: tabular-nums; }
  button.desk-v { cursor: pointer; text-decoration: underline; text-decoration-color: var(--oppai-border-strong); text-underline-offset: 3px; }
  button.desk-v:hover { color: var(--oppai-text); text-decoration-color: currentColor; }
  .desk-icon {
    flex: none; width: 40px; height: 40px; border: 0; border-radius: 10px; background: none; color: var(--oppai-text-dim); display: grid; place-items: center; cursor: pointer;
  }
  .desk-icon:hover { background: var(--oppai-nav-hover); color: var(--oppai-text); }
  .desk-icon.on { background: var(--oppai-primary); color: var(--oppai-on-primary); }
  .desk-icon .material-symbols-rounded { font-size: 21px; }
  .desk-add {
    height: 40px; padding: 0 12px 0 8px; border: 0; border-radius: 10px; background: none; color: var(--oppai-text); font: inherit; font-size: 15px; font-weight: 600;
    display: inline-flex; align-items: center; gap: 5px; cursor: pointer;
  }
  .desk-add:hover { background: var(--oppai-nav-hover); }
  .desk-add .material-symbols-rounded { font-size: 20px; }
  .desk :focus-visible, .desk-stage :focus-visible { outline: 3px solid var(--oppai-primary); outline-offset: 2px; }

  .desk-model {
    display: flex; align-items: center; gap: 12px; padding: 8px 12px 8px 8px; border: 0; border-radius: 14px; background: var(--oppai-surface); color: var(--oppai-text);
    font: inherit; text-align: left; cursor: pointer;
  }
  .desk-model:hover { background: var(--oppai-surface-2); }
  .desk-model > img, .desk-model > .gen-icon { flex: none; width: 48px; height: 48px; border-radius: 10px; object-fit: cover; object-position: top; background: var(--oppai-surface-2); display: grid; place-items: center; }
  .desk-model-text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
  .desk-model-text b { font-size: 16px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .desk-model-text span { display: flex; align-items: center; gap: 6px; font-size: 14px; color: var(--oppai-text-muted); }
  .desk-model > .material-symbols-rounded { font-size: 22px; color: var(--oppai-text-muted); }

  /* What is typed on is paper, as it is in the dock on every other screen. */
  .desk .prompt-field { border-radius: 14px; background: var(--oppai-field); color: var(--oppai-field-ink); }
  .desk .prompt-field.negative { border: 0; }
  .desk .prompt-field textarea, .desk .prompt-field textarea:focus {
    display: block; box-sizing: border-box; width: 100%; min-height: 132px; padding: 12px 14px; border: 0; border-radius: 14px; background: none; color: var(--oppai-field-ink);
    font: inherit; font-size: 17px; font-weight: 500; line-height: 1.45; outline: 0; resize: vertical; field-sizing: content; max-height: 46vh;
  }
  .desk .prompt-field textarea::placeholder { color: var(--oppai-field-dim); opacity: 1; }
  .desk .prompt-field:focus-within { box-shadow: 0 0 0 2px var(--oppai-nav), 0 0 0 5px var(--oppai-primary); }
  .desk .prompt-field.negative textarea, .desk .prompt-field.negative textarea:focus { min-height: 60px; padding-top: 28px; font-size: 15px; }
  .desk .field-tag.negative { top: 8px; left: 14px; font-size: 13px; font-weight: 600; color: var(--oppai-field-dim); }
  /* It opens under the box it is for: the desk's own edge would cut it off above. */
  .desk .complete { top: calc(100% + 6px); bottom: auto; max-height: 280px; color: var(--oppai-text); }

  .desk .pop { position: relative; inset: auto; width: auto; max-height: 340px; box-shadow: none; background: var(--oppai-surface); }
  .desk .trigger-row { flex-wrap: wrap; }
  .desk .trig-open { height: 36px; border: 0; border-radius: 10px; background: var(--oppai-surface); font-size: 14px; }
  .desk .trig-open:hover, .desk .trig-open.on { background: var(--oppai-surface-2); }
  .desk .trig-picked { flex: 1 1 100%; flex-wrap: wrap; overflow: visible; }
  .desk .trig-picked:has(.trig-none) { flex: 1; }
  .desk .trig-chip { height: 32px; border-radius: 9px; font-size: 14px; }
  .desk .trig-chip button { width: 28px; height: 28px; }
  .desk .trig-none { font-size: 14px; white-space: normal; }

  .desk-start {
    height: 52px; border: 1.5px dashed var(--oppai-border-strong); border-radius: 14px; background: none; color: var(--oppai-text-dim); font: inherit; font-size: 15px; font-weight: 600;
    display: flex; align-items: center; justify-content: center; gap: 9px; cursor: pointer;
  }
  .desk-start:hover, .desk-start.over { border-color: var(--oppai-primary); color: var(--oppai-text); background: var(--oppai-surface); }
  .desk-start > * { pointer-events: none; }
  .desk .source-bar, .desk .editing-bar { margin: 0; border: 0; border-radius: 14px; background: var(--oppai-surface); font-size: 14px; }
  .desk .source-bar > img { width: 72px; height: 88px; border-radius: 10px; }
  .desk .source-strength { width: 100%; }
  .desk .source-strength input { flex: 1; width: auto; min-width: 0; accent-color: var(--oppai-primary); }
  .desk .source-hint { font-size: 13px; }

  .desk-lora { display: grid; grid-template-columns: 44px minmax(0, 1fr) auto 40px; grid-template-rows: auto auto; column-gap: 10px; align-items: center; padding: 6px 4px 6px 6px; border-radius: 14px; background: var(--oppai-surface); }
  .desk-lora > img, .desk-lora > .gen-icon { grid-row: 1 / 3; width: 44px; height: 44px; border-radius: 9px; object-fit: cover; object-position: top; background: var(--oppai-surface-2); display: grid; place-items: center; }
  .desk-lora-name { font-size: 15px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .desk-lora b { font-size: 14px; font-weight: 600; font-variant-numeric: tabular-nums; color: var(--oppai-text-dim); }
  .desk-lora input { grid-column: 2 / 4; grid-row: 2; width: 100%; min-width: 0; margin: 2px 0; accent-color: var(--oppai-primary); }
  .desk-lora .desk-icon { grid-column: 4; grid-row: 1 / 3; }
  .desk-lora.worn > .desk-lora-name, .desk-lora.worn > b { grid-row: 1 / 3; }

  .desk-shapes { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 4px; }
  .desk-shapes button {
    min-width: 0; padding: 10px 4px 9px; border: 0; border-radius: 12px; background: var(--oppai-surface); color: var(--oppai-text-dim); font: inherit; font-size: 13px; font-weight: 600;
    display: flex; flex-direction: column; align-items: center; gap: 6px; cursor: pointer;
  }
  .desk-shapes button:hover { background: var(--oppai-surface-2); color: var(--oppai-text); }
  .desk-shapes button.on { background: var(--oppai-primary); color: var(--oppai-on-primary); }
  .shape-box { width: 30px; height: 30px; display: grid; place-items: center; }
  .shape-box i { box-sizing: border-box; border: 2px solid currentColor; border-radius: 4px; }

  .desk .people-seg { display: inline-flex; }
  .desk .people-cycle { display: none; }
  .desk .people-strip { padding: 10px; border: 0; border-radius: 14px; background: var(--oppai-surface); }
  .desk .people-strip:empty { display: none; }
  .desk .people-grid { display: flex; flex-direction: column; overflow: visible; }
  .desk .people-hint { display: block; flex: 1 1 100%; font-size: 13px; }
  .desk .count-seg button { width: 40px; height: 40px; font-size: 15px; font-weight: 600; }
  .desk .count-seg .material-symbols-rounded { display: none; }

  .desk-rows { display: flex; flex-direction: column; margin: 0 -8px; }
  .desk-row {
    display: flex; align-items: center; gap: 12px; min-height: 58px; padding: 7px 8px; border: 0; border-radius: 12px; background: none; color: var(--oppai-text); font: inherit;
    text-align: left; cursor: pointer;
  }
  .desk-row:hover { background: var(--oppai-nav-hover); }
  .desk-row > .material-symbols-rounded { flex: none; font-size: 22px; color: var(--oppai-text-dim); }
  .desk-row-text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
  .desk-row-text b { font-size: 15px; font-weight: 600; }
  .desk-row-text span { font-size: 14px; color: var(--oppai-text-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .desk-row-act { flex: none; font-size: 14px; font-weight: 600; color: var(--oppai-text-dim); }

  /* A part of the desk opened up, in the desk's place. */
  .desk-part { flex: 1; min-height: 0; display: flex; flex-direction: column; animation: oppai-fade-in 0.14s ease both; }
  .desk-part .drawer-head { padding: 0 10px 0 8px; gap: 4px; }
  .desk-part-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .desk-part .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  .desk-part .card.on { border-color: var(--oppai-primary); box-shadow: 0 0 0 2px var(--oppai-primary); }
  .desk-part .card { width: 100%; border-radius: 12px; }
  .desk-part .card-art, .desk-part .card-blank { width: 100%; height: auto; aspect-ratio: 3 / 4; }
  .desk-part .card-name { padding: 7px 8px 8px; font-size: 14px; font-weight: 600; }

  /* ── the button ─────────────────────────────────────────────────────── */
  .desk-foot { flex: none; padding: 12px 16px 16px; background: var(--oppai-nav); box-shadow: 0 -14px 18px -8px var(--oppai-nav); position: relative; z-index: 3; }
  .desk-go { display: flex; align-items: center; gap: 8px; min-width: 0; }
  .desk-go .count-seg { background: var(--oppai-surface); }
  .desk-go .count-seg button { width: 36px; height: 54px; font-size: 15px; font-weight: 600; }
  .desk-go .generate {
    flex: 1; min-width: 0; width: auto; height: 54px; margin: 0; padding: 0 16px; border: 0; border-radius: 14px; box-shadow: none; background: var(--oppai-primary); color: var(--oppai-on-primary);
    font: inherit; font-size: 17px; font-weight: 700; letter-spacing: 0; display: inline-flex; align-items: center; justify-content: center; gap: 8px; white-space: nowrap; cursor: pointer;
  }
  .desk-go .generate:hover:not(:disabled) { transform: none; filter: brightness(1.08); }
  .desk-go .generate:disabled { opacity: 0.5; cursor: default; }
  .desk-go .generate.cancel { background: none; box-shadow: inset 0 0 0 2px var(--oppai-primary); color: var(--oppai-text); }
  .desk-go .generate .material-symbols-rounded { font-size: 22px; }
  .desk-go .queue-btn, .desk-go .queue-btn.hot:not(:disabled), .desk-go .queue-btn:hover:not(:disabled) {
    flex: none; position: relative; width: 54px; height: 54px; padding: 0; border: 0; border-radius: 14px; background: var(--oppai-surface); color: var(--oppai-text); display: grid; place-items: center;
  }
  .desk-go .queue-btn b { position: absolute; top: 5px; right: 5px; }

  /* ── the stage ──────────────────────────────────────────────────────── */
  .desk-stage .stage-alert { margin: 0 18px 10px; font-size: 14px; }
  .desk-canvas { flex: 1; min-height: 0; display: flex; }
  .desk-canvas .canvas-wrap { flex: 1; min-width: 0; margin: 0 0 0 18px; }
  .desk-canvas .canvas-wrap:last-child { margin-right: 18px; }
  .mode-image .studio-head .sub-switch { margin-left: 18px; }
  .desk-canvas .canvas-stage.viewer-stage { padding: 0; border-radius: 20px; background: var(--md-sys-color-surface-container-lowest); }
  .desk-canvas .view-img { max-width: 100cqw; max-height: calc(100cqh - 40px); border-radius: 4px; }
  /* The facts under the picture on a line of their own: over it they hid its corner. */
  .desk-canvas .viewer { gap: 0; }
  .desk-canvas .view-cap { position: static; flex: none; height: 40px; align-items: center; justify-content: center; gap: 16px; }
  .desk-canvas .view-cap > span { padding: 0; background: none; backdrop-filter: none; color: var(--oppai-text-muted); font-size: 14px; font-weight: 500; }
  .desk-canvas .view-cap .cap-saved { background: none; color: var(--oppai-text); }
  .desk-canvas .view-cap .material-symbols-rounded { font-size: 16px; }
  .desk-canvas .view-nav { border: 0; border-radius: 12px; background: var(--oppai-pic-veil); color: var(--oppai-on-pic); backdrop-filter: none; }
  .desk-canvas .view-nav.prev { left: 10px; }
  .desk-canvas .view-nav.next { right: 10px; }
  .desk-canvas .view-nav:disabled { opacity: 0; }
  .desk-canvas .viewer.compare > .view-bar { margin-top: 10px; }
  .desk-canvas .viewer.compare .view-img { max-height: calc(100cqh - 72px); }
  .desk-canvas .generating-overlay { backdrop-filter: none; background: color-mix(in srgb, var(--md-sys-color-surface-container-lowest) 82%, transparent); }
  .desk-canvas .canvas-empty.welcome { background: none; }
  .desk-canvas .viewer-stage:has(> .generating-overlay) > .welcome { visibility: hidden; }
  .desk-canvas .canvas-empty.welcome strong { font-size: 28px; font-weight: 600; letter-spacing: -0.02em; }

  /* The session down the side, each picture in its own shape: the picture on the stage is
     usually tall, and a strip across the foot took the height it needed. */
  .desk-canvas .session-strip { flex: none; box-sizing: border-box; width: 92px; flex-direction: column; align-items: center; gap: 6px; padding: 0 0 0 4px; background: none; border: 0; }
  .desk-canvas .strip-label { width: auto; padding: 4px 0 2px; font-size: 13px; }
  .desk-canvas .strip-scroll { flex: 1; min-height: 0; width: 100%; box-sizing: border-box; flex-direction: column; align-items: center; gap: 6px; padding: 4px; overflow: hidden auto; scrollbar-width: none; }
  .desk-canvas .strip-thumb, .desk-canvas .strip-live, .desk-canvas .strip-q { width: 64px; height: auto; min-height: 36px; border: 0; }
  .desk-canvas .strip-thumb { aspect-ratio: 2 / 3; opacity: 1; }
  .desk-canvas .strip-thumb:hover { transform: none; }
  .desk-canvas .strip-live { height: 84px; background: var(--oppai-surface); }
  .desk-canvas .strip-q { height: 44px; background: var(--oppai-surface); flex-direction: row; }

  /* ── the dock: the way around, and the picture's tools ──────────────── */
  .desk-dock .dock { max-width: 100%; margin: 0 auto; }
  .desk-dock .dock:not(.short) { width: fit-content; }
  .desk-dock .dock.short { padding: 6px 8px; }
  .desk-dock .view-bar { min-width: 0; max-width: none; padding: 0 0 0 8px; border: 0; border-left: 1px solid color-mix(in srgb, var(--oppai-dock-ink) 20%, transparent); border-radius: 0; background: none; box-shadow: none; backdrop-filter: none; }
  .desk-dock .vb { height: 44px; min-width: 40px; border-radius: 12px; color: var(--oppai-dock-ink); font-size: 15px; font-weight: 600; }
  .desk-dock .vb .material-symbols-rounded { font-size: 22px; }
  .desk-dock .vb:hover:not(:disabled) { background: var(--oppai-dock-hover); color: var(--oppai-dock-ink); }
  .desk-dock .vb.on, .desk-dock .vb.save, .desk-dock .vb.save:hover:not(:disabled) { background: var(--oppai-dock-on); color: var(--oppai-dock-on-ink); }
  .desk-dock .vb.save.done { background: var(--oppai-dock-hover); color: var(--oppai-dock-ink); }
  .desk-dock .vb-sep { background: color-mix(in srgb, var(--oppai-dock-ink) 20%, transparent); }
  .desk-dock .vb:focus-visible { outline: 3px solid var(--oppai-dock-ink); outline-offset: -3px; }
  .desk-dock .desk-go { flex: 0 1 auto; }
  .desk-dock .desk-go .count-seg, .desk-dock .desk-go .queue-btn, .desk-dock .desk-go .queue-btn.hot:not(:disabled), .desk-dock .desk-go .queue-btn:hover:not(:disabled) { background: var(--oppai-dock-hover); color: var(--oppai-dock-ink); }
  .desk-dock .desk-go .count-seg button { height: 44px; color: var(--oppai-dock-ink); }
  .desk-dock .desk-go .count-seg button.on { background: var(--oppai-dock-on); color: var(--oppai-dock-on-ink); }
  .desk-dock .desk-go .generate { height: 44px; min-width: 150px; background: var(--oppai-dock-ink); color: var(--oppai-dock); font-size: 16px; }
  .desk-dock .desk-go .generate.cancel { background: none; box-shadow: inset 0 0 0 2px var(--oppai-dock-ink); color: var(--oppai-dock-ink); }
  .desk-dock .desk-go .queue-btn, .desk-dock .desk-go .queue-btn.hot:not(:disabled), .desk-dock .desk-go .queue-btn:hover:not(:disabled) { width: 44px; height: 44px; }
  .desk-dock .desk-go .queue-btn b { background: var(--oppai-dock-ink); color: var(--oppai-dock); }

  .desk-shell.lora-dragging .desk { filter: opacity(0.4); transition: filter 0.15s ease; }

  @media (max-width: 1180px) {
    .desk-shell { grid-template-columns: 348px minmax(0, 1fr); }
    .desk { margin-left: 12px; }
    .desk-canvas .canvas-wrap { margin-left: 12px; }
    .desk-dock { padding: 10px 12px 18px; }
    .desk-dock .vb { min-width: 36px; padding: 0 6px; }
    .desk-dock .vb.save { padding: 0 10px; }
    .desk-canvas .session-strip { width: 80px; }
    .desk-foot { padding: 10px 12px 12px; }
    .desk-foot .count-seg button { width: 31px; }
    .desk-foot .generate { padding: 0 8px; font-size: 16px; }
  }

  /* One column: the picture, what is done to it, the desk; the button stays in the dock. */
  @media (max-width: 900px) {
    .desk-shell, .desk-shell.no-desk { display: flex; flex-direction: column; }
    .desk-stage { order: 1; }
    .desk-gallery { order: 1; height: calc(100dvh - 250px); min-height: 380px; }
    .desk-stage, .desk-gallery { scroll-margin-top: 116px; }
    .desk { order: 2; margin: 12px 10px 0; overflow: visible; }
    .desk-shell.on-gallery .desk { display: none; }
    .desk-home { flex: none; overflow: visible; padding: 12px 12px 16px; }
    .desk-dock { order: 3; position: sticky; bottom: 0; z-index: 6; margin-top: auto; padding: 8px 10px calc(10px + env(safe-area-inset-bottom, 0px)); }
    .desk-dock .dock, .desk-dock .dock:not(.short) { width: fit-content; max-width: 100%; }
    .desk-dock .desk-go .generate { min-width: 0; }
    .desk-stage .stage-alert { margin: 0 10px 10px; }
    .desk-canvas { flex: none; flex-direction: column; }
    .desk-canvas .canvas-wrap, .desk-canvas .canvas-wrap:last-child { margin: 0 10px; }
    .mode-image .studio-head .sub-switch { margin-left: 0; }
    .desk-canvas .canvas-stage.viewer-stage { height: 52vh; min-height: 260px; border-radius: 16px; }
    .desk-canvas .viewer-stage:has(> .welcome) { height: auto; min-height: 0; container-type: inline-size; overflow: visible; }
    .desk-canvas .canvas-empty.welcome { width: 100%; min-height: 0; padding: 22px 16px; }
    .desk-canvas .canvas-empty.welcome .welcome-tips { display: none; }
    .desk-canvas .session-strip { width: auto; flex-direction: row; padding: 8px 10px 0; }
    .desk-canvas .strip-scroll { flex-direction: row; overflow: auto hidden; padding: 4px; }
    .desk-canvas .strip-thumb { width: auto; height: 64px; }
    .desk-canvas .strip-live, .desk-canvas .strip-q { width: 48px; height: 64px; }
    .desk-stage > .view-bar { flex: none; max-width: none; margin: 8px 10px 0; padding: 4px; border: 0; border-radius: 14px; background: var(--oppai-surface); box-shadow: none; }
    .desk-stage > .view-bar .vb { height: 44px; min-width: 44px; }
    .desk-stage > .view-bar .vb .material-symbols-rounded { font-size: 22px; }
    .desk-part {
      position: fixed; z-index: 91; left: 0; right: 0; bottom: 0; max-height: 80dvh; border-radius: 22px 22px 0 0; background: var(--oppai-nav);
      box-shadow: 0 -18px 50px rgba(20, 8, 5, 0.5); animation: studio-sheet-in 0.28s var(--oppai-ease-emphasized) both;
    }
    .desk-part .drawer-head { padding: 0 10px 0 16px; }
    .desk .people-grid > .pass-card { scroll-snap-align: none; }
  }
  @media (max-width: 700px) {
    .desk-dock .dock, .desk-dock .dock:not(.short) { width: 100%; }
    .desk-dock .desk-go { flex: 1 1 100%; }
  }
  @media (max-width: 380px) {
    .desk-dock .desk-go .count-seg button { width: 30px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .desk-part { animation: none; }
  }
`;
