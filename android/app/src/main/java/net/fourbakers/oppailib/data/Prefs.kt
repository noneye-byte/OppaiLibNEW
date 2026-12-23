package net.fourbakers.oppailib.data

import android.content.Context
import android.content.SharedPreferences
import androidx.security.crypto.EncryptedSharedPreferences
import androidx.security.crypto.MasterKey
import kotlinx.serialization.Serializable
import kotlinx.serialization.builtins.ListSerializer
import kotlinx.serialization.json.Json

/**
 * Encrypted local settings: server URL, session token, and the biometric-lock
 * flag. Backed by Jetpack Security's EncryptedSharedPreferences (AES-256), so
 * the token is not stored in plaintext on the device.
 */
class Prefs(context: Context) {
    private val sp: SharedPreferences = run {
        val key = MasterKey.Builder(context)
            .setKeyScheme(MasterKey.KeyScheme.AES256_GCM)
            .build()
        EncryptedSharedPreferences.create(
            context,
            "oppai_secure_prefs",
            key,
            EncryptedSharedPreferences.PrefKeyEncryptionScheme.AES256_SIV,
            EncryptedSharedPreferences.PrefValueEncryptionScheme.AES256_GCM,
        )
    }

    var serverUrl: String?
        get() = sp.getString(KEY_SERVER, null)
        set(v) = sp.edit().putString(KEY_SERVER, v).apply()

    var token: String?
        get() = sp.getString(KEY_TOKEN, null)
        // A login is rare and the token is load-bearing. Commit it before reporting
        // success so Android killing the process immediately afterward cannot leave the
        // UI signed in while the durable preference still has no session.
        set(v) { sp.edit().putString(KEY_TOKEN, v).commit() }

    /**
     * This phone's share key (the server's share_keys.go): what an upload or a shared
     * link is sent on, because the session is ended every time the app leaves the screen
     * and a share is, by its nature, the app leaving the screen. It can only add to the
     * library, so it outlives the lock and the sign-out-on-leave; a deliberate sign-out
     * drops it.
     */
    var shareKey: String?
        get() = sp.getString(KEY_SHARE_KEY, null)
        set(v) { sp.edit().apply { if (v == null) remove(KEY_SHARE_KEY) else putString(KEY_SHARE_KEY, v) }.commit() }

    var biometricLock: Boolean
        get() = sp.getBoolean(KEY_BIOMETRIC, false)
        set(v) = sp.edit().putBoolean(KEY_BIOMETRIC, v).apply()

    /**
     * Whether Libby (the mascot) is hidden. Hiding her drops the artwork — the error
     * popup becomes a plain bubble and Chat loses her portrait — without touching the
     * features behind it.
     */
    var hideLibby: Boolean
        get() = sp.getBoolean(KEY_HIDE_LIBBY, false)
        set(v) = sp.edit().putBoolean(KEY_HIDE_LIBBY, v).apply()

    /**
     * Which Libby outfit this device shows, by server-side outfit id. Empty means
     * the default art bundled with the app. Per-device like [hideLibby]: the
     * wardrobe lives on the server, but what she wears is whoever's-phone-this-is
     * business.
     */
    var libbyOutfit: String
        get() = sp.getString(KEY_LIBBY_OUTFIT, "") ?: ""
        set(v) = sp.edit().putString(KEY_LIBBY_OUTFIT, v).apply()

    /** Whether her replies are read aloud on this device. Off by default: a phone in a
     * quiet room should not start talking because a server setting changed. */
    var libbySpeak: Boolean
        get() = sp.getBoolean(KEY_LIBBY_SPEAK, false)
        set(v) = sp.edit().putBoolean(KEY_LIBBY_SPEAK, v).apply()

    var libbyProgressionMultiplier: Float
        get() = sp.getFloat(KEY_LIBBY_PROGRESSION, .5f).takeIf(LibbyMeter.MULTIPLIERS::contains) ?: .5f
        set(v) = sp.edit().putFloat(KEY_LIBBY_PROGRESSION, v.takeIf(LibbyMeter.MULTIPLIERS::contains) ?: .5f).apply()

