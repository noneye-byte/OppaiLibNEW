package net.fourbakers.oppailib.work

import android.content.Context
import androidx.compose.runtime.mutableStateMapOf
import net.fourbakers.oppailib.data.SourceItem
import net.fourbakers.oppailib.data.SourceSaveRequest
import java.util.UUID

/**
 * What has been sent to be saved out of Browse since the app started, by item.
 *
 * Kept here rather than in the viewer because the viewer is what gets closed. A comic takes
 * the server minutes, and it used to be saved from the reader's own scope: leaving the
 * reader cancelled the request, said the save had failed because "the coroutine scope left
 * the composition", and left the comic to arrive in the library anyway. The save belongs to
 * [ImportWorker] now, and this is how the reader, opened again, knows it is on its way.
 */
internal object SourceSaves {
    private val jobs = mutableStateMapOf<String, UUID>()

    private fun key(sourceId: String, itemId: String) = "$sourceId/$itemId"

    fun jobFor(sourceId: String, itemId: String): UUID? = jobs[key(sourceId, itemId)]

    fun save(context: Context, sourceId: String, item: SourceItem) {
        jobs[key(sourceId, item.id)] = ImportWorker.saveFromSource(
            context,
            sourceId = sourceId,
            req = SourceSaveRequest(
                mediaUrl = item.mediaUrl.ifEmpty { null },
                itemId = item.id,
                pageUrl = item.pageUrl.ifEmpty { null },
                title = item.title.ifEmpty { null },
                kind = item.kind,
                tags = item.tags,
            ),
            label = item.title.ifEmpty { item.kind.replaceFirstChar { it.uppercase() } },
        )
    }
}
