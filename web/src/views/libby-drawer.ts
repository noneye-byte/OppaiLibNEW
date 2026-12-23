import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import {
  api, type ChatCharacter, type ChatMessage, type StoredChatMessage, type ChatProfile, type ChatStatus, type ChatViewingItem,
  type LibbyAction, type LibbyAttachment, type LibbyLink, type Media, type SourceItem,
} from "../api.js";
import { iconStyles, motionStyles } from "../theme.js";
import {
  DEFAULT_LIBBY_PFP, libbyHidden, loadLibbyOutfit,
  normalizeEmotion, normalizeIntensity, type LibbyEmotion,
} from "../libby.js";
import { applyProgression, getIntensity, setIntensity } from "../libby-meter.js";
import { libbyHeatDelta, libbyOnBrowse, libbyReply } from "../libby-voice.js";
import {
  ActionApprovals, actionCardStyles, attachmentStyles, linkChipStyles, renderActionCards,
  renderAttachments, renderLinkChips, requestOpenMedia,
} from "../chat-links.js";
import { libbyMotion } from "../libby-motion.js";
import { KIND_META, type Kind } from "../media-meta.js";
import { isStageDirection, picturesOf } from "../libby-turn.js";

/**
 * Browsing together, from wherever you already are.
 *
 * This used to have a twin: a standalone Together screen that rendered its own copy of
 * the library with her beside it. Two entrances to one idea, and the copy was the weaker
 * half — this drawer opens over the *real* grid, with the real filters and the real
 * selection, so there is nothing to keep in sync. The screen is gone and this is the
 * single way in.
 *
 * The former screen was a place you go: a shelf with her beside it. This is the same
 * conversation as a drawer that pulls out over whatever you are already doing — the
 * grid, a video, the image studio — so "look at this with me" stops being a section
 * you navigate to and becomes something available wherever you happen to be.
 *
 * The shell tells it what is on screen (`items`, `focused`, `where`), and it tells the
 * shell when she points at something (the shared OPEN_MEDIA_EVENT). It reacts on its
 * own when the focused item changes while the drawer is open — that is the whole
 * premise, that opening something *is* the message — and stays quiet when it is shut,
 * because a mascot narrating a closed drawer is a mascot talking to nobody.
 *
 * Nothing said here is written to the chat workspace, for two reasons: a running
 * commentary is not correspondence anyone wants filed, and the Chat screen owns that
 * document. The mood meter *is* shared — it is per-session, not per-screen.
 */

interface Remark {
  id: string;
  role: "user" | "assistant";
  content: string;
  at: number;
  links?: LibbyLink[];
  attachments?: LibbyAttachment[];
  actions?: LibbyAction[];
  /** Pictures she took while you browsed, by chat image id. */
  images?: string[];
  /** Libby's pose when she sent this line, so each message owns its expressive
      sprite instead of borrowing a static character pfp. */
  emotion?: LibbyEmotion;
  intensity?: number;
}

const newID = () => {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID().replaceAll("-", "");
  return [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, "0")).join("");
};

/** How many on-screen items travel with a turn. The server caps this too. */
const VIEWING_WINDOW = 16;

/** Whether the drawer starts open, per-device like the rest of Libby's presentation. */
const OPEN_KEY = "oppai_libby_drawer";

const MODES = [
  { id: "sweet", label: "sweet" },
  { id: "playful", label: "playful" },
  { id: "bold", label: "bold" },
  { id: "horny", label: "horny" },
] as const;

@customElement("oppai-libby-drawer")
export class OppaiLibbyDrawer extends LitElement {
  /** What is on screen right now, most relevant first. The shell decides what that
      means for the section the user is in. */
  @property({ attribute: false }) items: Media[] = [];
  /** The one item the user is actually looking at, when there is one. */
  @property({ attribute: false }) focused: Media | null = null;
  /** Where the open video is, asked at send time so it is *this* moment. Null when
      nothing playable is on stage. Set by the shell, which owns the viewer. */
  @property({ attribute: false }) playback: (() => { position: number; duration: number; paused: boolean } | null) | null = null;
  /** Outside-site tiles in frame. Kept separate because they do not have local media
      ids and must never masquerade as downloaded library records. */
  @property({ attribute: false }) externalItems: SourceItem[] = [];
  @property({ attribute: false }) externalFocused: SourceItem | null = null;
  /** Where they are, in words she can use — "their videos", "the image studio". */
  @property() where = "their library";
  /** Set while a screen owns the conversation itself (the Chat and Together views),
      so she is not running two conversations at the user in parallel. */
  @property({ type: Boolean }) suppressed = false;
  /** Over a studio, whose dock is taller than the others. */
  @property({ type: Boolean, reflect: true }) studio = false;
  /** Over a video, whose dock has the timeline on a row of its own. */
  @property({ type: Boolean, reflect: true }) player = false;
  /** Under a menu that opens where the handle is, as the wall's own does on a phone. */
  @property({ type: Boolean, reflect: true }) covered = false;

