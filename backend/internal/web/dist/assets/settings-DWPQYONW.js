import{q as U,r as Z,i as G,v as d,a as F,e as f,m as w,A as l,b as i,t as V,w as W,ao as ie,az as ke,aA as Y,aB as xe,aC as Ce,aD as ae,aE as Ee,aF as oe,y as Se,aG as re,aH as Le,aI as Ae,aJ as Re,aK as Me,aL as Te,aM as Pe,aN as Ie,aO as Be,aP as Ne,aQ as ze,aR as De,aS as ne}from"./index-ltZBu42Y.js";import{r as Oe,p as _e}from"./passkeys-B_kGqNXA.js";import{k as Ue,h as Ge,i as le,l as D,n as de,o as Fe,S as ce}from"./model-manage-B7yMYFOX.js";import{l as Ve,a as We,s as P,b as q,D as Ke,d as He}from"./launchy-xyl1VS8H.js";import{readYouPref as pe,youIsStale as Ye,storedYou as qe,youCss as je,hexFromCss as Je,YOU_SEEDS as he,youPreview as j,YOU_STYLES as Qe}from"./material-you-IIzUs42t.js";const Xe=160,Ze=220;function et(e){var u;const t=e.trim();if(t.length<=Xe)return t?[t]:[];const s=((u=t.match(/[^.!?…\n]+(?:[.!?…]+["”')]*|\n|$)/g))==null?void 0:u.map(g=>g.trim()).filter(Boolean))??[t],[r,...o]=s,n=[r];let a="";for(const g of o)a&&a.length+g.length+1>Ze&&(n.push(a),a=""),a=a?`${a} ${g}`:g;return a&&n.push(a),n}const me="oppai_libby_speak";function It(){try{return localStorage.getItem(me)==="1"}catch{return!1}}function Bt(e){try{localStorage.setItem(me,e?"1":"0")}catch{}e||ye(),window.dispatchEvent(new CustomEvent("oppai-libby-speak",{detail:{on:e}}))}let T=null,ue=0;async function ge(e=!1){if(!e&&T&&Date.now()-ue<6e4)return T;try{const t=await fetch("/api/tts/status",{credentials:"same-origin"});if(!t.ok)throw new Error(String(t.status));T=await t.json(),ue=Date.now()}catch{T=null}return T}const O=[];let A=null,J=!1,R=0,Q=Promise.resolve();function tt(e,t=0){const s=et(e);if(!s.length)return Promise.resolve();const r=R,o=s.map(n=>new Promise(a=>{const u=Q.then(()=>r===R?at(n,t):null);Q=u.catch(()=>null),O.push({text:n,heat:t,audio:u,done:a})}));return st(),Promise.all(o).then(()=>{})}let X=!1;function ee(e){X!==e&&(X=e,window.dispatchEvent(new CustomEvent("oppai-libby-speaking",{detail:{on:e}})))}function Nt(){return X}function ye(){var e;ee(!1),R++,Q=Promise.resolve();for(const t of O.splice(0))t.done();A&&(A.pause(),A.src="",A=null);try{(e=window.speechSynthesis)==null||e.cancel()}catch{}}async function st(){if(!J){J=!0;try{for(;O.length;){const e=O.shift(),t=R;try{await it(e,t)}catch{}finally{e.done()}}}finally{J=!1,ee(!1)}}}async function it(e,t){const s=await e.audio.catch(()=>null);if(t===R){if(ee(!0),s){await ot(s,t);return}await rt(e.text,t)}}async function at(e,t){const s=await ge();if(s&&!s.engine)return null;try{const r=await fetch("/api/tts/speak",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:e,heat:t||void 0})});return r.status===503?(T=null,null):r.ok?await r.blob():null}catch{return null}}function ot(e,t){return new Promise(s=>{const r=URL.createObjectURL(e),o=new Audio(r);A=o;const n=()=>{A===o&&(A=null),URL.revokeObjectURL(r),s()};o.addEventListener("ended",n,{once:!0}),o.addEventListener("error",n,{once:!0}),window.dispatchEvent(new CustomEvent("oppai-libby-voice",{detail:{audio:o}})),o.play().catch(()=>{n()}),t!==R&&n()})}function rt(e,t){const s=window.speechSynthesis;return!s||typeof SpeechSynthesisUtterance>"u"?Promise.resolve():new Promise(r=>{const o=new SpeechSynthesisUtterance(e),n=nt(s.getVoices());if(n&&(o.voice=n),o.rate=1.02,o.pitch=1.05,o.onend=()=>r(),o.onerror=()=>r(),t!==R){r();return}s.speak(o)})}function nt(e){const t=e.filter(o=>/^en/i.test(o.lang)),s=t.length?t:e,r=o=>{let n=0;const a=o.name.toLowerCase();return/natural|neural|premium|enhanced/.test(a)&&(n+=4),/female|woman|aria|jenny|samantha|zira|karen|moira|tessa|fiona|libby|sonia|ava|allison|susan|emma/.test(a)&&(n+=3),/google/.test(a)&&(n+=1),o.default&&(n+=1),n};return[...s].sort((o,n)=>r(n)-r(o))[0]}var lt=Object.defineProperty,dt=Object.getOwnPropertyDescriptor,E=(e,t,s,r)=>{for(var o=r>1?void 0:r?dt(t,s):t,n=e.length-1,a;n>=0;n--)(a=e[n])&&(o=(r?a(t,s,o):a(o))||o);return r&&o&&lt(t,s,o),o};const ct={itch:"itch.io",f95:"F95zone"},pt=4e3;let $=class extends F{constructor(){super(...arguments),this.status=null,this.keys=null,this.loadError="",this.link="",this.linkExpires=0,this.linking=!1,this.busy={},this.removals=null,this.timer=null,this.linkIssuedAt=0}connectedCallback(){super.connectedCallback(),this.refresh(),this.loadKeys(),this.timer=window.setInterval(()=>void this.refresh(),pt)}disconnectedCallback(){super.disconnectedCallback(),this.timer!=null&&clearInterval(this.timer),this.timer=null}async refresh(){try{this.status=await f.launchyStatus(),this.loadError=""}catch(e){this.loadError=e.message}if(this.removals=await f.launchyRemovals().catch(()=>this.removals),this.link)if(Date.now()/1e3>this.linkExpires)this.link="";else{await this.loadKeys();const e=(this.keys??[]).find(t=>t.createdAt>=this.linkIssuedAt);e&&(this.link="",w(`Launchy on ${e.name} is linked.`))}}async letRemovalsBack(){this.busy={...this.busy,removals:!0};try{await f.forgetLaunchyRemovals(),this.removals={removed:0,declined:0},w("They'll come back with the next sync.")}catch(e){w(`Couldn't do that: ${e.message}`,"error")}finally{this.busy={...this.busy,removals:!1}}}async loadKeys(){try{this.keys=(await f.launchyKeys()).items}catch(e){this.loadError=e.message}}async makeLink(){this.linking=!0;try{const{code:e,expiresAt:t}=await f.launchyPairing();this.linkIssuedAt=Math.floor(Date.now()/1e3)-5,this.link=Ve(location.origin,e),this.linkExpires=t,window.location.assign(this.link)}catch(e){w(e.message,"error")}finally{this.linking=!1}}async copyLink(e){var s;const t=(s=e.currentTarget.parentElement)==null?void 0:s.querySelector("input");try{await navigator.clipboard.writeText(this.link),w("Copied the link.")}catch{t==null||t.select(),w("Press Ctrl+C to copy the selected link.")}}async revoke(e){if(confirm(`Unlink Launchy on ${e.name}? It stops syncing until it is linked again.`))try{await f.revokeLaunchyKey(e.id),await this.loadKeys()}catch(t){w(t.message,"error")}}async run(e,t,s){this.busy={...this.busy,[e]:!0};try{const r=await f.launchyRequest(t),o=await We(f.launchyRequestStatus,r.id,{timeout:t.action==="sync"?18e4:6e4});o.status==="done"?w(o.message||s):w(o.error||"Launchy could not do that.","error")}catch(r){w(r.message,"error")}finally{this.busy={...this.busy,[e]:!1},this.refresh()}}render(){return i`
      ${this.loadError?i`<div class="banner error"><span class="material-symbols-rounded" style="font-size:18px;">error</span>${this.loadError}</div>`:l}
      ${this.renderLink()}
      ${this.renderPC()}
      ${this.renderRunning()}
      ${this.renderDownloads()}
    `}renderLink(){const e=this.keys??[];return i`
      <section class="card">
        <h3><span class="material-symbols-rounded">link</span>Link</h3>
        <p class="sub">
          Launchy is the desktop launcher. Linked, it keeps its games and this library in step,
          backs saves up here, and lets this app start, close and download games on the PC —
          and OppaiLib reads F95zone through it, because that site now only shows itself to a
          person at a real browser. Open this page on the PC and press the button; Launchy asks
          there before it links.
        </p>
        <div class="row">
          <div class="grow">
            <div class="label">${e.length?"Link another PC, or this one again":"Link Launchy"}</div>
            <div class="help">The link works once, for ten minutes. Linking a PC again replaces its old key.</div>
          </div>
          <button class="btn-primary" ?disabled=${this.linking} @click=${()=>void this.makeLink()}>
            <span class="material-symbols-rounded">link</span>${this.linking?"Making a link…":"Link Launchy"}
          </button>
        </div>
        ${this.link?i`<div class="linkbox">
              <input readonly .value=${this.link} @focus=${t=>t.target.select()} />
              <a class="btn-inline" href=${this.link}><span class="material-symbols-rounded">open_in_new</span>Open Launchy</a>
              <button class="btn-inline" @click=${t=>void this.copyLink(t)}>
                <span class="material-symbols-rounded">content_copy</span>Copy
              </button>
              <div class="help" style="flex-basis:100%;">
                Nothing happened? Launchy 0.5 or newer registers the link when it is installed — or paste it
                into Launchy under Settings → OppaiLib.
              </div>
            </div>`:l}
        ${e.map(t=>i`<div class="row">
            <span class="material-symbols-rounded" style="font-size:18px; color:var(--oppai-text-muted);">key</span>
            <div class="grow">
              <div class="label">${t.name}</div>
              <div class="help">
                Key …${t.hint} · linked ${new Date(t.createdAt*1e3).toLocaleDateString()} ·
                ${t.lastUsedAt?`last used ${P(t.lastUsedAt)}`:"not used yet"}
              </div>
            </div>
            <button class="btn-inline" @click=${()=>void this.revoke(t)}>
              <span class="material-symbols-rounded">link_off</span>Unlink
            </button>
          </div>`)}
      </section>
    `}renderPC(){var s,r,o,n;const e=this.status;if(!e)return l;const t=!!e.reportedAt;return i`
      <section class="card">
        <h3><span class="material-symbols-rounded">sports_esports</span>The PC</h3>
        <div class="row">
          <span class="dot ${e.connected?"on":""}"></span>
          <div class="grow">
            <div class="label">${e.connected?`Launchy is running on ${e.name||"the PC"}`:"Launchy is offline"}</div>
            <div class="help">
              ${e.version?`Version ${e.version} · `:""}last checked in ${P(e.lastSeen)}
              ${e.connected&&!t?i` · <span class="warn">an older Launchy — update it to control it from here</span>`:l}
            </div>
          </div>
          ${q(e,"sync")?i`<button class="btn-inline" ?disabled=${this.busy.sync||((s=e.sync)==null?void 0:s.running)}
                @click=${()=>void this.run("sync",{action:"sync"},"Synced.")}>
                <span class="material-symbols-rounded">sync</span>${this.busy.sync||(r=e.sync)!=null&&r.running?"Syncing…":"Sync now"}
              </button>`:l}
        </div>
        ${(o=e.sync)!=null&&o.lastSync||(n=e.sync)!=null&&n.lastError?i`<div class="row"><div class="grow">
              <div class="label">Library sync</div>
              <div class="help">
                ${e.sync.lastSync?`Last synced ${P(e.sync.lastSync)}`:"Not synced yet"}
                ${e.sync.lastError?i` · <span class="warn">${e.sync.lastError}</span>`:l}
              </div>
            </div></div>`:l}
        ${this.renderRemovals()}
        ${(e.accounts??[]).map(a=>i`<div class="row">
            <span class="dot ${a.challenged?"warn":a.signedIn?"on":""}"></span>
            <div class="grow">
              <div class="label">${ct[a.site]??a.site}</div>
              <div class="help">
                ${a.challenged?i`<span class="warn">Wants a person to prove they are one — press Verify next to it in Launchy on the PC.</span>`:a.signedIn?`Signed in${a.user?` as ${a.user}`:""} in Launchy`:"Not signed in in Launchy — sign in there, under Settings → Accounts"}
              </div>
            </div>
          </div>`)}
      </section>
    `}renderRemovals(){const e=this.removals;if(!e||!e.removed&&!e.declined)return l;const t=[e.removed?`${e.removed} deleted here`:"",e.declined?`${e.declined} removed from Launchy`:""].filter(Boolean);return i`<div class="row">
      <div class="grow">
        <div class="label">Kept out of the sync</div>
        <div class="help">${t.join(" · ")} — the sync won't bring ${e.removed+e.declined===1?"it":"them"} back</div>
      </div>
      <button class="btn-inline" ?disabled=${this.busy.removals} @click=${()=>void this.letRemovalsBack()}>
        <span class="material-symbols-rounded">undo</span>Let them back
      </button>
    </div>`}renderRunning(){const e=this.status;if(!(e!=null&&e.connected)||!e.reportedAt)return l;const t=e.sessions??[];return i`
      <section class="card">
        <h3><span class="material-symbols-rounded">play_arrow</span>Running</h3>
        ${t.length===0?i`<div class="empty">Nothing is running on the PC.</div>`:l}
        ${t.map(s=>{const r=`stop:${s.gameId}`;return i`<div class="row">
            <div class="grow">
              <div class="label">${s.title||"A game"}</div>
              <div class="help">Started ${P(s.startedAt)}</div>
            </div>
            ${q(e,"stop")?i`<button class="btn-inline" ?disabled=${this.busy[r]}
                  @click=${()=>{confirm(`Close ${s.title||"this game"} on the PC? Anything unsaved in it is lost.`)&&this.run(r,{action:"stop",gameId:s.gameId},"Closed.")}}>
                  <span class="material-symbols-rounded">stop_circle</span>${this.busy[r]?"Closing…":"Close"}
                </button>`:l}
          </div>`})}
      </section>
    `}renderDownloads(){const e=this.status;if(!(e!=null&&e.connected)||!e.reportedAt)return l;const t=e.downloads??[];return t.length?i`
      <section class="card">
        <h3><span class="material-symbols-rounded">download</span>Downloads on the PC</h3>
        ${t.map(s=>{const r=`cancel:${s.id}`;return i`<div class="row">
            <div class="grow">
              <div class="label">${s.title}${s.label?i` <span class="help">· ${s.label}</span>`:l}</div>
              <div class="help">
                ${Ke[s.status]??s.status}${s.message?` — ${s.message}`:""}
              </div>
            </div>
            ${He(s)&&q(e,"download")?i`<button class="btn-inline" ?disabled=${this.busy[r]}
                  @click=${()=>void this.run(r,{action:"cancel-download",downloadId:s.id},"Cancelled.")}>
                  <span class="material-symbols-rounded">close</span>Cancel
                </button>`:l}
          </div>`})}
      </section>
    `:l}};$.styles=[U,Z,G`
      :host { display: block; }
      .card {
        border-top: 1px solid var(--oppai-border);
        padding: 20px 0 4px;
        margin-bottom: 12px;
        animation: oppai-fade-in-up 0.28s var(--oppai-ease-emphasized) both;
      }
      .card:first-of-type { border-top: 0; padding-top: 0; }
      h3 {
        display: flex; align-items: center; gap: 10px;
        font-size: 12px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase;
        color: var(--oppai-text-dim); margin: 0 0 4px;
      }
      h3 .material-symbols-rounded { font-size: 17px; color: var(--oppai-primary-bright); }
      .sub { font-size: 13px; color: var(--oppai-text-muted); margin: 0 0 14px; }
      .row {
        display: flex; align-items: center; gap: 12px; flex-wrap: wrap;
        padding: 10px 0; border-top: 1px solid var(--oppai-border);
      }
      .row:first-of-type { border-top: 0; }
      .row .grow { flex: 1; min-width: 180px; }
      .label { font-size: 14px; font-weight: 500; }
      .help { font-size: 12px; color: var(--oppai-text-muted); margin-top: 2px; }
      .warn { color: var(--oppai-fav); }
      .dot {
        width: 9px; height: 9px; border-radius: 50%; flex: 0 0 auto;
        background: var(--oppai-text-muted);
      }
      .dot.on { background: var(--oppai-primary-bright); }
      .dot.warn { background: var(--oppai-fav); }
      .btn-primary, .btn-inline {
        display: inline-flex; align-items: center; gap: 6px;
        font: inherit; cursor: pointer; text-decoration: none;
      }
      .btn-primary {
        height: 40px; padding: 0 20px; border-radius: 20px; border: none;
        background: var(--oppai-primary); color: var(--oppai-on-primary);
        font-size: 14px; font-weight: 600;
      }
      .btn-inline {
        border: 1px solid var(--oppai-border-strong); border-radius: 10px;
        background: transparent; color: var(--oppai-text-dim);
        font-size: 12px; padding: 7px 10px;
      }
      .btn-primary[disabled], .btn-inline[disabled] { opacity: 0.5; cursor: default; }
      .btn-primary .material-symbols-rounded, .btn-inline .material-symbols-rounded { font-size: 17px; }
      .linkbox {
        display: flex; gap: 8px; align-items: center; flex-wrap: wrap;
        margin: 12px 0 4px; padding: 12px; border-radius: 12px; background: var(--oppai-surface-2);
      }
      .linkbox input {
        flex: 1; min-width: 200px;
        background: var(--oppai-surface); border: 1px solid var(--oppai-border-strong);
        border-radius: 10px; color: var(--oppai-text); font: inherit; font-size: 12px; padding: 8px 10px;
      }
      .banner {
        display: flex; align-items: center; gap: 8px; font-size: 13px;
        border-radius: 12px; padding: 10px 14px; margin-bottom: 16px;
      }
      .banner.error { background: color-mix(in srgb, var(--oppai-fav) 18%, transparent); color: var(--oppai-fav); }
      .banner.info { background: var(--oppai-surface-2); color: var(--oppai-text-dim); }
      .empty { font-size: 13px; color: var(--oppai-text-muted); padding: 6px 0 10px; }
    `];E([d()],$.prototype,"status",2);E([d()],$.prototype,"keys",2);E([d()],$.prototype,"loadError",2);E([d()],$.prototype,"link",2);E([d()],$.prototype,"linkExpires",2);E([d()],$.prototype,"linking",2);E([d()],$.prototype,"busy",2);E([d()],$.prototype,"removals",2);$=E([V("oppai-launchy-panel")],$);var ht=Object.defineProperty,ut=Object.getOwnPropertyDescriptor,L=(e,t,s,r)=>{for(var o=r>1?void 0:r?ut(t,s):t,n=e.length-1,a;n>=0;n--)(a=e[n])&&(o=(r?a(t,s,o):a(o))||o);return r&&o&&ht(t,s,o),o};let x=class extends F{constructor(){super(...arguments),this.keys=null,this.tools=[],this.error="",this.name="",this.making=!1,this.fresh="",this.copied=""}connectedCallback(){super.connectedCallback(),this.load()}get endpoint(){return`${location.origin}/api/mcp`}async load(){try{const e=await f.mcpKeys();this.keys=e.items??[],this.tools=e.tools??[],this.error=""}catch(e){this.error=e.message,this.keys=[]}}async make(){this.making=!0;try{const e=await f.createMcpKey(this.name.trim());this.fresh=e.key,this.name="",await this.load()}catch(e){this.error=e.message}finally{this.making=!1}}async revoke(e){if(window.confirm(`Revoke the key for “${e.name}”? It stops working at once.`))try{await f.revokeMcpKey(e.id),await this.load()}catch(t){this.error=t.message}}async copy(e,t){try{await navigator.clipboard.writeText(t),this.copied=e,window.setTimeout(()=>{this.copied===e&&(this.copied="")},1800)}catch{}}render(){const e=this.fresh||"<your key>",t=`claude mcp add --transport http oppailib ${this.endpoint} --header "Authorization: Bearer ${e}"`,s=JSON.stringify({mcpServers:{oppailib:{type:"http",url:this.endpoint,headers:{Authorization:`Bearer ${e}`}}}},null,2);return i`
      ${this.error?i`<div class="banner"><span class="material-symbols-rounded" style="font-size:18px;">error</span>${this.error}</div>`:l}
      <section class="card">
        <h3><span class="material-symbols-rounded">key</span>Library over MCP</h3>
        <p class="sub">Libby reads your shelves through these tools. Any other client that speaks the Model Context Protocol can too, with a key made here. A key opens this one endpoint and nothing else, and every tool only reads.</p>
        <div class="box">
          <code>${this.endpoint}</code>
          <button class="btn-inline" @click=${()=>void this.copy("url",this.endpoint)}><span class="material-symbols-rounded">content_copy</span>${this.copied==="url"?"Copied":"Copy"}</button>
        </div>
        ${this.tools.length?i`<div class="row"><div class="grow"><div class="label">Tools</div>
          <div class="tools">${this.tools.map(r=>i`<code>${r}</code>`)}</div></div></div>`:l}
      </section>
      <section class="card">
        <h3><span class="material-symbols-rounded">add</span>New key</h3>
        <div class="row">
          <input class="name" placeholder="What it's for, e.g. Claude Desktop" .value=${this.name}
            @input=${r=>this.name=r.target.value}
            @keydown=${r=>{r.key==="Enter"&&this.make()}}/>
          <button class="btn-primary" ?disabled=${this.making} @click=${()=>void this.make()}>${this.making?"Making…":"Make a key"}</button>
        </div>
        ${this.fresh?i`
          <div class="box fresh">
            <input readonly .value=${this.fresh} @focus=${r=>r.target.select()}/>
            <button class="btn-inline" @click=${()=>void this.copy("key",this.fresh)}><span class="material-symbols-rounded">content_copy</span>${this.copied==="key"?"Copied":"Copy"}</button>
          </div>
          <p class="help">This is the only time the key is shown. Keep it in the client's settings; if it's lost, revoke it and make another.</p>`:l}
        <div class="row"><div class="grow">
          <div class="label">Claude Code</div>
          <pre>${t}</pre>
          <div class="label" style="margin-top:12px">A client configured with JSON</div>
          <pre>${s}</pre>
        </div></div>
      </section>
      <section class="card">
        <h3><span class="material-symbols-rounded">key</span>Keys</h3>
        ${this.keys===null?i`<div class="empty">Loading…</div>`:this.keys.length===0?i`<div class="empty">No keys yet. Libby doesn't need one — she's inside.</div>`:this.keys.map(r=>i`<div class="row">
              <div class="grow"><div class="label">${r.name}</div>
                <div class="help">…${r.hint} · made ${P(r.createdAt)}${r.lastUsedAt?i` · last used ${P(r.lastUsedAt)}`:" · never used"}</div></div>
              <button class="btn-inline" @click=${()=>void this.revoke(r)}><span class="material-symbols-rounded">delete</span>Revoke</button>
            </div>`)}
      </section>`}};x.styles=[U,Z,G`
      :host { display: block; }
      .card { border-top: 1px solid var(--oppai-border); padding: 20px 0 4px; margin-bottom: 12px; }
      .card:first-of-type { border-top: 0; padding-top: 0; }
      h3 { display: flex; align-items: center; gap: 10px; font-size: 12px; font-weight: 700; letter-spacing: 0.04em;
        text-transform: uppercase; color: var(--oppai-text-dim); margin: 0 0 4px; }
      h3 .material-symbols-rounded { font-size: 17px; color: var(--oppai-primary-bright); }
      .sub { font-size: 13px; color: var(--oppai-text-muted); margin: 0 0 14px; line-height: 1.5; max-width: 70ch; }
      .row { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; padding: 10px 0; border-top: 1px solid var(--oppai-border); }
      .row:first-of-type { border-top: 0; }
      .grow { flex: 1; min-width: 180px; }
      .label { font-size: 14px; font-weight: 500; }
      .help { font-size: 12px; color: var(--oppai-text-muted); margin-top: 2px; }
      .box { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; margin: 10px 0 4px; padding: 12px;
        border-radius: 12px; background: var(--oppai-surface-2); }
      .box input, .box code, pre { flex: 1; min-width: 200px; background: var(--oppai-surface); border: 1px solid var(--oppai-border-strong);
        border-radius: 10px; color: var(--oppai-text); font: 12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; padding: 8px 10px; }
      pre { margin: 8px 0 0; white-space: pre-wrap; word-break: break-all; }
      .box.fresh { border: 1px solid var(--oppai-primary); }
      .tools { display: flex; flex-wrap: wrap; gap: 6px; }
      .tools code { font-size: 12px; padding: 3px 8px; border-radius: 8px; background: var(--oppai-surface-2); }
      .btn-primary, .btn-inline { display: inline-flex; align-items: center; gap: 6px; font: inherit; cursor: pointer; }
      .btn-primary { height: 40px; padding: 0 20px; border-radius: 20px; border: none; background: var(--oppai-primary);
        color: var(--oppai-on-primary); font-size: 14px; font-weight: 600; }
      .btn-inline { border: 1px solid var(--oppai-border-strong); border-radius: 10px; background: transparent;
        color: var(--oppai-text-dim); font-size: 12px; padding: 7px 10px; }
      .btn-primary[disabled], .btn-inline[disabled] { opacity: 0.5; cursor: default; }
      .btn-primary .material-symbols-rounded, .btn-inline .material-symbols-rounded { font-size: 17px; }
      .name { background: var(--oppai-surface); border: 1px solid var(--oppai-border-strong); border-radius: 10px;
        color: var(--oppai-text); font: inherit; font-size: 13px; padding: 9px 12px; min-width: 200px; }
      .banner { display: flex; align-items: center; gap: 8px; font-size: 13px; border-radius: 12px; padding: 10px 14px; margin-bottom: 16px;
        background: color-mix(in srgb, var(--oppai-fav) 18%, transparent); color: var(--oppai-fav); }
      .empty { font-size: 13px; color: var(--oppai-text-muted); padding: 6px 0 10px; }
    `];L([d()],x.prototype,"keys",2);L([d()],x.prototype,"tools",2);L([d()],x.prototype,"error",2);L([d()],x.prototype,"name",2);L([d()],x.prototype,"making",2);L([d()],x.prototype,"fresh",2);L([d()],x.prototype,"copied",2);x=L([V("oppai-mcp-panel")],x);const te=[{id:"checkpoints",label:"Checkpoints",one:"checkpoint"},{id:"loras",label:"LoRAs",one:"LoRA"},{id:"vae",label:"VAEs",one:"VAE"}],I=(e,t,s=`${t}s`)=>`${e} ${e===1?t:s}`;function ft(e){var t;return((t=te.find(s=>s.id===e))==null?void 0:t.label)??e}function vt(e){return e.files>0}function mt(e,t){const s=[];if(e.files>0){const r=te.filter(o=>e.byKind[o.id]).map(o=>I(e.byKind[o.id],o.one));s.push(`${r.join(", ")} to bring across, ${t(e.bytes)}.`)}else s.push("Nothing to bring across.");e.have>0&&s.push(`${I(e.have,"file")} already there.`),e.clashes>0&&s.push(`${I(e.clashes,"file")} there by the same name but a different size, left alone.`);for(const r of e.missing)s.push(`${ft(r)} are skipped: the other side has no folder for them.`);return s.join(" ")}function gt(e,t){return!e.free||e.bytes<=e.free?"":`That is more than the ${t(e.free)} free there. It only fits if both folders are on one disk, where files are linked and take no room.`}function yt(e){return e.bytes>0?Math.min(1,e.doneBytes/e.bytes):e.files>0?Math.min(1,e.done/e.files):1}function bt(e){const t=`${e.from} to ${e.to}`;switch(e.state){case"running":return`${e.done} of ${I(e.files,"file")} from ${t}`;case"failed":return`${t} stopped at ${e.done} of ${I(e.files,"file")}: ${e.error??"something went wrong"}`;case"stopped":return`${t} stopped at ${e.done} of ${I(e.files,"file")}. Running it again carries on from there.`}const s=[e.linked?`${e.linked} linked, taking no room`:"",e.copied?`${e.copied} copied`:"",e.have?`${e.have} already there`:"",e.clashes?`${e.clashes} left alone, a different file by that name`:""].filter(Boolean).join(", ");return`${t} finished${s?`: ${s}`:""}. The originals are still where they were.`}var wt=Object.defineProperty,$t=Object.getOwnPropertyDescriptor,C=(e,t,s,r)=>{for(var o=r>1?void 0:r?$t(t,s):t,n=e.length-1,a;n>=0;n--)(a=e[n])&&(o=(r?a(t,s,o):a(o))||o);return r&&o&&wt(t,s,o),o};const kt=2e3;let y=class extends F{constructor(){super(...arguments),this.canEdit=!1,this.places=[],this.job=null,this.from="models",this.to="comfy",this.kinds=new Set(["checkpoints","loras","vae"]),this.plan=null,this.busy=!1,this.error="",this.timer=0}connectedCallback(){super.connectedCallback(),this.load()}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this.timer)}async load(){var e;try{const t=await f.modelTransfer();this.places=t.places,this.job=t.job,this.error="",window.clearTimeout(this.timer),((e=t.job)==null?void 0:e.state)==="running"&&(this.timer=window.setTimeout(()=>void this.load(),kt))}catch(t){this.error=t.message}}place(e){return this.places.find(t=>t.id===e)}get request(){return{from:this.from,to:this.to,kinds:[...this.kinds]}}pick(e,t){var r;this[e]=t;const s=e==="from"?"to":"from";this[s]===t&&(this[s]=((r=this.places.find(o=>o.id!==t))==null?void 0:r.id)??this[s]),this.plan=null,this.error=""}toggleKind(e){const t=new Set(this.kinds);t.delete(e)||t.add(e),this.kinds=t,this.plan=null}async look(){this.busy=!0,this.error="";try{this.plan=await f.planModelTransfer(this.request)}catch(e){this.plan=null,this.error=e.message}finally{this.busy=!1}}async start(){this.busy=!0,this.error="";try{this.job=await f.startModelTransfer(this.request),this.plan=null,this.load()}catch(e){this.error=e.message}finally{this.busy=!1}}async stop(){try{await f.stopModelTransfer(),this.load()}catch(e){this.error=e.message}}renderSide(e,t){const s=this.place(this[e]),r=s?Object.values(s.dirs)[0]:"";return i`<label>${t}
      <select aria-label=${t} ?disabled=${!this.canEdit} .value=${this[e]}
        @change=${o=>this.pick(e,o.target.value)}>
        ${this.places.map(o=>i`<option value=${o.id} ?selected=${o.id===this[e]}>${o.label}</option>`)}
      </select>
      ${s!=null&&s.problem?i`<span class="dir bad">${s.problem}</span>`:i`<span class="dir">${r??""}</span>`}
    </label>`}render(){var o,n;const e=this.job,t=(e==null?void 0:e.state)==="running",s=!((o=this.place(this.from))!=null&&o.problem)&&!((n=this.place(this.to))!=null&&n.problem),r=this.plan?gt(this.plan,ie):"";return i`
      <div class="route">
        ${this.renderSide("from","From")}
        <span class="material-symbols-rounded">arrow_forward</span>
        ${this.renderSide("to","To")}
      </div>
      <div class="kinds" role="group" aria-label="What to transfer">
        ${te.map(a=>i`<label><input type="checkbox" .checked=${this.kinds.has(a.id)} ?disabled=${!this.canEdit}
          @change=${()=>this.toggleKind(a.id)} />${a.label}</label>`)}
      </div>
      ${this.plan?i`<div class="note">${mt(this.plan,ie)}</div>`:l}
      ${r?i`<div class="note warn">${r}</div>`:l}
      ${this.error?i`<div class="note bad">${this.error}</div>`:l}
      ${t?i`<div class="bar"><span style=${`width:${Math.round(yt(e)*100)}%`}></span></div>`:l}
      ${e?i`<div class="note ${e.state==="failed"?"bad":""}" role="status">${bt(e)}</div>`:l}
      ${t&&e.current?i`<div class="current">${e.current}</div>`:l}
      <div class="actions">
        ${t?i`<button @click=${()=>void this.stop()}><span class="material-symbols-rounded">stop_circle</span>Stop</button>`:i`
            <button ?disabled=${!this.canEdit||this.busy||!s||!this.kinds.size} @click=${()=>void this.look()}>
              <span class="material-symbols-rounded">swap_horiz</span>See what would move</button>
            ${this.plan&&vt(this.plan)?i`<button class="primary" ?disabled=${!this.canEdit||this.busy} @click=${()=>void this.start()}>
              <span class="material-symbols-rounded">drive_file_move</span>Transfer</button>`:l}`}
      </div>`}};y.styles=[U,G`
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
  `];C([W({type:Boolean})],y.prototype,"canEdit",2);C([d()],y.prototype,"places",2);C([d()],y.prototype,"job",2);C([d()],y.prototype,"from",2);C([d()],y.prototype,"to",2);C([d()],y.prototype,"kinds",2);C([d()],y.prototype,"plan",2);C([d()],y.prototype,"busy",2);C([d()],y.prototype,"error",2);y=C([V("oppai-model-transfer")],y);const _=[{id:"BiRefNet_toonout",label:"ToonOut (anime)",help:"BiRefNet trained again on anime art, which she is: clean round hair and hands where the general models leave the backdrop in them. Downloads itself on first use."},{id:"VRMBG-3.0",label:"VRMBG-3.0 (video)",help:"Bria's video model, run on your card: each frame's cut follows the one before it, so her edge does not shimmer. It does not download itself — put its four files from huggingface.co/briaai/VRMBG-3.0 in ComfyUI/models/RMBG/VRMBG-3.0. Bria's licence is for non-commercial use."},{id:"BEN2",label:"BEN2",help:"A general model, good on hair and fine edges. Downloads itself on first use."},{id:"RMBG-2.0",label:"RMBG-2.0",help:"Bria's still-picture model, a frame at a time. Downloads itself on first use; its licence is for non-commercial use."},{id:"BiRefNet-HR-matting",label:"BiRefNet HR matting",help:"BiRefNet at high resolution, trained for soft edges. Slower and heavier on the card. Downloads itself on first use."},{id:"BiRefNet-general",label:"BiRefNet general",help:"The plain BiRefNet. Downloads itself on first use."}];function xt(e){const t=_.find(s=>s.id===(e||_[0].id));return t?t.help:`"${e}" is not one of the models offered — pick one of these.`}var Ct=Object.defineProperty,Et=Object.getOwnPropertyDescriptor,h=(e,t,s,r)=>{for(var o=r>1?void 0:r?Et(t,s):t,n=e.length-1,a;n>=0;n--)(a=e[n])&&(o=(r?a(t,s,o):a(o))||o);return r&&o&&Ct(t,s,o),o};const St=[{id:"appearance",label:"Appearance",icon:"palette",group:"You"},{id:"account",label:"Account",icon:"account_circle",group:"You"},{id:"library",label:"Library",icon:"inventory_2",group:"Library"},{id:"scraping",label:"Import & scraping",icon:"travel_explore",group:"Library",server:!0},{id:"ai",label:"Tagging & descriptions",icon:"smart_toy",group:"AI",server:!0},{id:"imagegen",label:"Image generation",icon:"auto_awesome",group:"AI",server:!0},{id:"android",label:"Android app",icon:"android",group:"Apps"},{id:"launchy",label:"Launchy",icon:"sports_esports",group:"Apps"},{id:"mcp",label:"MCP clients",icon:"key",group:"Apps"},{id:"storage",label:"Storage",icon:"hard_drive",group:"Server"},{id:"privacy",label:"Privacy",icon:"visibility_off",group:"Server",server:!0,adminOnly:!0},{id:"diagnostics",label:"Diagnostics",icon:"speed",group:"Server",adminOnly:!0},{id:"about",label:"About",icon:"info",group:"Server"}];let c=class extends F{constructor(){super(...arguments),this.only="",this.startTab="",this.tab="appearance",this.settings=null,this.info=null,this.stats=null,this.apk=null,this.loadError="",this.passkeyList=null,this.passkeyBusy=!1,this.passkeyError="",this.passkeyMsg="",this.passkeyName="",this.passkeyRenaming=null,this.passkeyRevoking=null,this.passkeyPassword="",this.diag=null,this.uiDiag=null,this.storage=null,this.storageBusy=!1,this.storageErr="",this.diagBusy=!1,this.diagErr="",this.dirty=!1,this.saving=!1,this.saved=!1,this.theme=ke(),this.you=pe(Y()),this.fit=xe(),this.hideLibby=Ce(),this.genModels=[],this.genLoras=[],this.genLoraTriggers={},this.genBoards=[],this.genError="",this.genStatus=null,this.genChecks=null,this.genCheckBusy=!1,this.genRestart="",this.genCheckErr="",this.comfy=null,this.comfyErr="",this.comfyBusy=!1,this.comfyFolder=null,this.comfyChecks=null,this.comfyCheckBusy=!1,this.comfyCheckErr="",this.pwCurrent="",this.pwNew="",this.pwConfirm="",this.pwBusy=!1,this.pwMsg="",this.pwErr="",this.refs=null,this.refStamp=Date.now(),this.refNote="",this.tts=void 0,this.describe=null,this.describeBusy=!1,this.describeNote="",this.ttsErrors={},this.onSharedYou=()=>{this.you=pe(Y())},this.addPasskey=async()=>{this.passkeyBusy=!0,this.passkeyError="",this.passkeyMsg="";try{const e=await Oe(this.passkeyName.trim());this.passkeyName="",this.passkeyMsg=`Added “${e.name}”. You can sign in with it now.`,await this.loadPasskeys()}catch(e){const t=_e(e);t&&(this.passkeyError=t)}finally{this.passkeyBusy=!1}},this.cancelRevoke=()=>{this.passkeyRevoking=null,this.passkeyPassword=""},this.loadStorage=async()=>{this.storageBusy=!0,this.storageErr="";try{this.storage=await f.storage()}catch(e){this.storageErr=e.message}finally{this.storageBusy=!1}},this.runCleanup=async()=>{this.storageBusy=!0,this.storageErr="";try{const e=await f.cleanupStorage(["uploads","temp"]);this.storage=e.storage,w(`Reclaimed ${e.freedHuman}.`,"success")}catch(e){this.storageErr=e.message}finally{this.storageBusy=!1}},this.loadDiagnostics=async()=>{this.diagBusy=!0,this.diagErr="";try{this.diag=await f.diagnostics(),this.uiDiag=ae()}catch(e){this.diagErr=e.message}finally{this.diagBusy=!1}},this.resetDiagnostics=async()=>{this.diagBusy=!0,this.diagErr="";try{Ee(),await f.resetDiagnostics(),this.diag=await f.diagnostics(),this.uiDiag=ae()}catch(e){this.diagErr=e.message}finally{this.diagBusy=!1}}}willUpdate(e){e.has("startTab")&&this.startTab&&(this.tab=this.startTab)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(oe,this.onSharedYou)}connectedCallback(){super.connectedCallback(),Ye(Y())&&this.pickYou(this.you,!1),window.addEventListener(oe,this.onSharedYou),Se(this,"settings"),this.load(),this.loadGenLists(),this.loadComfy(),this.loadTTS(),this.loadDescribe(),this.loadReferences()}async loadReferences(){try{this.refs=await f.libbyReferences()}catch{this.refs=null}}async setReference(e,t){var o;const s=(o=t.files)==null?void 0:o[0];if(t.value="",!s)return;const r=await new Promise((n,a)=>{const u=new FileReader;u.onload=()=>n(String(u.result)),u.onerror=()=>a(u.error),u.readAsDataURL(s)});try{await f.setLibbyReference(e,r),this.refNote="",this.refStamp=Date.now(),await this.loadReferences()}catch(n){this.refNote=n.message}}async clearReference(e){try{await f.deleteLibbyReference(e),this.refNote="",await this.loadReferences()}catch(t){this.refNote=t.message}}referenceTile(e,t){var r;const s=!!((r=this.refs)!=null&&r[e]);return i`<div style="display:flex;flex-direction:column;gap:6px;align-items:center;width:132px;">
      <div style="width:132px;height:176px;border-radius:12px;overflow:hidden;display:grid;place-items:center;
        background:var(--md-sys-color-surface-container-highest);color:var(--md-sys-color-on-surface-variant);font-size:12px;text-align:center;">
        ${s?i`<img src=${f.libbyReferenceURL(e,this.refStamp)} alt=${`Libby, ${t.toLowerCase()}`} style="width:100%;height:100%;object-fit:cover;"/>`:i`<span>No picture</span>`}
      </div>
      <strong style="font-size:12px;">${t}</strong>
      <div style="display:flex;gap:6px;">
        <label class="btn-inline">
          ${s?"Replace":"Upload"}
          <input type="file" accept="image/*" hidden ?disabled=${!this.canEdit}
            @change=${o=>void this.setReference(e,o.target)}/>
        </label>
        ${s?i`<button class="btn-inline" ?disabled=${!this.canEdit}
          @click=${()=>void this.clearReference(e)}>Remove</button>`:l}
      </div>
    </div>`}async load(){try{const[e,t]=await Promise.all([f.getSettings(),f.stats()]);this.settings=e.settings,this.info=e.readOnly,this.stats=t}catch(e){this.loadError=e.message}try{this.apk=await f.apkInfo()}catch{this.apk={available:!1}}}get canEdit(){var e;return!!((e=this.user)!=null&&e.isAdmin)}openTab(e){re(()=>{this.tab=e}),e==="diagnostics"&&!this.diag&&!this.diagBusy&&this.loadDiagnostics(),e==="storage"&&!this.storage&&!this.storageBusy&&this.loadStorage(),e==="account"&&!this.passkeyList&&this.loadPasskeys()}editLora(e,t){var r;const s=[...((r=this.settings)==null?void 0:r.libbyGenLoras)??[]];s[e]&&(s[e]={...s[e],...t},this.edit({libbyGenLoras:s}))}editCameraLora(e,t){var o;const s=[...((o=this.settings)==null?void 0:o.libbyCameraLoras)??[]];if(!s[e])return;const r={...s[e],...t};t.name&&!s[e].trigger&&(r.trigger=this.genLoraTriggers[t.name]??""),s[e]=r,this.edit({libbyCameraLoras:s})}edit(e){!this.settings||!this.canEdit||(this.settings={...this.settings,...e},this.dirty=!0,this.saved=!1)}async save(){if(this.settings){this.saving=!0;try{const e=await f.saveSettings(this.settings);this.settings=e.settings,this.info=e.readOnly,this.dirty=!1,this.saved=!0,Le(!!e.settings.incognito),this.loadTTS(!0),this.loadDescribe(),this.loadGenLists(),this.loadComfy()}catch(e){this.loadError=e.message}finally{this.saving=!1}}}pickTheme(e){this.theme=e,Ae(e),Re(e)}pickYou(e,t=!0){const s=e.seed!==this.you.seed;this.you=e,Me(qe(e)),re(()=>Te(je(e))),t&&s&&Pe(e.seed)}systemAccent(){if(!CSS.supports("color","AccentColor"))return null;const e=document.createElement("span");e.style.color="AccentColor",document.body.appendChild(e);const t=Je(getComputedStyle(e).color);return e.remove(),t}pickFit(e){this.fit=e,Ie(e)}async changePassword(){if(this.pwMsg="",this.pwErr="",this.pwNew!==this.pwConfirm){this.pwErr="The new passwords don't match.";return}if(this.pwNew.length<8){this.pwErr="Use at least 8 characters.";return}this.pwBusy=!0;try{await f.changePassword(this.pwCurrent,this.pwNew),this.pwMsg="Password changed.",this.pwCurrent=this.pwNew=this.pwConfirm=""}catch(e){this.pwErr=e.message}finally{this.pwBusy=!1}}render(){if(this.only)return this.renderOnly(this.only);const e=St.filter(o=>!o.adminOnly||this.canEdit),t=e.find(o=>o.id===this.tab)??e[0],s=this.dirty||this.saved;let r="";return i`
      <div class="shell">
        <nav class="cat-rail" aria-label="Settings categories">
          ${e.map(o=>{const n=o.group===r?l:i`<div class="cat-head">${o.group}</div>`;return r=o.group,i`${n}
              <button
                class="cat-row ${o.id===this.tab?"on":""}"
                aria-current=${o.id===this.tab?"page":"false"}
                @click=${()=>this.openTab(o.id)}
              >
                <span class="material-symbols-rounded">${o.icon}</span>
                <span class="cat-label">${o.label}</span>
              </button>`})}
          <div class="cat-sep"></div>
          <button class="cat-row danger" @click=${()=>this.dispatchEvent(new CustomEvent("logout",{bubbles:!0,composed:!0}))}>
            <span class="material-symbols-rounded">logout</span>
            <span class="cat-label">Sign out</span>
          </button>
        </nav>

        <div class="panel-col">
          <h2 class="panel-title">${t.label}</h2>
          ${this.loadError?i`<div class="banner error">
                <span class="material-symbols-rounded" style="font-size:18px;">error</span>
                ${this.loadError}
              </div>`:l}
          ${!this.canEdit&&this.settings&&t.server?i`<div class="banner info">
                <span class="material-symbols-rounded" style="font-size:18px;">lock</span>
                Server settings are read-only — only an admin can change them.
              </div>`:l}
          ${this.renderTab()}
          ${s?this.renderSaveBar():l}
        </div>
      </div>
    `}renderOnly(e){const t={"libby-general":()=>this.renderLibby(),"libby-model":()=>this.renderLibbyModel(),"libby-voice":()=>this.renderLibbyVoice(),"libby-pictures":()=>i`${this.renderLibbyImageGen()}${this.renderLibbyReferences()}`}[e];return i`<div class="embedded">
      ${this.loadError?i`<div class="banner error"><span class="material-symbols-rounded" style="font-size:18px;">error</span>${this.loadError}</div>`:l}
      ${!this.canEdit&&this.settings&&e!=="libby-general"?i`<div class="banner info"><span class="material-symbols-rounded" style="font-size:18px;">lock</span>Server settings are read-only — only an admin can change them.</div>`:l}
      ${t()}
      ${this.dirty||this.saved?this.renderSaveBar():l}
    </div>`}renderTab(){switch(this.tab){case"appearance":return this.renderAppearance();case"ai":return this.renderAI();case"scraping":return this.renderScraping();case"imagegen":return this.renderImageGen();case"library":return this.renderLibrary();case"android":return this.renderAndroid();case"launchy":return i`<oppai-launchy-panel></oppai-launchy-panel>`;case"mcp":return i`<oppai-mcp-panel></oppai-mcp-panel>`;case"account":return this.renderAccount();case"storage":return this.renderStorage();case"diagnostics":return this.renderDiagnostics();case"privacy":return this.renderPrivacy();default:return this.renderAbout()}}renderSaveBar(){return i`
      <div class="savebar">
        <span class="grow">
          ${this.saved&&!this.dirty?"Settings saved — they're live now.":"You have unsaved changes."}
        </span>
        <button class="btn-primary" ?disabled=${this.saving||!this.dirty} @click=${this.save}>
          <span class="material-symbols-rounded" style="font-size:20px;">save</span>
          ${this.saving?"Saving…":"Save"}
        </button>
      </div>
    `}renderAndroid(){const e=this.apk;return i`
      <section class="card">
        <h3><span class="material-symbols-rounded">android</span>Android app</h3>
        <p class="card-sub">
          Install the companion app straight from this server — no app store, no
          sideloading from a third party.
        </p>

        ${e===null?i`<p class="field-help">Checking…</p>`:e.available?i`
                <div class="field">
                  <div class="field-text">
                    <div class="field-label">oppailib.apk</div>
                    <div class="field-help">
                      ${S(e.size??0)} · built
                      ${new Date((e.modified??0)*1e3).toLocaleDateString()}
                      ${e.sha256?i`<br /><span style="font-family:monospace; font-size:11px;"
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
              `:i`<p class="field-help">
                No APK is bundled with this server build. Drop one at
                <code>/config/oppailib.apk</code>, or grab it from the Actions run that
                built this image.
              </p>`}
      </section>
    `}renderSwatches(){const{seed:e,style:t}=this.you,s=this.systemAccent(),r=new Set([...he.map(n=>n.hex),s??""]),o=(n,a,u)=>i`<button
      class="swatch ${e===a?"on":""}" title=${n} aria-label=${n} aria-pressed=${e===a?"true":"false"}
      @click=${()=>this.pickYou({seed:a,style:t})}>
      <span class="dot">${u.map(g=>i`<i style="background:${g}"></i>`)}</span>
      ${e===a?i`<span class="material-symbols-rounded check">check</span>`:l}
    </button>`;return i`
      ${o("OppaiLib (espresso: brown and cream)",null,["#E7CEB4","#653025","#2C1E1B"])}
      ${he.map(n=>o(n.name,n.hex,j(n.hex,t)))}
      ${s?o("Your system's accent colour",s,j(s,t)):l}
      ${e&&!r.has(e)?o("Your colour",e,j(e,t)):l}
      <label class="swatch custom" title="Pick any colour">
        <span class="dot"></span>
        <span class="material-symbols-rounded check">colorize</span>
        <input type="color" aria-label="Pick any colour" .value=${e??"#e7ceb4"}
          @change=${n=>this.pickYou({seed:n.target.value.toLowerCase(),style:t})} />
      </label>`}renderAppearance(){return i`
      <section class="card">
        <h3><span class="material-symbols-rounded">palette</span>Appearance</h3>
        <p class="card-sub">Per-device — applies as soon as you pick it.</p>

        <div class="field">
          <div class="field-text">
            <div class="field-label">Theme</div>
            <div class="field-help">"System" follows your OS light/dark setting.</div>
          </div>
          <div class="field-control seg">
            ${[["dark","Dark","dark_mode"],["light","Light","light_mode"],["system","System","contrast"]].map(([e,t,s])=>i`<button
                class=${this.theme===e?"on":""}
                @click=${()=>this.pickTheme(e)}
              >
                <span class="material-symbols-rounded" style="font-size:18px;">${s}</span>${t}
              </button>`)}
          </div>
        </div>

        <div class="field">
          <div class="field-text">
            <div class="field-label">Colours</div>
            <div class="field-help">
              Material You: the whole palette worked out from one colour, as Android does from your
              wallpaper. Launchy and Koko wear the same colour, whichever of the three you pick it in.
              The app on your phone follows the phone's own.
            </div>
          </div>
          <div class="field-control you">${this.renderSwatches()}</div>
        </div>
        ${this.you.seed?i`<div class="field">
              <div class="field-text">
                <div class="field-label">Palette style</div>
                <div class="field-help">Android's styles: how far the other colours stray from the one you picked.</div>
              </div>
              <div class="field-control seg wrap">
                ${Qe.map(e=>i`<button class=${this.you.style===e.id?"on":""}
                  @click=${()=>this.pickYou({...this.you,style:e.id})}>${e.label}</button>`)}
              </div>
            </div>`:l}

        <div class="field">
          <div class="field-text">
            <div class="field-label">Comic page size</div>
            <div class="field-help">
              How pages are sized in the reader. Fit page shows the whole page; fit width fills the
              column and scrolls.
            </div>
          </div>
          <div class="field-control seg">
            ${[["page","Fit page","fit_screen"],["width","Fit width","fit_width"]].map(([e,t,s])=>i`<button
                class=${this.fit===e?"on":""}
                @click=${()=>this.pickFit(e)}
              >
                <span class="material-symbols-rounded" style="font-size:18px;">${s}</span>${t}
              </button>`)}
          </div>
        </div>
      </section>
    `}renderPrivacy(){const e=this.settings,t=!!(e!=null&&e.incognito);return i`
      <section class="card">
        <h3><span class="material-symbols-rounded">visibility_off</span>Incognito</h3>
        <p class="card-sub">Server-wide — every browser and device sees it.</p>

        <div class="field">
          <div class="field-text">
            <div class="field-label">Appear as a Nextcloud instance</div>
            <div class="field-help">
              The sign-in page becomes a Nextcloud login, the tab is titled
              <strong>Nextcloud</strong> with a cloud icon, and the server answers
              <code>/status.php</code>, the OCS and DAV endpoints and its response
              headers the way a Nextcloud behind Apache does. The public, signed-out
              surface stays in character. Your real username and password still sign
              you in; after authentication the full library opens and Libby, Chat,
              Studio, and normal reactions remain available.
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
    `}renderLibby(){return i`
      <section class="card">
        <h3><span class="material-symbols-rounded">face_3</span>Libby</h3>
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
              @click=${()=>{this.hideLibby=!this.hideLibby,Be(this.hideLibby)}}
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
            ${Ne.map(e=>i`<button
              class=${ze()===e?"on":""}
              @click=${()=>{De(e),this.requestUpdate()}}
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
    `}renderLibbyVoice(){const e=this.settings;if(!e)return l;const t=this.tts,s=(t==null?void 0:t.voices)??[],r=s.filter(a=>a.installed),o=s.filter(a=>!a.installed),n=new Set((t==null?void 0:t.downloading)??[]);return i`<section class="card">
      <h3><span class="material-symbols-rounded">record_voice_over</span>Libby’s voice</h3>
      <p class="card-sub">
        ${t===void 0?"Checking the server…":t?t.engine==="kokoro"&&t.ready?i`Speaking with <strong>Kokoro</strong>, the natural voice, on the server’s CPU. Turn playback on per device with the speaker button in Chat.`:t.engine==="piper"&&t.ready?i`Speaking with <strong>piper</strong> on the server’s CPU. Turn playback on per device with the speaker button in Chat.`:t.engine==="openai"&&t.ready?i`Speaking through the speech server at <code>${e.ttsUrl}</code>.`:i`Not speaking from the server${t.detail?i` — ${t.detail}`:l}. Devices fall back to their own voices.`:"The server did not answer about speech."}
      </p>

      <div class="field">
        <div class="field-text">
          <div class="field-label">Engine</div>
          <div class="field-help">Auto uses the most natural voice there is — a speech server when one is set below (falling back to this box if it fails), then Kokoro, then piper. Piper is quicker and flatter; Off leaves devices to their own voices.</div>
        </div>
        <div class="field-control">
          <select ?disabled=${!this.canEdit} @change=${a=>this.edit({ttsEngine:a.target.value})}>
            ${[["auto","Auto"],["kokoro",`Kokoro — natural${t&&!t.kokoroInstalled?" (not installed)":""}`],["piper",`Piper — light${t&&!t.piperInstalled?" (not installed)":""}`],["openai","Speech server"],["off","Off"]].map(([a,u])=>i`<option value=${a} ?selected=${e.ttsEngine===a}>${u}</option>`)}
          </select>
        </div>
      </div>

      <div class="field">
        <div class="field-text">
          <div class="field-label">Voice</div>
          <div class="field-help">${r.length?"Installed voices. Downloaded ones can be removed below.":"No voice is installed yet — download one below."}</div>
        </div>
        <div class="field-control" style="display:flex; gap:8px; align-items:center;">
          <select ?disabled=${!this.canEdit} @change=${a=>this.edit({ttsVoice:a.target.value})}>
            <option value="" ?selected=${!e.ttsVoice}>Engine’s default</option>
            ${r.map(a=>i`<option value=${a.id} ?selected=${a.id===e.ttsVoice}>${a.label}${a.bundled?" · bundled":""}</option>`)}
            ${e.ttsVoice&&!r.some(a=>a.id===e.ttsVoice)?i`<option value=${e.ttsVoice} selected>${e.ttsVoice} (not installed)</option>`:l}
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
            @input=${a=>this.edit({ttsSpeed:Number(a.target.value)})} />
        </div>
      </div>

      ${t!=null&&t.piperInstalled&&t.engine!=="kokoro"?i`<div class="field stack">
        <div class="field-text">
          <div class="field-label">Piper voices</div>
          <div class="field-help">A curated handful from piper’s voice set, fetched from Hugging Face onto the server (20–110 MB each). Any other piper voice dropped into <code>/config/tts</code> is listed too.</div>
        </div>
        <div class="field-control">
          <ul class="voice-list">
            ${r.map(a=>i`<li><span>${a.label}<small>${a.quality??""}${a.bundled?" · bundled":""}</small></span>
              ${!a.bundled&&this.canEdit?i`<button class="btn" @click=${()=>void this.deleteVoice(a.id)}>Remove</button>`:l}</li>`)}
            ${o.map(a=>i`<li><span>${a.label}<small>${a.quality??""}${a.bytes?` · ${Math.round(a.bytes/1e6)} MB`:""}</small></span>
              ${this.ttsErrors[a.id]?i`<em class="voice-error">${this.ttsErrors[a.id]}</em>`:l}
              ${n.has(a.id)?i`<span class="hint">Downloading…</span>`:this.canEdit?i`<button class="btn" @click=${()=>void this.downloadVoice(a.id)}>Download</button>`:l}</li>`)}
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
            @change=${a=>this.edit({ttsUrl:a.target.value})} />
        </div>
        <div class="field-control">
          <input type="text" autocomplete="off" placeholder="Model (default tts-1)" .value=${e.ttsModel} ?disabled=${!this.canEdit}
            @change=${a=>this.edit({ttsModel:a.target.value})} />
        </div>
        <div class="field-control">
          <input type="password" autocomplete="new-password" placeholder=${e.ttsApiKeySet?"API key saved — enter to replace":"API key (optional)"}
            .value=${e.ttsApiKey} ?disabled=${!this.canEdit}
            @change=${a=>this.edit({ttsApiKey:a.target.value})} />
        </div>
      </div>
    </section>`}async loadTTS(e=!1){var t,s;this.tts=await ge(e);try{this.ttsErrors=await f.ttsVoiceErrors()}catch{}(s=(t=this.tts)==null?void 0:t.downloading)!=null&&s.length&&window.setTimeout(()=>void this.loadTTS(!0),4e3)}async loadDescribe(){try{this.describe=await f.describeStatus()}catch{this.describe=null}}async probeVision(){this.describeBusy=!0,this.describeNote="";try{const e=await f.describeProbe();this.describeNote=`The model answered: “${e.description}”`}catch(e){this.describeNote=e.message}finally{this.describeBusy=!1}}async toggleBackfill(){var e;this.describeBusy=!0;try{(e=this.describe)!=null&&e.backfilling?await f.describeBackfillStop():await f.describeBackfill(),await this.loadDescribe()}catch(t){this.describeNote=t.message}finally{this.describeBusy=!1}}async testVoice(){ye(),await tt("Hi. This is what I sound like. Saved to your library, by the way — nice pick.")}async downloadVoice(e){try{await f.downloadTTSVoice(e),await this.loadTTS(!0)}catch(t){this.loadError=t.message}}async deleteVoice(e){if(confirm(`Remove the ${e} voice from the server?`))try{await f.deleteTTSVoice(e),await this.loadTTS(!0)}catch(t){this.loadError=t.message}}renderLibbyModel(){const e=this.settings;return i`
      <section class="card">
        <h3><span class="material-symbols-rounded">memory</span>Her model</h3>
        <p class="card-sub">The chat backend every character talks through. Saved for the whole server.</p>
        ${e?i`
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
                    ${[["","Auto (from the model name)"],["small","Small — 7B to 13B"],["large","Large — 24B and up"]].map(([t,s])=>i`<option value=${t} ?selected=${e.chatModelTier===t}>${s}</option>`)}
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
                    ${[["","Auto (from the model name)"],["on","On — her model can see"],["off","Off — tags only"]].map(([t,s])=>i`<option value=${t} ?selected=${(e.chatVision??"")===t}>${s}</option>`)}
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
                    ${[["","Both loaded"],["swap","Swap for pictures"]].map(([t,s])=>i`<option value=${t} ?selected=${(e.gpuShare??"")===t}>${s}</option>`)}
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
                    ${[["","Auto"],["native","Native tool calls"],["json","JSON answers"]].map(([t,s])=>i`<option value=${t} ?selected=${(e.chatToolMode??"")===t}>${s}</option>`)}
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
            `:i`<div class="field-help">Loading…</div>`}
      </section>
    `}renderLibbyReferences(){return i`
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
                  ${this.refNote?i`<div class="field-help" style="color:var(--md-sys-color-error);">${this.refNote}</div>`:l}
                </div>
                <div class="field-control" style="display:flex;gap:16px;flex-wrap:wrap;">
                  ${this.referenceTile("clothed","Usual outfit")}
                  ${this.referenceTile("nude","Nothing on")}
                </div>
              </div>
      </section>
    `}renderLibbyImageGen(){var n;const e=this.settings;if(!e)return l;if(!e.imageGenEnabled)return i`<section class="card">
        <h3><span class="material-symbols-rounded">auto_awesome</span>Libby’s image generation</h3>
        <p class="card-sub">
          Set an image generator URL under <strong>Settings → Image generation</strong> and Libby can offer to make
          pictures for you in chat. She always asks first — nothing is generated or saved until
          you press Allow.
        </p>
      </section>`;const t=this.genModels,s=this.genLoras,r=e.libbyGenLoras??[],o=this.genBoards;return i`<section class="card">
      <h3><span class="material-symbols-rounded">auto_awesome</span>Libby’s image generation</h3>
      <p class="card-sub">
        What she uses when she offers to make you a picture. She always asks first — nothing is
        generated or saved until you press Allow.
        ${this.genError?i`<br /><span style="color:var(--oppai-danger,#ff6b6b);">${this.genError}</span>`:l}
      </p>

      <div class="field">
        <div class="field-text">
          <div class="field-label">Model</div>
          <div class="field-help">The checkpoint her pictures are made with. Leave on the
            generator’s default to use whatever it loads.</div>
        </div>
        <div class="field-control">
          ${t.length?i`<select ?disabled=${!this.canEdit}
                @change=${a=>this.edit({libbyGenModel:a.target.value})}>
                <option value="" ?selected=${!e.libbyGenModel}>Generator’s default</option>
                ${t.map(a=>i`<option value=${a} ?selected=${a===e.libbyGenModel}>${a}</option>`)}
              </select>`:i`<input type="text" autocomplete="off" placeholder="Generator’s default"
                .value=${e.libbyGenModel} ?disabled=${!this.canEdit}
                @change=${a=>this.edit({libbyGenModel:a.target.value})} />`}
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
          ${r.map((a,u)=>i`<div style="display:flex; gap:8px; align-items:center;">
            ${s.length?i`<select style="flex:1; min-width:0;" ?disabled=${!this.canEdit}
                  aria-label="LoRA ${u+1}"
                  @change=${g=>this.editLora(u,{name:g.target.value})}>
                  ${(s.includes(a.name)?s:[a.name,...s]).map(g=>i`<option value=${g} ?selected=${g===a.name}>${g}</option>`)}
                </select>`:i`<input type="text" autocomplete="off" placeholder="LoRA name" style="flex:1; min-width:0;"
                  aria-label="LoRA ${u+1}"
                  .value=${a.name} ?disabled=${!this.canEdit}
                  @change=${g=>this.editLora(u,{name:g.target.value})} />`}
            <input type="number" step="0.05" min="-2" max="2" style="width:90px;"
              aria-label="LoRA ${u+1} strength"
              .value=${String(a.weight)} ?disabled=${!this.canEdit}
              @change=${g=>this.editLora(u,{weight:Number(g.target.value)})} />
            <button class="btn-inline" title="Remove" aria-label="Remove LoRA ${u+1}" ?disabled=${!this.canEdit}
              @click=${()=>this.edit({libbyGenLoras:r.filter((g,k)=>k!==u)})}>
              <span class="material-symbols-rounded" style="font-size:18px;">delete</span>
            </button>
          </div>`)}
          <button class="btn-inline" style="align-self:flex-start; display:inline-flex; align-items:center; gap:6px;"
            ?disabled=${!this.canEdit||r.length>=8}
            @click=${()=>this.edit({libbyGenLoras:[...r,{name:s.find(a=>!r.some(u=>u.name===a))??"",weight:1}]})}>
            <span class="material-symbols-rounded" style="font-size:18px;">add</span>
            ${r.length?"Add another LoRA":"Add a LoRA"}
          </button>
        </div>
      </div>

      ${o.length?i`<div class="field">
            <div class="field-text">
              <div class="field-label">Board</div>
              <div class="field-help">The InvokeAI board her pictures are filed into, so what she
                makes stays separate from your own generations.</div>
            </div>
            <div class="field-control">
              <select ?disabled=${!this.canEdit}
                @change=${a=>this.edit({libbyGenBoard:a.target.value})}>
                <option value="" ?selected=${!e.libbyGenBoard}>Uncategorized</option>
                ${o.map(a=>i`<option value=${a} ?selected=${a===e.libbyGenBoard}>${a}</option>`)}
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
            @change=${a=>this.edit({libbyGenPrompt:a.target.value})}></textarea>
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
            @change=${a=>this.edit({libbyGenNegativePrompt:a.target.value})}></textarea>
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
            @change=${a=>this.edit({libbyCameraCandidates:Number(a.target.value)})}>
            ${[1,2,3,4].map(a=>i`<option value=${a} ?selected=${(e.libbyCameraCandidates||2)===a}>${a}</option>`)}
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
            @change=${a=>this.edit({libbyPoseModule:a.target.value})}/>
          <input placeholder="control_v11p_sd15_openpose" .value=${e.libbyPoseModel??""} ?disabled=${!this.canEdit}
            @change=${a=>this.edit({libbyPoseModel:a.target.value})}/>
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
            @change=${a=>this.edit({libbyFaceModule:a.target.value})}/>
          <input placeholder="ip-adapter-plus-face_sd15" .value=${e.libbyFaceModel??""} ?disabled=${!this.canEdit}
            @change=${a=>this.edit({libbyFaceModel:a.target.value})}/>
        </div>
      </div>

      <div class="field stack">
        <div class="field-text">
          <div class="field-label">Clips</div>
          <div class="field-help">
            She can turn the last picture she sent into a few seconds of video, with the
            picture-to-video workflow under <b>Image generation → Video</b> — the same one
            the Video studio uses. ${e.libbyClipUrl&&(e.libbyClipWorkflow||(n=e.clipImageModels)!=null&&n.model)?i`It is set up, so she can.`:i`It is not set up yet, so she can't.`}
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
            @change=${a=>this.edit({libbyStoriesPerDay:Number(a.target.value)})}>
            ${[1,2,3,4,6].map(a=>i`<option value=${a} ?selected=${(e.libbyStoriesPerDay||2)===a}>${a} a day</option>`)}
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
    </section>`}async loadGenLists(){this.genError="";try{const e=await f.imageGenStatus();if(this.genStatus=e,!e.enabled||!e.reachable){e.enabled&&(this.genError=e.error||"The image generator isn't reachable.");return}this.genModels=(e.models??[]).map(t=>t.title||t.model_name).filter(Boolean),this.genLoras=(e.loras??[]).map(t=>t.name).filter(Boolean),this.genLoraTriggers=Object.fromEntries((e.loras??[]).map(t=>[t.name,(t.triggerPhrases??[]).join(", ")])),this.genBoards=(e.boards??[]).map(t=>t.name).filter(Boolean)}catch(e){this.genStatus=null,this.genError=e.message}}renderCameraLoras(e){const t=this.genLoras,s=e.libbyCameraLoras??[];return i`<div class="field stack">
      <div class="field-text">
        <div class="field-label">LoRAs she can choose</div>
        <div class="field-help">
          Ones she adds to a single picture when the shot calls for it — a pose, an act, a
          style — on top of the LoRAs above. Say when each one helps; that note is all she
          has to go on. Trigger words are added to the prompt with it.
        </div>
      </div>
      <div class="field-control" style="display:flex; flex-direction:column; gap:12px; align-items:stretch;">
        ${s.map((r,o)=>i`<div style="display:flex; flex-direction:column; gap:6px;">
          <div style="display:flex; gap:8px; align-items:center;">
            ${t.length?i`<select style="flex:1; min-width:0;" ?disabled=${!this.canEdit} aria-label="Optional LoRA ${o+1}"
                  @change=${n=>this.editCameraLora(o,{name:n.target.value})}>
                  ${(t.includes(r.name)?t:[r.name,...t]).map(n=>i`<option value=${n} ?selected=${n===r.name}>${n}</option>`)}
                </select>`:i`<input type="text" autocomplete="off" placeholder="LoRA name" style="flex:1; min-width:0;"
                  aria-label="Optional LoRA ${o+1}" .value=${r.name} ?disabled=${!this.canEdit}
                  @change=${n=>this.editCameraLora(o,{name:n.target.value})} />`}
            <input type="number" step="0.05" min="-2" max="2" style="width:90px;"
              aria-label="Optional LoRA ${o+1} strength" .value=${String(r.weight)} ?disabled=${!this.canEdit}
              @change=${n=>this.editCameraLora(o,{weight:Number(n.target.value)})} />
            <button class="btn-inline" title="Remove" aria-label="Remove optional LoRA ${o+1}" ?disabled=${!this.canEdit}
              @click=${()=>this.edit({libbyCameraLoras:s.filter((n,a)=>a!==o)})}>
              <span class="material-symbols-rounded" style="font-size:18px;">delete</span>
            </button>
          </div>
          <input type="text" autocomplete="off" maxlength="160" placeholder="When it helps — e.g. POV shots from above"
            aria-label="When optional LoRA ${o+1} helps" .value=${r.when} ?disabled=${!this.canEdit}
            @change=${n=>this.editCameraLora(o,{when:n.target.value})} />
          <input type="text" autocomplete="off" maxlength="200" placeholder="Trigger words (optional)"
            aria-label="Optional LoRA ${o+1} trigger words" .value=${r.trigger} ?disabled=${!this.canEdit}
            @change=${n=>this.editCameraLora(o,{trigger:n.target.value})} />
        </div>`)}
        <button class="btn-inline" style="align-self:flex-start; display:inline-flex; align-items:center; gap:6px;"
          ?disabled=${!this.canEdit||s.length>=12}
          @click=${()=>{const r=t.find(o=>!s.some(n=>n.name===o))??"";this.edit({libbyCameraLoras:[...s,{name:r,weight:1,when:"",trigger:this.genLoraTriggers[r]??""}]})}}>
          <span class="material-symbols-rounded" style="font-size:18px;">add</span>
          ${s.length?"Add another":"Add one she can choose"}
        </button>
      </div>
    </div>`}renderAI(){const e=this.settings,t=this.info;return i`
      <section class="card">
        <h3><span class="material-symbols-rounded">auto_awesome</span>AI auto-tagging</h3>
        <p class="card-sub">
          Tagging runs entirely on this box — no image ever leaves it. The heuristic tagger needs no
          model; a real classifier requires an ONNX build with a model in the model directory.
        </p>

        ${e?i`
              ${this.switchField("Enable auto-tagging","Master switch. Off means no tagging at all, including the ✨ button.",e.aiEnabled,s=>this.edit({aiEnabled:s}))}
              ${this.switchField("Tag on import","Tag new uploads and imports automatically. With this off, tagging only happens when you ask for it.",e.aiAutoTag,s=>this.edit({aiAutoTag:s}),!e.aiEnabled)}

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
                    @input=${s=>this.edit({aiMinScore:Number(s.target.value)})}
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
                    @change=${s=>this.edit({aiMaxTags:Number(s.target.value)})}
                  />
                </div>
              </div>

              ${t?i`
                    ${this.readOnlyField("Active tagger","Chosen at startup.",t.aiTagger)}
                    ${this.readOnlyField("Inference device","OPPAI_AI_DEVICE — needs a restart to change.",t.aiDevice)}
                    ${this.readOnlyField("Model directory","OPPAI_AI_MODEL_DIR — needs a restart to change.",t.aiModelDir)}
                  `:l}
            `:i`<div class="field-help">Loading…</div>`}
      </section>
      ${this.renderVision()}
    `}renderVision(){const e=this.settings,t=this.describe;return i`
      <section class="card">
        <h3><span class="material-symbols-rounded">description</span>Describing pictures</h3>
        <p class="card-sub">
          A vision model on your own network writes what each picture or clip shows — who is where,
          doing what, in what style. The prose is stored encrypted, searchable from the library's search box,
          shown in the viewer, and given to Libby when a picture comes up. Any OpenAI-compatible server whose model
          accepts images works: Ollama or LM Studio with a llava, qwen-vl or gemma3 build, llama.cpp server with an mmproj.
        </p>
        ${e?i`
              <div class="field stack">
                <div class="field-text">
                  <div class="field-label">Vision model</div>
                  <div class="field-help">
                    The server's base URL, such as <code>http://host:11434/v1</code>, and the model to ask for.
                    Blank turns describing off.
                  </div>
                </div>
                <div class="field-control">
                  <input type="text" autocomplete="off" placeholder="http://host:11434/v1" .value=${e.visionUrl}
                    ?disabled=${!this.canEdit}
                    @change=${s=>this.edit({visionUrl:s.target.value})} />
                </div>
                <div class="field-control">
                  <input type="text" autocomplete="off" placeholder="Model name, e.g. qwen2.5vl:7b or llava" .value=${e.visionModel}
                    ?disabled=${!this.canEdit}
                    @change=${s=>this.edit({visionModel:s.target.value})} />
                </div>
                <div class="field-control">
                  <input type="password" autocomplete="new-password"
                    placeholder=${e.visionApiKeySet?"API key saved — enter to replace":"API key (optional)"}
                    .value=${e.visionApiKey} ?disabled=${!this.canEdit}
                    @change=${s=>this.edit({visionApiKey:s.target.value})} />
                </div>
              </div>
              ${this.switchField("Describe on import","Describe every new picture and clip once it has been tagged; the tags steer the model. Off means only when you ask, from the viewer.",e.visionAuto,s=>this.edit({visionAuto:s}),!e.visionUrl)}
              <div class="field">
                <div class="field-text">
                  <div class="field-label">Check the model</div>
                  <div class="field-help">
                    Sends a generated test picture and shows what comes back. Save the URL first.
                    ${this.describeNote?i`<div style="margin-top:6px; color:var(--oppai-text);">${this.describeNote}</div>`:l}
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
                <div class="field-control" style="display:flex; gap:8px; align-items:center;">
                  <button class="btn" ?disabled=${!e.visionEnabled||this.describeBusy||!t||!t.undescribed&&!t.backfilling}
                    @click=${()=>void this.toggleBackfill()}>
                    ${t!=null&&t.backfilling?"Stop":"Start"}
                  </button>
                  <button class="btn" title="Refresh the count" @click=${()=>void this.loadDescribe()}>
                    <span class="material-symbols-rounded" style="font-size:18px;">refresh</span>
                  </button>
                </div>
              </div>
            `:i`<div class="field-help">Loading…</div>`}
      </section>
    `}renderScraping(){const e=this.settings;return i`
      <section class="card">
        <h3><span class="material-symbols-rounded">travel_explore</span>Import &amp; scraping</h3>
        <p class="card-sub">How OppaiLib behaves toward the sites you import from.</p>

        ${e?i`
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
                    Sent with every scrape. The default impersonates a browser because many sites only
                    serve metadata to one; clear it back to that default by leaving it blank.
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
                    The authenticated JSON API makes browsing faster and supplies original media URLs,
                    dimensions, and reliable video types. Find the user id and API key in your Rule34 account options.
                    The key is write-only.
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
                ${e.rule34ApiKeySet?i`<div class="field-control">
                  <button type="button" class="btn-inline" ?disabled=${!this.canEdit}
                    @click=${()=>this.edit({rule34ApiKey:"",rule34ApiKeySet:!1})}>Clear saved key</button>
                </div>`:l}
              </div>

              <div class="field">
                <div class="field-text">
                  <div class="field-label">F95zone</div>
                  <div class="field-help">
                    F95zone now asks every visitor to prove they are a person before it shows any
                    page, which a server cannot do — so OppaiLib reads it through Launchy on your PC,
                    signed in there. There is no login to enter here any more.
                  </div>
                </div>
                <div class="field-control">
                  <button type="button" class="btn-inline" @click=${()=>this.tab="launchy"}>Launchy settings</button>
                </div>
              </div>

            `:i`<div class="field-help">Loading…</div>`}
      </section>
    `}renderImageGen(){const e=this.settings;return i`
      <section class="card">
        <h3><span class="material-symbols-rounded">auto_awesome</span>Image generation</h3>
        <p class="card-sub">
          The generator behind the Create tab and Libby's pictures. Prompts stay on your own
          hardware — nothing is sent to a cloud service.
        </p>
        ${e?i`
              ${this.switchField("Draw pictures with ComfyUI","Sends the Create tab, sprites and Libby's pictures to the ComfyUI set under Video below, instead of the generator here, which is kept for turning this off again. There are no nodes to set up: OppaiLib builds what each picture needs from what comes with ComfyUI, so a checkpoint and a prompt are all it takes, with LoRAs, a VAE, image to image, paint to fix and upscaling working as they do now. Fix faces, people in parts of the picture and reference squares need custom nodes in ComfyUI, so they aren't offered in this mode.",!!e.imageGenComfy,t=>this.edit({imageGenComfy:t}))}

              <div class="field stack">
                <div class="field-text">
                  <div class="field-label">Generator</div>
                  <div class="field-help">
                    URL of a local image generator on your network — an InvokeAI server
                    (e.g. <code>http://192.168.1.10:9090</code>) or an Automatic1111 / Forge /
                    SD.Next one (e.g. <code>http://192.168.1.10:7860</code>). Which API it speaks
                    is detected automatically. Blank turns the Create tab off.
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
                    Only for Automatic1111, Forge or SD.Next, which have no API to install or
                    delete a model — so installing from Civitai, editing a model's description
                    and trigger words, setting its cover and deleting it are done by writing into
                    its <code>models</code> folder (the one holding <code>Stable-diffusion</code>
                    and <code>Lora</code>). Map that folder into this container at
                    <code>/a1111-models</code> and it is found by itself; give a path here only if
                    you mapped it somewhere else. Without it, models are still listed and linked
                    to Civitai — just never changed.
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
                    Map its <code>models</code> folder into this container at <code>/forge-models</code> and
                    it is found by itself. Once Forge Neo is the generator, give its address above and this
                    folder as the models folder: it speaks Automatic1111's language, and everything else
                    follows.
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
                    Brings checkpoints, LoRAs and VAEs across from one generator's folders to another's,
                    with their descriptions and covers, so what is linked and set for each file comes with
                    it. Nothing is moved: the originals stay until you remove them. Files on one disk are
                    linked and take no room; anything already there is skipped, so a transfer can be stopped
                    and run again. It goes on if you leave this screen. Save a changed folder first.
                  </div>
                  <oppai-model-transfer .canEdit=${this.canEdit}></oppai-model-transfer>
                </div>
              </div>

              ${this.renderGenCheck()}
              ${this.renderGenRestart()}
            `:i`<div class="field-help">Loading…</div>`}
      </section>

      ${this.renderVideoGen()}

      <section class="card">
        <h3><span class="material-symbols-rounded">download</span>Civitai</h3>
        <p class="card-sub">The model catalogue Create browses, links your models to and installs from.</p>
        ${e?i`
              <div class="field stack">
                <div class="field-text">
                  <div class="field-label">Civitai API</div>
                  <div class="field-help">
                    Catalogue API base and optional key. The public mirror works without a key;
                    use <code>https://civitai.com/api/v1</code> with yours to see the prompts behind
                    posted pictures and your own account. The key is stored on this server and is
                    never sent back to the browser.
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
                ${e.civitaiKeySet?i`<div class="field-control">
                  <button type="button" class="btn-inline" ?disabled=${!this.canEdit}
                    @click=${()=>this.edit({civitaiApiKey:"",civitaiKeySet:!1})}>Clear saved key</button>
                </div>`:l}
              </div>
            `:i`<div class="field-help">Loading…</div>`}
      </section>

      <section class="card">
        <h3><span class="material-symbols-rounded">model_training</span>LoRA training</h3>
        <p class="card-sub">The trainer Create's Train screen sends your pictures to. It runs on its own, so a run
          carries on with the browser closed.</p>
        ${e?i`
              <div class="field stack">
                <div class="field-text">
                  <div class="field-label">Trainer</div>
                  <div class="field-help">
                    The address of the OppaiLib trainer container (<code>ghcr.io/noneye-byte/oppailib-trainer</code>,
                    on the box with the NVIDIA GPU), e.g. <code>http://192.168.1.10:7870</code>, and the
                    <code>TRAINER_TOKEN</code> it was started with. Blank hides training. Mount the generator's models
                    folder into the trainer at <code>/models</code> and checkpoints are read there; otherwise they are
                    sent from Automatic1111's models folder here. InvokeAI fetches a finished LoRA from this address
                    itself, so it must be reachable from InvokeAI too.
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
                ${e.trainerTokenSet?i`<div class="field-control">
                  <button type="button" class="btn-inline" ?disabled=${!this.canEdit}
                    @click=${()=>this.edit({trainerToken:"",trainerTokenSet:!1})}>Clear saved token</button>
                </div>`:l}
              </div>
            `:i`<div class="field-help">Loading…</div>`}
      </section>
    `}renderVideoGen(){const e=this.settings,t=(o,n,a)=>i`
      <details class="clip-paste" ?open=${a&&!!o}>
        <summary>Or paste a workflow of your own${o?a?" (in use)":" (not used while a model is picked)":""}</summary>
        <div class="field-help" style="margin:8px 0 6px;">
          For a model OppaiLib doesn't wire itself (LTX-Video, AnimateDiff, Hunyuan…): build it in ComfyUI, export it
          with <em>Workflow → Export (API)</em> and paste it here, with placeholders where a run varies, each as a whole
          value in quotes — <code>"{{prompt}}"</code>, <code>"{{negative}}"</code>, <code>"{{seed}}"</code>,
          <code>"{{image}}"</code> in a Load Image node, and optionally <code>"{{width}}"</code>, <code>"{{height}}"</code>,
          <code>"{{frames}}"</code>, <code>"{{fps}}"</code>, <code>"{{steps}}"</code>.
        </div>
        <textarea rows="4" style="width:100%;font-family:monospace;font-size:11px;" placeholder='{"3": {"class_type": "KSampler", …}}'
          .value=${o} ?disabled=${!this.canEdit}
          @change=${u=>n(u.target.value)}></textarea>
      </details>`,s=e==null?void 0:e.clipImageModels,r=e==null?void 0:e.clipTextModels;return i`
      <section class="card">
        <h3><span class="material-symbols-rounded">movie</span>Video</h3>
        <p class="card-sub">
          A few seconds of video, from words or from a picture, made by ComfyUI — the Video
          studio, and Libby's clips of herself. Neither Automatic1111 nor InvokeAI makes video.
        </p>
        ${e?i`
              <div class="field stack">
                <div class="field-text">
                  <div class="field-label">ComfyUI</div>
                  <div class="field-help">
                    The address of a ComfyUI server on your network, e.g. <code>http://192.168.1.10:8188</code>.
                    Blank turns clips off. Save it, and the files ComfyUI has are offered below.
                    ${this.comfyLine()}
                  </div>
                </div>
                <div class="field-control">
                  <input type="text" autocomplete="off" placeholder="http://comfyui:8188"
                    .value=${e.libbyClipUrl??""} ?disabled=${!this.canEdit}
                    @change=${o=>this.edit({libbyClipUrl:o.target.value})} />
                  <button type="button" class="btn-inline" ?disabled=${this.comfyBusy||!e.libbyClipUrl}
                    title="Read the lists again, after putting new files in ComfyUI's models folders"
                    @click=${()=>void this.loadComfy()}>${this.comfyBusy?"Reading…":"Refresh"}</button>
                </div>
              </div>
              <div class="field-help" style="margin:0 0 4px;">
                Where Civitai's video mode (Create → Video → <em>Find on Civitai</em>) installs to. ComfyUI has no API that
                takes a download, so the file is written straight into the folder ComfyUI loads that kind from. Map each
                folder into the OppaiLib container and give the container's side of the mapping — the folder itself, such
                as <code>…/models/loras</code>, not the models folder above it. A blank folder is not installed into.
              </div>
              ${this.renderComfyFolder("diffusion_models","Wan models folder",i`Wan diffusion models: ComfyUI's
                  <code>models/diffusion_models</code> (<code>unet</code> on an older install), or wherever its
                  <code>extra_model_paths.yaml</code> points.`,e.comfyDiffusionDir,o=>this.edit({comfyDiffusionDir:o}))}
              ${this.renderComfyFolder("checkpoints","Checkpoints folder",i`All-in-one checkpoints, which carry their
                  own text encoder and VAE: <code>models/checkpoints</code>.`,e.comfyCheckpointDir,o=>this.edit({comfyCheckpointDir:o}))}
              ${this.renderComfyFolder("loras","LoRA folder",i`Wan LoRAs: <code>models/loras</code>.`,e.comfyLoraDir,o=>this.edit({comfyLoraDir:o}))}
              ${this.renderComfyFolder("vae","VAE folder",i`VAEs: <code>models/vae</code>.`,e.comfyVaeDir,o=>this.edit({comfyVaeDir:o}))}
              <div class="field-help" style="margin:0 0 4px;">
                Wan is wired here: pick its files and OppaiLib builds the workflow. Wan 2.2's 14B models come as a
                pair — a <b>high-noise</b> model that sets out the motion over the first half of the steps and a
                <b>low-noise</b> one that finishes the detail — and each direction has its own pair
                (<code>i2v</code> from a picture, <code>t2v</code> from words). Beside them go the text encoder
                (<code>umt5_xxl</code>) and the VAE (<code>wan_2.1_vae</code>; only the 5B model uses
                <code>wan2.2_vae</code>). An all-in-one checkpoint has both inside and needs nothing beside it.
              </div>
              <div class="field">
                <div class="field-text">
                  <div class="field-label">Give clips the whole card</div>
                  <div class="field-help">
                    Before a clip renders, the image generator lets go of its checkpoint, and the next picture asks
                    ComfyUI to let go of Wan and loads it back. A 14B Wan pair wants every gigabyte there is; beside a
                    checkpoint ComfyUI offloads to system memory, and a ten-minute clip takes an hour. Off when the two
                    are on different cards, or the card has room for both.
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
                    Cuts her out of a clip on the graphics card, with the ComfyUI-RMBG nodes, in place of the model on
                    this server's processor — far quicker, and with a model made for drawn characters. Install
                    <strong>ComfyUI-RMBG</strong> (by 1038lab) from ComfyUI Manager and restart ComfyUI; its models
                    download themselves on first use, all but VRMBG's. OppaiLib keys out the flat screen ComfyUI lays
                    her on.
                  </div>
                </div>
                <div class="field-control">
                  <button class="switch ${e.clipCutComfy?"on":""}" role="switch"
                    aria-checked=${e.clipCutComfy?"true":"false"} aria-label="Cut clips' backgrounds in ComfyUI"
                    ?disabled=${!this.canEdit} @click=${()=>this.edit({clipCutComfy:!e.clipCutComfy})}></button>
                </div>
              </div>
              ${e.clipCutComfy?i`<div class="field">
                <div class="field-text">
                  <div class="field-label">Cut with</div>
                  <div class="field-help">${xt(e.clipCutModel)}</div>
                </div>
                <div class="field-control">
                  <select ?disabled=${!this.canEdit}
                    @change=${o=>this.edit({clipCutModel:o.target.value})}>
                    ${_.map(o=>i`<option value=${o.id}
                      ?selected=${(e.clipCutModel||_[0].id)===o.id}>${o.label}</option>`)}
                  </select>
                </div>
              </div>`:l}
              <div class="field-help" style="margin:0 0 4px;">
                The files below are where the Video studio starts and what Libby's clips run; the studio picks its own
                over them for each clip, as the Image studio picks a checkpoint.
              </div>
              ${this.renderClipModels("From a picture",i`Image to video: brings a still to life — what Animate on a
                picture and Libby's clips run.`,!0,s,o=>this.edit({clipImageModels:o}))}
              ${t(e.libbyClipWorkflow??"",o=>this.edit({libbyClipWorkflow:o}),!(s!=null&&s.model))}
              ${this.renderClipModels("From words",i`Text to video: a clip from a description alone. Optional.`,!1,r,o=>this.edit({clipTextModels:o}))}
              ${t(e.clipTextWorkflow??"",o=>this.edit({clipTextWorkflow:o}),!(r!=null&&r.model))}
              ${this.renderComfyCheck()}
            `:i`<div class="field-help">Loading…</div>`}
      </section>
    `}comfyLine(){if(this.comfyErr)return i`<div class="field-status bad">${this.comfyErr}</div>`;const e=this.comfy;if(!e)return l;if(e.missing.length)return i`<div class="field-status bad">This ComfyUI has no ${e.missing.join(", ")} — it is older than Wan 2.2.
        Update it (<em>Manager → Update ComfyUI</em>, or <code>git pull</code> in its folder) and press Refresh.</div>`;const t=e.diffusion.length+e.checkpoints.length;return i`<div class="field-status ok">Found ${t} model${t===1?"":"s"}, ${e.textEncoders.length} text
      encoder${e.textEncoders.length===1?"":"s"}, ${e.vaes.length} VAE${e.vaes.length===1?"":"s"} and
      ${e.loras.length} LoRA${e.loras.length===1?"":"s"}.</div>`}async loadComfy(){var e;this.comfyBusy=!0,this.comfyErr="",f.comfyInstalls().then(({places:t})=>this.comfyFolder=t,()=>{});try{this.comfy=await f.comfyModels()}catch(t){this.comfy=null,(e=this.settings)!=null&&e.libbyClipUrl&&(this.comfyErr=t.message)}finally{this.comfyBusy=!1}}renderComfyFolder(e,t,s,r,o){var a;const n=(a=this.comfyFolder)==null?void 0:a[e];return i`<div class="field stack">
      <div class="field-text">
        <div class="field-label">${t}</div>
        <div class="field-help">
          ${s}
          ${n!=null&&n.dir?i`<div class="field-status ok">Installing into ${n.dir}.</div>`:n!=null&&n.problem?i`<div class="field-status bad">${n.problem}</div>`:l}
        </div>
      </div>
      <div class="field-control">
        <input type="text" autocomplete="off" placeholder="Not installed into"
          .value=${r??""} ?disabled=${!this.canEdit}
          @change=${u=>o(u.target.value)} />
      </div>
    </div>`}async runComfyCheck(){this.comfyCheckBusy=!0,this.comfyCheckErr="";try{this.comfyChecks=(await f.comfyCheck()).checks}catch(e){this.comfyCheckErr=e.message}finally{this.comfyCheckBusy=!1}this.loadComfy()}renderComfyCheck(){return i`<div class="field stack">
      <div class="field-text">
        <div class="field-label">Test ComfyUI</div>
        <div class="field-help">
          Asks ComfyUI what it runs on and how busy it is, checks each direction's picked files (or pasted
          workflow) against what it has, and each folder above against the files ComfyUI lists. Nothing is
          rendered or written. Save first.
        </div>
      </div>
      <div class="field-control">
        <button class="btn" ?disabled=${!this.canEdit||this.comfyCheckBusy||this.dirty} @click=${()=>void this.runComfyCheck()}>
          ${this.comfyCheckBusy?"Testing…":"Test"}
        </button>
      </div>
      ${this.comfyCheckErr?i`<div class="field-status bad">${this.comfyCheckErr}</div>`:l}
      ${this.comfyChecks?ve(this.comfyChecks):l}
    </div>`}renderClipModels(e,t,s,r,o){const n=r??{model:"",checkpoint:!1,lowModel:"",textEncoder:"",vae:"",loras:[],steps:0,cfg:0,shift:0},a=this.comfy,u=p=>o({...n,...p}),g=(p,v,m)=>i`
      <option value="" ?selected=${!v}>${m}</option>
      ${(v&&!p.includes(v)?[v,...p]:p).map(b=>i`<option value=${b} ?selected=${b===v}>${b}</option>`)}`,k=(p,v,m,b,H)=>i`
      <select aria-label=${p} ?disabled=${!this.canEdit}
        @change=${$e=>H($e.target.value)}>${g(v,m,b)}</select>`,M=(a==null?void 0:a.diffusion)??[],B=(a==null?void 0:a.checkpoints)??[],N=(a==null?void 0:a.loras)??[],se=!!n.lowModel&&!n.checkpoint,be=p=>{const v=B.includes(p)&&!M.includes(p),m=!v&&D(p)==="high";u({model:p,checkpoint:v,lowModel:m?de(p,M)||n.lowModel:""})},K=(p,v)=>u({loras:n.loras.map((m,b)=>b===p?{...m,...v}:m)}),we=p=>{const v=[{name:p,weight:1,stage:D(p)}],m=de(p,N);m&&!n.loras.some(H=>H.name===m)&&v.push({name:m,weight:1,stage:D(m)});const b=Fe(p)&&!n.steps&&!n.cfg?ce:{};u({loras:[...n.loras,...v],...b})},z=a?Ue(a,s):null;return i`<div class="field stack">
      <div class="field-text">
        <div class="field-label">${e}</div>
        <div class="field-help">${t}</div>
      </div>
      <div class="clip-grid">
        <span>Model${se?i`<small>high noise</small>`:l}</span>
        <select aria-label="${e}: model" ?disabled=${!this.canEdit} @change=${p=>be(p.target.value)}>
          <option value="" ?selected=${!n.model}>None — ${s?"a pasted workflow, or no clips":"no clips from words"}</option>
          ${n.model&&!M.includes(n.model)&&!B.includes(n.model)?i`<option value=${n.model} selected>${n.model}</option>`:l}
          ${M.length?i`<optgroup label="Diffusion models">${M.map(p=>i`<option value=${p} ?selected=${p===n.model}>${p}</option>`)}</optgroup>`:l}
          ${B.length?i`<optgroup label="Checkpoints (all-in-one)">${B.map(p=>i`<option value=${p} ?selected=${p===n.model}>${p}</option>`)}</optgroup>`:l}
        </select>
        ${n.model&&!n.checkpoint?i`
          <span>Low noise</span>
          ${k(`${e}: low-noise model`,M,n.lowModel,"None — one model does it all (Wan 2.1, 5B)",p=>u({lowModel:p}))}
          <span>Text encoder</span>
          ${k(`${e}: text encoder`,(a==null?void 0:a.textEncoders)??[],n.textEncoder,"Pick one (umt5_xxl)",p=>u({textEncoder:p}))}
          <span>VAE</span>
          ${k(`${e}: VAE`,(a==null?void 0:a.vaes)??[],n.vae,"Pick one (wan_2.1_vae)",p=>u({vae:p}))}`:l}
        ${n.model&&n.checkpoint?i`
          <span>Text encoder</span>
          ${k(`${e}: text encoder`,(a==null?void 0:a.textEncoders)??[],n.textEncoder,"The checkpoint's own",p=>u({textEncoder:p}))}
          <span>VAE</span>
          ${k(`${e}: VAE`,(a==null?void 0:a.vaes)??[],n.vae,"The checkpoint's own",p=>u({vae:p}))}`:l}
        ${n.model?i`
          <span>LoRAs</span>
          <div class="clip-loras">
            ${n.loras.map((p,v)=>i`<div class="clip-lora">
              ${k(`${e}: LoRA ${v+1}`,N,p.name,"Pick a LoRA",m=>K(v,{name:m,stage:D(m)}))}
              <input type="number" step="0.05" min="-2" max="2" aria-label="${e}: LoRA ${v+1} strength"
                .value=${String(p.weight)} ?disabled=${!this.canEdit}
                @change=${m=>K(v,{weight:Number(m.target.value)})} />
              ${se?i`<select class="stage" aria-label="${e}: LoRA ${v+1} goes on" ?disabled=${!this.canEdit}
                @change=${m=>K(v,{stage:m.target.value})}>
                <option value="" ?selected=${!p.stage}>Both</option>
                <option value="high" ?selected=${p.stage==="high"}>High noise</option>
                <option value="low" ?selected=${p.stage==="low"}>Low noise</option>
              </select>`:l}
              <button class="btn-inline" title="Remove" aria-label="Remove LoRA ${v+1}" ?disabled=${!this.canEdit}
                @click=${()=>u({loras:n.loras.filter((m,b)=>b!==v)})}>
                <span class="material-symbols-rounded" style="font-size:18px;">delete</span></button>
            </div>`)}
            ${N.length?i`<select aria-label="${e}: add a LoRA" ?disabled=${!this.canEdit||n.loras.length>=8}
              @change=${p=>{const v=p.target;v.value&&we(v.value),v.value=""}}>
              <option value="" selected>${n.loras.length?"Add another LoRA…":"Add a LoRA…"}</option>
              ${N.filter(p=>!n.loras.some(v=>v.name===p)).map(p=>i`<option value=${p}>${p}</option>`)}
            </select>`:i`<span class="field-help">${a?"ComfyUI has no LoRAs in models/loras.":"LoRAs are listed once ComfyUI answers."}</span>`}
          </div>
          <span>Steps · CFG · shift</span>
          <div class="clip-lora">
            <input type="number" min="0" max="100" step="1" placeholder="20" aria-label="${e}: steps"
              .value=${n.steps?String(n.steps):""} ?disabled=${!this.canEdit}
              @change=${p=>u({steps:Number(p.target.value)||0})} />
            <input type="number" min="0" max="30" step="0.5" placeholder="3.5" aria-label="${e}: CFG"
              .value=${n.cfg?String(n.cfg):""} ?disabled=${!this.canEdit}
              @change=${p=>u({cfg:Number(p.target.value)||0})} />
            <input type="number" min="0" max="50" step="0.5" placeholder="8" aria-label="${e}: shift"
              .value=${n.shift?String(n.shift):""} ?disabled=${!this.canEdit}
              @change=${p=>u({shift:Number(p.target.value)||0})} />
          </div>
          <span>Sampler · scheduler</span>
          <div class="clip-lora">
            ${k(`${e}: sampler`,(a==null?void 0:a.samplers)??[],n.sampler??"","euler",p=>u({sampler:p}))}
            ${k(`${e}: scheduler`,(a==null?void 0:a.schedulers)??[],n.scheduler??"","simple",p=>u({scheduler:p}))}
          </div>
          <span></span>
          <div class="field-help" style="margin:0;">Blank is Wan's own: 20 steps, CFG 3.5, shift 8 — or 4 steps at
            CFG 1 when a speed LoRA (lightx2v, Lightning) or a Rapid AIO is picked, which is all they work at.</div>
          ${Ge(n)?i`<span></span>
            <div class="field-status bad" style="margin:0;">A speed file at CFG ${n.cfg} comes out burned and takes many
              times as long.
              <button type="button" class="btn-inline" ?disabled=${!this.canEdit} @click=${()=>u(ce)}>Use 4 steps, CFG 1</button>
            </div>`:l}`:l}
      </div>
      ${z&&!n.model?i`<div class="field-control">
        <button type="button" class="btn-inline" ?disabled=${!this.canEdit} @click=${()=>o(z)}>
          Pick from what's installed: ${z.model}${z.lowModel?" + its low-noise twin":""}</button>
      </div>`:l}
    </div>`}async runGenCheck(){this.genCheckBusy=!0,this.genCheckErr="";try{this.genChecks=(await f.imageGenCheck()).checks}catch(e){this.genCheckErr=e.message}finally{this.genCheckBusy=!1}this.loadGenLists()}renderGenCheck(){return i`<div class="field stack">
      <div class="field-text">
        <div class="field-label">Test everything</div>
        <div class="field-help">
          Tries each step an install from Civitai takes — the generator, its rescan route,
          the models folder and whether it is the one Automatic1111 reads, the Civitai API,
          the key, and the start of a real download (no file is kept). Save first.
        </div>
      </div>
      <div class="field-control">
        <button class="btn" ?disabled=${!this.canEdit||this.genCheckBusy||this.dirty} @click=${()=>void this.runGenCheck()}>
          ${this.genCheckBusy?"Testing…":"Test"}
        </button>
      </div>
      ${this.genCheckErr?i`<div class="field-status bad">${this.genCheckErr}</div>`:l}
      ${this.genChecks?ve(this.genChecks):l}
    </div>`}renderGenRestart(){const e=this.genStatus;if(!(e!=null&&e.reachable)||e.backend!=="a1111")return l;const t=this.genRestart==="Restarting…";return i`<div class="field">
      <div class="field-text">
        <div class="field-label">Restart ${le(e)}</div>
        <div class="field-help">
          ${e.canRestart?"It reads ADetailer's detectors and its extensions only when it starts. Back in a minute or two; a picture it is drawing is lost.":i`It can only be restarted from here when it is started with <code>--api-server-stop</code> — add that to
                COMMANDLINE_ARGS beside <code>--api</code> and restart it by hand once.`}
        </div>
        ${this.genRestart&&!t?i`<div class="field-status">${this.genRestart}</div>`:l}
      </div>
      <div class="field-control">
        <button class="btn" ?disabled=${!this.canEdit||t} @click=${()=>void this.restartGen()}>
          ${t?"Restarting…":"Restart"}
        </button>
      </div>
    </div>`}async restartGen(){if(!confirm("Restart Automatic1111? It takes a minute or two, and a picture it is drawing now is lost."))return;this.genRestart="Restarting…";try{await f.restartGenerator()}catch(s){this.genRestart=s.message;return}const e=Date.now();let t=!1;for(;this.isConnected&&Date.now()-e<5*6e4;){await new Promise(r=>setTimeout(r,3e3));const s=await f.imageGenStatus().catch(()=>null);if(!(s!=null&&s.reachable)){t=!0;continue}if(t||Date.now()-e>45e3){this.genRestart="Automatic1111 is back.",this.loadGenLists();return}}this.genRestart="It hasn't come back yet — look at it where it runs."}genStatusLine(e){const t=this.genStatus;if(!e.imageGenUrl.trim()&&!e.imageGenComfy)return l;let s,r=!1;if(this.dirty)s="Save to check it.";else if(t)if(!t.reachable)s=`Not reachable${t.error?`: ${t.error}`:"."}`,r=!0;else{const o=le(t),n=(t.models??[]).length,a=(t.loras??[]).length;s=`Connected to ${o} — ${n} ${n===1?"model":"models"}, ${a} ${a===1?"LoRA":"LoRAs"}.`}else{if(!this.genError)return i`<div class="field-status">Checking…</div>`;s=this.genError,r=!0}return i`<div class="field-status ${r?"bad":""}">${s}</div>`}modelsFolderLine(e){const t=this.genStatus;if(this.dirty)return i`<div class="field-status">Save to check it.</div>`;if(!(t!=null&&t.reachable))return l;if(t.backend==="invokeai")return i`<div class="field-status">Not needed: InvokeAI installs and edits models itself.</div>`;if(t.backend==="comfyui")return i`<div class="field-status">Not used in ComfyUI mode: its folders are the ones set under Video.</div>`;if(t.manageModels){const s=!(e.imageGenModelsDir??"").trim();return i`<div class="field-status ok">
        Using <code>${t.modelsDir}</code>${s?" — found mounted, so there is nothing to set":""}. Models can be installed, edited and deleted.
      </div>`}return t.modelsDirProblem?i`<div class="field-status bad">${t.modelsDirProblem}.</div>`:i`<div class="field-status">Nothing is mounted at <code>/a1111-models</code> and no path is set.</div>`}renderLibrary(){const e=this.stats;if(!e)return l;const t=new Map(e.kinds.map(s=>[s.kind,s]));return i`
      <section class="card">
        <h3><span class="material-symbols-rounded">inventory_2</span>Library</h3>
        <p class="card-sub">
          ${e.items} ${e.items===1?"item":"items"} · ${S(e.bytes)} stored ·
          ${e.tags} ${e.tags===1?"tag":"tags"}
        </p>
        <div class="stat-grid">
          ${Object.keys(ne).map(s=>{const r=t.get(s);return i`<div class="stat">
              <div class="stat-num">${(r==null?void 0:r.count)??0}</div>
              <div class="stat-label">${ne[s].label} · ${S((r==null?void 0:r.bytes)??0)}</div>
            </div>`})}
        </div>
      </section>
    `}renderPasskeys(){const e=this.passkeyList;return i`
      <section class="card">
        <h3><span class="material-symbols-rounded">passkey</span>Passkeys</h3>
        <p class="card-sub">
          Sign in with your device's fingerprint, face or PIN instead of typing a password.
          Nothing guessable crosses the network and the server only ever stores a public
          key — your device keeps the private half.
        </p>

        ${this.passkeyError?i`<div class="banner error">
              <span class="material-symbols-rounded" style="font-size:18px;">error</span>${this.passkeyError}
            </div>`:l}
        ${this.passkeyMsg?i`<div class="banner ok">
              <span class="material-symbols-rounded" style="font-size:18px;">check_circle</span>${this.passkeyMsg}
            </div>`:l}

        ${e&&!e.available?i`<div class="banner info">
              <span class="material-symbols-rounded" style="font-size:18px;">lock</span>
              ${e.reason}
            </div>`:l}

        ${e===null?i`<p class="field-help">Checking…</p>`:e.passkeys.length===0?i`<p class="field-help">
                No passkeys yet. Your password keeps working either way — it's also how you
                get back in if you lose a device.
              </p>`:i`
                <div class="pk-list">
                  ${e.passkeys.map(t=>this.renderPasskeyRow(t))}
                </div>
              `}

        ${e!=null&&e.available?i`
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

        ${e!=null&&e.relyingPartyId?i`<p class="field-help">
              Passkeys added here are tied to <code>${e.relyingPartyId}</code>. That's how
              WebAuthn works — reach OppaiLib at a different address and your device won't
              offer them, so add one per address you actually use.
            </p>`:l}
      </section>
    `}renderPasskeyRow(e){const t=this.passkeyRenaming===e.id,s=this.passkeyRevoking===e.id;return i`
      <div class="pk-row">
        <span class="material-symbols-rounded pk-icon">${e.synced?"cloud_sync":"key"}</span>
        <div class="pk-body">
          ${t?i`<div class="pk-rename">
                <input
                  type="text"
                  .value=${this.passkeyName}
                  @input=${r=>this.passkeyName=r.target.value}
                />
                <button @click=${()=>void this.savePasskeyName(e)}>Save</button>
                <button @click=${()=>this.passkeyRenaming=null}>Cancel</button>
              </div>`:i`<div class="pk-name">${e.name}</div>`}
          <div class="pk-meta">
            ${e.synced?"Synced to your account":"This device only"}
            · added ${fe(e.createdAt)}
            · ${e.lastUsedAt?`last used ${fe(e.lastUsedAt)}`:"never used"}
          </div>
          ${s?i`<div class="pk-revoke">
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
                  @input=${r=>this.passkeyPassword=r.target.value}
                />
                <div class="pk-revoke-actions">
                  <button @click=${this.cancelRevoke}>Cancel</button>
                  <button class="danger" ?disabled=${this.passkeyBusy||!this.passkeyPassword}
                    @click=${()=>void this.revokePasskey(e)}>
                    ${this.passkeyBusy?"Removing…":"Remove it"}
                  </button>
                </div>
              </div>`:l}
        </div>
        ${t||s?l:i`<div class="pk-actions">
              <button title="Rename" @click=${()=>this.startRename(e)}>
                <span class="material-symbols-rounded" style="font-size:18px;">edit</span>
              </button>
              <button title="Remove" @click=${()=>this.startRevoke(e)}>
                <span class="material-symbols-rounded" style="font-size:18px;">delete</span>
              </button>
            </div>`}
      </div>
    `}async loadPasskeys(){try{this.passkeyList=await f.passkeys()}catch(e){this.passkeyError=e.message}}startRename(e){this.passkeyRenaming=e.id,this.passkeyRevoking=null,this.passkeyName=e.name}async savePasskeyName(e){const t=this.passkeyName.trim();if(t)try{await f.renamePasskey(e.id,t),this.passkeyRenaming=null,this.passkeyName="",await this.loadPasskeys()}catch(s){this.passkeyError=s.message}}startRevoke(e){this.passkeyRevoking=e.id,this.passkeyRenaming=null,this.passkeyPassword="",this.passkeyError=""}async revokePasskey(e){this.passkeyBusy=!0,this.passkeyError="";try{await f.revokePasskey(e.id,this.passkeyPassword),this.passkeyRevoking=null,this.passkeyPassword="",this.passkeyMsg=`Removed “${e.name}”.`,await this.loadPasskeys()}catch(t){this.passkeyError=t.message}finally{this.passkeyBusy=!1}}renderAccount(){var e,t;return i`
      ${this.renderPasskeys()}
      <section class="card">
        <h3><span class="material-symbols-rounded">account_circle</span>Account</h3>
        <p class="card-sub">
          Signed in as <strong>${(e=this.user)==null?void 0:e.username}</strong>${(t=this.user)!=null&&t.isAdmin?" (admin)":""}.
        </p>

        ${this.pwErr?i`<div class="banner error">
              <span class="material-symbols-rounded" style="font-size:18px;">error</span>${this.pwErr}
            </div>`:l}
        ${this.pwMsg?i`<div class="banner ok">
              <span class="material-symbols-rounded" style="font-size:18px;">check_circle</span>${this.pwMsg}
            </div>`:l}

        <div class="pw">
          <input
            type="password"
            placeholder="Current password"
            autocomplete="current-password"
            .value=${this.pwCurrent}
            @input=${s=>this.pwCurrent=s.target.value}
          />
          <input
            type="password"
            placeholder="New password (8+ characters)"
            autocomplete="new-password"
            .value=${this.pwNew}
            @input=${s=>this.pwNew=s.target.value}
          />
          <input
            type="password"
            placeholder="Confirm new password"
            autocomplete="new-password"
            .value=${this.pwConfirm}
            @input=${s=>this.pwConfirm=s.target.value}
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
    `}renderStorage(){var t;const e=this.storage;return i`
      <section class="card">
        <h3><span class="material-symbols-rounded">hard_drive</span>Storage</h3>
        <p class="card-sub">
          Where OppaiLib keeps things, and how much room is left. Nothing here lives
          inside the container image unless you left a mapping unset — which is what
          the warnings are for.
        </p>

        ${this.storageErr?i`<div class="banner error">
              <span class="material-symbols-rounded" style="font-size:18px;">error</span>${this.storageErr}
            </div>`:l}

        ${((e==null?void 0:e.warnings)??[]).map(s=>i`<div class="banner error">
          <span class="material-symbols-rounded" style="font-size:18px;">warning</span>${s}
        </div>`)}

        <div class="diag-actions">
          <button class="btn-primary" ?disabled=${this.storageBusy} @click=${this.loadStorage}>
            <span class="material-symbols-rounded" style="font-size:20px;">refresh</span>
            ${this.storageBusy?"Reading…":"Refresh"}
          </button>
          ${(t=this.user)!=null&&t.isAdmin?i`<button ?disabled=${this.storageBusy} @click=${this.runCleanup}>
                <span class="material-symbols-rounded" style="font-size:20px;">mop</span>
                Reclaim space
              </button>`:l}
          <span class="field-help grow">
            Reclaiming removes only what can be recreated: chunks of uploads nobody
            came back to finish, and scratch files from jobs that have ended. It never
            touches your media, Libby's memories or model files.
          </span>
        </div>

        ${e?i`
              ${e.pendingBytes>0?i`<p class="field-help">
                    Uploads in progress still need about ${S(e.pendingBytes)}.
                  </p>`:l}
              ${e.mappings.map(s=>this.renderMapping(s))}
              <h4 style="margin:18px 0 6px;">Reclaimable now</h4>
              ${e.reclaimable.map(s=>i`<p class="field-help">
                ${s.label}: <strong>${S(s.bytes)}</strong>${s.note?i` — ${s.note}`:l}
              </p>`)}
            `:i`<p class="field-help">${this.storageBusy?"Reading…":"No reading yet."}</p>`}
      </section>
    `}renderMapping(e){const t=e.totalBytes>0?Math.round(e.usedBytes/e.totalBytes*100):0;return i`
      <div class="setting-row" style="display:block;">
        <div style="display:flex; align-items:baseline; gap:8px; flex-wrap:wrap;">
          <strong>${e.label}</strong>
          <code style="font-size:12px; opacity:.8;">${e.path}</code>
          ${e.exists?l:i`<span class="field-help" style="color:var(--oppai-error);">not mapped</span>`}
          ${e.exists&&!e.writable?i`<span class="field-help" style="color:var(--oppai-error);">read-only</span>`:l}
        </div>
        <div style="height:6px; border-radius:999px; background:var(--oppai-surface-2); overflow:hidden; margin:6px 0;">
          <span style="display:block; height:100%; width:${t}%; background:${t>=90?"var(--oppai-error)":"var(--oppai-primary)"};"></span>
        </div>
        <p class="field-help">
          ${e.error?e.error:i`${S(e.freeBytes)} free of ${S(e.totalBytes)} (${t}% used)`}
          ${(e.contents??[]).map(s=>i` · ${s.label}: ${S(s.bytes)}${s.count?i` (${s.count})`:l}`)}
        </p>
        <p class="field-help">${e.purpose} Set with <code>${e.env}</code>.</p>
      </div>
    `}renderDiagnostics(){const e=this.diag,t=this.uiDiag;return i`
      <section class="card">
        <h3><span class="material-symbols-rounded">speed</span>Performance</h3>
        <p class="card-sub">
          Counters and latencies since the server started, or since you last reset them.
          Nothing here is sent anywhere — it's read straight off this box.
        </p>

        ${this.diagErr?i`<div class="banner error">
              <span class="material-symbols-rounded" style="font-size:18px;">error</span>${this.diagErr}
            </div>`:l}

        <div class="diag-actions">
          <button class="btn-primary" ?disabled=${this.diagBusy} @click=${this.loadDiagnostics}>
            <span class="material-symbols-rounded" style="font-size:20px;">refresh</span>
            ${this.diagBusy?"Reading…":"Refresh"}
          </button>
          <button ?disabled=${this.diagBusy||!e} @click=${this.resetDiagnostics}>
            <span class="material-symbols-rounded" style="font-size:20px;">restart_alt</span>
            Reset counters
          </button>
          <span class="field-help grow">
            Reset, reproduce the slow thing, then refresh — totals for the whole
            uptime are hard to read anything out of.
          </span>
        </div>

        ${e?i`
              ${e.dbWal?l:i`<div class="banner error">
                    <span class="material-symbols-rounded" style="font-size:18px;">warning</span>
                    The database isn't in WAL mode, so every query runs one at a time.
                    This is usually because it lives on a network share — move it to a
                    local disk and restart.
                  </div>`}

              <div class="stat-grid">
                ${this.diagStat("Uptime",Lt(e.uptimeSeconds))}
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
              ${e.metrics.timings.length===0?i`<p class="field-help">Nothing measured in this window yet.</p>`:i`
                    <div class="diag-scroll">
                      <table class="diag-table">
                        <thead>
                          <tr>
                            <th>What</th><th>Calls</th><th>Avg</th><th>p95</th><th>Worst</th>
                          </tr>
                        </thead>
                        <tbody>
                          ${e.metrics.timings.slice(0,25).map(s=>i`<tr>
                              <td class="diag-name">${s.name}</td>
                              <td>${s.count}</td>
                              <td>${s.avgMs} ms</td>
                              <td>${s.p95Ms} ms</td>
                              <td class=${s.maxMs>=3e3?"diag-bad":""}>${s.maxMs} ms</td>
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
              ${t?i`
                    <div class="stat-grid">
                      ${this.diagStat("UI updates",String(t.updates))}
                      ${this.diagStat("Slow updates",String(t.slowUpdates))}
                      ${this.diagStat("Long tasks",`${t.longTasks} · ${Math.round(t.longTaskMs)} ms`)}
                      ${this.diagStat("Layout shift",`${t.layoutShifts} · ${t.layoutShiftScore}`)}
                    </div>
                    ${t.timings.length===0?i`<p class="field-help">No profiled component has updated in this window yet.</p>`:i`
                          <div class="diag-scroll">
                            <table class="diag-table">
                              <thead>
                                <tr><th>Component</th><th>Updates</th><th>Avg</th><th>p95</th><th>Slow</th><th>Worst</th></tr>
                              </thead>
                              <tbody>
                                ${t.timings.map(s=>i`<tr>
                                  <td class="diag-name">${s.name}</td>
                                  <td>${s.count}</td>
                                  <td>${s.avgMs} ms</td>
                                  <td>${s.p95Ms} ms</td>
                                  <td class=${s.slow?"diag-bad":""}>${s.slow}</td>
                                  <td class=${s.maxMs>16?"diag-bad":""}>${s.maxMs} ms</td>
                                </tr>`)}
                              </tbody>
                            </table>
                          </div>
                        `}
                  `:i`<p class="field-help">Refresh to read browser timings.</p>`}
            `:i`<p class="field-help">${this.diagBusy?"Reading…":"No snapshot yet."}</p>`}
      </section>
    `}renderFetchHealth(e){const t=e.metrics.counters,s=[["Fetches completed",t["scrape.fetch.ok"]??0,"Pages and listings fetched successfully."],["Retried",t["scrape.fetch.retry"]??0,"A site failed transiently and we tried again."],["Gave up",t["scrape.fetch.exhausted"]??0,"Still failing after every retry."],["Queued behind another request",t["scrape.host_queued"]??0,"A steady number here means we're fanning out wider than the site allows."],["Asked to back off",t["scrape.fetch.backoff_too_long"]??0,"A site asked for a longer wait than we'll hold a click open for."]];return s.every(([,r])=>r===0)?l:i`
      <h4 class="diag-head">Outbound fetches</h4>
      ${s.map(([r,o,n])=>o===0?l:i`<div class="diag-row"><strong>${o}</strong> ${r} <span class="field-help">— ${n}</span></div>`)}
    `}diagStat(e,t){return i`<div class="stat">
      <div class="stat-num diag-stat-num">${t}</div>
      <div class="stat-label">${e}</div>
    </div>`}renderAbout(){const e=this.info;return e?i`
      <section class="card">
        <h3><span class="material-symbols-rounded">info</span>About this server</h3>
        <p class="card-sub">Set by environment variables; changing them needs a restart.</p>
        ${this.readOnlyField("Version","The running build.",e.version)}
        ${this.readOnlyField("Libby features","Included in this exact server build.",(e.features??[]).join(" · ")||"legacy build")}
        ${this.readOnlyField("Video thumbnails","Posters need ffmpeg on the server's PATH.",e.ffmpeg?"ffmpeg available":"ffmpeg missing — posters disabled")}
        ${this.readOnlyField("Media directory","Where encrypted blobs live.",e.mediaDir)}
        ${this.readOnlyField("Database","SQLite metadata store.",e.dbPath)}
        ${this.readOnlyField("Session length","How long a login stays valid.",`${e.sessionHours} hours`)}
      </section>
    `:l}switchField(e,t,s,r,o=!1){const n=!this.canEdit||o;return i`
      <div class="field">
        <div class="field-text">
          <div class="field-label">${e}</div>
          <div class="field-help">${t}</div>
        </div>
        <div class="field-control">
          <button
            class="switch ${s?"on":""}"
            role="switch"
            aria-checked=${s?"true":"false"}
            aria-label=${e}
            ?disabled=${n}
            @click=${()=>r(!s)}
          ></button>
        </div>
      </div>
    `}readOnlyField(e,t,s){return i`
      <div class="field">
        <div class="field-text">
          <div class="field-label">${e}</div>
          <div class="field-help">${t}</div>
        </div>
        <div class="field-control"><span class="ro">${s}</span></div>
      </div>
    `}};c.styles=[U,Z,G`
      :host {
        display: block;
      }

      /* Discord's settings shape: a grouped category rail on the left, one panel on
         the right. Sections inside a panel are flat and separated by rules rather
         than floated as cards — with only one panel visible, card edges are noise. */
      .shell {
        display: grid;
        grid-template-columns: 218px minmax(0, 1fr);
        gap: 8px;
        align-items: start;
      }
      .cat-rail {
        position: sticky;
        top: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
        padding: 4px 8px 24px;
      }
      .cat-head {
        padding: 14px 10px 4px;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--oppai-text-muted);
      }
      .cat-row {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 10px;
        border: 0;
        border-radius: 6px;
        background: transparent;
        color: var(--oppai-text-muted);
        font: inherit;
        font-size: 14px;
        font-weight: 500;
        text-align: left;
        cursor: pointer;
        transition: background 0.12s ease, color 0.12s ease;
      }
      .cat-row .material-symbols-rounded {
        font-size: 19px;
      }
      .cat-label {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .cat-row:hover,
      .cat-row.on {
        background: var(--oppai-nav-hover);
        color: var(--oppai-text);
      }
      .cat-row.danger {
        color: var(--oppai-fav);
      }
      .cat-sep {
        height: 1px;
        margin: 10px;
        background: var(--oppai-border);
      }
      .panel-col {
        min-width: 0;
        max-width: 760px;
        padding: 4px 8px 48px;
      }
      .panel-title {
        margin: 0 0 18px;
        font-size: 20px;
        font-weight: 600;
      }
      .card {
        background: transparent;
        border: 0;
        border-top: 1px solid var(--oppai-border);
        border-radius: 0;
        padding: 20px 0 4px;
        margin-bottom: 12px;
        animation: oppai-fade-in-up 0.28s var(--oppai-ease-emphasized) both;
      }
      /* The first section sits directly under the panel title, so its rule would be
         a line under a heading that already reads as one. */
      .card:first-of-type {
        border-top: 0;
        padding-top: 0;
      }
      .card h3 {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: var(--oppai-text-dim);
        margin: 0 0 4px;
      }
      .card h3 .material-symbols-rounded {
        font-size: 17px;
        color: var(--oppai-primary-bright);
      }
      @media (max-width: 860px) {
        /* The rail becomes a scrolling strip above the panel; a 218px column and a
           readable panel do not both fit. */
        .shell {
          grid-template-columns: minmax(0, 1fr);
        }
        .cat-rail {
          position: static;
          flex-direction: row;
          overflow-x: auto;
          gap: 4px;
          padding: 4px 4px 12px;
          border-bottom: 1px solid var(--oppai-border);
        }
        .cat-head,
        .cat-sep {
          display: none;
        }
        .cat-row {
          flex: 0 0 auto;
          border-radius: 999px;
          padding: 7px 12px;
        }
      }
      .card-sub {
        font-size: 13px;
        color: var(--oppai-text-muted);
        margin: 0 0 18px;
      }
      .field {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 12px 0;
        border-top: 1px solid var(--oppai-border);
      }
      .field:first-of-type {
        border-top: none;
      }
      .field-text {
        flex: 1;
        min-width: 0;
      }
      .field-label {
        font-size: 14px;
        font-weight: 500;
      }
      .field-help {
        font-size: 12px;
        color: var(--oppai-text-muted);
        margin-top: 2px;
      }
      /* What the server found for a field, under its help: a fact, not advice, so it
         reads in the body colour and only turns red or green when it is a verdict. */
      .field-status {
        margin-top: 6px;
        color: var(--oppai-text);
      }
      .field-status.ok { color: var(--oppai-primary-bright); }
      .field-status.bad { color: var(--oppai-error); }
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
      .field-control {
        flex-shrink: 0;
        display: flex;
        align-items: center;
        gap: 10px;
      }
      /* Stacked variant for controls too wide to sit beside their label. */
      .field.stack {
        display: block;
      }
      .field.stack .field-control {
        margin-top: 10px;
      }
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
        margin-top: 10px; font-size: 13px;
      }
      .clip-grid > span { color: var(--oppai-text-dim); }
      .clip-grid > span small { display: block; font-size: 11px; color: var(--oppai-text-muted); }
      .clip-grid select {
        min-width: 0; width: 100%; height: 40px; padding: 0 10px; border-radius: 12px; font: inherit; font-size: 13px;
        background: var(--oppai-surface-2); border: 1px solid var(--oppai-border-strong); color: var(--oppai-text);
      }
      .clip-grid select:focus { outline: none; border-color: var(--oppai-primary); }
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
      .clip-paste { margin: 2px 0 14px; font-size: 12px; color: var(--oppai-text-muted); }
      .clip-paste summary { cursor: pointer; padding: 4px 0; }

      input[type="text"],
      input[type="number"],
      input[type="password"] {
        background: var(--oppai-surface-2);
        border: 1px solid var(--oppai-border-strong);
        border-radius: 12px;
        color: var(--oppai-text);
        font: inherit;
        font-size: 14px;
        padding: 10px 12px;
        outline: none;
        width: 100%;
        box-sizing: border-box;
      }
      input:focus {
        border-color: var(--oppai-primary);
      }
      input[disabled] {
        opacity: 0.55;
      }
      input[type="number"] {
        width: 110px;
      }
      input[type="range"] {
        width: 160px;
        accent-color: var(--oppai-primary);
      }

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
      .you { display: flex; flex-wrap: wrap; gap: 8px; max-width: 360px; justify-content: flex-end; }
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
      .seg.wrap { flex-wrap: wrap; justify-content: flex-end; max-width: 420px; }

      /* Segmented choice */
      .seg {
        display: flex;
        gap: 6px;
      }
      .seg button {
        height: 36px;
        padding: 0 14px;
        border-radius: 18px;
        border: 1px solid var(--oppai-border-strong);
        background: none;
        color: var(--oppai-text-dim);
        font: inherit;
        font-size: 13px;
        font-weight: 500;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .seg button.on {
        background: var(--oppai-accent);
        border-color: var(--oppai-accent);
        color: var(--oppai-on-accent);
      }

      .value {
        font: 600 13px ui-monospace, monospace;
        color: var(--oppai-text-dim);
        min-width: 40px;
        text-align: right;
      }
      .ro {
        font: 500 12px ui-monospace, monospace;
        color: var(--oppai-text-muted);
        word-break: break-all;
        text-align: right;
      }

      .btn-primary {
        height: 44px;
        padding: 0 24px;
        border-radius: 22px;
        background: var(--oppai-primary);
        color: var(--oppai-on-primary);
        border: none;
        font: inherit;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }
      .btn-primary[disabled] {
        opacity: 0.5;
        cursor: default;
      }
      .btn-inline {
        border: 1px solid var(--oppai-border-strong);
        border-radius: 10px;
        background: transparent;
        color: var(--oppai-text-dim);
        font: inherit;
        font-size: 12px;
        padding: 7px 10px;
        cursor: pointer;
      }

      .banner {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 13px;
        border-radius: 12px;
        padding: 10px 14px;
        margin-bottom: 20px;
      }
      .banner.info {
        background: var(--oppai-surface-2);
        color: var(--oppai-text-dim);
      }
      .banner.error {
        background: color-mix(in srgb, var(--oppai-fav) 18%, transparent);
        color: var(--oppai-fav);
      }
      .banner.ok {
        background: var(--oppai-primary-container);
        color: var(--oppai-primary-bright);
      }

      /* Sticky save bar for the server-side settings. */
      .savebar {
        position: sticky;
        bottom: 12px;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px 16px;
        border-radius: 22px;
        background: var(--oppai-surface-2);
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.45);
        animation: oppai-scale-in 0.28s var(--oppai-ease-spring) both;
      }
      .savebar .grow {
        flex: 1;
        font-size: 13px;
        color: var(--oppai-text-dim);
      }

      .stat-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
        gap: 12px;
      }
      .stat {
        background: var(--oppai-surface-2);
        border-radius: 14px;
        padding: 12px 14px;
      }
      .stat-num {
        font-size: 20px;
        font-weight: 500;
      }
      .stat-label {
        font-size: 12px;
        color: var(--oppai-text-muted);
        margin-top: 2px;
      }
      /* Passkeys. Each row has to read as a physical thing you either still have or have
         lost, since this list is the revocation screen as much as an inventory. */
      .pk-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-bottom: 14px;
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
        font-size: 14px;
        font-weight: 500;
      }
      .pk-meta {
        font-size: 12px;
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
      .pk-revoke-actions .danger,
      .pk-row .danger {
        color: var(--md-sys-color-error);
      }
      .pk-add {
        display: flex;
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
        margin-bottom: 14px;
      }
      .diag-actions .grow {
        flex: 1 1 200px;
      }
      .diag-head {
        margin: 22px 0 4px;
        font-size: 14px;
        font-weight: 600;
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
        font-size: 11px;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--oppai-text-muted);
        font-weight: 600;
      }
      .diag-table tbody tr + tr td {
        border-top: 1px solid var(--oppai-border);
      }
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
        font-size: 15px;
      }
      .diag-row {
        font-size: 13px;
        padding: 4px 0;
      }
      .pw {
        display: flex;
        flex-direction: column;
        gap: 12px;
        max-width: 360px;
      }
    `];h([W({attribute:!1})],c.prototype,"user",2);h([W({attribute:!1})],c.prototype,"only",2);h([W({attribute:!1})],c.prototype,"startTab",2);h([d()],c.prototype,"tab",2);h([d()],c.prototype,"settings",2);h([d()],c.prototype,"info",2);h([d()],c.prototype,"stats",2);h([d()],c.prototype,"apk",2);h([d()],c.prototype,"loadError",2);h([d()],c.prototype,"passkeyList",2);h([d()],c.prototype,"passkeyBusy",2);h([d()],c.prototype,"passkeyError",2);h([d()],c.prototype,"passkeyMsg",2);h([d()],c.prototype,"passkeyName",2);h([d()],c.prototype,"passkeyRenaming",2);h([d()],c.prototype,"passkeyRevoking",2);h([d()],c.prototype,"passkeyPassword",2);h([d()],c.prototype,"diag",2);h([d()],c.prototype,"uiDiag",2);h([d()],c.prototype,"storage",2);h([d()],c.prototype,"storageBusy",2);h([d()],c.prototype,"storageErr",2);h([d()],c.prototype,"diagBusy",2);h([d()],c.prototype,"diagErr",2);h([d()],c.prototype,"dirty",2);h([d()],c.prototype,"saving",2);h([d()],c.prototype,"saved",2);h([d()],c.prototype,"theme",2);h([d()],c.prototype,"you",2);h([d()],c.prototype,"fit",2);h([d()],c.prototype,"hideLibby",2);h([d()],c.prototype,"genModels",2);h([d()],c.prototype,"genLoras",2);h([d()],c.prototype,"genLoraTriggers",2);h([d()],c.prototype,"genBoards",2);h([d()],c.prototype,"genError",2);h([d()],c.prototype,"genStatus",2);h([d()],c.prototype,"genChecks",2);h([d()],c.prototype,"genCheckBusy",2);h([d()],c.prototype,"genRestart",2);h([d()],c.prototype,"genCheckErr",2);h([d()],c.prototype,"comfy",2);h([d()],c.prototype,"comfyErr",2);h([d()],c.prototype,"comfyBusy",2);h([d()],c.prototype,"comfyFolder",2);h([d()],c.prototype,"comfyChecks",2);h([d()],c.prototype,"comfyCheckBusy",2);h([d()],c.prototype,"comfyCheckErr",2);h([d()],c.prototype,"pwCurrent",2);h([d()],c.prototype,"pwNew",2);h([d()],c.prototype,"pwConfirm",2);h([d()],c.prototype,"pwBusy",2);h([d()],c.prototype,"pwMsg",2);h([d()],c.prototype,"pwErr",2);h([d()],c.prototype,"refs",2);h([d()],c.prototype,"refStamp",2);h([d()],c.prototype,"refNote",2);h([d()],c.prototype,"tts",2);h([d()],c.prototype,"describe",2);h([d()],c.prototype,"describeBusy",2);h([d()],c.prototype,"describeNote",2);h([d()],c.prototype,"ttsErrors",2);c=h([V("oppai-settings")],c);function fe(e){if(!e)return"never";const t=Math.max(0,(Date.now()-e)/1e3);if(t<90)return"just now";const s=Math.round(t/60);if(s<60)return`${s} min ago`;const r=Math.round(s/60);if(r<24)return`${r}h ago`;const o=Math.round(r/24);return o<=30?`${o} day${o===1?"":"s"} ago`:new Date(e).toLocaleDateString()}function Lt(e){const t=Math.max(0,Math.floor(e)),s=Math.floor(t/86400),r=Math.floor(t%86400/3600),o=Math.floor(t%3600/60);return s>0?`${s}d ${r}h`:r>0?`${r}h ${o}m`:o>0?`${o}m ${t%60}s`:`${t}s`}function S(e){if(!e)return"0 B";const t=["B","KB","MB","GB","TB"];let s=e,r=0;for(;s>=1024&&r<t.length-1;)s/=1024,r++;return`${s<10&&r>0?s.toFixed(1):Math.round(s)} ${t[r]}`}function ve(e){return i`<ul class="checks">
    ${e.map(t=>i`<li class=${t.skipped?"skip":t.ok?"ok":"bad"}>
      <span class="material-symbols-rounded">${t.skipped?"info":t.ok?"check_circle":"error"}</span>
      <span><strong>${t.label}</strong> — ${t.detail}</span>
    </li>`)}
  </ul>`}const zt=Object.freeze(Object.defineProperty({__proto__:null,get OppaiSettings(){return c}},Symbol.toStringTag,{value:"Module"}));export{Bt as a,ye as b,zt as c,Nt as i,It as l,tt as s};
