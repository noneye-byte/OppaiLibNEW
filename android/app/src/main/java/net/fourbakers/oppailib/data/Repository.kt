package net.fourbakers.oppailib.data

import android.content.Context
import android.os.Build
import coil.ImageLoader
import coil.decode.GifDecoder
import coil.decode.ImageDecoderDecoder
import kotlinx.serialization.DeserializationStrategy
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.jsonObject
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.launch
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.flow
import kotlinx.coroutines.flow.flowOn
import kotlinx.coroutines.flow.MutableSharedFlow
import kotlinx.coroutines.flow.asSharedFlow
import java.util.concurrent.TimeUnit
import okhttp3.MediaType.Companion.toMediaTypeOrNull
import okhttp3.Cache
import okhttp3.MultipartBody
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.asRequestBody
import okhttp3.RequestBody.Companion.toRequestBody
import com.jakewharton.retrofit2.converter.kotlinx.serialization.asConverterFactory
import retrofit2.Retrofit
import java.io.File
import java.net.URLEncoder
import net.fourbakers.oppailib.ui.BrowseMemory

/**
 * Single source of truth for network + session. Rebuilds the API client (and a
 * matching Coil image loader that carries the auth header) whenever the server
 * URL changes. Held as a process-wide singleton by [net.fourbakers.oppailib.OppaiApp].
 */
class Repository(private val appContext: Context, val prefs: Prefs) {

    // coerceInputValues: a `null` sent for a field whose Kotlin type is non-nullable
    // but has a default falls back to that default instead of throwing. The server
    // marshals a Go nil slice as JSON `null` (e.g. an empty `links` on a chat reply),
    // and without this the whole response fails to parse with an "unexpected JSON"
    // error — the recurring class of bug behind chat breaking on Android.
    private val json = Json { ignoreUnknownKeys = true; coerceInputValues = true }
    // Things for Libby to say around the app, each with a pose so she reacts in
    // character — a worried "surprised" for failures, a bright "happy" for wins.
    private val _errors = MutableSharedFlow<MascotSay>(extraBufferCapacity = 8)
    val errors = _errors.asSharedFlow()
    private val _libraryChanges = MutableSharedFlow<Unit>(extraBufferCapacity = 4)
    val libraryChanges = _libraryChanges.asSharedFlow()
    private val httpCache = Cache(File(appContext.cacheDir, "http"), 64L * 1024 * 1024)

    /** For work that outlives whatever asked for it — dropping a share key on sign-out. */
    private val background = CoroutineScope(SupervisorJob() + Dispatchers.IO)

    @Volatile private var baseUrl: String = normalize(prefs.serverUrl ?: "http://10.0.2.2:8080/")
    @Volatile lateinit var api: ApiService
        private set

    /** The endpoints the phone shares with the web since 0.97; see WebApi. */
    @Volatile lateinit var web: WebApi
        private set

    /**
     * Runs one of her turns and emits each event as the server sends it. The body is
     * read on IO line by line, so her texts and the camera's progress arrive while the
     * turn is still running; the collector decides how fast to draw them.
     */
    fun libbyTurn(body: LibbyTurnRequest): Flow<TurnEvent> = flow {
        api.libbyTurn(body).use { stream ->
            val source = stream.source()
            val parser = EventStreamParser()
            while (true) {
                val line = source.readUtf8Line() ?: break
                val (event, data) = parser.line(line) ?: continue
                val obj = runCatching { json.parseToJsonElement(data).jsonObject }.getOrNull() ?: JsonObject(emptyMap())
                emit(TurnEvent(event, obj))
            }
            parser.line("")?.let { (event, data) ->
                runCatching { json.parseToJsonElement(data).jsonObject }.getOrNull()?.let { emit(TurnEvent(event, it)) }
            }
        }
    }.flowOn(Dispatchers.IO)

    /** Decodes part of an event with the same lenient settings as every API reply. */
    fun <T> fromJson(deserializer: DeserializationStrategy<T>, element: JsonElement): T =
        json.decodeFromJsonElement(deserializer, element)

    @Volatile lateinit var imageLoader: ImageLoader
        private set

