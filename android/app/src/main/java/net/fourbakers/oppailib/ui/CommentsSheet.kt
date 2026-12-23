package net.fourbakers.oppailib.ui

import androidx.compose.animation.animateColorAsState
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.PlayCircle
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.Text
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.LinkAnnotation
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.TextLinkStyles
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.text.withLink
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import coil.compose.AsyncImage
import coil.request.ImageRequest
import kotlinx.coroutines.launch
import net.fourbakers.oppailib.data.Repository
import net.fourbakers.oppailib.data.SourceComment
import net.fourbakers.oppailib.data.SourceItem

/**
 * The conversation an item was posted in, as a bottom sheet.
 *
 * A 4chan board is not a folder of files — the thread *is* the context, and browsing it
 * as a grid of images throws away the only thing that says what any of them are. This
 * puts the posts back: who said what, what they were replying to, and the picture that
 * came with it.
 *
 * The list is flat rather than threaded. A post can quote several others, so replies
 * form a graph rather than a tree, and any nesting would mean picking one parent
 * arbitrarily. Post order with the quoted numbers called out is what the site does, and
 * it's what people already know how to read.
 *
 * [item] must carry a [SourceItem.threadId] — the caller only offers this for items
 * that have one.
 *
 * [onOpen] is called with a post whose file the reader tapped. The sheet doesn't know
 * how to get to it — that depends on whether the caller is already inside the thread or
 * still looking at the board — so it says which file was asked for and lets the caller
 * do the going.
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun CommentsSheet(
    repo: Repository,
    sourceId: String,
    item: SourceItem,
    onDismiss: () -> Unit,
    onOpen: (SourceComment) -> Unit = {},
) {
    var comments by remember(item.threadId) { mutableStateOf<List<SourceComment>?>(null) }
    var error by remember(item.threadId) { mutableStateOf<String?>(null) }
    val sheet = rememberModalBottomSheetState(skipPartiallyExpanded = true)
    val scope = rememberCoroutineScope()

    LaunchedEffect(item.threadId) {
        runCatching { repo.api.sourceComments(sourceId, item.threadId).comments }
            .onSuccess { comments = it }
            .onFailure { error = it.message ?: "Couldn't load that thread" }
    }

    ModalBottomSheet(onDismissRequest = onDismiss, sheetState = sheet) {
        Text(
            item.title.ifEmpty { "Thread" },
            style = MaterialTheme.typography.titleMedium,
            maxLines = 2,
            modifier = Modifier.padding(horizontal = 20.dp, vertical = 4.dp),
        )

        val loaded = comments
        when {
            error != null -> Box(
                Modifier.fillMaxWidth().padding(40.dp),
                Alignment.Center,
            ) { Text(error ?: "", color = MaterialTheme.colorScheme.error) }

            loaded == null -> Box(
                Modifier.fillMaxWidth().padding(40.dp),
                Alignment.Center,
            ) { CircularProgressIndicator() }

            loaded.isEmpty() -> Box(
                Modifier.fillMaxWidth().padding(40.dp),
                Alignment.Center,
            ) { Text("No posts in this thread.") }

            else -> {
                val list = rememberLazyListState(loaded.indexOfFirst { item.postNo != 0L && it.no == item.postNo }.coerceAtLeast(0))
                val back = remember(loaded) { answers(loaded) }
                LazyColumn(
                    Modifier.fillMaxWidth().heightIn(max = 640.dp).padding(horizontal = 12.dp),
                    state = list,
                    verticalArrangement = Arrangement.spacedBy(6.dp),
                ) {
                    items(loaded, key = { it.no }) { c ->
                        // The post the open file came from. Without it the list is a wall of
                        // anonymous text with no way to find your place in it.
                        CommentRow(
                            repo = repo,
                            c = c,
                            here = item.postNo != 0L && c.no == item.postNo,
                            onOpen = { onOpen(c); onDismiss() },
                            answers = back[c.no].orEmpty(),
                            onQuote = { no ->
                                val at = loaded.indexOfFirst { it.no == no }
                                if (at >= 0) scope.launch { list.animateScrollToItem(at) }
                            },
                        )
                    }
                }
            }
        }
    }
}

/**
 * One post: its file, its words, and who answered it.
 *
 * The file sits beside a short post and over a long one, which beside a picture would be a
 * column four words wide. [onQuote] is a tap on a post's number, in its words or among its
 * [answers]; without it the numbers are only coloured.
 */
