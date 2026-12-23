// Typed client for the OppaiLib API. The session token is stored in
// localStorage and sent as a Bearer header (the backend also accepts a cookie).

import type { TransferJob, TransferKind, TransferPlace, TransferPlan } from "./model-transfer.ts";
import { EventStreamParser, type TurnEvent } from "./libby-turn";

export interface MediaTag {
  id: number;
  name: string;
  category: string;
  source?: string;
  score?: number;
  /**
   * How much of the item this tag describes, 0..1: for a video or an animation,
   * the share of sampled frames it was seen in. Absent means unmeasured — a manual
   * tag, a scrape, an older tagging run — and reads as the whole item.
   */
  weight?: number;
  /**
   * Timestamps (seconds, ascending) where the AI saw this tag in a video.
   * Only present on single-item fetches; list responses omit them.
   */
  moments?: number[];
}

export interface Media {
  id: number;
  kind: "video" | "gif" | "image" | "comic" | "game";
  sha256: string;
  size: number;
  title: string;
  notes?: string;
  /** What the vision model said the picture shows (or a hand-written line).
   *  Present on a single item (getMedia), not on list pages. */
  description?: string;
  source?: string;
  rating: number;
  favorite: boolean;
  duration?: number;
  width?: number;
  height?: number;
  pageCount?: number;
  hasThumb?: boolean;
  download?: string; // external download URL (games)
  gallery?: string[]; // screenshot URLs (games)
  /** Where a game came from and what the site last said, and the desktop
   *  launcher's side of it. Present on a single game (getMedia), not on list pages. */
  remote?: GameRemote;
  launchy?: GameLaunchy;
  tags?: MediaTag[];
  createdAt: number;
  updatedAt: number;
}

/** One of the two game catalogues the Games tab can browse. */
export type GameSite = "itch" | "f95";

/** Where a game came from — an itch.io page or an F95zone thread — and what the
 *  site said about it the last time anyone looked. `knownVersion` is what you have;
 *  `latestVersion` is what the site reports; `hasUpdate` compares them leniently. */
export interface GameRemote {
  site: GameSite;
  label: string;
  id?: string;
  url: string;
  knownVersion: string;
  latestVersion: string;
  changelog?: string;
  checkedAt: number;
  updateSeenAt?: number;
  hasUpdate: boolean;
}

/** Launchy's side of a game: installed on the PC, played this long, this entry. */
export interface GameLaunchy {
  launchyId: string;
  installed: boolean;
  version?: string;
  playSeconds: number;
  lastPlayed?: number;
  launchCount: number;
  updatedAt: number;
}

/** Whether a game site is signed in, and as whom when it will say. `password` is
 *  true for a site that takes a username and password here; itch.io does not — its
 *  login page is behind a browser check — and is signed in by cookie instead. */
export interface GameSiteAccount {
  site: GameSite;
  label: string;
  signedIn: boolean;
  user?: string;
  /** Always false now: neither site can be signed in to with a password from a server. */
  password: boolean;
  /** "launchy" for F95zone, which the server reads through Launchy's browser. */
  via?: string;
  /** What to do about a site that cannot be read, in a sentence. */
  note?: string;
}

export interface GameSitesResponse {
  sites: GameSiteAccount[];
  sorts: Record<GameSite, { key: string; label: string }[]>;
  itchNsfw: boolean;
}

/** One search result on a game site. Nothing here is in the library unless
 *  `libraryId` says which entry it already is. */
export interface GameSiteItem {
  site: GameSite;
  id: string;
  title: string;
  developer?: string;
  version?: string;
  description?: string;
  url: string;
  thumbnail?: string;
  images: string[];
  tags: string[];
  rating?: number;
  webPlayable?: boolean;
  nsfw?: boolean;
  libraryId?: number;
}

export interface GameSiteListing {
  items: GameSiteItem[];
  page: number;
  hasMore: boolean;
}

/** One way to get a build, off the game's own page. Opens in the browser: the
 *  file hosts want your cookies and their captchas, not the server's. */
export interface GameDownloadSource {
  id: string;
  label: string;
  host: string;
  url: string;
  platform?: string;
  version?: string;
  size?: string;
  kind: "direct" | "external";
}

export interface GameSourceReport {
  url: string;
  version: string;
  changelog: string;
  sources: GameDownloadSource[];
  degraded: boolean;
  /** Why a degraded page could not be read, when it is something to act on. */
  reason?: string;
  /** Whether the page was read as a member. An empty `sources` means "none listed"
   *  when true and "none a guest may see" when false — F95zone serves the thread to
   *  anyone but hides every download link. */
  signedIn: boolean;
}

export interface GameUpdateSweep {
  running: boolean;
  done: number;
  total: number;
  current?: string;
  lastRun?: number;
  found: number;
  errors: number;
}

export interface GameUpdatesResponse {
  items: { id: number; title: string; hasThumb: boolean; remote: GameRemote }[];
  tracked: number;
  sweep: GameUpdateSweep;
}

/** A site as Launchy sees it. `challenged` means it wants someone at the PC to press Verify. */
export interface LaunchyAccount {
  site: GameSite;
  signedIn: boolean;
  user?: string;
  challenged?: boolean;
}

/** A game Launchy is running right now. */
export interface LaunchySession {
  gameId: number;
  title: string;
  startedAt: number;
}

/** A download Launchy opened in the PC's browser and is waiting on, or finished. */
export interface LaunchyDownload {
  id: string;
  gameId?: number;
  title: string;
  label?: string;
  status: "awaiting" | "importing" | "extracting" | "done" | "failed" | "cancelled";
  message?: string;
  startedAt: number;
  finishedAt?: number;
}

/** Whether Launchy is connected, and everything it last said about itself. A launcher
 *  too old to report leaves the report fields empty — `capabilities` is how a client
 *  knows what it may ask for. */
export interface LaunchyStatus {
  connected: boolean;
  name?: string;
  lastSeen?: number;
  running: number[];
  pending: number;
  version?: string;
  capabilities?: string[];
  accounts?: LaunchyAccount[];
  sessions?: LaunchySession[];
  downloads?: LaunchyDownload[];
  sync?: { running: boolean; lastSync?: number; lastError?: string };
  reportedAt?: number;
}

export type LaunchyAction =
  | "launch" | "stop" | "sync" | "backup-saves" | "restore-save" | "download" | "cancel-download";

export interface LaunchyRequest {
  action: LaunchyAction;
  gameId?: number;
  saveId?: number;
  downloadId?: string;
  source?: GameDownloadSource;
}

export interface LaunchCommand {
  id: string;
  action: string;
  gameId: number;
  status: "pending" | "sent" | "done" | "failed";
  error?: string;
  /** What Launchy said about a success ("Backed up 14 files from …"). */
  message?: string;
  createdAt: number;
  doneAt?: number;
}

/** A key Launchy holds. Only its last four characters are ever shown. */
export interface LaunchyKey {
  id: number;
  name: string;
  hint: string;
  createdAt: number;
  lastUsedAt?: number;
}

/** How many items one page of the grid asks for. The server caps a page at 200; this
 *  is a screenful and a bit, so the first paint is quick and scrolling stays ahead of
 *  the eye. */
export const MEDIA_PAGE_SIZE = 60;

/** The orders the library can be asked for. No title sort: titles are encrypted, so
 *  the server cannot order by one — see db.MediaSort. */
export type MediaSort = "newest" | "oldest" | "rating" | "largest" | "shuffle" | "foryou";

/** One library query. Everything is optional; the empty query is "the newest page of
 *  everything". */
export interface MediaQuery {
  kind?: string;
  /** Words that must all match a title, note, tag or tag category. */
  q?: string;
  /** Exact tags, as the filter chips use; an item must carry every one. */
  tags?: string[];
  favorite?: boolean;
  /** Rated at least this many stars (1–5); absent or 0 keeps everything. */
  minRating?: number;
  sort?: MediaSort;
  /** The shuffle's seed: one seed is one order, page after page. */
  seed?: number;
  limit?: number;
  offset?: number;
  /** Cancels this page when the query it belongs to has been superseded. */
  signal?: AbortSignal;
}

/** Why a video is in Fresh finds: its fit with your taste (`tag` says which word of it),
 *  its being new, its never having been watched, or its being worth going back to. */
export interface FreshPick {
  id: number;
  why: "taste" | "new" | "unseen" | "again";
  tag?: string;
}

/** One page of the library, and the size of what it is a page of. */
export interface MediaPage {
  items: Media[];
  total: number;
}

/** The library's shape, for a dashboard that should not have to hold the library to
 *  describe it. */
export interface LibraryStats {
  total: number;
  byKind: Record<string, number>;
  favorites: number;
  thisWeek: number;
  /** Bytes stored, summed by the server. */
  bytes: number;
}

/** How many items were added in one month, "2026-12". */
export interface MonthCount {
  month: string;
  count: number;
}

export interface TagCount {
  name: string;
  count: number;
}

/** A named, ordered list of items. `cover` is the first item's id, or 0 when empty. */
export interface Collection {
  id: number;
  name: string;
  count: number;
  cover: number;
  createdAt: number;
}

/** Where a user was in an item: seconds for a video, page index for a comic. */
export interface MediaProgress {
  mediaId: number;
  position: number;
  duration: number;
  updatedAt: number;
}

/** One backed-up save file belonging to a game. Not a library item — a save is an
 *  attachment on a game, so it never appears in the grid or in search. */
export interface GameSave {
  id: number;
  gameId: number;
  label: string;
  size: number;
  sha256: string;
  createdAt: number;
}

/** How a game can be played in the browser.
 *
 *  `local` is an imported HTML5 build we serve and sandbox ourselves. `embed` is
 *  itch.io's own iframe, used only when there is no build to serve — itch never
 *  offers a browser game's HTML as a download, so those cannot be self-hosted. An
 *  embed loads from itch directly rather than from your library. */
export interface GamePlayInfo {
  playable: boolean;
  mode: "local" | "embed";
  entry?: string;
  embedUrl?: string;
}

// Editable subset of a media item. Omitted fields are left unchanged; tags are
// add/remove lists.
export interface MediaPatch {
  title?: string;
  notes?: string;
  /** The vision model's prose, edited by hand; "" clears it. */
  description?: string;
  kind?: Media["kind"];
  rating?: number;
  /** Starred. The column has always been here and the PATCH has always accepted it;
   *  the web client kept its own list in localStorage instead, so a favourite marked
   *  on the desktop was not one on the phone. */
  favorite?: boolean;
  addTags?: string[];
  removeTags?: string[];
}

/** The colour shared by OppaiLib, Launchy and Koko: #rrggbb, and when it was picked
 *  (ms since 1970; 0 when it never was). See shared-colour.ts. */
export interface SharedAppearance {
  accent: string;
  at: number;
}

export interface User {
  id: number;
  username: string;
  isAdmin: boolean;
}

/**
 * A resumable upload as the server sees it.
 *
 * `received` is the authoritative list of chunk indices it holds — the client sends
 * the complement of that set, which is what makes an upload survivable across a
 * closed tab, a killed app or a restarted server.
 */
export interface UploadSession {
  id: string;
  filename: string;
  title?: string;
  size: number;
  chunkSize: number;
  mime?: string;
  kind?: string;
  status: "open" | "assembling" | "completed" | "failed" | "cancelled";
  received: number[];
  receivedBytes: number;
  chunkCount: number;
  mediaId?: number;
  error?: string;
  createdAt: number;
  updatedAt: number;
}

/** One configurable storage location and what is on the volume behind it. */
export interface StorageMapping {
  key: string;
  label: string;
  path: string;
  env: string;
  purpose: string;
  exists: boolean;
  writable: boolean;
  freeBytes: number;
  totalBytes: number;
  usedBytes: number;
  error?: string;
  contents?: { label: string; bytes: number; count?: number; note?: string }[];
}

export interface StorageReport {
  mappings: StorageMapping[];
  pendingBytes: number;
  warnings: string[];
  reclaimable: { label: string; bytes: number; note?: string }[];
  warnPercent: number;
}

/** One registered passkey, as its owner sees it. No key material: the public key is
    harmless but of no use here, and leaving it out keeps this about the decision the
    user is making — which device is this, and do I still have it. */
export interface Passkey {
  id: number;
  name: string;
  /** Backed up to an account (iCloud, Google). Worth showing: a synced key survives
      losing the device and a device-bound one does not, which changes whether a second
      one is needed. */
  synced: boolean;
  transports?: string;
  createdAt: number;
  lastUsedAt: number;
}

export interface PasskeyList {
  passkeys: Passkey[];
  /** Whether the browser will attempt WebAuthn here at all. False on plain HTTP away
      from localhost, where it refuses without a message the user can act on. */
  available: boolean;
  reason?: string;
  /** The domain these passkeys are bound to. Shown because one created at a hostname is
      not offered at the LAN IP, which is otherwise baffling. */
  relyingPartyId?: string;
}

/** A challenge the server issued, plus the raw WebAuthn options to hand the browser. */
export interface PasskeyCeremony {
  ceremony: string;
  options: unknown;
}

// A tag the parser could attribute to a taxonomy (artist, character, parody, …).
export interface ScrapedTag {
  name: string;
  category: string;
}

export interface ScrapeResult {
  title: string;
  description: string;
  tags: string[];
  performers: string[];
  mediaUrls: string[];
  sourceUrl: string;
  kind: string;
  // Present only when the site's parser categorizes its tags. `tags` still holds
  // the flat union of everything, so rendering can ignore this; the import must
  // echo it back, or the categories are lost on the round-trip.
  categorizedTags?: ScrapedTag[];
  cover?: string;
  screenshots: string[];
  downloadUrl?: string;
}

export interface BulkScrapeItem {
  url: string;
  result?: ScrapeResult;
  error?: string;
}

// Server-side settings, editable from the Settings screen (admins only).
export interface Settings {
  aiEnabled: boolean;
  aiAutoTag: boolean;
  aiMinScore: number;
  aiMaxTags: number;
  scrapeDelayMs: number;
  scrapeUserAgent: string;
  scrapeRespectRobots: boolean;
  // F95 login for members-only game threads. The password is write-only: a GET
  // returns it blank and reports f95PasswordSet instead; sending a new value sets
  // it, sending blank leaves it unchanged.
  f95Username: string;
  f95Password: string;
  f95PasswordSet: boolean;
  /** The game sites' session cookies, write-only like the password. */
  itchCookie: string;
  itchCookieSet: boolean;
  f95Cookie: string;
  f95CookieSet: boolean;
  /** Ask itch.io for its adult listing rather than the safe one. */
  itchNsfw: boolean;
  // Image generation: the base URL of a local Automatic1111 / SD.Next WebUI. Empty
  // disables the feature; imageGenEnabled is a derived, read-only mirror of "URL set".
  imageGenUrl: string;
  /** Automatic1111's models folder as the server sees it; blank manages nothing. */
  imageGenModelsDir: string;
  /** Pictures are drawn by the ComfyUI set under Video instead of imageGenUrl. */
  imageGenComfy: boolean;
  /** Forge Neo's models folder as the server sees it, for transferring models. */
  forgeModelsDir: string;
  imageGenEnabled: boolean;
  /** The OppaiLib trainer LoRAs are trained on; blank hides training. The token is
   *  write-only like the other secrets. */
  trainerUrl: string;
  trainerToken: string;
  trainerTokenSet: boolean;
  civitaiApiUrl: string;
  civitaiApiKey: string;
  civitaiKeySet: boolean;
  rule34UserId: string;
  rule34ApiKey: string;
  rule34ApiKeySet: boolean;
  chatUrl: string;
  chatModel: string;
  chatApiKey: string;
  chatApiKeySet: boolean;
  /** The context window Libby's turns are fitted into. 0 is auto: the window a model
      was loaded with from OppaiLib, or what llama.cpp server reports, and 8192 when
      neither is known. */
  chatContextTokens: number;
  /** How much memory the graphics card has, in GB, so she can say so. 0 is unknown —
      nothing on the network reports it. */
  gpuMemoryGb: number;
  /** How much slack her sampling gets: "small" for a 7B–13B quant, "large" for a 24B
      and up, "" to read it off the loaded model's name. */
  chatModelTier: string;
  /** Whether her own model can see: "on", "off", or "" to read it off the model's name.
      When it can, a shared picture goes to her as a picture, not only as tags. */
  chatVision: string;
  /** How her model and the image generator share one GPU: "" keeps both loaded, "swap"
      unloads her while a picture is made and loads her back once it is done. */
  gpuShare: string;
  /** A vision-capable OpenAI-compatible endpoint that describes pictures in prose. */
  visionUrl: string;
  visionModel: string;
  visionApiKey: string;
  visionApiKeySet: boolean;
  visionAuto: boolean;
  visionEnabled: boolean;
  /** text-generation-webui's models folder, as the OppaiLib container sees it. Needed
      only to delete a model — that backend exposes no delete API, so it is a filesystem
      operation. Blank means the delete control is simply absent. */
  chatModelDir: string;
  /** Libby's voice: which engine speaks, in what voice, how fast; the remote server. */
  ttsEngine: string;
  ttsVoice: string;
  ttsSpeed: number;
  ttsUrl: string;
  ttsModel: string;
  ttsApiKey: string;
  ttsApiKeySet: boolean;

  /** Storage housekeeping. These only ever remove what can be recreated — staged
      chunks of unfinished uploads, and scratch files from jobs that have ended. */
  storageWarnPercent: number;
  uploadStaleHours: number;
  tempStaleHours: number;

  /** How Libby generates a picture when you approve one of her offers. Separate from
      the studio's own controls: this is the fixed setup that makes what she produces
      look like her, without the user leaving the conversation to configure a run. */
  libbyGenModel: string;
  /** Applied to everything she makes, in order, each at its own strength (-2..2). */
  libbyGenLoras: { name: string; weight: number }[];
  libbyGenBoard: string;
  /** Who she is in generator words, prefixed to whatever she describes. */
  libbyGenPrompt: string;
  libbyGenNegativePrompt: string;
  /** Also file every picture she makes in the library. Off: it is sent in the chat and
      kept with her chat photos. */
  libbyGenToLibrary: boolean;
  /** Her camera: how many candidates a shot is taken as, for the judge to choose from. */
  libbyCameraCandidates: number;
  /** LoRAs she may add to one picture when its shot needs one, on top of libbyGenLoras.
      `when` is what she is told it is for; `trigger` is added to the prompt with it. */
  libbyCameraLoras: { name: string; weight: number; when: string; trigger: string }[];
  /** ControlNet names for copying a pose from your photo and keeping her face. A blank
      model is that feature off. */
  libbyPoseModule: string;
  libbyPoseModel: string;
  libbyFaceModule: string;
  libbyFaceModel: string;
  /** A ComfyUI server and an API-format workflow that turns a still into a clip. */
  libbyClipUrl: string;
  libbyClipWorkflow: string;
  /** ComfyUI's words-to-video workflow, for the studio's clips that start from nothing.
      The address and the picture workflow are the two above, shared with her. */
  clipTextWorkflow?: string;
  /** The same two directions as Wan files picked from that ComfyUI, wired by the
      server itself. A picked model wins over a pasted workflow. */
  clipImageModels?: ClipModels;
  clipTextModels?: ClipModels;
  /** Leave the image generator's checkpoint on the card while a clip renders; off, it
      is unloaded first so ComfyUI has the whole card. */
  clipKeepImageModel?: boolean;
  /** Clips' backgrounds are cut in ComfyUI, by the ComfyUI-RMBG nodes on the card,
      rather than by this server's model; `clipCutModel` is which ("" for the default). */
  clipCutComfy?: boolean;
  clipCutModel?: string;
  /** The folders Civitai's video mode installs into, as the container sees them, one
      per kind. Each is used exactly as given; a blank one is not installed into. */
  comfyDiffusionDir?: string;
  comfyCheckpointDir?: string;
  comfyLoraDir?: string;
  comfyVaeDir?: string;
  /** Whether she posts stories while you are away, and at most how many a day. */
  libbyStories: boolean;
  libbyStoriesPerDay: number;
  /** How her actions reach the server: "" auto, "native" tool calls, "json". */
  chatToolMode: string;
  /** Dresses the whole install as a Nextcloud instance: the sign-in page, the tab's
      identity, the response headers and the endpoints a scanner probes. Server-side
      rather than per-device, because half of the disguise is the server. */
  incognito: boolean;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  /** The client's id, sent so a reply can point at this message. Optional. */
  id?: string;
  /** The earlier message this one answers, when it was written as a reply. */
  replyTo?: ChatReplyRef;
  /** The chat image this message carried — a photo shared, or a selfie she sent —
      so the server can say what was in it on every later turn, not just the one it
      was sent on. */
  imageId?: string;
  /** Library items this message attached, by id, for the same reason. */
  mediaIds?: number[];
  /** The emoji either of them put on this message, so she knows a heart was put on
      what she said. */
  reactions?: ChatReaction[];
}

/** One emoji on one message, and whose it is. */
export interface ChatReaction {
  emoji: string;
  by: "user" | "assistant";
}

/** What a quoted reply points at: enough to draw the quote, and the id to jump to. */
export interface ChatReplyRef {
  id?: string;
  role: "user" | "assistant";
  excerpt: string;
}

export interface ChatStatus {
  enabled: boolean;
  configured?: boolean;
  model?: string;
  message?: string;
  modes: string[];
  advancedOptions?: boolean;
  modelBackend?: boolean;
  modelManagement?: boolean;
  /** Context OppaiLib fitted and requested for this loaded model. */
  contextLimit?: number;
}

export interface ChatModels {
  models: string[];
  loaded: string;
  supported: boolean;
}

/** What one model was last loaded with in text-generation-webui, remembered server-side. */
export interface TextgenLoad {
  args?: Record<string, unknown>;
  settings?: Record<string, unknown>;
  at?: number;
}

/**
 * The rest of text-generation-webui: the loader menu, every model's remembered loader
 * arguments, and the LoRAs installed and applied. `supported` is false against a
 * generic OpenAI-compatible server, which has none of this.
 */
export interface ChatBackendInfo {
  supported: boolean;
  loaders?: string[];
  loads?: Record<string, TextgenLoad>;
  loras?: { available: string[]; loaded: string[] };
  lorasError?: string;
}

/** What deleting one text-generation model would remove. */
export interface ChatModelInspection {
  name: string;
  /** The directory or weight file that will go. */
  path: string;
  /** Every file, relative to the models directory — so a dialog can show what is being
      lost rather than a count. */
  files: string[];
  bytes: number;
  /** True for an HF-style model laid out as a folder. */
  directory: boolean;
  /** True when the weights are shards. Deleting one shard of a set leaves a model that
      looks present and cannot load, so the whole set goes together. */
  split: boolean;
  /** The resident model cannot be deleted: removing weights under a loaded model leaves
      the backend alive and broken until someone restarts it. */
  loaded: boolean;
  /** Space available on the models filesystem, so "frees 14 GB" reads against how much
      room there is. */
  freeBytes: number;
  /** Where a delete moves it, so the offer to recover is concrete. */
  trashPath: string;
}

export interface ChatModelDeletion {
  name: string;
  /** Where it went; absent when permanently removed. */
  movedTo?: string;
  bytes: number;
  files: number;
  /** The refreshed list, so the client needn't make a second call. */
  models: string[];
}

/** Any text-generation-webui ChatCompletionRequest field not owned by OppaiLib. */
export type ChatOptions = Record<string, unknown>;

/** A library item a reply points at, resolved server-side from what she named. */
export interface LibbyLink {
  id: number;
  title: string;
  kind: string;
  hasThumb?: boolean;
}

/**
 * A library item a reply hands over, rather than merely names.
 *
 * The same row a LibbyLink points at, in the other posture: a link makes a title
 * tappable inside a sentence, an attachment is the thing itself sitting under the
 * message. `self` marks a picture of her — her photographs live in the library as
 * well as in her chat gallery — and only affects what the picture is called.
 */
export interface LibbyAttachment extends LibbyLink {
  self?: boolean;
  /** A moment in a video, in seconds, when she handed over a bookmarked part rather
      than the whole thing. The viewer opens it there. */
  at?: number;
}

export interface ChatViewingItem {
  title: string;
  kind: string;
  tags?: string[];
}

/**
 * Something Libby wrote that was not addressed to you.
 *
 * `thought` is private — she thought it and did not say it. `aside` is her talking
 * to herself out loud, which you overhear. Both are drawn as their own kind of
 * message and never as speech; that separation is the point of them existing.
 */
export interface LibbyThought {
  kind: "thought" | "aside";
  text: string;
}

