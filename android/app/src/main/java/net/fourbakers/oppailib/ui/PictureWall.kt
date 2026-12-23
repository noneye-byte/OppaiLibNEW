package net.fourbakers.oppailib.ui

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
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
        val rows = remember(items, width, density) { layoutWall(items.map { tileRatio(it) }, width, rowTarget(density, width)) }
        // The lead shelves first, whatever order they were handed in.
        val hung = remember(shelves) { shelves.sortedBy { !it.lead } }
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
                    is WallPiece.Pictures -> Row(
                        Modifier.fillMaxWidth().height(p.row.height.dp),
                        horizontalArrangement = Arrangement.spacedBy(WALL_GAP.dp),
                    ) {
                        for (i in p.row.start until p.row.end) {
                            val m = items[i]
                            val ratio = tileRatio(m)
                            MediaTile(
                                repo = repo,
                                m = m,
                                aspect = null,
                                // By weight in a full row, so rounding never leaves a
                                // hairline of page down the right-hand edge.
                                modifier = (if (p.row.full) Modifier.weight(ratio) else Modifier.width((ratio * p.row.height).dp)).fillMaxHeight(),
                                selected = m.id in selected,
                                selecting = selecting,
                                onClick = { onOpen(i) },
                                onLongClick = { onHold(m) },
                            )
                        }
                    }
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
