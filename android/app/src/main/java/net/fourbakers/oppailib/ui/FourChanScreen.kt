package net.fourbakers.oppailib.ui

import android.content.Intent
import android.net.Uri
import android.widget.Toast
import androidx.activity.compose.BackHandler
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyListState
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.lazy.staggeredgrid.LazyStaggeredGridState
import androidx.compose.foundation.lazy.staggeredgrid.LazyVerticalStaggeredGrid
import androidx.compose.foundation.lazy.staggeredgrid.StaggeredGridCells
import androidx.compose.foundation.lazy.staggeredgrid.StaggeredGridItemSpan
import androidx.compose.foundation.lazy.staggeredgrid.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.automirrored.filled.OpenInNew
import androidx.compose.material.icons.filled.Download
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableLongStateOf
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.runtime.withFrameNanos
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import coil.compose.AsyncImage
import coil.request.ImageRequest
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.async
import kotlinx.coroutines.coroutineScope
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import net.fourbakers.oppailib.data.Repository
import net.fourbakers.oppailib.data.SourceComment
import net.fourbakers.oppailib.data.SourceFeed
import net.fourbakers.oppailib.data.SourceItem
import net.fourbakers.oppailib.data.SourceSaveRequest
import net.fourbakers.oppailib.data.serverMessage
import net.fourbakers.oppailib.work.ImportWorker

/** The id the server gives 4chan among its sources. */
internal const val CHAN = "4chan"

/** A board as it was left: its threads, what was being looked for, and how far down it. */
internal class ChanBoard(val id: String) {
    var threads by mutableStateOf<List<SourceItem>>(emptyList())
    var words by mutableStateOf("")
    var error by mutableStateOf<String?>(null)
    /** Asked for and not yet here. It stays true when the screen goes away part way, so
     *  coming back asks again rather than finding a board that never loaded. */
    var wanted by mutableStateOf(true)
    val grid = LazyStaggeredGridState()
}

internal enum class ChanFiles(val label: String) { ALL("All"), PICTURES("Pictures"), VIDEOS("Videos") }

/** An open thread, both halves of it. */
internal class ChanThread(opened: SourceItem) {
    var item by mutableStateOf(opened)
    val id = opened.feedId
    val board = id.substringBefore(':')
    var files by mutableStateOf<List<SourceItem>>(emptyList())
    var posts by mutableStateOf<List<SourceComment>>(emptyList())
    var words by mutableStateOf("")
    var error by mutableStateOf<String?>(null)
    var wanted by mutableStateOf(true)
    var reading by mutableStateOf(false)
    var kinds by mutableStateOf(ChanFiles.ALL)
    /** The post just gone to, lit for a moment so it can be found among the others. */
    var lit by mutableLongStateOf(0)
    val wall = LazyListState()
    val list = LazyListState()
}

/**
 * Where you were on 4chan, for as long as this process lives: outside composition for the
 * reason [BrowseMemory] is, and in memory only for the reason it is.
 */
internal object ChanMemory {
    private const val MAX_BOARDS = 6
    private val boards = object : LinkedHashMap<String, ChanBoard>(0, .75f, true) {
        override fun removeEldestEntry(eldest: Map.Entry<String, ChanBoard>) = size > MAX_BOARDS
    }
    var sort by mutableStateOf(ChanSort.ACTIVE)
    var thread by mutableStateOf<ChanThread?>(null)
    /** How many answers each thread had when it was last opened, which is what "12 new" is
     *  counted from. */
    val read = mutableStateMapOf<String, Int>()

    @Synchronized
    fun board(id: String): ChanBoard = boards.getOrPut(id) { ChanBoard(id) }

    @Synchronized
    fun clear() {
        boards.clear()
        read.clear()
        thread = null
    }
}

/**
 * 4chan, as a board and its threads rather than as a grid of files; the web's
 * `views/fourchan.ts`, for a phone.
 *
 * A board is its whole catalogue at once, each thread a card with its picture whole and how
 * it opens. A thread is its files on a wall and its posts, side by side where there is room
 * and one tap apart where there is not. It was the grid every other site gets: cropped
 * tiles, and the conversation under a sheet reached by a sideways drag nobody found.
 *
 * [top] is the row of sites across the top, given what a tap on the site you are already on
 * should do, and [pins] the pinned feeds.
 */
