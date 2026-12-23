const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-Cmexap9V.js","./index-BRYXcMyW.js","./index-DBSj-481.js","./settings-DMwg3VnM.js","./cubism4.es-gm7fJSG9.js"])))=>i.map(i=>d[i]);
import{i as q,q as ae,w as j,v as p,a as V,e as h,b as o,A as d,t as K,U as be,V as Ie,r as st,W as nt,X as fe,K as Ee,L as J,J as Re,Y as lt,G as se,E as dt,Z as Ne,$ as We,a0 as pt,a1 as ct,a2 as H,a3 as ht,l as je,n as Q,a4 as ut,g as ye,a5 as gt,a6 as mt,a7 as bt,a8 as ft,a9 as yt,aa as vt,ab as xt,ac as ve,ad as xe,ae as wt,af as kt,h as oe,ag as $t,f as St,j as re,k as we,ah as ke,ai as Ct,aj as Lt,ak as Be,F as Ue,al as ne,am as De,H as Tt,an as Z,ao as zt,ap as It,aq as Dt,ar as Pt,as as qe,at as At,au as Mt,av as _t,u as Ot,y as Et}from"./index--GQe8Eyy.js";import{e as ot}from"./query-__j_ZMY6.js";import{l as Rt,i as Nt,s as ee,a as Wt,b as $e}from"./settings-CH-ynQ8F.js";import{p as jt,M as Bt}from"./page-styles-CoRHnwwg.js";import"./passkeys-Dsxy8Mlo.js";import"./model-manage-B7yMYFOX.js";import"./material-you-IIzUs42t.js";function Ut(e){var a;return(((a=/(?:https?:\/\/|www\.)[^\s<>"'`]{2,}/i.exec(e))==null?void 0:a[0])??"").replace(/[.,;:!?)\]}'"]+$/,"")}const le=3,qt=360,Ft=240;function Ht(e){var i;const t=e.trim();if(!t)return[t];let a=t.split(/\n{2,}/).map(s=>s.trim()).filter(Boolean);if(a.length<2){if(t.length<qt)return[t];const s=(i=t.match(/[^.!?…]+[.!?…]+["')\]]*\s*|[^.!?…]+$/g))==null?void 0:i.map(n=>n.trim()).filter(Boolean);if(!s||s.length<2)return[t];a=[];let r="";for(const n of s)r&&r.length+n.length>Ft&&a.length<le-1?(a.push(r.trim()),r=n):r=r?`${r} ${n}`:n;r.trim()&&a.push(r.trim())}return a.length<=le?a:[...a.slice(0,le-1),a.slice(le-1).join(`

`)]}function Gt(e,t,a=Math.random){const i=r=>r*(.7+a()*.6);let s=i(700+e*28);return t>10*6e4&&(s+=i(1500)),Math.min(6500,s)}function Fe(e){return e.replace(/\*\*|~~|`|\*/g,"").replace(/\s+/g," ").trim()}function Yt(e){return e.replace(/\[[^\]\n]{0,200}\]/g," ").replace(/\*\*|__|~~|\*|`/g,"").replace(/\s+/g," ").trim()}function Se(e,t=Date.now()){const a=Math.max(0,(t-e)/1e3);return a<90?"just now":a<5400?`${Math.round(a/60)} minutes ago`:a<172800?`${Math.round(a/3600)} hours ago`:`${Math.round(a/86400)} days ago`}function Vt(e){return e<.15?"Still getting to know each other":e<.5?"Comfortable with each other by now":e<.85?"Close — you know each other well":"Deeply close after all this time"}function Kt(e,t,a=0){if(!e)return[];const i=n=>{if(!n.length)return[];const l=(a%n.length+n.length)%n.length;return[...n.slice(l),...n.slice(0,l)]},s=i(e[t.trim().toLowerCase()]??[]),r=t==="neutral"?[]:i(e.neutral??[]);return[...s,...r]}function He(e){const t=e.trim().replace(/_+/g," ");return t?t[0].toUpperCase()+t.slice(1):""}function Xt(e,t){const a=Object.keys(t??{}).filter(i=>!e.includes(i)).sort();return[...e,...a]}function Jt(e,t){const a=Object.values(t??{}).reduce((s,r)=>s+r.length,0),i=e.filter(s=>{var r;return(((r=t==null?void 0:t[s])==null?void 0:r.length)??0)>0}).length;return{files:a,covered:i}}const Qt=q`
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
`;var Zt=Object.defineProperty,ea=Object.getOwnPropertyDescriptor,A=(e,t,a,i)=>{for(var s=i>1?void 0:i?ea(t,a):t,r=e.length-1,n;r>=0;r--)(n=e[r])&&(s=(i?n(t,a,s):n(s))||s);return i&&s&&Zt(t,a,s),s};let D=class extends V{constructor(){super(...arguments),this.embedded=!1,this.backgrounds=[],this.defaultID="",this.loading=!0,this.busy=!1,this.note="",this.bad=!1,this.editing=null,this.draftName="",this.draftTags="",this.version=Date.now()}connectedCallback(){super.connectedCallback(),this.reload()}async reload(){this.loading=!0;try{const e=await h.libbyBackgrounds();this.backgrounds=e.backgrounds??[],this.defaultID=e.default??""}catch(e){this.say(e.message,!0)}finally{this.loading=!1}}say(e,t=!1){this.note=e,this.bad=t}changed(){this.dispatchEvent(new CustomEvent("changed",{bubbles:!0,composed:!0}))}startNew(){this.editing="new",this.draftName="",this.draftTags=""}startEdit(e){this.editing=e.id,this.draftName=e.name,this.draftTags=e.tags.join(", ")}async save(e){const t=this.draftName.trim();if(!t){this.say("A background needs a name.",!0);return}this.busy=!0;try{await h.saveLibbyBackground({id:e,name:t,tags:this.draftTags.split(",").map(a=>a.trim()).filter(Boolean)}),this.editing=null,await this.reload(),this.changed(),this.say(e?`Saved ${t}.`:`Added ${t}. Give it a picture so she can go there.`)}catch(a){this.say(a.message,!0)}finally{this.busy=!1}}async uploadPicture(e,t){var s;const a=t.target,i=(s=a.files)==null?void 0:s[0];if(a.value="",!!i){this.busy=!0;try{const r=await new Promise((n,l)=>{const c=new FileReader;c.onload=()=>n(String(c.result)),c.onerror=()=>l(c.error),c.readAsDataURL(i)});await h.setLibbyBackgroundImage(e,r),this.version=Date.now(),await this.reload(),this.changed(),this.say("Picture saved.")}catch(r){this.say(r.message,!0)}finally{this.busy=!1}}}async makeDefault(e){this.busy=!0;try{const t=this.defaultID===e?"":e;await h.setLibbyDefaultBackground(t),this.defaultID=t,this.changed(),this.say(t?"She starts here now.":"No default room — she starts nowhere in particular.")}catch(t){this.say(t.message,!0)}finally{this.busy=!1}}async deleteBackground(e){if(confirm(`Delete ${e.name}?`)){this.busy=!0;try{await h.deleteLibbyBackground(e.id),await this.reload(),this.changed(),this.say(`Deleted ${e.name}.`)}catch(t){this.say(t.message,!0)}finally{this.busy=!1}}}renderEditor(e){return o`<div class="edit">
      <label>Name
        <input type="text" .value=${this.draftName} placeholder="Bedroom" ?disabled=${this.busy}
          @input=${t=>this.draftName=t.target.value} /></label>
      <label>Tags, comma separated
        <input type="text" .value=${this.draftTags} placeholder="bedroom, night, lamp, cosy" ?disabled=${this.busy}
          @input=${t=>this.draftTags=t.target.value} /></label>
      <div class="row">
        <button class="primary" ?disabled=${this.busy} @click=${()=>void this.save(e)}>${e?"Save":"Add"}</button>
        <button ?disabled=${this.busy} @click=${()=>this.editing=null}>Cancel</button>
      </div>
    </div>`}render(){return o`
      ${this.embedded?d:o`<div class="head">
        <div>
          <h3><span class="material-symbols-rounded">wallpaper</span>Backgrounds</h3>
          <p>
            The rooms behind her on a video call. Tag each one with what it is —
            "bedroom, night, cosy" — and she moves herself between them as the
            conversation goes, the same way she picks an expression. A background with
            no picture is never used.
          </p>
        </div>
        <div class="spacer"></div>
      </div>`}

      ${this.loading?o`<div class="empty">Loading…</div>`:o`<div class="grid">
            ${this.backgrounds.map(e=>o`
              <div class="card ${e.id===this.defaultID?"is-default":""}">
                <div class="shot">
                  ${e.hasImage?o`<img src=${h.libbyBackgroundURL(e.id,this.version)} alt=${`${e.name} background`} />`:o`<span class="none">No picture yet —<br />she won't go here</span>`}
                  ${e.id===this.defaultID?o`<span class="flag">Default</span>`:d}
                </div>
                <div class="body">
                  <span class="name">${e.name}</span>
                  <span class="tags">${e.tags.length?e.tags.join(", "):"No tags — she can only reach it by name"}</span>
                </div>
                ${this.editing===e.id?this.renderEditor(e.id):o`
                  <div class="acts">
                    <label class="file">
                      <input type="file" accept="image/*" @change=${t=>void this.uploadPicture(e.id,t)} />
                      <span class="material-symbols-rounded">image</span>${e.hasImage?"Replace":"Add picture"}
                    </label>
                    <button ?disabled=${this.busy} @click=${()=>this.startEdit(e)}>
                      <span class="material-symbols-rounded">edit</span>Rename</button>
                    <button ?disabled=${this.busy||!e.hasImage}
                      title=${e.hasImage?"Where she is when nobody has said":"Needs a picture first"}
                      @click=${()=>void this.makeDefault(e.id)}>
                      <span class="material-symbols-rounded">${e.id===this.defaultID?"star":"star_outline"}</span>
                      ${e.id===this.defaultID?"Default":"Make default"}</button>
                    <button class="danger" ?disabled=${this.busy} @click=${()=>void this.deleteBackground(e)}>
                      <span class="material-symbols-rounded">delete</span>Delete</button>
                  </div>`}
              </div>`)}
            ${this.editing==="new"?o`<div class="card">${this.renderEditor()}</div>`:o`<button class="new" ?disabled=${this.busy} @click=${()=>this.startNew()}>
                  <span class="material-symbols-rounded">add_photo_alternate</span>
                  New background</button>`}
          </div>`}

      ${!this.loading&&!this.backgrounds.length&&this.editing!=="new"?o`<div class="empty">No rooms yet. Add one, give it a picture, and she can start moving around.</div>`:d}
      ${this.note?o`<p class="note ${this.bad?"bad":""}">${this.note}</p>`:d}
    `}};D.styles=[ae,q`
    :host { display: block; }
    .head { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 14px; }
    .head h3 { display: flex; align-items: center; gap: 8px; margin: 0 0 4px; font-size: 15px; }
    .head p { margin: 0; color: var(--oppai-text-muted); font-size: 12.5px; line-height: 1.5; max-width: 62ch; }
    .head .spacer { flex: 1; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 12px; }
    .card {
      display: flex; flex-direction: column; min-width: 0;
      border: 1px solid var(--oppai-border); border-radius: 14px;
      background: var(--oppai-surface-2); overflow: hidden;
    }
    .card.is-default { border-color: var(--oppai-primary); }
    .shot { position: relative; aspect-ratio: 16 / 10; background: var(--oppai-surface); display: grid; place-items: center; }
    .shot img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .shot .none { color: var(--oppai-text-muted); font-size: 12px; text-align: center; padding: 8px; }
    .flag {
      position: absolute; top: 8px; left: 8px; padding: 3px 8px; border-radius: 999px;
      background: var(--oppai-primary); color: var(--oppai-on-primary); font-size: 13px; font-weight: 700;
    }
    .body { display: grid; gap: 4px; padding: 10px 12px; }
    .name { font-weight: 650; font-size: 13.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .tags { color: var(--oppai-text-muted); font-size: 11.5px; line-height: 1.4; min-height: 1.4em; }
    .acts { display: flex; flex-wrap: wrap; gap: 4px; padding: 0 8px 9px; }
    button, .file {
      display: inline-flex; align-items: center; gap: 4px; padding: 5px 10px;
      border: 1px solid var(--oppai-border); border-radius: 999px;
      background: transparent; color: var(--oppai-text-dim); cursor: pointer; font: inherit; font-size: 11.5px;
    }
    button:hover:not(:disabled), .file:hover { color: var(--oppai-text); border-color: var(--oppai-border-strong); }
    button:disabled { opacity: .5; cursor: default; }
    button.primary { background: var(--oppai-primary); border-color: var(--oppai-primary); color: var(--oppai-on-primary); }
    button.danger:hover:not(:disabled) { color: #f2b8b5; border-color: #f2b8b5; }
    .file input { display: none; }
    .material-symbols-rounded { font-size: 15px; }
    .edit { display: grid; gap: 8px; padding: 10px 12px; border-top: 1px solid var(--oppai-border); }
    .edit label { display: grid; gap: 3px; font-size: 13px; font-weight: 700;
      color: var(--oppai-text-muted); }
    .edit input {
      padding: 7px 9px; border: 1px solid var(--oppai-border); border-radius: 8px;
      background: var(--oppai-surface); color: var(--oppai-text); font: inherit; font-size: 13px;
      letter-spacing: normal; text-transform: none;
    }
    .edit .row { display: flex; gap: 6px; }
    .new {
      display: grid; place-items: center; gap: 6px; min-height: 150px;
      border: 1.5px dashed var(--oppai-border); border-radius: 14px;
      background: transparent; color: var(--oppai-text-muted); cursor: pointer; font-size: 12.5px;
    }
    .new:hover { border-color: var(--oppai-primary); color: var(--oppai-text); }
    .new .material-symbols-rounded { font-size: 28px; }
    .note { margin: 12px 0 0; padding: 9px 12px; border-radius: 10px; background: var(--oppai-surface-2); font-size: 12.5px; }
    .note.bad { background: color-mix(in srgb, #f2b8b5 16%, transparent); color: #f2b8b5; }
    .empty { padding: 26px; text-align: center; color: var(--oppai-text-muted); font-size: 13px; }
  `];A([j({type:Boolean})],D.prototype,"embedded",2);A([p()],D.prototype,"backgrounds",2);A([p()],D.prototype,"defaultID",2);A([p()],D.prototype,"loading",2);A([p()],D.prototype,"busy",2);A([p()],D.prototype,"note",2);A([p()],D.prototype,"bad",2);A([p()],D.prototype,"editing",2);A([p()],D.prototype,"draftName",2);A([p()],D.prototype,"draftTags",2);A([p()],D.prototype,"version",2);D=A([K("oppai-libby-backgrounds")],D);var ta=Object.defineProperty,aa=Object.getOwnPropertyDescriptor,B=(e,t,a,i)=>{for(var s=i>1?void 0:i?aa(t,a):t,r=e.length-1,n;r>=0;r--)(n=e[r])&&(s=(i?n(t,a,s):n(s))||s);return i&&s&&ta(t,a,s),s};let _=class extends V{constructor(){super(...arguments),this.embedded=!1,this.items=[],this.loading=!0,this.uploading=0,this.note="",this.bad=!1,this.dragging=!1}connectedCallback(){super.connectedCallback(),this.load()}async load(){try{this.items=(await h.libbyStickers()).items??[]}catch(e){this.tell(e.message,!0)}finally{this.loading=!1}}tell(e,t=!1){this.note=e,this.bad=t}changed(){this.dispatchEvent(new CustomEvent("changed",{bubbles:!0,composed:!0}))}async add(e){if(!e.length)return;this.uploading=e.length;const t=[];for(const a of e){try{const i=await h.uploadLibbySticker(a);this.items=[...this.items,i]}catch(i){t.push(`${a.name}: ${i.message}`)}this.uploading--}t.length?this.tell(t.join(" · "),!0):this.tell(`Added ${e.length}. Each is labelled from its file name — rename any she should know by something else.`),this.changed()}async rename(e,t){if(t=t.trim(),!(!t||t.toLowerCase()===e.label))try{const a=await h.updateLibbySticker(e.id,{label:t});this.items=this.items.map(i=>i.id===e.id?a:i),this.changed()}catch(a){this.tell(a.message,!0)}}async takeOff(e){if(window.confirm(`Take “${e.label}” off her shelf?`))try{await h.deleteLibbySticker(e.id),this.items=this.items.filter(t=>t.id!==e.id),this.changed()}catch(t){this.tell(t.message,!0)}}onDrop(e){var t;e.preventDefault(),this.dragging=!1,this.add([...((t=e.dataTransfer)==null?void 0:t.files)??[]])}renderCard(e){const t=h.libbyStickerURL(e.id);return o`<article class="card">
      <div class="shot">
        ${e.mime.startsWith("video/")?o`<video src=${t} autoplay muted loop playsinline aria-label=${e.label}></video>`:o`<img src=${t} alt=${e.label} loading="lazy"/>`}
        <button class="remove" title="Remove ${e.label}" aria-label="Remove ${e.label}" @click=${()=>void this.takeOff(e)}>
          <span class="material-symbols-rounded">close</span></button>
      </div>
      <div class="body">
        <input class="label" .value=${e.label} aria-label="Label for this reaction image" title="What she knows it by"
          @change=${a=>void this.rename(e,a.target.value)}
          @keydown=${a=>{a.key==="Enter"&&a.target.blur()}}/>
        <span class="sent">${e.sent?`Sent ${e.sent}×`:"Not sent yet"}</span>
      </div>
    </article>`}render(){return o`
      ${this.embedded?d:o`<div class="head"><div><h3><span class="material-symbols-rounded">mood</span>Reaction images</h3></div></div>`}
      <div class="head">
        <p>Memes and gifs for her to send in chat, when one says it better than words. She picks them by their label, so name each for the moment it's for — “facepalm”, “happy dance”, “not impressed”. GIFs, pictures and short MP4/WebM clips, up to 16 MB each.</p>
        <span class="spacer"></span>
        <label class="file primary"><span class="material-symbols-rounded">upload</span>${this.uploading?`Adding ${this.uploading}…`:"Add"}
          <input type="file" multiple accept="image/gif,image/png,image/jpeg,image/webp,video/mp4,video/webm"
            @change=${e=>{const t=e.target;this.add([...t.files??[]]),t.value=""}}/></label>
      </div>
      <div class="drop ${this.dragging?"over":""}"
        @dragover=${e=>{e.preventDefault(),this.dragging=!0}}
        @dragleave=${()=>this.dragging=!1}
        @drop=${this.onDrop}>
        ${this.loading?o`<div class="empty">Loading…</div>`:this.items.length?o`<div class="grid">${this.items.map(e=>this.renderCard(e))}</div>`:o`<div class="empty">No reaction images yet. Drop some here, or press Add.</div>`}
      </div>
      ${this.note?o`<p class="note ${this.bad?"bad":""}">${this.note}</p>`:d}`}};_.styles=[ae,q`
    :host { display: block; }
    .head { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 14px; }
    .head h3 { display: flex; align-items: center; gap: 8px; margin: 0 0 4px; font-size: 15px; }
    .head p { margin: 0; color: var(--oppai-text-muted); font-size: 12.5px; line-height: 1.5; max-width: 62ch; }
    .head .spacer { flex: 1; }
    .drop { border: 1px dashed var(--oppai-border); border-radius: 14px; padding: 12px; transition: border-color .12s ease, background .12s ease; }
    .drop.over { border-color: var(--oppai-primary); background: color-mix(in srgb, var(--oppai-primary) 8%, transparent); }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; }
    .card { display: flex; flex-direction: column; min-width: 0; border: 1px solid var(--oppai-border); border-radius: 12px;
      background: var(--oppai-surface-2); overflow: hidden; }
    .shot { position: relative; aspect-ratio: 1; background: var(--oppai-surface); display: grid; place-items: center; }
    .shot img, .shot video { width: 100%; height: 100%; object-fit: contain; display: block; }
    .remove { position: absolute; top: 6px; right: 6px; width: 26px; height: 26px; padding: 0; justify-content: center;
      border-radius: 50%; background: rgba(0,0,0,.55); border-color: transparent; color: #fff; }
    .body { display: grid; gap: 3px; padding: 7px 8px 8px; }
    .label { width: 100%; box-sizing: border-box; border: 1px solid transparent; border-radius: 8px; padding: 4px 6px;
      background: transparent; color: var(--oppai-text); font: inherit; font-size: 13px; font-weight: 600; }
    .label:hover, .label:focus { border-color: var(--oppai-border); background: var(--oppai-surface); outline: none; }
    .sent { color: var(--oppai-text-muted); font-size: 11px; padding: 0 6px; }
    .empty { color: var(--oppai-text-muted); font-size: 12.5px; padding: 18px 6px; text-align: center; }
    button, .file { display: inline-flex; align-items: center; gap: 4px; padding: 6px 12px;
      border: 1px solid var(--oppai-border); border-radius: 999px; background: transparent;
      color: var(--oppai-text-dim); cursor: pointer; font: inherit; font-size: 12px; }
    button:hover:not(:disabled), .file:hover { color: var(--oppai-text); border-color: var(--oppai-border-strong); }
    .file.primary { background: var(--oppai-primary); border-color: var(--oppai-primary); color: var(--oppai-on-primary); }
    .file input { display: none; }
    .material-symbols-rounded { font-size: 16px; }
    .note { margin: 10px 0 0; font-size: 12px; color: var(--oppai-text-muted); }
    .note.bad { color: #f2b8b5; }
  `];B([j({type:Boolean})],_.prototype,"embedded",2);B([p()],_.prototype,"items",2);B([p()],_.prototype,"loading",2);B([p()],_.prototype,"uploading",2);B([p()],_.prototype,"note",2);B([p()],_.prototype,"bad",2);B([p()],_.prototype,"dragging",2);_=B([K("oppai-libby-stickers")],_);const ia=.45;function sa(e,t){const a=new Set([...t.worn??[],...t.moods[e]??[]]),i=new Map;for(const s of t.expressions)i.set(s.name,a.has(s.name)?1:0);return i}function oa(e,t,a,i=ia){const s=i<=0?1:Math.max(0,a)/i,r=new Map,n=new Set([...e.keys(),...t.keys()]);for(const l of n){const c=e.get(l)??0,m=t.get(l)??0,u=c<m?Math.min(m,c+s):Math.max(m,c-s);(u>0||t.has(l))&&r.set(l,u)}return r}function ra(e,t,a){if(a<=0)return e;switch(t.Blend){case"Multiply":return e*(1+(t.Value-1)*a);case"Overwrite":return e*(1-a)+t.Value*a;default:return e+t.Value*a}}function na(e,t,a){const i=Math.min(1,Math.max(0,(t-.02)*6)),s=i>e?18:9,r=1-Math.exp(-s*Math.max(0,a));return e+(i-e)*r}function la(e){const t=.5+.35*Math.sin(e*13)+.25*Math.sin(e*7.3+1.1);return Math.min(1,Math.max(0,t))}function da(e,t,a){if(t.width<=0||t.height<=0||e.width<=0||e.height<=0)return{scale:1,x:0,y:0};const i=Math.min(e.width/t.width,e.height/t.height)*(a.scale||1),s=t.width*i,r=t.height*i;return{scale:i,x:(e.width-s)/2+a.x*e.width,y:e.height-r+a.y*e.height}}var pa=Object.defineProperty,ca=Object.getOwnPropertyDescriptor,ie=(e,t,a,i)=>{for(var s=i>1?void 0:i?ca(t,a):t,r=e.length-1,n;r>=0;r--)(n=e[r])&&(s=(i?n(t,a,s):n(s))||s);return i&&s&&pa(t,a,s),s};const Pe="/api/libby/live2d/files/";let Ce=null;function ha(){return window.Live2DCubismCore?Promise.resolve():(Ce??(Ce=new Promise((e,t)=>{const a=document.createElement("script");a.src="/api/libby/live2d/core.js",a.onload=()=>e(),a.onerror=()=>{Ce=null,a.remove(),t(new Error("Live2D's Cubism Core isn't on this server yet — add it in her Live2D settings."))},document.head.append(a)})),Ce)}let de=null;function ua(){return de??(de=(async()=>{await ha(),await be(()=>import("./index-Cmexap9V.js"),__vite__mapDeps([0,1]),import.meta.url);const e=await be(()=>import("./index-DBSj-481.js"),__vite__mapDeps([2,1,3]),import.meta.url),t=await be(()=>import("./cubism4.es-gm7fJSG9.js"),__vite__mapDeps([4,1,3]),import.meta.url);t.Live2DModel.registerTicker(e.Ticker);const a=t.CubismShader_WebGL;return{PIXI:e,Live2DModel:t.Live2DModel,Shader:a}})()),de.catch(()=>{de=null}),de}let G=null,ga=0;const Le=new WeakMap;function ma(e,t){const a=e.draw.bind(e);e.draw=i=>{const s=t.getInstance();s.gl!==i&&(s.gl&&Le.set(s.gl,s._shaderSets),s._shaderSets=Le.get(i)??[],s.setGl(i)),a(i),Le.set(i,s._shaderSets)}}async function ba(){const e=await fetch(Pe+"model.model3.json",{credentials:"same-origin"});if(!e.ok)throw new Error(e.status===404?"She has no Live2D model.":`Her model couldn't be read (${e.status}).`);const t=await e.json(),a=++ga,i=t.FileReferences;return i!=null&&i.Textures&&(i.Textures=i.Textures.map(s=>`${s}?for=${a}`)),t.url=Pe+"model.model3.json",t}let U=class extends V{constructor(){super(...arguments),this.settings=null,this.emotion="neutral",this.problem="",this.loading=!1,this.app=null,this.model=null,this.natural={width:0,height:0},this.loadedAt=0,this.loadSeq=0,this.expressions=new Map,this.weights=new Map,this.mouth=0,this.analyser=null,this.samples=null,this.speaking=!1,this.onVoice=e=>{var a;if(!this.model)return;const t=(a=e.detail)==null?void 0:a.audio;if(t)try{if(G??(G=new AudioContext),G.state!=="running"){G.resume();return}const i=G.createMediaElementSource(t),s=G.createAnalyser();s.fftSize=1024,i.connect(s),s.connect(G.destination),this.analyser=s,this.samples=new Float32Array(new ArrayBuffer(s.fftSize*4)),t.addEventListener("ended",()=>{this.analyser===s&&(this.analyser=null)},{once:!0})}catch{this.analyser=null}},this.onSpeaking=e=>{var t;this.speaking=!!((t=e.detail)!=null&&t.on),this.speaking||(this.analyser=null)},this.onPointer=e=>{const t=this.model;if(!t)return;const a=this.getBoundingClientRect();!a.width||!a.height||t.focus(e.clientX-a.left,e.clientY-a.top)}}render(){return o`<canvas aria-hidden="true"></canvas>
      ${this.problem?o`<div class="note" role="status">${this.problem}</div>`:this.loading?o`<div class="note" role="status">Loading her model…</div>`:d}`}connectedCallback(){super.connectedCallback(),window.addEventListener("oppai-libby-voice",this.onVoice),window.addEventListener("oppai-libby-speaking",this.onSpeaking),window.addEventListener("pointermove",this.onPointer)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("oppai-libby-voice",this.onVoice),window.removeEventListener("oppai-libby-speaking",this.onSpeaking),window.removeEventListener("pointermove",this.onPointer),this.teardown()}updated(e){e.has("settings")&&(this.settings&&this.settings.createdAt!==this.loadedAt?this.load():this.place())}teardown(){var e,t;(e=this.resize)==null||e.disconnect(),this.resize=void 0,this.model=null,(t=this.app)==null||t.destroy(!1,{children:!0,texture:!0,baseTexture:!0}),this.app=null,this.loadedAt=0,this.analyser=null}async load(){const e=this.settings;if(!e)return;const t=++this.loadSeq;this.teardown(),this.problem="",this.loading=!0;try{const{PIXI:a,Live2DModel:i,Shader:s}=await ua();if(t!==this.loadSeq)return;await this.updateComplete;const r=this.renderRoot.querySelector("canvas"),n=new a.Application({view:r,backgroundAlpha:0,antialias:!0,autoDensity:!0,resolution:Math.min(window.devicePixelRatio||1,2),width:Math.max(1,this.clientWidth),height:Math.max(1,this.clientHeight)});this.app=n;const l=n.renderer.gl,c=l?l.getParameter(l.MAX_TEXTURE_SIZE):0;if(c&&e.texture>c)throw new Error(`This model's textures are ${e.texture}px and this device draws at most ${c}px.`);const[m]=await Promise.all([ba().then(u=>i.from(u,{autoFocus:!1,autoHitTest:!1})),this.loadExpressions(e)]);if(t!==this.loadSeq){m.destroy();return}ma(m.internalModel,s),m.scale.set(1),this.natural={width:m.width,height:m.height},n.stage.addChild(m),this.model=m,this.loadedAt=e.createdAt,m.internalModel.on("beforeModelUpdate",()=>this.drawFace()),this.place(),this.resize=new ResizeObserver(()=>this.place()),this.resize.observe(this)}catch(a){t===this.loadSeq&&(this.problem=a.message||"Her model couldn't be drawn.",this.teardown())}finally{t===this.loadSeq&&(this.loading=!1)}}async loadExpressions(e){this.expressions.clear(),this.weights.clear(),await Promise.all(e.expressions.map(async t=>{try{const a=await fetch(Pe+t.file,{credentials:"same-origin"});if(!a.ok)return;const i=await a.json();this.expressions.set(t.name,(i.Parameters??[]).filter(s=>typeof s.Id=="string"&&typeof s.Value=="number"))}catch{}}))}place(){const e=this.app,t=this.model,a=this.settings;if(!e||!t||!a)return;const i=Math.max(1,this.clientWidth),s=Math.max(1,this.clientHeight);e.renderer.resize(i,s);const r=da({width:i,height:s},this.natural,a);t.scale.set(r.scale),t.position.set(r.x,r.y)}drawFace(){var r;const e=this.model,t=this.settings;if(!e||!t)return;const a=e.internalModel.coreModel,i=Math.min(.1,(((r=this.app)==null?void 0:r.ticker.deltaMS)??16)/1e3);this.weights=oa(this.weights,sa(this.emotion,t),i);for(const[n,l]of this.weights)if(!(l<=0))for(const c of this.expressions.get(n)??[])a.setParameterValueById(c.Id,ra(a.getParameterValueById(c.Id),c,l));this.mouth=na(this.mouth,this.voiceLevel(),i);let s=this.mouth;if(this.speaking&&!this.analyser&&(s=Math.max(s,la(performance.now()/1e3))),s>.01){const n=e.internalModel.motionManager.lipSyncIds;for(const l of n)a.setParameterValueById(l,Math.max(a.getParameterValueById(l),s))}}voiceLevel(){const e=this.analyser,t=this.samples;if(!e||!t)return 0;e.getFloatTimeDomainData(t);let a=0;for(const i of t)a+=i*i;return Math.sqrt(a/t.length)}};U.styles=q`
    :host { display: block; position: relative; width: 100%; height: 100%; min-height: 0; }
    canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
    .note { position: absolute; left: 8px; right: 8px; bottom: 8px; padding: 8px 10px; border-radius: 10px; font-size: 12px;
      line-height: 1.4; background: rgba(0, 0, 0, .6); color: #fff; text-align: center; }
  `;ie([j({attribute:!1})],U.prototype,"settings",2);ie([j()],U.prototype,"emotion",2);ie([p()],U.prototype,"problem",2);ie([p()],U.prototype,"loading",2);U=ie([K("oppai-libby-live2d")],U);var fa=Object.defineProperty,ya=Object.getOwnPropertyDescriptor,X=(e,t,a,i)=>{for(var s=i>1?void 0:i?ya(t,a):t,r=e.length-1,n;r>=0;r--)(n=e[r])&&(s=(i?n(t,a,s):n(s))||s);return i&&s&&fa(t,a,s),s};let W=class extends V{constructor(){super(...arguments),this.view=null,this.busy="",this.note="",this.bad=!1,this.previewMood="neutral",this.saveTimer=0,this.pending={}}connectedCallback(){super.connectedCallback(),this.load()}async load(){try{this.view=await h.libbyLive2D()}catch(e){this.tell(e.message,!0)}}tell(e,t=!1){this.note=e,this.bad=t}changed(){this.dispatchEvent(new CustomEvent("changed",{bubbles:!0,composed:!0}))}async run(e,t){this.busy=e;try{await t()}catch(a){this.tell(a.message,!0)}finally{this.busy=""}}fetchCore(){return this.run("core",async()=>{await h.fetchLive2DCore(),await this.load(),this.tell("Cubism Core is on the server now."),this.changed()})}uploadCore(e){return this.run("core",async()=>{await h.uploadLive2DCore(e),await this.load(),this.tell("Cubism Core is on the server now."),this.changed()})}uploadModel(e){return this.run("model",async()=>{this.tell(`Reading ${e.name}…`),this.view=await h.uploadLive2D(e);const t=this.view.model,a=t?Object.keys(t.moods).length:0;this.tell(`${(t==null?void 0:t.name)??"Her model"} is in: ${(t==null?void 0:t.expressions.length)??0} expressions, ${a} of them put on her moods by their names. Check the moods below.`),this.changed()})}removeModel(){if(window.confirm("Remove her Live2D model? Her portrait goes back to her pictures."))return this.run("remove",async()=>{await h.deleteLive2D(),await this.load(),this.tell("Removed."),this.changed()})}edit(e){var a;const t=(a=this.view)==null?void 0:a.model;t&&(this.view={...this.view,model:{...t,...e}},this.pending={...this.pending,...e},window.clearTimeout(this.saveTimer),this.saveTimer=window.setTimeout(()=>void this.save(),400))}async save(){const e=this.pending;this.pending={};try{await h.updateLive2D(e),this.changed()}catch(t){this.tell(t.message,!0)}}setMood(e,t){var s;const a=(s=this.view)==null?void 0:s.model;if(!a)return;const i={...a.moods};t?i[e]=[t]:delete i[e],this.previewMood=e,this.edit({moods:i})}toggleWorn(e,t){var s;const a=(s=this.view)==null?void 0:s.model;if(!a)return;const i=new Set(a.worn??[]);t?i.add(e):i.delete(e),this.edit({worn:[...i]})}label(e){return e.label?`${e.label} (${e.name})`:e.name}renderCore(e){return e.core?d:o`<h3><span class="material-symbols-rounded">memory</span>Live2D's runtime</h3>
      <p>Live2D models are drawn by Cubism Core, which belongs to Live2D Inc. and can't be shipped with OppaiLib. It's added to the server once, by fetching it from Live2D or uploading <code>live2dcubismcore.min.js</code> from the Cubism SDK for Web. Using it means accepting <a href="https://www.live2d.com/eula/live2d-proprietary-software-license-agreement_en.html" target="_blank" rel="noopener noreferrer">Live2D's licence</a>.</p>
      ${e.coreAdmin?o`<div class="row">
          <button class="primary" ?disabled=${!!this.busy} @click=${()=>void this.fetchCore()}><span class="material-symbols-rounded">download</span>${this.busy==="core"?"Fetching…":"Fetch from Live2D"}</button>
          <label class="file"><span class="material-symbols-rounded">upload</span>Upload it
            <input type="file" accept=".js,text/javascript" @change=${t=>{var i;const a=(i=t.target.files)==null?void 0:i[0];a&&this.uploadCore(a)}}/></label>
        </div>`:o`<p class="warn">Only an admin can add it. Her model can be uploaded now and will show once it's there.</p>`}`}renderModel(e){const t=e.texture>4096;return o`
      <h3><span class="material-symbols-rounded">face</span>${e.name}</h3>
      <div class="facts">${e.expressions.length} expressions · ${e.motions} motions${e.idle?" (an idle loop)":""} · ${(e.size/1048576).toFixed(1)} MB · textures ${e.texture}px
        ${t?o`<span class="warn"> — larger than many phones can draw</span>`:d}</div>
      <div class="row">
        <label class="chip ${e.enabled?"on":""}"><input type="checkbox" .checked=${e.enabled}
          @change=${a=>this.edit({enabled:a.target.checked})}/>Show her as this model</label>
        <label class="file"><span class="material-symbols-rounded">upload</span>Replace
          <input type="file" accept=".zip,application/zip" @change=${a=>{var s;const i=(s=a.target.files)==null?void 0:s[0];i&&this.uploadModel(i)}}/></label>
        <button class="danger" ?disabled=${!!this.busy} @click=${()=>void this.removeModel()}><span class="material-symbols-rounded">delete</span>Remove</button>
      </div>

      <h3><span class="material-symbols-rounded">mood</span>Her moods</h3>
      <p>Which of the model's expressions she makes for each mood. Guessed from their names; anything left at “her own face” is just the model at rest.</p>
      <div class="grid">${Ie.map(a=>{var i;return o`
        <span>${a}</span>
        <select aria-label=${`Expression for ${a}`} @change=${s=>this.setMood(a,s.target.value)}
          @focus=${()=>this.previewMood=a}>
          <option value="" ?selected=${!((i=e.moods[a])!=null&&i.length)}>Her own face</option>
          ${e.expressions.map(s=>{var r;return o`<option value=${s.name} ?selected=${((r=e.moods[a])==null?void 0:r[0])===s.name}>${this.label(s)}</option>`})}
        </select>`})}
      </div>

      <h3><span class="material-symbols-rounded">checkroom</span>Always wearing</h3>
      <p>Expressions that are really props — a hat, glasses — that she keeps on whatever her mood.</p>
      <div class="chips">${e.expressions.map(a=>{const i=(e.worn??[]).includes(a.name);return o`<label class="chip ${i?"on":""}"><input type="checkbox" .checked=${i}
          @change=${s=>this.toggleWorn(a.name,s.target.checked)}/>${this.label(a)}</label>`})}</div>

      <h3><span class="material-symbols-rounded">crop</span>Framing</h3>
      <label class="slider">Size<input type="range" min="0.5" max="3" step="0.05" .value=${String(e.scale)}
        @input=${a=>this.edit({scale:Number(a.target.value)})}/><span>${e.scale.toFixed(2)}×</span></label>
      <label class="slider">Left / right<input type="range" min="-0.6" max="0.6" step="0.01" .value=${String(e.x)}
        @input=${a=>this.edit({x:Number(a.target.value)})}/><span>${Math.round(e.x*100)}%</span></label>
      <label class="slider">Up / down<input type="range" min="-0.6" max="1" step="0.01" .value=${String(e.y)}
        @input=${a=>this.edit({y:Number(a.target.value)})}/><span>${Math.round(e.y*100)}%</span></label>`}render(){const e=this.view;if(!e)return o`<p>Loading…</p>`;const t=e.model;return o`<div class="layout">
      <div>
        <p>A Live2D model draws her moving: breathing, blinking, following your pointer with her eyes, her mouth moving as she speaks, her face changing with her mood. Cubism 3 and later models only — zip the whole model folder, the one with the <code>.model3.json</code> in it.</p>
        ${this.renderCore(e)}
        ${t?this.renderModel(t):o`
          <h3><span class="material-symbols-rounded">face</span>Her model</h3>
          <div class="row"><label class="file primary"><span class="material-symbols-rounded">upload</span>${this.busy==="model"?"Reading…":"Upload a model (.zip)"}
            <input type="file" accept=".zip,application/zip" ?disabled=${!!this.busy} @change=${a=>{var s;const i=(s=a.target.files)==null?void 0:s[0];i&&this.uploadModel(i)}}/></label></div>`}
        ${this.note?o`<p class="note ${this.bad?"bad":""}">${this.note}</p>`:d}
      </div>
      ${t&&e.core?o`<div class="preview">
        <div class="stage"><oppai-libby-live2d .settings=${t} emotion=${this.previewMood}></oppai-libby-live2d></div>
        <select aria-label="Mood to preview" @change=${a=>this.previewMood=a.target.value}>
          ${Ie.map(a=>o`<option value=${a} ?selected=${a===this.previewMood}>Preview: ${a}</option>`)}
        </select>
      </div>`:d}
    </div>`}};W.styles=[ae,q`
    :host { display: block; container-type: inline-size; }
    h3 { display: flex; align-items: center; gap: 8px; margin: 18px 0 6px; font-size: 14px; }
    h3:first-child { margin-top: 0; }
    p { margin: 0 0 10px; color: var(--oppai-text-muted); font-size: 12.5px; line-height: 1.5; max-width: 66ch; }
    /* Side by side only when the panel is wide enough for both; it usually is not, since
       it sits in the chat's settings column, so the preview goes on top. */
    .layout { display: grid; grid-template-columns: 1fr; gap: 18px; align-items: start; }
    .preview { order: -1; display: grid; gap: 8px; width: min(100%, 300px); justify-self: center; }
    @container (min-width: 760px) {
      .layout { grid-template-columns: minmax(0, 1fr) 280px; }
      .preview { order: 0; position: sticky; top: 0; width: auto; }
    }
    .stage { height: 380px; border-radius: 14px; overflow: hidden; border: 1px solid var(--oppai-border);
      background: radial-gradient(circle at 50% 30%, var(--oppai-surface-2), var(--oppai-surface)); }
    .row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; padding: 6px 0; }
    .grid { display: grid; grid-template-columns: 100px minmax(0, 1fr); gap: 6px 12px; align-items: center; }
    .grid select { width: 100%; }
    .grid span { font-size: 13px; text-transform: capitalize; }
    select, input[type="range"] { font: inherit; font-size: 13px; }
    select { padding: 6px 8px; border-radius: 8px; border: 1px solid var(--oppai-border); background: var(--oppai-surface); color: var(--oppai-text); min-width: 0; }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; }
    .chip { display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px; border-radius: 999px; border: 1px solid var(--oppai-border);
      font-size: 12.5px; cursor: pointer; user-select: none; }
    .chip input { margin: 0; }
    .chip.on { border-color: var(--oppai-primary); }
    label.slider { display: grid; grid-template-columns: 90px minmax(0, 1fr) 44px; align-items: center; gap: 8px; font-size: 13px; }
    button, .file { display: inline-flex; align-items: center; gap: 6px; padding: 7px 14px; border: 1px solid var(--oppai-border);
      border-radius: 999px; background: transparent; color: var(--oppai-text-dim); cursor: pointer; font: inherit; font-size: 12.5px; }
    button:hover:not(:disabled), .file:hover { color: var(--oppai-text); border-color: var(--oppai-border-strong); }
    button:disabled { opacity: .5; cursor: default; }
    .primary { background: var(--oppai-primary); border-color: var(--oppai-primary); color: var(--oppai-on-primary); }
    .danger:hover:not(:disabled) { color: #f2b8b5; border-color: #f2b8b5; }
    .file input { display: none; }
    .material-symbols-rounded { font-size: 17px; }
    .note { margin: 10px 0 0; padding: 9px 12px; border-radius: 10px; background: var(--oppai-surface-2); font-size: 12.5px; }
    .note.bad { background: color-mix(in srgb, #f2b8b5 16%, transparent); color: #f2b8b5; }
    .facts { font-size: 12.5px; color: var(--oppai-text-muted); }
    .warn { color: #f2c37a; }
  `];X([p()],W.prototype,"view",2);X([p()],W.prototype,"busy",2);X([p()],W.prototype,"note",2);X([p()],W.prototype,"bad",2);X([p()],W.prototype,"previewMood",2);W=X([K("oppai-libby-live2d-settings")],W);function pe(e,t=140){let a=e.trim();const i=a.indexOf(`
`);if(i>=0&&a.slice(0,i).trim()&&(a=a.slice(0,i).trim()),a.length<=t)return a;let s=a.slice(0,t);const r=s.lastIndexOf(" ");return r>t/2&&(s=s.slice(0,r)),s.trim()+"…"}const Ae=32*1024;function Ge(e,t){const a=new TextEncoder().encode(e);if(a.length<=t)return e;let i=t;for(;i>0&&(a[i]&192)===128;)i--;return new TextDecoder().decode(a.subarray(0,i)).trimEnd()}function va(e,t,a){const i=t.trim()||"the character",s=a.trim()||"you";return e.replace(/\{\{\s*(char|user)\s*\}\}|<\s*(bot|user)\s*>/gi,r=>/char|bot/i.test(r)?i:s)}function I(e,...t){for(const a of t){const i=e[a];if(typeof i=="string"&&i.trim()!=="")return i}return""}function Ye(e,...t){for(const a of t){const i=e[a];if(Array.isArray(i)){const s=i.filter(r=>typeof r=="string"&&r.trim()!=="");if(s.length)return s}}return[]}function _e(e,t){if(!e||typeof e!="object"||Array.isArray(e))throw new Error("that file isn't a character card (expected a JSON object)");const a=e,i=typeof a.spec=="string"?a.spec.toLowerCase():"",s=a.data&&typeof a.data=="object"&&!Array.isArray(a.data)?a.data:null,r=s??a,n=i.includes("v3")?"v3":i.includes("v2")||s?"v2":"v1",l=I(r,"name","char_name","charName")||t,c=I(r,"description","char_persona","persona"),m=I(r,"personality","personalitySummary"),u=I(r,"scenario","world_scenario"),v=I(r,"first_mes","firstMessage","char_greeting","greeting"),f=I(r,"mes_example","exampleDialogue","example_dialogue"),x=I(r,"creator_notes","creatorNotes","creatorcomment","creator_comment"),k=[I(r,"system_prompt","systemPrompt"),I(r,"post_history_instructions","postHistoryInstructions")].filter(Boolean).join(`

`),C=Ye(r,"alternate_greetings","alternateGreetings"),L=Ye(r,"tags"),w=r.extensions&&typeof r.extensions=="object"?r.extensions:{},T=w.oppailib&&typeof w.oppailib=="object"?w.oppailib:{},y={name:l,description:c,personality:m,scenario:u,firstMessage:v,exampleDialogue:f,systemPrompt:k,creatorNotes:x,appearance:I(T,"appearance"),kinks:I(T,"kinks"),promptWeight:typeof T.promptWeight=="number"&&Number.isFinite(T.promptWeight)?T.promptWeight:1,defaultMode:I(T,"defaultMode")||"roleplay"},z=[],M=[["description","description"],["personality","personality"],["scenario","scenario"],["firstMessage","first_mes"],["exampleDialogue","mes_example"],["systemPrompt","system_prompt"],["creatorNotes","creator_notes"]];for(const[R,F]of M){const me=y[R];if(typeof me!="string")continue;const Oe=Ge(me,Ae);Oe!==me&&(y[R]=Oe,z.push(F))}return C.length&&(y.altGreetings=C.map(R=>Ge(R,Ae)),y.altGreetings.some((R,F)=>R!==C[F])&&z.push("alternate_greetings")),{character:y,spec:n,leftovers:{alternateGreetings:C.length,characterBook:!!r.character_book||!!r.characterBook,tags:L,creator:I(r,"creator"),characterVersion:I(r,"character_version","characterVersion"),trimmed:z}}}function xa(e){const t=atob(e.replace(/\s+/g,"")),a=Uint8Array.from(t,i=>i.charCodeAt(0));return new TextDecoder("utf-8").decode(a)}async function Ve(e){const t=new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(t).arrayBuffer())}async function wa(e){const t=[137,80,78,71,13,10,26,10];if(e.length<8||t.some((l,c)=>e[c]!==l))return[];const a=new DataView(e.buffer,e.byteOffset,e.byteLength),i=new TextDecoder("latin1"),s=new TextDecoder("utf-8"),r=[];let n=8;for(;n+12<=e.length;){const l=a.getUint32(n),c=i.decode(e.subarray(n+4,n+8));if(c==="IEND")break;const m=n+8,u=m+l;if(u+4>e.length)break;const v=e.subarray(m,u);if(c==="tEXt"||c==="zTXt"||c==="iTXt"){const f=v.indexOf(0);if(f>0){const x=i.decode(v.subarray(0,f));try{if(c==="tEXt")r.push({keyword:x,text:i.decode(v.subarray(f+1))});else if(c==="zTXt")r.push({keyword:x,text:i.decode(await Ve(v.subarray(f+2)))});else{let k=f+1;const C=v[k]===1;k+=2;const L=v.indexOf(0,k);if(L<0)throw new Error("bad iTXt");const w=v.indexOf(0,L+1);if(w<0)throw new Error("bad iTXt");const T=v.subarray(w+1);r.push({keyword:x,text:C?s.decode(await Ve(T)):s.decode(T)})}}catch{}}}n=u+4}return r}async function ka(e,t){const a=await wa(e),i=l=>a.find(c=>c.keyword.toLowerCase()===l),s=i("ccv3")??i("chara");if(!s)return null;let r;try{r=xa(s.text)}catch{throw new Error("the card data inside that PNG is not valid base64")}let n;try{n=JSON.parse(r)}catch{throw new Error("the card data inside that PNG is not valid JSON")}return _e(n,t)}async function $a(e){const t=e.name.replace(/\.[^.]+$/,"")||"New friend";if(e.name.toLowerCase().endsWith(".png")||e.type==="image/png")return ka(new Uint8Array(await e.arrayBuffer()),t);if(e.type.startsWith("image/"))return null;let i;try{i=JSON.parse(await e.text())}catch{throw new Error("that file is neither a PNG card nor valid JSON")}return _e(i,t)}function Sa(e){const t={name:e.name,description:e.description??"",personality:e.personality??"",scenario:e.scenario??"",first_mes:e.firstMessage??"",mes_example:e.exampleDialogue??"",system_prompt:e.systemPrompt??"",post_history_instructions:"",creator_notes:e.creatorNotes??"",alternate_greetings:e.altGreetings??[],tags:[],creator:"",character_version:"",extensions:{oppailib:{appearance:e.appearance??"",kinks:e.kinks??"",defaultMode:e.defaultMode,promptWeight:e.promptWeight}}};return{spec:"chara_card_v2",spec_version:"2.0",data:t,...t}}const Ca=[{id:"download_count",label:"Most downloaded"},{id:"trending_downloads",label:"Trending"},{id:"star_count",label:"Most starred"},{id:"rating",label:"Best rated"},{id:"created_at",label:"Newest"},{id:"last_activity_at",label:"Recently updated"}];function P(e){if(!Number.isFinite(e)||e<1e3)return String(Math.max(0,Math.round(e||0)));const[t,a]=e>=1e6?[1e6,"M"]:[1e3,"k"],i=e/t;return`${i<10?i.toFixed(1).replace(/\.0$/,""):Math.round(i)}${a}`}function La(e,t=4){const a=new Set,i=[];for(const s of e){const r=s.trim(),n=r.toLowerCase();if(!(!r||n==="nsfw"||n.startsWith("expressions")||a.has(n))&&(a.add(n),i.push(r),i.length===t))break}return i}function Ta(e){return e.some(t=>t.trim().toLowerCase().startsWith("expressions"))}function za(e,t,a="you"){return e.replace(/\{\{\s*char\s*\}\}|<BOT>/gi,t||"them").replace(/\{\{\s*user\s*\}\}|<USER>/gi,a)}function Ia(e){const t=[],a=/\*([^*\n][^*]*?)\*|"([^"\n]+?)"|“([^”\n]+?)”/g;let i=0;for(let s=a.exec(e);s;s=a.exec(e))s.index>i&&t.push({text:e.slice(i,s.index),kind:"plain"}),s[1]!==void 0?t.push({text:s[1],kind:"action"}):t.push({text:s[0],kind:"speech"}),i=s.index+s[0].length;return i<e.length&&t.push({text:e.slice(i),kind:"plain"}),t.filter(s=>s.text.length>0)}function Da(e){const t=e.tokenCounts??{};return[{key:"notes",label:"Creator's notes",text:e.creatorNotes},{key:"description",label:"Description",text:e.description,tokens:t.description},{key:"personality",label:"Personality",text:e.personality,tokens:t.personality},{key:"scenario",label:"Scenario",text:e.scenario,tokens:t.scenario},{key:"examples",label:"Example dialogue",text:e.exampleDialogs,tokens:t.mes_example},{key:"system",label:"System prompt",text:e.systemPrompt,tokens:t.system_prompt},{key:"post",label:"After the history",text:e.postHistory,tokens:t.post_history_instructions}].map(i=>({...i,text:i.text.trim(),tokens:i.tokens&&i.tokens>0?i.tokens:void 0})).filter(i=>i.text.length>0)}var Pa=Object.defineProperty,Aa=Object.getOwnPropertyDescriptor,S=(e,t,a,i)=>{for(var s=i>1?void 0:i?Aa(t,a):t,r=e.length-1,n;r>=0;r--)(n=e[r])&&(s=(i?n(t,a,s):n(s))||s);return i&&s&&Pa(t,a,s),s};let $=class extends V{constructor(){super(...arguments),this.importing="",this.added=new Set,this.query="",this.sort="download_count",this.nsfw=!0,this.expressions=!1,this.items=[],this.page=1,this.more=!1,this.total=0,this.loading=!1,this.error="",this.open=null,this.details=null,this.detailsError="",this.tab="card",this.greeting=0,this.unfolded=new Set,this.gallery=[],this.galleryPage=0,this.galleryMore=!1,this.galleryLoading=!1,this.zoom=null,this.asked=0,this.typing=0,this.resultsScroll=0,this.onKey=e=>{e.key!=="Escape"||e.defaultPrevented||(e.preventDefault(),this.zoom?this.zoom=null:this.open?this.back():this.close())}}connectedCallback(){super.connectedCallback(),this.search(1),window.addEventListener("keydown",this.onKey)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this.onKey)}get scroller(){return this.renderRoot.querySelector(".scroll")}async search(e){const t=++this.asked;this.loading=!0,this.error="";try{const a=await h.chubSearch({q:this.query,page:e,sort:this.sort,nsfw:this.nsfw,expressions:this.expressions});if(t!==this.asked)return;this.items=e===1?a.items:[...this.items,...a.items.filter(i=>!this.items.some(s=>s.path===i.path))],this.page=e,this.more=a.more,this.total=a.total}catch(a){t===this.asked&&(this.error=a.message||"chub.ai couldn't be searched.")}finally{t===this.asked&&(this.loading=!1)}}onQuery(e){this.query=e.target.value,window.clearTimeout(this.typing),this.typing=window.setTimeout(()=>{this.back(),this.search(1)},400)}close(){this.dispatchEvent(new CustomEvent("close"))}pick(e){this.dispatchEvent(new CustomEvent("chub-pick",{detail:{card:e}}))}async openCard(e){var t,a,i,s;this.resultsScroll=((t=this.scroller)==null?void 0:t.scrollTop)??0,this.open=e,this.details=null,this.detailsError="",this.tab="card",this.greeting=0,this.unfolded=new Set,this.gallery=[],this.galleryPage=0,this.galleryMore=!1,(a=this.scroller)==null||a.scrollTo({top:0});try{const r=await h.chubDetails(e.path);((i=this.open)==null?void 0:i.path)===e.path&&(this.details=r)}catch(r){((s=this.open)==null?void 0:s.path)===e.path&&(this.detailsError=r.message)}}back(){if(!this.open)return;this.open=null,this.details=null;const e=this.resultsScroll;this.updateComplete.then(()=>{var t;return(t=this.scroller)==null?void 0:t.scrollTo({top:e})})}async loadGallery(){var t;const e=this.details;if(!(!e||this.galleryLoading)){this.galleryLoading=!0;try{const a=this.galleryPage+1,i=await h.chubGallery(e.id,a);if(((t=this.details)==null?void 0:t.id)!==e.id)return;this.gallery=[...this.gallery,...i.items],this.galleryPage=a,this.galleryMore=i.more}catch(a){this.detailsError=a.message}finally{this.galleryLoading=!1}}}selectTab(e){this.tab=e,e==="gallery"&&!this.galleryPage&&this.loadGallery()}toggleFold(e){const t=new Set(this.unfolded);t.has(e)?t.delete(e):t.add(e),this.unfolded=t}render(){return o`
      <header class="page-top" @click=${e=>e.stopPropagation()}>
        <button class="tool icon bare" title="Back to chat" aria-label="Back to chat" @click=${()=>this.close()}>
          <span class="material-symbols-rounded">arrow_back</span>
        </button>
        <h1 class="page-title"><span class="material-symbols-rounded">travel_explore</span>chub.ai</h1>
        <label class="searchbox">
          <span class="material-symbols-rounded">search</span>
          <input type="search" placeholder="Search names, taglines and tags…" aria-label="Search chub.ai" .value=${this.query} @input=${this.onQuery}
            @keydown=${e=>{e.key==="Enter"&&(window.clearTimeout(this.typing),this.back(),this.search(1))}} />
        </label>
        <span class="page-spacer"></span>
      </header>
      <div class="scroll" @click=${e=>e.stopPropagation()}>
        <div class="body">${this.open?this.renderCard(this.open):this.renderResults()}</div>
      </div>
      ${this.zoom?o`<div class="zoom" @click=${e=>{e.stopPropagation(),this.zoom=null}}>
            <img src=${this.zoom.url} alt="" />
            ${this.zoom.caption?o`<p>${this.zoom.caption}</p>`:d}
          </div>`:d}
    `}renderResults(){return o`
      <div class="bar">
        <select class="tool" aria-label="Order" .value=${this.sort} @change=${e=>{this.sort=e.target.value,this.search(1)}}>
          ${Ca.map(e=>o`<option value=${e.id} ?selected=${e.id===this.sort}>${e.label}</option>`)}
        </select>
        <button class="chip" aria-pressed=${this.nsfw?"true":"false"} @click=${()=>{this.nsfw=!this.nsfw,this.search(1)}}>
          <span class="material-symbols-rounded">explicit</span> Adult cards
        </button>
        <button class="chip" aria-pressed=${this.expressions?"true":"false"} title="Only cards that come with a SillyTavern expression pack"
          @click=${()=>{this.expressions=!this.expressions,this.search(1)}}>
          <span class="material-symbols-rounded">mood</span> With expressions
        </button>
        <span class="page-sub note-line ${this.error?"bad":""}">
          ${this.error||(this.loading&&!this.items.length?"Searching chub.ai…":`${P(this.total)} cards`)}
        </span>
      </div>
      <div class="grid">
        ${this.items.map(e=>this.renderTile(e))}
      </div>
      ${!this.loading&&!this.error&&!this.items.length?o`<div class="empty-note">Nothing on chub.ai matched that.</div>`:d}
      ${this.more?o`<button class="more" ?disabled=${this.loading} @click=${()=>void this.search(this.page+1)}>${this.loading?"Loading…":"More cards"}</button>`:d}
    `}renderTile(e){const t=this.added.has(e.path);return o`<button class="tile" @click=${()=>void this.openCard(e)}>
      <div class="art">
        <img src=${e.avatar} alt="" loading="lazy" @error=${a=>a.target.style.visibility="hidden"} />
        <div class="badges">
          ${e.nsfw?o`<span class="badge">18+</span>`:d}
          ${Ta(e.topics)?o`<span class="badge" title="Has an expression pack"><span class="material-symbols-rounded">mood</span></span>`:d}
          ${t?o`<span class="badge ok"><span class="material-symbols-rounded">check</span>Added</span>`:d}
        </div>
      </div>
      <span class="name" title=${e.name}>${e.name}</span>
      <span class="tagline">${e.tagline||"No tagline."}</span>
      <span class="meta">
        <span class="stat"><span class="material-symbols-rounded">star</span>${P(e.stars)}</span>
        <span class="stat"><span class="material-symbols-rounded">chat_bubble</span>${P(e.chats)}</span>
        <span class="stat"><span class="material-symbols-rounded">description</span>${P(e.tokens)}</span>
      </span>
    </button>`}renderCard(e){const t=this.details,a=this.importing===e.path,i=this.added.has(e.path),s=(t==null?void 0:t.name)||e.name,r=La(e.topics,14);return o`
      <button class="crumb" @click=${()=>this.back()}><span class="material-symbols-rounded">arrow_back</span> All cards</button>
      <div class="hero">
        <button class="portrait" aria-label="See the art full size" @click=${()=>this.zoom={url:(t==null?void 0:t.art)||e.avatar}}>
          <img src=${(t==null?void 0:t.art)||e.avatar} alt="" @error=${n=>{const l=n.target;l.src!==new URL(e.avatar,location.href).href&&(l.src=e.avatar)}} />
        </button>
        <div class="who">
          <span class="kicker">by ${(t==null?void 0:t.creator)??e.path.split("/")[0]}${e.nsfw?" · 18+":""}</span>
          <h1>${s}</h1>
          ${e.tagline?o`<div class="line">${e.tagline}</div>`:d}
          <div class="figures">
            ${this.fig(P(e.stars),"stars")}
            ${t?this.fig(P(t.favorites),"favourites"):d}
            ${this.fig(P(e.chats),"chats")}
            ${t!=null&&t.messages?this.fig(P(t.messages),"messages"):d}
            ${t!=null&&t.ratingCount?this.fig(`${t.rating.toFixed(1)}★`,`${P(t.ratingCount)} ratings`):d}
            ${this.fig(P(e.tokens),"tokens")}
            ${t!=null&&t.forks?this.fig(P(t.forks),"forks"):d}
          </div>
          ${r.length?o`<div class="topics">${r.map(n=>o`<span class="tag">${n}</span>`)}</div>`:d}
          <div class="acts">
            <button class="primary-btn" ?disabled=${a||!!this.importing||i} @click=${()=>this.pick(t??e)}>
              <span class="material-symbols-rounded">${i?"check":"person_add"}</span>${i?"Added to chats":a?"Adding…":`Add ${s}`}
            </button>
            <a class="tool" href=${`https://chub.ai/characters/${e.path}`} target="_blank" rel="noopener noreferrer">
              <span class="material-symbols-rounded">open_in_new</span> chub.ai
            </a>
            ${t!=null&&t.updated?o`<span class="page-sub">Updated ${new Date(t.updated).toLocaleDateString(void 0,{year:"numeric",month:"short",day:"numeric"})}</span>`:d}
          </div>
          ${t&&t.expressions.length?o`<span class="note-line">Comes with ${t.expressions.length} expressions${t.expressionPack?` (${t.expressionPack.replace(/_/g," ")})`:""}; they are added with the card.</span>`:d}
        </div>
      </div>
      ${this.detailsError?o`<div class="err-note">${this.detailsError}</div>`:d}
      ${!t&&!this.detailsError?o`<div class="empty-note">Reading the card…</div>`:d}
      ${t?this.renderTabs(t):d}
    `}fig(e,t){return o`<div class="fig"><b>${e}</b><span>${t}</span></div>`}renderTabs(e){const t=1+e.greetings.length,a=[["card","The card",void 0],["greetings","Greetings",e.firstMessage?t:e.greetings.length],["lorebook","Lorebook",e.lorebook.length+(e.lorebookMore??0)],["expressions","Expressions",e.expressions.length],["gallery","Gallery",void 0]];return o`
      <div class="seg tabs" role="tablist">
        ${a.filter(([i,,s])=>i==="card"||(i==="gallery"?e.hasGallery:(s??0)>0)).map(([i,s,r])=>o`<button role="tab" aria-selected=${this.tab===i?"true":"false"} @click=${()=>this.selectTab(i)}>
            ${s}${r?o` <b>${r}</b>`:d}
          </button>`)}
      </div>
      ${this.tab==="card"?this.renderSections(e):this.tab==="greetings"?this.renderGreetings(e):this.tab==="lorebook"?this.renderLorebook(e):this.tab==="expressions"?this.renderExpressions(e):this.renderGallery()}
    `}prose(e,t){return Ia(za(e,t)).map(a=>a.kind==="action"?o`<span class="act">${a.text}</span>`:a.kind==="speech"?o`<span class="speech">${a.text}</span>`:a.text)}folded(e,t,a,i=900){const s=t.length>i,r=this.unfolded.has(e);return o`<div class="text ${s&&!r?"folded":""}">${this.prose(t,a)}</div>
      ${s?o`<button class="unfold" @click=${()=>this.toggleFold(e)}>${r?"Show less":"Show all of it"}</button>`:d}`}renderSections(e){const t=Da(e);return t.length?o`<div class="sections">
      ${t.map(a=>o`<section class="panel sec">
        <div class="sec-label"><span class="kicker">${a.label}</span>${a.tokens?o`<span class="page-sub">${P(a.tokens)} tokens</span>`:d}</div>
        ${this.folded(a.key,a.text,e.name)}
      </section>`)}
    </div>`:o`<div class="empty-note">This card has nothing written in it beyond its greeting.</div>`}renderGreetings(e){const t=[e.firstMessage,...e.greetings].filter(i=>i.trim()),a=Math.min(this.greeting,t.length-1);return a<0?o`<div class="empty-note">No greeting.</div>`:o`<div class="greet">
      ${t.length>1?o`<div class="chip-row greet-pick">
            ${t.map((i,s)=>o`<button class="chip small" aria-pressed=${s===a?"true":"false"} @click=${()=>this.greeting=s}>
              ${s===0&&e.firstMessage?"First message":`Alternate ${e.firstMessage?s:s+1}`}
            </button>`)}
          </div>`:d}
      <div class="bubble">
        <img src=${e.avatar} alt="" />
        <div class="text">${this.prose(t[a],e.name)}</div>
      </div>
    </div>`}renderLorebook(e){return o`<div class="lore">
      ${e.lorebookName?o`<div class="sec-head"><h3>${e.lorebookName}</h3><span class="page-sub">${e.lorebook.length+(e.lorebookMore??0)} entries</span></div>`:d}
      ${e.lorebook.map((t,a)=>o`<article class="panel entry">
        <div class="entry-head">
          <b>${t.name||t.keys[0]||`Entry ${a+1}`}</b>
          ${t.constant?o`<span class="flag" title="Always in the prompt">Always on</span>`:d}
          ${t.disabled?o`<span class="flag off">Off</span>`:d}
        </div>
        ${t.keys.length?o`<div class="keys">${t.keys.map(i=>o`<span class="tag">${i}</span>`)}</div>`:d}
        ${this.folded(`lore-${a}`,t.content,e.name,420)}
      </article>`)}
      ${e.lorebookMore?o`<div class="note-line">${e.lorebookMore} more entries are on chub.ai.</div>`:d}
    </div>`}renderExpressions(e){return o`<div class="faces">
      ${e.expressions.map(t=>o`<button class="face" @click=${()=>this.zoom={url:t.url,caption:t.label}}>
        <div class="pic"><img src=${t.url} alt=${t.label} loading="lazy" /></div>
        <span>${t.label}</span>
      </button>`)}
    </div>`}renderGallery(){return o`
      ${this.gallery.length?o`<div class="masonry">
            ${this.gallery.map(e=>o`<button class="shot" title=${e.description??""} @click=${()=>this.zoom={url:e.url,caption:e.description}}>
              <img src=${e.url} alt=${e.description??""} loading="lazy" />
            </button>`)}
          </div>`:d}
      ${this.galleryLoading?o`<div class="empty-note">Loading the gallery…</div>`:this.gallery.length?d:o`<div class="empty-note">Nobody has posted to this card's gallery.</div>`}
      ${this.galleryMore&&!this.galleryLoading?o`<button class="more" @click=${()=>void this.loadGallery()}>More pictures</button>`:d}
    `}};$.styles=[ae,st,jt,q`
    :host {
      position: absolute; inset: 0; z-index: 60; display: flex; flex-direction: column;
      background: var(--oppai-bg); color: var(--oppai-text); animation: oppai-fade-in 0.16s ease both;
    }
    .page-top { flex-wrap: nowrap; }
    .page-top .searchbox { max-width: 520px; }
    .scroll { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; }
    .body { max-width: 1400px; margin: 0 auto; padding: 18px 28px 64px; box-sizing: border-box; }
    .bar { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 18px; }
    .bar .page-sub { margin-left: auto; }
    .note-line { font-size: 12.5px; color: var(--oppai-text-muted); }
    .note-line.bad { color: var(--oppai-error); }

    /* The wall: a card as the library draws a picture, its words under it. */
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 24px 14px; }
    .tile { display: flex; flex-direction: column; gap: 6px; min-width: 0; padding: 0; border: none; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; }
    .art { position: relative; aspect-ratio: 3 / 4; border-radius: var(--oppai-radius-md); overflow: hidden; background: var(--oppai-surface);
      transition: transform 0.22s var(--oppai-ease-spring), box-shadow 0.22s ease; }
    .tile:hover .art { transform: translateY(-3px); box-shadow: var(--oppai-shadow-pop); }
    .tile:focus-visible .art { outline: 2px solid var(--oppai-primary); outline-offset: 2px; }
    .art img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .badges { position: absolute; left: 8px; top: 8px; right: 8px; display: flex; gap: 5px; pointer-events: none; }
    .badge { font-size: 11px; font-weight: 600; padding: 3px 8px; border-radius: 999px; background: rgba(0,0,0,.55); color: #fff;
      display: inline-flex; align-items: center; gap: 3px; backdrop-filter: blur(6px); }
    .badge .material-symbols-rounded { font-size: 14px; }
    .badge.ok { background: var(--oppai-primary); color: var(--oppai-on-primary); margin-left: auto; }
    .name { font-weight: 600; font-size: 14px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding: 0 2px; margin-top: 2px; }
    .tagline { font-size: 12.5px; line-height: 1.4; color: var(--oppai-text-dim); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; padding: 0 2px; }
    .meta { font-size: 12px; color: var(--oppai-text-muted); display: flex; gap: 10px; flex-wrap: wrap; padding: 0 2px; }
    .stat { display: inline-flex; align-items: center; gap: 4px; font-variant-numeric: tabular-nums; }
    .stat .material-symbols-rounded { font-size: 15px; }
    .more { display: flex; margin: 28px auto 0; height: 40px; padding: 0 22px; border-radius: 12px; align-items: center; gap: 8px;
      border: 1px solid var(--oppai-border-strong); background: none; color: var(--oppai-text-dim); font: inherit; font-size: 13.5px; cursor: pointer; }
    .more:hover:not(:disabled) { color: var(--oppai-text); background: var(--oppai-surface); }

    /* A card's page. */
    .crumb { display: inline-flex; align-items: center; gap: 6px; height: 32px; padding: 0 10px 0 6px; margin: 0 0 16px -6px; border: none;
      border-radius: 10px; background: none; color: var(--oppai-text-dim); font: inherit; font-size: 13px; cursor: pointer; }
    .crumb:hover { background: var(--oppai-surface); color: var(--oppai-text); }
    .crumb .material-symbols-rounded { font-size: 19px; }
    .hero { display: grid; grid-template-columns: 300px minmax(0, 1fr); gap: 32px; align-items: start; margin-bottom: 26px; }
    @media (max-width: 760px) { .hero { grid-template-columns: minmax(0, 1fr); gap: 18px; } .hero .portrait { max-width: 320px; } }
    .portrait { position: relative; aspect-ratio: 3 / 4; border-radius: var(--oppai-radius-lg); overflow: hidden; background: var(--oppai-surface); cursor: zoom-in; border: none; padding: 0; }
    .portrait img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .who { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
    .who h1 { margin: 0; font-size: 32px; font-weight: 650; letter-spacing: -0.02em; line-height: 1.1; }
    .who .line { font-size: 15px; line-height: 1.55; color: var(--oppai-text-dim); }
    .figures { display: flex; flex-wrap: wrap; gap: 8px; }
    .fig { display: flex; flex-direction: column; gap: 1px; padding: 9px 14px; border-radius: 14px; background: var(--oppai-surface); border: 1px solid var(--oppai-border); min-width: 84px; }
    .fig b { font-size: 17px; font-weight: 650; font-variant-numeric: tabular-nums; }
    .fig span { font-size: 11.5px; color: var(--oppai-text-muted); }
    .topics { display: flex; flex-wrap: wrap; gap: 6px; }
    .acts { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; margin-top: 4px; }
    .acts .primary-btn { min-width: 200px; }
    .tabs { margin-bottom: 18px; overflow-x: auto; max-width: 100%; scrollbar-width: none; }
    .seg > button b { font-weight: 500; color: var(--oppai-text-muted); font-variant-numeric: tabular-nums; }

    .sections { display: flex; flex-direction: column; gap: 14px; max-width: 920px; }
    .sec { padding: 16px 18px; }
    .sec-label { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
    .sec-label .page-sub { font-size: 12px; }
    .text { font-size: 14px; line-height: 1.65; color: var(--oppai-text-dim); white-space: pre-wrap; word-break: break-word; position: relative; }
    .text.folded { max-height: 230px; overflow: hidden; }
    .text.folded::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 70px; background: linear-gradient(to bottom, transparent, var(--oppai-surface)); }
    .unfold { margin-top: 6px; border: none; background: none; color: var(--oppai-primary-bright); font: inherit; font-size: 13px; font-weight: 600; cursor: pointer; padding: 2px 0; }
    .act { font-style: italic; color: var(--oppai-text-muted); }
    .speech { color: var(--oppai-text); }

    /* Greetings, as the first message would arrive. */
    .greet { max-width: 820px; display: flex; flex-direction: column; gap: 12px; }
    .greet-pick { margin-bottom: 4px; }
    .bubble { display: grid; grid-template-columns: 40px minmax(0, 1fr); gap: 12px; align-items: start; }
    .bubble img { width: 40px; height: 40px; border-radius: 50%; object-fit: cover; object-position: top; background: var(--oppai-surface-2); }
    .bubble .text { background: var(--oppai-surface); border: 1px solid var(--oppai-border); border-radius: 4px 18px 18px 18px; padding: 12px 16px; }

    .lore { display: flex; flex-direction: column; gap: 10px; max-width: 920px; }
    .entry { padding: 12px 16px; }
    .entry-head { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 8px; }
    .entry-head b { font-size: 14px; }
    .flag { font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 999px; background: var(--oppai-selected); color: var(--oppai-primary-bright); }
    .flag.off { background: var(--oppai-surface-2); color: var(--oppai-text-muted); }
    .keys { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 8px; }

    .faces { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 12px; }
    .face { display: flex; flex-direction: column; gap: 6px; border: none; background: none; padding: 0; color: inherit; font: inherit; cursor: zoom-in; }
    .face .pic { aspect-ratio: 3 / 4; border-radius: var(--oppai-radius-md); overflow: hidden;
      background: repeating-conic-gradient(var(--oppai-surface) 0 25%, var(--oppai-surface-2) 0 50%) 0 0 / 18px 18px; }
    .face img { width: 100%; height: 100%; object-fit: contain; display: block; }
    .face span { font-size: 12.5px; color: var(--oppai-text-dim); text-transform: capitalize; text-align: center; }

    .masonry { columns: 4 220px; column-gap: 12px; }
    .shot { display: block; width: 100%; margin: 0 0 12px; padding: 0; border: none; border-radius: var(--oppai-radius-md); overflow: hidden; background: var(--oppai-surface); cursor: zoom-in; break-inside: avoid; }
    .shot img { width: 100%; display: block; }

    .zoom { position: fixed; inset: 0; z-index: 80; background: rgba(4, 3, 5, .94); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 24px; box-sizing: border-box; cursor: zoom-out; animation: oppai-fade-in .14s ease both; }
    .zoom img { max-width: 100%; max-height: calc(100% - 60px); object-fit: contain; border-radius: 8px; }
    .zoom p { margin: 0; max-width: 720px; font-size: 13px; line-height: 1.5; color: #d9d3d6; text-align: center; }

    @media (max-width: 720px) {
      .page-top { flex-wrap: wrap; height: auto; padding: 10px 12px; }
      .page-top .searchbox { order: 5; flex-basis: 100%; max-width: none; }
      .body { padding: 14px 12px 56px; }
      .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px 10px; }
      .who h1 { font-size: 26px; }
      .masonry { columns: 2 140px; column-gap: 8px; }
    }
  `];S([j()],$.prototype,"importing",2);S([j({attribute:!1})],$.prototype,"added",2);S([p()],$.prototype,"query",2);S([p()],$.prototype,"sort",2);S([p()],$.prototype,"nsfw",2);S([p()],$.prototype,"expressions",2);S([p()],$.prototype,"items",2);S([p()],$.prototype,"page",2);S([p()],$.prototype,"more",2);S([p()],$.prototype,"total",2);S([p()],$.prototype,"loading",2);S([p()],$.prototype,"error",2);S([p()],$.prototype,"open",2);S([p()],$.prototype,"details",2);S([p()],$.prototype,"detailsError",2);S([p()],$.prototype,"tab",2);S([p()],$.prototype,"greeting",2);S([p()],$.prototype,"unfolded",2);S([p()],$.prototype,"gallery",2);S([p()],$.prototype,"galleryPage",2);S([p()],$.prototype,"galleryMore",2);S([p()],$.prototype,"galleryLoading",2);S([p()],$.prototype,"zoom",2);$=S([K("oppai-chub-browse")],$);var Ma=Object.defineProperty,_a=Object.getOwnPropertyDescriptor,b=(e,t,a,i)=>{for(var s=i>1?void 0:i?_a(t,a):t,r=e.length-1,n;r>=0;r--)(n=e[r])&&(s=(i?n(t,a,s):n(s))||s);return i&&s&&Ma(t,a,s),s};const Y=[{id:"sweet",label:"sweet",emotion:"happy",topic:"Soft, warm, and unhurried."},{id:"playful",label:"playful",emotion:"mischievous",topic:"Teasing and quick on their feet."},{id:"bold",label:"bold",emotion:"surprised",topic:"Blunt, uninhibited, and direct."},{id:"roleplay",label:"roleplay",emotion:"thinking",topic:"In character, in scene, in detail."},{id:"horny",label:"horny",emotion:"mischievous",topic:"Explicit, leading, and sending pictures."}],Oa=[{id:"character",label:"Character card",icon:"badge",group:"Friend"},{id:"expressions",label:"Expressions",icon:"mood",group:"Friend"},{id:"images",label:"Images",icon:"image",group:"Friend"},{id:"model",label:"Model & generation",icon:"memory",group:"Chat"},{id:"profile",label:"Your profile",icon:"person",group:"Chat"}],Ea=[{id:"character",label:"Libby",icon:"badge",group:"Libby"},{id:"world",label:"Her world",icon:"public",group:"Libby"},{id:"mind",label:"Her mind",icon:"psychology",group:"Libby"},{id:"images",label:"Her pictures",icon:"image",group:"Libby"},{id:"reactions",label:"Reaction images",icon:"mood",group:"Libby"},{id:"live2d",label:"Live2D",icon:"face",group:"Libby"},{id:"model",label:"Model & generation",icon:"memory",group:"Chat"},{id:"profile",label:"Your profile",icon:"person",group:"Chat"}],Ra=14e3,Na=140,Wa=40,ja=20,Ba=360*6e4,Ua=80,ce=8,Ke="oppai_chat_autopilot",Te=21e4,qa=4e4,Fa=["❤️","😂","😮","😢","🔥","👍","👀","😘"],Xe=56,Ha=72,Je=e=>`avatar:${e}`,O=()=>typeof crypto.randomUUID=="function"?crypto.randomUUID().replaceAll("-",""):[...crypto.getRandomValues(new Uint8Array(16))].map(e=>e.toString(16).padStart(2,"0")).join(""),Me=e=>new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});function Ga(e){return e?e<0?-1:De.map(a=>a.value).filter(a=>a>0).reduce((a,i)=>Math.abs(i-e)<Math.abs(a-e)?i:a,1):1}function ge(e){const t=new Date(e),a=new Date,i=r=>new Date(r.getFullYear(),r.getMonth(),r.getDate()).getTime(),s=Math.round((i(a)-i(t))/864e5);return s===0?"Today":s===1?"Yesterday":s<7?t.toLocaleDateString([],{weekday:"long"}):t.toLocaleDateString([],{month:"short",day:"numeric",year:t.getFullYear()===a.getFullYear()?void 0:"numeric"})}function Qe(e){const t=ge(e);return t==="Today"?Me(e):t==="Yesterday"?t:new Date(e).toLocaleDateString([],{month:"short",day:"numeric"})}const he=()=>({}),Ze="oppai_stage_width.left",Ya={label:"Loader",keys:["loader"],kind:"select"},E=["llama.cpp"],te=["ExLlamav3_HF","ExLlamav3","ExLlamav2_HF","ExLlamav2"],N=["Transformers","HQQ"],ze=[{label:"Context length",keys:["ctx_size","n_ctx","max_seq_len"],kind:"number",placeholder:"model default"},{label:"GPU layers",keys:["gpu_layers","n_gpu_layers"],kind:"number",hint:"0 = CPU only",loaders:E},{label:"Batch size",keys:["batch_size","n_batch"],kind:"number",loaders:E},{label:"Threads",keys:["threads"],kind:"number",loaders:E},{label:"Batch threads",keys:["threads_batch"],kind:"number",loaders:E},{label:"KV cache type",keys:["cache_type"],kind:"select",options:["fp16","q8_0","q4_0","q8","q6","q4"],hint:"q8_0/q4_0 for llama.cpp; q8/q6/q4 for ExLlama"},{label:"Tensor split",keys:["tensor_split"],kind:"text",placeholder:"e.g. 20,10",loaders:E},{label:"GPU split (GB)",keys:["gpu_split"],kind:"text",placeholder:"e.g. 20,7",loaders:te},{label:"RoPE base",keys:["rope_freq_base"],kind:"number",placeholder:"model default"},{label:"Positional compression",keys:["compress_pos_emb"],kind:"number",placeholder:"1"},{label:"Experts per token",keys:["num_experts_per_token"],kind:"number",placeholder:"model default",loaders:te},{label:"Compute dtype",keys:["compute_dtype"],kind:"select",options:["float16","bfloat16","float32"],loaders:N},{label:"Quant type",keys:["quant_type"],kind:"select",options:["nf4","fp4"],loaders:N},{label:"Flash attention",keys:["flash_attn"],kind:"check"},{label:"mlock",keys:["mlock"],kind:"check",hint:"keep in RAM",loaders:E},{label:"No mmap",keys:["no_mmap"],kind:"check",loaders:E},{label:"NUMA",keys:["numa"],kind:"check",loaders:E},{label:"CPU only",keys:["cpu"],kind:"check"},{label:"Load in 4-bit",keys:["load_in_4bit"],kind:"check",loaders:N},{label:"Load in 8-bit",keys:["load_in_8bit"],kind:"check",loaders:N},{label:"bf16",keys:["bf16"],kind:"check",loaders:N},{label:"Auto devices",keys:["auto_devices"],kind:"check",loaders:N},{label:"Disk offload",keys:["disk"],kind:"check",loaders:N},{label:"Trust remote code",keys:["trust_remote_code"],kind:"check",loaders:N},{label:"No flash attention",keys:["no_flash_attn"],kind:"check",loaders:te},{label:"CFG cache",keys:["cfg_cache"],kind:"check",loaders:te},{label:"Tensor parallel",keys:["enable_tp"],kind:"check",loaders:te},{label:"Streaming LLM",keys:["streaming_llm"],kind:"check",loaders:E}],et={boundary:"boundary",relationship:"us",preference:"likes",user:"about you",libby:"who she is",emotional:"feelings",shared:"together"},Va="two";function rt(){return{profile:{displayName:"",persona:""},characters:[],conversations:[],images:[]}}function Ka(){return{...rt(),characters:[{id:"libby",name:"Libby",builtIn:!0,promptWeight:1,defaultMode:"sweet",description:"OppaiLib's librarian and resident mascot."}]}}function tt(e){return{...e,profile:e.profile??{displayName:"",persona:""},characters:(e.characters??[]).filter(t=>t&&t.id),images:(e.images??[]).map(t=>({...t,tags:t.tags??[]})),conversations:(e.conversations??[]).map(t=>({...t,messages:(t.messages??[]).filter(a=>a&&typeof a.content=="string")}))}}function at(e,t,a){const i=e==null?void 0:e[t];return typeof i=="number"&&Number.isFinite(i)?i:a}function it(e,t,a){const i=/(\*\*[^*\n]+\*\*|\*[^*\n]+\*|~~[^~\n]+~~|`[^`\n]+`|"[^"\n]+")/g,s=e.split(i);return o`${s.map(r=>r.startsWith("**")&&r.endsWith("**")?o`<strong class="action">${ue(r.slice(2,-2),t,a)}</strong>`:r.startsWith("*")&&r.endsWith("*")?o`<em>${ue(r.slice(1,-1),t,a)}</em>`:r.startsWith("~~")&&r.endsWith("~~")?o`<s>${r.slice(2,-2)}</s>`:r.startsWith("`")&&r.endsWith("`")?o`<code>${r.slice(1,-1)}</code>`:r.startsWith('"')&&r.endsWith('"')?o`<span class="speech">${ue(r,t,a)}</span>`:ue(r,t,a))}`}const Xa=e=>e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");function ue(e,t,a){if(!(t!=null&&t.length)||!a||!e)return e;const i=t.filter(n=>n.title.trim().length>=3);if(!i.length)return e;const s=new RegExp(`(${i.map(n=>Xa(n.title)).join("|")})`,"i"),r=e.split(s);return r.length===1?e:o`${r.map(n=>{const l=i.find(m=>m.title.toLowerCase()===n.toLowerCase());if(!l)return n;const c=m=>{m.stopPropagation(),a(l.id)};return o`<a class="inline-link" role="link" tabindex="0" title=${`Open ${l.title}`} @click=${c}
      @keydown=${m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),c(m))}}>${n}</a>`})}`}let g=class extends V{constructor(){super(...arguments),this.startInSettings=!1,this.status=null,this.workspace=rt(),this.characterID="libby",this.conversationID="",this.draft="",this.busy=!1,this.loading=!0,this.workspaceLoaded=!0,this.loadError="",this.settingsOpen=!1,this.speakOn=Rt(),this.editorTab="character",this.outfits=null,this.activities=[],this.outfitsLoading=!1,this.notice="",this.noticeError=!1,this.imageTags="",this.memories=null,this.memoryKinds=[],this.memoryLimit=0,this.memoryDraft="",this.editingMemory=null,this.memoryDraftEdit="",this.memoryKindEdit="",this.autoState=null,this.wants=null,this.journal=null,this.reflecting=!1,this.identity=void 0,this.pendingLink=null,this.pendingLinkURL="",this.discord=void 0,this.discordPlaces=null,this.discordToken="",this.discordUserDraft="",this.bond=null,this.openingBond=null,this.models=null,this.modelChoice="",this.modelBusy=!1,this.backend=null,this.loadArgs={},this.loadExtra="",this.loadSettings="",this.loraPicks=[],this.cardTokens=null,this.deleteTarget=null,this.deleteConfirm="",this.deletePermanent=!1,this.deleteError="",this.mobileNavOpen=!1,this.chatSearch="",this.pickerOpen=!1,this.expressionPacks={},this.expressionDefaults=[],this.expressionsBusy=!1,this.chubOpen=!1,this.chubImporting="",this.chubAdded=new Set,this.earlierOpen="",this.captureTurns=!1,this.turnLog=new Map,this.cardDrop=!1,this.cardNote=null,this.autopilot=localStorage.getItem(Ke)==="1",this.autoPaused=!1,this.autoTurns=0,this.stageOpen=!0,this.stageWidth=(()=>{try{return Number(localStorage.getItem(Ze))||0}catch{return 0}})(),this.stageDragging=!1,this.pendingPhoto=null,this.typingPhase="idle",this.callGreeting=!1,this.greetTimer=0,this.talking=Nt(),this.making=[],this.callOpen=!1,this.callSeconds=0,this.incomingCall=!1,this.ringTimer=0,this.backgrounds=[],this.stickers=null,this.stickersLoading=!1,this.live2d=null,this.live2dAsked=!1,this.defaultBackground="",this.scenePickerOpen=!1,this.callCaptions=!0,this.replyTarget=null,this.reactionPicker=null,this.snapOpen=null,this.weightTagDraft="",this.readTimer=0,this.turnOptions={},this.pendingReply=!1,this.swipe=null,this.pendingItems=[],this.picker=null,this.pickerSeq=0,this.callTimer=0,this.autoTimer=0,this.facts=null,this.factsAt=0,this.saveTimer=0,this.editSeq=0,this.idleTimer=0,this.idleNudged=!1,this.noticeTimer=0,this.imageSubject="self",this.approvals=new nt(()=>this.requestUpdate(),()=>this.actContext(),e=>this.receiveMadePicture(e),e=>this.keepWearing(e)),this.onShared=()=>{this.claimShare()},this.onSpeaking=e=>{var t;this.talking=!!((t=e.detail)!=null&&t.on)},this.onLibbyMessage=e=>{const{conversationId:t,message:a,rev:i}=e.detail,s=this.liveConversation(t);!s||!(a!=null&&a.id)||(fe(s.messages,a),this.bumpRev(s,i),s.updatedAt=Date.now(),this.touchWorkspace(),t===this.conversationID&&this.scrollToEnd())},this.onGlobalKey=e=>{e.key==="Escape"&&this.callOpen&&(e.stopPropagation(),this.endCall())},this.lastArrivalID="",this.memoriesLoading=!1,this.wantsLoading=!1,this.journalLoading=!1,this.bondLoading=!1,this.armIdle=()=>{window.clearTimeout(this.idleTimer),this.idleNudged=!1,this.characterID==="libby"&&(this.idleTimer=window.setTimeout(()=>void this.idleNudge(),Te))},this.pendingAsked=0,this.turnAbort=null,this.stageDragStart=e=>{var r,n;e.preventDefault();const t=e.clientX,a=this.stageWidth||((n=(r=this.shadowRoot)==null?void 0:r.querySelector(".stage"))==null?void 0:n.offsetWidth)||300;this.stageDragging=!0;const i=l=>{const c=Math.round(Math.max(260,Math.min(window.innerWidth*.6,a+(l.clientX-t))));this.stageWidth=c},s=()=>{window.removeEventListener("pointermove",i),window.removeEventListener("pointerup",s),this.stageDragging=!1;try{localStorage.setItem(Ze,String(this.stageWidth))}catch{}};window.addEventListener("pointermove",i),window.addEventListener("pointerup",s)},this.compressing=new Set,this.libbyShipped=null,this.libbyShippedAsked=!1,this.cancelDeleteModel=()=>{this.deleteTarget=null,this.deleteConfirm="",this.deleteError=""},this.autoStateLoading=!1,this.discordLoading=!1,this.identityLoading=!1,this.chatMenu=e=>{if(Ee(e))return;e.preventDefault();const t=this.activeCharacter,a=this.activeConversation,s=e.composedPath().find(l=>{var c,m;return(m=(c=l==null?void 0:l.classList)==null?void 0:c.contains)==null?void 0:m.call(c,"convo-wrap")}),r=s==null?void 0:s.dataset.id,n=r?[{label:"Open",icon:"forum",run:()=>this.activateConversation(r)},{label:"New conversation",icon:"add_comment",run:()=>this.newConversation()},{label:"New one-shot",icon:"theaters",run:()=>void this.newOneShot()},{label:"Compress older messages",icon:"history",run:()=>void this.compressConversation(r)},{label:"Export conversation…",icon:"download",run:()=>this.exportConversation(r)},J,{label:"Delete conversation",icon:"delete",danger:!0,run:()=>this.deleteConversation(r)}]:[{label:"Re-respond",icon:"refresh",disabled:this.busy||!(a!=null&&a.messages.some(l=>l.role==="assistant")),run:()=>void this.regenerate()},{label:"Retry with a note…",icon:"edit_note",disabled:this.busy||!(a!=null&&a.messages.some(l=>l.role==="assistant")),run:()=>void this.regenerateWithNote()},{label:this.callOpen?"End video call":"Video call",icon:this.callOpen?"call_end":"videocam",run:()=>this.callOpen?this.endCall():this.startCall()},{label:"Share a photo",icon:"add_photo_alternate",disabled:this.busy,run:()=>this.pickPhoto()},...(t==null?void 0:t.id)==="libby"?[{label:"Attach from the library",icon:"collections_bookmark",disabled:this.busy,run:()=>this.openPicker()}]:[],{label:this.autopilot?"Turn off autopilot":"Let the AI continue on its own",icon:"smart_toy",run:()=>this.toggleAutopilot()},{label:this.stageOpen?"Hide portrait":"Show portrait",icon:"wallpaper",run:()=>this.stageOpen=!this.stageOpen},{label:this.speakOn?"Stop reading aloud":"Read replies aloud",icon:this.speakOn?"volume_off":"volume_up",run:()=>this.toggleSpeak()},J,{label:"New conversation",icon:"add_comment",run:()=>this.newConversation()},{label:"New one-shot",icon:"theaters",run:()=>void this.newOneShot()},...a!=null&&a.oneShot?[{label:"End this one-shot",icon:"close",run:()=>this.endOneShot(a.id)}]:[],{label:"Compress older messages",icon:"history",disabled:!a,run:()=>a&&void this.compressConversation(a.id)},{label:"Chat settings",icon:"tune",run:()=>{this.settingsOpen=!0,this.editorTab="character"}},{label:"Refresh model status",icon:"sync",run:()=>void this.refreshModels()},...(t==null?void 0:t.id)==="libby"?[{label:"Have her post a story",icon:"auto_stories",run:()=>void this.postStoryNow()}]:[],J,{label:this.captureTurns?"Stop capturing turns":"Capture turns (prompt + raw reply)",icon:this.captureTurns?"bug_report":"pest_control",run:()=>{this.captureTurns=!this.captureTurns,this.say(this.captureTurns?"Capturing every turn's prompt and raw reply. Export the conversation to read them.":"Stopped capturing turns.")}},{label:"Export conversation…",icon:"download",run:()=>this.exportConversation()},J,{label:"Clear messages",icon:"delete_sweep",danger:!0,run:()=>this.clearConversation()}];Re({x:e.clientX,y:e.clientY,title:t==null?void 0:t.name,items:n})},this.pictureOpen="",this.stories=[],this.storyAt=-1,this.storyReply=""}get canManageModels(){var e;return!!((e=this.user)!=null&&e.isAdmin)}receiveMadePicture(e,t=""){this.workspace.images.some(i=>i.id===e.id)||this.workspace.images.push({...e,tags:e.tags??[]});const a=t&&this.liveConversation(t)||this.activeConversation;a&&(a.messages.push({id:O(),role:"assistant",content:"*sends a picture*",at:Date.now(),imageId:e.id,mood:a.emotion,heat:a.intensity}),a.updatedAt=Date.now(),this.scrollToEnd()),this.touchWorkspace()}actContext(){const e=this.activeConversation;return!e||e.characterId!=="libby"?{}:{outfit:se()||void 0,wearing:e.wearing||void 0,activity:e.activity||void 0,intensity:e.intensity,recentMediaIds:lt(e.messages)}}connectedCallback(){super.connectedCallback(),dt(this,"chat"),this.load().then(()=>void this.claimShare()),window.addEventListener("keydown",this.onGlobalKey),window.addEventListener(Ne,this.onShared),window.addEventListener(We,this.onLibbyMessage),window.addEventListener("oppai-libby-speaking",this.onSpeaking)}disconnectedCallback(){var e;window.clearTimeout(this.ringTimer),window.clearTimeout(this.greetTimer),super.disconnectedCallback(),window.clearTimeout(this.saveTimer),window.clearTimeout(this.idleTimer),window.clearTimeout(this.noticeTimer),window.clearTimeout(this.autoTimer),window.clearInterval(this.callTimer),window.clearTimeout(this.readTimer),window.removeEventListener("keydown",this.onGlobalKey),window.removeEventListener(Ne,this.onShared),window.removeEventListener(We,this.onLibbyMessage),window.removeEventListener("oppai-libby-speaking",this.onSpeaking),(e=this.resize)==null||e.disconnect()}async claimShare(){const e=pt();if(!e)return;const t=this.workspace.characters.find(a=>a.id===e.characterId);if(!t){this.say("That character no longer exists.",!0);return}this.characterID!==t.id&&this.activateCharacter(t.id);try{this.say(`Scanning ${e.name} locally…`);const a=await h.uploadChatImage({characterId:t.id,name:e.name,imageData:e.imageData,tags:[]});this.workspace.images.push(a),this.pendingPhoto={imageId:a.id,tags:a.tags??[],name:a.name},this.touchWorkspace(),this.say(`Ready to show ${t.name} — add a message and send.`),this.focusComposer()}catch(a){this.say(a.message,!0)}}firstUpdated(){this.resize=new ResizeObserver(()=>void this.scrollToEnd(!1)),this.log&&this.resize.observe(this.log),this.focusComposer()}focusComposer(){this.settingsOpen||this.updateComplete.then(()=>{const e=this.callOpen?this.renderRoot.querySelector(".call-input"):this.composer;!e||e.disabled||(e.focus({preventScroll:!0}),e.setSelectionRange(e.value.length,e.value.length))})}updated(e){e.has("busy")&&!this.busy&&this.focusComposer(),(e.has("conversationID")||e.has("characterID"))&&this.focusComposer(),e.has("settingsOpen")&&!this.settingsOpen&&this.focusComposer(),e.has("callOpen")&&this.focusComposer(),this.animateArrival()}animateArrival(){var i;const e=(i=this.activeConversation)==null?void 0:i.messages,t=e==null?void 0:e[e.length-1];if(!t){this.lastArrivalID="";return}if(t.id===this.lastArrivalID)return;const a=!this.lastArrivalID;this.lastArrivalID=t.id,!a&&ct(this.renderRoot.querySelector(".log article.msg:last-of-type"))}get activeCharacter(){const e=this.visibleCharacters;return e.find(t=>t.id===this.characterID)??e[0]}get visibleCharacters(){return this.workspace.characters}get spoken(){var e;return((e=this.activeConversation)==null?void 0:e.messages.reduce((t,a)=>t+(a.role==="assistant"?1:0),0))??0}get activeConversation(){return this.workspace.conversations.find(e=>e.id===this.conversationID)}conversationsFor(e=this.characterID){return this.workspace.conversations.filter(t=>t.characterId===e).sort((t,a)=>a.updatedAt-t.updatedAt)}async load(){var i,s,r;const[e,t,a]=await Promise.allSettled([h.chatStatus(),h.chatWorkspace(),h.libbyBond(),this.loadBackgrounds(),this.loadStories()]);try{e.status==="fulfilled"&&(this.status=e.value),t.status==="fulfilled"?(this.workspace=tt(t.value),this.workspaceLoaded=!0):(this.workspace=Ka(),this.workspaceLoaded=!1,this.loadError=((i=t.reason)==null?void 0:i.message)||"Couldn't load your chat workspace."),a.status==="fulfilled"&&a.value.lastSeenAt&&(this.openingBond=a.value,H(Math.min(Math.max(1,Math.round(a.value.heatNow||1)),ht))),this.characterID=((s=this.workspace.characters[0])==null?void 0:s.id)??"libby",this.startInSettings&&this.workspace.characters.some(l=>l.id==="libby")&&(this.characterID="libby",this.editorTab="character",this.settingsOpen=!0);const n=this.conversationsFor(this.characterID)[0];n?this.activateConversation(n.id):this.newConversation(!1),(r=this.status)!=null&&r.modelBackend&&this.refreshModels(!0)}catch(n){this.loadError=n.message||"Chat failed to start."}finally{this.loading=!1}}async retryLoad(){this.loading||(this.loadError="",this.loading=!0,await this.load())}say(e,t=!1){this.notice=e,this.noticeError=t,window.clearTimeout(this.noticeTimer),this.noticeTimer=window.setTimeout(()=>this.notice="",4200)}async libraryFacts(){if(this.facts&&Date.now()-this.factsAt<6e4)return this.facts;try{this.facts=await h.libbyContext(),this.factsAt=Date.now()}catch{}return this.facts}async loadMemories(e=!1){if(!this.memoriesLoading){this.memoriesLoading=!0;try{const t=await h.libbyMemory();this.memories=t.memories,this.memoryKinds=t.kinds??[],this.memoryLimit=t.limit??0}catch{e||(this.memories=[])}finally{this.memoriesLoading=!1}}}async forgetMemory(e){try{await h.forgetLibbyMemory(e),this.memories=(this.memories??[]).filter(t=>t.id!==e)}catch(t){this.say(t instanceof Error?t.message:"Couldn't forget that.",!0)}}async addMemory(){const e=this.memoryDraft.trim();if(!(e.length<8))try{await h.addLibbyMemory({text:e}),this.memoryDraft="",await this.loadMemories(!0),this.say("She'll remember that.")}catch(t){this.say(t instanceof Error?t.message:"Couldn't save that.",!0)}}async togglePin(e){try{const t=await h.updateLibbyMemory(e.id,{pinned:!e.pinned});this.memories=(this.memories??[]).map(a=>a.id===e.id?t:a)}catch(t){this.say(t instanceof Error?t.message:"Couldn't pin that.",!0)}}async saveMemoryEdit(e){const t=this.memoryDraftEdit.trim();if(t.length<8){this.say("A memory needs to be a sentence, not a fragment.",!0);return}try{const a=await h.updateLibbyMemory(e.id,{text:t,kind:this.memoryKindEdit&&this.memoryKindEdit!==e.kind?this.memoryKindEdit:void 0});this.memories=(this.memories??[]).map(i=>i.id===e.id?a:i),this.editingMemory=null}catch(a){this.say(a instanceof Error?a.message:"Couldn't save that.",!0)}}async clearMemories(){if(confirm("Clear everything Libby remembers about you? This can't be undone."))try{await h.clearLibbyMemory(),this.memories=[]}catch(e){this.say(e instanceof Error?e.message:"Couldn't clear her memory.",!0)}}async loadWants(){if(!this.wantsLoading){this.wantsLoading=!0;try{this.wants=(await h.libbyWants()).wants}catch{this.wants=[]}finally{this.wantsLoading=!1}}}async forgetWant(e){try{await h.forgetLibbyWant(e),this.wants=(this.wants??[]).filter(t=>t.id!==e)}catch(t){this.say(t instanceof Error?t.message:"Couldn't drop that.",!0)}}async clearWants(){if(confirm("Clear everything Libby has been wanting? This can't be undone."))try{await h.clearLibbyWants(),this.wants=[]}catch(e){this.say(e instanceof Error?e.message:"Couldn't clear her wants.",!0)}}async loadJournal(){if(!this.journalLoading){this.journalLoading=!0;try{this.journal=(await h.libbyJournal()).entries}catch{this.journal=[]}finally{this.journalLoading=!1}}}async reflectNow(){this.reflecting=!0;try{const e=await h.reflectLibbyNow();e.entry?this.journal=[e.entry,...this.journal??[]]:this.say(e.message??"Nothing new to write about.")}catch(e){this.say(e instanceof Error?e.message:"She couldn't write just now.",!0)}finally{this.reflecting=!1}}async forgetJournalEntry(e){try{await h.forgetJournalEntry(e),this.journal=(this.journal??[]).filter(t=>t.id!==e)}catch(t){this.say(t instanceof Error?t.message:"Couldn't remove that.",!0)}}async clearJournal(){if(confirm("Clear Libby's journal? She'll forget what she wrote about your past conversations. This can't be undone."))try{await h.clearLibbyJournal(),this.journal=[]}catch(e){this.say(e instanceof Error?e.message:"Couldn't clear her journal.",!0)}}async loadBond(){if(!this.bondLoading){this.bondLoading=!0;try{this.bond=await h.libbyBond()}catch{this.bond=null}finally{this.bondLoading=!1}}}async resetBond(){if(confirm("Start fresh with Libby? She'll forget where you left off — the time, the mood, how close you've grown. Your memories and her wants are kept."))try{await h.resetLibbyBond(),this.bond=null,this.openingBond=null,H(1),this.say("Reset. Your next chat with Libby starts fresh.")}catch(e){this.say(e instanceof Error?e.message:"Couldn't reset that.",!0)}}async refreshModels(e=!1){try{const[t,a]=await Promise.all([h.chatModels(),h.chatStatus()]);this.models=t,this.status=a,e||this.say(a.enabled?`Connected to ${a.model||"the loaded model"}.`:a.message||"No model is loaded.",!a.enabled),t.supported?this.refreshBackend():this.backend=null}catch(t){e||this.say(t.message,!0)}}async refreshBackend(){var e,t,a;try{this.backend=await h.chatBackendInfo(),this.loraPicks=[...((e=this.backend.loras)==null?void 0:e.loaded)??[]],this.seedLoadArgs(this.modelChoice||((t=this.models)==null?void 0:t.loaded)||((a=this.models)==null?void 0:a.models[0])||"")}catch{this.backend=null}}seedLoadArgs(e){var r,n;const t=(n=(r=this.backend)==null?void 0:r.loads)==null?void 0:n[e],a={...(t==null?void 0:t.args)??{}},i=new Set(ze.flatMap(l=>l.keys)),s={};for(const[l,c]of Object.entries(a))i.has(l)||(s[l]=c);for(const l of Object.keys(s))delete a[l];this.loadArgs=a,this.loadExtra=Object.keys(s).length?JSON.stringify(s,null,2):"",this.loadSettings=t!=null&&t.settings&&Object.keys(t.settings).length?JSON.stringify(t.settings,null,2):""}composeLoadArgs(){const e={};for(const a of ze){const i=this.loadArgs[a.keys[0]];if(!(i===void 0||i===""||i===null)&&!(a.kind==="check"&&!i))for(const s of a.keys)e[s]=i}this.loadExtra.trim()&&Object.assign(e,JSON.parse(this.loadExtra));const t=this.loadSettings.trim()?JSON.parse(this.loadSettings):{};return{args:e,settings:t}}setLoadArg(e,t){const a={...this.loadArgs},i=e.keys[0];if(e.kind==="check")t?a[i]=!0:delete a[i];else if(e.kind==="number"){const s=Number(t);t===""||Number.isNaN(s)?delete a[i]:a[i]=s}else t===""?delete a[i]:a[i]=t;this.loadArgs=a}async applyLoras(){if(!this.modelBusy){this.modelBusy=!0;try{const e=await h.setChatLoras(this.loraPicks);this.backend&&(this.backend={...this.backend,loras:e}),this.loraPicks=[...e.loaded],this.say(e.loaded.length?`Applied ${e.loaded.join(", ")}.`:"LoRAs cleared.")}catch(e){this.say(e.message,!0)}finally{this.modelBusy=!1}}}async stopGeneration(){var e,t;if((e=this.turnAbort)==null||e.abort(),!!((t=this.status)!=null&&t.modelManagement))try{await h.stopChat(),this.say("Stopping…")}catch(a){this.say(a.message,!0)}}async measureCard(e){const t=[e.description,e.personality,e.scenario,e.kinks,e.systemPrompt,e.exampleDialogue,e.firstMessage].filter(Boolean).join(`

`);try{this.cardTokens=await h.countChatTokens(t)}catch(a){this.say(a.message,!0)}}touchWorkspace(){this.workspace={...this.workspace,profile:{...this.workspace.profile},characters:[...this.workspace.characters],conversations:[...this.workspace.conversations],images:[...this.workspace.images]},this.editSeq++,window.clearTimeout(this.saveTimer),this.saveTimer=window.setTimeout(()=>void this.saveWorkspace(),450)}async saveWorkspace(){if(window.clearTimeout(this.saveTimer),!this.workspaceLoaded)return;const e=this.editSeq;try{const t=await h.saveChatWorkspace(this.workspace);e===this.editSeq&&(this.workspace=tt(t))}catch(t){this.say(`Couldn't save chat: ${t.message}`,!0)}}liveConversation(e){return this.workspace.conversations.find(t=>t.id===e)}liveCharacter(e){return this.workspace.characters.find(t=>t.id===e)}async scrollToEnd(e=!0){await this.updateComplete,requestAnimationFrame(()=>{this.log&&this.log.scrollTo({top:this.log.scrollHeight,behavior:e?"smooth":"auto"})})}async idleNudge(){var r;if(this.busy||document.visibilityState!=="visible"||this.autoRunning){window.clearTimeout(this.idleTimer),this.idleTimer=window.setTimeout(()=>void this.idleNudge(),Te);return}if(this.idleNudged)return;const e=this.activeConversation;if(!e||e.characterId!=="libby"||e.oneShot)return;const t=e.messages[e.messages.length-1];if(!t||t.role!=="assistant")return;const a=await this.mayLibbySpeak("idle");if(!(a!=null&&a.allow)){window.clearTimeout(this.idleTimer);const n=a!=null&&a.retryAfterSec?Math.min(a.retryAfterSec*1e3,30*6e4):Te;this.idleTimer=window.setTimeout(()=>void this.idleNudge(),n);return}if(this.idleNudged=!0,(r=this.status)!=null&&r.enabled){await this.generateReply(e.id,"",{continuation:!0})&&this.recordLibbySpoke("idle","the conversation went quiet after her message");return}const i=je("idle",{intensity:e.intensity}),s=this.liveConversation(e.id);s&&(s.emotion=i.emotion,await this.typeAndPushBubbles(s.id,[i.message],0),this.recordLibbySpoke("idle","the conversation went quiet (no model loaded)"))}async mayLibbySpeak(e){try{return await h.libbyAutoCheck({trigger:e})}catch{return}}async recordLibbySpoke(e,t){try{await h.libbyAutoSent({trigger:e,detail:t})}catch{}}activateCharacter(e){this.characterID=e,this.mobileNavOpen=!1,e!=="libby"&&this.loadExpressions(e);const t=this.conversationsFor(e)[0];t?this.activateConversation(t.id):this.newConversation()}activateConversation(e){const t=this.workspace.conversations.find(a=>a.id===e);t&&(this.conversationID=e,this.characterID=t.characterId,this.mobileNavOpen=!1,this.autoTurns=ce,H(t.intensity),this.armIdle(),this.scheduleAuto(),this.scrollToEnd(!1),this.sayWhatIsPending(),t.characterId==="libby"?this.loadStories():this.loadExpressions(t.characterId),Date.now()-t.updatedAt>Ba&&t.messages.length>Ua&&this.compressConversation(e,!0))}async sayWhatIsPending(){var s;const e=this.activeConversation;if(!e||e.characterId!=="libby"||e.oneShot||!((s=this.status)!=null&&s.enabled)||Date.now()-this.pendingAsked<6e4)return;this.pendingAsked=Date.now();let t;try{t=(await h.libbyAutoPending()).pending}catch{return}const a=t.find(r=>r.decision.allow);if(!a||this.busy||this.conversationID!==e.id)return;await this.generateReply(e.id,"",{continuation:!0,task:a.trigger})&&this.recordLibbySpoke(a.trigger,a.detail)}newConversation(e=!0){var n,l,c,m;const t=this.activeCharacter;if(!t)return;const a=Date.now();let i=va(((n=t.firstMessage)==null?void 0:n.trim())??"",t.name,this.workspace.profile.displayName||((l=this.user)==null?void 0:l.username)||""),s=Q((c=Y.find(u=>u.id===t.defaultMode))==null?void 0:c.emotion);if(t.id==="libby"&&((m=this.openingBond)!=null&&m.mood&&(s=Q(this.openingBond.mood)),!i)){const u=ut(t.defaultMode,ye());i=u.message,s=u.emotion}const r={id:O(),characterId:t.id,title:"New conversation",mode:t.defaultMode||"sweet",emotion:s,intensity:t.id==="libby"?ye():1,progress:t.id==="libby"?ye():1,options:{...this.workspace.defaults??he()},messages:i?[{id:O(),role:"assistant",content:i,at:a}]:[],createdAt:a,updatedAt:a};this.workspace.conversations.push(r),this.conversationID=r.id,this.mobileNavOpen=!1,this.touchWorkspace(),e&&this.say(`Started a new chat with ${t.name}.`),this.armIdle(),this.scrollToEnd(!1)}async newOneShot(e=this.characterID||"libby"){var s,r;const t=this.liveCharacter(e);if(!t)return;if(!((s=this.status)!=null&&s.enabled))try{this.status=await h.chatStatus()}catch{}if(!((r=this.status)!=null&&r.enabled)){this.say(`A one-shot needs a model loaded — ${t.name} plays the scene you set, and the built-in replies can't.`,!0);return}this.pickerOpen=!1,this.mobileNavOpen=!1,this.characterID=t.id;const a=Date.now(),i={id:O(),characterId:t.id,title:"One-shot",mode:t.defaultMode||"sweet",emotion:"neutral",intensity:1,progress:1,options:{...this.workspace.defaults??he()},messages:[],createdAt:a,updatedAt:a,oneShot:{}};this.workspace.conversations.push(i),this.conversationID=i.id,this.touchWorkspace(),this.scrollToEnd(!1),await this.generateReply(i.id,"",{continuation:!0,task:"oneshot"})}endOneShot(e){const t=this.workspace.conversations.find(s=>s.id===e);if(!t||t.messages.some(s=>s.role==="user")&&!confirm("End this one-shot? It's deleted, and nothing of it is remembered."))return;const a=t.characterId;this.workspace.conversations=this.workspace.conversations.filter(s=>s.id!==e);const i=this.conversationsFor(a).find(s=>!s.oneShot);i?this.activateConversation(i.id):(this.characterID=a,this.newConversation(!1)),this.touchWorkspace(),this.say("The one-shot is over — gone, and not remembered.")}clearConversation(){const e=this.activeConversation;!e||!confirm("Clear every message in this conversation?")||(e.messages=[],e.title="New conversation",e.updatedAt=Date.now(),this.touchWorkspace(),this.say("Conversation cleared."))}deleteConversation(e){if(!confirm("Delete this conversation?"))return;this.workspace.conversations=this.workspace.conversations.filter(a=>a.id!==e);const t=this.conversationsFor()[0];t?this.conversationID=t.id:this.newConversation(!1),this.touchWorkspace()}updateConversation(e){const t=this.activeConversation;t&&(Object.assign(t,e,{updatedAt:Date.now()}),e.intensity!=null&&(t.progress=e.intensity,H(e.intensity)),this.touchWorkspace())}updateOption(e,t){this.updateOptionValue(e,t)}updateOptionValue(e,t){const a=this.activeConversation;if(!a)return;const i={...a.options??{}};t===void 0?delete i[e]:i[e]=t,a.options=i,a.updatedAt=Date.now(),this.touchWorkspace()}onKey(e){e.key==="Enter"&&!e.shiftKey&&(e.preventDefault(),this.send())}noticeLink(){const e=Ut(this.draft);e!==this.pendingLinkURL&&(this.pendingLinkURL=e,this.pendingLink=null,e&&(async()=>{try{const t=await h.libbyLink(e);this.pendingLinkURL===e&&(this.pendingLink=t)}catch{this.pendingLinkURL===e&&(this.pendingLinkURL="")}})())}dropLink(){this.pendingLink=null,this.pendingLinkURL=""}async send(){const e=this.pendingPhoto,t=this.pendingItems,a=this.activeConversation,i=this.draft.trim()||(e?"*shares a photo with you*":"")||(t.length?`*shares ${t.length===1?t[0].title:`${t.length} things`} from the library*`:"");if(!i||!a)return;const s=a.id,r=this.replyTarget,n={id:O(),role:"user",content:i,at:Date.now(),imageId:e==null?void 0:e.imageId,attachments:t.length?t:void 0,replyTo:r?{id:r.id,role:r.role,excerpt:pe(r.content)}:void 0};a.messages.push(n),a.updatedAt=Date.now(),a.title==="New conversation"&&(a.title=i.slice(0,42));const l=this.pendingLink&&!this.pendingLink.failed&&this.pendingLinkURL?this.pendingLinkURL:"";this.draft="",this.pendingPhoto=null,this.pendingItems=[],this.replyTarget=null,this.dropLink(),this.notice="";const c=this.renderRoot.querySelector("textarea");c&&(c.value=""),this.touchWorkspace(),this.armIdle(),this.scrollToEnd(),this.autoTurns=ce,a.characterId==="libby"&&h.libbyAutoAnswered().catch(()=>{});const m=this.turnOptions;this.turnOptions={photoTags:e?e.tags:m.photoTags,photoImageID:e?e.imageId:m.photoImageID,link:l||m.link,sharedMediaIds:[...m.sharedMediaIds??[],...t.map(u=>u.id)]},this.scheduleReply(s,i.length)}scheduleReply(e,t){window.clearTimeout(this.readTimer);const a=this.liveConversation(e),i=a?[...a.messages].reverse().find(r=>r.role==="assistant"):void 0,s=i?Date.now()-i.at:0;if(this.busy){this.pendingReply=!0;return}this.readTimer=window.setTimeout(()=>void this.runTurn(e),Gt(t,s))}async runTurn(e){if(this.busy){this.pendingReply=!0;return}const t=this.liveConversation(e);if(!t)return;const a=Date.now();let i="";for(const l of t.messages)l.role==="user"&&!l.readAt&&(l.readAt=a,i=l.content);if(!i)return;this.touchWorkspace(),await this.pause(250+Math.random()*500);const s=this.turnOptions;this.turnOptions={},await this.generateReply(e,i,{photoTags:s.photoTags??[],photoImageID:s.photoImageID??"",link:s.link??"",sharedMediaIds:s.sharedMediaIds??[]}),this.scheduleAuto();const r=this.liveConversation(e),n=(r==null?void 0:r.messages.some(l=>l.role==="user"&&!l.readAt))??!1;(this.pendingReply||n)&&(this.pendingReply=!1,n&&this.scheduleReply(e,40))}receiptFor(e,t){if(e.role!=="user")return"";const a=t.messages.filter(s=>s.role==="user");if(a[a.length-1]!==e)return"";if(e.readAt)return`Read ${Me(e.readAt)}`;const i=t.messages.indexOf(e);return t.messages.slice(i+1).some(s=>s.role==="assistant"&&!s.thought)?"Read":"Sent"}react(e,t){const a=this.activeConversation;if(!a)return;const i=(e.reactions??[]).find(r=>r.by==="user"),s=(e.reactions??[]).filter(r=>r.by!=="user");e.reactions=(i==null?void 0:i.emoji)===t?s:[...s,{emoji:t,by:"user"}],e.reactions.length||delete e.reactions,this.reactionPicker=null,a.updatedAt=Date.now(),this.touchWorkspace()}openSnap(e){e.opened||(this.snapOpen=e)}closeSnap(){const e=this.snapOpen;if(this.snapOpen=null,!e)return;e.opened=!0;const t=this.activeConversation;t&&(t.updatedAt=Date.now(),this.touchWorkspace())}swipeStart(e,t){if(t.pointerType==="mouse"||e.thought)return;const a=t.currentTarget.querySelector(".bubble-wrap");a&&(this.swipe={id:e.id,startX:t.clientX,startY:t.clientY,dx:0,live:!1,el:a})}swipeMove(e){const t=this.swipe;if(!t)return;const a=e.clientX-t.startX,i=e.clientY-t.startY;if(!t.live){if(Math.abs(i)>8&&Math.abs(i)>Math.abs(a)){this.swipe=null;return}if(a<10)return;t.live=!0,t.el.classList.add("swiping");try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}}t.dx=Math.max(0,Math.min(Ha,a)),t.el.style.transform=`translateX(${t.dx}px)`,t.el.classList.toggle("will-reply",t.dx>=Xe),e.preventDefault()}swipeEnd(e){const t=this.swipe;this.swipe=null,t&&(t.el.classList.remove("swiping","will-reply"),t.el.style.transform="",t.live&&t.dx>=Xe&&this.replyTo(e))}replyTo(e){e.thought||(this.replyTarget=e,this.focusComposer())}jumpTo(e){if(!(e!=null&&e.id))return;const t=this.renderRoot.querySelector(`[data-message-id="${e.id}"]`);if(!t){this.say("That message isn't in this conversation any more.");return}t.scrollIntoView({block:"center",behavior:"smooth"}),t.classList.remove("flash"),t.offsetWidth,t.classList.add("flash")}openPicker(){this.picker={query:"",items:[],loading:!0},this.searchLibrary(""),window.setTimeout(()=>{var e;return(e=this.renderRoot.querySelector(".picker-head input"))==null?void 0:e.focus()},30)}closePicker(){this.picker=null,this.focusComposer()}async searchLibrary(e){var i;if(!this.picker)return;const t=++this.pickerSeq;(i=this.pickerAbort)==null||i.abort();const a=new AbortController;this.pickerAbort=a,this.picker={...this.picker,query:e,loading:!0};try{const{items:s}=await h.listMedia({q:e,limit:120,signal:a.signal});if(t!==this.pickerSeq||!this.picker)return;this.picker={query:e,items:s,loading:!1}}catch(s){if(a.signal.aborted||t!==this.pickerSeq||!this.picker)return;this.picker={...this.picker,loading:!1},this.say(s.message,!0)}}toggleItem(e){this.pendingItems.some(a=>a.id===e.id)?this.pendingItems=this.pendingItems.filter(a=>a.id!==e.id):this.pendingItems.length<6?this.pendingItems=[...this.pendingItems,{id:e.id,title:e.title||`Item ${e.id}`,kind:e.kind,hasThumb:e.hasThumb===!0}]:this.say("Six at a time is plenty.")}removeItem(e){this.pendingItems=this.pendingItems.filter(t=>t.id!==e)}async attachPhoto(e){var s,r;const t=e.target,a=(s=t.files)==null?void 0:s[0],i=this.activeCharacter;if(!(!a||!i))try{this.say("Scanning photo locally…");const n=await h.uploadChatImage({characterId:i.id,name:a.name,imageData:await this.readDataURL(a),tags:[]});this.workspace.images.push(n),this.pendingPhoto={imageId:n.id,tags:n.tags??[],name:n.name},this.touchWorkspace(),this.say((r=n.tags)!=null&&r.length?`Photo ready: ${n.tags.slice(0,6).join(", ")}.`:"Photo ready to send."),this.focusComposer()}catch(n){this.say(n.message,!0)}finally{t.value=""}}pickPhoto(){var e;(e=this.renderRoot.querySelector(".attach-btn input"))==null||e.click()}async discardPhoto(){const e=this.pendingPhoto;if(e){this.pendingPhoto=null,this.workspace.images=this.workspace.images.filter(t=>t.id!==e.imageId),this.touchWorkspace(),this.focusComposer();try{await h.deleteChatImage(e.imageId)}catch{}}}pause(e){return new Promise(t=>setTimeout(t,e))}async typeLikeAPerson(e,t){const a=n=>n*(.7+Math.random()*.6),i=Math.min(7e3,a(420+e.length*45));let s=Math.max(0,i-t);if(s<120)return;this.typingPhase="thinking";const r=Math.min(s,a(500));if(await this.pause(r),s-=r,e.length>90&&s>900&&Math.random()<.35){const n=s*(.3+Math.random()*.3);this.typingPhase="typing",await this.pause(n),this.typingPhase="thinking";const l=a(650);await this.pause(l),s-=n+l}s>0&&(this.typingPhase="typing",await this.pause(s)),this.typingPhase="idle"}async typeAndPushBubbles(e,t,a,i={},s={}){for(let r=0;r<t.length;r++){await this.typeLikeAPerson(t[r],r===0?a:0);const n=this.liveConversation(e);if(!n)return!1;const l=r===t.length-1;n.messages.push({id:O(),role:"assistant",content:t[r],at:Date.now(),...r===0?s:{},...l?i:{}}),n.updatedAt=Date.now(),this.touchWorkspace(),this.scrollToEnd(),this.speakOn&&e===this.conversationID&&ee(t[r],n.intensity)}return!0}toggleSpeak(){this.speakOn=!this.speakOn,Wt(this.speakOn),this.say(this.speakOn?"She'll read her replies aloud on this device.":"Voice off.")}async generateReply(e,t,a={}){var f,x,k,C,L;const{continuation:i=!1,link:s="",sharedMediaIds:r=[],nudge:n="",task:l="",redo:c=!1,truncateAfter:m=""}=a,u=this.liveConversation(e),v=u&&this.liveCharacter(u.characterId);if(!u||!v||this.busy)return!1;if(this.busy=!0,!((f=this.status)!=null&&f.enabled)&&((x=this.status)!=null&&x.configured||(k=this.status)!=null&&k.modelBackend))try{this.status=await h.chatStatus()}catch{}if(!((C=this.status)!=null&&C.enabled)){if(v.id!=="libby")return this.busy=!1,this.say(((L=this.status)==null?void 0:L.message)||"Load a model in text-generation-webui, then refresh backend status.",!0),!1;const w=gt(u.progress??u.intensity,i?0:mt(t,u.mode)),T=u.mode,y=Q(u.emotion);let z;if(i)z=je("idle",{intensity:w.intensity});else{const F=await this.libraryFacts();z=(F&&bt(t,F,{intensity:w.intensity}))??ft(t,T,y,w.intensity,!1)}const M=this.liveConversation(e);if(!M)return this.busy=!1,this.typingPhase="idle",!1;M.emotion=z.emotion,M.progress=w.progress,M.intensity=H(w.intensity),M.updatedAt=Date.now(),this.touchWorkspace();const R=await this.typeAndPushBubbles(e,Ht(z.message),0);return this.busy=!1,this.typingPhase="idle",R}try{return await this.streamTurn(e,{continuation:i,nudge:n,task:l,link:s,sharedMediaIds:r,redo:c,truncateAfter:m})}finally{this.busy=!1,this.typingPhase="idle"}}async streamTurn(e,t){var x,k,C,L,w,T;const a=this.liveConversation(e),i=a&&this.liveCharacter(a.characterId);if(!a||!i)return!1;const s=Date.now();let r=!1;const n=()=>r?0:(r=!0,Date.now()-s),l=[],c={streaming:!0};let m=!1,u="";const v=(async()=>{var y;for(;;){const z=l.shift();if(!z){if(!c.streaming)return;await new Promise(M=>{c.wake=M});continue}if(z.event==="error"){u=String(((y=z.data)==null?void 0:y.message)||"Her reply failed.");continue}await this.drawTurnEvent(e,z,n)&&(m=!0)}})(),f=()=>{const y=c.wake;c.wake=void 0,y==null||y()};this.typingPhase="typing",this.turnAbort=new AbortController;try{await h.libbyTurn({conversationId:e,conversation:{characterId:a.characterId,title:a.title,mode:a.mode,oneShot:a.oneShot?!0:void 0},messages:t.continuation?[]:yt(a.messages),redo:t.redo||void 0,truncateAfter:t.truncateAfter||void 0,nudge:t.nudge||void 0,task:t.task||(t.continuation?"autonomous":void 0),call:this.callOpen||void 0,outfit:i.id==="libby"&&se()||void 0,link:t.link||void 0,sharedMediaIds:(x=t.sharedMediaIds)!=null&&x.length?t.sharedMediaIds:void 0,debug:this.captureTurns||void 0},y=>{l.push(y),f()},this.turnAbort.signal)}catch(y){y.name!=="AbortError"&&(u=y.message||"Her reply failed.")}finally{c.streaming=!1,f(),this.turnAbort=null}if(await v,this.making=this.making.filter(y=>y.conversationID!==e),this.typingPhase="idle",u){if((k=this.status)!=null&&k.configured||(C=this.status)!=null&&C.modelBackend)try{this.status=await h.chatStatus()}catch{}this.say(!((L=this.status)!=null&&L.enabled)&&((w=this.status)!=null&&w.message)?this.status.message:u,!0)}return m&&(((T=this.liveConversation(e))==null?void 0:T.messages.length)??0)>Na&&this.compressConversation(e,!0),m}async drawTurnEvent(e,t,a){var r,n;const i=this.liveConversation(e);if(!i)return!1;const s=t.data??{};switch(t.event){case"turn":{for(const l of s.messages??[])fe(i.messages,l);return this.bumpRev(i,s.rev),this.touchWorkspace(),!1}case"status":return this.typingPhase=s.phase==="typing"?"typing":"idle",!1;case"camera":{const l=s.progress??{},c=String(s.jobId||s.what||"camera"),m=s.what==="clip"?"Making a clip":s.what==="room"?"Going somewhere new":wt(String(l.phase??""),Number(l.of)||1),u=s.what==="room"?"landscape":s.what==="clip"?"movie":"photo_camera",v={index:0,step:0,total:0,percent:Math.min(1,Number(l.percent)||0),image:l.preview||void 0,seq:0,done:!1,cancelled:!1},f={jobId:c,conversationID:e,what:m,icon:u,progress:v};return this.making=this.making.some(x=>x.jobId===c)?this.making.map(x=>{var k;return x.jobId===c?{...f,progress:{...v,image:v.image??((k=x.progress)==null?void 0:k.image)}}:x}):[...this.making,f],this.scrollToEnd(),!1}case"message":{const l=s.message;if(!(l!=null&&l.id))return!1;for(const f of s.images??[])this.workspace.images.some(x=>x.id===f.id)||this.workspace.images.push({...f,tags:f.tags??[]});const c=!i.messages.some(f=>f.id===l.id),m=ve(l);c&&l.role==="assistant"&&!l.thought&&!m.length&&!l.voice&&!xe(l.content)&&(await this.typeLikeAPerson(l.content,a()),this.typingPhase="typing");const v=this.liveConversation(e);return v?(fe(v.messages,l),this.bumpRev(v,s.rev),m.length&&(this.making=this.making.filter(f=>f.conversationID!==e||f.icon==="landscape")),v.updatedAt=Date.now(),this.touchWorkspace(),this.scrollToEnd(),c&&l.role==="assistant"&&!l.thought&&e===this.conversationID&&(l.voice?ee(l.content,v.intensity):this.speakOn&&!xe(l.content)&&ee(l.content,v.intensity)),c&&l.role==="assistant"):!1}case"react":return xt(i.messages,String(s.to??""),String(s.emoji??"")),this.bumpRev(i,s.rev),this.touchWorkspace(),!0;case"state":return vt(i,s),i.updatedAt=Date.now(),H(i.intensity),this.touchWorkspace(),!1;case"call":return s.action==="ring"&&!this.callOpen&&this.ring(),s.action==="hang_up"&&this.callOpen&&(this.endCall(),this.say(`${((r=this.liveCharacter(i.characterId))==null?void 0:r.name)??"She"} ended the call.`)),!0;case"room":{const l=s.background;return l!=null&&l.id&&(this.backgrounds=[...this.backgrounds.filter(c=>c.id!==l.id),l]),this.making=this.making.filter(c=>!(c.conversationID===e&&c.icon==="landscape")),!1}case"notice":return s.text&&this.say(String(s.text)),!1;case"done":{if(this.bumpRev(i,s.rev),s.sampling&&(this.lastSampling=s.sampling),s.debug){const l=this.turnLog.get(e)??[];l.push({at:Date.now(),request:{photoTags:[],photoImageId:"",task:""},debug:s.debug,calls:s.calls,toolMode:(n=s.sampling)==null?void 0:n.toolMode}),this.turnLog.set(e,l.slice(-40))}return this.touchWorkspace(),!1}}return!1}bumpRev(e,t){typeof t=="number"&&t>(e.rev??0)&&(e.rev=t)}async regenerate(e=""){const t=this.activeConversation;if(!t||this.busy)return;const a=t.messages;let i=a.length;for(;i>0&&a[i-1].role==="assistant";)i--;if(i===a.length){this.say("There is no reply to redo yet.",!0);return}const s=t.id,r=i>0?a[i-1].content:"";t.messages=a.slice(0,i),t.updatedAt=Date.now(),this.touchWorkspace(),this.scrollToEnd();const n=i>0?a[i-1]:void 0;await this.generateReply(s,r,{continuation:i===0,nudge:e,redo:!0,sharedMediaIds:(n==null?void 0:n.role)==="user"?(n.attachments??[]).map(l=>l.id):[]})}async regenerateWithNote(){var t;const e=(t=prompt("Ask her to try again — what should be different?",""))==null?void 0:t.trim();e!==void 0&&await this.regenerate(e?e.endsWith(".")?e:e+".":"")}async retryFrom(e){const t=this.activeConversation;if(!t||this.busy||e.role!=="user")return;const a=t.messages.indexOf(e);if(a<0)return;const i=t.id;t.messages=t.messages.slice(0,a+1),t.updatedAt=Date.now(),this.touchWorkspace(),this.scrollToEnd(),await this.generateReply(i,e.content,{truncateAfter:e.id,sharedMediaIds:(e.attachments??[]).map(s=>s.id)})}toggleAutopilot(){var e;this.autopilot=!this.autopilot,this.autoPaused=!1,this.autoTurns=ce;try{localStorage.setItem(Ke,this.autopilot?"1":"0")}catch{}this.autopilot&&!((e=this.status)!=null&&e.enabled)&&this.say("Autopilot needs a connected model — it stays off until one is loaded.",!0),this.scheduleAuto()}pauseAutopilot(e){this.autoPaused=e,e?window.clearTimeout(this.autoTimer):(this.autoTurns=Math.max(this.autoTurns,1),this.scheduleAuto())}refillAutopilot(){this.autoTurns=ce,this.pauseAutopilot(!1)}get autoRunning(){var e;return this.autopilot&&!this.autoPaused&&!!((e=this.status)!=null&&e.enabled)&&this.autoTurns>0}scheduleAuto(){window.clearTimeout(this.autoTimer),this.autoRunning&&(this.autoTimer=window.setTimeout(()=>void this.autoTick(),Ra))}async autoTick(){if(this.busy||document.visibilityState!=="visible"){this.scheduleAuto();return}const e=this.activeConversation;if(!e||!this.autoRunning)return;this.autoTurns--,await this.generateReply(e.id,"",{continuation:!0})?this.scheduleAuto():this.autoPaused=!0}editMessage(e){var i;const t=(i=prompt("Edit message",e.content))==null?void 0:i.trim();if(!t||t===e.content)return;e.content=t;const a=this.activeConversation;a&&(a.updatedAt=Date.now()),this.touchWorkspace()}deleteMessage(e){const t=this.activeConversation;t&&(t.messages=t.messages.filter(a=>a.id!==e),t.updatedAt=Date.now(),this.touchWorkspace())}updateCharacter(e,t){const a=this.activeCharacter;a&&(a[e]=t,this.touchWorkspace())}addCharacter(){const e={id:O(),name:"New friend",promptWeight:1,defaultMode:"sweet",firstMessage:"Hey! It's nice to meet you."};this.workspace.characters.push(e),this.characterID=e.id,this.touchWorkspace(),this.newConversation(!1),this.settingsOpen=!0,this.editorTab="character"}deleteCharacter(){var a;const e=this.activeCharacter;if(!e||e.builtIn||!confirm(`Remove ${e.name} and all of their conversations?`))return;this.workspace.characters=this.workspace.characters.filter(i=>i.id!==e.id),this.workspace.conversations=this.workspace.conversations.filter(i=>i.characterId!==e.id),this.characterID=((a=this.workspace.characters[0])==null?void 0:a.id)??"libby";const t=this.conversationsFor()[0];t?this.conversationID=t.id:this.newConversation(!1),this.touchWorkspace()}async importCard(e){const t=e.target,a=Array.from(t.files??[]);a.length&&await this.ingestCards(a),t.value=""}async ingestCards(e){const t=[],a=[],i=[];for(const r of e)try{const n=await $a(r),l=r.name.toLowerCase().endsWith(".png")||r.type==="image/png";if(!n){if(!l&&!r.type.startsWith("image/")){i.push(`${r.name}: no character card inside`);continue}i.push(`${r.name}: no card data in that image — add a friend first, then set their picture`);continue}if(this.workspace.characters.length>=40){i.push(`${r.name}: workspace is full`);break}const c=await this.addParsedCard(n,l?await this.readDataURL(r):"",a);t.push(c.name)}catch(n){i.push(`${r.name}: ${n.message}`)}t.length&&(this.touchWorkspace(),this.newConversation(!1));const s=[t.length?`Imported ${t.join(", ")}.`:"",...a,...i.map(r=>`Couldn't import ${r}.`)].filter(Boolean).join(" ");this.cardNote=s?{text:s,bad:!t.length}:null,s&&this.say(s,!t.length)}async addParsedCard(e,t,a){const i={...e.character,id:O()};if(this.workspace.characters.push(i),this.characterID=i.id,e.leftovers.alternateGreetings>0&&a.push(`${i.name}: kept ${e.leftovers.alternateGreetings} alternate greeting${e.leftovers.alternateGreetings===1?"":"s"}`),e.leftovers.trimmed.length&&a.push(`${i.name}: ${e.leftovers.trimmed.join(", ")} cut to ${Ae>>10} KB, the most one field can hold`),e.leftovers.characterBook&&a.push(`${i.name}: the card's lorebook was dropped — this app has nowhere to put one`),t){await this.saveWorkspace();try{const s=await h.uploadChatImage({characterId:i.id,name:`${i.name} avatar`,imageData:t,tags:["portrait"]});this.workspace.images.push(s);const r=this.liveCharacter(i.id);r&&(r.avatarImageId=s.id)}catch(s){a.push(`${i.name}: card imported, but the portrait didn't upload (${s.message})`)}}return i}async importFromChub(e){if(this.chubImporting)return;if(this.workspace.characters.length>=40){this.say("The workspace is full: 40 characters at most.",!0);return}this.chubImporting=e.path;const t=[];try{const a=await h.chubCharacter(e.path),i=_e(a.card,e.name),s=await this.addParsedCard(i,a.avatar,t);if(this.touchWorkspace(),this.newConversation(!1),a.expressions>0){await this.saveWorkspace();try{const r=await h.chubExpressions(e.path,s.id);this.expressionPacks={...this.expressionPacks,[s.id]:r.expressions??{}},t.unshift(`${r.saved.length} expression${r.saved.length===1?"":"s"} came with ${s.name}`)}catch(r){t.push(`${s.name}: the expression pack didn't come (${r.message})`)}}this.chubAdded=new Set([...this.chubAdded,e.path]),this.say([`Added ${s.name} from chub.ai.`,...t].join(" "))}catch(a){this.say(`Couldn't add ${e.name}: ${a.message}`,!0)}finally{this.chubImporting=""}}readDataURL(e){return new Promise((t,a)=>{const i=new FileReader;i.onload=()=>t(String(i.result)),i.onerror=()=>a(i.error),i.readAsDataURL(e)})}async uploadImage(e){var i;const t=(i=e.target.files)==null?void 0:i[0],a=this.activeCharacter;if(!(!t||!a))try{this.say("Scanning image locally…");const s=this.imageTags.split(",").map(l=>l.trim()).filter(Boolean),r=await h.uploadChatImage({characterId:a.id,name:t.name,imageData:await this.readDataURL(t),tags:s,subject:this.imageSubject||void 0});this.workspace.images.push(r);const n=this.liveCharacter(a.id);n&&!n.avatarImageId&&(n.avatarImageId=r.id),this.imageTags="",this.touchWorkspace(),this.say(`Image scanned: ${r.tags.join(", ")||"no content tags found"}.`)}catch(s){this.say(s.message,!0)}finally{e.target.value=""}}async uploadProfilePicture(e){var i;const t=(i=e.target.files)==null?void 0:i[0];if(!t)return;const a=this.workspace.profile.avatarImageId;try{this.say("Uploading profile picture…");const s=await h.uploadChatImage({characterId:kt,name:t.name,imageData:await this.readDataURL(t),tags:[]});this.workspace.images.push(s),this.editProfile({avatarImageId:s.id}),await this.saveWorkspace(),a&&await this.discardProfileImage(a),this.say("Profile picture updated.")}catch(s){this.say(s.message,!0)}finally{e.target.value=""}}async removeProfilePicture(){const e=this.workspace.profile.avatarImageId;e&&(this.editProfile({avatarImageId:""}),await this.saveWorkspace(),await this.discardProfileImage(e),this.say("Profile picture removed."))}async uploadCharacterPicture(e){var r;const t=(r=e.target.files)==null?void 0:r[0],a=this.activeCharacter;if(!t||!a)return;const i=a.id,s=a.avatarImageId;try{this.say("Uploading picture…");const n=await h.uploadChatImage({characterId:Je(i),name:`${a.name} avatar`,imageData:await this.readDataURL(t),tags:[]});this.workspace.images.push(n);const l=this.liveCharacter(i);l&&(l.avatarImageId=n.id),this.touchWorkspace(),await this.saveWorkspace(),s&&this.isAvatarUpload(s,i)&&await this.discardProfileImage(s),this.say("Picture updated.")}catch(n){this.say(n.message,!0)}finally{e.target.value=""}}async removeCharacterPicture(){const e=this.activeCharacter,t=e==null?void 0:e.avatarImageId;if(!e||!t)return;const a=e.id;e.avatarImageId="",this.touchWorkspace(),await this.saveWorkspace(),this.isAvatarUpload(t,a)&&await this.discardProfileImage(t),this.say("Picture removed.")}isAvatarUpload(e,t){var a;return((a=this.workspace.images.find(i=>i.id===e))==null?void 0:a.characterId)===Je(t)}async discardProfileImage(e){try{await h.deleteChatImage(e),this.workspace.images=this.workspace.images.filter(t=>t.id!==e),this.touchWorkspace()}catch{}}async deleteImage(e){if(confirm(`Delete ${e.name}?`))try{await h.deleteChatImage(e.id),this.workspace.images=this.workspace.images.filter(a=>a.id!==e.id);const t=this.activeCharacter;(t==null?void 0:t.avatarImageId)===e.id&&(t.avatarImageId=""),this.touchWorkspace()}catch(t){this.say(t.message,!0)}}avatar(e,t){return e.avatarImageId?o`<span class=${t}><img src=${h.chatImageURL(e.avatarImageId)} alt="" /></span>`:e.id==="libby"&&!oe()?o`<span class=${t}><img src=${$t} alt="Libby" /></span>`:o`<span class="${t} initial">${e.name.slice(0,2).toUpperCase()}</span>`}profileAvatar(e,t){const a=this.workspace.profile.avatarImageId;return a?o`<span class=${t}><img src=${h.chatImageURL(a)} alt="" /></span>`:o`<span class="${t} initial">${e.slice(0,2).toUpperCase()}</span>`}spriteFor(e,t,a,i,s=0){return e.id==="libby"?St(Q(t),a,se(),i):Kt(this.expressionPacks[e.id],t,s).map(r=>h.expressionURL(e.id,r))}async loadExpressions(e){var t;try{const a=await h.expressions(e);this.expressionPacks={...this.expressionPacks,[e]:a.expressions??{}},(t=a.labels)!=null&&t.length&&(this.expressionDefaults=a.labels)}catch{}}startCall(){const e=this.activeCharacter;if(e){if(!this.spriteFor(e,"neutral",1).length){this.say(`${e.name} has no picture to show — set one on their character card first.`,!0);return}this.stopRinging(),this.callOpen=!0,this.callSeconds=0,this.settingsOpen=!1,this.scenePickerOpen=!1,window.clearInterval(this.callTimer),this.callTimer=window.setInterval(()=>this.callSeconds+=1,1e3),this.callGreeting=!0,window.clearTimeout(this.greetTimer),this.greetTimer=window.setTimeout(()=>this.callGreeting=!1,Bt.greeting.seconds*1e3),this.loadBackgrounds(),this.focusComposer()}}endCall(){$e(),window.clearTimeout(this.greetTimer),this.callGreeting=!1,this.callOpen=!1,this.scenePickerOpen=!1,window.clearInterval(this.callTimer),this.focusComposer()}ring(){var e;if(!(this.callOpen||oe())){this.incomingCall=!0,window.clearTimeout(this.ringTimer),this.ringTimer=window.setTimeout(()=>this.declineCall(!0),qa);try{(e=navigator.vibrate)==null||e.call(navigator,[220,120,220])}catch{}}}stopRinging(){this.incomingCall=!1,window.clearTimeout(this.ringTimer)}acceptCall(){this.stopRinging(),this.startCall()}declineCall(e=!1){var t;this.incomingCall&&(this.stopRinging(),e&&this.say("Missed a call from "+(((t=this.activeCharacter)==null?void 0:t.name)??"her")+"."))}async loadLive2D(){var e;this.live2dAsked=!0;try{const t=await h.libbyLive2D();this.live2d=t.core&&((e=t.model)!=null&&e.enabled)?t.model:null}catch{this.live2d=null}}live2dFor(e){return e.id!=="libby"?null:(this.live2dAsked||this.loadLive2D(),this.live2d)}async loadStickers(){if(!this.stickersLoading){this.stickersLoading=!0;try{const{items:e}=await h.libbyStickers();this.stickers=new Map((e??[]).map(t=>[t.id,t]))}catch{this.stickers=new Map}finally{this.stickersLoading=!1}}}renderSticker(e){if(!e.sticker)return d;if(!this.stickers)return this.loadStickers(),d;const t=this.stickers.get(e.sticker);if(!t)return o`<div class="sticker gone">Reaction removed</div>`;const a=h.libbyStickerURL(t.id);return t.mime.startsWith("video/")?o`<video class="sticker" src=${a} autoplay muted loop playsinline aria-label=${t.label}></video>`:o`<img class="sticker" src=${a} alt=${t.label} title=${t.label} loading="lazy"/>`}async loadBackgrounds(){try{const e=await h.libbyBackgrounds();this.backgrounds=e.backgrounds,this.defaultBackground=e.default??""}catch{this.backgrounds=[]}}setBackground(e){const t=this.activeConversation;t&&(t.background=e,t.updatedAt=Date.now(),this.touchWorkspace(),this.scenePickerOpen=!1)}toggleScenePicker(){this.scenePickerOpen=!this.scenePickerOpen,this.scenePickerOpen&&this.loadBackgrounds()}renderCall(e,t){if(!this.callOpen)return d;const a=this.poseOf(e,t);if(!a)return d;const{emotion:i,typing:s,assets:r,key:n}=a,l=this.backgrounds.find(u=>u.id===(t.background||this.defaultBackground)&&u.hasImage),c=t.messages.filter(u=>!u.thought).slice(-3),m=`${Math.floor(this.callSeconds/60)}:${String(this.callSeconds%60).padStart(2,"0")}`;return o`<div class="call" role="dialog" aria-modal="true" aria-label=${`Video call with ${e.name}`}>
      <div class="call-scene" @click=${()=>{this.scenePickerOpen&&(this.scenePickerOpen=!1)}}>
        <div class="call-bg ${l?"":"plain"}" style=${l?`background-image:url("${h.libbyBackgroundURL(l.id)}")`:""}></div>
        <div class="call-veil"></div>
        <!-- Keyed on the pose: a mood change replaces the element instead of
             mutating src, so the fade-in replays and the fallback chain restarts
             from the top for the new emotion's art. -->
        ${this.live2dFor(e)?o`<span class="call-hold"><oppai-libby-live2d .settings=${this.live2dFor(e)} emotion=${i}></oppai-libby-live2d></span>`:o`<span class="call-hold libby-breathe">${re(n,o`<img
          class="call-sprite" src=${r[0]} data-fallback-index="0"
          alt=${`${e.name} looking ${i}`}
          @error=${u=>we(u.target,r)} />`)}</span>`}
        <div class="call-top">
          <span class="call-who">${this.avatar(e,"avatar")}<span><strong>${e.name}</strong><span><i class="call-live"></i>${s?"typing…":this.busy?"thinking…":m}</span></span></span>
          <span class="call-mood" title=${`Feeling ${i}`}>
            <span class="material-symbols-rounded">mood</span>${i}
            ${t.activity?o`<span class="call-doing" title=${`She is ${t.activity}`}>${ke(t.activity)}</span>`:d}
            ${l?o`<span class="call-place" title="Where she is">${l.name}</span>`:d}
          </span>
        </div>
        ${this.callCaptions?o`<div class="call-captions" aria-live="polite">
          ${c.map((u,v)=>o`<p class="call-caption ${u.role==="user"?"mine":""} ${v<c.length-1?"older":""}">${it(u.content,u.links,f=>Z(this,f))}</p>`)}
          ${s?o`<p class="call-caption typing" aria-label="${e.name} is typing"><span class="dots"><i></i><i></i><i></i></span></p>`:d}
        </div>`:d}
        ${this.scenePickerOpen?this.renderScenePicker(t):d}
      </div>
      <div class="call-bar">
        <input class="call-input" placeholder=${`Say something to ${e.name}…`} aria-label=${`Message ${e.name}`}
          .value=${this.draft} @input=${u=>this.draft=u.target.value}
          @keydown=${u=>{u.key==="Enter"&&(u.preventDefault(),this.send())}} />
        <button class="call-btn send" title="Send" aria-label="Send" ?disabled=${!this.draft.trim()||this.busy} @click=${()=>void this.send()}><span class="material-symbols-rounded">send</span></button>
        <button class="call-btn ${this.scenePickerOpen?"on":""}" title="Change where she is" aria-label="Change the background" @click=${()=>this.toggleScenePicker()}><span class="material-symbols-rounded">wallpaper</span></button>
        <button class="call-btn captions ${this.callCaptions?"on":""}" title=${this.callCaptions?"Hide captions":"Show captions"} aria-pressed=${this.callCaptions?"true":"false"} @click=${()=>this.callCaptions=!this.callCaptions}><span class="material-symbols-rounded">closed_caption</span></button>
        <button class="call-btn" title="Re-respond" aria-label="Ask for a different reply" ?disabled=${this.busy} @click=${()=>void this.regenerate()}><span class="material-symbols-rounded">refresh</span></button>
        <button class="call-btn end" title="End call" aria-label="End call" @click=${()=>this.endCall()}><span class="material-symbols-rounded">call_end</span></button>
      </div>
    </div>`}renderScenePicker(e){const t=this.backgrounds.filter(a=>a.hasImage);return o`<div class="call-tray" @click=${a=>a.stopPropagation()}>
      <h4>Where she is</h4>
      <div class="call-scenes">
        ${this.defaultBackground?d:o`<button class="call-scene-btn ${e.background?"":"on"}" title="No background" @click=${()=>this.setBackground("")}>
          <span class="scene-icon material-symbols-rounded">blur_on</span><span class="scene-name">Plain</span>
        </button>`}
        ${t.map(a=>o`<button class="call-scene-btn ${(e.background||this.defaultBackground)===a.id?"on":""}" title=${a.tags.join(", ")||a.name} @click=${()=>this.setBackground(a.id)}>
          <img src=${h.libbyBackgroundURL(a.id)} alt="" loading="lazy"/><span class="scene-name">${a.name}${a.id===this.defaultBackground?" · default":""}</span>
        </button>`)}
      </div>
      <p>${t.length?"She picks a room herself when the scene moves; this overrides her until she moves again.":"No backgrounds yet — add and tag some in the Sprite studio, and she'll choose between them."}</p>
    </div>`}poseOf(e,t){if(e.id==="libby"&&oe())return null;const a=e.id==="libby",i=a?Q(t.emotion):(t.emotion||"neutral").toLowerCase(),s=Ct(t.intensity),r=this.busy&&this.typingPhase==="typing",{activity:n,key:l}=Lt(this.busy,this.callGreeting?"greeting":t.activity||"",i,s,this.spoken,this.talking),c=a?0:t.messages.filter(u=>u.role==="assistant").length,m=this.spriteFor(e,i,s,n,c);return m.length?{emotion:i,intensity:s,typing:r,activity:n,assets:m,key:l}:null}renderHero(e,t){var m;const a=this.poseOf(e,t);if(!a)return d;const{emotion:i,typing:s,activity:r,assets:n,key:l}=a,c=this.busy?"Typing…":this.autoRunning?"Talking on their own":(m=this.status)!=null&&m.enabled?this.status.model:"Local replies";return o`<div class="hero" role="button" tabindex="0" aria-label=${`${e.name} — open the call`} title="Open the call"
      @click=${()=>this.startCall()} @keydown=${u=>{(u.key==="Enter"||u.key===" ")&&(u.preventDefault(),this.startCall())}}>
      <span class="hero-hold libby-breathe">${re(l,o`<img
        class="hero-sprite ${this.busy?"":"libby-speak"}" src=${n[0]} data-fallback-index="0"
        alt=${r?`${e.name} ${r}, looking ${i}`:`${e.name} looking ${i}`}
        @error=${u=>we(u.target,n)} />`)}</span>
      ${s?o`<div class="hero-bubble" aria-hidden="true"><span class="dots"><i></i><i></i><i></i></span></div>`:d}
      <div class="hero-copy">
        <span class="hero-name">${e.name}</span>
        <span class="hero-status">${c}${e.id==="libby"?` · ${i}`:""}</span>
        ${t.activity?o`<div class="stage-doing" role="status">${ke(t.activity)}</div>`:d}
      </div>
      <span class="hero-open"><span class="material-symbols-rounded">videocam</span>Call</span>
    </div>`}renderStage(e,t){var C,L;const a=this.poseOf(e,t);if(!a)return d;const{emotion:i,intensity:s,typing:r,activity:n,assets:l,key:c}=a,m=this.busy?"Typing…":this.autoRunning?"Talking on their own":(C=this.status)!=null&&C.enabled?this.status.model:"Local replies",u=this.backgrounds.find(w=>w.id===(t.background||this.defaultBackground)&&w.hasImage),v=r?void 0:[...t.messages].reverse().find(w=>w.role==="assistant"&&!w.thought&&w.content.trim()),f=v?pe(Yt(v.content),110):"",x=!!((L=this.status)!=null&&L.enabled),k=this.live2dFor(e);return o`<aside class="stage" aria-label="${e.name} portrait">
      <div class="stage-home">${Ue(this)}</div>
      <div class="stage-grip ${this.stageDragging?"dragging":""}" title="Drag to resize" @pointerdown=${this.stageDragStart}></div>
      <div class="stage-scene" @click=${()=>{this.scenePickerOpen&&(this.scenePickerOpen=!1)}}>
        <div class="stage-bg ${u?"room":"plain"}" style=${u?`background-image:url("${h.libbyBackgroundURL(u.id)}")`:""}></div>
        <div class="stage-veil"></div>
        <div class="stage-floor"></div>
        <div class="stage-ground"></div>
        <div class="stage-art">
          <!-- Keyed on the pose *and* on how many things have been said, so the sprite
               rocks into every new reply rather than only when her mood changes — and
               so a mood change still replaces the element, restarting the artwork
               fallback chain for the new pose. Held still while she is replying: see
               portraitPose. -->
          ${k?o`<oppai-libby-live2d .settings=${k} emotion=${i}></oppai-libby-live2d>`:o`<span class="sprite-hold libby-breathe">${re(c,o`<img
            class="sprite ${this.busy?"":"libby-speak"}" src=${l[0]} data-fallback-index="0"
            alt=${n?`${e.name} ${n}, looking ${i}`:`${e.name} looking ${i}`}
            @error=${w=>we(w.target,l)} />`)}</span>`}
        </div>
        ${r?o`<div class="stage-bubble" aria-hidden="true"><span class="dots"><i></i><i></i><i></i></span></div>`:f?o`<div class="stage-bubble quote" aria-hidden="true">${f}</div>`:d}
        <div class="stage-tools">
          ${e.id==="libby"?o`<button class="icon-btn" title="Video call" aria-label="Start a video call" @click=${()=>this.startCall()}><span class="material-symbols-rounded">videocam</span></button>
          <button class="icon-btn ${this.scenePickerOpen?"on":""}" title="Change where she is" aria-label="Change the background" @click=${w=>{w.stopPropagation(),this.toggleScenePicker()}}><span class="material-symbols-rounded">wallpaper</span></button>`:d}
          <button class="icon-btn ${this.speakOn?"on":""}" title=${this.speakOn?"Stop reading replies aloud":"Read replies aloud"} aria-label="Voice" @click=${()=>this.toggleSpeak()}><span class="material-symbols-rounded">${this.speakOn?"volume_up":"volume_off"}</span></button>
          <button class="icon-btn" title="Hide portrait" aria-label="Hide portrait" @click=${()=>this.stageOpen=!1}><span class="material-symbols-rounded">close</span></button>
        </div>
        ${this.scenePickerOpen&&!this.callOpen?this.renderScenePicker(t):d}
        <div class="stage-glass">
          <div class="stage-who">
            <span class="stage-name">${e.name}</span>
            <span class="stage-status"><span class="status-dot ${x?"online":""}"></span> ${m}</span>
          </div>
          <div class="stage-chips">
            <span class="stage-chip" title="How she feels"><span class="material-symbols-rounded">mood</span>${Be[i]??He(i)}</span>
            ${t.activity?o`<span class="stage-chip doing" role="status" title=${`She is ${t.activity}`}><span class="material-symbols-rounded">directions_walk</span>${ke(t.activity)}</span>`:d}
            ${u?o`<span class="stage-chip" title="Where she is"><span class="material-symbols-rounded">location_on</span>${u.name}</span>`:d}
          </div>
          ${e.id==="libby"?o`<div class="stage-heat h${s}" title=${`Heat ${s} of 5`}>
            <span>Heat</span><span class="segs">${[1,2,3,4,5].map(w=>o`<i class=${w<=s?"on":""}></i>`)}</span>
          </div>`:d}
        </div>
      </div>
    </aside>`}renderAutopilotBar(e){var i,s,r;if(!this.autopilot)return d;const t=this.autoTurns<=0,a=(i=this.status)!=null&&i.enabled?this.autoPaused?"Autopilot paused.":t?`${e.name} is waiting for you to say something.`:`${e.name} keeps the conversation going · ${this.autoTurns} turn${this.autoTurns===1?"":"s"} left`:"Autopilot is waiting for a model.";return o`<div class="autobar ${this.autoPaused||t||!((s=this.status)!=null&&s.enabled)?"idle":""}" role="status">
      <span class="material-symbols-rounded">${this.autoPaused?"pause_circle":"smart_toy"}</span>
      <span class="autobar-copy">${a}</span>
      ${(r=this.status)!=null&&r.enabled?o`<button class="autobar-btn" @click=${()=>t?this.refillAutopilot():this.pauseAutopilot(!this.autoPaused)}>
        ${t?"Continue":this.autoPaused?"Resume":"Pause"}
      </button>`:d}
      <button class="autobar-btn" @click=${()=>this.toggleAutopilot()}>Turn off</button>
    </div>`}renderWho(e){const t=new Map;for(const s of this.workspace.conversations){const r=t.get(s.characterId);(!r||s.updatedAt>r.updatedAt)&&t.set(s.characterId,s)}const a=this.visibleCharacters.filter(s=>s.id!==e.id&&t.has(s.id)).sort((s,r)=>t.get(r.id).updatedAt-t.get(s.id).updatedAt).slice(0,3).map(s=>s.id),i=this.visibleCharacters.filter(s=>s.id===e.id||a.includes(s.id));return o`<nav class="words" aria-label="Characters">${i.map(s=>o`<button
      class="word ${s.id===e.id?"on":""}" aria-current=${s.id===e.id?"page":d}
      @click=${()=>{s.id!==e.id&&this.activateConversation(t.get(s.id).id)}}>${s.name}</button>`)}
      <button class="word add" title="New chat" aria-label="New chat" @click=${()=>{this.pickerOpen=!0,this.mobileNavOpen=!0}}><span class="material-symbols-rounded">add</span></button>
    </nav>`}renderSidebar(){var t;const e=this.workspace.profile.displayName||((t=this.user)==null?void 0:t.username)||"You";return o`<div class="side-scrim" @click=${()=>this.mobileNavOpen=!1}></div>
    <aside class="side" aria-label="Chats" @keydown=${a=>{a.key==="Escape"&&(this.mobileNavOpen=!1)}}>
      <div class="side-head">
        <h1>${this.pickerOpen?"New chat":"Chats"}</h1>
        ${this.pickerOpen?o`<button class="icon-btn" title="Your chats" aria-label="Your chats" @click=${()=>this.pickerOpen=!1}><span class="material-symbols-rounded">forum</span></button>`:o`<button class="icon-btn" title="New chat" aria-label="New chat" @click=${()=>this.pickerOpen=!0}><span class="material-symbols-rounded">edit_square</span></button>
            <button class="me-btn" title="Your profile" aria-label="Your profile" @click=${()=>{this.settingsOpen=!0,this.editorTab="profile",this.mobileNavOpen=!1}}>${this.profileAvatar(e,"me-avatar")}</button>`}
        <button class="icon-btn" title="Close" aria-label="Close the list" @click=${()=>{this.mobileNavOpen=!1,this.pickerOpen=!1}}><span class="material-symbols-rounded">chevron_left</span></button>
      </div>
      ${this.pickerOpen?this.renderFriends():o`
        <label class="search"><span class="material-symbols-rounded" style="font-size:18px">search</span>
          <input type="search" placeholder="Search" aria-label="Search chats" .value=${this.chatSearch} @input=${a=>this.chatSearch=a.target.value} /></label>
        <div class="chats">${this.renderChatRows()}</div>`}
    </aside>`}renderChatRows(){const e=this.chatSearch.trim().toLowerCase(),t=new Map;for(const s of this.workspace.conversations)t.set(s.characterId,(t.get(s.characterId)??0)+1);const a=new Map;for(const s of[...this.workspace.conversations].sort((r,n)=>n.updatedAt-r.updatedAt))a.has(s.characterId)||a.set(s.characterId,s.id);const i=[...this.workspace.conversations].map(s=>({conversation:s,character:this.visibleCharacters.find(r=>r.id===s.characterId)})).filter(s=>!!s.character).filter(({conversation:s})=>e||a.get(s.characterId)===s.id||this.earlierOpen===s.characterId||s.id===this.conversationID).sort((s,r)=>r.conversation.updatedAt-s.conversation.updatedAt).filter(({conversation:s,character:r})=>!e||r.name.toLowerCase().includes(e)||s.title.toLowerCase().includes(e)||Fe(this.lastLine(s)).toLowerCase().includes(e));return i.length?i.map(({conversation:s,character:r})=>{var c;const n=[...s.messages].reverse().find(m=>!m.thought),l=(t.get(r.id)??0)>1;return o`<div class="chat-wrap ${s.id===this.conversationID?"on":""}" data-id=${s.id}>
        <button class="chat-row" @click=${()=>this.activateConversation(s.id)} aria-current=${s.id===this.conversationID?"page":"false"}>
          ${this.avatar(r,"chat-avatar")}
          <span class="chat-name">${s.oneShot?o`<span class="material-symbols-rounded one-shot-mark" title="One-shot — not remembered">theaters</span> `:d}${r.name}${l||s.oneShot?o` <small>· ${s.title}</small>`:d}</span>
          <span class="chat-time">${Qe(s.updatedAt)}</span>
          <span class="chat-preview">${n?o`${n.role==="user"?"You: ":""}${n.imageId&&!n.content.trim()?o`<span class="material-symbols-rounded">photo_camera</span>Photo`:Fe(n.content)}`:o`<em>${(c=r.firstMessage)!=null&&c.trim()?"Say hello":"No messages yet"}</em>`}</span>
        </button>
        <button class="chat-delete" title="Delete chat" aria-label="Delete chat with ${r.name}" @click=${()=>this.deleteConversation(s.id)}><span class="material-symbols-rounded" style="font-size:16px">delete</span></button>
      </div>${l&&!e&&a.get(r.id)===s.id?o`
        <button class="chat-earlier" @click=${()=>this.earlierOpen=this.earlierOpen===r.id?"":r.id}>
          <span class="material-symbols-rounded" style="font-size:16px">${this.earlierOpen===r.id?"expand_less":"expand_more"}</span>
          ${this.earlierOpen===r.id?"Hide":"Show"} ${(t.get(r.id)??1)-1} earlier ${(t.get(r.id)??1)-1===1?"chat":"chats"}
        </button>`:d}`}):o`<div class="chats-empty">${e?"No chats match that.":"No chats yet — start one."}</div>`}lastLine(e){var t;return((t=[...e.messages].reverse().find(a=>!a.thought))==null?void 0:t.content)??""}renderFriends(){const e=this.visibleCharacters;return o`<div class="friends"
      @dragover=${t=>{t.preventDefault(),this.cardDrop=!0}}
      @dragleave=${()=>this.cardDrop=!1}
      @drop=${this.dropCard}>
      <div class="pick-cat">Friends</div>
      ${e.map(t=>{var a;return o`
        <div class="pick-wrap">
          <button class="pick" @click=${()=>this.startChatWith(t.id)}>
            ${this.avatar(t,"pick-avatar")}
            <span class="pick-name">${t.name}</span>
            <span class="pick-sub">${((a=t.description)==null?void 0:a.trim())||(t.id==="libby"?"Your library's companion":"Custom character")}</span>
          </button>
          <div class="pick-acts">
            <button class="pick-act" title="Duplicate ${t.name}" aria-label="Duplicate ${t.name}"
              @click=${()=>this.duplicateCharacter(t.id)}><span class="material-symbols-rounded">content_copy</span></button>
            <button class="pick-act" title="Export ${t.name} as a card" aria-label="Export ${t.name} as a card"
              @click=${()=>this.exportCharacter(t.id)}><span class="material-symbols-rounded">download</span></button>
            ${t.builtIn?d:o`<button class="pick-act danger" title="Remove ${t.name}" aria-label="Remove ${t.name}"
              @click=${()=>this.removeCharacter(t.id)}><span class="material-symbols-rounded">delete</span></button>`}
          </div>
        </div>`})}
      <div class="pick-cat">Play</div>
      <button class="pick add" @click=${()=>void this.newOneShot("libby")}>
        <span class="pick-avatar"><span class="material-symbols-rounded">theaters</span></span>
        <span class="pick-name">A one-shot</span>
        <span class="pick-sub">Libby asks for a scene and plays it — nothing of it is remembered</span>
      </button>
      <div class="pick-cat">Add someone</div>
      <button class="pick add" @click=${()=>{this.pickerOpen=!1,this.addCharacter()}}>
        <span class="pick-avatar"><span class="material-symbols-rounded">person_add</span></span>
        <span class="pick-name">Write a new card</span>
        <span class="pick-sub">Start from a blank character</span>
      </button>
      <button class="pick add" @click=${()=>this.chubOpen=!0}>
        <span class="pick-avatar"><span class="material-symbols-rounded">travel_explore</span></span>
        <span class="pick-name">Find one on chub.ai</span>
        <span class="pick-sub">Search SillyTavern cards, expression packs and all</span>
      </button>
      <label class="dropzone ${this.cardDrop?"over":""}">
        <input type="file" accept=".json,.png,application/json,image/png" multiple @change=${this.importCard} />
        <span class="material-symbols-rounded">upload_file</span>
        <strong>Import a character card</strong>
        <span>Drop a .png or .json here, or click to choose. SillyTavern V1, V2 and V3 cards all work.</span>
      </label>
      ${this.cardNote?o`<div class="card-note ${this.cardNote.bad?"bad":""}">${this.cardNote.text}</div>`:d}
    </div>`}exportConversation(e){const t=e?this.workspace.conversations.find(m=>m.id===e):this.activeConversation;if(!t)return;const a=this.workspace.characters.find(m=>m.id===t.characterId),i=this.turnLog.get(t.id)??[],s={exportedAt:new Date().toISOString(),app:"oppailib",format:1,conversation:{id:t.id,title:t.title,characterId:t.characterId,mode:t.mode,emotion:t.emotion,intensity:t.intensity,activity:t.activity??"",background:t.background??"",wearing:t.wearing??"",options:t.options??{},updatedAt:t.updatedAt,messages:t.messages},character:a??null,images:this.workspace.images.filter(m=>t.messages.some(u=>u.imageId===m.id)),profile:this.workspace.profile,turns:i,capture:i.length?`${i.length} turn(s) captured with full prompts`:"No turns captured — switch on 'Capture turns' in the chat menu and send a message first"},r=new Blob([JSON.stringify(s,null,2)],{type:"application/json"}),n=URL.createObjectURL(r),l=document.createElement("a"),c=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19);l.href=n,l.download=`oppailib-chat-${((a==null?void 0:a.name)??"chat").replace(/[^\w.-]+/g,"-").toLowerCase()}-${c}.json`,l.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3),this.say(i.length?`Exported ${t.messages.length} messages and ${i.length} captured turn(s).`:`Exported ${t.messages.length} messages. Turn capture was off, so no prompts are included.`)}dropCard(e){var a;e.preventDefault(),this.cardDrop=!1;const t=Array.from(((a=e.dataTransfer)==null?void 0:a.files)??[]);t.length&&this.ingestCards(t)}duplicateCharacter(e){const t=this.workspace.characters.find(i=>i.id===e);if(!t)return;if(this.workspace.characters.length>=40){this.say("That's as many friends as a workspace holds.",!0);return}const a={...t,id:O(),name:`${t.name} (copy)`,builtIn:!1};this.workspace.characters.push(a),this.touchWorkspace(),this.say(`${a.name} added.`)}exportCharacter(e){const t=this.workspace.characters.find(n=>n.id===e);if(!t)return;const a=Sa(t),i=new Blob([JSON.stringify(a,null,2)],{type:"application/json"}),s=URL.createObjectURL(i),r=document.createElement("a");r.href=s,r.download=`${t.name.replace(/[^\w.-]+/g,"-").toLowerCase()||"character"}.card.json`,r.click(),setTimeout(()=>URL.revokeObjectURL(s),1e3),this.say(`Exported ${t.name}.`)}removeCharacter(e){var i;const t=this.workspace.characters.find(s=>s.id===e);if(!t||t.builtIn||!confirm(`Remove ${t.name} and every chat with them?`))return;this.workspace.characters=this.workspace.characters.filter(s=>s.id!==e),this.workspace.conversations=this.workspace.conversations.filter(s=>s.characterId!==e),this.characterID===e&&(this.characterID=((i=this.workspace.characters[0])==null?void 0:i.id)??"libby");const a=this.conversationsFor()[0];a?this.conversationID=a.id:this.newConversation(!1),this.touchWorkspace(),this.say(`${t.name} removed.`)}startChatWith(e){this.pickerOpen=!1,this.activateCharacter(e)}async compressConversation(e,t=!1){var r,n;const a=this.liveConversation(e);if(!a||this.compressing.has(e)||!((r=this.status)!=null&&r.enabled)){!t&&!((n=this.status)!=null&&n.enabled)&&this.say("Compressing needs a loaded model.",!0);return}const i=a.messages.slice(0,Math.max(0,a.messages.length-Wa)),s=i.filter(l=>!l.thought);if(s.length<ja){t||this.say("There isn't enough of this conversation to compress yet.");return}this.compressing.add(e),t||this.say("Compressing the older part of this conversation…");try{const{summary:l}=await h.compressChat({characterId:a.characterId,summary:a.summary||void 0,messages:s.map(({role:u,content:v})=>({role:u,content:v}))}),c=this.liveConversation(e);if(!c)return;const m=new Set(i.map(u=>u.id));c.messages=c.messages.filter(u=>!m.has(u.id)),c.summary=l,c.summarizedAt=Date.now(),this.touchWorkspace(),t||this.say(`Compressed ${i.length} older messages into her notes.`)}catch(l){t||this.say(l.message,!0)}finally{this.compressing.delete(e)}}renderSettings(){const e=this.activeCharacter,t=this.activeConversation;if(!e||!t)return d;const a=e.id==="libby"?Ea:Oa,i=a.find(r=>r.id===this.editorTab)??a[0];let s="";return o`<section class="settings">
      <nav class="settings-nav" aria-label="Chat settings">
        ${a.map(r=>{const n=r.group===s?d:o`<div class="nav-cat">${r.group}</div>`;return s=r.group,o`${n}
            <button class="nav-row ${r.id===i.id?"on":""}" aria-current=${r.id===i.id?"page":"false"} @click=${()=>this.editorTab=r.id}>
              <span class="material-symbols-rounded">${r.icon}</span>
              <span>${r.id==="character"?e.name:r.label}</span>
            </button>`})}
        <div class="nav-sep"></div>
        <button class="nav-row close" @click=${()=>this.settingsOpen=!1}>
          <span class="material-symbols-rounded">arrow_back</span><span>Back to chat</span>
        </button>
      </nav>
      <div class="settings-body">
        <div class="settings-head">
          <strong>${i.id==="character"?e.name:i.label}<span>Changes sync between WebUI and Android</span></strong>
          <button class="icon-btn" title="Close settings" aria-label="Close settings" @click=${()=>this.settingsOpen=!1}><span class="material-symbols-rounded">close</span></button>
        </div>
        ${i.id==="character"?this.renderCharacterPanel(e):d}
        ${i.id==="expressions"&&e.id!=="libby"?this.renderExpressionsPanel(e):d}
        ${i.id==="character"&&e.id==="libby"?this.libbySection("libby-general"):d}
        ${i.id==="world"?this.renderWorldPanel():d}
        ${i.id==="world"?this.libbySection("libby-voice"):d}
        ${i.id==="mind"?this.renderMindPanel():d}
        ${i.id==="model"?this.libbySection("libby-model"):d}
        ${i.id==="model"?this.renderModelPanel(t,e):d}
        ${i.id==="images"?this.renderImagesPanel(e):d}
        ${i.id==="images"&&e.id==="libby"?this.libbySection("libby-pictures"):d}
        ${i.id==="reactions"?o`<oppai-libby-stickers embedded @changed=${()=>void this.loadStickers()}></oppai-libby-stickers>`:d}
        ${i.id==="live2d"?o`<oppai-libby-live2d-settings @changed=${()=>void this.loadLive2D()}></oppai-libby-live2d-settings>`:d}
        ${i.id==="profile"?this.renderProfilePanel():d}
      </div>
    </section>`}libbySection(e){return this.user?re(e,o`<div class="panel libby-section"><oppai-settings .user=${this.user} .only=${e}></oppai-settings></div>`):d}keepWearing(e,t=""){if(typeof e.wearing!="string")return;const a=t&&this.liveConversation(t)||this.activeConversation;!a||a.characterId!=="libby"||(a.wearing=e.wearing,a.updatedAt=Date.now(),this.touchWorkspace())}shippedValue(e){var a,i;if(((a=this.activeCharacter)==null?void 0:a.id)!=="libby")return;!this.libbyShipped&&!this.libbyShippedAsked&&(this.libbyShippedAsked=!0,h.libbyDefaultCard().then(s=>this.libbyShipped=s).catch(()=>{this.libbyShippedAsked=!1}));const t=(i=this.libbyShipped)==null?void 0:i[e];return typeof t=="string"?t:void 0}field(e,t,a,i=1){const s=this.shippedValue(t),r=s!==void 0&&s!==a?o`<button type="button" class="field-restore" title="Put back what she shipped with"
          @click=${n=>{n.preventDefault(),confirm("Replace this field with her default?")&&this.updateCharacter(t,s)}}>Restore default</button>`:d;return o`<label>${e}${r}${i>1?o`<textarea class="field" rows=${i} .value=${a} @change=${n=>this.updateCharacter(t,n.target.value)}></textarea>`:o`<input class="field" .value=${a} @change=${n=>this.updateCharacter(t,n.target.value)} />`}</label>`}renderCharacterPanel(e){const t=e.id==="libby"&&!oe();return o`<div class="panel">
      <section class="group">
        <h3>Picture<span>Their face in the chat list, the header, and every message.</span></h3>
        <div class="pfp-row">
          ${this.avatar(e,"pfp")}
          <div class="pfp-actions">
            <strong>${e.name}</strong>
            <span class="empty">${t?"Libby wears her artwork by default. A picture set here replaces it everywhere.":"Kept apart from this character's images — a face is never offered as a photo to send."}</span>
            <div class="panel-actions">
              <span class="file-btn">${e.avatarImageId?"Replace picture":"Upload picture"}<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" @change=${this.uploadCharacterPicture}/></span>
              ${e.avatarImageId?o`<button class="secondary" @click=${()=>void this.removeCharacterPicture()}>Remove</button>`:d}
            </div>
          </div>
        </div>
      </section>
      <div class="grid">${this.field("Name","name",e.name)}${e.id==="libby"?d:o`<label>Default mode<select .value=${e.defaultMode} @change=${a=>this.updateCharacter("defaultMode",a.target.value)}>${Y.map(a=>o`<option value=${a.id}>${a.label}</option>`)}</select></label>`}</div>
      ${this.field("Description","description",e.description??"",2)}
      ${this.field("Appearance — written as picture tags. Also how they recognise a photo of themselves.","appearance",e.appearance??"",2)}
      <div class="grid">${this.field("Personality","personality",e.personality??"",3)}${this.field("Scenario","scenario",e.scenario??"",3)}</div>
      ${this.field("Kinks and turn-ons — colours how they flirt; never recited as a list.","kinks",e.kinks??"",3)}
      ${this.field("First message","firstMessage",e.firstMessage??"",2)}
      ${this.field("System prompt / card instructions","systemPrompt",e.systemPrompt??"",3)}
      ${this.field("Example dialogue","exampleDialogue",e.exampleDialogue??"",3)}
      ${this.field("Creator notes (not sent to model)","creatorNotes",e.creatorNotes??"",2)}
      ${t?o`<section class="group">
        <h3>Her life<span>Beyond the card: what she is usually up to, what she reaches for, what you are to each other, how she writes, and where her own line is. All of it reaches her every turn.</span></h3>
        ${this.field("Around the place — what she is usually doing. Her states (reading, gaming, lounging…) draw on this.","routine",e.routine??"",3)}
        ${this.field("Her taste — what she likes on the shelves. Tips the balance when she picks something for you.","tastes",e.tastes??"",3)}
        ${this.field("What you are to each other — partner, flatmate, someone she is still circling.","relationship",e.relationship??"",3)}
        ${this.field("How she writes — length, case, texting habits.","style",e.style??"",3)}
        ${this.field("Her own limits — what she will not do or be talked into. Yours are under Your profile.","limits",e.limits??"",3)}
      </section>`:d}
      <label>Character-card weight <span class="range"><input type="range" min="0.1" max="2" step="0.05" .value=${String(e.promptWeight||1)} @input=${a=>this.updateCharacter("promptWeight",Number(a.target.value))}/><output>${(e.promptWeight||1).toFixed(2)}</output></span></label>
      <div class="panel-actions"><button class="primary" @click=${()=>void this.saveWorkspace()}>Save card</button><span class="file-btn">Import a card<input type="file" accept=".json,.png,application/json,image/png" multiple @change=${this.importCard}/></span><button @click=${()=>this.exportCharacter(e.id)}>Export card</button>${e.builtIn?o`<span class="empty">Libby's built-in card is editable.</span>`:o`<button class="danger" @click=${this.deleteCharacter}>Remove friend</button>`}</div>
    </div>`}async loadModel(){var a,i;const e=this.modelChoice||((a=this.models)==null?void 0:a.models[0]);if(!e||this.modelBusy)return;let t;try{t=this.composeLoadArgs()}catch{this.say("Extra loader arguments and settings must be valid JSON.",!0);return}this.modelBusy=!0,this.say(`Loading ${e}… this can take a few minutes.`);try{await h.loadChatModel(e,t.args,t.settings,!0),await this.refreshModels(!0),this.say(`Loaded ${((i=this.models)==null?void 0:i.loaded)||e}.`)}catch(s){this.say(s.message,!0)}finally{this.modelBusy=!1}}async unloadModel(){if(!(this.modelBusy||!confirm("Unload the current model? Chat stops working until a model is loaded again."))){this.modelBusy=!0,this.say("Unloading…");try{await h.unloadChatModel(),await this.refreshModels(!0),this.say("Model unloaded.")}catch(e){this.say(e.message,!0)}finally{this.modelBusy=!1}}}renderModelControls(){var a,i,s,r,n;const e=((a=this.models)==null?void 0:a.models)??[],t=((i=this.models)==null?void 0:i.loaded)||((s=this.status)==null?void 0:s.model)||"";return o`<label>Text-generation backend
      <div class="model-row">
        <strong>${t||"No model loaded"}${(r=this.status)!=null&&r.contextLimit?` · ${this.status.contextLimit.toLocaleString()} token context`:""}</strong>
        <button class="secondary" ?disabled=${this.modelBusy} @click=${()=>void this.refreshModels()}>Refresh</button>
      </div>
    </label>
    ${((n=this.models)==null?void 0:n.supported)===!1?o`<div class="empty">This backend serves an OpenAI-compatible API but does not expose model load/unload. Manage the model where it runs.</div>`:o`
        <label>Model
          <select class="field" ?disabled=${this.modelBusy||!e.length}
            .value=${this.modelChoice||t}
            @change=${l=>{this.modelChoice=l.target.value,this.seedLoadArgs(this.modelChoice)}}>
            ${e.length?d:o`<option value="">No models found</option>`}
            ${e.map(l=>o`<option value=${l} ?selected=${l===(this.modelChoice||t)}>${l}</option>`)}
          </select>
        </label>
        ${this.renderLoaderForm()}
        <div class="panel-actions">
          <button class="primary" ?disabled=${this.modelBusy||!e.length} @click=${()=>void this.loadModel()}>
            ${this.modelBusy?"Working…":"Load model"}
          </button>
          <button class="danger" ?disabled=${this.modelBusy||!t} @click=${()=>void this.unloadModel()}>Unload</button>
          ${this.canManageModels?o`<button class="secondary" ?disabled=${this.modelBusy||!e.length}
                title="See what deleting the selected model would remove"
                @click=${()=>void this.inspectModel()}>Delete…</button>`:d}
        </div>
        ${this.modelBusy?o`<div class="empty">Loading a large model can take several minutes. Leaving this page will not cancel it.</div>`:d}
        ${this.deleteTarget?this.renderDeleteModel(this.deleteTarget):d}
        ${this.deleteError?o`<div class="empty error">${this.deleteError}</div>`:d}
        ${this.renderLoras()}`}`}renderLoaderForm(){var a;if(!((a=this.backend)!=null&&a.supported))return d;const e=String(this.loadArgs.loader??""),t=ze.filter(i=>!i.loaders||!e||i.loaders.includes(e));return o`<details class="loader" open>
      <summary>Loader settings<span class="hint">${Object.keys(this.loadArgs).length||this.loadExtra.trim()?"set":"backend defaults"}</span></summary>
      <div class="grid loader-grid">
        <label>Loader<select class="field" .value=${e} ?disabled=${this.modelBusy}
          @change=${i=>this.setLoadArg(Ya,i.target.value)}>
          <option value="">Backend decides</option>
          ${(this.backend.loaders??[]).map(i=>o`<option value=${i} ?selected=${i===e}>${i}</option>`)}
        </select></label>
        ${t.map(i=>i.kind==="check"?o`<label class="inline-check loader-check"><input type="checkbox" .checked=${!!this.loadArgs[i.keys[0]]} ?disabled=${this.modelBusy}
              @change=${s=>this.setLoadArg(i,s.target.checked)}/>${i.label}${i.hint?o`<span class="hint">${i.hint}</span>`:d}</label>`:i.kind==="select"?o`<label>${i.label}<select class="field" .value=${String(this.loadArgs[i.keys[0]]??"")} ?disabled=${this.modelBusy}
              @change=${s=>this.setLoadArg(i,s.target.value)}>
              <option value="">Default</option>${(i.options??[]).map(s=>o`<option value=${s} ?selected=${s===String(this.loadArgs[i.keys[0]]??"")}>${s}</option>`)}
            </select></label>`:o`<label>${i.label}${i.hint?o`<span class="hint">${i.hint}</span>`:d}<input class="field" type=${i.kind==="number"?"number":"text"} placeholder=${i.placeholder??"default"}
              .value=${String(this.loadArgs[i.keys[0]]??"")} ?disabled=${this.modelBusy}
              @change=${s=>this.setLoadArg(i,s.target.value)}/></label>`)}
      </div>
      <details>
        <summary>More arguments and generation defaults</summary>
        <label>Extra loader arguments (JSON) — anything text-generation-webui's <code>--help</code> lists, by its argument name
          <textarea class="field" rows="3" placeholder='{"rope_freq_base": 1000000, "numa": true}' .value=${this.loadExtra} ?disabled=${this.modelBusy}
            @change=${i=>this.loadExtra=i.target.value}></textarea></label>
        <label>Generation defaults applied at load (JSON) — <code>truncation_length</code>, <code>instruction_template</code>, <code>custom_stopping_strings</code>…
          <textarea class="field" rows="3" placeholder='{"instruction_template": "ChatML"}' .value=${this.loadSettings} ?disabled=${this.modelBusy}
            @change=${i=>this.loadSettings=i.target.value}></textarea></label>
      </details>
      <div class="empty">Names that moved between releases (<code>n_ctx</code>/<code>ctx_size</code>, <code>n_gpu_layers</code>/<code>gpu_layers</code>) are sent both ways; the backend keeps the one it knows. Settings are remembered per model once a load succeeds.</div>
    </details>`}renderLoras(){var s;if(!((s=this.backend)!=null&&s.supported))return d;if(this.backend.lorasError)return o`<div class="empty">LoRAs: ${this.backend.lorasError}</div>`;const e=this.backend.loras;if(!e||!e.available.length)return d;const t=new Set(e.loaded),a=new Set(this.loraPicks),i=e.available.some(r=>t.has(r)!==a.has(r));return o`<label>LoRAs<span class="hint">${e.loaded.length?`${e.loaded.length} applied`:"none applied"}</span>
      <div class="lora-list">${e.available.map(r=>o`<label class="inline-check"><input type="checkbox" .checked=${a.has(r)} ?disabled=${this.modelBusy}
        @change=${n=>{const l=n.target.checked;this.loraPicks=l?[...new Set([...this.loraPicks,r])]:this.loraPicks.filter(c=>c!==r)}}/>${r}${t.has(r)?o`<span class="hint">applied</span>`:d}</label>`)}</div>
    </label>
    <div class="panel-actions">
      <button class="secondary" ?disabled=${this.modelBusy||!i} @click=${()=>void this.applyLoras()}>${this.loraPicks.length?"Apply LoRAs":"Clear LoRAs"}</button>
    </div>`}renderDeleteModel(e){const t=this.deleteConfirm.trim()===e.name;return o`
      <div class="model-delete">
        <strong>Delete ${e.name}?</strong>
        ${e.loaded?o`<div class="empty error">
              This model is loaded right now. Unload it first — deleting the weights under
              a running model leaves the backend serving something whose files are gone.
            </div>`:d}
        <div class="model-delete-facts">
          <div><span>Path</span><code>${e.path}</code></div>
          <div><span>Frees</span>${ne(e.bytes)}${e.freeBytes?` · ${ne(e.freeBytes)} free now`:""}</div>
          <div><span>Files</span>${e.files.length}${e.split?" · a split model, every shard goes together":""}</div>
        </div>
        <details>
          <summary>Show the ${e.files.length} file${e.files.length===1?"":"s"}</summary>
          <ul class="model-delete-files">${e.files.map(a=>o`<li>${a}</li>`)}</ul>
        </details>
        <label>Type <code>${e.name}</code> to confirm
          <input class="field" .value=${this.deleteConfirm} ?disabled=${this.modelBusy}
            @input=${a=>this.deleteConfirm=a.target.value} />
        </label>
        <label class="inline-check">
          <input type="checkbox" .checked=${this.deletePermanent}
            @change=${a=>this.deletePermanent=a.target.checked} />
          Delete permanently instead of moving it to
          <code>${e.trashPath}</code>
        </label>
        <div class="panel-actions">
          <button class="secondary" @click=${this.cancelDeleteModel}>Cancel</button>
          <button class="danger" ?disabled=${!t||e.loaded||this.modelBusy}
            @click=${()=>void this.confirmDeleteModel()}>
            ${this.modelBusy?"Deleting…":this.deletePermanent?"Delete permanently":"Move to trash"}
          </button>
        </div>
      </div>
    `}async inspectModel(){var t;const e=this.modelChoice||((t=this.models)==null?void 0:t.models[0]);if(e){this.deleteError="",this.deleteConfirm="",this.deletePermanent=!1;try{this.deleteTarget=await h.inspectChatModel(e)}catch(a){this.deleteError=a.message}}}async confirmDeleteModel(){const e=this.deleteTarget;if(!(!e||this.modelBusy)){this.modelBusy=!0,this.deleteError="";try{const t=await h.deleteChatModel(e.name,this.deleteConfirm.trim(),this.deletePermanent);this.models&&(this.models={...this.models,models:t.models}),this.modelChoice="",this.deleteTarget=null,this.deleteConfirm="",this.say(t.movedTo?`${t.name} moved to the trash — ${ne(t.bytes)} recoverable at ${t.movedTo}.`:`${t.name} deleted permanently — ${ne(t.bytes)} freed.`)}catch(t){this.deleteError=t.message}finally{this.modelBusy=!1}}}async copySampling(){var t;const e=(t=this.lastSampling)==null?void 0:t.summary;if(e)try{await navigator.clipboard.writeText(e),this.say("Generation settings copied.")}catch{this.say(e,!0)}}saveOptionsGlobally(e){this.workspace.defaults={...e.options??he()},this.touchWorkspace(),this.saveWorkspace(),this.say("Saved as the default for new conversations.")}renderModelPanel(e,t){var r,n,l,c,m,u,v;const a=(f,x)=>{var k;return at((k=this.lastSampling)==null?void 0:k.values,f,x)},i=(f,x,k,C,L,w)=>{var z;const T=at(e.options,x,a(x,w)),y=((z=e.options)==null?void 0:z[x])!=null;return o`<label>${f}${y?d:o`<span class="hint">auto</span>`}<span class="range"><input type="range" min=${k} max=${C} step=${L} .value=${String(T)} @input=${M=>this.updateOption(x,Number(M.target.value))}/><output>${T}</output></span></label>`},s=!!this.workspace.defaults;return o`<div class="panel">
      <section class="group">
        <h3>Backend</h3>
        ${this.renderModelControls()}
      </section>

      <section class="group">
        <h3>Generation<span>Tuned automatically for each kind of turn. Anything you set here overrides that for this conversation.</span></h3>
        <div class="grid">
          ${i("Temperature","temperature",0,2,.05,.85)}${i("Top P","top_p",.05,1,.05,.92)}
          ${i("Repetition penalty","repetition_penalty",1,2,.05,1.1)}${i("Max reply tokens","max_tokens",64,1536,32,512)}
          ${i("Min P","min_p",0,.5,.01,.05)}${i("Top K","top_k",0,200,1,40)}
        </div>
        ${(r=this.status)!=null&&r.modelManagement?o`<details class="samplers">
          <summary>All text-generation-webui samplers<span class="hint">${Object.keys(e.options??{}).length?`${Object.keys(e.options??{}).length} set`:"auto"}</span></summary>
          <div class="grid">
            ${i("Typical P","typical_p",0,1,.05,1)}${i("Repetition range","repetition_penalty_range",0,4096,128,1024)}
            ${i("Presence penalty","presence_penalty",-2,2,.05,0)}${i("Frequency penalty","frequency_penalty",-2,2,.05,0)}
            ${i("Smoothing factor","smoothing_factor",0,5,.05,0)}${i("No-repeat n-gram","no_repeat_ngram_size",0,20,1,0)}
            ${i("DRY multiplier","dry_multiplier",0,5,.05,0)}${i("DRY base","dry_base",1,4,.05,1.75)}${i("DRY allowed length","dry_allowed_length",1,20,1,2)}
            ${i("XTC threshold","xtc_threshold",0,.5,.01,.1)}${i("XTC probability","xtc_probability",0,1,.05,0)}
            ${i("Mirostat mode","mirostat_mode",0,2,1,0)}${i("Mirostat tau","mirostat_tau",0,10,.1,5)}${i("Mirostat eta","mirostat_eta",0,1,.01,.1)}
            ${i("Dynatemp low","dynatemp_low",0,2,.05,1)}${i("Dynatemp high","dynatemp_high",0,2,.05,1)}${i("Dynatemp exponent","dynatemp_exponent",0,5,.05,1)}
            ${i("Seed (-1 random)","seed",-1,99999,1,-1)}
          </div>
          <div class="grid">
            ${["dynamic_temperature","temperature_last","do_sample","ban_eos_token","add_bos_token","skip_special_tokens","auto_max_new_tokens"].map(f=>{var x,k,C;return o`<label class="inline-check">
              <input type="checkbox" .checked=${((x=e.options)==null?void 0:x[f])===!0} .indeterminate=${((k=e.options)==null?void 0:k[f])==null}
                @change=${L=>this.updateOptionValue(f,L.target.checked)}/>${f.replace(/_/g," ")}${((C=e.options)==null?void 0:C[f])==null?o`<span class="hint">auto</span>`:d}</label>`})}
          </div>
          <label>Grammar (GBNF)<textarea class="field" rows="2" .value=${String(((n=e.options)==null?void 0:n.grammar_string)??"")} @change=${f=>this.updateOptionValue("grammar_string",f.target.value||void 0)}></textarea></label>
          <label>Custom stop strings (one per line)<textarea class="field" rows="2" .value=${Array.isArray((l=e.options)==null?void 0:l.stop)?e.options.stop.join(`
`):""} @change=${f=>{const x=f.target.value.split(`
`).map(k=>k.trim()).filter(Boolean);this.updateOptionValue("stop",x.length?x:void 0)}}></textarea></label>
          <div class="panel-actions">
            <button class="secondary" ?disabled=${!((c=this.status)!=null&&c.enabled)} @click=${()=>void this.stopGeneration()}>Stop generating now</button>
            <button class="secondary" @click=${()=>void this.measureCard(t)}>Measure the card</button>
            ${this.cardTokens?o`<span class="empty">Card: ${this.cardTokens.tokens.toLocaleString()} tokens${this.cardTokens.exact?"":" (estimated)"}${(m=this.status)!=null&&m.contextLimit?` of ${this.status.contextLimit.toLocaleString()}`:""}</span>`:d}
          </div>
        </details>`:d}
        ${this.lastSampling?o`<div class="sampling">
          <span>Last reply sampled as <strong>${this.lastSampling.task}</strong>${(u=this.lastSampling.overridden)!=null&&u.length?o` — you overrode ${this.lastSampling.overridden.join(", ")}`:d}</span>
          <button class="secondary" @click=${()=>void this.copySampling()}>Copy settings</button>
        </div>`:d}
        ${(v=this.lastSampling)!=null&&v.toolMode?o`<div class="sampling">
          <span>Her actions went out as <strong>${this.lastSampling.toolMode==="json"?"JSON answers":"native tool calls"}</strong>${this.lastSampling.toolMode==="json"?" — tools don't reach this model":""}</span>
        </div>`:d}
        <details>
          <summary>Advanced API options</summary>
          <textarea class="field" rows="5" .value=${JSON.stringify(e.options??{},null,2)} @change=${f=>{try{const x=JSON.parse(f.target.value);this.updateConversation({options:x})}catch{this.say("Advanced options must be valid JSON.",!0)}}}></textarea>
        </details>
        <div class="panel-actions">
          <button class="primary" @click=${()=>void this.saveWorkspace()}>Save for this chat</button>
          <button class="secondary" @click=${()=>this.saveOptionsGlobally(e)}>Save as global default</button>
          <button class="secondary" @click=${()=>{e.options={...this.workspace.defaults??he()},this.touchWorkspace()}}>Reset${s?" to global":""}</button>
        </div>
      </section>

      ${t.id==="libby"?o`<section class="group">
        <h3>Her mood<span>Libby chooses her own tone, emotion, and intensity from the conversation. There is no user preset.</span></h3>
      </section>`:o`<section class="group">
        <h3>This conversation<span>Mood and pacing for the current chat only.</span></h3>
        <div class="grid">
          <label>Conversation mode<select .value=${e.mode} @change=${f=>this.updateConversation({mode:f.target.value})}>${Y.map(f=>o`<option value=${f.id}>${f.label}</option>`)}</select></label>
          <label>Displayed emotion<select .value=${e.emotion} @change=${f=>this.updateConversation({emotion:f.target.value})}>${Ie.map(f=>o`<option value=${f}>${Be[f]}</option>`)}</select></label>
        </div>
        <label>Intensity <span class="range"><input type="range" min="1" max="5" step="1" .value=${String(e.intensity)} @input=${f=>this.updateConversation({intensity:Number(f.target.value)})}/><output>${e.intensity}/5</output></span></label>
      </section>`}
    </div>`}renderExpressionsPanel(e){var l;const t=this.expressionPacks[e.id],a=this.expressionDefaults,{files:i,covered:s}=Jt(a,t),r=c=>{const m=c.target,u=[...m.files??[]];m.value="",u.length&&this.uploadExpressions(e,u)},n=Xt(a,t).filter(c=>{var m;return(m=t==null?void 0:t[c])==null?void 0:m.length});return o`<div class="panel">
      <p class="empty">Expression sprites, as SillyTavern has them: one picture per expression, named after it — <code>joy.png</code>, <code>anger.png</code>, and <code>joy-1.png</code> for a second joy. Upload a sprite pack's zip or the pictures themselves. After each reply, ${e.name}'s expression is read from what they wrote, picked from the ones there is a picture for, and shown beside the chat. Neutral is shown for an expression without a picture.</p>
      <div class="upload-row">
        <span class="file-btn">${this.expressionsBusy?"Uploading…":"Upload sprites or a zip"}<input type="file" multiple accept=".zip,application/zip,image/png,image/jpeg,image/webp,image/gif" ?disabled=${this.expressionsBusy} @change=${r}/></span>
        ${i?o`<button class="secondary" ?disabled=${this.expressionsBusy} @click=${()=>void this.deleteExpressions(e)}>Remove all</button>`:d}
      </div>
      <h3 class="shelf">${i?`${i} ${i===1?"picture":"pictures"}, ${s} of ${a.length} expressions`:"No sprites yet"}<span>${(l=t==null?void 0:t.neutral)!=null&&l.length?"":"Add a neutral one: it is shown for every expression without a picture of its own."}</span></h3>
      <div class="image-grid">${n.flatMap(c=>((t==null?void 0:t[c])??[]).map(m=>o`<article class="image-card">
        <img src=${h.expressionURL(e.id,m)} alt=${`${e.name}, ${c}`} loading="lazy"/>
        <button class="remove" title="Delete ${m}" aria-label="Delete ${m}" @click=${()=>void this.deleteExpressions(e,m)}>×</button>
        <div class="card-body"><span class="card-name">${He(c)}</span><span class="card-tags">${m}</span></div>
      </article>`))}</div>
      ${a.length?o`<p class="empty">SillyTavern's expressions: ${a.map(c=>{var m;return(m=t==null?void 0:t[c])!=null&&m.length?o`<strong>${c}</strong> `:o`${c} `})}— the bold ones have a picture. A pack's own expressions, named any other word, count as well.</p>`:d}
    </div>`}async uploadExpressions(e,t){this.expressionsBusy=!0;try{const a=await h.uploadExpressions(e.id,t);this.expressionPacks={...this.expressionPacks,[e.id]:a.expressions??{}};const i=a.skipped??[],s=i.length>4?` and ${i.length-4} more`:"";this.say(`Added ${a.saved.length} ${a.saved.length===1?"sprite":"sprites"}${i.length?`; skipped ${i.slice(0,4).join(", ")}${s}`:""}.`,!a.saved.length)}catch(a){this.say(a.message,!0)}finally{this.expressionsBusy=!1}}async deleteExpressions(e,t){if(!(!t&&!window.confirm(`Remove all of ${e.name}'s expression sprites?`)))try{const a=await h.deleteExpression(e.id,t);this.expressionPacks={...this.expressionPacks,[e.id]:a.expressions??{}}}catch(a){this.say(a.message,!0)}}renderImagesPanel(e){const t=this.workspace.images.filter(s=>s.characterId===e.id),a=t.filter(s=>s.subject!=="other"),i=t.filter(s=>s.subject==="other");return o`<div class="panel">
      <p class="empty">Images are scanned locally. ${e.name} may attach one when its tags match the current exchange. Your own profile picture is set under Profile and is kept separate from these.</p>
      <div class="upload-row">
        <label>Extra matching tags<input class="field" placeholder="beach, happy, bedroom" .value=${this.imageTags} @input=${s=>this.imageTags=s.target.value}/></label>
        <label>Who it shows<select class="field" aria-label="Who the uploaded picture shows" .value=${this.imageSubject} @change=${s=>this.imageSubject=s.target.value}>
          <option value="self" ?selected=${this.imageSubject==="self"}>${e.name}</option>
          <option value="other" ?selected=${this.imageSubject==="other"}>Someone or something else</option>
          <option value="" ?selected=${this.imageSubject===""}>Let the scanner decide</option>
        </select></label>
        <span class="file-btn">Upload and scan<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" @change=${this.uploadImage}/></span>
      </div>
      <h3 class="shelf">Pictures of ${e.name}<span>What she can send as a selfie.</span>
        ${a.length?o`<button class="secondary shelf-export" title=${`Download all ${a.length} pictures of ${e.name} as a zip`}
          @click=${()=>this.exportImages(e,"hers",a.length)}><span class="material-symbols-rounded" aria-hidden="true">download</span>Export ${a.length}</button>`:d}</h3>
      <div class="image-grid">${a.map(s=>this.renderImageCard(e,s))}</div>
      ${a.length?d:o`<div class="empty">No pictures of ${e.name} yet.</div>`}
      ${i.length?o`
        <h3 class="shelf">Someone or something else<span>Photos shared with her. She remembers these but never sends them as herself. Wrong shelf? Tap “That's her”.</span>
          <button class="secondary shelf-export" title="Download these ${i.length} as a zip" @click=${()=>this.exportImages(e,"others",i.length)}><span class="material-symbols-rounded" aria-hidden="true">download</span>Export ${i.length}</button></h3>
        <div class="image-grid">${i.map(s=>this.renderImageCard(e,s))}</div>`:d}
      ${e.id==="libby"?this.renderWeightsPanel(a):d}
    </div>`}exportImages(e,t,a){const i=document.createElement("a");i.href=h.chatImagesExportURL(e.id,t),i.download="",i.click(),this.say(`Exporting ${a} ${a===1?"picture":"pictures"} — the zip downloads as it's written, with their tags in manifest.json.`)}renderImageCard(e,t){const a=t.subject!=="other";return o`<article class="image-card">
      <img src=${h.chatImageURL(t.id)} alt=${t.name}/>
      <button class="remove" title="Delete ${t.name}" aria-label="Delete ${t.name}" @click=${()=>void this.deleteImage(t)}>×</button>
      <div class="card-body">
        <span class="card-name">${t.name}</span>
        <span class="card-tags">${t.tags.join(", ")||"No tags"}</span>
        ${a?o`<label class="weight">Sends<select aria-label=${`How often to send ${t.name}`} .value=${String(t.weight||1)} @change=${i=>this.setImageWeight(t,Number(i.target.value))}>
          ${De.map(i=>o`<option value=${String(i.value)} ?selected=${(t.weight||1)===i.value}>${i.label}</option>`)}
        </select></label>`:d}
        <button title=${a?`Move ${t.name} to the other shelf: not a picture of ${e.name}`:`Move ${t.name} to her shelf: this is ${e.name}`}
          @click=${()=>this.setImageSubject(t,a?"other":"self")}>${a?"Not her":"That's her"}</button>
        ${a?e.avatarImageId===t.id?o`<span class="badge">Avatar</span>`:o`<button @click=${()=>this.updateCharacter("avatarImageId",t.id)}>Use as avatar</button>`:d}
      </div>
    </article>`}setImageSubject(e,t){const a=this.workspace.images.find(i=>i.id===e.id);a&&(a.subject=t,this.touchWorkspace())}setImageWeight(e,t){const a=this.workspace.images.find(i=>i.id===e.id);a&&(t===1?delete a.weight:a.weight=t,this.touchWorkspace())}renderWeightsPanel(e){const t=this.workspace.sendWeights??{},a=Object.keys(t).sort(),i=new Map;for(const r of e)for(const n of r.tags)i.set(n.toLowerCase(),(i.get(n.toLowerCase())??0)+1);const s=[...i.entries()].filter(([r])=>!(r in t)).sort((r,n)=>n[1]-r[1]).slice(0,14).map(([r])=>r);return o`<section class="group weights">
      <h3>What she reaches for<span>Weight a tag and it applies to every picture and library item carrying it — more of this, less of that, none of the other. It steers her choice; it never overrides what you actually asked for.</span></h3>
      ${a.length?o`<div class="weight-rows">${a.map(r=>o`<div class="weight-row">
        <span class="weight-tag">${r}</span>
        <select aria-label=${`Weight for ${r}`} @change=${n=>this.setTagWeight(r,Number(n.target.value))}>
          ${De.map(n=>o`<option value=${String(n.value)} ?selected=${Ga(t[r])===n.value}>${n.label}</option>`)}
        </select>
        <button type="button" class="icon-btn" title=${`Forget the weight for ${r}`} aria-label=${`Forget the weight for ${r}`} @click=${()=>this.setTagWeight(r,1)}><span class="material-symbols-rounded" style="font-size:18px">close</span></button>
      </div>`)}</div>`:o`<div class="empty">No tag weights yet. Everything is at normal odds.</div>`}
      <form class="weight-add" @submit=${r=>{r.preventDefault(),this.addTagWeight(this.weightTagDraft,2.5)}}>
        <input class="field" placeholder="tag, e.g. lingerie" .value=${this.weightTagDraft} @input=${r=>this.weightTagDraft=r.target.value}/>
        <button type="button" class="secondary" ?disabled=${!this.weightTagDraft.trim()} @click=${()=>this.addTagWeight(this.weightTagDraft,2.5)}>More</button>
        <button type="button" class="secondary" ?disabled=${!this.weightTagDraft.trim()} @click=${()=>this.addTagWeight(this.weightTagDraft,.35)}>Less</button>
        <button type="button" class="secondary" ?disabled=${!this.weightTagDraft.trim()} @click=${()=>this.addTagWeight(this.weightTagDraft,-1)}>Never</button>
      </form>
      ${s.length?o`<div class="weight-suggest">${s.map(r=>o`<button type="button" class="chip" title=${`Weight ${r}`} @click=${()=>{this.weightTagDraft=r}}>${r}</button>`)}</div>`:d}
    </section>`}addTagWeight(e,t){const a=e.trim().toLowerCase().replace(/\s+/g," ");a&&(this.setTagWeight(a,t),this.weightTagDraft="")}setTagWeight(e,t){const a={...this.workspace.sendWeights??{}};t===1?delete a[e]:a[e]=t,this.workspace.sendWeights=Object.keys(a).length?a:void 0,this.touchWorkspace()}renderProfilePanel(){var a;const e=this.workspace.profile,t=e.displayName||((a=this.user)==null?void 0:a.username)||"You";return o`<div class="panel"><p class="empty">This profile is shared by WebUI and APK and is included in character context.</p>
      <div class="pfp-row">
        <span class="pfp">${e.avatarImageId?o`<img src=${h.chatImageURL(e.avatarImageId)} alt="Your profile picture"/>`:o`<span class="pfp-initial">${t.slice(0,2).toUpperCase()}</span>`}</span>
        <div class="pfp-actions">
          <strong>Profile picture</strong>
          <span class="empty">Yours alone — it is never offered as a character image or attached to a reply.</span>
          <div class="panel-actions">
            <span class="file-btn">${e.avatarImageId?"Replace picture":"Upload picture"}<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" @change=${this.uploadProfilePicture}/></span>
            ${e.avatarImageId?o`<button class="danger" @click=${()=>void this.removeProfilePicture()}>Remove</button>`:d}
          </div>
        </div>
      </div>
      <label>Display name<input class="field" .value=${e.displayName}
        @change=${i=>this.editProfile({displayName:i.target.value})}/></label>
      <label>Pronouns or how to address you <span class="empty">— optional; left blank, nothing is assumed</span>
        <input class="field" placeholder="she/her · “sir” · just my name" .value=${e.address??""}
          @change=${i=>this.editProfile({address:i.target.value})}/></label>
      <label>Your persona<textarea class="field" rows="4" placeholder="How friends should know and address you…" .value=${e.persona}
        @change=${i=>this.editProfile({persona:i.target.value})}></textarea></label>

      <label>Content boundaries <span class="empty">— treated as hard rules, above any character card</span>
        <textarea class="field" rows="3" placeholder="Nothing involving… · don't bring up…" .value=${e.boundaries??""}
          @change=${i=>this.editProfile({boundaries:i.target.value})}></textarea></label>
      <label>How you like to be talked to
        <textarea class="field" rows="2" placeholder="Short replies · don't ask lots of questions · take the lead" .value=${e.communication??""}
          @change=${i=>this.editProfile({communication:i.target.value})}></textarea></label>
      <div class="grid">
        <label>Interests
          <textarea class="field" rows="3" placeholder="Horror films, mechanical keyboards, cooking…" .value=${e.interests??""}
            @change=${i=>this.editProfile({interests:i.target.value})}></textarea></label>
        <label>Preferences
          <textarea class="field" rows="3" placeholder="Subs over dubs, physical media, no spoilers…" .value=${e.preferences??""}
            @change=${i=>this.editProfile({preferences:i.target.value})}></textarea></label>
      </div>

      <label class="inline-check">
        <input type="checkbox" .checked=${e.memoryConsent!==!1}
          @change=${i=>this.editProfile({memoryConsent:i.target.checked})}/>
        <span>
          Libby may remember things about me
          <span class="empty">
            — off, she stops keeping notes entirely and isn't asked to. What she already
            remembers stays until you clear it below.
          </span>
        </span>
      </label>

      <div class="panel-actions"><button class="primary" @click=${()=>void this.saveWorkspace()}>Save profile</button></div>
      <p class="empty">
        Everything above is what <strong>you</strong> said. What Libby worked out on her
        own — what she remembers and wants, where you stand — is kept separately under
        <button class="link-btn" @click=${()=>{this.editorTab="mind",this.characterID!=="libby"&&this.activateCharacter("libby")}}>Her mind</button>,
        labelled as hers. You can correct or delete any of it, and nothing there ever changes this.
      </p></div>`}renderMindPanel(){return o`<div class="panel">
      <p class="empty">What Libby has worked out for herself, across every conversation. All of it is hers — you can correct or delete any of it, and none of it changes what you wrote under Your profile.</p>
      ${this.renderBondPanel()}
      ${this.renderMemoryPanel()}
      ${this.renderWantsPanel()}
      ${this.renderJournalPanel()}
      ${this.renderIdentityPanel()}
      ${this.renderAutoPanel()}
      ${this.renderDiscordPanel()}</div>`}async loadOutfits(){if(!this.outfitsLoading){this.outfitsLoading=!0;try{const e=await h.libbyOutfits();this.outfits=e.outfits??[],this.activities=e.activities??[]}catch{this.outfits=[]}finally{this.outfitsLoading=!1}}}wearOutfit(e){Tt(e),this.requestUpdate()}openSection(e){this.dispatchEvent(new CustomEvent("open-section",{detail:{section:e},bubbles:!0,composed:!0}))}renderWorldPanel(){var n;this.outfits===null&&!this.outfitsLoading&&this.loadOutfits();const e=se(),t=(n=this.outfits)==null?void 0:n.find(l=>l.id===e),a=this.activities.filter(l=>l.group==="idle"),i=this.activities.filter(l=>l.group!=="idle"),s=l=>{var c,m;return!t||!!((m=(c=t.activityLevels)==null?void 0:c[l.id])!=null&&m.length)},r=l=>o`<span class="state-chip ${s(l)?"":"default-art"}" title=${`${l.says}${l.minIntensity>1?` — from heat ${l.minIntensity}`:""}${s(l)?"":" · default art in this outfit"}`}>
      ${l.label}${l.minIntensity>1?o`<i>${l.minIntensity}</i>`:d}</span>`;return o`<div class="panel">
      <section class="group">
        <h3>What she wears<span>The outfit she is drawn in on this device — the stage, the banner and the call. Draw new ones in the studio; the default wardrobe covers every mood and state.</span></h3>
        <div class="grid">
          <label>Outfit
            <select .value=${e} @change=${l=>this.wearOutfit(l.target.value)}>
              <option value="" ?selected=${!e}>Default wardrobe</option>
              ${(this.outfits??[]).map(l=>o`<option value=${l.id} ?selected=${l.id===e}>${l.name}${l.slots?` · ${l.slots} squares`:""}</option>`)}
            </select></label>
          <div class="panel-actions" style="align-self:end">
            <button class="secondary" @click=${()=>this.openSection("studio")}><span class="material-symbols-rounded" style="font-size:16px;vertical-align:-3px">face_retouching_natural</span> Open the Sprite studio</button>
          </div>
        </div>
        ${this.outfits===null?o`<p class="empty">Loading her wardrobes…</p>`:d}
      </section>
      <section class="group">
        <h3>Where she is<span>The rooms behind her. She moves between them herself as the conversation goes; the one marked default is where a conversation starts.</span></h3>
        <oppai-libby-backgrounds embedded @changed=${()=>void this.loadBackgrounds()}></oppai-libby-backgrounds>
      </section>
      <section class="group">
        <h3>What she can be doing<span>Her states — what she is doing, as opposed to what she is feeling. She chooses them herself and stays in one until she changes it; a number is the heat she needs before she will. Typing is shown by the app while a reply is on its way.</span></h3>
        ${this.activities.length?o`
          <div class="state-row">${a.filter(l=>!l.auto).map(r)}</div>
          <div class="state-row intimate">${i.map(r)}</div>
          ${t&&i.concat(a).some(l=>!s(l))?o`<p class="empty">Greyed states have no picture in ${t.name} yet, so she wears the default art for them. Draw them in the studio.</p>`:d}`:o`<p class="empty">${this.outfits===null?"Loading…":"This server has no state vocabulary yet."}</p>`}
      </section>
      <section class="group">
        <h3>How she sounds<span>Her voice — which engine reads her lines, in what voice, how fast — is under Settings › Libby, beside hiding her and how quickly she warms up.</span></h3>
        <div class="panel-actions"><button class="secondary" @click=${()=>this.openSection("settings")}><span class="material-symbols-rounded" style="font-size:16px;vertical-align:-3px">record_voice_over</span> Open Libby's settings</button></div>
      </section>
    </div>`}editProfile(e){this.workspace={...this.workspace,profile:{...this.workspace.profile,...e}},this.touchWorkspace()}async loadAutoState(){if(!this.autoStateLoading){this.autoStateLoading=!0;try{this.autoState=await h.libbyAuto()}catch{this.autoState=void 0}finally{this.autoStateLoading=!1}}}async saveAutoSettings(e){var a;const t=(a=this.autoState)==null?void 0:a.settings;if(t)try{await h.saveLibbyAuto({...t,...e}),await this.loadAutoState()}catch(i){this.say(i instanceof Error?i.message:"Couldn't save that.",!0)}}renderAutoPanel(){this.autoState===null&&this.loadAutoState();const e=this.autoState;if(!e)return o`<div class="mem-panel"><strong>When Libby messages first</strong>
        <p class="empty">${this.autoState===null?"Loading…":"This server doesn't support messaging controls yet."}</p></div>`;const t=e.settings,a=Array.from({length:24},(i,s)=>s);return o`<div class="mem-panel">
      <strong>When Libby messages first</strong>
      <p class="empty">She'll start a conversation on her own now and then. These are the limits on that: she stops after ${Va} unanswered messages, waits out your quiet hours, and never replies to herself.</p>
      <label class="mem-toggle">
        <input type="checkbox" .checked=${t.enabled} @change=${i=>void this.saveAutoSettings({enabled:i.target.checked})}/>
        <span>Let her message me first</span>
      </label>
      ${t.enabled?o`
        <div class="grid">
          <label>Quiet from
            <select class="field" .value=${String(t.quietFrom)} @change=${i=>void this.saveAutoSettings({quietFrom:Number(i.target.value)})}>
              ${a.map(i=>o`<option value=${i} ?selected=${i===t.quietFrom}>${String(i).padStart(2,"0")}:00</option>`)}
            </select>
          </label>
          <label>Quiet until
            <select class="field" .value=${String(t.quietTo)} @change=${i=>void this.saveAutoSettings({quietTo:Number(i.target.value)})}>
              ${a.map(i=>o`<option value=${i} ?selected=${i===t.quietTo}>${String(i).padStart(2,"0")}:00</option>`)}
            </select>
          </label>
          <label>At least this far apart
            <select class="field" .value=${String(t.minGapMinutes)} @change=${i=>void this.saveAutoSettings({minGapMinutes:Number(i.target.value)})}>
              ${[20,30,60,120,240,480].map(i=>o`<option value=${i} ?selected=${i===t.minGapMinutes}>${i<60?`${i} minutes`:`${i/60} hour${i===60?"":"s"}`}</option>`)}
            </select>
          </label>
          <label>Most per day
            <select class="field" .value=${String(t.maxPerDay)} @change=${i=>void this.saveAutoSettings({maxPerDay:Number(i.target.value)})}>
              ${[0,2,4,6,10,20].map(i=>o`<option value=${i} ?selected=${i===t.maxPerDay}>${i===0?"No limit":i}</option>`)}
            </select>
          </label>
        </div>
        <label class="mem-toggle">
          <input type="checkbox" .checked=${t.allowImportant} @change=${i=>void this.saveAutoSettings({allowImportant:i.target.checked})}/>
          <span>Let something genuinely worth saying through anyway</span>
        </label>
        <p class="empty"><strong>Right now:</strong> ${e.idle.reason}</p>
      `:d}
      ${e.log.length?o`
        <details>
          <summary>Why she messaged (${e.log.length})</summary>
          <ul class="mem-list">${[...e.log].reverse().map(i=>o`
            <li><span>
              ${i.detail||i.trigger}
              <span class="mem-tags">
                <em class="mem-kind">${i.trigger}</em>
                ${i.importance>=2?o`<em class="mem-kind mine">important</em>`:d}
                ${i.answered?d:o`<em class="mem-kind unsure">no reply</em>`}
              </span>
            </span><span class="empty">${Se(i.at)}</span></li>`)}</ul>
        </details>`:d}
    </div>`}renderBondPanel(){this.bond===null&&!this.bondLoading&&this.loadBond();const e=this.bond,t=!!e&&e.lastSeenAt>0;return o`<div class="mem-panel">
      <strong>Where you stand with Libby</strong>
      <p class="empty">Libby carries a sense of the two of you between chats — how long it's been, the mood she left off in, and how close you've grown. Reset it to start fresh; your memories and her wants are kept.</p>
      ${this.bond===null&&this.bondLoading?o`<p class="empty">Loading…</p>`:t?o`<ul class="mem-list">
              <li><span>Last talked ${Se(e.lastSeenAt)}</span></li>
              ${e.mood?o`<li><span>She left off feeling ${e.mood}</span></li>`:d}
              <li><span>${Vt(e.warmth)}</span></li>
              ${e.petname?o`<li><span>She calls you “${e.petname}”</span></li>`:d}
            </ul>`:o`<p class="empty">Nothing yet. This fills in as you talk.</p>`}
      ${t?o`<div class="panel-actions"><button class="danger" @click=${()=>void this.resetBond()}>Start fresh</button></div>`:d}
    </div>`}renderMemoryPanel(){this.memories===null&&this.loadMemories();const e=this.memories??[];return o`<div class="mem-panel">
      <strong>What Libby remembers</strong>
      <p class="empty">Libby quietly keeps things you tell her and carries them into later chats. Correct anything she got wrong, pin what she must never forget, or add something she hasn't picked up on.${this.memoryLimit?o` She holds up to ${this.memoryLimit}; past that the least important fade, but pinned notes and boundaries never do.`:d}</p>
      ${this.memories===null?o`<p class="empty">Loading…</p>`:e.length===0?o`<p class="empty">Nothing yet. She'll start remembering as you talk.</p>`:o`<ul class="mem-list">${e.map(t=>this.renderMemory(t))}</ul>`}
      <div class="mem-add">
        <input class="field" placeholder="Tell her something to remember…" .value=${this.memoryDraft}
          @input=${t=>this.memoryDraft=t.target.value}
          @keydown=${t=>{t.key==="Enter"&&(t.preventDefault(),this.addMemory())}}/>
        <button class="secondary" ?disabled=${this.memoryDraft.trim().length<8} @click=${()=>void this.addMemory()}>Remember</button>
      </div>
      ${e.length>0?o`<div class="panel-actions"><button class="danger" @click=${()=>void this.clearMemories()}>Clear all memories</button></div>`:d}
    </div>`}renderMemory(e){return this.editingMemory===e.id?o`<li class="mem-editing">
        <input class="field" .value=${this.memoryDraftEdit}
          @input=${a=>this.memoryDraftEdit=a.target.value}
          @keydown=${a=>{a.key==="Enter"&&(a.preventDefault(),this.saveMemoryEdit(e)),a.key==="Escape"&&(this.editingMemory=null)}}/>
        <select class="field" .value=${e.kind??"user"}
          @change=${a=>this.memoryKindEdit=a.target.value}>
          ${(this.memoryKinds.length?this.memoryKinds:[e.kind??"user"]).map(a=>o`<option value=${a} ?selected=${a===(e.kind??"user")}>${et[a]??a}</option>`)}
        </select>
        <div class="panel-actions">
          <button class="primary" @click=${()=>void this.saveMemoryEdit(e)}>Save</button>
          <button class="secondary" @click=${()=>this.editingMemory=null}>Cancel</button>
        </div>
      </li>`:o`<li>
      <span>
        ${e.text}
        <span class="mem-tags">
          ${e.kind?o`<em class="mem-kind ${e.kind}">${et[e.kind]??e.kind}</em>`:d}
          ${e.uncertain?o`<em class="mem-kind unsure" title="She wrote this as a guess, so she'll offer it rather than assert it">unsure</em>`:d}
          ${e.source==="user"?o`<em class="mem-kind mine" title="You told her this, so she treats it as certain">yours</em>`:d}
          ${(e.recalls??0)>0?o`<em class="mem-kind" title="She has learned this ${(e.recalls??0)+1} times">×${(e.recalls??0)+1}</em>`:d}
        </span>
      </span>
      <button class="mem-forget ${e.pinned?"pinned":""}" title=${e.pinned?"Let this fade normally":"Never forget this"}
        aria-label=${e.pinned?`Unpin: ${e.text}`:`Pin: ${e.text}`}
        aria-pressed=${e.pinned?"true":"false"}
        @click=${()=>void this.togglePin(e)}>
        <span class="material-symbols-rounded" style="font-size:16px">${e.pinned?"push_pin":"keep"}</span>
      </button>
      <button class="mem-forget" title="Correct this" aria-label="Edit: ${e.text}"
        @click=${()=>{this.editingMemory=e.id,this.memoryDraftEdit=e.text,this.memoryKindEdit=e.kind??""}}>
        <span class="material-symbols-rounded" style="font-size:16px">edit</span>
      </button>
      <button class="mem-forget" title="Forget this" aria-label="Forget: ${e.text}" @click=${()=>void this.forgetMemory(e.id)}>
        <span class="material-symbols-rounded" style="font-size:16px">close</span>
      </button>
    </li>`}renderWantsPanel(){this.wants===null&&this.loadWants();const e=this.wants??[];return o`<div class="mem-panel">
      <strong>What Libby wants</strong>
      <p class="empty">Libby has wants of her own — an outfit she'd like, something she wishes were on the shelves, how she wants a night to go — and she'll bring them up herself. This is what she's been wanting lately; drop any of it, or clear it all.</p>
      ${this.wants===null?o`<p class="empty">Loading…</p>`:e.length===0?o`<p class="empty">Nothing yet. She'll let you know when she's wanting something.</p>`:o`<ul class="mem-list">${e.map(t=>o`
              <li><span>${t.text}</span>
                <button class="mem-forget" title="Drop this" aria-label="Drop: ${t.text}" @click=${()=>void this.forgetWant(t.id)}><span class="material-symbols-rounded" style="font-size:16px">close</span></button>
              </li>`)}</ul>`}
      ${e.length>0?o`<div class="panel-actions"><button class="danger" @click=${()=>void this.clearWants()}>Clear all wants</button></div>`:d}
    </div>`}renderJournalPanel(){this.journal===null&&this.loadJournal();const e=this.journal??[];return o`<div class="mem-panel">
      <strong>Her journal</strong>
      <p class="empty">When a conversation goes quiet, Libby looks back on it and writes a few lines to herself — and settles anything she said about her own life, so she's the same person next time. She remembers the last few entries when you talk again.</p>
      ${this.journal===null?o`<p class="empty">Loading…</p>`:e.length===0?o`<p class="empty">Nothing yet. She writes once a conversation has been quiet for twenty minutes.</p>`:o`<ul class="mem-list">${e.map(t=>o`
              <li><span><em class="mem-kind">${new Date(t.at).toLocaleDateString()}${t.mood?` · ${t.mood}`:""}</em> ${t.text}</span>
                <button class="mem-forget" title="Remove this entry" aria-label="Remove journal entry" @click=${()=>void this.forgetJournalEntry(t.id)}><span class="material-symbols-rounded" style="font-size:16px">close</span></button>
              </li>`)}</ul>`}
      <div class="panel-actions">
        <button class="secondary" ?disabled=${this.reflecting} @click=${()=>void this.reflectNow()}>${this.reflecting?"She's writing…":"Have her write one now"}</button>
        ${e.length>0?o`<button class="danger" @click=${()=>void this.clearJournal()}>Clear the journal</button>`:d}
      </div>
    </div>`}async loadDiscord(){if(!this.discordLoading){this.discordLoading=!0;try{this.discord=await h.discord()}catch{this.discord=void 0}finally{this.discordLoading=!1}}}async connectDiscord(){const e=this.discordToken.trim();if(e)try{this.discord=await h.connectDiscord(e),this.discordToken="",this.say(`Connected to Discord as ${this.discord.botName}.`)}catch(t){this.discordToken="",this.say(t instanceof Error?t.message:"Couldn't connect to Discord.",!0)}}async disconnectDiscord(){try{const e=await h.disconnectDiscord();this.say(e.note),this.discordPlaces=null,await this.loadDiscord()}catch(e){this.say(e instanceof Error?e.message:"Couldn't disconnect.",!0)}}async saveDiscord(e){try{this.discord=await h.saveDiscordSettings(e)}catch(t){this.say(t instanceof Error?t.message:"Couldn't save that.",!0)}}async loadDiscordPlaces(){try{this.discordPlaces=(await h.discordPlaces()).servers}catch(e){this.say(e instanceof Error?e.message:"Couldn't ask Discord which servers it's in.",!0)}}setDiscordChannel(e,t,a,i){var c;const s=((c=this.discord)==null?void 0:c.channels)??[],r=s.find(m=>m.channelId===t),n={guildId:e.guildId,guildName:e.name,channelId:t,name:a,read:!1,write:!1,...r,...i},l=s.filter(m=>m.channelId!==t);this.saveDiscord({channels:n.read||n.write?[...l,n]:l})}addDiscordUser(){var t;const e=this.discordUserDraft.trim();if(!/^\d{5,24}$/.test(e)){this.say("That doesn't look like a Discord user id — turn on Developer Mode in Discord and copy the id.",!0);return}this.discordUserDraft="",this.saveDiscord({users:[...new Set([...((t=this.discord)==null?void 0:t.users)??[],e])]})}renderDiscordPanel(){this.discord===void 0&&!this.discordLoading&&this.loadDiscord();const e=this.discord;return o`<div class="mem-panel">
      <strong>Libby on Discord</strong>
      <p class="empty">An optional bot connection, so she can talk to you outside OppaiLib. She reads only the channels you list, posts only where you allow it, and answers only the people you name. Everything she does is logged below.</p>
      ${e===void 0?o`<p class="empty">Loading…</p>`:o`
        <p class="empty"><strong>${e.note}</strong></p>
        ${e.hasToken?o`
          <label class="mem-toggle">
            <input type="checkbox" .checked=${e.enabled} @change=${t=>void this.saveDiscord({enabled:t.target.checked})}/>
            <span>Let her read and post on Discord</span>
          </label>
          <div class="grid">
            <label>What she remembers from Discord
              <select class="field" .value=${e.memory} @change=${t=>void this.saveDiscord({memory:t.target.value})}>
                <option value="shared" ?selected=${e.memory==="shared"}>One memory — same her, both places</option>
                <option value="none" ?selected=${e.memory==="none"}>Keep Discord out of her memory</option>
              </select>
            </label>
            <label>Checks for new messages every
              <input class="field" type="number" min="10" max="600" .value=${String(e.pollSeconds)}
                @change=${t=>void this.saveDiscord({pollSeconds:Number(t.target.value)})}/>
            </label>
            <label>Most messages per channel per hour
              <input class="field" type="number" min="1" max="60" .value=${String(e.perHour)}
                @change=${t=>void this.saveDiscord({perHour:Number(t.target.value)})}/>
            </label>
          </div>

          <p class="empty">Who she'll answer. Nobody else gets a reply, even in a channel she's reading.</p>
          ${e.users.length===0?o`<p class="empty">Nobody yet.</p>`:o`<ul class="mem-list">${e.users.map(t=>o`
            <li><span>${t}</span>
              <button class="mem-forget" title="Remove" aria-label="Remove ${t}" @click=${()=>void this.saveDiscord({users:e.users.filter(a=>a!==t)})}><span class="material-symbols-rounded" style="font-size:16px">close</span></button>
            </li>`)}</ul>`}
          <label>Add a Discord user id<input class="field" placeholder="e.g. 123456789012345678" .value=${this.discordUserDraft}
            @change=${t=>this.discordUserDraft=t.target.value}/></label>
          <div class="panel-actions"><button class="secondary" @click=${()=>this.addDiscordUser()}>Add person</button></div>

          <p class="empty">Where she may read and post. Being in a server isn't permission to read it — every channel is off until you say otherwise.</p>
          ${this.discordPlaces===null?o`<div class="panel-actions"><button class="secondary" @click=${()=>void this.loadDiscordPlaces()}>Show her servers and channels</button></div>`:o`${this.discordPlaces.map(t=>o`
                <p class="empty"><strong>${t.name}</strong></p>
                ${t.channels.length===0?o`<p class="empty">No channels it can see here — check the bot's permissions in that server.</p>`:o`
                  <ul class="mem-list">${t.channels.map(a=>{const i=e.channels.find(s=>s.channelId===a.channelId);return o`<li><span>#${a.name}</span>
                      <label class="mem-toggle"><input type="checkbox" .checked=${!!(i!=null&&i.read)} @change=${s=>this.setDiscordChannel(t,a.channelId,a.name,{read:s.target.checked})}/><span>read</span></label>
                      <label class="mem-toggle"><input type="checkbox" .checked=${!!(i!=null&&i.write)} @change=${s=>this.setDiscordChannel(t,a.channelId,a.name,{write:s.target.checked})}/><span>post</span></label>
                    </li>`})}</ul>`}`)}`}

          ${e.log.length===0?d:o`
            <p class="empty">What she's done on Discord, and what was refused and why.</p>
            <ul class="mem-list">${[...e.log].reverse().slice(0,25).map(t=>o`
              <li><span><strong>${t.kind}</strong>${t.channel?` · ${t.channel}`:""}${t.user?` · ${t.user}`:""} — ${t.detail??""}</span></li>`)}</ul>`}

          <div class="panel-actions"><button class="danger" @click=${()=>void this.disconnectDiscord()}>Disconnect and delete the token</button></div>`:o`
          <p class="empty">Create an application at discord.com/developers, add a bot to it, and paste its token here. Invite it to your server with the fewest permissions that work: View Channel, Read Message History, and Send Messages.</p>
          <label>Bot token<input class="field" type="password" autocomplete="off" placeholder="Paste the bot token…" .value=${this.discordToken}
            @change=${t=>this.discordToken=t.target.value}/></label>
          <div class="panel-actions"><button class="primary" @click=${()=>void this.connectDiscord()}>Connect</button></div>`}`}
    </div>`}async loadIdentity(){if(!this.identityLoading){this.identityLoading=!0;try{this.identity=await h.libbyIdentity()}catch{this.identity=void 0}finally{this.identityLoading=!1}}}async saveIdentity(e){try{this.identity=await h.saveLibbyIdentity(e)}catch(t){this.say(t instanceof Error?t.message:"Couldn't save that.",!0)}}async markIdentity(e,t,a=!1){try{this.identity=await h.markLibbyIdentity({mediaId:e,isLibby:t,reference:a}),this.say(t?"Kept as her, without being a reference.":"Noted — that one isn't her.")}catch(i){this.say(i instanceof Error?i.message:"Couldn't save that.",!0)}}async scanForHerself(){this.say("Looking through the library…");try{const e=await h.scanLibbyIdentity();this.say(e.tagged>0?`Found ${e.tagged} more picture${e.tagged===1?"":"s"} of her in ${e.checked}.`:`Checked ${e.checked} items and found nothing new.`),await this.loadIdentity()}catch(e){this.say(e instanceof Error?e.message:"The sweep failed.",!0)}}renderIdentityPanel(){this.identity===void 0&&!this.identityLoading&&this.loadIdentity();const e=this.identity;return o`<div class="mem-panel">
      <strong>Pictures of Libby</strong>
      <p class="empty">A picture judged to be her is labelled <code>${(e==null?void 0:e.tag)??"character:libby"}</code> in the library itself, so she knows herself when you open one, and you can search for them. Right-click any picture and use "Is this Libby?" to say so yourself — including saying no, which she remembers.</p>
      ${e===void 0?o`<p class="empty">Loading…</p>`:o`
          <p class="empty">${e.tagged} picture${e.tagged===1?"":"s"} labelled as her${e.rejected>0?`, ${e.rejected} ruled out by hand`:""}.</p>
          <label class="mem-toggle">
            <input type="checkbox" .checked=${e.auto} @change=${t=>void this.saveIdentity({auto:t.target.checked})}/>
            <span>Recognise her in new pictures automatically</span>
          </label>
          <label>How sure she has to be — matching features required
            <input class="field" type="number" min="2" max="6" .value=${String(e.floor)}
              @change=${t=>void this.saveIdentity({floor:Number(t.target.value)})}/></label>
          <p class="empty">Matched against how her card says she looks: ${e.features.length?e.features.join(", "):"nothing yet — fill in her appearance"}.</p>
          ${e.references.length?o`<p class="empty">Reference pictures — what she looks like across outfits, poses and expressions. Open one to see it, drop it from the references, or say it isn't her after all:</p>
              <ul class="mem-list">${e.references.map(t=>o`<li>
                <button class="link-btn" title="Open ${t.title}" @click=${()=>Z(this,t.id)}>${t.title}</button>
                <span class="mem-acts">
                  <button class="mem-act" title="Keep it as her, but not as a reference" @click=${()=>void this.markIdentity(t.id,!0,!1)}>Not a reference</button>
                  <button class="mem-act danger" title="This isn't her — the label comes off" @click=${()=>void this.markIdentity(t.id,!1)}>Not her</button>
                </span>
              </li>`)}</ul>`:o`<p class="empty">No reference pictures yet. Mark a few from the library and she has more than one angle to go on.</p>`}
          <div class="panel-actions"><button class="secondary" @click=${()=>void this.scanForHerself()}>Look through the library now</button></div>`}
    </div>`}renderLinkPreview(){if(!this.pendingLinkURL)return d;const e=this.pendingLink;return o`<div class="attachment link-preview">
      <span class="material-symbols-rounded link-icon">${e!=null&&e.failed?"link_off":e!=null&&e.internal?"collections_bookmark":"link"}</span>
      <span class="attachment-copy">
        <strong>${e?e.title||e.host:"Reading that link…"}</strong>
        <span>${e!=null&&e.failed?e.error:e!=null&&e.internal?"In your library — she'll talk about it as one of your own items.":(e==null?void 0:e.text)||this.pendingLinkURL}</span>
        ${e&&!e.failed&&!e.internal?o`<span class="link-host">${e.host}${e.media?` · ${e.media} file${e.media===1?"":"s"}`:""}</span>`:d}
      </span>
      <button type="button" class="icon-btn" title="Don't send this link" aria-label="Don't send this link" @click=${()=>this.dropLink()}><span class="material-symbols-rounded">close</span></button>
    </div>`}canRedo(e){var i;const t=((i=this.activeConversation)==null?void 0:i.messages)??[];if(e.role!=="assistant")return!1;const a=t.indexOf(e);return a>=0&&t.slice(a+1).every(s=>s.role==="assistant")}messageMenu(e,t){if(Ee(t))return;t.preventDefault(),t.stopPropagation();const a=this.canRedo(e),i=[...e.thought?[]:[{label:"Reply",icon:"reply",run:()=>this.replyTo(e)}],...e.thought||e.role!=="assistant"?[]:[{label:"React…",icon:"add_reaction",run:()=>this.reactionPicker=e.id}],{label:"Copy text",icon:"content_copy",run:()=>void navigator.clipboard.writeText(e.content)},{label:"Edit message",icon:"edit",run:()=>this.editMessage(e)},...a?[{label:"Retry",icon:"refresh",disabled:this.busy,run:()=>void this.regenerate()},{label:"Retry with a note…",icon:"edit_note",disabled:this.busy,run:()=>void this.regenerateWithNote()}]:[],...e.role==="user"&&!e.thought?[{label:"Retry from here",icon:"replay",disabled:this.busy,run:()=>void this.retryFrom(e)}]:[],J,{label:"Delete message",icon:"delete",danger:!0,run:()=>this.deleteMessage(e.id)}];Re({x:t.clientX,y:t.clientY,title:e.role==="assistant"?"Message":"Your message",items:i})}renderThought(e,t){const a=e.thought==="aside";return o`<div class="thought ${a?"aloud":""}" @contextmenu=${i=>this.messageMenu(e,i)}>
      <span class="thought-label"><span class="material-symbols-rounded" aria-hidden="true">${a?"graphic_eq":"psychology_alt"}</span>${a?`${t.name}, to herself`:`${t.name} thinks`}</span>
      <div>${e.content}</div>
    </div>`}sameRun(e,t){return!!e&&!!t&&!e.thought&&!t.thought&&e.role===t.role&&Math.abs(t.at-e.at)<5*6e4}renderEntry(e,t,a){var k,C,L,w,T;const i=this.activeCharacter,s=this.activeConversation;if(!i||!s)return d;const r=!t||ge(t.at)!==ge(e.at)?o`<div class="day">${ge(e.at)}</div>`:d;if(e.thought)return o`${r}${this.renderThought(e,i)}`;const n=!this.sameRun(t,e)||r!==d,l=!this.sameRun(e,a),c=e.role==="assistant",m=c?i.name:this.workspace.profile.displayName||((k=this.user)==null?void 0:k.username)||"You",u=l?this.receiptFor(e,s):"",v=e.reactions??[],f=this.reactionPicker===e.id,x=(C=v.find(y=>y.by==="user"))==null?void 0:C.emoji;return o`${r}<article class="msg ${c?"theirs":"mine"} ${n?"first":""} ${l?"last":""}" data-message-id=${e.id}
      @contextmenu=${y=>this.messageMenu(e,y)}
      @pointerdown=${y=>this.swipeStart(e,y)}
      @pointermove=${y=>this.swipeMove(y)}
      @pointerup=${()=>this.swipeEnd(e)} @pointercancel=${()=>this.swipeEnd(e)}>
      ${c?this.avatar(i,"avatar"):d}
      <div class="bubble-wrap">
        <span class="swipe-hint material-symbols-rounded" aria-hidden="true">reply</span>
        ${f?o`<div class="react-row" role="menu" aria-label="React">${Fa.map(y=>o`<button type="button" class=${x===y?"on":""} @click=${()=>this.react(e,y)}>${y}</button>`)}<button type="button" class="close" title="Close" aria-label="Close" @click=${()=>this.reactionPicker=null}><span class="material-symbols-rounded" style="font-size:16px">close</span></button></div>`:d}
        <div class="bubble ${e.snap?"has-snap":""}">
          ${e.replyTo?o`<button type="button" class="quote" title="Go to that message" @click=${()=>this.jumpTo(e.replyTo)}>
            <strong>${e.replyTo.role==="assistant"?i.name:this.workspace.profile.displayName||((L=this.user)==null?void 0:L.username)||"You"}</strong>
            <span>${e.replyTo.excerpt}</span></button>`:d}
          ${e.voice?this.renderVoiceNote(e):e.content.trim()&&!(xe(e.content)&&(ve(e).length||(w=e.attachments)!=null&&w.length||(T=e.actions)!=null&&T.length||e.sticker))?o`<div class="text">${it(e.content,e.links,y=>Z(this,y))}</div>`:d}
          ${e.snap?this.renderSnapTile(e,m):o`
            ${this.renderPictures(e,m,c)}
            ${this.renderSticker(e)}
            ${zt(e.attachments,(y,z)=>Z(this,y,z),m)}`}
          ${It(e.links,y=>Z(this,y))}
          ${Dt(e.actions,this.approvals.stateOf,this.approvals.decide)}
          <div class="meta"><span>${Me(e.at)}</span></div>
          ${v.length?o`<div class="reactions">${v.map(y=>o`<button type="button" class="reaction ${y.by}" title=${y.by==="assistant"?`${i.name} reacted ${y.emoji}`:`You reacted ${y.emoji}`}
            @click=${()=>c&&y.by==="user"?this.react(e,y.emoji):void 0}>${y.emoji}</button>`)}</div>`:d}
        </div>
        ${u?o`<span class="receipt ${e.readAt?"read":""}">${u}</span>`:d}
        <span class="msg-actions"><button title="Reply" aria-label="Reply to this message" @click=${()=>this.replyTo(e)}><span class="material-symbols-rounded" style="font-size:16px">reply</span></button>${c?o`<button title="React" aria-label="React to this message" @click=${()=>this.reactionPicker=f?null:e.id}><span class="material-symbols-rounded" style="font-size:16px">add_reaction</span></button><button title="Read aloud" aria-label="Read this message aloud" @click=${()=>{$e(),ee(e.content)}}><span class="material-symbols-rounded" style="font-size:16px">volume_up</span></button>`:d}${this.canRedo(e)?o`<button title="Retry" aria-label="Ask for a different reply" ?disabled=${this.busy} @click=${()=>void this.regenerate()}><span class="material-symbols-rounded" style="font-size:16px">refresh</span></button>`:d}${e.role==="user"?o`<button title="Retry from here" aria-label="Retry from this message" ?disabled=${this.busy} @click=${()=>void this.retryFrom(e)}><span class="material-symbols-rounded" style="font-size:16px">replay</span></button>`:d}<button title="Copy" @click=${()=>void navigator.clipboard.writeText(e.content)}><span class="material-symbols-rounded" style="font-size:16px">content_copy</span></button><button title="Edit" @click=${()=>this.editMessage(e)}><span class="material-symbols-rounded" style="font-size:16px">edit</span></button><button title="Delete" @click=${()=>this.deleteMessage(e.id)}><span class="material-symbols-rounded" style="font-size:16px">delete</span></button></span>
      </div>
    </article>`}renderSnapTile(e,t){return e.opened?o`<div class="snap opened" aria-label="Snap from ${t}, opened"><span class="material-symbols-rounded">check_box_outline_blank</span><span>Opened</span></div>`:o`<button type="button" class="snap" title="Tap to view — you only get to see it once" @click=${()=>this.openSnap(e)}>
      <span class="material-symbols-rounded">photo_camera</span><span>Tap to view</span><em>Snap from ${t}</em>
    </button>`}renderSnapViewer(){var a;const e=this.snapOpen;if(!e)return d;const t=e.imageId?h.chatImageURL(e.imageId):(a=e.attachments)!=null&&a[0]?h.streamURL(e.attachments[0].id):"";return o`<div class="snap-viewer" role="dialog" aria-modal="true" aria-label="Snap" @click=${()=>this.closeSnap()}>
      ${t?o`<img src=${t} alt="Snap"/>`:o`<p>This snap is gone.</p>`}
      <span class="snap-close">Tap anywhere to close — it won't open again</span>
    </div>`}renderPictures(e,t,a){const i=ve(e);return i.length?o`<div class="pictures ${i.length>1?"set":""}">${i.map(s=>{var l;const r=this.workspace.images.find(c=>c.id===s),n=(l=r==null?void 0:r.mime)!=null&&l.startsWith("video/")?o`<video class="sent-image" src=${h.chatImageURL(s)} controls loop playsinline preload="metadata" aria-label="Clip sent by ${t}"></video>`:o`<img class="sent-image" src=${h.chatImageURL(s)} alt="Picture sent by ${t}" loading="lazy" @click=${()=>this.pictureOpen=s}/>`;return o`<figure>${n}${a&&r&&e.role==="assistant"?this.renderRating(r):d}</figure>`})}</div>`:d}renderRating(e){var i;const t=e.rating??"";return o`<div class="rate" role="group" aria-label="What you think of this picture">
      ${[{value:"love",emoji:"❤️",label:"Love it — more like this"},{value:"like",emoji:"👍",label:"Like it"},{value:"dislike",emoji:"👎",label:"Not this — less like it"}].map(s=>o`<button type="button" class=${t===s.value?"on":""} title=${s.label} aria-label=${s.label}
        aria-pressed=${t===s.value?"true":"false"} @click=${()=>void this.ratePicture(e,t===s.value?"":s.value)}>${s.emoji}</button>`)}
      ${(i=e.mime)!=null&&i.startsWith("video/")?d:o`<button type="button" class=${e.kept?"on":""} ?disabled=${!!e.kept}
        title=${e.kept?"In your library":"Keep it in your library"} aria-label=${e.kept?"In your library":"Keep it in your library"}
        @click=${()=>void this.keepPicture(e)}><span class="material-symbols-rounded">${e.kept?"bookmark_added":"bookmark_add"}</span></button>`}
    </div>`}async ratePicture(e,t){try{const a=await h.rateLibbyPhoto(e.id,t);e.rating=a.image.rating,this.workspace.sendWeights=a.sendWeights,this.requestUpdate()}catch(a){this.say(a.message,!0)}}async keepPicture(e){try{const t=await h.keepLibbyPhoto(e.id);e.kept=t.id,this.requestUpdate(),this.say("Kept — it's in your library now.")}catch(t){this.say(t.message,!0)}}renderPictureViewer(){return this.pictureOpen?o`<div class="picture-viewer" role="dialog" aria-modal="true" aria-label="Picture" @click=${()=>this.pictureOpen=""}>
      <img src=${h.chatImageURL(this.pictureOpen)} alt="Picture"/>
    </div>`:d}renderVoiceNote(e){const t=Array.from({length:18},(a,i)=>4+e.content.charCodeAt(i%Math.max(1,e.content.length))*(i+3)%12);return o`<button type="button" class="voice-note" title="Play" aria-label="Play her voice note"
      @click=${()=>{var a;$e(),ee(e.content,(a=this.activeConversation)==null?void 0:a.intensity)}}>
      <span class="material-symbols-rounded">play_arrow</span>
      <span class="wave" aria-hidden="true">${t.map(a=>o`<i style=${`height:${a}px`}></i>`)}</span>
    </button><div class="voice-words">${e.content}</div>`}renderOneShotBar(e){var a;if(!e.oneShot)return d;const t=e.oneShot.prompt||((a=e.messages.find(i=>i.role==="user"))==null?void 0:a.content)||"";return o`<div class="scene-chip one-shot" role="status">
      <span class="material-symbols-rounded" aria-hidden="true">theaters</span>
      <span class="scene-say">${t?o`<strong>One-shot</strong> · ${pe(t)}`:o`<strong>One-shot</strong> · set the scene in your first message. Nothing of it is remembered.`}</span>
      <button type="button" class="scene-end" title="End the one-shot — it's deleted and not remembered" @click=${()=>this.endOneShot(e.id)}>End</button>
    </div>`}renderSceneChip(e){var a;const t=e.scene;return!t||!((a=t.beats)!=null&&a.length)?d:o`<div class="scene-chip" role="status" aria-label=${`Scene: ${t.title}`}>
      <span class="material-symbols-rounded" aria-hidden="true">theaters</span>
      <span><strong>${t.title}</strong> · ${t.beats[t.beat]??""}</span>
      <span class="scene-beats" aria-hidden="true">${t.beats.map((i,s)=>o`<i class=${s<t.beat?"done":s===t.beat?"now":""}></i>`)}</span>
    </div>`}async loadStories(){try{this.stories=(await h.libbyStories()).stories}catch{}}async postStoryNow(){this.say("She's taking one…");try{const e=await h.postLibbyStory();this.stories=[...this.stories,e],this.say("She posted a story — tap her picture up top.")}catch(e){this.say(e.message,!0)}}openStories(){if(!this.stories.length)return;const e=this.stories.findIndex(t=>!t.seen);this.showStory(e>=0?e:0)}showStory(e){if(e<0||e>=this.stories.length){this.storyAt=-1;return}this.storyAt=e;const t=this.stories[e];t.seen||(t.seen=!0,this.stories=[...this.stories],h.seenLibbyStory(t.id).catch(()=>{}))}replyToStory(e){const t=this.storyReply.trim();t&&(this.storyReply="",this.storyAt=-1,this.replyTarget={id:e.id,role:"assistant",at:e.at,content:`Your story: ${e.caption}`},this.draft=t,this.send())}renderStoryRing(e){if(e.id!=="libby"||!this.stories.length)return this.avatar(e,"top-avatar");const t=this.stories.some(a=>!a.seen);return o`<button type="button" class="story-ring ${t?"unseen":""}" title="Her stories" aria-label=${t?"New stories from her":"Her stories"}
      @click=${()=>this.openStories()}>${this.avatar(e,"top-avatar")}</button>`}renderStoryViewer(e){const t=this.stories[this.storyAt];return t?o`<div class="story-viewer" role="dialog" aria-modal="true" aria-label="Her story">
      <div class="story-bars" aria-hidden="true">${this.stories.map((a,i)=>o`<i class=${i<=this.storyAt?"seen":""}></i>`)}</div>
      <div class="story-head">${this.avatar(e,"avatar")}<strong>${e.name}</strong><span class="when">${Se(t.at)}</span>
        <button type="button" title="Close" aria-label="Close" @click=${()=>this.storyAt=-1}><span class="material-symbols-rounded">close</span></button></div>
      <div class="story-body">
        <img src=${h.chatImageURL(t.imageId)} alt=${t.caption}/>
        <div class="story-caption">${t.caption}</div>
        <button type="button" class="story-tap prev" aria-label="Previous story" @click=${()=>this.showStory(this.storyAt-1)}></button>
        <button type="button" class="story-tap next" aria-label="Next story" @click=${()=>this.showStory(this.storyAt+1)}></button>
      </div>
      <form class="story-reply" @submit=${a=>{a.preventDefault(),this.replyToStory(t)}}>
        <input placeholder=${`Reply to ${e.name}…`} .value=${this.storyReply} @input=${a=>this.storyReply=a.target.value}/>
        <button type="submit" title="Send" aria-label="Send reply"><span class="material-symbols-rounded">send</span></button>
      </form>
    </div>`:d}render(){try{return this.renderClient()}catch(e){return console.error("chat render failed",e),o`<div class="client"><section class="main load-failed">
        <h2>Chat couldn't be drawn.</h2>
        <p>${(e==null?void 0:e.message)||String(e)}</p>
        <p class="hint">This is a bug — the detail above and the browser console say which part of the workspace is malformed.</p>
        <button class="autobar-btn" @click=${()=>void this.retryLoad()}>Reload chat</button>
      </section></div>`}}renderClient(){var c,m;const e=this.activeCharacter,t=this.activeConversation;if(this.loading)return o`<div class="client"><section class="main" style="grid-column:1/-1;place-items:center;display:grid"><md-circular-progress indeterminate></md-circular-progress></section></div>`;if(!e||!t)return o`<div class="client"><section class="main" style="grid-column:1/-1;padding:24px">Chat workspace is unavailable.</section></div>`;const a=Y.find(u=>u.id===t.mode)??Y[0],i=this.stageOpen?this.renderStage(e,t):d,s=!!((c=this.status)!=null&&c.enabled),r=s?this.status.model:e.id==="libby"?"Local replies":"Model offline",n=t.messages,l=this.stageOpen?this.renderHero(e,t):d;return o`<div class="client ${this.mobileNavOpen?"nav-open":""} ${i!==d&&!this.callOpen&&!this.settingsOpen?"with-stage":""} ${this.callOpen?"in-call":""} ${this.settingsOpen?"settings-open":""}" style=${this.stageWidth?`--stage-w:${this.stageWidth}px`:""} @pointerdown=${this.armIdle} @contextmenu=${this.chatMenu}>${this.renderSidebar()}
      <main class="main"><header class="top">
        <span class="bar-home">${Ue(this)}</span>
        <button class="icon-btn chats-open" title="All chats" aria-label="All chats" aria-expanded=${this.mobileNavOpen?"true":"false"} @click=${()=>{this.pickerOpen=!1,this.mobileNavOpen=!this.mobileNavOpen}}><span class="material-symbols-rounded">forum</span></button>
        ${this.renderWho(e)}
        ${e.id==="libby"?d:o`<select class="quick-mode" aria-label="Conversation mode" title="Conversation mode" .value=${t.mode} @change=${u=>this.updateConversation({mode:u.target.value})}>${Y.map(u=>o`<option value=${u.id}>${u.label}</option>`)}</select>`}
        <span class="top-actions"><button class="icon-btn on-stage ${this.callOpen?"on":""}" title=${this.callOpen?"End call":"Video call"} aria-label=${this.callOpen?"End call":"Video call"} @click=${()=>this.callOpen?this.endCall():this.startCall()}><span class="material-symbols-rounded">${this.callOpen?"call_end":"videocam"}</span></button><button class="icon-btn ${this.autopilot?"on":""}" title=${this.autopilot?"Turn off autopilot":"Let the AI continue on its own"} aria-label="Autopilot" aria-pressed=${this.autopilot?"true":"false"} @click=${()=>this.toggleAutopilot()}><span class="material-symbols-rounded">smart_toy</span></button><button class="icon-btn stage-toggle ${this.stageOpen?"on":""}" title=${this.stageOpen?"Hide portrait":"Show portrait"} aria-label="Portrait" aria-pressed=${this.stageOpen?"true":"false"} @click=${()=>this.stageOpen=!this.stageOpen}><span class="material-symbols-rounded">wallpaper</span></button><button class="icon-btn on-stage ${this.speakOn?"on":""}" title=${this.speakOn?"Stop reading replies aloud":"Read replies aloud"} aria-label="Voice" aria-pressed=${this.speakOn?"true":"false"} @click=${()=>this.toggleSpeak()}><span class="material-symbols-rounded">${this.speakOn?"volume_up":"volume_off"}</span></button><button class="icon-btn destructive-action" title="Clear messages" aria-label="Clear messages" @click=${this.clearConversation}><span class="material-symbols-rounded">delete_sweep</span></button><button class="icon-btn ${this.settingsOpen?"on":""}" title="Chat settings" aria-label="Chat settings" @click=${()=>this.settingsOpen=!this.settingsOpen}><span class="material-symbols-rounded">tune</span></button></span>
      </header>
        <div class="under-top">${this.renderStoryRing(e)}<span class="presence"><span class="status-dot ${s?"online":""}"></span>${r}${e.id==="libby"?` · ${t.emotion}${t.activity?`, ${t.activity}`:""}`:` · ${a.topic}`}</span></div>
        ${this.settingsOpen?this.renderSettings():d}
        ${this.loadError?o`<div class="backend-state load-error" role="alert"><strong>Chat didn't load.</strong> ${this.loadError}
          ${this.workspaceLoaded?d:o` Your saved characters and conversations aren't shown, and nothing is being saved until this succeeds.`}
          <button class="autobar-btn" @click=${()=>void this.retryLoad()}>Retry</button></div>`:d}
        ${(m=this.status)!=null&&m.modelBackend&&!this.status.enabled?o`<div class="backend-state" role="status"><strong>Text generation offline.</strong> ${this.status.message||"Load a model in text-generation-webui, then refresh status."}</div>`:d}
        ${l}
        ${this.renderAutopilotBar(e)}
        ${this.renderOneShotBar(t)}
        ${this.renderSceneChip(t)}
        <section class="log">${n.length?d:o`<div class="intro">${this.avatar(e,"intro-avatar")}<h2>${e.name}</h2><p>${e.description||`This is the beginning of your conversation with ${e.name}.`}</p><p>${s?`Running on ${this.status.model}.`:e.id==="libby"?"Libby is using built-in local replies.":"Connect a local model to start chatting."}</p></div>`}
          ${t.summary?o`<details class="summary-note"><summary>Earlier messages were compressed into ${e.name}'s notes${t.summarizedAt?` · ${Qe(t.summarizedAt)}`:""}</summary><p>${t.summary}</p></details>`:d}
          ${n.map((u,v)=>this.renderEntry(u,n[v-1],n[v+1]))}${this.making.filter(u=>u.conversationID===t.id).map(u=>o`<div class="msg theirs last making-row">${this.avatar(e,"avatar")}<div class="bubble-wrap"><div class="bubble">${Pt(u.progress,u.what,u.icon)}</div></div></div>`)}${this.busy&&this.typingPhase==="typing"?o`<div class="msg theirs last typing-row">${this.avatar(e,"avatar")}<div class="bubble-wrap"><div class="bubble" aria-label="${e.name} is typing"><span class="dots"><i></i><i></i><i></i></span></div></div></div>`:d}
        </section>${this.notice?o`<div class="notice ${this.noticeError?"error":""}" role=${this.noticeError?"alert":"status"}>${this.notice}</div>`:d}
      </main>${i}
        <form class="composer-form" @submit=${u=>{u.preventDefault(),this.send()}}>
          ${this.pendingPhoto?o`<div class="attachment"><img src=${h.chatImageURL(this.pendingPhoto.imageId)} alt=${`Attached photo: ${this.pendingPhoto.name}`}/>
            <span class="attachment-copy"><strong>${this.pendingPhoto.name}</strong><span>${this.pendingPhoto.tags.length?this.pendingPhoto.tags.slice(0,8).join(", "):"No content tags found"}</span></span>
            <button type="button" class="icon-btn" title="Remove photo" aria-label="Remove photo" @click=${()=>void this.discardPhoto()}><span class="material-symbols-rounded">close</span></button></div>`:d}
          ${this.renderLinkPreview()}
          ${this.replyTarget?o`<div class="attachment reply-preview">
            <span class="material-symbols-rounded link-icon">reply</span>
            <span class="attachment-copy"><strong>Replying to ${this.replyTarget.role==="assistant"?e.name:"yourself"}</strong><span>${pe(this.replyTarget.content)}</span></span>
            <button type="button" class="icon-btn" title="Cancel reply" aria-label="Cancel reply" @click=${()=>this.replyTarget=null}><span class="material-symbols-rounded">close</span></button></div>`:d}
          ${this.pendingItems.length?o`<div class="items-preview">${this.pendingItems.map(u=>o`<span class="item-chip">
            ${u.hasThumb?o`<img src=${h.thumbURL(u.id)} alt=""/>`:o`<span class="chip-icon"><span class="material-symbols-rounded">${qe[u.kind]??"folder"}</span></span>`}
            <strong>${u.title}</strong>
            <button type="button" title="Remove" aria-label=${`Remove ${u.title}`} @click=${()=>this.removeItem(u.id)}><span class="material-symbols-rounded" style="font-size:16px">close</span></button>
          </span>`)}</div>`:d}
          <div class="dock composer">
            <oppai-dock-nav active="chat"></oppai-dock-nav>
            <div class="box dock-field">
              <span class="attach-btn" title="Share a photo"><span class="material-symbols-rounded">add_photo_alternate</span><input type="file" accept="image/png,image/jpeg,image/webp,image/gif" aria-label="Share a photo" @change=${u=>void this.attachPhoto(u)}/></span>
              ${e.id==="libby"?o`<button type="button" class="attach-btn" style="border:0;background:transparent" title="Attach from the library" aria-label="Attach from the library" @click=${()=>this.openPicker()}><span class="material-symbols-rounded">collections_bookmark</span></button>`:d}
              <textarea rows="1" title=${'Enter sends, Shift+Enter starts a new line. "speech", **action**, *emphasis*, ~~strike~~ and `code` are drawn as such.'} aria-label=${`Message ${e.name}`} placeholder=${this.busy?`${e.name} is replying — you can keep going…`:`Message ${e.name}…`} .value=${this.draft} @input=${u=>{this.draft=u.target.value,this.noticeLink()}} @keydown=${this.onKey}></textarea>
            </div>
            ${this.busy?o`<button class="dock-btn send stop" type="button" title="Stop the reply" aria-label="Stop the reply" @click=${()=>void this.stopGeneration()}><span class="material-symbols-rounded">stop</span></button>`:d}
            <button class="dock-btn send" type="submit" title="Send message" aria-label="Send message" ?disabled=${!this.draft.trim()&&!this.pendingPhoto&&!this.pendingItems.length}><span class="material-symbols-rounded">send</span></button>
          </div></form>${this.renderPicker2()}${this.chubOpen?o`<oppai-chub-browse .importing=${this.chubImporting} .added=${this.chubAdded}
        @close=${()=>this.chubOpen=!1} @click=${()=>this.chubOpen=!1}
        @chub-pick=${u=>void this.importFromChub(u.detail.card)}></oppai-chub-browse>`:d}${this.renderIncomingCall(e)}${this.renderCall(e,t)}${this.renderSnapViewer()}${this.renderPictureViewer()}${this.renderStoryViewer(e)}
    </div>`}renderPicker2(){const e=this.picker;if(!e)return d;const t=new Set(this.pendingItems.map(a=>a.id));return o`<div class="picker" @click=${()=>this.closePicker()}>
      <div class="picker-card" role="dialog" aria-modal="true" aria-label="Attach from the library" @click=${a=>a.stopPropagation()}>
        <div class="picker-head">
          <span class="material-symbols-rounded" style="color:var(--muted)">search</span>
          <input placeholder="Search your library…" .value=${e.query}
            @input=${a=>void this.searchLibrary(a.target.value)}
            @keydown=${a=>{a.key==="Escape"&&this.closePicker()}} />
          <button type="button" class="icon-btn" title="Close" aria-label="Close" @click=${()=>this.closePicker()}><span class="material-symbols-rounded">close</span></button>
        </div>
        <div class="picker-grid">
          ${e.loading&&!e.items.length?o`<div class="picker-empty">Looking…</div>`:d}
          ${!e.loading&&!e.items.length?o`<div class="picker-empty">Nothing matches.</div>`:d}
          ${e.items.map(a=>o`<button type="button" class="picker-tile ${t.has(a.id)?"on":""}" title=${a.title} @click=${()=>this.toggleItem(a)}>
            ${a.hasThumb||a.kind==="image"||a.kind==="gif"?o`<img src=${h.thumbURL(a.id)} alt="" loading="lazy"/>`:o`<span class="tile-kind material-symbols-rounded">${qe[a.kind]??"folder"}</span>`}
            <span class="tile-name">${a.title||`Item ${a.id}`}</span>
          </button>`)}
        </div>
        <div class="picker-foot">
          <span>${t.size?`${t.size} chosen`:"Pick videos, pictures, gifs, comics or games to show her."}</span>
          <button type="button" class="autobar-btn" @click=${()=>this.closePicker()}>${t.size?"Done":"Close"}</button>
        </div>
      </div>
    </div>`}renderIncomingCall(e){return this.incomingCall?o`<div class="incoming" role="alertdialog" aria-label=${`${e.name} is calling`}>
      ${this.avatar(e,"avatar")}
      <span class="incoming-copy"><strong>${e.name} is calling</strong><span>Video call</span></span>
      <button type="button" class="incoming-btn no" title="Decline" aria-label="Decline" @click=${()=>this.declineCall()}><span class="material-symbols-rounded">call_end</span></button>
      <button type="button" class="incoming-btn yes" title="Answer" aria-label="Answer" @click=${()=>this.acceptCall()}><span class="material-symbols-rounded">videocam</span></button>
    </div>`:d}};g.styles=[ae,st,At,Mt,_t,Ot,q`
    :host { display:block; height:100%; color:var(--md-sys-color-on-surface);
      font:400 15px/1.4 var(--oppai-font);
      --side:var(--md-sys-color-surface-container-low); --main:var(--md-sys-color-surface);
      --hover:var(--md-sys-color-surface-container-high); --input:var(--md-sys-color-surface-container-highest);
      --bubble:var(--md-sys-color-surface-container-high); --muted:var(--md-sys-color-on-surface-variant);
      --line:var(--md-sys-color-outline-variant); --accent:var(--md-sys-color-primary); --on-accent:var(--md-sys-color-on-primary);
      --side-w:340px; --bar:60px;
      /* The portrait column. Sized to the viewport rather than fixed, so a wide screen
         shows more of her and a narrow one keeps room for the conversation. */
      --stage-w:clamp(236px,26vw,400px); --call-side-w:clamp(340px,32vw,460px); }
    button,input,textarea,select { font:inherit; }
    button { color:inherit; }
    /* Two panes, the way every messenger is laid out: the list of chats and the open
       chat. The portrait is a third pane that exists only when there is art to show. */
    .client { position:relative; display:grid; grid-template-columns:var(--side-w) minmax(0,1fr); height:100%; min-height:0;
      overflow:hidden; background:var(--main); }
    .client.with-stage { grid-template-columns:var(--side-w) minmax(0,1fr) var(--stage-w); }
    .avatar img,.chat-avatar img,.top-avatar img,.me-avatar img,.intro-avatar img,.pick-avatar img {
      width:100%; height:100%; object-fit:cover; object-position:top center; display:block; }
    .initial { font-weight:700; color:var(--on-accent); background:var(--accent); display:grid; place-items:center; }
    .icon-btn { border:0; background:transparent; border-radius:50%; width:38px; height:38px; display:grid; place-items:center;
      cursor:pointer; color:var(--muted); transition:background .12s ease,color .12s ease; }
    .icon-btn:hover,.icon-btn.on { background:var(--hover); color:var(--md-sys-color-on-surface); }
    .icon-btn.on { color:var(--accent); }
    .icon-btn:disabled { opacity:.4; cursor:default; }

    /* ── the chat list ───────────────────────────────────────────────────── */
    /* min-height:0, or the grid row grows to the pane's content: the New chat roster —
       friends, Play, Add someone, the drop zone — outgrew the screen, .client clipped
       it, and .friends never had a height to scroll inside. */
    .side { min-width:0; min-height:0; display:flex; flex-direction:column; background:var(--side); border-right:1px solid var(--line); }
    .side-head { min-height:var(--bar); flex:0 0 var(--bar); display:flex; align-items:center; gap:4px; padding:0 8px 0 18px; }
    .side-head h1 { flex:1; min-width:0; margin:0; font-size:22px; font-weight:750; letter-spacing:-.01em; }
    .me-avatar { width:34px; height:34px; flex:0 0 34px; border-radius:50%; overflow:hidden; display:grid; place-items:center; font-size:12px; }
    .me-btn { border:0; background:transparent; padding:2px; border-radius:50%; cursor:pointer; }
    .search { margin:2px 12px 10px; display:flex; align-items:center; gap:8px; padding:7px 12px; border-radius:999px; background:var(--input); color:var(--muted); }
    .search input { flex:1; min-width:0; border:0; outline:0; background:transparent; color:var(--md-sys-color-on-surface); }
    .search input::placeholder { color:var(--muted); }
    .chats { flex:1; min-height:0; overflow-y:auto; padding:0 8px 10px; }
    .chat-wrap { position:relative; }
    .chat-row { width:100%; display:grid; grid-template-columns:52px minmax(0,1fr) auto; grid-template-rows:auto auto; gap:1px 12px; align-items:center;
      padding:9px 10px; border:0; border-radius:14px; background:transparent; color:inherit; text-align:left; cursor:pointer;
      transition:background .12s ease; }
    .chat-row:hover { background:var(--hover); }
    .chat-wrap.on .chat-row { background:color-mix(in srgb,var(--accent) 14%,transparent); }
    .chat-avatar { grid-row:1/3; width:52px; height:52px; border-radius:50%; overflow:hidden; display:grid; place-items:center; background:var(--input); font-size:16px; }
    .chat-name { font-weight:650; font-size:15px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .chat-name small { font-weight:500; color:var(--muted); }
    .chat-time { grid-column:3; font-size:11px; color:var(--muted); white-space:nowrap; align-self:start; padding-top:3px; }
    .chat-preview { grid-column:2/4; font-size:13px; color:var(--muted); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .chat-preview .material-symbols-rounded { font-size:14px; vertical-align:-2px; margin-right:3px; }
    .chat-delete { position:absolute; right:10px; bottom:8px; opacity:0; border:0; border-radius:50%; width:28px; height:28px; display:grid;
      place-items:center; background:var(--main); color:var(--muted); cursor:pointer; box-shadow:0 1px 4px rgba(0,0,0,.25); }
    .chat-wrap:hover .chat-delete,.chat-wrap:focus-within .chat-delete { opacity:1; }
    .chat-delete:hover { color:var(--md-sys-color-error); }
    .field-restore { margin-left:8px; padding:1px 8px; border:1px solid var(--line); border-radius:999px; background:transparent;
      color:var(--muted); font-size:11px; cursor:pointer; vertical-align:1px; }
    .field-restore:hover { color:var(--accent); border-color:var(--accent); }
    .chats-empty { padding:32px 18px; color:var(--muted); font-size:13px; text-align:center; }
    .chat-earlier { display:flex; align-items:center; gap:4px; margin:-2px 0 4px 72px; padding:3px 8px; border:0; border-radius:999px;
      background:transparent; color:var(--muted); font-size:12px; cursor:pointer; }
    .chat-earlier:hover { background:var(--hover); color:var(--md-sys-color-on-surface); }
    .summary-note { margin:6px auto 10px; max-width:560px; padding:8px 12px; border-radius:12px; background:var(--input); color:var(--muted); font-size:12px; }
    .summary-note summary { cursor:pointer; font-weight:600; }
    .summary-note p { margin:6px 0 0; white-space:pre-wrap; color:var(--md-sys-color-on-surface); font-size:13px; line-height:1.45; }
    /* Starting a chat: who with. Replaces the list rather than floating over it, so
       it works identically as a phone screen and as a desktop pane.
       NOT called .picker — that is the library picker's full-screen scrim further
       down this same stylesheet, and the later rule won: this panel rendered as a
       dark sheet across the whole app. One stylesheet, one shadow root, so a class
       name used twice here is a collision, not two scopes. */
    .friends { flex:1; min-height:0; overflow-y:auto; padding:0 8px 10px; display:flex; flex-direction:column; gap:2px; }
    .pick-wrap { position:relative; display:flex; align-items:center; border-radius:12px; }
    .pick-wrap:hover { background:var(--hover); }
    .pick { width:100%; display:grid; grid-template-columns:44px minmax(0,1fr); gap:0 12px; align-items:center; padding:8px 10px;
      border:0; border-radius:12px; background:transparent; color:inherit; text-align:left; cursor:pointer; }
    .pick:hover { background:var(--hover); }
    .pick-wrap .pick:hover { background:transparent; }
    /* The row's own actions. Hidden until the row is touched, so a roster of twelve
       is a list of people rather than a toolbar; always shown on coarse pointers,
       which have no hover to reveal them with. */
    .pick-acts { position:absolute; right:6px; display:flex; gap:2px; opacity:0; transition:opacity .12s ease; }
    .pick-wrap:hover .pick-acts, .pick-wrap:focus-within .pick-acts { opacity:1; }
    @media (hover:none) { .pick-acts { opacity:1; } }
    .pick-act { border:0; background:var(--side); color:var(--muted); cursor:pointer; display:grid; place-items:center;
      width:28px; height:28px; border-radius:8px; }
    .pick-act:hover { color:inherit; background:var(--input); }
    .pick-act.danger:hover { color:#f2b8b5; }
    .pick-act .material-symbols-rounded { font-size:16px; }
    /* Importing: a real target you can drop onto, not a file input hidden in a
       button's label. */
    .dropzone { margin:10px 2px 4px; padding:16px 14px; border:1.5px dashed var(--line); border-radius:14px;
      display:flex; flex-direction:column; align-items:center; gap:4px; text-align:center; cursor:pointer;
      color:var(--muted); font-size:12px; transition:border-color .12s ease, background .12s ease; }
    .dropzone:hover, .dropzone.over { border-color:var(--accent); background:color-mix(in srgb,var(--accent) 8%,transparent); }
    .dropzone input { display:none; }
    .dropzone strong { color:var(--text); font-size:13px; }
    .dropzone .material-symbols-rounded { font-size:26px; color:var(--accent); }
    .card-note { margin:2px; padding:9px 11px; border-radius:10px; background:var(--input); font-size:12px; line-height:1.45; }
    .card-note.bad { background:color-mix(in srgb,#f2b8b5 16%,transparent); color:#f2b8b5; }
    .pick-avatar { grid-row:1/3; width:44px; height:44px; border-radius:50%; overflow:hidden; display:grid; place-items:center; background:var(--input); font-size:14px; }
    .pick-name { font-weight:650; }
    .pick-sub { font-size:12px; color:var(--muted); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .pick.add .pick-avatar { background:color-mix(in srgb,var(--accent) 18%,transparent); color:var(--accent); }
    .pick-cat { padding:14px 12px 6px; color:var(--muted); font-size: 13px; font-weight:700; }

    /* ── the open chat ───────────────────────────────────────────────────── */
    .main { display:flex; min-width:0; min-height:0; flex-direction:column; background:var(--main); position:relative; }
    .top { min-height:var(--bar); flex:0 0 var(--bar); display:flex; align-items:center; gap:12px; padding:0 10px 0 16px; border-bottom:1px solid var(--line); }
    .mobile-nav { display:none!important; }
    .top-avatar { width:40px; height:40px; flex:0 0 40px; border-radius:50%; overflow:hidden; display:grid; place-items:center; background:var(--input); font-size:13px; }
    .top-title { min-width:0; flex:1; display:grid; gap:1px; }
    .top .name { font-weight:700; font-size:16px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .presence { display:flex; align-items:center; gap:6px; color:var(--muted); font-size:12px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .status-dot { width:8px; height:8px; flex:0 0 8px; border-radius:50%; background:#8a8f98; }
    .status-dot.online { background:#35c46a; }
    .quick-mode { width:auto; max-width:124px; border-radius:999px; padding:6px 28px 6px 10px; font-size:12px; font-weight:650; background-color:var(--input); }
    .top-actions { display:flex; gap:2px; }

    .log { min-height:0; flex:1 1 0; overflow-y:auto; overflow-anchor:auto; padding:14px 18px 10px; display:flex; flex-direction:column; scroll-behavior:smooth; }
    .log > :first-child { margin-top:auto; } /* a short chat sits at the bottom, like a phone */
    .day { align-self:center; margin:12px 0 6px; padding:3px 11px; border-radius:999px; background:var(--input); color:var(--muted);
      font-size:11px; font-weight:650; }
    .intro { align-self:center; margin:auto 0 28px; padding:12px; display:grid; justify-items:center; gap:6px; max-width:460px; text-align:center; }
    .intro-avatar { width:92px; height:92px; border-radius:50%; overflow:hidden; display:grid; place-items:center; background:var(--input); font-size:28px; margin-bottom:6px; }
    .intro h2 { margin:0; font-size:20px; font-weight:750; }
    .intro p { margin:0; color:var(--muted); font-size:13px; line-height:1.5; }

    /* A message is a bubble. Theirs sit left with their avatar closing the run; yours
       sit right in the accent, with no avatar — you know who you are. Radii tighten on
       the side where a run continues, so a run reads as one voice speaking. */
    .msg { position:relative; display:grid; grid-template-columns:34px minmax(0,min(76%,680px)); gap:0 8px; align-items:end; margin-top:2px; }
    .msg.mine { grid-template-columns:minmax(0,min(76%,680px)); justify-content:end; }
    .msg.first { margin-top:10px; }
    .msg .avatar { width:34px; height:34px; border-radius:50%; overflow:hidden; display:grid; place-items:center; visibility:hidden; background:var(--input); font-size:11px; }
    .msg.last .avatar { visibility:visible; }
    .bubble-wrap { position:relative; min-width:0; display:grid; justify-items:start; }
    .msg.mine .bubble-wrap { justify-items:end; }
    .bubble { position:relative; min-width:0; max-width:100%; padding:8px 13px 6px; border-radius:18px; background:var(--bubble); }
    .msg.mine .bubble { background:var(--accent); color:var(--on-accent); }
    .msg.theirs:not(.last) .bubble { border-bottom-left-radius:6px; }
    .msg.theirs:not(.first) .bubble { border-top-left-radius:6px; }
    .msg.mine:not(.last) .bubble { border-bottom-right-radius:6px; }
    .msg.mine:not(.first) .bubble { border-top-right-radius:6px; }
    .text { white-space:pre-wrap; overflow-wrap:anywhere; }
    /* Roleplay prose is read by scanning for its parts — who spoke, what they did,
       what was stressed — so each keeps a hue of its own in their bubbles. In yours
       the bubble is already the accent, so the parts separate by weight instead. */
    .text .speech { color:var(--accent); font-weight:500; }
    .text .action { font-style:italic; font-weight:700;
      color:var(--md-sys-color-tertiary,color-mix(in srgb,var(--accent) 45%,var(--md-sys-color-on-surface))); }
    .text em { color:var(--md-sys-color-secondary,var(--muted)); font-style:italic; }
    .text code { background:var(--input); color:var(--md-sys-color-tertiary,var(--accent));
      padding:1px 4px; border-radius:3px; font-family:ui-monospace,"Cascadia Code",Consolas,monospace; font-size:.92em; }
    .text s { opacity:.55; }
    .msg.mine .text .speech,.msg.mine .text .action,.msg.mine .text em { color:inherit; }
    .msg.mine .text .speech { font-weight:600; }
    .msg.mine .text em { opacity:.85; }
    .msg.mine .text code { background:rgba(0,0,0,.18); color:inherit; }
    .meta { display:flex; justify-content:flex-end; align-items:center; gap:5px; margin-top:2px; font-size:10px; opacity:.6; line-height:1; }
    .sent-image { display:block; max-width:min(420px,100%); max-height:420px; border-radius:12px; margin-top:6px; object-fit:contain; background:var(--input); }
    /* A quoted reply: the earlier line sits above the new one on a bar, the way every
       messenger draws it. Clickable, because the point of a quote is to find what it
       quotes. In your own bubble the accent is the bubble, so the bar goes white. */
    .quote { display:grid; gap:1px; margin:0 0 6px; padding:5px 9px; border-left:3px solid var(--accent); border-radius:6px;
      background:color-mix(in srgb,var(--md-sys-color-on-surface) 7%,transparent); font-size:12.5px; cursor:pointer; text-align:left; border-top:0; border-right:0; border-bottom:0; color:inherit; width:100%; }
    .quote strong { font-size:11px; color:var(--accent); }
    .quote span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; opacity:.85; }
    .msg.mine .quote { border-left-color:rgba(255,255,255,.75); background:rgba(0,0,0,.16); }
    .msg.mine .quote strong { color:rgba(255,255,255,.9); }
    .msg.flash .bubble { animation:chat-flash 1.2s ease both; }
    /* Swipe to reply: the bubble follows the finger; the arrow behind it brightens
       when letting go will quote the message. */
    .msg { touch-action:pan-y; }
    .bubble-wrap.swiping { transition:none; }
    .bubble-wrap:not(.swiping) { transition:transform .18s var(--oppai-ease-standard,cubic-bezier(.2,0,0,1)); }
    .swipe-hint { position:absolute; left:-30px; top:50%; transform:translateY(-50%); font-size:20px; color:var(--muted); opacity:0; transition:opacity .15s; pointer-events:none; }
    .msg.mine .swipe-hint { left:-30px; }
    .bubble-wrap.swiping .swipe-hint { opacity:.5; }
    .bubble-wrap.will-reply .swipe-hint { opacity:1; color:var(--accent); }
    /* Receipts under your latest message. */
    .receipt { font-size:10.5px; color:var(--muted); margin:2px 6px 0; line-height:1; }
    .receipt.read { color:var(--accent); }
    /* Reactions: emoji tucked into the bubble's lower corner, overlapping the edge. */
    .reactions { position:absolute; bottom:-10px; right:8px; display:flex; gap:2px; }
    .msg.mine .reactions { right:auto; left:8px; }
    .reaction { border:1px solid var(--line); background:var(--surface,var(--bubble)); color:inherit; border-radius:999px; font-size:13px; line-height:1; padding:2px 6px; cursor:default; box-shadow:0 1px 2px rgba(0,0,0,.18); }
    .msg.theirs .reaction.user { cursor:pointer; }
    .msg:has(.reactions) .bubble { margin-bottom:8px; }
    .react-row { position:absolute; bottom:calc(100% + 6px); left:0; z-index:2; display:flex; gap:2px; padding:4px; border:1px solid var(--line); border-radius:999px; background:var(--surface,var(--bubble)); box-shadow:0 6px 18px rgba(0,0,0,.24); animation:chat-rise .18s ease both; }
    .msg.mine .react-row { left:auto; right:0; }
    .react-row button { border:0; background:transparent; font-size:20px; line-height:1; padding:5px 6px; border-radius:999px; cursor:pointer; transition:transform .12s; }
    .react-row button:hover { transform:scale(1.3); background:var(--hover); }
    .react-row button.on { background:var(--hover); }
    .react-row button.close { color:var(--muted); display:grid; place-items:center; }
    /* Snaps: a tile, never the picture. */
    .snap { display:grid; grid-template-columns:auto 1fr; grid-template-rows:auto auto; column-gap:10px; align-items:center; margin-top:6px; padding:10px 14px 10px 12px; border:0; border-radius:12px; cursor:pointer; text-align:left; font:inherit; color:inherit;
      background:linear-gradient(135deg,rgba(255,255,255,.14),rgba(255,255,255,.04)); box-shadow:inset 0 0 0 1.5px var(--accent); min-width:180px; }
    .snap .material-symbols-rounded { grid-row:1/3; font-size:28px; color:var(--accent); }
    .snap > span:not(.material-symbols-rounded) { font-weight:700; font-size:13px; }
    .snap em { font-style:normal; font-size:11px; opacity:.7; }
    .snap.opened { cursor:default; box-shadow:inset 0 0 0 1.5px var(--line); opacity:.6; grid-template-rows:auto; }
    .snap.opened .material-symbols-rounded { color:var(--muted); grid-row:auto; }
    .snap-viewer { position:fixed; inset:0; z-index:40; display:grid; place-items:center; background:rgba(0,0,0,.92); cursor:pointer; animation:chat-fade .2s ease both; }
    .snap-viewer img { max-width:100vw; max-height:100vh; object-fit:contain; }
    .snap-viewer p { color:#fff; }
    .snap-close { position:absolute; bottom:24px; left:0; right:0; text-align:center; color:rgba(255,255,255,.7); font-size:12px; }
    /* Her pictures. A set from one shoot is a grid of two columns, each tile cropped
       square so a set of three reads as a set and not a staircase; tap one to see it
       whole. Under each, what you thought of it — which leans what she sends next. */
    .pictures { display:grid; gap:4px; margin-top:6px; max-width:min(420px,100%); }
    .pictures.set { grid-template-columns:1fr 1fr; }
    .pictures figure { margin:0; position:relative; }
    .pictures .sent-image { margin-top:0; cursor:zoom-in; }
    .pictures.set .sent-image { width:100%; aspect-ratio:1; object-fit:cover; max-height:none; }
    .pictures video.sent-image { cursor:default; width:100%; }
    .rate { display:flex; gap:2px; margin-top:4px; }
    .rate button { border:0; background:transparent; color:inherit; padding:3px 5px; border-radius:999px; font-size:14px; line-height:1; cursor:pointer; opacity:.55; transition:opacity .12s, transform .12s; }
    .rate button:hover { opacity:.9; background:var(--hover); }
    .rate button.on { opacity:1; transform:scale(1.12); }
    .rate button:disabled { cursor:default; }
    .rate .material-symbols-rounded { font-size:17px; }
    .picture-viewer { position:fixed; inset:0; z-index:40; display:grid; place-items:center; background:rgba(0,0,0,.92); cursor:zoom-out; animation:chat-fade .2s ease both; }
    .picture-viewer img { max-width:100vw; max-height:100vh; object-fit:contain; }
    /* A voice note: a play pill with the words she said beneath it, smaller. */
    .voice-note { display:flex; align-items:center; gap:8px; border:0; background:color-mix(in srgb,var(--accent) 16%,transparent); color:inherit; border-radius:999px; padding:6px 14px 6px 8px; font:inherit; cursor:pointer; }
    .voice-note .material-symbols-rounded { color:var(--accent); font-size:22px; }
    .voice-note .wave { display:flex; gap:2px; align-items:center; height:16px; }
    .voice-note .wave i { width:3px; border-radius:2px; background:currentColor; opacity:.55; }
    .voice-words { font-size:12px; opacity:.7; margin-top:4px; }
    /* The scene she planned, as a strip above the log while it lasts. */
    .scene-chip { display:flex; align-items:center; gap:8px; margin:8px 16px 0; padding:6px 12px; border-radius:12px; font-size:12px;
      background:color-mix(in srgb,var(--accent) 10%,transparent); border:1px solid color-mix(in srgb,var(--accent) 30%,transparent); }
    .scene-chip strong { font-weight:650; }
    /* A one-shot says so for as long as it is open, with the way out beside it. */
    .scene-chip.one-shot { flex-wrap:wrap; }
    .scene-chip.one-shot .scene-say { flex:1 1 200px; min-width:0; }
    .scene-chip.one-shot .scene-end { margin-left:auto; border:0; border-radius:10px; padding:4px 10px; font:inherit; font-weight:650; cursor:pointer;
      background:color-mix(in srgb,var(--accent) 18%,transparent); color:inherit; }
    .chat-name .one-shot-mark { font-size:14px; vertical-align:-2px; opacity:.75; }
    .scene-beats { display:flex; gap:3px; margin-left:auto; }
    .scene-beats i { width:14px; height:4px; border-radius:2px; background:var(--line); }
    .scene-beats i.done { background:var(--accent); }
    .scene-beats i.now { background:color-mix(in srgb,var(--accent) 55%,transparent); }
    /* Her stories: a ring around her avatar in the header while there are any. */
    .story-ring { border:0; padding:2px; border-radius:50%; cursor:pointer; background:var(--line); display:grid; position:relative; }
    .story-ring.unseen { background:conic-gradient(var(--accent),var(--md-sys-color-tertiary,var(--accent)),var(--accent)); }
    .story-ring .top-avatar { border:2px solid var(--main); }
    .story-viewer { position:fixed; inset:0; z-index:40; display:grid; grid-template-rows:auto auto 1fr auto; background:rgba(0,0,0,.94); color:#fff; animation:chat-fade .2s ease both; }
    .story-bars { display:flex; gap:4px; padding:12px 14px 6px; }
    .story-bars i { flex:1; height:3px; border-radius:2px; background:rgba(255,255,255,.3); }
    .story-bars i.seen { background:#fff; }
    .story-head { display:flex; align-items:center; gap:8px; padding:0 14px 8px; font-size:13px; }
    .story-head .avatar { display:inline-block; width:32px; height:32px; flex:none; border-radius:50%; overflow:hidden; object-fit:cover; }
    .story-head .avatar img { width:100%; height:100%; object-fit:cover; }
    .story-head .when { opacity:.7; }
    .story-head button { margin-left:auto; border:0; background:transparent; color:#fff; cursor:pointer; }
    .story-body { position:relative; display:grid; place-items:center; min-height:0; }
    .story-body > img { position:absolute; inset:0; width:100%; height:100%; object-fit:contain; image-rendering:auto; }
    .story-caption { position:absolute; bottom:18px; left:16px; right:16px; text-align:center; font-size:16px; text-shadow:0 1px 4px rgba(0,0,0,.8); }
    .story-tap { position:absolute; top:0; bottom:0; width:35%; border:0; background:transparent; cursor:pointer; }
    .story-tap.prev { left:0; } .story-tap.next { right:0; }
    .story-reply { display:flex; gap:8px; padding:12px 14px 18px; }
    .story-reply input { flex:1; border:1px solid rgba(255,255,255,.4); background:transparent; color:#fff; border-radius:999px; padding:10px 14px; font:inherit; }
    .story-reply button { border:0; background:var(--accent); color:var(--on-accent); border-radius:999px; padding:0 14px; cursor:pointer; display:grid; place-items:center; }
    /* Send weights. */
    .image-card .weight { display:flex; align-items:center; gap:5px; font-size:11px; color:var(--muted); }
    .shelf { margin:14px 0 8px; font-size:13px; font-weight:650; display:grid; gap:2px; }
    .shelf span { font-size:11px; font-weight:400; color:var(--muted); }
    .shelf .shelf-export { justify-self:start; display:inline-flex; align-items:center; gap:4px; margin-top:4px; font-size:12px; }
    .shelf .shelf-export span { font-size:16px; color:inherit; }
    .upload-row select.field { min-width:0; width:100%; }
    .image-card .weight select { font:inherit; font-size:11px; background:var(--surface,var(--input)); color:inherit; border:1px solid var(--line); border-radius:6px; padding:2px 4px; }
    .weights { margin-top:14px; }
    .weight-rows { display:grid; gap:4px; }
    .weight-row { display:grid; grid-template-columns:1fr auto auto; align-items:center; gap:8px; padding:4px 0 4px 8px; border-radius:8px; background:var(--input); }
    .weight-tag { font-weight:600; overflow-wrap:anywhere; }
    .weight-row select { font:inherit; background:var(--surface,var(--bubble)); color:inherit; border:1px solid var(--line); border-radius:6px; padding:3px 6px; }
    .weight-add { display:flex; gap:6px; align-items:center; margin-top:8px; flex-wrap:wrap; }
    .weight-add .field { flex:1 1 90px; min-width:0; }
    .weight-suggest { display:flex; flex-wrap:wrap; gap:5px; margin-top:8px; }
    .weight-suggest .chip { border:1px solid var(--line); background:transparent; color:var(--muted); border-radius:999px; padding:3px 9px; font:inherit; font-size:11px; cursor:pointer; }
    .weight-suggest .chip:hover { color:inherit; background:var(--hover); }
    @keyframes chat-flash { 0%,100% { box-shadow:0 0 0 0 transparent; } 25% { box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 70%,transparent); } }
    /* Hover actions sit just above the bubble, on the side away from the edge. */
    .msg-actions { opacity:0; position:absolute; top:-14px; right:6px; z-index:1; display:flex; border:1px solid var(--line); border-radius:8px;
      overflow:hidden; background:var(--main); box-shadow:0 2px 8px rgba(0,0,0,.18); transition:opacity .12s ease; }
    .msg.mine .msg-actions { right:auto; left:6px; }
    .msg:hover .msg-actions,.msg:focus-within .msg-actions { opacity:1; }
    .msg-actions button { border:0; background:transparent; padding:5px; cursor:pointer; color:var(--muted); display:grid; }
    .msg-actions button:hover { color:inherit; background:var(--hover); }
    /* Something she thought, or muttered to herself. It has to be impossible to read
       as a message to you, so it shares none of a message's furniture: no bubble, no
       avatar, and it sits in the middle the way a system line does. An overheard
       mutter is drawn warmer than a private thought, since one of them reached you. */
    .thought { align-self:center; max-width:min(72%,560px); margin:8px 0 2px; text-align:center; font-size:13px; font-style:italic;
      color:color-mix(in srgb,var(--md-sys-color-on-surface) 68%,transparent);
      animation:chat-rise .3s var(--oppai-ease-standard,cubic-bezier(.2,0,0,1)) both; }
    .thought-label { display:flex; justify-content:center; align-items:center; gap:5px; font-style:normal; font-size:11px; color:var(--muted); margin-bottom:2px; }
    .thought-label .material-symbols-rounded { font-size:15px; }
    .thought.aloud { font-style:normal; color:color-mix(in srgb,var(--md-sys-color-on-surface) 84%,transparent); }
    .thought.aloud .thought-label .material-symbols-rounded { color:var(--md-sys-color-tertiary,var(--accent)); }
    .typing-row .bubble { padding:11px 14px; }
    .making-row .bubble { min-width:220px; }
    .making-row .gen-progress { margin-top:0; }
    .dots { display:inline-flex; gap:4px; }
    .dots i { width:7px; height:7px; border-radius:50%; background:var(--muted); animation:chat-bounce 1.1s infinite ease-in-out; }
    .dots i:nth-child(2) { animation-delay:.16s; } .dots i:nth-child(3) { animation-delay:.32s; }
    @keyframes chat-bounce { 0%,60%,100% { transform:translateY(0); opacity:.55; } 30% { transform:translateY(-4px); opacity:1; } }
    @keyframes chat-rise { from { opacity:0; transform:translateY(8px); } }
    @keyframes chat-fade { from { opacity:0; } }
    @keyframes chat-sprite-in { from { opacity:0; transform:translateY(10px) scale(.985); } }
    /* Only the run-opening row animates. Lit reuses a row's DOM across renders, so
       this fires when a message is appended and not on every state change. */
    .msg.first,.typing-row { animation:chat-rise .26s var(--oppai-ease-standard,cubic-bezier(.2,0,0,1)) both; }
    .sent-image { animation:chat-fade .35s ease both; }
    .intro { animation:chat-rise .34s var(--oppai-ease-standard,cubic-bezier(.2,0,0,1)) both; }

    /* ── composer ────────────────────────────────────────────────────────── */
    form.composer-form { padding:8px 14px 12px; border-top:1px solid var(--line); background:var(--main); }
    .composer { display:flex; align-items:flex-end; gap:8px; }
    .box { flex:1; min-width:0; display:flex; align-items:flex-end; gap:4px; background:var(--input); border:1px solid transparent; border-radius:22px; padding:6px 6px 6px 8px; }
    .box:focus-within { border-color:color-mix(in srgb,var(--accent) 55%,transparent); }
    .composer textarea { resize:none; border:0; outline:0; background:transparent; color:inherit; max-height:160px; min-height:24px; line-height:24px; flex:1; padding:6px 6px; }
    .attach-btn { position:relative; width:36px; height:36px; flex:0 0 36px; display:grid; place-items:center; border-radius:50%; color:var(--muted); cursor:pointer; }
    .attach-btn:hover { color:var(--md-sys-color-on-surface); background:var(--hover); }
    .attach-btn.off { opacity:.4; pointer-events:none; }
    .attach-btn input { position:absolute; inset:0; opacity:0; cursor:pointer; }
    .attach-btn.off input { cursor:default; }
    .send { width:42px; height:42px; flex:0 0 42px; border:0; border-radius:50%; background:var(--accent); color:var(--on-accent); display:grid; place-items:center; cursor:pointer;
      transition:transform .12s var(--oppai-ease-spring,cubic-bezier(.34,1.4,.64,1)),opacity .12s ease; }
    .send:disabled { opacity:.35; cursor:default; }
    .send:not(:disabled):active { transform:scale(.9); }
    /* Attached photo, held in the composer until the message is sent. */
    .attachment { display:flex; align-items:center; gap:10px; margin:0 0 8px; padding:8px; border:1px solid var(--line);
      border-radius:14px; background:var(--input); }
    .attachment img { width:44px; height:44px; flex:0 0 44px; border-radius:9px; object-fit:cover; }
    .attachment-copy { min-width:0; flex:1; display:grid; }
    .attachment-copy strong { font-size:13px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .attachment-copy span { color:var(--muted); font-size:11px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    /* The link found in the box, previewed before the message goes. Deliberately text
       only: nothing here renders the page, and the address is shown plainly so where
       the link goes is visible rather than hidden behind whatever it called itself. */
    .link-preview .link-icon { width:44px; flex:0 0 44px; text-align:center; color:var(--muted); }
    .link-preview .link-host { color:var(--muted); font-size:11px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    /* What the next message answers, and what it carries. Both sit above the box the
       way a messenger stacks them, each with its own close. */
    .reply-preview { border-left:3px solid var(--accent); }
    .reply-preview .link-icon { color:var(--accent); }
    .items-preview { display:flex; flex-wrap:wrap; gap:6px; margin:0 0 8px; }
    .item-chip { display:flex; align-items:center; gap:6px; padding:4px 6px 4px 4px; border:1px solid var(--line); border-radius:10px; background:var(--side); font-size:12px; max-width:100%; }
    .item-chip img,.item-chip .chip-icon { width:28px; height:28px; border-radius:6px; object-fit:cover; flex:0 0 28px; display:grid; place-items:center; background:var(--input); color:var(--muted); }
    .item-chip .chip-icon .material-symbols-rounded { font-size:18px; }
    .item-chip strong { font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:180px; }
    .item-chip button { border:0; background:transparent; color:var(--muted); cursor:pointer; display:grid; padding:2px; border-radius:50%; }
    .item-chip button:hover { color:inherit; background:var(--hover); }
    /* The library picker: a sheet over the log, search on top, a grid of what matched. */
    .picker { position:absolute; inset:0; z-index:55; display:grid; place-items:center; background:rgba(0,0,0,.45); animation:chat-fade .15s ease both; }
    .picker-card { width:min(720px,94%); max-height:min(80%,640px); display:flex; flex-direction:column; border-radius:18px; background:var(--main); box-shadow:0 20px 60px rgba(0,0,0,.4); overflow:hidden; }
    .picker-head { display:flex; align-items:center; gap:8px; padding:12px 12px 8px 16px; }
    .picker-head input { flex:1; min-width:0; border:0; outline:0; border-radius:999px; padding:9px 14px; background:var(--input); color:inherit; }
    .picker-grid { flex:1; min-height:0; overflow:auto; display:grid; grid-template-columns:repeat(auto-fill,minmax(120px,1fr)); gap:8px; padding:6px 16px 16px; }
    .picker-tile { position:relative; border:2px solid transparent; border-radius:12px; overflow:hidden; background:var(--input); cursor:pointer; aspect-ratio:1; display:grid; padding:0; color:inherit; }
    .picker-tile img { width:100%; height:100%; object-fit:cover; grid-area:1/1; }
    .picker-tile .tile-kind { grid-area:1/1; place-self:center; color:var(--muted); font-size:34px; }
    .picker-tile .tile-name { grid-area:1/1; align-self:end; padding:18px 7px 6px; font-size:11px; text-align:left; color:#fff; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;
      background:linear-gradient(to top,rgba(0,0,0,.75),transparent); }
    .picker-tile.on { border-color:var(--accent); }
    .picker-tile.on::after { content:"check"; font-family:"Material Symbols Rounded"; position:absolute; top:6px; right:6px; width:22px; height:22px; border-radius:50%; background:var(--accent); color:var(--on-accent); display:grid; place-items:center; font-size:16px; }
    .picker-foot { display:flex; align-items:center; gap:8px; padding:10px 16px; border-top:1px solid var(--line); color:var(--muted); font-size:12px; }
    .picker-foot .autobar-btn { margin-left:auto; }
    .picker-empty { grid-column:1/-1; padding:30px; text-align:center; color:var(--muted); font-size:13px; }

    /* ── autopilot ───────────────────────────────────────────────────────── */
    .autobar { display:flex; align-items:center; gap:9px; padding:8px 16px; font-size:12px;
      border-bottom:1px solid var(--line); background:color-mix(in srgb,var(--accent) 12%,var(--side));
      animation:chat-rise .24s var(--oppai-ease-standard,cubic-bezier(.2,0,0,1)) both; }
    .autobar.idle { background:var(--side); color:var(--muted); }
    .autobar .material-symbols-rounded { font-size:18px; color:var(--accent); }
    .autobar.idle .material-symbols-rounded { color:var(--muted); animation:none; }
    .autobar:not(.idle) .material-symbols-rounded { animation:chat-bounce 2.4s infinite ease-in-out; }
    .autobar-copy { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .autobar-btn { border:1px solid var(--line); border-radius:999px; padding:3px 11px; background:transparent;
      color:inherit; font-size:11px; font-weight:650; cursor:pointer; }
    .autobar-btn:hover { background:var(--hover); }

    /* ── portrait stage ──────────────────────────────────────────────────── */
    /* The column is a scene, not a strip with a picture at the top of it. The room
       she is in (the call's background, when there is one) fills it behind her, the
       sprite stands in it as large as the column allows, and what there is to say
       about her — who she is, what she is feeling and doing, where, how warm the
       conversation has run — sits on a frosted card at the foot, the way a video
       call overlays the person rather than putting a caption under a frame. */
    .stage { position:relative; min-width:0; display:flex; flex-direction:column; background:var(--side); border-left:1px solid var(--line); overflow:hidden; }
    .stage-scene { position:relative; flex:1; min-height:0; isolation:isolate; overflow:hidden; }
    .stage-bg { position:absolute; inset:-3%; background-size:cover; background-position:center; z-index:0; }
    .stage-bg.room { filter:blur(10px) saturate(1.05) brightness(.7); transform:scale(1.04); }
    /* No room chosen: a drawn one rather than a gradient void. A wall lit from above,
       a floor line two-thirds down with a darker floor beneath, and a window's worth
       of light off to one side — enough that she stands *somewhere* rather than
       hanging in brown fog, without competing with the art. */
    .stage-bg.plain { background:
      radial-gradient(80% 42% at 50% 6%,color-mix(in srgb,var(--accent) 34%,transparent),transparent 72%),
      radial-gradient(55% 30% at 22% 72%,color-mix(in srgb,var(--accent) 22%,transparent),transparent 70%),
      linear-gradient(to bottom,color-mix(in srgb,var(--main) 78%,var(--side)) 0%,color-mix(in srgb,var(--main) 30%,var(--side)) 71%,
        color-mix(in srgb,#000 24%,var(--side)) 71.2%,color-mix(in srgb,#000 42%,var(--side)) 100%); }
    .stage-bg.plain::before { content:""; position:absolute; left:8%; top:8%; width:28%; height:48%; border-radius:8px 8px 3px 3px;
      background:linear-gradient(170deg,rgba(255,222,184,.62) 0%,rgba(255,196,150,.28) 48%,rgba(255,255,255,.05) 100%);
      box-shadow:inset 0 0 0 2px rgba(255,255,255,.16),inset 0 0 40px rgba(255,255,255,.1),0 0 80px rgba(255,190,140,.22); }
    /* The veil is for a photographed room; the drawn one is dim enough already. */
    .stage-bg.plain + .stage-veil { opacity:.55; }
    .stage-bg.plain::after { content:""; position:absolute; left:0; right:0; top:71%; height:2px;
      background:linear-gradient(to right,transparent,color-mix(in srgb,var(--accent) 50%,transparent) 25%,color-mix(in srgb,var(--accent) 50%,transparent) 75%,transparent); opacity:.7; }
    .stage-veil { position:absolute; inset:0; z-index:0; pointer-events:none;
      background:linear-gradient(to bottom,rgba(0,0,0,.28),transparent 22%,transparent 58%,rgba(0,0,0,.55)); }
    /* A soft pool of light where she stands, so she reads as *in* the room. */
    .stage-floor { position:absolute; left:0; right:0; bottom:40px; height:46%; z-index:0; pointer-events:none;
      background:radial-gradient(60% 70% at 50% 100%,color-mix(in srgb,var(--accent) 32%,transparent),transparent 72%); opacity:.9; }
    /* Where she stands: a pool of shadow on the floor under her, so the figure has
       weight. It breathes with her, faintly, through the same wrapper animation. */
    .stage-ground { position:absolute; left:50%; bottom:96px; width:62%; height:26px; transform:translateX(-50%); z-index:0; pointer-events:none;
      background:radial-gradient(50% 50% at 50% 50%,rgba(0,0,0,.55),rgba(0,0,0,.25) 45%,transparent 72%); filter:blur(2px); }
    /* The sprite wrapper carries the idle breathing and the sprite itself carries the
       per-line reaction, so a rock into a new message does not cancel the idle loop.
       The art is a cowboy shot — head to mid-thigh, 1024×1344 — kept whole (contain)
       and as large as the scene allows, standing on the card rather than behind it:
       the card overlaps her thighs, which the shot ends at anyway. */
    .stage-art { position:absolute; inset:36px 8px 74px; z-index:1; display:grid; place-items:end center; }
    .stage-art .sprite-hold { display:grid; place-items:end center; width:100%; height:100%; transform-origin:50% 100%; }
    /* Stood on the floor line, and the cut edge of the shot dissolved into the card
       rather than ending in a hard line — that hard line is what made her float. */
    .stage-art .sprite { width:100%; height:100%; object-fit:contain; object-position:center bottom;
      transform-origin:50% 100%; filter:drop-shadow(0 14px 30px rgba(0,0,0,.5));
      -webkit-mask-image:linear-gradient(to bottom,#000 82%,transparent 99%); mask-image:linear-gradient(to bottom,#000 82%,transparent 99%); }
    .stage-art.empty-art { place-items:center; gap:8px; align-content:center; padding:16px; text-align:center; color:var(--muted); font-size:12px; }
    .stage-art.empty-art .material-symbols-rounded { font-size:44px; opacity:.5; }
    /* Her typing, shown on her rather than only in the log: a speech bubble of dots
       up by her head, with a tail — and, between replies, her last line in the same
       place, so the column reads as her talking rather than a still. */
    .stage-bubble { position:absolute; top:10px; right:10px; max-width:70%; padding:9px 12px; border-radius:16px; border-bottom-left-radius:4px; background:var(--bubble);
      box-shadow:0 3px 10px rgba(0,0,0,.22); animation:chat-rise .2s var(--oppai-ease-standard,cubic-bezier(.2,0,0,1)) both; z-index:2; }
    .stage-bubble::after { content:""; position:absolute; left:-6px; bottom:6px; border:7px solid transparent; border-right-color:var(--bubble); border-left:0; }
    .stage-bubble.quote { font-size:12px; line-height:1.35; color:var(--md-sys-color-on-surface); }
    /* The card at the foot. */
    .stage-glass { position:absolute; left:10px; right:10px; bottom:10px; z-index:3; display:grid; gap:7px; padding:10px 12px 11px; border-radius:16px;
      background:color-mix(in srgb,var(--main) 72%,transparent); backdrop-filter:blur(12px) saturate(1.2); border:1px solid color-mix(in srgb,var(--line) 70%,transparent);
      box-shadow:0 10px 30px rgba(0,0,0,.3); }
    .stage-who { display:flex; align-items:center; gap:8px; min-width:0; }
    .stage-name { font-weight:750; font-size:15px; color:var(--md-sys-color-on-surface); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .stage-status { flex:1; min-width:0; color:var(--muted); font-size:11px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .stage-chips { display:flex; flex-wrap:wrap; gap:5px; }
    .stage-chip { display:inline-flex; align-items:center; gap:4px; padding:3px 9px 3px 7px; border-radius:999px; background:var(--input); font-size:11px; font-weight:650; letter-spacing:.01em; color:var(--md-sys-color-on-surface); }
    .stage-chip .material-symbols-rounded { font-size:14px; color:var(--accent); }
    .stage-chip.doing { background:color-mix(in srgb,var(--accent) 18%,var(--input)); }
    /* The heat run: five segments, filled to the meter, warming in colour as it climbs. */
    .stage-heat { display:flex; align-items:center; gap:6px; font-size: 13px; color:var(--muted); }
    .stage-heat .segs { display:flex; gap:3px; flex:1; }
    .stage-heat i { flex:1; height:4px; border-radius:2px; background:var(--line); transition:background .3s ease; }
    .stage-heat i.on { background:var(--accent); }
    .stage-heat.h4 i.on { background:color-mix(in srgb,var(--accent) 60%,#ff7a3d); }
    .stage-heat.h5 i.on { background:color-mix(in srgb,var(--accent) 35%,#ff3d5a); }
    /* Tools, shown on hover: the actions the column is for. */
    .stage-tools { position:absolute; top:8px; right:8px; z-index:4; display:flex; gap:2px; padding:3px; border-radius:999px;
      background:color-mix(in srgb,var(--main) 70%,transparent); backdrop-filter:blur(8px); opacity:0; transition:opacity .15s ease; }
    .stage:hover .stage-tools,.stage:focus-within .stage-tools { opacity:1; }
    .stage-tools .icon-btn { width:32px; height:32px; }
    .stage-tools .icon-btn .material-symbols-rounded { font-size:19px; }
    .stage .call-tray { right:10px; left:10px; bottom:118px; width:auto; }
    /* Drag the column's edge to size it; the width is kept per device. */
    .stage-grip { position:absolute; left:-3px; top:0; bottom:0; width:7px; cursor:col-resize; z-index:5; }
    .stage-grip:hover,.stage-grip.dragging { background:color-mix(in srgb,var(--accent) 40%,transparent); }
    /* Under this width the column goes and the banner below takes over: same art,
       same reactions, along the top of the conversation instead of beside it. */
    @media(max-width:960px){ .client.with-stage { grid-template-columns:var(--side-w) minmax(0,1fr); } .stage { display:none; } .client.with-stage .hero { display:block; } }

    /* ── the banner ──────────────────────────────────────────────────────── */
    /* Her bust along the top of the chat, for screens with no room for the column.
       The sprite is drawn at a fixed width and the box crops it at the chest, which
       on a cowboy shot is a head-and-shoulders framing rather than a figure shrunk to
       fit. Tapping it opens the call, where all of her fits. */
    .hero { position:relative; display:none; height:124px; flex:0 0 auto; overflow:hidden; border-bottom:1px solid var(--line); cursor:pointer;
      background:radial-gradient(120% 160% at 84% 10%,color-mix(in srgb,var(--accent) 30%,transparent),transparent 62%),var(--side); }
    .hero-hold { position:absolute; right:10px; top:4px; width:156px; height:100%; transform-origin:50% 100%; }
    .hero-sprite { width:100%; height:auto; display:block; object-fit:contain; object-position:top center;
      transform-origin:50% 100%; filter:drop-shadow(0 6px 16px rgba(0,0,0,.4)); }
    .hero-copy { position:absolute; left:16px; right:180px; bottom:12px; display:grid; gap:3px; min-width:0; }
    .hero-name { font-weight:750; font-size:16px; color:var(--accent); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .hero-status { font-size:12px; color:var(--muted); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .stage-doing { margin:0 auto; padding:3px 11px; border-radius:999px; background:var(--input); font-size:11px; font-weight:650; letter-spacing:.02em; opacity:.85; }
    .hero .stage-doing { margin:0; justify-self:start; }
    .hero-bubble { position:absolute; right:168px; top:16px; padding:8px 11px; border-radius:16px; border-bottom-right-radius:4px; background:var(--bubble);
      box-shadow:0 3px 10px rgba(0,0,0,.22); animation:chat-rise .2s var(--oppai-ease-standard,cubic-bezier(.2,0,0,1)) both; z-index:2; }
    .hero-bubble::after { content:""; position:absolute; right:-6px; bottom:6px; border:7px solid transparent; border-left-color:var(--bubble); border-right:0; }
    .hero-open { position:absolute; right:10px; bottom:8px; z-index:2; display:inline-flex; align-items:center; gap:4px; padding:3px 9px; border-radius:999px;
      background:rgba(0,0,0,.35); color:#fff; font-size:11px; font-weight:650; backdrop-filter:blur(4px); }
    .hero-open .material-symbols-rounded { font-size:14px; }
    .notice { margin:0 16px 8px; padding:9px 12px; border-left:3px solid var(--accent); background:var(--side); border-radius:9px; font-size:13px; }
    .notice.error { border-color:var(--md-sys-color-error); color:var(--md-sys-color-error); }
    .backend-state { padding:9px 16px; border-bottom:1px solid var(--line); background:var(--side); color:var(--muted); font-size:12px; }
    .backend-state strong { color:var(--md-sys-color-error); }
    .backend-state.load-error { display:flex; align-items:center; flex-wrap:wrap; gap:8px;
      border-left:3px solid var(--md-sys-color-error); }
    .backend-state.load-error .autobar-btn { margin-left:auto; }
    .load-failed { grid-column:1/-1; padding:24px; display:grid; gap:10px; justify-items:start; align-content:start; }
    .load-failed h2 { margin:0; font-size:18px; }
    .load-failed p { margin:0; color:var(--muted); overflow-wrap:anywhere; }
    .load-failed .hint { font-size:12px; }
    /* Settings read as their own room, the way Discord's do: a category rail on the
       left, one panel on the right, and no tab strip competing with the header. */
    .settings { position:absolute; inset:var(--bar) 0 0 0; z-index:5; display:grid; grid-template-columns:212px minmax(0,1fr);
      overflow:hidden; background:var(--main); box-shadow:0 10px 28px rgba(0,0,0,.28);
      animation:chat-fade .16s ease both; }
    .settings-nav { display:flex; flex-direction:column; gap:2px; padding:14px 8px; overflow-y:auto; background:var(--side); }
    .nav-cat { padding:12px 10px 4px; color:var(--muted); font-size: 13px; font-weight:700; }
    .nav-row { display:flex; align-items:center; gap:10px; border:0; border-radius:5px; padding:8px 10px; background:transparent;
      color:var(--muted); font-size:14px; font-weight:550; text-align:left; cursor:pointer; transition:background .12s ease,color .12s ease; }
    .nav-row span:last-child { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .nav-row .material-symbols-rounded { font-size:18px; }
    .nav-row:hover { background:var(--hover); color:var(--md-sys-color-on-surface); }
    .nav-row.on { background:var(--hover); color:var(--md-sys-color-on-surface); }
    .nav-sep { height:1px; margin:8px 10px; background:var(--line); }
    .settings-body { min-width:0; overflow-y:auto; background:var(--main); }
    .settings-head { position:sticky; top:0; z-index:2; display:flex; align-items:center; gap:8px; padding:16px 16px 10px; background:var(--main); }
    .settings-head strong { flex:1; font-size:19px; }.settings-head span { display:block; color:var(--muted); font-size:11px; font-weight:400; }
    /* Capped rather than full-bleed: settings are a reading column, and stretched
       across a wide desktop the label/control pairs drift far apart. */
    .panel { padding:14px 16px 22px; display:grid; gap:16px; max-width:760px; }
    .grid { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
    .group { display:grid; gap:11px; padding:14px; border:1px solid var(--line); border-radius:10px; background:var(--main); }
    .group h3 { margin:0; font-size:13px; font-weight:700; color:var(--muted); display:grid; gap:3px; }
    .group h3 span { font-size:11px; font-weight:400; text-transform:none; letter-spacing:0; }
    details summary { cursor:pointer; color:var(--muted); font-size:12px; padding:2px 0; }
    details[open] summary { margin-bottom:6px; }
    label { display:grid; gap:4px; color:var(--muted); font-size: 13px; font-weight:650; }.field,select { box-sizing:border-box; width:100%; color:var(--md-sys-color-on-surface);
      background:var(--input); border:1px solid var(--line); border-radius:5px; padding:8px; outline:0; text-transform:none; font-weight:400; }
    textarea.field { min-height:66px; resize:vertical; }.range { display:grid; grid-template-columns:1fr 48px; gap:8px; align-items:center; }.range input { accent-color:var(--accent); }.range output { text-align:right; color:inherit; }
    /* "auto" beside a slider the server is still choosing for. Inline so it sits on the
       caption line rather than becoming a second grid row under it. */
    .grid label .hint { display:inline; margin-left:5px; color:var(--accent); font-weight:600; letter-spacing:.02em; }
    .sampling { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px;
      font-size:12px; color:var(--muted); text-transform:none; }
    .sampling strong { color:var(--md-sys-color-on-surface); font-weight:650; }
    .mem-panel { display:grid; gap:8px; border-top:1px solid var(--line); padding-top:16px; }
    /* Her states, on the world panel: a chip a state, the heat floor as a small
       number, and greyed where the worn outfit has not drawn it. */
    .state-row { display:flex; flex-wrap:wrap; gap:6px; }
    .state-row.intimate { padding-top:6px; border-top:1px dashed var(--line); }
    .state-chip { display:inline-flex; align-items:center; gap:5px; padding:4px 10px; border-radius:999px; background:var(--input); font-size:12px; font-weight:600; color:var(--md-sys-color-on-surface); }
    .state-chip i { font-style:normal; font-size:10px; font-weight:700; padding:0 5px; border-radius:999px; background:color-mix(in srgb,var(--accent) 22%,transparent); color:var(--accent); }
    .state-chip.default-art { opacity:.55; }
    .panel .link-btn { border:0; background:none; padding:0; color:var(--accent); font:inherit; cursor:pointer; text-decoration:underline; }
    .panel oppai-libby-live2d-settings { --oppai-surface: var(--input); --oppai-surface-2: var(--side); --oppai-border: var(--line); --oppai-border-strong: var(--muted);
      --oppai-text: var(--md-sys-color-on-surface); --oppai-text-dim: var(--md-sys-color-on-surface); --oppai-text-muted: var(--muted);
      --oppai-primary: var(--accent); --oppai-on-primary: var(--on-accent); }
    .stage-art oppai-libby-live2d { position:absolute; inset:0; }
    .call-hold oppai-libby-live2d { width:100%; height:100%; }
    .panel oppai-libby-stickers { --oppai-surface: var(--input); --oppai-surface-2: var(--side); --oppai-border: var(--line); --oppai-border-strong: var(--muted);
      --oppai-text: var(--md-sys-color-on-surface); --oppai-text-dim: var(--md-sys-color-on-surface); --oppai-text-muted: var(--muted);
      --oppai-primary: var(--accent); --oppai-on-primary: var(--on-accent); }
    .sticker { display:block; margin-top:6px; max-width:min(220px,100%); max-height:220px; border-radius:12px; }
    .sticker.gone { display:grid; place-items:center; width:120px; height:80px; background:var(--hover); color:var(--muted); font-size:12px; }
    .panel oppai-libby-backgrounds { --oppai-surface: var(--input); --oppai-surface-2: var(--side); --oppai-border: var(--line); --oppai-border-strong: var(--muted);
      --oppai-text: var(--md-sys-color-on-surface); --oppai-text-dim: var(--md-sys-color-on-surface); --oppai-text-muted: var(--muted);
      --oppai-primary: var(--accent); --oppai-on-primary: var(--on-accent); }
    .mem-list { list-style:none; margin:0; padding:0; display:grid; gap:6px; }
    .mem-list li { display:flex; align-items:flex-start; gap:8px; background:var(--side); border-radius:8px; padding:8px 10px; font-size:13px; }
    .mem-list li span { flex:1; }
    /* The reference pictures: a title that opens the picture, and two quiet actions. */
    .mem-list .link-btn { flex:1; min-width:0; text-align:left; border:0; background:none; padding:0; color:inherit; font:inherit; cursor:pointer;
      overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .mem-list .link-btn:hover { color:var(--accent); text-decoration:underline; }
    .mem-list .mem-acts { flex:none; display:inline-flex; gap:4px; }
    .mem-act { border:1px solid var(--line); border-radius:999px; padding:2px 8px; background:transparent; color:var(--muted); font-size:11px; cursor:pointer; }
    .mem-act:hover { color:var(--accent); border-color:var(--accent); }
    .mem-act.danger:hover { color:var(--md-sys-color-error); border-color:var(--md-sys-color-error); }
    .mem-forget { flex:none; border:0; border-radius:6px; padding:3px; background:transparent; color:var(--muted); cursor:pointer; display:flex; }
    .mem-forget:hover { color:var(--md-sys-color-error); background:var(--main); }
    /* Only the last of the three per-memory buttons is destructive, so the error colour is
       scoped to it — a pin turning red on hover reads as "this will delete it". */
    .mem-forget:not(:last-child):hover { color:var(--accent); }
    /* A pinned memory shows it at rest, not only on hover: it is a state, not an action. */
    .mem-forget.pinned { color:var(--accent); }
    .mem-tags { display:inline-flex; flex-wrap:wrap; gap:4px; margin-left:6px; vertical-align:middle; }
    .mem-kind { font-style:normal; font-size: 13px; font-weight:700;
      border-radius:4px; padding:1px 5px; background:var(--main); color:var(--muted); }
    .mem-kind.boundary { color:var(--md-sys-color-error); }
    .mem-kind.unsure { color:var(--muted); font-style:italic; }
    .mem-kind.mine { color:var(--accent); }
    .mem-list li.mem-editing { display:grid; gap:6px; }
    .mem-add { display:grid; grid-template-columns:1fr auto; gap:6px; align-items:center; }
    /* A checkbox and its wording on one line — the generic label rule stacks them. */
    .mem-toggle { display:flex; align-items:center; gap:8px; text-transform:none; font-size:13px; font-weight:400;
      color:var(--md-sys-color-on-surface); cursor:pointer; }
    .mem-toggle input { accent-color:var(--accent); margin:0; }
    details summary { cursor:pointer; color:var(--muted); font-size:12px; padding:4px 0; }
    .panel-actions { display:flex; flex-wrap:wrap; gap:7px; }.primary,.secondary,.danger { border:1px solid var(--line); border-radius:5px; padding:7px 11px; cursor:pointer; background:transparent; }
    .primary { background:var(--accent); border-color:var(--accent); color:var(--on-accent); }.danger { color:var(--md-sys-color-error); }    /* A span, not a label: the generic label rule sets display:grid and an
       uppercase caption, which fought the button styling and misaligned the old
       upload control. The transparent input covers the span, so a click on the
       chip is a click on the input. */
    .pfp-row { display:grid; grid-template-columns:80px minmax(0,1fr); gap:14px; align-items:center; }
    .pfp { width:80px; height:80px; border-radius:50%; overflow:hidden; background:var(--input); display:grid; place-items:center; }
    .pfp img { width:100%; height:100%; object-fit:cover; object-position:top center; display:block; }
    .pfp-initial { font-size:24px; font-weight:700; color:var(--on-accent); background:var(--accent); width:100%; height:100%; display:grid; place-items:center; }
    /* The character card reuses avatar() for its preview, which brings its own
       .initial fallback rather than the .pfp-initial span the profile panel uses. */
    .pfp.initial { font-size:24px; }
    .pfp-actions { display:grid; gap:5px; justify-items:start; }.pfp-actions strong { font-size:14px; }
    /* Three cells that wrap: the tags field and the subject select share a row when
       there is room, and the upload button takes a row of its own when there is not.
       The panel is narrow whenever the portrait is open, which is most of the time. */
    .upload-row { display:grid; grid-template-columns:repeat(auto-fit,minmax(150px,1fr)); gap:10px; align-items:end; }
    .upload-row label { display:grid; gap:4px; min-width:0; }
    .file-btn { position:relative; overflow:hidden; display:inline-grid; place-items:center; white-space:nowrap;
      border:1px solid var(--line); border-radius:5px; padding:9px 12px; cursor:pointer; font-size:13px; }
    .file-btn:hover { background:var(--hover); }
    .file-btn input { position:absolute; inset:0; opacity:0; cursor:pointer; font-size:0; }
    @media(max-width:700px){ .upload-row { grid-template-columns:1fr; } }
    .image-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(120px,1fr)); gap:9px; }.image-card { background:var(--input); border-radius:7px; overflow:hidden; position:relative; }
    .image-card img { width:100%; height:110px; object-fit:cover; display:block; }
    .image-card .card-body { padding:6px; font-size:11px; overflow-wrap:anywhere; display:grid; gap:5px; justify-items:start; }
    .image-card .card-name { font-weight:600; overflow-wrap:anywhere; }.image-card .card-tags { color:var(--muted); }
    /* Scoped to the remove control. This used to select .image-card button, which
       also caught the "Use avatar" button in the card body and stacked it on top
       of the delete control in the same absolute corner. */
    .image-card .remove { position:absolute; right:4px; top:4px; width:22px; height:22px; display:grid; place-items:center;
      border:0; border-radius:50%; background:rgba(0,0,0,.7); color:white; cursor:pointer; line-height:1; }
    .image-card .remove:hover { background:var(--md-sys-color-error); }
    .image-card .card-body button { border:1px solid var(--line); border-radius:5px; padding:4px 8px; background:transparent; cursor:pointer; }
    .badge { background:var(--accent); color:var(--on-accent); border-radius:3px; padding:1px 5px; font-size:10px; font-weight:700; }
    .empty { color:var(--muted); font-size:13px; }
    /* Model deletion. Deliberately shows facts rather than asking "are you sure": a
       model is gigabytes over someone's connection, and that is not a question anyone
       can answer without the path, the size and the file list. */
    .model-delete { margin-top:10px; padding:12px; border-radius:12px; background:var(--oppai-surface-2); display:flex; flex-direction:column; gap:10px; }
    .model-delete > strong { font-size:13px; }
    .model-delete-facts { display:flex; flex-direction:column; gap:5px; font-size:12px; }
    .model-delete-facts > div { display:flex; gap:8px; align-items:baseline; }
    .model-delete-facts span { min-width:46px; color:var(--oppai-text-muted); font-size: 13px; }
    /* A model path can be long and there is no useful way to shorten one, so it wraps
       rather than making the panel scroll sideways. */
    .model-delete code { font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:11px; word-break:break-all; }
    .model-delete-files { margin:8px 0 0; padding-left:18px; max-height:150px; overflow-y:auto; font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:11px; line-height:1.6; }
    /* A checkbox with its explanation beside it, used by the profile's memory consent
       and the model-delete confirmation. Text-transform is reset because these sit
       inside <label>s the panel otherwise uppercases. */
    .inline-check { display:flex; gap:8px; align-items:flex-start; font-size:12px; text-transform:none; letter-spacing:normal; }
    .inline-check input { margin-top:2px; flex-shrink:0; }
    .empty.error { color:var(--md-sys-color-error); }
    .send.stop { background:var(--md-sys-color-error); color:var(--md-sys-color-on-error); }
    .loader,.samplers { border:1px solid var(--line); border-radius:12px; padding:8px 12px; display:grid; gap:10px; }
    .loader summary,.samplers summary { cursor:pointer; font-size: 13px; font-weight:650; color:var(--muted); display:flex; gap:8px; align-items:center; }
    .loader summary .hint,.samplers summary .hint { margin-left:auto; text-transform:none; letter-spacing:normal; font-weight:500; }
    .loader details { display:grid; gap:10px; }
    .loader details summary { font-weight:600; }
    .loader-grid { grid-template-columns:repeat(auto-fill,minmax(150px,1fr)); }
    .loader-check { align-self:end; padding-bottom:8px; }
    .loader code,.samplers code { font-size:11px; }
    .lora-list { display:grid; gap:4px; }
    .model-row { display:flex; align-items:center; gap:9px; }.model-row strong { min-width:0; flex:1; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-weight:600; text-transform:none; }
    @media(max-width:1000px){ :host { --side-w:300px; } }
    @media(max-width:700px){
      /* A phone shows one screen at a time: the list, or the chat with a back arrow. */
      .client{display:block;height:100%;min-height:0}.main{height:100%}
      .side{display:none;position:absolute;inset:0;z-index:12;width:100%;border-right:0}
      .client.nav-open .side{display:flex}
      .mobile-nav{display:grid!important}.top{padding-left:6px;gap:8px}.quick-mode{max-width:96px;padding-left:8px}.grid{grid-template-columns:1fr}
      .msg{grid-template-columns:28px minmax(0,84%)}.msg.mine{grid-template-columns:minmax(0,84%)}.msg .avatar{width:28px;height:28px}
      .log{padding:10px 10px 8px}.destructive-action{display:none}
      /* Long-press opens the message menu on a phone; a row of buttons under every bubble is noise. */
      .msg-actions{display:none}
      .intro{margin-bottom:16px}.panel{padding-left:12px;padding-right:12px}
      /* No room for a rail: the categories become a scrolling strip above the panel. */
      .settings{inset:var(--bar) 0 0;grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}
      .settings-nav{flex-direction:row;align-items:center;gap:4px;padding:8px;overflow-x:auto;overflow-y:hidden;border-bottom:1px solid var(--line)}
      .nav-cat,.nav-sep,.nav-row.close{display:none}
      .nav-row{flex:0 0 auto;padding:7px 12px;border-radius:999px}
      .pfp-row{grid-template-columns:64px minmax(0,1fr)}.pfp{width:64px;height:64px}
      .call-caption{max-width:100%}
    }
    /* She is ringing you. A notification, not a screen: it floats over whatever you
       were doing, rings for a while, and either you pick up or it stops. */
    .incoming { position:absolute; top:14px; left:50%; transform:translateX(-50%); z-index:70; display:flex; align-items:center; gap:12px;
      padding:10px 12px 10px 10px; border-radius:20px; background:var(--side); border:1px solid var(--line); box-shadow:0 14px 40px rgba(0,0,0,.35);
      animation:chat-rise .25s var(--oppai-ease-standard,cubic-bezier(.2,0,0,1)) both; max-width:calc(100% - 28px); }
    .incoming .avatar { width:46px; height:46px; flex:0 0 46px; border-radius:50%; overflow:hidden; display:grid; place-items:center; animation:call-ring 1.3s ease-out infinite; }
    @keyframes call-ring { 0% { box-shadow:0 0 0 0 color-mix(in srgb,var(--accent) 60%,transparent); } 100% { box-shadow:0 0 0 14px transparent; } }
    .incoming-copy { display:grid; gap:1px; min-width:0; }
    .incoming-copy strong { font-size:14px; }
    .incoming-copy span { font-size:12px; color:var(--muted); }
    .incoming-btn { width:42px; height:42px; flex:0 0 42px; border:0; border-radius:50%; display:grid; place-items:center; cursor:pointer; color:#fff; }
    .incoming-btn.yes { background:#2fb35a; animation:call-nudge 1.3s ease-in-out infinite; }
    .incoming-btn.no { background:var(--md-sys-color-error); color:var(--md-sys-color-on-error,#fff); }
    @keyframes call-nudge { 0%,100% { transform:rotate(0); } 15% { transform:rotate(-12deg); } 30% { transform:rotate(10deg); } 45% { transform:rotate(0); } }

    /* ── video call ──────────────────────────────────────────────────────── */
    /* Covers the whole client. The room she is in fills the frame, she stands in it,
       and everything else — who, how long, how she feels, what was said — is laid
       over it in the thinnest chrome that still reads. */
    .call { position:absolute; inset:0; z-index:60; display:grid; grid-template-rows:minmax(0,1fr) auto; grid-template-columns:minmax(0,1fr);
      background:#000; color:#fff; animation:chat-fade .2s ease both; }
    .call-scene { position:relative; min-width:0; min-height:0; overflow:hidden; isolation:isolate; }
    .call-bg { position:absolute; inset:-2%; background-size:cover; background-position:center; transform:scale(1.02);
      transition:background-image .4s ease, filter .4s ease; }
    .call-bg.plain { background:radial-gradient(120% 90% at 50% 12%,color-mix(in srgb,var(--accent) 30%,transparent),transparent 68%),
      linear-gradient(180deg,#1a1620,#0b0a0d); }
    .call-bg.blurred { filter:blur(14px) saturate(1.1) brightness(.85); }
    .call-veil { position:absolute; inset:0; background:linear-gradient(to bottom,rgba(0,0,0,.55),transparent 22%,transparent 62%,rgba(0,0,0,.6)); pointer-events:none; }
    /* Same two-layer arrangement as the stage: the hold breathes, the sprite reacts. */
    /* The hold's one row is sized 1fr rather than auto. That is what makes the
       sprite's percentage max-height mean anything: a grid item's percentage
       resolves against its grid area, and an auto row is indefinite, so
       "max-height:100%" was being treated as none — which is why she overflowed the
       scene and stood far too close on every screen. */
    .call-hold { position:absolute; inset:0; display:grid; grid-template-rows:minmax(0,1fr); grid-template-columns:minmax(0,1fr);
      place-items:end center; transform-origin:50% 100%; padding-top:52px; box-sizing:border-box; }
    .call-sprite { max-height:100%; max-width:min(100%,720px); object-fit:contain; object-position:bottom center; transform-origin:50% 100%;
      filter:drop-shadow(0 14px 26px rgba(0,0,0,.5)); animation:call-pose .32s var(--oppai-ease-standard,cubic-bezier(.2,0,0,1)) both; }
    @keyframes call-pose { from { opacity:0; transform:translateY(10px) scale(.99); } }
    .call-top { position:absolute; top:0; left:0; right:0; z-index:2; display:flex; align-items:center; gap:10px; padding:12px 14px; }
    .call-who { display:flex; align-items:center; gap:10px; padding:6px 12px 6px 6px; border-radius:999px; background:rgba(0,0,0,.42); backdrop-filter:blur(8px); }
    .call-who .avatar { width:32px; height:32px; flex:0 0 32px; border-radius:50%; overflow:hidden; display:grid; place-items:center; font-size:12px; }
    .call-who strong { font-size:14px; display:block; line-height:1.15; }
    .call-who span { font-size:11px; opacity:.8; display:flex; align-items:center; gap:5px; }
    .call-live { width:7px; height:7px; border-radius:50%; background:#f04747; animation:call-blink 1.6s ease-in-out infinite; }
    @keyframes call-blink { 50% { opacity:.25; } }
    .call-mood { margin-left:auto; display:flex; align-items:center; gap:7px; padding:6px 11px; border-radius:999px;
      background:rgba(0,0,0,.42); backdrop-filter:blur(8px); font-size:12px; font-weight:650; text-transform:capitalize; }
    .call-mood .material-symbols-rounded { font-size:16px; }
    .call-doing { padding-left:7px; border-left:1px solid rgba(255,255,255,.22); opacity:.85; font-weight:600; }
    .call-place { font-size:11px; opacity:.85; font-weight:500; text-transform:none; padding-left:7px; border-left:1px solid rgba(255,255,255,.22); }
    /* Subtitles: the last few lines, hers and yours, newest at the bottom and
       brightest, older ones dimmer above it. Yours are tinted so a glance tells who
       said what without a name on each. */
    .call-captions { position:absolute; left:0; right:0; bottom:12px; z-index:2; display:grid; gap:6px; justify-items:center; padding:0 14px; pointer-events:none; }
    .call-caption { max-width:min(680px,92%); margin:0; padding:9px 14px; border-radius:14px; background:rgba(0,0,0,.56); backdrop-filter:blur(6px);
      font-size:15px; line-height:1.4; white-space:pre-wrap; overflow-wrap:anywhere; animation:chat-rise .25s var(--oppai-ease-standard,cubic-bezier(.2,0,0,1)) both; }
    .call-caption.older { opacity:.62; font-size:13px; }
    .call-caption.mine { background:color-mix(in srgb,var(--accent) 24%,rgba(0,0,0,.72)); }
    .call-caption .speech { color:color-mix(in srgb,var(--accent) 24%,#fff); }
    .call-caption.mine .speech { color:#fff; }
    .call-caption .action { color:rgba(255,255,255,.82); }
    .call-caption.typing { padding:11px 16px; }
    .call-caption.typing .dots i { background:rgba(255,255,255,.8); }
    /* The scene picker: a tray over the bar with the rooms she can be in, plus the plain
       stage, plus letting her choose. */
    .call-tray { position:absolute; right:12px; bottom:76px; z-index:3; width:min(420px,calc(100% - 24px)); padding:12px; border-radius:16px; background:rgba(14,14,18,.94); backdrop-filter:blur(10px);
      box-shadow:0 14px 40px rgba(0,0,0,.5); animation:chat-rise .18s var(--oppai-ease-standard,cubic-bezier(.2,0,0,1)) both; }
    .call-tray h4 { margin:0 0 8px; font-size: 13px; font-weight:650; color:rgba(255,255,255,.7); }
    .call-scenes { display:grid; grid-template-columns:repeat(auto-fill,minmax(96px,1fr)); gap:8px; max-height:240px; overflow:auto; }
    .call-scene-btn { position:relative; aspect-ratio:16/10; border:2px solid transparent; border-radius:10px; overflow:hidden; background:#26242c; padding:0; cursor:pointer; color:#fff; display:grid; }
    .call-scene-btn img { width:100%; height:100%; object-fit:cover; grid-area:1/1; }
    .call-scene-btn .scene-name { grid-area:1/1; align-self:end; padding:14px 6px 5px; font-size:11px; text-align:left; background:linear-gradient(to top,rgba(0,0,0,.8),transparent); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .call-scene-btn .scene-icon { grid-area:1/1; place-self:center; font-size:26px; opacity:.7; }
    .call-scene-btn.on { border-color:var(--accent); }
    .call-tray p { margin:8px 0 0; font-size:12px; color:rgba(255,255,255,.6); }
    .call-tray p a { color:var(--accent); cursor:pointer; }
    .call-bar { display:flex; align-items:center; gap:8px; min-width:0; padding:10px 14px; background:#0c0c10; }
    .call-input { flex:1; width:0; min-width:0; border:0; border-radius:999px; padding:11px 16px; background:rgba(255,255,255,.1); color:#fff; }
    .call-input::placeholder { color:rgba(255,255,255,.5); }
    .call-input:focus { outline:2px solid var(--accent); outline-offset:-2px; }
    .call-btn { width:44px; height:44px; flex:0 0 44px; border:0; border-radius:50%; background:rgba(255,255,255,.1); color:#fff;
      display:grid; place-items:center; cursor:pointer; transition:background .12s ease; }
    .call-btn:hover:not(:disabled) { background:rgba(255,255,255,.2); }
    .call-btn.on { background:color-mix(in srgb,var(--accent) 80%,#000); }
    .call-btn:disabled { opacity:.45; cursor:default; }
    .call-btn.send { background:var(--accent); color:var(--on-accent); }
    .call-btn.end { background:#e5484d; color:#fff; }
    .call-note { position:absolute; top:64px; left:50%; transform:translateX(-50%); z-index:3; padding:6px 12px; border-radius:999px; background:rgba(0,0,0,.6); font-size:12px; animation:chat-rise .2s ease both; }
    @media (max-width:640px) { .call-mood .call-place,.call-mood .call-doing { display:none; } .call-btn.captions { display:none; } }
    /* On a screen with the room for it the call is the screen: she and her room take
       the main pane and the conversation moves into a sidebar on the right — the same
       log, composer and attachments as before, so nothing is lost by picking up. The
       chat list and the portrait column step aside; the call bar keeps only what the
       sidebar does not already do. Narrower than this it stays a full-screen overlay
       with subtitles and its own input, since there is no room for both. */
    @media (min-width:901px) {
      .client.in-call { grid-template-columns:minmax(0,1fr) var(--call-side-w); }
      .client.in-call .side,.client.in-call .stage,.client.in-call .hero,.client.in-call .mobile-nav { display:none; }
      .client.in-call .call { position:relative; inset:auto; order:-1; z-index:auto; min-height:0; animation:none; }
      .client.in-call .main { border-left:1px solid var(--line); }
      .client.in-call .call-input,.client.in-call .call-btn.send { display:none; }
      /* The log is right there: the subtitles keep only her latest line, under her. */
      .client.in-call .call-caption.older,.client.in-call .call-caption.mine { display:none; }
      .client.in-call .call-bar { justify-content:center; }
      /* On a desktop the call fills a large window, and a sprite scaled to its full
         height was a woman standing far too close to the camera. She is framed at a
         conversational distance instead: about four fifths of the room, with air
         above her and room either side, the way a webcam actually frames a person. */
      .client.in-call .call-hold { padding-top:72px; }
      .client.in-call .call-sprite { max-height:min(82%,900px); max-width:min(50%,600px); }
      .client.in-call .msg { grid-template-columns:28px minmax(0,88%); }
      .client.in-call .msg.mine { grid-template-columns:minmax(0,88%); }
      .client.in-call .msg .avatar { width:28px; height:28px; }
      .client.in-call .log { padding:10px 12px 8px; }
      .client.in-call .destructive-action { display:none; }
      /* Settings opened from the sidebar get the phone treatment: no room for a rail. */
      .client.in-call .settings { grid-template-columns:minmax(0,1fr); grid-template-rows:auto minmax(0,1fr); }
      .client.in-call .settings-nav { flex-direction:row; align-items:center; gap:4px; padding:8px; overflow-x:auto; overflow-y:hidden; border-bottom:1px solid var(--line); }
      .client.in-call .nav-cat,.client.in-call .nav-sep,.client.in-call .nav-row.close { display:none; }
      .client.in-call .nav-row { flex:0 0 auto; padding:7px 12px; border-radius:999px; }
    }
    /* A linked title in the prose. Underlined the way a link is, in the accent on her
       side and in the bubble's own ink on yours. */
    .inline-link { color:var(--accent); text-decoration:underline; text-decoration-style:dotted; text-decoration-thickness:1.5px; text-underline-offset:3px; cursor:pointer; font-weight:600; }
    .inline-link:hover { text-decoration-style:solid; }
    .msg.mine .inline-link,.call-caption .inline-link { color:inherit; }
    @media (prefers-reduced-motion:reduce) { .call,.call-sprite { animation:none; } }
  `,Et,Qt];b([j({attribute:!1})],g.prototype,"user",2);b([j({attribute:!1})],g.prototype,"startInSettings",2);b([p()],g.prototype,"status",2);b([p()],g.prototype,"workspace",2);b([p()],g.prototype,"characterID",2);b([p()],g.prototype,"conversationID",2);b([p()],g.prototype,"draft",2);b([p()],g.prototype,"busy",2);b([p()],g.prototype,"loading",2);b([p()],g.prototype,"workspaceLoaded",2);b([p()],g.prototype,"loadError",2);b([p()],g.prototype,"settingsOpen",2);b([p()],g.prototype,"speakOn",2);b([p()],g.prototype,"editorTab",2);b([p()],g.prototype,"outfits",2);b([p()],g.prototype,"activities",2);b([p()],g.prototype,"notice",2);b([p()],g.prototype,"noticeError",2);b([p()],g.prototype,"imageTags",2);b([p()],g.prototype,"memories",2);b([p()],g.prototype,"memoryKinds",2);b([p()],g.prototype,"memoryLimit",2);b([p()],g.prototype,"memoryDraft",2);b([p()],g.prototype,"editingMemory",2);b([p()],g.prototype,"memoryDraftEdit",2);b([p()],g.prototype,"memoryKindEdit",2);b([p()],g.prototype,"autoState",2);b([p()],g.prototype,"wants",2);b([p()],g.prototype,"journal",2);b([p()],g.prototype,"reflecting",2);b([p()],g.prototype,"identity",2);b([p()],g.prototype,"pendingLink",2);b([p()],g.prototype,"discord",2);b([p()],g.prototype,"discordPlaces",2);b([p()],g.prototype,"discordToken",2);b([p()],g.prototype,"discordUserDraft",2);b([p()],g.prototype,"bond",2);b([p()],g.prototype,"models",2);b([p()],g.prototype,"modelChoice",2);b([p()],g.prototype,"modelBusy",2);b([p()],g.prototype,"backend",2);b([p()],g.prototype,"loadArgs",2);b([p()],g.prototype,"loadExtra",2);b([p()],g.prototype,"loadSettings",2);b([p()],g.prototype,"loraPicks",2);b([p()],g.prototype,"cardTokens",2);b([p()],g.prototype,"deleteTarget",2);b([p()],g.prototype,"deleteConfirm",2);b([p()],g.prototype,"deletePermanent",2);b([p()],g.prototype,"deleteError",2);b([p()],g.prototype,"mobileNavOpen",2);b([p()],g.prototype,"chatSearch",2);b([p()],g.prototype,"pickerOpen",2);b([p()],g.prototype,"expressionPacks",2);b([p()],g.prototype,"expressionDefaults",2);b([p()],g.prototype,"expressionsBusy",2);b([p()],g.prototype,"chubOpen",2);b([p()],g.prototype,"chubImporting",2);b([p()],g.prototype,"chubAdded",2);b([p()],g.prototype,"earlierOpen",2);b([p()],g.prototype,"captureTurns",2);b([p()],g.prototype,"cardDrop",2);b([p()],g.prototype,"cardNote",2);b([p()],g.prototype,"autopilot",2);b([p()],g.prototype,"autoPaused",2);b([p()],g.prototype,"autoTurns",2);b([p()],g.prototype,"stageOpen",2);b([p()],g.prototype,"stageWidth",2);b([p()],g.prototype,"stageDragging",2);b([p()],g.prototype,"pendingPhoto",2);b([p()],g.prototype,"typingPhase",2);b([p()],g.prototype,"callGreeting",2);b([p()],g.prototype,"talking",2);b([p()],g.prototype,"making",2);b([p()],g.prototype,"callOpen",2);b([p()],g.prototype,"callSeconds",2);b([p()],g.prototype,"incomingCall",2);b([p()],g.prototype,"backgrounds",2);b([p()],g.prototype,"stickers",2);b([p()],g.prototype,"live2d",2);b([p()],g.prototype,"defaultBackground",2);b([p()],g.prototype,"scenePickerOpen",2);b([p()],g.prototype,"callCaptions",2);b([p()],g.prototype,"replyTarget",2);b([p()],g.prototype,"reactionPicker",2);b([p()],g.prototype,"snapOpen",2);b([p()],g.prototype,"weightTagDraft",2);b([p()],g.prototype,"pendingItems",2);b([p()],g.prototype,"picker",2);b([ot(".log")],g.prototype,"log",2);b([ot(".composer textarea")],g.prototype,"composer",2);b([p()],g.prototype,"lastSampling",2);b([p()],g.prototype,"imageSubject",2);b([p()],g.prototype,"libbyShipped",2);b([p()],g.prototype,"pictureOpen",2);b([p()],g.prototype,"stories",2);b([p()],g.prototype,"storyAt",2);b([p()],g.prototype,"storyReply",2);g=b([K("oppai-chat")],g);export{g as OppaiChat};
