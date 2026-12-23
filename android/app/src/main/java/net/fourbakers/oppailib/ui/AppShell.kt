package net.fourbakers.oppailib.ui

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.Logout
import androidx.compose.material.icons.filled.DeveloperBoard
import androidx.compose.material.icons.filled.Download
import androidx.compose.material.icons.filled.FaceRetouchingNatural
import androidx.compose.material.icons.filled.Image
import androidx.compose.material.icons.filled.Movie
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material.icons.filled.SportsEsports
import androidx.compose.material.icons.filled.Visibility
import androidx.compose.material.icons.filled.VisibilityOff
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.work.WorkInfo
import androidx.work.WorkManager
import net.fourbakers.oppailib.data.Media
import net.fourbakers.oppailib.data.Repository
import net.fourbakers.oppailib.data.User
import net.fourbakers.oppailib.ui.theme.Appearance
import net.fourbakers.oppailib.ui.theme.LocalInk
import net.fourbakers.oppailib.work.DownloadQueue
import net.fourbakers.oppailib.work.ImportWorker
import net.fourbakers.oppailib.work.ShareIntake

/**
 * The app's four places, in the order the dock has them: the library, which is what the app
 * is and what it opens on; the two ways it grows, Browse and Create; and Libby.
 *
 * Browse was a chip inside the library for a while, last of nine and past the edge of the
 * screen, with Add in the middle of the bar where a place could have been. Add belongs to
 * the library, so it is on the library's dock beside its search.
 *
 * [id]s are what [net.fourbakers.oppailib.data.Prefs.lastScreen] stores. "games" was a tab
 * once, and still opens where it used to lead.
 */
internal enum class Place(val id: String) {
    LIBRARY(""),
    BROWSE("browse"),
    CREATE("studio"),
    CHAT("chat"),
    ;

    companion object {
        fun from(id: String): Place = entries.firstOrNull { it.id == id } ?: LIBRARY
    }
}

/** What another screen wants of Create: a studio, a prompt to start from, or its gallery. */
data class CreateAsk(val prompt: String = "", val gallery: Boolean = false)

/** Downloads was a place in the drawer; it opens from More now. */
private const val SCREEN_DOWNLOADS = "downloads"

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun AppShell(repo: Repository, onLogout: () -> Unit) {
    val resumeTo = remember { repo.prefs.lastScreen }
    var place by remember { mutableStateOf(Place.from(resumeTo)) }
    var showSettings by remember { mutableStateOf(false) }
    var showDownloads by remember { mutableStateOf(resumeTo == SCREEN_DOWNLOADS) }
    var moreOpen by remember { mutableStateOf(false) }
    var showGpu by remember { mutableStateOf(false) }
    var createMode by remember { mutableStateOf(repo.prefs.lastCreate) }
    var user by remember { mutableStateOf<User?>(null) }
    val library = remember {
        LibraryState(repo.prefs).also {
            if (resumeTo == "games") it.scope = "game"
        }
    }
    val context = LocalContext.current

    LaunchedEffect(Unit) {
        user = runCatching { repo.api.me() }.getOrNull()
        // Signed in: make sure the phone can take a share without opening, and that the
        // share sheet offers it where shares are likely to go. See ShareActivity.
        repo.ensureShareKey()
        ShareIntake.publishShareTarget(context)
    }

    // Anything landing in the library — an upload finishing, a save from Browse, an
    // import worker completing — marks the grid stale, whichever place is up, so it is
    // fresh the next time you look at it.
    LaunchedEffect(repo) { repo.libraryChanges.collect { library.stale = true } }
    LaunchedEffect(Unit) {
        var known: Set<java.util.UUID>? = null
        WorkManager.getInstance(context).getWorkInfosByTagFlow(ImportWorker.TAG).collect { infos ->
            val done = infos.filter { it.state == WorkInfo.State.SUCCEEDED }.map { it.id }.toSet()
            // The first emission is history — imports from earlier runs of the app.
            if (known != null && (done - known!!).isNotEmpty()) library.stale = true
            known = done
        }
    }

    // Hand-offs between places. A hold-menu share is for this visit to chat only, so it
    // is never stored; an open request is a library item some other place wants shown,
    // and returnToChat sends the viewer's close back to the conversation it came from.
    var chatShare by remember { mutableStateOf<Media?>(null) }
    var openRequest by remember { mutableStateOf<Long?>(null) }
    var returnToChat by remember { mutableStateOf(false) }
    var createAsk by remember { mutableStateOf<CreateAsk?>(null) }
    var browseAt by remember { mutableStateOf<String?>(null) }

    // Where the user is, written as they move: Android can end the process without
    // running anything on the way out, so there is no "on the way out" to hook.
    LaunchedEffect(place, showDownloads) {
        repo.prefs.lastScreen = if (showDownloads) SCREEN_DOWNLOADS else place.id
    }
    LaunchedEffect(createMode) { repo.prefs.lastCreate = createMode }

    if (showSettings) {
        SettingsScreen(repo = repo, onBack = { showSettings = false }, onLogout = onLogout)
        return
    }
    if (showDownloads) {
        DownloadsScreen(onBack = { showDownloads = false })
        return
    }
    if (showGpu) {
        GpuScreen(repo = repo, isAdmin = user?.isAdmin == true, onBack = { showGpu = false })
        return
    }

    fun openInLibrary(id: Long, fromChat: Boolean) {
        returnToChat = fromChat
        openRequest = id
        place = Place.LIBRARY
    }
    fun create(mode: String, ask: CreateAsk? = null) { createMode = mode; createAsk = ask; place = Place.CREATE }

    // Back from any other place goes to the library, the way back from a tab goes home
    // in any bottom-bar app. Registered before the places themselves, so a place's own
    // back handling (out of a thread, out of a conversation) comes first.
    BackHandler(enabled = place != Place.LIBRARY) { place = Place.LIBRARY }
    val toLibrary = { place = Place.LIBRARY }

    if (moreOpen) {
        MoreSheet(
            repo = repo,
            user = user,
            onDismiss = { moreOpen = false },
            onCreate = { moreOpen = false; create(it) },
            onGames = { moreOpen = false; library.scope = "game"; library.findGames = true; place = Place.LIBRARY },
            onDownloads = { moreOpen = false; showDownloads = true },
            onGpu = { moreOpen = false; showGpu = true },
            onSettings = { moreOpen = false; showSettings = true },
            onLogout = { moreOpen = false; onLogout() },
        )
    }

    val nav = DockNav(
        place = place,
        libbyFace = !repo.prefs.hideLibby && !Appearance.safe,
        onLibrary = {
            // A second tap on Library goes to the whole of it, as on the web.
            if (place == Place.LIBRARY) library.goHome()
            place = Place.LIBRARY; returnToChat = false
        },
        onBrowse = { place = Place.BROWSE; returnToChat = false },
        onCreate = { place = Place.CREATE; returnToChat = false },
        onChat = { place = Place.CHAT; returnToChat = false },
        onMore = { moreOpen = true },
    )
    // There is no bar here: each place draws the dock itself, with its own row above the
    // way around, so a full-screen viewer has nothing to ask to be hidden.
    CompositionLocalProvider(LocalDockNav provides nav, LocalRepo provides repo) {
        Surface(Modifier.fillMaxSize(), color = MaterialTheme.colorScheme.background) {
            when (place) {
                Place.LIBRARY -> LibraryScreen(
                    repo = repo,
                    state = library,
                    onShareToChat = { media -> chatShare = media; place = Place.CHAT },
                    openRequest = openRequest,
                    onOpenRequestTaken = { openRequest = null },
                    onViewerClosed = {
                        if (returnToChat) { returnToChat = false; place = Place.CHAT }
                    },
                    onCreate = { create("image", it) },
                    onBrowse = { browseAt = it; place = Place.BROWSE },
                    onOpenDownloads = { showDownloads = true },
                )
                Place.BROWSE -> BrowseScreen(repo = repo, startAt = browseAt, onStarted = { browseAt = null }, onBack = toLibrary)
                Place.CHAT -> ChatScreen(
                    repo = repo,
                    onBack = toLibrary,
                    onOpenMedia = { id -> openInLibrary(id, fromChat = true) },
                    sharedMedia = chatShare,
                    onSharedMediaConsumed = { chatShare = null },
                    topLevel = true,
                )
                Place.CREATE -> ImageGenScreen(
                    repo = repo,
                    onBack = toLibrary,
                    onSaved = { repo.notifyLibraryChanged() },
                    mode = createMode,
                    onMode = { createMode = it },
                    ask = createAsk,
                    onAskTaken = { createAsk = null },
                )
            }
        }
    }
}

