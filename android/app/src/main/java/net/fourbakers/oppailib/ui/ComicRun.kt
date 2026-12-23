package net.fourbakers.oppailib.ui

import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.foundation.gestures.calculatePan
import androidx.compose.foundation.gestures.calculateZoom
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyListState
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.pager.PagerState
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.SwapHoriz
import androidx.compose.material.icons.filled.ViewCarousel
import androidx.compose.material.icons.filled.ViewDay
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Slider
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.pointer.PointerEventPass
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.input.pointer.positionChanged
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import coil.compose.AsyncImage
import coil.request.ImageRequest
import coil.size.Dimension
import coil.size.Size
import kotlinx.coroutines.launch
import net.fourbakers.oppailib.data.Repository

/*
 * A comic as one long page: every page of it down the screen, one under the next, so that
 * reading on is the scroll it is on the web and the next page is there before it is asked
 * for. Shared by the library's reader and Browse's, which differ only in where the pages
 * come from. Turning them one at a time is still a button away, for a book that is read
 * right to left.
 */

/** Where you are in a comic, in whichever of the two ways it is being read. */
internal class ComicPlace(
    val pager: PagerState,
    val list: LazyListState,
    private val repo: Repository,
    private val count: () -> Int,
) {
    /** All the pages in one scroll, rather than turned one at a time. */
    var running by mutableStateOf(repo.prefs.comicRunning)
        private set

    /** The page being read, from 0. */
    val page: Int by derivedStateOf { if (running) list.readingPage() else pager.currentPage }

    /** Whether it has come to rest, rather than being on its way past. */
    val moving: Boolean get() = if (running) list.isScrollInProgress else pager.isScrollInProgress

    suspend fun goTo(page: Int) {
        if (count() <= 0) return
        val at = page.coerceIn(0, count() - 1)
        if (running) list.scrollToItem(at) else pager.scrollToPage(at)
    }

    /** Changes how it is read, keeping the page. The other layout is not on screen, and a
     *  list or a pager that is not composed only takes a position to start from. */
    fun turnTo(on: Boolean) {
        if (on == running) return
        val at = page
        if (on) list.requestScrollToItem(at) else pager.requestScrollToPage(at)
        running = on
        repo.prefs.comicRunning = on
    }

    /** The page across the middle of the screen; the last one once there is no more to
     *  scroll, since a short last page never gets as far as the middle. */
    private fun LazyListState.readingPage(): Int {
        val seen = layoutInfo.visibleItemsInfo
        if (seen.isEmpty()) return firstVisibleItemIndex
        if (!canScrollForward && canScrollBackward) return seen.last().index
        val middle = (layoutInfo.viewportStartOffset + layoutInfo.viewportEndOffset) / 2
        return seen.lastOrNull { it.offset <= middle }?.index ?: firstVisibleItemIndex
    }
}

/** The place in the comic [id], which may not have been opened yet: [count] fills in. */
@Composable
internal fun rememberComicPlace(repo: Repository, id: Any, count: Int): ComicPlace {
    val pages by rememberUpdatedState(count)
    return key(id) {
        val pager = rememberPagerState(initialPage = 0) { pages }
        val list = rememberLazyListState()
        remember { ComicPlace(pager, list, repo) { pages } }
    }
}

private const val PAGE_RATIO = 0.7f
private const val RUN_MAX_SCALE = 4f
private const val RUN_ZOOMED = 1.01f

