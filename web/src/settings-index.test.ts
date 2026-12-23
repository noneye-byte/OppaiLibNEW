import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { SETTINGS_LINK_TABS } from "./deep-link.ts";
import { SETTINGS_PAGES, SETTING_ENTRIES, asksForLibby, pagesFor, searchPages, searchSettings, settingPlace } from "./settings-index.ts";

const views = join(dirname(fileURLToPath(import.meta.url)), "views");
const source = ["settings.ts", "launchy-panel.ts", "mcp-panel.ts"].map((f) => readFileSync(join(views, f), "utf8")).join("\n");
const labels = (query: string, admin = true) => searchSettings(query, admin).map((e) => e.label);

test("every setting the search can find is still a name on the screen", () => {
  for (const entry of SETTING_ENTRIES) assert.ok(source.includes(entry.label), `nothing in Settings is called "${entry.label}"`);
});

test("a setting on a page with parts says which part it is on", () => {
  for (const entry of SETTING_ENTRIES) {
    const parts = SETTINGS_PAGES.find((p) => p.id === entry.tab)?.parts;
    assert.equal(!!parts?.some((p) => p.id === entry.part), !!parts, `${entry.label} would open on the wrong part`);
  }
});

test("a link into Settings reaches every page there is", () => {
  assert.deepEqual([...SETTINGS_LINK_TABS].sort(), SETTINGS_PAGES.map((p) => p.id).sort());
});

test("a setting is found by its name, by what else it is called and by the page it is on", () => {
  assert.equal(labels("theme")[0], "Theme");
  assert.equal(labels("dark")[0], "Theme");
  assert.ok(labels("scraping").includes("User agent"));
});

test("a setting named for what was typed comes before one that only mentions it", () => {
  assert.equal(labels("comfyui test")[0], "Test ComfyUI");
  assert.equal(labels("civitai")[0], "Civitai API");
});

test("punctuation nobody types does not hide a setting", () => {
  assert.deepEqual(labels("clips backgrounds"), ["Cut clips' backgrounds in ComfyUI"]);
  assert.deepEqual(labels("rule34"), ["Rule34.xxx API"]);
});

test("someone who is not an admin is never shown the way to an admin's page", () => {
  assert.deepEqual(labels("incognito", false), []);
  assert.deepEqual(searchPages("diagnostics", false), []);
  assert.ok(!pagesFor(false).some((p) => p.adminOnly));
});

test("a page with no settings of its own is found by its name", () => {
  assert.deepEqual(searchPages("diag", true).map((p) => p.id), ["diagnostics"]);
});

test("the way to the video setup reads as the app's messages say it", () => {
  assert.equal(settingPlace(SETTING_ENTRIES.find((e) => e.label === "From words")!), "Image generation → Video");
});

test("a setting of Libby's is recognised, so the search can lead to her chat", () => {
  assert.ok(asksForLibby("voice"));
  assert.ok(asksForLibby("context window"));
  assert.ok(!asksForLibby("theme"));
  assert.ok(!asksForLibby(""));
});

test("an empty box finds nothing rather than everything", () => {
  assert.deepEqual(labels("  "), []);
});
