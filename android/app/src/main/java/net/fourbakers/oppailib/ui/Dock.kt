package net.fourbakers.oppailib.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsFocusedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.ime
import androidx.compose.foundation.layout.isImeVisible
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBars
import androidx.compose.foundation.layout.union
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Explore
import androidx.compose.material.icons.filled.Forum
import androidx.compose.material.icons.filled.GridView
import androidx.compose.material.icons.filled.MoreHoriz
import androidx.compose.material.icons.outlined.AutoAwesome
import androidx.compose.material.icons.outlined.Explore
import androidx.compose.material.icons.outlined.Forum
import androidx.compose.material.icons.outlined.GridView
import androidx.compose.material3.Icon
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.SliderDefaults
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.role
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil.compose.AsyncImage
import net.fourbakers.oppailib.ui.theme.LocalInk

/*
 * The one dock, for Compose: what web/src/views/dock.ts is to the web. A single bar floats
 * at the foot of every screen, with the way around the app along the bottom of it and,
 * above that, whatever the screen is worked with: search over the library, the message
 * box with Libby, the prompt in the studios. The screens draw it themselves, so the row
 * above is theirs to fill, and take the way around from [LocalDockNav].
 */

/** Where you are and how to get to the rest. The shell provides it. */
internal class DockNav(
    val place: Place,
    /** Whether Libby may show her face here. Without it she is "Chat" and a glyph. */
    val libbyFace: Boolean,
    val onLibrary: () -> Unit,
    val onBrowse: () -> Unit,
    val onCreate: () -> Unit,
    val onChat: () -> Unit,
    val onMore: () -> Unit,
)

internal val LocalDockNav = staticCompositionLocalOf<DockNav?> { null }

/**
 * The bar. [row] is the screen's own part. The way around steps aside while the keyboard
 * is up: it would sit between the keys and what is being typed, and cost two lines of it.
 *
 * It pads for the navigation bar and the keyboard itself, so it goes at the very bottom of
 * a screen that has not already done so.
 */
@OptIn(ExperimentalLayoutApi::class)
@Composable
internal fun Dock(modifier: Modifier = Modifier, nav: Boolean = true, row: (@Composable ColumnScope.() -> Unit)? = null) {
    val ink = LocalInk.current
    val around = if (nav && !WindowInsets.isImeVisible) LocalDockNav.current else null
    val room = Modifier.windowInsetsPadding(WindowInsets.navigationBars.union(WindowInsets.ime))
    // Nothing to draw still leaves the keyboard's room, so what is above it stays above it.
    if (around == null && row == null) { Spacer(modifier.fillMaxWidth().then(room)); return }
    Box(
        modifier.fillMaxWidth().then(room)
            .padding(start = 10.dp, end = 10.dp, top = 6.dp, bottom = 10.dp),
        contentAlignment = Alignment.BottomCenter,
    ) {
        Surface(
            // A tablet's dock stays the width a thumb can cross.
            modifier = Modifier.widthIn(max = 640.dp).fillMaxWidth(),
            shape = RoundedCornerShape(20.dp),
            color = ink.dock,
            contentColor = ink.onDock,
            shadowElevation = 12.dp,
        ) {
            Column(Modifier.padding(8.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                row?.invoke(this)
                if (around != null) Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(2.dp)) {
                    DockPlace("Library", Icons.Outlined.GridView, Icons.Filled.GridView, around.place == Place.LIBRARY, around.onLibrary)
                    DockPlace("Browse", Icons.Outlined.Explore, Icons.Filled.Explore, around.place == Place.BROWSE, around.onBrowse)
                    DockPlace("Create", Icons.Outlined.AutoAwesome, Icons.Filled.AutoAwesome, around.place == Place.CREATE, around.onCreate)
                    DockPlace(
                        if (around.libbyFace) "Libby" else "Chat", Icons.Outlined.Forum, Icons.Filled.Forum,
                        around.place == Place.CHAT, around.onChat, face = around.libbyFace,
                    )
                    DockPlace("More", Icons.Filled.MoreHoriz, Icons.Filled.MoreHoriz, false, around.onMore)
                }
            }
        }
    }
}

