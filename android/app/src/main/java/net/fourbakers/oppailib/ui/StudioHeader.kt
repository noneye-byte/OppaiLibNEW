package net.fourbakers.oppailib.ui

import androidx.compose.material.icons.filled.Image
import androidx.compose.runtime.Composable

private val STUDIOS = listOf("image" to "Image", "video" to "Video", "sprites" to "Sprites")

/**
 * Create's words: the three studios, and the pages they share — the gallery, Civitai and
 * training. They were two rows once, a switch over a line of buttons, and between them and
 * the setup rail a third of the screen had gone before the picture. A dot on a studio says
 * something is being made there; Video's counts its clips.
 */
@Composable
internal fun StudioHeader(
    mode: String,
    onMode: (String) -> Unit,
    page: String?,
    onPage: (String?) -> Unit,
    civitai: Boolean,
    busy: Boolean,
    clipsBusy: Int,
) {
    val words = STUDIOS.map { (id, label) ->
        Word(
            id, label,
            count = clipsBusy.takeIf { id == "video" && it > 0 }?.toString(),
            working = when (id) { "video" -> clipsBusy > 0; "image" -> busy && mode != "sprites"; else -> busy && mode == "sprites" },
        )
    } + listOfNotNull(Word("gallery", "Gallery"), Word("civitai", "Civitai").takeIf { civitai }, Word("train", "Train"))
    Words(
        words,
        page ?: mode,
        { id -> if (STUDIOS.any { it.first == id }) onMode(id) else onPage(id) },
        actions = { GpuSwitchChip() },
    )
}
