# OppaiLib — Architecture & Tech Stack

A private, self-hosted, encrypted media library for adult content. Runs as a
single Docker container on Unraid, with a companion Android APK. Everything —
storage, inference, scraping — stays on the user's own hardware. No cloud, no
telemetry.

---

## 1. Tech stack (chosen, with justification)

| Layer | Choice | Why |
|-------|--------|-----|
| **Backend API** | **Go 1.23** (net/http, stdlib-first) | Compiles to a single static binary → tiny (~20 MB) Docker image, ideal for lean Unraid boxes. First-class crypto stdlib (AES-256-GCM), excellent concurrency for concurrent uploads/transcode orchestration, trivial cross-compile. No runtime/interpreter to ship. |
| **Database** | **SQLite** via `modernc.org/sqlite` (pure-Go, **cgo-free**) | Embedded, zero-admin, perfect for single-user/household. Pure-Go driver keeps the build static and cross-platform. Sensitive fields encrypted at the app layer, which is also why free-text search is not SQLite's job here (see §4). |
| **Blob storage** | Custom **envelope-encrypted** file store on `/media` | Per-file AES-256-GCM with a random data key wrapped by a passphrase-derived master key. Blobs are self-describing and independently decryptable given the master passphrase → safe to back up. |
| **AI tagging** | **ONNX Runtime** (`onnxruntime_go`) running an open tagger model | Runs fully local on CPU, optional GPU. Model is swappable (a `.onnx` + labels file dropped into `/config/models`). CPU fallback always works. |
| **Scraper** | Pluggable Go interface + **YAML-defined** site parsers | New sites are added as config (CSS selectors) without recompiling. Ships with a generic OpenGraph/`<meta>` parser as the reference implementation. |
| **Web UI** | **Lit + Vite + `@material/web`** (official Material 3 web components) | Truest Material 3 fidelity on the web (dynamic color, M3 elevation/typography). Light framework, small bundle, served as static assets by the Go binary. |
| **Android** | **Kotlin + Jetpack Compose + Material 3** | Material 3 in the brown and cream the web shares with it (`ui/theme/Theme.kt`), Material You an opt-in in Settings. Built as a sideloadable APK, same auth/crypto model as the server. |
| **Packaging** | Single **Docker image** + `docker-compose.yml` + **Unraid CA template XML** | A few-clicks deploy on Unraid. All config via env vars. |

**Why Go core + optional Python-free AI:** Keeping the whole server in one static
Go binary means the "single Docker image" goal is genuinely single — no Python
venv, no Node runtime at deploy time. The AI model runs through ONNX Runtime's C
library bundled in the image; there is no second service to orchestrate.

---

## 2. High-level architecture

```
                        ┌──────────────────────────────────────────┐
   Android APK  ───────▶│                OppaiLib server (Go)        │
   (Compose/M3)         │                                            │
                        │  net/http router                           │
   Web UI (Lit/M3) ────▶│   ├── /api/auth        auth + sessions      │
   served as static     │   ├── /api/media       CRUD, stream, upload,│
   assets by the binary │   │                    search, sort, page   │
                        │   ├── /api/collections named ordered lists  │
                        │   ├── /api/resume      where you were       │
                        │   ├── /api/tags/top    filter chips         │
                        │   ├── /api/scrape      URL → media + meta   │
                        │   ├── /api/libby/turn  Libby (streamed)     │
                        │   ├── /api/imagegen    the studio           │
                        │   │    …/train         LoRA training ───────┼──▶ trainer (own
                        │   │                                        │    container, GPU)
                        │   └── /api/ai          auto-tag jobs        │
                        │                                            │
                        │  ┌─────────┐  ┌──────────┐  ┌───────────┐  │
                        │  │ crypto  │  │ storage  │  │   db       │  │
                        │  │ envelope│  │ enc blob │  │  sqlite    │  │
                        │  │ AES-GCM │  │  store   │  │ (metadata) │  │
                        │  └────┬────┘  └────┬─────┘  └─────┬─────┘  │
                        │       │            │              │        │
                        │  ┌────▼──────┐ ┌───▼───────┐ ┌────▼─────┐  │
                        │  │ scraper   │ │ ai tagger │ │ jobs/    │  │
                        │  │ (yaml     │ │ (onnx,    │ │ workers  │  │
                        │  │  parsers) │ │  cpu/gpu) │ │          │  │
                        │  └───────────┘ └───────────┘ └──────────┘  │
                        └──────────────┬──────────────┬──────────────┘
                                       │              │
                              /media (encrypted)  /config, /db (SQLite)
                              persistent volumes
```

