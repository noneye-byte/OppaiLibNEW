package net.fourbakers.oppailib.ui

import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.combinedClickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyListScope
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material.icons.filled.Movie
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Stable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import coil.compose.AsyncImage
import kotlinx.coroutines.async
import kotlinx.coroutines.coroutineScope
import net.fourbakers.oppailib.data.Bookmark
import net.fourbakers.oppailib.data.FreshPick
import net.fourbakers.oppailib.data.GalleryImage
import net.fourbakers.oppailib.data.LibraryStats
import net.fourbakers.oppailib.data.Media
import net.fourbakers.oppailib.data.RemoteSource
import net.fourbakers.oppailib.data.Repository
import net.fourbakers.oppailib.ui.theme.Appearance
import net.fourbakers.oppailib.ui.theme.LocalInk

/** Everything the wall's shelves draw, fetched together and kept by [LibraryState]. */
@Stable
internal data class HomeData(
    val stats: LibraryStats? = null,
    val fresh: List<Media> = emptyList(),
    val picks: Map<Long, FreshPick> = emptyMap(),
    val suggested: List<Media> = emptyList(),
    val because: List<String> = emptyList(),
    val favorites: List<Media> = emptyList(),
    val moments: List<Bookmark> = emptyList(),
    /** The latest out of Create's gallery, and the sites Browse has: the two ways the
     *  library grows, kept in sight of it. */
    val made: List<GalleryImage> = emptyList(),
    val sites: List<RemoteSource> = emptyList(),
)

/**
 * The shelves, asked for side by side. Each is its own small query — the server's fresh
 * finds, its suggestion row, the gallery — so one failing (no AI, no image generator, an
 * old server without bookmarks) leaves the rest standing.
 */
internal suspend fun loadHome(repo: Repository): HomeData = coroutineScope {
    val seen = repo.prefs.recentlyOpened.take(40)
    val stats = async { runCatching { repo.web.libraryStats() }.getOrNull() }
    val fresh = async { runCatching { repo.web.fresh(seen.joinToString(",").ifEmpty { null }) }.getOrNull() }
    val suggested = async { runCatching { repo.web.suggested(seen.joinToString(",").ifEmpty { null }) }.getOrNull() }
    val favorites = async { runCatching { repo.api.listMedia(limit = 14, favorite = 1).items }.getOrDefault(emptyList()) }
    val moments = async { runCatching { repo.web.recentBookmarks(16).bookmarks }.getOrDefault(emptyList()) }
    val made = async { runCatching { repo.api.galleryImages("all", limit = 14).items }.getOrDefault(emptyList()) }
    val sites = async { runCatching { repo.api.sources().sources }.getOrDefault(emptyList()) }
    val f = fresh.await()
    val s = suggested.await()
    HomeData(
        stats = stats.await(),
        fresh = f?.items.orEmpty(),
        picks = f?.picks.orEmpty().associateBy { it.id },
        suggested = s?.items.orEmpty(),
        because = s?.because.orEmpty(),
        favorites = favorites.await(),
        moments = moments.await(),
        made = made.await(),
        sites = sites.await(),
    )
}

/** The line under Libby Suggested. Her reasons are tags, which can be as explicit as the
 *  library is, so the safe screen gets a line that names none of them (suggested.ts). */
internal fun suggestionLine(because: List<String>, safe: Boolean): String {
    if (safe || because.isEmpty()) return "From what you keep coming back to"
    val list = if (because.size > 1) because.dropLast(1).joinToString(", ") + " and " + because.last() else because[0]
    return "Going by $list"
}

/** Why a video is in Fresh finds, under its title. The reason names a tag, so the safe
 *  screen is told only that there was one (fresh.ts). */
internal fun freshLine(pick: FreshPick?, safe: Boolean): String = when (pick?.why) {
    "taste" -> if (safe || pick.tag.isBlank()) "Close to what you like" else "Because you like ${tagLabel(pick.tag)}"
    "new" -> "New in your library"
    "again" -> "Worth another look"
    else -> "Not watched yet"
}