@Composable
internal fun FourChanScreen(
    repo: Repository,
    boards: List<SourceFeed>,
    board: String,
    onBoard: (String) -> Unit,
    top: @Composable (again: () -> Unit) -> Unit,
    pins: @Composable () -> Unit,
    snackbar: SnackbarHostState,
    onBack: () -> Unit,
) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val at = remember(board) { ChanMemory.board(board) }
    val thread = ChanMemory.thread?.takeIf { it.board == board }
    // The files being gone through full screen, and the one it was opened on.
    var viewing by remember { mutableStateOf<Pair<List<SourceItem>, Int>?>(null) }

    LaunchedEffect(at, at.wanted) {
        if (!at.wanted) return@LaunchedEffect
        at.error = null
        try {
            at.threads = repo.api.browseSource(id = CHAN, feed = board).items.distinctBy { it.id }
        } catch (e: CancellationException) {
            throw e
        } catch (e: Exception) {
            at.error = e.serverMessage("Couldn't load /$board/")
        }
        at.wanted = false
    }

    LaunchedEffect(thread, thread?.wanted) {
        if (thread == null || !thread.wanted) return@LaunchedEffect
        thread.error = null
        // Two readings of one page: its files, and its posts. Either is worth having alone.
        coroutineScope {
            var failed: Exception? = null
            var landed = 0
            suspend fun part(load: suspend () -> Unit) = try {
                load()
                landed++
            } catch (e: CancellationException) {
                throw e
            } catch (e: Exception) {
                failed = e
            }
            val files = async { part { thread.files = repo.api.browseSource(id = CHAN, feed = thread.id).items.distinctBy { it.id } } }
            val posts = async {
                part {
                    thread.posts = repo.api.sourceComments(CHAN, thread.id).comments.distinctBy { it.no }
                    ChanMemory.read[thread.id] = thread.posts.size - 1
                    // Come at by its address, it has had no name until now.
                    val op = thread.posts.firstOrNull()
                    if (op != null && thread.item.posted == 0L) {
                        val name = op.subject.ifBlank { op.text.lineSequence().first().take(120) }.ifBlank { thread.item.title }
                        thread.item = thread.item.copy(title = name, posted = op.time)
                    }
                }
            }
            files.await()
            posts.await()
            if (landed == 0) thread.error = failed?.serverMessage("Couldn't load that thread")
        }
        thread.wanted = false
    }

    BackHandler { if (thread != null) ChanMemory.thread = null else onBack() }

    viewing?.let { (files, start) ->
        RemoteViewerScreen(
            repo = repo,
            sourceId = CHAN,
            items = files,
            startIndex = start,
            onClose = { viewing = null },
            onMessage = { Toast.makeText(context, it, Toast.LENGTH_SHORT).show() },
        )
        return
    }

    /** Goes to a place typed or pasted into the box. */
    fun go(place: ChanPlace) {
        ChanMemory.board(place.board).words = ""
        at.words = ""
        thread?.words = ""
        ChanMemory.thread = place.thread?.let { no ->
            val id = "${place.board}:t$no"
            ChanThread(
                SourceItem(
                    id = id, feedId = id, threadId = id, kind = "thread", postNo = no, title = "/${place.board}/ $no",
                    pageUrl = "https://boards.4chan.org/${place.board}/thread/$no",
                ),
            )
        }
        if (place.board != board) onBoard(place.board)
    }

    Scaffold(
        topBar = {
            if (thread == null) Column {
                top { scope.launch { at.grid.animateScrollToItem(0) } }
                BoardRow(boards, board) { id ->
                    if (id == board) scope.launch { at.grid.animateScrollToItem(0) } else onBoard(id)
                }
            } else PageTop(
                thread.item.title.ifBlank { "Thread" },
                navigation = {
                    IconButton(onClick = { ChanMemory.thread = null }) {
                        Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = "Back to /$board/")
                    }
                },
            ) {
                IconButton(onClick = { thread.wanted = true }, enabled = !thread.wanted) { Icon(Icons.Filled.Refresh, "Load the thread again") }
                if (thread.item.pageUrl.isNotEmpty()) IconButton(onClick = {
                    runCatching { context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(thread.item.pageUrl))) }
                }) { Icon(Icons.AutoMirrored.Filled.OpenInNew, "Open on 4chan") }
            }
        },
        bottomBar = {
            Dock(row = {
                DockRow {
                    if (thread != null) {
                        FindField(thread.words, "Search this thread", Modifier.weight(1f)) { thread.words = it }
                        // A worker's job and not this screen's: the server pulls every
                        // picture with a delay between them, which for a long thread is
                        // minutes.
                        DockGo("Save", {
                            ImportWorker.saveFromSource(
                                context,
                                sourceId = CHAN,
                                req = SourceSaveRequest(
                                    itemId = thread.id,
                                    pageUrl = thread.item.pageUrl.ifEmpty { null },
                                    title = thread.item.title.ifEmpty { null },
                                    kind = "comic",
                                    tags = thread.item.tags,
                                ),
                                label = thread.item.title.ifEmpty { "Thread" },
                            )
                            scope.launch { snackbar.showSnackbar("Saving its pictures as a comic, in the background") }
                        }, icon = Icons.Filled.Download, enabled = thread.files.any { it.kind != "video" })
                    } else {
                        val place = remember(at.words) { parsePlace(at.words, boards.map { it.id }) }
                        FindField(at.words, "Search /$board/, or paste a link", Modifier.weight(1f), place?.let { p -> { go(p) } }) { at.words = it }
                        if (place != null) DockGo(if (place.thread != null) "Open thread" else "Open /${place.board}/", { go(place) })
                    }
                }
            })
        },
        snackbarHost = { SnackbarHost(snackbar) },
    ) { padding ->
        val bottom = padding.calculateBottomPadding()
        Box(Modifier.padding(top = padding.calculateTopPadding()).fillMaxSize()) {
            if (thread == null) BoardPage(repo, at, boards, bottom, pins) { ChanMemory.thread = ChanThread(it) }
            else ThreadPage(repo, thread, bottom) { files, start -> viewing = files to start }
        }
    }
}