/** One assembled section of the system prompt, as the budget was offered it. */
export interface ChatDebugSection {
  name: string;
  rank: number;
  /** The turn had no particular use for this one, so it was offered last. */
  deferred: boolean;
  /** Whether it survived into the prompt that was actually sent. */
  kept: boolean;
  text: string;
}

/** How one turn was built. Present only when the request asked with `debug: true`. */
export interface ChatDebug {
  /** Exactly what was posted to the model, system prompt included. */
  messages: ChatMessage[];
  sections: ChatDebugSection[];
  /** The reply before any tag was parsed or scrubbed out of it. */
  raw: string;
  /** What the turn read the latest message as being about. */
  signals: Record<string, boolean>;
}

/** What the server chose for this generation, and what the caller overrode. */
export interface ChatSampling {
  /** casual | emotional | factual | creative | reaction | autonomous | observation | planning */
  task: string;
  /** The whole set as one copyable key=value line. */
  summary: string;
  values: ChatOptions;
  /** Keys the caller's own options replaced. */
  overridden?: string[];
  /** How her actions travelled: "native" tool calls, or "json" for a backend that
      refuses tools. */
  toolMode?: string;
}

/** One allowed Discord channel, and what she may do in it. Reading and posting are
    separate grants: "she can see that channel" and "she can post in it" are
    different decisions and are stored as different flags. */
export interface DiscordChannel {
  guildId: string;
  guildName?: string;
  channelId: string;
  name?: string;
  read: boolean;
  write: boolean;
}

/** One line of the Discord audit log. A refusal names the rule that refused it,
    which is what makes "why did she answer that" and "why didn't she" answerable. */
export interface DiscordEvent {
  at: number;
  kind: string;
  channel?: string;
  user?: string;
  detail?: string;
}

/** A server the bot is in, and its channels — for building the allowlist by
    choosing rather than by pasting ids. */
export interface DiscordPlace {
  guildId: string;
  name: string;
  channels: { channelId: string; name: string }[];
}

/**
 * The Discord connection, as a client is allowed to see it.
 *
 * The bot token is never part of this. `hasToken` says whether one is stored and
 * `connected` whether Discord accepted it, because those need different things said
 * to the user; the token itself only ever travels inward.
 */
export interface DiscordState {
  enabled: boolean;
  connected: boolean;
  botName?: string;
  hasToken: boolean;
  users: string[];
  channels: DiscordChannel[];
  /** "shared" — one person, one memory across both surfaces. "none" — Discord is
      told nothing she learned in the app, and keeps nothing from it. */
  memory: string;
  pollSeconds: number;
  perHour: number;
  log: DiscordEvent[];
  /** The connection's actual condition in a sentence, so the flags do not have to be
      added up by the reader. */
  note: string;
}

/**
 * A link the user is about to show Libby, as the server read it.
 *
 * The summary is the server's, not the page's raw content: what reaches the model is
 * bounded, stripped of anything invisible, and fenced as untrusted. A failed fetch
 * comes back as a `failed` preview with a reason rather than an error, so a link that
 * cannot be opened is explained instead of vanishing.
 */
export interface SharedLink {
  /** The normalized address — tracking parameters and fragment removed. */
  url: string;
  host: string;
  /** Set when the link points back into this library, in which case nothing was
      fetched and the item itself is the answer. */
  internal?: LibbyLink;
  title?: string;
  /** The page's own description, capped. Never its whole body. */
  text?: string;
  kind?: string;
  tags?: string[];
  /** How many media files the page offers, which is what makes offering to add it
      to the library sensible rather than a guess. */
  media?: number;
  failed?: boolean;
  error?: string;
}

/**
 * What the app knows about Libby's own likeness.
 *
 * The persistent part of this is not here — it is the `character:libby` tag on the
 * library items themselves, which is what makes the identity visible to chat,
 * browsing, generation and search alike. This is the rest: the settings, the pictures
 * chosen as references, and the counts that make the state legible.
 */
export interface LibbyIdentity {
  /** The tag itself, so a client can show or search for it without hardcoding it. */
  tag: string;
  /** Whether recognition may tag pictures by itself. */
  auto: boolean;
  /** How many of her features an automatic verdict needs. */
  floor: number;
  /** Her likeness, mirrored from her character card. */
  appearance: string;
  /** That likeness split into the individual features matching works on. */
  features: string[];
  /** The pictures picked out as showing what she looks like, newest first. */
  references: { id: number; title: string; kind: string }[];
  /** How many library items carry the tag. */
  tagged: number;
  /** How many were ruled out by hand. Shown so "why is nothing recognised?" has an
      answer rather than a shrug. */
  rejected: number;
}

/** What the user has said about themselves.
 *
 * Every field here is *stated*. What Libby worked out on her own lives in the memory
 * store, is labelled as hers, and is corrected there — nothing from the memory store
 * ever writes back into this, so "your profile" always means "what you told it".
 *
 * The fields are separate rather than one persona blob because the server uses them
 * differently: boundaries are a hard instruction placed above the character card, while
 * interests are colour and are among the first things dropped when context is tight. */
export interface ChatProfile {
  displayName: string;
  persona: string;
  avatarImageId?: string;
  /** Pronouns, or a preferred form of address. Voluntary; blank means "don't guess",
      which the server honours by telling the model nothing rather than defaulting. */
  address?: string;
  interests?: string;
  preferences?: string;
  /** Lines not to cross. Treated as a hard rule that outranks the character card. */
  boundaries?: string;
  communication?: string;
  /** Whether Libby may form new memories about you. Absent means yes — the memory
      system predates this control, and switching it off on upgrade would look like
      data loss. */
  memoryConsent?: boolean;
}

export interface ChatCharacter {
  id: string;
  name: string;
  description?: string;
  /** What they look like, written as picture tags. Doubles as the likeness a
      shared photo is matched against, which is how a character recognises a
      picture of herself — see the server's selfPortraitMatch. */
  appearance?: string;
  personality?: string;
  /** What they are into. Colours how they flirt; never recited as a list. */
  kinks?: string;
  scenario?: string;
  firstMessage?: string;
  exampleDialogue?: string;
  systemPrompt?: string;
  creatorNotes?: string;
  /** Her life beyond the card — see the server's chatCharacter. Edited on Libby's
      panel only; any character carries them, so an imported card round-trips. */
  routine?: string;
  tastes?: string;
  relationship?: string;
  style?: string;
  limits?: string;
  /** Greetings past the first, from an imported card. Kept so a card survives a
      round-trip through this app, and offered when a chat with them is started —
      a card author who wrote four openings meant them to be choosable. */
  altGreetings?: string[];
  avatarImageId?: string;
  promptWeight: number;
  defaultMode: string;
  builtIn?: boolean;
}

export interface StoredChatMessage extends ChatMessage {
  id: string;
  at: number;
  imageId?: string;
  /** Library items this message pointed at, kept so an old reply still opens what
      it named rather than the chips vanishing on reload. */
  links?: LibbyLink[];
  /** Library items this message handed over, kept so an old reply still shows what
      it gave you, and read back on later turns so she does not repeat herself. */
  attachments?: LibbyAttachment[];
  /** Things Libby offered to do in this message. Kept so the card survives a
      re-render; whether one was approved is session state, not part of the log. */
  actions?: LibbyAction[];
  /** Set when this entry is something she thought or muttered rather than said to
      you. Drawn as its own kind of message, and held out of the history the model
      is given — a thought fed back in as an assistant line is a thought that was
      said after all, and it teaches the model to keep writing them inline. */
  thought?: LibbyThought["kind"];
  /** The emotion this reply was wearing, on the last bubble of it.
   *
   * Not for drawing anything — the portrait reads the conversation's current mood.
   * It is here so the next turn can tell the server how long she has been wearing
   * one face, which the server cannot work out for itself: it holds no state between
   * requests, so a mood stuck for a dozen replies looks exactly like a fresh one.
   * Absent on every message written before this existed, which reads as "unknown"
   * rather than as a run. See recentMoods. */
  mood?: string;
  /** The heat this reply sat at, kept beside the mood for the same reason: the next
      turn reports how long the number has not moved. See recentHeat. */
  heat?: number;
  /** A picture sent to be seen once. Drawn as a tile that opens on tap; once
      `opened`, it is drawn as gone. The image itself stays in the gallery. */
  snap?: boolean;
  opened?: boolean;
  /** When she read this message of yours, for the receipt under it. Absent means
      sent but not yet read. Only ever set on your own messages. */
  readAt?: number;
  /** The emoji on this message, from either side. */
  reactions?: ChatReaction[];
  /** A set of pictures sent as one message — a shoot rather than a snapshot. imageId
      is the first of them, for anything that only knows about one. */
  images?: string[];
  /** A voice note: the content is what she says, and it is played rather than read. */
  voice?: boolean;
  /** A reaction image she sent from her shelf, by id. See LibbySticker. */
  sticker?: string;
  /** The conversation revision the server wrote this message at; absent on yours.
      Sent back with the conversation so a save cannot erase what it never saw. */
  rev?: number;
}

/** One of her reaction images: a meme or gif the user put on her shelf, which she sends
    by its label. GIFs and clips are kept byte for byte. See api/libby_stickers.go. */
export interface LibbySticker {
  id: string;
  label: string;
  tags?: string[];
  mime: string;
  size: number;
  sent?: number;
  createdAt: number;
}

/** Her Live2D model and whether the runtime that draws it is on the server. */
export interface Live2DView {
  model: import("./live2d-face.js").Live2DSettings | null;
  core: boolean;
  coreAdmin: boolean;
}

/** A scene she planned and is playing through, a beat at a time. */
export interface LibbyScene {
  title: string;
  beats: string[];
  beat: number;
}

/** A story she posted while you were away: one picture and a line, for a day. */
export interface LibbyStory {
  id: string;
  imageId: string;
  caption: string;
  at: number;
  seen?: boolean;
}

/** One turn, run on the server. Only your new messages travel; the server reads the
    rest of the conversation from the workspace. See libby-turn.ts. */
export interface LibbyTurnRequest {
  conversationId: string;
  /** A conversation this client created and has not saved yet. */
  conversation?: { characterId: string; title: string; mode: string; oneShot?: boolean };
  messages?: StoredChatMessage[];
  redo?: boolean;
  /** Drop everything after this message of yours before answering it. */
  truncateAfter?: string;
  nudge?: string;
  task?: string;
  call?: boolean;
  outfit?: string;
  viewing?: unknown;
  link?: string;
  sharedMediaIds?: number[];
  debug?: boolean;
  /** A one-off instruction for this turn, never stored: "they have just opened this". */
  cue?: string;
  /** A turn whose lines are not filed anywhere — the browse-together drawer. It carries
      its own recent lines, and the character and state that stand in for a conversation. */
  ephemeral?: boolean;
  history?: ChatMessage[];
  characterId?: string;
  mode?: string;
  emotion?: string;
  intensity?: number;
  /** This device's IANA zone, so the hour she lives in is yours. Filled in by libbyTurn. */
  timeZone?: string;
}

export interface ChatConversation {
  id: string;
  characterId: string;
  title: string;
  mode: string;
  emotion: string;
  intensity: number;
  /** The MISC state she is in — what she is doing, as opposed to what she is feeling.
      Held on the conversation rather than on a message because it is a state: it
      persists across turns until she changes it. Empty means nothing in particular. */
  activity?: string;
  /** Where she is — the id of a background the user added, chosen by her or by hand.
      Conversation state like activity. Empty means the plain call screen. */
  background?: string;
  /** What she has on, when it is not her own clothes: "nothing", or the clothes she
      changed into — held until she changes again. Empty means her own clothes. */
  wearing?: string;
  progress?: number;
  options?: ChatOptions;
  /** The older part of the conversation, compressed into her notes, and when. Sent
      with every turn in place of the messages it stands for. */
  summary?: string;
  summarizedAt?: number;
  messages: StoredChatMessage[];
  createdAt: number;
  updatedAt: number;
  /** How many times the server has written to this conversation. Kept current from
      the turn stream and sent back on save. */
  rev?: number;
  /** The scene she planned, while it is under way. */
  scene?: LibbyScene;
  /** A one-shot: a scene they set, played once and forgotten. `prompt` is the scene,
      recorded by the server from their first message. Set at creation and never after —
      the server keeps it whatever a save sends. See libby_oneshot.go. */
  oneShot?: { prompt?: string };
}

/** Which reference picture of her: in her usual clothes, or in nothing. */
export type LibbyReferenceSlot = "clothed" | "nude";

/** A card character's sprites: each label's file names, and SillyTavern's own labels
    for the editor to lay out. */
export interface ExpressionPack {
  expressions: Record<string, string[]>;
  labels: string[];
}

/** A chub.ai search. See chub.go. */
export interface ChubQuery {
  q: string;
  page: number;
  sort: string;
  nsfw: boolean;
  expressions: boolean;
}

/** One chub.ai card in a search; `avatar` is this server's proxy of its picture. */
export interface ChubCard {
  path: string;
  name: string;
  tagline: string;
  topics: string[];
  stars: number;
  chats: number;
  tokens: number;
  nsfw: boolean;
  avatar: string;
}

export interface ChubPage {
  items: ChubCard[];
  total: number;
  page: number;
  more: boolean;
}

/** A card's page: everything the card holds, read before it is added. */
export interface ChubDetails extends ChubCard {
  id: number;
  creator: string;
  /** The full-size art, proxied. */
  art: string;
  favorites: number;
  messages: number;
  forks: number;
  rating: number;
  ratingCount: number;
  created?: string;
  updated?: string;
  tokenCounts?: Record<string, number>;
  creatorNotes: string;
  description: string;
  personality: string;
  scenario: string;
  firstMessage: string;
  greetings: string[];
  exampleDialogs: string;
  systemPrompt: string;
  postHistory: string;
  lorebookName?: string;
  lorebook: { name?: string; keys: string[]; content: string; constant?: boolean; disabled?: boolean }[];
  lorebookMore?: number;
  expressionPack?: string;
  expressions: { label: string; url: string }[];
  hasGallery: boolean;
}

export interface ChubGalleryPage {
  items: { id: string; url: string; description?: string; nsfw: boolean }[];
  total: number;
  more: boolean;
}

export interface ChubCharacter {
  path: string;
  card: Record<string, unknown>;
  /** Its art as a data URL, "" when chub has none. */
  avatar: string;
  /** How many expressions its pack has a picture for; 0 for no pack. */
  expressions: number;
}

export interface ChatImage {
  id: string;
  characterId: string;
  name: string;
  tags: string[];
  mime: string;
  createdAt: number;
  /** How readily she reaches for this picture: -1 never, 0.35 rarely, absent or 1
      normal, 2.5 often. See SEND_WEIGHTS. */
  weight?: number;
  /** Who the picture is of: "self" for the character, "other" for anyone or anything
      else. Only pictures of her are ever sent as selfies; the rest she knows as photos
      she was shown. Decided by the scanner at upload, overridable here. Absent from
      older servers, which treated everything as her. */
  subject?: "self" | "other" | string;
  /** How a picture she took was made; present on her camera's pictures. */
  gen?: { prompt: string; negative?: string; seed: number; shot?: string; score?: number };
  /** What you thought of it, which leans what she sends next. */
  rating?: "love" | "like" | "dislike" | "";
  /** The library item it was kept as, when it was. */
  kept?: number;
}

/** The send-weight scale, as the server understands it. Zero is unset and means
    normal; "never" is stored as -1 so it survives a JSON omitempty. */
export const SEND_WEIGHTS: { value: number; label: string; hint: string }[] = [
  { value: -1, label: "Never", hint: "Kept, but never sent." },
  { value: 0.35, label: "Rarely", hint: "Sent now and then." },
  { value: 1, label: "Normal", hint: "The usual odds." },
  { value: 2.5, label: "Often", hint: "Reached for first." },
];

export interface ChatWorkspace {
  profile: ChatProfile;
  /** Generation settings new conversations start from. Existing chats keep their own. */
  defaults?: ChatOptions;
  characters: ChatCharacter[];
  conversations: ChatConversation[];
  images: ChatImage[];
  /** Tag preferences for what she sends and hands over: tag → weight, applying to
      every picture and library item carrying that tag. "More of this, less of
      that." Absent entries are normal. */
  sendWeights?: Record<string, number>;
}

/** Owner id for the user's own avatar, kept out of every character's gallery. */
export const PROFILE_IMAGE_OWNER = "profile";

// Environment/build facts the Settings screen shows but can't change — these come
// from env vars and only take effect at startup.
export interface ReadOnlyInfo {
  version: string;
  features: string[];
  aiTagger: string;
  aiModelDir: string;
  aiDevice: string;
  mediaDir: string;
  dbPath: string;
  ffmpeg: boolean;
  sessionHours: number;
}

export interface SettingsResponse {
  settings: Settings;
  readOnly: ReadOnlyInfo;
}

export interface KindStat {
  kind: string;
  count: number;
  bytes: number;
}

export interface Stats {
  kinds: KindStat[];
  items: number;
  bytes: number;
  tags: number;
}

// Whether a comic can be paged through in-app, and how many pages it has.
// readable=false means the archive isn't a zip container (.cbr/.pdf) — the
// viewer then offers the file as a download rather than a broken reader.
export interface ComicInfo {
  readable: boolean;
  pages: number;
  reason?: string;
}

// ── remote sources ───────────────────────────────────────────────────────────
// Browsing a source streams from the origin and stores nothing; only save() copies
// an item into the library.

/** One ordering a feed offers. The first is the default. */
export interface SourceSort {
  id: string;
  label: string;
}

/**
 * One browsable listing inside a source: a board, a category, a search.
 *
 * `query` marks a feed that needs a search term — the UI shows a search box for it
 * rather than browsing it blindly, since a term-less search is an error upstream,
 * not an empty page.
 */
export interface SourceFeed {
  id: string;
  label: string;
  query?: boolean;
  sorts?: SourceSort[];
}

export interface RemoteSource {
  id: string;
  name: string;
  feeds: SourceFeed[];
  /** The site itself, for the tab's tooltip. */
  host?: string;
  /** True for a site added from the UI, which is the only kind that can be removed
      again — a built-in lives in the binary and is overridden, not deleted. */
  userAdded?: boolean;
  /** Explicit adapter declaration. Unknown identifies an older custom adapter that
      predates access metadata; it must not be silently presented as public. */
  authentication: "none" | "optional" | "required" | "unknown";
  authNote?: string;
  contentWarning?: string;
}

/** One thing the reviewer should know about a proposed site adapter: a gap the
    analysis couldn't fill, or an assumption it made. `blocking` means the proposal
    won't work as-is. */
export interface SourceNote {
  field?: string;
  text: string;
  blocking?: boolean;
}

/** What analysing a listing page produced.
 *
 * `preview` is the important field: it holds the items the proposed adapter actually
 * extracted from the page that was just fetched. Selectors can't be judged by
 * reading them, so the review step is "do these tiles look right", not "is this YAML
 * correct". */
export interface SourceProposal {
  yaml: string;
  notes: SourceNote[];
  preview: SourceItem[];
  previewError?: string;
  /** Set when a source is already registered under the proposed id, so saving would
      replace it. */
  existing?: string;
}

/**
 * An item that lives on the remote source and is *not* in the library. Every URL on
 * it is remote — the browser never fetches them directly, it asks the server to
 * proxy them (see `api.sourceStreamURL`).
 */
/** One moment in a video, kept: where, what it is called, and whether a frame was
    grabbed for it. Title and kind ride along on the cross-library list. */
export interface Bookmark {
  id: number;
  mediaId: number;
  position: number;
  label: string;
  hasThumb: boolean;
  createdAt: number;
  title?: string;
  kind?: string;
}

/** A saved search on a browsable source, re-run by the server a few times a day. */
export interface SavedFeed {
  id: string;
  name: string;
  source: string;
  feed: string;
  query?: string;
  sort?: string;
  createdAt: number;
  checkedAt?: number;
  error?: string;
  newCount: number;
}

/** A remote item a feed turned up since the shelf was last looked at. */
export interface FeedNewItem extends SourceItem {
  feedId: string;
  feedName: string;
  source: string;
}

export interface SourceItem {
  id: string;
  title: string;
  /**
   * "thread" is a *container* — an item you browse into rather than view. A 4chan
   * board lists threads, and a thread stands for a set of files, so opening it must
   * list the set rather than put the OP's image in the viewer. Containers carry
   * `feedId`; nothing else does.
   */
  kind: "video" | "gif" | "image" | "comic" | "thread";
  thumbUrl: string;
  mediaUrl?: string;
  pageUrl?: string;
  /** The feed to browse when this item is opened. Set only on a container. */
  feedId?: string;
  /**
   * The discussion this item belongs to, for sources that have one. A file posted in
   * a 4chan thread carries its thread's id, which is what the viewer asks for
   * comments on — so showing the conversation around an image needs nothing else.
   */
  threadId?: string;
  /** This item's own post in that thread, so its comment can be marked. */
  postNo?: number;
  /** How many files a container holds. */
  count?: number;
  width?: number;
  height?: number;
  tags?: string[];
  /** On a thread: how its opening post reads, how many answers it has, and when it was
   *  started and last posted in (unix seconds). */
  text?: string;
  replies?: number;
  posted?: number;
  active?: number;
}

/**
 * One post in a source's discussion thread.
 *
 * Flat, not a tree: a 4chan post quotes by number and can quote several posts, so the
 * conversation is a graph. `quotes` carries those numbers and the list renders in post
 * order, which is how the site itself shows a thread.
 */
export interface SourceComment {
  no: number;
  time: number;
  name?: string;
  subject?: string;
  text: string;
  thumbUrl?: string;
  mediaUrl?: string;
  /**
   * The post's upload, described the way a `SourceItem` is. Both are set only when
   * the post has a file.
   *
   * A 4chan thumbnail is a JPEG whatever it stands for, so `thumbUrl` alone can't
   * tell a webm apart from a photo — `kind` is what lets the panel put a play badge
   * on a video, and `itemId` is what lets clicking it land on that exact item.
   */
  kind?: SourceItem["kind"];
  itemId?: string;
  quotes?: number[];
  op?: boolean;
}

/** `cursor` is opaque; empty means there is nothing after this page. */
export interface SourceListing {
  items: SourceItem[];
  cursor?: string;
}

/**
 * The Android APK this server offers for download. `available` is false when the
 * image was built without one — a normal state, not an error.
 */
export interface APKInfo {
  available: boolean;
  size?: number;
  sha256?: string;
  modified?: number; // unix seconds
  filename?: string;
}

// ── image generation ───────────────────────────────────────────────────────────

/** One checkpoint the generator can load. `title` is the selector value the API wants. */
export interface GenModel {
  title: string;
  /** The model's record: InvokeAI's key, or an A1111 model's path under its folder. */
  key?: string;
  model_name: string;
  hash?: string;
  /** What it is built on, as finely as anything can say: "Illustrious", "Anima", "sdxl". */
  base?: string;
  /** Its architecture ("sdxl", "anima"), read off the file where it can be. See
      lora-categories.ts for how the two sort. */
  family?: string;
  /** Tells files of one family apart: "4b" or "9b" for Flux.2 Klein. */
  variant?: string;
  /** The file carries its own text encoder and VAE, so nothing is needed beside it. */
  bundled?: boolean;
  /** The generator's recommended settings for this model, applied on selection. */
  defaults?: GenModelDefaults;
}

export interface GenModelDefaults {
  steps?: number;
  cfgScale?: number;
  cfgRescale?: number;
  scheduler?: string;
  width?: number;
  height?: number;
  vae?: string;
  vaePrecision?: "fp32" | "fp16";
  /** Forge's: the noise schedule, and a family's shift or distilled CFG. */
  schedule?: string;
  shift?: number;
  /** Kept by OppaiLib, since neither generator has a field for them: a checkpoint's
   *  quality prefix and clip skip, either kind's negative, a LoRA's weight range. */
  positive?: string;
  negative?: string;
  clipSkip?: number;
  weight?: number;
  weightMin?: number;
  weightMax?: number;
}

/** What a model's Civitai page recommends — read off its card and its showcase
 *  pictures — for the editor to import. `sources` says, per field, which. */
export interface CivitaiSuggestion {
  triggerWords: string[];
  positive?: string;
  negative?: string;
  steps?: number;
  cfgScale?: number;
  scheduler?: string;
  clipSkip?: number;
  width?: number;
  height?: number;
  weight?: number;
  weightMin?: number;
  weightMax?: number;
  sources: Record<string, "description" | "examples">;
}

