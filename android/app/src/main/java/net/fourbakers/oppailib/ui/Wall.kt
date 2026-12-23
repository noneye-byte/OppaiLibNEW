package net.fourbakers.oppailib.ui

import net.fourbakers.oppailib.data.Media

/*
 * The picture wall: rows of one height each, every picture at its own shape. The web's
 * wall.ts, worked out the same way so the two apps hang the same pictures alike.
 *
 * It replaced a grid of equal squares-ish, which cropped every picture to one shape and
 * spent an eighth of a phone's width on the gaps between them.
 */

/** Gap between pictures, in dp. */
internal const val WALL_GAP = 4f

/** How many of the wall's own pictures hang between one shelf and the next. */
private const val SHELF_EVERY = 14

/** The widest and tallest a tile may be. A panorama at its own shape is a ribbon and a
 *  webtoon page a sliver, so past these the picture is cropped instead. */
private const val MIN_RATIO = 0.56f
private const val MAX_RATIO = 2.2f

/** A picture's shape, by its own size or, when the server does not know it, its kind's. */
internal fun tileRatio(kind: String, width: Int?, height: Int?): Float {
    val own = if ((width ?: 0) > 0 && (height ?: 0) > 0) width!!.toFloat() / height!! else 0f
    val ratio = if (own > 0f) own else when (kind) {
        "image" -> 0.8f
        "video" -> 16f / 9f
        "game" -> 4f / 3f
        "comic" -> 2f / 3f
        else -> 1f
    }
    return ratio.coerceIn(MIN_RATIO, MAX_RATIO)
}

internal fun tileRatio(m: Media): Float = tileRatio(m.kind, m.width, m.height)

/** How tall a row aims to be, per tile size. A phone asks for shorter rows, which is what
 *  puts two or three pictures across it rather than one. */
internal fun rowTarget(density: String, width: Float): Float = when (density) {
    "s" -> if (width < 700f) 104f else 164f
    "l" -> if (width < 700f) 250f else 350f
    else -> if (width < 700f) 156f else 244f
}

/**
 * One row: the items from [start] up to but not including [end], [height] tall. Only the
 * last row may not be [full], and its tiles keep their own widths rather than being
 * stretched across the space left over.
 */
internal data class WallRow(val start: Int, val end: Int, val height: Float, val full: Boolean)

/**
 * Cuts a run of pictures into rows.
 *
 * Greedy, and deliberately so: a row depends only on what came before it, so when the next
 * page of the library arrives every row already on screen keeps its pictures and only the
 * unfinished last one changes.
 */
internal fun layoutWall(ratios: List<Float>, width: Float, target: Float, gap: Float = WALL_GAP): List<WallRow> {
    val rows = ArrayList<WallRow>()
    if (width <= 0f) return rows
    var start = 0
    var sum = 0f
    fun heightOf(ratioSum: Float, count: Int) = (width - gap * (count - 1)) / ratioSum
    for (i in ratios.indices) {
        val count = i - start + 1
        val withThis = heightOf(sum + ratios[i], count)
        if (withThis > target) {
            sum += ratios[i]
            continue
        }
        // The row is full with this one in it, a little under the height asked for. It may
        // be nearer that height without it, in which case this one starts the next row.
        val without = if (count > 1) heightOf(sum, count - 1) else Float.POSITIVE_INFINITY
        if (without - target < target - withThis) {
            rows += WallRow(start, i, without, true)
            start = i
            sum = ratios[i]
            // One very wide picture can fill the next row by itself.
            if (heightOf(sum, 1) <= target) {
                rows += WallRow(i, i + 1, heightOf(sum, 1), true)
                start = i + 1
                sum = 0f
            }
        } else {
            rows += WallRow(start, i + 1, withThis, true)
            start = i + 1
            sum = 0f
        }
    }
    if (start < ratios.size) rows += WallRow(start, ratios.size, target, false)
    return rows
}

/** What the wall draws down the page: its rows, with [shelf] numbers hung between them. */
internal sealed interface WallPiece {
    data class Pictures(val row: WallRow) : WallPiece
    data class Shelf(val index: Int) : WallPiece
}

/**
 * Hangs [shelves] shelves between the rows: [lead] of them before the first picture, then
 * one after every [SHELF_EVERY] pictures. Only ever after a full row, because a shelf under
 * a part-filled one would leave the gap in the middle of the page and close it up again
 * when the next page loads. A library too small to space them out still gets every one,
 * once there is nothing more [atEnd] to load.
 */
internal fun hangShelves(rows: List<WallRow>, shelves: Int, lead: Int, atEnd: Boolean): List<WallPiece> {
    val out = ArrayList<WallPiece>(rows.size + shelves)
    var next = 0
    while (next < minOf(lead, shelves)) out += WallPiece.Shelf(next++)
    var since = 0
    for (row in rows) {
        out += WallPiece.Pictures(row)
        since += row.end - row.start
        if (row.full && next < shelves && since >= SHELF_EVERY) {
            out += WallPiece.Shelf(next++)
            since = 0
        }
    }
    if (atEnd) while (next < shelves) out += WallPiece.Shelf(next++)
    return out
}