/** The dock's box. It looks as you type, and the keyboard's own button only goes somewhere
 *  when what is typed is a place. */
@Composable
private fun FindField(value: String, hint: String, modifier: Modifier, onGo: (() -> Unit)? = null, onChange: (String) -> Unit) {
    val focus = LocalFocusManager.current
    DockField(
        value, onChange, hint, modifier, icon = Icons.Filled.Search, clearable = true,
        keyboardOptions = KeyboardOptions(
            capitalization = KeyboardCapitalization.None,
            autoCorrectEnabled = false,
            imeAction = if (onGo != null) ImeAction.Go else ImeAction.Search,
        ),
        onDone = { focus.clearFocus(); onGo?.invoke() },
    )
}

/** The boards by their own names, which is how anybody who wants one thinks of it. */
@Composable
private fun BoardRow(boards: List<SourceFeed>, board: String, onPick: (String) -> Unit) {
    val listed = boards.map { it.id }.let { if (board in it) it else it + board }
    val row = rememberLazyListState((listed.indexOf(board) - 1).coerceAtLeast(0))
    LaunchedEffect(board) {
        if (row.layoutInfo.visibleItemsInfo.none { it.key == board }) row.animateScrollToItem((listed.indexOf(board) - 1).coerceAtLeast(0))
    }
    LazyRow(
        Modifier.fillMaxWidth().background(MaterialTheme.colorScheme.background).padding(bottom = 8.dp),
        state = row,
        contentPadding = PaddingValues(horizontal = 12.dp),
        horizontalArrangement = Arrangement.spacedBy(6.dp),
    ) {
        items(listed, key = { it }) { id -> InkChip("/$id/", id == board, { onPick(id) }) }
    }
}

/** A word to press, underlined when it is the one in force. */
@Composable
private fun PickWord(label: String, on: Boolean, onClick: () -> Unit) {
    val c = MaterialTheme.colorScheme
    Box(
        Modifier.height(44.dp).clip(RoundedCornerShape(10.dp)).clickable(role = Role.RadioButton, onClick = onClick).padding(horizontal = 9.dp),
        Alignment.Center,
    ) {
        Text(
            label,
            style = MaterialTheme.typography.labelLarge,
            fontWeight = FontWeight.SemiBold,
            color = if (on) c.onSurface else c.onSurfaceVariant,
            textDecoration = if (on) TextDecoration.Underline else null,
            maxLines = 1,
        )
    }
}

