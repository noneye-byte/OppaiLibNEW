// Package api wires the HTTP router, middleware and handlers.
package api

import (
	"context"
	"encoding/json"
	"log/slog"
	"net/http"
	"path/filepath"
	"runtime"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"github.com/youruser/oppailib/internal/ai"
	"github.com/youruser/oppailib/internal/config"
	"github.com/youruser/oppailib/internal/db"
	"github.com/youruser/oppailib/internal/docker"
	"github.com/youruser/oppailib/internal/gamesites"
	"github.com/youruser/oppailib/internal/imagegen"
	"github.com/youruser/oppailib/internal/matte"
	"github.com/youruser/oppailib/internal/mcp"
	"github.com/youruser/oppailib/internal/obs"
	"github.com/youruser/oppailib/internal/scraper"
	"github.com/youruser/oppailib/internal/settings"
	"github.com/youruser/oppailib/internal/sources"
	"github.com/youruser/oppailib/internal/storage"
	"github.com/youruser/oppailib/internal/trainer"
	"github.com/youruser/oppailib/internal/tts"
	oweb "github.com/youruser/oppailib/internal/web"
)

type Server struct {
	cfg      *config.Config
	db       *db.DB
	store    *storage.Store
	scraper  *scraper.Engine
	sources  *sources.Registry
	ai       *ai.Manager
	// loraFrameTagger stands in for ai on Launchy's LoRA frames, in tests; nil in use.
	loraFrameTagger frameTagger
	settings *settings.Store
	kek      []byte
	log      *slog.Logger

	// Request counters and latencies. Deliberately the *scraper's* registry rather
	// than a second one: the question this exists to answer is "did that request
	// spend its time in our handler or waiting on someone else's site", and two
	// registries would put the two halves of that answer on two different pages.
	metrics *obs.Registry

	// When this process came up, so Libby can answer "how long have you been up?".
	startedAt time.Time

	// Image generation. The client is stateless (the A1111 URL is read from settings
	// per call); genCache holds just-generated images in memory so they can be
	// previewed and saved without ever touching disk — the "don't save unless asked"
	// rule. Model and LoRA cover art always lives in InvokeAI itself.
	imagegen *imagegen.Client
	genCache *genCache
	// genJobs are the generations in flight, by the id the studio gave them, so a
	// poll can read their progress and a click can cancel one. See imagegen_jobs.go.
	genJobs *genJobs
	// speaker is Libby's voice: piper on this box and/or a remote speech server.
	// Nil only in tests built without one. See handlers_tts.go.
	speaker      *tts.Speaker
	// matte cuts backgrounds off sprites and clips; its model loads on first use.
	matte        *matte.Matter
	ttsMu        sync.Mutex
	ttsDownloads map[string]bool
	ttsErrors    map[string]string
	characterDir string // encrypted character-library records + thumbnails
	poseDir      string // encrypted pose-library records + thumbnails
	wildcardDir  string // encrypted wildcard lists, plus any plain .txt lists dropped in
	libbyDir     string // encrypted Libby outfit records + emotion art
	chatDir      string // encrypted per-user chat workspaces + tagged character images
	chatMu       sync.Mutex

	// Staging for resumable uploads: one directory per session, holding the chunks
	// received so far. Under the cache root rather than anywhere durable — these are
	// bytes in transit, and the sweeper is allowed to delete an abandoned one.
	// See handlers_uploads.go.
	uploadDir string

	// Model load/unload is serialized process-wide. Two concurrent loads against
	// text-generation-webui race each other and can leave the backend with the
	// API alive but no model resident, so only one mutation is ever in flight.
	modelMu sync.Mutex

	thumbSem  chan struct{} // bounds concurrent ffmpeg thumbnail jobs
	thumbWarn sync.Once     // warn once if ffmpeg is missing

	login *loginGuard // rate-limits + bounds the cost of the login endpoint

	// In-flight WebAuthn challenges. In memory rather than the database: a challenge
	// lives for one exchange over a few seconds and is worthless afterwards, so
	// persisting it would add a write per login attempt for nothing — and a restart
	// invalidating in-flight ceremonies is correct rather than a limitation.
	// See handlers_passkeys.go.
	ceremonies *ceremonyStore

	// Resolving a remote item costs a throttled round trip to someone else's site,
	// so the answers are cached. A gallery's page list is immutable, so it keeps for
	// a while; a thread's comments are not, so they keep only long enough to absorb
	// a double-tap. See resolveCache.
	pageCache    *resolveCache[[]string]
	commentCache *resolveCache[[]sources.Comment]
	// One page of a feed. This is the tab's first paint: opening Browse, switching
	// source, or coming back from a comic all ask for the same listing, and each ask
	// was a fresh throttled fetch and parse of someone else's index page. A feed
	// moves on the order of minutes, so a short TTL costs nothing in freshness and
	// turns a revisit into an instant paint. See handleBrowseSource.
	listCache *resolveCache[*sources.Listing]
	// Small remote files held whole, so a player's many range requests for one clip
	// reach the origin once; and the origins that have told us to back off, and until
	// when. See source_media.go.
	sourceMedia     *sourceMediaCache
	upstreamBackoff *upstreamBackoff
	// An itch.io project page resolved to its browser build's iframe URL. Pressing
	// Play on a browser-only itch game costs a throttled fetch of the project page,
	// and the viewer asks on every open, so the answer is kept for a while. Short
	// enough that a new upload's URL is picked up rather than 404ing in the player.
	// See handlers_webgame.go.
	embedCache *resolveCache[string]
	// Links the user has handed to Libby, previewed. A chat turn reads this and never
	// fetches, so a message cannot make the server hit an address — the preview
	// endpoint is the only thing that goes out. See handlers_libby_links.go.
	linkCache *resolveCache[sharedLink]
	// Site favicons for the Browse tab's source tabs. Fetched through the server (the
	// page's CSP forbids third-party image origins, and a browser shouldn't be opening
	// connections to these hosts just to draw a tab icon) and kept for a day, because
	// a favicon is about as immutable as anything on the web.
	iconCache *resolveCache[favicon]

	// The Discord poll loop, when the connection is on. nil when it is not; replaced
	// wholesale whenever the settings change. See discord_relay.go.
	discord *discordRuntime

	// Which files InvokeAI holds, by BLAKE3, so a Civitai search page can mark what
	// is already installed without asking InvokeAI once per card. Keyed by the
	// generator URL. See handlers_civitai.go.
	installedHashCache *resolveCache[map[string]string]
	// The one goroutine that follows Civitai installs through to their metadata.
	// See civitai_installs.go.
	civitaiMu       sync.Mutex
	civitaiWatching bool
	// civitaiApplyMu lets one pass over the finished installs run at a time. Two at
	// once (the watcher and a poll of the install list) each saw a job completed and
	// each dressed the model and retired the version it replaced.
	civitaiApplyMu sync.Mutex

	// The LoRA trainer, and the runs being sent to it and followed. See
	// lora_training.go.
	trainer   *trainer.Client
	// docker restarts an AI tool's container when the tool cannot restart itself; only
	// when Docker's socket is mapped in. See ai_restart.go.
	docker *docker.Client
	train     *trainRunner
	trainOnce sync.Once

	// The library's MCP tools, for outside clients at /api/mcp and for Libby's turn
	// in-process. Built on first use. See library_mcp.go.
	mcp     *mcp.Server
	mcpOnce sync.Once

	// Pictures being described by the vision model, one at a time. See
	// vision_describe.go.
	describe *describeQueue

	// Whether her chat model is lent to the image generator right now, when the card is
	// shared by swapping. See gpu_share.go.
	card *cardShare

	// Pictures fetched through the proxy, kept, and the per-host limit on fetching them.
	// See image_proxy.go.
	imageCache *imageProxyCache
	// Game pages read for a detail view, briefly kept so reopening one is instant.
	// See handleGameBrowseDetail.
	gameDetails *resolveCache[gameDetail]

	// When the last chat turn arrived, UnixMilli, so her reflections never queue in front
	// of a reply; and the lock that keeps her writing one entry at a time. See
	// libby_reflect.go.
	lastChatAt atomic.Int64
	reflectMu  sync.Mutex

	// Every title and tag in the library, decrypted once and kept in memory so Libby
	// can name something from any depth of the collection rather than only from the
	// newest rows. Built lazily on her first lookup. See chat_library_index.go.
	library *libraryIndex

	// The Games tab's itch.io and F95zone browsers, their signed-in sessions, and the
	// update sweep over every game that came from one. See handlers_games.go.
	games       *gamesites.Client
	gameUpdates *gameUpdateSweep
	// The desktop launcher's connection: when it last checked in, what it is running,
	// and the launch requests waiting for it. See handlers_launchy.go.
	launchy *launchyRuntime
	// One-time codes a launchy://link link carries, waiting to be traded for a key.
	// See api_keys.go.
	launchyPairings pairings
}

const (
	sourcePagesTTL    = 10 * time.Minute
	sourceCommentsTTL = 30 * time.Second
	// A feed's front page turns over in minutes, not seconds. Two is long enough to
	// cover the back-and-forth of actually browsing — open an item, return to the
	// grid, scroll, open another — without ever showing a listing that feels stale.
	sourceListingTTL = 2 * time.Minute
	// sourceMediaBudget is the memory the whole-file media cache may hold: on the order
	// of fifty 4chan clips, which is a long evening's browsing of one board.
	sourceMediaBudget = 192 << 20
	// wholeMediaFetchTimeout bounds one whole-file fetch. It runs detached from the
	// request that started it (see sourceMediaCache.get), so it needs its own limit.
	wholeMediaFetchTimeout = 90 * time.Second
	// An itch project's embed URL changes only when the author uploads a new build.
	// Ten minutes absorbs the open-close-open of actually playing something without
	// pinning a URL that has since been replaced.
	itchEmbedTTL = 10 * time.Minute
)