  @state() private open = localStorage.getItem(OPEN_KEY) === "1";
  @state() private characters: ChatCharacter[] = [];
  @state() private profile: ChatProfile | null = null;
  @state() private characterID = "libby";
  @state() private status: ChatStatus | null = null;
  @state() private remarks: Remark[] = [];
  @state() private draft = "";
  @state() private busy = false;
  @state() private notice = "";
  @state() private noticeError = false;
  @state() private mode = "playful";
  @state() private emotion: LibbyEmotion = "happy";
  @state() private intensity = getIntensity();
  /** Set once the character list has been fetched, so the first open does it once. */
  private loaded = false;
  /** Fractional heat behind the displayed tier; see applyProgression. */
  private progress = getIntensity();
  /** The last item she was told about, so a re-render with the same focus does not
      make her say something twice. */
  private remarkedOn: string | null = null;

  /** Which of her offers have been decided this session; see ActionApprovals. */
  private approvals = new ActionApprovals(() => this.requestUpdate());

  static styles = [iconStyles, motionStyles, linkChipStyles, attachmentStyles, actionCardStyles, libbyMotion, css`
    :host { position: fixed; inset: 0 0 0 auto; z-index: 60; pointer-events: none; display: block; }

    /* The handle, the drawer's only permanent footprint: a square button in the corner,
       level with the dock where there is room beside the widest one (the studios'), and
       just above it where there is not. It was a tab halfway up the right edge, which is
       where the wall's months and the studio's panels are now. */
    .handle {
      position: absolute;
      right: 18px;
      bottom: calc(26px + env(safe-area-inset-bottom));
      pointer-events: auto;
      display: grid;
      place-items: center;
      width: 52px;
      height: 52px;
      padding: 0;
      border: 0;
      border-radius: 14px;
      background: var(--oppai-primary-container, #713c2d);
      color: var(--md-sys-color-on-primary-container, #f8ecdf);
      cursor: pointer;
      box-shadow: 0 8px 24px rgba(20, 8, 5, 0.42);
    }
    .handle:hover { filter: brightness(1.12); }
    .handle:focus-visible { outline: 3px solid var(--oppai-primary); outline-offset: 2px; }
    .handle .material-symbols-rounded { font-size: 24px; }
    @media (max-width: 1340px) {
      .handle { right: 12px; bottom: calc(var(--oppai-dock-clear, 112px) + env(safe-area-inset-bottom)); }
      /* The studios' dock is two rows tall, and as tall again on a phone. There the
         header has the room: four short words, and the handle at the end of them. */
      :host([studio]) .handle, :host([player]) .handle { bottom: calc(176px + env(safe-area-inset-bottom)); }
    }
    @media (max-width: 900px) {
      :host([studio]) .handle { top: calc(8px + env(safe-area-inset-top)); bottom: auto; width: 44px; height: 44px; box-shadow: none; }
    }

    :host([covered]) .handle { display: none; }

    .panel {
      position: absolute;
      right: 0; top: 0; bottom: 0;
      width: min(420px, 100vw);
      pointer-events: auto;
      display: flex;
      flex-direction: column;
      gap: 0;
      padding: 0;
      box-sizing: border-box;
      background: var(--oppai-surface, #17120e);
      border-left: 1px solid var(--oppai-surface-2, rgba(255,255,255,.08));
      box-shadow: -8px 0 28px rgba(0, 0, 0, .45);
    }
    @media (prefers-reduced-motion: no-preference) {
      .panel { animation: drawer-in .18s ease-out; }
    }
    @keyframes drawer-in { from { transform: translateX(16px); opacity: 0; } }

    /* A name, a flat avatar-led log, and a composer fixed at the foot. */
    .head {
      min-height: 68px; flex: 0 0 auto; display: flex; align-items: center; gap: 8px;
      padding: max(0px, env(safe-area-inset-top)) 12px 0 16px;
    }
    .head .who { font-size: 20px; font-weight: 600; letter-spacing: -.015em; flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .head select, .head button {
      background: var(--oppai-surface-2, rgba(255,255,255,.06)); color: inherit; border: 0;
      border-radius: 10px; min-height: 40px; padding: 6px 10px; font: inherit; font-size: 14px; cursor: pointer;
    }
    .watching {
      flex: 0 0 auto; padding: 0 16px 8px; font-size: 14px; color: var(--oppai-text-muted);
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    }
    .log { flex: 1; min-height: 0; overflow: auto; padding: 10px 0 18px; }
    .remark {
      display: grid; grid-template-columns: 50px minmax(0,1fr); align-items: start;
      padding: 7px 16px 7px 12px; font-size: 15px; line-height: 1.42;
    }
    .remark:hover { background: color-mix(in srgb, currentColor 4%, transparent); }
    .remark-avatar {
      width: 40px; height: 40px; border-radius: 50%; overflow: hidden; display: grid;
      place-items: center; background: var(--oppai-surface-2, rgba(255,255,255,.07));
      font-size: 12px; font-weight: 750; color: var(--oppai-primary-bright, #ffb877);
    }
    .remark-avatar img { width: 100%; height: 100%; display: block; object-fit: cover; object-position: top center; }
    .remark-body { min-width: 0; }
    .remark-meta { display: flex; align-items: baseline; gap: 7px; min-width: 0; margin-bottom: 1px; }
    .remark-author { font-weight: 600; color: var(--oppai-primary-bright, #ffb877); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .remark.from-user .remark-author { color: inherit; }
    .remark-time { color: var(--oppai-text-muted); font-size: 13px; white-space: nowrap; }
    .remark .said { display: block; white-space: pre-wrap; overflow-wrap: anywhere; }
    .remark-picture { display: block; max-width: 100%; max-height: 280px; border-radius: 10px; margin-top: 6px; object-fit: contain; }
    .thinking { margin: 5px 14px 5px 58px; opacity: .6; font-size: 13px; font-style: italic; }
    .notice { margin: 4px 16px; font-size: 13px; opacity: .8; }
    .notice.error { color: var(--oppai-danger, #ff6b6b); opacity: 1; }

    .actions { display: flex; gap: 7px; flex-wrap: wrap; padding: 7px 12px 0; }
    .actions button { flex: 1; min-width: 110px; min-height: 40px; border: 0;
      background: var(--oppai-surface-2, rgba(255,255,255,.08)); color: inherit; border-radius: 10px; padding: 8px 10px; font: inherit; font-size: 14px; font-weight: 500; cursor: pointer; }
    .actions button:hover:not(:disabled) { background: var(--oppai-primary); color: var(--oppai-on-primary); }
    .actions button:disabled { opacity: .4; cursor: default; }

    .say {
      display: flex; gap: 8px; align-items: flex-end; padding: 8px 12px max(10px, env(safe-area-inset-bottom));
      background: var(--oppai-surface, #17120e);
    }
    .say textarea { flex: 1; resize: none; background: var(--oppai-surface-2, rgba(255,255,255,.06)); color: inherit;
      border: 0; border-radius: 12px; padding: 11px 13px; font: inherit; font-size: 15px; max-height: 110px; }
    .icon-btn { border: 0; background: var(--oppai-surface-2, rgba(255,255,255,.06)); color: inherit; border-radius: 12px;
      padding: 9px; cursor: pointer; display: grid; place-items: center; }
    .icon-btn:hover { background: var(--oppai-primary-container, #3b2411); color: var(--oppai-primary-bright, #ffb877); }
    .icon-btn:disabled { opacity: .4; cursor: default; }
    @media (max-width: 600px) {
      .panel { width: 100vw; }
      :host(:not([studio])) .handle { width: 46px; height: 46px; bottom: calc(150px + env(safe-area-inset-bottom)); }
      :host([player]) .handle { bottom: calc(230px + env(safe-area-inset-bottom)); }
    }
  `];

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener("oppai-libby-pref", this.onPref);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener("oppai-libby-pref", this.onPref);
  }

  private onPref = () => this.requestUpdate();

  updated(changed: Map<string, unknown>) {
    if (!changed.has("focused") && !changed.has("externalFocused")) return;
    // She reacts to what you opened, but only while she is out and only when the model
    // can actually answer. A closed drawer that quietly racks up commentary would spend
    // the user's GPU on text nobody asked for and nobody will read.
    // The same three conditions render() draws nothing under. A hidden drawer that
    // still asked for turns would spend the user's GPU on commentary they have said
    // they do not want to see.
    const focused = this.externalFocused ?? this.focused;
    if (!this.open || this.suppressed || libbyHidden() || !focused) return;
    const key = `${this.externalFocused ? "external" : "library"}:${focused.id}`;
    if (key === this.remarkedOn) return;
    this.remarkedOn = key;
    // An outside title is untrusted catalogue text. It already travels in the fenced
    // viewing block, so never splice it into a user-role instruction here.
    const prompt = this.externalFocused
      ? "(I have just opened the focused item from Browse. Say what you think of it.)"
      : `(I have just opened "${focused.title}". Say what you think of it.)`;
    void this.ask("", prompt);
  }

  private async load() {
    if (this.loaded) return;
    this.loaded = true;
    try {
      const workspace = await api.chatWorkspace();
      this.profile = workspace.profile ?? null;
      // Browsing together is the library, and the library is Libby's: a card character
      // is a SillyTavern card with no part in it, so it is not offered here.
      this.characters = (workspace.characters ?? []).filter((character) => character?.id === "libby");
      if (!this.characters.some((character) => character.id === this.characterID)) {
        this.characterID = this.characters[0]?.id ?? "libby";
      }
      const character = this.character;
      if (character?.defaultMode && MODES.some((mode) => mode.id === character.defaultMode)) {
        this.mode = character.defaultMode;
      }
    } catch (error) {
      this.say((error as Error).message || "Couldn't load your characters.", true);
    }
    try { this.status = await api.chatStatus(); } catch { /* The first turn reports it. */ }
    if (!this.remarks.length) {
      this.push({ role: "assistant", content: libbyOnBrowse({}, { intensity: this.intensity }).message });
    }
  }

  private get character(): ChatCharacter | undefined {
    return this.characters.find((character) => character.id === this.characterID);
  }

  private toggle() {
    this.open = !this.open;
    try { localStorage.setItem(OPEN_KEY, this.open ? "1" : "0"); } catch { /* private mode */ }
    if (this.open) void this.load();
  }

  private say(message: string, error = false) {
    this.notice = message;
    this.noticeError = error;
    if (!error) window.setTimeout(() => { if (this.notice === message) this.notice = ""; }, 4000);
  }

  private push(remark: Omit<Remark, "id" | "at">) {
    const posed = remark.role === "assistant"
      ? { emotion: remark.emotion ?? this.emotion, intensity: remark.intensity ?? this.intensity }
      : {};
    this.remarks = [...this.remarks, { ...remark, ...posed, id: newID(), at: Date.now() }].slice(-60);
    void this.scrollLog();
  }

  private async scrollLog() {
    await this.updateComplete;
    const log = this.renderRoot.querySelector(".log");
    if (log) log.scrollTop = log.scrollHeight;
  }

  /** What is on screen, as ids: the focused item first, then the rest of what the
      shell handed down. Titles and tags are read server-side from these. */
  private viewing() {
    const ids = this.items.slice(0, VIEWING_WINDOW).map((item) => item.id);
    const external = this.externalItems
      .filter((item) => item.id !== this.externalFocused?.id)
      .slice(0, VIEWING_WINDOW)
      .map(toViewingItem);
    const play = this.focused?.kind === "video" ? this.playback?.() : null;
    return {
      focusId: this.focused?.id,
      ids,
      external,
      focusExternal: this.externalFocused ? toViewingItem(this.externalFocused) : undefined,
      section: this.where,
      position: play?.position || undefined,
      duration: play?.duration || undefined,
      paused: play?.paused || undefined,
    };
  }

  /** Asks for one turn and appends it. Mirrors the Together screen's `ask`, including
      the local-voice fallback when no model is loaded. */
  private async ask(spoken: string, prompt?: string) {
    const character = this.character;
    if (!character || this.busy) return;
    this.busy = true;
    const heat = applyProgression(this.progress, libbyHeatDelta(spoken || prompt || "", this.mode));
    try {
      if (!this.status?.enabled && (this.status?.configured || this.status?.modelBackend)) {
        try { this.status = await api.chatStatus(); } catch { /* The branch below still answers. */ }
      }
      if (!this.status?.enabled) {
        const item = this.externalFocused ?? this.focused;
        const tags = item
          ? this.externalFocused
            ? this.externalFocused.tags ?? []
            : (this.focused?.tags ?? []).map((tag) => tag.name)
          : [];
        const line = spoken
          ? libbyReply(spoken, this.mode, this.emotion, heat.intensity, false)
          : libbyOnBrowse({ kind: item?.kind, tags }, { intensity: heat.intensity });
        this.applyMood(line.emotion, heat.progress, line.intensity);
        this.push({ role: "assistant", content: line.message });
        return;
      }
      // An ephemeral turn: her whole self, her tools and what is on screen, with the
      // drawer's recent lines as the conversation — and nothing filed, since a running
      // commentary is not correspondence. The open-item prompt is a cue, not something
      // put in your mouth. See libby_turn.go.
      const history: ChatMessage[] = this.remarks.map(({ role, content }) => ({ role, content }));
      let failure = "";
      await api.libbyTurn({
        conversationId: "", ephemeral: true, characterId: character.id, mode: this.mode,
        emotion: this.emotion, intensity: this.intensity, history, cue: prompt || undefined,
        viewing: this.viewing(), outfit: character.id === "libby" ? (loadLibbyOutfit() || undefined) : undefined,
      }, (event) => {
        const data = event.data ?? {};
        if (event.event === "message") {
          const said = data.message as StoredChatMessage | undefined;
          if (!said || said.role !== "assistant" || said.thought) return;
          this.push({
            role: "assistant", content: isStageDirection(said.content) ? "" : said.content,
            links: said.links, attachments: said.attachments, actions: said.actions, images: picturesOf(said),
          });
        } else if (event.event === "state") {
          const heat = normalizeIntensity(Number(data.intensity) || this.intensity);
          this.applyMood(normalizeEmotion(String(data.emotion ?? this.emotion)), heat, heat);
        } else if (event.event === "error") {
          failure = String(data.message ?? "She didn't answer.");
        }
      });
      if (failure) this.say(failure, true);
    } catch (error) {
      this.say((error as Error).message || "She didn't answer.", true);
    } finally {
      this.busy = false;
    }
  }

  private applyMood(emotion: LibbyEmotion, progress: number, intensity: number) {
    this.emotion = emotion;
    this.progress = progress;
    this.intensity = setIntensity(intensity);
  }

  private send() {
    const spoken = this.draft.trim();
    if (!spoken || this.busy) return;
    this.draft = "";
    this.push({ role: "user", content: spoken });
    void this.ask(spoken);
  }

  private onKey(event: KeyboardEvent) {
    if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); this.send(); }
  }

  render() {
    // Hiding Libby hides her everywhere, and this is the most ambient surface she has.
    // The Chat screen owns the conversation where it runs, so the drawer stands down
    // rather than competing with it. It is otherwise available everywhere, because it is
    // now the only way to browse with her — the standalone Together screen is gone.
    if (libbyHidden() || this.suppressed) return nothing;
    return this.open ? this.renderPanel() : this.renderHandle();
  }

  private renderHandle() {
    const name = this.character?.name ?? "Libby";
    return html`<button class="handle" title=${`Browse with ${name}`} aria-label=${`Open ${name}'s drawer`}
      @click=${() => this.toggle()}>
      <span aria-hidden="true" class="material-symbols-rounded">interests</span>
    </button>`;
  }

  private renderPanel() {
    const character = this.character;
    const name = character?.name ?? "Libby";
    const focused = this.externalFocused ?? this.focused;
    const itemCount = this.externalItems.length || this.items.length;
    return html`<aside class="panel" aria-label=${`Browsing with ${name}`}>
      <div class="head">
        ${this.characters.length > 1
          ? html`<select aria-label="Who you are browsing with" .value=${this.characterID}
              @change=${(event: Event) => { this.characterID = (event.target as HTMLSelectElement).value; }}>
              ${this.characters.map((entry) => html`<option value=${entry.id}>${entry.name}</option>`)}
            </select>`
          : html`<span class="who">${name}</span>`}
        <select aria-label="Mood" .value=${this.mode}
          @change=${(event: Event) => (this.mode = (event.target as HTMLSelectElement).value)}>
          ${MODES.map((mode) => html`<option value=${mode.id}>${mode.label}</option>`)}
        </select>
        <button title="Close" aria-label="Close the drawer" @click=${() => this.toggle()}>
          <span class="material-symbols-rounded" style="font-size:18px; display:block;">right_panel_close</span>
        </button>
      </div>
      <div class="watching">
        ${focused
          ? `Looking at “${focused.title}”`
          : `Watching ${this.where}${itemCount ? ` · ${itemCount} items` : ""}`}
      </div>
      <div class="log">
        ${this.remarks.map((remark) => this.renderRemark(remark, character))}
        ${this.busy ? html`<div class="thinking">${name} is looking…</div>` : nothing}
      </div>
      ${this.notice
        ? html`<div class="notice ${this.noticeError ? "error" : ""}" role=${this.noticeError ? "alert" : "status"}>${this.notice}</div>`
        : nothing}
      <div class="actions">
        <button ?disabled=${this.busy || !focused} @click=${() => {
          const item = focused;
          if (item) void this.ask("", this.externalFocused
            ? "(Tell me what you think of the focused Browse item — be specific about it.)"
            : `(Tell me what you think of "${item.title}" — be specific about it.)`);
        }}>What do you think?</button>
        <button ?disabled=${this.busy || !itemCount} @click=${() => {
          this.push({ role: "user", content: "Pick something for me." });
          void this.ask("Pick something for me.");
        }}>Pick one for me</button>
      </div>
      <div class="say">
        <textarea rows="1" aria-label=${`Say something to ${name}`} placeholder=${`Say something to ${name}…`}
          .value=${this.draft} @input=${(event: Event) => (this.draft = (event.target as HTMLTextAreaElement).value)}
          @keydown=${(event: KeyboardEvent) => this.onKey(event)}></textarea>
        <button class="icon-btn" title="Send" aria-label="Send" ?disabled=${!this.draft.trim() || this.busy}
          @click=${() => this.send()}>
          <span class="material-symbols-rounded">send</span>
        </button>
      </div>
    </aside>`;
  }

  private renderRemark(remark: Remark, character?: ChatCharacter) {
    const fromUser = remark.role === "user";
    const author = fromUser ? (this.profile?.displayName || "You") : (character?.name || "Libby");
    const time = new Date(remark.at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    return html`<article class="remark ${fromUser ? "from-user" : ""}">
      ${this.renderRemarkAvatar(remark, character, author)}
      <div class="remark-body">
        <div class="remark-meta"><span class="remark-author">${author}</span><span class="remark-time">${time}</span></div>
        ${remark.content ? html`<span class="said">${remark.content}</span>` : nothing}
        ${remark.images?.map((id) => html`<img class="remark-picture" src=${api.chatImageURL(id)} alt=${`Picture from ${author}`} loading="lazy"/>`)}
        ${renderAttachments(remark.attachments, (id) => requestOpenMedia(this, id), author)}
        ${renderLinkChips(remark.links, (id) => requestOpenMedia(this, id))}
        ${renderActionCards(remark.actions, this.approvals.stateOf, this.approvals.decide)}
      </div>
    </article>`;
  }

  private renderRemarkAvatar(remark: Remark, character: ChatCharacter | undefined, author: string) {
    if (remark.role === "user") {
      return this.profile?.avatarImageId
        ? html`<span class="remark-avatar"><img src=${api.chatImageURL(this.profile.avatarImageId)} alt="" /></span>`
        : html`<span class="remark-avatar">${author.slice(0, 2).toUpperCase()}</span>`;
    }
    if (character?.id === "libby" || !character) {
      // Her face, not her figure: the cowboy-shot sprite in a 40px circle was a
      // silhouette. The stage beside the log is where the sprite is.
      const src = character?.avatarImageId ? api.chatImageURL(character.avatarImageId) : DEFAULT_LIBBY_PFP;
      return html`<span class="remark-avatar"><img src=${src} alt="Libby"/></span>`;
    }
    return character.avatarImageId
      ? html`<span class="remark-avatar"><img src=${api.chatImageURL(character.avatarImageId)} alt="" /></span>`
      : html`<span class="remark-avatar">${author.slice(0, 2).toUpperCase()}</span>`;
  }
}

function toViewingItem(item: SourceItem): ChatViewingItem {
  return { title: item.title, kind: item.kind, tags: item.tags };
}

/** A phrase for where the user is, for the `where` property. Kept here so the shell
    does not have to know how she talks about the app. */
export function libbyWhere(section: string): string {
  if (section === "home" || section === "search") return "their whole library";
  if (section === "favorites") return "their favorites";
  if (section === "browse") return "an outside site they are browsing";
  if (section === "imagegen") return "the image studio, making pictures";
  if (section === "studio") return "the sprite studio, dressing me up";
  if (section === "settings") return "the settings screen";
  const label = KIND_META[section as Kind]?.label;
  return label ? `their ${label.toLowerCase()}` : "their library";
}

declare global { interface HTMLElementTagNameMap { "oppai-libby-drawer": OppaiLibbyDrawer; } }