@Composable
private fun BoardPage(repo: Repository, at: ChanBoard, boards: List<SourceFeed>, bottom: Dp, pins: @Composable () -> Unit, onOpen: (SourceItem) -> Unit) {
    val words = at.words.trim()
    val going = remember(words) { parsePlace(words) != null }
    val sort = ChanMemory.sort
    val shown = remember(at.threads, sort, words, going) {
        // An address is not something to look for: the board stays while it is typed.
        sortThreads(at.threads, sort).filter { words.isEmpty() || going || matches(words, it.title, it.text, it.postNo) }
    }
    val name = boards.firstOrNull { it.id == at.id }?.label?.replace(Regex("""^/\w+/\s*[—-]\s*"""), "") ?: "/${at.id}/"
    // A new order or a new search starts at its top; the board come back to does not.
    var settled by remember(at) { mutableStateOf(sort to words) }
    LaunchedEffect(sort, words) {
        if (settled != sort to words) {
            settled = sort to words
            at.grid.scrollToItem(0)
        }
    }

    LazyVerticalStaggeredGrid(
        columns = StaggeredGridCells.Adaptive(164.dp),
        state = at.grid,
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(start = 8.dp, end = 8.dp, bottom = bottom + 8.dp),
        horizontalArrangement = Arrangement.spacedBy(8.dp),
        verticalItemSpacing = 8.dp,
    ) {
        item(key = "head", span = StaggeredGridItemSpan.FullLine) {
            Column {
                pins()
                Row(Modifier.fillMaxWidth().padding(start = 8.dp), verticalAlignment = Alignment.CenterVertically) {
                    Column(Modifier.weight(1f)) {
                        Text(name, style = MaterialTheme.typography.titleLarge)
                        Text(
                            when {
                                at.threads.isEmpty() && at.wanted -> "Loading…"
                                at.threads.isEmpty() && at.error != null -> "Not loaded"
                                words.isNotEmpty() && !going -> "${counted(shown.size, "thread")} with “$words”"
                                else -> counted(shown.size, "thread")
                            },
                            style = MaterialTheme.typography.bodyMedium,
                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                        )
                    }
                    IconButton(onClick = { at.wanted = true }, enabled = !at.wanted) {
                        if (at.wanted && at.threads.isNotEmpty()) CircularProgressIndicator(Modifier.size(22.dp), strokeWidth = 2.dp)
                        else Icon(Icons.Filled.Refresh, "Load the board again")
                    }
                }
                InkChipRow(padding = PaddingValues(0.dp)) {
                    ChanSort.entries.forEach { s -> PickWord(s.label, s == sort) { ChanMemory.sort = s } }
                }
            }
        }
        if (shown.isEmpty()) item(key = "none", span = StaggeredGridItemSpan.FullLine) {
            val error = at.error
            when {
                at.wanted -> Box(Modifier.fillMaxWidth().padding(56.dp), Alignment.Center) { CircularProgressIndicator() }
                error != null -> EmptyNote(error, action = { TextButton(onClick = { at.wanted = true }) { Text("Try again") } })
                words.isNotEmpty() -> EmptyNote("No thread on /${at.id}/ mentions “$words”.")
                else -> EmptyNote("Nothing on this board.")
            }
        }
        items(shown, key = { it.id }) { ThreadCard(repo, it) { onOpen(it) } }
    }
}

