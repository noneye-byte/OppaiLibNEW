import { speak, stopSpeaking, ttsStatus, type TTSStatus } from "../speech.js";
import { LitElement, html, css, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { api, mascotSay, type APKInfo, type ClipLora, type ClipModels, type ComfyFolderKind, type ComfyModels, type ComfyPlaces, type Diagnostics, type GenCheck, type ImageGenStatus, type LibbyReferenceSlot, type Passkey, type PasskeyList, type Settings, type ReadOnlyInfo, type Stats, type StorageReport, type Timing, type User } from "../api.js";
import { passkeyErrorMessage, registerPasskey } from "../passkeys.js";
import { fadeIn } from "../motion.js";
import { isSpeedFile, loraStage, loraTwin, SPEED_SETTINGS, speedAtFullCFG, suggestClipModels } from "../clip-models.js";
import { profileUpdates, resetUIMetrics, uiMetricsSnapshot, type UIMetricsSnapshot } from "../ui-metrics.js";
import {
  iconStyles,
  motionStyles,
  type ThemePref,
  loadTheme,
  saveTheme,
  applyTheme,
  loadYouRaw,
  saveYouRaw,
  applyYou,
} from "../theme.js";
import { KIND_META, type Kind, type ComicFit, loadComicFit, saveComicFit } from "../media-meta.js";
import { loadHideLibby, saveHideLibby } from "../libby.js";
import { setIncognito } from "../incognito.js";
import { LIBBY_PROGRESSION_MULTIPLIERS, getProgressionMultiplier, setProgressionMultiplier } from "../libby-meter.js";
// Registers <oppai-launchy-panel>, the Launchy panel.
import "./launchy-panel.js";
// Registers <oppai-mcp-panel>, keys for MCP clients.
import "./mcp-panel.js";
import "./model-transfer.js";
import { generatorName } from "../model-manage.js";
import { CLIP_CUT_MODELS, clipCutModelHelp } from "../clip-cut-models.js";
import {
  YOU_SEEDS, YOU_STYLES, hexFromCss, readYouPref, storedYou, youCss, youIsStale, youPreview, type YouPref, type YouStyle,
} from "../material-you.js";
import { pickedHere, YOU_CHANGED } from "../shared-colour.js";
import {
  asksForLibby, pagesFor, searchPages, searchSettings, settingPlace, type SettingEntry, type SettingsPage, type SettingsPart, type SettingsTab,
} from "../settings-index.js";
import { settingsStyles } from "./settings-styles.js";

export type { SettingsPart, SettingsTab } from "../settings-index.js";

/** Libby's sections, drawn by the chat's settings panel through `only`. */
export type LibbySection = "libby-general" | "libby-model" | "libby-voice" | "libby-pictures";

/** How long "Saved" stays up once there is nothing left to save. */
const SAVED_FOR_MS = 3500;

// The Settings screen. Server-side settings (AI tagging, scraping) are loaded
// from and saved back to /api/settings and only an admin may write them —
// non-admins see the same values, read-only. Appearance and reader preferences
// are per-device and live in localStorage, so they apply the moment you pick
// them, with no save step.
@customElement("oppai-settings")
export class OppaiSettings extends LitElement {
  @property({ attribute: false }) user!: User;
  /** Draws one of Libby's sections alone, with its own save bar, for the chat's settings
   *  panel — where all of hers live now, instead of being split across three screens. */
  @property({ attribute: false }) only: LibbySection | "" = "";
  /** The panel to open on, for a screen that sends someone to one setting — the Video
   *  studio's "Open Settings" means Image generation, not Appearance. */
  @property({ attribute: false }) startTab: SettingsTab | "" = "";

  /** And the part of it, for a panel that has parts. */
  @property({ attribute: false }) startPart: SettingsPart | "" = "";

  @state() private tab: SettingsTab = "appearance";
  /** The part each page with parts is on, so coming back to one finds it as it was. */
  @state() private parts: Partial<Record<SettingsTab, SettingsPart>> = {};
  /** What is typed in the search box over the pages. */
  @state() private query = "";
  /** On a phone the pages are a list and one of them is a screen of its own; whether it is
   *  the page that is up. A wide screen shows both and has no use for it. */
  @state() private inPage = false;
  /** What the server last said, for taking back edits that were not saved. */
  private stored: Settings | null = null;
  private savedTimer = 0;
  @state() private settings: Settings | null = null;
  @state() private info: ReadOnlyInfo | null = null;
  @state() private stats: Stats | null = null;
  // null while we're still asking; {available:false} when this image has no APK.
  @state() private apk: APKInfo | null = null;
  @state() private loadError = "";

  // Server performance snapshot. Loaded only when the Diagnostics panel is opened,
  // and refreshed only on demand: this is a debugging page, and a page that polls
  // adds load to the thing being measured.
  // Passkeys. Loaded when the Account panel is opened; null while still asking.
  @state() private passkeyList: PasskeyList | null = null;
  @state() private passkeyBusy = false;
  @state() private passkeyError = "";
  @state() private passkeyMsg = "";
  /** Shared by the "add" field and the inline rename — only one of them is ever on
      screen, and two separate buffers would just be two things to keep in sync. */
  @state() private passkeyName = "";
  @state() private passkeyRenaming: number | null = null;
  @state() private passkeyRevoking: number | null = null;
  @state() private passkeyPassword = "";

  @state() private diag: Diagnostics | null = null;
  @state() private uiDiag: UIMetricsSnapshot | null = null;
  // Storage mappings and usage, loaded when the Storage panel is opened. See §27:
  // the point is to name *which* mapping is the one to expand.
  @state() private storage: StorageReport | null = null;
  @state() private storageBusy = false;
  @state() private storageErr = "";
  @state() private diagBusy = false;
  @state() private diagErr = "";

  @state() private dirty = false;
  @state() private saving = false;
  @state() private saved = false;

  @state() private theme: ThemePref = loadTheme();
  /** The Material You colour and palette style; a null seed is OppaiLib's own palette. */
  @state() private you: YouPref = readYouPref(loadYouRaw());
  @state() private fit: ComicFit = loadComicFit();
  @state() private hideLibby = loadHideLibby();

  // The generator's own lists, so Libby's image-generation fields are pickers rather
  // than free text. Empty when it is unreachable; see loadGenLists.
  @state() private genModels: string[] = [];
  @state() private genLoras: string[] = [];
  /** Each LoRA's trigger words as the generator lists them, to fill in a camera LoRA's. */
  @state() private genLoraTriggers: Record<string, string> = {};
  @state() private genBoards: string[] = [];
  @state() private genError = "";
  /** The generator's status as last read, for the Image generation panel to say what
      the URL and the models folder actually found. */
  @state() private genStatus: ImageGenStatus | null = null;
  /** The Test button's results; null until it has been pressed. */
  @state() private genChecks: GenCheck[] | null = null;
  @state() private genCheckBusy = false;
  /** Automatic1111 was asked to restart: what became of it, "" before. */
  @state() private genRestart = "";
  @state() private genCheckErr = "";
  /** What the saved ComfyUI has for the Video pickers; null until it has answered. */
  @state() private comfy: ComfyModels | null = null;
  @state() private comfyErr = "";
  @state() private comfyBusy = false;
  /** Where Civitai's video mode installs to, or why nowhere; null until asked. */
  @state() private comfyFolder: ComfyPlaces | null = null;
  /** The Video card's Test results; null until it has been pressed. */
  @state() private comfyChecks: GenCheck[] | null = null;
  @state() private comfyCheckBusy = false;
  @state() private comfyCheckErr = "";

  @state() private pwCurrent = "";
  @state() private pwNew = "";
  @state() private pwConfirm = "";
  @state() private pwBusy = false;
  @state() private pwMsg = "";
  @state() private pwErr = "";

  static styles = [
    iconStyles,
    motionStyles,
    settingsStyles,
    css`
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
    `,
  ];

  protected willUpdate(changed: PropertyValues) {
    if ((changed.has("startTab") || changed.has("startPart")) && this.startTab) {
      this.tab = this.startTab;
      if (this.startPart) this.parts = { ...this.parts, [this.startTab]: this.startPart };
      this.inPage = true;
      this.query = "";
    }
    // Whichever way a page came up — the rail, a link, a button on another page — what it
    // shows is asked for here. A link used to land on Storage saying "No reading yet".
    if (!this.only && (changed.has("tab") || changed.has("user"))) this.fetchFor(this.tab);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.clearTimeout(this.savedTimer);
    window.removeEventListener(YOU_CHANGED, this.onSharedYou);
  }

  connectedCallback() {
    super.connectedCallback();
    // A colour picked under an older mapping is made again with this one.
    if (youIsStale(loadYouRaw())) this.pickYou(this.you, false);
    window.addEventListener(YOU_CHANGED, this.onSharedYou);
    profileUpdates(this, "settings");
    void this.load().then(() => {
      if (this.only) this.fetchLibby(this.only);
      else if (this.tab === "imagegen") this.fetchFor("imagegen");
    });
  }

  /**
   * Asks for what a page shows beyond the settings themselves.
   *
   * Only when it is opened. Opening Settings at all used to ask the image generator for
   * its models, ComfyUI for its files, the speech server for its voices and the vision
   * model for its count, to show the theme.
   */
  private fetchFor(id: SettingsTab, again = false) {
    if (id === "diagnostics" && this.canEdit && !this.diag && !this.diagBusy) void this.loadDiagnostics();
    if (id === "storage" && !this.storage && !this.storageBusy) void this.loadStorage();
    if (id === "account" && !this.passkeyList) void this.loadPasskeys();
    if (id === "ai" && (again || !this.describe)) void this.loadDescribe();
    if (id === "android" && !this.apk) void this.loadApk();
    // Both of these are addresses out of the settings, so there is nothing to ask until
    // those are in; load() comes back here when they are.
    if (id === "imagegen" && this.settings) {
      if (again || !this.genStatus) void this.loadGenLists();
      if (this.settings.libbyClipUrl && (again || !this.comfy)) void this.loadComfy();
    }
  }

  /** The same for one of Libby's sections, in the chat. */
  private fetchLibby(section: LibbySection) {
    if (section === "libby-voice") void this.loadTTS(true);
    if (section === "libby-pictures") {
      void this.loadGenLists();
      void this.loadReferences();
    }
  }

  /** Which of her two reference pictures are set; null until asked. `refStamp` busts the
   *  preview's cache after a replacement, since the URL does not change. */
  @state() private refs: Record<LibbyReferenceSlot, boolean> | null = null;
  @state() private refStamp = Date.now();
  @state() private refNote = "";

  private async loadReferences() {
    try { this.refs = await api.libbyReferences(); } catch { this.refs = null; }
  }

  private async setReference(slot: LibbyReferenceSlot, input: HTMLInputElement) {
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    const imageData = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
    try {
      await api.setLibbyReference(slot, imageData);
      this.refNote = "";
      this.refStamp = Date.now();
      await this.loadReferences();
    } catch (e) { this.refNote = (e as Error).message; }
  }

  private async clearReference(slot: LibbyReferenceSlot) {
    try { await api.deleteLibbyReference(slot); this.refNote = ""; await this.loadReferences(); }
    catch (e) { this.refNote = (e as Error).message; }
  }

  /** One slot: the picture when there is one, and the buttons to set or clear it. */
  private referenceTile(slot: LibbyReferenceSlot, label: string) {
    const set = !!this.refs?.[slot];
    return html`<div style="display:flex;flex-direction:column;gap:6px;align-items:center;width:132px;">
      <div style="width:132px;height:176px;border-radius:12px;overflow:hidden;display:grid;place-items:center;
        background:var(--md-sys-color-surface-container-highest);color:var(--md-sys-color-on-surface-variant);font-size:12px;text-align:center;">
        ${set
          ? html`<img src=${api.libbyReferenceURL(slot, this.refStamp)} alt=${`Libby, ${label.toLowerCase()}`} style="width:100%;height:100%;object-fit:cover;"/>`
          : html`<span>No picture</span>`}
      </div>
      <strong style="font-size:12px;">${label}</strong>
      <div style="display:flex;gap:6px;">
        <label class="btn-inline">
          ${set ? "Replace" : "Upload"}
          <input type="file" accept="image/*" hidden ?disabled=${!this.canEdit}
            @change=${(e: Event) => void this.setReference(slot, e.target as HTMLInputElement)}/>
        </label>
        ${set ? html`<button class="btn-inline" ?disabled=${!this.canEdit}
          @click=${() => void this.clearReference(slot)}>Remove</button>` : nothing}
      </div>
    </div>`;
  }

  private async load() {
    try {
      const [s, st] = await Promise.all([api.getSettings(), api.stats()]);
      this.settings = this.stored = s.settings;
      this.info = s.readOnly;
      this.stats = st;
    } catch (e) {
      this.loadError = (e as Error).message;
    }
  }

  // Separate from the load above: an image built without an APK is a normal state,
  // not a settings failure, and it must not surface as "couldn't load settings".
  private async loadApk() {
    try {
      this.apk = await api.apkInfo();
    } catch {
      this.apk = { available: false };
    }
  }

  /** The server's speech status; undefined until asked, null when it did not answer. */
  @state() private tts: TTSStatus | null | undefined = undefined;
  /** The vision model's state: how many items still lack prose, and whether the
   *  backfill is walking. Loaded with the AI tab. */
  @state() private describe: { enabled: boolean; model: string; auto: boolean; undescribed: number; backfilling: boolean } | null = null;
  @state() private describeBusy = false;
  @state() private describeNote = "";
  @state() private ttsErrors: Record<string, string> = {};

  private get canEdit(): boolean {
    return !!this.user?.isAdmin;
  }

  /** Opens a page, on one of its parts when one is named. */
  private openTab(id: SettingsTab, part?: SettingsPart) {
    this.tab = id;
    if (part) this.parts = { ...this.parts, [id]: part };
    this.inPage = true;
    void this.updateComplete.then(() => {
      this.toTop();
      fadeIn(this.renderRoot.querySelector(".panel-col"));
    });
  }

  /** Every page starts at its own top, however far down the last one was read. */
  private toTop() {
    this.scrollIntoView({ block: "start" });
  }

  private backToPages = () => {
    this.inPage = false;
    void this.updateComplete.then(() => this.toTop());
  };

  /** Goes to one setting: its page, its part, and then the setting itself, marked for a
   *  moment so it is not read past. */
  private async openSetting(entry: SettingEntry) {
    this.openTab(entry.tab, entry.part);
    this.query = "";
    // The Launchy and MCP pages are elements of their own, drawn an update later.
    for (let tries = 0; tries < 8; tries++) {
      await this.updateComplete;
      const roots = [this.renderRoot, ...[...this.renderRoot.querySelectorAll("oppai-launchy-panel, oppai-mcp-panel")].map((e) => e.shadowRoot!)];
      const name = roots.flatMap((root) => [...root.querySelectorAll<HTMLElement>(".field-label, .card > h3, .btn, .btn-primary")])
        .find((e) => e.textContent!.trim().startsWith(entry.label) || e.textContent!.trim().endsWith(entry.label));
      if (name) {
        const field = name.closest<HTMLElement>(".field") ?? name;
        field.scrollIntoView({ block: "center" });
        field.classList.add("found");
        window.setTimeout(() => field.classList.remove("found"), 1700);
        return;
      }
      await new Promise((r) => window.setTimeout(r, 120));
    }
  }

  // Edit server-side settings locally; nothing is sent until Save.
  /** Changes one of Libby's LoRAs in place. */
  private editLora(index: number, patch: Partial<{ name: string; weight: number }>) {
    const list = [...(this.settings?.libbyGenLoras ?? [])];
    if (!list[index]) return;
    list[index] = { ...list[index], ...patch };
    this.edit({ libbyGenLoras: list });
  }

  /** Changes one of the LoRAs she may choose. Picking a different LoRA brings its
      trigger words with it, when the generator knows them and none were typed. */
  private editCameraLora(index: number, patch: Partial<Settings["libbyCameraLoras"][number]>) {
    const list = [...(this.settings?.libbyCameraLoras ?? [])];
    if (!list[index]) return;
    const next = { ...list[index], ...patch };
    if (patch.name && !list[index].trigger) next.trigger = this.genLoraTriggers[patch.name] ?? "";
    list[index] = next;
    this.edit({ libbyCameraLoras: list });
  }

  private edit(patch: Partial<Settings>) {
    if (!this.settings || !this.canEdit) return;
    this.settings = { ...this.settings, ...patch };
    this.dirty = true;
    this.saved = false;
  }

  /** Puts back what the server has, for an edit thought better of. */
  private discard = () => {
    this.settings = this.stored;
    this.dirty = false;
  };

  private async save() {
    if (!this.settings) return;
    this.saving = true;
    try {
      const res = await api.saveSettings(this.settings);
      this.settings = this.stored = res.settings; // the server clamps; show what it actually stored
      this.loadError = "";
      this.info = res.readOnly;
      this.dirty = false;
      this.saved = true;
      window.clearTimeout(this.savedTimer);
      this.savedTimer = window.setTimeout(() => (this.saved = false), SAVED_FOR_MS);
      // The next page load would pick the disguise up from the server anyway. This
      // is so the switch does something visible when you flip it: the tab's title and
      // icon change immediately, and the signed-out disguise is ready for the next logout.
      setIncognito(!!res.settings.incognito);
      if (this.only) this.fetchLibby(this.only);
      else this.fetchFor(this.tab, true);
    } catch (e) {
      this.loadError = (e as Error).message;
    } finally {
      this.saving = false;
    }
  }

  private pickTheme(pref: ThemePref) {
    this.theme = pref;
    saveTheme(pref);
    applyTheme(pref);
  }

  /** `picked` is a person's choice, which Launchy and Koko then follow; a colour only
   *  made again under a newer mapping is not one. */
  private pickYou(pref: YouPref, picked = true) {
    const seedChanged = pref.seed !== this.you.seed;
    this.you = pref;
    saveYouRaw(storedYou(pref));
    applyYou(youCss(pref));
    if (picked && seedChanged) pickedHere(pref.seed);
  }

  /** A colour that arrived from Launchy, Koko or another device (shared-colour.ts). */
  private onSharedYou = () => {
    this.you = readYouPref(loadYouRaw());
  };

  /** The system's accent colour, where the browser shares it (the CSS AccentColor
      keyword): Windows' accent on a desktop. Null when it does not. */
  private systemAccent(): string | null {
    if (!CSS.supports("color", "AccentColor")) return null;
    const probe = document.createElement("span");
    probe.style.color = "AccentColor";
    document.body.appendChild(probe);
    const hex = hexFromCss(getComputedStyle(probe).color);
    probe.remove();
    return hex;
  }

  private pickFit(fit: ComicFit) {
    this.fit = fit;
    saveComicFit(fit);
  }

  private async changePassword() {
    this.pwMsg = "";
    this.pwErr = "";
    if (this.pwNew !== this.pwConfirm) {
      this.pwErr = "The new passwords don't match.";
      return;
    }
    if (this.pwNew.length < 8) {
      this.pwErr = "Use at least 8 characters.";
      return;
    }
    this.pwBusy = true;
    try {
      await api.changePassword(this.pwCurrent, this.pwNew);
      this.pwMsg = "Password changed.";
      this.pwCurrent = this.pwNew = this.pwConfirm = "";
    } catch (e) {
      this.pwErr = (e as Error).message;
    } finally {
      this.pwBusy = false;
    }
  }

  render() {
    if (this.only) return this.renderOnly(this.only);
    const pages = pagesFor(this.canEdit);
    const active = pages.find((page) => page.id === this.tab) ?? pages[0];
    // Only the server-side pages have anything to save, but an edit made on one and
    // left unsaved has to stay visible after switching away from it.
    const showSave = this.dirty || this.saved;
    return html`
      <div class="shell ${this.inPage ? "in-page" : ""}">
        <nav class="cat-rail" aria-label="Settings">
          <div class="find" role="search">
            <span aria-hidden="true" class="material-symbols-rounded">search</span>
            <input type="text" aria-label="Search settings" placeholder="Search settings" autocomplete="off" .value=${this.query}
              @input=${(e: Event) => (this.query = (e.target as HTMLInputElement).value)}
              @keydown=${this.onFindKey} />
            ${this.query
              ? html`<button aria-label="Clear the search" title="Clear" @click=${() => (this.query = "")}>
                  <span class="material-symbols-rounded" style="font-size:20px;">close</span></button>`
              : nothing}
          </div>
          ${this.query.trim() ? this.renderFound() : this.renderPages(pages, active)}
        </nav>

        <div class="panel-col">
          <button class="panel-back" @click=${this.backToPages}>
            <span aria-hidden="true" class="material-symbols-rounded">arrow_back</span>Settings
          </button>
          <header class="panel-head">
            <h2 class="panel-title">${active.label}</h2>
            <p class="panel-about">${active.about}</p>
            ${active.parts
              ? html`<div class="parts" role="tablist" aria-label=${active.label}>
                  ${active.parts.map((part) => html`<button role="tab" class=${this.partOf(active) === part.id ? "on" : ""}
                    aria-selected=${this.partOf(active) === part.id ? "true" : "false"}
                    @click=${() => (this.parts = { ...this.parts, [active.id]: part.id })}>${part.label}</button>`)}
                </div>`
              : nothing}
          </header>
          ${this.loadError
            ? html`<div class="banner error" role="alert">
                <span class="material-symbols-rounded" style="font-size:20px;">error</span>
                ${this.loadError}
              </div>`
            : nothing}
          ${!this.canEdit && this.settings && active.server
            ? html`<div class="banner info">
                <span class="material-symbols-rounded" style="font-size:20px;">lock</span>
                Only an admin can change these. You can still read them.
              </div>`
            : nothing}
          ${this.renderTab()}
          ${showSave ? this.renderSaveBar() : nothing}
        </div>
      </div>
    `;
  }

  /** The part of a page that is up: the one last chosen, or its first. */
  private partOf(page: SettingsPage | undefined): SettingsPart | undefined {
    return page && (this.parts[page.id] ?? page.parts?.[0].id);
  }

  private get openPart(): SettingsPart | undefined {
    return this.partOf(pagesFor(true).find((page) => page.id === this.tab));
  }

  private renderPages(pages: readonly SettingsPage[], active: SettingsPage) {
    let group = "";
    return html`${pages.map((page) => {
        const heading = page.group === group ? nothing : html`<div class="cat-head">${page.group}</div>`;
        group = page.group;
        const last = page.group === "AI" && pages[pages.indexOf(page) + 1]?.group !== "AI";
        return html`${heading}
          <button class="cat-row ${page.id === active.id ? "on" : ""}" aria-current=${page.id === active.id ? "page" : "false"}
            @click=${() => this.openTab(page.id)}>
            <span aria-hidden="true" class="material-symbols-rounded">${page.icon}</span>
            <span class="cat-label">${page.label}<span class="cat-about">${page.about}</span></span>
            <span aria-hidden="true" class="material-symbols-rounded go">chevron_right</span>
          </button>
          ${last
            ? html`<button class="cat-row" @click=${this.toLibby}>
                <span aria-hidden="true" class="material-symbols-rounded">face_3</span>
                <span class="cat-label">Libby<span class="cat-about">Her model, voice and pictures, kept with her chat.</span></span>
                <span aria-hidden="true" class="material-symbols-rounded" style="font-size:18px;">open_in_new</span>
              </button>`
            : nothing}`;
      })}
      <div class="cat-sep"></div>
      ${this.renderSignOut("cat-row danger")}`;
  }

  private toLibby = () => {
    this.dispatchEvent(new CustomEvent("open-libby-settings", { bubbles: true, composed: true }));
  };

  private renderSignOut(cls: string) {
    return html`<button class=${cls} @click=${() => this.dispatchEvent(new CustomEvent("logout", { bubbles: true, composed: true }))}>
      <span aria-hidden="true" class="material-symbols-rounded">logout</span>
      <span class="cat-label">Sign out</span>
    </button>`;
  }

  /** What the search box found, in place of the pages. */
  private renderFound() {
    const found = searchSettings(this.query, this.canEdit);
    const pages = searchPages(this.query, this.canEdit);
    const libbys = asksForLibby(this.query);
    if (!found.length && !pages.length && !libbys) {
      return html`<div class="cat-none" role="status">No setting is called that.</div>`;
    }
    const row = (label: string, about: string, icon: string, go: () => void) => html`<button class="cat-row hit" @click=${go}>
      <span aria-hidden="true" class="material-symbols-rounded">${icon}</span>
      <span class="cat-label">${label}<span class="cat-about">${about}</span></span>
    </button>`;
    const iconOf = (id: SettingsTab) => pagesFor(true).find((page) => page.id === id)!.icon;
    return html`
      ${pages.map((page) => row(page.label, page.about, page.icon, () => { this.query = ""; this.openTab(page.id); }))}
      ${found.map((entry) => row(entry.label, settingPlace(entry), iconOf(entry.tab), () => void this.openSetting(entry)))}
      ${libbys ? row("Libby", "Her own settings, in her chat", "face_3", this.toLibby) : nothing}`;
  }

  private onFindKey = (e: KeyboardEvent) => {
    if (e.key === "Escape" && this.query) {
      e.stopPropagation();
      this.query = "";
    }
    if (e.key !== "Enter" || e.isComposing) return;
    this.renderRoot.querySelector<HTMLButtonElement>(".cat-row.hit")?.click();
  };

  /** One of Libby's sections on its own, inside the chat's settings. */
  private renderOnly(section: LibbySection) {
    const body = {
      "libby-general": () => this.renderLibby(),
      "libby-model": () => this.renderLibbyModel(),
      "libby-voice": () => this.renderLibbyVoice(),
      "libby-pictures": () => html`${this.renderLibbyImageGen()}${this.renderLibbyReferences()}`,
    }[section];
    return html`<div class="embedded">
      ${this.loadError ? html`<div class="banner error"><span class="material-symbols-rounded" style="font-size:18px;">error</span>${this.loadError}</div>` : nothing}
      ${!this.canEdit && this.settings && section !== "libby-general"
        ? html`<div class="banner info"><span class="material-symbols-rounded" style="font-size:18px;">lock</span>Server settings are read-only — only an admin can change them.</div>`
        : nothing}
      ${body()}
      ${this.dirty || this.saved ? this.renderSaveBar() : nothing}
    </div>`;
  }

  private renderTab() {
    switch (this.tab) {
      case "appearance": return this.renderAppearance();
      case "ai": return this.openPart === "describing" ? this.renderVision() : this.renderAI();
      case "scraping": return this.renderScraping();
      case "imagegen": return this.renderImageGen();
      case "library": return this.renderLibrary();
      case "android": return this.renderAndroid();
      case "launchy": return html`<oppai-launchy-panel></oppai-launchy-panel>`;
      case "mcp": return html`<oppai-mcp-panel></oppai-mcp-panel>`;
      case "account": return this.renderAccount();
      case "storage": return this.renderStorage();
      case "diagnostics": return this.renderDiagnostics();
      case "privacy": return this.renderPrivacy();
      default: return this.renderAbout();
    }
  }

  private renderSaveBar() {
    return html`
      <div class="savebar">
        <span class="grow" role="status">${this.saved && !this.dirty ? "Saved" : "Not saved yet"}</span>
        ${this.dirty ? html`<button class="btn" ?disabled=${this.saving} @click=${this.discard}>Discard</button>` : nothing}
        <button class="btn-primary" ?disabled=${this.saving || !this.dirty} @click=${this.save}>
          <span class="material-symbols-rounded" style="font-size:20px;">save</span>
          ${this.saving ? "Saving…" : "Save"}
        </button>
      </div>
    `;
  }

  /**
   * The Android client, downloaded from the box that holds the library.
   *
   * There is no app store for this, so the server hands out its own client. The QR
   * code is the point: you scan it with the phone you want the app on, rather than
   * emailing yourself an APK.
   */
  private renderAndroid() {
    const apk = this.apk;
    return html`
      <section class="card">
        ${apk === null
          ? html`<p class="field-help">Checking…</p>`
          : !apk.available
            ? html`<p class="field-help">
                No APK is bundled with this server build. Drop one at
                <code>/config/oppailib.apk</code>, or grab it from the Actions run that
                built this image.
              </p>`
            : html`
                <div class="field">
                  <div class="field-text">
                    <div class="field-label">oppailib.apk</div>
                    <div class="field-help">
                      ${formatBytes(apk.size ?? 0)} · built
                      ${new Date((apk.modified ?? 0) * 1000).toLocaleDateString()}
                      ${apk.sha256
                        ? html`<br /><span style="font-family:monospace; font-size:11px;"
                            >sha256 ${apk.sha256.slice(0, 16)}…</span
                          >`
                        : nothing}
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
              `}
      </section>
    `;
  }

  /** The swatches: OppaiLib's own palette, Android-style basic colours, the system's
      accent where the browser shares it, and any colour at all. */
  private renderSwatches() {
    const { seed, style } = this.you;
    const accent = this.systemAccent();
    const known = new Set([...YOU_SEEDS.map((s) => s.hex), accent ?? ""]);
    const swatch = (label: string, hex: string | null, colours: [string, string, string]) => html`<button
      class="swatch ${seed === hex ? "on" : ""}" title=${label} aria-label=${label} aria-pressed=${seed === hex ? "true" : "false"}
      @click=${() => this.pickYou({ seed: hex, style })}>
      <span class="dot">${colours.map((c) => html`<i style="background:${c}"></i>`)}</span>
      ${seed === hex ? html`<span class="material-symbols-rounded check">check</span>` : nothing}
    </button>`;
    return html`
      ${swatch("OppaiLib (espresso: brown and cream)", null, ["#E7CEB4", "#653025", "#2C1E1B"])}
      ${YOU_SEEDS.map((s) => swatch(s.name, s.hex, youPreview(s.hex, style)))}
      ${accent ? swatch("Your system's accent colour", accent, youPreview(accent, style)) : nothing}
      ${seed && !known.has(seed) ? swatch("Your colour", seed, youPreview(seed, style)) : nothing}
      <label class="swatch custom" title="Pick any colour">
        <span class="dot"></span>
        <span class="material-symbols-rounded check">colorize</span>
        <input type="color" aria-label="Pick any colour" .value=${seed ?? "#e7ceb4"}
          @change=${(e: Event) => this.pickYou({ seed: (e.target as HTMLInputElement).value.toLowerCase(), style })} />
      </label>`;
  }

  private renderAppearance() {
    return html`
      <section class="card">
        <div class="field">
          <div class="field-text">
            <div class="field-label">Theme</div>
            <div class="field-help">"System" follows your OS light/dark setting.</div>
          </div>
          <div class="field-control seg">
            ${(
              [
                ["dark", "Dark", "dark_mode"],
                ["light", "Light", "light_mode"],
                ["system", "System", "contrast"],
              ] as [ThemePref, string, string][]
            ).map(
              ([id, label, icon]) => html`<button
                class=${this.theme === id ? "on" : ""}
                @click=${() => this.pickTheme(id)}
              >
                <span class="material-symbols-rounded" style="font-size:18px;">${icon}</span>${label}
              </button>`,
            )}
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
        ${this.you.seed
          ? html`<div class="field">
              <div class="field-text">
                <div class="field-label">Palette style</div>
                <div class="field-help">Android's styles: how far the other colours stray from the one you picked.</div>
              </div>
              <div class="field-control seg wrap">
                ${YOU_STYLES.map((s) => html`<button class=${this.you.style === s.id ? "on" : ""}
                  @click=${() => this.pickYou({ ...this.you, style: s.id as YouStyle })}>${s.label}</button>`)}
              </div>
            </div>`
          : nothing}
      </section>

      <section class="card">
        <h3>Reading</h3>
        <div class="field">
          <div class="field-text">
            <div class="field-label">Comic page size</div>
            <div class="field-help">Fit page shows the whole page at once. Fit width fills the column and scrolls.</div>
          </div>
          <div class="field-control seg">
            ${(
              [
                ["page", "Fit page", "fit_screen"],
                ["width", "Fit width", "fit_width"],
              ] as [ComicFit, string, string][]
            ).map(
              ([id, label, icon]) => html`<button
                class=${this.fit === id ? "on" : ""}
                @click=${() => this.pickFit(id)}
              >
                <span class="material-symbols-rounded" style="font-size:18px;">${icon}</span>${label}
              </button>`,
            )}
          </div>
        </div>
      </section>
    `;
  }

  /**
   * Incognito: what this install says it is.
   *
   * The one server setting that changes what people who never sign in can see, so
   * it says plainly what it does — and, just as plainly, what it does not. A
   * disguise that is oversold is worse than none: someone who believes it hides
   * their traffic will act on that belief.
   */
  private renderPrivacy() {
    const s = this.settings;
    const on = !!s?.incognito;
    return html`
      <section class="card">
        <div class="field">
          <div class="field-text">
            <div class="field-label">Appear as a Nextcloud instance</div>
            <div class="field-help">
              Anyone signed out sees a Nextcloud login. Your own username and password still
              open the library, and nothing changes once you are in.
              ${this.more(html`The tab is titled <strong>Nextcloud</strong> with a cloud icon, and the server answers
                <code>/status.php</code>, the OCS and DAV endpoints and its response headers the way a Nextcloud
                behind Apache does.`)}
            </div>
          </div>
          <div class="field-control">
            <button
              class="switch ${on ? "on" : ""}"
              role="switch"
              aria-checked=${on ? "true" : "false"}
              aria-label="Appear as a Nextcloud instance"
              ?disabled=${!s || !this.canEdit}
              @click=${() => this.edit({ incognito: !on })}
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
    `;
  }

  /**
   * Libby, the mascot. Per-device like Appearance — whether she's on screen is a
   * preference of whoever is looking, so no admin rights and no save step. Hiding her
   * removes the artwork everywhere (login, error popups, chat); the features stay.
   */
  private renderLibby() {
    return html`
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
              class="switch ${this.hideLibby ? "on" : ""}"
              role="switch"
              aria-checked=${this.hideLibby ? "true" : "false"}
              aria-label="Hide Libby"
              @click=${() => {
                this.hideLibby = !this.hideLibby;
                saveHideLibby(this.hideLibby);
              }}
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
            ${LIBBY_PROGRESSION_MULTIPLIERS.map((value) => html`<button
              class=${getProgressionMultiplier() === value ? "on" : ""}
              @click=${() => { setProgressionMultiplier(value); this.requestUpdate(); }}
            >${value}×</button>`)}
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
            <button class="btn" @click=${() => this.dispatchEvent(new CustomEvent("open-studio", {
              bubbles: true, composed: true,
            }))}>
              Open the Sprite studio
            </button>
          </div>
        </div>
      </section>
    `;
  }

  /**
   * Libby's voice: which engine reads her lines, in what voice, how fast.
   *
   * Server-side, like her image generation, and for the same reason: the phone and
   * the browser should sound the same. Whether a given device *plays* her is the
   * toggle in the chat header. The bundled piper voice speaks out of the box; more
   * can be downloaded here, and an OpenAI-compatible speech server can stand in.
   */
  private renderLibbyVoice() {
    const s = this.settings;
    if (!s) return nothing;
    const st = this.tts;
    const voices = st?.voices ?? [];
    const installed = voices.filter((v) => v.installed);
    const catalogue = voices.filter((v) => !v.installed);
    const downloading = new Set(st?.downloading ?? []);
    return html`<section class="card">
      <h3>Libby’s voice</h3>
      <p class="card-sub">
        ${st === undefined ? "Checking the server…"
          : !st ? "The server did not answer about speech."
          : st.engine === "kokoro" && st.ready ? html`Speaking with <strong>Kokoro</strong>, the natural voice, on the server’s CPU. Turn playback on per device with the speaker button in Chat.`
          : st.engine === "piper" && st.ready ? html`Speaking with <strong>piper</strong> on the server’s CPU. Turn playback on per device with the speaker button in Chat.`
          : st.engine === "openai" && st.ready ? html`Speaking through the speech server at <code>${s.ttsUrl}</code>.`
          : html`Not speaking from the server${st.detail ? html` — ${st.detail}` : nothing}. Devices fall back to their own voices.`}
      </p>

      <div class="field">
        <div class="field-text">
          <div class="field-label">Engine</div>
          <div class="field-help">Auto uses the most natural voice there is — a speech server when one is set below (falling back to this box if it fails), then Kokoro, then piper. Piper is quicker and flatter; Off leaves devices to their own voices.</div>
        </div>
        <div class="field-control">
          <select ?disabled=${!this.canEdit} @change=${(e: Event) => this.edit({ ttsEngine: (e.target as HTMLSelectElement).value })}>
            ${[["auto", "Auto"], ["kokoro", `Kokoro — natural${st && !st.kokoroInstalled ? " (not installed)" : ""}`], ["piper", `Piper — light${st && !st.piperInstalled ? " (not installed)" : ""}`], ["openai", "Speech server"], ["off", "Off"]].map(([id, label]) =>
              html`<option value=${id} ?selected=${s.ttsEngine === id}>${label}</option>`)}
          </select>
        </div>
      </div>

      <div class="field">
        <div class="field-text">
          <div class="field-label">Voice</div>
          <div class="field-help">${installed.length ? "Installed voices. Downloaded ones can be removed below." : "No voice is installed yet — download one below."}</div>
        </div>
        <div class="field-control" style="display:flex; gap:8px; align-items:center;">
          <select ?disabled=${!this.canEdit} @change=${(e: Event) => this.edit({ ttsVoice: (e.target as HTMLSelectElement).value })}>
            <option value="" ?selected=${!s.ttsVoice}>Engine’s default</option>
            ${installed.map((v) => html`<option value=${v.id} ?selected=${v.id === s.ttsVoice}>${v.label}${v.bundled ? " · bundled" : ""}</option>`)}
            ${s.ttsVoice && !installed.some((v) => v.id === s.ttsVoice) ? html`<option value=${s.ttsVoice} selected>${s.ttsVoice} (not installed)</option>` : nothing}
          </select>
          <button class="btn" ?disabled=${!st?.ready} title="Hear the current voice" @click=${() => void this.testVoice()}>Test</button>
        </div>
      </div>

      <div class="field">
        <div class="field-text">
          <div class="field-label">Pace</div>
          <div class="field-help">${s.ttsSpeed.toFixed(2)}× — under 1 is slower, over 1 quicker.</div>
        </div>
        <div class="field-control">
          <input type="range" min="0.5" max="2" step="0.05" .value=${String(s.ttsSpeed)} ?disabled=${!this.canEdit}
            @input=${(e: Event) => this.edit({ ttsSpeed: Number((e.target as HTMLInputElement).value) })} />
        </div>
      </div>

      ${/* The list below is the speaking engine's, so it is piper's only when piper speaks. */
        st?.piperInstalled && st.engine !== "kokoro" ? html`<div class="field stack">
        <div class="field-text">
          <div class="field-label">Piper voices</div>
          <div class="field-help">A curated handful from piper’s voice set, fetched from Hugging Face onto the server (20–110 MB each). Any other piper voice dropped into <code>/config/tts</code> is listed too.</div>
        </div>
        <div class="field-control">
          <ul class="voice-list">
            ${installed.map((v) => html`<li><span>${v.label}<small>${v.quality ?? ""}${v.bundled ? " · bundled" : ""}</small></span>
              ${!v.bundled && this.canEdit ? html`<button class="btn" @click=${() => void this.deleteVoice(v.id)}>Remove</button>` : nothing}</li>`)}
            ${catalogue.map((v) => html`<li><span>${v.label}<small>${v.quality ?? ""}${v.bytes ? ` · ${Math.round(v.bytes / 1_000_000)} MB` : ""}</small></span>
              ${this.ttsErrors[v.id] ? html`<em class="voice-error">${this.ttsErrors[v.id]}</em>` : nothing}
              ${downloading.has(v.id) ? html`<span class="hint">Downloading…</span>`
                : this.canEdit ? html`<button class="btn" @click=${() => void this.downloadVoice(v.id)}>Download</button>` : nothing}</li>`)}
          </ul>
        </div>
      </div>` : nothing}

      <div class="field stack">
        <div class="field-text">
          <div class="field-label">Speech server (optional)</div>
          <div class="field-help">An OpenAI-compatible <code>/v1/audio/speech</code> server on a GPU — Chatterbox, Orpheus-FastAPI, Kokoro-FastAPI — such as <code>http://host:8004</code>. Set the model to <code>chatterbox</code> or <code>orpheus</code> and her laughs and sighs are performed as sounds rather than dropped.</div>
        </div>
        <div class="field-control">
          <input type="text" autocomplete="off" placeholder="http://host:8880" .value=${s.ttsUrl} ?disabled=${!this.canEdit}
            @change=${(e: Event) => this.edit({ ttsUrl: (e.target as HTMLInputElement).value })} />
        </div>
        <div class="field-control">
          <input type="text" autocomplete="off" placeholder="Model (default tts-1)" .value=${s.ttsModel} ?disabled=${!this.canEdit}
            @change=${(e: Event) => this.edit({ ttsModel: (e.target as HTMLInputElement).value })} />
        </div>
        <div class="field-control">
          <input type="password" autocomplete="new-password" placeholder=${s.ttsApiKeySet ? "API key saved — enter to replace" : "API key (optional)"}
            .value=${s.ttsApiKey} ?disabled=${!this.canEdit}
            @change=${(e: Event) => this.edit({ ttsApiKey: (e.target as HTMLInputElement).value })} />
        </div>
      </div>
    </section>`;
  }

  private async loadTTS(force = false) {
    this.tts = await ttsStatus(force);
    try { this.ttsErrors = await api.ttsVoiceErrors(); } catch { /* optional */ }
    // A download in flight: check back until it lands.
    if (this.tts?.downloading?.length) window.setTimeout(() => void this.loadTTS(true), 4000);
  }

  private async loadDescribe() {
    try {
      this.describe = await api.describeStatus();
    } catch {
      this.describe = null;
    }
  }

  /** Sends the vision model a generated test picture, so a wrong URL or a text-only
   *  model is found out here rather than on the first import. */
  private async probeVision() {
    this.describeBusy = true;
    this.describeNote = "";
    try {
      const res = await api.describeProbe();
      this.describeNote = `The model answered: “${res.description}”`;
    } catch (e) {
      this.describeNote = (e as Error).message;
    } finally {
      this.describeBusy = false;
    }
  }

  private async toggleBackfill() {
    this.describeBusy = true;
    try {
      if (this.describe?.backfilling) await api.describeBackfillStop();
      else await api.describeBackfill();
      await this.loadDescribe();
    } catch (e) {
      this.describeNote = (e as Error).message;
    } finally {
      this.describeBusy = false;
    }
  }

  private async testVoice() {
    stopSpeaking();
    await speak("Hi. This is what I sound like. Saved to your library, by the way — nice pick.");
  }

  private async downloadVoice(id: string) {
    try {
      await api.downloadTTSVoice(id);
      await this.loadTTS(true);
    } catch (e) { this.loadError = (e as Error).message; }
  }

  private async deleteVoice(id: string) {
    if (!confirm(`Remove the ${id} voice from the server?`)) return;
    try {
      await api.deleteTTSVoice(id);
      await this.loadTTS(true);
    } catch (e) { this.loadError = (e as Error).message; }
  }

  /**
   * Her model: which local LLM she talks through, and how much of it she may use.
   * Lives in the chat's own settings (Model & generation) rather than here — see `only`.
   */
  private renderLibbyModel() {
    const s = this.settings;
    return html`
      <section class="card">
        <h3>Her model</h3>
        <p class="card-sub">The chat backend every character talks through. Saved for the whole server.</p>
        ${!s
          ? html`<div class="field-help">Loading…</div>`
          : html`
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
                    .value=${s.chatUrl}
                    ?disabled=${!this.canEdit}
                    @change=${(e: Event) => this.edit({ chatUrl: (e.target as HTMLInputElement).value })}
                  />
                </div>
                <div class="field-control">
                  <input
                    type="text"
                    autocomplete="off"
                    placeholder="Optional fallback model name"
                    .value=${s.chatModel}
                    ?disabled=${!this.canEdit}
                    @change=${(e: Event) => this.edit({ chatModel: (e.target as HTMLInputElement).value })}
                  />
                </div>
                <div class="field-control">
                  <input
                    type="password"
                    autocomplete="new-password"
                    placeholder=${s.chatApiKeySet ? "API key saved — enter to replace" : "API key (optional)"}
                    .value=${s.chatApiKey}
                    ?disabled=${!this.canEdit}
                    @change=${(e: Event) => this.edit({ chatApiKey: (e.target as HTMLInputElement).value })}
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
                    .value=${String(s.chatContextTokens)}
                    ?disabled=${!this.canEdit}
                    @change=${(e: Event) =>
                      this.edit({ chatContextTokens: Number((e.target as HTMLInputElement).value) })}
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
                    @change=${(e: Event) => this.edit({ chatModelTier: (e.target as HTMLSelectElement).value })}>
                    ${[["", "Auto (from the model name)"], ["small", "Small — 7B to 13B"], ["large", "Large — 24B and up"]].map(
                      ([id, label]) => html`<option value=${id} ?selected=${s.chatModelTier === id}>${label}</option>`)}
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
                    .value=${String(s.gpuMemoryGb ?? 0)}
                    ?disabled=${!this.canEdit}
                    @change=${(e: Event) =>
                      this.edit({ gpuMemoryGb: Number((e.target as HTMLInputElement).value) })}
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
                    @change=${(e: Event) => this.edit({ chatVision: (e.target as HTMLSelectElement).value })}>
                    ${[["", "Auto (from the model name)"], ["on", "On — her model can see"], ["off", "Off — tags only"]].map(
                      ([id, label]) => html`<option value=${id} ?selected=${(s.chatVision ?? "") === id}>${label}</option>`)}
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
                    @change=${(e: Event) => this.edit({ gpuShare: (e.target as HTMLSelectElement).value })}>
                    ${[["", "Both loaded"], ["swap", "Swap for pictures"]].map(
                      ([id, label]) => html`<option value=${id} ?selected=${(s.gpuShare ?? "") === id}>${label}</option>`)}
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
                    @change=${(e: Event) => this.edit({ chatToolMode: (e.target as HTMLSelectElement).value })}>
                    ${[["", "Auto"], ["native", "Native tool calls"], ["json", "JSON answers"]].map(
                      ([id, label]) => html`<option value=${id} ?selected=${(s.chatToolMode ?? "") === id}>${label}</option>`)}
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
                    .value=${s.chatModelDir}
                    ?disabled=${!this.canEdit}
                    @change=${(e: Event) => this.edit({ chatModelDir: (e.target as HTMLInputElement).value })}
                  />
                </div>
              </div>
            `}
      </section>
    `;
  }

  /** The two pictures her own eyes are shown of her. With her pictures in the chat. */
  private renderLibbyReferences() {
    return html`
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
                  ${this.refNote ? html`<div class="field-help" style="color:var(--md-sys-color-error);">${this.refNote}</div>` : nothing}
                </div>
                <div class="field-control" style="display:flex;gap:16px;flex-wrap:wrap;">
                  ${this.referenceTile("clothed", "Usual outfit")}
                  ${this.referenceTile("nude", "Nothing on")}
                </div>
              </div>
      </section>
    `;
  }

  /**
   * How Libby makes a picture when you approve one of her offers.
   *
   * Server-side settings on an otherwise per-device panel, and they belong here rather
   * than beside the studio's own URL box: these are about *her*, not about the
   * generator. The studio is a workbench whose settings change with every experiment;
   * this is the fixed setup that makes "make me a picture of you on the balcony"
   * produce her, consistently, without leaving the conversation.
   *
   * The model and LoRA lists are read live from the generator, so the fields are
   * pickers rather than free text wherever it is reachable — a mistyped checkpoint
   * name fails at generation time, minutes after the mistake.
   */
  private renderLibbyImageGen() {
    const s = this.settings;
    if (!s) return nothing;
    if (!s.imageGenEnabled) {
      return html`<section class="card">
        <h3>Libby’s image generation</h3>
        <p class="card-sub">
          Set an image generator URL under <strong>Settings → Image generation</strong> and Libby can offer to make
          pictures for you in chat. She always asks first — nothing is generated or saved until
          you press Allow.
        </p>
      </section>`;
    }
    const models = this.genModels;
    const loras = this.genLoras;
    const chosen = s.libbyGenLoras ?? [];
    const boards = this.genBoards;
    return html`<section class="card">
      <h3>Libby’s image generation</h3>
      <p class="card-sub">
        What she uses when she offers to make you a picture. She always asks first — nothing is
        generated or saved until you press Allow.
        ${this.genError ? html`<br /><span style="color:var(--oppai-danger,#ff6b6b);">${this.genError}</span>` : nothing}
      </p>

      <div class="field">
        <div class="field-text">
          <div class="field-label">Model</div>
          <div class="field-help">The checkpoint her pictures are made with. Leave on the
            generator’s default to use whatever it loads.</div>
        </div>
        <div class="field-control">
          ${models.length
            ? html`<select ?disabled=${!this.canEdit}
                @change=${(e: Event) => this.edit({ libbyGenModel: (e.target as HTMLSelectElement).value })}>
                <option value="" ?selected=${!s.libbyGenModel}>Generator’s default</option>
                ${models.map((m) => html`<option value=${m} ?selected=${m === s.libbyGenModel}>${m}</option>`)}
              </select>`
            : html`<input type="text" autocomplete="off" placeholder="Generator’s default"
                .value=${s.libbyGenModel} ?disabled=${!this.canEdit}
                @change=${(e: Event) => this.edit({ libbyGenModel: (e.target as HTMLInputElement).value })} />`}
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
          ${chosen.map((lora, i) => html`<div style="display:flex; gap:8px; align-items:center;">
            ${loras.length
              ? html`<select style="flex:1; min-width:0;" ?disabled=${!this.canEdit}
                  aria-label="LoRA ${i + 1}"
                  @change=${(e: Event) => this.editLora(i, { name: (e.target as HTMLSelectElement).value })}>
                  ${/* One saved before the generator last listed its LoRAs stays choosable. */
                    (loras.includes(lora.name) ? loras : [lora.name, ...loras]).map((l) =>
                      html`<option value=${l} ?selected=${l === lora.name}>${l}</option>`)}
                </select>`
              : html`<input type="text" autocomplete="off" placeholder="LoRA name" style="flex:1; min-width:0;"
                  aria-label="LoRA ${i + 1}"
                  .value=${lora.name} ?disabled=${!this.canEdit}
                  @change=${(e: Event) => this.editLora(i, { name: (e.target as HTMLInputElement).value })} />`}
            <input type="number" step="0.05" min="-2" max="2" style="width:90px;"
              aria-label="LoRA ${i + 1} strength"
              .value=${String(lora.weight)} ?disabled=${!this.canEdit}
              @change=${(e: Event) => this.editLora(i, { weight: Number((e.target as HTMLInputElement).value) })} />
            <button class="btn-inline" title="Remove" aria-label="Remove LoRA ${i + 1}" ?disabled=${!this.canEdit}
              @click=${() => this.edit({ libbyGenLoras: chosen.filter((_, j) => j !== i) })}>
              <span class="material-symbols-rounded" style="font-size:18px;">delete</span>
            </button>
          </div>`)}
          <button class="btn-inline" style="align-self:flex-start; display:inline-flex; align-items:center; gap:6px;"
            ?disabled=${!this.canEdit || chosen.length >= 8}
            @click=${() => this.edit({ libbyGenLoras: [...chosen, {
              // The first one not already on, so a picked list does not add a repeat.
              name: loras.find((l) => !chosen.some((c) => c.name === l)) ?? "",
              weight: 1,
            }] })}>
            <span class="material-symbols-rounded" style="font-size:18px;">add</span>
            ${chosen.length ? "Add another LoRA" : "Add a LoRA"}
          </button>
        </div>
      </div>

      ${boards.length
        ? html`<div class="field">
            <div class="field-text">
              <div class="field-label">Board</div>
              <div class="field-help">The InvokeAI board her pictures are filed into, so what she
                makes stays separate from your own generations.</div>
            </div>
            <div class="field-control">
              <select ?disabled=${!this.canEdit}
                @change=${(e: Event) => this.edit({ libbyGenBoard: (e.target as HTMLSelectElement).value })}>
                <option value="" ?selected=${!s.libbyGenBoard}>Uncategorized</option>
                ${boards.map((b) => html`<option value=${b} ?selected=${b === s.libbyGenBoard}>${b}</option>`)}
              </select>
            </div>
          </div>`
        : nothing}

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
            .value=${s.libbyGenPrompt} ?disabled=${!this.canEdit}
            @change=${(e: Event) => this.edit({ libbyGenPrompt: (e.target as HTMLTextAreaElement).value })}></textarea>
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
            .value=${s.libbyGenNegativePrompt} ?disabled=${!this.canEdit}
            @change=${(e: Event) => this.edit({ libbyGenNegativePrompt: (e.target as HTMLTextAreaElement).value })}></textarea>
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
            class="switch ${s.libbyGenToLibrary ? "on" : ""}"
            role="switch"
            aria-checked=${s.libbyGenToLibrary ? "true" : "false"}
            aria-label="Also save her pictures to the library"
            ?disabled=${!this.canEdit}
            @click=${() => this.edit({ libbyGenToLibrary: !s.libbyGenToLibrary })}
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
            @change=${(e: Event) => this.edit({ libbyCameraCandidates: Number((e.target as HTMLSelectElement).value) })}>
            ${[1, 2, 3, 4].map((n) => html`<option value=${n} ?selected=${(s.libbyCameraCandidates || 2) === n}>${n}</option>`)}
          </select>
        </div>
      </div>

      ${this.renderCameraLoras(s)}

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
          <input placeholder="openpose_full" .value=${s.libbyPoseModule ?? ""} ?disabled=${!this.canEdit}
            @change=${(e: Event) => this.edit({ libbyPoseModule: (e.target as HTMLInputElement).value })}/>
          <input placeholder="control_v11p_sd15_openpose" .value=${s.libbyPoseModel ?? ""} ?disabled=${!this.canEdit}
            @change=${(e: Event) => this.edit({ libbyPoseModel: (e.target as HTMLInputElement).value })}/>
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
          <input placeholder="ip-adapter-auto" .value=${s.libbyFaceModule ?? ""} ?disabled=${!this.canEdit}
            @change=${(e: Event) => this.edit({ libbyFaceModule: (e.target as HTMLInputElement).value })}/>
          <input placeholder="ip-adapter-plus-face_sd15" .value=${s.libbyFaceModel ?? ""} ?disabled=${!this.canEdit}
            @change=${(e: Event) => this.edit({ libbyFaceModel: (e.target as HTMLInputElement).value })}/>
        </div>
      </div>

      <div class="field stack">
        <div class="field-text">
          <div class="field-label">Clips</div>
          <div class="field-help">
            She can turn the last picture she sent into a few seconds of video, with the
            picture-to-video workflow under <b>Image generation → Video</b> — the same one
            the Video studio uses. ${s.libbyClipUrl && (s.libbyClipWorkflow || s.clipImageModels?.model)
              ? html`It is set up, so she can.`
              : html`It is not set up yet, so she can't.`}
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
          <select ?disabled=${!this.canEdit || !s.libbyStories}
            @change=${(e: Event) => this.edit({ libbyStoriesPerDay: Number((e.target as HTMLSelectElement).value) })}>
            ${[1, 2, 3, 4, 6].map((n) => html`<option value=${n} ?selected=${(s.libbyStoriesPerDay || 2) === n}>${n} a day</option>`)}
          </select>
          <button
            class="switch ${s.libbyStories ? "on" : ""}"
            role="switch"
            aria-checked=${s.libbyStories ? "true" : "false"}
            aria-label="Let her post stories"
            ?disabled=${!this.canEdit}
            @click=${() => this.edit({ libbyStories: !s.libbyStories })}
          ></button>
        </div>
      </div>
    </section>`;
  }

  /**
   * Reads the generator's model, LoRA and board lists so the fields above can be
   * pickers. Failures are reported and then dropped: the fields fall back to free text,
   * which is worse but still usable, and a settings screen that will not open because
   * an optional service is down is a bad trade.
   */
  private async loadGenLists() {
    this.genError = "";
    try {
      const status = await api.imageGenStatus();
      this.genStatus = status;
      if (!status.enabled || !status.reachable) {
        if (status.enabled) this.genError = status.error || "The image generator isn't reachable.";
        return;
      }
      // The generate request takes a checkpoint *title* and a LoRA *name*, so these
      // lists carry exactly what will be sent — not a prettier label the backend would
      // then fail to resolve.
      this.genModels = (status.models ?? []).map((m) => m.title || m.model_name).filter(Boolean);
      this.genLoras = (status.loras ?? []).map((l) => l.name).filter(Boolean);
      this.genLoraTriggers = Object.fromEntries((status.loras ?? []).map((l) => [l.name, (l.triggerPhrases ?? []).join(", ")]));
      this.genBoards = (status.boards ?? []).map((b) => b.name).filter(Boolean);
    } catch (e) {
      this.genStatus = null;
      this.genError = (e as Error).message;
    }
  }

  /** The LoRAs she may reach for on one picture. Each is a line in her camera tool, and
      the note is all she chooses by, so the note is the field that matters. */
  private renderCameraLoras(s: Settings) {
    const loras = this.genLoras;
    const chosen = s.libbyCameraLoras ?? [];
    return html`<div class="field stack">
      <div class="field-text">
        <div class="field-label">LoRAs she can choose</div>
        <div class="field-help">
          Ones she adds to a single picture when the shot calls for it — a pose, an act, a
          style — on top of the LoRAs above. Say when each one helps; that note is all she
          has to go on. Trigger words are added to the prompt with it.
        </div>
      </div>
      <div class="field-control" style="display:flex; flex-direction:column; gap:12px; align-items:stretch;">
        ${chosen.map((lora, i) => html`<div style="display:flex; flex-direction:column; gap:6px;">
          <div style="display:flex; gap:8px; align-items:center;">
            ${loras.length
              ? html`<select style="flex:1; min-width:0;" ?disabled=${!this.canEdit} aria-label="Optional LoRA ${i + 1}"
                  @change=${(e: Event) => this.editCameraLora(i, { name: (e.target as HTMLSelectElement).value })}>
                  ${(loras.includes(lora.name) ? loras : [lora.name, ...loras]).map((l) =>
                    html`<option value=${l} ?selected=${l === lora.name}>${l}</option>`)}
                </select>`
              : html`<input type="text" autocomplete="off" placeholder="LoRA name" style="flex:1; min-width:0;"
                  aria-label="Optional LoRA ${i + 1}" .value=${lora.name} ?disabled=${!this.canEdit}
                  @change=${(e: Event) => this.editCameraLora(i, { name: (e.target as HTMLInputElement).value })} />`}
            <input type="number" step="0.05" min="-2" max="2" style="width:90px;"
              aria-label="Optional LoRA ${i + 1} strength" .value=${String(lora.weight)} ?disabled=${!this.canEdit}
              @change=${(e: Event) => this.editCameraLora(i, { weight: Number((e.target as HTMLInputElement).value) })} />
            <button class="btn-inline" title="Remove" aria-label="Remove optional LoRA ${i + 1}" ?disabled=${!this.canEdit}
              @click=${() => this.edit({ libbyCameraLoras: chosen.filter((_, j) => j !== i) })}>
              <span class="material-symbols-rounded" style="font-size:18px;">delete</span>
            </button>
          </div>
          <input type="text" autocomplete="off" maxlength="160" placeholder="When it helps — e.g. POV shots from above"
            aria-label="When optional LoRA ${i + 1} helps" .value=${lora.when} ?disabled=${!this.canEdit}
            @change=${(e: Event) => this.editCameraLora(i, { when: (e.target as HTMLInputElement).value })} />
          <input type="text" autocomplete="off" maxlength="200" placeholder="Trigger words (optional)"
            aria-label="Optional LoRA ${i + 1} trigger words" .value=${lora.trigger} ?disabled=${!this.canEdit}
            @change=${(e: Event) => this.editCameraLora(i, { trigger: (e.target as HTMLInputElement).value })} />
        </div>`)}
        <button class="btn-inline" style="align-self:flex-start; display:inline-flex; align-items:center; gap:6px;"
          ?disabled=${!this.canEdit || chosen.length >= 12}
          @click=${() => {
            const name = loras.find((l) => !chosen.some((c) => c.name === l)) ?? "";
            this.edit({ libbyCameraLoras: [...chosen, { name, weight: 1, when: "", trigger: this.genLoraTriggers[name] ?? "" }] });
          }}>
          <span class="material-symbols-rounded" style="font-size:18px;">add</span>
          ${chosen.length ? "Add another" : "Add one she can choose"}
        </button>
      </div>
    </div>`;
  }

  private renderAI() {
    const s = this.settings;
    const info = this.info;
    return html`
      <section class="card">
                <p class="card-sub">
          Tagging runs entirely on this server; no picture leaves it.
        </p>

        ${!s
          ? html`<div class="field-help">Loading…</div>`
          : html`
              ${this.switchField(
                "Enable auto-tagging",
                "Master switch. Off means no tagging at all, including the ✨ button.",
                s.aiEnabled,
                (v) => this.edit({ aiEnabled: v }),
              )}
              ${this.switchField(
                "Tag on import",
                "Tag new uploads and imports automatically. With this off, tagging only happens when you ask for it.",
                s.aiAutoTag,
                (v) => this.edit({ aiAutoTag: v }),
                !s.aiEnabled,
              )}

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
                    .value=${String(s.aiMinScore)}
                    ?disabled=${!this.canEdit || !s.aiEnabled}
                    @input=${(e: Event) =>
                      this.edit({ aiMinScore: Number((e.target as HTMLInputElement).value) })}
                  />
                  <span class="value">${s.aiMinScore.toFixed(2)}</span>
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
                    .value=${String(s.aiMaxTags)}
                    ?disabled=${!this.canEdit || !s.aiEnabled}
                    @change=${(e: Event) =>
                      this.edit({ aiMaxTags: Number((e.target as HTMLInputElement).value) })}
                  />
                </div>
              </div>

              ${info
                ? html`
                    ${this.readOnlyField("Active tagger", "Chosen at startup.", info.aiTagger)}
                    ${this.readOnlyField(
                      "Inference device",
                      "OPPAI_AI_DEVICE — needs a restart to change.",
                      info.aiDevice,
                    )}
                    ${this.readOnlyField(
                      "Model directory",
                      "OPPAI_AI_MODEL_DIR — needs a restart to change.",
                      info.aiModelDir,
                    )}
                  `
                : nothing}
            `}
      </section>
    `;
  }

  /**
   * The vision model: a local multimodal LLM that writes what a picture shows, in a
   * sentence or three, where the tagger writes a word list. It is its own endpoint
   * because Libby's chat model is usually a text-only build.
   */
  private renderVision() {
    const s = this.settings;
    const d = this.describe;
    return html`
      <section class="card">
                <p class="card-sub">
          A vision model on your network writes a sentence or three about each picture and clip. You can search
          them, they are shown in the viewer, and Libby reads them when a picture comes up. They are stored encrypted.
        </p>
        ${!s
          ? html`<div class="field-help">Loading…</div>`
          : html`
              <div class="field stack">
                <div class="field-text">
                  <div class="field-label">Vision model</div>
                  <div class="field-help">
                    The server's address and the model to ask for. Blank turns describing off.
                    ${this.more(html`Any OpenAI-compatible server works if its model accepts images: Ollama or LM Studio
                      with a llava, qwen-vl or gemma3 build, or llama.cpp's server with an mmproj. The address ends in
                      <code>/v1</code>, as in <code>http://host:11434/v1</code>.`)}
                  </div>
                </div>
                <div class="field-control">
                  <input type="text" autocomplete="off" placeholder="http://host:11434/v1" .value=${s.visionUrl}
                    ?disabled=${!this.canEdit}
                    @change=${(e: Event) => this.edit({ visionUrl: (e.target as HTMLInputElement).value })} />
                </div>
                <div class="field-control">
                  <input type="text" autocomplete="off" placeholder="Model name, e.g. qwen2.5vl:7b or llava" .value=${s.visionModel}
                    ?disabled=${!this.canEdit}
                    @change=${(e: Event) => this.edit({ visionModel: (e.target as HTMLInputElement).value })} />
                </div>
                <div class="field-control">
                  <input type="password" autocomplete="new-password"
                    placeholder=${s.visionApiKeySet ? "API key saved — enter to replace" : "API key (optional)"}
                    .value=${s.visionApiKey} ?disabled=${!this.canEdit}
                    @change=${(e: Event) => this.edit({ visionApiKey: (e.target as HTMLInputElement).value })} />
                </div>
              </div>
              ${this.switchField(
                "Describe on import",
                "Describe every new picture and clip once it has been tagged; the tags steer the model. Off means only when you ask, from the viewer.",
                s.visionAuto,
                (v) => this.edit({ visionAuto: v }),
                !s.visionUrl,
              )}
              <div class="field">
                <div class="field-text">
                  <div class="field-label">Check the model</div>
                  <div class="field-help">
                    Sends a generated test picture and shows what comes back. Save the URL first.
                    ${this.describeNote ? html`<div style="margin-top:6px; color:var(--oppai-text);">${this.describeNote}</div>` : nothing}
                  </div>
                </div>
                <div class="field-control">
                  <button class="btn" ?disabled=${!s.visionEnabled || this.describeBusy || this.dirty} @click=${() => void this.probeVision()}>
                    ${this.describeBusy ? "Asking…" : "Test"}
                  </button>
                </div>
              </div>
              <div class="field">
                <div class="field-text">
                  <div class="field-label">Describe what has none</div>
                  <div class="field-help">
                    ${d
                      ? d.undescribed
                        ? `${d.undescribed.toLocaleString()} ${d.undescribed === 1 ? "item has" : "items have"} no description yet.${d.backfilling ? " Working through them, one at a time." : ""}`
                        : "Everything that can be described has been."
                      : "Loading…"}
                    Runs in the background, one item at a time; leave this page and it carries on.
                  </div>
                </div>
                <div class="field-control">
                  <button class="btn" ?disabled=${!s.visionEnabled || this.describeBusy || !d || (!d.undescribed && !d.backfilling)}
                    @click=${() => void this.toggleBackfill()}>
                    ${d?.backfilling ? "Stop" : "Start"}
                  </button>
                  <button class="btn" title="Refresh the count" @click=${() => void this.loadDescribe()}>
                    <span class="material-symbols-rounded" style="font-size:18px;">refresh</span>
                  </button>
                </div>
              </div>
            `}
      </section>
    `;
  }

  private renderScraping() {
    const s = this.settings;
    return html`
      <section class="card">
        ${!s
          ? html`<div class="field-help">Loading…</div>`
          : html`
              ${this.switchField(
                "Respect robots.txt",
                "Skip URLs a site asks crawlers not to fetch.",
                s.scrapeRespectRobots,
                (v) => this.edit({ scrapeRespectRobots: v }),
              )}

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
                    .value=${String(s.scrapeDelayMs)}
                    ?disabled=${!this.canEdit}
                    @change=${(e: Event) =>
                      this.edit({ scrapeDelayMs: Number((e.target as HTMLInputElement).value) })}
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
                    .value=${s.scrapeUserAgent}
                    ?disabled=${!this.canEdit}
                    @change=${(e: Event) =>
                      this.edit({ scrapeUserAgent: (e.target as HTMLInputElement).value })}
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
                    .value=${s.rule34UserId} ?disabled=${!this.canEdit}
                    @change=${(e: Event) => this.edit({ rule34UserId: (e.target as HTMLInputElement).value })} />
                </div>
                <div class="field-control">
                  <input type="password" autocomplete="new-password"
                    placeholder=${s.rule34ApiKeySet ? "•••••••• (unchanged)" : "Rule34 API key"}
                    ?disabled=${!this.canEdit}
                    @change=${(e: Event) => this.edit({ rule34ApiKey: (e.target as HTMLInputElement).value })} />
                </div>
                ${s.rule34ApiKeySet ? html`<div class="field-control">
                  <button type="button" class="btn-inline" ?disabled=${!this.canEdit}
                    @click=${() => this.edit({ rule34ApiKey: "", rule34ApiKeySet: false })}>Clear saved key</button>
                </div>` : nothing}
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
                  <button type="button" class="btn-inline" @click=${() => this.openTab("launchy")}>Launchy settings</button>
                </div>
              </div>

            `}
      </section>
    `;
  }

  /**
   * The image generator, the models folder Automatic1111 is managed through, and
   * Civitai, which both generators install from. They used to be three fields at the
   * bottom of Scraping. Each line under a field says what the server found when it
   * last looked: a models folder that is mounted but subtly wrong (the webui's own
   * folder, the host's path typed instead of the container's, a read-only mount) used
   * to read exactly like one that was never set.
   */
  private renderImageGen() {
    switch (this.openPart) {
      case "video": return this.renderVideoGen();
      case "civitai": return this.renderCivitai();
      case "training": return this.renderTraining();
      default: return this.renderPictureGen();
    }
  }

  private renderPictureGen() {
    const s = this.settings;
    return html`
      <section class="card">
        ${!s
          ? html`<div class="field-help">Loading…</div>`
          : html`
              ${this.switchField("Draw pictures with ComfyUI",
                html`Create, sprites and Libby's pictures go to the ComfyUI set under Video instead of the generator below.
                  ${this.more(html`There are no nodes to set up: a checkpoint and a prompt are all it takes, and LoRAs, a VAE,
                    image to image, paint to fix and upscaling work as they do now. Fix faces, people in parts of the picture
                    and reference squares need custom nodes, so they aren't offered in this mode. The generator below is kept
                    for when you turn this off.`)}`,
                !!s.imageGenComfy, (v) => this.edit({ imageGenComfy: v }))}

              <div class="field stack">
                <div class="field-text">
                  <div class="field-label">Generator</div>
                  <div class="field-help">
                    The address of InvokeAI, Automatic1111, Forge or SD.Next on your network, as in
                    <code>http://192.168.1.10:7860</code>. OppaiLib works out which it is. Blank turns Create off.
                    ${this.genStatusLine(s)}
                  </div>
                </div>
                <div class="field-control">
                  <input type="text" autocomplete="off" placeholder="http://host:7860"
                    .value=${s.imageGenUrl} ?disabled=${!this.canEdit}
                    @change=${(e: Event) => this.edit({ imageGenUrl: (e.target as HTMLInputElement).value })} />
                </div>
              </div>

              <div class="field stack">
                <div class="field-text">
                  <div class="field-label">Automatic1111 models folder</div>
                  <div class="field-help">
                    Lets OppaiLib install, edit and delete models. Not needed with InvokeAI.
                    ${this.more(html`Automatic1111, Forge and SD.Next have no way to be asked for that, so it is done in
                      their <code>models</code> folder: the one holding <code>Stable-diffusion</code> and <code>Lora</code>.
                      Map it into this container at <code>/a1111-models</code> and it is found by itself; give a path here
                      only if you mapped it somewhere else. Without it models are still listed and linked to Civitai.`)}
                    ${this.modelsFolderLine(s)}
                  </div>
                </div>
                <div class="field-control">
                  <input type="text" autocomplete="off" placeholder="/a1111-models"
                    .value=${s.imageGenModelsDir ?? ""} ?disabled=${!this.canEdit}
                    @change=${(e: Event) => this.edit({ imageGenModelsDir: (e.target as HTMLInputElement).value })} />
                </div>
              </div>

              <div class="field stack">
                <div class="field-text">
                  <div class="field-label">Forge Neo models folder</div>
                  <div class="field-help">
                    Only for moving models to Forge Neo while Automatic1111 is still the generator above.
                    ${this.more(html`Map its <code>models</code> folder into this container at <code>/forge-models</code>
                      and it is found by itself. Once Forge Neo is the generator, give its address above and this folder as
                      the models folder.`)}
                  </div>
                </div>
                <div class="field-control">
                  <input type="text" autocomplete="off" placeholder="/forge-models"
                    .value=${s.forgeModelsDir ?? ""} ?disabled=${!this.canEdit}
                    @change=${(e: Event) => this.edit({ forgeModelsDir: (e.target as HTMLInputElement).value })} />
                </div>
              </div>

              <div class="field stack">
                <div class="field-text">
                  <div class="field-label">Transfer models</div>
                  <div class="field-help">
                    Brings checkpoints, LoRAs and VAEs across from one generator's folders to another's. The
                    originals stay where they are. Save a changed folder first.
                    ${this.more(html`Descriptions, covers and what each file is linked to come with it. Files on one disk
                      are linked and take no room, and anything already there is skipped, so a transfer can be stopped and
                      run again. It goes on if you leave this screen.`)}
                  </div>
                  <oppai-model-transfer .canEdit=${this.canEdit}></oppai-model-transfer>
                </div>
              </div>

              ${this.renderGenCheck()}
              ${this.renderGenRestart()}
            `}
      </section>`;
  }

  private renderCivitai() {
    const s = this.settings;
    return html`
      <section class="card">
        <p class="card-sub">Where Create finds models, links yours to their pages and installs new ones.</p>
        ${!s
          ? html`<div class="field-help">Loading…</div>`
          : html`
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
                    .value=${s.civitaiApiUrl} ?disabled=${!this.canEdit}
                    @change=${(e: Event) => this.edit({ civitaiApiUrl: (e.target as HTMLInputElement).value })} />
                </div>
                <div class="field-control">
                  <input type="password" autocomplete="new-password"
                    placeholder=${s.civitaiKeySet ? "•••••••• (unchanged)" : "Civitai API key (optional)"}
                    ?disabled=${!this.canEdit}
                    @change=${(e: Event) => this.edit({ civitaiApiKey: (e.target as HTMLInputElement).value })} />
                </div>
                ${s.civitaiKeySet ? html`<div class="field-control">
                  <button type="button" class="btn-inline" ?disabled=${!this.canEdit}
                    @click=${() => this.edit({ civitaiApiKey: "", civitaiKeySet: false })}>Clear saved key</button>
                </div>` : nothing}
              </div>
            `}
      </section>`;
  }

  private renderTraining() {
    const s = this.settings;
    return html`
      <section class="card">
        <p class="card-sub">The trainer Create's Train screen sends your pictures to. It runs on its own, so a run
          carries on with the browser closed.</p>
        ${!s
          ? html`<div class="field-help">Loading…</div>`
          : html`
              <div class="field stack">
                <div class="field-text">
                  <div class="field-label">Trainer</div>
                  <div class="field-help">
                    The trainer container's address, as in <code>http://192.168.1.10:7870</code>, and the
                    <code>TRAINER_TOKEN</code> it was started with. Blank hides training.
                    ${this.more(html`The container is <code>ghcr.io/noneye-byte/oppailib-trainer</code>, run on the machine
                      with the NVIDIA card. Mount the generator's models folder into it at <code>/models</code> and
                      checkpoints are read there; otherwise they are sent from Automatic1111's models folder. InvokeAI
                      fetches a finished LoRA from this address itself, so it has to be reachable from InvokeAI too.`)}
                  </div>
                </div>
                <div class="field-control">
                  <input type="text" autocomplete="off" placeholder="http://trainer:7870"
                    .value=${s.trainerUrl ?? ""} ?disabled=${!this.canEdit}
                    @change=${(e: Event) => this.edit({ trainerUrl: (e.target as HTMLInputElement).value })} />
                </div>
                <div class="field-control">
                  <input type="password" autocomplete="new-password"
                    placeholder=${s.trainerTokenSet ? "•••••••• (unchanged)" : "Trainer token"}
                    ?disabled=${!this.canEdit}
                    @change=${(e: Event) => this.edit({ trainerToken: (e.target as HTMLInputElement).value })} />
                </div>
                ${s.trainerTokenSet ? html`<div class="field-control">
                  <button type="button" class="btn-inline" ?disabled=${!this.canEdit}
                    @click=${() => this.edit({ trainerToken: "", trainerTokenSet: false })}>Clear saved token</button>
                </div>` : nothing}
              </div>
            `}
      </section>
    `;
  }

  /**
   * ComfyUI, for clips: the Video studio and Libby's own. The setting names say
   * "libby" because hers came first; there is one ComfyUI, set up here, for both.
   */
  private renderVideoGen() {
    const s = this.settings;
    const workflow = (value: string, set: (v: string) => void, used: boolean) => html`
      <details class="clip-paste" ?open=${used && !!value}>
        <summary>Or paste a workflow of your own${value ? (used ? " (in use)" : " (not used while a model is picked)") : ""}</summary>
        <div class="field-help" style="margin:8px 0 6px;">
          For a model OppaiLib doesn't wire itself (LTX-Video, AnimateDiff, Hunyuan…): build it in ComfyUI, export it
          with <em>Workflow → Export (API)</em> and paste it here, with placeholders where a run varies, each as a whole
          value in quotes — <code>"{{prompt}}"</code>, <code>"{{negative}}"</code>, <code>"{{seed}}"</code>,
          <code>"{{image}}"</code> in a Load Image node, and optionally <code>"{{width}}"</code>, <code>"{{height}}"</code>,
          <code>"{{frames}}"</code>, <code>"{{fps}}"</code>, <code>"{{steps}}"</code>.
        </div>
        <textarea rows="4" placeholder='{"3": {"class_type": "KSampler", …}}'
          .value=${value} ?disabled=${!this.canEdit}
          @change=${(e: Event) => set((e.target as HTMLTextAreaElement).value)}></textarea>
      </details>`;
    const image = s?.clipImageModels;
    const text = s?.clipTextModels;
    return html`
      <section class="card">
        <p class="card-sub">
          Clips from words or from a picture, for the Video studio and for Libby. ComfyUI makes them, whichever
          generator draws the pictures.
        </p>
        ${!s
          ? html`<div class="field-help">Loading…</div>`
          : html`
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
                    .value=${s.libbyClipUrl ?? ""} ?disabled=${!this.canEdit}
                    @change=${(e: Event) => this.edit({ libbyClipUrl: (e.target as HTMLInputElement).value })} />
                  <button type="button" class="btn-inline" ?disabled=${this.comfyBusy || !s.libbyClipUrl}
                    title="Read the lists again, after putting new files in ComfyUI's models folders"
                    @click=${() => void this.loadComfy()}>${this.comfyBusy ? "Reading…" : "Refresh"}</button>
                </div>
              </div>
              <div class="field">
                <div class="field-text">
                  <div class="field-label">Give clips the whole card</div>
                  <div class="field-help">
                    The image generator lets go of its checkpoint before a clip renders, and loads it again for the next
                    picture. Turn it off if the two run on different cards, or the card has room for both.
                    ${this.more(html`A 14B Wan pair wants every gigabyte there is. Beside a checkpoint, ComfyUI moves part of
                      it to system memory, and a ten-minute clip takes an hour.`)}
                  </div>
                </div>
                <div class="field-control">
                  <button class="switch ${s.clipKeepImageModel ? "" : "on"}" role="switch"
                    aria-checked=${s.clipKeepImageModel ? "false" : "true"} aria-label="Unload the image model while a clip renders"
                    ?disabled=${!this.canEdit} @click=${() => this.edit({ clipKeepImageModel: !s.clipKeepImageModel })}></button>
                </div>
              </div>
              <div class="field">
                <div class="field-text">
                  <div class="field-label">Cut clips' backgrounds in ComfyUI</div>
                  <div class="field-help">
                    Cuts Libby out of a clip on the graphics card, far quicker than this server's processor does it.
                    ${this.more(html`Install <strong>ComfyUI-RMBG</strong> (by 1038lab) from ComfyUI Manager and restart
                      ComfyUI. Its models download themselves on first use, all but VRMBG's.`)}
                  </div>
                </div>
                <div class="field-control">
                  <button class="switch ${s.clipCutComfy ? "on" : ""}" role="switch"
                    aria-checked=${s.clipCutComfy ? "true" : "false"} aria-label="Cut clips' backgrounds in ComfyUI"
                    ?disabled=${!this.canEdit} @click=${() => this.edit({ clipCutComfy: !s.clipCutComfy })}></button>
                </div>
              </div>
              ${s.clipCutComfy ? html`<div class="field">
                <div class="field-text">
                  <div class="field-label">Cut with</div>
                  <div class="field-help">${clipCutModelHelp(s.clipCutModel)}</div>
                </div>
                <div class="field-control">
                  <select ?disabled=${!this.canEdit}
                    @change=${(e: Event) => this.edit({ clipCutModel: (e.target as HTMLSelectElement).value })}>
                    ${CLIP_CUT_MODELS.map((m) => html`<option value=${m.id}
                      ?selected=${(s.clipCutModel || CLIP_CUT_MODELS[0].id) === m.id}>${m.label}</option>`)}
                  </select>
                </div>
              </div>` : nothing}
              ${this.renderComfyCheck()}
            `}
      </section>
      ${!s ? nothing : html`<section class="card">
        <h3>Models</h3>
        <div class="card-sub">
          What the Video studio starts with and what Libby's clips run. The studio can pick others for a clip.
          ${this.more(html`Wan 2.2's 14B models come as a pair: a <b>high-noise</b> model that sets out the motion over the
            first half of the steps and a <b>low-noise</b> one that finishes the detail. Each direction has its own pair,
            <code>i2v</code> from a picture and <code>t2v</code> from words. Beside them go the text encoder
            (<code>umt5_xxl</code>) and the VAE (<code>wan_2.1_vae</code>; only the 5B model uses <code>wan2.2_vae</code>).
            An all-in-one checkpoint has both inside and needs nothing beside it.`)}
        </div>
              ${this.renderClipModels("From a picture", html`Image to video: brings a still to life — what Animate on a
                picture and Libby's clips run.`, true, image, (m) => this.edit({ clipImageModels: m }))}
              ${workflow(s.libbyClipWorkflow ?? "", (v) => this.edit({ libbyClipWorkflow: v }), !image?.model)}
              ${this.renderClipModels("From words", html`Text to video: a clip from a description alone. Optional.`,
                false, text, (m) => this.edit({ clipTextModels: m }))}
              ${workflow(s.clipTextWorkflow ?? "", (v) => this.edit({ clipTextWorkflow: v }), !text?.model)}
      </section>
      <section class="card">
        <h3>Installing from Civitai</h3>
        <div class="card-sub">
          The folders Create → Video → <em>Find on Civitai</em> writes into. A blank one is not installed into.
          ${this.more(html`ComfyUI can't be asked to take a download, so the file is written straight into the folder it
            loads that kind from. Map each folder into the OppaiLib container and give the container's side of the mapping:
            the folder itself, such as <code>…/models/loras</code>, not the models folder above it.`)}
        </div>
              ${this.renderComfyFolder("diffusion_models", "Wan models folder", html`Wan diffusion models: ComfyUI's
                  <code>models/diffusion_models</code> (<code>unet</code> on an older install), or wherever its
                  <code>extra_model_paths.yaml</code> points.`, s.comfyDiffusionDir, (v) => this.edit({ comfyDiffusionDir: v }))}
              ${this.renderComfyFolder("checkpoints", "Checkpoints folder", html`All-in-one checkpoints, which carry their
                  own text encoder and VAE: <code>models/checkpoints</code>.`, s.comfyCheckpointDir,
                (v) => this.edit({ comfyCheckpointDir: v }))}
              ${this.renderComfyFolder("loras", "LoRA folder", html`Wan LoRAs: <code>models/loras</code>.`, s.comfyLoraDir,
                (v) => this.edit({ comfyLoraDir: v }))}
              ${this.renderComfyFolder("vae", "VAE folder", html`VAEs: <code>models/vae</code>.`, s.comfyVaeDir,
                (v) => this.edit({ comfyVaeDir: v }))}
      </section>`}
    `;
  }

  /** What the saved ComfyUI answered, under its address. */
  private comfyLine() {
    if (this.comfyErr) return html`<div class="field-status bad">${this.comfyErr}</div>`;
    const c = this.comfy;
    if (!c) return nothing;
    if (c.missing.length) {
      return html`<div class="field-status bad">This ComfyUI has no ${c.missing.join(", ")} — it is older than Wan 2.2.
        Update it (<em>Manager → Update ComfyUI</em>, or <code>git pull</code> in its folder) and press Refresh.</div>`;
    }
    const n = c.diffusion.length + c.checkpoints.length;
    return html`<div class="field-status ok">Found ${n} model${n === 1 ? "" : "s"}, ${c.textEncoders.length} text
      encoder${c.textEncoders.length === 1 ? "" : "s"}, ${c.vaes.length} VAE${c.vaes.length === 1 ? "" : "s"} and
      ${c.loras.length} LoRA${c.loras.length === 1 ? "" : "s"}.</div>`;
  }

  private async loadComfy() {
    this.comfyBusy = true;
    this.comfyErr = "";
    void api.comfyInstalls().then(({ places }) => (this.comfyFolder = places), () => {});
    try {
      this.comfy = await api.comfyModels();
    } catch (e) {
      this.comfy = null;
      // No address yet is not a failure worth a red line.
      if (this.settings?.libbyClipUrl) this.comfyErr = (e as Error).message;
    } finally {
      this.comfyBusy = false;
    }
  }

  /** One of the folders installs into ComfyUI go to, with a line saying whether they
      can go there now. */
  private renderComfyFolder(kind: ComfyFolderKind, label: string, help: unknown, value: string | undefined,
    set: (v: string) => void) {
    const status = this.comfyFolder?.[kind];
    return html`<div class="field stack">
      <div class="field-text">
        <div class="field-label">${label}</div>
        <div class="field-help">
          ${help}
          ${status?.dir
            ? html`<div class="field-status ok">Installing into ${status.dir}.</div>`
            : status?.problem
              ? html`<div class="field-status bad">${status.problem}</div>`
              : nothing}
        </div>
      </div>
      <div class="field-control">
        <input type="text" autocomplete="off" placeholder="Not installed into"
          .value=${value ?? ""} ?disabled=${!this.canEdit}
          @change=${(e: Event) => set((e.target as HTMLInputElement).value)} />
      </div>
    </div>`;
  }

  private async runComfyCheck() {
    this.comfyCheckBusy = true;
    this.comfyCheckErr = "";
    try {
      this.comfyChecks = (await api.comfyCheck()).checks;
    } catch (e) {
      this.comfyCheckErr = (e as Error).message;
    } finally {
      this.comfyCheckBusy = false;
    }
    // A folder fixed since the card opened shows as fixed beside its field too.
    void this.loadComfy();
  }

  /** The Video card's Test button and, once pressed, one row per link it tried. */
  private renderComfyCheck() {
    return html`<div class="field stack">
      <div class="field-text">
        <div class="field-label">Test ComfyUI</div>
        <div class="field-help">
          Checks that it answers, that it has the files picked below, and that the install folders are its own.
          Nothing is rendered or written. Save first.
        </div>
      </div>
      <div class="field-control">
        <button class="btn" ?disabled=${!this.canEdit || this.comfyCheckBusy || this.dirty} @click=${() => void this.runComfyCheck()}>
          ${this.comfyCheckBusy ? "Testing…" : "Test"}
        </button>
      </div>
      ${this.comfyCheckErr ? html`<div class="field-status bad">${this.comfyCheckErr}</div>` : nothing}
      ${this.comfyChecks ? renderChecks(this.comfyChecks) : nothing}
    </div>`;
  }

  /**
   * One direction's Wan files. A saved name ComfyUI no longer lists stays choosable,
   * so opening settings with ComfyUI down does not quietly blank the choice.
   */
  private renderClipModels(label: string, help: unknown, fromImage: boolean, value: ClipModels | undefined, set: (m: ClipModels) => void) {
    const m: ClipModels = value ?? { model: "", checkpoint: false, lowModel: "", textEncoder: "", vae: "", loras: [], steps: 0, cfg: 0, shift: 0 };
    const c = this.comfy;
    const patch = (p: Partial<ClipModels>) => set({ ...m, ...p });
    const options = (list: readonly string[], current: string, blank: string) => html`
      <option value="" ?selected=${!current}>${blank}</option>
      ${(current && !list.includes(current) ? [current, ...list] : list).map((n) =>
        html`<option value=${n} ?selected=${n === current}>${n}</option>`)}`;
    const pick = (aria: string, list: readonly string[], current: string, blank: string, onPick: (v: string) => void) => html`
      <select aria-label=${aria} ?disabled=${!this.canEdit}
        @change=${(e: Event) => onPick((e.target as HTMLSelectElement).value)}>${options(list, current, blank)}</select>`;
    const diffusion = c?.diffusion ?? [];
    const checkpoints = c?.checkpoints ?? [];
    const loras = c?.loras ?? [];
    const pair = !!m.lowModel && !m.checkpoint;

    const pickModel = (v: string) => {
      const checkpoint = checkpoints.includes(v) && !diffusion.includes(v);
      // Picking a high-noise model brings its low-noise twin along when ComfyUI has it.
      const high = !checkpoint && loraStage(v) === "high";
      patch({ model: v, checkpoint, lowModel: high ? loraTwin(v, diffusion) || m.lowModel : "" });
    };
    const editLora = (i: number, p: Partial<ClipLora>) =>
      patch({ loras: m.loras.map((l, j) => (j === i ? { ...l, ...p } : l)) });
    const addLora = (name: string) => {
      const added: ClipLora[] = [{ name, weight: 1, stage: loraStage(name) }];
      // A LoRA made for the pair comes as two files; adding one half adds the other.
      const twin = loraTwin(name, loras);
      if (twin && !m.loras.some((l) => l.name === twin)) added.push({ name: twin, weight: 1, stage: loraStage(twin) });
      const speed = isSpeedFile(name) && !m.steps && !m.cfg ? SPEED_SETTINGS : {};
      patch({ loras: [...m.loras, ...added], ...speed });
    };
    const guess = c ? suggestClipModels(c, fromImage) : null;

    return html`<div class="field stack">
      <div class="field-text">
        <div class="field-label">${label}</div>
        <div class="field-help">${help}</div>
      </div>
      <div class="clip-grid">
        <span>Model${pair ? html`<small>high noise</small>` : nothing}</span>
        <select aria-label="${label}: model" ?disabled=${!this.canEdit} @change=${(e: Event) => pickModel((e.target as HTMLSelectElement).value)}>
          <option value="" ?selected=${!m.model}>None — ${fromImage ? "a pasted workflow, or no clips" : "no clips from words"}</option>
          ${m.model && !diffusion.includes(m.model) && !checkpoints.includes(m.model)
            ? html`<option value=${m.model} selected>${m.model}</option>` : nothing}
          ${diffusion.length ? html`<optgroup label="Diffusion models">${diffusion.map((n) =>
            html`<option value=${n} ?selected=${n === m.model}>${n}</option>`)}</optgroup>` : nothing}
          ${checkpoints.length ? html`<optgroup label="Checkpoints (all-in-one)">${checkpoints.map((n) =>
            html`<option value=${n} ?selected=${n === m.model}>${n}</option>`)}</optgroup>` : nothing}
        </select>
        ${m.model && !m.checkpoint ? html`
          <span>Low noise</span>
          ${pick(`${label}: low-noise model`, diffusion, m.lowModel, "None — one model does it all (Wan 2.1, 5B)", (v) => patch({ lowModel: v }))}
          <span>Text encoder</span>
          ${pick(`${label}: text encoder`, c?.textEncoders ?? [], m.textEncoder, "Pick one (umt5_xxl)", (v) => patch({ textEncoder: v }))}
          <span>VAE</span>
          ${pick(`${label}: VAE`, c?.vaes ?? [], m.vae, "Pick one (wan_2.1_vae)", (v) => patch({ vae: v }))}` : nothing}
        ${m.model && m.checkpoint ? html`
          <span>Text encoder</span>
          ${pick(`${label}: text encoder`, c?.textEncoders ?? [], m.textEncoder, "The checkpoint's own", (v) => patch({ textEncoder: v }))}
          <span>VAE</span>
          ${pick(`${label}: VAE`, c?.vaes ?? [], m.vae, "The checkpoint's own", (v) => patch({ vae: v }))}` : nothing}
        ${m.model ? html`
          <span>LoRAs</span>
          <div class="clip-loras">
            ${m.loras.map((l, i) => html`<div class="clip-lora">
              ${pick(`${label}: LoRA ${i + 1}`, loras, l.name, "Pick a LoRA", (v) => editLora(i, { name: v, stage: loraStage(v) }))}
              <input type="number" step="0.05" min="-2" max="2" aria-label="${label}: LoRA ${i + 1} strength"
                .value=${String(l.weight)} ?disabled=${!this.canEdit}
                @change=${(e: Event) => editLora(i, { weight: Number((e.target as HTMLInputElement).value) })} />
              ${pair ? html`<select class="stage" aria-label="${label}: LoRA ${i + 1} goes on" ?disabled=${!this.canEdit}
                @change=${(e: Event) => editLora(i, { stage: (e.target as HTMLSelectElement).value as ClipLora["stage"] })}>
                <option value="" ?selected=${!l.stage}>Both</option>
                <option value="high" ?selected=${l.stage === "high"}>High noise</option>
                <option value="low" ?selected=${l.stage === "low"}>Low noise</option>
              </select>` : nothing}
              <button class="btn-inline" title="Remove" aria-label="Remove LoRA ${i + 1}" ?disabled=${!this.canEdit}
                @click=${() => patch({ loras: m.loras.filter((_, j) => j !== i) })}>
                <span class="material-symbols-rounded" style="font-size:18px;">delete</span></button>
            </div>`)}
            ${loras.length ? html`<select aria-label="${label}: add a LoRA" ?disabled=${!this.canEdit || m.loras.length >= 8}
              @change=${(e: Event) => { const el = e.target as HTMLSelectElement; if (el.value) addLora(el.value); el.value = ""; }}>
              <option value="" selected>${m.loras.length ? "Add another LoRA…" : "Add a LoRA…"}</option>
              ${loras.filter((n) => !m.loras.some((l) => l.name === n)).map((n) => html`<option value=${n}>${n}</option>`)}
            </select>` : html`<span class="field-help">${c ? "ComfyUI has no LoRAs in models/loras." : "LoRAs are listed once ComfyUI answers."}</span>`}
          </div>
          <span>Steps · CFG · shift</span>
          <div class="clip-lora">
            <input type="number" min="0" max="100" step="1" placeholder="20" aria-label="${label}: steps"
              .value=${m.steps ? String(m.steps) : ""} ?disabled=${!this.canEdit}
              @change=${(e: Event) => patch({ steps: Number((e.target as HTMLInputElement).value) || 0 })} />
            <input type="number" min="0" max="30" step="0.5" placeholder="3.5" aria-label="${label}: CFG"
              .value=${m.cfg ? String(m.cfg) : ""} ?disabled=${!this.canEdit}
              @change=${(e: Event) => patch({ cfg: Number((e.target as HTMLInputElement).value) || 0 })} />
            <input type="number" min="0" max="50" step="0.5" placeholder="8" aria-label="${label}: shift"
              .value=${m.shift ? String(m.shift) : ""} ?disabled=${!this.canEdit}
              @change=${(e: Event) => patch({ shift: Number((e.target as HTMLInputElement).value) || 0 })} />
          </div>
          <span>Sampler · scheduler</span>
          <div class="clip-lora">
            ${pick(`${label}: sampler`, c?.samplers ?? [], m.sampler ?? "", "euler", (v) => patch({ sampler: v }))}
            ${pick(`${label}: scheduler`, c?.schedulers ?? [], m.scheduler ?? "", "simple", (v) => patch({ scheduler: v }))}
          </div>
          <span></span>
          <div class="field-help" style="margin:0;">Blank is Wan's own: 20 steps, CFG 3.5, shift 8 — or 4 steps at
            CFG 1 when a speed LoRA (lightx2v, Lightning) or a Rapid AIO is picked, which is all they work at.</div>
          ${speedAtFullCFG(m) ? html`<span></span>
            <div class="field-status bad" style="margin:0;">A speed file at CFG ${m.cfg} comes out burned and takes many
              times as long.
              <button type="button" class="btn-inline" ?disabled=${!this.canEdit} @click=${() => patch(SPEED_SETTINGS)}>Use 4 steps, CFG 1</button>
            </div>` : nothing}` : nothing}
      </div>
      ${guess && !m.model ? html`<div class="field-control">
        <button type="button" class="btn-inline" ?disabled=${!this.canEdit} @click=${() => set(guess)}>
          Pick from what's installed: ${guess.model}${guess.lowModel ? " + its low-noise twin" : ""}</button>
      </div>` : nothing}
    </div>`;
  }

  private async runGenCheck() {
    this.genCheckBusy = true;
    this.genCheckErr = "";
    try {
      this.genChecks = (await api.imageGenCheck()).checks;
    } catch (e) {
      this.genCheckErr = (e as Error).message;
    } finally {
      this.genCheckBusy = false;
    }
    // The test can find what the status missed (a folder fixed since), so the
    // lines under the fields are read again with it.
    void this.loadGenLists();
  }

  /** The Test button and, once pressed, one row per link it tried. */
  private renderGenCheck() {
    return html`<div class="field stack">
      <div class="field-text">
        <div class="field-label">Test everything</div>
        <div class="field-help">
          Tries each step an install from Civitai takes, down to the start of a real download. No file is kept.
          Save first.
        </div>
      </div>
      <div class="field-control">
        <button class="btn" ?disabled=${!this.canEdit || this.genCheckBusy || this.dirty} @click=${() => void this.runGenCheck()}>
          ${this.genCheckBusy ? "Testing…" : "Test"}
        </button>
      </div>
      ${this.genCheckErr ? html`<div class="field-status bad">${this.genCheckErr}</div>` : nothing}
      ${this.genChecks ? renderChecks(this.genChecks) : nothing}
    </div>`;
  }

  /** Restarting Automatic1111, for what it reads only when it starts: ADetailer's
      detectors, a renamed one, an extension just installed. */
  private renderGenRestart() {
    const st = this.genStatus;
    if (!st?.reachable || st.backend !== "a1111") return nothing;
    const busy = this.genRestart === "Restarting…";
    return html`<div class="field">
      <div class="field-text">
        <div class="field-label">Restart ${generatorName(st)}</div>
        <div class="field-help">
          ${st.canRestart
            ? "It reads ADetailer's detectors and its extensions only when it starts. Back in a minute or two; a picture it is drawing is lost."
            : html`It can only be restarted from here when it is started with <code>--api-server-stop</code> — add that to
                COMMANDLINE_ARGS beside <code>--api</code> and restart it by hand once.`}
        </div>
        ${this.genRestart && !busy ? html`<div class="field-status">${this.genRestart}</div>` : nothing}
      </div>
      <div class="field-control">
        <button class="btn" ?disabled=${!this.canEdit || busy} @click=${() => void this.restartGen()}>
          ${busy ? "Restarting…" : "Restart"}
        </button>
      </div>
    </div>`;
  }

  private async restartGen() {
    if (!confirm("Restart Automatic1111? It takes a minute or two, and a picture it is drawing now is lost.")) return;
    this.genRestart = "Restarting…";
    try {
      await api.restartGenerator();
    } catch (e) {
      this.genRestart = (e as Error).message;
      return;
    }
    // Down, then answering again — or answering long enough after that the time it
    // was down fell between two looks.
    const started = Date.now();
    let wentDown = false;
    while (this.isConnected && Date.now() - started < 5 * 60_000) {
      await new Promise((r) => setTimeout(r, 3000));
      const st = await api.imageGenStatus().catch(() => null);
      if (!st?.reachable) {
        wentDown = true;
        continue;
      }
      if (wentDown || Date.now() - started > 45_000) {
        this.genRestart = "Automatic1111 is back.";
        void this.loadGenLists();
        return;
      }
    }
    this.genRestart = "It hasn't come back yet — look at it where it runs.";
  }

  /** What the generator URL reached, as of the last save. */
  private genStatusLine(s: Settings) {
    const st = this.genStatus;
    if (!s.imageGenUrl.trim() && !s.imageGenComfy) return nothing;
    let text: string;
    let bad = false;
    if (this.dirty) {
      text = "Save to check it.";
    } else if (!st) {
      if (!this.genError) return html`<div class="field-status">Checking…</div>`;
      text = this.genError;
      bad = true;
    } else if (!st.reachable) {
      text = `Not reachable${st.error ? `: ${st.error}` : "."}`;
      bad = true;
    } else {
      const name = generatorName(st);
      const n = (st.models ?? []).length;
      const l = (st.loras ?? []).length;
      text = `Connected to ${name} — ${n} ${n === 1 ? "model" : "models"}, ${l} ${l === 1 ? "LoRA" : "LoRAs"}.`;
    }
    return html`<div class="field-status ${bad ? "bad" : ""}">${text}</div>`;
  }

  /** What the server made of the models folder, as of the last save. */
  private modelsFolderLine(s: Settings) {
    const st = this.genStatus;
    if (this.dirty) return html`<div class="field-status">Save to check it.</div>`;
    if (!st?.reachable) return nothing;
    if (st.backend === "invokeai") {
      return html`<div class="field-status">Not needed: InvokeAI installs and edits models itself.</div>`;
    }
    if (st.backend === "comfyui") {
      return html`<div class="field-status">Not used in ComfyUI mode: its folders are the ones set under Video.</div>`;
    }
    if (st.manageModels) {
      const found = !(s.imageGenModelsDir ?? "").trim();
      return html`<div class="field-status ok">
        Using <code>${st.modelsDir}</code>${found ? " — found mounted, so there is nothing to set" : ""}. Models can be installed, edited and deleted.
      </div>`;
    }
    if (st.modelsDirProblem) return html`<div class="field-status bad">${st.modelsDirProblem}.</div>`;
    return html`<div class="field-status">Nothing is mounted at <code>/a1111-models</code> and no path is set.</div>`;
  }

  private renderLibrary() {
    const st = this.stats;
    if (!st) return html`<section class="card"><p class="card-sub">Counting…</p></section>`;
    const byKind = new Map(st.kinds.map((k) => [k.kind, k] as const));
    return html`
      <section class="card">
                <p class="card-sub" style="padding-bottom:0;">
          ${st.items} ${st.items === 1 ? "item" : "items"} · ${formatBytes(st.bytes)} stored ·
          ${st.tags} ${st.tags === 1 ? "tag" : "tags"}
        </p>
        <div class="stat-grid">
          ${(Object.keys(KIND_META) as Kind[]).map((k) => {
            const row = byKind.get(k);
            return html`<div class="stat">
              <div class="stat-num">${row?.count ?? 0}</div>
              <div class="stat-label">${KIND_META[k].label} · ${formatBytes(row?.bytes ?? 0)}</div>
            </div>`;
          })}
        </div>
      </section>
    `;
  }

  /**
   * Passkeys.
   *
   * The list is the revocation screen as much as it is an inventory, which drives the
   * design: each entry has to be identifiable as a physical thing you either still have
   * or have lost. So it shows the name you gave it, whether it is synced to an account
   * (a synced key survives losing the device; a device-bound one does not, and that
   * changes whether you need a second one), and when it was last used.
   *
   * Password sign-in is stated as still working rather than left implied. It is the
   * fallback the brief requires and it is the recovery path — a lost authenticator must
   * not be a lost account — and someone deciding whether to add a passkey needs to know
   * that before they commit.
   */
  private renderPasskeys() {
    const list = this.passkeyList;
    return html`
      <section class="card">
        <h3>Passkeys</h3>
        <p class="card-sub">
          Sign in with your device's fingerprint, face or PIN instead of your password, which keeps working
          either way.
        </p>

        ${this.passkeyError
          ? html`<div class="banner error">
              <span class="material-symbols-rounded" style="font-size:18px;">error</span>${this.passkeyError}
            </div>`
          : nothing}
        ${this.passkeyMsg
          ? html`<div class="banner ok">
              <span class="material-symbols-rounded" style="font-size:18px;">check_circle</span>${this.passkeyMsg}
            </div>`
          : nothing}

        ${list && !list.available
          ? html`<div class="banner info">
              <span class="material-symbols-rounded" style="font-size:18px;">lock</span>
              ${list.reason}
            </div>`
          : nothing}

        ${list === null
          ? html`<p class="field-help">Checking…</p>`
          : list.passkeys.length === 0
            ? html`<p class="field-help">
                No passkeys yet.
              </p>`
            : html`
                <div class="pk-list">
                  ${list.passkeys.map((pk) => this.renderPasskeyRow(pk))}
                </div>
              `}

        ${list?.available
          ? html`
              <div class="pk-add">
                <input
                  type="text"
                  placeholder="Name this device — e.g. “Work laptop”"
                  .value=${this.passkeyName}
                  ?disabled=${this.passkeyBusy}
                  @input=${(e: Event) => (this.passkeyName = (e.target as HTMLInputElement).value)}
                />
                <button class="btn-primary" ?disabled=${this.passkeyBusy} @click=${this.addPasskey}>
                  <span class="material-symbols-rounded" style="font-size:20px;">add</span>
                  ${this.passkeyBusy ? "Waiting for your device…" : "Add a passkey"}
                </button>
              </div>
            `
          : nothing}

        ${list?.relyingPartyId
          ? html`<p class="field-help">
              Passkeys added here only work at <code>${list.relyingPartyId}</code>. Add another for any other address
              you open OppaiLib at.
            </p>`
          : nothing}
      </section>
    `;
  }

  private renderPasskeyRow(pk: Passkey) {
    const renaming = this.passkeyRenaming === pk.id;
    const revoking = this.passkeyRevoking === pk.id;
    return html`
      <div class="pk-row">
        <span class="material-symbols-rounded pk-icon">${pk.synced ? "cloud_sync" : "key"}</span>
        <div class="pk-body">
          ${renaming
            ? html`<div class="pk-rename">
                <input
                  type="text"
                  .value=${this.passkeyName}
                  @input=${(e: Event) => (this.passkeyName = (e.target as HTMLInputElement).value)}
                />
                <button class="btn-inline" @click=${() => void this.savePasskeyName(pk)}>Save</button>
                <button class="btn-inline" @click=${() => (this.passkeyRenaming = null)}>Cancel</button>
              </div>`
            : html`<div class="pk-name">${pk.name}</div>`}
          <div class="pk-meta">
            ${pk.synced ? "Synced to your account" : "This device only"}
            · added ${formatWhen(pk.createdAt)}
            · ${pk.lastUsedAt ? `last used ${formatWhen(pk.lastUsedAt)}` : "never used"}
          </div>
          ${revoking
            ? html`<div class="pk-revoke">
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
                  @input=${(e: Event) => (this.passkeyPassword = (e.target as HTMLInputElement).value)}
                />
                <div class="pk-revoke-actions">
                  <button class="btn" @click=${this.cancelRevoke}>Cancel</button>
                  <button class="btn danger" ?disabled=${this.passkeyBusy || !this.passkeyPassword}
                    @click=${() => void this.revokePasskey(pk)}>
                    ${this.passkeyBusy ? "Removing…" : "Remove it"}
                  </button>
                </div>
              </div>`
            : nothing}
        </div>
        ${renaming || revoking
          ? nothing
          : html`<div class="pk-actions">
              <button class="btn-inline" title="Rename" aria-label="Rename ${pk.name}" @click=${() => this.startRename(pk)}>
                <span class="material-symbols-rounded" style="font-size:18px;">edit</span>
              </button>
              <button class="btn-inline" title="Remove" aria-label="Remove ${pk.name}" @click=${() => this.startRevoke(pk)}>
                <span class="material-symbols-rounded" style="font-size:18px;">delete</span>
              </button>
            </div>`}
      </div>
    `;
  }

  private async loadPasskeys() {
    try {
      this.passkeyList = await api.passkeys();
    } catch (e) {
      this.passkeyError = (e as Error).message;
    }
  }

  private addPasskey = async () => {
    this.passkeyBusy = true;
    this.passkeyError = "";
    this.passkeyMsg = "";
    try {
      const created = await registerPasskey(this.passkeyName.trim());
      this.passkeyName = "";
      this.passkeyMsg = `Added “${created.name}”. You can sign in with it now.`;
      await this.loadPasskeys();
    } catch (e) {
      // An empty message means the user dismissed the prompt, which is not a failure.
      const message = passkeyErrorMessage(e);
      if (message) this.passkeyError = message;
    } finally {
      this.passkeyBusy = false;
    }
  };

  private startRename(pk: Passkey) {
    this.passkeyRenaming = pk.id;
    this.passkeyRevoking = null;
    this.passkeyName = pk.name;
  }

  private async savePasskeyName(pk: Passkey) {
    const name = this.passkeyName.trim();
    if (!name) return;
    try {
      await api.renamePasskey(pk.id, name);
      this.passkeyRenaming = null;
      this.passkeyName = "";
      await this.loadPasskeys();
    } catch (e) {
      this.passkeyError = (e as Error).message;
    }
  }

  private startRevoke(pk: Passkey) {
    this.passkeyRevoking = pk.id;
    this.passkeyRenaming = null;
    this.passkeyPassword = "";
    this.passkeyError = "";
  }

  private cancelRevoke = () => {
    this.passkeyRevoking = null;
    this.passkeyPassword = "";
  };

  private async revokePasskey(pk: Passkey) {
    this.passkeyBusy = true;
    this.passkeyError = "";
    try {
      await api.revokePasskey(pk.id, this.passkeyPassword);
      this.passkeyRevoking = null;
      this.passkeyPassword = "";
      this.passkeyMsg = `Removed “${pk.name}”.`;
      await this.loadPasskeys();
    } catch (e) {
      this.passkeyError = (e as Error).message;
    } finally {
      this.passkeyBusy = false;
    }
  }

  private renderAccount() {
    return html`
      <section class="card">
        <div class="who">
          <span class="face" aria-hidden="true">${(this.user?.username ?? "?").slice(0, 2).toUpperCase()}</span>
          <div class="name">${this.user?.username}<span>${this.user?.isAdmin ? "Admin" : "Member"}</span></div>
          ${this.renderSignOut("btn")}
        </div>
      </section>
      ${this.renderPasskeys()}
      <section class="card">
        <h3>Password</h3>

        ${this.pwErr
          ? html`<div class="banner error">
              <span class="material-symbols-rounded" style="font-size:18px;">error</span>${this.pwErr}
            </div>`
          : nothing}
        ${this.pwMsg
          ? html`<div class="banner ok">
              <span class="material-symbols-rounded" style="font-size:18px;">check_circle</span>${this.pwMsg}
            </div>`
          : nothing}

        <div class="pw">
          <input
            type="password"
            placeholder="Current password"
            autocomplete="current-password"
            .value=${this.pwCurrent}
            @input=${(e: Event) => (this.pwCurrent = (e.target as HTMLInputElement).value)}
          />
          <input
            type="password"
            placeholder="New password (8+ characters)"
            autocomplete="new-password"
            .value=${this.pwNew}
            @input=${(e: Event) => (this.pwNew = (e.target as HTMLInputElement).value)}
          />
          <input
            type="password"
            placeholder="Confirm new password"
            autocomplete="new-password"
            .value=${this.pwConfirm}
            @input=${(e: Event) => (this.pwConfirm = (e.target as HTMLInputElement).value)}
          />
          <div>
            <button
              class="btn-primary"
              ?disabled=${this.pwBusy || !this.pwCurrent || !this.pwNew}
              @click=${this.changePassword}
            >
              <span class="material-symbols-rounded" style="font-size:20px;">key</span>
              ${this.pwBusy ? "Changing…" : "Change password"}
            </button>
          </div>
        </div>
      </section>
    `;
  }

  /**
   * Where the server's time went.
   *
   * The point of this panel is to answer "why does this feel slow?" without an SSH
   * session. It is built around two facts that are otherwise invisible:
   *
   *  - Whether the database is in WAL mode. When it isn't, every query in the
   *    process queues on a single connection and nothing else on this page matters
   *    until it's fixed, so it's stated first and in plain words.
   *  - Whether a slow interaction was slow *here* or slow at the far end. Request
   *    routes and outbound hosts share one list, sorted by total time spent, so a
   *    scrape stuck behind someone else's website reads as exactly that instead of
   *    looking like an OppaiLib problem.
   */
  /**
   * Storage: what is mapped where, how full it is, and what to do about it.
   *
   * The volume bars are the whole point. From inside the container every mapping is
   * just a directory, so a share filling up shows as an upload that dies rather than
   * as anything to do with disks — and the operator has no way to tell which of six
   * mappings is the one to make bigger. Every row therefore names its environment
   * variable, and a warning says which one to expand in as many words.
   */
  private renderStorage() {
    const s = this.storage;
    return html`
      <section class="card">
        ${this.storageErr
          ? html`<div class="banner error">
              <span class="material-symbols-rounded" style="font-size:18px;">error</span>${this.storageErr}
            </div>`
          : nothing}

        ${(s?.warnings ?? []).map((w) => html`<div class="banner error">
          <span class="material-symbols-rounded" style="font-size:18px;">warning</span>${w}
        </div>`)}

        <div class="diag-actions">
          <button class="btn-primary" ?disabled=${this.storageBusy} @click=${this.loadStorage}>
            <span class="material-symbols-rounded" style="font-size:20px;">refresh</span>
            ${this.storageBusy ? "Reading…" : "Refresh"}
          </button>
          ${this.user?.isAdmin
            ? html`<button class="btn" ?disabled=${this.storageBusy} @click=${this.runCleanup}>
                <span class="material-symbols-rounded" style="font-size:20px;">mop</span>
                Reclaim space
              </button>`
            : nothing}
          <span class="field-help grow">
            Reclaiming clears unfinished uploads and scratch files left by jobs that have ended. It never
            touches your media, Libby's memories or model files.
          </span>
        </div>

        ${!s
          ? html`<p class="field-help">${this.storageBusy ? "Reading…" : "No reading yet."}</p>`
          : html`
              ${s.pendingBytes > 0
                ? html`<p class="field-help">
                    Uploads in progress still need about ${formatBytes(s.pendingBytes)}.
                  </p>`
                : nothing}
              ${s.mappings.map((m) => this.renderMapping(m))}
              <h4 class="diag-head">Reclaimable now</h4>
              ${s.reclaimable.map((r) => html`<p class="field-help">
                ${r.label}: <strong>${formatBytes(r.bytes)}</strong>${r.note ? html` — ${r.note}` : nothing}
              </p>`)}
            `}
      </section>
    `;
  }

  private renderMapping(m: StorageReport["mappings"][number]) {
    const pct = m.totalBytes > 0 ? Math.round((m.usedBytes / m.totalBytes) * 100) : 0;
    return html`
      <div class="mapping">
        <div class="mapping-name">
          ${m.label}
          <code>${m.path}</code>
          ${m.exists ? nothing : html`<span class="bad">not mapped</span>`}
          ${m.exists && !m.writable ? html`<span class="bad">read-only</span>` : nothing}
        </div>
        <div class="bar"><span class=${pct >= 90 ? "full" : ""} style="width:${pct}%"></span></div>
        <p class="field-help">
          ${m.error
            ? m.error
            : html`${formatBytes(m.freeBytes)} free of ${formatBytes(m.totalBytes)} (${pct}% used)`}
          ${(m.contents ?? []).map((c) => html` · ${c.label}: ${formatBytes(c.bytes)}${c.count ? html` (${c.count})` : nothing}`)}
        </p>
        <p class="field-help">${m.purpose} Set with <code>${m.env}</code>.</p>
      </div>
    `;
  }

  private loadStorage = async () => {
    this.storageBusy = true;
    this.storageErr = "";
    try {
      this.storage = await api.storage();
    } catch (e) {
      this.storageErr = (e as Error).message;
    } finally {
      this.storageBusy = false;
    }
  };

  private runCleanup = async () => {
    this.storageBusy = true;
    this.storageErr = "";
    try {
      const res = await api.cleanupStorage(["uploads", "temp"]);
      this.storage = res.storage;
      mascotSay(`Reclaimed ${res.freedHuman}.`, "success");
    } catch (e) {
      this.storageErr = (e as Error).message;
    } finally {
      this.storageBusy = false;
    }
  };

  private renderDiagnostics() {
    const d = this.diag;
    const ui = this.uiDiag;
    return html`
      <section class="card">
        ${this.diagErr
          ? html`<div class="banner error">
              <span class="material-symbols-rounded" style="font-size:18px;">error</span>${this.diagErr}
            </div>`
          : nothing}

        <div class="diag-actions">
          <button class="btn-primary" ?disabled=${this.diagBusy} @click=${this.loadDiagnostics}>
            <span class="material-symbols-rounded" style="font-size:20px;">refresh</span>
            ${this.diagBusy ? "Reading…" : "Refresh"}
          </button>
          <button class="btn" ?disabled=${this.diagBusy || !d} @click=${this.resetDiagnostics}>
            <span class="material-symbols-rounded" style="font-size:20px;">restart_alt</span>
            Reset counters
          </button>
          <span class="field-help grow">
            Reset, reproduce the slow thing, then refresh — totals for the whole
            uptime are hard to read anything out of.
          </span>
        </div>

        ${!d
          ? html`<p class="field-help">${this.diagBusy ? "Reading…" : "No snapshot yet."}</p>`
          : html`
              ${d.dbWal
                ? nothing
                : html`<div class="banner error">
                    <span class="material-symbols-rounded" style="font-size:18px;">warning</span>
                    The database isn't in WAL mode, so every query runs one at a time.
                    This is usually because it lives on a network share — move it to a
                    local disk and restart.
                  </div>`}

              <div class="stat-grid">
                ${this.diagStat("Uptime", formatDuration(d.uptimeSeconds))}
                ${this.diagStat("Requests", String(d.metrics.counters["http.requests"] ?? 0))}
                ${this.diagStat("Server errors", String(d.metrics.counters["http.status.5xx"] ?? 0))}
                ${this.diagStat("Memory", `${d.heapMB} MB heap · ${d.sysMB} MB total`)}
                ${this.diagStat("Goroutines", `${d.goroutines} on ${d.numCpu} CPUs`)}
                ${this.diagStat("Database", d.dbWal ? `WAL · ${d.dbInUse}/${d.dbOpenConns} in use` : "serialized (no WAL)")}
              </div>

              <h4 class="diag-head">Slowest by total time</h4>
              <p class="field-help">
                <code>http.…</code> is this server handling a request;
                <code>scrape.fetch.…</code> is it waiting on someone else's site.
                Percentiles are estimates from fixed buckets.
              </p>
              ${d.metrics.timings.length === 0
                ? html`<p class="field-help">Nothing measured in this window yet.</p>`
                : html`
                    <div class="diag-scroll">
                      <table class="diag-table">
                        <thead>
                          <tr>
                            <th>What</th><th>Calls</th><th>Avg</th><th>p95</th><th>Worst</th>
                          </tr>
                        </thead>
                        <tbody>
                          ${d.metrics.timings.slice(0, 25).map(
                            (t: Timing) => html`<tr>
                              <td class="diag-name">${t.name}</td>
                              <td>${t.count}</td>
                              <td>${t.avgMs} ms</td>
                              <td>${t.p95Ms} ms</td>
                              <td class=${t.maxMs >= 3000 ? "diag-bad" : ""}>${t.maxMs} ms</td>
                            </tr>`,
                          )}
                        </tbody>
                      </table>
                    </div>
                  `}

              ${this.renderFetchHealth(d)}

              <h4 class="diag-head">This browser</h4>
              <p class="field-help">
                Complete Lit component updates include template work and the DOM commit.
                A slow update takes over one 16 ms frame. Long tasks are browser main-thread
                stalls over 50 ms; layout shift excludes movement caused by your input.
              </p>
              ${!ui
                ? html`<p class="field-help">Refresh to read browser timings.</p>`
                : html`
                    <div class="stat-grid">
                      ${this.diagStat("UI updates", String(ui.updates))}
                      ${this.diagStat("Slow updates", String(ui.slowUpdates))}
                      ${this.diagStat("Long tasks", `${ui.longTasks} · ${Math.round(ui.longTaskMs)} ms`)}
                      ${this.diagStat("Layout shift", `${ui.layoutShifts} · ${ui.layoutShiftScore}`)}
                    </div>
                    ${ui.timings.length === 0
                      ? html`<p class="field-help">No profiled component has updated in this window yet.</p>`
                      : html`
                          <div class="diag-scroll">
                            <table class="diag-table">
                              <thead>
                                <tr><th>Component</th><th>Updates</th><th>Avg</th><th>p95</th><th>Slow</th><th>Worst</th></tr>
                              </thead>
                              <tbody>
                                ${ui.timings.map((timing) => html`<tr>
                                  <td class="diag-name">${timing.name}</td>
                                  <td>${timing.count}</td>
                                  <td>${timing.avgMs} ms</td>
                                  <td>${timing.p95Ms} ms</td>
                                  <td class=${timing.slow ? "diag-bad" : ""}>${timing.slow}</td>
                                  <td class=${timing.maxMs > 16 ? "diag-bad" : ""}>${timing.maxMs} ms</td>
                                </tr>`)}
                              </tbody>
                            </table>
                          </div>
                        `}
                  `}
            `}
      </section>
    `;
  }

  /** The outbound-fetch counters, in words. Raw counter names are unreadable, and
      these four are the ones that actually diagnose a struggling Browse tab. */
  private renderFetchHealth(d: Diagnostics) {
    const c = d.metrics.counters;
    const rows: [string, number, string][] = [
      ["Fetches completed", c["scrape.fetch.ok"] ?? 0, "Pages and listings fetched successfully."],
      ["Retried", c["scrape.fetch.retry"] ?? 0, "A site failed transiently and we tried again."],
      ["Gave up", c["scrape.fetch.exhausted"] ?? 0, "Still failing after every retry."],
      ["Queued behind another request", c["scrape.host_queued"] ?? 0, "A steady number here means we're fanning out wider than the site allows."],
      ["Asked to back off", c["scrape.fetch.backoff_too_long"] ?? 0, "A site asked for a longer wait than we'll hold a click open for."],
    ];
    if (rows.every(([, n]) => n === 0)) return nothing;
    return html`
      <h4 class="diag-head">Outbound fetches</h4>
      ${rows.map(([label, n, help]) =>
        n === 0 ? nothing : html`<div class="diag-row"><strong>${n}</strong> ${label} <span class="field-help">— ${help}</span></div>`,
      )}
    `;
  }

  private diagStat(label: string, value: string) {
    return html`<div class="stat">
      <div class="stat-num diag-stat-num">${value}</div>
      <div class="stat-label">${label}</div>
    </div>`;
  }

  private loadDiagnostics = async () => {
    this.diagBusy = true;
    this.diagErr = "";
    try {
      this.diag = await api.diagnostics();
      this.uiDiag = uiMetricsSnapshot();
    } catch (e) {
      this.diagErr = (e as Error).message;
    } finally {
      this.diagBusy = false;
    }
  };

  private resetDiagnostics = async () => {
    this.diagBusy = true;
    this.diagErr = "";
    try {
      resetUIMetrics();
      await api.resetDiagnostics();
      this.diag = await api.diagnostics();
      this.uiDiag = uiMetricsSnapshot();
    } catch (e) {
      this.diagErr = (e as Error).message;
    } finally {
      this.diagBusy = false;
    }
  };

  private renderAbout() {
    const i = this.info;
    if (!i) return nothing;
    return html`
      <section class="card">
        ${this.readOnlyField("Version", "The running build.", i.version)}
        ${this.readOnlyField("Libby features", "Included in this exact server build.", (i.features ?? []).join(" · ") || "legacy build")}
        ${this.readOnlyField(
          "Video thumbnails",
          "Posters need ffmpeg on the server's PATH.",
          i.ffmpeg ? "ffmpeg available" : "ffmpeg missing — posters disabled",
        )}
        ${this.readOnlyField("Media directory", "Where encrypted blobs live.", i.mediaDir)}
        ${this.readOnlyField("Database", "SQLite metadata store.", i.dbPath)}
        ${this.readOnlyField("Session length", "How long a login stays valid.", `${i.sessionHours} hours`)}
      </section>
    `;
  }

  // --- Field builders -----------------------------------------------------

  /** What is worth knowing about a setting but not worth reading past every time. */
  private more(rest: unknown) {
    return html`<details class="more"><summary>More</summary><div>${rest}</div></details>`;
  }

  private switchField(
    label: string,
    help: unknown,
    value: boolean,
    onChange: (v: boolean) => void,
    forceDisabled = false,
  ) {
    const disabled = !this.canEdit || forceDisabled;
    return html`
      <div class="field">
        <div class="field-text">
          <div class="field-label">${label}</div>
          <div class="field-help">${help}</div>
        </div>
        <div class="field-control">
          <button
            class="switch ${value ? "on" : ""}"
            role="switch"
            aria-checked=${value ? "true" : "false"}
            aria-label=${label}
            ?disabled=${disabled}
            @click=${() => onChange(!value)}
          ></button>
        </div>
      </div>
    `;
  }

  private readOnlyField(label: string, help: string, value: string) {
    return html`
      <div class="field">
        <div class="field-text">
          <div class="field-label">${label}</div>
          <div class="field-help">${help}</div>
        </div>
        <div class="field-control"><span class="ro">${value}</span></div>
      </div>
    `;
  }
}

/** A past moment, phrased the way someone recalling a device would.
 *
 * Relative near the present ("2 days ago") because that is what answers "do I still have
 * this?", and an absolute date beyond a month, where "47 days ago" stops meaning
 * anything. */
function formatWhen(epochMillis: number): string {
  if (!epochMillis) return "never";
  const seconds = Math.max(0, (Date.now() - epochMillis) / 1000);
  if (seconds < 90) return "just now";
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days <= 30) return `${days} day${days === 1 ? "" : "s"} ago`;
  return new Date(epochMillis).toLocaleDateString();
}

/** Uptime, in the largest two units that matter. "3d 4h" reads; "277481s" doesn't. */
function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  if (d > 0) return `${d}d ${h}h`;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${s % 60}s`;
  return `${s}s`;
}

function formatBytes(bytes: number): string {
  if (!bytes) return "0 B";
  const units = ["B", "KB", "MB", "GB", "TB"];
  let n = bytes;
  let i = 0;
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024;
    i++;
  }
  return `${n < 10 && i > 0 ? n.toFixed(1) : Math.round(n)} ${units[i]}`;
}

declare global {
  interface HTMLElementTagNameMap {
    "oppai-settings": OppaiSettings;
  }
}

/** A Test's rows: one per link tried, ticked, crossed or (nothing to try) noted. */
function renderChecks(checks: readonly GenCheck[]) {
  return html`<ul class="checks">
    ${checks.map((c) => html`<li class=${c.skipped ? "skip" : c.ok ? "ok" : "bad"}>
      <span class="material-symbols-rounded">${c.skipped ? "info" : c.ok ? "check_circle" : "error"}</span>
      <span><strong>${c.label}</strong> — ${c.detail}</span>
    </li>`)}
  </ul>`;
}