@Composable
private fun RowScope.DockPlace(label: String, icon: ImageVector, iconOn: ImageVector, on: Boolean, onClick: () -> Unit, face: Boolean = false) {
    val ink = LocalInk.current
    val color = if (on) ink.onDockPill else ink.onDock
    Column(
        Modifier.weight(1f).height(54.dp).clip(RoundedCornerShape(14.dp))
            .background(if (on) ink.dockPill else Color.Transparent)
            .clickable(onClick = onClick)
            .semantics { role = Role.Tab; selected = on },
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center,
    ) {
        if (face) AsyncImage(
            model = "file:///android_asset/$LIBBY_PFP_ASSET",
            contentDescription = null,
            contentScale = ContentScale.Crop,
            modifier = Modifier.size(24.dp).clip(CircleShape),
        ) else Icon(if (on) iconOn else icon, contentDescription = null, tint = color, modifier = Modifier.size(24.dp))
        Text(
            label,
            style = MaterialTheme.typography.labelMedium.copy(fontSize = 13.sp, lineHeight = 17.sp, fontWeight = if (on) FontWeight.Bold else FontWeight.Medium),
            color = color,
            maxLines = 1,
        )
    }
}

/** A row on the dock: the field, and the buttons beside it. */
@Composable
internal fun DockRow(modifier: Modifier = Modifier, content: @Composable RowScope.() -> Unit) {
    Row(modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(6.dp), verticalAlignment = Alignment.Bottom, content = content)
}

/**
 * The field set into the dock. One line for a search, several for a message or a prompt;
 * [leading] and [trailing] sit inside it, on the field's own colour.
 */
@Composable
internal fun DockField(
    value: String,
    onValueChange: (String) -> Unit,
    placeholder: String,
    modifier: Modifier = Modifier,
    icon: ImageVector? = null,
    minLines: Int = 1,
    maxLines: Int = 1,
    enabled: Boolean = true,
    clearable: Boolean = false,
    keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
    onDone: (() -> Unit)? = null,
    leading: (@Composable RowScope.() -> Unit)? = null,
    trailing: (@Composable RowScope.() -> Unit)? = null,
) = DockFieldBox(modifier, value.isEmpty(), placeholder, icon, leading, {
    if (clearable && value.isNotEmpty()) DockInner(Icons.Filled.Close, "Clear", { onValueChange("") })
    trailing?.invoke(this)
}) { interaction ->
    val ink = LocalInk.current
    BasicTextField(
        value = value,
        onValueChange = onValueChange,
        enabled = enabled,
        singleLine = maxLines == 1,
        minLines = minLines,
        maxLines = maxLines,
        textStyle = MaterialTheme.typography.bodyLarge.copy(color = ink.onDockField),
        cursorBrush = SolidColor(ink.onDockField),
        interactionSource = interaction,
        keyboardOptions = keyboardOptions,
        keyboardActions = KeyboardActions(onAny = { onDone?.invoke() ?: defaultKeyboardAction(keyboardOptions.imeAction) }),
        modifier = Modifier.fillMaxWidth().semantics { contentDescription = placeholder },
    )
}

/** The field's shell, for a text field that keeps its own selection (the prompt does). */
@Composable
internal fun DockFieldBox(
    modifier: Modifier,
    empty: Boolean,
    placeholder: String,
    icon: ImageVector? = null,
    leading: (@Composable RowScope.() -> Unit)? = null,
    trailing: (@Composable RowScope.() -> Unit)? = null,
    field: @Composable (MutableInteractionSource) -> Unit,
) {
    val ink = LocalInk.current
    val interaction = remember { MutableInteractionSource() }
    val focused by interaction.collectIsFocusedAsState()
    val shape = RoundedCornerShape(14.dp)
    CompositionLocalProvider(LocalContentColor provides ink.onDockField) {
        Row(
            modifier.heightIn(min = 48.dp).clip(shape).background(ink.dockField)
                .border(2.dp, if (focused) ink.onDock.copy(alpha = 0.7f) else Color.Transparent, shape),
            verticalAlignment = Alignment.Bottom,
        ) {
            if (icon != null) Box(Modifier.padding(start = 12.dp).height(48.dp), Alignment.Center) {
                Icon(icon, contentDescription = null, modifier = Modifier.size(22.dp))
            }
            leading?.invoke(this)
            Box(
                Modifier.weight(1f).align(Alignment.CenterVertically).padding(start = if (leading == null) 12.dp else 4.dp, end = 8.dp, top = 11.dp, bottom = 11.dp),
                contentAlignment = Alignment.TopStart,
            ) {
                if (empty) Text(
                    placeholder,
                    style = MaterialTheme.typography.bodyLarge,
                    color = ink.onDockField.copy(alpha = 0.72f),
                    maxLines = 2,
                    overflow = TextOverflow.Ellipsis,
                )
                field(interaction)
            }
            trailing?.invoke(this)
        }
    }
}

