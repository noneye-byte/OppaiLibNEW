import{i as O,q as W,r as te,v as d,a as K,e as f,m as $,aw as Se,ax as Le,A as l,b as s,ay as B,az as j,aA as Ae,aB as Re,t as q,w as z,al as ne,aC as Te,aD as J,aE as Me,aF as Pe,aG as re,aH as Be,aI as le,E as Ie,aJ as Ne,aK as Oe,aL as ze,aM as De,aN as _e,aO as Ue,aP as Fe,aQ as Ge,aR as Ve,aS as We,aT as Ke,aU as qe,aV as de}from"./index--GQe8Eyy.js";import{r as He,p as Ye}from"./passkeys-Dsxy8Mlo.js";import{k as je,h as Je,i as ce,l as F,n as pe,o as Qe,S as he}from"./model-manage-B7yMYFOX.js";import{readYouPref as ue,youIsStale as Xe,storedYou as Ze,youCss as et,hexFromCss as tt,YOU_SEEDS as fe,youPreview as Q,YOU_STYLES as st}from"./material-you-IIzUs42t.js";const it=160,at=220;function ot(e){var u;const t=e.trim();if(t.length<=it)return t?[t]:[];const i=((u=t.match(/[^.!?…\n]+(?:[.!?…]+["”')]*|\n|$)/g))==null?void 0:u.map(g=>g.trim()).filter(Boolean))??[t],[a,...n]=i,r=[a];let o="";for(const g of n)o&&o.length+g.length+1>at&&(r.push(o),o=""),o=o?`${o} ${g}`:g;return o&&r.push(o),r}const be="oppai_libby_speak";function Gt(){try{return localStorage.getItem(be)==="1"}catch{return!1}}function Vt(e){try{localStorage.setItem(be,e?"1":"0")}catch{}e||we(),window.dispatchEvent(new CustomEvent("oppai-libby-speak",{detail:{on:e}}))}let P=null,ve=0;async function ye(e=!1){if(!e&&P&&Date.now()-ve<6e4)return P;try{const t=await fetch("/api/tts/status",{credentials:"same-origin"});if(!t.ok)throw new Error(String(t.status));P=await t.json(),ve=Date.now()}catch{P=null}return P}const G=[];let A=null,X=!1,T=0,Z=Promise.resolve();function nt(e,t=0){const i=ot(e);if(!i.length)return Promise.resolve();const a=T,n=i.map(r=>new Promise(o=>{const u=Z.then(()=>a===T?dt(r,t):null);Z=u.catch(()=>null),G.push({text:r,heat:t,audio:u,done:o})}));return rt(),Promise.all(n).then(()=>{})}let ee=!1;function se(e){ee!==e&&(ee=e,window.dispatchEvent(new CustomEvent("oppai-libby-speaking",{detail:{on:e}})))}function Wt(){return ee}function we(){var e;se(!1),T++,Z=Promise.resolve();for(const t of G.splice(0))t.done();A&&(A.pause(),A.src="",A=null);try{(e=window.speechSynthesis)==null||e.cancel()}catch{}}async function rt(){if(!X){X=!0;try{for(;G.length;){const e=G.shift(),t=T;try{await lt(e,t)}catch{}finally{e.done()}}}finally{X=!1,se(!1)}}}async function lt(e,t){const i=await e.audio.catch(()=>null);if(t===T){if(se(!0),i){await ct(i,t);return}await pt(e.text,t)}}async function dt(e,t){const i=await ye();if(i&&!i.engine)return null;try{const a=await fetch("/api/tts/speak",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:e,heat:t||void 0})});return a.status===503?(P=null,null):a.ok?await a.blob():null}catch{return null}}function ct(e,t){return new Promise(i=>{const a=URL.createObjectURL(e),n=new Audio(a);A=n;const r=()=>{A===n&&(A=null),URL.revokeObjectURL(a),i()};n.addEventListener("ended",r,{once:!0}),n.addEventListener("error",r,{once:!0}),window.dispatchEvent(new CustomEvent("oppai-libby-voice",{detail:{audio:n}})),n.play().catch(()=>{r()}),t!==T&&r()})}function pt(e,t){const i=window.speechSynthesis;return!i||typeof SpeechSynthesisUtterance>"u"?Promise.resolve():new Promise(a=>{const n=new SpeechSynthesisUtterance(e),r=ht(i.getVoices());if(r&&(n.voice=r),n.rate=1.02,n.pitch=1.05,n.onend=()=>a(),n.onerror=()=>a(),t!==T){a();return}i.speak(n)})}function ht(e){const t=e.filter(n=>/^en/i.test(n.lang)),i=t.length?t:e,a=n=>{let r=0;const o=n.name.toLowerCase();return/natural|neural|premium|enhanced/.test(o)&&(r+=4),/female|woman|aria|jenny|samantha|zira|karen|moira|tessa|fiona|libby|sonia|ava|allison|susan|emma/.test(o)&&(r+=3),/google/.test(o)&&(r+=1),n.default&&(r+=1),r};return[...i].sort((n,r)=>a(r)-a(n))[0]}const ie=O`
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
`;var ut=Object.defineProperty,ft=Object.getOwnPropertyDescriptor,E=(e,t,i,a)=>{for(var n=a>1?void 0:a?ft(t,i):t,r=e.length-1,o;r>=0;r--)(o=e[r])&&(n=(a?o(t,i,n):o(n))||n);return a&&n&&ut(t,i,n),n};const vt={itch:"itch.io",f95:"F95zone"},gt=4e3;let k=class extends K{constructor(){super(...arguments),this.status=null,this.keys=null,this.loadError="",this.link="",this.linkExpires=0,this.linking=!1,this.busy={},this.removals=null,this.timer=null,this.linkIssuedAt=0}connectedCallback(){super.connectedCallback(),this.refresh(),this.loadKeys(),this.timer=window.setInterval(()=>void this.refresh(),gt)}disconnectedCallback(){super.disconnectedCallback(),this.timer!=null&&clearInterval(this.timer),this.timer=null}async refresh(){try{this.status=await f.launchyStatus(),this.loadError=""}catch(e){this.loadError=e.message}if(this.removals=await f.launchyRemovals().catch(()=>this.removals),this.link)if(Date.now()/1e3>this.linkExpires)this.link="";else{await this.loadKeys();const e=(this.keys??[]).find(t=>t.createdAt>=this.linkIssuedAt);e&&(this.link="",$(`Launchy on ${e.name} is linked.`))}}async letRemovalsBack(){this.busy={...this.busy,removals:!0};try{await f.forgetLaunchyRemovals(),this.removals={removed:0,declined:0},$("They'll come back with the next sync.")}catch(e){$(`Couldn't do that: ${e.message}`,"error")}finally{this.busy={...this.busy,removals:!1}}}async loadKeys(){try{this.keys=(await f.launchyKeys()).items}catch(e){this.loadError=e.message}}async makeLink(){this.linking=!0;try{const{code:e,expiresAt:t}=await f.launchyPairing();this.linkIssuedAt=Math.floor(Date.now()/1e3)-5,this.link=Se(location.origin,e),this.linkExpires=t,window.location.assign(this.link)}catch(e){$(e.message,"error")}finally{this.linking=!1}}async copyLink(e){var i;const t=(i=e.currentTarget.parentElement)==null?void 0:i.querySelector("input");try{await navigator.clipboard.writeText(this.link),$("Copied the link.")}catch{t==null||t.select(),$("Press Ctrl+C to copy the selected link.")}}async revoke(e){if(confirm(`Unlink Launchy on ${e.name}? It stops syncing until it is linked again.`))try{await f.revokeLaunchyKey(e.id),await this.loadKeys()}catch(t){$(t.message,"error")}}async run(e,t,i){this.busy={...this.busy,[e]:!0};try{const a=await f.launchyRequest(t),n=await Le(f.launchyRequestStatus,a.id,{timeout:t.action==="sync"?18e4:6e4});n.status==="done"?$(n.message||i):$(n.error||"Launchy could not do that.","error")}catch(a){$(a.message,"error")}finally{this.busy={...this.busy,[e]:!1},this.refresh()}}render(){return s`
      ${this.loadError?s`<div class="banner error"><span class="material-symbols-rounded" style="font-size:18px;">error</span>${this.loadError}</div>`:l}
      ${this.renderLink()}
      ${this.renderPC()}
      ${this.renderRunning()}
      ${this.renderDownloads()}
    `}renderLink(){const e=this.keys??[];return s`
      <section class="card">
        <h3>Link</h3>
        <p class="card-sub">
          Linked, Launchy keeps its games and this library in step, backs saves up here, and lets
          you start, close and download games on the PC from OppaiLib. F95zone is read through it
          too. Open this page on the PC and press the button; Launchy asks there before it links.
        </p>
        <div class="field">
          <div class="field-text">
            <div class="field-label">${e.length?"Link another PC, or this one again":"Link Launchy"}</div>
            <div class="field-help">The link works once, for ten minutes. Linking a PC again replaces its old key.</div>
          </div>
          <button class="btn-primary" ?disabled=${this.linking} @click=${()=>void this.makeLink()}>
            <span class="material-symbols-rounded">link</span>${this.linking?"Making a link…":"Link Launchy"}
          </button>
        </div>
        ${this.link?s`<div class="linkbox">
              <input readonly .value=${this.link} @focus=${t=>t.target.select()} />
              <a class="btn-inline" href=${this.link}><span class="material-symbols-rounded">open_in_new</span>Open Launchy</a>
              <button class="btn-inline" @click=${t=>void this.copyLink(t)}>
                <span class="material-symbols-rounded">content_copy</span>Copy
              </button>
              <div class="field-help" style="flex-basis:100%;">
                Nothing happened? Launchy 0.5 or newer registers the link when it is installed — or paste it
                into Launchy under Settings → OppaiLib.
              </div>
            </div>`:l}
        ${e.map(t=>s`<div class="field">
            <span class="material-symbols-rounded" style="font-size:18px; color:var(--oppai-text-muted);">key</span>
            <div class="field-text">
              <div class="field-label">${t.name}</div>
              <div class="field-help">
                Key …${t.hint} · linked ${new Date(t.createdAt*1e3).toLocaleDateString()} ·
                ${t.lastUsedAt?`last used ${B(t.lastUsedAt)}`:"not used yet"}
              </div>
            </div>
            <button class="btn-inline" @click=${()=>void this.revoke(t)}>
              <span class="material-symbols-rounded">link_off</span>Unlink
            </button>
          </div>`)}
      </section>
    `}renderPC(){var i,a,n,r;const e=this.status;if(!e)return l;const t=!!e.reportedAt;return s`
      <section class="card">
        <h3>The PC</h3>
        <div class="field">
          <span class="dot ${e.connected?"on":""}"></span>
          <div class="field-text">
            <div class="field-label">${e.connected?`Launchy is running on ${e.name||"the PC"}`:"Launchy is offline"}</div>
            <div class="field-help">
              ${e.version?`Version ${e.version} · `:""}${e.lastSeen?`last checked in ${B(e.lastSeen)}`:"It hasn't checked in yet"}
              ${e.connected&&!t?s` · <span class="warn">an older Launchy — update it to control it from here</span>`:l}
            </div>
          </div>
          ${j(e,"sync")?s`<button class="btn-inline" ?disabled=${this.busy.sync||((i=e.sync)==null?void 0:i.running)}
                @click=${()=>void this.run("sync",{action:"sync"},"Synced.")}>
                <span class="material-symbols-rounded">sync</span>${this.busy.sync||(a=e.sync)!=null&&a.running?"Syncing…":"Sync now"}
              </button>`:l}
        </div>
        ${(n=e.sync)!=null&&n.lastSync||(r=e.sync)!=null&&r.lastError?s`<div class="field"><div class="field-text">
              <div class="field-label">Library sync</div>
              <div class="field-help">
                ${e.sync.lastSync?`Last synced ${B(e.sync.lastSync)}`:"Not synced yet"}
                ${e.sync.lastError?s` · <span class="warn">${e.sync.lastError}</span>`:l}
              </div>
            </div></div>`:l}
        ${this.renderRemovals()}
        ${(e.accounts??[]).map(o=>s`<div class="field">
            <span class="dot ${o.challenged?"bad":o.signedIn?"on":""}"></span>
            <div class="field-text">
              <div class="field-label">${vt[o.site]??o.site}</div>
              <div class="field-help">
                ${o.challenged?s`<span class="warn">Wants a person to prove they are one — press Verify next to it in Launchy on the PC.</span>`:o.signedIn?`Signed in${o.user?` as ${o.user}`:""} in Launchy`:"Not signed in in Launchy — sign in there, under Settings → Accounts"}
              </div>
            </div>
          </div>`)}
      </section>
    `}renderRemovals(){const e=this.removals;if(!e||!e.removed&&!e.declined)return l;const t=[e.removed?`${e.removed} deleted here`:"",e.declined?`${e.declined} removed from Launchy`:""].filter(Boolean);return s`<div class="field">
      <div class="field-text">
        <div class="field-label">Kept out of the sync</div>
        <div class="field-help">${t.join(" · ")} — the sync won't bring ${e.removed+e.declined===1?"it":"them"} back</div>
      </div>
      <button class="btn-inline" ?disabled=${this.busy.removals} @click=${()=>void this.letRemovalsBack()}>
        <span class="material-symbols-rounded">undo</span>Let them back
      </button>
    </div>`}renderRunning(){const e=this.status;if(!(e!=null&&e.connected)||!e.reportedAt)return l;const t=e.sessions??[];return s`
      <section class="card">
        <h3>Running</h3>
        ${t.length===0?s`<div class="card-sub">Nothing is running on the PC.</div>`:l}
        ${t.map(i=>{const a=`stop:${i.gameId}`;return s`<div class="field">
            <div class="field-text">
              <div class="field-label">${i.title||"A game"}</div>
              <div class="field-help">Started ${B(i.startedAt)}</div>
            </div>
            ${j(e,"stop")?s`<button class="btn-inline" ?disabled=${this.busy[a]}
                  @click=${()=>{confirm(`Close ${i.title||"this game"} on the PC? Anything unsaved in it is lost.`)&&this.run(a,{action:"stop",gameId:i.gameId},"Closed.")}}>
                  <span class="material-symbols-rounded">stop_circle</span>${this.busy[a]?"Closing…":"Close"}
                </button>`:l}
          </div>`})}
      </section>
    `}renderDownloads(){const e=this.status;if(!(e!=null&&e.connected)||!e.reportedAt)return l;const t=e.downloads??[];return t.length?s`
      <section class="card">
        <h3>Downloads on the PC</h3>
        ${t.map(i=>{const a=`cancel:${i.id}`;return s`<div class="field">
            <div class="field-text">
              <div class="field-label">${i.title}${i.label?s` <span class="field-help">· ${i.label}</span>`:l}</div>
              <div class="field-help">
                ${Ae[i.status]??i.status}${i.message?` — ${i.message}`:""}
              </div>
            </div>
            ${Re(i)&&j(e,"download")?s`<button class="btn-inline" ?disabled=${this.busy[a]}
                  @click=${()=>void this.run(a,{action:"cancel-download",downloadId:i.id},"Cancelled.")}>
                  <span class="material-symbols-rounded">close</span>Cancel
                </button>`:l}
          </div>`})}
      </section>
    `:l}};k.styles=[W,te,ie,O`
      .linkbox {
        display: flex; gap: 8px; align-items: center; flex-wrap: wrap;
        margin: 0 0 14px; padding: 12px; border-radius: 14px; background: var(--oppai-surface-2);
      }
      .linkbox input { flex: 1; min-width: 200px; background: var(--oppai-surface); font-size: 13px; }
      .linkbox .field-help { flex-basis: 100%; }
    `];E([d()],k.prototype,"status",2);E([d()],k.prototype,"keys",2);E([d()],k.prototype,"loadError",2);E([d()],k.prototype,"link",2);E([d()],k.prototype,"linkExpires",2);E([d()],k.prototype,"linking",2);E([d()],k.prototype,"busy",2);E([d()],k.prototype,"removals",2);k=E([q("oppai-launchy-panel")],k);var mt=Object.defineProperty,bt=Object.getOwnPropertyDescriptor,L=(e,t,i,a)=>{for(var n=a>1?void 0:a?bt(t,i):t,r=e.length-1,o;r>=0;r--)(o=e[r])&&(n=(a?o(t,i,n):o(n))||n);return a&&n&&mt(t,i,n),n};let x=class extends K{constructor(){super(...arguments),this.keys=null,this.tools=[],this.error="",this.name="",this.making=!1,this.fresh="",this.copied=""}connectedCallback(){super.connectedCallback(),this.load()}get endpoint(){return`${location.origin}/api/mcp`}async load(){try{const e=await f.mcpKeys();this.keys=e.items??[],this.tools=e.tools??[],this.error=""}catch(e){this.error=e.message,this.keys=[]}}async make(){this.making=!0;try{const e=await f.createMcpKey(this.name.trim());this.fresh=e.key,this.name="",await this.load()}catch(e){this.error=e.message}finally{this.making=!1}}async revoke(e){if(window.confirm(`Revoke the key for “${e.name}”? It stops working at once.`))try{await f.revokeMcpKey(e.id),await this.load()}catch(t){this.error=t.message}}async copy(e,t){try{await navigator.clipboard.writeText(t),this.copied=e,window.setTimeout(()=>{this.copied===e&&(this.copied="")},1800)}catch{}}render(){const e=this.fresh||"<your key>",t=`claude mcp add --transport http oppailib ${this.endpoint} --header "Authorization: Bearer ${e}"`,i=JSON.stringify({mcpServers:{oppailib:{type:"http",url:this.endpoint,headers:{Authorization:`Bearer ${e}`}}}},null,2);return s`
      ${this.error?s`<div class="banner error"><span class="material-symbols-rounded" style="font-size:18px;">error</span>${this.error}</div>`:l}
      <section class="card">
        <h3>Library over MCP</h3>
        <p class="card-sub">Libby reads your shelves through these tools. Any other client that speaks the Model Context Protocol can too, with a key made here. A key opens this one endpoint and nothing else, and every tool only reads.</p>
        <div class="box">
          <code>${this.endpoint}</code>
          <button class="btn-inline" @click=${()=>void this.copy("url",this.endpoint)}><span class="material-symbols-rounded">content_copy</span>${this.copied==="url"?"Copied":"Copy"}</button>
        </div>
        ${this.tools.length?s`<div class="field"><div class="field-text"><div class="field-label">Tools</div>
          <div class="tools">${this.tools.map(a=>s`<code>${a}</code>`)}</div></div></div>`:l}
      </section>
      <section class="card">
        <h3>New key</h3>
        <div class="field">
          <input class="name" placeholder="What it's for, e.g. Claude Desktop" .value=${this.name}
            @input=${a=>this.name=a.target.value}
            @keydown=${a=>{a.key==="Enter"&&this.make()}}/>
          <button class="btn-primary" ?disabled=${this.making} @click=${()=>void this.make()}>${this.making?"Making…":"Make a key"}</button>
        </div>
        ${this.fresh?s`
          <div class="box fresh">
            <input readonly .value=${this.fresh} @focus=${a=>a.target.select()}/>
            <button class="btn-inline" @click=${()=>void this.copy("key",this.fresh)}><span class="material-symbols-rounded">content_copy</span>${this.copied==="key"?"Copied":"Copy"}</button>
          </div>
          <p class="field-help">This is the only time the key is shown. Keep it in the client's settings; if it's lost, revoke it and make another.</p>`:l}
        <div class="field"><div class="field-text">
          <div class="field-label">Claude Code</div>
          <pre>${t}</pre>
          <div class="field-label" style="margin-top:12px">A client configured with JSON</div>
          <pre>${i}</pre>
        </div></div>
      </section>
      <section class="card">
        <h3>Keys</h3>
        ${this.keys===null?s`<div class="card-sub">Loading…</div>`:this.keys.length===0?s`<div class="card-sub">No keys yet. Libby doesn't need one — she's inside.</div>`:this.keys.map(a=>s`<div class="field">
              <div class="field-text"><div class="field-label">${a.name}</div>
                <div class="field-help">…${a.hint} · made ${B(a.createdAt)}${a.lastUsedAt?s` · last used ${B(a.lastUsedAt)}`:" · never used"}</div></div>
              <button class="btn-inline" @click=${()=>void this.revoke(a)}><span class="material-symbols-rounded">delete</span>Revoke</button>
            </div>`)}
      </section>`}};x.styles=[W,te,ie,O`
      .box { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; margin: 0 0 14px; padding: 10px 10px 10px 14px;
        border-radius: 14px; background: var(--oppai-surface-2); }
      .box input, .box code, pre { flex: 1; min-width: 200px; font: 13px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
      pre { margin: 8px 0 0; padding: 12px 14px; border-radius: 12px; background: var(--oppai-surface-2); white-space: pre-wrap; word-break: break-all; }
      .box.fresh { border: 1px solid var(--oppai-primary); }
      .tools { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
      .tools code { font-size: 13px; padding: 4px 10px; border-radius: 8px; background: var(--oppai-surface-2); }
      .name { flex: 1; }
    `];L([d()],x.prototype,"keys",2);L([d()],x.prototype,"tools",2);L([d()],x.prototype,"error",2);L([d()],x.prototype,"name",2);L([d()],x.prototype,"making",2);L([d()],x.prototype,"fresh",2);L([d()],x.prototype,"copied",2);x=L([q("oppai-mcp-panel")],x);const ae=[{id:"checkpoints",label:"Checkpoints",one:"checkpoint"},{id:"loras",label:"LoRAs",one:"LoRA"},{id:"vae",label:"VAEs",one:"VAE"}],I=(e,t,i=`${t}s`)=>`${e} ${e===1?t:i}`;function yt(e){var t;return((t=ae.find(i=>i.id===e))==null?void 0:t.label)??e}function wt(e){return e.files>0}function $t(e,t){const i=[];if(e.files>0){const a=ae.filter(n=>e.byKind[n.id]).map(n=>I(e.byKind[n.id],n.one));i.push(`${a.join(", ")} to bring across, ${t(e.bytes)}.`)}else i.push("Nothing to bring across.");e.have>0&&i.push(`${I(e.have,"file")} already there.`),e.clashes>0&&i.push(`${I(e.clashes,"file")} there by the same name but a different size, left alone.`);for(const a of e.missing)i.push(`${yt(a)} are skipped: the other side has no folder for them.`);return i.join(" ")}function kt(e,t){return!e.free||e.bytes<=e.free?"":`That is more than the ${t(e.free)} free there. It only fits if both folders are on one disk, where files are linked and take no room.`}function xt(e){return e.bytes>0?Math.min(1,e.doneBytes/e.bytes):e.files>0?Math.min(1,e.done/e.files):1}function Ct(e){const t=`${e.from} to ${e.to}`;switch(e.state){case"running":return`${e.done} of ${I(e.files,"file")} from ${t}`;case"failed":return`${t} stopped at ${e.done} of ${I(e.files,"file")}: ${e.error??"something went wrong"}`;case"stopped":return`${t} stopped at ${e.done} of ${I(e.files,"file")}. Running it again carries on from there.`}const i=[e.linked?`${e.linked} linked, taking no room`:"",e.copied?`${e.copied} copied`:"",e.have?`${e.have} already there`:"",e.clashes?`${e.clashes} left alone, a different file by that name`:""].filter(Boolean).join(", ");return`${t} finished${i?`: ${i}`:""}. The originals are still where they were.`}var Et=Object.defineProperty,St=Object.getOwnPropertyDescriptor,C=(e,t,i,a)=>{for(var n=a>1?void 0:a?St(t,i):t,r=e.length-1,o;r>=0;r--)(o=e[r])&&(n=(a?o(t,i,n):o(n))||n);return a&&n&&Et(t,i,n),n};const Lt=2e3;let y=class extends K{constructor(){super(...arguments),this.canEdit=!1,this.places=[],this.job=null,this.from="models",this.to="comfy",this.kinds=new Set(["checkpoints","loras","vae"]),this.plan=null,this.busy=!1,this.error="",this.timer=0}connectedCallback(){super.connectedCallback(),this.load()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this.timer)}async load(){var e;try{const t=await f.modelTransfer();this.places=t.places,this.job=t.job,this.error="",window.clearTimeout(this.timer),((e=t.job)==null?void 0:e.state)==="running"&&(this.timer=window.setTimeout(()=>void this.load(),Lt))}catch(t){this.error=t.message}}place(e){return this.places.find(t=>t.id===e)}get request(){return{from:this.from,to:this.to,kinds:[...this.kinds]}}pick(e,t){var a;this[e]=t;const i=e==="from"?"to":"from";this[i]===t&&(this[i]=((a=this.places.find(n=>n.id!==t))==null?void 0:a.id)??this[i]),this.plan=null,this.error=""}toggleKind(e){const t=new Set(this.kinds);t.delete(e)||t.add(e),this.kinds=t,this.plan=null}async look(){this.busy=!0,this.error="";try{this.plan=await f.planModelTransfer(this.request)}catch(e){this.plan=null,this.error=e.message}finally{this.busy=!1}}async start(){this.busy=!0,this.error="";try{this.job=await f.startModelTransfer(this.request),this.plan=null,this.load()}catch(e){this.error=e.message}finally{this.busy=!1}}async stop(){try{await f.stopModelTransfer(),this.load()}catch(e){this.error=e.message}}renderSide(e,t){const i=this.place(this[e]),a=i?Object.values(i.dirs)[0]:"";return s`<label>${t}
      <select aria-label=${t} ?disabled=${!this.canEdit} .value=${this[e]}
        @change=${n=>this.pick(e,n.target.value)}>
        ${this.places.map(n=>s`<option value=${n.id} ?selected=${n.id===this[e]}>${n.label}</option>`)}
      </select>
      ${i!=null&&i.problem?s`<span class="dir bad">${i.problem}</span>`:s`<span class="dir">${a??""}</span>`}
    </label>`}render(){var n,r;const e=this.job,t=(e==null?void 0:e.state)==="running",i=!((n=this.place(this.from))!=null&&n.problem)&&!((r=this.place(this.to))!=null&&r.problem),a=this.plan?kt(this.plan,ne):"";return s`
      <div class="route">
        ${this.renderSide("from","From")}
        <span class="material-symbols-rounded">arrow_forward</span>
        ${this.renderSide("to","To")}
      </div>
      <div class="kinds" role="group" aria-label="What to transfer">
        ${ae.map(o=>s`<label><input type="checkbox" .checked=${this.kinds.has(o.id)} ?disabled=${!this.canEdit}
          @change=${()=>this.toggleKind(o.id)} />${o.label}</label>`)}
      </div>
      ${this.plan?s`<div class="note">${$t(this.plan,ne)}</div>`:l}
      ${a?s`<div class="note warn">${a}</div>`:l}
      ${this.error?s`<div class="note bad">${this.error}</div>`:l}
      ${t?s`<div class="bar"><span style=${`width:${Math.round(xt(e)*100)}%`}></span></div>`:l}
      ${e?s`<div class="note ${e.state==="failed"?"bad":""}" role="status">${Ct(e)}</div>`:l}
      ${t&&e.current?s`<div class="current">${e.current}</div>`:l}
      <div class="actions">
        ${t?s`<button @click=${()=>void this.stop()}><span class="material-symbols-rounded">stop_circle</span>Stop</button>`:s`
            <button ?disabled=${!this.canEdit||this.busy||!i||!this.kinds.size} @click=${()=>void this.look()}>
              <span class="material-symbols-rounded">swap_horiz</span>See what would move</button>
            ${this.plan&&wt(this.plan)?s`<button class="primary" ?disabled=${!this.canEdit||this.busy} @click=${()=>void this.start()}>
              <span class="material-symbols-rounded">drive_file_move</span>Transfer</button>`:l}`}
      </div>`}};y.styles=[W,O`
    :host { display: block; }
    .route { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 10px; }
    .route label { display: grid; gap: 4px; flex: 1 1 180px; min-width: 0; font-size: 12px; color: var(--oppai-text-muted); }
    .route .material-symbols-rounded { color: var(--oppai-text-muted); margin-top: 18px; }
    select { height: 38px; border-radius: 10px; border: 1px solid var(--oppai-border-strong); background: transparent; color: var(--oppai-text); font: inherit; font-size: 13px; padding: 0 8px; min-width: 0; width: 100%; }
    select option { background: var(--oppai-surface, #1b1512); color: var(--oppai-text); }
    .dir { font-size: 11.5px; color: var(--oppai-text-muted); overflow-wrap: anywhere; min-height: 15px; }
    .dir.bad { color: var(--oppai-error); }
    .kinds { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 12px; font-size: 13px; color: var(--oppai-text-dim); }
    .kinds label { display: inline-flex; align-items: center; gap: 6px; cursor: pointer; }
    .actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
    button { border: 1px solid var(--oppai-border-strong); border-radius: 10px; background: transparent; color: var(--oppai-text-dim); font: inherit; font-size: 13px; padding: 8px 12px; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; }
    button.primary { background: var(--oppai-primary); color: var(--oppai-on-primary); border-color: transparent; font-weight: 600; }
    button[disabled] { opacity: 0.5; cursor: default; }
    button .material-symbols-rounded { font-size: 17px; }
    .note { margin-top: 10px; font-size: 12.5px; line-height: 1.45; color: var(--oppai-text-dim); }
    .note.warn { color: var(--oppai-primary-bright); }
    .note.bad { color: var(--oppai-error); }
    .bar { height: 6px; border-radius: 3px; background: var(--oppai-border-strong); overflow: hidden; margin-top: 12px; }
    .bar span { display: block; height: 100%; background: var(--oppai-primary); transition: width 0.4s; }
    .current { font-size: 11.5px; color: var(--oppai-text-muted); margin-top: 4px; overflow-wrap: anywhere; }
  `];C([z({type:Boolean})],y.prototype,"canEdit",2);C([d()],y.prototype,"places",2);C([d()],y.prototype,"job",2);C([d()],y.prototype,"from",2);C([d()],y.prototype,"to",2);C([d()],y.prototype,"kinds",2);C([d()],y.prototype,"plan",2);C([d()],y.prototype,"busy",2);C([d()],y.prototype,"error",2);y=C([q("oppai-model-transfer")],y);const V=[{id:"BiRefNet_toonout",label:"ToonOut (anime)",help:"BiRefNet trained again on anime art, which she is: clean round hair and hands where the general models leave the backdrop in them. Downloads itself on first use."},{id:"VRMBG-3.0",label:"VRMBG-3.0 (video)",help:"Bria's video model, run on your card: each frame's cut follows the one before it, so her edge does not shimmer. It does not download itself — put its four files from huggingface.co/briaai/VRMBG-3.0 in ComfyUI/models/RMBG/VRMBG-3.0. Bria's licence is for non-commercial use."},{id:"BEN2",label:"BEN2",help:"A general model, good on hair and fine edges. Downloads itself on first use."},{id:"RMBG-2.0",label:"RMBG-2.0",help:"Bria's still-picture model, a frame at a time. Downloads itself on first use; its licence is for non-commercial use."},{id:"BiRefNet-HR-matting",label:"BiRefNet HR matting",help:"BiRefNet at high resolution, trained for soft edges. Slower and heavier on the card. Downloads itself on first use."},{id:"BiRefNet-general",label:"BiRefNet general",help:"The plain BiRefNet. Downloads itself on first use."}];function At(e){const t=V.find(i=>i.id===(e||V[0].id));return t?t.help:`"${e}" is not one of the models offered — pick one of these.`}const $e=[{id:"appearance",label:"Appearance",icon:"palette",group:"You",about:"Theme, colours and how comics are shown. Kept on this device."},{id:"account",label:"Account",icon:"account_circle",group:"You",about:"Your password and passkeys."},{id:"library",label:"Library",icon:"inventory_2",group:"Library",about:"How much there is, by kind."},{id:"scraping",label:"Import & scraping",icon:"travel_explore",group:"Library",server:!0,about:"How OppaiLib behaves toward the sites you save from."},{id:"ai",label:"Tagging & descriptions",icon:"smart_toy",group:"AI",server:!0,about:"What is written about your pictures, all of it on your own machines.",parts:[{id:"tagging",label:"Tagging"},{id:"describing",label:"Descriptions"}]},{id:"imagegen",label:"Image generation",icon:"auto_awesome",group:"AI",server:!0,about:"The generators behind Create and Libby's pictures. Prompts stay on your network.",parts:[{id:"pictures",label:"Pictures"},{id:"video",label:"Video"},{id:"civitai",label:"Civitai"},{id:"training",label:"LoRA training"}]},{id:"android",label:"Android app",icon:"android",group:"Apps",about:"The phone app, straight from this server."},{id:"launchy",label:"Launchy",icon:"sports_esports",group:"Apps",about:"The game launcher on your PC."},{id:"mcp",label:"MCP clients",icon:"key",group:"Apps",about:"Let another assistant read your shelves."},{id:"storage",label:"Storage",icon:"hard_drive",group:"Server",about:"Where things are kept, and how much room is left."},{id:"privacy",label:"Privacy",icon:"visibility_off",group:"Server",server:!0,adminOnly:!0,about:"What this server says it is. Every browser and device sees it."},{id:"diagnostics",label:"Diagnostics",icon:"speed",group:"Server",adminOnly:!0,about:"Where the server's time goes. Nothing here is sent anywhere."},{id:"about",label:"About",icon:"info",group:"Server",about:"The running build. Set by environment variables, so changing them needs a restart."}],Rt=[{tab:"appearance",label:"Theme",words:"dark light system mode"},{tab:"appearance",label:"Colours",words:"colors palette accent material you"},{tab:"appearance",label:"Palette style",words:"tonal vibrant expressive"},{tab:"appearance",label:"Comic page size",words:"reader fit width"},{tab:"account",label:"Password",words:"change sign in login"},{tab:"account",label:"Passkeys",words:"fingerprint face pin sign in login"},{tab:"scraping",label:"Respect robots.txt",words:"crawl"},{tab:"scraping",label:"Delay between requests",words:"rate limit slow"},{tab:"scraping",label:"User agent",words:"browser"},{tab:"scraping",label:"Rule34.xxx API",words:"key user id"},{tab:"scraping",label:"F95zone",words:"login games"},{tab:"ai",part:"tagging",label:"Enable auto-tagging",words:"tags ai"},{tab:"ai",part:"tagging",label:"Tag on import",words:"upload automatic"},{tab:"ai",part:"tagging",label:"Minimum confidence",words:"score threshold tags"},{tab:"ai",part:"tagging",label:"Maximum tags per item",words:"limit"},{tab:"ai",part:"describing",label:"Vision model",words:"description caption ollama llava qwen api key"},{tab:"ai",part:"describing",label:"Describe on import",words:"caption automatic"},{tab:"ai",part:"describing",label:"Describe what has none",words:"backfill caption"},{tab:"imagegen",part:"pictures",label:"Draw pictures with ComfyUI",words:"generator"},{tab:"imagegen",part:"pictures",label:"Generator",words:"automatic1111 a1111 forge invokeai url address"},{tab:"imagegen",part:"pictures",label:"Automatic1111 models folder",words:"checkpoints loras path"},{tab:"imagegen",part:"pictures",label:"Forge Neo models folder",words:"checkpoints loras path"},{tab:"imagegen",part:"pictures",label:"Transfer models",words:"move copy checkpoints loras vae"},{tab:"imagegen",part:"pictures",label:"Test everything",words:"check generator connection"},{tab:"imagegen",part:"video",label:"ComfyUI",words:"address url clips wan"},{tab:"imagegen",part:"video",label:"Give clips the whole card",words:"vram memory gpu unload"},{tab:"imagegen",part:"video",label:"Cut clips' backgrounds in ComfyUI",words:"rmbg background removal"},{tab:"imagegen",part:"video",label:"Wan models folder",words:"install diffusion unet"},{tab:"imagegen",part:"video",label:"Checkpoints folder",words:"install"},{tab:"imagegen",part:"video",label:"LoRA folder",words:"install"},{tab:"imagegen",part:"video",label:"VAE folder",words:"install"},{tab:"imagegen",part:"video",label:"From a picture",words:"image to video i2v wan model workflow steps cfg"},{tab:"imagegen",part:"video",label:"From words",words:"text to video t2v wan model workflow"},{tab:"imagegen",part:"video",label:"Test ComfyUI",words:"check connection"},{tab:"imagegen",part:"civitai",label:"Civitai API",words:"key token models"},{tab:"imagegen",part:"training",label:"Trainer",words:"lora train token"},{tab:"android",label:"Install on a phone",words:"apk download app"},{tab:"launchy",label:"Link Launchy",words:"pc launcher games pair"},{tab:"mcp",label:"New key",words:"claude api tools"},{tab:"storage",label:"Reclaim space",words:"disk full clean up temp"},{tab:"privacy",label:"Appear as a Nextcloud instance",words:"incognito disguise hide"},{tab:"about",label:"Version",words:"build update"},{tab:"about",label:"Session length",words:"sign out login"}];function N(e){return $e.filter(t=>!t.adminOnly||e)}function ke(e){var a;const t=$e.find(n=>n.id===e.tab),i=(a=t.parts)==null?void 0:a.find(n=>n.id===e.part);return i?`${t.label} → ${i.label}`:t.label}const R=e=>e.toLowerCase().replace(/['’.]/g,"").replace(/[^a-z0-9]+/g," ").trim();function Tt(e,t){const i=R(e).split(" ").filter(Boolean);if(!i.length)return[];const a=new Set(N(t).map(o=>o.id)),n=(o,u)=>` ${o}`.includes(` ${u}`),r=[];for(const o of Rt){if(!a.has(o.tab))continue;const u=R(o.label),g=`${u} ${R(o.words??"")} ${R(ke(o))}`;i.every(b=>n(g,b))&&r.push({entry:o,rank:i.filter(b=>!n(u,b)).length})}return r.sort((o,u)=>o.rank-u.rank).map(o=>o.entry)}function Mt(e,t){const i=R(e).split(" ").filter(Boolean);return i.length?N(t).filter(a=>i.every(n=>` ${R(a.label)}`.includes(` ${n}`))):[]}const Pt="libby voice speak engine piper kokoro model context window memory eyes outfit mood hide live2d stickers reactions stories board chat llm";function Bt(e){const t=R(e).split(" ").filter(Boolean);return t.length>0&&t.every(i=>i.length>2&&` ${Pt}`.includes(` ${i}`))}var It=Object.defineProperty,Nt=Object.getOwnPropertyDescriptor,p=(e,t,i,a)=>{for(var n=a>1?void 0:a?Nt(t,i):t,r=e.length-1,o;r>=0;r--)(o=e[r])&&(n=(a?o(t,i,n):o(n))||n);return a&&n&&It(t,i,n),n};const Ot=3500;let c=class extends K{constructor(){super(...arguments),this.only="",this.startTab="",this.startPart="",this.tab="appearance",this.parts={},this.query="",this.inPage=!1,this.stored=null,this.savedTimer=0,this.settings=null,this.info=null,this.stats=null,this.apk=null,this.loadError="",this.passkeyList=null,this.passkeyBusy=!1,this.passkeyError="",this.passkeyMsg="",this.passkeyName="",this.passkeyRenaming=null,this.passkeyRevoking=null,this.passkeyPassword="",this.diag=null,this.uiDiag=null,this.storage=null,this.storageBusy=!1,this.storageErr="",this.diagBusy=!1,this.diagErr="",this.dirty=!1,this.saving=!1,this.saved=!1,this.theme=Te(),this.you=ue(J()),this.fit=Me(),this.hideLibby=Pe(),this.genModels=[],this.genLoras=[],this.genLoraTriggers={},this.genBoards=[],this.genError="",this.genStatus=null,this.genChecks=null,this.genCheckBusy=!1,this.genRestart="",this.genCheckErr="",this.comfy=null,this.comfyErr="",this.comfyBusy=!1,this.comfyFolder=null,this.comfyChecks=null,this.comfyCheckBusy=!1,this.comfyCheckErr="",this.pwCurrent="",this.pwNew="",this.pwConfirm="",this.pwBusy=!1,this.pwMsg="",this.pwErr="",this.refs=null,this.refStamp=Date.now(),this.refNote="",this.tts=void 0,this.describe=null,this.describeBusy=!1,this.describeNote="",this.ttsErrors={},this.backToPages=()=>{this.inPage=!1,this.updateComplete.then(()=>this.toTop())},this.discard=()=>{this.settings=this.stored,this.dirty=!1},this.onSharedYou=()=>{this.you=ue(J())},this.toLibby=()=>{this.dispatchEvent(new CustomEvent("open-libby-settings",{bubbles:!0,composed:!0}))},this.onFindKey=e=>{var t;e.key==="Escape"&&this.query&&(e.stopPropagation(),this.query=""),!(e.key!=="Enter"||e.isComposing)&&((t=this.renderRoot.querySelector(".cat-row.hit"))==null||t.click())},this.addPasskey=async()=>{this.passkeyBusy=!0,this.passkeyError="",this.passkeyMsg="";try{const e=await He(this.passkeyName.trim());this.passkeyName="",this.passkeyMsg=`Added “${e.name}”. You can sign in with it now.`,await this.loadPasskeys()}catch(e){const t=Ye(e);t&&(this.passkeyError=t)}finally{this.passkeyBusy=!1}},this.cancelRevoke=()=>{this.passkeyRevoking=null,this.passkeyPassword=""},this.loadStorage=async()=>{this.storageBusy=!0,this.storageErr="";try{this.storage=await f.storage()}catch(e){this.storageErr=e.message}finally{this.storageBusy=!1}},this.runCleanup=async()=>{this.storageBusy=!0,this.storageErr="";try{const e=await f.cleanupStorage(["uploads","temp"]);this.storage=e.storage,$(`Reclaimed ${e.freedHuman}.`,"success")}catch(e){this.storageErr=e.message}finally{this.storageBusy=!1}},this.loadDiagnostics=async()=>{this.diagBusy=!0,this.diagErr="";try{this.diag=await f.diagnostics(),this.uiDiag=re()}catch(e){this.diagErr=e.message}finally{this.diagBusy=!1}},this.resetDiagnostics=async()=>{this.diagBusy=!0,this.diagErr="";try{Be(),await f.resetDiagnostics(),this.diag=await f.diagnostics(),this.uiDiag=re()}catch(e){this.diagErr=e.message}finally{this.diagBusy=!1}}}willUpdate(e){(e.has("startTab")||e.has("startPart"))&&this.startTab&&(this.tab=this.startTab,this.startPart&&(this.parts={...this.parts,[this.startTab]:this.startPart}),this.inPage=!0,this.query=""),!this.only&&(e.has("tab")||e.has("user"))&&this.fetchFor(this.tab)}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this.savedTimer),window.removeEventListener(le,this.onSharedYou)}connectedCallback(){super.connectedCallback(),Xe(J())&&this.pickYou(this.you,!1),window.addEventListener(le,this.onSharedYou),Ie(this,"settings"),this.load().then(()=>{this.only?this.fetchLibby(this.only):this.tab==="imagegen"&&this.fetchFor("imagegen")})}fetchFor(e,t=!1){e==="diagnostics"&&this.canEdit&&!this.diag&&!this.diagBusy&&this.loadDiagnostics(),e==="storage"&&!this.storage&&!this.storageBusy&&this.loadStorage(),e==="account"&&!this.passkeyList&&this.loadPasskeys(),e==="ai"&&(t||!this.describe)&&this.loadDescribe(),e==="android"&&!this.apk&&this.loadApk(),e==="imagegen"&&this.settings&&((t||!this.genStatus)&&this.loadGenLists(),this.settings.libbyClipUrl&&(t||!this.comfy)&&this.loadComfy())}fetchLibby(e){e==="libby-voice"&&this.loadTTS(!0),e==="libby-pictures"&&(this.loadGenLists(),this.loadReferences())}async loadReferences(){try{this.refs=await f.libbyReferences()}catch{this.refs=null}}async setReference(e,t){var n;const i=(n=t.files)==null?void 0:n[0];if(t.value="",!i)return;const a=await new Promise((r,o)=>{const u=new FileReader;u.onload=()=>r(String(u.result)),u.onerror=()=>o(u.error),u.readAsDataURL(i)});try{await f.setLibbyReference(e,a),this.refNote="",this.refStamp=Date.now(),await this.loadReferences()}catch(r){this.refNote=r.message}}async clearReference(e){try{await f.deleteLibbyReference(e),this.refNote="",await this.loadReferences()}catch(t){this.refNote=t.message}}referenceTile(e,t){var a;const i=!!((a=this.refs)!=null&&a[e]);return s`<div style="display:flex;flex-direction:column;gap:6px;align-items:center;width:132px;">
      <div style="width:132px;height:176px;border-radius:12px;overflow:hidden;display:grid;place-items:center;
        background:var(--md-sys-color-surface-container-highest);color:var(--md-sys-color-on-surface-variant);font-size:12px;text-align:center;">
        ${i?s`<img src=${f.libbyReferenceURL(e,this.refStamp)} alt=${`Libby, ${t.toLowerCase()}`} style="width:100%;height:100%;object-fit:cover;"/>`:s`<span>No picture</span>`}
      </div>
      <strong style="font-size:12px;">${t}</strong>
      <div style="display:flex;gap:6px;">
        <label class="btn-inline">
          ${i?"Replace":"Upload"}
          <input type="file" accept="image/*" hidden ?disabled=${!this.canEdit}
            @change=${n=>void this.setReference(e,n.target)}/>
        </label>
        ${i?s`<button class="btn-inline" ?disabled=${!this.canEdit}
          @click=${()=>void this.clearReference(e)}>Remove</button>`:l}
      </div>
    </div>`}async load(){try{const[e,t]=await Promise.all([f.getSettings(),f.stats()]);this.settings=this.stored=e.settings,this.info=e.readOnly,this.stats=t}catch(e){this.loadError=e.message}}async loadApk(){try{this.apk=await f.apkInfo()}catch{this.apk={available:!1}}}get canEdit(){var e;return!!((e=this.user)!=null&&e.isAdmin)}openTab(e,t){this.tab=e,t&&(this.parts={...this.parts,[e]:t}),this.inPage=!0,this.updateComplete.then(()=>{this.toTop(),Ne(this.renderRoot.querySelector(".panel-col"))})}toTop(){this.scrollIntoView({block:"start"})}async openSetting(e){this.openTab(e.tab,e.part),this.query="";for(let t=0;t<8;t++){await this.updateComplete;const a=[this.renderRoot,...[...this.renderRoot.querySelectorAll("oppai-launchy-panel, oppai-mcp-panel")].map(n=>n.shadowRoot)].flatMap(n=>[...n.querySelectorAll(".field-label, .card > h3, .btn, .btn-primary")]).find(n=>n.textContent.trim().startsWith(e.label)||n.textContent.trim().endsWith(e.label));if(a){const n=a.closest(".field")??a;n.scrollIntoView({block:"center"}),n.classList.add("found"),window.setTimeout(()=>n.classList.remove("found"),1700);return}await new Promise(n=>window.setTimeout(n,120))}}editLora(e,t){var a;const i=[...((a=this.settings)==null?void 0:a.libbyGenLoras)??[]];i[e]&&(i[e]={...i[e],...t},this.edit({libbyGenLoras:i}))}editCameraLora(e,t){var n;const i=[...((n=this.settings)==null?void 0:n.libbyCameraLoras)??[]];if(!i[e])return;const a={...i[e],...t};t.name&&!i[e].trigger&&(a.trigger=this.genLoraTriggers[t.name]??""),i[e]=a,this.edit({libbyCameraLoras:i})}edit(e){!this.settings||!this.canEdit||(this.settings={...this.settings,...e},this.dirty=!0,this.saved=!1)}async save(){if(this.settings){this.saving=!0;try{const e=await f.saveSettings(this.settings);this.settings=this.stored=e.settings,this.loadError="",this.info=e.readOnly,this.dirty=!1,this.saved=!0,window.clearTimeout(this.savedTimer),this.savedTimer=window.setTimeout(()=>this.saved=!1,Ot),Oe(!!e.settings.incognito),this.only?this.fetchLibby(this.only):this.fetchFor(this.tab,!0)}catch(e){this.loadError=e.message}finally{this.saving=!1}}}pickTheme(e){this.theme=e,ze(e),De(e)}pickYou(e,t=!0){const i=e.seed!==this.you.seed;this.you=e,_e(Ze(e)),Ue(et(e)),t&&i&&Fe(e.seed)}systemAccent(){if(!CSS.supports("color","AccentColor"))return null;const e=document.createElement("span");e.style.color="AccentColor",document.body.appendChild(e);const t=tt(getComputedStyle(e).color);return e.remove(),t}pickFit(e){this.fit=e,Ge(e)}async changePassword(){if(this.pwMsg="",this.pwErr="",this.pwNew!==this.pwConfirm){this.pwErr="The new passwords don't match.";return}if(this.pwNew.length<8){this.pwErr="Use at least 8 characters.";return}this.pwBusy=!0;try{await f.changePassword(this.pwCurrent,this.pwNew),this.pwMsg="Password changed.",this.pwCurrent=this.pwNew=this.pwConfirm=""}catch(e){this.pwErr=e.message}finally{this.pwBusy=!1}}render(){if(this.only)return this.renderOnly(this.only);const e=N(this.canEdit),t=e.find(a=>a.id===this.tab)??e[0],i=this.dirty||this.saved;return s`
      <div class="shell ${this.inPage?"in-page":""}">
        <nav class="cat-rail" aria-label="Settings">
          <div class="find" role="search">
            <span aria-hidden="true" class="material-symbols-rounded">search</span>
            <input type="text" aria-label="Search settings" placeholder="Search settings" autocomplete="off" .value=${this.query}
              @input=${a=>this.query=a.target.value}
              @keydown=${this.onFindKey} />
            ${this.query?s`<button aria-label="Clear the search" title="Clear" @click=${()=>this.query=""}>
                  <span class="material-symbols-rounded" style="font-size:20px;">close</span></button>`:l}
          </div>
          ${this.query.trim()?this.renderFound():this.renderPages(e,t)}
        </nav>

        <div class="panel-col">
          <button class="panel-back" @click=${this.backToPages}>
            <span aria-hidden="true" class="material-symbols-rounded">arrow_back</span>Settings
          </button>
          <header class="panel-head">
            <h2 class="panel-title">${t.label}</h2>
            <p class="panel-about">${t.about}</p>
            ${t.parts?s`<div class="parts" role="tablist" aria-label=${t.label}>
                  ${t.parts.map(a=>s`<button role="tab" class=${this.partOf(t)===a.id?"on":""}
                    aria-selected=${this.partOf(t)===a.id?"true":"false"}
                    @click=${()=>this.parts={...this.parts,[t.id]:a.id}}>${a.label}</button>`)}
                </div>`:l}
          </header>
          ${this.loadError?s`<div class="banner error" role="alert">
                <span class="material-symbols-rounded" style="font-size:20px;">error</span>
                ${this.loadError}
              </div>`:l}
          ${!this.canEdit&&this.settings&&t.server?s`<div class="banner info">
                <span class="material-symbols-rounded" style="font-size:20px;">lock</span>
                Only an admin can change these. You can still read them.
              </div>`:l}
          ${this.renderTab()}
          ${i?this.renderSaveBar():l}
        </div>
      </div>
    `}partOf(e){var t;return e&&(this.parts[e.id]??((t=e.parts)==null?void 0:t[0].id))}get openPart(){return this.partOf(N(!0).find(e=>e.id===this.tab))}renderPages(e,t){let i="";return s`${e.map(a=>{var o;const n=a.group===i?l:s`<div class="cat-head">${a.group}</div>`;i=a.group;const r=a.group==="AI"&&((o=e[e.indexOf(a)+1])==null?void 0:o.group)!=="AI";return s`${n}
          <button class="cat-row ${a.id===t.id?"on":""}" aria-current=${a.id===t.id?"page":"false"}
            @click=${()=>this.openTab(a.id)}>
            <span aria-hidden="true" class="material-symbols-rounded">${a.icon}</span>
            <span class="cat-label">${a.label}<span class="cat-about">${a.about}</span></span>
            <span aria-hidden="true" class="material-symbols-rounded go">chevron_right</span>
          </button>
          ${r?s`<button class="cat-row" @click=${this.toLibby}>
                <span aria-hidden="true" class="material-symbols-rounded">face_3</span>
                <span class="cat-label">Libby<span class="cat-about">Her model, voice and pictures, kept with her chat.</span></span>
                <span aria-hidden="true" class="material-symbols-rounded" style="font-size:18px;">open_in_new</span>
              </button>`:l}`})}
      <div class="cat-sep"></div>
      ${this.renderSignOut("cat-row danger")}`}renderSignOut(e){return s`<button class=${e} @click=${()=>this.dispatchEvent(new CustomEvent("logout",{bubbles:!0,composed:!0}))}>
      <span aria-hidden="true" class="material-symbols-rounded">logout</span>
      <span class="cat-label">Sign out</span>
    </button>`}renderFound(){const e=Tt(this.query,this.canEdit),t=Mt(this.query,this.canEdit),i=Bt(this.query);if(!e.length&&!t.length&&!i)return s`<div class="cat-none" role="status">No setting is called that.</div>`;const a=(r,o,u,g)=>s`<button class="cat-row hit" @click=${g}>
      <span aria-hidden="true" class="material-symbols-rounded">${u}</span>
      <span class="cat-label">${r}<span class="cat-about">${o}</span></span>
    </button>`,n=r=>N(!0).find(o=>o.id===r).icon;return s`
      ${t.map(r=>a(r.label,r.about,r.icon,()=>{this.query="",this.openTab(r.id)}))}
      ${e.map(r=>a(r.label,ke(r),n(r.tab),()=>void this.openSetting(r)))}
      ${i?a("Libby","Her own settings, in her chat","face_3",this.toLibby):l}`}renderOnly(e){const t={"libby-general":()=>this.renderLibby(),"libby-model":()=>this.renderLibbyModel(),"libby-voice":()=>this.renderLibbyVoice(),"libby-pictures":()=>s`${this.renderLibbyImageGen()}${this.renderLibbyReferences()}`}[e];return s`<div class="embedded">
      ${this.loadError?s`<div class="banner error"><span class="material-symbols-rounded" style="font-size:18px;">error</span>${this.loadError}</div>`:l}
      ${!this.canEdit&&this.settings&&e!=="libby-general"?s`<div class="banner info"><span class="material-symbols-rounded" style="font-size:18px;">lock</span>Server settings are read-only — only an admin can change them.</div>`:l}
      ${t()}
      ${this.dirty||this.saved?this.renderSaveBar():l}
    </div>`}renderTab(){switch(this.tab){case"appearance":return this.renderAppearance();case"ai":return this.openPart==="describing"?this.renderVision():this.renderAI();case"scraping":return this.renderScraping();case"imagegen":return this.renderImageGen();case"library":return this.renderLibrary();case"android":return this.renderAndroid();case"launchy":return s`<oppai-launchy-panel></oppai-launchy-panel>`;case"mcp":return s`<oppai-mcp-panel></oppai-mcp-panel>`;case"account":return this.renderAccount();case"storage":return this.renderStorage();case"diagnostics":return this.renderDiagnostics();case"privacy":return this.renderPrivacy();default:return this.renderAbout()}}renderSaveBar(){return s`
      <div class="savebar">
        <span class="grow" role="status">${this.saved&&!this.dirty?"Saved":"Not saved yet"}</span>
        ${this.dirty?s`<button class="btn" ?disabled=${this.saving} @click=${this.discard}>Discard</button>`:l}
        <button class="btn-primary" ?disabled=${this.saving||!this.dirty} @click=${this.save}>
          <span class="material-symbols-rounded" style="font-size:20px;">save</span>
          ${this.saving?"Saving…":"Save"}
        </button>
      </div>
    `}renderAndroid(){const e=this.apk;return s`
      <section class="card">
        ${e===null?s`<p class="field-help">Checking…</p>`:e.available?s`
                <div class="field">
                  <div class="field-text">
                    <div class="field-label">oppailib.apk</div>
                    <div class="field-help">
                      ${S(e.size??0)} · built
                      ${new Date((e.modified??0)*1e3).toLocaleDateString()}
                      ${e.sha256?s`<br /><span style="font-family:monospace; font-size:11px;"
                            >sha256 ${e.sha256.slice(0,16)}…</span
                          >`:l}
                    </div>
                  </div>
                  <div class="field-control">
                    <a href="/api/apk" download="oppailib.apk">
                      <button class="btn-primary">
                        <span class="material-symbols-rounded" style="font-size:20px;">download</span>
                        Download
                      </button>
                    </a>
                  </div>
                </div>

                <div class="field">
                  <div class="field-text">
                    <div class="field-label">Install on a phone</div>
                    <div class="field-help">
                      Open this page on the phone, sign in, and tap Download. Android
                      asks you to allow installing from the browser the first time.
                    </div>
                  </div>
                  <div class="field-control">
                    <code style="font-size:12px; opacity:0.8;">${location.origin}/api/apk</code>
                  </div>
                </div>
              `:s`<p class="field-help">
                No APK is bundled with this server build. Drop one at
                <code>/config/oppailib.apk</code>, or grab it from the Actions run that
                built this image.
              </p>`}
      </section>
    `}renderSwatches(){const{seed:e,style:t}=this.you,i=this.systemAccent(),a=new Set([...fe.map(r=>r.hex),i??""]),n=(r,o,u)=>s`<button
      class="swatch ${e===o?"on":""}" title=${r} aria-label=${r} aria-pressed=${e===o?"true":"false"}
      @click=${()=>this.pickYou({seed:o,style:t})}>
      <span class="dot">${u.map(g=>s`<i style="background:${g}"></i>`)}</span>
      ${e===o?s`<span class="material-symbols-rounded check">check</span>`:l}
    </button>`;return s`
      ${n("OppaiLib (espresso: brown and cream)",null,["#E7CEB4","#653025","#2C1E1B"])}
      ${fe.map(r=>n(r.name,r.hex,Q(r.hex,t)))}
      ${i?n("Your system's accent colour",i,Q(i,t)):l}
      ${e&&!a.has(e)?n("Your colour",e,Q(e,t)):l}
      <label class="swatch custom" title="Pick any colour">
        <span class="dot"></span>
        <span class="material-symbols-rounded check">colorize</span>
        <input type="color" aria-label="Pick any colour" .value=${e??"#e7ceb4"}
          @change=${r=>this.pickYou({seed:r.target.value.toLowerCase(),style:t})} />
      </label>`}renderAppearance(){return s`
      <section class="card">
        <div class="field">
          <div class="field-text">
            <div class="field-label">Theme</div>
            <div class="field-help">"System" follows your OS light/dark setting.</div>
          </div>
          <div class="field-control seg">
            ${[["dark","Dark","dark_mode"],["light","Light","light_mode"],["system","System","contrast"]].map(([e,t,i])=>s`<button
                class=${this.theme===e?"on":""}
                @click=${()=>this.pickTheme(e)}
              >
                <span class="material-symbols-rounded" style="font-size:18px;">${i}</span>${t}
              </button>`)}
          </div>
        </div>

        <div class="field">
          <div class="field-text">
            <div class="field-label">Colours</div>
            <div class="field-help">
              Pick one and the rest of the palette is worked out from it. Launchy and Koko wear it too;
              the phone app follows your phone's own colours.
            </div>
          </div>
          <div class="field-control you">${this.renderSwatches()}</div>
        </div>
        ${this.you.seed?s`<div class="field">
              <div class="field-text">
                <div class="field-label">Palette style</div>
                <div class="field-help">Android's styles: how far the other colours stray from the one you picked.</div>
              </div>
              <div class="field-control seg wrap">
                ${st.map(e=>s`<button class=${this.you.style===e.id?"on":""}
                  @click=${()=>this.pickYou({...this.you,style:e.id})}>${e.label}</button>`)}
              </div>
            </div>`:l}
      </section>

      <section class="card">
        <h3>Reading</h3>
        <div class="field">
          <div class="field-text">
            <div class="field-label">Comic page size</div>
            <div class="field-help">Fit page shows the whole page at once. Fit width fills the column and scrolls.</div>
          </div>
          <div class="field-control seg">
            ${[["page","Fit page","fit_screen"],["width","Fit width","fit_width"]].map(([e,t,i])=>s`<button
                class=${this.fit===e?"on":""}
                @click=${()=>this.pickFit(e)}
              >
                <span class="material-symbols-rounded" style="font-size:18px;">${i}</span>${t}
              </button>`)}
          </div>
        </div>
      </section>
    `}renderPrivacy(){const e=this.settings,t=!!(e!=null&&e.incognito);return s`
      <section class="card">
        <div class="field">
          <div class="field-text">
            <div class="field-label">Appear as a Nextcloud instance</div>
            <div class="field-help">
              Anyone signed out sees a Nextcloud login. Your own username and password still
              open the library, and nothing changes once you are in.
              ${this.more(s`The tab is titled <strong>Nextcloud</strong> with a cloud icon, and the server answers
                <code>/status.php</code>, the OCS and DAV endpoints and its response headers the way a Nextcloud
                behind Apache does.`)}
            </div>
          </div>
          <div class="field-control">
            <button
              class="switch ${t?"on":""}"
              role="switch"
              aria-checked=${t?"true":"false"}
              aria-label="Appear as a Nextcloud instance"
              ?disabled=${!e||!this.canEdit}
              @click=${()=>this.edit({incognito:!t})}
            ></button>
          </div>
        </div>

        <!-- Stated because the failure mode of a disguise is being trusted for more
             than it does. Everything below is true of any such skin, and none of it
             is fixable from inside the app. -->
        <div class="banner info">
          <span class="material-symbols-rounded" style="font-size:18px;">info</span>
          <div>
            <strong>What this doesn't do.</strong> It is a disguise, not encryption or
            anonymity. Over HTTPS the hostname is still visible to your network and to
            DNS, so point a matching subdomain at this server. Anyone who signs in sees
            the real library, and anyone with your browser sees its history. Media
            filenames, page titles and any file you download are unchanged.
          </div>
        </div>
      </section>
    `}renderLibby(){return s`
      <section class="card">
        <h3>Libby</h3>
        <p class="card-sub">Per-device — applies as soon as you pick it.</p>

        <div class="field">
          <div class="field-text">
            <div class="field-label">Hide Libby</div>
            <div class="field-help">
              Take the mascot off the login screen, error popups, and the Chat tab.
              Errors still show as plain messages, and Chat keeps working — just without
              the artwork.
            </div>
          </div>
          <div class="field-control">
            <button
              class="switch ${this.hideLibby?"on":""}"
              role="switch"
              aria-checked=${this.hideLibby?"true":"false"}
              aria-label="Hide Libby"
              @click=${()=>{this.hideLibby=!this.hideLibby,Ve(this.hideLibby)}}
            ></button>
          </div>
        </div>

        <div class="field">
          <div class="field-text">
            <div class="field-label">Mood progression speed</div>
            <div class="field-help">
              Controls how quickly normal app activity moves Libby between tiers. Chat tabs keep
              their own progress. Manual mood changes still apply immediately.
            </div>
          </div>
          <div class="field-control seg">
            ${We.map(e=>s`<button
              class=${Ke()===e?"on":""}
              @click=${()=>{qe(e),this.requestUpdate()}}
            >${e}×</button>`)}
          </div>
        </div>

        <div class="field stack">
          <div class="field-text">
            <div class="field-label">Outfits</div>
            <div class="field-help">
              Dressing Libby up now lives in the <strong>Studio</strong>, beside the board
              that generates the artwork — building a wardrobe is creative work rather
              than a preference, and it belongs next to the thing that makes the sprites.
            </div>
          </div>
          <div class="field-control">
            <button class="btn" @click=${()=>this.dispatchEvent(new CustomEvent("open-studio",{bubbles:!0,composed:!0}))}>
              Open the Sprite studio
            </button>
          </div>
        </div>
      </section>
    `}renderLibbyVoice(){const e=this.settings;if(!e)return l;const t=this.tts,i=(t==null?void 0:t.voices)??[],a=i.filter(o=>o.installed),n=i.filter(o=>!o.installed),r=new Set((t==null?void 0:t.downloading)??[]);return s`<section class="card">
      <h3>Libby’s voice</h3>
      <p class="card-sub">
        ${t===void 0?"Checking the server…":t?t.engine==="kokoro"&&t.ready?s`Speaking with <strong>Kokoro</strong>, the natural voice, on the server’s CPU. Turn playback on per device with the speaker button in Chat.`:t.engine==="piper"&&t.ready?s`Speaking with <strong>piper</strong> on the server’s CPU. Turn playback on per device with the speaker button in Chat.`:t.engine==="openai"&&t.ready?s`Speaking through the speech server at <code>${e.ttsUrl}</code>.`:s`Not speaking from the server${t.detail?s` — ${t.detail}`:l}. Devices fall back to their own voices.`:"The server did not answer about speech."}
      </p>

      <div class="field">
        <div class="field-text">
          <div class="field-label">Engine</div>
          <div class="field-help">Auto uses the most natural voice there is — a speech server when one is set below (falling back to this box if it fails), then Kokoro, then piper. Piper is quicker and flatter; Off leaves devices to their own voices.</div>
        </div>
        <div class="field-control">
          <select ?disabled=${!this.canEdit} @change=${o=>this.edit({ttsEngine:o.target.value})}>
            ${[["auto","Auto"],["kokoro",`Kokoro — natural${t&&!t.kokoroInstalled?" (not installed)":""}`],["piper",`Piper — light${t&&!t.piperInstalled?" (not installed)":""}`],["openai","Speech server"],["off","Off"]].map(([o,u])=>s`<option value=${o} ?selected=${e.ttsEngine===o}>${u}</option>`)}
          </select>
        </div>
      </div>

      <div class="field">
        <div class="field-text">
          <div class="field-label">Voice</div>
          <div class="field-help">${a.length?"Installed voices. Downloaded ones can be removed below.":"No voice is installed yet — download one below."}</div>
        </div>
        <div class="field-control" style="display:flex; gap:8px; align-items:center;">
          <select ?disabled=${!this.canEdit} @change=${o=>this.edit({ttsVoice:o.target.value})}>
            <option value="" ?selected=${!e.ttsVoice}>Engine’s default</option>
            ${a.map(o=>s`<option value=${o.id} ?selected=${o.id===e.ttsVoice}>${o.label}${o.bundled?" · bundled":""}</option>`)}
            ${e.ttsVoice&&!a.some(o=>o.id===e.ttsVoice)?s`<option value=${e.ttsVoice} selected>${e.ttsVoice} (not installed)</option>`:l}
          </select>
          <button class="btn" ?disabled=${!(t!=null&&t.ready)} title="Hear the current voice" @click=${()=>void this.testVoice()}>Test</button>
        </div>
      </div>

      <div class="field">
        <div class="field-text">
          <div class="field-label">Pace</div>
          <div class="field-help">${e.ttsSpeed.toFixed(2)}× — under 1 is slower, over 1 quicker.</div>
        </div>
        <div class="field-control">
          <input type="range" min="0.5" max="2" step="0.05" .value=${String(e.ttsSpeed)} ?disabled=${!this.canEdit}
            @input=${o=>this.edit({ttsSpeed:Number(o.target.value)})} />
        </div>
      </div>

      ${t!=null&&t.piperInstalled&&t.engine!=="kokoro"?s`<div class="field stack">
        <div class="field-text">
          <div class="field-label">Piper voices</div>
          <div class="field-help">A curated handful from piper’s voice set, fetched from Hugging Face onto the server (20–110 MB each). Any other piper voice dropped into <code>/config/tts</code> is listed too.</div>
        </div>
        <div class="field-control">
          <ul class="voice-list">
            ${a.map(o=>s`<li><span>${o.label}<small>${o.quality??""}${o.bundled?" · bundled":""}</small></span>
              ${!o.bundled&&this.canEdit?s`<button class="btn" @click=${()=>void this.deleteVoice(o.id)}>Remove</button>`:l}</li>`)}
            ${n.map(o=>s`<li><span>${o.label}<small>${o.quality??""}${o.bytes?` · ${Math.round(o.bytes/1e6)} MB`:""}</small></span>
              ${this.ttsErrors[o.id]?s`<em class="voice-error">${this.ttsErrors[o.id]}</em>`:l}
              ${r.has(o.id)?s`<span class="hint">Downloading…</span>`:this.canEdit?s`<button class="btn" @click=${()=>void this.downloadVoice(o.id)}>Download</button>`:l}</li>`)}
          </ul>
        </div>
      </div>`:l}

      <div class="field stack">
        <div class="field-text">
          <div class="field-label">Speech server (optional)</div>
          <div class="field-help">An OpenAI-compatible <code>/v1/audio/speech</code> server on a GPU — Chatterbox, Orpheus-FastAPI, Kokoro-FastAPI — such as <code>http://host:8004</code>. Set the model to <code>chatterbox</code> or <code>orpheus</code> and her laughs and sighs are performed as sounds rather than dropped.</div>
        </div>
        <div class="field-control">
          <input type="text" autocomplete="off" placeholder="http://host:8880" .value=${e.ttsUrl} ?disabled=${!this.canEdit}
            @change=${o=>this.edit({ttsUrl:o.target.value})} />
        </div>
        <div class="field-control">
          <input type="text" autocomplete="off" placeholder="Model (default tts-1)" .value=${e.ttsModel} ?disabled=${!this.canEdit}
            @change=${o=>this.edit({ttsModel:o.target.value})} />
        </div>
        <div class="field-control">
          <input type="password" autocomplete="new-password" placeholder=${e.ttsApiKeySet?"API key saved — enter to replace":"API key (optional)"}
            .value=${e.ttsApiKey} ?disabled=${!this.canEdit}
            @change=${o=>this.edit({ttsApiKey:o.target.value})} />
        </div>
      </div>
    </section>`}async loadTTS(e=!1){var t,i;this.tts=await ye(e);try{this.ttsErrors=await f.ttsVoiceErrors()}catch{}(i=(t=this.tts)==null?void 0:t.downloading)!=null&&i.length&&window.setTimeout(()=>void this.loadTTS(!0),4e3)}async loadDescribe(){try{this.describe=await f.describeStatus()}catch{this.describe=null}}async probeVision(){this.describeBusy=!0,this.describeNote="";try{const e=await f.describeProbe();this.describeNote=`The model answered: “${e.description}”`}catch(e){this.describeNote=e.message}finally{this.describeBusy=!1}}async toggleBackfill(){var e;this.describeBusy=!0;try{(e=this.describe)!=null&&e.backfilling?await f.describeBackfillStop():await f.describeBackfill(),await this.loadDescribe()}catch(t){this.describeNote=t.message}finally{this.describeBusy=!1}}async testVoice(){we(),await nt("Hi. This is what I sound like. Saved to your library, by the way — nice pick.")}async downloadVoice(e){try{await f.downloadTTSVoice(e),await this.loadTTS(!0)}catch(t){this.loadError=t.message}}async deleteVoice(e){if(confirm(`Remove the ${e} voice from the server?`))try{await f.deleteTTSVoice(e),await this.loadTTS(!0)}catch(t){this.loadError=t.message}}renderLibbyModel(){const e=this.settings;return s`
      <section class="card">
        <h3>Her model</h3>
        <p class="card-sub">The chat backend every character talks through. Saved for the whole server.</p>
        ${e?s`
              <div class="field stack">
                <div class="field-text">
                  <div class="field-label">Libby chat</div>
                  <div class="field-help">
                    OpenAI-compatible API base URL for your local LLM, such as
                    <code>http://host:5000/v1</code>. The model name is an optional fallback;
                    OppaiLib detects the model actually loaded by text-generation-webui.
                    Load and unload models in that backend's own WebUI—OppaiLib never changes its model lifecycle.
                  </div>
                </div>
                <div class="field-control">
                  <input
                    type="text"
                    autocomplete="off"
                    placeholder="http://host:5000/v1"
                    .value=${e.chatUrl}
                    ?disabled=${!this.canEdit}
                    @change=${t=>this.edit({chatUrl:t.target.value})}
                  />
                </div>
                <div class="field-control">
                  <input
                    type="text"
                    autocomplete="off"
                    placeholder="Optional fallback model name"
                    .value=${e.chatModel}
                    ?disabled=${!this.canEdit}
                    @change=${t=>this.edit({chatModel:t.target.value})}
                  />
                </div>
                <div class="field-control">
                  <input
                    type="password"
                    autocomplete="new-password"
                    placeholder=${e.chatApiKeySet?"API key saved — enter to replace":"API key (optional)"}
                    .value=${e.chatApiKey}
                    ?disabled=${!this.canEdit}
                    @change=${t=>this.edit({chatApiKey:t.target.value})}
                  />
                </div>
              </div>

              <div class="field">
                <div class="field-text">
                  <div class="field-label">Context window</div>
                  <div class="field-help">
                    How much of the model's context Libby may fill, in tokens. Leave at
                    <strong>0</strong> and OppaiLib uses the context length the model was
                    last loaded with from here, what text-generation-webui saved for it (<em>Save
                    settings</em> on its Model tab — read from the model folder below, when set), or what
                    llama.cpp server reports — and 8192 when it knows none of those, because
                    text-generation-webui's API never says. Otherwise a number here is
                    the only way to tell her she has room: a bigger window is memory, bond and library context she
                    keeps instead of shedding to fit. Never set it above what the model is
                    actually loaded with — past that the backend drops the front of the
                    prompt, which is her character card.
                  </div>
                </div>
                <div class="field-control">
                  <input
                    type="number"
                    min="0"
                    max="131072"
                    step="1024"
                    .value=${String(e.chatContextTokens)}
                    ?disabled=${!this.canEdit}
                    @change=${t=>this.edit({chatContextTokens:Number(t.target.value)})}
                  />
                </div>
              </div>

              <div class="field">
                <div class="field-text">
                  <div class="field-label">Model size</div>
                  <div class="field-help">
                    Her sampler presets were written for a 7B, where a heavy repetition
                    penalty is what stops a looping reply. On a 24B and up the same numbers
                    flatten the prose and cost her the tags written at the end of it, so
                    that penalty is eased and a scene is allowed to run longer. Auto reads
                    the parameter count out of the loaded model's name.
                  </div>
                </div>
                <div class="field-control">
                  <select ?disabled=${!this.canEdit}
                    @change=${t=>this.edit({chatModelTier:t.target.value})}>
                    ${[["","Auto (from the model name)"],["small","Small — 7B to 13B"],["large","Large — 24B and up"]].map(([t,i])=>s`<option value=${t} ?selected=${e.chatModelTier===t}>${i}</option>`)}
                  </select>
                </div>
              </div>

              <div class="field">
                <div class="field-text">
                  <div class="field-label">Graphics card memory</div>
                  <div class="field-help">
                    In GB, so Libby can say what she runs on when you ask about the box. Nothing
                    on the network reports it; at <strong>0</strong> she says she doesn't know
                    rather than guessing one from her model.
                  </div>
                </div>
                <div class="field-control">
                  <input
                    type="number"
                    min="0"
                    max="256"
                    step="1"
                    .value=${String(e.gpuMemoryGb??0)}
                    ?disabled=${!this.canEdit}
                    @change=${t=>this.edit({gpuMemoryGb:Number(t.target.value)})}
                  />
                </div>
              </div>

              <div class="field">
                <div class="field-text">
                  <div class="field-label">Her eyes</div>
                  <div class="field-help">
                    Most of the 24B–32B models a big card runs can see — Mistral&#8209;Small&#8209;3.2,
                    Gemma&nbsp;3, the Qwen&#8209;VL family. When hers can, a photo you send and the
                    picture you ask about go to her as pictures, not just as the tagger's words.
                    Auto reads it off the model's name; a backend that turns out not to take images
                    (a GGUF loaded without its mmproj) is answered from the tags instead, so leaving
                    this on is safe.
                  </div>
                </div>
                <div class="field-control">
                  <select ?disabled=${!this.canEdit}
                    @change=${t=>this.edit({chatVision:t.target.value})}>
                    ${[["","Auto (from the model name)"],["on","On — her model can see"],["off","Off — tags only"]].map(([t,i])=>s`<option value=${t} ?selected=${(e.chatVision??"")===t}>${i}</option>`)}
                  </select>
                </div>
              </div>

              <div class="field">
                <div class="field-text">
                  <div class="field-label">Sharing the graphics card</div>
                  <div class="field-help">
                    For one GPU running both her and the image generator. <strong>Both loaded</strong>
                    keeps them side by side — fine when they fit. <strong>Swap</strong> unloads her
                    while a picture is being made and loads her back, with the loader settings she was
                    last loaded with, a minute after the generator goes quiet (sooner if you message
                    her). Needs text-generation-webui, which is the backend that can load and unload.
                  </div>
                </div>
                <div class="field-control">
                  <select ?disabled=${!this.canEdit}
                    @change=${t=>this.edit({gpuShare:t.target.value})}>
                    ${[["","Both loaded"],["swap","Swap for pictures"]].map(([t,i])=>s`<option value=${t} ?selected=${(e.gpuShare??"")===t}>${i}</option>`)}
                  </select>
                </div>
              </div>

              <div class="field">
                <div class="field-text">
                  <div class="field-label">How she acts</div>
                  <div class="field-help">
                    Her pictures, moods, rooms and memories are tool calls. <strong>Auto</strong>
                    sends them as native tools and falls back to a JSON answer for a backend that
                    refuses tools, remembering which it was. Pin one if your backend fails in a way
                    that does not look like a refusal.
                  </div>
                </div>
                <div class="field-control">
                  <select ?disabled=${!this.canEdit}
                    @change=${t=>this.edit({chatToolMode:t.target.value})}>
                    ${[["","Auto"],["native","Native tool calls"],["json","JSON answers"]].map(([t,i])=>s`<option value=${t} ?selected=${(e.chatToolMode??"")===t}>${i}</option>`)}
                  </select>
                </div>
              </div>

              <div class="field stack">
                <div class="field-text">
                  <div class="field-label">Model folder (for deleting models)</div>
                  <div class="field-help">
                    Where text-generation-webui keeps its models, <em>as this container sees
                    it</em> — map the same host folder into both. Needed only so a model can
                    be deleted from here; that backend exposes no delete API, so it is a
                    file operation. Leave blank and the delete control is simply absent.
                    Deleting moves a model to a recoverable folder inside this directory
                    unless you ask for a permanent delete, and never touches the model that
                    is currently loaded.
                  </div>
                </div>
                <div class="field-control">
                  <input
                    type="text"
                    autocomplete="off"
                    placeholder="/models"
                    .value=${e.chatModelDir}
                    ?disabled=${!this.canEdit}
                    @change=${t=>this.edit({chatModelDir:t.target.value})}
                  />
                </div>
              </div>
            `:s`<div class="field-help">Loading…</div>`}
      </section>
    `}renderLibbyReferences(){return s`
      <section class="card">
              <div class="field stack">
                <div class="field-text">
                  <div class="field-label">What she looks like</div>
                  <div class="field-help">
                    Two pictures of her for her own eyes: one in her usual outfit, one in nothing.
                    When a message is about how she looks — what she's wearing, her body, whether a
                    photo is of her — the one that fits is shown to her beside yours, so she describes
                    herself from the picture rather than from her card. She never sends these; they
                    only reach a model that can see (Her eyes, under Model &amp; generation). If the bare one is missing she uses the
                    clothed one.
                  </div>
                  ${this.refNote?s`<div class="field-help" style="color:var(--md-sys-color-error);">${this.refNote}</div>`:l}
                </div>
                <div class="field-control" style="display:flex;gap:16px;flex-wrap:wrap;">
                  ${this.referenceTile("clothed","Usual outfit")}
                  ${this.referenceTile("nude","Nothing on")}
                </div>
              </div>
      </section>
    `}renderLibbyImageGen(){var r;const e=this.settings;if(!e)return l;if(!e.imageGenEnabled)return s`<section class="card">
        <h3>Libby’s image generation</h3>
        <p class="card-sub">
          Set an image generator URL under <strong>Settings → Image generation</strong> and Libby can offer to make
          pictures for you in chat. She always asks first — nothing is generated or saved until
          you press Allow.
        </p>
      </section>`;const t=this.genModels,i=this.genLoras,a=e.libbyGenLoras??[],n=this.genBoards;return s`<section class="card">
      <h3>Libby’s image generation</h3>
      <p class="card-sub">
        What she uses when she offers to make you a picture. She always asks first — nothing is
        generated or saved until you press Allow.
        ${this.genError?s`<br /><span style="color:var(--oppai-danger,#ff6b6b);">${this.genError}</span>`:l}
      </p>

      <div class="field">
        <div class="field-text">
          <div class="field-label">Model</div>
          <div class="field-help">The checkpoint her pictures are made with. Leave on the
            generator’s default to use whatever it loads.</div>
        </div>
        <div class="field-control">
          ${t.length?s`<select ?disabled=${!this.canEdit}
                @change=${o=>this.edit({libbyGenModel:o.target.value})}>
                <option value="" ?selected=${!e.libbyGenModel}>Generator’s default</option>
                ${t.map(o=>s`<option value=${o} ?selected=${o===e.libbyGenModel}>${o}</option>`)}
              </select>`:s`<input type="text" autocomplete="off" placeholder="Generator’s default"
                .value=${e.libbyGenModel} ?disabled=${!this.canEdit}
                @change=${o=>this.edit({libbyGenModel:o.target.value})} />`}
        </div>
      </div>

      <div class="field">
        <div class="field-text">
          <div class="field-label">LoRAs</div>
          <div class="field-help">Applied to everything she makes, each at its own strength —
            usually the one that makes the picture look like her, plus any style or detail
            LoRAs you like her drawn with.</div>
        </div>
        <div class="field-control" style="display:flex; flex-direction:column; gap:8px; align-items:stretch;">
          ${a.map((o,u)=>s`<div style="display:flex; gap:8px; align-items:center;">
            ${i.length?s`<select style="flex:1; min-width:0;" ?disabled=${!this.canEdit}
                  aria-label="LoRA ${u+1}"
                  @change=${g=>this.editLora(u,{name:g.target.value})}>
                  ${(i.includes(o.name)?i:[o.name,...i]).map(g=>s`<option value=${g} ?selected=${g===o.name}>${g}</option>`)}
                </select>`:s`<input type="text" autocomplete="off" placeholder="LoRA name" style="flex:1; min-width:0;"
                  aria-label="LoRA ${u+1}"
                  .value=${o.name} ?disabled=${!this.canEdit}
                  @change=${g=>this.editLora(u,{name:g.target.value})} />`}
            <input type="number" step="0.05" min="-2" max="2" style="width:90px;"
              aria-label="LoRA ${u+1} strength"
              .value=${String(o.weight)} ?disabled=${!this.canEdit}
              @change=${g=>this.editLora(u,{weight:Number(g.target.value)})} />
            <button class="btn-inline" title="Remove" aria-label="Remove LoRA ${u+1}" ?disabled=${!this.canEdit}
              @click=${()=>this.edit({libbyGenLoras:a.filter((g,b)=>b!==u)})}>
              <span class="material-symbols-rounded" style="font-size:18px;">delete</span>
            </button>
          </div>`)}
          <button class="btn-inline" style="align-self:flex-start; display:inline-flex; align-items:center; gap:6px;"
            ?disabled=${!this.canEdit||a.length>=8}
            @click=${()=>this.edit({libbyGenLoras:[...a,{name:i.find(o=>!a.some(u=>u.name===o))??"",weight:1}]})}>
            <span class="material-symbols-rounded" style="font-size:18px;">add</span>
            ${a.length?"Add another LoRA":"Add a LoRA"}
          </button>
        </div>
      </div>

      ${n.length?s`<div class="field">
            <div class="field-text">
              <div class="field-label">Board</div>
              <div class="field-help">The InvokeAI board her pictures are filed into, so what she
                makes stays separate from your own generations.</div>
            </div>
            <div class="field-control">
              <select ?disabled=${!this.canEdit}
                @change=${o=>this.edit({libbyGenBoard:o.target.value})}>
                <option value="" ?selected=${!e.libbyGenBoard}>Uncategorized</option>
                ${n.map(o=>s`<option value=${o} ?selected=${o===e.libbyGenBoard}>${o}</option>`)}
              </select>
            </div>
          </div>`:l}

      <div class="field stack">
        <div class="field-text">
          <div class="field-label">Her prompt</div>
          <div class="field-help">
            Who she is, in generator words — the tokens that make the picture look like Libby
            rather than a stranger. This goes in front of whatever she describes, so her offer
            only has to say what is happening in the picture.
          </div>
        </div>
        <div class="field-control">
          <textarea rows="3" style="width:100%;"
            placeholder="1girl, long orange hair, red eyes, glasses, …"
            .value=${e.libbyGenPrompt} ?disabled=${!this.canEdit}
            @change=${o=>this.edit({libbyGenPrompt:o.target.value})}></textarea>
        </div>
      </div>

      <div class="field stack">
        <div class="field-text">
          <div class="field-label">Negative prompt</div>
          <div class="field-help">What to keep out of every picture she makes.</div>
        </div>
        <div class="field-control">
          <textarea rows="2" style="width:100%;"
            placeholder="lowres, bad anatomy, watermark, …"
            .value=${e.libbyGenNegativePrompt} ?disabled=${!this.canEdit}
            @change=${o=>this.edit({libbyGenNegativePrompt:o.target.value})}></textarea>
        </div>
      </div>

      <div class="field">
        <div class="field-text">
          <div class="field-label">Also save her pictures to the library</div>
          <div class="field-help">
            A picture she makes is sent to you in the conversation and kept with her chat
            photos. Turn this on to file a copy in the library as well.
          </div>
        </div>
        <div class="field-control">
          <button
            class="switch ${e.libbyGenToLibrary?"on":""}"
            role="switch"
            aria-checked=${e.libbyGenToLibrary?"true":"false"}
            aria-label="Also save her pictures to the library"
            ?disabled=${!this.canEdit}
            @click=${()=>this.edit({libbyGenToLibrary:!e.libbyGenToLibrary})}
          ></button>
        </div>
      </div>

      <div class="field">
        <div class="field-text">
          <div class="field-label">Candidates per picture</div>
          <div class="field-help">
            Her camera takes this many of each shot and a model that can see — the vision
            model, or hers — picks the one that is most her, in what she was asked to wear,
            with nothing broken, and clears everyone in it as an adult. One sends the first
            as it comes; more is slower and better. Without a model that can see, only one
            is ever taken.
          </div>
        </div>
        <div class="field-control">
          <select ?disabled=${!this.canEdit}
            @change=${o=>this.edit({libbyCameraCandidates:Number(o.target.value)})}>
            ${[1,2,3,4].map(o=>s`<option value=${o} ?selected=${(e.libbyCameraCandidates||2)===o}>${o}</option>`)}
          </select>
        </div>
      </div>

      ${this.renderCameraLoras(e)}

      <div class="field stack">
        <div class="field-text">
          <div class="field-label">Copying your pose</div>
          <div class="field-help">
            Send her a photo and ask her to pose like it: Automatic1111 or Forge with the
            ControlNet extension reads the pose with this preprocessor and model. Leave the
            model blank to switch it off. InvokeAI cannot do this from here.
          </div>
        </div>
        <div class="field-control" style="display:grid;gap:6px;grid-template-columns:1fr 1fr;">
          <input placeholder="openpose_full" .value=${e.libbyPoseModule??""} ?disabled=${!this.canEdit}
            @change=${o=>this.edit({libbyPoseModule:o.target.value})}/>
          <input placeholder="control_v11p_sd15_openpose" .value=${e.libbyPoseModel??""} ?disabled=${!this.canEdit}
            @change=${o=>this.edit({libbyPoseModel:o.target.value})}/>
        </div>
      </div>

      <div class="field stack">
        <div class="field-text">
          <div class="field-label">Keeping her face</div>
          <div class="field-help">
            Every picture she takes is steered towards her reference picture (set in her
            settings) with an IP-Adapter through ControlNet — a face model such as
            ip-adapter-plus-face keeps her face without copying the reference's clothes.
            Blank model is off.
          </div>
        </div>
        <div class="field-control" style="display:grid;gap:6px;grid-template-columns:1fr 1fr;">
          <input placeholder="ip-adapter-auto" .value=${e.libbyFaceModule??""} ?disabled=${!this.canEdit}
            @change=${o=>this.edit({libbyFaceModule:o.target.value})}/>
          <input placeholder="ip-adapter-plus-face_sd15" .value=${e.libbyFaceModel??""} ?disabled=${!this.canEdit}
            @change=${o=>this.edit({libbyFaceModel:o.target.value})}/>
        </div>
      </div>

      <div class="field stack">
        <div class="field-text">
          <div class="field-label">Clips</div>
          <div class="field-help">
            She can turn the last picture she sent into a few seconds of video, with the
            picture-to-video workflow under <b>Image generation → Video</b> — the same one
            the Video studio uses. ${e.libbyClipUrl&&(e.libbyClipWorkflow||(r=e.clipImageModels)!=null&&r.model)?s`It is set up, so she can.`:s`It is not set up yet, so she can't.`}
          </div>
        </div>
      </div>

      <div class="field">
        <div class="field-text">
          <div class="field-label">Her stories</div>
          <div class="field-help">
            While you are away she posts a picture and a line about her day, at most this
            many a day, never at night or within hours of the last. They wait around her
            avatar in the chat for a day.
          </div>
        </div>
        <div class="field-control" style="display:flex;gap:8px;align-items:center;">
          <select ?disabled=${!this.canEdit||!e.libbyStories}
            @change=${o=>this.edit({libbyStoriesPerDay:Number(o.target.value)})}>
            ${[1,2,3,4,6].map(o=>s`<option value=${o} ?selected=${(e.libbyStoriesPerDay||2)===o}>${o} a day</option>`)}
          </select>
          <button
            class="switch ${e.libbyStories?"on":""}"
            role="switch"
            aria-checked=${e.libbyStories?"true":"false"}
            aria-label="Let her post stories"
            ?disabled=${!this.canEdit}
            @click=${()=>this.edit({libbyStories:!e.libbyStories})}
          ></button>
        </div>
      </div>
    </section>`}async loadGenLists(){this.genError="";try{const e=await f.imageGenStatus();if(this.genStatus=e,!e.enabled||!e.reachable){e.enabled&&(this.genError=e.error||"The image generator isn't reachable.");return}this.genModels=(e.models??[]).map(t=>t.title||t.model_name).filter(Boolean),this.genLoras=(e.loras??[]).map(t=>t.name).filter(Boolean),this.genLoraTriggers=Object.fromEntries((e.loras??[]).map(t=>[t.name,(t.triggerPhrases??[]).join(", ")])),this.genBoards=(e.boards??[]).map(t=>t.name).filter(Boolean)}catch(e){this.genStatus=null,this.genError=e.message}}renderCameraLoras(e){const t=this.genLoras,i=e.libbyCameraLoras??[];return s`<div class="field stack">
      <div class="field-text">
        <div class="field-label">LoRAs she can choose</div>
        <div class="field-help">
          Ones she adds to a single picture when the shot calls for it — a pose, an act, a
          style — on top of the LoRAs above. Say when each one helps; that note is all she
          has to go on. Trigger words are added to the prompt with it.
        </div>
      </div>
      <div class="field-control" style="display:flex; flex-direction:column; gap:12px; align-items:stretch;">
        ${i.map((a,n)=>s`<div style="display:flex; flex-direction:column; gap:6px;">
          <div style="display:flex; gap:8px; align-items:center;">
            ${t.length?s`<select style="flex:1; min-width:0;" ?disabled=${!this.canEdit} aria-label="Optional LoRA ${n+1}"
                  @change=${r=>this.editCameraLora(n,{name:r.target.value})}>
                  ${(t.includes(a.name)?t:[a.name,...t]).map(r=>s`<option value=${r} ?selected=${r===a.name}>${r}</option>`)}
                </select>`:s`<input type="text" autocomplete="off" placeholder="LoRA name" style="flex:1; min-width:0;"
                  aria-label="Optional LoRA ${n+1}" .value=${a.name} ?disabled=${!this.canEdit}
                  @change=${r=>this.editCameraLora(n,{name:r.target.value})} />`}
            <input type="number" step="0.05" min="-2" max="2" style="width:90px;"
              aria-label="Optional LoRA ${n+1} strength" .value=${String(a.weight)} ?disabled=${!this.canEdit}
              @change=${r=>this.editCameraLora(n,{weight:Number(r.target.value)})} />
            <button class="btn-inline" title="Remove" aria-label="Remove optional LoRA ${n+1}" ?disabled=${!this.canEdit}
              @click=${()=>this.edit({libbyCameraLoras:i.filter((r,o)=>o!==n)})}>
              <span class="material-symbols-rounded" style="font-size:18px;">delete</span>
            </button>
          </div>
          <input type="text" autocomplete="off" maxlength="160" placeholder="When it helps — e.g. POV shots from above"
            aria-label="When optional LoRA ${n+1} helps" .value=${a.when} ?disabled=${!this.canEdit}
            @change=${r=>this.editCameraLora(n,{when:r.target.value})} />
          <input type="text" autocomplete="off" maxlength="200" placeholder="Trigger words (optional)"
            aria-label="Optional LoRA ${n+1} trigger words" .value=${a.trigger} ?disabled=${!this.canEdit}
            @change=${r=>this.editCameraLora(n,{trigger:r.target.value})} />
        </div>`)}
        <button class="btn-inline" style="align-self:flex-start; display:inline-flex; align-items:center; gap:6px;"
          ?disabled=${!this.canEdit||i.length>=12}
          @click=${()=>{const a=t.find(n=>!i.some(r=>r.name===n))??"";this.edit({libbyCameraLoras:[...i,{name:a,weight:1,when:"",trigger:this.genLoraTriggers[a]??""}]})}}>
          <span class="material-symbols-rounded" style="font-size:18px;">add</span>
          ${i.length?"Add another":"Add one she can choose"}
        </button>
      </div>
    </div>`}renderAI(){const e=this.settings,t=this.info;return s`
      <section class="card">
                <p class="card-sub">
          Tagging runs entirely on this server; no picture leaves it.
        </p>

        ${e?s`
              ${this.switchField("Enable auto-tagging","Master switch. Off means no tagging at all, including the ✨ button.",e.aiEnabled,i=>this.edit({aiEnabled:i}))}
              ${this.switchField("Tag on import","Tag new uploads and imports automatically. With this off, tagging only happens when you ask for it.",e.aiAutoTag,i=>this.edit({aiAutoTag:i}),!e.aiEnabled)}

              <div class="field">
                <div class="field-text">
                  <div class="field-label">Minimum confidence</div>
                  <div class="field-help">Suggestions the tagger is less sure of than this are dropped.</div>
                </div>
                <div class="field-control">
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    .value=${String(e.aiMinScore)}
                    ?disabled=${!this.canEdit||!e.aiEnabled}
                    @input=${i=>this.edit({aiMinScore:Number(i.target.value)})}
                  />
                  <span class="value">${e.aiMinScore.toFixed(2)}</span>
                </div>
              </div>

              <div class="field">
                <div class="field-text">
                  <div class="field-label">Maximum tags per item</div>
                  <div class="field-help">Only the highest-scoring suggestions are kept (1–100).</div>
                </div>
                <div class="field-control">
                  <input
                    type="number"
                    min="1"
                    max="100"
                    .value=${String(e.aiMaxTags)}
                    ?disabled=${!this.canEdit||!e.aiEnabled}
                    @change=${i=>this.edit({aiMaxTags:Number(i.target.value)})}
                  />
                </div>
              </div>

              ${t?s`
                    ${this.readOnlyField("Active tagger","Chosen at startup.",t.aiTagger)}
                    ${this.readOnlyField("Inference device","OPPAI_AI_DEVICE — needs a restart to change.",t.aiDevice)}
                    ${this.readOnlyField("Model directory","OPPAI_AI_MODEL_DIR — needs a restart to change.",t.aiModelDir)}
                  `:l}
            `:s`<div class="field-help">Loading…</div>`}
      </section>
    `}renderVision(){const e=this.settings,t=this.describe;return s`
      <section class="card">
                <p class="card-sub">
          A vision model on your network writes a sentence or three about each picture and clip. You can search
          them, they are shown in the viewer, and Libby reads them when a picture comes up. They are stored encrypted.
        </p>
        ${e?s`
              <div class="field stack">
                <div class="field-text">
                  <div class="field-label">Vision model</div>
                  <div class="field-help">
                    The server's address and the model to ask for. Blank turns describing off.
                    ${this.more(s`Any OpenAI-compatible server works if its model accepts images: Ollama or LM Studio
                      with a llava, qwen-vl or gemma3 build, or llama.cpp's server with an mmproj. The address ends in
                      <code>/v1</code>, as in <code>http://host:11434/v1</code>.`)}
                  </div>
                </div>
                <div class="field-control">
                  <input type="text" autocomplete="off" placeholder="http://host:11434/v1" .value=${e.visionUrl}
                    ?disabled=${!this.canEdit}
                    @change=${i=>this.edit({visionUrl:i.target.value})} />
                </div>
                <div class="field-control">
                  <input type="text" autocomplete="off" placeholder="Model name, e.g. qwen2.5vl:7b or llava" .value=${e.visionModel}
                    ?disabled=${!this.canEdit}
                    @change=${i=>this.edit({visionModel:i.target.value})} />
                </div>
                <div class="field-control">
                  <input type="password" autocomplete="new-password"
                    placeholder=${e.visionApiKeySet?"API key saved — enter to replace":"API key (optional)"}
                    .value=${e.visionApiKey} ?disabled=${!this.canEdit}
                    @change=${i=>this.edit({visionApiKey:i.target.value})} />
                </div>
              </div>
              ${this.switchField("Describe on import","Describe every new picture and clip once it has been tagged; the tags steer the model. Off means only when you ask, from the viewer.",e.visionAuto,i=>this.edit({visionAuto:i}),!e.visionUrl)}
              <div class="field">
                <div class="field-text">
                  <div class="field-label">Check the model</div>
                  <div class="field-help">
                    Sends a generated test picture and shows what comes back. Save the URL first.
                    ${this.describeNote?s`<div style="margin-top:6px; color:var(--oppai-text);">${this.describeNote}</div>`:l}
                  </div>
                </div>
                <div class="field-control">
                  <button class="btn" ?disabled=${!e.visionEnabled||this.describeBusy||this.dirty} @click=${()=>void this.probeVision()}>
                    ${this.describeBusy?"Asking…":"Test"}
                  </button>
                </div>
              </div>
              <div class="field">
                <div class="field-text">
                  <div class="field-label">Describe what has none</div>
                  <div class="field-help">
                    ${t?t.undescribed?`${t.undescribed.toLocaleString()} ${t.undescribed===1?"item has":"items have"} no description yet.${t.backfilling?" Working through them, one at a time.":""}`:"Everything that can be described has been.":"Loading…"}
                    Runs in the background, one item at a time; leave this page and it carries on.
                  </div>
                </div>
                <div class="field-control">
                  <button class="btn" ?disabled=${!e.visionEnabled||this.describeBusy||!t||!t.undescribed&&!t.backfilling}
                    @click=${()=>void this.toggleBackfill()}>
                    ${t!=null&&t.backfilling?"Stop":"Start"}
                  </button>
                  <button class="btn" title="Refresh the count" @click=${()=>void this.loadDescribe()}>
                    <span class="material-symbols-rounded" style="font-size:18px;">refresh</span>
                  </button>
                </div>
              </div>
            `:s`<div class="field-help">Loading…</div>`}
      </section>
    `}renderScraping(){const e=this.settings;return s`
      <section class="card">
        ${e?s`
              ${this.switchField("Respect robots.txt","Skip URLs a site asks crawlers not to fetch.",e.scrapeRespectRobots,t=>this.edit({scrapeRespectRobots:t}))}

              <div class="field">
                <div class="field-text">
                  <div class="field-label">Delay between requests</div>
                  <div class="field-help">
                    Minimum gap between two requests to the same host, in milliseconds (250–60000).
                  </div>
                </div>
                <div class="field-control">
                  <input
                    type="number"
                    min="250"
                    max="60000"
                    step="250"
                    .value=${String(e.scrapeDelayMs)}
                    ?disabled=${!this.canEdit}
                    @change=${t=>this.edit({scrapeDelayMs:Number(t.target.value)})}
                  />
                  <span class="value">ms</span>
                </div>
              </div>

              <div class="field stack">
                <div class="field-text">
                  <div class="field-label">User agent</div>
                  <div class="field-help">
                    The browser OppaiLib says it is. Blank uses an ordinary one, which many sites insist on.
                  </div>
                </div>
                <div class="field-control">
                  <input
                    type="text"
                    .value=${e.scrapeUserAgent}
                    ?disabled=${!this.canEdit}
                    @change=${t=>this.edit({scrapeUserAgent:t.target.value})}
                  />
                </div>
              </div>

              <div class="field stack">
                <div class="field-text">
                  <div class="field-label">Rule34.xxx API</div>
                  <div class="field-help">
                    Makes browsing Rule34 faster and gets the original files. Both are in your account options there.
                  </div>
                </div>
                <div class="field-control">
                  <input type="text" inputmode="numeric" autocomplete="off" placeholder="Rule34 user id"
                    .value=${e.rule34UserId} ?disabled=${!this.canEdit}
                    @change=${t=>this.edit({rule34UserId:t.target.value})} />
                </div>
                <div class="field-control">
                  <input type="password" autocomplete="new-password"
                    placeholder=${e.rule34ApiKeySet?"•••••••• (unchanged)":"Rule34 API key"}
                    ?disabled=${!this.canEdit}
                    @change=${t=>this.edit({rule34ApiKey:t.target.value})} />
                </div>
                ${e.rule34ApiKeySet?s`<div class="field-control">
                  <button type="button" class="btn-inline" ?disabled=${!this.canEdit}
                    @click=${()=>this.edit({rule34ApiKey:"",rule34ApiKeySet:!1})}>Clear saved key</button>
                </div>`:l}
              </div>

              <div class="field">
                <div class="field-text">
                  <div class="field-label">F95zone</div>
                  <div class="field-help">
                    Read through Launchy on your PC, signed in there: the site only shows itself to a person
                    at a browser.
                  </div>
                </div>
                <div class="field-control">
                  <button type="button" class="btn-inline" @click=${()=>this.openTab("launchy")}>Launchy settings</button>
                </div>
              </div>

            `:s`<div class="field-help">Loading…</div>`}
      </section>
    `}renderImageGen(){switch(this.openPart){case"video":return this.renderVideoGen();case"civitai":return this.renderCivitai();case"training":return this.renderTraining();default:return this.renderPictureGen()}}renderPictureGen(){const e=this.settings;return s`
      <section class="card">
        ${e?s`
              ${this.switchField("Draw pictures with ComfyUI",s`Create, sprites and Libby's pictures go to the ComfyUI set under Video instead of the generator below.
                  ${this.more(s`There are no nodes to set up: a checkpoint and a prompt are all it takes, and LoRAs, a VAE,
                    image to image, paint to fix and upscaling work as they do now. Fix faces, people in parts of the picture
                    and reference squares need custom nodes, so they aren't offered in this mode. The generator below is kept
                    for when you turn this off.`)}`,!!e.imageGenComfy,t=>this.edit({imageGenComfy:t}))}

              <div class="field stack">
                <div class="field-text">
                  <div class="field-label">Generator</div>
                  <div class="field-help">
                    The address of InvokeAI, Automatic1111, Forge or SD.Next on your network, as in
                    <code>http://192.168.1.10:7860</code>. OppaiLib works out which it is. Blank turns Create off.
                    ${this.genStatusLine(e)}
                  </div>
                </div>
                <div class="field-control">
                  <input type="text" autocomplete="off" placeholder="http://host:7860"
                    .value=${e.imageGenUrl} ?disabled=${!this.canEdit}
                    @change=${t=>this.edit({imageGenUrl:t.target.value})} />
                </div>
              </div>

              <div class="field stack">
                <div class="field-text">
                  <div class="field-label">Automatic1111 models folder</div>
                  <div class="field-help">
                    Lets OppaiLib install, edit and delete models. Not needed with InvokeAI.
                    ${this.more(s`Automatic1111, Forge and SD.Next have no way to be asked for that, so it is done in
                      their <code>models</code> folder: the one holding <code>Stable-diffusion</code> and <code>Lora</code>.
                      Map it into this container at <code>/a1111-models</code> and it is found by itself; give a path here
                      only if you mapped it somewhere else. Without it models are still listed and linked to Civitai.`)}
                    ${this.modelsFolderLine(e)}
                  </div>
                </div>
                <div class="field-control">
                  <input type="text" autocomplete="off" placeholder="/a1111-models"
                    .value=${e.imageGenModelsDir??""} ?disabled=${!this.canEdit}
                    @change=${t=>this.edit({imageGenModelsDir:t.target.value})} />
                </div>
              </div>

              <div class="field stack">
                <div class="field-text">
                  <div class="field-label">Forge Neo models folder</div>
                  <div class="field-help">
                    Only for moving models to Forge Neo while Automatic1111 is still the generator above.
                    ${this.more(s`Map its <code>models</code> folder into this container at <code>/forge-models</code>
                      and it is found by itself. Once Forge Neo is the generator, give its address above and this folder as
                      the models folder.`)}
                  </div>
                </div>
                <div class="field-control">
                  <input type="text" autocomplete="off" placeholder="/forge-models"
                    .value=${e.forgeModelsDir??""} ?disabled=${!this.canEdit}
                    @change=${t=>this.edit({forgeModelsDir:t.target.value})} />
                </div>
              </div>

              <div class="field stack">
                <div class="field-text">
                  <div class="field-label">Transfer models</div>
                  <div class="field-help">
                    Brings checkpoints, LoRAs and VAEs across from one generator's folders to another's. The
                    originals stay where they are. Save a changed folder first.
                    ${this.more(s`Descriptions, covers and what each file is linked to come with it. Files on one disk
                      are linked and take no room, and anything already there is skipped, so a transfer can be stopped and
                      run again. It goes on if you leave this screen.`)}
                  </div>
                  <oppai-model-transfer .canEdit=${this.canEdit}></oppai-model-transfer>
                </div>
              </div>

              ${this.renderGenCheck()}
              ${this.renderGenRestart()}
            `:s`<div class="field-help">Loading…</div>`}
      </section>`}renderCivitai(){const e=this.settings;return s`
      <section class="card">
        <p class="card-sub">Where Create finds models, links yours to their pages and installs new ones.</p>
        ${e?s`
              <div class="field stack">
                <div class="field-text">
                  <div class="field-label">Civitai API</div>
                  <div class="field-help">
                    The public mirror needs no key. Use <code>https://civitai.com/api/v1</code> with yours to see the
                    prompts behind posted pictures and your own account. The key stays on this server.
                  </div>
                </div>
                <div class="field-control">
                  <input type="text" autocomplete="off" placeholder="https://civitai.red/api/v1"
                    .value=${e.civitaiApiUrl} ?disabled=${!this.canEdit}
                    @change=${t=>this.edit({civitaiApiUrl:t.target.value})} />
                </div>
                <div class="field-control">
                  <input type="password" autocomplete="new-password"
                    placeholder=${e.civitaiKeySet?"•••••••• (unchanged)":"Civitai API key (optional)"}
                    ?disabled=${!this.canEdit}
                    @change=${t=>this.edit({civitaiApiKey:t.target.value})} />
                </div>
                ${e.civitaiKeySet?s`<div class="field-control">
                  <button type="button" class="btn-inline" ?disabled=${!this.canEdit}
                    @click=${()=>this.edit({civitaiApiKey:"",civitaiKeySet:!1})}>Clear saved key</button>
                </div>`:l}
              </div>
            `:s`<div class="field-help">Loading…</div>`}
      </section>`}renderTraining(){const e=this.settings;return s`
      <section class="card">
        <p class="card-sub">The trainer Create's Train screen sends your pictures to. It runs on its own, so a run
          carries on with the browser closed.</p>
        ${e?s`
              <div class="field stack">
                <div class="field-text">
                  <div class="field-label">Trainer</div>
                  <div class="field-help">
                    The trainer container's address, as in <code>http://192.168.1.10:7870</code>, and the
                    <code>TRAINER_TOKEN</code> it was started with. Blank hides training.
                    ${this.more(s`The container is <code>ghcr.io/noneye-byte/oppailib-trainer</code>, run on the machine
                      with the NVIDIA card. Mount the generator's models folder into it at <code>/models</code> and
                      checkpoints are read there; otherwise they are sent from Automatic1111's models folder. InvokeAI
                      fetches a finished LoRA from this address itself, so it has to be reachable from InvokeAI too.`)}
                  </div>
                </div>
                <div class="field-control">
                  <input type="text" autocomplete="off" placeholder="http://trainer:7870"
                    .value=${e.trainerUrl??""} ?disabled=${!this.canEdit}
                    @change=${t=>this.edit({trainerUrl:t.target.value})} />
                </div>
                <div class="field-control">
                  <input type="password" autocomplete="new-password"
                    placeholder=${e.trainerTokenSet?"•••••••• (unchanged)":"Trainer token"}
                    ?disabled=${!this.canEdit}
                    @change=${t=>this.edit({trainerToken:t.target.value})} />
                </div>
                ${e.trainerTokenSet?s`<div class="field-control">
                  <button type="button" class="btn-inline" ?disabled=${!this.canEdit}
                    @click=${()=>this.edit({trainerToken:"",trainerTokenSet:!1})}>Clear saved token</button>
                </div>`:l}
              </div>
            `:s`<div class="field-help">Loading…</div>`}
      </section>
    `}renderVideoGen(){const e=this.settings,t=(n,r,o)=>s`
      <details class="clip-paste" ?open=${o&&!!n}>
        <summary>Or paste a workflow of your own${n?o?" (in use)":" (not used while a model is picked)":""}</summary>
        <div class="field-help" style="margin:8px 0 6px;">
          For a model OppaiLib doesn't wire itself (LTX-Video, AnimateDiff, Hunyuan…): build it in ComfyUI, export it
          with <em>Workflow → Export (API)</em> and paste it here, with placeholders where a run varies, each as a whole
          value in quotes — <code>"{{prompt}}"</code>, <code>"{{negative}}"</code>, <code>"{{seed}}"</code>,
          <code>"{{image}}"</code> in a Load Image node, and optionally <code>"{{width}}"</code>, <code>"{{height}}"</code>,
          <code>"{{frames}}"</code>, <code>"{{fps}}"</code>, <code>"{{steps}}"</code>.
        </div>
        <textarea rows="4" placeholder='{"3": {"class_type": "KSampler", …}}'
          .value=${n} ?disabled=${!this.canEdit}
          @change=${u=>r(u.target.value)}></textarea>
      </details>`,i=e==null?void 0:e.clipImageModels,a=e==null?void 0:e.clipTextModels;return s`
      <section class="card">
        <p class="card-sub">
          Clips from words or from a picture, for the Video studio and for Libby. ComfyUI makes them, whichever
          generator draws the pictures.
        </p>
        ${e?s`
              <div class="field stack">
                <div class="field-text">
                  <div class="field-label">ComfyUI</div>
                  <div class="field-help">
                    Its address on your network, as in <code>http://192.168.1.10:8188</code>. Blank turns clips off. Save
                    it, and the files ComfyUI has are offered below.
                    ${this.comfyLine()}
                  </div>
                </div>
                <div class="field-control">
                  <input type="text" autocomplete="off" placeholder="http://comfyui:8188"
                    .value=${e.libbyClipUrl??""} ?disabled=${!this.canEdit}
                    @change=${n=>this.edit({libbyClipUrl:n.target.value})} />
                  <button type="button" class="btn-inline" ?disabled=${this.comfyBusy||!e.libbyClipUrl}
                    title="Read the lists again, after putting new files in ComfyUI's models folders"
                    @click=${()=>void this.loadComfy()}>${this.comfyBusy?"Reading…":"Refresh"}</button>
                </div>
              </div>
              <div class="field">
                <div class="field-text">
                  <div class="field-label">Give clips the whole card</div>
                  <div class="field-help">
                    The image generator lets go of its checkpoint before a clip renders, and loads it again for the next
                    picture. Turn it off if the two run on different cards, or the card has room for both.
                    ${this.more(s`A 14B Wan pair wants every gigabyte there is. Beside a checkpoint, ComfyUI moves part of
                      it to system memory, and a ten-minute clip takes an hour.`)}
                  </div>
                </div>
                <div class="field-control">
                  <button class="switch ${e.clipKeepImageModel?"":"on"}" role="switch"
                    aria-checked=${e.clipKeepImageModel?"false":"true"} aria-label="Unload the image model while a clip renders"
                    ?disabled=${!this.canEdit} @click=${()=>this.edit({clipKeepImageModel:!e.clipKeepImageModel})}></button>
                </div>
              </div>
              <div class="field">
                <div class="field-text">
                  <div class="field-label">Cut clips' backgrounds in ComfyUI</div>
                  <div class="field-help">
                    Cuts Libby out of a clip on the graphics card, far quicker than this server's processor does it.
                    ${this.more(s`Install <strong>ComfyUI-RMBG</strong> (by 1038lab) from ComfyUI Manager and restart
                      ComfyUI. Its models download themselves on first use, all but VRMBG's.`)}
                  </div>
                </div>
                <div class="field-control">
                  <button class="switch ${e.clipCutComfy?"on":""}" role="switch"
                    aria-checked=${e.clipCutComfy?"true":"false"} aria-label="Cut clips' backgrounds in ComfyUI"
                    ?disabled=${!this.canEdit} @click=${()=>this.edit({clipCutComfy:!e.clipCutComfy})}></button>
                </div>
              </div>
              ${e.clipCutComfy?s`<div class="field">
                <div class="field-text">
                  <div class="field-label">Cut with</div>
                  <div class="field-help">${At(e.clipCutModel)}</div>
                </div>
                <div class="field-control">
                  <select ?disabled=${!this.canEdit}
                    @change=${n=>this.edit({clipCutModel:n.target.value})}>
                    ${V.map(n=>s`<option value=${n.id}
                      ?selected=${(e.clipCutModel||V[0].id)===n.id}>${n.label}</option>`)}
                  </select>
                </div>
              </div>`:l}
              ${this.renderComfyCheck()}
            `:s`<div class="field-help">Loading…</div>`}
      </section>
      ${e?s`<section class="card">
        <h3>Models</h3>
        <div class="card-sub">
          What the Video studio starts with and what Libby's clips run. The studio can pick others for a clip.
          ${this.more(s`Wan 2.2's 14B models come as a pair: a <b>high-noise</b> model that sets out the motion over the
            first half of the steps and a <b>low-noise</b> one that finishes the detail. Each direction has its own pair,
            <code>i2v</code> from a picture and <code>t2v</code> from words. Beside them go the text encoder
            (<code>umt5_xxl</code>) and the VAE (<code>wan_2.1_vae</code>; only the 5B model uses <code>wan2.2_vae</code>).
            An all-in-one checkpoint has both inside and needs nothing beside it.`)}
        </div>
              ${this.renderClipModels("From a picture",s`Image to video: brings a still to life — what Animate on a
                picture and Libby's clips run.`,!0,i,n=>this.edit({clipImageModels:n}))}
              ${t(e.libbyClipWorkflow??"",n=>this.edit({libbyClipWorkflow:n}),!(i!=null&&i.model))}
              ${this.renderClipModels("From words",s`Text to video: a clip from a description alone. Optional.`,!1,a,n=>this.edit({clipTextModels:n}))}
              ${t(e.clipTextWorkflow??"",n=>this.edit({clipTextWorkflow:n}),!(a!=null&&a.model))}
      </section>
      <section class="card">
        <h3>Installing from Civitai</h3>
        <div class="card-sub">
          The folders Create → Video → <em>Find on Civitai</em> writes into. A blank one is not installed into.
          ${this.more(s`ComfyUI can't be asked to take a download, so the file is written straight into the folder it
            loads that kind from. Map each folder into the OppaiLib container and give the container's side of the mapping:
            the folder itself, such as <code>…/models/loras</code>, not the models folder above it.`)}
        </div>
              ${this.renderComfyFolder("diffusion_models","Wan models folder",s`Wan diffusion models: ComfyUI's
                  <code>models/diffusion_models</code> (<code>unet</code> on an older install), or wherever its
                  <code>extra_model_paths.yaml</code> points.`,e.comfyDiffusionDir,n=>this.edit({comfyDiffusionDir:n}))}
              ${this.renderComfyFolder("checkpoints","Checkpoints folder",s`All-in-one checkpoints, which carry their
                  own text encoder and VAE: <code>models/checkpoints</code>.`,e.comfyCheckpointDir,n=>this.edit({comfyCheckpointDir:n}))}
              ${this.renderComfyFolder("loras","LoRA folder",s`Wan LoRAs: <code>models/loras</code>.`,e.comfyLoraDir,n=>this.edit({comfyLoraDir:n}))}
              ${this.renderComfyFolder("vae","VAE folder",s`VAEs: <code>models/vae</code>.`,e.comfyVaeDir,n=>this.edit({comfyVaeDir:n}))}
      </section>`:l}
    `}comfyLine(){if(this.comfyErr)return s`<div class="field-status bad">${this.comfyErr}</div>`;const e=this.comfy;if(!e)return l;if(e.missing.length)return s`<div class="field-status bad">This ComfyUI has no ${e.missing.join(", ")} — it is older than Wan 2.2.
        Update it (<em>Manager → Update ComfyUI</em>, or <code>git pull</code> in its folder) and press Refresh.</div>`;const t=e.diffusion.length+e.checkpoints.length;return s`<div class="field-status ok">Found ${t} model${t===1?"":"s"}, ${e.textEncoders.length} text
      encoder${e.textEncoders.length===1?"":"s"}, ${e.vaes.length} VAE${e.vaes.length===1?"":"s"} and
      ${e.loras.length} LoRA${e.loras.length===1?"":"s"}.</div>`}async loadComfy(){var e;this.comfyBusy=!0,this.comfyErr="",f.comfyInstalls().then(({places:t})=>this.comfyFolder=t,()=>{});try{this.comfy=await f.comfyModels()}catch(t){this.comfy=null,(e=this.settings)!=null&&e.libbyClipUrl&&(this.comfyErr=t.message)}finally{this.comfyBusy=!1}}renderComfyFolder(e,t,i,a,n){var o;const r=(o=this.comfyFolder)==null?void 0:o[e];return s`<div class="field stack">
      <div class="field-text">
        <div class="field-label">${t}</div>
        <div class="field-help">
          ${i}
          ${r!=null&&r.dir?s`<div class="field-status ok">Installing into ${r.dir}.</div>`:r!=null&&r.problem?s`<div class="field-status bad">${r.problem}</div>`:l}
        </div>
      </div>
      <div class="field-control">
        <input type="text" autocomplete="off" placeholder="Not installed into"
          .value=${a??""} ?disabled=${!this.canEdit}
          @change=${u=>n(u.target.value)} />
      </div>
    </div>`}async runComfyCheck(){this.comfyCheckBusy=!0,this.comfyCheckErr="";try{this.comfyChecks=(await f.comfyCheck()).checks}catch(e){this.comfyCheckErr=e.message}finally{this.comfyCheckBusy=!1}this.loadComfy()}renderComfyCheck(){return s`<div class="field stack">
      <div class="field-text">
        <div class="field-label">Test ComfyUI</div>
        <div class="field-help">
          Checks that it answers, that it has the files picked below, and that the install folders are its own.
          Nothing is rendered or written. Save first.
        </div>
      </div>
      <div class="field-control">
        <button class="btn" ?disabled=${!this.canEdit||this.comfyCheckBusy||this.dirty} @click=${()=>void this.runComfyCheck()}>
          ${this.comfyCheckBusy?"Testing…":"Test"}
        </button>
      </div>
      ${this.comfyCheckErr?s`<div class="field-status bad">${this.comfyCheckErr}</div>`:l}
      ${this.comfyChecks?me(this.comfyChecks):l}
    </div>`}renderClipModels(e,t,i,a,n){const r=a??{model:"",checkpoint:!1,lowModel:"",textEncoder:"",vae:"",loras:[],steps:0,cfg:0,shift:0},o=this.comfy,u=h=>n({...r,...h}),g=(h,v,m)=>s`
      <option value="" ?selected=${!v}>${m}</option>
      ${(v&&!h.includes(v)?[v,...h]:h).map(w=>s`<option value=${w} ?selected=${w===v}>${w}</option>`)}`,b=(h,v,m,w,Y)=>s`
      <select aria-label=${h} ?disabled=${!this.canEdit}
        @change=${Ee=>Y(Ee.target.value)}>${g(v,m,w)}</select>`,M=(o==null?void 0:o.diffusion)??[],D=(o==null?void 0:o.checkpoints)??[],_=(o==null?void 0:o.loras)??[],oe=!!r.lowModel&&!r.checkpoint,xe=h=>{const v=D.includes(h)&&!M.includes(h),m=!v&&F(h)==="high";u({model:h,checkpoint:v,lowModel:m?pe(h,M)||r.lowModel:""})},H=(h,v)=>u({loras:r.loras.map((m,w)=>w===h?{...m,...v}:m)}),Ce=h=>{const v=[{name:h,weight:1,stage:F(h)}],m=pe(h,_);m&&!r.loras.some(Y=>Y.name===m)&&v.push({name:m,weight:1,stage:F(m)});const w=Qe(h)&&!r.steps&&!r.cfg?he:{};u({loras:[...r.loras,...v],...w})},U=o?je(o,i):null;return s`<div class="field stack">
      <div class="field-text">
        <div class="field-label">${e}</div>
        <div class="field-help">${t}</div>
      </div>
      <div class="clip-grid">
        <span>Model${oe?s`<small>high noise</small>`:l}</span>
        <select aria-label="${e}: model" ?disabled=${!this.canEdit} @change=${h=>xe(h.target.value)}>
          <option value="" ?selected=${!r.model}>None — ${i?"a pasted workflow, or no clips":"no clips from words"}</option>
          ${r.model&&!M.includes(r.model)&&!D.includes(r.model)?s`<option value=${r.model} selected>${r.model}</option>`:l}
          ${M.length?s`<optgroup label="Diffusion models">${M.map(h=>s`<option value=${h} ?selected=${h===r.model}>${h}</option>`)}</optgroup>`:l}
          ${D.length?s`<optgroup label="Checkpoints (all-in-one)">${D.map(h=>s`<option value=${h} ?selected=${h===r.model}>${h}</option>`)}</optgroup>`:l}
        </select>
        ${r.model&&!r.checkpoint?s`
          <span>Low noise</span>
          ${b(`${e}: low-noise model`,M,r.lowModel,"None — one model does it all (Wan 2.1, 5B)",h=>u({lowModel:h}))}
          <span>Text encoder</span>
          ${b(`${e}: text encoder`,(o==null?void 0:o.textEncoders)??[],r.textEncoder,"Pick one (umt5_xxl)",h=>u({textEncoder:h}))}
          <span>VAE</span>
          ${b(`${e}: VAE`,(o==null?void 0:o.vaes)??[],r.vae,"Pick one (wan_2.1_vae)",h=>u({vae:h}))}`:l}
        ${r.model&&r.checkpoint?s`
          <span>Text encoder</span>
          ${b(`${e}: text encoder`,(o==null?void 0:o.textEncoders)??[],r.textEncoder,"The checkpoint's own",h=>u({textEncoder:h}))}
          <span>VAE</span>
          ${b(`${e}: VAE`,(o==null?void 0:o.vaes)??[],r.vae,"The checkpoint's own",h=>u({vae:h}))}`:l}
        ${r.model?s`
          <span>LoRAs</span>
          <div class="clip-loras">
            ${r.loras.map((h,v)=>s`<div class="clip-lora">
              ${b(`${e}: LoRA ${v+1}`,_,h.name,"Pick a LoRA",m=>H(v,{name:m,stage:F(m)}))}
              <input type="number" step="0.05" min="-2" max="2" aria-label="${e}: LoRA ${v+1} strength"
                .value=${String(h.weight)} ?disabled=${!this.canEdit}
                @change=${m=>H(v,{weight:Number(m.target.value)})} />
              ${oe?s`<select class="stage" aria-label="${e}: LoRA ${v+1} goes on" ?disabled=${!this.canEdit}
                @change=${m=>H(v,{stage:m.target.value})}>
                <option value="" ?selected=${!h.stage}>Both</option>
                <option value="high" ?selected=${h.stage==="high"}>High noise</option>
                <option value="low" ?selected=${h.stage==="low"}>Low noise</option>
              </select>`:l}
              <button class="btn-inline" title="Remove" aria-label="Remove LoRA ${v+1}" ?disabled=${!this.canEdit}
                @click=${()=>u({loras:r.loras.filter((m,w)=>w!==v)})}>
                <span class="material-symbols-rounded" style="font-size:18px;">delete</span></button>
            </div>`)}
            ${_.length?s`<select aria-label="${e}: add a LoRA" ?disabled=${!this.canEdit||r.loras.length>=8}
              @change=${h=>{const v=h.target;v.value&&Ce(v.value),v.value=""}}>
              <option value="" selected>${r.loras.length?"Add another LoRA…":"Add a LoRA…"}</option>
              ${_.filter(h=>!r.loras.some(v=>v.name===h)).map(h=>s`<option value=${h}>${h}</option>`)}
            </select>`:s`<span class="field-help">${o?"ComfyUI has no LoRAs in models/loras.":"LoRAs are listed once ComfyUI answers."}</span>`}
          </div>
          <span>Steps · CFG · shift</span>
          <div class="clip-lora">
            <input type="number" min="0" max="100" step="1" placeholder="20" aria-label="${e}: steps"
              .value=${r.steps?String(r.steps):""} ?disabled=${!this.canEdit}
              @change=${h=>u({steps:Number(h.target.value)||0})} />
            <input type="number" min="0" max="30" step="0.5" placeholder="3.5" aria-label="${e}: CFG"
              .value=${r.cfg?String(r.cfg):""} ?disabled=${!this.canEdit}
              @change=${h=>u({cfg:Number(h.target.value)||0})} />
            <input type="number" min="0" max="50" step="0.5" placeholder="8" aria-label="${e}: shift"
              .value=${r.shift?String(r.shift):""} ?disabled=${!this.canEdit}
              @change=${h=>u({shift:Number(h.target.value)||0})} />
          </div>
          <span>Sampler · scheduler</span>
          <div class="clip-lora">
            ${b(`${e}: sampler`,(o==null?void 0:o.samplers)??[],r.sampler??"","euler",h=>u({sampler:h}))}
            ${b(`${e}: scheduler`,(o==null?void 0:o.schedulers)??[],r.scheduler??"","simple",h=>u({scheduler:h}))}
          </div>
          <span></span>
          <div class="field-help" style="margin:0;">Blank is Wan's own: 20 steps, CFG 3.5, shift 8 — or 4 steps at
            CFG 1 when a speed LoRA (lightx2v, Lightning) or a Rapid AIO is picked, which is all they work at.</div>
          ${Je(r)?s`<span></span>
            <div class="field-status bad" style="margin:0;">A speed file at CFG ${r.cfg} comes out burned and takes many
              times as long.
              <button type="button" class="btn-inline" ?disabled=${!this.canEdit} @click=${()=>u(he)}>Use 4 steps, CFG 1</button>
            </div>`:l}`:l}
      </div>
      ${U&&!r.model?s`<div class="field-control">
        <button type="button" class="btn-inline" ?disabled=${!this.canEdit} @click=${()=>n(U)}>
          Pick from what's installed: ${U.model}${U.lowModel?" + its low-noise twin":""}</button>
      </div>`:l}
    </div>`}async runGenCheck(){this.genCheckBusy=!0,this.genCheckErr="";try{this.genChecks=(await f.imageGenCheck()).checks}catch(e){this.genCheckErr=e.message}finally{this.genCheckBusy=!1}this.loadGenLists()}renderGenCheck(){return s`<div class="field stack">
      <div class="field-text">
        <div class="field-label">Test everything</div>
        <div class="field-help">
          Tries each step an install from Civitai takes, down to the start of a real download. No file is kept.
          Save first.
        </div>
      </div>
      <div class="field-control">
        <button class="btn" ?disabled=${!this.canEdit||this.genCheckBusy||this.dirty} @click=${()=>void this.runGenCheck()}>
          ${this.genCheckBusy?"Testing…":"Test"}
        </button>
      </div>
      ${this.genCheckErr?s`<div class="field-status bad">${this.genCheckErr}</div>`:l}
      ${this.genChecks?me(this.genChecks):l}
    </div>`}renderGenRestart(){const e=this.genStatus;if(!(e!=null&&e.reachable)||e.backend!=="a1111")return l;const t=this.genRestart==="Restarting…";return s`<div class="field">
      <div class="field-text">
        <div class="field-label">Restart ${ce(e)}</div>
        <div class="field-help">
          ${e.canRestart?"It reads ADetailer's detectors and its extensions only when it starts. Back in a minute or two; a picture it is drawing is lost.":s`It can only be restarted from here when it is started with <code>--api-server-stop</code> — add that to
                COMMANDLINE_ARGS beside <code>--api</code> and restart it by hand once.`}
        </div>
        ${this.genRestart&&!t?s`<div class="field-status">${this.genRestart}</div>`:l}
      </div>
      <div class="field-control">
        <button class="btn" ?disabled=${!this.canEdit||t} @click=${()=>void this.restartGen()}>
          ${t?"Restarting…":"Restart"}
        </button>
      </div>
    </div>`}async restartGen(){if(!confirm("Restart Automatic1111? It takes a minute or two, and a picture it is drawing now is lost."))return;this.genRestart="Restarting…";try{await f.restartGenerator()}catch(i){this.genRestart=i.message;return}const e=Date.now();let t=!1;for(;this.isConnected&&Date.now()-e<5*6e4;){await new Promise(a=>setTimeout(a,3e3));const i=await f.imageGenStatus().catch(()=>null);if(!(i!=null&&i.reachable)){t=!0;continue}if(t||Date.now()-e>45e3){this.genRestart="Automatic1111 is back.",this.loadGenLists();return}}this.genRestart="It hasn't come back yet — look at it where it runs."}genStatusLine(e){const t=this.genStatus;if(!e.imageGenUrl.trim()&&!e.imageGenComfy)return l;let i,a=!1;if(this.dirty)i="Save to check it.";else if(t)if(!t.reachable)i=`Not reachable${t.error?`: ${t.error}`:"."}`,a=!0;else{const n=ce(t),r=(t.models??[]).length,o=(t.loras??[]).length;i=`Connected to ${n} — ${r} ${r===1?"model":"models"}, ${o} ${o===1?"LoRA":"LoRAs"}.`}else{if(!this.genError)return s`<div class="field-status">Checking…</div>`;i=this.genError,a=!0}return s`<div class="field-status ${a?"bad":""}">${i}</div>`}modelsFolderLine(e){const t=this.genStatus;if(this.dirty)return s`<div class="field-status">Save to check it.</div>`;if(!(t!=null&&t.reachable))return l;if(t.backend==="invokeai")return s`<div class="field-status">Not needed: InvokeAI installs and edits models itself.</div>`;if(t.backend==="comfyui")return s`<div class="field-status">Not used in ComfyUI mode: its folders are the ones set under Video.</div>`;if(t.manageModels){const i=!(e.imageGenModelsDir??"").trim();return s`<div class="field-status ok">
        Using <code>${t.modelsDir}</code>${i?" — found mounted, so there is nothing to set":""}. Models can be installed, edited and deleted.
      </div>`}return t.modelsDirProblem?s`<div class="field-status bad">${t.modelsDirProblem}.</div>`:s`<div class="field-status">Nothing is mounted at <code>/a1111-models</code> and no path is set.</div>`}renderLibrary(){const e=this.stats;if(!e)return s`<section class="card"><p class="card-sub">Counting…</p></section>`;const t=new Map(e.kinds.map(i=>[i.kind,i]));return s`
      <section class="card">
                <p class="card-sub" style="padding-bottom:0;">
          ${e.items} ${e.items===1?"item":"items"} · ${S(e.bytes)} stored ·
          ${e.tags} ${e.tags===1?"tag":"tags"}
        </p>
        <div class="stat-grid">
          ${Object.keys(de).map(i=>{const a=t.get(i);return s`<div class="stat">
              <div class="stat-num">${(a==null?void 0:a.count)??0}</div>
              <div class="stat-label">${de[i].label} · ${S((a==null?void 0:a.bytes)??0)}</div>
            </div>`})}
        </div>
      </section>
    `}renderPasskeys(){const e=this.passkeyList;return s`
      <section class="card">
        <h3>Passkeys</h3>
        <p class="card-sub">
          Sign in with your device's fingerprint, face or PIN instead of your password, which keeps working
          either way.
        </p>

        ${this.passkeyError?s`<div class="banner error">
              <span class="material-symbols-rounded" style="font-size:18px;">error</span>${this.passkeyError}
            </div>`:l}
        ${this.passkeyMsg?s`<div class="banner ok">
              <span class="material-symbols-rounded" style="font-size:18px;">check_circle</span>${this.passkeyMsg}
            </div>`:l}

        ${e&&!e.available?s`<div class="banner info">
              <span class="material-symbols-rounded" style="font-size:18px;">lock</span>
              ${e.reason}
            </div>`:l}

        ${e===null?s`<p class="field-help">Checking…</p>`:e.passkeys.length===0?s`<p class="field-help">
                No passkeys yet.
              </p>`:s`
                <div class="pk-list">
                  ${e.passkeys.map(t=>this.renderPasskeyRow(t))}
                </div>
              `}

        ${e!=null&&e.available?s`
              <div class="pk-add">
                <input
                  type="text"
                  placeholder="Name this device — e.g. “Work laptop”"
                  .value=${this.passkeyName}
                  ?disabled=${this.passkeyBusy}
                  @input=${t=>this.passkeyName=t.target.value}
                />
                <button class="btn-primary" ?disabled=${this.passkeyBusy} @click=${this.addPasskey}>
                  <span class="material-symbols-rounded" style="font-size:20px;">add</span>
                  ${this.passkeyBusy?"Waiting for your device…":"Add a passkey"}
                </button>
              </div>
            `:l}

        ${e!=null&&e.relyingPartyId?s`<p class="field-help">
              Passkeys added here only work at <code>${e.relyingPartyId}</code>. Add another for any other address
              you open OppaiLib at.
            </p>`:l}
      </section>
    `}renderPasskeyRow(e){const t=this.passkeyRenaming===e.id,i=this.passkeyRevoking===e.id;return s`
      <div class="pk-row">
        <span class="material-symbols-rounded pk-icon">${e.synced?"cloud_sync":"key"}</span>
        <div class="pk-body">
          ${t?s`<div class="pk-rename">
                <input
                  type="text"
                  .value=${this.passkeyName}
                  @input=${a=>this.passkeyName=a.target.value}
                />
                <button class="btn-inline" @click=${()=>void this.savePasskeyName(e)}>Save</button>
                <button class="btn-inline" @click=${()=>this.passkeyRenaming=null}>Cancel</button>
              </div>`:s`<div class="pk-name">${e.name}</div>`}
          <div class="pk-meta">
            ${e.synced?"Synced to your account":"This device only"}
            · added ${ge(e.createdAt)}
            · ${e.lastUsedAt?`last used ${ge(e.lastUsedAt)}`:"never used"}
          </div>
          ${i?s`<div class="pk-revoke">
                <p class="field-help">
                  Confirm with your password. A signed-in browser isn't proof of who's at
                  the keyboard, and this is the first thing someone taking over an account
                  would do.
                </p>
                <input
                  type="password"
                  autocomplete="current-password"
                  placeholder="Your password"
                  .value=${this.passkeyPassword}
                  @input=${a=>this.passkeyPassword=a.target.value}
                />
                <div class="pk-revoke-actions">
                  <button class="btn" @click=${this.cancelRevoke}>Cancel</button>
                  <button class="btn danger" ?disabled=${this.passkeyBusy||!this.passkeyPassword}
                    @click=${()=>void this.revokePasskey(e)}>
                    ${this.passkeyBusy?"Removing…":"Remove it"}
                  </button>
                </div>
              </div>`:l}
        </div>
        ${t||i?l:s`<div class="pk-actions">
              <button class="btn-inline" title="Rename" aria-label="Rename ${e.name}" @click=${()=>this.startRename(e)}>
                <span class="material-symbols-rounded" style="font-size:18px;">edit</span>
              </button>
              <button class="btn-inline" title="Remove" aria-label="Remove ${e.name}" @click=${()=>this.startRevoke(e)}>
                <span class="material-symbols-rounded" style="font-size:18px;">delete</span>
              </button>
            </div>`}
      </div>
    `}async loadPasskeys(){try{this.passkeyList=await f.passkeys()}catch(e){this.passkeyError=e.message}}startRename(e){this.passkeyRenaming=e.id,this.passkeyRevoking=null,this.passkeyName=e.name}async savePasskeyName(e){const t=this.passkeyName.trim();if(t)try{await f.renamePasskey(e.id,t),this.passkeyRenaming=null,this.passkeyName="",await this.loadPasskeys()}catch(i){this.passkeyError=i.message}}startRevoke(e){this.passkeyRevoking=e.id,this.passkeyRenaming=null,this.passkeyPassword="",this.passkeyError=""}async revokePasskey(e){this.passkeyBusy=!0,this.passkeyError="";try{await f.revokePasskey(e.id,this.passkeyPassword),this.passkeyRevoking=null,this.passkeyPassword="",this.passkeyMsg=`Removed “${e.name}”.`,await this.loadPasskeys()}catch(t){this.passkeyError=t.message}finally{this.passkeyBusy=!1}}renderAccount(){var e,t,i;return s`
      <section class="card">
        <div class="who">
          <span class="face" aria-hidden="true">${(((e=this.user)==null?void 0:e.username)??"?").slice(0,2).toUpperCase()}</span>
          <div class="name">${(t=this.user)==null?void 0:t.username}<span>${(i=this.user)!=null&&i.isAdmin?"Admin":"Member"}</span></div>
          ${this.renderSignOut("btn")}
        </div>
      </section>
      ${this.renderPasskeys()}
      <section class="card">
        <h3>Password</h3>

        ${this.pwErr?s`<div class="banner error">
              <span class="material-symbols-rounded" style="font-size:18px;">error</span>${this.pwErr}
            </div>`:l}
        ${this.pwMsg?s`<div class="banner ok">
              <span class="material-symbols-rounded" style="font-size:18px;">check_circle</span>${this.pwMsg}
            </div>`:l}

        <div class="pw">
          <input
            type="password"
            placeholder="Current password"
            autocomplete="current-password"
            .value=${this.pwCurrent}
            @input=${a=>this.pwCurrent=a.target.value}
          />
          <input
            type="password"
            placeholder="New password (8+ characters)"
            autocomplete="new-password"
            .value=${this.pwNew}
            @input=${a=>this.pwNew=a.target.value}
          />
          <input
            type="password"
            placeholder="Confirm new password"
            autocomplete="new-password"
            .value=${this.pwConfirm}
            @input=${a=>this.pwConfirm=a.target.value}
          />
          <div>
            <button
              class="btn-primary"
              ?disabled=${this.pwBusy||!this.pwCurrent||!this.pwNew}
              @click=${this.changePassword}
            >
              <span class="material-symbols-rounded" style="font-size:20px;">key</span>
              ${this.pwBusy?"Changing…":"Change password"}
            </button>
          </div>
        </div>
      </section>
    `}renderStorage(){var t;const e=this.storage;return s`
      <section class="card">
        ${this.storageErr?s`<div class="banner error">
              <span class="material-symbols-rounded" style="font-size:18px;">error</span>${this.storageErr}
            </div>`:l}

        ${((e==null?void 0:e.warnings)??[]).map(i=>s`<div class="banner error">
          <span class="material-symbols-rounded" style="font-size:18px;">warning</span>${i}
        </div>`)}

        <div class="diag-actions">
          <button class="btn-primary" ?disabled=${this.storageBusy} @click=${this.loadStorage}>
            <span class="material-symbols-rounded" style="font-size:20px;">refresh</span>
            ${this.storageBusy?"Reading…":"Refresh"}
          </button>
          ${(t=this.user)!=null&&t.isAdmin?s`<button class="btn" ?disabled=${this.storageBusy} @click=${this.runCleanup}>
                <span class="material-symbols-rounded" style="font-size:20px;">mop</span>
                Reclaim space
              </button>`:l}
          <span class="field-help grow">
            Reclaiming clears unfinished uploads and scratch files left by jobs that have ended. It never
            touches your media, Libby's memories or model files.
          </span>
        </div>

        ${e?s`
              ${e.pendingBytes>0?s`<p class="field-help">
                    Uploads in progress still need about ${S(e.pendingBytes)}.
                  </p>`:l}
              ${e.mappings.map(i=>this.renderMapping(i))}
              <h4 class="diag-head">Reclaimable now</h4>
              ${e.reclaimable.map(i=>s`<p class="field-help">
                ${i.label}: <strong>${S(i.bytes)}</strong>${i.note?s` — ${i.note}`:l}
              </p>`)}
            `:s`<p class="field-help">${this.storageBusy?"Reading…":"No reading yet."}</p>`}
      </section>
    `}renderMapping(e){const t=e.totalBytes>0?Math.round(e.usedBytes/e.totalBytes*100):0;return s`
      <div class="mapping">
        <div class="mapping-name">
          ${e.label}
          <code>${e.path}</code>
          ${e.exists?l:s`<span class="bad">not mapped</span>`}
          ${e.exists&&!e.writable?s`<span class="bad">read-only</span>`:l}
        </div>
        <div class="bar"><span class=${t>=90?"full":""} style="width:${t}%"></span></div>
        <p class="field-help">
          ${e.error?e.error:s`${S(e.freeBytes)} free of ${S(e.totalBytes)} (${t}% used)`}
          ${(e.contents??[]).map(i=>s` · ${i.label}: ${S(i.bytes)}${i.count?s` (${i.count})`:l}`)}
        </p>
        <p class="field-help">${e.purpose} Set with <code>${e.env}</code>.</p>
      </div>
    `}renderDiagnostics(){const e=this.diag,t=this.uiDiag;return s`
      <section class="card">
        ${this.diagErr?s`<div class="banner error">
              <span class="material-symbols-rounded" style="font-size:18px;">error</span>${this.diagErr}
            </div>`:l}

        <div class="diag-actions">
          <button class="btn-primary" ?disabled=${this.diagBusy} @click=${this.loadDiagnostics}>
            <span class="material-symbols-rounded" style="font-size:20px;">refresh</span>
            ${this.diagBusy?"Reading…":"Refresh"}
          </button>
          <button class="btn" ?disabled=${this.diagBusy||!e} @click=${this.resetDiagnostics}>
            <span class="material-symbols-rounded" style="font-size:20px;">restart_alt</span>
            Reset counters
          </button>
          <span class="field-help grow">
            Reset, reproduce the slow thing, then refresh — totals for the whole
            uptime are hard to read anything out of.
          </span>
        </div>

        ${e?s`
              ${e.dbWal?l:s`<div class="banner error">
                    <span class="material-symbols-rounded" style="font-size:18px;">warning</span>
                    The database isn't in WAL mode, so every query runs one at a time.
                    This is usually because it lives on a network share — move it to a
                    local disk and restart.
                  </div>`}

              <div class="stat-grid">
                ${this.diagStat("Uptime",zt(e.uptimeSeconds))}
                ${this.diagStat("Requests",String(e.metrics.counters["http.requests"]??0))}
                ${this.diagStat("Server errors",String(e.metrics.counters["http.status.5xx"]??0))}
                ${this.diagStat("Memory",`${e.heapMB} MB heap · ${e.sysMB} MB total`)}
                ${this.diagStat("Goroutines",`${e.goroutines} on ${e.numCpu} CPUs`)}
                ${this.diagStat("Database",e.dbWal?`WAL · ${e.dbInUse}/${e.dbOpenConns} in use`:"serialized (no WAL)")}
              </div>

              <h4 class="diag-head">Slowest by total time</h4>
              <p class="field-help">
                <code>http.…</code> is this server handling a request;
                <code>scrape.fetch.…</code> is it waiting on someone else's site.
                Percentiles are estimates from fixed buckets.
              </p>
              ${e.metrics.timings.length===0?s`<p class="field-help">Nothing measured in this window yet.</p>`:s`
                    <div class="diag-scroll">
                      <table class="diag-table">
                        <thead>
                          <tr>
                            <th>What</th><th>Calls</th><th>Avg</th><th>p95</th><th>Worst</th>
                          </tr>
                        </thead>
                        <tbody>
                          ${e.metrics.timings.slice(0,25).map(i=>s`<tr>
                              <td class="diag-name">${i.name}</td>
                              <td>${i.count}</td>
                              <td>${i.avgMs} ms</td>
                              <td>${i.p95Ms} ms</td>
                              <td class=${i.maxMs>=3e3?"diag-bad":""}>${i.maxMs} ms</td>
                            </tr>`)}
                        </tbody>
                      </table>
                    </div>
                  `}

              ${this.renderFetchHealth(e)}

              <h4 class="diag-head">This browser</h4>
              <p class="field-help">
                Complete Lit component updates include template work and the DOM commit.
                A slow update takes over one 16 ms frame. Long tasks are browser main-thread
                stalls over 50 ms; layout shift excludes movement caused by your input.
              </p>
              ${t?s`
                    <div class="stat-grid">
                      ${this.diagStat("UI updates",String(t.updates))}
                      ${this.diagStat("Slow updates",String(t.slowUpdates))}
                      ${this.diagStat("Long tasks",`${t.longTasks} · ${Math.round(t.longTaskMs)} ms`)}
                      ${this.diagStat("Layout shift",`${t.layoutShifts} · ${t.layoutShiftScore}`)}
                    </div>
                    ${t.timings.length===0?s`<p class="field-help">No profiled component has updated in this window yet.</p>`:s`
                          <div class="diag-scroll">
                            <table class="diag-table">
                              <thead>
                                <tr><th>Component</th><th>Updates</th><th>Avg</th><th>p95</th><th>Slow</th><th>Worst</th></tr>
                              </thead>
                              <tbody>
                                ${t.timings.map(i=>s`<tr>
                                  <td class="diag-name">${i.name}</td>
                                  <td>${i.count}</td>
                                  <td>${i.avgMs} ms</td>
                                  <td>${i.p95Ms} ms</td>
                                  <td class=${i.slow?"diag-bad":""}>${i.slow}</td>
                                  <td class=${i.maxMs>16?"diag-bad":""}>${i.maxMs} ms</td>
                                </tr>`)}
                              </tbody>
                            </table>
                          </div>
                        `}
                  `:s`<p class="field-help">Refresh to read browser timings.</p>`}
            `:s`<p class="field-help">${this.diagBusy?"Reading…":"No snapshot yet."}</p>`}
      </section>
    `}renderFetchHealth(e){const t=e.metrics.counters,i=[["Fetches completed",t["scrape.fetch.ok"]??0,"Pages and listings fetched successfully."],["Retried",t["scrape.fetch.retry"]??0,"A site failed transiently and we tried again."],["Gave up",t["scrape.fetch.exhausted"]??0,"Still failing after every retry."],["Queued behind another request",t["scrape.host_queued"]??0,"A steady number here means we're fanning out wider than the site allows."],["Asked to back off",t["scrape.fetch.backoff_too_long"]??0,"A site asked for a longer wait than we'll hold a click open for."]];return i.every(([,a])=>a===0)?l:s`
      <h4 class="diag-head">Outbound fetches</h4>
      ${i.map(([a,n,r])=>n===0?l:s`<div class="diag-row"><strong>${n}</strong> ${a} <span class="field-help">— ${r}</span></div>`)}
    `}diagStat(e,t){return s`<div class="stat">
      <div class="stat-num diag-stat-num">${t}</div>
      <div class="stat-label">${e}</div>
    </div>`}renderAbout(){const e=this.info;return e?s`
      <section class="card">
        ${this.readOnlyField("Version","The running build.",e.version)}
        ${this.readOnlyField("Libby features","Included in this exact server build.",(e.features??[]).join(" · ")||"legacy build")}
        ${this.readOnlyField("Video thumbnails","Posters need ffmpeg on the server's PATH.",e.ffmpeg?"ffmpeg available":"ffmpeg missing — posters disabled")}
        ${this.readOnlyField("Media directory","Where encrypted blobs live.",e.mediaDir)}
        ${this.readOnlyField("Database","SQLite metadata store.",e.dbPath)}
        ${this.readOnlyField("Session length","How long a login stays valid.",`${e.sessionHours} hours`)}
      </section>
    `:l}more(e){return s`<details class="more"><summary>More</summary><div>${e}</div></details>`}switchField(e,t,i,a,n=!1){const r=!this.canEdit||n;return s`
      <div class="field">
        <div class="field-text">
          <div class="field-label">${e}</div>
          <div class="field-help">${t}</div>
        </div>
        <div class="field-control">
          <button
            class="switch ${i?"on":""}"
            role="switch"
            aria-checked=${i?"true":"false"}
            aria-label=${e}
            ?disabled=${r}
            @click=${()=>a(!i)}
          ></button>
        </div>
      </div>
    `}readOnlyField(e,t,i){return s`
      <div class="field">
        <div class="field-text">
          <div class="field-label">${e}</div>
          <div class="field-help">${t}</div>
        </div>
        <div class="field-control"><span class="ro">${i}</span></div>
      </div>
    `}};c.styles=[W,te,ie,O`
      /* Pages down the left and one of them on the right, the pair of them in the middle
         of the screen: at the full width of a desktop a setting's name and its control
         were a foot apart. */
      .shell {
        display: grid;
        grid-template-columns: 248px minmax(0, 860px);
        justify-content: center;
        gap: 36px;
        align-items: start;
      }
      .cat-rail {
        position: sticky;
        top: 0;
        max-height: calc(100vh - 78px);
        overflow-y: auto;
        /* It scrolls on a short screen, and says so by fading out at the foot. */
        mask-image: linear-gradient(to bottom, #000 calc(100% - 26px), transparent);
        scrollbar-width: none;
        display: flex;
        flex-direction: column;
        gap: 2px;
        padding: 4px 4px 26px;
      }
      .cat-rail::-webkit-scrollbar { display: none; }
      .find {
        position: sticky;
        top: 0;
        z-index: 1;
        margin: 0 0 4px;
        padding-bottom: 4px;
        background: var(--oppai-bg);
      }
      .find input { padding-left: 42px; padding-right: 42px; }
      .find > .material-symbols-rounded { position: absolute; left: 13px; top: 12px; font-size: 20px; color: var(--oppai-text-muted); pointer-events: none; }
      .find button {
        position: absolute; right: 2px; top: 2px; width: 40px; height: 40px; border: 0; border-radius: 10px;
        display: grid; place-items: center; background: none; color: var(--oppai-text-muted); cursor: pointer;
      }
      .cat-head {
        padding: 11px 12px 3px;
        font-size: 13px;
        font-weight: 600;
        color: var(--oppai-text-muted);
      }
      .cat-row {
        box-sizing: border-box;
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        min-height: 38px;
        padding: 5px 12px;
        border: 0;
        border-radius: 12px;
        background: transparent;
        color: var(--oppai-text);
        font: inherit;
        font-size: 16px;
        font-weight: 500;
        text-align: left;
        cursor: pointer;
      }
      .cat-row > .material-symbols-rounded { flex-shrink: 0; font-size: 21px; }
      .cat-label { flex: 1; min-width: 0; }
      .cat-about { display: none; }
      .cat-row.hit .cat-about { display: block; font-size: 13px; font-weight: 400; color: var(--oppai-text-muted); }
      .cat-row .go { display: none; }
      .cat-row:hover { background: var(--oppai-nav-hover); }
      .cat-row.on { background: var(--oppai-primary); color: var(--oppai-on-primary); font-weight: 600; }
      .cat-row.danger { color: var(--oppai-error); }
      .cat-none { padding: 14px 12px; font-size: 14px; color: var(--oppai-text-muted); }
      .cat-sep { height: 1px; margin: 10px 12px; background: var(--oppai-border); flex-shrink: 0; }

      .panel-col { min-width: 0; padding: 4px 0 24px; }
      .panel-head { margin: 0 2px 18px; }
      .panel-title { margin: 0; font-size: 32px; font-weight: 700; line-height: 1.15; letter-spacing: -0.03em; }
      .panel-about { margin: 4px 0 0; max-width: 62ch; font-size: 15px; color: var(--oppai-text-muted); }
      .panel-back { display: none; }
      .parts { display: flex; gap: 6px; margin: 16px 0 0; }
      .parts button {
        min-height: 44px; padding: 0 18px; border: 0; border-radius: 12px; background: var(--oppai-surface);
        color: var(--oppai-text); font: inherit; font-size: 15px; font-weight: 600; white-space: nowrap; cursor: pointer;
      }
      .parts button.on { background: var(--oppai-primary); color: var(--oppai-on-primary); }

      @media (max-width: 1240px) {
        /* Narrow enough for the dock to reach under the pages. */
        .shell { gap: 24px; }
        .cat-rail { max-height: calc(100vh - 78px - var(--oppai-dock-clear)); }
      }
      /* The pages, then the page: a strip of thirteen names above the panel could only be
         read by dragging it sideways, and showed three of them. */
      @media (max-width: 860px) {
        .shell { display: block; }
        .shell.in-page .cat-rail, .shell:not(.in-page) .panel-col { display: none; }
        .cat-rail { position: static; max-height: none; overflow: visible; padding: 4px 0 16px; mask-image: none; }
        .cat-head { padding: 16px 4px 6px; font-size: 14px; }
        .cat-row { min-height: 60px; gap: 14px; padding: 9px 14px; background: var(--oppai-surface); }
        .cat-row:hover { background: var(--oppai-surface-2); }
        .cat-row.on { background: var(--oppai-surface); color: var(--oppai-text); font-weight: 500; }
        .cat-row .cat-about { display: block; margin-top: 1px; font-size: 13px; line-height: 1.35; color: var(--oppai-text-muted); }
        .cat-row .go { display: block; color: var(--oppai-text-muted); }
        .cat-sep { visibility: hidden; margin: 4px 0; }
        .panel-back {
          display: inline-flex; align-items: center; gap: 6px; min-height: 44px; margin: 0 0 2px -6px; padding: 0 12px 0 6px; border: 0;
          border-radius: 12px; background: none; color: var(--oppai-text-dim); font: inherit; font-size: 16px; font-weight: 600; cursor: pointer;
        }
        .panel-title { font-size: 28px; }
        .parts { margin-inline: -14px; padding-inline: 14px; overflow-x: auto; scrollbar-width: none; }
        .parts::-webkit-scrollbar { display: none; }
        .parts button { flex: none; padding: 0 15px; }
      }

      /* In Libby's own settings the chat has drawn the page already, and its sections run
         down it flat. */
      .embedded .card { background: none; border-radius: 0; padding: 0; }
      .embedded .card + .card { border-top: 1px solid var(--oppai-border); }

      .who { display: flex; align-items: center; gap: 14px; padding: 16px 0; }
      .who .face {
        width: 52px; height: 52px; flex-shrink: 0; display: grid; place-items: center; border-radius: 50%;
        background: var(--oppai-primary); color: var(--oppai-on-primary); font-size: 20px; font-weight: 700;
      }
      .who .name { flex: 1; min-width: 0; font-size: 19px; font-weight: 650; overflow-wrap: anywhere; }
      .who .name span { display: block; font-size: 14px; font-weight: 400; color: var(--oppai-text-muted); }
      .checks {
        list-style: none;
        margin: 10px 0 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 8px;
        font-size: 13px;
      }
      .checks li { display: flex; gap: 8px; align-items: flex-start; overflow-wrap: anywhere; }
      .checks .material-symbols-rounded { font-size: 18px; flex-shrink: 0; }
      .checks .ok .material-symbols-rounded { color: var(--oppai-primary-bright); }
      .checks .bad .material-symbols-rounded { color: var(--oppai-error); }
      .checks .skip .material-symbols-rounded { color: var(--oppai-text-muted); }
      /* Libby's voices: one row per voice, installed first. */
      .voice-list {
        list-style: none; margin: 0; padding: 0; width: 100%;
        display: grid; gap: 6px;
      }
      .voice-list li {
        display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
        padding: 8px 10px; border: 1px solid var(--md-sys-color-outline-variant); border-radius: 10px;
        font-size: 13px;
      }
      .voice-list li > span:first-child { flex: 1; min-width: 0; display: grid; }
      .voice-list small, .voice-list .hint { color: var(--md-sys-color-on-surface-variant); font-size: 11px; }
      .voice-list .voice-error { flex-basis: 100%; color: var(--md-sys-color-error); font-size: 11px; font-style: normal; }

      /* Video: one direction's Wan files, a label beside each picker. */
      .clip-grid {
        display: grid; grid-template-columns: 136px minmax(0, 1fr); gap: 8px 12px; align-items: center;
        margin-top: 12px; font-size: 14px;
      }
      .clip-grid > span { color: var(--oppai-text-dim); }
      .clip-grid > span small { display: block; font-size: 12px; color: var(--oppai-text-muted); }
      .clip-grid select {
        min-height: 42px; padding-block: 0; font-size: 14px;
      }
      .clip-loras { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
      .clip-lora { display: flex; gap: 6px; align-items: center; min-width: 0; }
      .clip-lora select { flex: 1; min-width: 0; }
      .clip-lora select.stage { flex: none; width: auto; }
      .clip-lora input[type="number"] { width: 80px; flex: none; }
      @media (max-width: 560px) {
        .clip-grid { grid-template-columns: minmax(0, 1fr); gap: 4px; }
        .clip-grid > span:not(:first-child) { margin-top: 6px; }
        /* A LoRA's file name is the part worth reading; its own line, the controls under it. */
        .clip-lora { flex-wrap: wrap; }
        .clip-lora select:first-child { flex-basis: 100%; }
      }
      .clip-paste { margin: 2px 0 14px; font-size: 14px; color: var(--oppai-text-muted); }
      .clip-paste summary { cursor: pointer; padding: 6px 0; }
      .clip-paste textarea { font: 12px ui-monospace, monospace; }

      /* Switch */
      .switch {
        width: 52px;
        height: 30px;
        border-radius: 15px;
        border: none;
        background: var(--oppai-surface-2);
        position: relative;
        cursor: pointer;
        transition: background 0.2s ease;
        flex-shrink: 0;
      }
      .switch:not(.on) { box-shadow: inset 0 0 0 1.5px var(--oppai-border-strong); }
      .switch.on {
        background: var(--oppai-primary);
      }
      .switch[disabled] {
        opacity: 0.5;
        cursor: default;
      }
      .switch::after {
        content: "";
        position: absolute;
        top: 4px;
        left: 4px;
        width: 22px;
        height: 22px;
        border-radius: 11px;
        background: var(--oppai-text-muted);
        transition: transform 0.22s var(--oppai-ease-spring), background 0.2s ease;
      }
      .switch.on::after {
        transform: translateX(22px);
        background: var(--oppai-on-primary);
      }

      /* Material You swatches: Android's three-colour circles. */
      .you { display: flex; flex-wrap: wrap; gap: 8px; max-width: min(360px, 100%); justify-content: flex-end; }
      @media (max-width: 600px) { .you { justify-content: flex-start; } }
      .swatch {
        position: relative; width: 40px; height: 40px; border-radius: 50%; padding: 0; cursor: pointer;
        border: 2px solid transparent; background: none; display: grid; place-items: center;
      }
      .swatch.on { border-color: var(--oppai-text); }
      .swatch .dot { width: 32px; height: 32px; border-radius: 50%; overflow: hidden; display: grid; grid-template: 1fr 1fr / 1fr 1fr; }
      .swatch .dot i:first-child { grid-column: 1 / 3; }
      .swatch .check {
        position: absolute; inset: 0; display: grid; place-items: center; font-size: 18px;
        color: #fff; text-shadow: 0 0 4px rgba(0, 0, 0, 0.6);
      }
      .swatch input { position: absolute; inset: 0; opacity: 0; cursor: pointer; width: 100%; height: 100%; }
      .swatch.custom .dot { background: conic-gradient(#e53935, #ffb300, #43a047, #1e88e5, #6750a4, #e53935); }
      .seg.wrap { justify-content: flex-end; max-width: min(420px, 100%); }
      @media (max-width: 600px) { .seg.wrap { justify-content: flex-start; } }

      /* Segmented choice */
      .seg {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .seg button {
        height: 44px;
        padding: 0 16px;
        border-radius: 12px;
        border: 0;
        background: var(--oppai-surface-2);
        color: var(--oppai-text);
        font: inherit;
        font-size: 15px;
        font-weight: 500;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .seg button.on {
        background: var(--oppai-primary);
        color: var(--oppai-on-primary);
      }

      .value {
        font-size: 15px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        min-width: 40px;
        text-align: right;
      }
      .ro {
        font: 500 13px ui-monospace, monospace;
        color: var(--oppai-text-dim);
        overflow-wrap: anywhere;
        text-align: right;
      }
      .field-control:has(.ro) { flex: 0 1 auto; max-width: 56%; }
            /* Sticky save bar for the server-side settings. */
      .savebar {
        position: sticky;
        /* Measured from above the room the screen leaves for its dock. */
        bottom: -12px;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 10px 10px 18px;
        border-radius: 18px;
        background: var(--oppai-surface-2);
        box-shadow: 0 10px 32px rgba(0, 0, 0, 0.35);
        animation: oppai-scale-in 0.28s var(--oppai-ease-spring) both;
      }
      .embedded .savebar { bottom: 12px; }
      /* On a phone the room left under a screen is for a taller dock than Settings has, and
         the button that floats over it came down on Save. */
      @media (max-width: 700px) {
        .savebar { bottom: calc(92px + env(safe-area-inset-bottom) - var(--oppai-dock-clear)); }
      }
      /* Between a phone and a screen with room beside the page, that button is level with
         the bar, so the bar stops short of it. */
      @media (min-width: 701px) and (max-width: 1240px) {
        .savebar { margin-right: 52px; }
        .embedded .savebar { margin-right: 0; }
      }
      .savebar .grow {
        flex: 1;
        min-width: 0;
        font-size: 15px;
        font-weight: 600;
      }

      .stat-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(148px, 1fr));
        gap: 10px;
        padding: 14px 0 16px;
      }
      .stat {
        background: var(--oppai-surface-2);
        border-radius: 14px;
        padding: 14px 16px;
      }
      .stat-num {
        font-size: 28px;
        font-weight: 700;
        letter-spacing: -0.02em;
      }
      .stat-label {
        font-size: 13px;
        color: var(--oppai-text-muted);
        margin-top: 2px;
      }
      /* Passkeys. Each row has to read as a physical thing you either still have or have
         lost, since this list is the revocation screen as much as an inventory. */
      .pk-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin: 4px 0 14px;
      }
      .pk-row {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        background: var(--oppai-surface-2);
        border-radius: 14px;
        padding: 11px 13px;
      }
      .pk-icon {
        font-size: 22px;
        color: var(--oppai-text-dim);
        flex-shrink: 0;
      }
      .pk-body {
        flex: 1;
        min-width: 0;
      }
      .pk-name {
        font-size: 16px;
        font-weight: 500;
      }
      .pk-meta {
        font-size: 13px;
        color: var(--oppai-text-muted);
        margin-top: 2px;
      }
      .pk-actions {
        display: flex;
        gap: 4px;
        flex-shrink: 0;
      }
      .pk-rename {
        display: flex;
        gap: 6px;
        align-items: center;
      }
      .pk-rename input {
        flex: 1;
        min-width: 0;
      }
      .pk-revoke {
        margin-top: 10px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .pk-revoke-actions {
        display: flex;
        gap: 8px;
      }
      .pk-add {
        display: flex;
        padding-bottom: 14px;
        gap: 8px;
        flex-wrap: wrap;
        align-items: center;
      }
      .pk-add input {
        flex: 1 1 220px;
        min-width: 0;
      }
      /* Diagnostics panel. */
      .diag-actions {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-wrap: wrap;
        padding: 14px 0;
      }
      .diag-actions .grow {
        flex: 1 1 200px;
      }
      .diag-head {
        margin: 22px 0 4px;
        font-size: 17px;
        font-weight: 650;
      }
      /* A metric name can be long (a route plus a hostname) and there is no useful
         way to shorten one. The table scrolls inside its own box so the panel
         itself never scrolls sideways. */
      .diag-scroll {
        overflow-x: auto;
        margin-top: 10px;
        border-radius: 12px;
        background: var(--oppai-surface-2);
      }
      .diag-table {
        width: 100%;
        border-collapse: collapse;
        font-size: 13px;
        font-variant-numeric: tabular-nums;
      }
      .diag-table th,
      .diag-table td {
        padding: 7px 12px;
        text-align: right;
        white-space: nowrap;
      }
      .diag-table th {
        font-size: 13px;
        color: var(--oppai-text-muted);
        font-weight: 600;
      }
      .diag-table tbody tr + tr td {
        border-top: 1px solid var(--oppai-border);
      }
      .diag-table th:first-child { text-align: left; }
      .diag-name {
        text-align: left !important;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 12px;
      }
      .diag-bad {
        color: var(--md-sys-color-error);
        font-weight: 600;
      }
      .diag-stat-num {
        font-size: 17px;
      }
      .diag-scroll:last-child { margin-bottom: 18px; }
      /* One mapped folder: what it is, how full, and what it is for. */
      .mapping { padding: 16px 0; }
      .mapping + .mapping { border-top: 1px solid var(--oppai-border); }
      .mapping-name { display: flex; align-items: baseline; gap: 4px 10px; flex-wrap: wrap; font-size: 16px; font-weight: 600; }
      .mapping-name code { font-size: 13px; font-weight: 400; color: var(--oppai-text-muted); }
      .mapping-name .bad { font-size: 14px; color: var(--oppai-error); }
      .bar { height: 8px; margin: 10px 0 8px; border-radius: 4px; background: var(--oppai-surface-2); overflow: hidden; }
      .bar span { display: block; height: 100%; border-radius: 4px; background: var(--oppai-primary); }
      .bar span.full { background: var(--oppai-error); }
      .diag-row {
        font-size: 14px;
        padding: 4px 0;
      }
      .pw {
        display: flex;
        flex-direction: column;
        gap: 10px;
        max-width: 420px;
        padding: 6px 0 18px;
      }
    `];p([z({attribute:!1})],c.prototype,"user",2);p([z({attribute:!1})],c.prototype,"only",2);p([z({attribute:!1})],c.prototype,"startTab",2);p([z({attribute:!1})],c.prototype,"startPart",2);p([d()],c.prototype,"tab",2);p([d()],c.prototype,"parts",2);p([d()],c.prototype,"query",2);p([d()],c.prototype,"inPage",2);p([d()],c.prototype,"settings",2);p([d()],c.prototype,"info",2);p([d()],c.prototype,"stats",2);p([d()],c.prototype,"apk",2);p([d()],c.prototype,"loadError",2);p([d()],c.prototype,"passkeyList",2);p([d()],c.prototype,"passkeyBusy",2);p([d()],c.prototype,"passkeyError",2);p([d()],c.prototype,"passkeyMsg",2);p([d()],c.prototype,"passkeyName",2);p([d()],c.prototype,"passkeyRenaming",2);p([d()],c.prototype,"passkeyRevoking",2);p([d()],c.prototype,"passkeyPassword",2);p([d()],c.prototype,"diag",2);p([d()],c.prototype,"uiDiag",2);p([d()],c.prototype,"storage",2);p([d()],c.prototype,"storageBusy",2);p([d()],c.prototype,"storageErr",2);p([d()],c.prototype,"diagBusy",2);p([d()],c.prototype,"diagErr",2);p([d()],c.prototype,"dirty",2);p([d()],c.prototype,"saving",2);p([d()],c.prototype,"saved",2);p([d()],c.prototype,"theme",2);p([d()],c.prototype,"you",2);p([d()],c.prototype,"fit",2);p([d()],c.prototype,"hideLibby",2);p([d()],c.prototype,"genModels",2);p([d()],c.prototype,"genLoras",2);p([d()],c.prototype,"genLoraTriggers",2);p([d()],c.prototype,"genBoards",2);p([d()],c.prototype,"genError",2);p([d()],c.prototype,"genStatus",2);p([d()],c.prototype,"genChecks",2);p([d()],c.prototype,"genCheckBusy",2);p([d()],c.prototype,"genRestart",2);p([d()],c.prototype,"genCheckErr",2);p([d()],c.prototype,"comfy",2);p([d()],c.prototype,"comfyErr",2);p([d()],c.prototype,"comfyBusy",2);p([d()],c.prototype,"comfyFolder",2);p([d()],c.prototype,"comfyChecks",2);p([d()],c.prototype,"comfyCheckBusy",2);p([d()],c.prototype,"comfyCheckErr",2);p([d()],c.prototype,"pwCurrent",2);p([d()],c.prototype,"pwNew",2);p([d()],c.prototype,"pwConfirm",2);p([d()],c.prototype,"pwBusy",2);p([d()],c.prototype,"pwMsg",2);p([d()],c.prototype,"pwErr",2);p([d()],c.prototype,"refs",2);p([d()],c.prototype,"refStamp",2);p([d()],c.prototype,"refNote",2);p([d()],c.prototype,"tts",2);p([d()],c.prototype,"describe",2);p([d()],c.prototype,"describeBusy",2);p([d()],c.prototype,"describeNote",2);p([d()],c.prototype,"ttsErrors",2);c=p([q("oppai-settings")],c);function ge(e){if(!e)return"never";const t=Math.max(0,(Date.now()-e)/1e3);if(t<90)return"just now";const i=Math.round(t/60);if(i<60)return`${i} min ago`;const a=Math.round(i/60);if(a<24)return`${a}h ago`;const n=Math.round(a/24);return n<=30?`${n} day${n===1?"":"s"} ago`:new Date(e).toLocaleDateString()}function zt(e){const t=Math.max(0,Math.floor(e)),i=Math.floor(t/86400),a=Math.floor(t%86400/3600),n=Math.floor(t%3600/60);return i>0?`${i}d ${a}h`:a>0?`${a}h ${n}m`:n>0?`${n}m ${t%60}s`:`${t}s`}function S(e){if(!e)return"0 B";const t=["B","KB","MB","GB","TB"];let i=e,a=0;for(;i>=1024&&a<t.length-1;)i/=1024,a++;return`${i<10&&a>0?i.toFixed(1):Math.round(i)} ${t[a]}`}function me(e){return s`<ul class="checks">
    ${e.map(t=>s`<li class=${t.skipped?"skip":t.ok?"ok":"bad"}>
      <span class="material-symbols-rounded">${t.skipped?"info":t.ok?"check_circle":"error"}</span>
      <span><strong>${t.label}</strong> — ${t.detail}</span>
    </li>`)}
  </ul>`}const Kt=Object.freeze(Object.defineProperty({__proto__:null,get OppaiSettings(){return c}},Symbol.toStringTag,{value:"Module"}));export{Vt as a,we as b,Kt as c,Wt as i,Gt as l,nt as s};
