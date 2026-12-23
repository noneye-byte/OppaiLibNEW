package net.fourbakers.oppailib.ui

import android.app.Activity
import android.content.res.Configuration
import android.widget.Toast
import androidx.activity.compose.BackHandler
import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.VerticalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.Comment
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Download
import androidx.compose.material.icons.filled.ViewCarousel
import androidx.compose.material3.Button
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.media3.common.MediaItem
import androidx.media3.common.MimeTypes
import androidx.media3.common.PlaybackException
import androidx.media3.common.Player
import androidx.media3.common.util.UnstableApi
import androidx.media3.datasource.DefaultHttpDataSource
import androidx.media3.datasource.HttpDataSource
import androidx.media3.exoplayer.ExoPlayer
import androidx.media3.exoplayer.source.DefaultMediaSourceFactory
import androidx.media3.ui.PlayerView
import androidx.work.WorkInfo
import androidx.work.WorkManager
import coil.compose.AsyncImage
import coil.request.ImageRequest
import kotlinx.coroutines.flow.flowOf
import kotlinx.coroutines.launch
import net.fourbakers.oppailib.data.serverMessage
import net.fourbakers.oppailib.data.Repository
import net.fourbakers.oppailib.data.SourceItem
import net.fourbakers.oppailib.data.errorSentence
import net.fourbakers.oppailib.work.ImportWorker
import net.fourbakers.oppailib.work.SourceSaves

/**
 * The viewer for a *remote* item. Same feed gesture as the library's viewer, but
 * nothing here is in the library: media streams from the origin through the server's
 * proxy, and the only way it lands on disk is the save button.
 *
 * The player is hoisted here rather than owned by the page it renders into, for the
 * same reason it is in the library's viewer: its controls belong to the chrome, which
 * is drawn over the feed and so can't reach into a page's state. That is not just tidy.
 * While the page owned the player it also drew media3's *own* controller — a second
 * seek bar, pinned to the bottom of the video, directly underneath the chrome's up-next
 * carousel. The two were laid over each other, and the one you could see was not the
 * one your thumb landed on.
 */
