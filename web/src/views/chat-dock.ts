import { css } from "lit";

/**
 * Chat under one dock: her on the left at the height of the room, the conversation on
 * the right in plain type, and the message box in the dock along the foot of both.
 *
 * Chat was drawn on Material's palette through a layer of its own names (--side, --main,
 * --bubble, --accent…). Those names are kept — eight hundred rules read them — and
 * pointed at the shell's tokens here, with the layout and the shapes that differ redrawn
 * after them. This sheet comes last in chat's styles, so it wins wherever the two meet,
 * chat's own @media rules included: anything a phone needs is said again at the foot.
 */
export const chatDock = css`
  :host {
    font: 400 16px/1.45 var(--oppai-font);
    --side: var(--oppai-nav);
    --main: var(--oppai-bg);
    --hover: var(--oppai-nav-hover);
    --input: var(--oppai-surface);
    --bubble: var(--oppai-surface-2);
    --muted: var(--oppai-text-muted);
    --line: var(--oppai-border);
    --accent: var(--oppai-primary);
    --on-accent: var(--oppai-on-primary);
    --bar: 68px;
    --stage-w: clamp(300px, 46vw, 860px);
  }

  .icon-btn { border-radius: 10px; width: 40px; height: 40px; color: var(--oppai-text-dim); }
  .icon-btn .material-symbols-rounded { font-size: 22px; }
  .icon-btn:hover { background: var(--oppai-nav-hover); color: var(--oppai-text); }
  .icon-btn.on { background: var(--oppai-primary); color: var(--oppai-on-primary); }
  :is(.icon-btn, .chat-row, .nav-row, .autobar-btn):focus-visible { outline: 3px solid var(--oppai-primary); outline-offset: 1px; }

  /* ── the room ──
     Two columns over two rows. She has the left one top to bottom, so the room goes on
     behind the dock; the conversation stops where the dock begins, because a message
     under it could not be read. The dock's row is as tall as what is in it, so a long
     message or an attached picture pushes the conversation up rather than covering it. */
  .client, .client.with-stage {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: minmax(0, 1fr) auto;
  }
  .client.with-stage { grid-template-columns: var(--stage-w) minmax(0, 1fr); }
  .main { grid-area: 1 / 1; }
  .client.with-stage .main { grid-area: 1 / 2; }
  .client > .stage { grid-area: 1 / 1 / 3 / 2; }
  form.composer-form {
    grid-area: 2 / 1 / 3 / -1;
    justify-self: center;
    z-index: 6;
    width: min(920px, calc(100% - 32px));
    box-sizing: border-box;
    padding: 8px 0 max(18px, calc(env(safe-area-inset-bottom) + 10px));
    border: 0;
    background: none;
  }

  /* ── the list, a panel over her ── */
  .side-scrim { display: none; }
  .side {
    display: none;
    position: absolute;
    inset: 0 auto 0 0;
    z-index: 14;
    width: min(400px, 100%);
    background: var(--oppai-nav);
    border: 0;
    box-shadow: var(--oppai-shadow-pop);
  }
  .client.nav-open .side { display: flex; animation: chat-fade 0.14s ease both; }
  .client.nav-open .side-scrim { display: block; position: absolute; inset: 0; z-index: 13; background: var(--oppai-scrim); }
  .side-head { padding: 0 10px 0 20px; gap: 6px; }
  .side-head h1 { font-size: 27px; font-weight: 600; letter-spacing: -0.02em; }
  .search {
    margin: 2px 12px 12px; height: 44px; padding: 0 12px; box-sizing: border-box; border-radius: 12px; gap: 10px;
    background: var(--oppai-field); border: 0; color: var(--oppai-field-ink);
  }
  .search input { font-size: 16px; color: inherit; }
  .search input::placeholder { color: var(--oppai-field-dim); opacity: 1; }
  .chats, .friends { padding: 0 12px 12px; }
  .chat-row { border-radius: 12px; padding: 9px 10px; grid-template-columns: 46px minmax(0, 1fr) auto; gap: 1px 12px; }
  .chat-row:hover { background: var(--oppai-nav-hover); }
  .chat-avatar { width: 46px; height: 46px; }
  .chat-name { font-weight: 600; font-size: 16px; }
  .chat-preview { color: var(--oppai-text-muted); font-size: 14px; }
  .chat-time { font-size: 13px; }
  .chat-wrap.on .chat-row { background: var(--oppai-primary-container); color: var(--md-sys-color-on-primary-container); }
  .chat-wrap.on :is(.chat-name, .chat-preview, .chat-time) { color: inherit; }
  .pick { border-radius: 12px; }
  .pick-cat, .nav-cat { font-size: 14px; font-weight: 600; color: var(--oppai-text-muted); }
  .dropzone { border-color: var(--oppai-border-strong); border-radius: 12px; background: transparent; }
  .dropzone .material-symbols-rounded { color: var(--oppai-primary); }

  /* ── the open chat ── */
  .main { background: var(--oppai-bg); }
  .top { padding: 0 14px 0 24px; gap: 8px; border-bottom: 0; background: none; }
  .bar-home { display: grid; }
  .client.with-stage .bar-home, .client.with-stage :is(.on-stage, .stage-toggle) { display: none; }
  .top .words { flex: 1; overflow-x: auto; scrollbar-width: none; }
  .top .words::-webkit-scrollbar { display: none; }
  .word.add { align-self: center; display: grid; place-items: center; }
  .word.add .material-symbols-rounded { font-size: 26px; }
  .top-actions { gap: 2px; flex-shrink: 0; }
  .quick-mode { height: 40px; border-radius: 10px; background-color: var(--oppai-surface); border: 0; font-size: 14px; }
  .under-top { display: flex; align-items: center; gap: 10px; min-height: 30px; padding: 0 24px 6px; }
  .under-top .top-avatar { width: 26px; height: 26px; flex: 0 0 26px; font-size: 10px; }
  .client.with-stage .under-top > .top-avatar { display: none; }
  .presence { font-size: 15px; color: var(--oppai-text-dim); }
  .status-dot { background: var(--oppai-text-muted); }
  .status-dot.online { background: var(--oppai-success); }

  /* Her words are the page; yours are what is set on it. The header already says who she
     is, so no face is repeated down the side. */
  .log { padding: 8px 28px 14px; }
  .msg { grid-template-columns: minmax(0, min(88%, 680px)); gap: 0; margin-top: 4px; }
  .msg.mine { grid-template-columns: minmax(0, min(78%, 560px)); }
  .msg.first { margin-top: 16px; }
  .msg > .avatar { display: none; }
  .bubble { padding: 3px 0; border-radius: 0; background: none; font-size: 17px; line-height: 1.45; }
  .msg.mine .bubble { padding: 10px 16px; border-radius: 16px 16px 4px 16px; background: var(--oppai-surface-2); color: var(--oppai-text); }
  .msg.mine:not(.last) .bubble, .msg.mine:not(.first) .bubble { border-radius: 16px 16px 4px 16px; }
  .meta { font-size: 13px; opacity: 1; margin-top: 4px; color: var(--oppai-text-muted); }
  .msg.theirs .meta { justify-content: flex-start; }
  .receipt { font-size: 13px; color: var(--oppai-text-muted); }
  .typing-row .bubble { padding: 10px 0; }
  .msg.mine .text .speech { color: inherit; }
  .msg.mine .text code { background: var(--oppai-nav-hover); }
  .msg.mine .quote { border-left-color: var(--oppai-primary); background: var(--oppai-nav-hover); }
  .msg.mine .quote strong { color: var(--oppai-text); }
  .msg.theirs .msg-actions { right: auto; left: 0; top: -30px; }
  .msg-actions { background: var(--oppai-surface-2); border: 0; box-shadow: var(--oppai-shadow-pop); }
  .reaction, .react-row { background: var(--oppai-surface-2); border-color: var(--oppai-border-strong); }
  .day { background: transparent; border: 0; color: var(--oppai-text-muted); font-size: 14px; font-weight: 500; }
  .intro h2 { font-size: 28px; font-weight: 600; letter-spacing: -0.02em; }

  /* ── the dock's field, which here grows with what you write ── */
  .composer { align-items: flex-end; }
  .box.dock-field { box-sizing: border-box; height: auto; min-height: 52px; align-items: flex-end; gap: 2px; padding: 6px 8px; border: 0; border-radius: 14px; }
  .box.dock-field textarea { padding: 8px 6px; color: inherit; font-size: 16px; font-weight: 500; }
  .box.dock-field textarea::placeholder { color: var(--oppai-field-dim); opacity: 1; }
  .attach-btn .material-symbols-rounded { font-size: 22px; }
  .attach-btn { width: 40px; height: 40px; flex: 0 0 40px; border-radius: 10px; color: var(--oppai-field-ink); }
  .attach-btn:hover { background: color-mix(in srgb, var(--oppai-field-ink) 12%, transparent); color: var(--oppai-field-ink); }
  .dock-btn.send { width: 52px; height: 52px; flex: 0 0 52px; border-radius: 14px; background: var(--oppai-dock-ink); color: var(--oppai-dock); }
  .dock-btn.send:disabled { opacity: 1; background: var(--oppai-dock-hover); color: var(--oppai-dock-ink); }
  .attachment { border: 0; border-radius: 14px; background: var(--oppai-surface-2); box-shadow: var(--oppai-shadow-pop); }
  .attachment-copy strong { font-size: 15px; }
  .attachment-copy span, .link-preview .link-host { font-size: 14px; }

  /* ── her ── */
  .stage { background: var(--md-sys-color-surface-container-lowest); border: 0; }
  .stage-home { position: absolute; left: 18px; top: 12px; z-index: 4; }
  .stage-home .home-mark { color: var(--oppai-on-pic); filter: drop-shadow(0 1px 5px rgba(44, 20, 14, 0.8)); }
  .stage-grip { left: auto; right: -3px; }
  .stage-art { inset: 24px 8px 84px; }
  .stage-ground { bottom: 104px; }
  .stage-tools { top: 14px; right: 14px; gap: 8px; padding: 0; background: none; backdrop-filter: none; opacity: 1; }
  .stage-tools .icon-btn { width: 44px; height: 44px; border-radius: 12px; background: var(--oppai-pic-veil); color: var(--oppai-on-pic); }
  .stage-tools .icon-btn:hover { background: #2C140E; }
  .stage-tools .icon-btn.on { background: var(--oppai-primary); color: var(--oppai-on-primary); }
  .stage-tools .icon-btn .material-symbols-rounded { font-size: 22px; }
  /* Her last line is in the conversation beside her; over her head it was said twice. */
  .stage-bubble.quote { display: none; }
  .stage-bubble { top: 72px; }
  /* How she is, as labels on the room rather than a card across her. Her name and the
     model are in the header. */
  .stage-glass { left: 16px; right: 16px; bottom: 112px; padding: 0; gap: 8px; background: none; border: 0; box-shadow: none; backdrop-filter: none; }
  .stage-who { display: none; }
  .stage-chip { padding: 6px 11px; border-radius: 10px; font-size: 14px; font-weight: 600; }
  .stage-chip, .stage-chip.doing { background: var(--oppai-pic-veil); color: var(--oppai-on-pic); }
  .stage-chip .material-symbols-rounded { font-size: 17px; color: inherit; }
  .stage-heat { width: fit-content; min-width: 190px; padding: 6px 11px; box-sizing: border-box; border-radius: 10px; background: var(--oppai-pic-veil);
    color: var(--oppai-on-pic); font-size: 14px; letter-spacing: 0; text-transform: none; }
  .stage-heat i { background: rgba(248, 236, 222, 0.28); }
  .stage-heat i.on { background: #E7CEB4; }
  .stage .call-tray { bottom: 200px; }

  /* ── settings, which take the whole room ── */
  .client.settings-open { grid-template-columns: minmax(0, 1fr); }
  .client.settings-open .main { grid-area: 1 / 1; }
  .client.settings-open .stage { display: none; }
  .client.settings-open .bar-home { display: grid; }
  /* Nothing to say to her from here: the dock is only the way around. */
  .client.settings-open form.composer-form { width: fit-content; }
  .client.settings-open .composer > :is(.box, .send) { display: none; }
  .settings { box-shadow: none; grid-template-columns: 250px minmax(0, 1fr); }
  .settings label, .settings .field, .settings select { font-size: 15px; }
  .settings label { font-weight: 500; color: var(--oppai-text-dim); gap: 6px; }
  .settings .field, .settings select { border: 0; border-radius: 10px; padding: 10px 12px; background: var(--oppai-surface); color: var(--oppai-text); }
  .settings .group :is(.field, select) { background: var(--oppai-surface-2); }
  .settings textarea.field { min-height: 92px; }
  .settings :is(.field, select):focus-visible { outline: 3px solid var(--oppai-primary); outline-offset: 1px; }
  .settings :is(small, .hint, summary, .sampling, p) { font-size: 14px; }
  .settings .group h3 { font-size: 18px; font-weight: 600; letter-spacing: -0.01em; color: var(--oppai-text); }
  .settings-nav { background: none; padding: 14px 14px 14px 20px; }
  .nav-row { border-radius: 10px; color: var(--oppai-text-dim); font-size: 15px; }
  .nav-row:hover { background: var(--oppai-nav-hover); color: var(--oppai-text); }
  .nav-row.on { background: var(--oppai-primary); color: var(--oppai-on-primary); font-weight: 600; }
  .nav-row.on .material-symbols-rounded { color: inherit; }
  .settings-head strong { font-size: 24px; font-weight: 600; letter-spacing: -0.015em; }
  .group { border-radius: 14px; background: var(--oppai-surface); border: 0; }
  .primary, .secondary, .danger { border-radius: 10px; }
  .secondary, .file-btn { border-color: transparent; background: var(--oppai-surface-2); }
  .file-btn { border-radius: 10px; font-size: 14px; }
  .settings-head span, .settings .group h3 span { font-size: 14px; }
  .primary { background: var(--oppai-primary); color: var(--oppai-on-primary); border-color: transparent; font-weight: 600; }
  .mem-list li { background: var(--oppai-surface); border-radius: 10px; }

  /* ── a call: her on the left as ever, and the conversation beside her ── */
  @media (min-width: 901px) {
    .client.in-call { grid-template-columns: minmax(0, 1fr) var(--call-side-w); }
    .client.in-call .call { grid-area: 1 / 1 / 3 / 2; }
    .client.in-call .main { grid-area: 1 / 2; border-left: 0; }
    .client.in-call form.composer-form { grid-area: 2 / 2; width: calc(100% - 20px); }
    .client.in-call .composer oppai-dock-nav { display: none; }
    .client.in-call .top { padding-left: 14px; }
    .client.in-call .under-top { padding-left: 14px; }
    .client.in-call .on-stage { display: grid; }
    .client.in-call .stage-toggle { display: none; }
    /* Without her face beside each line there is one column here too. */
    .client.in-call .msg { grid-template-columns: minmax(0, 94%); }
    .client.in-call .msg.mine { grid-template-columns: minmax(0, 86%); }
    .client.in-call.settings-open form.composer-form { display: none; }
  }

  @media (max-width: 960px) {
    .client.with-stage { grid-template-columns: minmax(0, 1fr); }
    .client.with-stage .main { grid-area: 1 / 1; }
    .client.with-stage .bar-home { display: grid; }
    .client.with-stage :is(.on-stage, .stage-toggle) { display: grid; }
    .client.with-stage .under-top > .top-avatar { display: grid; }
  }
  /* Her banner over a narrow chat: the header has her name and how she is. */
  .hero { border-bottom: 0; }
  .hero-name, .hero-status { display: none; }
  @media (max-width: 700px) {
    .client { display: grid; }
    .main { height: auto; }
    .side { width: 100%; }
    .top { padding: env(safe-area-inset-top) 6px 0 14px; gap: 4px; }
    .top .bar-home, .client.with-stage .top .bar-home, .client.settings-open .top .bar-home { display: none; }
    .top .stage-toggle { display: none; }
    .top .icon-btn { width: 40px; height: 44px; }
    .under-top { padding: 0 14px 4px; }
    .log { padding: 8px 14px 10px; }
    .msg, .msg.mine { grid-template-columns: minmax(0, 88%); }
    form.composer-form { width: calc(100% - 20px); padding: 6px 0 calc(env(safe-area-inset-bottom) + 10px); }
    .settings { grid-template-columns: minmax(0, 1fr); }
    .settings-nav { padding: 8px 14px; }
    .client.settings-open form.composer-form { width: calc(100% - 20px); }
    .nav-row { border-radius: 10px; }
  }
`;
