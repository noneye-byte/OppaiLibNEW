import{q as R,y as C,i as _,w as v,v as p,a as O,A as l,b as o,aQ as b,t as M,ay as D,aR as A,e as d,m as u,z as I,E as G,aS as B,aT as j,aK as W,aU as V,aV as y,l as E,aW as K,aP as k,aX as P,aY as x,$ as H,j as Y,al as Q,aZ as J,a_ as X,r as Z}from"./index-BgbJGLDz.js";import{a as ee,c as z,b as w}from"./launchy-xyl1VS8H.js";const N="oppai.slideshow",T={dwellSec:8,shuffle:!1},te=2,ie=120;function se(){try{const e=localStorage.getItem(N);if(!e)return{...T};const t=JSON.parse(e);return q(t)}catch{return{...T}}}function ae(e){const t=q(e);try{localStorage.setItem(N,JSON.stringify(t))}catch{}return t}function q(e){const t=Number(e.dwellSec);return{dwellSec:Number.isFinite(t)?Math.min(ie,Math.max(te,Math.round(t))):T.dwellSec,shuffle:!!e.shuffle}}function oe(e,t,i,s=Math.random){const a=e.filter(h=>h!==t);if(a.length===0)return null;if(i)return a[Math.floor(s()*a.length)]??null;const n=e.indexOf(t);return n<0?e[0]??null:e[n+1]??null}const re=45e3,ne=9e3,le=640,F="oppai_watch_with_libby";function de(e){return!e.on||!e.playing||e.inFlight?!1:e.now-e.last>=re}function pe(e,t,i=le){if(e<=0||t<=0)return{width:i,height:Math.round(i*9/16)};const s=Math.min(1,i/Math.max(e,t));return{width:Math.max(1,Math.round(e*s)),height:Math.max(1,Math.round(t*s))}}function ce(){try{return localStorage.getItem(F)==="1"}catch{return!1}}function he(e){try{localStorage.setItem(F,e?"1":"0")}catch{}}var ue=Object.defineProperty,me=Object.getOwnPropertyDescriptor,f=(e,t,i,s)=>{for(var a=s>1?void 0:s?me(t,i):t,n=e.length-1,h;n>=0;n--)(h=e[n])&&(a=(s?h(t,i,a):h(a))||a);return s&&a&&ue(t,i,a),a};const ge=[.5,.75,1,1.25,1.5,2];let g=class extends O{constructor(){super(...arguments),this.marks=[],this.expected=0,this.hasPrevious=!1,this.hasNext=!1,this.queued=!1,this.queueOpen=!1,this.at=0,this.length=0,this.paused=!0,this.muted=!1,this.volume=1,this.rate=1,this.more=!1,this.video=null,this.read=()=>{const e=this.video;e&&(this.at=e.currentTime,this.length=Number.isFinite(e.duration)&&e.duration>0?e.duration:this.expected,this.paused=e.paused,this.muted=e.muted||e.volume===0,this.volume=e.volume,this.rate=e.playbackRate)},this.toggle=()=>{const e=this.video;!e||e.controls||(e.paused?e.play().catch(()=>{}):e.pause())},this.fullscreen=()=>{var t;const e=this.video;e&&(document.fullscreenElement?document.exitFullscreen():e.requestFullscreen?e.requestFullscreen().catch(()=>{}):(t=e.webkitEnterFullscreen)==null||t.call(e))},this.onFullscreen=()=>{const e=this.video;e&&(e.controls=e.getRootNode().fullscreenElement===e)},this.onOutside=e=>{this.more&&!e.composedPath().includes(this)&&(this.more=!1)},this.toggleMute=()=>{const e=this.video;e&&(e.volume===0?(e.volume=.6,e.muted=!1):e.muted=!e.muted)}}connectedCallback(){super.connectedCallback(),window.addEventListener("pointerdown",this.onOutside,!0)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("pointerdown",this.onOutside,!0),this.attach(null)}attach(e){var i,s,a,n;if(e===this.video)return;const t=["timeupdate","seeking","play","pause","volumechange","ratechange","durationchange","loadedmetadata","emptied"];for(const h of t)(i=this.video)==null||i.removeEventListener(h,this.read);if((s=this.video)==null||s.removeEventListener("click",this.toggle),(a=this.video)==null||a.removeEventListener("dblclick",this.fullscreen),(n=this.video)==null||n.removeEventListener("fullscreenchange",this.onFullscreen),this.video=e,!!e){for(const h of t)e.addEventListener(h,this.read);e.addEventListener("click",this.toggle),e.addEventListener("dblclick",this.fullscreen),e.addEventListener("fullscreenchange",this.onFullscreen),this.read()}}say(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t}))}render(){const e=this.length||this.expected,t=a=>`${e>0?Math.min(100,Math.max(0,a/e*100)).toFixed(3):0}%`,i=a=>b(Math.floor(a)),s=(a,n,h,m={})=>o`<button class="b ${m.cls??""}" title=${n} aria-label=${n.replace(/ \(.*\)$/,"")} ?disabled=${m.off??!1}
        aria-expanded=${m.open===void 0?l:m.open?"true":"false"} @click=${h}>
        <span aria-hidden="true" class="material-symbols-rounded ${m.fill?"fill-icon":""}">${a}</span>
      </button>`;return o`
      <div class="menu" ?hidden=${!this.more} @keydown=${a=>{a.key==="Escape"&&(a.stopPropagation(),this.more=!1)}}>
        <slot name="extra"></slot>
        <span class="menu-label">Speed</span>
        <div class="speeds" role="group" aria-label="Speed">
          ${ge.map(a=>o`<button class="dock-chip" aria-pressed=${a===this.rate?"true":"false"}
            @click=${()=>{this.video&&(this.video.playbackRate=a)}}>${a}×</button>`)}
        </div>
      </div>
      <div class="dock">
        <div class="queue" ?hidden=${!this.queueOpen||!this.queued}><slot name="queue"></slot></div>
        <div class="line">
          ${s("skip_previous","Previous (←)",()=>this.say("step",-1),{off:!this.hasPrevious,fill:!0})}
          ${s(this.paused?"play_arrow":"pause",this.paused?"Play (space)":"Pause (space)",this.toggle,{cls:"play",fill:!0})}
          ${s("skip_next","Next (→)",()=>this.say("step",1),{off:!this.hasNext,fill:!0})}
          <span class="time at">${i(this.at)}</span>
          <div class="track">
            <span class="rail"></span>
            <span class="played" style=${`width:${t(this.at)}`}></span>
            ${this.marks.map(a=>o`<span class="mark ${a.soft?"soft":""}" style=${`left:${t(a.at)}`}></span>`)}
            <span class="needle" style=${`left:${t(this.at)}`}></span>
            <input type="range" min="0" max=${e||1} step="0.1" .value=${String(this.at)}
              aria-label="Position" aria-valuetext=${`${i(this.at)} of ${i(e)}`}
              @input=${a=>{this.video&&(this.video.currentTime=Number(a.target.value))}} />
          </div>
          <span class="time of">${e?i(e):""}</span>
          <span class="sound">
            ${s(this.muted?"volume_off":"volume_up",this.muted?"Sound on (m)":"Mute (m)",this.toggleMute)}
            <input class="vol" type="range" min="0" max="1" step="0.05" aria-label="Volume" .value=${String(this.muted?0:this.volume)}
              @input=${a=>{this.video&&(this.video.volume=Number(a.target.value),this.video.muted=!1)}} />
          </span>
          ${this.queued?s("view_carousel",this.queueOpen?"Hide what is next":"Show what is next",()=>this.say("queue"),{open:this.queueOpen}):l}
          ${s("more_horiz","More",()=>this.more=!this.more,{open:this.more})}
          ${s("fullscreen","Full screen (f)",this.fullscreen)}
        </div>
      </div>`}};g.styles=[R,C,_`
      :host { display: block; position: relative; }
      .dock { display: block; padding: 4px; border-radius: 14px; }
      .line { display: flex; align-items: center; gap: 2px; min-width: 0; }
      .b {
        flex-shrink: 0;
        width: 40px;
        height: 40px;
        display: grid;
        place-items: center;
        padding: 0;
        border: 0;
        border-radius: 10px;
        background: none;
        color: var(--oppai-dock-ink);
        cursor: pointer;
        transition: background 0.15s ease;
      }
      .b .material-symbols-rounded { font-size: 23px; }
      .b:hover { background: var(--oppai-dock-hover); }
      .b[aria-expanded="true"] { background: var(--oppai-dock-on); color: var(--oppai-dock-on-ink); }
      .b:disabled { opacity: 0.35; cursor: default; background: none; }
      .b.play .material-symbols-rounded { font-size: 28px; }
      .time { flex-shrink: 0; min-width: 40px; font-size: 14px; font-weight: 600; text-align: center; white-space: nowrap; font-variant-numeric: tabular-nums; }
      /* A thin line in a tall box: it is drawn slight and pressed easily. */
      .track { position: relative; flex: 1; min-width: 60px; height: 40px; margin: 0 8px; }
      .rail, .played { position: absolute; left: 0; top: 50%; height: 6px; margin-top: -3px; border-radius: 3px; }
      .rail { right: 0; background: color-mix(in srgb, var(--oppai-dock) 66%, var(--oppai-dock-ink)); }
      .played { background: var(--oppai-dock-ink); }
      .needle { position: absolute; top: 50%; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%; background: var(--oppai-dock-ink); }
      .mark { position: absolute; top: 50%; width: 3px; height: 16px; margin: -8px 0 0 -1px; border-radius: 1px; background: var(--oppai-dock-ink); }
      .mark.soft { height: 10px; margin-top: 4px; opacity: 0.7; }
      /* The real control, laid over the drawing: a range is draggable, keyed and named
         for free, and none of those is worth rebuilding on a div. */
      input[type="range"] { cursor: pointer; }
      .track input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; }
      .track:has(input:focus-visible) { outline: 3px solid var(--oppai-dock-ink); outline-offset: -4px; border-radius: 10px; }
      /* The volume is there while the speaker is pointed at, or tabbed to. */
      .sound { display: flex; align-items: center; }
      .vol { width: 0; min-width: 0; margin: 0; opacity: 0; accent-color: var(--oppai-dock-ink); transition: width 0.18s ease, opacity 0.18s ease; }
      .sound:hover .vol, .vol:focus-visible { width: 76px; margin: 0 8px 0 2px; opacity: 1; }
      .queue { padding: 2px 2px 6px; }
      .menu {
        position: absolute;
        right: 0;
        bottom: calc(100% + 8px);
        z-index: 3;
        box-sizing: border-box;
        width: min(300px, 100%);
        display: grid;
        gap: 4px;
        padding: 8px;
        border-radius: 16px;
        background: var(--oppai-dock);
        color: var(--oppai-dock-ink);
        box-shadow: 0 16px 44px rgba(20, 8, 5, 0.42);
      }
      /* Clear of the button that floats over the corner of every screen. */
      @media (max-width: 1240px) { .menu { right: 62px; width: min(300px, calc(100% - 62px)); } }
      .menu[hidden], .queue[hidden] { display: none; }
      .speeds { display: flex; gap: 4px; }
      .speeds .dock-chip { flex: 1; height: 38px; padding: 0; font-size: 14px; border-radius: 10px; }
      .menu-label { padding: 2px 6px 0; font-size: 13px; font-weight: 600; }
      /* On a phone the timeline has a line to itself, and the buttons one under it. */
      @media (max-width: 700px) {
        .line { flex-wrap: wrap; justify-content: space-between; }
        .track { order: -1; flex: 1 0 calc(100% - 120px); height: 30px; margin: 0 6px; }
        .time.at { order: -2; }
        .time.of { order: -1; }
        .time { min-width: 44px; }
        .b { width: 46px; }
        .sound .vol { display: none; }
      }
      @media (hover: none) { .sound:hover .vol { width: 0; margin: 0; opacity: 0; } }
      @media (prefers-reduced-motion: reduce) { .vol, .b { transition: none; } }
    `];f([v({attribute:!1})],g.prototype,"marks",2);f([v({type:Number})],g.prototype,"expected",2);f([v({type:Boolean})],g.prototype,"hasPrevious",2);f([v({type:Boolean})],g.prototype,"hasNext",2);f([v({type:Boolean})],g.prototype,"queued",2);f([v({type:Boolean})],g.prototype,"queueOpen",2);f([p()],g.prototype,"at",2);f([p()],g.prototype,"length",2);f([p()],g.prototype,"paused",2);f([p()],g.prototype,"muted",2);f([p()],g.prototype,"volume",2);f([p()],g.prototype,"rate",2);f([p()],g.prototype,"more",2);g=f([M("oppai-player-dock")],g);var fe=Object.defineProperty,ve=Object.getOwnPropertyDescriptor,c=(e,t,i,s)=>{for(var a=s>1?void 0:s?ve(t,i):t,n=e.length-1,h;n>=0;n--)(h=e[n])&&(a=(s?h(t,i,a):h(a))||a);return s&&a&&fe(t,i,a),a};const L="oppai_queue_open";let r=class extends O{constructor(){super(...arguments),this.favorite=!1,this.place="library",this.queue=[],this.startAt=0,this.full=null,this.bookmarks=[],this.similar=[],this.marking=!1,this.slideshow=se(),this.slideshowOn=!1,this.slideTimer=0,this.activeTag=null,this.tagging=!1,this.editing=!1,this.saving=!1,this.editTitle="",this.editNotes="",this.editDescription="",this.describing=!1,this.editKind="image",this.editTags=[],this.newTag="",this.screenshot="",this.watchWith=ce(),this.watchLine="",this.watchLast=Date.now(),this.watchInFlight=!1,this.watchLineTimer=0,this.userGallery=[],this.galleryUploading=!1,this.saves=[],this.saveUploading=!1,this.saveError="",this.play=null,this.playing=!1,this.launchy=null,this.launching="",this.pcBusy="",this.checking=!1,this.sources=null,this.sourcesLoading=!1,this.posterFrames=[],this.posterLoading=!1,this.posterSaving=-1,this.posterChosen=-1,this.posterError="",this.posterVersion=0,this.comic=null,this.page=1,this.fit=D(),this.layout=A(),this.queueOpen=localStorage.getItem(L)==="1",this.pageSave=null,this.scrollToPage=!1,this.goingUntil=0,this.readerFrame=0,this.onReaderScroll=()=>{this.readerFrame||this.layout!=="scroll"||performance.now()<this.goingUntil||(this.readerFrame=requestAnimationFrame(()=>{this.readerFrame=0;const e=this.renderRoot.querySelectorAll(".pages-run img");if(!e.length)return;const t=window.innerHeight*.5;let i=0,s=e.length-1;for(;i<s;){const a=i+s+1>>1;e[a].getBoundingClientRect().top<=t?i=a:s=a-1}i+1!==this.page&&this.turnedTo(i+1)}))},this.lastReported=0,this.onVideoReady=async e=>{const t=e.target,i=this.media.id;if(this.lastReported=0,this.startAt>0){t.currentTime=this.startAt,this.startAt=0;return}try{const s=await d.getProgress(i);if(this.media.id!==i||s.position<r.PROGRESS_FLOOR)return;const a=t.duration||s.duration;if(a>0&&s.position>a*r.PROGRESS_DONE)return;t.currentTime=s.position,u("Picking up where you left off.")}catch{}},this.onVideoTime=e=>{const t=e.target,i=t.currentTime;de({on:this.watchWith,playing:!t.paused,inFlight:this.watchInFlight,now:Date.now(),last:this.watchLast})&&this.showHerTheScreen(t),!(Math.abs(i-this.lastReported)<r.PROGRESS_INTERVAL)&&(this.lastReported=i,this.saveProgress(i,t.duration))},this.flushProgress=e=>{const t=e.target;this.lastReported=t.currentTime,this.saveProgress(t.currentTime,t.duration)},this.onVideoEnded=()=>{this.lastReported=0,d.clearProgress(this.media.id).catch(()=>{}),this.slideshowOn&&this.advanceSlide()},this.bareQuery=window.matchMedia("(orientation: landscape) and (max-height: 500px)"),this.bare=this.bareQuery.matches,this.onBare=e=>this.bare=e.matches,this.onKey=e=>{var s;if(I(e))return;const t=this.full??this.media;if(t.kind==="comic"){this.onComicKey(e);return}if(t.kind!=="video")return;const i=this.videoEl();if(i)switch(e.key){case" ":case"k":e.preventDefault(),i.paused?i.play():i.pause();break;case"j":i.currentTime=Math.max(0,i.currentTime-10);break;case"l":i.currentTime=Math.min(i.duration||1/0,i.currentTime+10);break;case"m":i.muted=!i.muted;break;case"b":this.markMoment();break;case"f":e.preventDefault(),document.fullscreenElement?document.exitFullscreen():(s=i.requestFullscreen)==null||s.call(i);break}},this.cancelEdit=()=>{this.editing=!1}}connectedCallback(){super.connectedCallback(),G(this,"viewer"),this.loadItem(),window.addEventListener("keydown",this.onKey),this.scrollRoot=this.getRootNode(),this.scrollRoot.addEventListener("scroll",this.onReaderScroll,!0),this.bareQuery.addEventListener("change",this.onBare)}disconnectedCallback(){var e;super.disconnectedCallback(),window.clearTimeout(this.watchLineTimer),window.removeEventListener("keydown",this.onKey),(e=this.scrollRoot)==null||e.removeEventListener("scroll",this.onReaderScroll,!0),this.flushPage(),this.bareQuery.removeEventListener("change",this.onBare),this.clearMediaSession(),this.stopSlideshow()}playback(){const e=this.videoEl();return e?{position:e.currentTime,duration:Number.isFinite(e.duration)?e.duration:0,paused:e.paused}:null}updated(e){var i;const t=(this.full??this.media).kind;if(this.classList.toggle("plays",t==="video"),this.classList.toggle("thin",t!=="game"),(i=this.renderRoot.querySelector("oppai-player-dock"))==null||i.attach(this.bare?null:this.videoEl()),e.has("media")){const s=e.get("media");s&&s.id!==this.media.id&&(this.editing=!1,this.activeTag=null,this.loadItem())}(e.has("media")||e.has("queue")||e.has("queueOpen"))&&this.centerCurrentInQueue(),this.scrollToPage&&this.renderRoot.querySelector(".pages-run")&&(this.scrollToPage=!1,this.showPage(this.page,"auto")),this.setupMediaSession(),e.has("media")&&this.slideshowOn&&this.armSlide()}centerCurrentInQueue(){const e=this.renderRoot.querySelector(".strip"),t=e==null?void 0:e.querySelector(".strip-item.on");!e||!t||(e.scrollLeft=Math.max(0,t.offsetLeft-(e.clientWidth-t.offsetWidth)/2))}loadItem(){const e=this.media;this.full=e,d.getMedia(e.id).then(t=>this.full=t).catch(()=>this.full=e),this.comic=null,e.kind==="comic"&&this.loadComic(e.id),this.similar=[],d.similarMedia(e.id,12).then(t=>{this.media.id===e.id&&(this.similar=t.items??[])}).catch(()=>{}),this.bookmarks=[],(e.kind==="video"||e.kind==="gif")&&d.bookmarks(e.id).then(t=>{this.media.id===e.id&&(this.bookmarks=t.bookmarks)}).catch(()=>{}),this.userGallery=[],this.saves=[],this.saveError="",this.play=null,this.playing=!1,this.sources=null,this.launching="",e.kind==="game"&&(this.loadGameGallery(e.id),this.loadSaves(e.id),this.probePlayable(e.id),d.launchyStatus().then(t=>this.launchy=t).catch(()=>this.launchy=null))}async checkRemote(e){this.checking=!0;try{const t=await d.checkGameRemote(e);t.error?u(t.error,"error"):u(t.changed?`A newer version is out: ${t.remote.latestVersion}.`:"You have the latest version."),this.full&&this.full.id===e&&(this.full={...this.full,remote:t.remote}),this.dispatchEvent(new CustomEvent("changed",{bubbles:!0,composed:!0}))}catch(t){u(t.message,"error")}finally{this.checking=!1}}async acknowledgeRemote(e){try{const t=await d.acknowledgeGameRemote(e);this.full&&this.full.id===e&&(this.full={...this.full,remote:t}),this.dispatchEvent(new CustomEvent("changed",{bubbles:!0,composed:!0}))}catch(t){u(t.message,"error")}}async loadSources(e){this.sourcesLoading=!0;try{this.sources=await d.gameSources(e)}catch(t){u(t.message,"error")}finally{this.sourcesLoading=!1}}async launchOnPC(e){try{const t=await d.launchyLaunch(e);this.launching=t.id;const i=Date.now();for(;this.launching===t.id&&Date.now()-i<3e4;){await new Promise(a=>setTimeout(a,1500));const s=await d.launchyLaunchStatus(t.id);if(s.status==="done"){u("Launchy started it.");break}if(s.status==="failed"){u(s.error||"Launchy could not start it.","error");break}}}catch(t){u(t.message,"error")}finally{this.launching="",d.launchyStatus().then(t=>this.launchy=t).catch(()=>{})}}async pcRequest(e,t,i){this.pcBusy=e;try{const s=await d.launchyRequest(t),a=await ee(d.launchyRequestStatus,s.id);a.status==="done"?u(a.message||i):u(a.error||"Launchy could not do that.","error"),t.action==="backup-saves"&&a.status==="done"&&this.loadSaves(t.gameId??0)}catch(s){u(s.message,"error")}finally{this.pcBusy===e&&(this.pcBusy=""),d.launchyStatus().then(s=>this.launchy=s).catch(()=>{})}}async loadSaves(e){try{const t=await d.gameSaves(e);this.media.id===e&&(this.saves=t.items)}catch{this.media.id===e&&(this.saves=[])}}async probePlayable(e){try{const t=await d.gamePlayInfo(e);this.media.id===e&&(this.play=t.playable?t:null)}catch{this.media.id===e&&(this.play=null)}}async uploadSave(e,t){const i=e.target,s=[...i.files??[]];if(i.value="",!(!s.length||this.saveUploading)){this.saveUploading=!0,this.saveError="";try{for(const a of s){const n=await d.uploadGameSave(t,a);this.saves=[n,...this.saves]}}catch(a){this.saveError=a instanceof Error?a.message:"Couldn't upload that save."}finally{this.saveUploading=!1}}}async deleteSave(e,t){try{await d.deleteGameSave(e,t),this.saves=this.saves.filter(i=>i.id!==t)}catch(i){this.saveError=i instanceof Error?i.message:"Couldn't delete that save."}}async loadGameGallery(e){try{const t=await d.gameGallery(e);this.media.id===e&&(this.userGallery=t.items)}catch{this.userGallery=[]}}async uploadGameGallery(e,t){const i=e.target,s=[...i.files??[]];if(i.value="",!(!s.length||this.galleryUploading)){this.galleryUploading=!0;try{for(const a of s)this.userGallery=[...this.userGallery,await d.uploadGameGallery(t,a)]}finally{this.galleryUploading=!1}}}async removeGameGallery(e,t){await d.removeGameGallery(e,t),this.userGallery=this.userGallery.filter(i=>i.id!==t)}async loadComic(e){try{const t=await d.comicInfo(e);if(this.media.id!==e)return;if(this.comic=t,t.readable&&t.pages>0){this.page=Math.min(Math.max(B(e),1),t.pages),this.scrollToPage=this.page>1,this.preloadPage(e,this.page+1);try{const i=await d.getProgress(e),s=Math.round(i.position);this.media.id===e&&s>=1&&s<=t.pages&&s!==this.page&&(this.page=s,this.scrollToPage=!0,this.preloadPage(e,s+1))}catch{}}}catch(t){if(this.media.id!==e)return;this.comic={readable:!1,pages:0,reason:t.message}}}preloadPage(e,t){var i;!((i=this.comic)!=null&&i.readable)||t<1||t>this.comic.pages||(new Image().src=d.pageURL(e,t))}goPage(e){var a,n;if(!((a=this.comic)!=null&&a.readable))return;const t=this.full??this.media,i=Math.min(Math.max(e,1),this.comic.pages);if(i===this.page)return;const s=Math.abs(i-this.page)===1;if(this.turnedTo(i),this.layout==="scroll"){const h=window.matchMedia("(prefers-reduced-motion: reduce)").matches;this.showPage(i,s&&!h?"smooth":"auto");return}this.preloadPage(t.id,i+1),this.fit==="width"&&((n=this.renderRoot.querySelector(".reader-stage"))==null||n.scrollIntoView({block:"start"}))}turnedTo(e){var i;const t=this.media.id;this.page=e,j(t,e),this.pageSave&&this.pageSave.id!==t&&this.flushPage(),window.clearTimeout((i=this.pageSave)==null?void 0:i.timer),this.pageSave={id:t,page:e,timer:window.setTimeout(()=>this.flushPage(),700)}}flushPage(){const e=this.pageSave;e&&(this.pageSave=null,window.clearTimeout(e.timer),d.setProgress(e.id,e.page).catch(()=>{}))}showPage(e,t){var i;this.goingUntil=performance.now()+(t==="smooth"?700:120),(i=this.renderRoot.querySelector(`.pages-run img[data-page="${e}"]`))==null||i.scrollIntoView({block:"start",behavior:t})}setFit(e){this.fit=e,W(e),this.scrollToPage=this.layout==="scroll"}setLayout(e){var t;this.layout=e,V(e),this.scrollToPage=e==="scroll",e==="single"&&((t=this.closest("main"))==null||t.scrollTo({top:0}))}setQueueOpen(e){this.queueOpen=e;try{localStorage.setItem(L,e?"1":"0")}catch{}}toggleSlideshow(){this.slideshowOn?this.stopSlideshow():(this.slideshowOn=!0,this.armSlide(),u(this.slideshow.shuffle?"Shuffling through.":"Playing through, in order."))}stopSlideshow(){window.clearTimeout(this.slideTimer),this.slideTimer=0,this.slideshowOn=!1}setSlideshow(e){this.slideshow=ae({...this.slideshow,...e}),this.slideshowOn&&this.armSlide()}armSlide(){window.clearTimeout(this.slideTimer),this.slideTimer=0,(this.full??this.media).kind!=="video"&&(this.slideTimer=window.setTimeout(()=>this.advanceSlide(),this.slideshow.dwellSec*1e3))}advanceSlide(){if(!this.slideshowOn)return;const e=oe(this.queue.map(t=>t.id),this.media.id,this.slideshow.shuffle);if(e==null){this.stopSlideshow(),u("That's the end of the run.");return}this.jumpTo(e)}renderSlideshow(e=""){const t=this.full??this.media;if(t.kind==="comic"||t.kind==="game"||this.queue.length<2)return l;const i=e||l;return o`
      <button slot=${i} class="dock-chip" aria-pressed=${this.slideshowOn?"true":"false"}
        title=${this.slideshowOn?"Stop the slideshow":"Play through from here: stills for a few seconds each, videos to their end"}
        @click=${()=>this.toggleSlideshow()}>${this.slideshowOn?"Stop slideshow":"Slideshow"}</button>
      ${this.slideshowOn||t.kind!=="video"?o`<button slot=${i} class="dock-chip square" aria-pressed=${this.slideshow.shuffle?"true":"false"} aria-label="Shuffle the slideshow"
              title=${this.slideshow.shuffle?"Shuffling: click for in order":"In order: click to shuffle"}
              @click=${()=>this.setSlideshow({shuffle:!this.slideshow.shuffle})}>
              <span aria-hidden="true" class="material-symbols-rounded">casino</span>${e?"Shuffle":l}
            </button>
            <label slot=${i} class="dwell">Stills for
              <select .value=${String(this.slideshow.dwellSec)} @change=${s=>this.setSlideshow({dwellSec:Number(s.target.value)})}>
                ${[3,5,8,12,20,30].map(s=>o`<option value=${s} ?selected=${s===this.slideshow.dwellSec}>${s}s</option>`)}
              </select>
            </label>`:l}
    `}get timelineMarks(){const t=((this.full??this.media).tags??[]).find(i=>i.id===this.activeTag);return[...((t==null?void 0:t.moments)??[]).map(i=>({at:i,label:t.name,soft:!0})),...this.bookmarks.map(i=>({at:i.position,label:i.label??""}))]}renderDock(e){var a;const t=o`<oppai-dock-nav compact active=${this.place}></oppai-dock-nav>`;if(e.kind==="video"){const n=this.queue.findIndex(h=>h.id===e.id);return o`<oppai-player-dock class="foot plays" .marks=${this.timelineMarks} .expected=${e.duration??0}
        .hasPrevious=${n>0} .hasNext=${n>=0&&n<this.queue.length-1}
        .queued=${this.upNext(e).length>1} .queueOpen=${this.queueOpen}
        @step=${h=>this.emitNavigate(h.detail)} @queue=${()=>this.setQueueOpen(!this.queueOpen)}>
        ${this.queueOpen?o`<div slot="queue">${this.renderStrip(e)}</div>`:l}
        <button slot="extra" class="dock-chip" aria-pressed=${this.watchWith?"true":"false"}
          title="She sees what is on screen and says something when it gets to her" @click=${()=>this.toggleWatchWith()}>Watch with Libby</button>
        <button slot="extra" class="dock-chip" title="Mark this moment (b)" ?disabled=${this.marking} @click=${()=>void this.markMoment()}>Mark this moment</button>
        ${this.renderSlideshow("extra")}
      </oppai-player-dock>`}if(e.kind==="comic"&&((a=this.comic)!=null&&a.readable)){const n=this.comic.pages,h=this.layout==="scroll";return o`<div class="dock foot pager">
        <button class="dock-chip square" title="Previous page" aria-label="Previous page" ?disabled=${this.page<=1} @click=${()=>this.goPage(this.page-1)}>
          <span aria-hidden="true" class="material-symbols-rounded">chevron_left</span></button>
        <input type="range" min="1" max=${n} .value=${String(this.page)} aria-label="Page"
          @input=${m=>this.goPage(Number(m.target.value))} />
        <span class="pages">${this.page} of ${n}</span>
        <button class="dock-chip square" title="Next page" aria-label="Next page" ?disabled=${this.page>=n} @click=${()=>this.goPage(this.page+1)}>
          <span aria-hidden="true" class="material-symbols-rounded">chevron_right</span></button>
        <button class="dock-chip words-only" @click=${()=>this.setFit(this.fit==="width"?"page":"width")}>${this.fit==="width"?"Fit the page":"Fit the width"}</button>
        <button class="dock-chip layout" aria-label=${h?"One page at a time":"All pages"} title=${h?"Show one page at a time, and turn them":"Show every page, one after another"}
          @click=${()=>this.setLayout(h?"single":"scroll")}><span class="words-only">${h?"One at a time":"All pages"}</span>
          <span aria-hidden="true" class="material-symbols-rounded icon-only">${h?"auto_stories":"view_day"}</span></button>
        <button class="dock-chip square about" title="About this comic" aria-label="About this comic"
          @click=${()=>{var m;return(m=this.renderRoot.querySelector(".side"))==null?void 0:m.scrollIntoView({block:"start"})}}>
          <span aria-hidden="true" class="material-symbols-rounded">info</span></button>
      </div>`}if(e.kind==="game")return o`<div class="dock foot short">${t}</div>`;const i=this.queue.findIndex(n=>n.id===e.id);if(this.queue.length<2)return l;const s=(n,h,m,U)=>o`<button class="dock-chip square"
      title=${m} aria-label=${m.replace(/ \(.*\)$/,"")} ?disabled=${U} @click=${()=>this.emitNavigate(n)}>
      <span aria-hidden="true" class="material-symbols-rounded">${h}</span></button>`;return o`<div class="dock foot pager stills">
      ${s(-1,"chevron_left","Previous (←)",i<=0)}
      ${this.renderSlideshow()}
      ${s(1,"chevron_right","Next (→)",i<0||i>=this.queue.length-1)}
    </div>`}async markMoment(){var a;const e=this.videoEl(),t=this.full??this.media,i=e?e.currentTime:0,s=(a=window.prompt(`Bookmark ${b(i)} of “${t.title}” as…`,""))==null?void 0:a.trim();if(s!==void 0){this.marking=!0;try{const n=await d.addBookmark(t.id,i,s);this.media.id===t.id&&(this.bookmarks=[...this.bookmarks,n].sort((h,m)=>h.position-m.position)),u(`Marked ${b(i)}.`)}catch(n){u(n.message,"error")}finally{this.marking=!1}}}async dropBookmark(e){try{await d.deleteBookmark(e.id),this.bookmarks=this.bookmarks.filter(t=>t.id!==e.id)}catch(t){u(t.message,"error")}}renderBookmarks(e){return e.kind!=="video"||this.bookmarks.length===0?l:o`
      <section><h3>Moments you marked</h3>
      <div class="moments">
        ${this.bookmarks.map(t=>o`
          <div class="moment">
            <button class="moment-open" title="Jump to ${b(t.position)}" @click=${()=>this.seekTo(t.position)}>
              <img src=${d.bookmarkThumbURL(t.id)} alt="" loading="lazy" @error=${i=>i.target.style.visibility="hidden"} />
              <span class="moment-label">${t.label||"Moment"}</span>
              <span class="moment-time">${b(t.position)}</span>
            </button>
            <button class="moment-drop" title="Remove this bookmark" aria-label=${`Remove the mark at ${b(t.position)}`} @click=${()=>void this.dropBookmark(t)}>
              <span class="material-symbols-rounded" style="font-size:18px;">close</span>
            </button>
          </div>`)}
      </div></section>
    `}saveProgress(e,t){const i=this.media.id;if(e<r.PROGRESS_FLOOR||t>0&&e>t*r.PROGRESS_DONE){d.clearProgress(i).catch(()=>{});return}d.setProgress(i,e).catch(()=>{})}videoEl(){var e;return((e=this.renderRoot)==null?void 0:e.querySelector("video"))??null}onComicKey(e){var i;if(!((i=this.comic)!=null&&i.readable))return;const t=this.closest("main");if(this.layout==="scroll"&&t){const s={ArrowDown:120,ArrowUp:-120}[e.key]??(this.fit==="width"?{" ":1,PageDown:1,PageUp:-1}[e.key]*t.clientHeight*.85:NaN);if(Number.isFinite(s)){e.preventDefault(),t.scrollBy({top:s});return}}switch(e.key){case"ArrowRight":case"PageDown":case" ":e.preventDefault(),this.goPage(this.page+1);break;case"ArrowLeft":case"PageUp":e.preventDefault(),this.goPage(this.page-1);break;case"Home":e.preventDefault(),this.goPage(1);break;case"End":e.preventDefault(),this.goPage(this.comic.pages);break}}emitNavigate(e){this.dispatchEvent(new CustomEvent("navigate",{detail:{dir:e},bubbles:!0,composed:!0}))}setupMediaSession(){const e=this.full??this.media;if(e.kind!=="video"||!("mediaSession"in navigator))return;const t=this.videoEl();if(!t)return;const i=navigator.mediaSession;try{i.metadata=new MediaMetadata({title:e.title,artist:"OppaiLib"})}catch{}const s=(a,n)=>{try{i.setActionHandler(a,n)}catch{}};s("play",()=>void t.play()),s("pause",()=>t.pause()),s("seekbackward",a=>{t.currentTime=Math.max(0,t.currentTime-(a.seekOffset??10))}),s("seekforward",a=>{t.currentTime=Math.min(t.duration||1/0,t.currentTime+(a.seekOffset??10))}),s("seekto",a=>{a.seekTime!=null&&(t.currentTime=a.seekTime)}),s("previoustrack",()=>this.emitNavigate(-1)),s("nexttrack",()=>this.emitNavigate(1))}clearMediaSession(){if(!("mediaSession"in navigator))return;const e=navigator.mediaSession,t=["play","pause","seekbackward","seekforward","seekto","previoustrack","nexttrack"];for(const i of t)try{e.setActionHandler(i,null)}catch{}e.metadata=null}toggleFav(){this.dispatchEvent(new CustomEvent("toggle-favorite",{bubbles:!0,composed:!0}))}async describe(){this.describing=!0;try{const e=await d.describe(this.media.id);this.full&&(this.full={...this.full,description:e.description}),this.dispatchEvent(new CustomEvent("changed",{bubbles:!0,composed:!0})),u("Described.","success")}catch(e){console.error("describe",e),u(`Describing failed: ${e.message}`,"error")}finally{this.describing=!1}}async retag(){this.tagging=!0;try{const e=await d.autotag(this.media.id);this.full&&(this.full={...this.full,tags:e.tags}),this.activeTag=null,this.dispatchEvent(new CustomEvent("changed",{bubbles:!0,composed:!0})),u(e.tags.length?`Tags refreshed — ${e.tags.length} found.`:"Tagging finished, but nothing cleared your confidence threshold.","success")}catch(e){console.error("autotag",e),u(`Auto-tagging failed: ${e.message}`,"error")}finally{this.tagging=!1}}hasTimeline(e){var i;const t=this.full??this.media;return t.kind==="video"&&!!t.duration&&!!((i=e.moments)!=null&&i.length)}toggleTagTimeline(e){this.hasTimeline(e)&&(this.activeTag=this.activeTag===e.id?null:e.id)}seekTo(e){const t=this.videoEl();t&&(t.currentTime=e,t.play())}renderTimeline(e){var s;if(e.kind!=="video"||!e.duration)return l;const t=(e.tags??[]).find(a=>a.id===this.activeTag);if(!((s=t==null?void 0:t.moments)!=null&&s.length))return l;const i=e.duration;return o`
      <div class="timeline">
        <div class="rail">
          ${t.moments.map(a=>o`<button
              class="marker"
              style="left:${Math.min(100,a/i*100)}%"
              title="Jump to ${y(a)}"
              aria-label="Jump to ${y(a)}"
              @click=${()=>this.seekTo(a)}
            ></button>`)}
        </div>
        <div class="rail-legend">
          <span class="material-symbols-rounded" style="font-size:16px;">auto_awesome</span>
          <span
            >“${t.name}” detected at ${t.moments.map(a=>y(a)).join(", ")} — click a
            marker to jump.</span
          >
        </div>
      </div>
    `}startEdit(){const e=this.full??this.media;this.editTitle=e.title,this.editNotes=e.notes??"",this.editDescription=e.description??"",this.editKind=e.kind,this.editTags=(e.tags??[]).map(t=>t.name),this.newTag="",this.editing=!0}removeEditTag(e){this.editTags=this.editTags.filter(t=>t!==e)}commitNewTag(){const e=this.newTag.trim();e&&!this.editTags.includes(e)&&(this.editTags=[...this.editTags,e]),this.newTag=""}onTagKeydown(e){(e.key==="Enter"||e.key===",")&&(e.preventDefault(),this.commitNewTag())}async saveEdit(){const e=this.full??this.media;this.commitNewTag();const t=(e.tags??[]).map(a=>a.name),i=this.editTags.filter(a=>!t.includes(a)),s=t.filter(a=>!this.editTags.includes(a));this.saving=!0;try{const a=await d.updateMedia(e.id,{title:this.editTitle,notes:this.editNotes,...this.editDescription!==(e.description??"")?{description:this.editDescription}:{},kind:this.editKind,addTags:i,removeTags:s});this.full=a,this.editing=!1,this.dispatchEvent(new CustomEvent("changed",{bubbles:!0,composed:!0}))}catch(a){console.error("save edit",a)}finally{this.saving=!1}}async doDelete(){const e=this.full??this.media;if(confirm(`Delete "${e.title}"? This cannot be undone.`))try{await d.deleteMedia(e.id);const t=E("libraryDelete");u(t.message,"success",{emotion:t.emotion,intensity:t.intensity}),this.dispatchEvent(new CustomEvent("deleted",{detail:{id:e.id},bubbles:!0,composed:!0}))}catch(t){console.error("delete",t)}}renderEdit(){const e=this.full??this.media;return o`
      <div class="edit">
        <div>
          <label>Title</label>
          <input
            .value=${this.editTitle}
            @input=${t=>this.editTitle=t.target.value}
          />
        </div>
        <div>
          <label>Type</label>
          <select
            .value=${this.editKind}
            @change=${t=>this.editKind=t.target.value}
          >
            ${K.map(t=>o`<option value=${t} ?selected=${t===this.editKind}>${k[t].label}</option>`)}
          </select>
        </div>
        <div>
          <label>Notes</label>
          <textarea
            .value=${this.editNotes}
            @input=${t=>this.editNotes=t.target.value}
          ></textarea>
        </div>
        ${e.kind!=="comic"&&e.kind!=="game"?o`<div>
              <label>Description</label>
              <textarea
                placeholder="What the picture shows — written by the vision model, or by you"
                .value=${this.editDescription}
                @input=${t=>this.editDescription=t.target.value}
              ></textarea>
            </div>`:l}
        <div>
          <label>Tags</label>
          <div class="tag-edit">
            ${this.editTags.map(t=>o`<span class="tag-pill"
                >${t}
                <button title="Remove" @click=${()=>this.removeEditTag(t)}>
                  <span class="material-symbols-rounded" style="font-size:16px;">close</span>
                </button></span
              >`)}
            <input
              class="tag-add"
              placeholder="Add tag…"
              .value=${this.newTag}
              @input=${t=>this.newTag=t.target.value}
              @keydown=${this.onTagKeydown}
              @blur=${()=>this.commitNewTag()}
            />
          </div>
        </div>
        ${(this.full??this.media).kind==="video"?this.renderPosterPicker():l}
        <div class="edit-actions">
          <button class="btn-primary" @click=${this.saveEdit} ?disabled=${this.saving}>
            <span class="material-symbols-rounded" style="font-size:20px;">save</span>
            ${this.saving?"Saving…":"Save"}
          </button>
          <button class="btn-outline" @click=${this.cancelEdit} ?disabled=${this.saving}>Cancel</button>
        </div>
      </div>
    `}async loadPosterFrames(){const e=this.full??this.media;if(!this.posterLoading){this.posterLoading=!0,this.posterError="";try{const t=await d.posterFrames(e.id);if((this.full??this.media).id!==e.id)return;this.posterFrames=t.frames}catch(t){this.posterError=t.message||"Couldn't read frames from this video."}finally{this.posterLoading=!1}}}async choosePoster(e){const t=this.full??this.media,i=this.posterFrames[e];if(!(!i||this.posterSaving>=0)){this.posterSaving=e,this.posterError="";try{await d.setPoster(t.id,i.at),this.posterChosen=e,this.posterVersion=Date.now();const s=E("save");u("New thumbnail set.","success",{emotion:s.emotion,intensity:s.intensity})}catch(s){this.posterError=s.message||"Couldn't set that frame as the thumbnail."}finally{this.posterSaving=-1}}}renderPosterPicker(){const e=this.full??this.media;return o`<div class="poster-picker">
      <label>Thumbnail</label>
      <div class="poster-head">
        <img
          class="poster-current"
          src=${`${d.thumbURL(e.id)}${this.posterVersion?`?v=${this.posterVersion}`:""}`}
          alt="Current thumbnail"
          @error=${t=>t.target.style.visibility="hidden"}
        />
        <div class="poster-copy">
          <span>Pick the frame this video shows in the library.</span>
          ${this.posterFrames.length?l:o`<button class="btn-outline" ?disabled=${this.posterLoading} @click=${()=>this.loadPosterFrames()}>
                ${this.posterLoading?"Reading frames…":"Choose a frame"}
              </button>`}
        </div>
      </div>
      ${this.posterError?o`<div class="poster-error" role="alert">${this.posterError}</div>`:l}
      ${this.posterFrames.length?o`<div class="poster-strip">
            ${this.posterFrames.map((t,i)=>o`<button
              class="poster-frame ${this.posterChosen===i?"on":""}"
              title=${`Use the frame at ${y(t.at)}`}
              ?disabled=${this.posterSaving>=0}
              @click=${()=>this.choosePoster(i)}
            >
              <img src=${t.image} alt="" loading="lazy" />
              <span class="poster-time">
                ${this.posterSaving===i?"Saving…":y(t.at)}
              </span>
            </button>`)}
          </div>`:l}
    </div>`}favIcon(){return o`<span
      class="material-symbols-rounded fill-icon"
      style="font-size:22px; color:${this.favorite?"var(--oppai-fav)":"var(--oppai-text)"};"
      >${this.favorite?"favorite":"favorite_border"}</span
    >`}render(){const e=this.full??this.media,t=d.streamURL(e.id),i=e.kind!=="game";return o`
      <div class="wrap ${i?"split":""}">
        ${this.renderStage(e,t)}
        ${this.renderTimeline(e)}
        ${e.kind==="image"?this.renderUpNext(e):l}
        ${e.kind==="game"?this.renderSimilar():o`<div class="side">${this.renderMeta(e)}${this.renderBookmarks(e)}${this.renderSimilar()}</div>`}
      </div>
      ${this.renderDock(e)}
      ${this.screenshot?o`<button class="shot-lightbox" aria-label="Close screenshot" @click=${()=>this.screenshot=""}>
            <img src=${this.screenshot} alt="Full-size game screenshot" />
          </button>`:l}
    `}renderUpNext(e){const t=this.renderStrip(e);return t===l?l:o`<div class="upnext">${t}</div>`}upNext(e){const t=this.queue.filter(i=>i.kind==="video"||i.kind==="image");return t.some(i=>i.id===e.id)||t.unshift(e),t}renderStrip(e){const t=this.upNext(e);return t.length<2?l:o`
        <div class="strip" role="group" aria-label="Next in this list">
          ${t.map(i=>o`
              <button
                class="strip-item ${i.id===e.id?"on":""} ${i.kind==="image"?"portrait":""}"
                title=${i.title}
                aria-current=${i.id===e.id}
                @click=${()=>this.jumpTo(i.id)}
              >
                ${P(i)?o`<img src=${d.thumbURL(i.id)} loading="lazy" alt=${i.title} />`:o`<span class="strip-blank" style="background:${x(i)};"></span>`}
                ${i.kind==="video"?o`<span class="strip-play material-symbols-rounded">play_circle</span>`:l}
              </button>
            `)}
        </div>
    `}renderSimilar(){if(!this.similar.length)return l;const e=this.similar;return o`
      <section>
        <h3>More like this</h3>
        <div class="alike">
          ${e.map(t=>o`
            <button
              class="strip-item"
              title=${t.title}
              aria-label=${t.title}
              @click=${()=>this.dispatchEvent(new CustomEvent("open-similar",{detail:{id:t.id,from:e},bubbles:!0,composed:!0}))}
            >
              ${P(t)?o`<img src=${d.thumbURL(t.id)} loading="lazy" alt=${t.title} />`:o`<span class="strip-blank" style="background:${x(t)};"></span>`}
              ${t.kind==="video"?o`<span class="strip-play material-symbols-rounded">play_circle</span>`:l}
            </button>`)}
        </div>
      </section>
    `}async showHerTheScreen(e){this.watchInFlight=!0,this.watchLast=Date.now();const t=this.media.id;try{const i=pe(e.videoWidth,e.videoHeight),s=document.createElement("canvas");s.width=i.width,s.height=i.height;const a=s.getContext("2d");if(!a)return;a.drawImage(e,0,0,i.width,i.height);const n=s.toDataURL("image/jpeg",.72),h=await d.libbyWatch({mediaId:t,position:e.currentTime,frame:n});if(!h.message||this.media.id!==t)return;this.watchLine=h.message.content,window.clearTimeout(this.watchLineTimer),this.watchLineTimer=window.setTimeout(()=>this.watchLine="",ne),h.conversationId&&window.dispatchEvent(new CustomEvent(H,{detail:{conversationId:h.conversationId,message:h.message,rev:h.rev}}))}catch{}finally{this.watchInFlight=!1}}toggleWatchWith(){this.watchWith=!this.watchWith,he(this.watchWith),this.watchLast=Date.now(),this.watchLine=this.watchWith?"ooh, what are we watching?":"",window.clearTimeout(this.watchLineTimer),this.watchWith&&(this.watchLineTimer=window.setTimeout(()=>this.watchLine="",3500))}jumpTo(e){e!==this.media.id&&this.dispatchEvent(new CustomEvent("jump",{detail:{id:e},bubbles:!0,composed:!0}))}renderStage(e,t){switch(e.kind){case"video":const i=e.width&&e.height?e.width/e.height:1.7777777777777777;return o`<div
          class="stage video-stage"
          style="--shape:${i.toFixed(4)};"
        >
          <video
            src=${t}
            poster=${e.hasThumb?d.thumbURL(e.id):l}
            ?controls=${this.bare}
            autoplay
            playsinline
            preload="metadata"
            @loadedmetadata=${this.onVideoReady}
            @timeupdate=${this.onVideoTime}
            @pause=${this.flushProgress}
            @ended=${this.onVideoEnded}
          ></video>
          ${this.watchLine?o`<div class="watch-line" role="status"><strong>Libby</strong> ${this.watchLine}</div>`:l}
        </div>`;case"gif":case"image":return o`<div class="stage-fit">
          <img src=${t} alt=${e.title} />
        </div>`;case"comic":return this.renderComic(e);case"game":return this.renderGame(e,t);default:return l}}renderComic(e){return o`
      <div class="reader">
        ${this.comic===null?o`<div class="reader-fallback" style="background:${x(e)};">
              <span class="mono" style="color:#fff;">OPENING…</span>
            </div>`:this.comic.readable?this.renderReader(e,this.comic):this.renderComicFallback(e,this.comic)}
      </div>
    `}renderRun(e,t){const i=e.width&&e.height?e.width/e.height:.7;return Y(e.id,o`<div class="pages-run ${this.fit==="width"?"fit-width":"fit-page"}">
      ${Array.from({length:t.pages},(s,a)=>o`<img loading="lazy" data-page=${a+1} style=${`--r:${i.toFixed(4)}`}
        src=${d.pageURL(e.id,a+1)} alt=${`Page ${a+1} of ${e.title}`}
        @load=${n=>{const h=n.currentTarget,m=h.naturalWidth/h.naturalHeight;m>0&&(h.style.setProperty("--r",m.toFixed(4)),h.classList.toggle("long",m<.4))}} />`)}
    </div>`)}renderReader(e,t){if(this.layout==="scroll")return this.renderRun(e,t);const i=this.page<=1,s=this.page>=t.pages;return o`
      <div class="reader-stage">
        <img
          class="page-img ${this.fit==="width"?"fit-width":"fit-page"}"
          src=${d.pageURL(e.id,this.page)}
          alt="Page ${this.page} of ${e.title}"
        />
        <button
          class="turn prev"
          title="Previous page"
          ?disabled=${i}
          @click=${()=>this.goPage(this.page-1)}
        >
          ${i?l:o`<span class="material-symbols-rounded" style="font-size:28px;">chevron_left</span>`}
        </button>
        <button
          class="turn next"
          title="Next page"
          ?disabled=${s}
          @click=${()=>this.goPage(this.page+1)}
        >
          ${s?l:o`<span class="material-symbols-rounded" style="font-size:28px;">chevron_right</span>`}
        </button>
      </div>

    `}renderComicFallback(e,t){return o`
      <div class="reader-fallback" style="background:${x(e)};">
        <span class="material-symbols-rounded" style="font-size:40px; color:#fff;">auto_stories</span>
        <span class="mono" style="color:#fff;">CAN'T READ IN APP</span>
        <span style="font-size:12px; color:rgba(255,255,255,0.75);">
          ${t.reason??"Unsupported archive."} Only .cbz / .zip comics can be paged through here.
        </span>
        <a href=${d.streamURL(e.id)} download style="color:#fff; font-size:12px; font-weight:600; margin-top:6px;"
          >Download the file</a
        >
      </div>
    `}renderGame(e,t){var s,a;const i=e.download?this.hostOf(e.download):"";return o`
      <div class="game">
        <div class="game-cover" style="background:${x(e)};">
          ${e.hasThumb?o`<img
                src=${d.thumbURL(e.id)}
                alt=${e.title}
                style="width:100%; height:100%; object-fit:cover;"
              />`:o`<span class="material-symbols-rounded" style="font-size:48px; color:#fff;">sports_esports</span>`}
        </div>
        <div style="flex:1; min-width:260px; padding-top:8px;">
          <div class="meta-head">
            <h2 class="meta-title">${e.title}</h2>
          </div>
          <div class="acts" style="margin:10px 0 14px; max-width:420px;">${this.renderActions(!1)}</div>
          ${this.editing?this.renderEdit():o`
                <div class="sub">${k.game.label.replace(/s$/,"")}</div>
                <div class="actions">
                  ${this.play?o`<button class="btn-primary" @click=${()=>this.playing=!0}>
                        <span class="material-symbols-rounded fill-icon" style="font-size:20px;">play_arrow</span>
                        Play in browser
                      </button>`:l}
                  ${e.download?o`<a class="btn-primary" href=${e.download} target="_blank" rel="noreferrer">
                        <span class="material-symbols-rounded fill-icon" style="font-size:20px;">open_in_new</span>
                        ${i?`Get it on ${i}`:"Get it"}
                      </a>`:o`<a class="btn-primary" href=${t} download>
                        <span class="material-symbols-rounded fill-icon" style="font-size:20px;">download</span>
                        Download
                      </a>`}
                  ${(s=e.launchy)!=null&&s.installed&&((a=this.launchy)!=null&&a.connected)?z(this.launchy,e.id)&&w(this.launchy,"stop")?o`<button class="btn-primary" ?disabled=${this.pcBusy==="stop"} title="Close it on your PC"
                          @click=${()=>{confirm(`Close ${e.title||"this game"} on the PC? Anything unsaved in it is lost.`)&&this.pcRequest("stop",{action:"stop",gameId:e.id},"Closed it on the PC.")}}>
                          <span class="material-symbols-rounded fill-icon" style="font-size:20px;">stop_circle</span>
                          ${this.pcBusy==="stop"?"Closing…":"Close on PC"}
                        </button>`:o`<button class="btn-primary" ?disabled=${!!this.launching} title="Start it in Launchy on your PC"
                          @click=${()=>void this.launchOnPC(e.id)}>
                          <span class="material-symbols-rounded fill-icon" style="font-size:20px;">${this.launching?"hourglass_top":"play_arrow"}</span>
                          ${this.launching?"Starting…":z(this.launchy,e.id)?"Running on PC":"Launch on PC"}
                        </button>`:l}
                  <button class="btn-outline" @click=${this.toggleFav}>
                    <span
                      class="material-symbols-rounded"
                      style="font-size:20px; color:${this.favorite?"var(--oppai-fav)":"var(--oppai-text)"};"
                      >${this.favorite?"favorite":"favorite_border"}</span
                    >
                    Favorite
                  </button>
                </div>
                ${this.playing?this.renderPlayer(e):l}
                ${this.renderRemote(e)}
                ${this.renderLaunchy(e)}
                ${e.description?o`<p class="desc described">${e.description}</p>`:l}
                ${e.notes?o`<p class="desc">${e.notes}</p>`:e.description?l:o`<p class="desc">A title from your library.</p>`}
                ${this.renderTags(e)}
                ${this.renderSaves(e)}
                ${e.gallery&&e.gallery.length?o`<div class="shots">
                      ${e.gallery.map(n=>o`<button
                        class="shot"
                        title="Open full-size screenshot"
                        @click=${()=>this.screenshot=d.proxyURL(n)}
                      ><img loading="lazy" src=${d.proxyURL(n)} alt="screenshot" /></button>`)}
                    </div>`:l}
                <div class="section-label">User gallery</div>
                <div class="shots">
                  ${this.userGallery.map(n=>o`<div class="shot user-shot">
                    ${n.kind==="video"?o`<video controls preload="metadata" src=${d.streamURL(n.id)}></video>`:o`<button class="shot" title="Open full-size upload"
                          @click=${()=>this.screenshot=d.streamURL(n.id)}>
                          <img loading="lazy" src=${d.thumbURL(n.id)} alt=${n.title} />
                        </button>`}
                    <button class="remove-shot" title="Remove from game gallery"
                      @click=${()=>void this.removeGameGallery(e.id,n.id)}>×</button>
                  </div>`)}
                </div>
                <label class="btn-outline gallery-upload">
                  <span class="material-symbols-rounded">add_photo_alternate</span>
                  ${this.galleryUploading?"Uploading…":"Add photos or videos"}
                  <input type="file" accept="image/*,video/*" multiple hidden ?disabled=${this.galleryUploading}
                    @change=${n=>void this.uploadGameGallery(n,e.id)} />
                </label>
                ${e.source?o`<div class="meta-note">
                      Source:
                      <a href=${e.source} target="_blank" rel="noreferrer" style="color:var(--oppai-primary-bright);">link</a>
                    </div>`:l}
              `}
        </div>
      </div>
    `}renderPlayer(e){const t=this.play;if(!t)return l;const i=t.mode==="embed"&&t.embedUrl;return o`
      <div class="play-stage">
        <button class="play-close" title="Stop playing" @click=${()=>this.playing=!1}>×</button>
        ${i?o`<iframe
              src=${t.embedUrl}
              title=${e.title}
              allow="fullscreen; gamepad; autoplay; cross-origin-isolated"
              sandbox="allow-scripts allow-same-origin allow-pointer-lock allow-popups"
              referrerpolicy="no-referrer"
            ></iframe>`:o`<iframe
              src=${d.gamePlayURL(e.id)}
              title=${e.title}
              allow="fullscreen; gamepad; autoplay"
              sandbox="allow-scripts allow-pointer-lock allow-popups"
            ></iframe>`}
      </div>
      <p class="play-note">
        ${i?o`Streaming from itch.io — this game has no downloadable build, so it
              isn't stored in your library and needs a connection to play.`:o`Running sandboxed, so the game can't reach the rest of your library —
              which also means it can't save to browser storage. Back its saves up below.`}
      </p>
    `}renderSaves(e){return o`
      <div class="section-label">Save files</div>
      ${this.saves.length?o`<div class="saves">
            ${this.saves.map(t=>o`<div class="save-row">
                <span class="save-name" title=${t.label}>${t.label}</span>
                <span class="save-meta">${Q(t.size)} · ${S(t.createdAt)}</span>
                ${e.launchy&&w(this.launchy,"saves")?o`<button class="save-act" title="Restore this save into the game on your PC"
                      ?disabled=${this.pcBusy===`restore:${t.id}`}
                      @click=${()=>{confirm(`Restore "${t.label}" into ${e.title||"the game"} on the PC? Save files there with the same names are overwritten.`)&&this.pcRequest(`restore:${t.id}`,{action:"restore-save",gameId:e.id,saveId:t.id},"Restored it on the PC.")}}>
                      <span class="material-symbols-rounded" style="font-size:20px;">${this.pcBusy===`restore:${t.id}`?"hourglass_empty":"history"}</span>
                    </button>`:l}
                <a class="save-act" title="Download this save" href=${d.gameSaveURL(e.id,t.id)} download>
                  <span class="material-symbols-rounded" style="font-size:20px;">download</span>
                </a>
                <button class="save-act" title="Delete this save"
                  @click=${()=>void this.deleteSave(e.id,t.id)}>
                  <span class="material-symbols-rounded" style="font-size:20px;">delete</span>
                </button>
              </div>`)}
          </div>`:o`<div class="save-empty">No saves backed up yet.</div>`}
      ${this.saveError?o`<div class="save-error">${this.saveError}</div>`:l}
      <label class="btn-outline gallery-upload">
        <span class="material-symbols-rounded">backup</span>
        ${this.saveUploading?"Uploading…":"Back up a save"}
        <input type="file" multiple hidden ?disabled=${this.saveUploading}
          @change=${t=>void this.uploadSave(t,e.id)} />
      </label>
      ${e.launchy&&w(this.launchy,"saves")?o`<button class="btn-outline gallery-upload" ?disabled=${this.pcBusy==="backup"}
            title="Zip the game's save folder on the PC and keep it here"
            @click=${()=>void this.pcRequest("backup",{action:"backup-saves",gameId:e.id},"Backed the saves up from the PC.")}>
            <span class="material-symbols-rounded">cloud_upload</span>
            ${this.pcBusy==="backup"?"Backing up…":"Back up from the PC"}
          </button>`:l}
    `}renderRemote(e){const t=e.remote;return t?o`
      <div class="remote ${t.hasUpdate?"update":""}">
        <div class="remote-head">
          <span class="material-symbols-rounded" style="font-size:18px; color:${t.hasUpdate?"var(--oppai-accent)":"inherit"};"
            >${t.hasUpdate?"new_releases":"check_circle"}</span>
          ${t.hasUpdate?o`<b>Update available:</b> ${t.knownVersion||"your version"} → ${t.latestVersion}`:o`<b>${t.knownVersion||t.latestVersion||"Version unknown"}</b> on ${t.label}${t.checkedAt?o` · checked ${S(t.checkedAt)}`:l}`}
          <div class="remote-acts">
            <button class="icon-round" title="Check for a new version" ?disabled=${this.checking} @click=${()=>void this.checkRemote(e.id)}>
              <span class="material-symbols-rounded" style="font-size:20px; color:var(--oppai-text-dim);">${this.checking?"hourglass_empty":"update"}</span>
            </button>
            ${t.hasUpdate?o`<button class="icon-round" title="I have this version now" @click=${()=>void this.acknowledgeRemote(e.id)}>
                  <span class="material-symbols-rounded" style="font-size:20px; color:var(--oppai-text-dim);">done</span>
                </button>`:l}
            <button class="icon-round" title="Where to get it" ?disabled=${this.sourcesLoading} @click=${()=>void this.loadSources(e.id)}>
              <span class="material-symbols-rounded" style="font-size:20px; color:var(--oppai-text-dim);">${this.sourcesLoading?"hourglass_empty":"download"}</span>
            </button>
          </div>
        </div>
        ${t.hasUpdate&&t.changelog?o`<div class="log">${t.changelog}</div>`:l}
        ${this.sources?this.sources.degraded?o`<div class="log">${this.sources.reason||"The page could not be read just now."} — <a href=${t.url} target="_blank" rel="noreferrer" style="color:var(--oppai-primary-bright);">open it yourself</a>.</div>`:o`<div class="srcs">
                ${this.sources.sources.map(i=>o`<a class="src" href=${i.url} target="_blank" rel="noreferrer" title=${i.url}>
                  <span class="material-symbols-rounded" style="font-size:16px;">open_in_new</span>${i.label}
                </a>${w(this.launchy,"download")?o`<button class="src" title="Open this download in the browser on your PC — Launchy picks the file up and installs it"
                      ?disabled=${this.pcBusy===`download:${i.id}`}
                      @click=${()=>void this.pcRequest(`download:${i.id}`,{action:"download",gameId:e.id,source:i},"Started the download on the PC.")}>
                      <span class="material-symbols-rounded" style="font-size:16px;">download</span>${this.pcBusy===`download:${i.id}`?"Opening…":"on PC"}
                    </button>`:l}`)}
                ${this.sources.sources.length?l:this.sources.signedIn?o`<span>No downloads are listed on the page.</span>`:o`<span>${t.label} hides its download links from guests — sign in on the Games tab to see them.</span>`}
              </div>`:l}
      </div>
    `:l}renderLaunchy(e){var s,a;const t=e.launchy;if(!t)return l;const i=t.playSeconds>=3600?`${(t.playSeconds/3600).toFixed(1)} h`:`${Math.round(t.playSeconds/60)} min`;return o`
      <div class="remote">
        <div class="remote-head">
          <span class="material-symbols-rounded" style="font-size:18px;">${(s=this.launchy)!=null&&s.connected?"cloud_done":"cloud_off"}</span>
          <b>${(a=this.launchy)!=null&&a.connected?"Launchy is connected":"Launchy is offline"}</b>
          <span>· ${t.installed?"installed on the PC":"in Launchy, not installed"}${t.version?` · v${t.version}`:""}</span>
        </div>
        <div style="margin-top:6px;">
          <span class="pc-stat"><span class="material-symbols-rounded" style="font-size:16px;">history</span>${i} played</span>
          <span class="pc-stat"><span class="material-symbols-rounded" style="font-size:16px;">play_circle</span>${t.launchCount} launches</span>
          ${t.lastPlayed?o`<span class="pc-stat">last played ${S(t.lastPlayed)}</span>`:l}
        </div>
      </div>
    `}hostOf(e){try{return new URL(e).hostname.replace(/^www\./,"")}catch{return""}}renderActions(e=!0){var t;return o`
      <button class="icon-round" title=${this.favorite?"Remove from favourites":"Add to favourites"}
        aria-label="Favourite" aria-pressed=${this.favorite?"true":"false"} @click=${this.toggleFav}>${this.favIcon()}</button>
      <button class="wide" @click=${i=>this.dispatchEvent(new CustomEvent("add-to-collection",{detail:{id:this.media.id,x:i.clientX,y:i.clientY},bubbles:!0,composed:!0}))}>Add to collection</button>
      ${e?o`<button class="icon-round" title="Auto-tag" @click=${this.retag} ?disabled=${this.tagging}>
            <span class="material-symbols-rounded" style="font-size:22px; color:var(--oppai-text-dim);"
              >${this.tagging?"hourglass_empty":"auto_awesome"}</span
            >
          </button>`:l}
      ${e&&this.media.kind!=="comic"&&this.media.kind!=="game"?o`<button class="icon-round" title=${(t=this.full)!=null&&t.description?"Describe again with the vision model":"Describe with the vision model"}
            @click=${this.describe} ?disabled=${this.describing}>
            <span class="material-symbols-rounded" style="font-size:22px; color:var(--oppai-text-dim);"
              >${this.describing?"hourglass_empty":"description"}</span
            >
          </button>`:l}
      ${J(this.media)?o`<button class="icon-round" title="Edit in the studio — regenerate it with its own settings"
            @click=${()=>this.dispatchEvent(new CustomEvent("edit-in-studio",{detail:{id:this.media.id},bubbles:!0,composed:!0}))}>
            <span class="material-symbols-rounded" style="font-size:22px; color:var(--oppai-text-dim);">brush</span>
          </button>`:l}
      <button class="icon-round" title="Edit" @click=${()=>this.startEdit()}>
        <span class="material-symbols-rounded" style="font-size:22px; color:var(--oppai-text-dim);">edit</span>
      </button>
      <button class="icon-round" title="Delete" @click=${this.doDelete}>
        <span class="material-symbols-rounded" style="font-size:22px; color:var(--oppai-error, #f2b8b5);">delete</span>
      </button>
    `}renderMeta(e){const t=k[e.kind];return o`
      <div class="meta">
        <div class="acts">${this.renderActions()}</div>
        ${this.editing?this.renderEdit():o`
              <h2 class="meta-title" style="margin-top:16px;">${e.title}</h2>
              <div class="chips">
                <span class="chip chip-accent">${X(e)||t.label}</span>
                <span class="chip chip-muted">${t.typeLabel}</span>
              </div>
              ${this.renderTags(e)}
              ${e.description?o`<p class="desc described" style="margin-top:16px;" title="What the vision model saw">${e.description}</p>`:l}
              ${e.notes?o`<p class="desc" style="margin-top:16px;">${e.notes}</p>`:l}
              ${e.source?o`<div class="meta-note">
                    Source:
                    <a href=${e.source} target="_blank" rel="noreferrer" style="color:var(--oppai-primary-bright);">link</a>
                  </div>`:l}
            `}
      </div>
    `}renderTags(e){const t=[...e.tags??[]].sort((s,a)=>$(a)-$(s));if(t.length===0)return o`<div class="meta-note" style="margin-top:14px;">
        No tags yet. The sparkle button above reads them off the picture.
      </div>`;const i=t.some(s=>this.hasTimeline(s));return o`
      <div class="chips">
        ${t.map(s=>this.renderTagChip(s))}
      </div>
      ${i&&this.activeTag==null?o`<div class="meta-note" style="margin-top:10px;">
            Tap a ✨ tag to see where it appears in this video.
          </div>`:l}
    `}renderTagChip(e){const t=$(e),i=t<1,s=i?`${Math.max(1,Math.round(t*100))}%`:"",a=`${e.category}${e.source?" · "+e.source:""}${i?` · in about ${s} of the sampled frames`:""}`;if(!this.hasTimeline(e))return o`<span class="chip chip-muted" title=${a}>${e.name}${i?o`<span class="chip-share">${s}</span>`:l}</span>`;const n=this.activeTag===e.id,h=e.moments.length;return o`<button
      class="chip ${n?"on":"chip-muted"}"
      title="${a} · seen at ${h} point${h===1?"":"s"}"
      aria-pressed=${n}
      @click=${()=>this.toggleTagTimeline(e)}
    >
      <span class="material-symbols-rounded" style="font-size:14px;">auto_awesome</span>
      ${e.name}${i?o`<span class="chip-share">${s}</span>`:l}
    </button>`}};r.styles=[R,Z,C,_`
      /* A container, so the details go beside the picture by the width the viewer
         actually has rather than by the window's. */
      :host {
        display: flex;
        flex-direction: column;
        min-height: 100%;
        container-type: inline-size;
        /* What is left between the header and the dock. The dock says how tall it is. */
        --dock-h: 60px;
        --stage-h: calc(100dvh - 72px - var(--dock-h) - 34px);
        --stage-bg: var(--md-sys-color-surface-container-lowest);
      }
      :host(.thin) { --dock-h: 48px; }
      /* The one place the light scheme keeps a dark ground: a picture is judged against
         what is round it, and a bright wall washes every one of them out. */
      .stage-fit, .video-stage { --stage-bg: #2C140E; }
      .wrap {
        width: 100%;
        flex: 1;
        animation: oppai-fade-in 0.25s var(--oppai-ease-standard) both;
      }
      .wrap:not(.split) { max-width: 1240px; margin: 0 auto; padding: 0 16px; box-sizing: border-box; }
      @container (min-width: 980px) {
        .wrap.split {
          display: grid;
          grid-template-columns: minmax(0, 1fr) clamp(300px, 24%, 420px);
          column-gap: 28px;
          align-items: start;
        }
        .wrap.split > * { grid-column: 1; }
        /* Already beside it. */
        .foot .about { display: none; }
        .wrap.split > .side {
          grid-column: 2;
          grid-row: 1 / span 8;
          position: sticky;
          top: 0;
          max-height: var(--stage-h);
          overflow-y: auto;
          scrollbar-width: thin;
          padding: 2px 20px 12px 0;
        }
      }
      /* The viewer's dock: the timeline for a video, the pages of a comic, or only the
         way round the app. It ends the column and stays at the foot while it scrolls. */
      .foot {
        position: sticky;
        bottom: max(12px, calc(env(safe-area-inset-bottom) + 8px));
        z-index: 5;
        width: min(1080px, calc(100% - 32px));
        margin: 12px auto max(12px, env(safe-area-inset-bottom));
      }
      /* A comic's, on one thin line like a video's. */
      .foot.pager { padding: 4px; gap: 2px; border-radius: 14px; flex-wrap: nowrap; }
      .foot.pager input { margin: 0 8px; }
      .foot.pager .dock-chip { height: 40px; border-radius: 10px; background: none; font-size: 14px; }
      .foot.pager .dock-chip:hover:not(:disabled) { background: var(--oppai-dock-hover); }
      .foot.pager .square { width: 40px; }
      .foot.pager .pages { font-size: 14px; }
      .foot.pager .icon-only { display: none; }
      .foot.pager.stills { width: fit-content; max-width: calc(100% - 20px); }
      .foot.pager.stills select { height: 36px; border-radius: 9px; font-size: 14px; }
      .foot.pager.stills .dwell { font-size: 14px; padding: 0 2px 0 8px; }
      .foot.pager.stills [aria-pressed="true"] { background: var(--oppai-dock-on); }
      /* What the player keeps behind its last button: a list, one to a line. */
      .foot [slot="extra"].dock-chip { height: 42px; justify-content: flex-start; border-radius: 10px; }
      .foot.short { width: fit-content; max-width: calc(100% - 32px); }
      .foot input[type="range"] { flex: 1; min-width: 90px; accent-color: var(--oppai-dock-on); }
      .foot .pages { padding: 0 8px; font-size: 16px; font-weight: 600; white-space: nowrap; font-variant-numeric: tabular-nums; }
      .foot .square { width: 44px; padding: 0; }
      .foot .dwell { display: inline-flex; align-items: center; gap: 8px; padding: 0 8px; font-size: 15px; font-weight: 500; white-space: nowrap; }
      .foot select {
        height: 44px;
        padding: 0 8px;
        border: 0;
        border-radius: 12px;
        background: var(--oppai-field);
        color: var(--oppai-field-ink);
        font: inherit;
        font-weight: 600;
      }
      .round-btn,
      .icon-round,
      .btn-primary,
      .btn-outline {
        transition: transform 0.18s var(--oppai-ease-spring), filter 0.15s ease,
          background 0.2s ease;
      }
      .round-btn:hover:not([disabled]),
      .icon-round:hover,
      .btn-outline:hover {
        transform: translateY(-1px);
        filter: brightness(1.08);
      }
      .btn-primary:hover {
        transform: translateY(-1px);
        filter: brightness(1.05);
      }
      .btn-primary:active,
      .btn-outline:active,
      .icon-round:active {
        transform: scale(0.96);
      }
      .stage { overflow: hidden; position: relative; }
      .stage video {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: contain;
        cursor: pointer;
      }
      .video-stage { height: var(--stage-h); min-height: 240px; background: var(--stage-bg); }
      /* What she said while watching, over the bottom of the picture like a caption. */
      .watch-line { position: absolute; left: 50%; bottom: 24px; transform: translateX(-50%); max-width: min(80%, 560px);
        padding: 10px 16px; border-radius: 14px; background: var(--oppai-pic-veil); color: var(--oppai-on-pic); font-size: 16px; line-height: 1.35;
        pointer-events: none; animation: watch-rise .25s ease both; }
      .watch-line strong { color: #E7CEB4; margin-right: 4px; }
      @keyframes watch-rise { from { opacity: 0; transform: translate(-50%, 8px); } to { opacity: 1; transform: translate(-50%, 0); } }
      /* Photos and GIFs are laid out around the image rather than inside a fixed
         frame: the picture keeps its own aspect ratio and the container shrinks
         to it, so nothing is letterboxed and no filler bars are drawn. */
      .stage-fit {
        display: flex;
        align-items: center;
        justify-content: center;
        height: var(--stage-h);
        min-height: 280px;
        background: var(--stage-bg);
      }
      /* Contained, not drawn at its own size: a small picture was a postage stamp in
         the corner of a big screen, and this is a screen for looking at pictures. */
      .stage-fit img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: contain;
        /* A hold opens the app's menu on the picture (long-press.ts); the
           browser's own save-image callout would sit on top of it. */
        -webkit-touch-callout: none;
        -webkit-user-select: none;
        user-select: none;
      }
      .placeholder {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        gap: 8px;
        color: #fff;
      }
      .mono {
        font: 600 12px ui-monospace, monospace;
        color: var(--oppai-text-dim);
        letter-spacing: 1px;
      }

      /* Comic reader */
      .reader {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
        container-type: inline-size;
      }
      /* Every page, one after another. Each is as wide and tall as it will be before it has
         loaded, by --r, the first page's shape until its own is known: without that, all of
         them are nothing tall, are all on screen at once, and are all fetched at once. */
      .pages-run { width: 100%; display: flex; flex-direction: column; align-items: center; gap: 8px; }
      .pages-run img {
        display: block;
        aspect-ratio: var(--r);
        background: var(--oppai-surface);
      }
      .pages-run.fit-page img:not(.long) { height: min(var(--stage-h), calc(100cqw / var(--r))); }
      .pages-run.fit-width img, .pages-run img.long { width: min(100%, 1000px); height: auto; }
      .pages-run.fit-width { gap: 4px; }
      .reader-stage {
        position: relative;
        width: 100%;
        display: flex;
        justify-content: center;
        min-height: 240px;
      }
      .page-img {
        display: block;
        width: auto;
        height: auto;
      }
      .page-img.fit-page {
        max-width: 100%;
        max-height: var(--stage-h);
      }
      .page-img.fit-width {
        width: 100%;
        max-width: 1000px;
      }
      /* Click the left/right of the page to turn it, like any reader. The zones
         sit over the image and only show their chevron on hover. */
      .turn {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 30%;
        border: none;
        background: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.18s ease;
      }
      .turn:hover:not([disabled]) {
        opacity: 1;
      }
      .turn[disabled] {
        cursor: default;
      }
      .turn.prev {
        left: 0;
        justify-content: flex-start;
      }
      .turn.next {
        right: 0;
        justify-content: flex-end;
      }
      .turn span {
        background: rgba(0, 0, 0, 0.45);
        border-radius: 50%;
        padding: 8px;
        color: #fff;
      }
      .reader-fallback {
        width: 340px;
        max-width: 60vw;
        aspect-ratio: 2 / 3;
        border-radius: 16px;
        margin: 0 auto;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        gap: 8px;
        text-align: center;
        padding: 0 20px;
      }
      .round-btn {
        width: 44px;
        height: 44px;
        border-radius: 22px;
        background: var(--oppai-surface-2);
        border: none;
        color: var(--oppai-text);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        flex-shrink: 0;
      }
      .game {
        display: flex;
        gap: 32px;
        flex-wrap: wrap;
      }
      .game-cover {
        width: 260px;
        aspect-ratio: 3 / 4;
        border-radius: 20px;
        overflow: hidden;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .game h2 {
        font-size: 26px;
        font-weight: 500;
        margin: 0 0 8px;
      }
      .sub {
        font-size: 13px;
        color: var(--oppai-text-muted);
        margin-bottom: 18px;
      }
      .actions {
        display: flex;
        gap: 12px;
        margin-bottom: 20px;
        flex-wrap: wrap;
      }
      .btn-primary {
        height: 44px;
        padding: 0 24px;
        border-radius: 22px;
        background: var(--oppai-primary);
        color: var(--oppai-on-primary);
        border: none;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 8px;
        text-decoration: none;
      }
      .btn-outline {
        height: 44px;
        padding: 0 20px;
        border-radius: 22px;
        background: none;
        color: var(--oppai-text);
        border: 1px solid var(--oppai-border-strong);
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .desc {
        font-size: 14px;
        line-height: 1.6;
        color: var(--oppai-text-dim);
        max-width: 640px;
      }
      /* The vision model's prose, set off from a hand-written note by a rule. */
      .desc.described {
        border-left: 3px solid var(--oppai-primary);
        padding-left: 12px;
        color: var(--oppai-text);
      }
      .meta-head {
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .meta-title {
        font-size: 21px;
        font-weight: 600;
        letter-spacing: -0.015em;
        line-height: 1.25;
        margin: 0;
        flex: 1;
        overflow-wrap: anywhere;
      }
      .icon-round {
        width: 40px;
        height: 40px;
        border-radius: 12px;
        background: var(--oppai-surface-2);
        border: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      .icon-round.lit { background: var(--oppai-primary); color: var(--oppai-on-primary); }
      .acts { display: flex; flex-wrap: wrap; gap: 6px; }
      .acts .icon-round { width: 44px; height: 44px; }
      .acts .wide {
        flex: 1 1 150px;
        height: 44px;
        border: 0;
        border-radius: 12px;
        background: var(--oppai-surface-2);
        color: var(--oppai-text);
        font: inherit;
        font-size: 15px;
        font-weight: 600;
        cursor: pointer;
        max-width: 280px;
      }
      .acts .wide:hover, .icon-round:hover:not(.lit) { background: var(--oppai-nav-hover); }
      .side { display: grid; gap: 22px; align-content: start; }
      .side h3 { margin: 0 0 8px; font-size: 18px; font-weight: 600; letter-spacing: -0.01em; }
      .chips {
        display: flex;
        gap: 8px;
        margin-top: 14px;
        flex-wrap: wrap;
      }
      .chip {
        font-size: 14px;
        font-weight: 600;
        padding: 8px 12px;
        border-radius: 10px;
      }
      .chip-accent {
        background: var(--oppai-selected);
        color: var(--oppai-primary-bright);
      }
      .chip-muted {
        background: var(--oppai-surface-2);
        color: var(--oppai-text-dim);
      }
      /* How much of a clip a tag describes, when it is less than all of it. */
      .chip-share {
        margin-left: 6px;
        font-size: 10px;
        font-weight: 600;
        opacity: 0.7;
        letter-spacing: 0.02em;
      }
      /* A tag whose detections can be shown on the timeline. */
      button.chip {
        border: none;
        font: inherit;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        transition: background 0.18s ease, color 0.18s ease, transform 0.18s var(--oppai-ease-spring);
      }
      button.chip:hover {
        transform: translateY(-1px);
      }
      button.chip.on {
        background: var(--oppai-primary);
        color: var(--oppai-on-primary);
      }

      /* The moments you marked: a frame, its name and when. */
      .moments { display: grid; gap: 4px; }
      .moment { display: flex; align-items: center; gap: 4px; }
      .moment-open {
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 0 8px 0 0;
        border: 0;
        background: none;
        color: inherit;
        font: inherit;
        font-size: 15px;
        text-align: left;
        cursor: pointer;
      }
      .moment-open:hover { background: var(--oppai-nav-hover); }
      .moment-open img { width: 84px; height: 48px; flex-shrink: 0; object-fit: cover; background: #2C140E; }
      .moment-label { flex: 1; min-width: 0; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .moment-time { color: var(--oppai-text-muted); font-variant-numeric: tabular-nums; }
      .moment-drop {
        width: 32px;
        height: 44px;
        padding: 0;
        border: 0;
        border-radius: 8px;
        background: none;
        color: var(--oppai-text-muted);
        display: grid;
        place-items: center;
        cursor: pointer;
      }
      .moment-drop:hover { color: var(--oppai-text); background: var(--oppai-nav-hover); }

      /* Timeline of AI detections for the selected tag. */
      .timeline {
        margin: 12px 12px 0;
        animation: oppai-fade-in 0.3s var(--oppai-ease-standard) both;
      }
      .rail {
        position: relative;
        height: 22px;
        border-radius: 11px;
        background: var(--oppai-surface-2);
        overflow: hidden;
      }
      .marker {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 8px;
        margin-left: -4px; /* centre the marker on its timestamp */
        padding: 0;
        border: none;
        border-radius: 4px;
        background: var(--oppai-primary);
        cursor: pointer;
        transition: transform 0.15s var(--oppai-ease-spring), filter 0.15s ease;
      }
      .marker:hover,
      .marker:focus-visible {
        transform: scaleX(1.6);
        filter: brightness(1.2);
        outline: none;
      }
      .rail-legend {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        color: var(--oppai-text-muted);
        margin-top: 8px;
      }
      .meta-note {
        font-size: 14px;
        color: var(--oppai-text-muted);
        margin-top: 12px;
      }

      /* Edit form */
      .edit {
        margin-top: 20px;
        display: flex;
        flex-direction: column;
        gap: 14px;
        max-width: 560px;
      }
      .edit label {
        font-size: 12px;
        font-weight: 600;
        color: var(--oppai-text-dim);
        display: block;
        margin-bottom: 6px;
      }
      .edit input,
      .edit textarea,
      .edit select {
        width: 100%;
        box-sizing: border-box;
        background: var(--oppai-surface-2);
        border: 1px solid var(--oppai-border-strong);
        border-radius: 12px;
        color: var(--oppai-text);
        font: inherit;
        font-size: 14px;
        padding: 10px 12px;
        outline: none;
      }
      .edit input:focus,
      .edit textarea:focus,
      .edit select:focus {
        border-color: var(--oppai-primary);
      }
      .edit textarea {
        resize: vertical;
        min-height: 72px;
      }
      .tag-edit {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        align-items: center;
      }
      .tag-pill {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        background: var(--oppai-surface-2);
        color: var(--oppai-text-dim);
        border-radius: 14px;
        padding: 6px 8px 6px 12px;
        font-size: 12px;
        font-weight: 500;
      }
      .tag-pill button {
        background: none;
        border: none;
        color: var(--oppai-text-muted);
        cursor: pointer;
        display: flex;
        padding: 0;
      }
      .tag-add {
        flex: 1;
        min-width: 120px;
      }
      .edit-actions {
        display: flex;
        gap: 10px;
        margin-top: 4px;
      }
      /* Poster picker: the current thumbnail, and a horizontal strip of candidate
         frames laid out in time order so it reads as a timeline you scrub. */
      .poster-picker {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .poster-head {
        display: flex;
        gap: 12px;
        align-items: center;
      }
      .poster-current {
        width: 108px;
        aspect-ratio: 16 / 9;
        object-fit: cover;
        border-radius: 8px;
        background: var(--oppai-surface-2, rgba(255, 255, 255, 0.05));
      }
      .poster-copy {
        display: flex;
        flex-direction: column;
        gap: 8px;
        align-items: flex-start;
        font-size: 13px;
        color: var(--oppai-text-muted);
      }
      .poster-error {
        font-size: 12px;
        color: var(--oppai-danger, #ff6b6b);
      }
      .poster-strip {
        display: flex;
        gap: 8px;
        overflow-x: auto;
        padding-bottom: 6px;
        scroll-snap-type: x proximity;
      }
      .poster-frame {
        flex: 0 0 auto;
        position: relative;
        width: 132px;
        padding: 0;
        border: 2px solid transparent;
        border-radius: 10px;
        overflow: hidden;
        background: none;
        cursor: pointer;
        scroll-snap-align: start;
        transition: border-color 0.12s;
      }
      .poster-frame:hover:not(:disabled) { border-color: var(--oppai-border-strong); }
      .poster-frame.on { border-color: var(--oppai-accent); }
      .poster-frame:disabled { cursor: default; opacity: 0.6; }
      .poster-frame img {
        display: block;
        width: 100%;
        aspect-ratio: 16 / 9;
        object-fit: cover;
      }
      /* The timestamp sits on the frame: it is what tells you where in the video you
         are looking, and a strip of unlabelled stills is a guessing game. */
      .poster-time {
        position: absolute;
        right: 4px;
        bottom: 4px;
        background: rgba(0, 0, 0, 0.66);
        color: #fff;
        font-size: 11px;
        padding: 1px 5px;
        border-radius: 5px;
      }
      /* "Up next": the rest of the queue as a strip under the stage. */
      .upnext {
        margin: 12px 12px 0;
      }
      .strip {
        display: flex;
        gap: 4px;
        overflow-x: auto;
        scroll-snap-type: x proximity;
        scrollbar-width: none;
      }
      .strip::-webkit-scrollbar { display: none; }
      .strip-item {
        position: relative;
        flex: 0 0 auto;
        height: 56px;
        aspect-ratio: 16 / 10;
        border: 3px solid transparent;
        overflow: hidden;
        padding: 0;
        background: var(--oppai-surface-2) padding-box;
        cursor: pointer;
        scroll-snap-align: start;
        transition: transform 0.18s var(--oppai-ease-spring), border-color 0.18s ease;
      }
      .strip-item.portrait { aspect-ratio: 4 / 5; }
      /* More like this, in the column beside: three across. */
      .alike { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; }
      .alike .strip-item { height: auto; width: 100%; aspect-ratio: 4 / 3; border: 0; }
      .alike .strip-item img { opacity: 1; }
      .strip-item:focus-visible, .moment-open:focus-visible, .acts button:focus-visible { outline: 3px solid var(--oppai-primary); outline-offset: 2px; }
      .strip-item.on {
        border-color: var(--oppai-primary);
      }
      .strip-item:not(.on) img { opacity: 0.72; transition: opacity 0.15s ease; }
      .strip-item:hover img { opacity: 1; }
      .strip-item img,
      .strip-blank {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .strip-play {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        font-size: 22px;
        color: #fff;
        text-shadow: 0 0 8px rgba(0, 0, 0, 0.8);
      }
      /* On the bar, the one playing is picked out in the bar's ink. */
      .foot .strip-item.on { border-color: var(--oppai-dock-ink); }
      /* Above a phone the stage is as tall as the window, and the strip starts a scroll
         below it: level with the dock, it was half hidden behind it. */
      @media (min-width: 701px) {
        .upnext { margin-top: calc(var(--dock-h) + 34px); }
      }
      /* On a phone the picture is as wide as the screen and as tall as it is, rather
         than centred in a tall box that is mostly letterbox, and the dock is a few short rows. */
      @media (max-width: 700px) {
        :host { --dock-h: 60px; }
        :host(.thin) { --dock-h: 48px; }
        :host(.plays) { --dock-h: 80px; }
        .foot.pager .words-only { display: none; }
        .foot.pager .icon-only { display: inline; }
        .foot.pager .layout { width: 40px; padding: 0; }
        .foot.pager input { min-width: 60px; }
        .stage-fit { height: auto; min-height: 0; background: none; }
        .stage-fit img { height: auto; max-height: 72vh; }
        .video-stage { height: auto; min-height: 0; aspect-ratio: var(--shape, 16 / 9); max-height: 66vh; }
        .side { padding: 14px 14px 0; }
        .foot:not(.stills) { width: calc(100% - 20px); max-width: none; }
        .foot { bottom: calc(env(safe-area-inset-bottom) + 10px); }
        .foot.dock { justify-content: center; }
      }
      /* Held sideways there is room for the film and nothing else: the browser's own
         controls stand in for the dock, which would cover a third of the picture.
         The strip goes too; the queue is still there to swipe through. */
      @media (orientation: landscape) and (max-height: 500px) {
        .upnext { display: none; }
        .foot.plays { display: none; }
        .video-stage { height: calc(100dvh - 60px); max-height: none; }
      }

      /* Game gallery */
      .shots {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
        gap: 10px;
        margin-top: 18px;
        max-width: 640px;
      }
      .shot {
        border: 0;
        padding: 0;
        background: none;
        cursor: zoom-in;
      }
      .shots img {
        width: 100%;
        aspect-ratio: 16 / 9;
        object-fit: cover;
        border-radius: 10px;
        background: var(--oppai-surface-2);
      }
      .shot-lightbox {
        position: fixed;
        inset: 0;
        z-index: 100;
        display: grid;
        place-items: center;
        padding: 24px;
        border: 0;
        background: rgba(0, 0, 0, 0.92);
        cursor: zoom-out;
      }
      .shot-lightbox img {
        display: block;
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
      }
      .gallery-upload { margin-top:12px; display:inline-flex; align-items:center; gap:6px; cursor:pointer; }
      .user-shot { position:relative; }
      .user-shot video { width:100%; height:100%; object-fit:cover; background:#000; }
      .remove-shot { position:absolute; right:4px; top:4px; border:0; border-radius:50%; color:#fff;
        background:rgba(0,0,0,.7); width:26px; height:26px; cursor:pointer; }

      /* Save files */
      .saves { margin-top:10px; max-width:640px; display:flex; flex-direction:column; gap:6px; }
      .save-row {
        display:flex; align-items:center; gap:10px;
        padding:8px 10px; border-radius:10px; background:var(--oppai-surface-2);
      }
      .save-name { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
      .save-meta { color:var(--oppai-text-dim); font-size:12px; white-space:nowrap; }
      .save-act {
        border:0; background:none; cursor:pointer; color:var(--oppai-text-dim);
        display:inline-flex; align-items:center; padding:4px; border-radius:8px;
      }
      .save-act:hover { color:var(--oppai-text); background:rgba(255,255,255,.08); }
      .save-empty { color:var(--oppai-text-dim); font-size:13px; margin-top:8px; }
      .save-error { color:var(--oppai-danger, #ff6b6b); font-size:13px; margin-top:8px; }

      /* Where the game came from, and the PC it lives on. */
      .remote {
        margin: 4px 0 18px; padding: 12px 14px; border-radius: 14px; max-width: 640px;
        background: var(--oppai-surface-1); border: 1px solid var(--oppai-border, rgba(255,255,255,.08));
        font-size: 13px; color: var(--oppai-text-dim);
      }
      .remote.update { border-color: var(--oppai-accent); }
      .remote-head { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
      .remote-head b { color: var(--oppai-text); font-weight: 500; }
      .remote-acts { margin-left: auto; display: flex; gap: 4px; }
      .remote .log { white-space: pre-wrap; margin-top: 8px; max-height: 160px; overflow: auto; font-size: 12px; }
      .remote .srcs { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
      .remote .src {
        display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 10px;
        background: var(--oppai-surface-2); color: var(--oppai-text); text-decoration: none; font-size: 12px;
        border: 1px solid var(--oppai-border-strong);
      }
      .remote .src:hover { background: var(--oppai-nav-hover); }
      /* "on PC" beside a link: the same chip, as a button. */
      .remote button.src { font: inherit; font-size: 12px; cursor: pointer; }
      .remote button.src[disabled] { opacity: 0.6; cursor: default; }
      .pc-stat { display: inline-flex; align-items: center; gap: 4px; margin-right: 12px; }

      /* HTML5 game player */
      .play-stage {
        position:relative; margin-top:14px; width:100%; max-width:960px;
        aspect-ratio:16 / 9; border-radius:12px; overflow:hidden;
        background:#000; border:1px solid var(--oppai-surface-2);
      }
      .play-stage iframe { width:100%; height:100%; border:0; display:block; background:#000; }
      .play-close {
        position:absolute; right:8px; top:8px; z-index:2;
        border:0; border-radius:50%; width:32px; height:32px; cursor:pointer;
        color:#fff; background:rgba(0,0,0,.75);
      }
      .play-note { color:var(--oppai-text-dim); font-size:12px; margin-top:6px; max-width:640px; }
    `];r.PROGRESS_INTERVAL=10;r.PROGRESS_FLOOR=15;r.PROGRESS_DONE=.97;c([v({attribute:!1})],r.prototype,"media",2);c([v({type:Boolean})],r.prototype,"favorite",2);c([v({attribute:!1})],r.prototype,"place",2);c([v({attribute:!1})],r.prototype,"queue",2);c([v({type:Number})],r.prototype,"startAt",2);c([p()],r.prototype,"full",2);c([p()],r.prototype,"bookmarks",2);c([p()],r.prototype,"similar",2);c([p()],r.prototype,"marking",2);c([p()],r.prototype,"slideshow",2);c([p()],r.prototype,"slideshowOn",2);c([p()],r.prototype,"activeTag",2);c([p()],r.prototype,"tagging",2);c([p()],r.prototype,"editing",2);c([p()],r.prototype,"saving",2);c([p()],r.prototype,"editTitle",2);c([p()],r.prototype,"editNotes",2);c([p()],r.prototype,"editDescription",2);c([p()],r.prototype,"describing",2);c([p()],r.prototype,"editKind",2);c([p()],r.prototype,"editTags",2);c([p()],r.prototype,"newTag",2);c([p()],r.prototype,"screenshot",2);c([p()],r.prototype,"watchWith",2);c([p()],r.prototype,"watchLine",2);c([p()],r.prototype,"userGallery",2);c([p()],r.prototype,"galleryUploading",2);c([p()],r.prototype,"saves",2);c([p()],r.prototype,"saveUploading",2);c([p()],r.prototype,"saveError",2);c([p()],r.prototype,"play",2);c([p()],r.prototype,"playing",2);c([p()],r.prototype,"launchy",2);c([p()],r.prototype,"launching",2);c([p()],r.prototype,"pcBusy",2);c([p()],r.prototype,"checking",2);c([p()],r.prototype,"sources",2);c([p()],r.prototype,"sourcesLoading",2);c([p()],r.prototype,"posterFrames",2);c([p()],r.prototype,"posterLoading",2);c([p()],r.prototype,"posterSaving",2);c([p()],r.prototype,"posterChosen",2);c([p()],r.prototype,"posterError",2);c([p()],r.prototype,"posterVersion",2);c([p()],r.prototype,"comic",2);c([p()],r.prototype,"page",2);c([p()],r.prototype,"fit",2);c([p()],r.prototype,"layout",2);c([p()],r.prototype,"queueOpen",2);c([p()],r.prototype,"bare",2);r=c([M("oppai-viewer")],r);function $(e){return e.weight&&e.weight>0?Math.min(1,e.weight):1}function S(e){return e?new Date(e*1e3).toLocaleString(void 0,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}):""}export{r as OppaiViewer,J as studioEditable};