/** A glyph inside a [DockField]. [on] fills it, for a filter that is holding something back. */
@Composable
internal fun DockInner(icon: ImageVector, label: String, onClick: () -> Unit, on: Boolean = false, enabled: Boolean = true) {
    val ink = LocalInk.current
    Box(Modifier.size(width = 42.dp, height = 48.dp), Alignment.Center) {
        Box(
            Modifier.size(38.dp).clip(RoundedCornerShape(10.dp)).background(if (on) ink.dockPill else Color.Transparent)
                .clickable(enabled = enabled, onClick = onClick),
            Alignment.Center,
        ) { Icon(icon, contentDescription = label, tint = (if (on) ink.onDockPill else ink.onDockField).copy(alpha = if (enabled) 1f else 0.45f), modifier = Modifier.size(22.dp)) }
    }
}

/** A small button on the viewers' bar, which has several in a row and little height. */
@Composable
internal fun BarIcon(icon: ImageVector, label: String, onClick: () -> Unit, on: Boolean = false, enabled: Boolean = true) {
    val ink = LocalInk.current
    Box(
        Modifier.size(44.dp).clip(RoundedCornerShape(12.dp)).background(if (on) ink.dockPill else Color.Transparent)
            .clickable(enabled = enabled, onClick = onClick, role = Role.Button),
        Alignment.Center,
    ) { Icon(icon, contentDescription = label, tint = (if (on) ink.onDockPill else ink.onDock).copy(alpha = if (enabled) 1f else 0.45f), modifier = Modifier.size(24.dp)) }
}

/** A square button beside the field. [strong] is the one the row is for: send, generate. */
@Composable
internal fun DockButton(
    icon: ImageVector,
    label: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    strong: Boolean = false,
    enabled: Boolean = true,
    /** A small count at its corner: uploads on their way. */
    badge: Int = 0,
) {
    val ink = LocalInk.current
    Box(
        modifier.size(48.dp).clip(RoundedCornerShape(14.dp))
            .background(if (strong) ink.onDock.copy(alpha = if (enabled) 1f else 0.4f) else ink.dockButton)
            .clickable(enabled = enabled, onClick = onClick),
        contentAlignment = Alignment.Center,
    ) {
        Icon(icon, contentDescription = label, tint = (if (strong) ink.dock else ink.onDock).copy(alpha = if (enabled || strong) 1f else 0.45f), modifier = Modifier.size(24.dp))
        if (badge > 0) Box(
            Modifier.align(Alignment.TopEnd).padding(4.dp).clip(CircleShape).background(ink.dockPill).padding(horizontal = 5.dp),
        ) { Text("$badge", style = MaterialTheme.typography.labelSmall.copy(fontSize = 11.sp, lineHeight = 15.sp), color = ink.onDockPill) }
    }
}