### Request lifecycle (upload)
1. Client `POST /api/media` (multipart) with an auth session token.
2. Server hashes the stream (SHA-256) for dedup, generates a random per-file DEK.
3. Stream is encrypted chunk-by-chunk (AES-256-GCM) into `/media/<shard>/<hash>`.
4. The DEK is wrapped by the master KEK and stored in the blob header.
5. Metadata row is inserted into SQLite; sensitive fields encrypted at rest.
6. A background job enqueues thumbnail generation + AI auto-tagging.

### Request lifecycle (stream/view)
1. Client `GET /api/media/{id}/stream` with `Range` support.
2. Server opens the blob, unwraps the DEK with the KEK, and decrypts on the fly.
3. Bytes are streamed to the client over the authenticated session (TLS terminated
   by the user's reverse proxy; the app also supports its own TLS).

---

## 3. Data model (core tables)

- `users(id, username, pw_hash, created_at, is_admin)`
- `sessions(token, user_id, expires_at, created_at)`
- `media(id, kind, sha256, size, blob_path, title_enc, notes_enc, description_enc,
   rating, duration, width, height, created_at, imported_from)` — `kind ∈
   {video, gif, image, comic, game}`; `description_enc` is a vision model's prose
   about the picture, encrypted like a note (`api/vision_describe.go`)
- `tags(id, name, category)` and `media_tags(media_id, tag_id, source)`
   (`source ∈ {manual, ai, scrape}`)
- `game_remote(game_id, site, ref_enc, known_version, latest_version, changelog_enc,
   checked_at, update_seen_at)` — where a game came from and what the site last said.
   The page URL and the site's id for the game are encrypted (a thread number names
   the game as surely as its title does); the version strings are not, so an update
   sweep compares them without decrypting every row
- `game_launchy(game_id, launchy_id, installed, version, play_seconds, last_played,
   launch_count, updated_at)` — the desktop launcher's side of a game