    // ── appearance ───────────────────────────────────────────────────────

    /** Follow the wallpaper's colours instead of the app's own. Off by default: the
     *  app is drawn in the web's brown and tan, and Material You is the opt-in it is
     *  there too. */
    var materialYou: Boolean
        get() = sp.getBoolean(KEY_MATERIAL_YOU, false)
        set(v) = sp.edit().putBoolean(KEY_MATERIAL_YOU, v).apply()

    /** Safe view: explicit tiles veiled, Libby off the screen. Per device, as on the web,
     *  because which room the phone is in is a fact about the phone. */
    var safeView: Boolean
        get() = sp.getBoolean(KEY_SAFE_VIEW, false)
        set(v) = sp.edit().putBoolean(KEY_SAFE_VIEW, v).apply()

    /** The grid's tile size: "s", "m" or "l". */
    var density: String
        get() = sp.getString(KEY_DENSITY, "m")?.takeIf { it in setOf("s", "m", "l") } ?: "m"
        set(v) = sp.edit().putString(KEY_DENSITY, v).apply()

    /** The lowest star rating the grid shows; 0 for all. */
    var minRating: Int
        get() = sp.getInt(KEY_MIN_RATING, 0).coerceIn(0, 5)
        set(v) = sp.edit().putInt(KEY_MIN_RATING, v.coerceIn(0, 5)).apply()

    /** The library's place: "home", a kind, "favorites", "collections" or "browse". */
    var libraryScope: String
        get() = sp.getString(KEY_LIBRARY_SCOPE, null) ?: if (lastFavoritesOnly) "favorites" else lastKind.ifEmpty { "home" }
        set(v) = sp.edit().putString(KEY_LIBRARY_SCOPE, v).apply()

    /** The studio's last mode — "image", "video" or "sprites" — which Create reopens. */
    var lastCreate: String
        get() = sp.getString(KEY_LAST_CREATE, null)?.takeIf { it in listOf("image", "video", "sprites") } ?: "image"
        set(v) = sp.edit().putString(KEY_LAST_CREATE, v).apply()

    /**
     * What this phone has opened, newest first, at most [RECENT_LIMIT]. Home's Keep going
     * falls back to it where the server has no position, and Libby Suggested leaves these
     * out (the server cannot know what a device opened briefly).
     */
    var recentlyOpened: List<Long>
        get() = sp.getString(KEY_RECENTS, null)?.split(',')?.mapNotNull { it.toLongOrNull() } ?: emptyList()
        set(v) = sp.edit().putString(KEY_RECENTS, v.take(RECENT_LIMIT).joinToString(",")).apply()

    fun noteOpened(id: Long) {
        recentlyOpened = listOf(id) + recentlyOpened.filter { it != id }
    }

    var reauthUsername: String?
        get() = sp.getString(KEY_REAUTH_USER, null)
        private set(v) = sp.edit().putString(KEY_REAUTH_USER, v).apply()

    var reauthPassword: String?
        get() = sp.getString(KEY_REAUTH_PASSWORD, null)
        private set(v) = sp.edit().putString(KEY_REAUTH_PASSWORD, v).apply()

    val hasReauthCredential: Boolean
        get() = !reauthUsername.isNullOrBlank() && !reauthPassword.isNullOrBlank()

    fun saveReauthCredential(username: String, password: String) {
        sp.edit().putString(KEY_REAUTH_USER, username).putString(KEY_REAUTH_PASSWORD, password).apply()
    }

    /** End only the active server session while retaining encrypted reauth credentials. */
    fun clearActiveToken() {
        sp.edit().remove(KEY_TOKEN).commit()
    }

    // ── video ────────────────────────────────────────────────────────────

    /** How the frame fills the screen. See [VideoFit]. */
    var videoFit: VideoFit
        get() = VideoFit.from(sp.getString(KEY_VIDEO_FIT, null))
        set(v) = sp.edit().putString(KEY_VIDEO_FIT, v.id).apply()