export interface GenLora {
  name: string;
  key?: string;
  alias?: string;
  path?: string;
  hash?: string;
  base?: string;
  family?: string;
  weight?: number;
  triggerPhrases?: string[];
  /** Added to the negative prompt while the LoRA is on. */
  negative?: string;
  weightMin?: number;
  weightMax?: number;
  /** The studio's category it is filed under (one of lora-categories.ts); absent
      for none. */
  categoryKey?: string;
}

/** A standalone VAE. `key` is the selector value the generate call wants. */
export interface GenVae {
  key: string;
  name: string;
  base?: string;
}

/** A prompt template (InvokeAI style preset). `prompt` may contain "{prompt}". */
export interface GenTemplate {
  id: string;
  name: string;
  prompt: string;
  negativePrompt: string;
  /** True for presets that ship with the generator (InvokeAI "default"/"project"),
      false for the user's own. Built-ins are hidden by default in the picker. */
  builtIn?: boolean;
}

/** A character from the library: a reusable prompt fragment with a thumbnail. */
export interface GenCharacter {
  id: string;
  name: string;
  prompt: string;
  negativePrompt?: string;
  /** The same subject in plain sentences, sent instead of the tags to a checkpoint that
      reads prose (Anima). See fragment-words.ts. */
  description?: string;
  hasThumb: boolean;
}

/** A pose: the same shape as a character — a named prompt fragment with a picture —
    for what the subject is doing rather than who they are. */
export type GenPose = GenCharacter;

/** A wildcard list: `__name__` in a prompt draws one of its entries at random on
    every generate. A read-only list is a plain .txt file in the server's wildcards
    folder, shown but edited on disk. */
export interface GenWildcard {
  id: string;
  name: string;
  entries: string[];
  readOnly?: boolean;
}

/** How a saved library image was made: the studio's own record when the save carried
    one, and otherwise the prompt alone from the item's notes. */
export interface MediaGeneration {
  id: number;
  kind: string;
  title: string;
  prompt: string;
  tags: string[];
  /** The GenInfo stored at save time, as the server kept it. */
  info?: Record<string, unknown>;
}

/**
 * Whether image generation is configured and, if so, reachable. `enabled` is false when
 * no generator URL is set; `reachable` is false when a URL is set but the box didn't
 * answer (then `error` says why). `models` is the checkpoint list on success.
 */
export interface ImageGenStatus {
  enabled: boolean;
  reachable?: boolean;
  /** Which API the generator speaks — "a1111", "invokeai" or "comfyui" — detected
      server-side. */
  backend?: string;
  /** On "a1111": it is Forge or a fork of it, such as Forge Neo. */
  forge?: boolean;
  /** On Forge: its text encoders and VAEs, and where each family among its checkpoints
      stands. See forge.ts. */
  forgeModules?: { name: string; kind: string; key: string }[];
  forgeFamilies?: ForgeFamily[];
  /** On Forge: the scripts it has loaded of the ones the studio can drive. */
  forgeExtras?: string[];
  /** On Forge: its own names for what it samples with and on. */
  forgeSamplers?: string[];
  forgeSchedulers?: string[];
  /** "forge" when clips are made on Forge, there being no ComfyUI set up. */
  clipsOn?: string;
  error?: string;
  models?: GenModel[];
  loras?: GenLora[];
  loraError?: string;
  vaes?: GenVae[];
  templates?: GenTemplate[];
  boards?: GalleryBoard[];
  /** Whose gallery the studio shows: InvokeAI's own, or on A1111 the one OppaiLib
      keeps of every picture made in Create. */
  gallery?: "invokeai" | "oppailib";
  /** The orders the gallery can be listed in. */
  gallerySorts?: GallerySort[];
  detailerAvailable?: boolean;
  /** A1111 only: every detector ADetailer can run, its own and any dropped into its
      models/adetailer folder — what a custom detail pass picks from. */
  detectors?: string[];
  /** A1111 with Regional Prompter: people can be drawn in parts of their own. */
  regionsAvailable?: boolean;
  /** A1111 only: what a picture can be enlarged with — upscaler models (an upscale
      or a hires fix) and latent modes (a hires fix only). */
  upscalers?: string[];
  latentUpscalers?: string[];
  /** The Civitai browser works against this generator (it does against both). */
  civitai?: boolean;
  /** Models can be installed, edited, re-covered and deleted from here: always on
      InvokeAI, and on A1111 once its models folder is set in Settings. */
  manageModels?: boolean;
  /** A1111 only: whether a models folder has been set at all (or mounted at
      /a1111-models), so the screen can tell "not set" from "set, but not usable". */
  modelsDirSet?: boolean;
  /** A1111 only: the models folder the setting resolved to, "" when it did not. */
  modelsDir?: string;
  /** A1111 only: why the folder that is set can't be used, in words for the operator. */
  modelsDirProblem?: string;
  /** A1111 only: LoRAs and detectors can be renamed (their files, in the models folder). */
  canRename?: boolean;
  /** A1111 only: it was started with --api-server-stop, so it can be restarted from here. */
  canRestart?: boolean;
  /** The ComfyUI workflows set up for clips, each with the placeholders it takes. */
  clips?: { image?: ClipWorkflow; text?: ClipWorkflow };
  /** Background removal runs on this server (its matting model is in the image), and
      why not when it can't. */
  matte?: boolean;
  matteProblem?: string;
  /** Whether a clip's background can be cut, and why not; ComfyUI or this server's
      model, as Settings say. A picture's cutout is `matte`'s. */
  clipCut?: boolean;
  clipCutProblem?: string;
  clipCutBy?: "comfy" | "server";
}

/** One thing a family needs beside a bare model, as things stand. */
export interface ForgeSlot {
  kind: string;
  label: string;
  /** What Forge has that fits, best first. */
  have: string[];
  /** It is in the folder, but Forge has not read it yet. */
  onDisk?: boolean;
  get: { name: string; url: string; gb: number };
}

/** One family among the checkpoints on a Forge, with what it draws with. */
export interface ForgeFamily {
  /** What a model's family and variant name: the id, and the size for Klein's two. */
  key: string;
  id: string;
  label: string;
  sampler?: string;
  scheduler?: string;
  steps?: number;
  cfgScale?: number;
  /** What Forge's one extra field means for it: "shift", "distilled" or nothing. */
  tune?: string;
  shift?: number;
  video?: boolean;
  /** It can edit from a picture as well as draw over one. */
  reference?: string;
  needs?: ForgeSlot[];
  /** A checkpoint of it can be drawn with as things stand. */
  ready: boolean;
  /** What it needs is on its way. */
  downloading?: boolean;
}

/** What a run asks of Forge beyond the usual. Everything is an override; see forge.ts. */
export interface ForgeParams {
  scheduler?: string;
  shift?: number;
  modules?: string[];
  asReference?: boolean;
  references?: string[];
  refiner?: string;
  refinerAt?: number;
  refinerCfg?: number;
  spectrum?: boolean;
  sparse?: boolean;
  offload?: boolean;
  tiledVae?: boolean;
  rescaleCfg?: number;
  mahiro?: boolean;
  pid?: string;
}

/** One clip workflow: which of image, prompt, negative, seed, width, height, frames,
    fps and steps it has a placeholder for. The studio offers only those. */
export interface ClipWorkflow {
  takes: string[];
  /** A built clip's LoRAs from Settings. */
  loras?: ClipLora[];
  /** The model is Wan 2.2's high/low pair, whose LoRAs come a file per expert. */
  pair?: boolean;
  /** Settings' files for a built clip, which the studio starts from. */
  models?: ClipModels;
  /** What a clip of files takes, for when the studio picks files of its own. */
  built?: string[];
  /** Settings has nothing for this direction: a clip needs a model picked first. */
  needsModel?: boolean;
}

/** A Wan clip as files, named exactly as ComfyUI lists them. `model` is Wan 2.2's
    high-noise expert when `lowModel` is set, the whole model when not; `checkpoint`
    says it came from checkpoints/ with its own text encoder and VAE inside. Zero steps,
    CFG or shift is Wan's default (20, 3.5, 8). */
export interface ClipModels {
  model: string;
  checkpoint: boolean;
  lowModel: string;
  textEncoder: string;
  vae: string;
  loras: ClipLora[];
  steps: number;
  cfg: number;
  shift: number;
  /** ComfyUI's sampler and scheduler; blank is euler and simple, Wan's own. */
  sampler?: string;
  scheduler?: string;
}

/** A LoRA on a clip, and which of Wan 2.2's experts it is for: "high", "low", or "" for both. */
export interface ClipLora {
  name: string;
  weight: number;
  stage: "" | "high" | "low";
}

/** The ComfyUI folders installs go to, by kind, as named in ComfyUI. */
export type ComfyFolderKind = "diffusion_models" | "checkpoints" | "loras" | "vae";

/** Where installs into ComfyUI go, kind by kind. `dir` is "" when there is nowhere,
    with `problem` saying why when a folder was given but is unusable. */
export type ComfyPlaces = Record<ComfyFolderKind, { dir: string; problem: string }>;

/** What a ComfyUI has to fill a ClipModels with, folder by folder, and which core
    nodes it lacks (an old ComfyUI has no Wan 2.2 nodes). */
export interface ComfyModels {
  diffusion: string[];
  checkpoints: string[];
  textEncoders: string[];
  vaes: string[];
  loras: string[];
  /** KSampler's choices, and the models in models/upscale_models. */
  samplers?: string[];
  schedulers?: string[];
  upscalers?: string[];
  missing: string[];
  /** ComfyUI-Manager is there, so ComfyUI can be restarted from here. */
  canRestart?: boolean;
}

/** What OppaiLib keeps of a ComfyUI file that ComfyUI does not: the words that call it
    up, whether it has a cover, what a LoRA goes on with and the Civitai version it is;
    `v` changes with any of them. Keyed by the file's name. */
export interface ComfyNote {
  triggers: string[];
  cover: boolean;
  defaults?: ComfyDefaults;
  civitai?: ComfyCivitai;
  v: number;
}

/** What a video LoRA goes on with: its strength (0 is 1), the range its page says it
    works over, and words for the clip's negative while it is on. */
export interface ComfyDefaults {
  weight?: number;
  weightMin?: number;
  weightMax?: number;
  negative?: string;
}

export interface ComfyCivitai {
  modelId?: number;
  versionId?: number;
  modelName?: string;
  versionName?: string;
}

/** The ComfyUI folders a file can be deleted from or hashed in, by kind. */
export type ComfyFileKind = "diffusion_models" | "checkpoints" | "loras" | "vae";

/** Who has the graphics card, program by program (api/gpu_switch.go). */
export interface GpuApp {
  id: "chat" | "images" | "video";
  name: string;
  set: boolean;
  holding: boolean;
  detail: string;
  canTake: boolean;
}

export interface GpuState {
  apps: GpuApp[];
  /** The program last given the card, "" when not known. */
  holder: "" | GpuApp["id"];
  /** Something being made, which a switch would wait for. */
  busy?: string;
  vramTotal?: number;
  vramFree?: number;
}

/** One AI tool as the restart list shows it (api/ai_restart.go). */
export interface AiTool {
  id: "chat" | "images" | "video" | "trainer" | "voice";
  name: string;
  set: boolean;
  /** "self": its own restart; "docker": its container; "": nothing can, and detail says why. */
  how: "" | "self" | "docker";
  container?: string;
  detail: string;
}

export interface AiRestartState {
  tools: AiTool[];
  /** Docker's socket is mapped into OppaiLib, so a container can be restarted. */
  docker: boolean;
}

/** One clip, from words or from a picture. Knobs left out keep the workflow's own. */
export interface ClipParams {
  jobId?: string;
  from: "image" | "text";
  prompt: string;
  negativePrompt?: string;
  initImage?: string;
  initGallery?: string;
  width?: number;
  height?: number;
  frames?: number;
  fps?: number;
  steps?: number;
  seed?: number;
  /** LoRAs for this clip alone, over Settings' own (a built clip only). */
  loras?: ClipLora[];
  /** The studio's own files, the whole recipe, over Settings'. */
  models?: ClipModels;
  /** The gallery folder the clip is filed in. */
  board?: string;
  /** Leave the clip out of the gallery: a sprite square's, filed in its wardrobe. */
  noGallery?: boolean;
  /** Answer at once and make the clip under jobId, to be followed with genProgress. */
  detach?: boolean;
  /** End on the picture it starts from, so it plays round without a seam: a clip from
      a picture, on files the studio builds (status `takes` has "loop"). */
  loop?: boolean;
}

/** A finished clip: its preview, and its name in the studio's gallery when it was kept
    there. `recipe` is the numbers it ran at, or how it was enlarged. */
export interface GenClip {
  id: string;
  mime: string;
  seed: number;
  recipe?: string;
  gallery?: string;
  width?: number;
  height?: number;
  /** Its background was cut away: a WebM whose alpha is the matte. */
  cutout?: boolean;
}

/** A finished clip enlarged through ComfyUI: named in the gallery, or by its preview. */
export interface ClipUpscaleParams {
  jobId?: string;
  gallery?: string;
  id?: string;
  /** An upscale model ComfyUI lists; blank resizes alone. */
  /** A wardrobe square's stored clip, in place of gallery or id. */
  outfit?: OutfitClipRef;
  upscaler: string;
  scale: number;
  board?: string;
  /** Leave it out of the gallery: a sprite square's, on its way to the wardrobe. */
  noGallery?: boolean;
  detach?: boolean;
}

/** One link a Test tried: for Image generation the generator, its rescan route, the
    models folder, whether it is A1111's own, Civitai, the key, a download; for Video
    ComfyUI, its queue, each direction's files and each install folder. */
export interface GenCheck {
  id: string;
  label: string;
  ok: boolean;
  /** Nothing to try here (no key set, InvokeAI needs no folder); not a failure. */
  skipped?: boolean;
  detail: string;
}

/** One prompt completion from the server's tag vocabulary. */
export interface TagCompletion {
  tag: string;
  /** Danbooru's category: 0 general, 1 artist, 3 copyright, 4 character, 5 meta;
      100 is a tag from this library rather than from Danbooru. */
  category: number;
  count: number;
  /** The alias that matched, when the tag was found by one ("boobs" → breasts). */
  alias?: string;
}

/** A just-generated image, held server-side in memory until saved. `id` streams it. */
/** One progress report on a running generation; see api.genProgress. */
export interface GenProgress {
  index: number;
  step: number;
  total: number;
  percent: number;
  image?: string;
  seq: number;
  done: boolean;
  cancelled: boolean;
  /** Once done: what the generate call answered, or why it failed. A studio whose
      call came back as a proxy's error page reads its pictures from here. */
  result?: GenerateResult;
  error?: string;
}

export interface GenPreview {
  id: string;
  seed: number;
  /** Its name in the studio's own gallery (A1111), when it was kept there. */
  gallery?: string;
}

/** A finished run, as the generate call answers it. */
export interface GenerateResult {
  images: GenPreview[];
  prompt: string;
  /** The prompts as they went to the generator, after wildcards were rolled.
      Differ from what was sent only when `rolled` is set. */
  positive?: string;
  negative?: string;
  rolled?: boolean;
  /** A clip run's one result, a preview like a picture's (genPreviewURL). */
  clip?: GenClip;
  /** A detached clip call's answer: nothing yet, the clip is followed by its job. */
  accepted?: boolean;
}

/** One txt2img job. Only `prompt` is required; the server clamps the rest to sane ranges. */
/** A gallery picture to make pixel art (POST /api/imagegen/pixelate): cells `size`
    pixels square, held to `palette` colours (0 for any), each its commonest colour when
    crisp, and kept at one pixel a cell when cells. */
/** How a picture was made pixel art: as it was drawn, or by the gallery's Pixelate. */
export interface GenPixelRecord {
  size: number;
  palette?: number;
  crisp?: boolean;
  cells?: boolean;
}

export interface PixelateRequest {
  name: string;
  size: number;
  palette: number;
  crisp: boolean;
  cells: boolean;
}

export interface GenerateParams {
  /** Names the run so it can be watched and cancelled while in flight; see genProgress. */
  jobId?: string;
  prompt: string;
  negativePrompt?: string;
  checkpoint?: string;
  vae?: string;
  sampler?: string;
  steps?: number;
  width?: number;
  height?: number;
  cfgScale?: number;
  cfgRescale?: number;
  clipSkip?: number;
  seamlessX?: boolean;
  seamlessY?: boolean;
  vaePrecision?: "fp32" | "fp16";
  cpuNoise?: boolean;
  board?: string;
  seed?: number;
  count?: number;
  loras?: { name: string; weight: number }[];
  detailer?: {
    enabled: boolean;
    model?: string;
    /** One pass per detector, in order: the faces, then the hands. */
    models?: string[];
    prompt?: string;
    negativePrompt?: string;
    confidence?: number;
    denoise?: number;
    maskBlur?: number;
    /** Passes after the faces and hands, each with a detector, words and LoRAs of
        its own (A1111). */
    custom?: DetailerPassParams[];
  };
  /** Each person in a part of the picture of their own, from their own words and
      LoRAs; `prompt` is then what the whole picture shares (A1111 + Regional Prompter). */
  regions?: RegionsParams;
  /** A picture of who the run is drawing, as a data URL — the Sprites studio's
      reference square, through ControlNet's reference preprocessor, which holds her
      build — and how hard, 0–1. */
  reference?: string;
  referenceWeight?: number;
  /** A crop of the head from a reference, which holds her face, and how hard. */
  referenceFace?: string;
  referenceFaceWeight?: number;
  /** A picture to start from instead of noise, as a data URL: image to image. */
  initImage?: string;
  /** How far the run may move from initImage, 0–1. */
  denoise?: number;
  /** With initImage, a PNG whose white is repainted and the rest kept (A1111). */
  mask?: string;
  maskBlur?: number;
  /** With initImage and the detailer on: redo its faces and nothing else (A1111). */
  detailOnly?: boolean;
  /** A1111's hires fix on a run from noise: drawn, enlarged by `scale` with
      `upscaler`, and drawn again at the larger size. With upscaleOnly and
      initImage, only `upscaler` and `scale` are read. */
  upscale?: { enabled: boolean; upscaler?: string; scale?: number; denoise?: number; steps?: number };
  /** What only Forge reads. */
  forge?: ForgeParams;
  /** Pixel art, made of the pictures once they are back, on any generator: cells
      `size` pixels square, held to `palette` colours (0 for any), each its commonest
      colour when crisp. A sprite set's, or Create's; see pixel-grid.ts. */
  pixel?: { size: number; palette: number; crisp?: boolean };
  /** With initImage: enlarge it with the upscaler and redraw nothing (A1111). */
  upscaleOnly?: boolean;
  /** Start from a gallery picture by name, in place of initImage: the server reads
      it, so the picture is not uploaded back to where it already is. */
  initGallery?: string;
  /** Leave the run out of the studio's gallery (the LoRA comparison's sheets, and
      sprite squares, which their wardrobe keeps). */
  noGallery?: boolean;
}

/** One custom detailer pass. A blank prompt, or a 0 confidence or denoise, takes
    the detailer's own. */
export interface DetailerPassParams {
  model: string;
  prompt?: string;
  negativePrompt?: string;
  loras?: { name: string; weight: number }[];
  confidence?: number;
  denoise?: number;
}

/** The people a picture is drawn in parts for: side by side, or stacked in rows. */
export interface RegionsParams {
  enabled: boolean;
  rows?: boolean;
  parts: { prompt: string; loras?: { name: string; weight: number }[]; share?: number }[];
}

/** What the trainer says about itself. */
export interface TrainerHealth {
  ok: boolean;
  version: string;
  sdScripts?: string;
  busy: boolean;
  queued: number;
  modelsMounted: boolean;
  gpu: string;
  vramMB?: number;
  vramUsedMB?: number;
  /** What it can do beyond the first protocol: "repeats-per-file", "detect-people". */
  features?: string[];
  /** The families it can train. A trainer from before them lists none, and trains SD
      1.5 and SDXL alone. */
  families?: string[];
}

/** The people the trainer found in one picture (trainer/detect.py), largest first. */
export interface PeopleFound {
  width: number;
  height: number;
  model: string;
  people: { box: [number, number, number, number]; score: number; outline: [number, number][] }[];
}

/** Which pictures a LoRA is trained on: a training set, or one of the library's. */
export interface TrainSource {
  setId?: number;
  collectionId?: number;
  tag?: string;
  mediaIds?: number[];
  /** Pictures dropped on the Train screen; they stay in the set (or the library). */
  exclude?: number[];
}

/** A pile of pictures a LoRA learns from, kept apart from the library. */
export interface TrainSet {
  id: number;
  name: string;
  count: number;
  /** The newest picture, for the set's tile. */
  coverId?: number;
  createdAt: number;
  updatedAt: number;
}

/** What starting a training run asks for. Zero numbers take the trainer's defaults. */
export interface TrainRequest {
  name: string;
  trigger: string;
  base: string;
  source: TrainSource;
  captions?: "tags" | "trigger";
  leaveOut?: string[];
  /** Tags the pictures have more of than the LoRA should; see lora-playdown.ts. */
  playDown?: PlayDown[];
  epochs?: number;
  repeats?: number;
  rank?: number;
  resolution?: number;
  learningRate?: number;
  optimizer?: string;
  clipSkip?: number;
  alpha?: number;
  noiseOffset?: number;
  textEncoderLr?: number;
  /** The kind of LoRA the numbers were set up for; see lora-presets.ts. */
  preset?: string;
  lowVram?: boolean;
  /** Sends the pictures as they are instead of fitted to their training size. */
  noFit?: boolean;
  flip?: boolean;
  freeGpu?: boolean;
  samples?: boolean;
}

export type TrainingStatus = "preparing" | "queued" | "training" | "installing" | "done" | "failed" | "cancelled";

/** One run, with its progress while the trainer has it. */
export interface Training {
  id: number;
  name: string;
  trigger: string;
  baseModel: string;
  images: number;
  status: TrainingStatus;
  error?: string;
  modelKey?: string;
  createdAt: number;
  finishedAt?: number;
  phase?: string;
  step?: number;
  total?: number;
  epoch?: number;
  epochs?: number;
  loss?: number;
  eta?: string;
  elapsed?: string;
  family?: string;
  samples?: string[];
  log?: string[];
  request?: TrainRequest;
}

/** What a source would train on, before anything is sent. */
export interface TrainPreview {
  count: number;
  mediaIds: number[];
  /** Every picture of the set, as it would be captioned. */
  items: TrainPreviewItem[];
  commonTags: { name: string; count: number }[];
  exampleCaption: string;
  suggestedRepeats: number;
  /** How many pictures have no content tags at all. */
  untagged: number;
  limit: number;
  /** What each played-down tag comes to with the repeats asked about. */
  playDown?: PlayDownShare[];
}

/** A tag to play down, and how much of its share of training to keep (0.5 halves it). */
export interface PlayDown {
  tag: string;
  keep: number;
}

/** A played-down tag's pictures, and their share of training before and after. */
export interface PlayDownShare {
  tag: string;
  pictures: number;
  before: number;
  after: number;
}

export interface TrainPreviewItem {
  id: number;
  caption: string;
  /** Its content tags, strongest first; manual ones were typed by a person. */
  tags: { name: string; manual?: boolean }[];
  width?: number;
  height?: number;
}

/** An import or a tagging run filling a training set, while it runs. */
export interface TrainTask {
  id: string;
  kind: "import" | "autotag";
  total: number;
  done: number;
  failed: number;
  finished: boolean;
  error?: string;
  /** The training set an import put its pictures in, and the pictures. */
  setId?: number;
  pictureIds?: number[];
}

/** One page of an X account's pictures; cursor is absent on the last. */
export interface TwitterMediaPage {
  account?: { name: string; screenName: string; avatar?: string; mediaCount: number; protected?: boolean };
  pictures: TwitterPicture[];
  cursor?: string;
}

export interface TwitterPicture {
  id: string;
  url: string;
  thumb: string;
  tweetUrl: string;
  text?: string;
  width?: number;
  height?: number;
  repost?: boolean;
  sensitive?: boolean;
  created?: number;
}

/** The full editable record of a model or LoRA, mirrored from InvokeAI. */
export interface GenModelMeta {
  key: string;
  name: string;
  base?: string;
  type: string;
  description?: string;
  triggerPhrases: string[];
  defaults?: GenModelDefaults;
  /** Its Civitai page, when it is linked to one: where its pictures and comments come from. */
  civitai?: GenModelCivitai;
}

export interface GenModelCivitai {
  modelId: number;
  versionId: number;
  modelName: string;
  versionName?: string;
  creator?: string;
  /** The Civitai picture chosen as its cover; absent for the first showcase one. */
  coverUrl?: string;
  page: string;
}