internal fun bytesLabel(bytes: Long): String {
    if (bytes < 1024) return "$bytes B"
    val units = listOf("KB", "MB", "GB", "TB")
    var v = bytes / 1024.0
    var i = 0
    while (v >= 1024 && i < units.lastIndex) { v /= 1024; i++ }
    return if (v >= 100) "%.0f %s".format(v, units[i]) else "%.1f %s".format(v, units[i])
}

/** How tall a shelf's pictures are: a wall row's height, so it reads as part of the wall. */
private val SHELF_HEIGHT = 156.dp

/** Fresh finds stands taller, being what the library opens on: one video and the edge of
 *  the next, which is how it is seen to scroll. */
private val FRESH_HEIGHT = 200.dp

/**
 * What hangs between the wall's rows on Everything. Something to watch goes first, over
 * the pictures; after that Create and Browse come before the library's
 * own suggestions, since they are what puts something new on the wall.
 */
@Composable
internal fun homeShelves(
    repo: Repository,
    home: HomeData?,
    onOpen: (Media, List<Media>) -> Unit,
    onHold: (Media) -> Unit,
    onMoment: (Bookmark) -> Unit,
    onGo: (String) -> Unit,
    onCreate: (CreateAsk?) -> Unit,
    onBrowse: (String?) -> Unit,
    onOthers: () -> Unit,
): List<WallShelf> {
    val safe = Appearance.safe
    val libby = !safe && !repo.prefs.hideLibby
    return remember(home, safe, libby) {
        if (home == null) return@remember emptyList()
        fun pictures(key: String, title: String, list: List<Media>, sub: String? = null, all: (() -> Unit)? = null, face: Boolean = false) =
            WallShelf(key) {
                Shelf(title, sub, all, face) {
                    items(list, key = { it.id }) { m ->
                        ShelfTile(repo, m, SHELF_HEIGHT, onClick = { onOpen(m, list) }, onLongClick = { onHold(m) })
                    }
                }
            }.takeIf { list.isNotEmpty() }
        listOfNotNull(
            WallShelf("fresh", lead = true) {
                Shelf("Fresh finds", all = onOthers, allLabel = "Show me others") {
                    items(home.fresh, key = { it.id }) { m ->
                        FreshTile(repo, m, freshLine(home.picks[m.id], safe), onClick = { onOpen(m, home.fresh) }, onLongClick = { onHold(m) })
                    }
                }
            }.takeIf { home.fresh.isNotEmpty() },
            // Neither knows a rating, so safe view leaves them both out.
            WallShelf("made") { MadeShelf(repo, home.made, onCreate) }.takeIf { !safe && home.made.isNotEmpty() },
            WallShelf("sites") { SitesShelf(home.sites, onBrowse) }.takeIf { !safe && home.sites.isNotEmpty() },
            pictures("suggested", if (libby) "Libby suggests" else "You might like", home.suggested, sub = suggestionLine(home.because, safe), face = libby),
            pictures("favourites", "Favourites", home.favorites, all = { onGo(SCOPE_FAVORITES) }),
            WallShelf("moments") {
                Shelf("Moments", "The parts you marked in a video") {
                    items(home.moments, key = { it.id }) { mark -> MomentTile(repo, mark, safe) { onMoment(mark) } }
                }
            }.takeIf { home.moments.isNotEmpty() },
        )
    }
}

/** A shelf: its heading, and a row that scrolls sideways to both edges of the screen. */
@Composable
private fun Shelf(title: String, sub: String? = null, all: (() -> Unit)? = null, face: Boolean = false, allLabel: String = "See all", content: LazyListScope.() -> Unit) {
    Column(Modifier.padding(top = 14.dp, bottom = 12.dp)) {
        ShelfHead(title, sub, all, face, allLabel)
        LazyRow(horizontalArrangement = Arrangement.spacedBy(WALL_GAP.dp), content = content)
    }
}