    /** Libby's voice; see LibbySpeech. Built on first use, since most sessions never speak. */
    val speech: LibbySpeech by lazy { LibbySpeech(appContext, this) }

    /** Authenticated client the HTML5 game player fetches build files through. */
    @Volatile lateinit var gameClient: OkHttpClient
        private set

    init {
        LibbyMeter.setMultiplier(prefs.libbyProgressionMultiplier)
        rebuild()
    }

    val hasSession: Boolean get() = prefs.token != null
    val canBiometricReauth: Boolean get() = prefs.biometricLock && prefs.hasReauthCredential

    fun setServer(url: String) {
        baseUrl = normalize(url)
        prefs.serverUrl = baseUrl
        rebuild()
    }

    fun streamUrl(id: Long): String = "${baseUrl}api/media/$id/stream"

    /**
     * Poster URL. The server generates one for every kind it can (ffmpeg frame for
     * video, cover page for comics) and falls back to the blob itself for image/gif,
     * so tiles should always ask for this rather than streaming the full original.
     */
    fun thumbUrl(id: Long): String = "${baseUrl}api/media/$id/thumb"

    /** A moment's frame: the still at the bookmarked second. */
    fun bookmarkThumbUrl(id: Long): String = "${baseUrl}api/bookmarks/$id/thumb"

    /** A single comic page, 1-based to match what the reader shows the user. */
    fun pageUrl(id: Long, page: Int): String = "${baseUrl}api/media/$id/page/$page"

    /**
     * Entry point of a game's browser build, for the WebView to load.
     *
     * The build is served sandboxed and scoped to this path — see the server's
     * handlers_webgame.go for why that matters. The WebView that loads it must be
     * configured to match (no file access, no universal access from file URLs).
     */
    fun gamePlayUrl(id: Long): String = "${baseUrl}api/media/$id/play/"

    /**
     * Fetches a remote image through the server. A game's screenshots live on the
     * site it was scraped from, and asking the phone to load them directly would
     * both leak the request and often be refused by the origin's hotlink rules.
     */
    fun proxyUrl(url: String): String =
        "${baseUrl}api/scrape/proxy?url=${URLEncoder.encode(url, "UTF-8")}"

    /**
     * Streams a remote source's media through the server, which forwards Range so a
     * video can be seeked. The server refuses any host that isn't a registered
     * source, so this can't be pointed at arbitrary URLs.
     */
    fun sourceStreamUrl(url: String): String =
        "${baseUrl}api/sources/stream?url=${URLEncoder.encode(url, "UTF-8")}"

    // ── image generation URLs ─────────────────────────────────────────────
    // All streamed through the server like every other image; the Coil loader's auth
    // header rides along.

    /** A just-generated preview, held in the server's memory until saved or expired. */
    fun genPreviewUrl(id: String): String =
        "${baseUrl}api/imagegen/preview/${URLEncoder.encode(id, "UTF-8")}"

    /** A checkpoint's preview art (user-set, or the generator's own cover image). */
    fun modelThumbUrl(model: String): String =
        "${baseUrl}api/imagegen/model-thumb?model=${URLEncoder.encode(model, "UTF-8")}"

    fun trainPictureThumbUrl(setId: Long, id: Long): String =
        "${baseUrl}api/imagegen/train-sets/$setId/pictures/$id?thumb=1"

    fun loraThumbUrl(name: String): String =
        "${baseUrl}api/imagegen/lora-thumb?name=${URLEncoder.encode(name, "UTF-8")}"

    fun characterThumbUrl(id: String): String =
        "${baseUrl}api/imagegen/characters/${URLEncoder.encode(id, "UTF-8")}/thumb"

    fun poseThumbUrl(id: String): String =
        "${baseUrl}api/imagegen/poses/${URLEncoder.encode(id, "UTF-8")}/thumb"

    /** One of a card character's expression sprites. */
    fun expressionUrl(characterId: String, file: String): String =
        "${baseUrl}api/chat/characters/${URLEncoder.encode(characterId, "UTF-8")}/expressions/${URLEncoder.encode(file, "UTF-8")}"

    /** A path the server gave, such as a chub.ai avatar's proxy, as a full URL. */
    fun serverUrl(path: String): String = baseUrl + path.removePrefix("/")

