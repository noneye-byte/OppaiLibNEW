import { api, type SharedAppearance } from "./api.js";
import { applyYou, loadYouRaw, saveYouRaw } from "./theme.js";

// One colour for OppaiLib, Launchy and Koko.
//
// Each of the three keeps the colour it wears and when it was picked, and wherever two
// of them meet the newer pick wins (backend api/appearance.go keeps the newest it has
// heard of, per user). Here the colour is the Material You seed; the house cream
// stands for "no seed", the espresso palette as designed, since that is the colour it
// is built round. Only the seed travels: the palette style stays a choice per device.
//
// The old house colour, OppaiLib's coral, is read as the cream: it was every app's
// default, so it is what most of them still store as picked, and this way the house
// colour moved on everywhere at once (Koko's KokoTheme and Launchy's appearance.ts do
// the same).
//
// When this device last picked is kept beside the choice rather than in it, so the
// stored choice keeps the shape material-you.ts reads.

export const HOUSE_CREAM = "#e7ceb4";
const LEGACY_CORAL = "#ffaa8c";
/** The event the settings view listens for, to show a colour that arrived from elsewhere. */
export const YOU_CHANGED = "oppai-you-changed";

const AT_KEY = "oppai_you_at";

function localAt(): number {
  try {
    return Math.max(0, Math.trunc(Number(localStorage.getItem(AT_KEY))) || 0);
  } catch {
    return 0;
  }
}

function setLocalAt(at: number): void {
  try {
    localStorage.setItem(AT_KEY, String(at));
  } catch {
    /* private mode: the pick still applies, it just is not remembered as one */
  }
}

function clean(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const v = value.trim().toLowerCase();
  if (v === LEGACY_CORAL) return HOUSE_CREAM;
  return /^#[0-9a-f]{6}$/.test(v) ? v : null;
}

/** The colour this device wears, as the three apps name it. */
function localAccent(): string {
  try {
    const v = JSON.parse(loadYouRaw() ?? "null") as { seed?: unknown } | null;
    return clean(v?.seed) ?? HOUSE_CREAM;
  } catch {
    return HOUSE_CREAM;
  }
}

/** Put on a colour that came from Launchy, Koko or another device. */
async function wear(a: SharedAppearance): Promise<void> {
  const accent = clean(a.accent);
  if (!accent) return;
  setLocalAt(a.at);
  const { readYouPref, storedYou, youCss } = await import("./material-you.js");
  const pref = readYouPref(loadYouRaw());
  const seed = accent === HOUSE_CREAM ? null : accent;
  if (seed === pref.seed) return;
  const next = { seed, style: pref.style };
  saveYouRaw(storedYou(next));
  applyYou(youCss(next));
  window.dispatchEvent(new CustomEvent(YOU_CHANGED, { detail: next }));
}

/** A colour was picked here, in Settings: it is the newest, so the others take it. */
export function pickedHere(seed: string | null): void {
  const at = Date.now();
  setLocalAt(at);
  api
    .offerAppearance({ accent: clean(seed) ?? HOUSE_CREAM, at })
    .then((a) => (a.at > at ? wear(a) : undefined))
    .catch(() => {
      /* offline: the next sync offers it again, since this pick is still the newer */
    });
}

let syncing = false;

/** Meet the server's colour: wear it if it is the newer pick, offer ours if ours is. */
export async function syncSharedColour(): Promise<void> {
  if (syncing) return;
  syncing = true;
  try {
    const theirs = await api.appearance();
    const mine = localAt();
    if (theirs.at > mine) await wear(theirs);
    else if (mine > theirs.at) {
      const answer = await api.offerAppearance({ accent: localAccent(), at: mine });
      if (answer.at > mine) await wear(answer);
    }
  } catch {
    /* signed out, offline, or a server too old to know the colour: nothing to do */
  } finally {
    syncing = false;
  }
}