/** One comment from a model's Civitai discussion (api/civitai_comments.go). */
export interface CivitaiComment {
  id: number;
  user: string;
  avatar?: string;
  createdAt?: string;
  /** Sanitized server-side: the tags a description keeps, nothing that runs or loads. */
  html: string;
  replies?: number;
  likes?: number;
  /** How far down a thread it sits (0 on the page itself), and what it answers. A
   *  section arrives in reading order: each comment, then its replies. */
  depth?: number;
  parentId?: number;
  pinned?: boolean;
  /** Replies this page did not open; they are read on the site. */
  moreReplies?: number;
}

/** What a comment section hangs off on Civitai. */
export type CivitaiCommentEntity = "model" | "post" | "image";

export interface CivitaiCommentPage {
  items: CivitaiComment[];
  nextCursor?: string;
  /** The page on the site the section belongs to. */
  page: string;
}

/** One gallery board: InvokeAI's, or a folder of the studio's own gallery. Board id
    "none" is the uncategorized pile, and "all" (own gallery only) every picture. */
export interface GalleryBoard {
  id: string;
  name: string;
  count: number;
  /** The picture its card shows, by gallery name: one chosen from its own, or the
      newest. Absent for an empty board. */
  cover?: string;
}

export interface GalleryImage {
  name: string;
  width?: number;
  height?: number;
  created?: string;
  /** How to show a picture whose name is only an id (the studio's own gallery). */
  label?: string;
  /** The file's bytes (the studio's own gallery only). */
  size?: number;
  /** "video" for a clip from the Video studio, and whether it has a still for a tile. */
  kind?: "video";
  tile?: boolean;
  /** Enlarged from another (the studio's own gallery only). */
  upscaled?: boolean;
  /** How many versions an original listed for its stack has (an upscale, a face fix,
      a pixel copy, a cut-out, a clip…); listed with `stacks`, the studio's own gallery
      only. See backend db/gen_stacks.go. */
  versions?: number;
  /** The original a version was made from, and how: "upscale", "faces", "inpaint",
      "pixelate", "cutout", "animate", "clip-upscale" or "clip-cutout". */
  source?: string;
  derived?: string;
}

/** The orders a gallery page can come back in. InvokeAI sorts by date alone. */
export type GallerySort = "newest" | "oldest" | "largest";

export interface GalleryPage {
  items: GalleryImage[];
  total: number;
}

/** Generation settings read from a gallery image. InvokeAI's carry the portable
    fields alone; the studio's own gallery keeps its whole record (api/gen_gallery.go's
    genRecord), which is GenInfo's shape, so the rest are there for its pictures. */
export interface GalleryImageMetadata {
  prompt: string;
  negativePrompt: string;
  model: string;
  modelHash?: string;
  vae?: string;
  vaePrecision?: string;
  sampler: string;
  seed: number;
  steps: number;
  cfgScale: number;
  cfgRescale: number;
  clipSkip: number;
  width: number;
  height: number;
  seamlessX: boolean;
  seamlessY: boolean;
  cpuNoise: boolean;
  loras: { name: string; hash?: string; weight: number }[];
  backend: string;
  triggers?: string[];
  characters?: string[];
  denoise?: number;
  refiner?: GenInfoRefiner;
  regions?: RegionsParams;
  hires?: { upscaler: string; scale: number; denoise?: number; steps?: number };
  upscaled?: { upscaler: string; scale: number };
  pixelated?: GenPixelRecord;
  startedFrom?: { name: string; mode: "img2img" | "inpaint" | "faces" | "upscale" | "pixelate" };
  clip?: GenClipRecord;
  at?: number;
}

/** The face/detail passes as a record keeps them. */
export interface GenInfoRefiner {
  model: string;
  models?: string[];
  prompt: string;
  negativePrompt: string;
  confidence: number;
  denoise: number;
  maskBlur: number;
  custom?: DetailerPassParams[];
}

/** What only a clip's record has, beside the fields a picture shares with it. */
export interface GenClipRecord {
  from?: "image" | "text";
  frames?: number;
  fps?: number;
  shift?: number;
  lowModel?: string;
  textEncoder?: string;
  scheduler?: string;
  recipe?: string;
  source?: string;
  loop?: boolean;
}

/** The kinds the studio's own gallery can be narrowed to. An enlarged clip is both a
    video and upscaled. */
export type GalleryType = "pictures" | "upscaled" | "videos";

/** One model from the Civitai catalogue (via civitai.red). The search page carries
 *  the light fields; `civitaiModel` fills in the description, files and gallery. */
export interface CivitaiModel {
  id: number;
  name: string;
  type: string;
  creator?: string;
  creatorImage?: string;
  downloads: number;
  likes: number;
  comments?: number;
  collected?: number;
  nsfw: boolean;
  tags: string[];
  /** Sanitized HTML, detail only. */
  description?: string;
  versions: CivitaiVersion[];
  /** Some version of it is in InvokeAI already. */
  installed: boolean;
}

export interface CivitaiVersion {
  id: number;
  name: string;
  base: string;
  trainedWords: string[];
  downloadUrl: string;
  sizeMB?: number;
  images: string[];
  /** Beside images: the showcase clip a still stands in for, "" for a picture. */
  videos?: string[];
  description?: string;
  publishedAt?: string;
  downloads?: number;
  likes?: number;
  files?: CivitaiFile[];
  installed: boolean;
  /** InvokeAI's key for the installed file, for opening it in the studio. */
  installedKey?: string;
  /** Which half of a Wan 2.2 pair this version is, and the version that is the other. */
  stage?: "high" | "low";
  twin?: number;
}

export interface CivitaiFile {
  name: string;
  sizeMB: number;
  type: string;
  format?: string;
  precision?: string;
  sha256?: string;
  blake3?: string;
  primary: boolean;
  downloadUrl: string;
}

/** One picture from Civitai's image feed, with the prompt behind it when kept. */
export interface CivitaiImage {
  id: number;
  url: string;
  width: number;
  height: number;
  nsfwLevel: number;
  username?: string;
  prompt?: string;
  negativePrompt?: string;
  sampler?: string;
  steps?: number;
  cfgScale?: number;
  seed?: number;
  model?: string;
  size?: string;
  /** The upload this picture was part of, and when. Absent on showcase stills. */
  postId?: number;
  createdAt?: string;
  /** For a clip: the clip, small enough to play in a tile; `url` is its first frame. */
  video?: string;
  /** Its reactions and comment count, as the feed counts them. */
  stats?: CivitaiImageStats;
  baseModel?: string;
  /** The models and LoRAs its generation data names (with an API key only). */
  resources?: { name: string; type?: string; weight?: number }[];
  clipSkip?: number;
  denoise?: number;
}

export interface CivitaiImageStats {
  likes: number;
  hearts: number;
  laughs: number;
  cries: number;
  comments: number;
}

/** One upload of several pictures, rebuilt from someone's image feed (Civitai's
 *  public API has no endpoint for posts, but every picture names its post). */
export interface CivitaiPost {
  id: number;
  username?: string;
  createdAt?: string;
  images: CivitaiImage[];
}

/** A public collection. Only Image and Post collections can be opened here: the
 *  image feed lists their pictures, while the model search rejects a collection. */
export interface CivitaiCollection {
  id: number;
  name: string;
  description?: string;
  type: string;
  count: number;
  cover?: string;
  username?: string;
  userId?: number;
  nsfw: boolean;
}

/** Whose the API key is. `cover` is the profile's cover photo when the catalogue
 *  shares it, which its public API mostly does not. */
export interface CivitaiMe {
  id: number;
  username: string;
  image?: string;
  cover?: string;
}

/** What the studio holds on Civitai's side of the ledger. */
export interface CivitaiLink {
  modelId: number;
  versionId: number;
  latestVersionId: number;
  updateAvailable: boolean;
  modelName: string;
  versionName: string;
  modelType: string;
  baseModel: string;
  creator: string;
  description: string;
  trainedWords: string[];
  previews: string[];
  checkedAt: number;
  /** The preview chosen as the cover; absent when the first was taken. */
  coverUrl?: string;
}

/** One of the studio's models with its Civitai record, when it has one. */
export interface CivitaiInstalled {
  key: string;
  name: string;
  type: string;
  base?: string;
  hasCover: boolean;
  civitai?: CivitaiLink;
}

export interface CivitaiSearchOpts {
  q?: string;
  type?: string;
  category?: string;
  sort?: string;
  period?: string;
  /** One base model, or any of several. */
  base?: string | string[];
  creator?: string;
  nsfw?: boolean;
  cursor?: string;
}

export interface CivitaiCategory {
  name: string;
  count: number;
}

/** One model download InvokeAI is running (or has finished). */
export interface InstallJob {
  id: number;
  status: string;
  source: string;
  error?: string;
  bytes?: number;
  totalBytes?: number;
  /** The record it became, once completed. */
  modelKey?: string;
  /** What an archive of ADetailer detectors unpacked to, by file name. */
  files?: string[];
}

/** One of ADetailer's detectors: a file in its folder, or one of its own models. */
export interface DetectorInfo {
  /** What ADetailer lists it as and a pass names: the file name. */
  name: string;
  /** Its path under A1111's models folder; absent for ADetailer's own models. */
  key?: string;
  size?: number;
  /** ADetailer has read it. A file not yet listed needs Automatic1111 restarted. */
  listed: boolean;
  /** The Civitai model it was installed from. */
  civitai?: { modelId: number; versionId: number; name: string; creator?: string; cover?: string };
}

/** A detector in the Civitai shop: a catalogue model, its card picture, and which of
    its versions are in ADetailer's folder already. */
export interface CivitaiDetector extends CivitaiModel {
  cover?: string;
  installedVersions: number[];
}

/** What sorting with Civitai did with one LoRA. */
export interface LoraCivitaiResult {
  lora: string;
  category?: string;
  civitai?: string;
  outcome: "filed" | "untagged" | "unknown" | "unhashed" | "error";
  error?: string;
}

/** What LoRAs and detectors are named: "detector" names keep their ".pt". */
export type NamedKind = "lora" | "detector";

/** The name Civitai gives one LoRA or detector (backend/internal/api/model_names.go). */
export interface NameSuggestion {
  name: string;
  /** The suggested name; absent when there is none. */
  to?: string;
  civitai?: string;
  outcome: "named" | "same" | "unknown" | "unhashed" | "error";
  error?: string;
}

/** One file renamed: its key under the models folder and the name it is picked by. */
export interface ModelRename {
  oldKey: string;
  newKey: string;
  oldName: string;
  newName: string;
}

/**
 * What Libby knows about this server: the library in numbers, plus what was added
 * most recently. Read so her built-in replies can answer library questions with no
 * model loaded — the same snapshot is folded into the system prompt when one is.
 */
export interface LibbyContext {
  version: string;
  uptimeSec: number;
  items: number;
  bytes: number;
  tags: number;
  kinds: KindStat[];
  aiEnabled: boolean;
  aiTagger: string;
  imageGen: boolean;
  chatModel?: string;
  recent: LibbyRecentItem[];
  /** Where the collection is thin or empty, as short facts — texture for the wants she
      voices, so a craving is grounded in what's actually missing. */
  gaps?: string[];
}

export interface LibbyRecentItem {
  id: number;
  title: string;
  kind: string;
  tags?: string[];
  at: number;
}

/** A Libby outfit: a name plus which emotions/tiers have art uploaded. */
/**
 * Something Libby has offered to do.
 *
 * Nothing here has happened. The server parses these out of her reply and hands them
 * over as proposals; only `api.libbyAct` performs one, and only a client draws that —
 * which means the user pressing Allow is the sole path by which anything she says
 * changes the library. `label` and `detail` are written server-side so a card renders
 * without the client holding a table of action kinds.
 */
export interface LibbyAction {
  id: string;
  kind: "generate" | "import" | "tag" | "favorite" | string;
  label: string;
  detail: string;
  prompt?: string;
  url?: string;
  mediaId?: number;
  mediaTitle?: string;
  tags?: string[];
  /** A rename action's new title. */
  title?: string;
}

/**
 * Her state on this device at the moment an action is approved — what she is
 * wearing, doing, and how heated things are — so a picture she makes of herself is
 * of her as she is now, and a shelf she builds skips what she has already shown.
 */
export interface LibbyActContext {
  outfit?: string;
  /** What she has on in this conversation when it is not her own clothes. */
  wearing?: string;
  /** Names a generation so its progress can be watched; see gen-watch.ts. */
  jobId?: string;
  activity?: string;
  intensity?: number;
  recentMediaIds?: number[];
}

/** One durable fact Libby has kept, carried between conversations. */
export interface LibbyMemory {
  id: string;
  text: string;
  /** When she noted it, epoch millis. */
  at: number;
  /** What sort of fact it is: boundary | relationship | preference | user | libby |
      emotional | shared. Absent on records written before memories had kinds; the
      server fills it in on read, so a listing always has one. */
  kind?: string;
  /** Importance, 1–5. Rises each time she learns the same thing again. */
  weight?: number;
  /** How sure she is, 0–1. Below the server's floor it is shown as uncertain. */
  confidence?: number;
  /** Exempt from being forgotten when the store fills up. The user's override. */
  pinned?: boolean;
  /** "libby" when she noticed it herself, "user" when it was typed in here. */
  source?: string;
  /** How many times it has been re-learned. */
  recalls?: number;
  updatedAt?: number;
  /** What it is worth right now — importance, discounted by certainty and age.
      Decides both what a prompt carries and what is eventually forgotten. */
  score?: number;
  /** The server's own verdict on `confidence`, so the floor lives in one place. */
  uncertain?: boolean;
}

/** What she may be told to remember, and how much she can hold. */
export interface LibbyMemoryListing {
  memories: LibbyMemory[];
  /** The kind vocabulary, server-owned so the editor's picker cannot drift from it. */
  kinds?: string[];
  /** How many memories the store keeps before it starts forgetting the weakest. */
  limit?: number;
}

/** The user's control over Libby starting conversations. */
export interface LibbyAutoSettings {
  /** The complete off switch. When false, nothing else here is consulted. */
  enabled: boolean;
  /** Local hours she leaves you alone between, 0–23. Equal values mean no quiet hours;
      from > to wraps midnight, which is the normal case for overnight. */
  quietFrom: number;
  quietTo: number;
  /** Her own floor between unprompted messages. The server enforces a hard minimum
      below this, which doubles as the guard against her replying to herself. */
  minGapMinutes: number;
  /** How many conversations she may start in one local day. 0 for no daily cap. */
  maxPerDay: number;
  /** Whether something she judges genuinely worth saying may get past the back-off
      that engages when she has gone unanswered. */
  allowImportant: boolean;
}

/** One record of her having spoken first, kept so "she keeps messaging me" is diagnosable. */
export interface LibbyAutoEvent {
  at: number;
  /** idle | mood | absence | want-arrived | unfinished */
  trigger: string;
  importance: number;
  detail?: string;
  /** Whether the user ever replied to this one. Written retroactively when they do. */
  answered?: boolean;
}

export interface LibbyAutoState {
  settings: LibbyAutoSettings;
  /** Consecutive unprompted messages with no reply since. */
  unanswered: number;
  lastAutoAt: number;
  sentToday: number;
  log: LibbyAutoEvent[];
  /** Whether a plain idle nudge would be allowed right now, and why not if it would
      not — so the settings screen can explain her silence without waiting to find out. */
  idle: LibbyAutoDecision;
}

/** A reason to speak first that the server worked out on its own — the morning
    after, so far — with the decision already made. */
export interface LibbyPendingTrigger {
  trigger: string;
  detail: string;
  decision: LibbyAutoDecision;
}

/** The answer to "may she say something now?". */
export interface LibbyAutoDecision {
  allow: boolean;
  /** Always populated, allowed or not, and written for a person to read. */
  reason: string;
  /** When it is worth asking again, so a client sets its timer from the server's own
      arithmetic rather than guessing. */
  retryAfterSec?: number;
  trigger: string;
  importance: number;
}

/** One standing want of Libby's own — an outfit, some media, how a night goes — kept
    and carried between conversations the same way her memory is. */
/** One entry in her journal: what she wrote to herself after a conversation had gone
    quiet. Carried back into the next conversation as her own recollection. */
export interface LibbyJournalEntry {
  id: string;
  conversationId: string;
  text: string;
  /** How she felt when she wrote it, from the emotion vocabulary; may be empty. */
  mood?: string;
  /** When she wrote it, epoch millis. */
  at: number;
}

export interface LibbyWant {
  id: string;
  text: string;
  /** When she voiced it, epoch millis. */
  at: number;
}

/** Where the two of you left off — the single standing record Libby carries between
    conversations, so she can open to the time that has passed and the mood she left on
    instead of cold. All fields zero for someone she has never talked to. */
export interface LibbyBond {
  /** Her last turn, epoch millis; 0 if there is no history yet. */
  lastSeenAt: number;
  /** The canonical emotion she ended the last turn on. */
  mood: string;
  /** Her arousal baseline as last stored, 1–5. */
  heat: number;
  /** That baseline decayed for the time she has been left alone — where she opens now. */
  heatNow: number;
  /** Closeness, 0–1, grown slowly across days talked. */
  warmth: number;
  /** The endearment she has settled on for you, if any. */
  petname: string;
  /** Last write, epoch millis. */
  updatedAt: number;
}

/**
 * One MISC state Libby can be in, as the server defines it.
 *
 * The vocabulary is served rather than compiled in (it rides along with the wardrobe
 * list) so adding a state is a server edit alone — no client release, and no second
 * copy of the table to drift. `minIntensity` is the heat it takes before she may enter
 * it, which the editor shows so it is obvious why a slot exists.
 */
export interface LibbyActivityDef {
  id: string;
  label: string;
  /** "idle" for the everyday states, "intimate" for the rest. */
  group: string;
  /** What she is doing, in her own terms. Doubles as the hint under a slot. */
  says: string;
  minIntensity: number;
  /** Set by the app rather than declared by her: typing while a reply is written,
      talking while one is read aloud, and the like. Absent from older servers. */
  auto?: boolean;
  /** When the app shows an `auto` state, as a phrase ("while a reply is on its way"). */
  shown?: string;
}

/** A place she can be, behind her on the call screen. The user's own picture, tagged
    so she can pick it by what it is. */
export interface LibbyBackground {
  id: string;
  name: string;
  tags: string[];
  hasImage: boolean;
}

/** The backgrounds, plus which one a conversation is in when nobody has said. */
export interface LibbyBackgrounds {
  backgrounds: LibbyBackground[];
  default?: string;
}

export interface LibbyOutfit {
  id: string;
  name: string;
  /** Emotions with baseline (tier 0) art — kept for older clients. */
  emotions: string[];
  /** For each emotion, which horniness tiers (0..4) have art. */
  emotionLevels?: Record<string, number[]>;
  /** The same, for the MISC state slots — what she is doing rather than what she is
      feeling. Its own field rather than folded into emotionLevels so a client that
      renders every key as an expression does not sprout two dozen mystery moods.
      Absent from older servers. */
  activityLevels?: Record<string, number[]>;
  /** Whether the cover endpoint will return a picture — an explicit cover, or any
      slot art to fall back on. Absent from older servers, which is treated as false. */
  hasThumb?: boolean;
  /** How many (emotion, tier) squares have art. What a card can honestly show. */
  slots?: number;
  /** The same for the MISC state squares, counted apart so a wardrobe that drew a
      few of them never reads as more than complete. Absent from older servers. */
  activitySlots?: number;
  /** How many squares exist in this wardrobe's work in progress, finished or not.
      Absent from older servers, which is treated as none. */
  wip?: number;
}

/**
 * One generated wardrobe square, held server-side until the outfit is deleted.
 *
 * This is the record, not the picture: the bytes come from libbyOutfitWipImageURL, so
 * a sixty-square board is one request plus lazily-loaded images. `reviewed` is whether
 * its background cutout has been checked by hand, and `config` fingerprints the
 * loadout it was generated from, so a board that has since been edited can tell which
 * squares still belong to it.
 */
export interface LibbyWipSquare {
  emotion: string;
  level: number;
  filename?: string;
  seed: number;
  reviewed: boolean;
  config?: string;
  /** The generation record, stored opaquely — the studio's own GenInfo shape. */
  info?: Record<string, unknown>;
  updatedAt: number;
}

/** A wardrobe square's stored clip, named where a clip to cut or enlarge is. */
export interface OutfitClipRef {
  outfit: string;
  emotion: string;
  level: number;
  stage?: "clip" | "cut";
}

/**
 * One step of a square's animated sprite, held beside its picture until the outfit
 * goes: the clip made from the picture, or that clip with its background cut away.
 * `from` is the take of the step before it that it was made from (sprite-motion.ts).
 */
export interface LibbyAnim {
  emotion: string;
  level: number;
  stage: "clip" | "cut";
  mime: string;
  seed: number;
  recipe?: string;
  width?: number;
  height?: number;
  from?: string;
  bytes: number;
  updatedAt: number;
  /** A clip watched and kept: only approved clips are cut. A redo starts unapproved. */
  approved?: boolean;
}

/**
 * A saved equipment recipe: what the outfit studio's board was set to.
 *
 * Distinct from LibbyOutfit, which is the rendered wardrobe. One recipe can be
 * generated into several wardrobes, and exists before any image does. The server
 * stores `loadout` opaquely, so the shape below can gain axes without a server change —
 * clients spread it over their own defaults rather than trusting it wholesale.
 */
export interface LibbyLoadout {
  id: string;
  name: string;
  loadout: Record<string, unknown>;
  /** Client-supplied epoch millis, used only to break ties in the picker. */
  updatedAt?: number;
  /** Whether the cover endpoint will return a picture. Unlike a wardrobe there is no
      slot art to fall back on, so false means the card draws a placeholder. */
  hasThumb?: boolean;
}

/** One latency series: a route, or one outbound host the server fetches from.
    Percentiles are interpolated from fixed buckets, so they are close estimates
    rather than exact order statistics. */
export interface Timing {
  name: string;
  count: number;
  avgMs: number;
  p50Ms: number;
  p95Ms: number;
  p99Ms: number;
  maxMs: number;
}

/** The server's own account of where its time went. Read by the Diagnostics panel. */
export interface Diagnostics {
  version: string;
  uptimeSeconds: number;
  goroutines: number;
  heapMB: number;
  sysMB: number;
  gcCount: number;
  numCpu: number;
  /** False means the database could not enter WAL mode and every query in the
      process is serialized on one connection — which outweighs everything else
      on the panel, so it is called out first. */
  dbWal: boolean;
  dbOpenConns: number;
  dbInUse: number;
  dbWaitCount: number;
  dbWaitMs: number;
  metrics: {
    windowSeconds: number;
    counters: Record<string, number>;
    timings: Timing[];
  };
}

const TOKEN_KEY = "oppai_token";

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}
export function setToken(t: string | null) {
  if (t) localStorage.setItem(TOKEN_KEY, t);
  else localStorage.removeItem(TOKEN_KEY);
}

export function mascotSay(
  message: string,
  tone: "success" | "error" = "error",
  detail: { emotion?: string; intensity?: number; outfit?: string; activity?: string } = {},
) {
  window.dispatchEvent(new CustomEvent("oppai-mascot", { detail: { message, tone, ...detail } }));
}

/** GET requests currently in flight, keyed by URL.
 *
 * The client fires the same GET from more than one place on purpose — a view
 * mounts and asks for the library, the sidebar asks for the same counts, a
 * refresh handler fires while the first answer is still on the wire. Each of
 * those was a separate request, and on a box where the database was serialized
 * they queued behind each other for an answer that was already coming.
 *
 * Only GETs are shared. A POST or DELETE is an action, and two of them mean the
 * user asked twice; collapsing those would silently drop work. */
const inFlight = new Map<string, Promise<unknown>>();

async function request<T>(path: string, opts: RequestInit = {}, timeoutMs = 0): Promise<T> {
  const method = (opts.method ?? "GET").toUpperCase();
  // Sharing is only safe when nothing about the call is per-caller: no body, no
  // caller-supplied abort signal (one caller's cancellation must never cancel
  // another's request).
  const shareable = method === "GET" && !opts.body && !opts.signal;
  if (shareable) {
    const existing = inFlight.get(path);
    if (existing) return existing as Promise<T>;
  }
  const p = requestOnce<T>(path, opts, timeoutMs);
  if (shareable) {
    inFlight.set(path, p);
    // Cleared on settle, not on success: a failed GET must be retryable, and
    // leaving a rejected promise in the map would keep handing back the failure.
    void p.catch(() => {}).finally(() => {
      if (inFlight.get(path) === p) inFlight.delete(path);
    });
  }
  return p;
}

