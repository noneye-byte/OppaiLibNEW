import type { GenInfo } from "./gen-info.js";
import type { CameraSpec } from "./camera.js";
import type { OutfitGear } from "./outfit-loadout.js";
import type { CustomPass } from "./detailer.js";
import type { RegionPerson } from "./regions.js";
import type { ForgeChoices } from "./forge.js";

/**
 * Local draft persistence for the Creation tab.
 *
 * Leaving the tab used to erase everything. The state lived only in the component's
 * fields, and switching to the library or reloading the page destroyed the component
 * — so a long prompt with a dozen LoRAs balanced by hand was gone, with no way back.
 *
 * The draft is per-device rather than server-side on purpose. It is genuinely
 * unfinished work in progress, saved every few keystrokes, and pushing that to the
 * server would mean a write per keystroke and a second device fighting over the same
 * row. What is worth sharing across devices is a *finished* generation, which already
 * lives in the gallery.
 *
 * Everything here is defensive about shape. The stored blob outlives the code that
 * wrote it: a draft saved before a field existed will not have it, and one saved after
 * a field is removed will have a stray. So loading validates field by field and
 * discards anything it does not recognise, and a corrupt or foreign blob restores
 * nothing rather than throwing during startup.
 */

const DRAFT_KEY = "oppai_gen_draft";

/** Bump when a change makes old drafts actively wrong rather than merely incomplete.
    A mismatch discards silently — a draft is convenience, never data to migrate. */
const DRAFT_VERSION = 1;

/** How long an untouched draft is kept. Restoring a prompt from last month as though
    it were in progress is more confusing than starting clean. */
const DRAFT_TTL_MS = 30 * 24 * 60 * 60 * 1000;

/** The output history kept with the draft: enough to redisplay what was made, and
    the record of how. The image bytes are not stored — they live server-side until
    saved, and a base64 image per shot would blow the storage quota immediately. */
export interface DraftShot {
  id: string;
  seed: number;
  saved: boolean;
  info?: GenInfo;
  /** Filename captured from the outfit slot at generation time. */
  outfitFilename?: string;
  /** The exact wardrobe square this image was generated for. Keeping this with the
      image prevents a later selector change from relabelling an earlier result. */
  outfitSlot?: DraftOutfitSlot;
  /** Settings shared by one outfit run (backdrop/underwear/body-hair choices). */
  outfitConfig?: string;
  /** True after the automatic cutout has been inspected/corrected by hand and applied
      back to this outfit square. */
  cutoutReviewed?: boolean;
  /** Cache buster for a preview whose bytes were replaced by the reviewed cutout. */
  previewVersion?: number;
  /** The wardrobe this square is stored in server-side, as work in progress. Set for
      outfit squares, and what makes them outlive the in-memory preview cache: the
      picture is read back from the wardrobe rather than from a preview id that expires
      six hours after it was generated. */
  wipOutfitId?: string;
  /** Its name in the studio's gallery. The preview lives in the server's memory and is
      gone after a restart; the gallery copy is what the stage shows then, so a draft
      that dropped this left a session of pictures it could no longer show. */
  gallery?: string;
}

export interface DraftOutfitSlot {
  emotion: string;
  emotionLabel: string;
  tier: number;
  tierLabel: string;
  index: number;
}

/** Everything the Creation tab restores. All optional: an older draft simply has
    fewer fields, and each is applied only if it survived validation. */
export interface GenDraft {
  version: number;
  at: number;

  prompt?: string;
  negative?: string;
  checkpoint?: string;
  vae?: string;
  templateId?: string;
  scheduler?: string;
  /** Forge's overrides. Reference pictures are left out, being pictures. */
  forge?: Partial<ForgeChoices>;

  width?: number;
  height?: number;
  steps?: number;
  cfg?: number;
  cfgRescale?: number;
  clipSkip?: number;
  seamlessX?: boolean;
  seamlessY?: boolean;
  vaePrecision?: "fp32" | "fp16";
  cpuNoise?: boolean;
  count?: number;
  seed?: number;
  board?: string;

  selectedLoras?: Record<string, number>;
  selectedTriggers?: string[];
  selectedChars?: string[];
  selectedPoses?: string[];