/** A button on the dock with words on it: "Generate", "Make the clip". */
@Composable
internal fun DockGo(text: String, onClick: () -> Unit, modifier: Modifier = Modifier, icon: ImageVector? = null, enabled: Boolean = true, strong: Boolean = true) {
    val ink = LocalInk.current
    val color = if (strong) ink.dock else ink.onDock
    Row(
        modifier.height(48.dp).clip(RoundedCornerShape(14.dp))
            .background(if (strong) ink.onDock.copy(alpha = if (enabled) 1f else 0.4f) else ink.dockButton)
            .clickable(enabled = enabled, onClick = onClick, role = Role.Button).padding(horizontal = 16.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.Center,
    ) {
        if (icon != null) {
            Icon(icon, contentDescription = null, tint = color, modifier = Modifier.size(20.dp))
            Spacer(Modifier.width(8.dp))
        }
        Text(text, style = MaterialTheme.typography.labelLarge, color = color.copy(alpha = if (enabled || strong) 1f else 0.5f), maxLines = 1, overflow = TextOverflow.Ellipsis)
    }
}

// ── the words across the top ─────────────────────────────────────────────────

/** One of the header's words. [count] rides beside it; [working] puts a dot there. */
internal data class Word(val id: String, val label: String, val count: String? = null, val working: Boolean = false)

/**
 * A screen's places as large words across the top: the library's kinds, Browse's sites, the
 * studios. They scroll sideways, and the one you are on is brought into view, since the
 * last of them starts out past the edge.
 */
@Composable
internal fun Words(
    words: List<Word>,
    selected: String?,
    onSelect: (String) -> Unit,
    modifier: Modifier = Modifier,
    actions: (@Composable RowScope.() -> Unit)? = null,
) {
    val c = MaterialTheme.colorScheme
    val row = rememberLazyListState()
    val at = words.indexOfFirst { it.id == selected }
    LaunchedEffect(at, words.size) {
        if (at < 0) return@LaunchedEffect
        val seen = row.layoutInfo.visibleItemsInfo.firstOrNull { it.index == at }
        val whole = seen != null && seen.offset >= 0 && seen.offset + seen.size <= row.layoutInfo.viewportEndOffset
        // One in from the left, so the word before it still shows there is one.
        if (!whole) row.animateScrollToItem((at - 1).coerceAtLeast(0))
    }
    Row(
        modifier.fillMaxWidth().background(c.background).windowInsetsPadding(WindowInsets.statusBars).height(56.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        LazyRow(
            state = row,
            modifier = Modifier.weight(1f),
            contentPadding = PaddingValues(horizontal = 10.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            itemsIndexed(words, key = { _, w -> w.id }) { _, w ->
                val on = w.id == selected
                Row(
                    Modifier.clip(RoundedCornerShape(10.dp)).clickable { onSelect(w.id) }
                        .semantics { role = Role.Tab; this.selected = on }.padding(horizontal = 7.dp, vertical = 8.dp),
                ) {
                    Text(
                        w.label,
                        style = MaterialTheme.typography.titleLarge.copy(fontSize = 23.sp, lineHeight = 30.sp),
                        color = if (on) c.onSurface else c.onSurfaceVariant.copy(alpha = 0.72f),
                        maxLines = 1,
                    )
                    if (w.count != null) Text(
                        w.count,
                        style = MaterialTheme.typography.labelSmall,
                        color = c.onSurfaceVariant,
                        modifier = Modifier.padding(start = 3.dp),
                    )
                    if (w.working) Box(Modifier.padding(start = 4.dp, top = 5.dp).size(8.dp).clip(CircleShape).background(c.primary))
                }
            }
        }
        if (actions != null) Row(
            Modifier.padding(end = 8.dp),
            horizontalArrangement = Arrangement.spacedBy(2.dp),
            verticalAlignment = Alignment.CenterVertically,
            content = actions,
        )
    }
}

// ── over a picture ───────────────────────────────────────────────────────────

/** The viewers' dock: the same bar, holding a player's or a comic's controls. */
@Composable
internal fun ViewerDock(modifier: Modifier = Modifier, content: @Composable ColumnScope.() -> Unit) {
    // A tap that misses a control is not a tap on the picture behind it.
    Dock(modifier.pointerInput(Unit) { detectTapGestures { } }, nav = false, row = content)
}

/**
 * The words over a picture: its title, where you are in the run of them, and what can be
 * done to it. On a fade rather than a bar, which used to cut a hard edge across the top of
 * every picture.
 */
@Composable
internal fun ViewerTop(title: String, place: String, actions: @Composable RowScope.() -> Unit) {
    CompositionLocalProvider(LocalContentColor provides Color.White) {
        Row(
            Modifier.fillMaxWidth().background(Brush.verticalGradient(listOf(Color(0xD9000000), Color(0x8C000000), Color.Transparent)))
                .pointerInput(Unit) { detectTapGestures { } }
                .windowInsetsPadding(WindowInsets.statusBars).padding(start = 16.dp, end = 4.dp, top = 6.dp, bottom = 22.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Column(Modifier.weight(1f)) {
                Text(title, style = MaterialTheme.typography.titleMedium, maxLines = 1, overflow = TextOverflow.Ellipsis)
                Text(place, style = MaterialTheme.typography.bodySmall, color = Color.White.copy(alpha = 0.85f))
            }
            actions()
        }
    }
}

/** A slider on the dock, whose track has to show against the dock and not the page. */
@Composable
internal fun dockSlider() = SliderDefaults.colors(
    thumbColor = LocalInk.current.onDock,
    activeTrackColor = LocalInk.current.onDock,
    inactiveTrackColor = LocalInk.current.onDock.copy(alpha = 0.25f),
)