    fun chatImageUrl(id: String): String =
        "${baseUrl}api/chat/images/${URLEncoder.encode(id, "UTF-8")}"

    /** One of her reaction images, served as it was uploaded: a GIF, a picture or a clip. */
    fun libbyStickerUrl(id: String): String =
        "${baseUrl}api/libby/stickers/${URLEncoder.encode(id, "UTF-8")}"

    /** An InvokeAI gallery image's thumbnail, streamed through the server. */
    fun galleryThumbUrl(name: String): String =
        "${baseUrl}api/imagegen/gallery/image/${URLEncoder.encode(name, "UTF-8")}/thumb"

    fun galleryFullUrl(name: String): String =
        "${baseUrl}api/imagegen/gallery/image/${URLEncoder.encode(name, "UTF-8")}"

    /** A Civitai preview image, proxied so the phone never talks to Civitai. */
    fun civitaiImageUrl(url: String): String =
        "${baseUrl}api/imagegen/civitai/image?url=${URLEncoder.encode(url, "UTF-8")}"

    /** One emotion of a Libby outfit at a horniness tier (level 0 = baseline).
        404s when the outfit lacks that emotion/tier, so callers keep a fallback. */
    fun libbyEmotionUrl(outfitId: String, emotion: String, level: Int = 0): String {
        val base = "${baseUrl}api/libby/outfits/${URLEncoder.encode(outfitId, "UTF-8")}/emotions/$emotion"
        return if (level > 0) "$base?level=$level" else base
    }

    /** A background's picture, for the call screen. `v` busts Coil's cache after the
        picture is replaced, for the reason the outfit cover takes one. */
    fun libbyBackgroundUrl(id: String, v: Int = 0): String {
        val base = "${baseUrl}api/libby/backgrounds/${URLEncoder.encode(id, "UTF-8")}/image"
        return if (v > 0) "$base?v=$v" else base
    }

    /** An outfit's card art. `v` busts Coil's cache after a cover changes — the URL is
        otherwise stable, and a card still showing the old picture is indistinguishable
        from a save that did not work. */
    fun libbyOutfitThumbUrl(outfitId: String, v: Int = 0): String {
        val base = "${baseUrl}api/libby/outfits/${URLEncoder.encode(outfitId, "UTF-8")}/thumb"
        return if (v > 0) "$base?v=$v" else base
    }

    fun saveSession(token: String) { prefs.token = token }
    /**
     * Ends the session and forgets everything about it, stored or in memory.
     *
     * The browse cache lives outside composition so that stepping into a thread does
     * not throw the board away (see ui/BrowseScreen.kt). That makes it something that
     * outlives a sign-out unless it is said not to, and thumbnails of the last person's
     * browsing surviving into the next person's session is exactly the thing this app's
     * lock screen exists to prevent.
     */
    fun clearSession() {
        // A sign-out someone chose leaves nothing behind that can still add to the
        // library: the share key is dropped on the server as well as here.
        val key = prefs.shareKey
        prefs.clearSession()
        BrowseMemory.clear()
        if (key != null) background.launch { runCatching { web.dropShareKey("Bearer $key") } }
    }

    /**
     * The session ending because the app left the screen, with no biometric lock to bring
     * it back: signed out as [clearSession] is, but the share key stays, since a share is
     * made from another app with this one in the background.
     */
    fun leaveSession() {
        prefs.clearSession(keepShareKey = true)
        BrowseMemory.clear()
    }

    /**
     * Makes sure this phone holds a share key, asking the server for one while signed in.
     * Quiet when it cannot: a server older than share keys answers 404, and the phone then
     * shares on its session as it always did.
     */
    suspend fun ensureShareKey() {
        if (prefs.shareKey != null || !hasSession) return
        val name = listOf(Build.MANUFACTURER, Build.MODEL).filter { it.isNotBlank() }.distinct().joinToString(" ").ifBlank { "Phone" }
        runCatching { web.createShareKey(CollectionName(name.take(80))) }.onSuccess { if (it.key.isNotBlank()) prefs.shareKey = it.key }
    }
    /** Surfaces a message from Libby. [emotion] is her pose — default "surprised"
        (a worried reaction) since most reports are failures; pass "happy" for wins. */
    fun report(message: String, emotion: String = "surprised") { _errors.tryEmit(MascotSay(message, emotion)) }

