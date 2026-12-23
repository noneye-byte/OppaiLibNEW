package net.fourbakers.oppailib.ui

import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.background
import androidx.compose.foundation.combinedClickable
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.MenuBook
import androidx.compose.material.icons.filled.Android
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Collections
import androidx.compose.material.icons.filled.Favorite
import androidx.compose.material.icons.filled.Gif
import androidx.compose.material.icons.filled.Movie
import androidx.compose.material.icons.filled.PhotoLibrary
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.SportsEsports
import androidx.compose.material.icons.outlined.Circle
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import coil.compose.AsyncImage
import coil.request.ImageRequest
import net.fourbakers.oppailib.data.Media
import net.fourbakers.oppailib.data.Repository

/** The library's kinds in the web's order (media-meta.ts KIND_ORDER), with their names. */
internal data class KindMeta(val kind: String, val label: String, val noun: String, val icon: ImageVector, val aspect: Float)

internal val KINDS = listOf(
    // Portrait for photos: most of what a library like this holds is a person standing
    // up, and a landscape crop cut off heads and feet in every tile.
    KindMeta("image", "Photos", "photo", Icons.Filled.PhotoLibrary, 4f / 5f),
    KindMeta("gif", "GIFs", "GIF", Icons.Filled.Gif, 1f),
    KindMeta("video", "Videos", "video", Icons.Filled.Movie, 16f / 9f),
    KindMeta("game", "Games", "game", Icons.Filled.SportsEsports, 3f / 4f),
    KindMeta("comic", "Comics", "comic", Icons.AutoMirrored.Filled.MenuBook, 2f / 3f),
)

internal fun kindMeta(kind: String): KindMeta? = KINDS.firstOrNull { it.kind == kind }

internal fun iconFor(kind: String): ImageVector = kindMeta(kind)?.icon ?: Icons.Filled.Collections

/** "4:12" or "1:02:09". */
internal fun clockLabel(seconds: Double): String {
    val s = seconds.toLong().coerceAtLeast(0)
    val h = s / 3600
    val m = (s % 3600) / 60
    val sec = s % 60
    return if (h > 0) "%d:%02d:%02d".format(h, m, sec) else "%d:%02d".format(m, sec)
}

/**
 * One item in a grid or a row. The picture is the tile; its title rides on a fade at the
 * foot, the kind's facts (a duration, "Android") on badges, and safe view veils it when
 * the tagger rated it past "sensitive". With no [aspect] the caller has sized it, as the
 * wall does.
 */
