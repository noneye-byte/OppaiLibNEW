package net.fourbakers.oppailib.ui

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyListState
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import net.fourbakers.oppailib.data.Media
import net.fourbakers.oppailib.data.Repository

/** Something hung between the wall's rows. A [lead] one goes before the first picture. */
internal class WallShelf(val key: String, val lead: Boolean = false, val content: @Composable () -> Unit)

/**
 * The wall itself (Wall.kt works out its rows), edge to edge, with [shelves] hung between
 * them. [bottom] is what the dock covers: the pictures run under it, and the last row
 * still scrolls clear.
 */
@Composable
internal fun PictureWall(
    repo: Repository,
    items: List<Media>,
    state: LazyListState,
    density: String,
    bottom: Dp,
    onOpen: (Int) -> Unit,
    onHold: (Media) -> Unit,
    modifier: Modifier = Modifier,
    selected: Set<Long> = emptySet(),
    selecting: Boolean = false,
    shelves: List<WallShelf> = emptyList(),
    atEnd: Boolean = true,
    loadingMore: Boolean = false,
    header: (@Composable () -> Unit)? = null,
) {
    BoxWithConstraints(modifier.fillMaxSize()) {
        val width = maxWidth.value
        // The shapes of pictures the server had wrong or had no size for, learned as their
        // thumbnails arrive. Reading it in the key hangs the wall again when one is.
        val seen = remember { mutableStateMapOf<Long, Float>() }
        val learned = seen.toMap()
        val rows = remember(items, width, density, learned) {
            // Only something with a picture stands two rows tall.
            layoutWall(items.map { tileRatio(it, learned[it.id] ?: 0f) }, width, rowTarget(density, width)) { i ->
                items[i].run { hasThumb || kind == "image" || kind == "gif" }
            }
        }
        val tile: @Composable (Int, Modifier, Float) -> Unit = { i, place, across ->
            val m = items[i]
            MediaTile(
                repo = repo,
                m = m,
                aspect = null,
                modifier = place,
                selected = m.id in selected,
                selecting = selecting,
                onClick = { onOpen(i) },
                onLongClick = { onHold(m) },
                whole = boxed(m, learned[m.id] ?: 0f),
                across = across,
                onShape = { if (shapeDiffers(m, seen[m.id] ?: 0f, it)) seen[m.id] = it },
            )
        }
        // The lead shelves first, whatever order they were handed in.
        val hung = remember(shelves) { shelves.sortedBy { !it.lead } }
        // A list holds its place when something is put in above it, which left Fresh finds just
        // off the top of a wall nobody had scrolled yet. It is done here because it has to come
        // after the shelf is in the list: asked for any sooner, it is a scroll to the top of
        // the list as it was, and the shelf then goes in above that.
        val leads = hung.count { it.lead }
        val had = remember { intArrayOf(leads) }
        LaunchedEffect(leads) {
            if (leads > had[0] && state.firstVisibleItemIndex <= leads) state.scrollToItem(0)
            had[0] = leads
        }
        val pieces = remember(rows, hung, atEnd) { hangShelves(rows, hung.size, hung.count { it.lead }, atEnd) }
        LazyColumn(
            state = state,
            modifier = Modifier.fillMaxSize(),
            contentPadding = PaddingValues(bottom = bottom + 8.dp),
            verticalArrangement = Arrangement.spacedBy(WALL_GAP.dp),
        ) {
            if (header != null) item(key = "header", contentType = "header") { header() }
            items(
                pieces,
                key = { p ->
                    when (p) {
                        is WallPiece.Shelf -> "shelf-${hung[p.index].key}"
                        is WallPiece.Pictures -> items[p.row.start].id
                    }
                },
                contentType = { if (it is WallPiece.Shelf) "shelf" else "row" },
            ) { p ->
                when (p) {
                    is WallPiece.Shelf -> hung[p.index].content()
                    is WallPiece.Pictures -> WallRowOf(p.row, { tileRatio(items[it], learned[items[it].id] ?: 0f) }, tile)
                }
            }
            if (loadingMore) item(key = "more", contentType = "more") {
                Box(Modifier.fillMaxWidth().padding(16.dp), Alignment.Center) {
                    CircularProgressIndicator(Modifier.size(24.dp), strokeWidth = 2.dp)
                }
            }
        }
    }
}

/** One row of a wall, or a block of two rows with a tall picture beside them. [tile] draws
 *  the item at an index into the place it is given, that many dp across. */
@Composable
internal fun WallRowOf(row: WallRow, ratioOf: (Int) -> Float, tile: @Composable (Int, Modifier, Float) -> Unit) {
    val run: @Composable (Int, Int, Float, Boolean) -> Unit = { from, to, height, full ->
        Row(Modifier.fillMaxWidth().height(height.dp), horizontalArrangement = Arrangement.spacedBy(WALL_GAP.dp)) {
            for (i in from until to) {
                val ratio = ratioOf(i)
                // By weight in a full row, so rounding never leaves a hairline of page down
                // the right-hand edge.
                tile(i, (if (full) Modifier.weight(ratio) else Modifier.width((ratio * height).dp)).fillMaxHeight(), ratio * height)
            }
        }
    }
    val block = row.block
    if (block == null) return run(row.start, row.end, row.height, row.full)
    Row(Modifier.fillMaxWidth().height(row.height.dp), horizontalArrangement = Arrangement.spacedBy(WALL_GAP.dp)) {
        if (block.onLeft) tile(row.start, Modifier.weight(block.heroWidth).fillMaxHeight(), block.heroWidth)
        Column(Modifier.weight(block.besideWidth), verticalArrangement = Arrangement.spacedBy(WALL_GAP.dp)) {
            run(row.start + 1, block.split, block.topHeight, true)
            run(block.split, row.end, block.bottomHeight, true)
        }
        if (!block.onLeft) tile(row.start, Modifier.weight(block.heroWidth).fillMaxHeight(), block.heroWidth)
    }
}