    fun saveReauthCredential(username: String, password: String) = prefs.saveReauthCredential(username, password)

    suspend fun closeSessionForReauth() {
        try { if (hasSession) api.logout() }
        catch (_: Exception) { /* local logout still wins if the server is unavailable */ }
        finally { prefs.clearActiveToken() }
    }

    suspend fun reauthenticate(): Boolean {
        val username = prefs.reauthUsername ?: return false
        val password = prefs.reauthPassword ?: return false
        return try {
            val response = api.login(LoginRequest(username, password))
            saveSession(response.token)
            true
        } catch (_: Exception) { false }
    }
    fun notifyLibraryChanged() { _libraryChanges.tryEmit(Unit) }

    // ── client construction ──────────────────────────────────────────────

    private fun okHttp(): OkHttpClient =
        OkHttpClient.Builder()
            // Source definitions/listings and remote page bytes all carry explicit
            // private cache headers. Mihon keeps source/page data locally; giving the
            // API client a real disk cache does the same for repeated Browse opens
            // instead of paying the server round trip again.
            .cache(httpCache)
            // OkHttp's default read timeout is 10 seconds, which is fine for every call
            // the app makes except the one that matters most: saving a comic from a
            // remote source. That downloads dozens of pages with a politeness delay
            // between them, sending nothing back until it's finished — so the socket
            // sits quiet for minutes and the default fires long before the answer comes.
            //
            // A long *read* timeout is safe: an unreachable server still fails fast on
            // connect, so this only extends the wait for a server that is connected and
            // busy. The server finishes the import even if we do give up on it.
            .connectTimeout(15, TimeUnit.SECONDS)
            .readTimeout(10, TimeUnit.MINUTES)
            .writeTimeout(5, TimeUnit.MINUTES)
            .addInterceptor { chain ->
                val original = chain.request()
                val req = original.newBuilder()
                // What adds to the library goes on the share key when there is one, so an
                // upload or a shared link carries on after the app has left the screen and
                // ended its session (see Prefs.shareKey). Everything else is the session's.
                // A request that names its own credential keeps it.
                val shareKey = prefs.shareKey?.takeIf { isSharePath(original.url.encodedPath) }
                val usedShareKey = original.header("Authorization") == null && shareKey != null
                when {
                    original.header("Authorization") != null -> {}
                    usedShareKey -> req.header("Authorization", "Bearer $shareKey")
                    else -> prefs.token?.let { req.header("Authorization", "Bearer $it") }
                }
                try {
                    var response = chain.proceed(req.build())
                    if (usedShareKey && (response.code == 401 || response.code == 403)) {
                        // Revoked from another device: forget it, and try the session once,
                        // which is what the phone used before it had a key. A 403 is a
                        // server from before a key could save out of Browse; the key is
                        // still good there for what it was made for, so it is kept.
                        if (response.code == 401) prefs.shareKey = null
                        val token = prefs.token
                        if (token != null) {
                            response.close()
                            response = chain.proceed(original.newBuilder().header("Authorization", "Bearer $token").build())
                        }
                    }
                    if (!response.isSuccessful && shouldReportFailure(response.request, response.code)) {
                        _errors.tryEmit(MascotSay("The server returned ${response.code}. Please try again."))
                    }
                    response
                } catch (e: Exception) {
                    // Compose/Coil cancels work whenever a tile leaves the screen or a
                    // newer browse request replaces it. That is lifecycle bookkeeping,
                    // not a failed operation, and OkHttp spells it "Canceled". Passive
                    // media also owns its loading/error UI, so don't turn either case
                    // into a global mascot warning.
                    if (!chain.call().isCanceled() && shouldReportFailure(chain.request())) {
                        _errors.tryEmit(MascotSay(e.message ?: "Couldn't reach the server."))
                    }
                    throw e
                }
            }
            .build()

