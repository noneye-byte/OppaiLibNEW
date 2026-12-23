import{r as I,i as T,w as S,v as p,a as U,e as h,x as A,A as n,b as r,t as q,q as O,y as _,z as j,B as $,C as R,m as M,D,E as W,F as H}from"./index--GQe8Eyy.js";import{e as Q}from"./query-__j_ZMY6.js";function V(e,t,s,i){const a=t.cursor??"";if(i)return{items:F(t.items),cursor:a,error:""};if(a&&a===s)return{items:e,cursor:"",error:"This source returned the same page cursor twice, so paging was stopped."};const d=new Set(e.map(o=>o.id)),l=F(t.items).filter(o=>!d.has(o.id));return t.items.length>0&&l.length===0?{items:e,cursor:"",error:"This source repeated an earlier page, so paging was stopped."}:{items:[...e,...l],cursor:a,error:""}}function F(e){const t=new Set;return e.filter(s=>t.has(s.id)?!1:(t.add(s.id),!0))}var K=Object.defineProperty,Y=Object.getOwnPropertyDescriptor,x=(e,t,s,i)=>{for(var a=i>1?void 0:i?Y(t,s):t,d=e.length-1,l;d>=0;d--)(l=e[d])&&(a=(i?l(t,s,a):l(a))||a);return i&&a&&K(t,s,a),a};let m=class extends U{constructor(){super(...arguments),this.existingNames=[],this.url="",this.busy=!1,this.error="",this.proposal=null,this.yaml="",this.showYaml=!1,this.saving=!1,this.analyze=async e=>{e.preventDefault();const t=this.url.trim();if(t){this.busy=!0,this.error="",this.proposal=null;try{const s=await h.analyzeSource(t);this.proposal=s,this.yaml=s.yaml}catch(s){this.error=s.message}finally{this.busy=!1}}},this.save=async()=>{if(this.proposal){this.saving=!0,this.error="";try{const e=await h.saveSource(this.yaml);this.dispatchEvent(new CustomEvent("added",{detail:e,bubbles:!0,composed:!0}))}catch(e){this.error=e.message}finally{this.saving=!1}}},this.close=async()=>{await A(this.sheet),this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}}render(){return r`
      <div class="backdrop" @click=${this.backdropClick}>
        <div class="sheet" role="dialog" aria-modal="true" aria-label="Add a site to browse">
          <header>
            <span class="material-symbols-rounded">travel_explore</span>
            <h3>Add a site</h3>
            <button @click=${()=>void this.close()} aria-label="Close">
              <span class="material-symbols-rounded">close</span>
            </button>
          </header>

          <div class="body">
            ${this.error?r`<div class="banner error">
                  <span class="material-symbols-rounded" style="font-size:18px;">error</span>
                  <span>${this.error}</span>
                </div>`:n}

            <p class="hint">
              Paste the address of a <strong>listing page</strong> — the page showing the
              grid, not one item from it. The server fetches it once and works out how to
              read it.
            </p>

            <form @submit=${this.analyze}>
              <label class="row">
                <span class="material-symbols-rounded" style="font-size:20px; color:var(--oppai-text-dim);">link</span>
                <input
                  type="url"
                  placeholder="https://example.com/gallery"
                  .value=${this.url}
                  ?disabled=${this.busy}
                  @input=${e=>this.url=e.target.value}
                />
                <button class="primary" type="submit" ?disabled=${this.busy||!this.url.trim()}>
                  ${this.busy?"Looking…":"Inspect"}
                </button>
              </label>
            </form>

            ${this.proposal?this.renderProposal(this.proposal):n}
          </div>

          <footer>
            <button @click=${()=>void this.close()}>Cancel</button>
            <button
              class="primary"
              ?disabled=${!this.proposal||this.saving||this.blocked}
              @click=${this.save}
            >
              <span class="material-symbols-rounded" style="font-size:20px;">add</span>
              ${this.saving?"Adding…":"Add site"}
            </button>
          </footer>
        </div>
      </div>
    `}get blocked(){return this.proposal?this.yaml!==this.proposal.yaml?!1:this.proposal.notes.some(e=>e.blocking):!0}renderProposal(e){const t=e.notes.filter(i=>i.blocking),s=e.notes.filter(i=>!i.blocking);return r`
      ${e.existing?r`<div class="banner warn">
            <span class="material-symbols-rounded" style="font-size:18px;">swap_horiz</span>
            <span>This will replace the existing <strong>${e.existing}</strong> source. Its
              definition is overridden, not deleted — remove the new one to get it back.</span>
          </div>`:n}

      ${t.map(i=>r`<div class="banner error">
          <span class="material-symbols-rounded" style="font-size:18px;">block</span>
          <span>${i.field?r`<strong>${i.field}</strong> — `:n}${i.text}</span>
        </div>`)}

      <div>
        <h4>What it found on that page</h4>
        ${e.previewError?r`<div class="banner error" style="margin-top:8px;">
              <span class="material-symbols-rounded" style="font-size:18px;">visibility_off</span>
              <span>${e.previewError}</span>
            </div>`:r`
              <p class="hint" style="margin:4px 0 8px;">
                These are real items the proposed adapter pulled out. If they look right,
                the site will work.
              </p>
              <div class="tiles">
                ${e.preview.map(i=>r`
                  <div class="tile">
                    <img
                      src=${h.sourceStreamURL(i.thumbUrl)}
                      alt=""
                      loading="lazy"
                      @error=${a=>a.target.style.visibility="hidden"}
                    />
                    <div class="cap" title=${i.title||i.id}>${i.title||i.id}</div>
                  </div>
                `)}
              </div>
            `}
      </div>

      ${s.length?r`<div>
            <h4>Worth knowing</h4>
            ${s.map(i=>r`<div class="banner info" style="margin-top:6px;">
                <span class="material-symbols-rounded" style="font-size:18px;">info</span>
                <span>${i.field?r`<strong>${i.field}</strong> — `:n}${i.text}</span>
              </div>`)}
          </div>`:n}

      <div>
        <button @click=${()=>this.showYaml=!this.showYaml}>
          <span class="material-symbols-rounded" style="font-size:20px;">
            ${this.showYaml?"expand_less":"code"}
          </span>
          ${this.showYaml?"Hide the definition":"Show and edit the definition"}
        </button>
        ${this.showYaml?r`
              <p class="hint" style="margin:10px 0 6px;">
                Selectors and a URL template — nothing here is executed as code. Edit it if
                the tiles above are wrong, then add the site.
              </p>
              <textarea
                spellcheck="false"
                .value=${this.yaml}
                @input=${i=>this.yaml=i.target.value}
              ></textarea>
            `:n}
      </div>
    `}backdropClick(e){e.target===e.currentTarget&&this.close()}};m.styles=[I,T`
    :host {
      display: block;
    }
    .backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.55);
      display: grid;
      place-items: center;
      z-index: 60;
      padding: 16px;
      /* Notches and the home indicator: the sheet must not run under either. */
      padding: max(16px, env(safe-area-inset-top)) max(16px, env(safe-area-inset-right))
        max(16px, env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left));
    }
    .sheet {
      background: var(--oppai-surface);
      color: var(--oppai-text);
      border-radius: 20px;
      width: min(720px, 100%);
      max-height: 100%;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.45);
    }
    header {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 16px 18px;
      border-bottom: 1px solid var(--oppai-border);
    }
    header h3 {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      flex: 1;
    }
    .body {
      padding: 16px 18px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    footer {
      display: flex;
      gap: 10px;
      justify-content: flex-end;
      padding: 14px 18px;
      border-top: 1px solid var(--oppai-border);
    }
    .hint {
      font-size: 13px;
      color: var(--oppai-text-muted);
      margin: 0;
    }
    label.row {
      display: flex;
      align-items: center;
      gap: 8px;
      background: var(--oppai-surface-2);
      border-radius: 12px;
      padding: 8px 12px;
    }
    label.row input {
      flex: 1;
      background: none;
      border: 0;
      color: inherit;
      font: inherit;
      outline: none;
      min-width: 0;
    }
    button {
      font: inherit;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      border: 1px solid var(--oppai-border);
      background: var(--oppai-surface-2);
      color: inherit;
      border-radius: 999px;
      padding: 8px 14px;
      cursor: pointer;
    }
    button:disabled {
      opacity: 0.5;
      cursor: default;
    }
    button.primary {
      background: var(--md-sys-color-primary, #7c5cff);
      color: var(--md-sys-color-on-primary, #fff);
      border-color: transparent;
    }
    .banner {
      display: flex;
      gap: 8px;
      align-items: flex-start;
      border-radius: 12px;
      padding: 10px 12px;
      font-size: 13px;
      line-height: 1.45;
    }
    .banner.error {
      background: color-mix(in srgb, var(--md-sys-color-error) 16%, transparent);
    }
    .banner.warn {
      background: color-mix(in srgb, #e0a030 18%, transparent);
    }
    .banner.info {
      background: var(--oppai-surface-2);
    }
    .tiles {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
      gap: 8px;
    }
    .tile {
      background: var(--oppai-surface-2);
      border-radius: 10px;
      overflow: hidden;
    }
    .tile img {
      display: block;
      width: 100%;
      aspect-ratio: 3 / 4;
      object-fit: cover;
      background: var(--oppai-surface-3, #222);
    }
    .tile .cap {
      font-size: 11px;
      padding: 5px 6px;
      color: var(--oppai-text-muted);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    textarea {
      width: 100%;
      box-sizing: border-box;
      min-height: 260px;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 12px;
      line-height: 1.5;
      background: var(--oppai-surface-2);
      color: inherit;
      border: 1px solid var(--oppai-border);
      border-radius: 12px;
      padding: 10px 12px;
      resize: vertical;
    }
    h4 {
      margin: 0;
      font-size: 13px;
      font-weight: 600;
    }
    @media (prefers-reduced-motion: no-preference) {
      .sheet {
        animation: pop 160ms ease-out;
      }
      @keyframes pop {
        from {
          opacity: 0;
          transform: translateY(8px) scale(0.99);
        }
      }
    }
  `];x([S({attribute:!1})],m.prototype,"existingNames",2);x([p()],m.prototype,"url",2);x([p()],m.prototype,"busy",2);x([p()],m.prototype,"error",2);x([p()],m.prototype,"proposal",2);x([p()],m.prototype,"yaml",2);x([p()],m.prototype,"showYaml",2);x([p()],m.prototype,"saving",2);x([Q(".sheet")],m.prototype,"sheet",2);m=x([q("oppai-add-source")],m);const G=new Set("3 a aco adv an b bant biz c cgl ck cm co d diy e f fa fit g gd gif h hc his hm hr i ic int j jp k lgbt lit m mlp mu n news o out p po pol pw qa qst r r9k s s4s sci soc sp t tg toy trash trv tv u v vg vip vm vmg vp vr vrpg vst vt w wg wsg wsr x xs y".split(" "));function L(e,t=[]){const s=e.trim(),i=s.match(/^(?:https?:\/\/)?boards\.4chan(?:nel)?\.org\/([a-z0-9]+)\/(?:thread\/)?(\d+)/i)??s.match(/^\/?([a-z0-9]{1,5})\/(?:thread\/)?(\d+)\/?$/i)??s.match(/^([a-z0-9]{1,5}):t?(\d+)$/i);if(i)return{board:i[1].toLowerCase(),thread:Number(i[2])};const a=s.match(/^(?:https?:\/\/)?boards\.4chan(?:nel)?\.org\/([a-z0-9]+)\/?(?:catalog)?$/i)??s.match(/^\/([a-z0-9]{1,5})\/?$/i);if(a)return{board:a[1].toLowerCase()};const d=s.toLowerCase();return t.includes(d)||G.has(d)?{board:d}:null}const X=[{id:"active",label:"Active",title:"Last posted in first"},{id:"replies",label:"Most replies",title:"Most posts first"},{id:"files",label:"Most files",title:"Most pictures and videos first"},{id:"new",label:"Newest",title:"Started most recently first"}];function J(e,t){if(t==="active")return[...e];const s={replies:i=>i.replies??0,files:i=>i.count??0,new:i=>i.posted??i.postNo??0};return[...e].sort((i,a)=>s[t](a)-s[t](i))}function z(e,...t){const s=t.filter(i=>i!==void 0).join(" ").toLowerCase();return e.toLowerCase().split(/\s+/).every(i=>s.includes(i))}function N(e){const t=new Map;for(const s of e)for(const i of s.quotes??[]){const a=t.get(i);a?a.push(s.no):t.set(i,[s.no])}return t}function C(e,t=Date.now()){if(!e)return"";const s=Math.floor((t/1e3-e)/60);return s<1?"just now":s<60?`${s}m`:s<1440?`${Math.floor(s/60)}h`:`${Math.floor(s/60/24)}d`}function E(e){const t=(e.text??"").trim(),s=t.replace(/\s+/g," "),i=e.title.replace(/…$/,"").trim();return s&&s.startsWith(i)?{title:"",text:t}:{title:e.title,text:t}}function Z(e,t){const s=Array.from({length:Math.max(1,t)},()=>[]),i=s.map(()=>0);return e.forEach((a,d)=>{let l=0;for(let o=1;o<i.length;o++)i[o]<i[l]-.5&&(l=o);s[l].push(d),i[l]+=a}),s}var ee=Object.defineProperty,te=Object.getOwnPropertyDescriptor,g=(e,t,s,i)=>{for(var a=i>1?void 0:i?te(t,s):t,d=e.length-1,l;d>=0;d--)(l=e[d])&&(a=(i?l(t,s,a):l(a))||a);return i&&a&&ee(t,s,a),a};const k="4chan",y={board:"",sort:"active",read:new Map};let b=class extends U{constructor(){super(...arguments),this.boards=[],this.board="",this.sort=y.sort,this.threads=[],this.loading=!1,this.error="",this.thread=null,this.files=[],this.posts=[],this.threadLoading=!1,this.threadError="",this.filter="all",this.half="files",this.lit=0,this.open=null,this.words="",this.saving=!1,this.wide=0,this.request=0,this.boardScroll=0,this.litTimer=0,this.observer=new ResizeObserver(([e])=>{const t=Math.floor(e.contentRect.width);t>0&&(this.wide=t)}),this.leaveThread=()=>{this.thread=null,this.open=null,this.words="";const e=this.boardScroll;this.threads.length||this.loadBoard(),this.updateComplete.then(()=>{var t;return(t=this.scroller)==null?void 0:t.scrollTo({top:e})})},this.submit=e=>{e.preventDefault();const t=L(this.words,this.boards.map(i=>i.id));if(!t)return;if(!t.thread)return this.pickBoard(t.board);const s=`${t.board}:t${t.thread}`;t.board!==this.board&&(this.board=t.board,this.threads=[]),this.openThread({id:s,feedId:s,threadId:s,kind:"thread",thumbUrl:"",postNo:t.thread,title:`/${t.board}/ ${t.thread}`,pageUrl:`https://boards.4chan.org/${t.board}/thread/${t.thread}`})},this.onKey=e=>{if(j(e)||e.ctrlKey||e.metaKey||e.altKey)return;const t=()=>{e.preventDefault(),e.stopPropagation()};this.open?e.key==="Escape"?(t(),this.open=null):e.key==="ArrowRight"?(t(),this.step(1)):e.key==="ArrowLeft"?(t(),this.step(-1)):e.key==="s"&&(t(),this.save(this.open)):this.thread&&e.key==="Escape"&&(t(),this.leaveThread())},this.icon=e=>r`<span aria-hidden="true" class="material-symbols-rounded">${e}</span>`,this.cardRatio=e=>Math.max(.5,$({kind:"image",width:e.width,height:e.height}))}connectedCallback(){var e;super.connectedCallback(),this.observer.observe(this),window.addEventListener("keydown",this.onKey,!0),this.board=y.board||((e=this.boards[0])==null?void 0:e.id)||"gif",this.loadBoard()}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect(),window.removeEventListener("keydown",this.onKey,!0),window.clearTimeout(this.litTimer)}updated(e){var t,s;if(e.has("open")&&this.open){const i=this.renderRoot.querySelector(".film"),a=i==null?void 0:i.querySelector("button.on");i&&a&&(i.scrollLeft=a.offsetLeft-(i.clientWidth-a.offsetWidth)/2),e.get("open")||(t=this.renderRoot.querySelector(".viewer"))==null||t.focus({preventScroll:!0})}e.has("board")&&((s=this.renderRoot.querySelector(".board.on"))==null||s.scrollIntoView({inline:"center",block:"nearest"})),["open","files","threads","thread","board"].some(i=>e.has(i))&&this.announce()}announce(){this.dispatchEvent(new CustomEvent("browse-frame-changed",{detail:{items:(this.thread?this.files:this.threads).slice(0,16),focused:this.open,where:this.thread?`4chan · ${this.thread.title}`:`4chan · /${this.board}/`},bubbles:!0,composed:!0}))}get scroller(){const e=this.getRootNode().host;return(e==null?void 0:e.closest("main"))??null}async loadBoard(){const e=++this.request;this.loading=!0,this.error="",y.board=this.board;try{const{items:t}=await h.browseSource(k,{feed:this.board});e===this.request&&(this.threads=t??[])}catch(t){e===this.request&&(this.error=t instanceof Error?t.message:`Couldn’t load /${this.board}/`)}finally{e===this.request&&(this.loading=!1)}}pickBoard(e){var t;this.words="",this.thread=null,this.open=null,!(e===this.board&&this.threads.length)&&(this.board=e,this.threads=[],(t=this.scroller)==null||t.scrollTo({top:0}),this.loadBoard())}openThread(e){var t,s;this.thread||(this.boardScroll=((t=this.scroller)==null?void 0:t.scrollTop)??0),this.thread=e,this.files=[],this.posts=[],this.words="",this.filter="all",this.half="files",(s=this.scroller)==null||s.scrollTo({top:0}),this.loadThread()}async loadThread(){var i,a,d;const e=(i=this.thread)==null?void 0:i.feedId;if(!e)return;this.threadLoading=!0,this.threadError="";const[t,s]=await Promise.allSettled([h.browseSource(k,{feed:e}),h.sourceComments(k,e)]);if(((a=this.thread)==null?void 0:a.feedId)===e){if(this.threadLoading=!1,t.status==="fulfilled"&&(this.files=t.value.items??[]),s.status==="fulfilled"){this.posts=s.value.comments??[],y.read.set(e,this.posts.length-1);const l=this.posts[0];l&&!this.thread.posted&&(this.thread={...this.thread,title:l.subject||l.text.split(`
`)[0].slice(0,120)||this.thread.title,posted:l.time})}t.status==="rejected"&&s.status==="rejected"&&(this.threadError=/404/.test(String(t.reason))?"This thread is gone. Threads are deleted when they fall off the board.":String(((d=t.reason)==null?void 0:d.message)??t.reason))}}get shown(){const e=this.words.trim(),t=new Map(e?this.posts.map(s=>[s.no,s.text]):[]);return this.files.filter(s=>(this.filter==="all"||this.filter==="video"==(s.kind==="video"))&&(!e||z(e,s.title,s.postNo,t.get(s.postNo??0))))}get run(){const e=this.shown;return!this.open||e.some(t=>t.id===this.open.id)?e:this.files}step(e){const t=this.run,s=t[t.findIndex(a=>{var d;return a.id===((d=this.open)==null?void 0:d.id)})+e];if(!s)return;this.open=s;const i=t[t.indexOf(s)+e];i&&i.kind!=="video"&&i.mediaUrl&&(new Image().src=h.sourceStreamURL(i.mediaUrl))}openPostFile(e){var t;this.open=this.files.find(s=>s.id===e.itemId)??{id:e.itemId??`post-${e.no}`,title:e.subject||`No. ${e.no}`,kind:e.kind??"image",thumbUrl:e.thumbUrl??"",mediaUrl:e.mediaUrl,postNo:e.no,threadId:(t=this.thread)==null?void 0:t.threadId}}goToPost(e){this.words="",this.half="posts",this.open=null,this.lit=e,window.clearTimeout(this.litTimer),this.litTimer=window.setTimeout(()=>this.lit=0,2200),this.updateComplete.then(()=>{var s;const t=window.matchMedia("(prefers-reduced-motion: reduce)").matches;(s=this.renderRoot.querySelector(`#p${e}`))==null||s.scrollIntoView({block:"center",behavior:t?"auto":"smooth"})})}save(e){if(this.saving)return;const t=e.kind==="thread";this.saving=!0,R(e.title||"4chan",async s=>{try{s(.08),await h.saveFromSource(k,{itemId:t?e.id:void 0,mediaUrl:t?void 0:e.mediaUrl,pageUrl:e.pageUrl,title:e.title,kind:t?"comic":e.kind,tags:e.tags}),s(1),this.dispatchEvent(new CustomEvent("imported",{bubbles:!0,composed:!0}))}finally{this.saving=!1}}),M(t?"Saving the thread’s pictures as a comic.":"Saving it to your library.")}renderWords(e,t=!0){return e.split(`
`).map(s=>{const i=s.startsWith(">")&&!/^>>\d/.test(s),a=t?s.split(/(>>\d+)/g):[s];return r`<div class=${i?"green":""}>${a.map(d=>/^>>\d+$/.test(d)&&t?r`<button class="link" @click=${()=>this.goToPost(Number(d.slice(2)))}>${d}</button>`:d)}</div>`})}renderBoards(){const e=this.boards.some(t=>t.id===this.board);return r`<nav class="boards" aria-label="Boards">
      ${this.boards.map(t=>r`<button class="board ${t.id===this.board?"on":""}" title=${t.label}
        aria-current=${t.id===this.board?"page":n} @click=${()=>this.pickBoard(t.id)}>/${t.id}/</button>`)}
      ${e||!this.board?n:r`<button class="board on" aria-current="page">/${this.board}/</button>`}
    </nav>`}renderBoard(){var i;const e=((i=this.boards.find(a=>a.id===this.board))==null?void 0:i.label.replace(/^\/\w+\/\s*[—-]\s*/,""))??`/${this.board}/`,t=this.words.trim(),s=J(this.threads,this.sort).filter(a=>!t||z(t,a.title,a.text,a.postNo));return r`
      ${this.renderBoards()}
      <div class="about">
        <h1>${e}</h1>
        <span class="n" role="status">${this.loading&&!this.threads.length?"Loading…":`${s.length} ${s.length===1?"thread":"threads"}${t?` with “${t}”`:""}`}</span>
        <div class="sorts" role="group" aria-label="Order">
          ${X.map(a=>r`<button class="text-btn" title=${a.title} aria-pressed=${a.id===this.sort?"true":"false"}
            @click=${()=>{this.sort=a.id,y.sort=a.id}}>${a.label}</button>`)}
          <button class="text-btn" title="Load the board again" aria-label="Refresh" ?disabled=${this.loading} @click=${()=>void this.loadBoard()}>${this.icon("refresh")}</button>
        </div>
      </div>
      ${this.error?this.renderEmpty(this.error,()=>void this.loadBoard()):s.length?this.renderCards(s):this.loading?n:this.renderEmpty(t?`No thread on /${this.board}/ mentions “${t}”.`:"Nothing on this board.")}`}renderEmpty(e,t){return r`<div class="empty">${e}${t?r`<div><button class="btn" @click=${t}>Try again</button></div>`:n}</div>`}renderCards(e){if(!this.wide)return n;const t=this.wide<600,s=t?8:14,i=Math.max(2,Math.floor((this.wide+s)/(t?190:250))),a=(this.wide-s*(i-1))/i,d=e.map(l=>{const{title:o,text:c}=E(l),v=(w,B)=>Math.ceil(w.length*B*.52/(a-26));return(l.thumbUrl?a/this.cardRatio(l):0)+(o?v(o,16)*20:0)+Math.min(5,v(c,14))*20+60});return r`<div class="columns">${Z(d,i).map(l=>r`<div class="column">${l.map(o=>this.renderCard(e[o]))}</div>`)}</div>`}renderCard(e){const{title:t,text:s}=E(e),i=y.read.get(e.feedId??e.id),a=i===void 0?0:Math.max(0,(e.replies??0)-i),d=C(e.active||e.posted);return r`<button class="card ${i!==void 0&&!a?"read":""}" @click=${()=>this.openThread(e)}>
      ${e.thumbUrl?r`<img loading="lazy" style=${`--r:${this.cardRatio(e).toFixed(3)}`} src=${h.sourceStreamURL(e.thumbUrl)} alt="" />`:n}
      <span class="card-body">
        ${t?r`<span class="card-title">${t}</span>`:n}
        ${s?r`<span class="card-text ${t?"":"lead"}">${this.renderWords(s,!1)}</span>`:n}
        <span class="card-foot">
          ${a?r`<span class="fresh">${a} new</span>`:n}
          <span>${e.replies??0} ${e.replies===1?"reply":"replies"}</span>
          <span>${e.count??0} ${e.count===1?"file":"files"}</span>
          ${d?r`<span title="Last post">${d}</span>`:n}
        </span>
      </span>
    </button>`}renderThread(e){const t=this.wide>=900,s=(e.feedId??"").split(":")[0],i=C(e.posted),a=[`/${s}/`,this.files.length?`${this.files.length} ${this.files.length===1?"file":"files"}`:"",this.posts.length?`${this.posts.length} ${this.posts.length===1?"post":"posts"}`:"",i?`started ${i==="just now"?i:`${i} ago`}`:""].filter(Boolean).join(" · "),d=(l,o,c)=>r`<button class="word ${this.half===l?"on":""}"
      aria-pressed=${this.half===l?"true":"false"} @click=${()=>this.half=l}>${o}<sup>${c}</sup></button>`;return r`
      <div class="head">
        <button class="back" title="Back to the board (Esc)" aria-label=${`Back to /${s}/`} @click=${this.leaveThread}>${this.icon("arrow_back")}</button>
        <div class="head-words"><h1>${e.title}</h1><span class="n">${a}</span></div>
        <div class="acts">
          <button class="btn go" ?disabled=${this.saving||!this.files.some(l=>l.kind!=="video")} title="Keep its pictures in your library as one comic" @click=${()=>this.save(e)}>${this.icon("download")}Save thread</button>
          <button class="btn square" title="Load it again" aria-label="Refresh" ?disabled=${this.threadLoading} @click=${()=>void this.loadThread()}>${this.icon("refresh")}</button>
          ${e.pageUrl?r`<a class="btn square" title="Open on 4chan" aria-label="Open on 4chan" target="_blank" rel="noopener noreferrer" href=${e.pageUrl}>${this.icon("open_in_new")}</a>`:n}
        </div>
      </div>
      ${this.threadError?this.renderEmpty(this.threadError,()=>void this.loadThread()):this.threadLoading&&!this.files.length&&!this.posts.length?this.renderEmpty("Opening the thread…"):r`
          ${t?n:r`<div class="halves words">${d("files","Files",this.files.length)}${d("posts","Posts",this.posts.length)}</div>`}
          <div class="split ${t?"two":""}">
            ${t||this.half==="files"?this.renderFiles(t):n}
            ${t||this.half==="posts"?this.renderPosts():n}
          </div>`}`}renderFiles(e){const t=this.shown,s=this.files.filter(o=>o.kind==="video").length,i=s>0&&s<this.files.length,a=e?this.wide-24-Math.min(480,Math.max(340,this.wide*.34)):this.wide,d=D(t.map(o=>$(o)),Math.floor(a),a<600?150:210),l=(o,c,v=!0)=>{const w=$(o);return r`<button class="file" title=${o.title} aria-label=${`${o.kind==="video"?"Video":"Picture"}: ${o.title}`}
        style=${v?`flex:${(w*10).toFixed(2)} 1 0;height:${c.toFixed(1)}px`:`width:${(w*c).toFixed(1)}px;height:${c.toFixed(1)}px`}
        @click=${()=>this.open=o}>
        <img loading="lazy" src=${h.sourceStreamURL(o.thumbUrl)} alt="" />
        ${o.kind==="video"?r`<span class="badge">Video</span>`:o.kind==="gif"?r`<span class="badge">GIF</span>`:n}
      </button>`};return r`<section aria-label="Files">
      ${i?r`<div class="filters" role="group" aria-label="Which files">
        ${[["all","All"],["image","Pictures"],["video","Videos"]].map(([o,c])=>r`<button class="text-btn" aria-pressed=${this.filter===o?"true":"false"} @click=${()=>this.filter=o}>${c}</button>`)}
      </div>`:n}
      ${t.length?r`<div class="wall">${d.map(o=>o.block?r`<div class="row" style=${o.block.side==="right"?"flex-direction:row-reverse":""}>
            <div class="row" style=${`width:${o.block.heroWidth.toFixed(1)}px;flex-shrink:0`}>${l(t[o.start],o.height)}</div>
            <div class="wall" style="flex:1;min-width:0">
              <div class="row">${t.slice(o.start+1,o.block.split).map(c=>l(c,o.block.topHeight))}</div>
              <div class="row">${t.slice(o.block.split,o.end).map(c=>l(c,o.block.bottomHeight))}</div>
            </div>
          </div>`:r`<div class="row">${t.slice(o.start,o.end).map(c=>l(c,o.height,o.full))}</div>`)}</div>`:this.renderEmpty(this.words.trim()?`No file here matches “${this.words.trim()}”.`:"No files in this thread.")}
    </section>`}renderPosts(){const e=this.words.trim(),t=e?this.posts.filter(i=>z(e,i.no,i.name,i.subject,i.text)):this.posts,s=N(this.posts);return r`<section class="posts" aria-label="Posts">
      ${t.length?t.map(i=>this.renderPost(i,s.get(i.no))):this.renderEmpty(e?`No post mentions “${e}”.`:"No posts.")}
    </section>`}renderPost(e,t=[],s=!0){return r`<article class="post ${this.lit===e.no?"lit":""}" id=${`p${e.no}`}>
      <div class="post-head">
        ${e.name&&e.name!=="Anonymous"?r`<b>${e.name}</b>`:n}
        ${e.op?r`<b>Started it</b>`:n}
        <span>${e.no}</span><span title=${new Date(e.time*1e3).toLocaleString()}>${C(e.time)}</span>
      </div>
      ${e.subject?r`<div class="post-sub">${e.subject}</div>`:n}
      ${e.text||s&&e.thumbUrl?r`<div class="post-body">
        ${s&&e.thumbUrl?r`<button class="shot" aria-label=${e.kind==="video"?"Play its video":"Open its picture"} @click=${()=>this.openPostFile(e)}>
          <img loading="lazy" src=${h.sourceStreamURL(e.thumbUrl)} alt="" />${e.kind==="video"?r`<span class="badge">Video</span>`:n}</button>`:n}
        ${this.renderWords(e.text)}</div>`:n}
      ${t.length?r`<div class="answers">Answered by ${t.map(i=>r`<button class="link" @click=${()=>this.goToPost(i)}>${i}</button>`)}</div>`:n}
    </article>`}renderViewer(e){const t=this.run,s=t.findIndex(o=>o.id===e.id),i=this.posts.find(o=>o.no===e.postNo),a=N(this.posts),d=(a.get(e.postNo??0)??[]).flatMap(o=>this.posts.filter(c=>c.no===o)),l=h.sourceStreamURL(e.mediaUrl??e.thumbUrl);return r`<div class="viewer" role="dialog" aria-modal="true" aria-label=${e.title} tabindex="-1">
      <div class="v-bar">
        <button class="v-btn" title="Close (Esc)" aria-label="Close" @click=${()=>this.open=null}>${this.icon("close")}</button>
        <span class="name">${e.title}</span>
        ${s>=0?r`<span class="n">${s+1} of ${t.length}</span>`:n}
        <button class="v-btn" title="Previous (←)" aria-label="Previous" ?disabled=${s<=0} @click=${()=>this.step(-1)}>${this.icon("chevron_left")}</button>
        <button class="v-btn" title="Next (→)" aria-label="Next" ?disabled=${s<0||s>=t.length-1} @click=${()=>this.step(1)}>${this.icon("chevron_right")}</button>
        ${i?r`<button class="v-btn" title="Go to its post" aria-label="Go to its post" @click=${()=>this.goToPost(i.no)}>${this.icon("forum")}</button>`:n}
        <button class="v-btn" title="Save to your library (s)" aria-label="Save to your library" ?disabled=${this.saving} @click=${()=>this.save(e)}>${this.icon("download")}<span class="long">Save</span></button>
      </div>
      <div class="v-stage">
        ${e.kind==="video"?r`<video src=${l} poster=${h.sourceStreamURL(e.thumbUrl)} controls autoplay loop playsinline></video>`:r`<img src=${l} alt=${e.title} />`}
      </div>
      ${i&&(i.text||d.length)?r`<aside class="v-side" aria-label="Its post">
        ${this.renderPost(i,[],!1)}
        ${d.length?r`<h2>${d.length===1?"An answer":`${d.length} answers`}</h2>${d.map(o=>this.renderPost(o,a.get(o.no)))}`:n}
      </aside>`:n}
      ${t.length>1?r`<div class="film">${t.map(o=>r`<button class=${o.id===e.id?"on":""} title=${o.title} aria-label=${o.title}
        aria-current=${o.id===e.id?"true":n} style=${`width:${Math.round(52*Math.min(1.8,Math.max(.6,$(o))))}px`} @click=${()=>this.open=o}>
        <img loading="lazy" src=${h.sourceStreamURL(o.thumbUrl)} alt="" />${o.kind==="video"?r`<span class="material-symbols-rounded fill-icon">play_arrow</span>`:n}</button>`)}</div>`:n}
    </div>`}render(){const e=this.thread?null:L(this.words,this.boards.map(s=>s.id)),t=this.thread?"Search this thread":`Search /${this.board}/, or paste a thread’s link`;return r`
      ${this.thread?this.renderThread(this.thread):this.renderBoard()}
      <form class="dock" @submit=${this.submit}>
        <oppai-dock-nav active="browse"></oppai-dock-nav>
        <div class="dock-field">
          ${this.icon("search")}
          <input type="search" enterkeyhint=${e?"go":"search"} autocapitalize="off" autocomplete="off" spellcheck="false"
            aria-label=${t} placeholder=${t} .value=${this.words}
            @input=${s=>this.words=s.target.value} />
        </div>
        ${e?r`<button class="dock-go" type="submit">Open ${e.thread?"thread":`/${e.board}/`}</button>`:n}
      </form>
      ${this.open?this.renderViewer(this.open):n}`}};b.styles=[O,_,I,T`
      :host { display: block; color: var(--oppai-text); }
      button { font: inherit; }
      :is(button, a):focus-visible { outline: 3px solid var(--oppai-primary); outline-offset: 2px; }

      /* The boards, in one line that scrolls. */
      .boards { display: flex; gap: 4px; overflow-x: auto; scrollbar-width: none; margin: 0 -28px; padding: 2px 28px 4px; }
      .boards::-webkit-scrollbar { display: none; }
      .board {
        flex-shrink: 0;
        height: 40px;
        padding: 0 13px;
        border: 0;
        border-radius: 10px;
        background: none;
        color: var(--oppai-text-dim);
        font-size: 16px;
        font-weight: 600;
        cursor: pointer;
      }
      .board:hover { background: var(--oppai-nav-hover); color: var(--oppai-text); }
      .board.on { background: var(--oppai-primary); color: var(--oppai-on-primary); }
      .about { display: flex; align-items: baseline; flex-wrap: wrap; gap: 6px 18px; margin: 14px 0 16px; }
      h1 { margin: 0; font-size: clamp(22px, 2vw, 28px); font-weight: 700; letter-spacing: -0.02em; line-height: 1.2; }
      .n { font-size: 15px; color: var(--oppai-text-muted); font-variant-numeric: tabular-nums; }
      .sorts { margin-left: auto; display: flex; gap: 2px; flex-wrap: wrap; }
      .text-btn {
        height: 36px;
        padding: 0 10px;
        border: 0;
        border-radius: 9px;
        background: none;
        color: var(--oppai-text-dim);
        font-size: 15px;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        cursor: pointer;
        white-space: nowrap;
        text-decoration: none;
      }
      .text-btn .material-symbols-rounded { font-size: 20px; }
      .text-btn:hover { background: var(--oppai-nav-hover); color: var(--oppai-text); }
      .text-btn[aria-pressed="true"] { color: var(--oppai-text); text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 7px; }
      .text-btn:disabled { opacity: 0.5; cursor: default; }

      /* The catalogue. Columns dealt by script (see dealColumns), because CSS columns fill
         one to the bottom before starting the next, which puts the busiest thread's
         neighbours at the foot of the page. */
      .columns { display: flex; gap: 14px; align-items: flex-start; }
      .column { flex: 1 1 0; min-width: 0; display: grid; gap: 14px; }
      .card {
        display: block;
        width: 100%;
        padding: 0;
        border: 0;
        border-radius: 12px;
        overflow: hidden;
        background: var(--oppai-surface);
        color: inherit;
        text-align: left;
        cursor: pointer;
        transition: background 0.15s ease;
      }
      .card:hover { background: var(--oppai-surface-2); }
      .card img { display: block; width: 100%; aspect-ratio: var(--r); object-fit: contain; background: var(--oppai-surface-2); }
      .card-body { display: grid; gap: 5px; padding: 11px 13px 12px; }
      .card-title { font-size: 16px; font-weight: 700; line-height: 1.25; letter-spacing: -0.01em; overflow-wrap: anywhere; }
      .card-text {
        font-size: 14px;
        line-height: 1.42;
        color: var(--oppai-text-dim);
        overflow-wrap: anywhere;
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: 5;
        -webkit-box-orient: vertical;
      }
      .card-text.lead { color: var(--oppai-text); font-size: 15px; }
      .card-foot { display: flex; flex-wrap: wrap; gap: 2px 12px; font-size: 13px; font-weight: 600; color: var(--oppai-text-muted); font-variant-numeric: tabular-nums; }
      .card-foot .fresh { color: var(--oppai-primary-bright); }
      .card.read .card-title, .card.read .card-text { color: var(--oppai-text-muted); }
      .green { color: var(--fc-green); }
      :host { --fc-green: light-dark(#4C6B16, #A9C46C); }

      /* A thread. */
      .head { display: flex; align-items: flex-start; gap: 6px 14px; flex-wrap: wrap; margin: 4px 0 14px; }
      .back { width: 44px; height: 44px; flex-shrink: 0; margin-left: -8px; border: 0; border-radius: 12px; background: none; color: inherit; display: grid; place-items: center; cursor: pointer; }
      .back .material-symbols-rounded, .v-btn .material-symbols-rounded { font-size: 24px; }
      .back:hover { background: var(--oppai-nav-hover); }
      .head-words { flex: 1 1 260px; min-width: 0; display: grid; gap: 3px; padding-top: 5px; }
      .head h1 { overflow-wrap: anywhere; }
      .acts { display: flex; gap: 6px; flex-wrap: wrap; }
      .btn {
        height: 42px;
        padding: 0 15px;
        border: 0;
        border-radius: 11px;
        background: var(--oppai-surface-2);
        color: var(--oppai-text);
        font-size: 15px;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        text-decoration: none;
        white-space: nowrap;
      }
      .btn .material-symbols-rounded { font-size: 20px; }
      .btn:hover { filter: brightness(1.08); }
      .btn:disabled { opacity: 0.55; cursor: default; }
      .btn.go { background: var(--oppai-primary); color: var(--oppai-on-primary); }
      .btn.square { width: 42px; padding: 0; justify-content: center; }
      .halves { display: flex; gap: 18px; margin: 0 0 10px; }
      .halves .word { font-size: 21px; }
      .split { display: grid; gap: 24px; align-items: start; }
      .split.two { grid-template-columns: minmax(0, 1fr) clamp(340px, 34%, 480px); }
      .filters { display: flex; gap: 2px; margin: 0 0 8px -10px; }
      .wall { display: grid; gap: 4px; }
      .row { display: flex; gap: 4px; }
      .file { position: relative; min-width: 0; padding: 0; border: 0; background: var(--oppai-surface-2); overflow: hidden; cursor: pointer; }
      .file img { display: block; width: 100%; height: 100%; object-fit: contain; }
      .file:focus-visible { outline-offset: -4px; }
      .badge { position: absolute; right: 6px; bottom: 6px; padding: 2px 7px; border-radius: 6px; background: var(--oppai-pic-veil); color: var(--oppai-on-pic); font-size: 12px; font-weight: 700; }
      /* Its own scroll, beside a wall that is usually far longer than it or far shorter. */
      .two .posts { position: sticky; top: 76px; max-height: calc(100dvh - 76px - var(--oppai-dock-clear)); overflow-y: auto; scrollbar-width: thin; padding-right: 6px; }
      .post { padding: 12px 14px; border-radius: 12px; background: var(--oppai-surface); scroll-margin: 90px; transition: box-shadow 0.3s ease; }
      .post + .post { margin-top: 6px; }
      .post.lit { box-shadow: inset 0 0 0 3px var(--oppai-primary); }
      .post-head { display: flex; flex-wrap: wrap; gap: 1px 10px; font-size: 13px; color: var(--oppai-text-muted); font-variant-numeric: tabular-nums; }
      .post-head b { color: var(--oppai-text); font-weight: 600; }
      .post-sub { margin-top: 4px; font-size: 16px; font-weight: 700; }
      .post-body { display: flow-root; margin-top: 7px; font-size: 15px; line-height: 1.45; overflow-wrap: anywhere; }
      .post-body > div { min-height: 1.45em; }
      .shot { position: relative; float: left; margin: 2px 14px 6px 0; padding: 0; border: 0; border-radius: 8px; overflow: hidden; background: var(--oppai-surface-2); cursor: pointer; line-height: 0; }
      .shot img { display: block; max-width: 132px; max-height: 176px; }
      .link { padding: 0; border: 0; background: none; color: var(--oppai-primary-bright); font-weight: 600; cursor: pointer; text-decoration: underline; text-underline-offset: 3px; }
      .answers { margin-top: 7px; display: flex; flex-wrap: wrap; gap: 2px 10px; font-size: 13px; color: var(--oppai-text-muted); clear: both; }

      .empty { padding: 80px 20px; text-align: center; color: var(--oppai-text-muted); font-size: 16px; }
      .empty .btn { margin-top: 16px; }
      .dock {
        position: fixed;
        left: 50%;
        bottom: max(18px, calc(env(safe-area-inset-bottom) + 10px));
        transform: translateX(-50%);
        z-index: 25;
        width: min(1000px, calc(100% - 32px));
      }

      /* One file, on the whole screen. */
      .viewer {
        position: fixed;
        inset: 0;
        z-index: 50;
        display: grid;
        grid-template: auto minmax(0, 1fr) auto / minmax(0, 1fr) auto;
        background: #2C140E;
        color: var(--oppai-on-pic);
        --oppai-text: var(--oppai-on-pic);
      }
      .viewer:focus { outline: none; }
      .v-bar { grid-column: 1 / -1; display: flex; align-items: center; gap: 4px; padding: 8px 12px; }
      .v-bar .name { flex: 1; min-width: 0; padding: 0 8px; font-size: 16px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .v-bar .n { color: inherit; padding-right: 8px; white-space: nowrap; }
      .v-btn { height: 42px; min-width: 42px; padding: 0 12px; border: 0; border-radius: 11px; background: none; color: inherit; font-size: 15px; font-weight: 600; display: inline-flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer; text-decoration: none; }
      .v-btn:hover { background: rgba(248, 236, 222, 0.14); }
      .v-btn:disabled { opacity: 0.35; cursor: default; background: none; }
      .v-btn:focus-visible, .film button:focus-visible { outline-color: var(--oppai-on-pic); outline-offset: -3px; }
      .v-stage { position: relative; min-height: 0; display: grid; place-items: center; }
      .v-stage > :is(img, video) { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
      .v-side { width: clamp(300px, 26vw, 400px); overflow-y: auto; scrollbar-width: thin; padding: 4px 16px 16px; color: var(--oppai-on-pic); }
      .v-side .post { background: rgba(248, 236, 222, 0.09); }
      .v-side .post-head, .v-side .answers { color: rgba(248, 236, 222, 0.76); }
      .v-side .post-head b { color: inherit; }
      .v-side .link { color: #E7CEB4; }
      .v-side .green { color: #A9C46C; }
      .v-side h2 { margin: 18px 0 8px; font-size: 15px; font-weight: 600; }
      .film { grid-column: 1 / -1; display: flex; gap: 3px; overflow-x: auto; scrollbar-width: none; padding: 8px 12px max(8px, env(safe-area-inset-bottom)); }
      .film::-webkit-scrollbar { display: none; }
      .film button { position: relative; flex: 0 0 auto; height: 52px; padding: 0; border: 0; background: rgba(248, 236, 222, 0.1); opacity: 0.6; cursor: pointer; overflow: hidden; }
      .film button:hover { opacity: 1; }
      .film button.on { opacity: 1; box-shadow: 0 0 0 3px var(--oppai-on-pic); }
      .film img { display: block; height: 100%; width: 100%; object-fit: cover; }
      .film .material-symbols-rounded { position: absolute; inset: 0; display: grid; place-items: center; font-size: 22px; color: #fff; text-shadow: 0 0 8px rgba(0, 0, 0, 0.8); }

      @media (max-width: 1000px) { .v-side { display: none; } }
      @media (max-width: 700px) {
        .boards { margin: 0 -14px; padding-inline: 14px; }
        .board { height: 44px; }
        .about { margin: 10px 0 12px; }
        .sorts { margin-left: -10px; flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; max-width: calc(100vw - 18px); }
        .text-btn { height: 44px; }
        .columns, .column { gap: 8px; }
        .card-body { padding: 9px 10px 11px; }
        .card-title { font-size: 15px; }
        .dock { width: calc(100% - 20px); bottom: calc(env(safe-area-inset-bottom) + 10px); }
        .dock .dock-field { height: 48px; }
        .v-bar { padding: 6px; }
        .v-btn .long { display: none; }
      }
      @media (orientation: landscape) and (max-height: 500px) { .film { display: none; } }
      @media (prefers-reduced-motion: reduce) { .card, .post { transition: none; } }
    `];g([S({attribute:!1})],b.prototype,"boards",2);g([p()],b.prototype,"board",2);g([p()],b.prototype,"sort",2);g([p()],b.prototype,"threads",2);g([p()],b.prototype,"loading",2);g([p()],b.prototype,"error",2);g([p()],b.prototype,"thread",2);g([p()],b.prototype,"files",2);g([p()],b.prototype,"posts",2);g([p()],b.prototype,"threadLoading",2);g([p()],b.prototype,"threadError",2);g([p()],b.prototype,"filter",2);g([p()],b.prototype,"half",2);g([p()],b.prototype,"lit",2);g([p()],b.prototype,"open",2);g([p()],b.prototype,"words",2);g([p()],b.prototype,"saving",2);g([p()],b.prototype,"wide",2);b=g([q("oppai-fourchan")],b);var se=Object.defineProperty,ie=Object.getOwnPropertyDescriptor,f=(e,t,s,i)=>{for(var a=i>1?void 0:i?ie(t,s):t,d=e.length-1,l;d>=0;d--)(l=e[d])&&(a=(i?l(t,s,a):l(a))||a);return i&&a&&se(t,s,a),a};let P="",u=class extends U{constructor(){super(...arguments),this.canAddSites=!1,this.sources=[],this.sourceId="",this.iconFailed=new Set,this.addingSite=!1,this.feedId="",this.container=null,this.sort="",this.query="",this.draft="",this.items=[],this.cursor="",this.loading=!1,this.loadingSources=!0,this.error="",this.active=null,this.pages=[],this.saving=!1,this.toast="",this.threadQuery="",this.startAt="",this.feeds=[],this.feedNew=[],this.feedBusy=!1,this.feedsOpen=!1,this.reqId=0,this.onSiteAdded=async e=>{const t=e.detail;this.addingSite=!1,await this.loadSources(!0),t!=null&&t.id&&this.pickSource(t.id),this.toast=`${(t==null?void 0:t.name)??"Site"} added.`},this.removeCurrentSource=async()=>{const e=this.removableSource;if(e)try{await h.deleteSource(e.id),this.toast=`${e.name} removed.`,this.sourceId="",await this.loadSources(!0)}catch(t){this.error=t.message}},this.leaveContainer=()=>{this.container=null,this.reset()},this.close=()=>{this.active=null,this.pages=[]}}connectedCallback(){super.connectedCallback(),W(this,"browse"),typeof IntersectionObserver<"u"&&(this.pageObserver=new IntersectionObserver(e=>{e.some(t=>t.isIntersecting)&&this.load(!1)},{rootMargin:"500px 0px"})),this.loadSources(),this.loadFeeds()}async loadFeeds(){try{const[{feeds:e},{items:t}]=await Promise.all([h.savedFeeds(),h.newFromFeeds()]);this.feeds=e,this.feedNew=t}catch{}}get watchedHere(){if(!this.isSearch||!this.query)return;const e=this.sort||"";return this.feeds.find(t=>t.source===this.sourceId&&t.feed===this.feedId&&(t.query??"").toLowerCase()===this.query.toLowerCase()&&(t.sort??"")===e)}async watchThisSearch(){if(!(!this.isSearch||!this.query||this.feedBusy)){this.feedBusy=!0;try{const e=await h.saveFeed({source:this.sourceId,feed:this.feedId,query:this.query,sort:this.sort||void 0});this.feeds.some(t=>t.id===e.id)||(this.feeds=[...this.feeds,e]),this.showToast(`Watching “${e.name}” — new results land on the shelf above.`)}catch(e){this.showToast(e.message)}finally{this.feedBusy=!1}}}async unwatch(e){try{await h.deleteFeed(e.id),this.feeds=this.feeds.filter(t=>t.id!==e.id),this.feedNew=this.feedNew.filter(t=>t.feedId!==e.id)}catch(t){this.showToast(t.message)}}async checkFeedsNow(){if(!this.feedBusy){this.feedBusy=!0;try{const{feeds:e}=await h.checkFeeds();this.feeds=e,this.feedNew=(await h.newFromFeeds()).items;const t=this.feedNew.length;this.showToast(t?`${t} new since you last looked.`:"Nothing new yet.")}catch(e){this.showToast(e.message)}finally{this.feedBusy=!1}}}async markFeedsSeen(){try{await h.markFeedsSeen(),this.feedNew=[],this.feeds=this.feeds.map(e=>({...e,newCount:0}))}catch(e){this.showToast(e.message)}}openFeedItem(e){const t=this.feeds.find(s=>s.id===e.feedId);t&&(t.source!==this.sourceId||t.feed!==this.feedId||t.query!==this.query)&&(this.sourceId=t.source,this.feedId=t.feed,this.container=null,this.sort=t.sort??"",this.query=t.query??"",this.draft=this.query,this.reset()),this.open(e)}renderFeedShelf(){if(!this.feeds.length)return n;const e=this.feedNew;return r`
      <section class="feed-shelf">
        <div class="feed-head">
          <span class="material-symbols-rounded" style="font-size:22px; color:var(--oppai-primary-bright);">new_releases</span>
          <h3 class="feed-title">New from your feeds</h3>
          <span class="count">${e.length?`${e.length} new`:"nothing new"}</span>
          <button class="chip" ?disabled=${this.feedBusy} @click=${()=>void this.checkFeedsNow()}>
            <span class="material-symbols-rounded" style="font-size:16px;">refresh</span>${this.feedBusy?"Checking…":"Check now"}
          </button>
          ${e.length?r`<button class="chip" @click=${()=>void this.markFeedsSeen()}>
            <span class="material-symbols-rounded" style="font-size:16px;">check</span>Seen</button>`:n}
          <button class="chip" aria-pressed=${this.feedsOpen} @click=${()=>this.feedsOpen=!this.feedsOpen}>
            ${this.feeds.length} ${this.feeds.length===1?"feed":"feeds"}
          </button>
        </div>
        ${this.feedsOpen?r`<div class="chips tight">
          ${this.feeds.map(t=>r`<span class="chip feed-chip" title=${t.error?`Last check failed: ${t.error}`:t.checkedAt?`Checked ${new Date(t.checkedAt).toLocaleString()}`:"Not checked yet"}>
            ${t.error?r`<span class="material-symbols-rounded" style="font-size:16px;">warning</span>`:n}
            ${t.name}${t.newCount?r` · ${t.newCount}`:n}
            <button class="feed-drop" title="Stop watching" @click=${()=>void this.unwatch(t)}>
              <span class="material-symbols-rounded" style="font-size:16px;">close</span>
            </button>
          </span>`)}
        </div>`:n}
        ${e.length?r`<div class="feed-strip">
          ${e.slice(0,40).map(t=>r`
            <button class="feed-tile" title=${`${t.title} — from ${t.feedName}`} @click=${()=>this.openFeedItem(t)}>
              ${t.thumbUrl?r`<img src=${h.sourceStreamURL(t.thumbUrl)} loading="lazy" alt=${t.title} />`:r`<span class="material-symbols-rounded" style="font-size:36px;">image</span>`}
              ${t.kind==="video"?r`<span class="play material-symbols-rounded" style="font-size:36px;">play_circle</span>`:n}
              <span class="feed-from">${t.feedName}</span>
            </button>`)}
        </div>`:n}
      </section>
    `}disconnectedCallback(){var e;(e=this.pageObserver)==null||e.disconnect(),super.disconnectedCallback()}updated(e){var i,a,d;super.updated(e);const t=l=>e.has(l);t("sourceId")&&((i=this.renderRoot.querySelector("header.top .word.on"))==null||i.scrollIntoView({inline:"center",block:"nearest"})),(t("active")||t("items"))&&this.centerCurrentInQueue(),["active","items","sourceId","feedId","container"].some(t)&&this.announceFrame();const s=this.renderRoot.querySelector("[data-page-sentinel]");s!==this.pageSentinel&&(this.pageSentinel&&((a=this.pageObserver)==null||a.unobserve(this.pageSentinel)),this.pageSentinel=s??void 0,s&&((d=this.pageObserver)==null||d.observe(s)))}announceFrame(){var s,i,a;if(this.isFourChan)return;const e=((s=this.source)==null?void 0:s.name)??"Browse",t=((i=this.container)==null?void 0:i.title)??((a=this.feed)==null?void 0:a.label);this.dispatchEvent(new CustomEvent("browse-frame-changed",{detail:{items:this.items.slice(0,16),focused:this.active,where:t?`${e} · ${t}`:e},bubbles:!0,composed:!0}))}centerCurrentInQueue(){const e=this.renderRoot.querySelector(".upnext .strip"),t=e==null?void 0:e.querySelector(".strip-item.on");!e||!t||(e.scrollLeft=Math.max(0,t.offsetLeft-(e.clientWidth-t.offsetWidth)/2))}get source(){return this.sources.find(e=>e.id===this.sourceId)}get feed(){var e;return(e=this.source)==null?void 0:e.feeds.find(t=>t.id===this.feedId)}get isSearch(){var e;return!this.container&&((e=this.feed)==null?void 0:e.query)===!0}get searchTarget(){var s,i;const e=((s=this.source)==null?void 0:s.name)??"",t=((i=this.feed)==null?void 0:i.label.trim())??"";return t&&t.toLowerCase()!=="search"?`${e} ${t.toLowerCase()}`:e}get activeFeed(){var e;return((e=this.container)==null?void 0:e.feedId)??this.feedId}get isFourChan(){return this.sourceId==="4chan"}async loadSources(e=!1){var t;try{const{sources:s}=await h.sources(e);this.sources=s;const i=s.find(d=>d.id===this.sourceId),a=i??s.find(d=>d.id===(this.startAt||P))??s[0];a?(this.sourceId=a.id,i||(this.feedId=((t=a.feeds[0])==null?void 0:t.id)??"")):(this.sourceId="",this.feedId="")}catch(s){this.error=s instanceof Error?s.message:"Couldn't reach the server"}finally{this.loadingSources=!1}this.sourceId&&this.load(!0)}async load(e){var s;if(!this.sourceId||this.isFourChan||((s=this.source)==null?void 0:s.authentication)==="required"||!e&&(this.loading||!this.cursor)||this.isSearch&&!this.query)return;const t=++this.reqId;this.loading=!0;try{const i=await h.browseSource(this.sourceId,{feed:this.activeFeed,cursor:e?void 0:this.cursor,q:this.container?void 0:this.query||void 0,sort:this.container?void 0:this.sort||void 0});if(t!==this.reqId)return;const a=V(this.items,i,e?"":this.cursor,e);this.items=a.items,this.cursor=a.cursor,this.error=a.error}catch(i){if(t!==this.reqId)return;this.error=i instanceof Error?i.message:"Couldn't load that feed"}finally{t===this.reqId&&(this.loading=!1)}}reset(){this.items=[],this.cursor="",this.error="",this.load(!0)}renderSiteTools(){return r`
      ${this.removableSource?r`<div class="chips tight">
            <button class="chip" @click=${this.removeCurrentSource}>
              <span class="material-symbols-rounded" style="font-size:18px;">delete</span>
              Remove ${this.removableSource.name}
            </button>
          </div>`:n}
      ${this.addingSite?r`<oppai-add-source
            @close=${()=>this.addingSite=!1}
            @added=${this.onSiteAdded}
          ></oppai-add-source>`:n}
    `}get removableSource(){if(!this.canAddSites)return;const e=this.source;return e!=null&&e.userAdded?e:void 0}markIconFailed(e){this.iconFailed=new Set(this.iconFailed).add(e)}pickSource(e){var t,s;e!==this.sourceId&&(this.sourceId=e,P=e,this.feedId=((s=(t=this.sources.find(i=>i.id===e))==null?void 0:t.feeds[0])==null?void 0:s.id)??"",this.container=null,this.sort="",this.query="",this.draft="",this.reset())}pickFeed(e){var t,s;e===this.feedId&&!this.container||(this.feedId=e,this.container=null,this.sort="",((s=(t=this.source)==null?void 0:t.feeds.find(i=>i.id===e))==null?void 0:s.query)!==!0&&(this.query="",this.draft=""),this.reset())}pickSort(e){e!==this.sort&&(this.sort=e,this.reset())}openContainer(e){this.container=e,this.threadQuery="",this.reset()}submitSearch(e){e.preventDefault();const t=this.draft.trim();if(!this.isSearch){const s=this.searchFeed;if(!t||!s)return;this.feedId=s.id,this.sort=""}this.query=t,this.container=null,this.reset()}get searchFeed(){var e,t;return(e=this.feed)!=null&&e.query?this.feed:(t=this.source)==null?void 0:t.feeds.find(s=>s.query)}renderSites(){return r`<header class="top">
      <span class="top-home">${H(this)}</span>
      <nav class="words" aria-label="Sites">
        ${this.sources.map(e=>{const t=e.id===this.sourceId;return r`<button class="word ${t?"on":""}" aria-current=${t?"page":n}
            title=${e.host?`${e.name}, ${e.host}`:e.name} @click=${()=>this.pickSource(e.id)}>
            ${this.iconFailed.has(e.id)?n:r`<img src=${h.sourceIconURL(e.id)} alt="" loading="lazy" @error=${()=>this.markIconFailed(e.id)} />`}
            ${e.name}</button>`})}
      </nav>
      ${this.canAddSites?r`<button class="add-site" title="Add another site to browse" aria-label="Add a site" @click=${()=>this.addingSite=!0}>
            <span aria-hidden="true" class="material-symbols-rounded">add</span></button>`:n}
    </header>`}renderDock(){var d;const e=r`<oppai-dock-nav active="browse"></oppai-dock-nav>`,t=this.container;if(!t&&!this.searchFeed)return r`<div class="dock browse-dock short">${e}</div>`;const s=this.isSearch?this.searchTarget:((d=this.source)==null?void 0:d.name)??"",i=t?this.threadQuery:this.draft,a=l=>{t?this.threadQuery=l:this.draft=l};return r`<form class="dock browse-dock" @submit=${t?l=>l.preventDefault():this.submitSearch}>
      ${e}
      <div class="dock-field">
        <span aria-hidden="true" class="material-symbols-rounded">search</span>
        <input type="search" enterkeyhint="search" .value=${i}
          aria-label=${t?"Search files in this thread":`Search ${s}`}
          placeholder=${t?"Search files in this thread":`Search ${s}`}
          @input=${l=>a(l.target.value)} />
      </div>
      ${t?n:r`<button class="dock-go" type="submit" ?disabled=${!this.draft.trim()}>Search</button>`}
    </form>`}async open(e){var t,s;if(this.active=e,this.pages=[],e.kind==="comic")try{const{pages:i}=await h.sourcePages(this.sourceId,e.id);if(((t=this.active)==null?void 0:t.id)!==e.id)return;this.pages=i}catch(i){if(((s=this.active)==null?void 0:s.id)!==e.id)return;this.error=i instanceof Error?i.message:"Couldn't open that comic",this.active=null}}save(e){if(!e||this.saving)return;const t=e.kind==="comic"||e.kind==="thread";this.saving=!0,R(e.title||"Source download",async s=>{try{s(.08),await h.saveFromSource(this.sourceId,{itemId:t?e.id:void 0,mediaUrl:t?void 0:e.mediaUrl,pageUrl:e.pageUrl,title:e.title,kind:t?"comic":e.kind,tags:e.tags}),s(1),this.dispatchEvent(new CustomEvent("imported",{bubbles:!0,composed:!0}))}finally{this.saving=!1}}),this.showToast(e.kind==="thread"?"Downloading thread in background":"Downloading in background")}showToast(e){this.toast=e,setTimeout(()=>{this.toast=""},2600)}renderTile(e,t){const s=e.kind==="thread",i=s?`${e.count??0}`:e.width&&e.height?`${e.width}×${e.height}`:"";return r`
      <button
        class="tile anim-rise"
        style="animation-delay:${Math.min(t,12)*45}ms;"
        @click=${()=>s?this.openContainer(e):this.open(e)}
        title=${e.title}
      >
        <div class="tile-media">
          ${e.thumbUrl?r`<img src=${h.sourceStreamURL(e.thumbUrl)} loading="lazy" alt=${e.title} />`:r`<div class="tile-blank">
                <span class="material-symbols-rounded" style="font-size:36px;">forum</span>
              </div>`}
          ${e.kind==="video"?r`<span class="play material-symbols-rounded" style="font-size:44px;">play_circle</span>`:n}
          ${i?r`<span class="tile-stat">
                ${s?r`<span class="material-symbols-rounded" style="font-size:13px;">image</span>`:n}
                ${i}
              </span>`:n}
        </div>
        <div class="tile-meta">
          <div class="tile-title">${e.title}</div>
          <div class="tile-tag">
            ${s?"Thread":e.kind==="comic"?"Gallery":e.kind}
          </div>
        </div>
      </button>
    `}renderOverlay(e){const t=e.kind==="comic";return r`
      <div class="overlay" @click=${s=>{s.target===s.currentTarget&&this.close()}}>
        <div class="obar">
          <button class="obtn" @click=${this.close}>
            <span class="material-symbols-rounded" style="font-size:18px;">arrow_back</span>Back
          </button>
          <span class="t">${e.title}</span>
          ${e.pageUrl?r`<a href=${e.pageUrl} target="_blank" rel="noopener noreferrer">
                <button class="obtn">
                  <span class="material-symbols-rounded" style="font-size:18px;">open_in_new</span>Source
                </button>
              </a>`:n}
          <button class="obtn" ?disabled=${this.saving} @click=${()=>this.save(e)}>
            <span class="material-symbols-rounded" style="font-size:18px;">download</span>
            ${this.saving?"Saving…":"Save to library"}
          </button>
        </div>

        <div class="ostage ${t&&this.pages.length?"run":""}" tabindex=${t?"0":n}>
          ${t?this.pages.length?this.pages.map((s,i)=>r`<img loading=${i?"lazy":"eager"} src=${h.sourceStreamURL(s)}
                  alt=${`Page ${i+1} of ${this.pages.length}`} @load=${a=>a.currentTarget.classList.add("in")} />`):r`<md-circular-progress indeterminate></md-circular-progress>`:e.kind==="video"?r`<video
                  src=${h.sourceStreamURL(e.mediaUrl??"")}
                  controls
                  autoplay
                  loop
                  playsinline
                  preload="metadata"
                ></video>`:r`<img src=${h.sourceStreamURL(e.mediaUrl??e.thumbUrl)} alt=${e.title} />`}
        </div>

        ${e.kind==="video"||e.kind==="image"?this.renderUpNext(e):n}

      </div>
    `}renderUpNext(e){const t=this.items.filter(s=>s.kind==="video"||s.kind==="image");return t.some(s=>s.id===e.id)||t.unshift(e),t.length<2?n:r`
      <div class="upnext">
        <div class="strip">
          ${t.map(s=>r`
              <button
                class="strip-item ${s.id===e.id?"on":""}"
                title=${s.title}
                aria-current=${s.id===e.id}
                @click=${()=>this.open(s)}
              >
                <img src=${h.sourceStreamURL(s.thumbUrl)} loading="lazy" alt=${s.title} />
                ${s.kind==="video"?r`<span class="strip-play material-symbols-rounded">play_circle</span>`:n}
              </button>
            `)}
        </div>
      </div>
    `}renderContainerHead(e){var t;return r`
      <div class="head">
        <h2 class="title">${e.title}</h2>
        <span class="count">
          ${this.items.length} ${this.items.length===1?"file":"files"}
        </span>
        <div class="head-actions">
          <button class="chip ghost" @click=${this.leaveContainer}>
            <span class="material-symbols-rounded" style="font-size:16px;">arrow_back</span>
            Back to ${((t=this.feed)==null?void 0:t.label)??"the board"}
          </button>
          <button class="chip ghost" ?disabled=${this.saving} @click=${()=>this.save(e)}>
            <span class="material-symbols-rounded" style="font-size:16px;">download</span>
            ${this.saving?"Saving…":"Save whole thread"}
          </button>
        </div>
      </div>
    `}render(){var a,d,l,o;if(this.loadingSources)return r`<div class="empty"><md-circular-progress indeterminate></md-circular-progress></div>${this.renderDock()}`;if(!this.sources.length)return r`${this.renderSites()}<div class="empty">No remote sources are configured.</div>${this.renderSiteTools()}${this.renderDock()}`;if(this.isFourChan)return r`${this.renderSites()}${this.renderSiteTools()}
        <oppai-fourchan .boards=${((a=this.source)==null?void 0:a.feeds)??[]}></oppai-fourchan>`;const e=((d=this.feed)==null?void 0:d.sorts)??[],t=this.container,s=this.threadQuery.trim().toLowerCase(),i=t&&s?this.items.filter(c=>[c.title,String(c.postNo??""),c.kind].some(v=>v.toLowerCase().includes(s))):this.items;return r`
      ${this.renderSites()}
      ${t?this.renderContainerHead(t):r`
            ${this.renderFeedShelf()}
            ${this.renderSiteTools()}

            <div class="chips ${this.isSearch?"tight":""}">
                  ${(((l=this.source)==null?void 0:l.feeds)??[]).map(c=>r`<button
                      class="chip"
                      aria-pressed=${c.id===this.feedId}
                      @click=${()=>this.pickFeed(c.id)}
                    >${c.label}</button>`)}
                </div>

            ${this.isSearch?r`
                  ${this.query?r`<div class="chips tight">
                      ${this.watchedHere?r`<button class="chip" type="button" aria-pressed="true" title="Stop watching this search"
                            @click=${()=>void this.unwatch(this.watchedHere)}>
                            <span class="material-symbols-rounded" style="font-size:16px;">check</span>Watching
                          </button>`:r`<button class="chip" type="button" ?disabled=${this.feedBusy} title="Check this search a few times a day and shelve what is new"
                            @click=${()=>void this.watchThisSearch()}>
                            <span class="material-symbols-rounded" style="font-size:16px;">playlist_add</span>Watch this search
                          </button>`}
                  </div>`:n}
                  ${e.length?r`<div class="chips tight">
                        ${e.map(c=>r`<button
                            class="chip"
                            aria-pressed=${c.id===(this.sort||e[0].id)}
                            @click=${()=>this.pickSort(c.id)}
                          >${c.label}</button>`)}
                      </div>`:n}
                `:n}
          `}

      ${((o=this.source)==null?void 0:o.authentication)==="required"?r`<div class="empty">
            <span class="material-symbols-rounded" style="font-size:40px; display:block; margin-bottom:12px;">lock</span>
            <div style="font-size:14px;">This source requires authentication that its adapter has not configured.</div>
          </div>`:this.error&&!this.items.length?r`<div class="empty">
            <span class="material-symbols-rounded" style="font-size:40px; display:block; margin-bottom:12px;"
            >cloud_off</span
            >
            <div style="font-size:14px;">${this.error}</div>
            <button class="chip" style="margin-top:14px;" @click=${()=>this.load(!0)}>Try again</button>
          </div>`:this.isSearch&&!this.query?r`<div class="empty">
              <span class="material-symbols-rounded" style="font-size:40px; display:block; margin-bottom:12px;"
                >search</span
              >
              <div style="font-size:15px;">Type what you want in the bar below to search ${this.searchTarget}.</div>
            </div>`:this.loading&&!this.items.length?r`<div class="empty"><md-circular-progress indeterminate></md-circular-progress></div>`:i.length?r`
                  <div class="grid">${i.map((c,v)=>this.renderTile(c,v))}</div>
                  ${this.error?r`<div class="feed-error" role="status">
                    <span class="material-symbols-rounded" aria-hidden="true">warning</span><span>${this.error}</span>
                  </div>`:n}
                  ${this.cursor?r`<div class="more" data-page-sentinel>
                        <button class="chip" ?disabled=${this.loading} @click=${()=>this.load(!1)}>
                          ${this.loading?"Loading next page…":"Load more"}
                        </button>
                      </div>`:n}
                `:r`<div class="empty">
                  <span class="material-symbols-rounded" style="font-size:40px; display:block; margin-bottom:12px;"
                    >search_off</span
                  >
                  <div style="font-size:14px;">
                    ${t?s?r`Nothing in this thread matched “${this.threadQuery.trim()}”.`:"Nothing left in this thread — it may have 404'd.":this.query?r`Nothing matched “${this.query}”.`:"Nothing on this feed."}
                  </div>
                </div>`}

      ${this.renderDock()}
      ${this.active?this.renderOverlay(this.active):n}
      ${this.toast?r`<div class="toast">${this.toast}</div>`:n}
    `}};u.styles=[O,_,I,T`
      :host {
        display: block;
        color: var(--oppai-text);
      }

      /* Header — mirrors the library's grid head. */
      .head {
        display: flex;
        align-items: baseline;
        gap: 12px;
        margin-bottom: 6px;
      }
      .title {
        font-size: 26px;
        font-weight: 600;
        letter-spacing: -0.02em;
        margin: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .count {
        font-size: 13px;
        color: var(--oppai-text-muted);
        white-space: nowrap;
      }
      .head-actions {
        margin-left: auto;
        display: flex;
        gap: 8px;
      }

      /* Chips — same shape as the library's filter chips. */
      /* The "new from your feeds" shelf above the site tabs. */
      .feed-shelf {
        margin: 0 0 18px;
        padding: 12px 14px;
        border-radius: 16px;
        background: var(--oppai-surface);
      }
      .feed-head { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
      .feed-title { margin: 0; font-size: 15px; font-weight: 600; }
      .feed-head .count { font-size: 12px; color: var(--oppai-text-muted); flex: 1; }
      .feed-chip { display: inline-flex; align-items: center; gap: 6px; }
      .feed-drop {
        border: none; background: transparent; color: inherit; padding: 0; margin-left: 2px;
        display: inline-grid; place-items: center; cursor: pointer; opacity: .7;
      }
      .feed-drop:hover { opacity: 1; }
      .feed-strip { display: flex; gap: 10px; overflow-x: auto; padding: 12px 0 4px; }
      .feed-tile {
        position: relative; flex: 0 0 auto; width: 140px; height: 140px; padding: 0;
        border: 1px solid var(--oppai-border, rgba(255,255,255,.1)); border-radius: 12px; overflow: hidden;
        background: var(--oppai-surface-2); color: var(--oppai-text-dim); cursor: pointer;
        display: grid; place-items: center;
      }
      .feed-tile img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
      .feed-tile .play { position: absolute; color: #fff; filter: drop-shadow(0 2px 6px rgba(0,0,0,.6)); }
      .feed-from {
        position: absolute; left: 0; right: 0; bottom: 0; padding: 4px 8px; font-size: 11px; color: #fff;
        background: linear-gradient(transparent, rgba(0,0,0,.75)); text-align: left;
        overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }

      .chips {
        display: flex;
        gap: 8px;
        margin: 18px 0 24px;
        flex-wrap: wrap;
      }
      .chips.tight {
        margin: 0 0 18px;
      }
      .chip {
        height: 36px;
        padding: 0 14px;
        border-radius: 10px;
        font-size: 15px;
        font-weight: 500;
        font-family: inherit;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 6px;
        background: var(--oppai-surface);
        color: var(--oppai-text);
        border: 0;
        transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
      }
      .chip:hover {
        background: var(--oppai-nav-hover);
      }
      .chip[aria-pressed="true"] {
        background: var(--oppai-primary);
        color: var(--oppai-on-primary);
      }
      .chip:disabled {
        opacity: 0.5;
        cursor: default;
      }
      .chip.ghost {
        color: var(--oppai-primary-bright);
      }
      /* The sites, across the top as the library's kinds are, and kept there while the
         feed scrolls. They scroll sideways rather than wrap: a tenth site must not push
         the feed down the page. The icon is kept beside the word because that is how a
         website is recognised, and left out where it will not load. */
      header.top {
        position: sticky;
        top: 0;
        z-index: 20;
        display: flex;
        align-items: center;
        gap: 14px;
        margin: 0 -28px 10px;
        padding: 14px 20px 12px;
        background: var(--oppai-bg);
      }
      header.top .words { flex: 0 1 auto; flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; }
      header.top .words::-webkit-scrollbar { display: none; }
      header.top .word { flex-shrink: 0; display: inline-flex; align-items: center; gap: 8px; }
      header.top .word img { width: 22px; height: 22px; border-radius: 6px; object-fit: contain; opacity: 0.72; }
      header.top .word.on img { opacity: 1; }
      .add-site {
        width: 44px; height: 44px; flex-shrink: 0; border: 0; border-radius: 12px; cursor: pointer;
        display: grid; place-items: center; background: none; color: var(--oppai-text-dim);
      }
      .add-site .material-symbols-rounded { font-size: 26px; }
      .add-site:hover { background: var(--oppai-nav-hover); color: var(--oppai-text); }
      .add-site:focus-visible { outline: 3px solid var(--oppai-primary); outline-offset: -2px; }
      .browse-dock {
        position: fixed;
        left: 50%;
        bottom: max(18px, calc(env(safe-area-inset-bottom) + 10px));
        transform: translateX(-50%);
        z-index: 25;
        width: min(1000px, calc(100% - 32px));
      }
      .browse-dock.short { width: auto; }
      @media (max-width: 700px) {
        header.top { margin: 0 -14px 6px; padding: 10px 14px; }
        .top-home { display: none; }
        /* Two across. The desktop's 200px minimum left a phone one picture to a screen.
           Doubled so it outranks the plain rule further down the sheet. */
        .grid.grid { grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 14px 10px; }
        .browse-dock, .browse-dock.short { width: calc(100% - 20px); bottom: calc(env(safe-area-inset-bottom) + 10px); }
        .browse-dock .dock-field { height: 48px; }
        .browse-dock .dock-go { height: 48px; padding: 0 16px; }
      }
      .searchbox {
        flex: 1;
        max-width: 520px;
        height: 44px;
        background: var(--oppai-field);
        color: var(--oppai-field-ink);
        border-radius: 12px;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 0 16px;
      }
      .searchbox input {
        flex: 1;
        background: none;
        border: none;
        outline: none;
        color: inherit;
        font: inherit;
        font-size: 16px;
      }
      .searchbox input::placeholder {
        color: var(--oppai-field-dim);
        opacity: 1;
      }
      .searchbox:focus-within { outline: 3px solid var(--oppai-primary); outline-offset: 2px; }

      /* Grid + tiles — the library's tile, with the remote item's badges. */
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 22px;
      }
      .tile {
        cursor: pointer;
        border: none;
        padding: 0;
        background: none;
        text-align: left;
        font: inherit;
        color: inherit;
      }
      .tile-media {
        position: relative;
        width: 100%;
        aspect-ratio: 3 / 4;
        border-radius: 6px;
        overflow: hidden;
        background: var(--oppai-surface-2);
      }
      .tile-media img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.4s var(--oppai-ease-emphasized);
      }
      .tile:hover .tile-media img {
        transform: scale(1.03);
      }
      .tile-blank {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        color: var(--oppai-text-muted);
      }
      .tile-stat {
        position: absolute;
        bottom: 6px;
        right: 8px;
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 13px;
        font-weight: 600;
        color: #fff;
        background: rgba(0, 0, 0, 0.5);
        padding: 2px 6px;
        border-radius: 6px;
      }
      .play {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        color: #fff;
        text-shadow: 0 0 8px rgba(0, 0, 0, 0.8);
        opacity: 0.85;
      }
      .tile-meta {
        padding: 10px 2px 0;
      }
      .tile-title {
        font-size: 15px;
        font-weight: 500;
        color: var(--oppai-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .tile-tag {
        font-size: 14px;
        color: var(--oppai-text-muted);
        margin-top: 2px;
      }

      .empty {
        text-align: center;
        padding: 80px 0;
        color: var(--oppai-text-muted);
      }
      .more {
        display: grid;
        place-items: center;
        padding: 28px;
      }
      .source-notice, .feed-error {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        margin: 0 0 18px;
        padding: 11px 13px;
        border: 1px solid var(--oppai-border-strong);
        border-radius: 12px;
        color: var(--oppai-text-dim);
        background: var(--oppai-surface-2);
        font-size: 13px;
        line-height: 1.45;
      }
      .source-notice.warning { border-color: color-mix(in srgb, var(--oppai-primary) 50%, var(--oppai-border-strong)); }
      .source-notice.auth { border-color: color-mix(in srgb, #ffb4ab 55%, var(--oppai-border-strong)); }
      .feed-error { color: var(--oppai-error, #ffb4ab); }

      /* Preview overlay */
      .overlay {
        position: fixed;
        inset: 0;
        z-index: 50;
        background: rgba(0, 0, 0, 0.92);
        display: flex;
        flex-direction: column;
        animation: oppai-fade-in 0.2s var(--oppai-ease-standard) both;
      }
      .obar {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px 16px;
        color: #fff;
      }
      .obar .t {
        flex: 1;
        font-size: 14px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .obtn {
        background: rgba(255, 255, 255, 0.12);
        color: #fff;
        border: none;
        border-radius: 20px;
        height: 36px;
        padding: 0 16px;
        font: inherit;
        font-size: 13px;
        font-weight: 500;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .obtn:hover {
        background: rgba(255, 255, 255, 0.2);
      }
      .obtn:disabled {
        opacity: 0.5;
        cursor: default;
      }
      .ostage {
        flex: 1;
        display: grid;
        place-items: center;
        overflow: auto;
        padding: 8px;
        min-height: 0;
      }
      .ostage img,
      .ostage video {
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
      }
      /* A comic, every page down one scroll. A page that has not come yet is held open at a
         page's shape, or all of them would be on screen and fetched together. */
      .ostage.run { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 0 0 40px; }
      .ostage.run:focus { outline: none; }
      .ostage.run img { flex-shrink: 0; width: min(100%, 900px); max-height: none; aspect-ratio: 0.7; background: rgba(255, 255, 255, 0.05); }
      .ostage.run img.in { aspect-ratio: auto; }

      /* "Up next" — the rest of the feed as a scrubbable strip under the player.

         The rigid flex basis and the top padding are both about the scrubber. The
         player's controls are drawn inside the video along its bottom edge, so the
         strip's top edge is the only thing between them and the pointer — and as a
         shrinkable flex item the strip could be squeezed right up against the video on a
         short viewport. It keeps its size; the stage gives way instead. */
      .upnext {
        flex: 0 0 auto;
        padding: 10px 12px;
        color: #fff;
      }
      .strip {
        display: flex;
        gap: 10px;
        overflow-x: auto;
        scroll-snap-type: x proximity;
        padding-bottom: 6px;
        /* A thin rail: this is a filmstrip, not a second grid. */
        scrollbar-width: thin;
        scrollbar-color: rgba(255, 255, 255, 0.35) transparent;
      }
      .strip::-webkit-scrollbar {
        height: 6px;
      }
      .strip::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.35);
        border-radius: 3px;
      }
      .strip-item {
        position: relative;
        flex: 0 0 auto;
        width: 88px;
        aspect-ratio: 16 / 10;
        border: 2px solid transparent;
        border-radius: 10px;
        overflow: hidden;
        padding: 0;
        background: var(--oppai-surface-2);
        cursor: pointer;
        scroll-snap-align: start;
        transition: transform 0.18s var(--oppai-ease-spring), border-color 0.18s ease;
      }
      .strip-item:hover {
        transform: scale(1.03);
      }
      .strip-item.on {
        border-color: var(--oppai-accent);
      }
      .strip-item img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .strip-play {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        font-size: 28px;
        color: #fff;
        text-shadow: 0 0 8px rgba(0, 0, 0, 0.8);
      }
      /* Keep landscape playback unobstructed on phones. Items stay in the feed and
         remain preloaded/navigable; portrait restores the visible queue. */
      @media (orientation: landscape) and (max-height: 600px) {
        .upnext { display: none; }
        .obar { padding-left: max(16px, env(safe-area-inset-left)); padding-right: max(16px, env(safe-area-inset-right)); }
      }

      .toast {
        position: fixed;
        bottom: calc(var(--oppai-dock-clear) + 4px);
        left: 50%;
        transform: translateX(-50%);
        background: var(--oppai-surface-2);
        color: var(--oppai-text);
        padding: 12px 20px;
        border-radius: 12px;
        z-index: 60;
        box-shadow: 0 8px 28px rgba(0, 0, 0, 0.45);
        animation: oppai-fade-in-up 0.28s var(--oppai-ease-emphasized) both;
      }
      @media (max-width: 600px) {
        .head { align-items: flex-start; flex-wrap: wrap; }
        .head-actions { width: 100%; margin-left: 0; flex-wrap: wrap; }
      }
    `];f([S({type:Boolean,attribute:"can-add-sites"})],u.prototype,"canAddSites",2);f([p()],u.prototype,"sources",2);f([p()],u.prototype,"sourceId",2);f([p()],u.prototype,"iconFailed",2);f([p()],u.prototype,"addingSite",2);f([p()],u.prototype,"feedId",2);f([p()],u.prototype,"container",2);f([p()],u.prototype,"sort",2);f([p()],u.prototype,"query",2);f([p()],u.prototype,"draft",2);f([p()],u.prototype,"items",2);f([p()],u.prototype,"cursor",2);f([p()],u.prototype,"loading",2);f([p()],u.prototype,"loadingSources",2);f([p()],u.prototype,"error",2);f([p()],u.prototype,"active",2);f([p()],u.prototype,"pages",2);f([p()],u.prototype,"saving",2);f([p()],u.prototype,"toast",2);f([p()],u.prototype,"threadQuery",2);f([S({attribute:!1})],u.prototype,"startAt",2);f([p()],u.prototype,"feeds",2);f([p()],u.prototype,"feedNew",2);f([p()],u.prototype,"feedBusy",2);f([p()],u.prototype,"feedsOpen",2);u=f([q("oppai-browse")],u);export{u as OppaiBrowse};