    var videoAutoplay: Boolean
        get() = sp.getBoolean(KEY_VIDEO_AUTOPLAY, true)
        set(v) = sp.edit().putBoolean(KEY_VIDEO_AUTOPLAY, v).apply()

    var videoLoop: Boolean
        get() = sp.getBoolean(KEY_VIDEO_LOOP, true)
        set(v) = sp.edit().putBoolean(KEY_VIDEO_LOOP, v).apply()

    var videoMuted: Boolean
        get() = sp.getBoolean(KEY_VIDEO_MUTED, false)
        set(v) = sp.edit().putBoolean(KEY_VIDEO_MUTED, v).apply()

    var videoSpeed: Float
        get() = sp.getFloat(KEY_VIDEO_SPEED, 1f)
        set(v) = sp.edit().putFloat(KEY_VIDEO_SPEED, v).apply()

    /**
     * How many seconds of video to read ahead of the playhead. Bigger rides out a
     * bad connection at the cost of memory (and of data pulled for a clip you might
     * swipe straight past).
     */
    var bufferSeconds: Int
        get() = sp.getInt(KEY_BUFFER_AHEAD, DEFAULT_BUFFER_SECONDS).coerceIn(MIN_BUFFER_SECONDS, MAX_BUFFER_SECONDS)
        set(v) = sp.edit().putInt(KEY_BUFFER_AHEAD, v.coerceIn(MIN_BUFFER_SECONDS, MAX_BUFFER_SECONDS)).apply()

    /**
     * Whether already-played video is kept in memory so seeking backwards replays
     * from the buffer instead of refetching it.
     */
    var keepBackBuffer: Boolean
        get() = sp.getBoolean(KEY_BACK_BUFFER, true)
        set(v) = sp.edit().putBoolean(KEY_BACK_BUFFER, v).apply()

    /** How the library grid is ordered. See [SortMode]. */
    var sortMode: SortMode
        get() = SortMode.from(sp.getString(KEY_SORT, null))
        set(v) = sp.edit().putString(KEY_SORT, v.id).apply()

    // ── comics ───────────────────────────────────────────────────────────

    /** Manga order: page 1 on the right, and you swipe right-to-left to advance. */
    var comicRtl: Boolean
        get() = sp.getBoolean(KEY_COMIC_RTL, false)
        set(v) = sp.edit().putBoolean(KEY_COMIC_RTL, v).apply()

    /** Every page of a comic in one scroll, rather than turned one at a time. */
    var comicRunning: Boolean
        get() = sp.getBoolean(KEY_COMIC_RUNNING, true)
        set(v) = sp.edit().putBoolean(KEY_COMIC_RUNNING, v).apply()

    /** Whether the viewer shows what comes next over its controls. Off until asked for: the
     *  strip was most of the height of the bar, and swiping up already goes to the next. */
    var viewerUpNext: Boolean
        get() = sp.getBoolean(KEY_VIEWER_UP_NEXT, false)
        set(v) = sp.edit().putBoolean(KEY_VIEWER_UP_NEXT, v).apply()

    /** Last page read in a comic, 1-based, so reopening it resumes where you left off. */
    fun comicPage(id: Long): Int = sp.getInt("$KEY_COMIC_PAGE$id", 1)

    fun setComicPage(id: Long, page: Int) {
        sp.edit().putInt("$KEY_COMIC_PAGE$id", page).apply()
    }

    // ── pinned remote feeds ──────────────────────────────────────────────

    /**
     * Remote feeds the user has pinned to the drawer, in pin order.
     *
     * Kept on the device rather than on the server: a pin is a shortcut for *this*
     * phone's sidebar, and storing it server-side would mean a schema, a migration and
     * a sync path for what is a UI preference.
     */
    var pinnedFeeds: List<PinnedFeed>
        get() = sp.getString(KEY_PINNED, null)
            // A pin list that fails to parse (an older or hand-edited value) must not
            // take the drawer down with it — an empty sidebar is recoverable, a crash
            // loop on launch is not.
            ?.let { runCatching { Json.decodeFromString(pinListSerializer, it) }.getOrNull() }
            ?: emptyList()
        set(v) = sp.edit().putString(KEY_PINNED, Json.encodeToString(pinListSerializer, v)).apply()

