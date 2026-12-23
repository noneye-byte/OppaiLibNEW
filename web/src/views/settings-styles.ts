import { css } from "lit";

// How a setting looks, for every panel of Settings.
//
// The Launchy and MCP panels are elements of their own and each carried its own copy of
// these rules, which had drifted: smaller type, rounder buttons, headings a size down.
// They are written once here and the three share them.
//
// A section is a sheet with its settings on it, a hairline between each. A setting is its
// name and a line about it on the left and its control on the right; one too wide for that
// (`stack`) has the control underneath.
export const settingsStyles = css`
  :host { display: block; }
  .card {
    background: var(--oppai-surface);
    border-radius: 18px;
    padding: 6px 22px;
    margin-bottom: 14px;
  }
  .card > h3 {
    margin: 0;
    padding: 16px 0 2px;
    font-size: 19px;
    font-weight: 650;
    letter-spacing: -0.015em;
    color: var(--oppai-text);
  }
  .card-sub {
    margin: 0;
    padding: 0 0 12px;
    max-width: 68ch;
    font-size: 14px;
    line-height: 1.45;
    color: var(--oppai-text-muted);
  }
  .card > .card-sub:first-child { padding-top: 14px; }

  .field {
    display: flex;
    align-items: center;
    gap: 14px 24px;
    padding: 15px 0;
  }
  .field + .field, .clip-paste + .field, .field-help + .field { border-top: 1px solid var(--oppai-border); }
  .field-text { flex: 1; min-width: 0; }
  .field-label { font-size: 16px; font-weight: 600; letter-spacing: -0.005em; }
  .field-help { margin-top: 2px; max-width: 68ch; font-size: 14px; line-height: 1.45; color: var(--oppai-text-muted); }
  .field-control { flex-shrink: 0; max-width: 100%; display: flex; align-items: center; gap: 8px; }
  /* For a control too wide to sit beside its name. */
  .field.stack { display: block; }
  .field.stack .field-control { margin-top: 10px; }
  .field.found { animation: setting-found 1.6s ease-out; border-radius: 10px; }
  @keyframes setting-found {
    0%, 55% { background: color-mix(in srgb, var(--oppai-primary) 24%, transparent); box-shadow: 0 0 0 10px color-mix(in srgb, var(--oppai-primary) 24%, transparent); }
  }
  code { font-size: 0.93em; overflow-wrap: anywhere; }

  /* The rest of what there is to say about a setting. It used to all be on the page: a
     dozen lines about a folder most people never touch, above the box to type it in. */
  .more { margin-top: 4px; }
  .more > summary {
    display: inline-flex; align-items: center; gap: 2px;
    min-height: 24px; cursor: pointer; list-style: none;
    font-weight: 600; color: var(--oppai-text-dim);
  }
  .more > summary::-webkit-details-marker { display: none; }
  .more > summary::after { content: "expand_more"; font-family: "Material Symbols Rounded"; font-size: 18px; font-weight: 400; line-height: 1; font-feature-settings: "liga"; }
  .more[open] > summary::after { transform: rotate(180deg); }
  .more > summary:hover { color: var(--oppai-text); }
  .more > div { padding: 4px 0 2px; }

  /* What the server found for a setting: a fact, not advice, so it reads in the body
     colour and only turns red or green when it is a verdict. */
  .field-status { margin-top: 6px; font-size: 14px; color: var(--oppai-text); overflow-wrap: anywhere; }
  .field-status.ok { color: var(--oppai-primary-bright); }
  .field-status.bad, .warn { color: var(--oppai-error); }
  .dot { width: 10px; height: 10px; border-radius: 50%; flex: 0 0 auto; background: var(--oppai-text-muted); }
  .dot.on { background: var(--oppai-primary-bright); }
  .dot.bad { background: var(--oppai-error); }

  input[type="text"], input[type="number"], input[type="password"], input:not([type]), select, textarea {
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    min-height: 44px;
    padding: 10px 14px;
    border: 1px solid transparent;
    border-radius: 12px;
    background: var(--oppai-surface-2);
    color: var(--oppai-text);
    font: inherit;
    font-size: 15px;
    outline: none;
  }
  input::placeholder, textarea::placeholder { color: var(--oppai-text-muted); }
  input:focus, select:focus, textarea:focus { border-color: var(--oppai-primary); }
  input[disabled], select[disabled], textarea[disabled] { opacity: 0.55; }
  input[type="number"] { width: 110px; }
  input[type="range"] { width: 180px; max-width: 100%; accent-color: var(--oppai-primary); }
  .field:not(.stack) .field-control select { width: auto; max-width: 320px; }

  .btn-primary, .btn, .btn-inline {
    box-sizing: border-box;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    min-height: 44px;
    padding: 0 18px;
    border: 0;
    border-radius: 12px;
    background: var(--oppai-surface-2);
    color: var(--oppai-text);
    font: inherit;
    font-size: 15px;
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
  }
  .btn-inline { min-height: 40px; padding: 0 14px; font-size: 14px; }
  .btn-primary { background: var(--oppai-primary); color: var(--oppai-on-primary); }
  .btn.danger { color: var(--oppai-error); }
  .btn-primary .material-symbols-rounded, .btn .material-symbols-rounded, .btn-inline .material-symbols-rounded { font-size: 19px; }
  .btn-primary[disabled], .btn[disabled], .btn-inline[disabled] { opacity: 0.5; cursor: default; }
  @media (hover: hover) {
    .btn:not([disabled]):hover, .btn-inline:not([disabled]):hover { background: color-mix(in srgb, var(--oppai-surface-2) 86%, var(--oppai-text)); }
    .btn-primary:not([disabled]):hover { background: color-mix(in srgb, var(--oppai-primary) 90%, var(--oppai-on-primary)); }
  }
  :is(button, summary, a):focus-visible { outline: 2px solid var(--oppai-primary-bright); outline-offset: 2px; }

  .banner { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; padding: 12px 16px; border-radius: 14px; font-size: 14px; line-height: 1.45; overflow-wrap: anywhere; }
  .banner .material-symbols-rounded { flex-shrink: 0; }
  .banner.info { background: var(--oppai-surface-2); color: var(--oppai-text-dim); }
  .banner.error { background: color-mix(in srgb, var(--oppai-error) 16%, var(--oppai-surface)); color: var(--oppai-error); }
  .banner.ok { background: var(--oppai-primary-container); color: var(--oppai-primary-bright); }
  .card .banner { margin: 8px 0 14px; }

  @media (max-width: 600px) {
    .card { padding: 4px 16px; border-radius: 16px; }
    /* The words need a line's worth of room or the control goes under them. */
    .field { flex-wrap: wrap; }
    .field-text { flex: 1 1 200px; }
  }
`;