@OptIn(ExperimentalFoundationApi::class)
@Composable
internal fun MediaTile(
    repo: Repository,
    m: Media,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    aspect: Float? = 4f / 5f,
    selected: Boolean = false,
    selecting: Boolean = false,
    onLongClick: (() -> Unit)? = null,
    /** Whether the title is on it; left alone, only the kinds that have a name worth reading. */
    showTitle: Boolean = m.kind == "game" || m.kind == "comic",
    progress: Float? = null,
    /** Shown whole inside the tile, for a shape no tile can be. */
    whole: Boolean = false,
    /** How wide it is drawn, in dp, when the caller knows: past a thumbnail's own width a
     *  photo is read at full size, or the biggest pictures on the wall are the soft ones. */
    across: Float = 0f,
    /** Told the shape of the picture that arrived. */
    onShape: ((Float) -> Unit)? = null,
) {
    val context = LocalContext.current
    val full = m.kind == "image" && m.size < (12L shl 20) && across * LocalDensity.current.density > 800f
    // A photo in a format this phone cannot draw still has its thumbnail.
    var plain by remember(m.id) { mutableStateOf(false) }
    val hidden = veiled(m.tags)
    Box(
        modifier.then(if (aspect != null) Modifier.aspectRatio(aspect) else Modifier).clip(RoundedCornerShape(4.dp))
            .background(MaterialTheme.colorScheme.surfaceContainer)
            .combinedClickable(onClick = onClick, onLongClick = onLongClick),
    ) {
        // The kind glyph sits underneath as the placeholder: it shows through while the
        // poster loads, and stays visible if the server has no thumb for this item.
        Box(Modifier.fillMaxSize(), Alignment.Center) {
            Icon(iconFor(m.kind), contentDescription = m.kind, tint = MaterialTheme.colorScheme.onSurfaceVariant.copy(alpha = 0.45f), modifier = Modifier.size(40.dp))
        }
        AsyncImage(
            model = ImageRequest.Builder(context).data(if (full && !plain) repo.streamUrl(m.id) else repo.thumbUrl(m.id)).crossfade(true).build(),
            imageLoader = repo.imageLoader,
            contentDescription = m.title,
            contentScale = if (whole) ContentScale.Fit else ContentScale.Crop,
            onSuccess = { s ->
                val d = s.result.drawable
                if (d.intrinsicWidth > 0 && d.intrinsicHeight > 0) onShape?.invoke(d.intrinsicWidth.toFloat() / d.intrinsicHeight)
            },
            onError = { plain = true },
            modifier = Modifier.fillMaxSize().veil(hidden),
        )
        VeilMark(hidden)
        if (m.kind == "video" && !hidden) {
            m.duration?.takeIf { it > 0 }?.let {
                TileBadge(clockLabel(it), Modifier.align(Alignment.BottomEnd).padding(6.dp))
            } ?: Box(
                Modifier.align(Alignment.Center).size(40.dp).clip(CircleShape).background(Color(0x66000000)),
                Alignment.Center,
            ) { Icon(Icons.Filled.PlayArrow, contentDescription = null, tint = Color.White) }
        }
        // Whether a game runs on the phone you're holding is the one thing worth
        // knowing before you tap into it, so it goes on the tile.
        if (m.kind == "game" && m.runsOnAndroid == true) {
            TileBadge("Android", Modifier.align(Alignment.TopStart).padding(6.dp), icon = Icons.Filled.Android, color = Color(0xCC2E7D32))
        }
        if (showTitle && m.title.isNotBlank() && !hidden) {
            Text(
                m.title,
                maxLines = 2,
                overflow = TextOverflow.Ellipsis,
                style = MaterialTheme.typography.labelMedium,
                color = Color.White,
                modifier = Modifier.align(Alignment.BottomStart).fillMaxWidth()
                    .background(Brush.verticalGradient(listOf(Color.Transparent, Color(0xCC000000))))
                    .padding(start = 8.dp, end = 8.dp, top = 18.dp, bottom = if (progress != null && progress > 0f) 14.dp else 7.dp),
            )
        }
        if (progress != null && progress > 0f) {
            Box(Modifier.align(Alignment.BottomStart).fillMaxWidth().padding(horizontal = 8.dp, vertical = 6.dp)
                .height(3.dp).clip(RoundedCornerShape(2.dp)).background(Color(0x66FFFFFF))) {
                Box(Modifier.fillMaxHeight().fillMaxWidth(progress.coerceIn(0f, 1f)).background(MaterialTheme.colorScheme.primary))
            }
        }
        // The heart marks a favorite from the grid, and gets out of the way while
        // selecting — where the corner it lives in is the checkmark's.
        if (m.favorite && !selecting) {
            Box(
                Modifier.align(Alignment.TopEnd).padding(5.dp).clip(RoundedCornerShape(7.dp)).background(Color(0x99000000)).padding(4.dp),
            ) { Icon(Icons.Filled.Favorite, contentDescription = "Favorite", tint = Color(0xFFFF9DAE), modifier = Modifier.size(15.dp)) }
        }
        if (selecting) {
            // A scrim, so a picked tile reads as picked at a glance across a full grid.
            if (selected) {
                Box(Modifier.fillMaxSize().background(MaterialTheme.colorScheme.primary.copy(alpha = 0.32f)))
            }
            Icon(
                if (selected) Icons.Filled.CheckCircle else Icons.Outlined.Circle,
                contentDescription = if (selected) "Selected" else "Not selected",
                tint = if (selected) MaterialTheme.colorScheme.primary else Color.White,
                modifier = Modifier.align(Alignment.TopEnd).padding(6.dp).size(26.dp)
                    .background(Color(0x99000000), CircleShape),
            )
        }
    }
}

/** A tile on a shelf: [height] tall at the picture's own shape, as the wall's are. */
@Composable
internal fun ShelfTile(repo: Repository, m: Media, height: Dp, onClick: () -> Unit, onLongClick: (() -> Unit)? = null, named: Boolean = false, progress: Float? = null) {
    MediaTile(
        repo, m, onClick = onClick, onLongClick = onLongClick, aspect = null,
        modifier = Modifier.height(height).width(height * tileRatio(m)),
        showTitle = named || m.kind == "game" || m.kind == "comic", progress = progress,
    )
}