/** Every page of a comic, down the screen. [url] is where page n is, counting from 0. */
@Composable
internal fun ComicRun(
    repo: Repository,
    place: ComicPlace,
    pageCount: Int,
    url: (Int) -> String,
    onTap: () -> Unit,
    onZoomed: (Boolean) -> Unit = {},
) {
    val context = LocalContext.current
    // A page has no height until it has been read; until then it takes the height of the
    // ones that have, which is right for nearly every book and keeps the scroll steady.
    val ratios = remember(place) { mutableStateMapOf<Int, Float>() }
    var typical by remember(place) { mutableFloatStateOf(PAGE_RATIO) }
    var scale by remember(place) { mutableFloatStateOf(1f) }
    var offset by remember(place) { mutableStateOf(Offset.Zero) }
    val zoomed = scale > RUN_ZOOMED
    LaunchedEffect(zoomed) { onZoomed(zoomed) }

    BoxWithConstraints(Modifier.fillMaxSize(), Alignment.TopCenter) {
        // A tablet reads a page at the width of a page, not of the tablet.
        val across = minOf(maxWidth, 760.dp)
        val pixels = with(LocalDensity.current) { across.roundToPx() }
        LazyColumn(
            state = place.list,
            userScrollEnabled = !zoomed,
            modifier = Modifier.fillMaxSize()
                .pointerInput(place) {
                    detectTapGestures(
                        onTap = { onTap() },
                        onDoubleTap = { at ->
                            if (scale > RUN_ZOOMED) { scale = 1f; offset = Offset.Zero } else {
                                scale = 2f
                                offset = Offset(size.width / 2f - at.x, size.height / 2f - at.y)
                            }
                        },
                    )
                }
                // Ahead of the list, which would otherwise have taken the first finger's
                // drag for a scroll before the second one landed.
                .pointerInput(place) {
                    awaitEachGesture {
                        awaitFirstDown(requireUnconsumed = false, pass = PointerEventPass.Initial)
                        do {
                            val event = awaitPointerEvent(PointerEventPass.Initial)
                            val pinching = event.changes.count { it.pressed } > 1
                            if (!pinching && scale <= RUN_ZOOMED) continue // the list's to scroll
                            val next = (scale * event.calculateZoom()).coerceIn(1f, RUN_MAX_SCALE)
                            scale = next
                            if (next <= RUN_ZOOMED) offset = Offset.Zero else {
                                val x = size.width * (next - 1f) / 2f
                                val y = size.height * (next - 1f) / 2f
                                val want = offset + event.calculatePan()
                                offset = Offset(want.x.coerceIn(-x, x), want.y.coerceIn(-y, y))
                                // Past the edge of what is enlarged, the book itself moves.
                                val over = want.y - offset.y
                                if (over != 0f) place.list.dispatchRawDelta(-over / next)
                            }
                            event.changes.forEach { if (it.positionChanged()) it.consume() }
                        } while (event.changes.any { it.pressed })
                    }
                }
                .graphicsLayer {
                    scaleX = scale
                    scaleY = scale
                    translationX = offset.x
                    translationY = offset.y
                },
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(2.dp),
        ) {
            items(pageCount, key = { it }) { n ->
                Box(Modifier.widthIn(max = across).fillMaxWidth().aspectRatio(ratios[n] ?: typical), Alignment.Center) {
                    if (ratios[n] == null) Text("${n + 1}", color = Color.White.copy(alpha = 0.4f), style = MaterialTheme.typography.titleLarge)
                    AsyncImage(
                        // Read at the width it is drawn and whatever height that makes: asked
                        // for at the size of the space it starts in, a webtoon's strip came
                        // back a few hundred pixels tall and was stretched to the screen.
                        model = remember(n, pixels) {
                            ImageRequest.Builder(context).data(url(n)).size(Size(pixels, Dimension.Undefined)).crossfade(true).build()
                        },
                        imageLoader = repo.imageLoader,
                        contentDescription = "Page ${n + 1}",
                        contentScale = ContentScale.FillWidth,
                        onSuccess = { s ->
                            val d = s.result.drawable
                            if (d.intrinsicWidth > 0 && d.intrinsicHeight > 0) {
                                val r = d.intrinsicWidth.toFloat() / d.intrinsicHeight
                                if (ratios.isEmpty()) typical = r
                                ratios[n] = r
                            }
                        },
                        modifier = Modifier.fillMaxSize(),
                    )
                }
            }
        }
    }
}

/**
 * The book as a bar: the page you are on, a slider that maps onto the whole run of them,
 * how it is read, and which way when it is turned. The one place the page scrubber lives:
 * the library's reader and Browse's both hand it their [place]. [stateKey] resets the drag
 * in flight when the open book changes underneath it.
 */
@Composable
internal fun ComicScrubber(
    place: ComicPlace,
    pageCount: Int,
    rtl: Boolean,
    stateKey: Any,
    onToggleRtl: () -> Unit,
    trailing: @Composable () -> Unit = {},
) {
    if (pageCount <= 0) return
    val scope = rememberCoroutineScope()
    var scrub by remember(stateKey) { mutableStateOf<Float?>(null) }
    val page = scrub ?: place.page.toFloat()
    val turning = !place.running

    Row(Modifier.fillMaxWidth().padding(start = 8.dp), verticalAlignment = Alignment.CenterVertically) {
        Text("${page.toInt() + 1} / $pageCount", style = MaterialTheme.typography.labelMedium)
        // The slider is a spatial map of the book, so it has to run the same way the pages
        // do; otherwise dragging right would walk you backwards.
        CompositionLocalProvider(LocalLayoutDirection provides if (rtl && turning) LayoutDirection.Rtl else LayoutDirection.Ltr) {
            // Continuous, not stepped: a long book would otherwise draw a tick per page.
            Slider(
                value = page,
                onValueChange = { scrub = it },
                onValueChangeFinished = {
                    scrub?.let { target -> scope.launch { place.goTo(target.toInt()) } }
                    scrub = null
                },
                valueRange = 0f..(pageCount - 1).coerceAtLeast(1).toFloat(),
                colors = dockSlider(),
                modifier = Modifier.weight(1f).height(36.dp).padding(horizontal = 10.dp),
            )
        }
        if (turning) BarIcon(Icons.Filled.SwapHoriz, if (rtl) "Read left to right" else "Read right to left", onToggleRtl, on = rtl)
        BarIcon(
            if (turning) Icons.Filled.ViewDay else Icons.Filled.ViewCarousel,
            if (turning) "All the pages in one scroll" else "Turn one page at a time",
            { place.turnTo(turning) },
        )
        trailing()
    }
}