    fun isPinned(sourceId: String, feedId: String): Boolean =
        pinnedFeeds.any { it.sourceId == sourceId && it.feedId == feedId }

    /** Pins the feed, or unpins it if it is already pinned. Returns the new state. */
    fun togglePin(pin: PinnedFeed): Boolean {
        val current = pinnedFeeds
        val existing = current.filter { it.sourceId == pin.sourceId && it.feedId == pin.feedId }
        return if (existing.isEmpty()) {
            pinnedFeeds = current + pin
            true
        } else {
            pinnedFeeds = current - existing.toSet()
            false
        }
    }

    /**
     * The upload queue, as JSON. Written on every change so an upload survives the
     * process being killed — which is the ordinary case for a long video, not an
     * edge one. See work/UploadQueue.kt.
     */
    var uploadQueue: String?
        get() = sp.getString(KEY_UPLOAD_QUEUE, null)
        // Committed rather than applied: the point of this value is to survive the
        // process ending, and apply() is allowed to still be in flight when it does.
        set(v) { sp.edit().putString(KEY_UPLOAD_QUEUE, v).commit() }

    /** Persistent foreground-download queue; see DownloadQueue. */
    var downloadQueue: String?
        get() = sp.getString(KEY_DOWNLOAD_QUEUE, null)
        set(v) { sp.edit().putString(KEY_DOWNLOAD_QUEUE, v).commit() }

    // ── where you were ───────────────────────────────────────────────────
    //
    // Android is free to kill this process the moment it goes to the background, and
    // a library app that always reopens on the unfiltered grid makes that killing
    // visible: you come back from answering a text and the thread you were reading,
    // the board you were three pages down, the conversation you were mid-sentence in
    // are all simply gone. These few values are what makes reopening the app land you
    // back where you left off instead.
    //
    // They are written as the user navigates rather than in onStop, because onStop is
    // exactly the callback a force-stop does not run.

    /** Which screen was open: "" (the library grid), browse, chat, downloads, studio. */
    var lastScreen: String
        get() = sp.getString(KEY_LAST_SCREEN, "") ?: ""
        set(v) = sp.edit().putString(KEY_LAST_SCREEN, v).apply()

    /** The library's kind filter, empty for "All media". */
    var lastKind: String
        get() = sp.getString(KEY_LAST_KIND, "") ?: ""
        set(v) = sp.edit().putString(KEY_LAST_KIND, v).apply()

    var lastFavoritesOnly: Boolean
        get() = sp.getBoolean(KEY_LAST_FAVORITES, false)
        set(v) = sp.edit().putBoolean(KEY_LAST_FAVORITES, v).apply()

    /**
     * The library item the viewer was open on, or 0 for none.
     *
     * Stored by id rather than by grid index: the grid is rebuilt from the server on
     * launch, and an index into a list that has since gained or lost an item reopens
     * on the wrong thing — which is worse than not reopening at all.
     */
    var lastViewerMedia: Long
        get() = sp.getLong(KEY_LAST_VIEWER, 0L)
        set(v) = sp.edit().putLong(KEY_LAST_VIEWER, v).apply()

    /** The chat conversation that was open, so Chat reopens on it rather than on
        whichever conversation happens to have been touched most recently. */
    var lastChatConversation: String
        get() = sp.getString(KEY_LAST_CHAT, "") ?: ""
        set(v) = sp.edit().putString(KEY_LAST_CHAT, v).apply()