@Composable
fun RemoteViewerScreen(
    repo: Repository,
    sourceId: String,
    items: List<SourceItem>,
    startIndex: Int,
    onClose: () -> Unit,
    /** Something to say over the browser once this has closed, or in it if it has not. */
    onMessage: (String) -> Unit,
) {
    if (items.isEmpty()) { onClose(); return }

    val feed = rememberPagerState(initialPage = startIndex.coerceIn(0, items.lastIndex)) { items.size }
    var chrome by remember { mutableStateOf(true) }
    val isLandscape = LocalConfiguration.current.orientation == Configuration.ORIENTATION_LANDSCAPE
    val scope = rememberCoroutineScope()
    // A comic zoomed into owns the drag, as in the library's viewer.
    var zoomed by remember { mutableStateOf(false) }

    val view = LocalView.current
    DisposableEffect(Unit) {
        val window = (view.context as Activity).window
        val controller = WindowCompat.getInsetsController(window, view)
        val bars = WindowInsetsCompat.Type.systemBars()
        controller.hide(bars)
        onDispose { controller.show(bars) }
    }

    val settled = items.getOrNull(feed.settledPage)
    val context = LocalContext.current
    val job = settled?.let { SourceSaves.jobFor(sourceId, it.id) }
    val work by remember(job) {
        if (job == null) flowOf(null) else WorkManager.getInstance(context).getWorkInfoByIdFlow(job)
    }.collectAsState(null)
    val saving = job != null && work?.state?.isFinished != true
    val saved = work?.state == WorkInfo.State.SUCCEEDED
    // Why it failed, for as long as you are still looking at the thing it was for. The
    // notification says it too, for when you are not.
    LaunchedEffect(work?.state) {
        if (work?.state == WorkInfo.State.FAILED) Toast.makeText(context, work?.outputData?.getString(ImportWorker.KEY_WHY) ?: "Couldn't save that", Toast.LENGTH_LONG).show()
    }

    LaunchedEffect(settled?.id) { zoomed = false }
    val player = rememberRemotePlayer(repo, sourceId, settled)
    // Hoisted like the player, and for the same reason: its page scrubber lives in the
    // chrome, which is drawn over the feed and so can't reach into a page's own state.
    val comic = rememberRemoteComicReader(repo, sourceId, settled)

    // The chrome takes itself away over a playing video; touching it puts the wait back.
    var poke by remember { mutableIntStateOf(0) }
    // True while the up-next strip is being scrubbed; the chrome must not auto-hide then.
    var browsingUpNext by remember { mutableStateOf(false) }
    LaunchedEffect(isLandscape) { if (isLandscape) browsingUpNext = false }
    val playing = playingState(player)
    ChromeAutoHide(active = chrome && playing && !browsingUpNext, poke = poke) { chrome = false }

    // The thread whose comments are open over the viewer, if any.
    var commentsFor by remember { mutableStateOf<SourceItem?>(null) }

    // Android back leaves the viewer, matching the chrome's X. If a comments sheet is
    // open over it, back closes that first — one step at a time, rather than dropping
    // straight out of the browse.
    BackHandler {
        if (commentsFor != null) commentsFor = null else onClose()
    }

    commentsFor?.let { item ->
        CommentsSheet(
            repo = repo,
            sourceId = sourceId,
            item = item,
            onDismiss = { commentsFor = null },
            // A file in the thread is a file in this feed — the ids are the same ones —
            // so "open that video" is just a jump to its page. A post whose file isn't
            // in the feed (it 404'd, or the page hasn't loaded) leaves us where we are,
            // which beats swiping the reader to something arbitrary.
            onOpen = { c ->
                val at = items.indexOfFirst { it.id == c.itemId }
                if (at >= 0) {
                    chrome = true
                    scope.launch { feed.scrollToPage(at) }
                }
            },
        )
    }

    Box(Modifier.fillMaxSize().background(Color.Black)) {
        VerticalPager(
            state = feed,
            modifier = Modifier.fillMaxSize(),
            beyondViewportPageCount = 1,
            userScrollEnabled = !zoomed,
        ) { page ->
            RemotePage(
                repo = repo,
                item = items[page],
                active = feed.settledPage == page,
                player = player,
                comic = comic,
                onToggleChrome = { chrome = !chrome },
                onZoomed = { zoomed = it },
            )
        }

        if (chrome && settled != null) {
            Column(Modifier.fillMaxSize()) {
                ViewerTop(settled.title, "${feed.currentPage + 1} of ${items.size}") {
                    // On 4chan the picture is half the post; the thread is the other half.
                    if (settled.hasComments) IconButton(onClick = { commentsFor = settled }) {
                        Icon(Icons.AutoMirrored.Filled.Comment, contentDescription = "Read the comments")
                    }
                    IconButton(onClick = onClose) { Icon(Icons.Filled.Close, "Close") }
                }

                Box(Modifier.weight(1f))

                ViewerDock {
                    var next by remember { mutableStateOf(repo.prefs.viewerUpNext) }
                    val strip = !isLandscape && settled.kind == "video"
                    if (strip && next) {
                        val videoItems = items.mapIndexedNotNull { index, item ->
                            if (item.kind == "video") index to item else null
                        }
                        UpNextStrip(
                            repo = repo,
                            items = videoItems.map { (_, it) ->
                                StripItem(key = it.id, title = it.title, thumbUrl = repo.sourceStreamUrl(it.thumbUrl), isVideo = true)
                            },
                            current = videoItems.indexOfFirst { it.first == feed.settledPage },
                            onPick = { at -> poke++; scope.launch { feed.scrollToPage(videoItems[at].first) } },
                            onBrowsing = { browsingUpNext = it; if (!it) poke++ },
                        )
                    }
                    // Saving is the one thing this viewer is for, so it keeps its word where
                    // there is the room, and is an arrow at the end of a player's row.
                    val save = {
                        SourceSaves.save(context, sourceId, settled)
                        onMessage(if (settled.kind == "comic") "Saving the comic. You can close it; it carries on." else "Saving to your library")
                    }
                    val trailing: @Composable () -> Unit = {
                        if (strip) BarIcon(
                            Icons.Filled.ViewCarousel, if (next) "Hide what's next" else "Show what's next",
                            { next = !next; repo.prefs.viewerUpNext = next; poke++ }, on = next,
                        )
                        if (saving) Box(Modifier.size(44.dp), Alignment.Center) {
                            CircularProgressIndicator(Modifier.size(20.dp), color = LocalContentColor.current, strokeWidth = 2.dp)
                        } else BarIcon(
                            if (saved) Icons.Filled.Check else Icons.Filled.Download, if (saved) "In your library" else "Save to your library",
                            { poke++; save() }, on = !saved, enabled = !saved,
                        )
                    }
                    when {
                        // The same transport the library's viewer has, and the only one on
                        // screen: the player itself draws no controller (see RemoteVideo).
                        settled.kind == "video" && player != null -> VideoControls(player, trailing) { poke++ }
                        // And the same scrubber for a comic, so a browsed one can be jumped
                        // through instead of scrolled from the top.
                        settled.kind == "comic" && comic != null && comic.readable -> ComicScrubber(
                            place = comic.place,
                            pageCount = comic.pageCount,
                            rtl = comic.rtl,
                            stateKey = comic.item.id,
                            onToggleRtl = { comic.setRtl(!comic.rtl) },
                            trailing = trailing,
                        )
                        else -> DockRow {
                            Text(
                                settled.kind.replaceFirstChar { it.uppercase() } + (if (settled.width > 0) "  ${settled.width}×${settled.height}" else ""),
                                style = MaterialTheme.typography.bodyMedium,
                                modifier = Modifier.weight(1f).align(Alignment.CenterVertically).padding(start = 8.dp),
                            )
                            DockGo(
                                when { saved -> "In your library"; saving -> "Saving…"; else -> "Save" },
                                save,
                                icon = if (saved) Icons.Filled.Check else Icons.Filled.Download,
                                enabled = !saving && !saved,
                                strong = !saved,
                            )
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun RemotePage(
    repo: Repository,
    item: SourceItem,
    active: Boolean,
    player: ExoPlayer?,
    comic: RemoteComicReader?,
    onToggleChrome: () -> Unit,
    onZoomed: (Boolean) -> Unit,
) {
    when {
        // Only the settled comic gets the hoisted reader (its pager is what the chrome's
        // scrubber drives); a neighbour the pager keeps warm shows its cover instead.
        item.kind == "comic" && active && comic != null && comic.item.id == item.id ->
            RemoteComicPages(repo, comic, onToggleChrome, onZoomed)
        item.kind == "comic" -> ZoomableRemoteImage(repo, item.thumbUrl, item.title, onToggleChrome)
        // Only the settled page gets the player; the neighbours the pager keeps warm
        // show their thumbnail, so swiping never leaves a video running behind you.
        item.kind == "video" && active && player != null -> RemoteVideo(player, onToggleChrome)
        else -> ZoomableRemoteImage(
            repo = repo,
            url = item.mediaUrl.ifEmpty { item.thumbUrl },
            contentDescription = item.title,
            onTap = onToggleChrome,
        )
    }
}

/**
 * The open remote comic: its resolved page URLs and the place in it the chrome's scrubber
 * drives. Hoisted out of [RemoteComicPages] so the scrubber can reach it, mirroring the
 * library viewer's ComicReader.
 */
private class RemoteComicReader(
    val item: SourceItem,
    val pages: List<String>?,
    val error: String?,
    val place: ComicPlace,
    val rtl: Boolean,
    val setRtl: (Boolean) -> Unit,
) {
    val readable: Boolean get() = pages?.isNotEmpty() == true
    val pageCount: Int get() = pages?.size ?: 0
}

/** Resolves [item]'s pages through the server and holds the reader state. Null for non-comics. */
@Composable
private fun rememberRemoteComicReader(repo: Repository, sourceId: String, item: SourceItem?): RemoteComicReader? {
    if (item == null || item.kind != "comic") return null

    var pages by remember(item.id) { mutableStateOf<List<String>?>(null) }
    var error by remember(item.id) { mutableStateOf<String?>(null) }
    var rtl by remember { mutableStateOf(repo.prefs.comicRtl) }

    LaunchedEffect(item.id) {
        runCatching { repo.api.sourcePages(sourceId, item.id).pages }
            .onSuccess { pages = it }
            .onFailure { error = it.serverMessage("Couldn't open that gallery") }
    }

    // It has to exist before the pages land (it's what the reader renders into), so it
    // starts empty and the count fills in underneath it.
    val place = rememberComicPlace(repo, item.id, pages?.size ?: 0)

    return RemoteComicReader(
        item = item,
        pages = pages,
        error = error,
        place = place,
        rtl = rtl,
        setRtl = { rtl = it; repo.prefs.comicRtl = it },
    )
}

/** A remote comic, read in place: the server resolves its pages, we stream them. */
@Composable
private fun RemoteComicPages(repo: Repository, comic: RemoteComicReader, onToggleChrome: () -> Unit, onZoomed: (Boolean) -> Unit) {
    val loaded = comic.pages
    LaunchedEffect(loaded, comic.place.page) {
        val pages = loaded ?: return@LaunchedEffect
        val from = comic.place.page + 1
        repo.prefetchImages(pages.drop(from).take(4).map(repo::sourceStreamUrl))
    }
    when {
        comic.error != null -> Box(Modifier.fillMaxSize(), Alignment.Center) {
            Text(comic.error ?: "", color = Color.White)
        }
        loaded == null -> Box(Modifier.fillMaxSize(), Alignment.Center) {
            CircularProgressIndicator(color = Color.White)
        }
        comic.place.running -> ComicRun(repo, comic.place, loaded.size, { repo.sourceStreamUrl(loaded[it]) }, onToggleChrome, onZoomed)
        else -> androidx.compose.runtime.CompositionLocalProvider(
            androidx.compose.ui.platform.LocalLayoutDirection provides
                if (comic.rtl) androidx.compose.ui.unit.LayoutDirection.Rtl
                else androidx.compose.ui.unit.LayoutDirection.Ltr,
        ) {
            HorizontalPager(
                state = comic.place.pager,
                modifier = Modifier.fillMaxSize(),
                // Keep two pages either side warm rather than one. A remote page is a
                // round trip to the origin through our proxy, so a reader that only holds
                // the neighbour stalls on every *other* turn once you get going.
                beyondViewportPageCount = 2,
            ) { page ->
                ZoomableRemoteImage(
                    repo = repo,
                    url = loaded[page],
                    contentDescription = "Page ${page + 1}",
                    onTap = onToggleChrome,
                )
            }
        }
    }
}

@Composable
private fun ZoomableRemoteImage(repo: Repository, url: String, contentDescription: String?, onTap: () -> Unit) {
    var loading by remember(url) { mutableStateOf(true) }
    Box(
        Modifier.fillMaxSize().pointerInput(url) { detectTapGestures { onTap() } },
        Alignment.Center,
    ) {
        AsyncImage(
            model = ImageRequest.Builder(LocalContext.current)
                .data(repo.sourceStreamUrl(url)).crossfade(true).build(),
            imageLoader = repo.imageLoader,
            contentDescription = contentDescription,
            contentScale = androidx.compose.ui.layout.ContentScale.Fit,
            onLoading = { loading = true },
            onSuccess = { loading = false },
            onError = { loading = false },
            modifier = Modifier.fillMaxSize(),
        )
        if (loading) CircularProgressIndicator(color = Color.White)
    }
}

/**
 * The player for the settled item, or null when that item isn't a video. Rebuilt on
 * every item change and released with it, so at most one player exists at a time.
 */
@androidx.annotation.OptIn(UnstableApi::class)
@Composable
private fun rememberRemotePlayer(repo: Repository, sourceId: String, item: SourceItem?): ExoPlayer? {
    val context = LocalContext.current
    val prefs = repo.prefs
    val url = item?.takeIf { it.kind == "video" }?.mediaUrl?.takeIf { it.isNotEmpty() }

    val player = remember(sourceId, url) {
        if (url == null) return@remember null
        // The stream goes through our own server, so it needs our bearer token — the
        // origin never sees the phone.
        val http = DefaultHttpDataSource.Factory().apply {
            prefs.token?.let { setDefaultRequestProperties(mapOf("Authorization" to "Bearer $it")) }
            // Resolving a stable Hanime page URL and opening its remote MP4 can take
            // longer than Media3's short defaults on a mobile connection.
            setConnectTimeoutMs(15_000)
            setReadTimeoutMs(120_000)
        }
        val mediaItem = MediaItem.Builder()
            .setUri(repo.sourceStreamUrl(url))
            // The proxy URL has no extension. Hanime guarantees a guest MP4, so tell
            // Media3 what it is instead of asking it to infer a container from /stream.
            .apply { if (sourceId == "hanime") setMimeType(MimeTypes.VIDEO_MP4) }
            .build()
        ExoPlayer.Builder(context)
            .setMediaSourceFactory(DefaultMediaSourceFactory(http))
            .build().apply {
                setMediaItem(mediaItem)
                repeatMode = if (prefs.videoLoop) Player.REPEAT_MODE_ONE else Player.REPEAT_MODE_OFF
                volume = if (prefs.videoMuted) 0f else 1f
                prepare()
                playWhenReady = prefs.videoAutoplay
            }
    }
    // Nothing about a browsed video is worth keeping once you've swiped past it.
    DisposableEffect(player) {
        onDispose { player?.run { stop(); clearMediaItems(); release() } }
    }
    return player
}

@androidx.annotation.OptIn(UnstableApi::class)
@Composable
private fun RemoteVideo(player: ExoPlayer, onToggleChrome: () -> Unit) {
    var loading by remember(player) {
        mutableStateOf(player.playbackState == Player.STATE_IDLE || player.playbackState == Player.STATE_BUFFERING)
    }
    // Why it failed, in the server's words when it gave some; null while it's fine.
    var failure by remember(player) { mutableStateOf<String?>(null) }
    DisposableEffect(player) {
        val listener = object : Player.Listener {
            override fun onPlaybackStateChanged(state: Int) {
                loading = state == Player.STATE_IDLE || state == Player.STATE_BUFFERING
                if (state == Player.STATE_READY) failure = null
            }

            override fun onPlayerError(error: PlaybackException) {
                loading = false
                failure = playbackFailure(error)
            }
        }
        player.addListener(listener)
        onDispose { player.removeListener(listener) }
    }
    Box(Modifier.fillMaxSize().pointerInput(player) { detectTapGestures { onToggleChrome() } }) {
        AndroidView(
            factory = { ctx ->
                PlayerView(ctx).apply {
                    this.player = player
                    // The chrome's own controls drive this. media3's controller would
                    // draw a second seek bar along the bottom of the video, under the
                    // chrome's carousel and fighting it for the same touches.
                    useController = false
                    setBackgroundColor(android.graphics.Color.BLACK)
                }
            },
            modifier = Modifier.fillMaxSize(),
        )
        when {
            failure != null -> Column(
                Modifier.align(Alignment.Center).padding(horizontal = 32.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
            ) {
                Text(
                    failure ?: "",
                    color = Color.White,
                    textAlign = androidx.compose.ui.text.style.TextAlign.Center,
                )
                Button(
                    onClick = {
                        failure = null
                        loading = true
                        player.prepare()
                        player.play()
                    },
                    modifier = Modifier.padding(top = 12.dp),
                ) { Text("Retry") }
            }
            loading -> CircularProgressIndicator(color = Color.White, modifier = Modifier.align(Alignment.Center))
        }
    }
}

/**
 * What to say when a browsed video won't play.
 *
 * The stream comes through our own server, and when the origin refuses it the server
 * says why in the body of its 502 — "4chan is limiting downloads from this server for
 * now. Try again in about 30 minutes", "Hanime only offers this to signed-in members".
 * ExoPlayer keeps that body on the exception, so the sentence can be shown instead of
 * a bare "couldn't load", which read as the app being broken when it was a site's limit.
 */
@androidx.annotation.OptIn(UnstableApi::class)
private fun playbackFailure(error: PlaybackException): String {
    var cause: Throwable? = error
    while (cause != null) {
        if (cause is HttpDataSource.InvalidResponseCodeException) {
            return errorSentence(cause.responseBody.decodeToString())
                ?: "Couldn't load this video (the server said ${cause.responseCode})"
        }
        cause = cause.cause
    }
    return "Couldn't load this video"
}
