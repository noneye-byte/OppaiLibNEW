package net.fourbakers.oppailib.ui

import net.fourbakers.oppailib.data.SourceComment
import net.fourbakers.oppailib.data.SourceItem

/*
 * What the 4chan screen works out before it draws anything: which board a scrap of text
 * means, how a board is ordered, and who answered whom. The web's fourchan.ts, kept the
 * same so a pasted link or a search means the same thing on both.
 */

/** What someone typed or pasted into the box: a board, or a thread on one. */
internal data class ChanPlace(val board: String, val thread: Long? = null)

/** Every board there is, as of December 2026. One the list has missed still opens, written
 *  with its slashes. */
private val BOARDS = ("3 a aco adv an b bant biz c cgl ck cm co d diy e f fa fit g gd gif h hc his hm hr i ic int j jp k " +
    "lgbt lit m mlp mu n news o out p po pol pw qa qst r r9k s s4s sci soc sp t tg toy trash trv tv u v vg vip vm vmg vp " +
    "vr vrpg vst vt w wg wsg wsr x xs y").split(" ").toSet()

private val THREADS = listOf(
    Regex("""^(?:https?://)?boards\.4chan(?:nel)?\.org/([a-z0-9]+)/(?:thread/)?(\d+).*""", RegexOption.IGNORE_CASE),
    Regex("""^/?([a-z0-9]{1,5})/(?:thread/)?(\d+)/?$""", RegexOption.IGNORE_CASE),
    Regex("""^([a-z0-9]{1,5}):t?(\d+)$""", RegexOption.IGNORE_CASE),
)
private val BOARD_ADDRESSES = listOf(
    Regex("""^(?:https?://)?boards\.4chan(?:nel)?\.org/([a-z0-9]+)/?(?:catalog)?$""", RegexOption.IGNORE_CASE),
    Regex("""^/([a-z0-9]{1,5})/?$""", RegexOption.IGNORE_CASE),
)

/**
 * Reads the ways people write a place on 4chan: "/b/", "b", a board's address, a thread's
 * address, or this app's own "b:t123".
 *
 * The same box searches, so a word with no slashes is a board only when there is a board
 * called that: "sky" is something to look for, and "wg" is somewhere to go.
 */
internal fun parsePlace(raw: String, known: Collection<String> = emptyList()): ChanPlace? {
    val text = raw.trim()
    THREADS.firstNotNullOfOrNull { it.matchEntire(text) }?.let {
        return ChanPlace(it.groupValues[1].lowercase(), it.groupValues[2].toLongOrNull() ?: return null)
    }
    BOARD_ADDRESSES.firstNotNullOfOrNull { it.matchEntire(text) }?.let { return ChanPlace(it.groupValues[1].lowercase()) }
    val word = text.lowercase()
    return if (word in known || word in BOARDS) ChanPlace(word) else null
}

internal enum class ChanSort(val label: String) { ACTIVE("Active"), REPLIES("Most replies"), FILES("Most files"), NEW("Newest") }

/** A board in an order. The site's own is by last post, so that one is left as it came,
 *  pinned threads at the end and all. */
internal fun sortThreads(threads: List<SourceItem>, sort: ChanSort): List<SourceItem> = when (sort) {
    ChanSort.ACTIVE -> threads
    ChanSort.REPLIES -> threads.sortedByDescending { it.replies }
    ChanSort.FILES -> threads.sortedByDescending { it.count }
    ChanSort.NEW -> threads.sortedByDescending { if (it.posted > 0) it.posted else it.postNo }
}

/** Every word somewhere in what is given, in any order and any case. */
internal fun matches(words: String, vararg parts: Any?): Boolean {
    val text = parts.filterNotNull().joinToString(" ").lowercase()
    return words.lowercase().split(Regex("""\s+""")).all { it in text }
}

/** Who answered each post: the posts that quote it, in order. The site shows these under a
 *  post, and they are the only way to follow a conversation forwards. */
internal fun answers(posts: List<SourceComment>): Map<Long, List<Long>> {
    val out = HashMap<Long, MutableList<Long>>()
    for (post in posts) for (quoted in post.quotes) out.getOrPut(quoted) { mutableListOf() } += post.no
    return out
}

/** "just now", "12m", "5h", "3d": how long ago, in as few letters as a card has room for. */
internal fun ago(unix: Long, now: Long = System.currentTimeMillis()): String {
    if (unix <= 0) return ""
    val minutes = (now / 1000 - unix) / 60
    return when {
        minutes < 1 -> "just now"
        minutes < 60 -> "${minutes}m"
        minutes < 60 * 24 -> "${minutes / 60}h"
        else -> "${minutes / 60 / 24}d"
    }
}

/** A thread's title and the words under it. An opening post with no subject is titled by
 *  its first words, which should not then be read out again. */
internal fun threadWords(thread: SourceItem): Pair<String, String> {
    val text = thread.text.trim()
    val flat = text.replace(Regex("""\s+"""), " ")
    val title = thread.title.removeSuffix("…").trim()
    return if (flat.isNotEmpty() && flat.startsWith(title)) "" to text else thread.title to text
}

/** "1 file", "24 files". */
internal fun counted(n: Int, one: String, many: String = one + "s"): String = "$n ${if (n == 1) one else many}"