    /**
     * The remote feed Browse was last looking at, as a pin.
     *
     * A pin is exactly the shape this needs — source, feed, search term, sort — so it
     * is reused rather than given four keys of its own. The items themselves are not
     * stored: they belong to someone else's site and are minutes old by the time the
     * app is reopened, so the feed is refetched and only the *place* is remembered.
     */
    var lastBrowseFeed: PinnedFeed?
        get() = sp.getString(KEY_LAST_BROWSE, null)
            ?.let { runCatching { Json.decodeFromString(PinnedFeed.serializer(), it) }.getOrNull() }
        set(v) = sp.edit().apply {
            if (v == null) remove(KEY_LAST_BROWSE)
            else putString(KEY_LAST_BROWSE, Json.encodeToString(PinnedFeed.serializer(), v))
        }.apply()

    /**
     * Whether uploads wait for an unmetered connection.
     *
     * Off by default: a phone on a home wifi network is the normal case, and an
     * upload that silently never starts is worse than one that costs data the user
     * chose to spend. When it is on, WorkManager holds the work rather than this app
     * polling for a network.
     */
    var uploadWifiOnly: Boolean
        get() = sp.getBoolean(KEY_UPLOAD_WIFI_ONLY, false)
        set(v) = sp.edit().putBoolean(KEY_UPLOAD_WIFI_ONLY, v).apply()

    /**
     * The image studio's form, as JSON. Written as it changes and read back when the
     * studio opens, so backing out, switching apps, or the lock screen taking over
     * no longer throws away a prompt and a dozen balanced LoRAs. Per device, like the
     * web's draft: it is work in progress, not a thing to share.
     */
    var genDraft: GenDraft?
        get() = sp.getString(KEY_GEN_DRAFT, null)
            ?.let { runCatching { Json { ignoreUnknownKeys = true }.decodeFromString(GenDraft.serializer(), it) }.getOrNull() }
            // A month-old draft is not "where you were"; it is a form full of choices
            // you no longer remember making.
            ?.takeIf { it.at > 0 && System.currentTimeMillis() - it.at < GEN_DRAFT_TTL_MS }
        set(v) = sp.edit().apply {
            if (v == null) remove(KEY_GEN_DRAFT)
            else putString(KEY_GEN_DRAFT, Json.encodeToString(GenDraft.serializer(), v))
        }.apply()

    /** [keepShareKey] is the session ending because the app left the screen, which a
        share key is made to outlive; a sign-out someone chose takes it too. */
    fun clearSession(keepShareKey: Boolean = false) {
        // Where you were is part of the session, not of the device. Signing out and
        // handing the phone over must not drop the next person straight back into the
        // last conversation, board, or open video.
        sp.edit().remove(KEY_TOKEN).remove(KEY_REAUTH_USER).remove(KEY_REAUTH_PASSWORD)
            .remove(KEY_LAST_SCREEN).remove(KEY_LAST_KIND).remove(KEY_LAST_FAVORITES)
            .remove(KEY_LAST_VIEWER).remove(KEY_LAST_CHAT).remove(KEY_LAST_BROWSE)
            .remove(KEY_LIBRARY_SCOPE).remove(KEY_RECENTS).remove(KEY_LAST_CREATE)
            .apply { if (!keepShareKey) remove(KEY_SHARE_KEY) }
            .commit()
    }

