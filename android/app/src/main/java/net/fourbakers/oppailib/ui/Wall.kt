package net.fourbakers.oppailib.ui

import net.fourbakers.oppailib.data.Media

/*
 * The picture wall: a collage, every picture whole and at its own shape. Rows of one height
 * each, and between them blocks where one picture stands as tall as two rows. The web's
 * wall.ts, worked out the same way so the two apps hang the same pictures alike.
 *
 * It replaced a grid of equal squares-ish, which cropped every picture to one shape and
 * spent an eighth of a phone's width on the gaps between them.
 */

/** Gap between pictures, in dp. */
internal const val WALL_GAP = 4f

/** How many of the wall's own pictures hang between one shelf and the next. */
private const val SHELF_EVERY = 14

/** The widest and tallest a tile may be, set where a tile stops being something to press.
 *  Past them the whole picture is still shown, inside a tile of this shape (see [boxed]):
 *  these used to be close to square and to crop, which cut the sides off every panorama. */
private const val MIN_RATIO = 0.3f
private const val MAX_RATIO = 6f

/** A tile's shape: the picture's own size or, when the server does not know it, its kind's.
 *  [seen] is the shape of the picture the tile was actually given, once it has loaded, and
 *  it wins: a size recorded before a phone's quarter turn was read is on its side. */
internal fun tileRatio(kind: String, width: Int?, height: Int?, seen: Float = 0f): Float =
    trueRatio(kind, width, height, seen).coerceIn(MIN_RATIO, MAX_RATIO)

/** Whether a picture is too long or too tall for its tile, and is shown inside it. */
internal fun boxed(m: Media, seen: Float = 0f): Boolean =
    trueRatio(m.kind, m.width, m.height, seen).let { it < MIN_RATIO || it > MAX_RATIO }

/** Whether a picture that has just arrived is a different shape from the tile it was given,
 *  by more than the rounding of a thumbnail's last pixel. */
internal fun shapeDiffers(m: Media, seen: Float, arrived: Float): Boolean =
    arrived > 0f && kotlin.math.abs(arrived / trueRatio(m.kind, m.width, m.height, seen) - 1f) > 0.02f

private fun trueRatio(kind: String, width: Int?, height: Int?, seen: Float): Float {
    if (seen > 0f) return seen
    val own = if ((width ?: 0) > 0 && (height ?: 0) > 0) width!!.toFloat() / height!! else 0f
    return if (own > 0f) own else when (kind) {
        "image" -> 0.8f
        "video" -> 16f / 9f
        "game" -> 4f / 3f
        "comic" -> 2f / 3f
        else -> 1f
    }
}

internal fun tileRatio(m: Media, seen: Float = 0f): Float = tileRatio(m.kind, m.width, m.height, seen)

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
 * stretched across the space left over. With a [block] the first item stands the whole
 * height and the rest are in two rows beside it.
 */
internal data class WallRow(val start: Int, val end: Int, val height: Float, val full: Boolean, val block: WallBlock? = null)

/** How a block is dealt out: the tall picture [onLeft] or right, and the item the lower of
 *  the two rows beside it starts at. */
internal data class WallBlock(
    val onLeft: Boolean,
    val heroWidth: Float,
    val besideWidth: Float,
    val split: Int,
    val topHeight: Float,
    val bottomHeight: Float,
)

/** The most pictures either row of a block may hold. */
private const val BLOCK_ROW_MAX = 5

/**
 * Finds a block starting at [start]: one picture beside two rows of the ones after it, all
 * of them whole.
 *
 * The three heights and two widths are not free. The tall picture is as high as the two
 * rows and the gap, both rows are as wide as each other, and everything together is as wide
 * as the wall, which leaves one answer for any way of dealing the pictures out. So the ways
 * are tried, and the one whose rows come nearest the usual height is taken; none at all if
 * every one of them would be a strip or a poster.
 */
private fun blockAt(ratios: List<Float>, start: Int, width: Float, target: Float, gap: Float, onLeft: Boolean): WallRow? {
    val hero = ratios[start]
    if (hero < 0.5f || hero > 1.8f) return null
    var best: WallRow? = null
    var bestOff = Float.MAX_VALUE
    var topSum = 0f
    var a = 1
    while (a <= BLOCK_ROW_MAX && start + 1 + a < ratios.size) {
        topSum += ratios[start + a]
        var bottomSum = 0f
        var b = 1
        while (b <= BLOCK_ROW_MAX && start + a + b < ratios.size) {
            bottomSum += ratios[start + a + b]
            val k = 1f / topSum + 1f / bottomSum
            val height = (gap + (width - gap) * k - (gap * (a - 1)) / topSum - (gap * (b - 1)) / bottomSum) / (1f + hero * k)
            val heroWidth = height * hero
            val beside = width - gap - heroWidth
            val top = (beside - gap * (a - 1)) / topSum
            val bottom = (beside - gap * (b - 1)) / bottomSum
            val off = kotlin.math.abs(top - target) + kotlin.math.abs(bottom - target)
            if (beside > 0f && heroWidth <= width * 0.68f && minOf(top, bottom) >= target * 0.62f &&
                maxOf(top, bottom) <= target * 1.45f && off < bestOff
            ) {
                bestOff = off
                best = WallRow(start, start + 1 + a + b, height, true, WallBlock(onLeft, heroWidth, beside, start + 1 + a, top, bottom))
            }
            b++
        }
        a++
    }
    return best
}

/**
 * Cuts a run of pictures into rows, with a block after every plain one.
 *
 * Greedy, and deliberately so: a row depends only on what came before it and a block on at
 * most the next few pictures, so when the next page of the library arrives everything
 * already on screen keeps its place and only the foot of the wall changes.
 */
internal fun layoutWall(
    ratios: List<Float>, width: Float, target: Float, gap: Float = WALL_GAP,
    /** Whether the tile at an index may be the tall one of a block. */
    mayLead: (Int) -> Boolean = { true },
): List<WallRow> {
    val rows = ArrayList<WallRow>()
    if (width <= 0f) return rows
    var start = 0
    var sum = 0f
    fun heightOf(ratioSum: Float, count: Int) = (width - gap * (count - 1)) / ratioSum
    var onLeft = true
    var i = -1
    while (++i < ratios.size) {
        // At the start of a row, and the last thing hung was not a block.
        if (i == start && rows.lastOrNull()?.block == null && mayLead(i)) {
            val block = blockAt(ratios, i, width, target, gap, onLeft)
            if (block != null) {
                rows += block
                onLeft = !onLeft
                start = block.end
                i = start - 1
                continue
            }
        }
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