/**
 * Words for a failed reply that carries none of the server's own. Every error this
 * server sends is JSON with a message, so one without is somebody else's — a reverse
 * proxy that gave up waiting, or refused a body too large for it — and over HTTP/2
 * there is no status text either. It used to read "Something went wrong.", which
 * named neither the status nor whose answer it was.
 */
function replyWithoutMessage(status: number, statusText = ""): string {
  const code = `${status}${statusText ? ` ${statusText}` : ""}`;
  if (status === 413) return `The upload was too large for a proxy in front of OppaiLib (${code}).`;
  if (status === 502 || status === 503 || status === 504 || status === 522 || status === 524) {
    return `A proxy in front of OppaiLib gave up waiting for it (${code}).`;
  }
  return `The server answered ${code} with no message.`;
}

async function requestOnce<T>(path: string, opts: RequestInit = {}, timeoutMs = 0): Promise<T> {
  const headers = new Headers(opts.headers);
  const token = getToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (opts.body && !(opts.body instanceof FormData) && !(opts.body instanceof Blob)) {
    headers.set("Content-Type", "application/json");
  }
  // A client-side deadline covering the WHOLE exchange — response headers *and*
  // body. The timer is cleared only after the response is fully read, so a
  // server that sends 200 headers then stalls the body (or trickles it) can't
  // leave the UI hung forever. Previously the timer was cleared as soon as the
  // headers arrived, leaving res.json() unbounded.
  //
  // A caller may also pass its own signal to cancel a request it no longer wants —
  // a view being navigated away from, a search box whose query has moved on. That
  // signal is *linked* rather than replaced: passing `signal: ctl.signal` straight
  // through used to discard the caller's, so cancellation was silently a no-op
  // whenever a timeout was set, and the abandoned request ran to completion and
  // still occupied a connection.
  const ctl = new AbortController();
  const caller = opts.signal;
  if (caller) {
    if (caller.aborted) ctl.abort(caller.reason);
    else caller.addEventListener("abort", () => ctl.abort(caller.reason), { once: true });
  }
  const timer = timeoutMs > 0 ? setTimeout(() => ctl.abort(new DOMException("timeout", "TimeoutError")), timeoutMs) : null;
  const timedOut = () => ctl.signal.aborted && (ctl.signal.reason as DOMException)?.name === "TimeoutError";
  try {
    const res = await fetch(path, { ...opts, headers, signal: ctl.signal });
    if (res.status === 401) {
      if (path !== "/api/auth/login") {
        setToken(null);
        window.dispatchEvent(new CustomEvent("oppai-logout"));
        mascotSay("Your session ended. Please sign in again.");
      }
      throw new Error("unauthorized");
    }
    if (!res.ok) {
      let msg = "";
      try {
        const body = await res.json();
        if (body?.error) msg = body.error;
      } catch { /* ignore */ }
      throw new Error(msg || replyWithoutMessage(res.status, res.statusText));
    }
    if (res.status === 204) return undefined as T;
    return (await res.json()) as T;
  } catch (e) {
    if (timedOut()) {
      const error = new Error("Timed out — the site was too slow or unreachable.");
      if (path !== "/api/auth/login") mascotSay(error.message);
      throw error;
    }
    // A caller-initiated cancellation is not a failure and must not be announced.
    // The user navigated away; telling them their own navigation went wrong is
    // noise, and the old code reported every abort as a timeout.
    if (ctl.signal.aborted) throw new DOMException("cancelled", "AbortError");
    // Likewise a generation: the studio says how a run ended itself — stopped, or
    // failed — and a call a proxy gave up on may still have pictures to collect
    // from the job, which an error bubble here would have contradicted. Its polls are
    // quiet too: one that lands before the server has registered the run is a 404
    // the caller expects, not "no such generation" for her to announce.
    // ComfyUI's lists are the Video studio's to explain, and are polled while ComfyUI
    // restarts, when every failure is expected. Civitai's comments say in place why they
    // cannot be read (no key, mostly) under every picture opened; announcing that each
    // time was her repeating the same sentence over the thing it was about. And whether a
    // game can be played in the browser is a question most games answer with a 404: she
    // said "this game has no browser build" over the buttons of nearly every one opened.
    if (path !== "/api/auth/login" && path !== "/api/imagegen/generate" && path !== "/api/imagegen/clip" &&
      !path.startsWith("/api/imagegen/progress/") && !path.startsWith("/api/imagegen/comfy/models") &&
      !path.startsWith("/api/imagegen/civitai/comments") && !/^\/api\/media\/\d+\/play$/.test(path) &&
      e instanceof Error && e.message !== "unauthorized") {
      mascotSay(e.message || "Something went wrong.");
    }
    throw e;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/**
 * A call whose answer is a file rather than JSON, by request's rules otherwise: the
 * session token, a 401 signs out, an error body's message is what is thrown.
 */
async function fetchBlob(path: string, opts: RequestInit, timeoutMs: number): Promise<Blob> {
  const headers = new Headers(opts.headers);
  const token = getToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), timeoutMs);
  // A caller's own signal is linked, not replaced, as in requestOnce: its cancel is
  // an AbortError, the deadline's a timeout.
  const caller = opts.signal;
  if (caller) {
    if (caller.aborted) ctl.abort();
    else caller.addEventListener("abort", () => ctl.abort(), { once: true });
  }
  try {
    const res = await fetch(path, { ...opts, headers, signal: ctl.signal }).catch((e) => {
      if (caller?.aborted) throw new DOMException("cancelled", "AbortError");
      throw ctl.signal.aborted ? new Error("Timed out — the server took too long.") : e;
    });
    if (res.status === 401) {
      setToken(null);
      window.dispatchEvent(new CustomEvent("oppai-logout"));
      throw new Error("unauthorized");
    }
    if (!res.ok) {
      let msg = "";
      try {
        msg = (await res.json())?.error ?? "";
      } catch { /* not ours */ }
      throw new Error(msg || replyWithoutMessage(res.status, res.statusText));
    }
    return await res.blob();
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Runs one of her turns on the server and hands each event to onEvent as it arrives.
 *
 * Not `request`: the answer is a stream, read as it is written, so her texts land and
 * the camera's progress moves while the turn is still running. The same rules as
 * every other call otherwise — the session token, a 401 signs out, an error body is
 * the message thrown. Resolves when the stream ends; an `error` event inside it is
 * delivered like any other, and the caller decides what it means.
 */
async function streamLibbyTurn(body: LibbyTurnRequest, onEvent: (event: TurnEvent) => void, signal?: AbortSignal): Promise<void> {
  const headers = new Headers({ "Content-Type": "application/json", Accept: "text/event-stream" });
  const token = getToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);
  // Every turn says what time it is here, whoever builds the request: the server is often
  // on another clock, and she should be on yours.
  let timeZone = "";
  try { timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? ""; } catch { /* left to the server's clock */ }
  const sent = timeZone && !body.timeZone ? { ...body, timeZone } : body;
  const res = await fetch("/api/libby/turn", { method: "POST", headers, body: JSON.stringify(sent), signal });
  if (res.status === 401) {
    setToken(null);
    window.dispatchEvent(new CustomEvent("oppai-logout"));
    throw new Error("unauthorized");
  }
  if (!res.ok || !res.body) {
    let msg = res.statusText;
    try {
      const err = await res.json();
      if (err?.error) msg = err.error;
    } catch { /* ignore */ }
    throw new Error(msg);
  }
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  const parser = new EventStreamParser();
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    for (const event of parser.feed(decoder.decode(value, { stream: true }))) onEvent(event);
  }
  for (const event of parser.feed(decoder.decode() + "\n\n")) onEvent(event);
}