func NewServer(cfg *config.Config, database *db.DB, store *storage.Store, sc *scraper.Engine, aiMgr *ai.Manager, set *settings.Store, kek []byte, log *slog.Logger) *Server {
	// Cap thumbnail workers well below core count: ffmpeg is CPU-heavy and this is
	// background work that must not starve request handling on a lean Unraid box.
	workers := runtime.GOMAXPROCS(0) / 2
	if workers < 1 {
		workers = 1
	}
	if workers > 4 {
		workers = 4
	}
	// One registry for the whole process. The engine owns it because it is
	// constructed first; a server built without an engine (some tests) gets its own
	// so nothing has to nil-check it.
	metrics := obs.NewRegistry()
	if sc != nil {
		metrics = sc.Metrics()
	}
	s := &Server{
		cfg: cfg, db: database, store: store, scraper: sc, ai: aiMgr, settings: set,
		metrics: metrics,
		// Built-in source definitions are embedded; /config/sources overrides them, so
		// a site that restyles can be repaired without a rebuild.
		sources:    sources.NewRegistry(scraperFetcher{e: sc}, filepath.Join(cfg.ConfigDir, "sources"), log),
		kek:        kek,
		log:        log,
		startedAt:  time.Now(),
		thumbSem:   make(chan struct{}, workers),
		login:      newLoginGuard(),
		ceremonies: newCeremonyStore(),

		imagegen: imagegen.New(),
		genCache: newGenCache(),
		genJobs:  newGenJobs(),
		speaker: tts.NewSpeaker(
			tts.FindKokoro(cfg.TTSKokoroDir, cfg.TTSEspeak),
			tts.FindPiper(cfg.TTSPiper, dirOr(cfg.TTSVoiceDir, filepath.Join(cfg.ConfigDir, "tts")), cfg.TTSBundledVoiceDir),
			nil,
		),
		matte:        matte.New(cfg.MatteModel),
		ttsDownloads: map[string]bool{},
		ttsErrors:    map[string]string{},
		characterDir: dirOr(cfg.CharacterDir, filepath.Join(cfg.ConfigDir, "characters")),
		poseDir:      filepath.Join(cfg.ConfigDir, "poses"),
		wildcardDir:  filepath.Join(cfg.ConfigDir, "wildcards"),
		libbyDir:     dirOr(cfg.LibbyDir, filepath.Join(cfg.ConfigDir, "libby")),
		chatDir:      dirOr(cfg.ChatDir, filepath.Join(cfg.ConfigDir, "chat")),
		uploadDir:    filepath.Join(dirOr(cfg.CacheDir, filepath.Join(cfg.ConfigDir, "cache")), "uploads"),

		pageCache:       newResolveCache[[]string](sourcePagesTTL),
		commentCache:    newResolveCache[[]sources.Comment](sourceCommentsTTL),
		listCache:       newResolveCache[*sources.Listing](sourceListingTTL),
		sourceMedia:     newSourceMediaCache(sourceMediaBudget),
		upstreamBackoff: newUpstreamBackoff(),
		embedCache:      newResolveCache[string](itchEmbedTTL),
		linkCache:       newResolveCache[sharedLink](sharedLinkTTL),
		iconCache:       newResolveCache[favicon](faviconTTL),

		library: newLibraryIndex(),

		installedHashCache: newResolveCache[map[string]string](time.Minute),
		describe:           newDescribeQueue(),
		card:               &cardShare{},
		trainer:            trainer.New(),
		docker:             docker.New(""),
		imageCache:         newImageProxyCache(),
		gameDetails:        newResolveCache[gameDetail](gameDetailTTL),

		gameUpdates: &gameUpdateSweep{},
		launchy:     newLaunchyRuntime(),
	}
	// The game sites share the scraper's guarded transport (SSRF dial guard, per-phase
	// deadlines) but keep their own cookie jars: a signed-in F95zone session must not
	// ride along on an unrelated scrape.
	var base *http.Client
	if sc != nil {
		base = sc.HTTPClient()
	}
	// A1111 is managed through its models folder, which is a live setting; the hashes
	// of what is in it are slow to compute and kept with the config.
	s.imagegen.ModelsDir = func() string {
		if s.settings == nil {
			return ""
		}
		return s.settings.Get().ImageGenModelsDir
	}
	s.imagegen.ComfyDirs = func() imagegen.ComfyFolders {
		if s.settings == nil {
			return imagegen.ComfyFolders{}
		}
		return s.comfyFolders(s.settings.Get())
	}
	s.imagegen.HashCachePath = filepath.Join(cfg.ConfigDir, "a1111-hashes.json")
	s.games = gamesites.New(base, cfg.ScrapeUserAgent)
	// F95zone checks every visitor for a person at a real browser, so the server reads
	// it through Launchy's, which has one. The scraper reads it the same way, so a
	// pasted thread URL and a browsed result reach the site through one door.
	s.games.SetBrowser(launchyBrowser{l: s.launchy})
	if sc != nil {
		sc.SetF95Reader(s.games.ReadF95)
	}
	if set != nil {
		s.applyGameSiteSettings(set.Get())
	}
	// A picture that has just been tagged is the moment to ask whether it is one of
	// Libby. Registered here rather than inside the tagger because who Libby is, and
	// what she looks like, is nothing the ai package should have to know.
	// See handlers_libby_identity.go.
	// A freshly tagged picture is also the moment to describe it: the tags steer
	// the vision model. See vision_describe.go.
	aiMgr.SetOnTagged(func(id int64) {
		s.recognizeLibbyMedia(id)
		s.onTaggedDescribe(id)
	})
	return s
}

// dirOr falls back when a path is unset, which is what keeps every test that builds
// a Config by hand — and every install that predates these variables — working
// unchanged.
func dirOr(configured, fallback string) string {
	if strings.TrimSpace(configured) == "" {
		return fallback
	}
	return configured
}

// StartBackgroundJobs kicks off one-time startup repair work. Call once after
// the server is constructed.
func (s *Server) StartBackgroundJobs() {
	go s.backfillAutoTags()
	// A card lent to the generator when the server last stopped goes back first thing.
	go s.resumeParkedCard()
	// A run started before a restart is followed to its end.
	go s.trainWatch()
	// Looking back over conversations that have gone quiet. See libby_reflect.go.
	go s.startReflecting()
	go s.startStories()
	go s.backfillMediaSizes()
	go s.backfillGameCovers()
	go s.backfillThumbnails()
	go s.backfillImageThumbs()
	go s.backfillGenUpscaled()
	go s.backfillGenStacks()
	go s.backfillComics()
	// Only actually starts anything when a Discord connection is configured and on.
	// See discord_relay.go.
	go s.startDiscord()
	// Saved searches are re-run a few times a day. See handlers_feeds.go.
	go s.sweepSavedFeeds()
	// Abandoned upload staging is the one thing here that grows without bound on the
	// cache volume, so it is swept at startup and then periodically. See
	// handlers_uploads.go.
	go func() {
		s.sweepUploads()
		for range time.Tick(6 * time.Hour) {
			s.sweepUploads()
		}
	}()
}