  outfitOn?: boolean;
  outfitText?: string;
  outfitGear?: OutfitGear;
  outfitFace?: number;
  /** The MISC state being rendered, or "" for an ordinary expression square. A slot
      name (see OUTFIT_ACTIVITIES), validated against the table on restore rather than
      trusted, so a draft from a build with a state this one lacks does not come back
      as a square with no pose. */
  outfitMisc?: string;
  /** Whether "Generate all" also renders the MISC block. */
  outfitMiscBatch?: boolean;
  outfitTier?: number;
  outfitBackground?: "black" | "white" | "green";
  /** Pixel art: a cell's side in pixels (0 or 1 is off), and the colours it is held to
      (0 for any). See pixel-grid.ts. */
  outfitPixel?: number;
  outfitPalette?: number;
  outfitUnderwearColor?: string;
  outfitPubicHair?: boolean;
  outfitPubicHairColor?: string;
  outfitCutout?: boolean;
  /** Whether equipped colours are weighted and defended with colour negatives. */
  outfitLockColors?: boolean;
  /** The saved loadout preset this board came from, if any. */
  outfitLoadoutId?: string;
  /** The wardrobe reviewed sprites are filed into as they are approved. */
  outfitWardrobeId?: string;
  /** The square that holds who she is across the set (a slot key, "" for none), and how
      hard it holds her face. See sprite-reference.ts. */
  spriteReference?: string;
  spriteReferenceStrength?: number;
  /** Whether the camera's shot was picked rather than defaulted. See savedShot. */
  spriteShotChosen?: boolean;
  /** The undressed reference, for Heated and Peak. */
  spriteReferenceBare?: string;
  /** How hard the references hold her build. */
  spriteReferenceBuild?: number;
  /** Camera and shot composition. Stored as a partial and merged over the defaults on
      restore, because a draft written before an axis existed must not leave that axis
      undefined and index a lookup table with it. */
  camera?: Partial<CameraSpec>;

  detailerEnabled?: boolean;
  detailerModel?: string;
  detailerPrompt?: string;
  detailerNegative?: string;
  detailerConfidence?: number;
  detailerDenoise?: number;
  detailerMaskBlur?: number;
  /** The detailer's passes. Absent on drafts from when it was one detector. */
  detailerFaces?: boolean;
  detailerHands?: boolean;
  /** The detailer's passes with detectors of their own. */
  detailerCustom?: CustomPass[];
  /** People drawn in parts of their own. */
  regionsOn?: boolean;
  regionsRows?: boolean;
  regionPeople?: RegionPerson[];
  /** A1111's hires fix, and what an upscale of a finished picture uses. */
  hiresEnabled?: boolean;
  hiresUpscaler?: string;
  hiresScale?: number;
  hiresDenoise?: number;
  hiresSteps?: number;
  upscaleUpscaler?: string;
  upscaleBy?: number;
  /** Create's pixel art: a cell's side (0 off), its palette (0 any), crisp cells. */
  pixelArt?: number;
  pixelArtPalette?: number;
  pixelArtCrisp?: boolean;

  showOptions?: boolean;

  shots?: DraftShot[];
  /** Vertical scroll of the creator column, so a long form comes back where it was. */
  scrollTop?: number;
}

/** Saves the draft. Never throws: a full or disabled localStorage (private mode,
    quota) must not break generating, which is the actual feature. */
export function saveDraft(draft: Omit<GenDraft, "version" | "at">) {
  try {
    const blob: GenDraft = { ...draft, version: DRAFT_VERSION, at: Date.now() };
    localStorage.setItem(DRAFT_KEY, JSON.stringify(blob));
  } catch {
    // Out of quota or storage denied. The draft is a convenience; losing it is not
    // worth surfacing an error over.
  }
}