@Composable
private fun ShelfHead(title: String, sub: String? = null, all: (() -> Unit)? = null, face: Boolean = false, allLabel: String = "See all") {
    SectionHead(
        title,
        sub = sub,
        leading = if (face) ({
            AsyncImage(
                model = "file:///android_asset/$LIBBY_PFP_ASSET",
                contentDescription = null,
                contentScale = ContentScale.Crop,
                modifier = Modifier.size(32.dp).clip(CircleShape),
            )
        }) else null,
        action = all?.let { go -> { TextButton(onClick = go) { Text(allLabel, color = MaterialTheme.colorScheme.onSurface) } } },
    )
}

/**
 * Fresh from Create: a box to describe the next picture in, and the latest ones beside it.
 * The box hands its words to the studio rather than generating from here, where there is
 * no model, size or LoRA to be seen.
 */
@Composable
private fun MadeShelf(repo: Repository, made: List<GalleryImage>, onCreate: (CreateAsk?) -> Unit) {
    val ink = LocalInk.current
    var words by remember { mutableStateOf("") }
    val go = { onCreate(CreateAsk(prompt = words.trim())) }
    Shelf("Fresh from Create", all = { onCreate(CreateAsk(gallery = true)) }) {
        item(key = "ask") {
            Column(
                Modifier.width(236.dp).height(SHELF_HEIGHT).clip(RoundedCornerShape(4.dp)).background(ink.dock).padding(8.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                DockField(
                    words, { words = it }, "Describe a picture", Modifier.fillMaxWidth().weight(1f), maxLines = 3,
                    keyboardOptions = KeyboardOptions(imeAction = ImeAction.Go), onDone = go,
                )
                DockGo("Take it to Create", go, Modifier.fillMaxWidth(), icon = Icons.Filled.AutoAwesome)
            }
        }
        items(made, key = { it.name }) { shot ->
            Box(
                Modifier.height(SHELF_HEIGHT).width(SHELF_HEIGHT * tileRatio(if (shot.isClip) "video" else "image", shot.width, shot.height))
                    .clip(RoundedCornerShape(4.dp)).background(MaterialTheme.colorScheme.surfaceContainer).clickable { onCreate(CreateAsk(gallery = true)) },
                contentAlignment = Alignment.Center,
            ) {
                if (shot.isClip && !shot.tile) Icon(Icons.Filled.Movie, contentDescription = "A clip from the gallery", modifier = Modifier.size(32.dp))
                else AsyncImage(
                    model = repo.galleryThumbUrl(shot.name),
                    imageLoader = repo.imageLoader,
                    contentDescription = if (shot.isClip) "A clip from the gallery" else "A picture from the gallery",
                    contentScale = ContentScale.Crop,
                    modifier = Modifier.fillMaxSize(),
                )
            }
        }
    }
}

/** The sites Browse has, by name: one tap from the library to any of them. */
@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun SitesShelf(sites: List<RemoteSource>, onBrowse: (String?) -> Unit) {
    Column(Modifier.padding(top = 14.dp, bottom = 14.dp)) {
        ShelfHead("Find something new", all = { onBrowse(null) }, allLabel = "Browse")
        FlowRow(
            Modifier.fillMaxWidth().padding(horizontal = 16.dp),
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp),
        ) {
            sites.forEach { s ->
                Box(
                    Modifier.heightIn(min = 48.dp).clip(RoundedCornerShape(12.dp)).background(MaterialTheme.colorScheme.surfaceContainer)
                        .clickable { onBrowse(s.id) }.padding(horizontal = 18.dp),
                    contentAlignment = Alignment.Center,
                ) { Text(s.name, style = MaterialTheme.typography.labelLarge) }
            }
        }
    }
}