/** A thread as its picture, whole, and how it opens. */
@Composable
private fun ThreadCard(repo: Repository, thread: SourceItem, onClick: () -> Unit) {
    val c = MaterialTheme.colorScheme
    val (title, text) = remember(thread) { threadWords(thread) }
    val before = ChanMemory.read[thread.id]
    val fresh = if (before == null) 0 else (thread.replies - before).coerceAtLeast(0)
    val done = before != null && fresh == 0
    Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(12.dp)).background(c.surfaceContainer).clickable(onClick = onClick)) {
        if (thread.thumbUrl.isNotEmpty()) SourcePicture(
            repo, thread.thumbUrl, null,
            // Its own shape, but a screenshot of a whole conversation stops at twice as tall.
            Modifier.fillMaxWidth().aspectRatio(tileRatio("image", thread.width, thread.height).coerceAtLeast(0.5f)),
        )
        Column(Modifier.padding(start = 11.dp, end = 11.dp, top = 9.dp, bottom = 10.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
            if (title.isNotEmpty()) Text(title, style = MaterialTheme.typography.titleMedium, color = if (done) c.onSurfaceVariant else c.onSurface)
            if (text.isNotEmpty()) PostText(text, color = if (title.isNotEmpty() || done) c.onSurfaceVariant else c.onSurface, maxLines = 5)
            Text(
                listOfNotNull(
                    if (fresh > 0) "$fresh new" else null,
                    counted(thread.replies, "reply", "replies"),
                    counted(thread.count, "file"),
                    ago(if (thread.active > 0) thread.active else thread.posted).ifEmpty { null },
                ).joinToString(" · "),
                style = MaterialTheme.typography.labelMedium,
                color = if (fresh > 0) c.primary else c.onSurfaceVariant,
            )
        }
    }
}

/** Any picture of the site's, by way of the server, which carries our auth and keeps the
 *  phone's own address from the site. */
@Composable
private fun SourcePicture(repo: Repository, url: String, label: String?, modifier: Modifier) = AsyncImage(
    model = ImageRequest.Builder(LocalContext.current).data(repo.sourceStreamUrl(url)).crossfade(true).build(),
    imageLoader = repo.imageLoader,
    contentDescription = label,
    contentScale = ContentScale.Fit,
    modifier = modifier.background(MaterialTheme.colorScheme.surfaceContainerHigh),
)