export const api = {
  health: () => request<{ status: string; version: string; aiEnabled: boolean; aiTagger: string }>("/api/health"),

  // `client: "web"` is what opts this session into the browser rules: it idles out
  // after an hour of inactivity and it does not survive a server restart. The Android
  // app says "android" instead and is exempt from both.
  login: (username: string, password: string) =>
    request<{ token: string; user: User }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ username, password, client: "web" }),
    }),
  // The session probe. Deliberately does NOT count as activity server-side, so polling
  // it to check whether we're still signed in can't itself keep an idle tab alive.
  me: () => request<User>("/api/auth/me"),
  /** The colour shared with Launchy and Koko (shared-colour.ts). Passive, like `me`. */
  appearance: () => request<SharedAppearance>("/api/appearance"),
  /** Offer a colour; the answer is whichever pick is the newer. */
  offerAppearance: (a: SharedAppearance) =>
    request<SharedAppearance>("/api/appearance", { method: "PUT", body: JSON.stringify(a) }),
  logout: () => request<void>("/api/auth/logout", { method: "POST" }),

  // ── passkeys ───────────────────────────────────────────────────────────
  // The ceremony handle is the server's own reference to the challenge it issued; the
  // client carries it back but never the challenge itself, which is what makes a
  // replay impossible. See passkeys.ts for the browser-side conversions.
  beginPasskeyLogin: (username?: string) =>
    request<PasskeyCeremony>("/api/auth/passkey/login/begin", {
      method: "POST",
      body: JSON.stringify(username ? { username } : {}),
    }),
  finishPasskeyLogin: (ceremony: string, credential: unknown) =>
    request<{ token: string; user: User }>("/api/auth/passkey/login/finish", {
      method: "POST",
      body: JSON.stringify({ ceremony, credential, client: "web" }),
    }),
  passkeys: () => request<PasskeyList>("/api/auth/passkeys"),
  beginPasskeyRegistration: () =>
    request<PasskeyCeremony>("/api/auth/passkeys/begin", { method: "POST" }),
  finishPasskeyRegistration: (ceremony: string, name: string, credential: unknown) =>
    request<Passkey>("/api/auth/passkeys/finish", {
      method: "POST",
      body: JSON.stringify({ ceremony, name, credential }),
    }),
  renamePasskey: (id: number, name: string) =>
    request<{ status: string }>(`/api/auth/passkeys/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ name }),
    }),
  /** Revoking asks for the password: a live session is not proof that the person at the
      keyboard owns the account, and it is the only factor guaranteed to be available —
      you cannot confirm revoking a passkey with the passkey you are revoking. */
  revokePasskey: (id: number, password: string) =>
    request<void>(`/api/auth/passkeys/${id}/revoke`, {
      method: "POST",
      body: JSON.stringify({ password }),
    }),

  /**
   * One page of the library, filtered and searched by the server.
   *
   * `total` is what makes this pageable: the count of everything matching, so a grid
   * can say "60 of 4,312" and know whether to ask for more. The library screen used
   * to call this in a loop until the server ran dry, then filter the result in the
   * browser, because search and favourites had no server side at all.
   *
   * Pass `signal` from an AbortController to cancel a page that has been superseded —
   * a search box whose query has moved on, a section navigated away from.
   */
  listMedia: (query: MediaQuery = {}) => {
    const q = new URLSearchParams();
    if (query.kind) q.set("kind", query.kind);
    if (query.q?.trim()) q.set("q", query.q.trim());
    for (const tag of query.tags ?? []) q.append("tag", tag);
    if (query.favorite) q.set("favorite", "1");
    if (query.minRating) q.set("minRating", String(query.minRating));
    if (query.sort && query.sort !== "newest") q.set("sort", query.sort);
    if (query.sort === "shuffle" && query.seed) q.set("seed", String(query.seed));
    q.set("limit", String(query.limit ?? MEDIA_PAGE_SIZE));
    q.set("offset", String(query.offset ?? 0));
    return request<MediaPage>(`/api/media?${q}`, { signal: query.signal });
  },

  /** The library's shape without its rows, for Home's counts. */
  libraryStats: (signal?: AbortSignal) => request<LibraryStats>("/api/media/stats", { signal }),

  /** The same query's items counted by the month they were added, newest first — the
   *  month rail beside the wall. No search: that has no months to jump between. */
  mediaMonths: (query: MediaQuery = {}) => {
    const q = new URLSearchParams({ tz: String(-new Date().getTimezoneOffset()) });
    if (query.kind) q.set("kind", query.kind);
    for (const tag of query.tags ?? []) q.append("tag", tag);
    if (query.favorite) q.set("favorite", "1");
    if (query.minRating) q.set("minRating", String(query.minRating));
    return request<{ months: MonthCount[] }>(`/api/media/months?${q}`, { signal: query.signal });
  },

  /** The tags worth offering as filter chips, most-used first; with words, the ones that
      have all of them in their name. */
  topTags: (kind = "", limit = 12, words = "", signal?: AbortSignal) => {
    const q = new URLSearchParams();
    if (kind) q.set("kind", kind);
    if (words.trim()) q.set("q", words.trim());
    q.set("limit", String(limit));
    return request<{ items: TagCount[] }>(`/api/tags/top?${q}`, { signal });
  },

  // --- Collections ---------------------------------------------------------
  listCollections: (signal?: AbortSignal) =>
    request<{ items: Collection[] }>("/api/collections", { signal }),
  createCollection: (name: string) =>
    request<{ id: number; name: string }>("/api/collections", {
      method: "POST",
      body: JSON.stringify({ name }),
    }),
  renameCollection: (id: number, name: string) =>
    request<void>(`/api/collections/${id}`, { method: "PATCH", body: JSON.stringify({ name }) }),
  deleteCollection: (id: number) => request<void>(`/api/collections/${id}`, { method: "DELETE" }),
  collectionItems: (id: number, limit = MEDIA_PAGE_SIZE, offset = 0, signal?: AbortSignal) => {
    const q = new URLSearchParams({ limit: String(limit), offset: String(offset) });
    return request<{ collection: Collection; items: Media[]; total: number }>(
      `/api/collections/${id}/items?${q}`,
      { signal },
    );
  },
  addToCollection: (id: number, mediaIds: number[]) =>
    request<{ added: number }>(`/api/collections/${id}/items`, {
      method: "POST",
      body: JSON.stringify({ mediaIds }),
    }),
  removeFromCollection: (id: number, mediaId: number) =>
    request<void>(`/api/collections/${id}/items/${mediaId}`, { method: "DELETE" }),
  reorderCollection: (id: number, mediaIds: number[]) =>
    request<void>(`/api/collections/${id}/order`, {
      method: "PUT",
      body: JSON.stringify({ mediaIds }),
    }),
  collectionsOf: (mediaId: number, signal?: AbortSignal) =>
    request<{ items: Collection[] }>(`/api/media/${mediaId}/collections`, { signal }),

  // --- Resume --------------------------------------------------------------
  /** Where this user was in an item. Server-side, so it is the same on every device. */
  getProgress: (mediaId: number, signal?: AbortSignal) =>
    request<MediaProgress>(`/api/media/${mediaId}/progress`, { signal }),
  /** Record a position; zero clears it, which is what "start again" means. */
  setProgress: (mediaId: number, position: number) =>
    request<void>(`/api/media/${mediaId}/progress`, {
      method: "PUT",
      body: JSON.stringify({ position }),
    }),
  clearProgress: (mediaId: number) =>
    request<void>(`/api/media/${mediaId}/progress`, { method: "DELETE" }),

  // --- Bookmarks -----------------------------------------------------------
  /** Moments in a video worth coming back to, in timeline order. */
  bookmarks: (mediaId: number, signal?: AbortSignal) =>
    request<{ bookmarks: Bookmark[] }>(`/api/media/${mediaId}/bookmarks`, { signal }),
  addBookmark: (mediaId: number, position: number, label = "") =>
    request<Bookmark>(`/api/media/${mediaId}/bookmarks`, { method: "POST", body: JSON.stringify({ position, label }) }, 60_000),
  relabelBookmark: (id: number, label: string) =>
    request<Bookmark>(`/api/bookmarks/${id}`, { method: "PATCH", body: JSON.stringify({ label }) }),
  deleteBookmark: (id: number) => request<void>(`/api/bookmarks/${id}`, { method: "DELETE" }),
  /** The latest marks across the whole library, newest first, titled. */
  recentBookmarks: (limit = 50, signal?: AbortSignal) =>
    request<{ bookmarks: Bookmark[] }>(`/api/bookmarks?limit=${limit}`, { signal }),
  bookmarkThumbURL: (id: number) => `/api/bookmarks/${id}/thumb`,
  /** Home's Fresh finds: videos to put on, and why each is there. The row holds still for
      a day; `turn` asks for another. `seen` is what this device has opened. */
  freshMedia: (seen: number[], turn = 0, signal?: AbortSignal) => {
    const q = new URLSearchParams();
    if (seen.length) q.set("seen", seen.join(","));
    if (turn) q.set("turn", String(turn));
    return request<{ items: Media[]; picks: FreshPick[] }>(`/api/media/fresh?${q}`, { signal });
  },
  /** Home's Libby Suggested row. `seen` is what this device has opened, which only it
      knows; `because` is the tags that did the most to pick the row. */
  suggestedMedia: (seen: number[], signal?: AbortSignal) =>
    request<{ items: Media[]; because: string[] }>(
      `/api/media/suggested${seen.length ? `?seen=${seen.join(",")}` : ""}`, { signal }),
  /** More like one item: what shares what is distinctive about it, closest first. */
  similarMedia: (id: number, limit = 12, signal?: AbortSignal) =>
    request<{ items: Media[]; because: string[] }>(`/api/media/${id}/similar?limit=${limit}`, { signal }),
  /** Home's Rediscover row: loved a while ago, not opened lately. */
  rediscoverMedia: (seen: number[], signal?: AbortSignal) =>
    request<{ items: Media[] }>(
      `/api/media/rediscover${seen.length ? `?seen=${seen.join(",")}` : ""}`, { signal }),
  getMedia: (id: number) => request<Media>(`/api/media/${id}`),
  // <img>/<video> can't set headers; auth rides on the HttpOnly session cookie
  // set at login (same-origin request).
  streamURL: (id: number) => `/api/media/${id}/stream`,
  /** The item as a file to save, named after its title with the right extension. */
  downloadURL: (id: number) => `/api/media/${id}/stream?download=1`,
  // Poster/thumbnail: a generated video frame, or the item's own bytes for
  // image/gif. Cheap enough to use for every grid tile.
  thumbURL: (id: number) => `/api/media/${id}/thumb`,
  // Route a remote asset through the server so hotlink/referer-guarded hosts
  // still preview (and so a preview matches what import will actually fetch).
  proxyURL: (u: string) => `/api/scrape/proxy?url=${encodeURIComponent(u)}`,
  upload: (file: File, title?: string) => {
    const fd = new FormData();
    fd.append("file", file);
    if (title) fd.append("title", title);
    return request<{ id: number; sha256: string; deduped: boolean }>("/api/media", {
      method: "POST",
      body: fd,
    });
  },
  // ── resumable uploads ──────────────────────────────────────────────────
  // The whole-file POST above stays the path for a picture. These back the upload
  // manager, where the server owns the session and the client's job is to send the
  // chunks it does not already have. See uploads.ts.
  listUploadSessions: () => request<{ items: UploadSession[] }>("/api/uploads"),
  createUploadSession: (body: {
    filename: string;
    size: number;
    mime?: string;
    title?: string;
    kind?: string;
    fingerprint: string;
    chunkSize?: number;
  }) => request<UploadSession>("/api/uploads", { method: "POST", body: JSON.stringify(body) }),
  uploadSession: (id: string) => request<UploadSession>(`/api/uploads/${id}`),
  completeUploadSession: (id: string, sha256?: string) =>
    request<{ id: number; sha256: string; deduped: boolean; kind?: string }>(
      `/api/uploads/${id}/complete`,
      { method: "POST", body: JSON.stringify(sha256 ? { sha256 } : {}) },
    ),
  cancelUploadSession: (id: string) =>
    request<{ status: string }>(`/api/uploads/${id}`, { method: "DELETE" }),

  storage: () => request<StorageReport>("/api/storage"),
  cleanupStorage: (categories: string[]) =>
    request<{ freedBytes: number; freedHuman: string; categories: string[]; storage: StorageReport }>(
      "/api/storage/cleanup",
      { method: "POST", body: JSON.stringify({ categories }) },
    ),

  autotag: (id: number) =>
    request<{ tags: MediaTag[] }>(`/api/media/${id}/autotag`, { method: "POST" }),
  /** Asks the vision model what a picture (or clip) shows and stores the prose.
   *  Slow by nature — a CPU model — so it is given minutes. */
  describe: (id: number) =>
    request<{ description: string }>(`/api/media/${id}/describe`, { method: "POST" }, 6 * 60_000),
  describeStatus: () =>
    request<{ enabled: boolean; model: string; auto: boolean; undescribed: number; backfilling: boolean }>("/api/ai/describe"),
  describeProbe: () =>
    request<{ ok: boolean; description: string }>("/api/ai/describe/probe", { method: "POST" }, 3 * 60_000),
  describeBackfill: () =>
    request<{ started: boolean }>("/api/ai/describe/backfill", { method: "POST" }),
  describeBackfillStop: () =>
    request<void>("/api/ai/describe/backfill", { method: "DELETE" }),
  /** Runs the AI tagger over an uploaded image without importing it — used to
      derive booru tags for a character from a reference picture. */
  scanImage: (imageData: string) =>
    request<{ tags: { tag: string; category: string; score: number }[] }>(
      "/api/ai/scan-image",
      { method: "POST", body: JSON.stringify({ imageData }) },
      60_000,
    ),

  // Comics are read page-by-page from the server-side archive; the client never
  // downloads the whole file.
  comicInfo: (id: number) => request<ComicInfo>(`/api/media/${id}/comic`),
  pageURL: (id: number, page: number) => `/api/media/${id}/page/${page}`,

  getSettings: () => request<SettingsResponse>("/api/settings"),
  saveSettings: (patch: Partial<Settings>) =>
    request<SettingsResponse>("/api/settings", { method: "PUT", body: JSON.stringify(patch) }),
  stats: () => request<Stats>("/api/stats"),
  /** Server performance snapshot. Admin-only; see Diagnostics in Settings. */
  diagnostics: () => request<Diagnostics>("/api/diagnostics"),
  /** Zero the counters so the next interaction can be measured on its own. */
  resetDiagnostics: () => request<{ status: string }>("/api/diagnostics/reset", { method: "POST" }),
  changePassword: (current: string, next: string) =>
    request<{ status: string }>("/api/auth/password", {
      method: "POST",
      body: JSON.stringify({ current, new: next }),
    }),
  updateMedia: (id: number, patch: MediaPatch) =>
    request<Media>(`/api/media/${id}`, { method: "PATCH", body: JSON.stringify(patch) }),
  deleteMedia: (id: number) =>
    request<void>(`/api/media/${id}`, { method: "DELETE" }),
  bulkMedia: (action: "delete" | "update", ids: number[], patch?: MediaPatch) =>
    request<{ ok: number[]; failed: number[] }>("/api/media/bulk", {
      method: "POST",
      body: JSON.stringify({ action, ids, patch: patch ?? {} }),
    }),

  scrape: (url: string) =>
    request<ScrapeResult>(
      "/api/scrape",
      { method: "POST", body: JSON.stringify({ url }) },
      45_000,
    ),
  scrapeBulk: (urls: string[]) =>
    request<{ items: BulkScrapeItem[] }>(
      "/api/scrape/bulk",
      { method: "POST", body: JSON.stringify({ urls }) },
      // Server caps each URL at ~30s and fetches them concurrently, so the whole
      // batch resolves within that; give generous headroom before giving up.
      75_000,
    ),
  scrapeImport: (payload: {
    url?: string;
    mediaUrls?: string[];
    title?: string;
    tags?: string[];
    categorizedTags?: ScrapedTag[];
    kind?: string;
  }) =>
    request<{ imported: number[]; count: number }>("/api/scrape/import", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  // The companion Android app, served from the box that holds the library.
  apkInfo: () => request<APKInfo>("/api/apk/info"),

  // ── remote sources ─────────────────────────────────────────────────────
  sources: (fresh = false) => request<{ sources: RemoteSource[] }>(
    "/api/sources",
    fresh ? { cache: "reload" } : undefined,
  ),

  /** The site's own favicon, fetched by the server.
   *
   * Not loaded directly by the browser: the page's CSP forbids third-party image
   * origins, and there's no reason for a browser to open a connection to one of these
   * hosts just to draw a tab icon. 404 when the site has no usable icon, which the
   * tab renders as a monogram. */
  sourceIconURL: (id: string) => `/api/sources/${encodeURIComponent(id)}/icon`,

  /** Inspect a listing page and propose an adapter for it. Admin-only. Takes a while:
      it fetches the page, then dry-runs the proposal against it. */
  analyzeSource: (url: string) =>
    request<SourceProposal>("/api/sources/analyze", { method: "POST", body: JSON.stringify({ url }) }, 60_000),
  /** Install a reviewed adapter. The server validates it and it becomes browsable
      immediately — no restart. */
  saveSource: (yaml: string) =>
    request<{ id: string; name: string }>("/api/sources", { method: "POST", body: JSON.stringify({ yaml }) }),
  /** Remove a site that was added from the UI. Built-ins can't be removed. */
  deleteSource: (id: string) =>
    request<void>(`/api/sources/${encodeURIComponent(id)}`, { method: "DELETE" }),

  // --- Saved searches --------------------------------------------------------
  savedFeeds: (signal?: AbortSignal) => request<{ feeds: SavedFeed[] }>("/api/feeds", { signal }),
  saveFeed: (body: { source: string; feed: string; query?: string; sort?: string; name?: string }) =>
    request<SavedFeed>("/api/feeds", { method: "POST", body: JSON.stringify(body) }, 60_000),
  deleteFeed: (id: string) => request<void>(`/api/feeds/${encodeURIComponent(id)}`, { method: "DELETE" }),
  checkFeeds: () => request<{ feeds: SavedFeed[] }>("/api/feeds/check", { method: "POST" }, 120_000),
  newFromFeeds: (signal?: AbortSignal) => request<{ items: FeedNewItem[] }>("/api/feeds/new", { signal }),
  markFeedsSeen: (id?: string) =>
    request<void>(id ? `/api/feeds/${encodeURIComponent(id)}/seen` : "/api/feeds/seen", { method: "POST" }),

  browseSource: (
    id: string,
    opts: { feed?: string; cursor?: string; q?: string; sort?: string } = {},
  ) => {
    const p = new URLSearchParams();
    if (opts.feed) p.set("feed", opts.feed);
    if (opts.cursor) p.set("cursor", opts.cursor);
    if (opts.q) p.set("q", opts.q);
    if (opts.sort) p.set("sort", opts.sort);
    // Someone else's site is on the other end of this; give it room to answer.
    return request<SourceListing>(`/api/sources/${id}/browse?${p}`, {}, 45_000);
  },

  sourcePages: (id: string, item: string) =>
    request<{ pages: string[]; count: number }>(
      `/api/sources/${encodeURIComponent(id)}/item/${encodeURIComponent(item)}/pages`,
      {},
      45_000,
    ),

  // The conversation an item was posted in. `item` is a SourceItem.threadId; sources
  // without discussions answer 404, which the caller shows as "no comments here".
  sourceComments: (id: string, item: string) =>
    request<{ comments: SourceComment[]; count: number }>(
      `/api/sources/${encodeURIComponent(id)}/item/${encodeURIComponent(item)}/comments`,
      {},
      45_000,
    ),

  // Remote media is proxied so the origin never sees the browser's IP, and so
  // hotlink-guarded hosts render. The server refuses any host that isn't a
  // registered source, which is what keeps this from being an open proxy.
  sourceStreamURL: (u: string) => `/api/sources/stream?url=${encodeURIComponent(u)}`,

  saveFromSource: (
    id: string,
    body: { mediaUrl?: string; itemId?: string; pageUrl?: string; title?: string; kind?: string; tags?: string[] },
  ) =>
    request<{ imported: number[]; count: number }>(
      `/api/sources/${encodeURIComponent(id)}/save`,
      { method: "POST", body: JSON.stringify(body) },
      // A comic save downloads every page with a politeness delay between them, so a
      // long gallery is minutes, not seconds. The server finishes the import even if
      // this gives up (it detaches from the connection) — this deadline only decides
      // how long we wait to report it.
      15 * 60_000,
    ),

  // ── image generation ───────────────────────────────────────────────────────
  // Generated images live only in memory on the server until saveGenerated copies one
  // into the library. Everything here talks to a local generator on the user's network.

  imageGenStatus: () => request<ImageGenStatus>("/api/imagegen/status", {}, 12_000),
  /** Admin only: tries every link an install depends on, one result each. */
  imageGenCheck: () => request<{ checks: GenCheck[] }>("/api/imagegen/check", { method: "POST" }, 95_000),

  booruTags: (q: string, limit = 12) => request<{ items?: TagCompletion[]; suggestions: string[]; correction?: string }>(
    `/api/imagegen/tags?q=${encodeURIComponent(q)}&limit=${limit}`,
  ),
  gameGallery: (gameId: number) => request<{ items: Media[] }>(`/api/media/${gameId}/gallery`),
  uploadGameGallery: (gameId: number, file: File) => {
    const fd = new FormData(); fd.append("file", file);
    return request<Media>(`/api/media/${gameId}/gallery`, { method: "POST", body: fd });
  },
  removeGameGallery: (gameId: number, mediaId: number) =>
    request<void>(`/api/media/${gameId}/gallery/${mediaId}`, { method: "DELETE" }),

  // Save-file backup for a game.
  gameSaves: (gameId: number) => request<{ items: GameSave[] }>(`/api/media/${gameId}/saves`),
  uploadGameSave: (gameId: number, file: File, label?: string) => {
    const fd = new FormData();
    fd.append("file", file);
    // Several games write every save under the same filename, so an explicit label
    // is what makes a list of them distinguishable.
    if (label?.trim()) fd.append("label", label.trim());
    return request<GameSave>(`/api/media/${gameId}/saves`, { method: "POST", body: fd });
  },
  deleteGameSave: (gameId: number, saveId: number) =>
    request<void>(`/api/media/${gameId}/saves/${saveId}`, { method: "DELETE" }),
  // A plain link: the response is an attachment, and auth rides the session cookie.
  gameSaveURL: (gameId: number, saveId: number) => `/api/media/${gameId}/saves/${saveId}`,

  // The Games tab's catalogues: itch.io and F95zone, browsed signed in. See the
  // gamesites package for why a site is browsed signed in or not at all.
  gameSites: () => request<GameSitesResponse>("/api/games/sites"),
  gameSiteLogin: (site: GameSite, body: { username?: string; password?: string; cookie?: string }) =>
    request<GameSiteAccount>(`/api/games/sites/${site}/login`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
    }, 60_000),
  gameSiteLogout: (site: GameSite) =>
    request<GameSiteAccount>(`/api/games/sites/${site}/logout`, { method: "POST" }),
  gameBrowse: (site: GameSite, q: string, sort: string, page: number) =>
    request<GameSiteListing>(
      `/api/games/browse?site=${site}&q=${encodeURIComponent(q)}&sort=${encodeURIComponent(sort)}&page=${page}`,
      {}, 60_000,
    ),
  gameBrowseDetail: (item: GameSiteItem) =>
    request<{ item: GameSiteItem; degraded: boolean }>("/api/games/browse/detail", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ item }),
    }, 60_000),
  /** Files a browsed game away. Minutes of downloads: the server carries on even
   *  if this request is abandoned. */
  gameBrowseAdd: (item: { url: string; id?: string; version?: string }) =>
    request<{ id: number; created: boolean; media: Media; remote?: GameRemote }>("/api/games/browse/add", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(item),
    }, 20 * 60_000),
  gameUpdates: () => request<GameUpdatesResponse>("/api/games/updates"),
  gameUpdatesCheck: () =>
    request<{ started: boolean; sweep: GameUpdateSweep }>("/api/games/updates/check", { method: "POST" }),
  gameRemote: (gameId: number) => request<GameRemote>(`/api/media/${gameId}/remote`),
  setGameRemote: (gameId: number, body: { url: string; knownVersion?: string; latestVersion?: string }) =>
    request<GameRemote>(`/api/media/${gameId}/remote`, {
      method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
    }),
  clearGameRemote: (gameId: number) => request<void>(`/api/media/${gameId}/remote`, { method: "DELETE" }),
  /** Reads the game's page now. `error` is set when the page would not load. */
  checkGameRemote: (gameId: number) =>
    request<{ remote: GameRemote; changed: boolean; error?: string }>(`/api/media/${gameId}/remote/check`, { method: "POST" }, 90_000),
  /** The newest version is the one installed: clears the update badge. */
  acknowledgeGameRemote: (gameId: number) =>
    request<GameRemote>(`/api/media/${gameId}/remote/acknowledge`, { method: "POST" }),
  gameSources: (gameId: number) => request<GameSourceReport>(`/api/media/${gameId}/sources`, {}, 90_000),

  // Launchy, the desktop launcher. Nothing here reaches the PC directly: a request
  // is queued on the server and the launcher picks it up on its next poll.
  launchyStatus: () => request<LaunchyStatus>("/api/launchy"),
  launchyLaunch: (gameId: number) =>
    request<LaunchCommand>("/api/launchy/launch", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ gameId }),
    }),
  launchyLaunchStatus: (cmdId: string) => request<LaunchCommand>(`/api/launchy/launch/${cmdId}`),
  launchyRequest: (req: LaunchyRequest) =>
    request<LaunchCommand>("/api/launchy/requests", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(req),
    }),
  launchyRequestStatus: (cmdId: string) => request<LaunchCommand>(`/api/launchy/requests/${cmdId}`),
  // Linking: a one-time code for a launchy://link link, and the keys it has bought.
  launchyPairing: () => request<{ code: string; expiresAt: number }>("/api/launchy/pairing", { method: "POST" }),
  launchyKeys: () => request<{ items: LaunchyKey[] }>("/api/launchy/keys"),
  /** Games kept out of the sync on purpose: `removed` were deleted here, `declined`
      were taken off the PC. See handlers_launchy.go. */
  launchyRemovals: () => request<{ removed: number; declined: number }>("/api/launchy/removed"),
  forgetLaunchyRemovals: () =>
    request<{ removed: number; declined: number }>("/api/launchy/removed", { method: "DELETE" }),
  revokeLaunchyKey: (id: number) => request<void>(`/api/launchy/keys/${id}`, { method: "DELETE" }),
  /** Keys for MCP clients, and the tools /api/mcp serves. See api/library_mcp.go. */
  mcpKeys: () => request<{ items: LaunchyKey[]; tools: string[] }>("/api/mcp/keys"),
  /** Makes a key for an MCP client. The key is in this answer and nowhere else, ever. */
  createMcpKey: (name: string) =>
    request<{ key: string; id: number; name: string }>("/api/mcp/keys", { method: "POST", body: JSON.stringify({ name }) }),
  revokeMcpKey: (id: number) => request<void>(`/api/mcp/keys/${id}`, { method: "DELETE" }),

  // HTML5 game builds. playInfo 404s for a game that is only a download, which is
  // how the viewer decides whether to offer a Play button at all.
  /** Gives a game another picture: a file, or one of its screenshots or gallery pictures. */
  setGameCover: (gameId: number, from: File | { screenshot: string } | { mediaId: number }) => {
    let body: BodyInit = from instanceof File ? new FormData() : JSON.stringify(from);
    if (from instanceof File) (body as FormData).set("cover", from);
    return request<Media>(`/api/media/${gameId}/cover`, { method: "PUT", body });
  },
  gamePlayInfo: (gameId: number) => request<GamePlayInfo>(`/api/media/${gameId}/play`),
  gamePlayURL: (gameId: number) => `/api/media/${gameId}/play/`,
  // Turn a scrap of (spoken) natural language into a fuller prompt + negative prompt.
  optimizePrompt: (text: string) =>
    request<{ prompt: string; negativePrompt: string }>("/api/imagegen/prompt", {
      method: "POST",
      body: JSON.stringify({ text }),
    }),

  // Generation is slow (tens of seconds on CPU, longer for a batch); give it room.
  generate: (params: GenerateParams) =>
    request<GenerateResult>(
      "/api/imagegen/generate",
      { method: "POST", body: JSON.stringify(params) },
      10 * 60_000,
    ),

  /** A few seconds of video through ComfyUI. Minutes, not seconds: the server holds
      the run past a proxy's timeout, and the result is collected with genProgress. */
  makeClip: (params: ClipParams) =>
    request<GenerateResult>("/api/imagegen/clip", { method: "POST", body: JSON.stringify(params) }, params.detach ? 2 * 60_000 : 16 * 60_000),
  /** A finished clip, enlarged: a new clip beside it, collected as a clip is. */
  upscaleClip: (params: ClipUpscaleParams) =>
    request<GenerateResult>("/api/imagegen/clip/upscale", { method: "POST", body: JSON.stringify(params) }, params.detach ? 2 * 60_000 : 16 * 60_000),

  /** A finished clip with its background cut away on the server: a new clip beside it. */
  matteClip: (params: { jobId?: string; gallery?: string; id?: string; outfit?: OutfitClipRef; board?: string; noGallery?: boolean; detach?: boolean; grid?: { cols: number; rows: number } }) =>
    request<GenerateResult>("/api/imagegen/clip/matte", { method: "POST", body: JSON.stringify(params) }, params.detach ? 2 * 60_000 : 16 * 60_000),
  /** A picture's matte from the server's background-removal model: a greyscale PNG at
      its size, white where she is. */
  matteMask: (picture: Blob) => fetchBlob("/api/imagegen/matte", { method: "POST", body: picture }, 150_000),

  /** The model files the saved ComfyUI offers, for the Video settings' pickers.
      `rescan` first nudges a ComfyUI on a share that hides new files from it. */
  comfyModels: (rescan = false) => request<ComfyModels>(`/api/imagegen/comfy/models${rescan ? "?rescan=1" : ""}`),
  /** Asks ComfyUI-Manager to restart ComfyUI; follow comfyModels until it answers. */
  comfyRestart: () => request<{ status: string }>("/api/imagegen/comfy/restart", { method: "POST" }, 40_000),
  comfyNotes: () => request<{ notes: Record<string, ComfyNote> }>("/api/imagegen/comfy/notes"),
  comfyCoverURL: (name: string, v: number) => `/api/imagegen/comfy/cover?name=${encodeURIComponent(name)}&v=${v}`,
  setComfyTriggers: (name: string, triggers: string[]) =>
    request<void>("/api/imagegen/comfy/notes", { method: "PUT", body: JSON.stringify({ name, triggers }) }),
  /** Words, defaults or both; what is left out stays as it is. */
  setComfyNote: (name: string, note: { triggers?: string[]; defaults?: ComfyDefaults }) =>
    request<void>("/api/imagegen/comfy/notes", { method: "PUT", body: JSON.stringify({ name, ...note }) }),
  /** A cover from a picture (a data URL), a gallery picture or clip, a Civitai still by
      its address, or none. */
  setComfyCover: (name: string, from: { imageData?: string; galleryName?: string; url?: string; clear?: boolean }) =>
    request<void>("/api/imagegen/comfy/cover", { method: "PUT", body: JSON.stringify({ name, ...from }) }, 40_000),
  /** Links a file to the Civitai version it is — by a version id, a page's address, or
      with neither by hashing the file — and fills what the file has no words, defaults
      or cover for. `unlink` forgets the link. Answers the note as it is now. */
  comfyLink: (body: { name: string; kind?: ComfyFileKind; versionId?: number; url?: string; unlink?: boolean }) =>
    request<{ note: ComfyNote }>("/api/imagegen/comfy/civitai", { method: "POST", body: JSON.stringify(body) }, 250_000),
  /** Deletes one file from ComfyUI's folder for its kind, and what was kept of it. */
  deleteComfyFile: (kind: ComfyFileKind, name: string) =>
    request<void>(`/api/imagegen/comfy/file?kind=${kind}&name=${encodeURIComponent(name)}`, { method: "DELETE" }, 40_000),

  /** Who has the graphics card, and giving it to one program. A switch to her model
      waits for it to load, which takes a minute or two. */
  gpuState: () => request<GpuState>("/api/gpu", {}, 15_000),
  aiRestartState: () => request<AiRestartState>("/api/ai/restart", {}, 15_000),
  /** Waits for the restart: her model's reload is a minute or two. */
  aiRestart: (id: AiTool["id"]) =>
    request<{ how: "self" | "docker"; message: string; container?: string }>(`/api/ai/restart/${id}`, { method: "POST" }, 11 * 60_000),
  gpuSwitch: (to: GpuApp["id"]) =>
    request<{ state: GpuState; problems: string[] }>("/api/gpu", { method: "POST", body: JSON.stringify({ to }) }, 11 * 60_000),
  comfyCheck: () => request<{ checks: GenCheck[] }>("/api/imagegen/comfy/check", { method: "POST" }, 65_000),

  /**
   * What the generator has drawn so far of a run named by jobId: the step count and,
   * when it published one, a small preview as a data: URL. `seen` is the last seq the
   * caller had, so an unchanged preview is not re-sent.
   */
  genProgress: (jobId: string, seen: number) =>
    request<GenProgress>(`/api/imagegen/progress/${encodeURIComponent(jobId)}?seen=${seen}`, {}, 10_000),
  /** Stops a run named by jobId; the generate call then rejects with "cancelled". */
  cancelGenerate: (jobId: string) =>
    request<{ cancelled: boolean }>(`/api/imagegen/cancel/${encodeURIComponent(jobId)}`, { method: "POST" }, 10_000),

  // Streams an in-memory preview through its short-lived opaque id. Reads remain
  // available after a web session expires; replacing, deleting and saving stay gated.
  genPreviewURL: (id: string) => `/api/imagegen/preview/${encodeURIComponent(id)}`,

  replaceGenPreview: (id: string, imageData: string) =>
    request<{ status: string }>(`/api/imagegen/preview/${encodeURIComponent(id)}`, {
      method: "PUT",
      body: JSON.stringify({ imageData }),
    }),

  deleteGenPreview: (id: string) =>
    request<{ status: string }>(`/api/imagegen/preview/${encodeURIComponent(id)}`, {
      method: "DELETE",
    }),

  saveGenerated: (body: { id: string; title?: string; tags?: string[]; info?: unknown }) =>
    request<{ id: number; existed: boolean }>("/api/imagegen/save", {
      method: "POST",
      body: JSON.stringify(body),
    }),

  // Cover art is read from and written to InvokeAI's model manager.
  modelThumbURL: (model: string) => `/api/imagegen/model-thumb?model=${encodeURIComponent(model)}`,
  setModelThumb: (body: { model: string; previewId?: string; galleryName?: string }) =>
    request<{ status: string }>("/api/imagegen/model-thumb", {
      method: "PUT",
      body: JSON.stringify(body),
    }),
  /** A LoRA's cover, from a just-made preview or a gallery picture. On A1111 this is
      the preview file beside the LoRA, so it needs the models folder. */
  setLoraThumb: (body: { model: string; previewId?: string; galleryName?: string }) =>
    request<{ status: string }>("/api/imagegen/lora-thumb", {
      method: "PUT",
      body: JSON.stringify(body),
    }, 40_000),

  chatStatus: () => request<ChatStatus>("/api/chat/status", {}, 12_000),
  // Bounded, like every other chat call. This one is what the Chat screen blocks its
  // spinner on, so an unbounded fetch here is the difference between "an error you can
  // act on" and a view that spins forever with nothing on screen to explain it.
  chatWorkspace: () => request<ChatWorkspace>("/api/chat/workspace", {}, 30_000),
  chatModels: () => request<ChatModels>("/api/chat/models", {}, 20_000),
  loadChatModel: (modelName: string, args: Record<string, unknown> = {}, settings: Record<string, unknown> = {}, remember = true) =>
    request<{ status: string; loaded: string }>("/api/chat/models/load", {
      method: "POST", body: JSON.stringify({ modelName, args, settings, remember }),
    }, 10 * 60_000),
  unloadChatModel: () => request<{ status: string }>("/api/chat/models/unload", { method: "POST" }, 130_000),
  /** Downloads a piper voice onto the server in the background; status lists it until installed. */
  downloadTTSVoice: (id: string) =>
    request<{ downloading: string }>("/api/tts/voices/download", { method: "POST", body: JSON.stringify({ id }) }, 20_000),
  deleteTTSVoice: (id: string) =>
    request<{ deleted: string }>(`/api/tts/voices/${encodeURIComponent(id)}`, { method: "DELETE" }, 20_000),
  ttsVoiceErrors: () => request<Record<string, string>>("/api/tts/voices/errors", {}, 10_000),
  /** The loader menu, remembered per-model arguments and LoRAs; see ChatBackendInfo. */
  chatBackendInfo: () => request<ChatBackendInfo>("/api/chat/backend", {}, 20_000),
  /** Applies exactly this set of LoRAs to the loaded model; an empty list clears them. */
  setChatLoras: (names: string[]) =>
    request<{ available: string[]; loaded: string[] }>("/api/chat/loras", { method: "POST", body: JSON.stringify({ names }) }, 5 * 60_000),
  /** Stops the reply text-generation-webui is writing; the turn returns what it had. */
  stopChat: () => request<{ stopped: boolean }>("/api/chat/stop", { method: "POST" }, 12_000),
  /** Counts tokens with the loaded model's own tokenizer, or estimates when it cannot. */
  countChatTokens: (text: string) =>
    request<{ tokens: number; exact: boolean }>("/api/chat/tokens", { method: "POST", body: JSON.stringify({ text }) }, 20_000),

  /** What deleting a model would actually remove: the path, every file, the bytes, and
      whether it is the resident model. Read before asking, so the confirmation can show
      what is being lost. Admin-only. */
  inspectChatModel: (model: string) =>
    request<ChatModelInspection>(`/api/chat/models/inspect?model=${encodeURIComponent(model)}`, {}, 30_000),
  /** Deletes a model. `confirm` must repeat the model's name — a boolean would be
      satisfied by any retry and proves nothing about what the user saw. Moves to a
      recoverable trash folder unless `permanent`. */
  deleteChatModel: (model: string, confirm: string, permanent = false) =>
    request<ChatModelDeletion>("/api/chat/models/delete", {
      method: "POST",
      body: JSON.stringify({ model, confirm, permanent }),
    }, 120_000),
  /** Summarises the older part of a conversation, folding in the summary so far. The
      caller keeps the answer and drops the messages it stands for. */
  compressChat: (body: { characterId: string; summary?: string; messages: ChatMessage[] }) =>
    request<{ summary: string }>("/api/chat/compress", { method: "POST", body: JSON.stringify(body) }, 200_000),
  saveChatWorkspace: (workspace: ChatWorkspace) =>
    request<ChatWorkspace>("/api/chat/workspace", {
      method: "PUT",
      body: JSON.stringify(workspace),
    }, 30_000),
  /** `subject` says who the picture is of when the uploader knows ("self" or
      "other"); left out, the scanner decides from the tags. */
  uploadChatImage: (body: { characterId: string; name: string; imageData: string; tags?: string[]; subject?: string }) =>
    request<ChatImage>("/api/chat/images", { method: "POST", body: JSON.stringify(body) }, 120_000),
  deleteChatImage: (id: string) =>
    request<{ status: string }>(`/api/chat/images/${encodeURIComponent(id)}`, { method: "DELETE" }),
  chatImageURL: (id: string) => `/api/chat/images/${encodeURIComponent(id)}`,
  /** One character's gallery as a zip with a manifest of tags and recipes — "hers" (what
      she sends as herself), "others" (what was shared with her) or "all". A plain
      download, decrypted by the server straight into the response. */
  chatImagesExportURL: (characterID: string, shelf: "hers" | "others" | "all" = "hers") =>
    `/api/chat/images/export?${new URLSearchParams({ character: characterID, shelf })}`,
  /** Her Live2D model, and whether Cubism Core is on the server. See api/libby_live2d.go. */
  libbyLive2D: () => request<Live2DView>("/api/libby/live2d"),
  /** Her model folder, zipped. Replaces any model she had. */
  uploadLive2D: (zip: File) => request<Live2DView>("/api/libby/live2d", { method: "POST", body: zip }, 600_000),
  updateLive2D: (change: Partial<import("./live2d-face.js").Live2DSettings>) =>
    request<import("./live2d-face.js").Live2DSettings>("/api/libby/live2d", { method: "PATCH", body: JSON.stringify(change) }),
  deleteLive2D: () => request<void>("/api/libby/live2d", { method: "DELETE" }),
  /** Admin: puts Live2D's Cubism Core on the server, from a file or from Live2D's CDN. */
  uploadLive2DCore: (file: File) => request<{ core: boolean }>("/api/libby/live2d/core", { method: "POST", body: file }, 60_000),
  fetchLive2DCore: () => request<{ core: boolean }>("/api/libby/live2d/core/fetch", { method: "POST" }, 90_000),
  /** Her shelf of reaction images. */
  libbyStickers: () => request<{ items: LibbySticker[] }>("/api/libby/stickers"),
  /** Puts one file on the shelf as it is — the body is the file. With no label the
      server makes one from the file's name. */
  uploadLibbySticker: (file: File, label = "") => {
    const q = new URLSearchParams({ filename: file.name });
    if (label.trim()) q.set("label", label.trim());
    return request<LibbySticker>(`/api/libby/stickers?${q}`, { method: "POST", body: file }, 120_000);
  },
  updateLibbySticker: (id: string, change: { label?: string; tags?: string[] }) =>
    request<LibbySticker>(`/api/libby/stickers/${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(change) }),
  deleteLibbySticker: (id: string) =>
    request<void>(`/api/libby/stickers/${encodeURIComponent(id)}`, { method: "DELETE" }),
  libbyStickerURL: (id: string) => `/api/libby/stickers/${encodeURIComponent(id)}`,
  /** A card character's expression pack — SillyTavern's sprites, file names by label.
      Libby has none: her face is her wardrobe. See chat_expressions.go. */
  expressions: (characterId: string) =>
    request<ExpressionPack>(`/api/chat/characters/${encodeURIComponent(characterId)}/expressions`),
  /** Pictures named by expression, or a zip of them (a SillyTavern sprite pack). */
  uploadExpressions: (characterId: string, files: File[]) => {
    const fd = new FormData();
    for (const file of files) fd.append("files", file, file.name);
    return request<ExpressionPack & { saved: string[]; skipped: string[] }>(
      `/api/chat/characters/${encodeURIComponent(characterId)}/expressions`, { method: "POST", body: fd }, 300_000);
  },
  /** One sprite by file name, or with none the whole pack. */
  deleteExpression: (characterId: string, file?: string) =>
    request<ExpressionPack>(`/api/chat/characters/${encodeURIComponent(characterId)}/expressions${file ? `/${encodeURIComponent(file)}` : ""}`, { method: "DELETE" }),
  expressionURL: (characterId: string, file: string) =>
    `/api/chat/characters/${encodeURIComponent(characterId)}/expressions/${encodeURIComponent(file)}`,
  /** chub.ai's cards, fetched by the server: this origin may not leave itself. */
  chubSearch: (query: ChubQuery) => {
    const params = new URLSearchParams({ q: query.q, page: String(query.page), sort: query.sort,
      nsfw: query.nsfw ? "1" : "0", expressions: query.expressions ? "1" : "0" });
    return request<ChubPage>(`/api/chub/search?${params}`, {}, 60_000);
  },
  /** A card's page: its fields, lorebook, expression pack and figures. */
  chubDetails: (path: string) =>
    request<ChubDetails>(`/api/chub/details?path=${encodeURIComponent(path)}`, {}, 60_000),
  /** The pictures people posted to a card's gallery, a page at a time. */
  chubGallery: (id: number, page: number) =>
    request<ChubGalleryPage>(`/api/chub/gallery?id=${id}&page=${page}`, {}, 60_000),
  /** One card as a V2 card object, its art as a data URL, and how many expressions it has. */
  chubCharacter: (path: string) =>
    request<ChubCharacter>(`/api/chub/character?path=${encodeURIComponent(path)}`, {}, 90_000),
  /** Files a chub card's expression pack into a card character's own. */
  chubExpressions: (path: string, characterId: string) =>
    request<ExpressionPack & { saved: string[]; skipped: string[] }>("/api/chub/expressions",
      { method: "POST", body: JSON.stringify({ path, characterId }) }, 300_000),
  loraThumbURL: (name: string) => `/api/imagegen/lora-thumb?name=${encodeURIComponent(name)}`,

  // ── character library ──────────────────────────────────────────────────────
  // Reusable prompt fragments with a name and a face; stored encrypted server-side.

  characters: () => request<{ characters: GenCharacter[] }>("/api/imagegen/characters"),
  saveCharacter: (body: {
    id?: string;
    name: string;
    prompt: string;
    negativePrompt?: string;
    description?: string;
    previewId?: string;
    imageData?: string;
  }) =>
    request<GenCharacter>("/api/imagegen/characters", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  deleteCharacter: (id: string) =>
    request<{ status: string }>(`/api/imagegen/characters/${encodeURIComponent(id)}`, {
      method: "DELETE",
    }),
  characterThumbURL: (id: string) => `/api/imagegen/characters/${encodeURIComponent(id)}/thumb`,

  // ── pose library ───────────────────────────────────────────────────────────
  // The same shape as characters, for what the subject is doing.

  poses: () => request<{ poses: GenPose[] }>("/api/imagegen/poses"),
  savePose: (body: {
    id?: string;
    name: string;
    prompt: string;
    negativePrompt?: string;
    description?: string;
    previewId?: string;
    imageData?: string;
  }) =>
    request<GenPose>("/api/imagegen/poses", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  deletePose: (id: string) =>
    request<{ status: string }>(`/api/imagegen/poses/${encodeURIComponent(id)}`, {
      method: "DELETE",
    }),
  poseThumbURL: (id: string) => `/api/imagegen/poses/${encodeURIComponent(id)}/thumb`,

  // ── wildcards ──────────────────────────────────────────────────────────────
  // Named lists a prompt draws from with __name__; expanded server-side on generate.

  wildcards: () => request<{ wildcards: GenWildcard[] }>("/api/imagegen/wildcards"),
  saveWildcard: (body: { id?: string; name: string; entries?: string[]; text?: string }) =>
    request<GenWildcard>("/api/imagegen/wildcards", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  deleteWildcard: (id: string) =>
    request<{ status: string }>(`/api/imagegen/wildcards/${encodeURIComponent(id)}`, {
      method: "DELETE",
    }),

  /** How a library image was made, for opening it in the studio again. */
  mediaGeneration: (id: number) => request<MediaGeneration>(`/api/media/${id}/generation`, {}, 15_000),

  /** Puts a library picture into her chat as something she sent, and marks it as a
      picture of her. Lands in her most recent conversation unless one is named. */
  libbySend: (body: { mediaId: number; text?: string; conversationId?: string; snap?: boolean; mood?: string }) =>
    request<{ conversationId: string; messageId: string }>("/api/libby/send", {
      method: "POST",
      body: JSON.stringify(body),
    }),

  // ── model metadata (InvokeAI model manager) ────────────────────────────────
  // Reads and writes the generator's own model records, so edits here are the
  // same edits InvokeAI's model manager would make.

  modelMeta: (name: string) =>
    request<GenModelMeta>(`/api/imagegen/model?name=${encodeURIComponent(name)}`, {}, 20_000),
  patchModelMeta: (body: {
    key: string;
    name?: string;
    description?: string;
    triggerPhrases?: string[];
    defaults?: GenModelMeta["defaults"];
  }) =>
    request<GenModelMeta>("/api/imagegen/model", {
      method: "PATCH",
      body: JSON.stringify(body),
    }, 25_000),

  // ── InvokeAI gallery ───────────────────────────────────────────────────────
  // The studio's gallery — InvokeAI's own, or on A1111 the one OppaiLib keeps —
  // browsed and pruned from here. Save copies an InvokeAI image into the library and
  // moves OppaiLib's out of the gallery into it.

  galleryBoards: () => request<{ boards: GalleryBoard[] }>("/api/imagegen/gallery/boards", {}, 20_000),
  createGalleryBoard: (name: string) =>
    request<GalleryBoard>("/api/imagegen/gallery/boards", {
      method: "POST",
      body: JSON.stringify({ name }),
    }, 20_000),
  /** Renames a folder of the studio's own gallery (InvokeAI's boards are renamed there). */
  renameGalleryBoard: (id: string, name: string) =>
    request<GalleryBoard>(`/api/imagegen/gallery/boards/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: JSON.stringify({ name }),
    }, 20_000),
  /** Makes one of a board's pictures its card's cover; "" goes back to its newest. */
  setGalleryBoardCover: (id: string, cover: string) =>
    request<void>(`/api/imagegen/gallery/boards/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: JSON.stringify({ cover }),
    }, 20_000),
  // Removes the board itself; its images survive, dropped back to Uncategorized.
  deleteGalleryBoard: (id: string) =>
    request<{ status: string }>(`/api/imagegen/gallery/boards/${encodeURIComponent(id)}`, {
      method: "DELETE",
    }, 20_000),
  /** One page of a board. With `stacks`, an original stands for its versions and they
      are left out — the studio's own gallery; InvokeAI's ignores it. */
  galleryImages: (board: string, offset = 0, limit = 60, sort: GallerySort = "newest", type?: GalleryType, stacks = false) =>
    request<GalleryPage>(
      `/api/imagegen/gallery/images?board=${encodeURIComponent(board)}&offset=${offset}&limit=${limit}&sort=${sort}` +
        (type ? `&type=${type}` : "") + (stacks ? "&stacks=1" : ""),
      {},
      20_000,
    ),
  /** The stack an item belongs to: its original first, then each version, oldest first.
      Empty on InvokeAI's gallery, which keeps none. */
  galleryVersions: (name: string) =>
    request<{ items: GalleryImage[] }>(`/api/imagegen/gallery/image/${encodeURIComponent(name)}/versions`, {}, 20_000),
  /** Keeps a cut-out of a gallery picture beside it, as a version of it. */
  keepGalleryCutout: (name: string, png: Blob) =>
    request<{ name: string; width: number; height: number }>(`/api/imagegen/gallery/image/${encodeURIComponent(name)}/cutout`, {
      method: "POST",
      headers: { "Content-Type": "image/png" },
      body: png,
    }, 60_000),
  /** The gallery item as a file to save, named for what it is ("Picture 12 (upscaled).png"). */
  galleryDownloadURL: (name: string) => `/api/imagegen/gallery/image/${encodeURIComponent(name)}?download=1`,
  /** A zip of pictures and clips with their parameters written in and beside them, for
      Civitai: the names given, or a whole board narrowed by type. A plain download —
      the browser saves it as it comes, rather than the page holding it. */
  galleryExportURL: (what: { names?: string[]; board?: string; type?: GalleryType }) => {
    const q = new URLSearchParams();
    if (what.names?.length) q.set("names", what.names.join(","));
    else if (what.board) q.set("board", what.board);
    if (what.type && !what.names?.length) q.set("type", what.type);
    return `/api/imagegen/gallery/export?${q}`;
  },
  galleryThumbURL: (name: string) => `/api/imagegen/gallery/image/${encodeURIComponent(name)}/thumb`,
  galleryFullURL: (name: string) => `/api/imagegen/gallery/image/${encodeURIComponent(name)}`,
  /** A gallery picture made pixel art and not kept: the PNG the Pixelate dialog shows. */
  pixelatePreview: (req: PixelateRequest, signal?: AbortSignal) =>
    fetchBlob("/api/imagegen/pixelate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...req, preview: true }),
      signal,
    }, 60_000),
  /** A gallery picture made pixel art, the copy kept beside it in its folder. */
  pixelatePicture: (req: PixelateRequest) =>
    request<{ name: string; width: number; height: number }>("/api/imagegen/pixelate", {
      method: "POST",
      body: JSON.stringify(req),
    }, 60_000),
  galleryImageMetadata: (name: string) =>
    request<GalleryImageMetadata>(
      `/api/imagegen/gallery/image/${encodeURIComponent(name)}/metadata`,
      {},
      20_000,
    ),
  /** Deletes a gallery item; with `stack`, every version of it too (the studio's own
      gallery — without, the oldest version stands for the rest). */
  deleteGalleryImage: (name: string, stack = false) =>
    request<{ status: string }>(`/api/imagegen/gallery/image/${encodeURIComponent(name)}${stack ? "?stack=1" : ""}`, {
      method: "DELETE",
    }),
  deleteGalleryImages: (names: string[], stacks = false) =>
    request<{ status: string }>("/api/imagegen/gallery/delete", {
      method: "POST",
      body: JSON.stringify({ names, stacks: stacks || undefined }),
    }, 40_000),
  addGalleryImagesToBoard: (board: string, names: string[]) =>
    request<{ status: string }>("/api/imagegen/gallery/board", {
      method: "POST",
      body: JSON.stringify({ board, names }),
    }, 40_000),
  saveGalleryImage: (body: { name?: string; names?: string[]; title?: string; tags?: string[] }) =>
    request<{ id: number; ids?: number[]; existed?: boolean; moved?: boolean }>("/api/imagegen/gallery/save", {
      method: "POST",
      body: JSON.stringify(body),
    }, 90_000),

  // ── Civitai browser ────────────────────────────────────────────────────────
  // The public catalogue via civitai.red, proxied through the server. Install
  // hands a download URL to InvokeAI, which fetches the file itself.

  civitaiSearch: (opts: CivitaiSearchOpts = {}) => {
    const p = new URLSearchParams();
    if (opts.q) p.set("q", opts.q);
    if (opts.type) p.set("type", opts.type);
    if (opts.category) p.set("category", opts.category);
    if (opts.sort) p.set("sort", opts.sort);
    if (opts.period) p.set("period", opts.period);
    for (const b of [opts.base ?? []].flat()) if (b) p.append("base", b);
    if (opts.creator) p.set("creator", opts.creator);
    if (opts.nsfw === false) p.set("nsfw", "0");
    if (opts.cursor) p.set("cursor", opts.cursor);
    return request<{ items: CivitaiModel[]; nextCursor?: string }>(
      `/api/imagegen/civitai/search?${p}`,
      {},
      45_000,
    );
  },
  civitaiModel: (id: number) =>
    request<CivitaiModel>(`/api/imagegen/civitai/models/${id}`, {}, 45_000),
  civitaiImages: (opts: { versionId?: number; modelId?: number; postId?: number; collectionId?: number; username?: string; sort?: string; period?: string; nsfw?: boolean; cursor?: string }) => {
    const p = new URLSearchParams();
    if (opts.versionId) p.set("versionId", String(opts.versionId));
    if (opts.modelId) p.set("modelId", String(opts.modelId));
    if (opts.postId) p.set("postId", String(opts.postId));
    if (opts.collectionId) p.set("collectionId", String(opts.collectionId));
    if (opts.username) p.set("username", opts.username);
    if (opts.sort) p.set("sort", opts.sort);
    if (opts.period) p.set("period", opts.period);
    if (opts.nsfw === false) p.set("nsfw", "0");
    if (opts.cursor) p.set("cursor", opts.cursor);
    return request<{ items: CivitaiImage[]; nextCursor?: string; withPrompts: number; keySet: boolean }>(`/api/imagegen/civitai/images?${p}`, {}, 45_000);
  },
  civitaiCategories: () =>
    request<{ categories: CivitaiCategory[] }>("/api/imagegen/civitai/categories", {}, 30_000),
  civitaiImageURL: (u: string) => `/api/imagegen/civitai/image?url=${encodeURIComponent(u)}`,
  /** Who the configured API key belongs to; rejects when there is no key. */
  civitaiMe: () => request<CivitaiMe>("/api/imagegen/civitai/me", {}, 30_000),
  /** Someone's posts, newest first. A page is a page of their pictures grouped by
   *  post, so a post can continue onto the next page. */
  civitaiPosts: (opts: { username: string; nsfw?: boolean; cursor?: string }) => {
    const p = new URLSearchParams({ username: opts.username });
    if (opts.nsfw === false) p.set("nsfw", "0");
    if (opts.cursor) p.set("cursor", opts.cursor);
    return request<{ items: CivitaiPost[]; nextCursor?: string }>(`/api/imagegen/civitai/posts?${p}`, {}, 45_000);
  },
  /** Public collections by name — the only filter the catalogue honours. */
  civitaiCollections: (opts: { q?: string; sort?: "newest" | "followers"; cursor?: string } = {}) => {
    const p = new URLSearchParams();
    if (opts.q) p.set("q", opts.q);
    if (opts.sort) p.set("sort", opts.sort);
    if (opts.cursor) p.set("cursor", opts.cursor);
    return request<{ items: CivitaiCollection[]; nextCursor?: string }>(`/api/imagegen/civitai/collections?${p}`, {}, 45_000);
  },
  /** Install a version into InvokeAI. The ids let the server dress the model with
   *  the catalogue's cover, description and trigger words once the file is in. */
  /** With target "comfy" the file goes into ComfyUI's models folder for clips, and
      pair brings the other half of a Wan 2.2 pair with it. */
  civitaiInstall: (url: string, ids?: { modelId: number; versionId: number; target?: "comfy"; pair?: boolean }) =>
    request<InstallJob>("/api/imagegen/civitai/install", {
      method: "POST",
      body: JSON.stringify({ url, ...ids }),
    }, 30_000),
  civitaiInstalls: () => request<{ jobs: InstallJob[] }>("/api/imagegen/civitai/installs", {}, 20_000),
  /** Downloads into ComfyUI, and the folders they go to. */
  comfyInstalls: () =>
    request<{ jobs: InstallJob[]; places: ComfyPlaces }>("/api/imagegen/civitai/installs?target=comfy", {}, 20_000),
  /** The studio's models with their Civitai records, matched by file hash. The
   *  first call after new models arrive asks the catalogue, so it is given time. */
  civitaiInstalled: (refresh = false) =>
    request<{ models: CivitaiInstalled[] }>(`/api/imagegen/civitai/installed${refresh ? "?refresh=1" : ""}`, {}, 100_000),
  /** Apply the catalogue's cover, description and trigger words to one model now. */
  civitaiSync: (key: string, versionId?: number) =>
    request<CivitaiLink | Record<string, never>>("/api/imagegen/civitai/sync", {
      method: "POST",
      body: JSON.stringify({ key, versionId: versionId ?? 0 }),
    }, 70_000),
  // ── LoRA categories ────────────────────────────────────────────────────────
  // A fixed list (lora-categories.ts); see backend/internal/api/lora_categories.go.

  /** Files LoRAs under a category, or under none with "". */
  loraCategoryAssign: (category: string, loras: string[]) =>
    request<void>("/api/imagegen/lora-categories/assign",
      { method: "POST", body: JSON.stringify({ category, loras }) }, 20_000),
  /** Files unsorted LoRAs by their Civitai model's category tag, found by hash —
      at most 24 a call, so the caller can show how far it has got. */
  loraCategoryCivitai: (loras: string[]) =>
    request<{ results: LoraCivitaiResult[] }>("/api/imagegen/lora-categories/civitai",
      { method: "POST", body: JSON.stringify({ loras }) }, 110_000),

  /** Fetches what a family is missing into Forge's models folder. */
  getModules: (family: string) =>
    request<{ jobs: { id: number; status: string }[] }>("/api/imagegen/modules/get",
      { method: "POST", body: JSON.stringify({ family }) }, 30_000),
  /** Asks Civitai what files are built on, by hash — at most 24 a call. What it learns
      is kept, so the next status has it. */
  basesCivitai: (keys: string[]) =>
    request<{ results: { key: string; base?: string; outcome: string }[] }>("/api/imagegen/bases/civitai",
      { method: "POST", body: JSON.stringify({ keys }) }, 110_000),

  // ── names ──────────────────────────────────────────────────────────────────
  // LoRAs and detectors named after what Civitai says they are; see
  // backend/internal/api/model_names.go.

  /** What Civitai would call each one — at most 24 a call. Renames nothing. */
  suggestNames: (kind: NamedKind, names: string[]) =>
    request<{ suggestions: NameSuggestion[] }>("/api/imagegen/names/suggest",
      { method: "POST", body: JSON.stringify({ kind, names }) }, 110_000),
  /** Renames the files; a name that fails leaves the others done. */
  renameModels: (kind: NamedKind, renames: { name: string; to: string }[]) =>
    request<{ renamed: ModelRename[]; failed: { name: string; error: string }[] }>("/api/imagegen/names/rename",
      { method: "POST", body: JSON.stringify({ kind, renames }) }, 5 * 60_000),
  // ── transferring models between generators ─────────────────────────────────
  // Sides are named by id, never a path: see backend/internal/api/model_transfer.go.

  modelTransfer: () => request<{ places: TransferPlace[]; job: TransferJob | null }>("/api/imagegen/transfer"),
  planModelTransfer: (body: { from: string; to: string; kinds: TransferKind[] }) =>
    request<TransferPlan>("/api/imagegen/transfer/plan", { method: "POST", body: JSON.stringify(body) }, 5 * 60_000),
  startModelTransfer: (body: { from: string; to: string; kinds: TransferKind[] }) =>
    request<TransferJob>("/api/imagegen/transfer", { method: "POST", body: JSON.stringify(body) }, 5 * 60_000),
  stopModelTransfer: () => request<{ status: string }>("/api/imagegen/transfer", { method: "DELETE" }),

  /** Asks Automatic1111 to restart itself; it answers at once and comes back later. */
  restartGenerator: () =>
    request<{ status: string }>("/api/imagegen/restart", { method: "POST" }, 35_000),

  // ── ADetailer's detectors ──────────────────────────────────────────────────
  // Its folder and the Civitai shop for it; see backend/internal/api/detectors.go.

  detectors: () =>
    request<{ detectors: DetectorInfo[]; folder: boolean; listError?: string; folderError?: string }>(
      "/api/imagegen/detectors", {}, 25_000),
  deleteDetector: (key: string) =>
    request<void>(`/api/imagegen/detectors?key=${encodeURIComponent(key)}`, { method: "DELETE" }, 20_000),
  detectorShop: (opts: { q?: string; nsfw?: boolean; cursor?: string } = {}) => {
    const p = new URLSearchParams();
    if (opts.q) p.set("q", opts.q);
    if (opts.nsfw === false) p.set("nsfw", "0");
    if (opts.cursor) p.set("cursor", opts.cursor);
    return request<{ items: CivitaiDetector[]; nextCursor?: string }>(`/api/imagegen/detectors/civitai?${p}`, {}, 45_000);
  },
  installDetector: (modelId: number, versionId: number) =>
    request<InstallJob>("/api/imagegen/detectors/install",
      { method: "POST", body: JSON.stringify({ modelId, versionId }) }, 45_000),

  // ── LoRA training ──────────────────────────────────────────────────────────
  // Runs on the trainer, followed by the server; see backend/internal/api/lora_training.go.

  trainList: () =>
    request<{ configured: boolean; tagger?: boolean; trainer?: TrainerHealth; trainerError?: string; trainings: Training[] }>(
      "/api/imagegen/train", {}, 20_000),
  trainPreview: (body: { source: TrainSource; trigger: string; captions?: string; leaveOut?: string[]; playDown?: PlayDown[]; repeats?: number }, signal?: AbortSignal) =>
    request<TrainPreview>("/api/imagegen/train/preview", { method: "POST", body: JSON.stringify(body), signal }, 40_000),
  /** One page of an X account's pictures, to pick a set from. */
  trainTwitter: (user: string, cursor = "") =>
    request<TwitterMediaPage>(
      `/api/imagegen/train/twitter?user=${encodeURIComponent(user)}${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ""}`,
      {}, 60_000),
  /** Downloads the kept pictures into a training set, in the background. */
  trainImport: (body: {
    /** `post`, with `url` blank, is a source's post the server reads for its file. */
    items: { url: string; source?: string; title?: string; post?: { source: string; feed: string } }[];
    setId?: number;
    setName?: string;
  }) => request<TrainTask>("/api/imagegen/train/import", { method: "POST", body: JSON.stringify(body) }, 30_000),
  // Training sets: a LoRA's pictures, kept out of the library (api/lora_sets.go).
  trainSets: () => request<{ sets: TrainSet[] }>("/api/imagegen/train-sets", {}, 20_000),
  /** The set by that name, made if there is none. */
  trainSetCreate: (name: string) =>
    request<TrainSet>("/api/imagegen/train-sets", { method: "POST", body: JSON.stringify({ name }) }, 20_000),
  trainSetRename: (id: number, name: string) =>
    request<TrainSet>(`/api/imagegen/train-sets/${id}`, { method: "PATCH", body: JSON.stringify({ name }) }, 20_000),
  trainSetDelete: (id: number) => request<void>(`/api/imagegen/train-sets/${id}`, { method: "DELETE" }, 60_000),
  /** Where the people in a picture are, found by the trainer's person detector. */
  trainDetect: (picture: Blob, conf: number) =>
    request<PeopleFound>(`/api/imagegen/train/detect?conf=${conf}`, {
      method: "POST", body: picture, headers: { "Content-Type": "application/octet-stream" },
    }, 150_000),
  trainSetUpload: (id: number, file: File) => {
    const fd = new FormData();
    fd.append("file", file);
    return request<{ id: number; existed: boolean }>(`/api/imagegen/train-sets/${id}/pictures`, { method: "POST", body: fd }, 120_000);
  },
  /** Copies library pictures into a set; with move, takes them out of the library. */
  trainSetFromLibrary: (id: number, body: { collectionId?: number; tag?: string; mediaIds?: number[]; move?: boolean }) =>
    request<{ added: number; moved: number; set: TrainSet }>(
      `/api/imagegen/train-sets/${id}/from-library`, { method: "POST", body: JSON.stringify(body) }, 150_000),
  trainPictureURL: (setId: number, id: number, thumb = false) =>
    `/api/imagegen/train-sets/${setId}/pictures/${id}${thumb ? "?thumb=1" : ""}`,
  trainPictureTags: (setId: number, id: number, body: { addTags?: string[]; removeTags?: string[] }) =>
    request<{ id: number }>(`/api/imagegen/train-sets/${setId}/pictures/${id}`, { method: "PATCH", body: JSON.stringify(body) }, 20_000),
  trainPictureDelete: (setId: number, id: number) =>
    request<void>(`/api/imagegen/train-sets/${setId}/pictures/${id}`, { method: "DELETE" }, 20_000),
  /** Tags a set's untagged pictures (or every one, with redo) in the background. */
  trainAutotag: (body: { source: TrainSource; redo?: boolean }) =>
    request<TrainTask>("/api/imagegen/train/autotag", { method: "POST", body: JSON.stringify(body) }, 40_000),
  trainTask: (id: string) => request<TrainTask>(`/api/imagegen/train-tasks/${encodeURIComponent(id)}`, {}, 15_000),
  trainStart: (body: TrainRequest) =>
    request<Training>("/api/imagegen/train", { method: "POST", body: JSON.stringify(body) }, 40_000),
  trainCancel: (id: number) =>
    request<Training>(`/api/imagegen/train/${id}/cancel`, { method: "POST" }, 30_000),
  trainDelete: (id: number) =>
    request<void>(`/api/imagegen/train/${id}`, { method: "DELETE" }, 30_000),
  trainSampleURL: (id: number, name: string) =>
    `/api/imagegen/train/${id}/sample?name=${encodeURIComponent(name)}`,

  /** What the model's Civitai page recommends: by its record once linked, or by
   *  version. Nothing is saved; the editor imports what it is given. */
  civitaiSuggest: (q: { key?: string; versionId?: number }) => {
    const params = new URLSearchParams();
    if (q.key) params.set("key", q.key);
    if (q.versionId) params.set("versionId", String(q.versionId));
    return request<{ suggestion: CivitaiSuggestion; modelName: string; keySet: boolean }>(
      `/api/imagegen/civitai/suggest?${params}`, {}, 40_000);
  },
  /** Make one of the catalogue's pictures the model's cover; the choice survives
   *  a later fetch of the same version. */
  /** Needs a Civitai API key: the site shares comments only with an account. */
  /** A comment section on Civitai: a model's, a post's or a picture's, threads opened. */
  civitaiThread: (entity: CivitaiCommentEntity, id: number, opts: { cursor?: string; sort?: "newest" | "oldest" | "reactions" } = {}) => {
    const p = new URLSearchParams({ entity, id: String(id) });
    if (opts.cursor) p.set("cursor", opts.cursor);
    if (opts.sort) p.set("sort", opts.sort);
    return request<CivitaiCommentPage>(`/api/imagegen/civitai/comments?${p}`, {}, 45_000);
  },
  civitaiComments: (modelId: number, cursor?: string) =>
    request<{ items: CivitaiComment[]; nextCursor?: string; page: string }>(
      `/api/imagegen/civitai/comments?modelId=${modelId}${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ""}`, {}, 45_000),
  civitaiCover: (key: string, url: string) =>
    request<void>("/api/imagegen/civitai/cover", { method: "POST", body: JSON.stringify({ key, url }) }, 70_000),
  /** Install another version (the newest when unsaid) and delete the current
   *  record once the new file is in and dressed. */
  civitaiUpdate: (key: string, versionId?: number) =>
    request<InstallJob>("/api/imagegen/civitai/update", {
      method: "POST",
      body: JSON.stringify({ key, versionId: versionId ?? 0 }),
    }, 70_000),
  /** Remove a model or LoRA from InvokeAI, file included when InvokeAI manages it. */
  deleteModel: (key: string) =>
    request<void>(`/api/imagegen/model?key=${encodeURIComponent(key)}`, { method: "DELETE" }, 40_000),

  // ── Libby outfits ──────────────────────────────────────────────────────────
  // User-made wardrobes for the mascot: one image per emotion, stored encrypted
  // server-side. Which outfit is worn is a per-device choice (see libby.ts).

  libbyContext: () => request<LibbyContext>("/api/libby/context", {}, 15_000),

  // ── Libby memory ─────────────────────────────────────────────────────────
  // The durable facts Libby keeps about you between conversations. She writes them from
  // her own replies on the chat path, silently; these are the user's side of that store —
  // read it, correct what she got wrong, pin what must never be forgotten, add what she
  // has not noticed, and clear it.
  libbyMemory: () => request<LibbyMemoryListing>("/api/libby/memory", {}, 15_000),
  addLibbyMemory: (body: { text: string; kind?: string; weight?: number; pinned?: boolean }) =>
    request<LibbyMemory>("/api/libby/memory", { method: "POST", body: JSON.stringify(body) }),
  // A PATCH, so only the fields present change: unpinning must not also blank the text.
  updateLibbyMemory: (id: string, body: { text?: string; kind?: string; weight?: number; pinned?: boolean }) =>
    request<LibbyMemory>(`/api/libby/memory/${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(body) }),
  clearLibbyMemory: () =>
    request<{ status: string }>("/api/libby/memory", { method: "DELETE" }),
  forgetLibbyMemory: (id: string) =>
    request<{ status: string }>(`/api/libby/memory/${encodeURIComponent(id)}`, { method: "DELETE" }),

  // ── Libby speaking first ─────────────────────────────────────────────────
  // The client owns the idle timer — it is the only thing that knows whether anyone is
  // looking at the screen — but the server owns the decision: quiet hours, how often, and
  // how long she keeps trying before she gives up on being answered. Unlike an in-memory
  // guard, its state survives the reload that used to buy another nudge every time.
  libbyAuto: () => request<LibbyAutoState>("/api/libby/auto", {}, 15_000),
  saveLibbyAuto: (settings: LibbyAutoSettings) =>
    request<{ settings: LibbyAutoSettings }>("/api/libby/auto", { method: "PUT", body: JSON.stringify(settings) }),
  // Checking changes nothing: generating her message can fail, and a check that spent the
  // allowance would let a broken backend silence her for hours.
  libbyAutoCheck: (body: { trigger: string }) =>
    request<LibbyAutoDecision>("/api/libby/auto/check", { method: "POST", body: JSON.stringify(body) }, 10_000),
  libbyAutoSent: (body: { trigger: string; detail?: string }) =>
    request<{ status: string }>("/api/libby/auto/sent", { method: "POST", body: JSON.stringify(body) }, 10_000),
  libbyAutoAnswered: () =>
    request<{ status: string }>("/api/libby/auto/answered", { method: "POST" }, 10_000),
  /** Anything she has been meaning to say that the server noticed on its own. */
  libbyAutoPending: () =>
    request<{ pending: LibbyPendingTrigger[] }>("/api/libby/auto/pending", {}, 10_000),

  // ── Libby wants ──────────────────────────────────────────────────────────
  // Her own standing desires, kept the same way as her memory. Written from her own
  // replies on the chat path (server-side, silent); these only read and clear them.
  libbyWants: () => request<{ wants: LibbyWant[] }>("/api/libby/wants", {}, 15_000),
  clearLibbyWants: () =>
    request<{ status: string }>("/api/libby/wants", { method: "DELETE" }),
  forgetLibbyWant: (id: string) =>
    request<{ status: string }>(`/api/libby/wants/${encodeURIComponent(id)}`, { method: "DELETE" }),

  // ── Libby's journal ──────────────────────────────────────────────────────
  // What she writes after a conversation goes quiet. Written by the server in the
  // background; these read it, ask for one now, and delete from it.
  libbyJournal: () => request<{ entries: LibbyJournalEntry[] }>("/api/libby/journal", {}, 15_000),
  /** Has her write about the latest conversation now. Minutes on a slow model. */
  reflectLibbyNow: () =>
    request<{ entry: LibbyJournalEntry | null; message?: string }>("/api/libby/journal/reflect", { method: "POST" }, 300_000),
  forgetJournalEntry: (id: string) =>
    request<{ status: string }>(`/api/libby/journal/${encodeURIComponent(id)}`, { method: "DELETE" }),
  clearLibbyJournal: () =>
    request<{ status: string }>("/api/libby/journal", { method: "DELETE" }),

  // ── Libby on Discord ─────────────────────────────────────────────────────
  // The token is write-only from here: it goes in through connect and is never
  // returned by anything. Everything else is the policy — who may talk to her, which
  // channels she may read, which she may post in — plus the audit log of what she
  // actually did and what was refused.
  discord: () => request<DiscordState>("/api/discord", {}, 15_000),
  connectDiscord: (token: string) =>
    request<DiscordState>("/api/discord/connect", { method: "POST", body: JSON.stringify({ token }) }, 30_000),
  disconnectDiscord: () =>
    request<{ status: string; note: string }>("/api/discord/disconnect", { method: "POST" }),
  saveDiscordSettings: (patch: Partial<Pick<DiscordState, "enabled" | "users" | "channels" | "memory" | "pollSeconds" | "perHour">>) =>
    request<DiscordState>("/api/discord/settings", { method: "PUT", body: JSON.stringify(patch) }),
  /** The servers the bot has been added to, and their channels. Listing is not
      access — nothing is read until a channel is on the allowlist. */
  discordPlaces: () =>
    request<{ servers: DiscordPlace[] }>("/api/discord/places", {}, 40_000),
  /** Sends one message as the bot, subject to the same channel allowlist. */
  discordSay: (channelId: string, text: string) =>
    request<{ status: string }>("/api/discord/say", { method: "POST", body: JSON.stringify({ channelId, text }) }),

  // ── A link handed to Libby ───────────────────────────────────────────────
  // The one path that fetches. A chat turn can only use a link that was previewed
  // here first, so a message can never make the server hit an address — and you have
  // seen what she is about to be shown before she is shown it.
  libbyLink: (url: string) =>
    request<SharedLink>("/api/libby/link", { method: "POST", body: JSON.stringify({ url }) }, 60_000),

  // ── Libby's own likeness ─────────────────────────────────────────────────
  // Which pictures in the library are of her. The label itself lives on the media row
  // as a `character:libby` tag, so it is visible and searchable like any other; these
  // endpoints own the settings, the manual verdicts, and the reference set.
  /** Libby's card as it ships, so an edited field can be put back. */
  libbyDefaultCard: () => request<ChatCharacter>("/api/chat/libby-default"),
  libbyIdentity: () => request<LibbyIdentity>("/api/libby/identity", {}, 15_000),
  saveLibbyIdentity: (settings: { auto?: boolean; floor?: number }) =>
    request<LibbyIdentity>("/api/libby/identity", { method: "PUT", body: JSON.stringify(settings) }),
  /** "This is Libby", or "this is not". A no is remembered, so recognition does not
      simply put the tag back on the next pass. */
  markLibbyIdentity: (body: { mediaId: number; isLibby: boolean; reference?: boolean }) =>
    request<LibbyIdentity>("/api/libby/identity/mark", { method: "POST", body: JSON.stringify(body) }),
  /** Runs recognition over what is already on the shelves — the ingest hook only ever
      sees imports from now on. Safe to press twice. */
  scanLibbyIdentity: () =>
    request<{ checked: number; tagged: number }>("/api/libby/identity/scan", { method: "POST" }, 120_000),

  // ── Libby bond ───────────────────────────────────────────────────────────
  // Where the two of you left off. Written from her own turns on the chat path; GET seeds
  // the opening sprite (heatNow, mood) and the settings panel, DELETE resets it.
  libbyBond: () => request<LibbyBond>("/api/libby/bond", {}, 15_000),
  resetLibbyBond: () =>
    request<{ status: string }>("/api/libby/bond", { method: "DELETE" }),

  /** Candidate poster frames for a video, evenly spaced across its running time.
      One request, because every frame read costs a decrypt of the whole blob. */
  posterFrames: (id: number, count = 20) =>
    request<{ duration: number; frames: { at: number; image: string }[] }>(
      `/api/media/${id}/frames?count=${count}`,
    ),
  /** Re-renders the poster from a chosen offset, in seconds. */
  setPoster: (id: number, at: number) =>
    request<{ status: string; at: number }>(`/api/media/${id}/thumb`, {
      method: "PUT", body: JSON.stringify({ at }),
    }),

  /** Performs one action the user has approved. The only call in the app that acts
      on something Libby said, and it exists solely to be made by an Allow button. */
  /** One of her turns, streamed. See libby-turn.ts for the events. */
  libbyTurn: (body: LibbyTurnRequest, onEvent: (event: TurnEvent) => void, signal?: AbortSignal) =>
    streamLibbyTurn(body, onEvent, signal),
  /** Rates a picture she sent, which leans what she sends next. */
  rateLibbyPhoto: (id: string, rating: "love" | "like" | "dislike" | "") =>
    request<{ image: ChatImage; sendWeights: Record<string, number> }>(`/api/libby/photos/${encodeURIComponent(id)}/rate`, {
      method: "POST", body: JSON.stringify({ rating }),
    }),
  /** Keeps a picture she sent in the library too. */
  keepLibbyPhoto: (id: string) =>
    request<{ id: number }>(`/api/libby/photos/${encodeURIComponent(id)}/keep`, { method: "POST" }, 60_000),
  libbyStories: () => request<{ stories: LibbyStory[]; unseen: number; enabled: boolean }>("/api/libby/stories"),
  seenLibbyStory: (id: string) => request<LibbyStory>(`/api/libby/stories/${encodeURIComponent(id)}/seen`, { method: "POST" }),
  /** Has her post a story now, rather than waiting for a quiet afternoon. */
  postLibbyStory: () => request<LibbyStory>("/api/libby/stories", { method: "POST" }, 6 * 60_000),
  /** One tick of watching together: the frame on screen, and she decides whether to say anything. */
  libbyWatch: (body: { conversationId?: string; mediaId: number; position: number; frame: string }) =>
    request<{ quiet?: boolean; message?: StoredChatMessage; rev?: number; conversationId?: string }>("/api/libby/watch", {
      method: "POST", body: JSON.stringify(body),
    }, 100_000),
  libbyAct: (action: LibbyAction, context: LibbyActContext = {}) =>
    request<Record<string, unknown>>("/api/libby/act", {
      method: "POST",
      body: JSON.stringify({
        kind: action.kind, prompt: action.prompt, url: action.url,
        mediaId: action.mediaId, tags: action.tags, title: action.title,
        ...context,
      }),
    }),

  libbyOutfits: () => request<{ outfits: LibbyOutfit[]; activities?: LibbyActivityDef[] }>("/api/libby/outfits"),
  // The places she can be on the call screen. See libby_backgrounds.go.
  libbyBackgrounds: () => request<LibbyBackgrounds>("/api/libby/backgrounds"),
  /** Marks one background as where she is by default; an empty id clears it. */
  setLibbyDefaultBackground: (id: string) =>
    request<{ default: string }>("/api/libby/backgrounds/default", { method: "PUT", body: JSON.stringify({ id }) }),
  saveLibbyBackground: (body: { id?: string; name: string; tags: string[] }) =>
    request<LibbyBackground>("/api/libby/backgrounds", { method: "POST", body: JSON.stringify(body) }),
  deleteLibbyBackground: (id: string) =>
    request<{ status: string }>(`/api/libby/backgrounds/${encodeURIComponent(id)}`, { method: "DELETE" }),
  setLibbyBackgroundImage: (id: string, imageData: string) =>
    request<{ status: string }>(`/api/libby/backgrounds/${encodeURIComponent(id)}/image`, {
      method: "PUT", body: JSON.stringify({ imageData }),
    }),
  libbyBackgroundURL: (id: string, v?: number) =>
    `/api/libby/backgrounds/${encodeURIComponent(id)}/image${v ? `?v=${v}` : ""}`,
  // The two pictures her own eyes are shown of her — "clothed" and "nude" — on a turn
  // about how she looks. See libby_references.go.
  libbyReferences: () => request<Record<LibbyReferenceSlot, boolean>>("/api/libby/references"),
  setLibbyReference: (slot: LibbyReferenceSlot, imageData: string) =>
    request<Record<string, boolean>>(`/api/libby/references/${slot}`, { method: "PUT", body: JSON.stringify({ imageData }) }),
  deleteLibbyReference: (slot: LibbyReferenceSlot) =>
    request<Record<string, boolean>>(`/api/libby/references/${slot}`, { method: "DELETE" }),
  libbyReferenceURL: (slot: LibbyReferenceSlot, v?: number) => `/api/libby/references/${slot}${v ? `?v=${v}` : ""}`,
  saveLibbyOutfit: (body: { id?: string; name: string; prompt?: string }) =>
    request<LibbyOutfit>("/api/libby/outfits", { method: "POST", body: JSON.stringify(body) }),
  deleteLibbyOutfit: (id: string) =>
    request<{ status: string }>(`/api/libby/outfits/${encodeURIComponent(id)}`, { method: "DELETE" }),
  setLibbyEmotion: (id: string, emotion: string, imageData: string, level = 0) =>
    request<{ status: string }>(
      `/api/libby/outfits/${encodeURIComponent(id)}/emotions/${encodeURIComponent(emotion)}${level ? `?level=${level}` : ""}`,
      { method: "PUT", body: JSON.stringify({ imageData }) },
    ),
  deleteLibbyEmotion: (id: string, emotion: string, level = 0) =>
    request<{ status: string }>(
      `/api/libby/outfits/${encodeURIComponent(id)}/emotions/${encodeURIComponent(emotion)}${level ? `?level=${level}` : ""}`,
      { method: "DELETE" },
    ),
  libbyEmotionURL: (id: string, emotion: string, level = 0, v?: number) => {
    const query = [level ? `level=${level}` : "", v ? `v=${v}` : ""].filter(Boolean).join("&");
    return `/api/libby/outfits/${encodeURIComponent(id)}/emotions/${encodeURIComponent(emotion)}${query ? `?${query}` : ""}`;
  },
  /** An outfit's cover art. `v` busts the browser cache after a cover is changed —
      the URL is otherwise stable, and a card that keeps showing the old picture is
      indistinguishable from a save that did not work. */
  libbyOutfitThumbURL: (id: string, v?: number) =>
    `/api/libby/outfits/${encodeURIComponent(id)}/thumb${v ? `?v=${v}` : ""}`,
  setLibbyOutfitThumb: (id: string, imageData: string) =>
    request<{ status: string }>(`/api/libby/outfits/${encodeURIComponent(id)}/thumb`, {
      method: "PUT", body: JSON.stringify({ imageData }),
    }),
  clearLibbyOutfitThumb: (id: string) =>
    request<{ status: string }>(`/api/libby/outfits/${encodeURIComponent(id)}/thumb`, { method: "DELETE" }),

  /** Every square generated into a wardrobe so far, without the image bytes. */
  libbyOutfitWip: (id: string) =>
    request<{ squares: LibbyWipSquare[] }>(`/api/libby/outfits/${encodeURIComponent(id)}/wip`),
  /** Files one generated square. Overwrites whatever take was there before, which is
      what makes a redo a replacement rather than a second copy. */
  putLibbyOutfitWip: (
    id: string,
    emotion: string,
    level: number,
    body: {
      imageData: string;
      filename?: string;
      seed?: number;
      reviewed?: boolean;
      config?: string;
      info?: unknown;
      /** The outfit's clothing terms as sent to the generator, so the wardrobe can be
          drawn again from chat in the same clothes. */
      clothing?: string;
    },
  ) =>
    request<LibbyWipSquare>(
      `/api/libby/outfits/${encodeURIComponent(id)}/wip/${encodeURIComponent(emotion)}${level ? `?level=${level}` : ""}`,
      { method: "PUT", body: JSON.stringify(body) },
    ),
  deleteLibbyOutfitWip: (id: string, emotion: string, level = 0) =>
    request<{ status: string }>(
      `/api/libby/outfits/${encodeURIComponent(id)}/wip/${encodeURIComponent(emotion)}${level ? `?level=${level}` : ""}`,
      { method: "DELETE" },
    ),
  /** A stored square's picture. `v` busts the cache after a redo replaces the bytes
      under an otherwise stable URL. */
  libbyOutfitWipImageURL: (id: string, emotion: string, level = 0, v?: number) => {
    const query = [level ? `level=${level}` : "", v ? `v=${v}` : ""].filter(Boolean).join("&");
    return `/api/libby/outfits/${encodeURIComponent(id)}/wip/${encodeURIComponent(emotion)}${query ? `?${query}` : ""}`;
  },

  /** The Sprites board's rewrites of its squares' wording, by square id. */
  libbySpriteWords: () => request<{ words: Record<string, { face?: string; pose?: string; prose?: string }> }>("/api/libby/sprite-words"),
  /** Replaces the rewrites whole: a square left out goes back to the studio's words. */
  putLibbySpriteWords: (words: Record<string, { face?: string; pose?: string; prose?: string }>) =>
    request<{ words: Record<string, { face?: string; pose?: string; prose?: string }> }>("/api/libby/sprite-words",
      { method: "PUT", body: JSON.stringify({ words }) }),
  /** Every square's stored clips, without their bytes. */
  libbyOutfitAnims: (id: string) =>
    request<{ anims: LibbyAnim[] }>(`/api/libby/outfits/${encodeURIComponent(id)}/anim`),
  /** Files a finished clip, which the server still has, as one step of a square. */
  putLibbyOutfitAnim: (id: string, emotion: string, level: number, stage: LibbyAnim["stage"],
    body: { id?: string; gallery?: string; from: string; recipe?: string }) =>
    request<LibbyAnim>(
      `/api/libby/outfits/${encodeURIComponent(id)}/anim/${encodeURIComponent(emotion)}?stage=${stage}${level ? `&level=${level}` : ""}`,
      { method: "PUT", body: JSON.stringify(body) },
    ),
  /** Approves a square's clip, or takes the approval back. updatedAt is the take that
      was watched; a clip redone since answers 409. */
  approveLibbyOutfitAnim: (id: string, emotion: string, level: number, approved: boolean, updatedAt: number) =>
    request<LibbyAnim>(
      `/api/libby/outfits/${encodeURIComponent(id)}/anim/${encodeURIComponent(emotion)}?stage=clip${level ? `&level=${level}` : ""}`,
      { method: "PATCH", body: JSON.stringify({ approved, updatedAt }) },
    ),
  /** Throws a square's clip away, and its cut with it; or only the cut. */
  deleteLibbyOutfitAnim: (id: string, emotion: string, level: number, stage?: LibbyAnim["stage"]) =>
    request<{ status: string }>(
      `/api/libby/outfits/${encodeURIComponent(id)}/anim/${encodeURIComponent(emotion)}?${[stage ? `stage=${stage}` : "", level ? `level=${level}` : ""].filter(Boolean).join("&")}`,
      { method: "DELETE" },
    ),
  libbyOutfitAnimURL: (id: string, emotion: string, level: number, stage: LibbyAnim["stage"], v?: number) => {
    const query = [`stage=${stage}`, level ? `level=${level}` : "", v ? `v=${v}` : ""].filter(Boolean).join("&");
    return `/api/libby/outfits/${encodeURIComponent(id)}/anim/${encodeURIComponent(emotion)}?${query}`;
  },

  libbyLoadouts: () => request<{ loadouts: LibbyLoadout[] }>("/api/libby/loadouts"),
  saveLibbyLoadout: (body: { id?: string; name: string; loadout: Record<string, unknown> }) =>
    request<LibbyLoadout>("/api/libby/loadouts", {
      method: "POST", body: JSON.stringify({ ...body, updatedAt: Date.now() }),
    }),
  deleteLibbyLoadout: (id: string) =>
    request<{ status: string }>(`/api/libby/loadouts/${encodeURIComponent(id)}`, { method: "DELETE" }),
  /** A loadout's cover art. `v` busts the browser cache after a save, for the same
      reason libbyOutfitThumbURL does. */
  libbyLoadoutThumbURL: (id: string, v?: number) =>
    `/api/libby/loadouts/${encodeURIComponent(id)}/thumb${v ? `?v=${v}` : ""}`,
  setLibbyLoadoutThumb: (id: string, imageData: string) =>
    request<{ status: string }>(`/api/libby/loadouts/${encodeURIComponent(id)}/thumb`, {
      method: "PUT", body: JSON.stringify({ imageData }),
    }),
  clearLibbyLoadoutThumb: (id: string) =>
    request<{ status: string }>(`/api/libby/loadouts/${encodeURIComponent(id)}/thumb`, { method: "DELETE" }),
};