// Handler builds the full http.Handler (API + static web UI).
func (s *Server) Handler() http.Handler {
	mux := http.NewServeMux()

	// Health / readiness. The body is trimmed to a bare "ok" under incognito, where
	// naming the product and build to an unauthenticated caller would give the whole
	// disguise away in one GET. See healthBody.
	mux.HandleFunc("GET /api/health", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, http.StatusOK, s.healthBody())
	})

	// Auth (public).
	mux.HandleFunc("POST /api/auth/login", s.handleLogin)
	mux.HandleFunc("POST /api/auth/logout", s.requireAuth(s.handleLogout))
	// /me is the session *probe*, so it must not count as activity — the web client
	// polls it to notice a session that has been invalidated, and a poll that kept
	// the session alive would mean an idle tab never idles out. See requireSession.
	mux.HandleFunc("GET /api/auth/me", s.requireSession(s.handleMe, false))
	mux.HandleFunc("POST /api/auth/password", s.requireAuth(s.handleChangePassword))

	// Passkeys (WebAuthn). See handlers_passkeys.go.
	//
	// The two login endpoints are public by necessity — they are how you sign in — and
	// carry the same rate limit as password login. Registration and management require
	// an existing session: a passkey is added to an account you are already in, rather
	// than being a second way to create one. Password sign-in stays exactly as it was,
	// which the brief asks for and which is also the recovery path when an
	// authenticator is lost.
	mux.HandleFunc("POST /api/auth/passkey/login/begin", s.handleBeginPasskeyLogin)
	mux.HandleFunc("POST /api/auth/passkey/login/finish", s.handleFinishPasskeyLogin)
	mux.HandleFunc("GET /api/auth/passkeys", s.requireAuth(s.handleListPasskeys))
	mux.HandleFunc("POST /api/auth/passkeys/begin", s.requireAuth(s.handleBeginPasskeyRegistration))
	mux.HandleFunc("POST /api/auth/passkeys/finish", s.requireAuth(s.handleFinishPasskeyRegistration))
	mux.HandleFunc("PATCH /api/auth/passkeys/{id}", s.requireAuth(s.handleRenamePasskey))
	mux.HandleFunc("POST /api/auth/passkeys/{id}/revoke", s.requireAuth(s.handleRevokePasskey))

	// Settings + library stats (protected; writing settings is admin-only).
	mux.HandleFunc("GET /api/settings", s.requireAuth(s.handleGetSettings))
	mux.HandleFunc("PUT /api/settings", s.requireAuth(s.requireAdmin(s.handlePutSettings)))
	mux.HandleFunc("GET /api/stats", s.requireAuth(s.handleStats))

	// Performance diagnostics. Admin-only: the snapshot names every route and every
	// third-party host this install talks to. See observability.go.
	mux.HandleFunc("GET /api/diagnostics", s.requireAuth(s.requireAdmin(s.handleDiagnostics)))
	mux.HandleFunc("POST /api/diagnostics/reset", s.requireAuth(s.requireAdmin(s.handleResetDiagnostics)))

	// Media (protected).
	mux.HandleFunc("GET /api/media", s.requireAuth(s.handleListMedia))
	// The library's shape without its rows, so Home can label its shelves without
	// paging through them. See handleMediaStats.
	mux.HandleFunc("GET /api/media/stats", s.requireAuth(s.handleMediaStats))
	mux.HandleFunc("GET /api/media/months", s.requireAuth(s.handleMediaMonths))
	mux.HandleFunc("GET /api/media/suggested", s.requireAuth(s.handleSuggestedMedia))
	mux.HandleFunc("GET /api/media/fresh", s.requireAuth(s.handleFreshMedia))
	mux.HandleFunc("GET /api/media/rediscover", s.requireAuth(s.handleRediscoverMedia))
	mux.HandleFunc("GET /api/media/{id}/similar", s.requireAuth(s.handleSimilarMedia))
	// The filter chips' tags, most-used first. See handleTopTags.
	mux.HandleFunc("GET /api/tags/top", s.requireAuth(s.handleTopTags))
	mux.HandleFunc("POST /api/media", s.requireAuth(s.handleUploadMedia))
	mux.HandleFunc("POST /api/media/bulk", s.requireAuth(s.handleBulkMedia))

	// Resumable uploads. POST /api/media stays exactly as it was — a picture is one
	// request and should remain one — and this is the path a large file takes.
	// See handlers_uploads.go.
	mux.HandleFunc("GET /api/uploads", s.requireAuth(s.handleListUploads))
	mux.HandleFunc("POST /api/uploads", s.requireAuth(s.handleCreateUpload))
	mux.HandleFunc("GET /api/uploads/{id}", s.requireAuth(s.handleGetUpload))
	mux.HandleFunc("PUT /api/uploads/{id}/chunk/{idx}", s.requireAuth(s.handlePutUploadChunk))
	mux.HandleFunc("POST /api/uploads/{id}/complete", s.requireAuth(s.handleCompleteUpload))
	mux.HandleFunc("DELETE /api/uploads/{id}", s.requireAuth(s.handleCancelUpload))

	// Storage mappings, usage and cleanup. See handlers_storage.go.
	mux.HandleFunc("GET /api/storage", s.requireAuth(s.handleStorage))
	mux.HandleFunc("POST /api/storage/cleanup", s.requireAuth(s.requireAdmin(s.handleStorageCleanup)))
	mux.HandleFunc("GET /api/media/{id}", s.requireAuth(s.handleGetMedia))
	mux.HandleFunc("PATCH /api/media/{id}", s.requireAuth(s.handleUpdateMedia))
	mux.HandleFunc("DELETE /api/media/{id}", s.requireAuth(s.handleDeleteMedia))
	mux.HandleFunc("GET /api/media/{id}/stream", s.requireAuth(s.handleStreamMedia))
	mux.HandleFunc("GET /api/media/{id}/thumb", s.requireAuth(s.handleThumb))
	mux.HandleFunc("GET /api/media/{id}/frames", s.requireAuth(s.handlePosterFrames))
	mux.HandleFunc("PUT /api/media/{id}/thumb", s.requireAuth(s.handleSetPoster))
	mux.HandleFunc("PUT /api/media/{id}/cover", s.requireAuth(s.handleSetGameCover))
	mux.HandleFunc("POST /api/media/{id}/autotag", s.requireAuth(s.handleAutotag))
	mux.HandleFunc("POST /api/ai/scan-image", s.requireAuth(s.handleScanImage))

	// Comics: read page-by-page out of the archive instead of downloading it.
	mux.HandleFunc("GET /api/media/{id}/comic", s.requireAuth(s.handleComicInfo))
	mux.HandleFunc("GET /api/media/{id}/page/{n}", s.requireAuth(s.handleComicPage))

	// Scraper (protected).
	// Remote sources: browse and stream a catalogue without importing anything.
	// Only /save crosses over into the library.
	mux.HandleFunc("GET /api/sources", s.requireAuth(s.handleListSources))
	mux.HandleFunc("GET /api/sources/{id}/browse", s.requireAuth(s.handleBrowseSource))
	// Saved searches, checked on a schedule into a "new from your feeds" shelf. See
	// handlers_feeds.go.
	mux.HandleFunc("GET /api/feeds", s.requireAuth(s.handleListSavedFeeds))
	mux.HandleFunc("POST /api/feeds", s.requireAuth(s.handleSaveFeed))
	mux.HandleFunc("GET /api/feeds/new", s.requireAuth(s.handleNewFromFeeds))
	mux.HandleFunc("POST /api/feeds/check", s.requireAuth(s.handleCheckSavedFeeds))
	mux.HandleFunc("POST /api/feeds/seen", s.requireAuth(s.handleMarkFeedsSeen))
	mux.HandleFunc("DELETE /api/feeds/{id}", s.requireAuth(s.handleDeleteSavedFeed))
	mux.HandleFunc("POST /api/feeds/{id}/seen", s.requireAuth(s.handleMarkFeedsSeen))
	mux.HandleFunc("GET /api/sources/{id}/item/{item}/pages", s.requireAuth(s.handleSourcePages))
	// The conversation an item was posted in — a 4chan thread's comments.
	mux.HandleFunc("GET /api/sources/{id}/item/{item}/comments", s.requireAuth(s.handleSourceComments))
	mux.HandleFunc("GET /api/sources/stream", s.requireAuth(s.handleSourceStream))
	mux.HandleFunc("POST /api/sources/{id}/save", s.requireAuth(s.handleSourceSave))
	// The site's own favicon, fetched by the server. See handlers_source_admin.go.
	mux.HandleFunc("GET /api/sources/{id}/icon", s.requireAuth(s.handleSourceIcon))
	// Adding a browsable site. Admin-only: a saved definition widens the streaming
	// proxy's host allowlist.
	mux.HandleFunc("POST /api/sources/analyze", s.requireAuth(s.requireAdmin(s.handleAnalyzeSource)))
	mux.HandleFunc("POST /api/sources", s.requireAuth(s.requireAdmin(s.handleSaveSource)))
	mux.HandleFunc("DELETE /api/sources/{id}", s.requireAuth(s.requireAdmin(s.handleDeleteSource)))

	// The Android app, served from the box that holds the library it talks to.
	mux.HandleFunc("GET /api/apk/info", s.requireAuth(s.handleAPKInfo))
	mux.HandleFunc("GET /api/apk", s.requireAuth(s.handleAPKDownload))

	// Image-generation controls are protected. Generated images live only in memory
	// until explicitly saved; the opaque preview read capability is the one exception so
	// completed outfit states remain visible after a web login expires.
	mux.HandleFunc("GET /api/imagegen/status", s.requireAuth(s.handleImageGenStatus))
	// Admin-only: it writes a probe file into the models folder and asks A1111 to rescan.
	mux.HandleFunc("POST /api/imagegen/check", s.requireAuth(s.requireAdmin(s.handleImageGenCheck)))
	mux.HandleFunc("POST /api/imagegen/prompt", s.requireAuth(s.handleImageGenPrompt))
	mux.HandleFunc("POST /api/imagegen/generate", s.requireAuth(s.handleImageGenGenerate))
	mux.HandleFunc("POST /api/imagegen/clip", s.requireAuth(s.handleImageGenClip))
	mux.HandleFunc("POST /api/imagegen/clip/upscale", s.requireAuth(s.handleClipUpscale))
	mux.HandleFunc("POST /api/imagegen/clip/matte", s.requireAuth(s.handleClipMatte))
	mux.HandleFunc("POST /api/imagegen/matte", s.requireAuth(s.handleMatte))
	mux.HandleFunc("GET /api/imagegen/comfy/models", s.requireAuth(s.handleComfyModels))
	mux.HandleFunc("POST /api/imagegen/comfy/check", s.requireAuth(s.requireAdmin(s.handleComfyCheck)))
	mux.HandleFunc("GET /api/imagegen/transfer", s.requireAuth(s.requireAdmin(s.handleTransferStatus)))
	mux.HandleFunc("POST /api/imagegen/transfer/plan", s.requireAuth(s.requireAdmin(s.handleTransferPlan)))
	mux.HandleFunc("POST /api/imagegen/transfer", s.requireAuth(s.requireAdmin(s.handleTransferStart)))
	mux.HandleFunc("DELETE /api/imagegen/transfer", s.requireAuth(s.requireAdmin(s.handleTransferStop)))
	mux.HandleFunc("POST /api/imagegen/comfy/restart", s.requireAuth(s.handleComfyRestart))
	mux.HandleFunc("GET /api/gpu", s.requireAuth(s.handleGPUState))
	mux.HandleFunc("POST /api/gpu", s.requireAuth(s.handleGPUSwitch))
	mux.HandleFunc("GET /api/imagegen/comfy/notes", s.requireAuth(s.handleComfyNotes))
	mux.HandleFunc("PUT /api/imagegen/comfy/notes", s.requireAuth(s.handlePutComfyNote))
	mux.HandleFunc("POST /api/imagegen/comfy/civitai", s.requireAuth(s.handleComfyLink))
	mux.HandleFunc("DELETE /api/imagegen/comfy/file", s.requireAuth(s.handleDeleteComfyFile))
	mux.HandleFunc("GET /api/imagegen/comfy/cover", s.requireAuth(s.handleComfyCover))
	mux.HandleFunc("PUT /api/imagegen/comfy/cover", s.requireAuth(s.handlePutComfyCover))
	mux.HandleFunc("GET /api/imagegen/progress/{id}", s.requireAuth(s.handleImageGenProgress))
	mux.HandleFunc("POST /api/imagegen/cancel/{id}", s.requireAuth(s.handleImageGenCancel))
	// Preview ids are 128-bit random capabilities and expire from memory. Keeping the
	// read route independent of the login lets a long outfit run remain visible if the
	// web session expires; mutation and saving still require authentication.
	mux.HandleFunc("GET /api/imagegen/preview/{id}", s.handleImageGenPreview)
	mux.HandleFunc("PUT /api/imagegen/preview/{id}", s.requireAuth(s.handleReplaceImageGenPreview))
	mux.HandleFunc("DELETE /api/imagegen/preview/{id}", s.requireAuth(s.handleDeleteImageGenPreview))
	mux.HandleFunc("POST /api/imagegen/save", s.requireAuth(s.handleImageGenSave))
	mux.HandleFunc("GET /api/imagegen/model-thumb", s.requireAuth(s.handleGetModelThumb))
	mux.HandleFunc("PUT /api/imagegen/model-thumb", s.requireAuth(s.handleSetModelThumb))
	// The studio's own categories for LoRAs (lora_categories.go).
	mux.HandleFunc("POST /api/imagegen/lora-categories/assign", s.requireAuth(s.handleLoraCategoryAssign))
	mux.HandleFunc("POST /api/imagegen/lora-categories/civitai", s.requireAuth(s.handleLoraCategoryCivitai))
	// Naming LoRAs and detectors after what Civitai says they are (model_names.go).
	mux.HandleFunc("POST /api/imagegen/names/suggest", s.requireAuth(s.handleNameSuggest))
	mux.HandleFunc("POST /api/imagegen/names/rename", s.requireAuth(s.handleRename))
	mux.HandleFunc("POST /api/imagegen/restart", s.requireAuth(s.handleRestart))
	mux.HandleFunc("GET /api/ai/restart", s.requireAuth(s.handleAIRestartState))
	mux.HandleFunc("POST /api/ai/restart/{id}", s.requireAuth(s.handleAIRestart))
	mux.HandleFunc("POST /api/imagegen/modules/get", s.requireAuth(s.handleGetModules))
	mux.HandleFunc("POST /api/imagegen/bases/civitai", s.requireAuth(s.handleBasesCivitai))
	mux.HandleFunc("GET /api/imagegen/detectors", s.requireAuth(s.handleDetectors))
	mux.HandleFunc("DELETE /api/imagegen/detectors", s.requireAuth(s.handleDetectorDelete))
	mux.HandleFunc("GET /api/imagegen/detectors/civitai", s.requireAuth(s.handleDetectorCivitai))
	mux.HandleFunc("POST /api/imagegen/detectors/install", s.requireAuth(s.handleDetectorInstall))
	mux.HandleFunc("GET /api/imagegen/lora-thumb", s.requireAuth(s.handleGetLoraThumb))
	mux.HandleFunc("PUT /api/imagegen/lora-thumb", s.requireAuth(s.handleSetLoraThumb))
	mux.HandleFunc("GET /api/imagegen/tags", s.requireAuth(s.handleBooruTags))
	// The character library: reusable prompt fragments with a name and a face. Not
	// media items — they live encrypted beside the config, like model thumbnails.
	mux.HandleFunc("GET /api/imagegen/characters", s.requireAuth(s.handleListCharacters))
	mux.HandleFunc("POST /api/imagegen/characters", s.requireAuth(s.handleSaveCharacter))
	mux.HandleFunc("DELETE /api/imagegen/characters/{id}", s.requireAuth(s.handleDeleteCharacter))
	mux.HandleFunc("GET /api/imagegen/characters/{id}/thumb", s.requireAuth(s.handleCharacterThumb))
	// The pose library: the same shape as characters, for what the subject is doing.
	mux.HandleFunc("GET /api/imagegen/poses", s.requireAuth(s.handleListPromptFragments(s.poseLibrary())))
	mux.HandleFunc("POST /api/imagegen/poses", s.requireAuth(s.handleSavePromptFragment(s.poseLibrary(), nil)))
	mux.HandleFunc("DELETE /api/imagegen/poses/{id}", s.requireAuth(s.handleDeletePromptFragment(s.poseLibrary())))
	mux.HandleFunc("GET /api/imagegen/poses/{id}/thumb", s.requireAuth(s.handlePromptFragmentThumb(s.poseLibrary())))
	// Wildcards: named lists a prompt draws a random line from with __name__, and
	// {a|b|c} choices, expanded server-side on every generate. See handlers_wildcards.go.
	mux.HandleFunc("GET /api/imagegen/wildcards", s.requireAuth(s.handleListWildcards))
	mux.HandleFunc("POST /api/imagegen/wildcards", s.requireAuth(s.handleSaveWildcard))
	mux.HandleFunc("DELETE /api/imagegen/wildcards/{id}", s.requireAuth(s.handleDeleteWildcard))
	// How a saved image was made, for loading it back into the studio.
	mux.HandleFunc("GET /api/media/{id}/generation", s.requireAuth(s.handleGetMediaGeneration))
	// Prose from the vision model: what a picture shows, in a sentence or three.
	// See vision_describe.go.
	mux.HandleFunc("POST /api/media/{id}/describe", s.requireAuth(s.handleDescribeMedia))
	mux.HandleFunc("GET /api/ai/describe", s.requireAuth(s.handleDescribeStatus))
	mux.HandleFunc("POST /api/ai/describe/probe", s.requireAuth(s.handleDescribeProbe))
	mux.HandleFunc("POST /api/ai/describe/backfill", s.requireAuth(s.handleDescribeBackfill))
	mux.HandleFunc("DELETE /api/ai/describe/backfill", s.requireAuth(s.handleDescribeBackfillStop))

	// Collections: a named, ordered list of items. The tables were in the schema from
	// the beginning with nothing to reach them; see handlers_collections.go.
	mux.HandleFunc("GET /api/collections", s.requireAuth(s.handleListCollections))
	mux.HandleFunc("POST /api/collections", s.requireAuth(s.handleCreateCollection))
	mux.HandleFunc("PATCH /api/collections/{id}", s.requireAuth(s.handleRenameCollection))
	mux.HandleFunc("DELETE /api/collections/{id}", s.requireAuth(s.handleDeleteCollection))
	mux.HandleFunc("GET /api/collections/{id}/items", s.requireAuth(s.handleCollectionItems))
	mux.HandleFunc("POST /api/collections/{id}/items", s.requireAuth(s.handleAddToCollection))
	mux.HandleFunc("PUT /api/collections/{id}/order", s.requireAuth(s.handleReorderCollection))
	mux.HandleFunc("DELETE /api/collections/{id}/items/{media}", s.requireAuth(s.handleRemoveFromCollection))
	mux.HandleFunc("GET /api/media/{id}/collections", s.requireAuth(s.handleMediaCollections))

	// Resume. Per user and server-side, so the position is the same on the phone and
	// the desktop; see handlers_progress.go.
	mux.HandleFunc("GET /api/resume", s.requireAuth(s.handleResume))
	mux.HandleFunc("GET /api/media/{id}/progress", s.requireAuth(s.handleGetProgress))
	mux.HandleFunc("PUT /api/media/{id}/progress", s.requireAuth(s.handleSetProgress))
	mux.HandleFunc("DELETE /api/media/{id}/progress", s.requireAuth(s.handleClearProgress))
	// Scene bookmarks: moments in a video worth coming back to, with a frame each.
	// See handlers_bookmarks.go.
	mux.HandleFunc("GET /api/bookmarks", s.requireAuth(s.handleRecentBookmarks))
	mux.HandleFunc("GET /api/media/{id}/bookmarks", s.requireAuth(s.handleListBookmarks))
	mux.HandleFunc("POST /api/media/{id}/bookmarks", s.requireAuth(s.handleAddBookmark))
	mux.HandleFunc("PATCH /api/bookmarks/{bookmark}", s.requireAuth(s.handleRelabelBookmark))
	mux.HandleFunc("DELETE /api/bookmarks/{bookmark}", s.requireAuth(s.handleDeleteBookmark))
	mux.HandleFunc("GET /api/bookmarks/{bookmark}/thumb", s.requireAuth(s.handleBookmarkThumb))
	// Model metadata: reads and writes InvokeAI's own model records, so edits here
	// are the same edits its model manager would make.
	mux.HandleFunc("GET /api/imagegen/model", s.requireAuth(s.handleGetModelMeta))
	mux.HandleFunc("PATCH /api/imagegen/model", s.requireAuth(s.handlePatchModelMeta))
	mux.HandleFunc("DELETE /api/imagegen/model", s.requireAuth(s.handleDeleteModel))
	// The studio's gallery: InvokeAI's own boards and images, or on A1111 the one
	// this server keeps (gen_gallery.go). Browse, stream, delete, file into boards,
	// and copy into the library (move, on A1111).
	mux.HandleFunc("GET /api/imagegen/gallery/boards", s.requireAuth(s.handleGalleryBoards))
	mux.HandleFunc("POST /api/imagegen/gallery/boards", s.requireAuth(s.handleGalleryCreateBoard))
	mux.HandleFunc("DELETE /api/imagegen/gallery/boards/{id}", s.requireAuth(s.handleGalleryDeleteBoard))
	mux.HandleFunc("PATCH /api/imagegen/gallery/boards/{id}", s.requireAuth(s.handleGalleryRenameBoard))
	mux.HandleFunc("GET /api/imagegen/gallery/images", s.requireAuth(s.handleGalleryImages))
	mux.HandleFunc("GET /api/imagegen/gallery/export", s.requireAuth(s.handleGalleryExport))
	mux.HandleFunc("GET /api/imagegen/gallery/image/{name}", s.requireAuth(s.handleGalleryFull))
	mux.HandleFunc("GET /api/imagegen/gallery/image/{name}/thumb", s.requireAuth(s.handleGalleryThumb))
	mux.HandleFunc("GET /api/imagegen/gallery/image/{name}/metadata", s.requireAuth(s.handleGalleryMetadata))
	mux.HandleFunc("GET /api/imagegen/gallery/image/{name}/versions", s.requireAuth(s.handleGalleryVersions))
	mux.HandleFunc("POST /api/imagegen/gallery/image/{name}/cutout", s.requireAuth(s.handleGalleryCutout))
	mux.HandleFunc("DELETE /api/imagegen/gallery/image/{name}", s.requireAuth(s.handleGalleryDelete))
	mux.HandleFunc("POST /api/imagegen/gallery/delete", s.requireAuth(s.handleGalleryDeleteBatch))
	mux.HandleFunc("POST /api/imagegen/gallery/board", s.requireAuth(s.handleGalleryAddToBoard))
	mux.HandleFunc("POST /api/imagegen/gallery/save", s.requireAuth(s.handleGallerySave))
	mux.HandleFunc("POST /api/imagegen/pixelate", s.requireAuth(s.handleGalleryPixelate))
	// Civitai catalogue (via the civitai.red mirror), proxied like every other
	// remote source; install hands a download URL to InvokeAI.
	mux.HandleFunc("GET /api/imagegen/civitai/search", s.requireAuth(s.handleCivitaiSearch))
	mux.HandleFunc("GET /api/imagegen/civitai/models/{id}", s.requireAuth(s.handleCivitaiModel))
	mux.HandleFunc("GET /api/imagegen/civitai/images", s.requireAuth(s.handleCivitaiImages))
	mux.HandleFunc("GET /api/imagegen/civitai/categories", s.requireAuth(s.handleCivitaiCategories))
	mux.HandleFunc("GET /api/imagegen/civitai/image", s.requireAuth(s.handleCivitaiImage))
	mux.HandleFunc("GET /api/imagegen/civitai/me", s.requireAuth(s.handleCivitaiMe))
	mux.HandleFunc("POST /api/imagegen/civitai/install", s.requireAuth(s.handleCivitaiInstall))
	mux.HandleFunc("GET /api/imagegen/civitai/installs", s.requireAuth(s.handleCivitaiInstalls))
	// The studio's models on Civitai: matched by file hash, dressed with the
	// catalogue's cover, description and trigger words. See civitai_installs.go.
	mux.HandleFunc("GET /api/imagegen/civitai/installed", s.requireAuth(s.handleCivitaiInstalled))
	mux.HandleFunc("POST /api/imagegen/civitai/sync", s.requireAuth(s.handleCivitaiSync))
	mux.HandleFunc("GET /api/imagegen/civitai/suggest", s.requireAuth(s.handleCivitaiSuggest))
	// Training a LoRA on the trainer (lora_training.go).
	mux.HandleFunc("GET /api/imagegen/train", s.requireAuth(s.handleTrainList))
	mux.HandleFunc("POST /api/imagegen/train", s.requireAuth(s.handleTrainStart))
	mux.HandleFunc("POST /api/imagegen/train/preview", s.requireAuth(s.handleTrainPreview))
	mux.HandleFunc("POST /api/imagegen/train/{id}/cancel", s.requireAuth(s.handleTrainCancel))
	mux.HandleFunc("DELETE /api/imagegen/train/{id}", s.requireAuth(s.handleTrainDelete))
	mux.HandleFunc("GET /api/imagegen/train/{id}/sample", s.requireAuth(s.handleTrainSample))
	// Filling and tagging a set (lora_sources.go).
	mux.HandleFunc("GET /api/imagegen/train/twitter", s.requireAuth(s.handleTrainTwitter))
	mux.HandleFunc("POST /api/imagegen/train/import", s.requireAuth(s.handleTrainImport))
	mux.HandleFunc("POST /api/imagegen/train/autotag", s.requireAuth(s.handleTrainAutotag))
	mux.HandleFunc("POST /api/imagegen/train/detect", s.requireAuth(s.handleTrainDetect))
	mux.HandleFunc("GET /api/imagegen/train-tasks/{id}", s.requireAuth(s.handleTrainTask))
	// Training sets: a LoRA's pictures, kept out of the library (lora_sets.go).
	mux.HandleFunc("GET /api/imagegen/train-sets", s.requireAuth(s.handleTrainSets))
	mux.HandleFunc("POST /api/imagegen/train-sets", s.requireAuth(s.handleTrainSetCreate))
	mux.HandleFunc("PATCH /api/imagegen/train-sets/{id}", s.requireAuth(s.handleTrainSetRename))
	mux.HandleFunc("DELETE /api/imagegen/train-sets/{id}", s.requireAuth(s.handleTrainSetDelete))
	mux.HandleFunc("POST /api/imagegen/train-sets/{id}/pictures", s.requireAuth(s.handleTrainSetUpload))
	mux.HandleFunc("POST /api/imagegen/train-sets/{id}/from-library", s.requireAuth(s.handleTrainSetFromLibrary))
	mux.HandleFunc("GET /api/imagegen/train-sets/{id}/pictures/{pic}", s.requireAuth(s.handleTrainPicture))
	mux.HandleFunc("PATCH /api/imagegen/train-sets/{id}/pictures/{pic}", s.requireAuth(s.handleTrainPictureEdit))
	mux.HandleFunc("DELETE /api/imagegen/train-sets/{id}/pictures/{pic}", s.requireAuth(s.handleTrainPictureDelete))
	mux.HandleFunc("POST /api/imagegen/civitai/cover", s.requireAuth(s.handleCivitaiCover))
	mux.HandleFunc("POST /api/imagegen/civitai/update", s.requireAuth(s.handleCivitaiUpdate))
	mux.HandleFunc("GET /api/imagegen/civitai/posts", s.requireAuth(s.handleCivitaiPosts))
	mux.HandleFunc("GET /api/imagegen/civitai/comments", s.requireAuth(s.handleCivitaiComments))
	mux.HandleFunc("GET /api/imagegen/civitai/collections", s.requireAuth(s.handleCivitaiCollections))

	// Libby outfits: user-made wardrobes for the mascot, one image per emotion.
	// Which outfit is worn is a per-device choice; the server only stores the art.
	// What Libby knows about the library and the box she runs on. Read by the web
	// client so her built-in replies can answer library questions with no model loaded.
	mux.HandleFunc("GET /api/libby/context", s.requireAuth(s.handleLibbyContext))
	// Performs one action the user has approved in the chat. Nothing reaches here
	// without an explicit press; see handlers_libby_actions.go.
	mux.HandleFunc("POST /api/libby/act", s.requireAuth(s.handleLibbyAct))
	// Libby's memory: the durable facts she keeps about the user between conversations.
	// Written from her own replies on the chat path; these endpoints only read and clear
	// it, for the settings screen. See handlers_libby_memory.go.
	mux.HandleFunc("GET /api/libby/memory", s.requireAuth(s.handleGetLibbyMemory))
	// Adding and editing are the user's side of a store she otherwise writes herself: a
	// memory she got wrong can be corrected, and one that matters can be pinned so it is
	// never forgotten. See handlers_libby_memory.go.
	mux.HandleFunc("POST /api/libby/memory", s.requireAuth(s.handleAddLibbyMemory))
	mux.HandleFunc("PATCH /api/libby/memory/{id}", s.requireAuth(s.handleUpdateLibbyMemory))
	mux.HandleFunc("DELETE /api/libby/memory", s.requireAuth(s.handleClearLibbyMemory))
	mux.HandleFunc("DELETE /api/libby/memory/{id}", s.requireAuth(s.handleForgetLibbyMemory))
	// Libby's own wants: her standing desires, kept the same way as her memory and
	// written from her own replies on the chat path. These endpoints only read and clear
	// them, for the settings screen. See handlers_libby_wants.go.
	mux.HandleFunc("GET /api/libby/wants", s.requireAuth(s.handleGetLibbyWants))
	// Her journal: what she wrote after conversations. See libby_reflect.go.
	mux.HandleFunc("GET /api/libby/journal", s.requireAuth(s.handleGetLibbyJournal))
	mux.HandleFunc("POST /api/libby/journal/reflect", s.requireAuth(s.handleReflectNow))
	mux.HandleFunc("DELETE /api/libby/journal", s.requireAuth(s.handleClearLibbyJournal))
	mux.HandleFunc("DELETE /api/libby/journal/{id}", s.requireAuth(s.handleForgetJournalEntry))
	mux.HandleFunc("DELETE /api/libby/wants", s.requireAuth(s.handleClearLibbyWants))
	mux.HandleFunc("DELETE /api/libby/wants/{id}", s.requireAuth(s.handleForgetLibbyWant))
	// Libby's bond: where the two of you left off — time since last, carried mood and
	// heat, closeness, pet name. Written from her own turns on the chat path; GET seeds the
	// opening sprite and the settings screen, DELETE resets it. See handlers_libby_bond.go.
	// When she is allowed to speak first: quiet hours, frequency, back-off when ignored, and
	// the record of what triggered each unprompted message. The client owns the timer, the
	// server owns the decision. See handlers_libby_auto.go.
	mux.HandleFunc("GET /api/libby/auto", s.requireAuth(s.handleGetLibbyAuto))
	mux.HandleFunc("PUT /api/libby/auto", s.requireAuth(s.handlePutLibbyAutoSettings))
	mux.HandleFunc("POST /api/libby/auto/check", s.requireAuth(s.handleCheckLibbyAuto))
	mux.HandleFunc("POST /api/libby/auto/sent", s.requireAuth(s.handleRecordLibbyAuto))
	mux.HandleFunc("POST /api/libby/auto/answered", s.requireAuth(s.handleAnswerLibbyAuto))
	mux.HandleFunc("GET /api/libby/auto/pending", s.requireAuth(s.handlePendingLibbyAuto))

	// Libby on Discord. The token is write-only from a client's point of view: it goes
	// in through connect and is never returned by anything. See handlers_discord.go.
	mux.HandleFunc("GET /api/discord", s.requireAuth(s.handleGetDiscord))
	mux.HandleFunc("POST /api/discord/connect", s.requireAuth(s.handleConnectDiscord))
	mux.HandleFunc("POST /api/discord/disconnect", s.requireAuth(s.handleDisconnectDiscord))
	mux.HandleFunc("PUT /api/discord/settings", s.requireAuth(s.handlePutDiscordSettings))
	mux.HandleFunc("GET /api/discord/places", s.requireAuth(s.handleDiscordPlaces))
	mux.HandleFunc("POST /api/discord/say", s.requireAuth(s.handleDiscordSay))

	// A link the user wants to show her. This is the only path that fetches; a chat turn
	// can only use a link that was previewed here first. See handlers_libby_links.go.
	mux.HandleFunc("POST /api/libby/link", s.requireAuth(s.handleLibbyLink))

	// Which pictures in the library are of her. The tag itself lives on the media row;
	// these endpoints own the settings, the manual verdicts, and the reference set.
	// See handlers_libby_identity.go.
	mux.HandleFunc("GET /api/libby/identity", s.requireAuth(s.handleGetLibbyIdentity))
	mux.HandleFunc("PUT /api/libby/identity", s.requireAuth(s.handlePutLibbyIdentity))
	mux.HandleFunc("POST /api/libby/identity/mark", s.requireAuth(s.handleMarkLibbyIdentity))
	mux.HandleFunc("POST /api/libby/identity/scan", s.requireAuth(s.handleScanLibbyIdentity))
	// The two pictures her own eyes are shown of her: clothed and bare. See libby_references.go.
	mux.HandleFunc("GET /api/libby/references", s.requireAuth(s.handleListLibbyReferences))
	mux.HandleFunc("GET /api/libby/references/{slot}", s.requireAuth(s.handleGetLibbyReference))
	mux.HandleFunc("PUT /api/libby/references/{slot}", s.requireAuth(s.handleSetLibbyReference))
	mux.HandleFunc("DELETE /api/libby/references/{slot}", s.requireAuth(s.handleDeleteLibbyReference))
	// A library picture sent into the chat as something she sent. See handlers_libby_send.go.
	mux.HandleFunc("POST /api/libby/send", s.requireAuth(s.handleLibbySend))

	mux.HandleFunc("GET /api/libby/bond", s.requireAuth(s.handleGetLibbyBond))
	mux.HandleFunc("DELETE /api/libby/bond", s.requireAuth(s.handleResetLibbyBond))
	// Backgrounds: the places she can be on the call screen, added and tagged by the
	// user and chosen by her with a tag. See libby_backgrounds.go.
	mux.HandleFunc("GET /api/libby/backgrounds", s.requireAuth(s.handleListLibbyBackgrounds))
	mux.HandleFunc("POST /api/libby/backgrounds", s.requireAuth(s.handleSaveLibbyBackground))
	mux.HandleFunc("DELETE /api/libby/backgrounds/{id}", s.requireAuth(s.handleDeleteLibbyBackground))
	mux.HandleFunc("PUT /api/libby/backgrounds/default", s.requireAuth(s.handleSetLibbyDefaultBackground))
	mux.HandleFunc("GET /api/libby/backgrounds/{id}/image", s.requireAuth(s.handleGetLibbyBackgroundImage))
	mux.HandleFunc("PUT /api/libby/backgrounds/{id}/image", s.requireAuth(s.handleSetLibbyBackgroundImage))
	mux.HandleFunc("GET /api/libby/outfits", s.requireAuth(s.handleListLibbyOutfits))
	mux.HandleFunc("POST /api/libby/outfits", s.requireAuth(s.handleSaveLibbyOutfit))
	mux.HandleFunc("DELETE /api/libby/outfits/{id}", s.requireAuth(s.handleDeleteLibbyOutfit))
	mux.HandleFunc("GET /api/libby/outfits/{id}/thumb", s.requireAuth(s.handleGetLibbyOutfitThumb))
	mux.HandleFunc("PUT /api/libby/outfits/{id}/thumb", s.requireAuth(s.handleSetLibbyOutfitThumb))
	mux.HandleFunc("DELETE /api/libby/outfits/{id}/thumb", s.requireAuth(s.handleDeleteLibbyOutfitThumb))
	mux.HandleFunc("GET /api/libby/outfits/{id}/emotions/{emotion}", s.requireAuth(s.handleGetLibbyEmotion))
	mux.HandleFunc("PUT /api/libby/outfits/{id}/emotions/{emotion}", s.requireAuth(s.handleSetLibbyEmotion))
	mux.HandleFunc("DELETE /api/libby/outfits/{id}/emotions/{emotion}", s.requireAuth(s.handleDeleteLibbyEmotion))
	// Work in progress: generated squares that are not finished sprites yet. Persisted
	// on disk so a wardrobe survives a restart, an expired preview and a closed tab.
	mux.HandleFunc("GET /api/libby/outfits/{id}/wip", s.requireAuth(s.handleListLibbyOutfitWIP))
	mux.HandleFunc("GET /api/libby/outfits/{id}/wip/{emotion}", s.requireAuth(s.handleGetLibbyOutfitWIPImage))
	mux.HandleFunc("PUT /api/libby/outfits/{id}/wip/{emotion}", s.requireAuth(s.handlePutLibbyOutfitWIP))
	mux.HandleFunc("DELETE /api/libby/outfits/{id}/wip/{emotion}", s.requireAuth(s.handleDeleteLibbyOutfitWIP))
	// A square's clip and its cut-out clip, the animated sprite made from its picture.
	mux.HandleFunc("GET /api/libby/outfits/{id}/anim", s.requireAuth(s.handleListLibbyOutfitAnims))
	mux.HandleFunc("GET /api/libby/outfits/{id}/anim/{emotion}", s.requireAuth(s.handleGetLibbyOutfitAnim))
	mux.HandleFunc("PUT /api/libby/outfits/{id}/anim/{emotion}", s.requireAuth(s.handlePutLibbyOutfitAnim))
	mux.HandleFunc("PATCH /api/libby/outfits/{id}/anim/{emotion}", s.requireAuth(s.handlePatchLibbyOutfitAnim))
	mux.HandleFunc("DELETE /api/libby/outfits/{id}/anim/{emotion}", s.requireAuth(s.handleDeleteLibbyOutfitAnim))

	// Outfit loadouts: the *recipe* an outfit is built from — which garment and colour
	// sits in each equipment slot. Separate from the wardrobes above because one recipe
	// can be rendered into several of them. See handlers_libby_loadouts.go.
	// Each square's wording on the Sprites board, as rewritten: tags and Anima's sentence.
	mux.HandleFunc("GET /api/libby/sprite-words", s.requireAuth(s.handleGetSpriteWords))
	mux.HandleFunc("PUT /api/libby/sprite-words", s.requireAuth(s.handlePutSpriteWords))
	mux.HandleFunc("GET /api/libby/loadouts", s.requireAuth(s.handleListLibbyLoadouts))
	mux.HandleFunc("POST /api/libby/loadouts", s.requireAuth(s.handleSaveLibbyLoadout))
	mux.HandleFunc("DELETE /api/libby/loadouts/{id}", s.requireAuth(s.handleDeleteLibbyLoadout))
	mux.HandleFunc("GET /api/libby/loadouts/{id}/thumb", s.requireAuth(s.handleGetLibbyLoadoutThumb))
	mux.HandleFunc("PUT /api/libby/loadouts/{id}/thumb", s.requireAuth(s.handleSetLibbyLoadoutThumb))
	mux.HandleFunc("DELETE /api/libby/loadouts/{id}/thumb", s.requireAuth(s.handleDeleteLibbyLoadoutThumb))

	// Photos, GIFs, and videos uploaded by users for a game.
	mux.HandleFunc("GET /api/media/{id}/gallery", s.requireAuth(s.handleListGameGallery))
	mux.HandleFunc("POST /api/media/{id}/gallery", s.requireAuth(s.handleUploadGameGallery))
	mux.HandleFunc("DELETE /api/media/{id}/gallery/{media}", s.requireAuth(s.handleRemoveGameGallery))

	// Save-file backup for a game. Sits alongside the gallery because it is the same
	// idea — an attachment on a game — and shares its game-id resolution.
	// See handlers_game_saves.go.
	mux.HandleFunc("GET /api/media/{id}/saves", s.requireAuth(s.handleListGameSaves))
	mux.HandleFunc("POST /api/media/{id}/saves", s.requireAuth(s.handleUploadGameSave))
	mux.HandleFunc("GET /api/media/{id}/saves/{save}", s.requireAuth(s.handleDownloadGameSave))
	mux.HandleFunc("DELETE /api/media/{id}/saves/{save}", s.requireAuth(s.handleDeleteGameSave))

	// Where a game came from, and whether the site has moved on. The two catalogues
	// are browsed signed in — see gamesites for why not otherwise. See handlers_games.go.
	mux.HandleFunc("GET /api/games/sites", s.requireAuth(s.handleGameSites))
	mux.HandleFunc("POST /api/games/sites/{site}/login", s.requireAuth(s.handleGameSiteLogin))
	mux.HandleFunc("POST /api/games/sites/{site}/logout", s.requireAuth(s.handleGameSiteLogout))
	mux.HandleFunc("GET /api/games/browse", s.requireAuth(s.handleGameBrowse))
	mux.HandleFunc("POST /api/games/browse/detail", s.requireAuth(s.handleGameBrowseDetail))
	mux.HandleFunc("POST /api/games/browse/add", s.requireAuth(s.handleGameBrowseAdd))
	mux.HandleFunc("GET /api/games/updates", s.requireAuth(s.handleGameUpdates))
	mux.HandleFunc("POST /api/games/updates/check", s.requireAuth(s.handleGameUpdatesCheck))
	mux.HandleFunc("GET /api/media/{id}/remote", s.requireAuth(s.handleGetGameRemote))
	mux.HandleFunc("PUT /api/media/{id}/remote", s.requireAuth(s.handlePutGameRemote))
	mux.HandleFunc("DELETE /api/media/{id}/remote", s.requireAuth(s.handleDeleteGameRemote))
	mux.HandleFunc("POST /api/media/{id}/remote/check", s.requireAuth(s.handleCheckGameRemote))
	mux.HandleFunc("POST /api/media/{id}/remote/acknowledge", s.requireAuth(s.handleAcknowledgeGameRemote))
	mux.HandleFunc("GET /api/media/{id}/sources", s.requireAuth(s.handleGameSources))

	// The desktop launcher's pairing: its sync, its long poll for launch requests,
	// and the button every other client gets because of it. See handlers_launchy.go.
	mux.HandleFunc("GET /api/launchy", s.requireAuth(s.handleLaunchyStatus))
	// Passive, like /api/auth/me: the web app checks the colour on its session probe,
	// and that must not keep an idle tab signed in.
	mux.HandleFunc("GET /api/appearance", s.requireSession(s.handleGetAppearance, false))
	mux.HandleFunc("PUT /api/appearance", s.requireAuth(s.handlePutAppearance))
	mux.HandleFunc("PUT /api/launchy/state", s.requireAuth(s.handleLaunchyReport))
	mux.HandleFunc("GET /api/launchy/commands", s.requireAuth(s.handleLaunchyCommands))
	mux.HandleFunc("POST /api/launchy/commands/{cmd}", s.requireAuth(s.handleLaunchyCommandDone))
	mux.HandleFunc("POST /api/launchy/launch", s.requireAuth(s.handleLaunchyLaunch))
	mux.HandleFunc("GET /api/launchy/launch/{cmd}", s.requireAuth(s.handleLaunchyLaunchStatus))
	mux.HandleFunc("POST /api/launchy/requests", s.requireAuth(s.handleLaunchyRequest))
	mux.HandleFunc("GET /api/launchy/requests/{cmd}", s.requireAuth(s.handleLaunchyLaunchStatus))
	// Linking: a key instead of a session, handed over through a one-time code.
	// /pair is the one unauthenticated route here — the code is the credential.
	// See api_keys.go.
	mux.HandleFunc("POST /api/launchy/pairing", s.requireAuth(s.handleLaunchyPairing))
	mux.HandleFunc("POST /api/launchy/pair", s.handleLaunchyPair)
	// The library as an MCP server, for any MCP client holding a key. See library_mcp.go.
	mux.HandleFunc("/api/mcp", s.requireAuth(s.handleMCP))
	mux.HandleFunc("POST /api/mcp/keys", s.requireAuth(s.handleCreateMCPKey))
	mux.HandleFunc("GET /api/mcp/keys", s.requireAuth(s.handleListMCPKeys))
	mux.HandleFunc("DELETE /api/mcp/keys/{id}", s.requireAuth(s.handleRevokeMCPKey))
	// The phone's key for what is shared to it, which outlives the session the phone
	// ends whenever it leaves the screen. See share_keys.go.
	mux.HandleFunc("POST /api/share/key", s.requireAuth(s.handleCreateShareKey))
	mux.HandleFunc("DELETE /api/share/key", s.requireAuth(s.handleDropShareKey))
	mux.HandleFunc("GET /api/share/keys", s.requireAuth(s.handleListShareKeys))
	mux.HandleFunc("DELETE /api/share/keys/{id}", s.requireAuth(s.handleRevokeShareKey))
	mux.HandleFunc("GET /api/launchy/keys", s.requireAuth(s.handleListLaunchyKeys))
	mux.HandleFunc("DELETE /api/launchy/keys/{id}", s.requireAuth(s.handleRevokeLaunchyKey))
	mux.HandleFunc("DELETE /api/launchy/key", s.requireAuth(s.handleUnlinkLaunchy))
	mux.HandleFunc("GET /api/launchy/games", s.requireAuth(s.handleLaunchyGames))
	mux.HandleFunc("POST /api/launchy/games", s.requireAuth(s.handleLaunchyCreateGame))
	mux.HandleFunc("PUT /api/launchy/games/{id}", s.requireAuth(s.handleLaunchySyncGame))
	mux.HandleFunc("DELETE /api/launchy/games/{id}", s.requireAuth(s.handleLaunchyUnpairGame))
	mux.HandleFunc("GET /api/launchy/removed", s.requireAuth(s.handleLaunchyRemovals))
	mux.HandleFunc("DELETE /api/launchy/removed", s.requireAuth(s.handleForgetLaunchyRemovals))
	// LoRA pictures the launcher collects from a running game: the training set by
	// name (made if there is none), and a picture into it. The same handlers as the
	// Train screen's, under the launcher's door so its key reaches them and nothing
	// else of the sets: it can add pictures, never list, read, rename or delete them.
	mux.HandleFunc("POST /api/launchy/train-sets", s.requireAuth(s.handleTrainSetCreate))
	mux.HandleFunc("POST /api/launchy/train-sets/{id}/pictures", s.requireAuth(s.handleLaunchyTrainUpload))

	// Playing an imported HTML5 game build in place. See handlers_webgame.go for why
	// serving a game's own scripts from this origin is safe.
	mux.HandleFunc("GET /api/media/{id}/play", s.requireAuth(s.handleGamePlayInfo))
	mux.HandleFunc("GET /api/media/{id}/play/{path...}", s.requireAuth(s.handleGamePlayAsset))

	// Chat workspaces are encrypted per user and shared by the WebUI and Android app.
	// Character images are scanned locally before being made available to a character.
	mux.HandleFunc("GET /api/chat/status", s.requireAuth(s.handleChatStatus))
	mux.HandleFunc("GET /api/chat/workspace", s.requireAuth(s.handleGetChatWorkspace))
	mux.HandleFunc("GET /api/chat/models", s.requireAuth(s.handleChatModels))
	mux.HandleFunc("POST /api/chat/models/load", s.requireAuth(s.handleLoadChatModel))
	mux.HandleFunc("POST /api/chat/models/unload", s.requireAuth(s.handleUnloadChatModel))
	// The rest of text-generation-webui: loader arguments, LoRAs, stopping a reply,
	// counting tokens. See handlers_chat_textgen.go.
	// Libby's voice. See handlers_tts.go.
	mux.HandleFunc("GET /api/tts/status", s.requireAuth(s.handleTTSStatus))
	mux.HandleFunc("POST /api/tts/speak", s.requireAuth(s.handleTTSSpeak))
	mux.HandleFunc("POST /api/tts/voices/download", s.requireAuth(s.requireAdmin(s.handleTTSDownloadVoice)))
	mux.HandleFunc("GET /api/tts/voices/errors", s.requireAuth(s.handleTTSVoiceErrors))
	mux.HandleFunc("DELETE /api/tts/voices/{id}", s.requireAuth(s.requireAdmin(s.handleTTSDeleteVoice)))
	mux.HandleFunc("GET /api/chat/backend", s.requireAuth(s.handleChatBackendInfo))
	mux.HandleFunc("POST /api/chat/loras", s.requireAuth(s.handleLoadChatLoras))
	mux.HandleFunc("POST /api/chat/stop", s.requireAuth(s.handleStopChatGeneration))
	mux.HandleFunc("POST /api/chat/tokens", s.requireAuth(s.handleChatTokenCount))
	// Deleting a model is a filesystem operation on a directory shared with
	// text-generation-webui, so it is admin-only. See handlers_chat_model_delete.go.
	mux.HandleFunc("GET /api/chat/models/inspect", s.requireAuth(s.requireAdmin(s.handleInspectChatModel)))
	mux.HandleFunc("POST /api/chat/models/delete", s.requireAuth(s.requireAdmin(s.handleDeleteChatModel)))
	mux.HandleFunc("PUT /api/chat/workspace", s.requireAuth(s.handlePutChatWorkspace))
	mux.HandleFunc("POST /api/chat/images", s.requireAuth(s.handleUploadChatImage))
	// A card character's expression pack, SillyTavern's sprites. See chat_expressions.go.
	mux.HandleFunc("GET /api/chat/characters/{id}/expressions", s.requireAuth(s.handleListExpressions))
	mux.HandleFunc("POST /api/chat/characters/{id}/expressions", s.requireAuth(s.handleUploadExpressions))
	mux.HandleFunc("DELETE /api/chat/characters/{id}/expressions", s.requireAuth(s.handleDeleteExpression))
	mux.HandleFunc("GET /api/chat/characters/{id}/expressions/{file}", s.requireAuth(s.handleGetExpression))
	mux.HandleFunc("DELETE /api/chat/characters/{id}/expressions/{file}", s.requireAuth(s.handleDeleteExpression))
	// Cards found on chub.ai, fetched by the server for clients that may not leave this
	// origin. See chub.go.
	mux.HandleFunc("GET /api/chub/search", s.requireAuth(s.handleChubSearch))
	mux.HandleFunc("GET /api/chub/avatar", s.requireAuth(s.handleChubAvatar))
	mux.HandleFunc("GET /api/chub/character", s.requireAuth(s.handleChubCharacter))
	mux.HandleFunc("GET /api/chub/details", s.requireAuth(s.handleChubDetails))
	mux.HandleFunc("GET /api/chub/gallery", s.requireAuth(s.handleChubGallery))
	mux.HandleFunc("POST /api/chub/expressions", s.requireAuth(s.handleChubExpressions))
	// Libby's card as it ships, so each of her fields can be put back. Read-only.
	mux.HandleFunc("GET /api/chat/libby-default", s.requireAuth(s.handleLibbyDefaultCard))
	// Her whole gallery as one zip, decrypted only into the response. See chat_images_export.go.
	mux.HandleFunc("GET /api/chat/images/export", s.requireAuth(s.handleExportChatImages))
	mux.HandleFunc("GET /api/chat/images/{id}", s.requireAuth(s.handleGetChatImage))
	mux.HandleFunc("DELETE /api/chat/images/{id}", s.requireAuth(s.handleDeleteChatImage))
	mux.HandleFunc("POST /api/libby/turn", s.requireAuth(s.handleLibbyTurn))
	// Her as a Live2D model, and the runtime it needs. See libby_live2d.go.
	mux.HandleFunc("GET /api/libby/live2d", s.requireAuth(s.handleGetLive2D))
	mux.HandleFunc("POST /api/libby/live2d", s.requireAuth(s.handleUploadLive2D))
	mux.HandleFunc("PATCH /api/libby/live2d", s.requireAuth(s.handlePatchLive2D))
	mux.HandleFunc("DELETE /api/libby/live2d", s.requireAuth(s.handleDeleteLive2D))
	mux.HandleFunc("GET /api/libby/live2d/files/{name...}", s.requireAuth(s.handleGetLive2DFile))
	mux.HandleFunc("GET /api/libby/live2d/core.js", s.requireAuth(s.handleGetLive2DCore))
	mux.HandleFunc("POST /api/libby/live2d/core", s.requireAuth(s.requireAdmin(s.handleUploadLive2DCore)))
	mux.HandleFunc("POST /api/libby/live2d/core/fetch", s.requireAuth(s.requireAdmin(s.handleFetchLive2DCore)))
	// Her shelf of reaction images — memes and gifs she sends. See libby_stickers.go.
	mux.HandleFunc("GET /api/libby/stickers", s.requireAuth(s.handleListLibbyStickers))
	mux.HandleFunc("POST /api/libby/stickers", s.requireAuth(s.handleUploadLibbySticker))
	mux.HandleFunc("GET /api/libby/stickers/{id}", s.requireAuth(s.handleGetLibbySticker))
	mux.HandleFunc("PATCH /api/libby/stickers/{id}", s.requireAuth(s.handlePatchLibbySticker))
	mux.HandleFunc("DELETE /api/libby/stickers/{id}", s.requireAuth(s.handleDeleteLibbySticker))
	mux.HandleFunc("POST /api/libby/photos/{id}/rate", s.requireAuth(s.handleRateLibbyPhoto))
	mux.HandleFunc("POST /api/libby/photos/{id}/keep", s.requireAuth(s.handleKeepLibbyPhoto))
	mux.HandleFunc("GET /api/libby/stories", s.requireAuth(s.handleListLibbyStories))
	mux.HandleFunc("POST /api/libby/stories", s.requireAuth(s.handlePostLibbyStory))
	mux.HandleFunc("POST /api/libby/stories/{id}/seen", s.requireAuth(s.handleSeenLibbyStory))
	mux.HandleFunc("POST /api/libby/watch", s.requireAuth(s.handleLibbyWatch))
	// Summarises the older part of a conversation for the client to keep. See chat_compress.go.
	mux.HandleFunc("POST /api/chat/compress", s.requireAuth(s.handleCompressConversation))

	mux.HandleFunc("POST /api/scrape", s.requireAuth(s.handleScrape))
	mux.HandleFunc("POST /api/scrape/bulk", s.requireAuth(s.handleScrapeBulk))
	mux.HandleFunc("POST /api/scrape/import", s.requireAuth(s.handleScrapeImport))
	mux.HandleFunc("GET /api/scrape/proxy", s.requireAuth(s.handleScrapeProxy))

	// Static web UI (SPA) for everything else. The handler consults the incognito
	// setting per request: under it the shell is served with a different title,
	// icon and manifest, and the branded assets are aliased to their cloud
	// counterparts. See internal/web.
	webUI := oweb.Handler(s.incognito)

	// The paths a Nextcloud answers and this app otherwise would not. Registered
	// before the catch-all and falling through to it when incognito is off, so a
	// plain install behaves exactly as it did. See incognito.go.
	s.registerIncognitoDecoys(mux, webUI)

	mux.Handle("/", webUI)

	// nextcloudHeaders sits inside securityHeaders so it can never weaken it: the
	// CSP, nosniff and framing rules are written first and the disguise only adds
	// the headers a PHP stack would send alongside them.
	return securityHeaders(s.nextcloudHeaders(s.observe(mux, compressJSON)))
}