    companion object {
        const val DEFAULT_BUFFER_SECONDS = 30
        const val MIN_BUFFER_SECONDS = 10
        const val MAX_BUFFER_SECONDS = 120

        private const val KEY_SERVER = "server_url"
        private const val KEY_TOKEN = "token"
        private const val KEY_SHARE_KEY = "share_key"
        private const val KEY_BIOMETRIC = "biometric_lock"
        private const val KEY_HIDE_LIBBY = "hide_libby"
        private const val KEY_LIBBY_OUTFIT = "libby_outfit"
        private const val KEY_LIBBY_SPEAK = "libby_speak"
        private const val KEY_LIBBY_PROGRESSION = "libby_progression_multiplier"
        private const val KEY_UPLOAD_QUEUE = "upload_queue"
        private const val KEY_GEN_DRAFT = "gen_draft"
        private const val GEN_DRAFT_TTL_MS = 30L * 24 * 60 * 60 * 1000
        private const val KEY_DOWNLOAD_QUEUE = "download_queue"
        private const val KEY_UPLOAD_WIFI_ONLY = "upload_wifi_only"
        private const val KEY_REAUTH_USER = "reauth_username"
        private const val KEY_REAUTH_PASSWORD = "reauth_password"
        private const val KEY_COMIC_RTL = "comic_rtl"
        private const val KEY_COMIC_RUNNING = "comic_running"
        private const val KEY_VIEWER_UP_NEXT = "viewer_up_next"
        private const val KEY_COMIC_PAGE = "comic_page_"
        private const val KEY_VIDEO_FIT = "video_fit"
        private const val KEY_VIDEO_AUTOPLAY = "video_autoplay"
        private const val KEY_VIDEO_LOOP = "video_loop"
        private const val KEY_VIDEO_MUTED = "video_muted"
        private const val KEY_VIDEO_SPEED = "video_speed"
        private const val KEY_BUFFER_AHEAD = "video_buffer_seconds"
        private const val KEY_BACK_BUFFER = "video_back_buffer"
        private const val KEY_SORT = "sort_mode"
        private const val KEY_PINNED = "pinned_feeds"

        private const val KEY_LAST_SCREEN = "last_screen"
        private const val KEY_LAST_KIND = "last_kind"
        private const val KEY_LAST_FAVORITES = "last_favorites_only"
        private const val KEY_LAST_VIEWER = "last_viewer_media"
        private const val KEY_LAST_CHAT = "last_chat_conversation"
        private const val KEY_LAST_BROWSE = "last_browse_feed"
        private const val KEY_MATERIAL_YOU = "material_you"
        private const val KEY_SAFE_VIEW = "safe_view"
        private const val KEY_DENSITY = "grid_density"
        private const val KEY_MIN_RATING = "min_rating"
        private const val KEY_LIBRARY_SCOPE = "library_scope"
        private const val KEY_LAST_CREATE = "last_create"
        private const val KEY_RECENTS = "recently_opened"
        const val RECENT_LIMIT = 60

        private val pinListSerializer = ListSerializer(PinnedFeed.serializer())
    }
}

/**
 * A remote feed pinned to the drawer — enough to reopen it without a round trip to
 * /api/sources first.
 *
 * A search feed carries its [query] too, so "Blue Archive, by popular" is a pin in its
 * own right rather than a search box the user has to retype every time.
 */
@Serializable
data class PinnedFeed(
    val sourceId: String,
    val feedId: String,
    val label: String,
    val query: String = "",
    val sort: String = "",
)

/**
 * How the library grid is ordered — by the server, which pages the library to the
 * phone instead of sending all of it. [id] is the server's own `sort` value, so these
 * are exactly the orders it offers. Title and smallest-first went when sorting moved
 * there; a stored id for either falls back to newest.
 */
enum class SortMode(val id: String, val label: String) {
    NEWEST("newest", "Newest first"),
    OLDEST("oldest", "Oldest first"),
    RATING("rating", "Highest rated"),
    LARGEST("largest", "Largest first"),
    ;

    companion object {
        fun from(id: String?): SortMode = entries.firstOrNull { it.id == id } ?: NEWEST
    }
}

/**
 * How a video is scaled into the screen. Mirrors media3's resize modes, but named
 * for what the viewer sees rather than for the layout mechanic underneath.
 */
enum class VideoFit(val id: String, val label: String, val description: String) {
    FIT("fit", "Fit", "Whole frame visible, letterboxed if it doesn't match the screen"),
    FILL("fill", "Stretch", "Frame stretched to the screen, ignoring its aspect ratio"),
    ZOOM("zoom", "Fill screen", "Frame cropped to fill the screen, keeping its shape"),
    ;

    companion object {
        fun from(id: String?): VideoFit = entries.firstOrNull { it.id == id } ?: FIT
    }
}
