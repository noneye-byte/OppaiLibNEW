# Working in this repo

Personal self-hosted media library: a Go server with an embedded Lit web UI and a
companion Android app. [ARCHITECTURE.md](ARCHITECTURE.md) is the map;
[docs/API.md](docs/API.md) is the endpoint reference. This file is the things that are
true about *working here* and are not visible from the code.

## Build and check

```sh
cd web     && npm run build && npm test      # build writes into the Go embed dir
cd backend && go vet ./... && go test ./...
```

`web/vite.config.ts` emits into `backend/internal/web/dist/`, which is committed and
`go:embed`-ed into the binary. **A change to `web/src` is not in the app until
`npm run build` has run** — and the built bundle is a release artifact, so it is
rebuilt as part of releasing rather than left stale with a new version number.

CI runs exactly the two lines above ([.github/workflows/checks.yml](.github/workflows/checks.yml)),
and both release workflows depend on it. A push to `main` *is* a release — it publishes
the GHCR image and the APK — so there is nothing between a red test and a shipped
regression except that gate.

Kotlin has no wrapper on the usual path; see the memory note on running locally for the
`gradle.bat` invocation.

## Releasing

One commit on `main`, titled `Release <x.y.z>: <lowercase clause about what she can now
do>` — read `git log` for the voice. Three version files move together:
`unraid/oppailib.xml` `<Version>` (the source of truth the workflows read),
`web/package.json`, and `android/app/build.gradle.kts`. The Go version is stamped by
ldflags, so there is nothing to edit there.

## Things that bite

- **Encrypted titles mean SQL cannot search.** `title_enc`/`notes_enc` are ciphertext,
  so free-text search runs against an in-memory index the KEK-holding process builds by
  decrypting once (`api/chat_library_index.go`, entered for the library by
  `api/media_search.go`). Everything else — kind, tag, favourite, rating, sort, paging —
  is ordinary SQL in `db/media_page.go`. Never write decrypted text back to disk.
- **The client must not download the library.** It used to: every screen fetched all of
  it and filtered in the browser. `GET /api/media` takes the query now and returns
  `{items, total}`. If a feature seems to need the whole collection client-side, it
  needs a server endpoint instead.
- **Icons are a subset.** The Material Symbols font in `web/src/fonts` holds only the
  glyphs the source names. Adding an icon without refreshing the subset renders the
  *word* — `web/src/icon-subset.test.ts` fails when that happens, and
  `web/src/fonts/README.md` has the refresh commands.
- **Fonts live in `web/src/fonts`, not `public`**, so the build puts a hash in their file
  names. Under a name that stays the same, a browser or proxy keeps the old subset and
  every icon added since renders as its name, on her server and never on a clean test
  browser. `static_test.go` fails if the built page asks for an unhashed one.
- **Fonts and the CSP.** Nothing may be loaded from a third-party host; `font-src` and
  `style-src` are `'self'` and the app is expected to work on a LAN with no internet.
- **Lazy views upgrade late.** The heavy screens are dynamic imports. Lit runs
  `connectedCallback` at element-upgrade time, *before* re-applying property bindings
  set beforehand — so a view is rendered only once its chunk is in (`ready()` in
  `views/library.ts`). Writing the element out early gives it `undefined` properties.
- **No view transitions.** `document.startViewTransition` freezes the page while it runs:
  every click in the quarter second after changing section or tab was dropped, and it
  read as "the buttons are broken". Change the state outright and `fadeIn()` the new pane
  (`web/src/motion.ts`), which takes clicks from its first frame.
- **A video off the page is still on the wire.** It keeps one of the browser's six
  connections, and its decoder, until it is collected; a few long ones and every request
  in the tab waits. Anything that takes a `<video>` away calls `letGo()`
  (`web/src/video-care.ts`), as the viewer does, which also reopens one that failed or
  went silent and says why when that does not help.
- **A wall is drawn through `hang()`.** Library walls sit behind a `guard` so that typing,
  progress and menus do not lay them out again. State a tile or a strip starts reading
  must be added to its list, or the wall goes on showing the old value.
- **Android re-serializes the chat workspace on save.** A field added to the Go
  `chatCharacter` (or a stored message — `sticker` is the latest) must also be added to
  `android/.../data/Models.kt`, or the phone reads it, drops it, and writes the object
  back without it.
- **Her turns write the conversation, not the client.** `POST /api/libby/turn` stores
  your message and her replies itself and streams them; the workspace PUT merges by
  each conversation's `rev`. A client that saves without sending back the `rev` it was
  last streamed cannot delete her messages, and one that drops `rev`, `images`, `voice`
  or `scene` on save (Android's `Models.kt`) loses them for everyone.
- **Her prompt's head is a cache key.** `buildTurnPrompt` writes what holds still into
  `head` and what changes per turn into `late`/`tail`/`Late` sections, which go in a
  system note just before the newest message (`fitChatTurnCached`). Anything that moves
  between turns written into `head` makes llama.cpp re-read the whole conversation every
  turn, which on her V100 was most of the wait.
- **Live2D's Core is not ours to ship.** `live2dcubismcore.min.js` is Live2D Inc.'s; it
  is added to a server by an admin (`/api/libby/live2d/core`) and must never be committed
  or baked into the image. It is WebAssembly inside a script, which is the one reason the
  CSP carries `'wasm-unsafe-eval'` — never widen that to `'unsafe-eval'`; PixiJS runs
  eval-free through `@pixi/unsafe-eval`.
- **One Cubism renderer, many canvases.** Cubism's WebGL shaders are a global compiled
  for one context, and PixiJS caches textures by URL; two of her on screen (stage and
  settings preview) need `ownShaders` and per-instance texture URLs in
  `views/libby-live2d.ts`, or the first one drawn goes blank.
- **Android's JSON leaves defaults out.** Repository's `Json` encodes a field only when it
  differs from its Kotlin default, so a body the server decodes *whole* (`PUT
  /api/libby/auto`, a wardrobe square's WIP envelope) arrives with Go's zero for every
  untouched field — quiet hours of 0 to 0, the feature off. Mark such bodies
  `@EncodeDefault` (`data/WebModels.kt`); a PATCH-shaped one with nullable fields is fine.
- **`mediaColumns` and `briefColumns`** are the two column lists the media queries share.
  Adding a column to one scan means adding it to that constant, not to a single query.

## House style

Comments explain *why*, in prose, and are expected — read the surrounding file before
writing one and match its register. A comment that restates the code is noise; a comment
that records the bug a line exists to prevent is the point. Tests are named as sentences
about behaviour (`"a blank line splits however short the halves are"`), and pure logic
lives in its own module beside its test rather than inside a component
(`chat-text.ts`, `gen-grid.ts`, `upload-queue.ts`, `outfit-loadout.ts` are the pattern).
