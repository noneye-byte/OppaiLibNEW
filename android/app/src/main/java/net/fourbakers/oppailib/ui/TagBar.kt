package net.fourbakers.oppailib.ui

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ArrowDropDown
import androidx.compose.material.icons.filled.CheckBox
import androidx.compose.material.icons.filled.CheckBoxOutlineBlank
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.LocalOffer
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.delay
import net.fourbakers.oppailib.data.Repository
import net.fourbakers.oppailib.data.TagCount

// The tags over a kind's wall, as on the web (tag-chips.ts): the most used as chips, a menu
// that searches the rest, and several at once, which a picture must then carry all of. The
// server leaves 1girl, 1boy and photo out of the most used, being on nearly everything; the
// menu finds them when they are asked for.

/** Past this many the menu is quicker than the row. */
internal const val CHIPS_SHOWN = 24

private const val MENU_SHOWN = 60

/** A tag as it is read: the tagger writes long_hair. One that is a face (^_^) is left be. */
internal fun tagLabel(name: String): String =
    if (Regex("[a-zA-Z0-9]_[a-zA-Z0-9(]").containsMatchIn(name)) name.replace('_', ' ') else name

/** What is picked first, so there is always a sign of why the wall is short, then the most
 *  used of the rest. */
internal fun chipRow(top: List<String>, picked: List<String>, most: Int = CHIPS_SHOWN): List<Pair<String, Boolean>> =
    picked.map { it to true } + top.filter { it !in picked }.take((most - picked.size).coerceAtLeast(0)).map { it to false }

internal fun toggleTag(picked: List<String>, name: String): List<String> = if (name in picked) picked - name else picked + name

@Composable
internal fun TagBar(repo: Repository, kind: String, top: List<String>, picked: List<String>, onPicked: (List<String>) -> Unit) {
    if (top.isEmpty() && picked.isEmpty()) return
    var menu by remember(kind) { mutableStateOf(false) }
    LazyRow(
        Modifier.fillMaxWidth().padding(bottom = 4.dp),
        contentPadding = PaddingValues(horizontal = 16.dp),
        horizontalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        item(key = "all") {
            FilterChip(false, { menu = true }, { Text("All tags") },
                leadingIcon = { Icon(Icons.Filled.LocalOffer, contentDescription = null, modifier = Modifier.size(18.dp)) },
                trailingIcon = { Icon(Icons.Filled.ArrowDropDown, contentDescription = null, modifier = Modifier.size(18.dp)) })
        }
        items(chipRow(top, picked), key = { it.first }) { (name, on) ->
            FilterChip(on, { onPicked(toggleTag(picked, name)) }, { Text(tagLabel(name)) },
                trailingIcon = if (on) ({ Icon(Icons.Filled.Close, contentDescription = "Remove", modifier = Modifier.size(16.dp)) }) else null)
        }
    }
    if (menu) TagMenu(repo, kind, picked, onPicked) { menu = false }
}

/** Every tag of the kind, searched as you type. It stays open while tags are picked. */
@Composable
private fun TagMenu(repo: Repository, kind: String, picked: List<String>, onPicked: (List<String>) -> Unit, onDismiss: () -> Unit) {
    var words by remember { mutableStateOf("") }
    var found by remember { mutableStateOf<List<TagCount>?>(null) }
    var failed by remember { mutableStateOf(false) }
    LaunchedEffect(words) {
        if (words.isNotEmpty()) delay(180)
        runCatching { repo.web.topTags(kind, MENU_SHOWN, words.trim().ifEmpty { null }) }
            .onSuccess { found = it.items; failed = false }
            .onFailure { failed = found == null }
    }
    MenuSheet(onDismiss) {
        Column(Modifier.padding(horizontal = 12.dp).padding(bottom = 16.dp)) {
            DockField(words, { words = it }, "Search tags", Modifier.fillMaxWidth().padding(bottom = 8.dp), icon = Icons.Filled.Search, clearable = true)
            if (picked.isNotEmpty()) Row(Modifier.fillMaxWidth().padding(start = 12.dp), verticalAlignment = Alignment.CenterVertically) {
                Text("${picked.size} picked", style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant, modifier = Modifier.weight(1f))
                TextButton(onClick = { onPicked(emptyList()) }) { Text("Clear", color = MaterialTheme.colorScheme.onSurface) }
            }
            val list = found
            when {
                failed -> Note("Couldn't load the tags.")
                list == null -> Note("Loading…")
                list.isEmpty() -> Note("No tag like that here.")
                else -> list.forEach { tag ->
                    val on = tag.name in picked
                    LitRow(if (on) Icons.Filled.CheckBox else Icons.Filled.CheckBoxOutlineBlank, tagLabel(tag.name), false,
                        { onPicked(toggleTag(picked, tag.name)) }, note = compactCount(tag.count))
                }
            }
        }
    }
}

@Composable
private fun Note(text: String) = Text(
    text, style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant,
    modifier = Modifier.heightIn(min = 48.dp).padding(12.dp),
)