/**
 * More: what is not on the dock, and the studios by name, since Sprites would otherwise be
 * two taps behind Create.
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun MoreSheet(
    repo: Repository,
    user: User?,
    onDismiss: () -> Unit,
    onCreate: (String) -> Unit,
    onGames: () -> Unit,
    onDownloads: () -> Unit,
    onGpu: () -> Unit,
    onSettings: () -> Unit,
    onLogout: () -> Unit,
) {
    val ink = LocalInk.current
    val downloads = DownloadQueue.items.collectAsState().value.count { it.live }
    MenuSheet(onDismiss) {
        Column(Modifier.padding(horizontal = 12.dp).padding(bottom = 16.dp)) {
            Row(Modifier.fillMaxWidth().padding(horizontal = 8.dp, vertical = 8.dp), verticalAlignment = Alignment.CenterVertically) {
                Initials(user?.username ?: "?", size = 40.dp)
                Spacer(Modifier.width(12.dp))
                Column {
                    Text(user?.username ?: "Signed in", style = MaterialTheme.typography.titleMedium)
                    Text(
                        if (user?.isAdmin == true) "Admin · encrypted vault" else "Encrypted vault",
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                    )
                }
            }
            Spacer(Modifier.height(6.dp))
            Kicker("Create", Modifier.padding(start = 14.dp, top = 6.dp, bottom = 2.dp))
            LitRow(Icons.Filled.Image, "Image studio", false, { onCreate("image") })
            LitRow(Icons.Filled.Movie, "Video studio", false, { onCreate("video") })
            LitRow(Icons.Filled.FaceRetouchingNatural, "Sprites", false, { onCreate("sprites") })
            LitRow(Icons.Filled.DeveloperBoard, "Graphics card", false, onGpu)
            Kicker("Find", Modifier.padding(start = 14.dp, top = 10.dp, bottom = 2.dp))
            LitRow(Icons.Filled.SportsEsports, "Find games", false, onGames)
            LitRow(Icons.Filled.Download, "Downloads", false, onDownloads, note = if (downloads > 0) "$downloads going" else null)
            Hairline(Modifier.padding(vertical = 8.dp))
            LitRow(
                if (Appearance.safe) Icons.Filled.VisibilityOff else Icons.Filled.Visibility,
                "Safe view",
                Appearance.safe,
                {
                    Appearance.safe = !Appearance.safe
                    repo.prefs.safeView = Appearance.safe
                },
                note = if (Appearance.safe) "On" else "Off",
            )
            LitRow(Icons.Filled.Settings, "Settings", false, onSettings)
            LitRow(Icons.AutoMirrored.Filled.Logout, "Sign out", false, onLogout, danger = true)
        }
    }
}