/** Loads the draft, or null when there is nothing usable to restore. */
export function loadDraft(): GenDraft | null {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(DRAFT_KEY);
  } catch {
    return null;
  }
  if (!raw) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    clearDraft();
    return null;
  }
  if (!parsed || typeof parsed !== "object") return null;
  const d = parsed as Record<string, unknown>;
  if (d.version !== DRAFT_VERSION) {
    clearDraft();
    return null;
  }
  const at = typeof d.at === "number" ? d.at : 0;
  if (!at || Date.now() - at > DRAFT_TTL_MS) {
    clearDraft();
    return null;
  }

  const out: GenDraft = { version: DRAFT_VERSION, at };
  const str = (k: keyof GenDraft) => {
    const v = d[k as string];
    if (typeof v === "string") (out[k] as unknown) = v;
  };
  const bool = (k: keyof GenDraft) => {
    const v = d[k as string];
    if (typeof v === "boolean") (out[k] as unknown) = v;
  };
  const num = (k: keyof GenDraft) => {
    const v = d[k as string];
    // A NaN or Infinity that reached a slider would render as an empty control the
    // user cannot fix without knowing to retype it.
    if (typeof v === "number" && Number.isFinite(v)) (out[k] as unknown) = v;
  };

  (["prompt", "negative", "checkpoint", "vae", "templateId", "scheduler", "board",
    "outfitText", "outfitMisc", "outfitUnderwearColor", "outfitPubicHairColor",
    "outfitLoadoutId", "outfitWardrobeId", "spriteReference", "spriteReferenceBare",
    "detailerModel", "detailerPrompt", "detailerNegative", "hiresUpscaler", "upscaleUpscaler"] as const).forEach(str);
  (["width", "height", "steps", "cfg", "cfgRescale", "clipSkip", "count", "seed",
    "outfitFace", "outfitTier", "detailerConfidence", "detailerDenoise",
    "detailerMaskBlur", "hiresScale", "hiresDenoise", "hiresSteps", "upscaleBy", "scrollTop", "spriteReferenceStrength",
    "spriteReferenceBuild", "outfitPixel", "outfitPalette"] as const).forEach(num);
  (["seamlessX", "seamlessY", "cpuNoise", "outfitOn", "outfitCutout", "outfitPubicHair",
    "outfitLockColors", "outfitMiscBatch", "detailerEnabled", "detailerFaces", "detailerHands",
    "hiresEnabled", "showOptions", "spriteShotChosen"] as const).forEach(bool);

  if (d.vaePrecision === "fp16" || d.vaePrecision === "fp32") out.vaePrecision = d.vaePrecision;
  if (d.outfitBackground === "black" || d.outfitBackground === "white" || d.outfitBackground === "green") {
    out.outfitBackground = d.outfitBackground;
  }

  // The camera axes are enums; anything not a string is dropped, and an unrecognised
  // string is caught by the merge over DEFAULT_CAMERA on the consuming side.
  if (d.camera && typeof d.camera === "object" && !Array.isArray(d.camera)) {
    const cam: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(d.camera as object)) {
      if (typeof v === "string" || typeof v === "boolean") cam[k] = v;
    }
    if (Object.keys(cam).length) out.camera = cam as Partial<CameraSpec>;
  }

  // Each kept only at the type it should be: a model's name that became a number would
  // be sent to Forge as one.
  if (d.forge && typeof d.forge === "object" && !Array.isArray(d.forge)) {
    const f = d.forge as Record<string, unknown>;
    const forge: Record<string, unknown> = {};
    for (const k of ["scheduler", "refiner", "pid"]) if (typeof f[k] === "string") forge[k] = f[k];
    for (const k of ["shift", "refinerAt", "rescaleCfg"]) {
      if (typeof f[k] === "number" && Number.isFinite(f[k])) forge[k] = f[k];
    }
    for (const k of ["asReference", "spectrum", "sparse", "offload", "tiledVae", "mahiro"]) {
      if (typeof f[k] === "boolean") forge[k] = f[k];
    }
    if (isStringArray(f.modules)) forge.modules = f.modules;
    out.forge = forge as Partial<ForgeChoices>;
  }

  if (isRecordOfNumbers(d.selectedLoras)) out.selectedLoras = d.selectedLoras;
  if (isStringArray(d.selectedTriggers)) out.selectedTriggers = d.selectedTriggers;
  if (isStringArray(d.selectedChars)) out.selectedChars = d.selectedChars;
  if (isStringArray(d.selectedPoses)) out.selectedPoses = d.selectedPoses;
  // Gear predates per-slot colours, so a stored draft may hold either the old
  // `{ top: "sweater" }` or the current `{ top: { color, item } }`. Both are carried
  // through as-is; the studio normalizes on restore, because migrating a shape is the
  // job of the code that uses it and this module's job is only to reject garbage.
  if (isDraftOutfitGear(d.outfitGear)) out.outfitGear = d.outfitGear as OutfitGear;

  if (Array.isArray(d.shots)) {
    out.shots = d.shots
      .filter((s): s is DraftShot =>
        !!s && typeof s === "object" &&
        typeof (s as DraftShot).id === "string" &&
        typeof (s as DraftShot).seed === "number")
      .map((s) => ({
        id: s.id,
        seed: s.seed,
        saved: !!s.saved,
        info: s.info,
        ...(typeof s.outfitFilename === "string" ? { outfitFilename: s.outfitFilename } : {}),
        ...(isOutfitSlot(s.outfitSlot) ? { outfitSlot: s.outfitSlot } : {}),
        ...(typeof s.outfitConfig === "string" ? { outfitConfig: s.outfitConfig } : {}),
        ...(typeof s.cutoutReviewed === "boolean" ? { cutoutReviewed: s.cutoutReviewed } : {}),
        ...(typeof s.wipOutfitId === "string" ? { wipOutfitId: s.wipOutfitId } : {}),
        ...(typeof s.gallery === "string" && s.gallery ? { gallery: s.gallery } : {}),
        ...(typeof s.previewVersion === "number" && Number.isFinite(s.previewVersion)
          ? { previewVersion: s.previewVersion }
          : {}),
      }));
  }
  return out;
}