@Composable
internal fun CommentRow(
    repo: Repository,
    c: SourceComment,
    here: Boolean,
    onOpen: () -> Unit,
    answers: List<Long> = emptyList(),
    onQuote: ((Long) -> Unit)? = null,
) {
    val colors = MaterialTheme.colorScheme
    val background by animateColorAsState(if (here) colors.primaryContainer else colors.surfaceContainer, label = "post")

    Column(
        Modifier.fillMaxWidth().clip(RoundedCornerShape(12.dp)).background(background).padding(12.dp),
        verticalArrangement = Arrangement.spacedBy(6.dp),
    ) {
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            if (c.op) Tag("Started it")
            // Nearly everyone is Anonymous, and saying so on every post says nothing.
            if (c.name.isNotEmpty() && c.name != "Anonymous") Text(
                c.name, style = MaterialTheme.typography.labelMedium, fontWeight = FontWeight.SemiBold, color = colors.onSurface,
                maxLines = 1, overflow = TextOverflow.Ellipsis, modifier = Modifier.weight(1f, fill = false),
            )
            Text("${c.no}", style = MaterialTheme.typography.labelMedium, color = colors.onSurfaceVariant)
            if (c.time > 0) Text(ago(c.time), style = MaterialTheme.typography.labelMedium, color = colors.onSurfaceVariant)
        }
        if (c.subject.isNotEmpty()) Text(c.subject, style = MaterialTheme.typography.titleMedium)

        val file: @Composable () -> Unit = { PostFile(repo, c, onOpen) }
        val words: @Composable (Modifier) -> Unit = { PostText(c.text, it, onQuote = onQuote) }
        when {
            c.thumbUrl.isEmpty() -> if (c.text.isNotEmpty()) words(Modifier)
            c.text.isEmpty() -> file()
            c.text.length > 220 -> { file(); words(Modifier) }
            else -> Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) { file(); words(Modifier.weight(1f)) }
        }

        if (answers.isNotEmpty()) PostText(
            // The first post of a busy thread is answered by half of it.
            "Answered by " + answers.take(10).joinToString(" ") { ">>$it" } + if (answers.size > 10) " and ${answers.size - 10} more" else "",
            color = colors.onSurfaceVariant,
            style = MaterialTheme.typography.labelLarge,
            onQuote = onQuote,
        )
    }
}

/** A post's file, and a way into it. 4chan thumbnails a .webm with a JPEG, so without the
 *  badge a video in the thread is indistinguishable from a picture. */
@Composable
private fun PostFile(repo: Repository, c: SourceComment, onOpen: () -> Unit) {
    val video = c.kind == "video"
    Box(
        Modifier.clip(RoundedCornerShape(8.dp)).clickable(enabled = c.itemId.isNotEmpty(), onClick = onOpen),
        contentAlignment = Alignment.Center,
    ) {
        AsyncImage(
            // Even here the thumbnail goes through our server: it carries our auth, and the
            // origin never sees the phone.
            model = ImageRequest.Builder(LocalContext.current).data(repo.sourceStreamUrl(c.thumbUrl)).crossfade(true).build(),
            imageLoader = repo.imageLoader,
            contentDescription = if (video) "Play this video" else "Open this file",
            contentScale = ContentScale.Fit,
            alignment = Alignment.TopStart,
            modifier = Modifier.width(112.dp).heightIn(min = 48.dp, max = 168.dp),
        )
        if (video) Icon(Icons.Filled.PlayCircle, contentDescription = null, tint = Color.White, modifier = Modifier.size(36.dp))
    }
}

private val QUOTED = Regex(""">>(\d+)""")

/**
 * A post's body, keeping the two things that carry its meaning.
 *
 * Greentext (a line opening with ">") and quotes (">>12345") are the whole grammar of a
 * 4chan post. Rendered as undifferentiated text, a quoted line becomes indistinguishable
 * from the reply to it, which is most of what the post is doing. The text arrives as plain
 * text; nothing here parses markup.
 */
@Composable
internal fun PostText(
    text: String,
    modifier: Modifier = Modifier,
    color: Color = MaterialTheme.colorScheme.onSurface,
    style: TextStyle = MaterialTheme.typography.bodyMedium,
    maxLines: Int = Int.MAX_VALUE,
    onQuote: ((Long) -> Unit)? = null,
) {
    val link = SpanStyle(color = MaterialTheme.colorScheme.primary, fontWeight = FontWeight.SemiBold)
    val green = SpanStyle(color = if (MaterialTheme.colorScheme.background.luminance() < 0.5f) GreenOnDark else GreenOnLight)
    val go by rememberUpdatedState(onQuote)
    val tappable = onQuote != null
    val words = remember(text, link, green, tappable) {
        buildAnnotatedString {
            text.lines().forEachIndexed { i, line ->
                if (i > 0) append('\n')
                if (line.startsWith(">") && QUOTED.matchAt(line, 0) == null) {
                    withStyle(green) { append(line) }
                    return@forEachIndexed
                }
                var from = 0
                for (m in QUOTED.findAll(line)) {
                    append(line.substring(from, m.range.first))
                    val no = m.groupValues[1].toLongOrNull()
                    if (tappable && no != null) withLink(LinkAnnotation.Clickable(m.value, TextLinkStyles(link)) { go?.invoke(no) }) { append(m.value) }
                    else withStyle(link) { append(m.value) }
                    from = m.range.last + 1
                }
                append(line.substring(from))
            }
        }
    }
    Text(words, modifier, color = color, style = style, maxLines = maxLines, overflow = TextOverflow.Ellipsis)
}

/** Greentext has been #789922 for twenty years; these are it, made readable on each scheme. */
private val GreenOnDark = Color(0xFFA9C46C)
private val GreenOnLight = Color(0xFF4C6B16)

@Composable
private fun Tag(label: String) {
    Text(
        label,
        style = MaterialTheme.typography.labelSmall,
        fontWeight = FontWeight.Bold,
        color = MaterialTheme.colorScheme.onSecondaryContainer,
        modifier = Modifier
            .clip(RoundedCornerShape(6.dp))
            .background(MaterialTheme.colorScheme.secondaryContainer)
            .padding(horizontal = 6.dp, vertical = 1.dp),
    )
}