// ── middleware ─────────────────────────────────────────────────────────

type ctxKey string

const userKey ctxKey = "user"

// requireAuth gates a handler on a valid session and counts the request as user
// activity, which is what holds an idle-expiring session open.
func (s *Server) requireAuth(next http.HandlerFunc) http.HandlerFunc {
	return s.requireSession(next, true)
}

// requireSession gates a handler on a valid session. activity says whether reaching
// this handler means the user is *doing* something.
//
// The distinction is the whole of the idle rule. A browser session dies after
// s.cfg.WebIdleTimeout of inactivity (see db.SessionUser), and "inactivity" has to
// mean "the user isn't using the app" — not "the app isn't making requests". The web
// client polls /api/auth/me to find out whether its session is still good, and if
// that poll refreshed the session, a tab left open overnight would keep itself alive
// forever and the idle timeout would be decorative. So the probe reads the session
// without touching it, and every endpoint that exists because the user asked for
// something touches it.
//
// The Android app is exempt from idling entirely (it holds a long-lived token by
// design), so the touch is a no-op for it — see db.TouchSession.
func (s *Server) requireSession(next http.HandlerFunc, activity bool) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		token := bearer(r)
		if token == "" {
			writeErr(w, http.StatusUnauthorized, "missing token")
			return
		}
		// A program's key, not a person's session: no idle rule, and only the routes
		// its scope names. See api_keys.go.
		if strings.HasPrefix(token, apiKeyPrefix) {
			s.serveWithKey(w, r, token, next)
			return
		}
		user, err := s.db.SessionUser(r.Context(), token, s.cfg.WebIdleTimeout)
		if err != nil {
			writeErr(w, http.StatusUnauthorized, "invalid or expired session")
			return
		}
		if activity {
			// Best-effort: a failed heartbeat write must not fail the request the user
			// actually made. The worst case is an early idle-out, not a wrong answer.
			if err := s.db.TouchSession(r.Context(), token, s.cfg.WebIdleTimeout); err != nil {
				s.log.Debug("touch session", "err", err)
			}
		}
		ctx := context.WithValue(r.Context(), userKey, user)
		next(w, r.WithContext(ctx))
	}
}

// requireAdmin gates a handler that has already passed requireAuth. Settings
// affect every user of the install (and the scraper's behaviour toward third-party
// hosts), so only an admin may change them.
func (s *Server) requireAdmin(next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		u, ok := r.Context().Value(userKey).(*db.UserRow)
		if !ok || !u.IsAdmin {
			writeErr(w, http.StatusForbidden, "admin only")
			return
		}
		next(w, r)
	}
}

func bearer(r *http.Request) string {
	h := r.Header.Get("Authorization")
	if after, ok := strings.CutPrefix(h, "Bearer "); ok {
		return after
	}
	// Fall back to cookie for browser SPA.
	if c, err := r.Cookie("oppai_session"); err == nil {
		return c.Value
	}
	return ""
}

// ── helpers ────────────────────────────────────────────────────────────

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}

func writeErr(w http.ResponseWriter, status int, msg string) {
	writeJSON(w, status, map[string]string{"error": msg})
}