    /** Warms the next remote comic pages into Coil's encoded-data cache. Mihon's
     * reader keeps four pages ahead; matching that window removes the every-few-page
     * stall without pulling an entire large gallery at once. */
    suspend fun prefetchImages(urls: List<String>) {
        for (url in urls.take(PAGE_PREFETCH)) {
            runCatching {
                imageLoader.execute(
                    coil.request.ImageRequest.Builder(appContext)
                        .data(url)
                        .memoryCachePolicy(coil.request.CachePolicy.ENABLED)
                        .diskCachePolicy(coil.request.CachePolicy.ENABLED)
                        .networkCachePolicy(coil.request.CachePolicy.ENABLED)
                        .build(),
                )
            }
        }
    }

    /**
     * A bare authenticated client for the game WebView to fetch a build's files with.
     *
     * Deliberately not the shared [okHttp] client: that one reports every non-2xx to
     * the user through the mascot, and a game engine probing for optional files it
     * doesn't have (a common startup pattern) would fill the screen with errors for
     * something entirely normal. It also skips the long read timeouts, which exist for
     * comic imports and mean nothing to a local asset fetch.
     */
    private fun gameOkHttp(): OkHttpClient =
        OkHttpClient.Builder()
            .connectTimeout(15, TimeUnit.SECONDS)
            .readTimeout(60, TimeUnit.SECONDS)
            .addInterceptor { chain ->
                val req = chain.request().newBuilder()
                prefs.token?.let { req.header("Authorization", "Bearer $it") }
                chain.proceed(req.build())
            }
            .build()

    private fun rebuild() {
        val client = okHttp()
        gameClient = gameOkHttp()
        val contentType = "application/json".toMediaTypeOrNull()!!
        val retrofit = Retrofit.Builder()
            .baseUrl(baseUrl)
            .client(client)
            .addConverterFactory(json.asConverterFactory(contentType))
            .build()
        api = retrofit.create(ApiService::class.java)
        web = retrofit.create(WebApi::class.java)
        imageLoader = ImageLoader.Builder(appContext)
            .okHttpClient(client)
            .components {
                // Coil's base artifact decodes only the first frame. Registering its
                // animated decoder makes stored and remotely browsed GIFs actually play.
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                    add(ImageDecoderDecoder.Factory())
                } else {
                    add(GifDecoder.Factory())
                }
            }
            .build()
    }

    // ── upload helper ────────────────────────────────────────────────────

    /** Builds a multipart part from a local file for [ApiService.upload]. */
    fun filePart(file: File, mime: String?, field: String = "file"): MultipartBody.Part {
        val body = file.asRequestBody(mime?.toMediaTypeOrNull())
        return MultipartBody.Part.createFormData(field, file.name, body)
    }

    fun titlePart(title: String?): okhttp3.RequestBody? =
        title?.toRequestBody("text/plain".toMediaTypeOrNull())

    companion object {
        private const val PAGE_PREFETCH = 4

        /** The routes a share key opens, as the server's shareKeyPath has them. */
        private val SHARE_PATH = Regex("^/api/(uploads(/[A-Za-z0-9_-]+(/chunk/[0-9]+|/complete)?)?|scrape|scrape/import|sources/[^/]+/save)$")

        /** From its /api/ on, so a server behind a path prefix is matched the same. */
        internal fun isSharePath(path: String): Boolean {
            val at = path.indexOf("/api/")
            return at >= 0 && SHARE_PATH.matches(path.substring(at))
        }

        /** Requests whose failure is represented by the content that asked for them.
         * A missing thumbnail or a source item pruned upstream should leave a blank
         * tile/player, not announce a technical 404 over an otherwise usable screen. */
        internal fun shouldReportFailure(request: Request, statusCode: Int? = null): Boolean {
            val path = request.url.encodedPath
            if (path.endsWith("/api/auth/login")) return false
            // A 404 can be an expected probe (optional game build, optional Libby art,
            // pruned source item). Retrofit still delivers it to the screen that made
            // the request, which can show a contextual message when it matters; the
            // global reporter has too little context and should stay quiet.
            if (statusCode == 404) return false
            return path != "/api/sources/stream"
        }

        private fun normalize(url: String): String {
            var u = url.trim()
            if (!u.startsWith("http://") && !u.startsWith("https://")) u = "http://$u"
            if (!u.endsWith("/")) u += "/"
            return u
        }
    }
}