/**
 * Whether the stored gear is worth handing on: any plain record of slots.
 *
 * Deliberately loose, and checked only at the top level. Slot values are validated
 * where the shape is actually used — refusing the whole record because one slot holds
 * something absurd would throw away the nine good garments beside it.
 */
function isDraftOutfitGear(value: unknown): boolean {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function isOutfitSlot(v: unknown): v is DraftOutfitSlot {
  if (!v || typeof v !== "object" || Array.isArray(v)) return false;
  const s = v as Record<string, unknown>;
  return typeof s.emotion === "string" && typeof s.emotionLabel === "string" &&
    typeof s.tier === "number" && Number.isInteger(s.tier) &&
    typeof s.tierLabel === "string" && typeof s.index === "number" && Number.isInteger(s.index);
}

export function clearDraft() {
  try {
    localStorage.removeItem(DRAFT_KEY);
  } catch {
    // Nothing useful to do.
  }
}

function isStringArray(v: unknown): v is string[] {
  return Array.isArray(v) && v.every((x) => typeof x === "string");
}

function isRecordOfNumbers(v: unknown): v is Record<string, number> {
  return !!v && typeof v === "object" && !Array.isArray(v) &&
    Object.values(v as object).every((x) => typeof x === "number" && Number.isFinite(x));
}


// ── "Picked up where you left off" ─────────────────────────────────────────
// The studio is rebuilt every time Image, Video and Sprites are crossed between (the
// Sprites board is a second element, keyed apart), and each rebuild restores the draft.
// Announcing every restore put the notice back on screen at each switch of mode, which
// read as the form having been lost and found again when nothing had happened to it.
// It is news once: the first time this page load finds something it did not start
// with. Kept here, outside the element, because the element is what does not survive.

let draftAnnounced = false;

/** Whether a stored draft holds anything a person would recognise as their own work:
 *  words, picked LoRAs, characters or poses, or pictures from the session. Settings
 *  alone (a size, a sampler) are not worth a notice; they are just how it was left. */
export function draftWorthNoting(d: GenDraft | null): boolean {
  if (!d) return false;
  const typed = !!(d.prompt?.trim() || d.negative?.trim() || d.outfitText?.trim());
  const picked = Object.keys(d.selectedLoras ?? {}).length > 0 || (d.selectedChars?.length ?? 0) > 0 ||
    (d.selectedPoses?.length ?? 0) > 0;
  return typed || picked || (d.shots?.length ?? 0) > 0;
}

/** True the one time this page load should say the draft was restored. */
export function announceRestoredDraft(d: GenDraft | null): boolean {
  if (draftAnnounced || !draftWorthNoting(d)) return false;
  draftAnnounced = true;
  return true;
}

/** Marks the restore as already said, as dismissing the notice or starting fresh does. */
export function settleDraftNotice(): void {
  draftAnnounced = true;
}

/** For the tests: a new page load. */
export function resetDraftNotice(): void {
  draftAnnounced = false;
}