- `api_keys(id, user_id, scope, name, hash, hint, created_at, last_used_at)` — keys a
   program signs in with instead of a session (today only Launchy's). Only the hash is
   kept; `scope` limits the routes a key reaches
- `collections(id, name)` and `collection_items(collection_id, media_id, position)`
- `progress(user_id, media_id, position, updated_at)` — watch/read progress
- `scrape_jobs`, `ai_jobs` — background job queue

There is no full-text table. There was a `media_fts` declaration from the first commit
that nothing ever wrote a row to or queried, and it has been dropped — see §7.

See [backend/internal/db/schema.sql](backend/internal/db/schema.sql).

---

## 4. Security & encryption model

- **Master passphrase → KEK.** On first run the admin passphrase is stretched with
  **Argon2id** (m=64 MiB, t=3, p=4) using a random salt stored in
  `/config/keystore.json`. The derived 32-byte key is the **Key-Encryption-Key
  (KEK)**. A verifier blob confirms the passphrase on later starts. The KEK is held
  only in memory.
- **Per-file DEK.** Each blob gets a fresh random 32-byte **Data-Encryption-Key**,
  used to encrypt content with **AES-256-GCM** in 64 KiB chunks (random nonce per
  chunk; AAD binds chunk index + a final-chunk terminator to prevent reordering and
  truncation). The DEK is wrapped by the KEK and stored in the blob header, so each
  blob is independently decryptable from the passphrase alone.
- **Encrypted metadata fields.** Free-text fields that can reveal content (title,
  notes, source URL) are stored AES-256-GCM-encrypted (`*_enc` columns). Tags and
  structural fields stay plaintext so search/indexing works; users who want tag
  secrecy can enable the "opaque tags" option (roadmap).
- **Auth.** Passwords hashed with Argon2id. Opaque random session tokens stored
  server-side with expiry. Android app adds optional PIN/biometric lock and a
  quick-lock gesture. The web app has a safe toggle (`` ` `` veils every tile the
  tagger rated past "sensitive" and takes Libby off screen; `~` signs out on the
  spot, which with incognito on lands on the Nextcloud page — `web/src/safe-mode.ts`).
  A decoy passphrase opening a second, harmless library is still on the roadmap: it
  is a second KEK, database and media root, not a filter.
- **Searching encrypted text.** Titles and notes are ciphertext, so no index in the
  database file can match one. Search runs instead against an in-memory index that the
  KEK-holding process builds by decrypting every title and note once, at first use
  (`api/chat_library_index.go`; `api/media_search.go` is the library's entry to it).
  Nothing decrypted is written back to disk, so a stolen database file still yields
  ciphertext. Tags are plaintext and indexed in SQL, as are kind, rating and favourite,
  so everything except free-text search is an ordinary indexed query. If on-disk search
  is ever needed, the shape to build is a blind index — HMAC each token under the KEK
  and index the digests — not a plaintext FTS table.
- **Backup guidance.** Losing the passphrase = unrecoverable data (by design).
  `keystore.json` + the SQLite DB + `/media` are the full backup set. The README
  covers key rotation and backup.

---

## 5. Repo layout

```
OppaiLib/
├── ARCHITECTURE.md            ← this file
├── README.md                  ← install / first-run / ops
├── Dockerfile                 ← multi-stage: build Go + web, ship static binary
├── docker-compose.yml
├── .env.example
├── unraid/oppailib.xml        ← Community Applications template
├── unraid/oppailib-trainer.xml ← the LoRA trainer's template
├── trainer/                   ← the LoRA trainer: its own image, needs a GPU
├── backend/
│   ├── go.mod
│   ├── cmd/oppailib/main.go
│   └── internal/
│       ├── config/            ← env-var configuration
│       ├── crypto/            ← envelope encryption + keystore
│       ├── storage/           ← encrypted blob store
│       ├── db/                ← sqlite + schema + migrations
│       ├── auth/              ← password hashing + sessions
│       ├── models/            ← shared types
│       ├── api/               ← http router + handlers
│       ├── scraper/           ← pluggable parsers (yaml-defined)
│       └── ai/                ← onnx tagger + cpu fallback
├── web/                       ← Lit + Vite Material 3 SPA  (module 6)
└── android/                   ← Kotlin/Compose Material 3   (module 7)
```

---

## 6. What is actually built

All eight of the original modules landed, and a good deal that was never in the plan.
The repo layout in §5 is the skeleton; the parts of the tree it does not mention are:

| Area | Where | What |
|------|-------|------|
| Libby | `api/libby_turn*.go`, `api/libby_tools.go`, `api/libby_prompt.go`, `api/handlers_libby*.go`, `api/chat_*.go` | the character: a turn engine that streams her replies and acts through tool calls, memory, bond, activities, rooms, identity, stories, watching together; its prompt laid out for the backend's prompt cache, what changes each turn in a late note before the newest message (`fitChatTurnCached` in `api/chat_budget.go`, `api/chat_late_note.go`) |
| The web's shell | `web/src/views/dock.ts`, `library.ts`, `web/src/wall.ts`, `views/player-dock.ts` | one floating bar along the bottom of every screen and no sidebar: the way round (Library, Browse, Create, Libby) and, beside it, whatever that screen is worked with — search in the library, the message box in chat (`chat-dock.ts`), the prompt and its recipe in the studios (`studio-dock.ts`), the timeline over a video. The kinds, the people you talk to and the studios are large words in the header. The library is a wall of justified rows (`wall.ts`) with its months down the side (`GET /api/media/months`). Brown and tan, each the other's accent, in `theme.ts` |
| Fresh finds | `api/media_fresh.go`, `web/src/fresh.ts`, `android/.../ui/LibraryHome.kt` | the videos at the top of Home: a score out of taste, newness and not having seen it, drawn by a die hashed from the day and the video, so the row holds still until tomorrow and "Show me others" walks on down the same draw |
| Settings | `web/src/settings-index.ts`, `views/settings.ts`, `views/settings-styles.ts` | every page and every setting's name and other words in one list, which the search and the rail are both drawn from; a setting added to a page is added there or the search cannot find it. Launchy and MCP are panels of their own in the same styles |
| The phone, level with the web | `android/.../ui/AppShell.kt`, `ui/Dock.kt`, `ui/Wall.kt`, `ui/Darkroom.kt`, `data/WebApi.kt` | the web's one dock, drawn by each place itself (`ui/Dock.kt`): Library · Browse · Create · Libby · More, with that place's own row above it; the kinds, sites and studios as large words across the top; the library as justified rows (`ui/Wall.kt`, the web's `wall.ts` worked the same way) with the home shelves hung between them; safe view per device; `Darkroom.kt` is `page-styles.ts` for Compose (bar, tools, chips, search, segmented switch, the veil). Overview with its Fresh finds, collections, where you were and bookmarks (`LibraryHome.kt`, `LibraryCollections.kt`, `ViewerExtras.kt`), Civitai as pages (`CivitaiPages.kt`), a chub.ai card's page, her mind and reaction shelf in her chat (`ChatMind.kt`), speaking first and compressing in `ChatScreen.kt`, the studios behind one header (`StudioHeader.kt`, `GpuSwitch.kt`), the server's settings for an admin (`ServerSettings.kt`). The endpoints it took up are on `WebApi`, beside `ApiService`. The Sprites board (`SpritesStudio.kt`, `data/SpriteBoard.kt`) reviews, cuts and files squares and draws them from each square's stored record — a missing one from a sibling's at the same heat with the expression's words swapped — rather than rebuilding the web's recipe, so a heat's first square is drawn on the web. Web-only: Live2D, paint to fix, Regional Prompter people, the LoRA comparison/comic/gathering tools, model transfer and ComfyUI file management |
| Her library tools | `internal/mcp/`, `api/library_mcp.go` | the library's read-only tools as an MCP server at `/api/mcp` for outside clients with an MCP key, and the same registry offered to her turn in-process, so she searches the shelves instead of being fed what a regex guessed the message was about; key management in Settings → MCP clients (`views/mcp-panel.ts`) |
| One-shots | `api/libby_oneshot.go` | a conversation made as a scene they set: her first line asks for it, their first message is pinned at the head of her prompt, and nothing of hers is read in or kept out of it (no memory, bond, journal, recap, library or new room); deleted when ended or after 12 hours untouched |
| Sharing to the phone | `api/share_keys.go`, `android/.../ShareActivity.kt`, `work/ShareIntake.kt` | the share sheet's target queues uploads and link imports and closes, on a share key that only adds to the library — the session it used to stand on ends whenever the app leaves the screen; a Direct Share target (`res/xml/shortcuts.xml`) puts it in the sheet's top row |
| Saving out of Browse on the phone | `android/.../work/ImportWorker.kt`, `work/SourceSaves.kt` | the save belongs to WorkManager, not to the reader: a comic takes the server minutes, and closing the reader used to cancel the request and report a failure while the comic arrived anyway. It goes on the share key, since the session ends when the app leaves the screen. `ui/Attempt.kt` keeps the same false failure out of every other screen |
| The card, on the phone | `android/.../ui/GpuScreen.kt`, `ui/GpuSwitch.kt` | More → Graphics card: who has it and how full, the hand-over, her chat model, the trainer, restarts, and (for an admin) how the card is shared |
| Her replies' shape | `api/chat_reply_shape.go`, `api/chat_texts.go`, `api/chat_detail.go` | texts, an answer, a beat of a scene or the scene written out, read off the message; only texts are split and counted |
| Her reaction images | `api/libby_stickers.go`, `views/libby-stickers.ts` | a shelf of memes and gifs, sealed and kept byte for byte, apart from her gallery so none is ever sent as a selfie; `send_reaction_image` picks by label, least-sent first and not the last one again |
| Her as Live2D | `api/libby_live2d.go`, `api/live2d_import.go`, `api/live2d_moods.go`, `views/libby-live2d.ts`, `web/src/live2d-face.ts` | a Cubism 3+ model per user, its files sealed under plain served names, expressions a `.vtube.json` names written into its model file, moods guessed from expression names; drawn with PixiJS 7 and pixi-live2d-display (lazily, eval-free), expressions layered and faded by mood, mouth from her voice's loudness. Cubism Core is Live2D's and never shipped: an admin adds it to the server once. Web only |
| Card characters | `api/chat_expressions.go`, `web/src/expression-sprites.ts` | imported SillyTavern cards, run apart from Libby: no tools, no library, one message a reply, and a SillyTavern expression pack whose label is read off each reply; cards found on chub.ai through the server, which goes there for clients that may not (`api/chub.go`, `web/src/views/chub-browse.ts`, `android/.../ui/ChubBrowseDialog.kt`), drawn on the phone by `CardExpressionBanner` |
| Her camera | `api/libby_camera.go`, `api/camera_shot.go`, `api/libby_clips.go`, `imagegen/comfy.go`, `imagegen/comfy_wan.go`, `imagegen/comfy_install.go`, `api/civitai_wan.go` | candidates judged by a model that can see, adults-only checks, edits by img2img, pose and face references through ControlNet, clips through a ComfyUI workflow — a pasted one, or a Wan one built from files picked in settings (`web/src/clip-models.ts` reads high/low halves off the names), its Wan models, checkpoints, LoRAs and VAEs installed from Civitai's video mode into folders set one per kind (`imagegen/comfy_install.go`), a 2.2 version with the other half of its pair, and a Test that checks ComfyUI, the picked files and each folder against what it lists (`api/comfy_check.go`) |
| Image generation | `internal/imagegen/`, `api/handlers_imagegen.go` | A1111/InvokeAI/ComfyUI clients; the studio, three modes behind one header (`views/imagegen.ts`, laid out by `views/studio-styles.ts`) — Image, a stage with one picture and its tools, the session's pictures in a strip under it, A/B compare, a queue of runs read off the form when queued, and recent prompts (`web/src/studio-session.ts`); Video, laid out as Image is — a rail of drawers (models, LoRAs as cover cards, motion presets, settings) beside a stage with a player and a reel of takes, the start picture and prompt in a composer under it, and a clip carried on from its last frame (`views/imagegen-video.ts`, `web/src/motion-presets.ts`); ComfyUI's files given covers, trigger words, LoRA defaults and their Civitai version by OppaiLib, filled on install or by linking a file by its hash or page, covers picked from the version's showcase, and deleted from their folder (`api/comfy_notes.go`, `api/comfy_files.go`, `web/src/clip-notes.ts`); and Sprites, the outfit board with its recipe in tabs, filters, arrow keys, an "in chat" preview and a flip-through (`web/src/sprite-board.ts`), each square animated after its picture — a clip of it with the Video studio's choices in a Motion tab, then that clip cut out of its background with nothing of the backdrop left under its edge (`matte/edge.go`), thrown out when the picture is redone, a set run a step at a time across every square (`web/src/sprite-motion.ts`, kept beside the square by `api/handlers_libby_anim.go`); the gallery (InvokeAI's, or on A1111 the server's own store of every picture made in Create, in folders shown as cards with a cover picked from their own, and apart from the library — `api/gen_gallery.go`); starting from a picture — image to image, paint to fix (a mask painted in `views/imagegen-paint.ts`, `paint-mask.ts`) and ADetailer over a finished picture's faces and hands (a pass per detector, `web/src/detailer.ts`), and passes with a detector, words and LoRA of their own for other parts of a body (the ADetailer drawer, `views/imagegen-detailer.ts`; detectors read from ADetailer and bought from a Civitai shop inside the drawer, a `.zip` unpacked into `models/adetailer` — `api/detectors.go`, `imagegen/a1111_detectors.go`); several people in one picture, each in a part of their own with their own LoRA, through Regional Prompter (`imagegen/regions.go`, `web/src/regions.ts`), picked beside the prompt; upscaling on A1111 — a hires fix as a picture is drawn, or a finished one enlarged through the extras upscaler (`web/src/upscale.ts`); LoRA categories — a fixed list, Civitai's own groupings, a Civitai install filed by its category tag and a trained LoRA by its preset, the rest filed in bulk by hand or by looking them up on Civitai by hash; the picker (`views/imagegen-loras.ts`) narrows by category, words and whether a LoRA fits the checkpoint's base (`api/lora_categories.go`, `web/src/lora-categories.ts`); the gallery in a rail or full screen, pictures under the day they were made (`views/imagegen-gallery.ts`, `web/src/gallery-days.ts`); the size drawn to scale (`web/src/size-preview.ts`); A1111's models managed through its mounted folder and sidecar files (`imagegen/a1111_models.go`, `a1111_install.go`), LoRAs and detectors named after Civitai on install or on asking, a rename moving the file's sidecars and everything kept under its name (`api/model_names.go`, `imagegen/a1111_rename.go`, `web/src/model-rename.ts`, `views/rename-dialog.ts`), and A1111 restarted from the studio (`imagegen/a1111_restart.go`); Forge and its forks spoken to as A1111 with the few routes they differ on (`IsForge`, and `forgeHiresModules` in `imagegen/a1111.go`); pictures from ComfyUI with graphs built from core nodes only, so there is nothing to wire and nothing custom to install (`imagegen/comfy_images.go`), a file there known by the key it had on A1111 so what is kept by key survives the move (`imagegen/model_home.go`); checkpoints, LoRAs and VAEs transferred between generators' folders from Settings, read-only at the source, hard linked where they can be (`imagegen/model_transfer.go`, `api/model_transfer.go`, `views/model-transfer.ts`); LoRA cards dragged onto the canvas, or onto one person's part of it (`views/imagegen.ts`, `regions.ts`); prompt completion from Danbooru's vocabulary (`imagegen/tagcomplete.go`) Forge Neo's model families are `imagegen/families.go` (what each needs and draws with) and `file_facts.go` (telling them apart by a file's header, as Forge does); `forge.go` fills every run in, whoever asked for it. |
| Recommended settings | `api/civitai_suggest.go`, `api/model_defaults.go`, `web/src/model-defaults.ts` | a Civitai page's trigger words, prompts, sampler, steps, CFG, clip skip, size and LoRA weight, read off the card and the showcase and imported as a model's defaults; what the generator cannot keep is kept in `model_defaults` |
| LoRA training | `trainer/`, `internal/trainer/`, `api/lora_training.go`, `api/lora_dataset.go`, `api/lora_sources.go`, `api/lora_sets.go`, `db/train_sets.go`, `scraper/twitter_user.go`, `web/src/views/lora-train.ts`, `lora-gather.ts`, `lora-comic.ts`, `lora-comparison.ts`, `web/src/lora-presets.ts`, `lora-compare.ts`, `comic-panels.ts`, `rule34-search.ts` | a companion image (PyTorch, kohya's sd-scripts, a small HTTP API) trains on a training set — pictures kept apart from the library, in their own tables and the same encrypted store — captioned from their tags; the server fits each to its training bucket, enlarging small ones through the generator's upscaler (`api/lora_fit.go`, `web/src/train-fit.ts`), sends them, follows the run with no client open, and installs the LoRA into the generator. The phone's Train tab (`android/.../ui/LoraTrainTab.kt`, presets duplicated in `data/LoraPresets.kt`) starts a run from a kind, a training set or picked photos, and a length, and follows the runs. The web's Train screen is a wizard — a kind of LoRA (presets choose the settings and the tags the trigger word absorbs), a set filled from an upload, an X account, a Rule34 tag search (AI-tagged pictures left out), a comic — the library's or a 3hentai gallery, its pages cut into panels in the browser and a character cut out of them by hand, or every person found by the trainer's person detector (`trainer/detect.py`, `api/lora_detect.go`) and cut out alone on white or black (`web/src/person-cut.ts`) — or a copy out of the library (only the pictures kept), narrowed to one character by her tag, the tagger and a per-picture tag editor, tags played down (named in the captions, their pictures shown less often — `loraPlayDownRepeats`) — plus a sheet that draws every installed LoRA across weights, seeds and prompts and saves as one picture |
| Voice | `internal/tts/piper.go` | local Piper TTS |
| Vision | `internal/vision/`, `api/vision_describe.go` | a local multimodal LLM describes pictures and clips in prose |
| Civitai | `api/handlers_civitai.go`, `api/civitai_installs.go`, `api/civitai_manage.go`, `api/civitai_account.go`, `api/civitai_a1111.go` | the catalogue browser; the studio's models (InvokeAI's or A1111's) matched to it by hash, installed, updated to newer versions, given a chosen cover, or deleted; the account page's feeds |
| Sources | `internal/sources/` | browsable catalogues (rule34, 4chan, YAML-defined sites) |
| Discord | `internal/discord/` | relay |
| Passkeys | `api/handlers_passkeys.go` | WebAuthn alongside passwords |
| Games | `api/handlers_webgame.go`, `api/handlers_game_saves.go` | browser-playable builds, save backups |
| Game sites | `internal/gamesites/`, `api/handlers_games.go` | itch.io and F95zone as game catalogues: signed-in browsing, adding, and "has this been updated?" |
| Launchy | `api/handlers_launchy.go`, `api/launchy_control.go`, `api/api_keys.go` | the desktop launcher's pairing: library sync, save bundles, the requests it polls for (launch, close, sync, saves, downloads), its state report, the key it links with — and F95zone, which is read through its browser |

## 7. Decisions that changed

Things the sections above once described differently, kept because the reasoning
outlives the change:

- **Search is in memory, not in SQLite.** `media_fts` was declared in the schema from
  the first commit and never written to or read from; §2 advertised a `/api/search`
  route that was never registered, and the web client compensated by downloading the
  entire library and filtering it in the browser. The table is dropped and search is
  served from the decrypted in-memory index (§4). The web client now asks the server.
- **Tag management has no endpoints of its own.** §2 listed `/api/tags` for years with
  nothing behind it. Tags ride along on every media row and are edited through
  `PATCH /api/media/{id}`; the only standalone route is `/api/tags/top`, which counts
  the tags worth offering as filter chips and searches the rest by name.
- **Collections and progress were schema-only.** Both tables existed from the start
  with no API and no UI. They are wired up now — see `docs/API.md`.
- **The game sites are not `sources.Source`s.** A `sources.Source` is a feed of media
  the client streams through the proxy, and a game listing is neither streamable nor a
  picture — what it needs is a search with a sort, cards that say which games are
  already on the shelf, and a page read that answers "is there a newer version than
  mine?". So itch.io and F95zone are their own package (`internal/gamesites`), and the
  scraper still owns turning one of their URLs into a library entry. The parsing is a
  port of the desktop launcher's, kept in step so both ends of the pairing read a page
  the same way.
- **The server does not read F95zone itself.** It used to, signed in with a stored
  password. In October 2026 F95zone put a Cloudflare "Verify you are human" check in
  front of every page, login included, and a server cannot — and should not try to —
  tick that box. So F95zone is read through the paired launcher's browser, where a
  person did: `gamesites.Browser` is the seam, `api.launchyBrowser` the implementation,
  and a read is a `fetch` request down the launcher's long poll with the page coming back
  as its outcome. With no launcher running, F95zone is honestly unavailable.
- **Launchy links with a key, not a session.** A session is a person's: it idles out,
  and a restart ends it on purpose. The launcher held one and kept coming unpaired. It
  now holds a scoped key (`api_keys`), handed over through a one-time code in a
  `launchy://link` link.
- **The image is not ~20 MB.** §1's justification for Go still holds, but the shipped
  image carries ffmpeg, the ONNX runtime, Piper and ~68 MB of Libby's artwork embedded
  in the binary. There is a lean image variant for boxes that do not want all of it.
- **Libby acts through tools, not tags.** For twenty-odd releases her actions were
  bracket tags in her prose — `[mood: …]`, `[send: …]`, `[wearing: …]`, a dozen more —
  read back out with anchored patterns, a deletion net for the ones the model mangled,
  and regexes that guessed whether you had asked for a picture. Most of the releases in
  that stretch fixed some version of a tag that did not arrive. The models she runs on
  speak OpenAI tool calls, so her turn is now a tool loop (`api/libby_turn*.go`): her
  words are her words, her actions are typed calls the server validates, and a result
  — what a picture actually shows — goes back to her before she says anything about it.
  A backend that refuses tools gets a JSON envelope instead. The turn runs on the
  server: the client sends only what you said, the server writes her replies into the
  conversation and streams them, and the workspace save merges by revision rather than
  overwriting. The client no longer generates pictures or rooms, keeps her mood run or
  her sent list, or splits replies into bubbles.