@Composable
private fun ThreadPage(repo: Repository, thread: ChanThread, bottom: Dp, onView: (List<SourceItem>, Int) -> Unit) {
    val scope = rememberCoroutineScope()
    val words = thread.words.trim()
    val files = remember(thread.files, thread.posts, thread.kinds, words) {
        val said = thread.posts.associate { it.no to it.text }
        thread.files.filter { f ->
            (thread.kinds == ChanFiles.ALL || (thread.kinds == ChanFiles.VIDEOS) == (f.kind == "video")) &&
                (words.isEmpty() || matches(words, f.title, f.postNo, said[f.postNo]))
        }
    }
    val posts = remember(thread.posts, words) {
        if (words.isEmpty()) thread.posts else thread.posts.filter { matches(words, it.no, it.name, it.subject, it.text) }
    }

    fun openPost(post: SourceComment) {
        val at = files.indexOfFirst { it.id == post.itemId }
        if (at >= 0) return onView(files, at)
        // Not on the wall as it is filtered, so the whole of it is gone through instead.
        val all = thread.files.indexOfFirst { it.id == post.itemId }
        if (all >= 0) return onView(thread.files, all)
        onView(
            listOf(
                SourceItem(
                    id = post.itemId, title = post.subject.ifEmpty { "No. ${post.no}" }, kind = post.kind.ifEmpty { "image" },
                    thumbUrl = post.thumbUrl, mediaUrl = post.mediaUrl, postNo = post.no, threadId = thread.id,
                ),
            ),
            0,
        )
    }

    fun goTo(no: Long) {
        val at = thread.posts.indexOfFirst { it.no == no }
        if (at < 0) return
        val filtered = thread.words.isNotEmpty()
        thread.words = ""
        thread.reading = true
        scope.launch {
            // The whole conversation has to be back in the list before its place in it means
            // anything.
            if (filtered) repeat(2) { withFrameNanos { } }
            thread.lit = no
            thread.list.animateScrollToItem(at)
            delay(2200)
            if (thread.lit == no) thread.lit = 0
        }
    }

    val error = thread.error
    if (error != null && thread.files.isEmpty() && thread.posts.isEmpty()) return Box(Modifier.fillMaxSize().padding(bottom = bottom), Alignment.Center) {
        EmptyNote(error, action = { TextButton(onClick = { thread.wanted = true }) { Text("Try again") } })
    }
    if (thread.files.isEmpty() && thread.posts.isEmpty()) return Box(Modifier.fillMaxSize().padding(bottom = bottom), Alignment.Center) { CircularProgressIndicator() }

    BoxWithConstraints(Modifier.fillMaxSize()) {
        val two = maxWidth >= 720.dp
        val postsWidth = (maxWidth * 0.38f).coerceAtMost(440.dp)
        val wallWidth = if (two) maxWidth - postsWidth - 8.dp else maxWidth
        Column(Modifier.fillMaxSize()) {
            val started = ago(thread.item.posted)
            Text(
                listOf("/${thread.board}/", if (started.isEmpty()) "" else if (started == "just now") "started just now" else "started $started ago")
                    .filter { it.isNotEmpty() }.joinToString(" · ") + if (two) " · ${counted(thread.files.size, "file")} · ${counted(thread.posts.size, "post")}" else "",
                style = MaterialTheme.typography.bodyMedium,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
                modifier = Modifier.padding(start = 16.dp, end = 16.dp, bottom = 8.dp),
            )
            if (!two) Row(Modifier.padding(start = 12.dp, end = 12.dp, bottom = 8.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                InkChip("Files", !thread.reading, { thread.reading = false }, count = "${thread.files.size}")
                InkChip("Posts", thread.reading, { thread.reading = true }, count = "${thread.posts.size}")
            }
            Row(Modifier.weight(1f), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                if (two || !thread.reading) FilesWall(repo, thread, files, words, wallWidth, bottom, Modifier.width(wallWidth)) { onView(files, it) }
                if (two || thread.reading) PostList(repo, thread, posts, words, bottom, Modifier.weight(1f), ::openPost, ::goTo)
            }
        }
    }
}

@Composable
private fun FilesWall(repo: Repository, thread: ChanThread, files: List<SourceItem>, words: String, width: Dp, bottom: Dp, modifier: Modifier, onOpen: (Int) -> Unit) {
    val across = width.value
    val rows = remember(files, across) { layoutWall(files.map { tileRatio(it.kind, it.width, it.height) }, across, rowTarget("m", across)) }
    val videos = thread.files.count { it.kind == "video" }
    LazyColumn(modifier, state = thread.wall, contentPadding = PaddingValues(bottom = bottom + 8.dp), verticalArrangement = Arrangement.spacedBy(WALL_GAP.dp)) {
        if (videos in 1 until thread.files.size) item(key = "kinds") {
            Row(Modifier.padding(start = 7.dp)) { ChanFiles.entries.forEach { k -> PickWord(k.label, k == thread.kinds) { thread.kinds = k } } }
        }
        if (files.isEmpty()) item(key = "none") { EmptyNote(if (words.isEmpty()) "No files in this thread." else "No file here matches “$words”.") }
        items(rows, key = { files[it.start].id }) { row ->
            WallRowOf(row, { tileRatio(files[it].kind, files[it].width, files[it].height) }) { i, place, _ ->
                val f = files[i]
                Box(place.clickable { onOpen(i) }) {
                    SourcePicture(repo, f.thumbUrl, (if (f.kind == "video") "Video: " else "Picture: ") + f.title, Modifier.fillMaxSize())
                    if (f.kind == "video") Box(
                        Modifier.align(Alignment.BottomEnd).padding(6.dp).size(28.dp).clip(CircleShape).background(Color(0x99000000)),
                        Alignment.Center,
                    ) { Icon(Icons.Filled.PlayArrow, contentDescription = null, tint = Color.White, modifier = Modifier.size(20.dp)) }
                }
            }
        }
    }
}

@Composable
private fun PostList(
    repo: Repository,
    thread: ChanThread,
    posts: List<SourceComment>,
    words: String,
    bottom: Dp,
    modifier: Modifier,
    onOpen: (SourceComment) -> Unit,
    onQuote: (Long) -> Unit,
) {
    val back = remember(thread.posts) { answers(thread.posts) }
    LazyColumn(
        modifier,
        state = thread.list,
        contentPadding = PaddingValues(start = 8.dp, end = 8.dp, bottom = bottom + 8.dp),
        verticalArrangement = Arrangement.spacedBy(6.dp),
    ) {
        if (posts.isEmpty()) item(key = "none") { EmptyNote(if (words.isEmpty()) "No posts." else "No post mentions “$words”.") }
        items(posts, key = { it.no }) { p -> CommentRow(repo, p, thread.lit == p.no, { onOpen(p) }, back[p.no].orEmpty(), onQuote) }
    }
}
