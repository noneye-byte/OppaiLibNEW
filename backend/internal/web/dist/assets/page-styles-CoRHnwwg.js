import{i as n}from"./index--GQe8Eyy.js";const i={typing:{seconds:2,loop:!0,motion:"Her thumbs tap quickly across her phone's screen"},reading:{seconds:4,loop:!0,motion:"Her eyes move slowly along the lines of the page"},gaming:{seconds:3,loop:!0,motion:"Her thumbs work the buttons of the controller"},lounging:{seconds:4,loop:!0,motion:"She shifts lazily and settles back into the sofa"},drinking:{seconds:3,loop:!0,motion:"She lifts the mug, takes a slow sip and lowers it"},eating:{seconds:3,loop:!0,motion:"She takes a bite and chews contentedly"},stretching:{seconds:3,loop:!0,motion:"She stretches her arms higher, then eases back down"},napping:{seconds:4,loop:!0,motion:"She sleeps, her shoulders rising and falling with slow breaths"},dancing:{seconds:2,loop:!0,motion:"She sways her hips and shoulders to the music"},tidying:{seconds:3,loop:!0,motion:"She slides something onto the shelf and straightens it"},drawing:{seconds:3,loop:!0,motion:"Her pencil moves in small strokes across the sketchbook"},waving:{seconds:2,loop:!0,motion:"She waves her raised hand from side to side"},undressing:{seconds:3,loop:!0,motion:"She slowly slides her clothing down off her shoulder"},teasing:{seconds:3,loop:!0,motion:"She sways her hips slowly, watching the camera"},touching:{seconds:3,loop:!0,motion:"Her hands move slowly over her body"},rubbing:{seconds:3,loop:!0,motion:"Her hand rubs slowly between her thighs"},fingering:{seconds:3,loop:!0,motion:"Her fingers move rhythmically and her hips rock"},spread:{seconds:3,loop:!0,motion:"Her thighs tremble slightly as she holds the pose"},vibrator:{seconds:3,loop:!0,motion:"Her thighs quiver and press together around the vibrator"},dildo:{seconds:3,loop:!0,motion:"She moves the toy slowly and rhythmically"},riding:{seconds:2,loop:!0,motion:"She rises and sinks rhythmically, hips rolling"},grinding:{seconds:2,loop:!0,motion:"Her hips roll forward and back against the pillow"},climax:{seconds:4,loop:!0,motion:"Her whole body shudders and tenses in waves"},afterglow:{seconds:4,loop:!0,motion:"She lies still, breathing slowly, eyes drifting shut"},talking:{seconds:2,loop:!0,motion:"She talks to the camera, her lips moving as she speaks"},greeting:{seconds:2,loop:!1,motion:"She looks up, smiles and gives a small wave hello"},startled:{seconds:1,loop:!1,motion:"She flinches back in surprise"}},s="She holds her pose and moves only a little";function l(e,o){const r=i[o];if(!r)return e;const t=e.prompt.split(new RegExp("(?<=[.!?])\\s+")).filter(a=>a.replace(/[.!?]+$/,"").trim().toLowerCase()!==s.toLowerCase()).join(" ").trim();return{...e,seconds:r.seconds,makeLoop:r.loop,prompt:t?`${r.motion}. ${t}`:`${r.motion}.`}}function d(e){const o=i[e];return o?`${o.seconds} s, ${o.loop?"loops":"plays once"}`:""}const c=n`
  /* ── the bar across the top ─────────────────────────────────────────── */
  .page-top {
    height: 68px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 24px;
    box-sizing: border-box;
    background: var(--oppai-bg);
  }
  .page-title {
    margin: 0;
    font-size: 26px;
    font-weight: 600;
    letter-spacing: -0.02em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }
  .page-title .material-symbols-rounded { font-size: 22px; color: var(--oppai-primary); }
  .page-sub { font-size: 14px; color: var(--oppai-text-muted); white-space: nowrap; font-variant-numeric: tabular-nums; }
  .page-spacer { flex: 1; min-width: 4px; }

  /* ── tools: flat, raised off the page; lit when on ──────────────────── */
  .tool {
    height: 40px;
    padding: 0 13px;
    border-radius: 10px;
    border: 0;
    background: var(--oppai-surface);
    color: var(--oppai-text);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    font: inherit;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;
    flex-shrink: 0;
    text-decoration: none;
    white-space: nowrap;
    transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
  }
  .tool:hover:not(:disabled) { background: var(--oppai-nav-hover); }
  .tool:disabled { opacity: 0.5; cursor: default; }
  .tool.icon { width: 40px; padding: 0; }
  .tool.bare { background: none; }
  .tool .material-symbols-rounded { font-size: 19px; }
  .tool.on, .tool[aria-pressed="true"] { background: var(--oppai-primary); color: var(--oppai-on-primary); }
  .tool.danger { color: var(--oppai-error); }

  /* The one thing to do on a page. */
  .primary-btn {
    height: 42px;
    padding: 0 18px;
    border-radius: 12px;
    border: none;
    background: var(--oppai-primary);
    color: var(--oppai-on-primary);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    font: inherit;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    flex-shrink: 0;
    transition: filter 0.15s ease, transform 0.2s var(--oppai-ease-spring);
  }
  .primary-btn:hover:not(:disabled) { filter: brightness(1.06); }
  .primary-btn:active:not(:disabled) { transform: scale(0.97); }
  .primary-btn:disabled { opacity: 0.55; cursor: default; }
  .primary-btn .material-symbols-rounded { font-size: 20px; }

  /* ── chips: the picked one inverted, as the library's are ───────────── */
  .chip {
    height: 40px;
    padding: 0 14px;
    border-radius: 10px;
    border: 0;
    background: var(--oppai-surface);
    color: var(--oppai-text);
    font: inherit;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;
    flex-shrink: 0;
    transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
  }
  .chip:hover { background: var(--oppai-nav-hover); }
  .chip .material-symbols-rounded { font-size: 17px; }
  .chip.on, .chip[aria-pressed="true"] { background: var(--oppai-primary); color: var(--oppai-on-primary); }
  .chip.small { height: 32px; padding: 0 11px; font-size: 14px; }
  .chip-row { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; padding: 1px 0; min-width: 0; }
  .chip-row::-webkit-scrollbar { display: none; }
  /* A tag: smaller and flat, not a control. */
  .tag {
    display: inline-flex; align-items: center; height: 26px; padding: 0 9px; border-radius: 8px;
    background: var(--oppai-surface-2); color: var(--oppai-text); font-size: 14px; white-space: nowrap;
  }

  /* ── a search box, as the library's top bar has ─────────────────────── */
  .searchbox {
    flex: 1;
    min-width: 0;
    height: 48px;
    background: var(--oppai-field);
    color: var(--oppai-field-ink);
    border: 0;
    border-radius: 12px;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 12px;
    box-sizing: border-box;
  }
  .searchbox:focus-within { box-shadow: 0 0 0 2px var(--oppai-bg), 0 0 0 5px var(--oppai-primary); }
  .searchbox > .material-symbols-rounded { font-size: 21px; }
  .searchbox input::placeholder { color: var(--oppai-field-dim); opacity: 1; }
  .searchbox input {
    flex: 1; min-width: 0; background: none; border: none; outline: none; color: inherit; font: inherit; font-size: 16px;
  }
  .searchbox input::-webkit-search-cancel-button { display: none; }

  /* A select dressed as a tool. */
  select.tool { padding: 0 30px 0 12px; appearance: none; -webkit-appearance: none; background-image:
      linear-gradient(45deg, transparent 50%, currentColor 50%), linear-gradient(135deg, currentColor 50%, transparent 50%);
    background-position: calc(100% - 16px) 15px, calc(100% - 11px) 15px; background-size: 5px 5px; background-repeat: no-repeat; }
  select.tool option { background: var(--oppai-surface-2); color: var(--oppai-text); }

  /* ── a segmented switch: two to four places, one lit ────────────────── */
  .seg {
    display: inline-flex; gap: 2px; padding: 3px; border-radius: 12px; flex-shrink: 0;
    background: var(--oppai-surface); border: 0;
  }
  .seg > button {
    height: 36px; padding: 0 12px; border: none; border-radius: 9px; background: none; color: var(--oppai-text-muted);
    font: inherit; font-size: 15px; font-weight: 500; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; white-space: nowrap;
    transition: background 0.15s ease, color 0.15s ease;
  }
  .seg > button:hover { color: var(--oppai-text); }
  .seg > button.on, .seg > button[aria-selected="true"], .seg > button[aria-checked="true"] {
    background: var(--oppai-primary); color: var(--oppai-on-primary); font-weight: 600;
  }
  .seg > button.on .material-symbols-rounded, .seg > button[aria-selected="true"] .material-symbols-rounded,
  .seg > button[aria-checked="true"] .material-symbols-rounded { color: inherit; }
  .seg .material-symbols-rounded { font-size: 18px; }

  /* ── sections of a page ─────────────────────────────────────────────── */
  .sec-head { display: flex; align-items: center; gap: 10px; margin: 0 0 12px; flex-wrap: wrap; }
  .sec-head h2, .sec-head h3 { margin: 0; font-size: 20px; font-weight: 600; letter-spacing: -0.015em; }
  .sec-head .page-sub { font-size: 14px; }
  .kicker {
    font-size: 14px; font-weight: 600; color: var(--oppai-text-muted);
  }
  .panel {
    background: var(--oppai-surface); border-radius: 14px;
  }
  .empty-note { color: var(--oppai-text-muted); font-size: 15px; padding: 36px 0; text-align: center; line-height: 1.5; }
  .err-note { color: var(--oppai-error); font-size: 15px; margin: 0 0 12px; }

  @media (max-width: 720px) {
    .page-top { padding: 0 12px; gap: 8px; }
    .page-title { font-size: 22px; }
  }
`;export{i as M,d as a,l as m,c as p};