/** One of the Fresh finds: the picture, what it is, why it is there and how long. The words
 *  are always on it, since a row to choose from is read. */
@OptIn(ExperimentalFoundationApi::class)
@Composable
private fun FreshTile(repo: Repository, m: Media, why: String, onClick: () -> Unit, onLongClick: () -> Unit) {
    val hidden = veiled(m.tags)
    Box(
        // Never narrower than its name, nor so wide that the next one is off the screen.
        Modifier.height(FRESH_HEIGHT).width((FRESH_HEIGHT * tileRatio(m)).coerceIn(190.dp, 330.dp)).clip(RoundedCornerShape(4.dp))
            .background(MaterialTheme.colorScheme.surfaceContainer).combinedClickable(onClick = onClick, onLongClick = onLongClick),
    ) {
        AsyncImage(
            model = repo.thumbUrl(m.id),
            imageLoader = repo.imageLoader,
            contentDescription = null,
            contentScale = ContentScale.Crop,
            modifier = Modifier.fillMaxSize().veil(hidden),
        )
        VeilMark(hidden)
        Row(
            Modifier.align(Alignment.BottomStart).fillMaxWidth()
                .background(Brush.verticalGradient(listOf(Color.Transparent, Color(0xD9000000))))
                .padding(start = 12.dp, end = 12.dp, top = 44.dp, bottom = 11.dp),
            horizontalArrangement = Arrangement.spacedBy(10.dp), verticalAlignment = Alignment.CenterVertically,
        ) {
            Box(Modifier.size(36.dp).clip(CircleShape).background(Color(0xFFF8ECDF)), Alignment.Center) {
                Icon(Icons.Filled.PlayArrow, contentDescription = null, tint = Color(0xFF2C1E1B), modifier = Modifier.size(22.dp))
            }
            Column(Modifier.weight(1f)) {
                if (!hidden) Text(m.title.ifBlank { "Untitled" }, style = MaterialTheme.typography.titleSmall, color = Color.White, maxLines = 1, overflow = TextOverflow.Ellipsis)
                Text(why, style = MaterialTheme.typography.bodySmall, color = Color.White.copy(alpha = 0.86f), maxLines = 1, overflow = TextOverflow.Ellipsis)
            }
            m.duration?.takeIf { it > 0 }?.let { Text(clockLabel(it), style = MaterialTheme.typography.labelMedium, color = Color.White) }
        }
    }
}

/** A bookmarked moment: the frame at that second, the time and its label. */
@Composable
private fun MomentTile(repo: Repository, mark: Bookmark, safe: Boolean, onClick: () -> Unit) {
    Box(
        Modifier.height(SHELF_HEIGHT).width(SHELF_HEIGHT * 16f / 9f).clip(RoundedCornerShape(4.dp))
            .background(MaterialTheme.colorScheme.surfaceContainer).clickable(onClick = onClick),
    ) {
        AsyncImage(
            model = if (mark.hasThumb) repo.bookmarkThumbUrl(mark.id) else repo.thumbUrl(mark.mediaId),
            imageLoader = repo.imageLoader,
            contentDescription = null,
            contentScale = ContentScale.Crop,
            modifier = Modifier.fillMaxSize().veil(safe),
        )
        VeilMark(safe, 22.dp)
        TileBadge(clockLabel(mark.position), Modifier.align(Alignment.TopStart).padding(6.dp), icon = Icons.Filled.PlayArrow)
        val name = mark.label.ifBlank { mark.title ?: "" }
        if (name.isNotBlank() && !safe) Text(
            name,
            style = MaterialTheme.typography.labelMedium,
            color = Color.White,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
            modifier = Modifier.align(Alignment.BottomStart).fillMaxWidth()
                .background(Brush.verticalGradient(listOf(Color.Transparent, Color(0xCC000000)))).padding(start = 8.dp, end = 8.dp, top = 18.dp, bottom = 7.dp),
        )
    }
}
