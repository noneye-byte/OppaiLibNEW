package net.fourbakers.oppailib.data

import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.json.JsonObject

@Serializable
data class MediaTag(
    val id: Long = 0,
    val name: String,
    val category: String = "general",
    val source: String? = null,
    val score: Double? = null,
    /** How much of the item this tag describes, 0..1: for a video, the share of
        sampled frames it was seen in. Null means unmeasured, which reads as the whole
        item. */
    val weight: Double? = null,
)

@Serializable
data class Media(
    val id: Long,
    val kind: String,
    val sha256: String,
    val size: Long,
    val title: String = "",
    val notes: String? = null,
    /** What the vision model said the picture shows; only on a single fetched item. */
    val description: String? = null,
    val source: String? = null,
    val rating: Int = 0,
    val favorite: Boolean = false,
    val duration: Double? = null,
    val width: Int? = null,
    val height: Int? = null,
    val pageCount: Int? = null,
    val hasThumb: Boolean = false,
    /** Where to actually get a game — usually its store page. */
    val download: String? = null,
    /** Screenshot URLs for a game. They live on the origin site, not on us. */
    val gallery: List<String> = emptyList(),
    /** Where a game came from and what the site last said about it, and the desktop
     *  launcher's side of it. Only on a single fetched game, never on list pages. */
    val remote: GameRemote? = null,
    val launchy: GameLaunchy? = null,
    val tags: List<MediaTag> = emptyList(),
    val createdAt: Long = 0,
    val updatedAt: Long = 0,
) {
    /**
     * The platforms the scraper found, lowercased. Filed as their own tag category,
     * so this is a fact about the release and not a guess from a general tag that
     * might just be describing the subject matter.
     */
    val platforms: List<String>
        get() = tags.filter { it.category == "platform" }.map { it.name.lowercase() }

    /**
     * Null when the source never told us — which is not the same as "no". Games
     * imported before the scraper learned to read platforms have no platform tags
     * at all, and claiming those don't run on Android would be a lie.
     */
    val runsOnAndroid: Boolean?
        get() = if (platforms.isEmpty()) null else "android" in platforms
}

/**
 * Whether a comic's archive can be paged through in-app, and how many pages it
 * holds. [reason] carries the server's explanation when it can't be opened (an
 * unsupported archive format, say) so the reader can show it instead of a blank.
 */
@Serializable
data class ComicInfo(
    val readable: Boolean = false,
    val pages: Int = 0,
    val reason: String? = null,
)

/**
 * An edit to one item. Every field is nullable and defaults to null, and the Json
 * encoder omits defaults — so a patch carries only what the user actually touched,
 * and the server leaves the rest of the row alone. Sending `favorite = false` still
 * writes, because false differs from the null default.
 */
@Serializable
data class MediaPatch(
    val title: String? = null,
    val notes: String? = null,
    /** The vision model's prose, edited by hand; "" clears it. */
    val description: String? = null,
    /** Stars, 0–5. Zero means unrated; the server clamps anything out of range. */
    val rating: Int? = null,
    val favorite: Boolean? = null,
    val addTags: List<String> = emptyList(),
    val removeTags: List<String> = emptyList(),
)

/** [action] is "delete" or "update"; [patch] is ignored for a delete. */
@Serializable
data class BulkRequest(
    val action: String,
    val ids: List<Long>,
    val patch: MediaPatch = MediaPatch(),
)

/**
 * Which ids the server actually applied the action to. One bad id doesn't sink the
 * batch, so the two lists are how the caller learns a partial result happened.
 */
@Serializable
data class BulkResponse(
    val ok: List<Long> = emptyList(),
    val failed: List<Long> = emptyList(),
)

@Serializable
data class KindStat(val kind: String, val count: Long = 0, val bytes: Long = 0)

@Serializable
data class Stats(
    val kinds: List<KindStat> = emptyList(),
    val items: Long = 0,
    val bytes: Long = 0,
    val tags: Long = 0,
)

@Serializable
data class PasswordRequest(
    val current: String,
    @SerialName("new") val newPassword: String,
)

/**
 * The APK this server is offering. [available] is false when the image was built
 * without one.
 *
 * There is no version number here, and that's deliberate: the server holds a file,
 * not a release manifest, and an operator can drop their own build into /config. So
 * the app decides whether an update is on offer by comparing [sha256] against the
 * hash of the APK it is itself running — a build that differs is a build worth
 * offering, and after installing it the two hashes agree and the offer goes away.
 */
@Serializable
data class ApkInfo(
    val available: Boolean = false,
    val size: Long = 0,
    val sha256: String = "",
    val modified: Long = 0,
    val filename: String = "oppailib.apk",
)

@Serializable
data class User(val id: Long, val username: String, val isAdmin: Boolean = false)

/**
 * [client] identifies this as the phone app rather than a browser.
 *
 * It is load-bearing, not decoration: the server idles browser sessions out after an
 * hour and drops them when it restarts. A phone is a device you own and signed in on
 * once — there is nobody at the keyboard to re-authenticate it — so the app says who
 * it is and the server exempts it from both rules.
 */
@Serializable
data class LoginRequest(
    val username: String,
    val password: String,
    val client: String = "android",
)

@Serializable
data class LoginResponse(val token: String, val user: User)

@Serializable
data class MediaListResponse(
    val items: List<Media> = emptyList(),
    /** How many match the query in all, so the grid knows whether to ask for more. */
    val total: Int = 0,
)

/**
 * One backed-up save file for a game.
 *
 * Not a [Media]: a save is an attachment on a game, so it never appears in the
 * library grid, in search, or in tagging. [createdAt] is unix seconds.
 */
@Serializable
data class GameSave(
    val id: Long,
    val gameId: Long,
    val label: String = "",
    val size: Long = 0,
    val sha256: String = "",
    val createdAt: Long = 0,
)

@Serializable
data class GameSaveListResponse(val items: List<GameSave> = emptyList())

/**
 * Where a game came from — an itch.io page or an F95zone thread — and what the site
 * said about it the last time anyone looked. [knownVersion] is what you have,
 * [latestVersion] what the site reports; [hasUpdate] is the server's lenient
 * comparison of the two, so "v0.7" and "0.7" never read as an update.
 */
@Serializable
data class GameRemote(
    val site: String = "",
    val label: String = "",
    val id: String = "",
    val url: String = "",
    val knownVersion: String = "",
    val latestVersion: String = "",
    val changelog: String = "",
    val checkedAt: Long = 0,
    val updateSeenAt: Long = 0,
    val hasUpdate: Boolean = false,
)

/** Launchy's side of a game: installed on the PC, played this long, this entry. */
@Serializable
data class GameLaunchy(
    val launchyId: String = "",
    val installed: Boolean = false,
    val version: String = "",
    val playSeconds: Long = 0,
    val lastPlayed: Long = 0,
    val launchCount: Long = 0,
    val updatedAt: Long = 0,
)

/** Whether Launchy is connected right now, and which games it is running. */
@Serializable
data class LaunchyStatus(
    val connected: Boolean = false,
    val name: String = "",
    val lastSeen: Long = 0,
    val running: List<Long> = emptyList(),
    val pending: Int = 0,
)

/** A launch request queued for Launchy. [status] is pending, sent, done or failed. */
@Serializable
data class LaunchCommand(
    val id: String = "",
    val action: String = "",
    val gameId: Long = 0,
    val status: String = "pending",
    val error: String = "",
    val createdAt: Long = 0,
    val doneAt: Long = 0,
)

@Serializable
data class LaunchRequest(val gameId: Long)

@Serializable
data class GameCheckResponse(val remote: GameRemote, val changed: Boolean = false, val error: String = "")

// ── The game catalogues: itch.io and F95zone ──────────────────────────────────
//
// The phone browses both through the server, which is the only thing that holds a
// session on either site. Nothing here reaches itch.io or F95zone from the handset:
// a card's thumbnail comes back through the scrape proxy like every other remote
// picture, and adding a game is a URL handed to the same importer a pasted link goes
// through. See the backend's gamesites package for why a catalogue is browsed signed
// in or not at all — F95zone hides threads and every download link from guests, so a
// listing read signed out is a listing that quietly shows half of what is there.

/**
 * Whether a game site is signed in, and as whom when it will say.
 *
 * [password] is always false now: neither site can be signed in to from a server.
 * [via] is "launchy" for F95zone, which the server reads through Launchy's browser on
 * the PC, and [note] says in a sentence what is missing when a site cannot be read.
 */
@Serializable
data class GameSiteAccount(
    val site: String = "",
    val label: String = "",
    val signedIn: Boolean = false,
    val user: String = "",
    val password: Boolean = false,
    val via: String = "",
    val note: String = "",
)

/** One ordering a site's listing offers. [key] is passed straight back to it. */
@Serializable
data class GameSort(val key: String = "", val label: String = "")

/**
 * The catalogues and what each will sort by.
 *
 * [sorts] is keyed by site name rather than being a field per site: the two sites
 * offer different orderings and the server is the one that knows them, so a phone
 * that hard-coded either list would show a sort F95zone had dropped.
 */
@Serializable
data class GameSitesResponse(
    val sites: List<GameSiteAccount> = emptyList(),
    val sorts: Map<String, List<GameSort>> = emptyMap(),
    val itchNsfw: Boolean = false,
)

/** The body of a sign-in: a password for F95zone, or a session cookie for either. */
@Serializable
data class GameSiteLoginRequest(
    val username: String = "",
    val password: String = "",
    val cookie: String = "",
)

/**
 * One search result on a game site. Nothing here is in the library unless
 * [libraryId] says which entry it already is — which is what lets a card say
 * "On your shelf" instead of offering to add it twice.
 */
@Serializable
data class GameSiteItem(
    val site: String = "",
    val id: String = "",
    val title: String = "",
    val developer: String = "",
    val version: String = "",
    val description: String = "",
    val url: String = "",
    val thumbnail: String = "",
    val images: List<String> = emptyList(),
    val tags: List<String> = emptyList(),
    val rating: Double = 0.0,
    val webPlayable: Boolean = false,
    val nsfw: Boolean = false,
    val libraryId: Long = 0,
)

@Serializable
data class GameSiteListing(
    val items: List<GameSiteItem> = emptyList(),
    val page: Int = 1,
    val hasMore: Boolean = false,
)

@Serializable
data class GameBrowseDetailRequest(val item: GameSiteItem)

/**
 * A result's own page, read.
 *
 * [degraded] means the read did not fully succeed and what came back is the listing's
 * own thinner data — worth saying out loud rather than showing a half-empty sheet as
 * though the page were simply sparse.
 */
@Serializable
data class GameBrowseDetailResponse(val item: GameSiteItem, val degraded: Boolean = false)

@Serializable
data class GameBrowseAddRequest(val url: String, val id: String = "", val version: String = "")

/** [created] is false when the game was already on the shelf, which is not an error. */
@Serializable
data class GameBrowseAddResponse(
    val id: Long = 0,
    val created: Boolean = false,
    val media: Media? = null,
    val remote: GameRemote? = null,
)

/** How far a check-everything sweep has got. [current] is the title being read now. */
@Serializable
data class GameUpdateSweep(
    val running: Boolean = false,
    val done: Int = 0,
    val total: Int = 0,
    val current: String = "",
    val lastRun: Long = 0,
    val found: Int = 0,
    val errors: Int = 0,
)

@Serializable
data class GameUpdateItem(
    val id: Long = 0,
    val title: String = "",
    val hasThumb: Boolean = false,
    val remote: GameRemote = GameRemote(),
)

@Serializable
data class GameUpdatesResponse(
    val items: List<GameUpdateItem> = emptyList(),
    val tracked: Int = 0,
    val sweep: GameUpdateSweep = GameUpdateSweep(),
)

@Serializable
data class GameUpdatesCheckResponse(val started: Boolean = false, val sweep: GameUpdateSweep = GameUpdateSweep())

/**
 * Whether a game can be played in the browser, and how.
 *
 * [mode] is `local` for an imported HTML5 build the server hosts and sandboxes, or
 * `embed` for itch.io's own iframe — used only when there is nothing to host, since
 * itch never offers a browser game's HTML as a download. An embed loads from itch
 * directly and is not stored in the library.
 */
@Serializable
data class GamePlayInfo(
    val playable: Boolean = false,
    val mode: String = "local",
    val entry: String = "",
    val embedUrl: String = "",
)

@Serializable
data class UploadResponse(val id: Long, val sha256: String, val deduped: Boolean)

/**
 * A resumable upload as the server sees it.
 *
 * [received] is the authoritative list of chunk indices it already holds. The client
 * sends the complement of that set — which is the whole reason an upload can survive
 * the app being killed halfway through a two-gigabyte video.
 */
@Serializable
data class UploadSession(
    val id: String,
    val filename: String = "",
    val title: String = "",
    val size: Long = 0,
    val chunkSize: Long = 0,
    val mime: String = "",
    val kind: String = "",
    val status: String = "open",
    val received: List<Int> = emptyList(),
    val receivedBytes: Long = 0,
    val chunkCount: Int = 0,
    val mediaId: Long = 0,
    val error: String = "",
    val createdAt: Long = 0,
    val updatedAt: Long = 0,
)

@Serializable
data class UploadSessionList(val items: List<UploadSession> = emptyList())

@Serializable
data class CreateUploadRequest(
    val filename: String,
    val size: Long,
    val mime: String = "",
    val title: String = "",
    val kind: String = "",
    /** Name, size and last-modified: what makes a second attempt resume the first
        rather than upload the same file twice. */
    val fingerprint: String,
    val chunkSize: Long = 0,
)

@Serializable
data class CompleteUploadRequest(val sha256: String = "")

@Serializable
data class CompleteUploadResponse(
    val id: Long = 0,
    val sha256: String = "",
    val deduped: Boolean = false,
    val kind: String = "",
    val status: String = "",
)

@Serializable
data class AutotagResponse(val tags: List<MediaTag> = emptyList())

@Serializable
data class DescribeResponse(val description: String = "")

@Serializable
data class HealthResponse(
    val status: String,
    val aiEnabled: Boolean = false,
    val aiTagger: String = "",
)

/** One emoji on one message, and whose it is: "user" or "assistant". */
@Serializable
data class ChatReaction(
    val emoji: String,
    val by: String = "user",
)

/** What a reply carries when she reacted: the emoji and the message it goes on. */
@Serializable
data class LibbyReaction(
    val emoji: String = "",
    /** The id of the message reacted to; blank means the latest one of yours. */
    val to: String = "",
)

/**
 * What a quoted reply points at: enough to draw the quote without looking the message
 * up, and the id to jump to it. Mirrors chatReplyRef server-side.
 */
@Serializable
data class ChatReplyRef(
    val id: String = "",
    /** Who wrote the quoted message — "user" or "assistant". */
    val role: String = "user",
    val excerpt: String = "",
)

@Serializable
data class LibbyLink(
    val id: Long,
    val title: String = "",
    val kind: String = "",
    val hasThumb: Boolean = false,
)

/**
 * A library item Libby put in front of you.
 *
 * The same row a [LibbyLink] names, handed over rather than mentioned: a link makes a
 * title tappable mid-sentence, an attachment is the thing itself sitting under the
 * message. Two paths produce one — she decided to show you something, or the picture
 * she chose to send of herself lives in the library rather than in her chat gallery.
 *
 * [self] says which, and is only used for what the picture is called out loud: on
 * screen both are a picture in a bubble, which is the point of them being one type.
 */
@Serializable
data class LibbyAttachment(
    val id: Long,
    val title: String = "",
    val kind: String = "",
    val hasThumb: Boolean = false,
    val self: Boolean = false,
    /** A moment in a video, in seconds, when she handed over a bookmarked part rather
        than the whole thing. Kept here so the workspace round-trip does not drop it. */
    val at: Double = 0.0,
)

/**
 * Something Libby has offered to do.
 *
 * Nothing here has happened. The server parses these out of her reply and hands them
 * over as proposals; only [ApiService.libbyAct] performs one, and only an Allow button
 * calls that — so the user's press is the sole path by which anything she says changes
 * the library. [label] and [detail] are written server-side, so a card renders without
 * this client holding a table of action kinds.
 */
@Serializable
data class LibbyAction(
    val id: String = "",
    val kind: String = "",
    val label: String = "",
    val detail: String = "",
    val prompt: String = "",
    val url: String = "",
    val mediaId: Long = 0,
    val mediaTitle: String = "",
    val tags: List<String> = emptyList(),
    /** A rename action's new title. */
    val title: String = "",
)

/**
 * A verdict on whether a library item shows Libby.
 *
 * [isLibby] false is an answer rather than an absence: it takes the tag off and is
 * remembered, so automatic recognition does not keep putting it back. [reference] asks
 * for the picture to be one of the handful that define what she looks like, which only
 * means anything alongside a yes.
 */
@Serializable
data class LibbyIdentityMark(
    val mediaId: Long,
    val isLibby: Boolean,
    val reference: Boolean = false,
)

/**
 * What an approved action answered. Every action's reply is an object, and only these
 * fields are read: the server's own words for the card, and — for a picture she made —
 * the chat photo it became, which the conversation then shows as hers.
 */
@Serializable
data class LibbyActResult(
    val message: String = "",
    val image: ChatImage? = null,
    /** What a picture of her in something leaves her wearing; null when it did not say. */
    val wearing: String? = null,
)

/** The approved half of a [LibbyAction], as the act endpoint takes it. */
@Serializable
data class LibbyActRequest(
    val kind: String,
    val prompt: String = "",
    val url: String = "",
    val mediaId: Long = 0,
    val tags: List<String> = emptyList(),
    val title: String = "",
    /** Her state on this device when Allow was pressed — what she is wearing, doing,
        how heated things are, what she has already handed over — so a picture she
        makes of herself is of her as she is now, and a shelf she builds skips what
        they have seen. */
    val outfit: String = "",
    val wearing: String = "",
    val activity: String = "",
    val intensity: Int = 0,
    val recentMediaIds: List<Long> = emptyList(),
)

@Serializable
data class ChatStatus(
    val enabled: Boolean = false,
    val configured: Boolean = false,
    val model: String = "",
    val message: String = "",
    val modes: List<String> = emptyList(),
    val advancedOptions: Boolean = false,
    val modelBackend: Boolean = false,
    val modelManagement: Boolean = false,
    val contextLimit: Int = 0,
)

@Serializable
data class ChatModels(
    val models: List<String> = emptyList(),
    val loaded: String = "",
    val supported: Boolean = false,
)

@Serializable
data class LoadChatModelRequest(
    val modelName: String,
    val args: JsonObject = JsonObject(emptyMap()),
    val settings: JsonObject = JsonObject(emptyMap()),
    // No default, on purpose: the client's Json leaves default values out of what it
    // writes, so `= true` here would never reach the server.
    val remember: Boolean,
)

@Serializable
data class LoadChatModelResponse(val status: String = "", val loaded: String = "")

/** What one model was last loaded with, remembered by the server for every client. */
@Serializable
data class TextgenLoad(
    val args: JsonObject = JsonObject(emptyMap()),
    val settings: JsonObject = JsonObject(emptyMap()),
    val at: Long = 0,
)

@Serializable
data class ChatLoras(val available: List<String> = emptyList(), val loaded: List<String> = emptyList())

/**
 * The rest of text-generation-webui: its loaders, each model's remembered arguments,
 * and the LoRAs installed and applied. [supported] is false against a generic
 * OpenAI-compatible server, which has none of this.
 */
@Serializable
data class ChatBackendInfo(
    val supported: Boolean = false,
    val loaders: List<String> = emptyList(),
    val loads: Map<String, TextgenLoad> = emptyMap(),
    val loras: ChatLoras? = null,
    val lorasError: String = "",
)

@Serializable
data class ChatLoraRequest(val names: List<String>)

/** What deleting one model would remove — read before asking, so the question is concrete. */
@Serializable
data class ChatModelInspection(
    val name: String,
    val path: String = "",
    val files: List<String> = emptyList(),
    val bytes: Long = 0,
    val directory: Boolean = false,
    val split: Boolean = false,
    val loaded: Boolean = false,
    val freeBytes: Long = 0,
    val trashPath: String = "",
)

/** [confirm] must repeat the model's name: proof of which model was on screen. */
@Serializable
data class DeleteChatModelRequest(val model: String, val confirm: String, val permanent: Boolean = false)

@Serializable
data class ChatModelDeletion(
    val name: String = "",
    val movedTo: String = "",
    val bytes: Long = 0,
    val files: Int = 0,
    val models: List<String> = emptyList(),
)

@Serializable
data class ChatProfile(
    val displayName: String = "",
    val persona: String = "",
    val avatarImageId: String = "",
)

@Serializable
data class ChatCharacter(
    val id: String,
    val name: String,
    val description: String = "",
    /** What they look like, written as picture tags. Also the likeness a shared
        photo is matched against, which is how they recognise a picture of themselves. */
    val appearance: String = "",
    val personality: String = "",
    /** What they are into. Colours how they flirt; never recited as a list. */
    val kinks: String = "",
    val scenario: String = "",
    val firstMessage: String = "",
    val exampleDialogue: String = "",
    val systemPrompt: String = "",
    val creatorNotes: String = "",
    /** Her life beyond the card — habits, taste, what you are to each other, how
     * she writes, her own limits. Carried for the round-trip reason altGreetings
     * is, and editable here for Libby. See the server's chatCharacter. */
    val routine: String = "",
    val tastes: String = "",
    val relationship: String = "",
    val style: String = "",
    val limits: String = "",
    /** Greetings past the first, from an imported card.
     *
     * Carried here even though this app never shows them: the workspace round-trips
     * through the client on every save, so a field this side does not know about is a
     * field the next Android save deletes. A card imported on the desktop would lose
     * its alternate greetings the first time the phone wrote anything. */
    val altGreetings: List<String> = emptyList(),
    val avatarImageId: String = "",
    val promptWeight: Double = 1.0,
    val defaultMode: String = "sweet",
    val builtIn: Boolean = false,
)

@Serializable
data class StoredChatMessage(
    val id: String,
    val role: String,
    val content: String,
    val at: Long,
    val imageId: String = "",
    /** Library items this message pointed at. Carried so a workspace round-trip
        through this client does not strip what the web UI draws as chips. */
    val links: List<LibbyLink> = emptyList(),
    /** Library items this message handed over. Carried for the same reason as [links],
        and read back on the next turn so she does not attach the same thing twice. */
    val attachments: List<LibbyAttachment> = emptyList(),
    /** Offers Libby made in this message, kept so the card survives a redraw. Whether
        one was approved is session state, deliberately not part of the log. */
    val actions: List<LibbyAction> = emptyList(),
    /** "thought" or "aside" when this entry is something she thought or muttered
        rather than said; blank for ordinary speech. Carried through this client
        because dropping it would turn a private thought back into a message
        addressed to the user on the next round-trip. */
    val thought: String = "",
    /** The emotion this reply was wearing. Not drawn from here — the conversation
        holds the current mood — but read back on the next turn as the run of
        expressions the server is told about, and carried through this client so a
        workspace round-trip does not erase what the web UI recorded. */
    val mood: String = "",
    /** The heat this reply sat at, kept beside the mood for the same reason. Zero
        means unknown (a message from before this existed). */
    val heat: Int = 0,
    /** The earlier message this one answers, drawn as a quote above it. */
    val replyTo: ChatReplyRef? = null,
    /** A picture sent to be seen once. Drawn as a tile that opens on tap; once
        [opened], drawn as gone. The image itself stays in the gallery. */
    val snap: Boolean = false,
    val opened: Boolean = false,
    /** When she read this message of yours, for the receipt under it. Zero is sent
        but not yet read. Only ever set on your own messages. */
    val readAt: Long = 0,
    /** The emoji on this message, from either side. */
    val reactions: List<ChatReaction> = emptyList(),
    /** A set of pictures sent as one message; [imageId] is the first of them. */
    val images: List<String> = emptyList(),
    /** A voice note: the content is what she says, played rather than read. */
    val voice: Boolean = false,
    /** A reaction image she sent from her shelf, by id. Carried through every save: the
        workspace PUT takes the phone's copy of a message as it is, so a field this class
        drops is gone for every client. */
    val sticker: String = "",
    /** The conversation revision the server wrote this message at; 0 for yours. Carried
        so a save from the phone tells the server which of its messages it has seen. */
    val rev: Long = 0,
)

@Serializable
data class ChatConversation(
    val id: String,
    val characterId: String,
    val title: String = "New conversation",
    val mode: String = "sweet",
    val emotion: String = "neutral",
    val intensity: Int = 1,
    /** The MISC state she is in. On the conversation rather than on a message because
        it is a state: it persists across turns until she changes it. Carried through
        this client even where nothing here draws it, because the workspace round-trips
        between the web UI and the phone and a field dropped here is a field erased. */
    val activity: String = "",
    /** Where she is — a background id for the call screen, blank for none. Conversation
        state like [activity], and carried for the same reason. */
    val background: String = "",
    /** What she has on when it is not her own clothes, blank for her own. Conversation
        state like [activity], and carried for the same reason. */
    val wearing: String = "",
    val progress: Double = intensity.toDouble(),
    val options: JsonObject = JsonObject(emptyMap()),
    /** The older part of the conversation, compressed into her notes by the web client,
        and when. Carried so a save from the phone does not erase them, and sent with
        every turn in place of the messages they stand for. */
    val summary: String = "",
    val summarizedAt: Long = 0,
    val messages: List<StoredChatMessage> = emptyList(),
    val createdAt: Long,
    val updatedAt: Long,
    /** How many times the server has written to this conversation. Kept current from
        the turn stream and sent back on save, so a save cannot erase her replies. */
    val rev: Long = 0,
    /** The scene she planned, while it is under way. */
    val scene: LibbyScene? = null,
    /** A one-shot: a scene you set, played once and forgotten (the server's
        libby_oneshot.go). Carried so a save from the phone keeps it — the server keeps it
        anyway, but this is how the phone knows to draw it as one. */
    val oneShot: LibbyOneShot? = null,
)

@Serializable
data class ChatImage(
    val id: String,
    val characterId: String,
    val name: String,
    val tags: List<String> = emptyList(),
    val mime: String = "image/jpeg",
    val createdAt: Long = 0,
    /** How readily she reaches for this picture: -1 never, 0.35 rarely, 0 or 1
        normal, 2.5 often. Set from the web client's Images panel; carried here so a
        save from the phone does not reset it. */
    val weight: Double = 0.0,
    /** Who the picture is of: "self" for the character, "other" for anyone or
        anything else. Only pictures of her are sent as selfies. Set by the scanner at
        upload and from the web client's Images panel; carried here for the same
        reason as [weight]. */
    val subject: String = "",
    /** What you thought of a picture she sent: love, like or dislike. */
    val rating: String = "",
    /** The library item it was kept as, 0 while it lives only in the chat. */
    val kept: Long = 0,
)

@Serializable
data class ChatWorkspace(
    val profile: ChatProfile = ChatProfile(),
    val characters: List<ChatCharacter> = emptyList(),
    val conversations: List<ChatConversation> = emptyList(),
    val images: List<ChatImage> = emptyList(),
    /** Tag preferences for what she sends: tag → weight. Edited on the web client;
        carried here so a save from the phone does not erase them. */
    val sendWeights: Map<String, Double> = emptyMap(),
    /** Generation settings new conversations start from. Carried for the same reason. */
    val defaults: JsonObject? = null,
)

@Serializable
data class ChatImageUpload(
    val characterId: String,
    val name: String,
    val imageData: String,
    val tags: List<String> = emptyList(),
    /** Who the picture is of, when the uploader knows: "self" or "other". Empty
        lets the scanner decide from the tags. A picture added to her gallery on
        purpose is her; a photo shared into a conversation is whatever it is. */
    val subject: String = "",
)

// ── image generation ─────────────────────────────────────────────────────────
// Mirrors the web client's shapes: /api/imagegen/status lists what the generator
// offers, /generate returns in-memory preview ids, /save files one into the library.

@Serializable
data class GenModel(
    val title: String,
    /** The model's record: InvokeAI's key, or an A1111 model's path under its folder. */
    val key: String = "",
    @SerialName("model_name") val modelName: String = "",
    /** What it is built on, as finely as anything can say: "Illustrious", "Anima". */
    val base: String = "",
    /** Its architecture, read off the file where it can be: "sdxl", "anima". */
    val family: String = "",
    val defaults: GenModelDefaults? = null,
)

/** The generator's recommended settings for a model; applied when it's picked. */
@Serializable
data class GenModelDefaults(
    val steps: Int = 0,
    val cfgScale: Double = 0.0,
    val scheduler: String = "",
    val width: Int = 0,
    val height: Int = 0,
    val vae: String = "",
    /** Forge's: the noise schedule, and a family's shift or distilled CFG. */
    val schedule: String? = null,
    val shift: Double? = null,
    /** A LoRA's recommended strength; zero on main models. */
    val weight: Double = 0.0,
    // Kept by the server rather than the generator, which has no field for them. Null
    // is "not sent": the encoder leaves defaults out, so an editor that never touched
    // these does not clear them, while an explicit "" or 0 does.
    /** A checkpoint's quality prefix, put at the front of the prompt when it's picked. */
    val positive: String? = null,
    /** Added to the negative prompt: on picking a checkpoint, or while a LoRA is on. */
    val negative: String? = null,
    val clipSkip: Int? = null,
    /** The span a LoRA's page says it works in. */
    val weightMin: Double? = null,
    val weightMax: Double? = null,
)

/** What a model's Civitai page recommends, for the editor to import. */
@Serializable
data class CivitaiSuggestion(
    val triggerWords: List<String> = emptyList(),
    val positive: String = "",
    val negative: String = "",
    val steps: Int = 0,
    val cfgScale: Double = 0.0,
    val scheduler: String = "",
    val clipSkip: Int = 0,
    val width: Int = 0,
    val height: Int = 0,
    val weight: Double = 0.0,
    val weightMin: Double = 0.0,
    val weightMax: Double = 0.0,
)

@Serializable
data class CivitaiSuggestResponse(
    val suggestion: CivitaiSuggestion = CivitaiSuggestion(),
    val modelName: String = "",
    val keySet: Boolean = false,
)

/** The full editable record of a model or LoRA, mirrored from InvokeAI. */
@Serializable
data class GenModelMeta(
    val key: String,
    val name: String,
    val base: String = "",
    val type: String = "main",
    val description: String = "",
    val triggerPhrases: List<String> = emptyList(),
    val defaults: GenModelDefaults? = null,
    /** Its Civitai page, when it is linked to one. */
    val civitai: GenModelCivitai? = null,
)

/** A model's Civitai page as the editor needs it: where its pictures and comments are. */
@Serializable
data class GenModelCivitai(
    val modelId: Long = 0,
    val versionId: Long = 0,
    val modelName: String = "",
    val versionName: String = "",
    val creator: String = "",
    /** The Civitai picture chosen as its cover; "" for the first showcase one. */
    val coverUrl: String = "",
    val page: String = "",
)

/** One comment from a model's Civitai discussion. [html] is sanitized by the server. */
@Serializable
data class CivitaiComment(
    val id: Long = 0,
    val user: String = "",
    val avatar: String = "",
    val createdAt: String = "",
    val html: String = "",
    val replies: Int = 0,
    val likes: Int = 0,
    /** How far down a thread it sits (0 on the page itself), and what it answers. A
     *  section arrives in reading order: each comment, then its replies. */
    val depth: Int = 0,
    val parentId: Long = 0,
    val pinned: Boolean = false,
    /** Replies this page did not open; they are read on the site. */
    val moreReplies: Int = 0,
)

@Serializable
data class CivitaiCommentsResponse(
    val items: List<CivitaiComment> = emptyList(),
    val nextCursor: String = "",
    val page: String = "",
)

/**
 * A partial edit to a model record. Like [MediaPatch], null fields are omitted by
 * the encoder and left unchanged server-side; [defaults] replaces the whole
 * recommended-settings blob when present.
 */
@Serializable
data class GenModelMetaPatch(
    val key: String,
    val name: String? = null,
    val description: String? = null,
    val triggerPhrases: List<String>? = null,
    val defaults: GenModelDefaults? = null,
)

// ── InvokeAI gallery ─────────────────────────────────────────────────────────

/** One gallery board. Board id "none" is InvokeAI's uncategorized pile. */
@Serializable
data class GalleryBoard(
    val id: String,
    val name: String,
    val count: Int = 0,
    /** The picture its card shows, by gallery name: one chosen, or the newest. */
    val cover: String = "",
)

/** A board's cover, by one of its pictures' gallery names; "" goes back to its newest. */
@Serializable
data class GalleryBoardCover(val cover: String)

@Serializable
data class GalleryBoardsResponse(val boards: List<GalleryBoard> = emptyList())

@Serializable
data class GalleryImage(
    val name: String,
    val width: Int = 0,
    val height: Int = 0,
    val created: String = "",
    /** "video" for a clip from the Video studio, and whether it has a still for a tile. */
    val kind: String = "",
    val tile: Boolean = false,
    /** Enlarged from another (the server's own gallery only). */
    val upscaled: Boolean = false,
) {
    val isClip: Boolean get() = kind == "video"
}

@Serializable
data class GalleryPageResponse(val items: List<GalleryImage> = emptyList(), val total: Int = 0)

@Serializable
data class GallerySaveRequest(val name: String, val title: String = "", val tags: List<String> = emptyList())

/** Batch delete: several gallery images removed in one request. */
@Serializable
data class GalleryNamesRequest(val names: List<String>)

/** Move several gallery images onto a board ("none" clears their board). */
@Serializable
data class GalleryBoardRequest(val board: String, val names: List<String>)

// ── Civitai catalogue ────────────────────────────────────────────────────────

@Serializable
data class CivitaiFile(
    val name: String = "",
    val sizeMB: Long = 0,
    val type: String = "",
    val format: String = "",
    val precision: String = "",
    val primary: Boolean = false,
    val downloadUrl: String = "",
)

@Serializable
data class CivitaiVersion(
    val id: Long,
    val name: String = "",
    val base: String = "",
    val trainedWords: List<String> = emptyList(),
    val downloadUrl: String = "",
    val sizeMB: Long = 0,
    val images: List<String> = emptyList(),
    /** Sanitized HTML; the model page only. */
    val description: String = "",
    val publishedAt: String = "",
    val files: List<CivitaiFile> = emptyList(),
    /** InvokeAI already holds this version's file, matched by hash. */
    val installed: Boolean = false,
    val installedKey: String = "",
)

@Serializable
data class CivitaiModel(
    val id: Long,
    val name: String = "",
    val type: String = "",
    val creator: String = "",
    val creatorImage: String = "",
    val downloads: Long = 0,
    val likes: Long = 0,
    val comments: Long = 0,
    val collected: Long = 0,
    val nsfw: Boolean = false,
    val tags: List<String> = emptyList(),
    /** Sanitized HTML; the model page only. */
    val description: String = "",
    val versions: List<CivitaiVersion> = emptyList(),
    val installed: Boolean = false,
)

/** One picture from Civitai's image feed, with the prompt behind it when kept. */
@Serializable
data class CivitaiImage(
    val id: Long = 0,
    val url: String = "",
    val width: Int = 0,
    val height: Int = 0,
    val nsfwLevel: Int = 0,
    val username: String = "",
    val prompt: String = "",
    val negativePrompt: String = "",
    val sampler: String = "",
    val steps: Int = 0,
    val cfgScale: Double = 0.0,
    val seed: Long = 0,
    val model: String = "",
    val size: String = "",
    /** The upload this picture was part of, and when. Absent on showcase stills. */
    val postId: Long = 0,
    val createdAt: String = "",
    /** For a clip: the clip, small enough to play in a tile; [url] is its first frame. */
    val video: String = "",
    /** Its reactions and comment count, as the feed counts them. */
    val stats: CivitaiImageStats? = null,
    val baseModel: String = "",
    /** The models and LoRAs its generation data names (with an API key only). */
    val resources: List<CivitaiResource> = emptyList(),
    val clipSkip: Int = 0,
    val denoise: Double = 0.0,
)

@Serializable
data class CivitaiImageStats(
    val likes: Int = 0,
    val hearts: Int = 0,
    val laughs: Int = 0,
    val cries: Int = 0,
    val comments: Int = 0,
)

@Serializable
data class CivitaiResource(val name: String = "", val type: String = "", val weight: Double? = null)

@Serializable
data class CivitaiImagesResponse(
    val items: List<CivitaiImage> = emptyList(),
    val nextCursor: String = "",
    /** How many of the page kept their prompt, and whether a key is set: a page of
     *  pictures with none means the key is what is missing. */
    val withPrompts: Int = -1,
    val keySet: Boolean = true,
)

/** One upload of several pictures, rebuilt from someone's image feed (Civitai's
 *  public API has no endpoint for posts, but every picture names its post). */
@Serializable
data class CivitaiPost(
    val id: Long,
    val username: String = "",
    val createdAt: String = "",
    val images: List<CivitaiImage> = emptyList(),
)

@Serializable
data class CivitaiPostsResponse(
    val items: List<CivitaiPost> = emptyList(),
    val nextCursor: String = "",
)

/** A public collection. Only Image and Post collections open here: the image feed
 *  lists their pictures, while the model search rejects a collection. */
@Serializable
data class CivitaiCollection(
    val id: Long,
    val name: String = "",
    val description: String = "",
    val type: String = "",
    val count: Long = 0,
    val cover: String = "",
    val username: String = "",
    val userId: Long = 0,
    val nsfw: Boolean = false,
) {
    val openable: Boolean get() = type == "Image" || type == "Post"
}

@Serializable
data class CivitaiCollectionsResponse(
    val items: List<CivitaiCollection> = emptyList(),
    val nextCursor: String = "",
)

/** Whose the API key is. [cover] is the profile's cover photo when the catalogue
 *  shares it, which its public API mostly does not. */
@Serializable
data class CivitaiMe(val id: Long = 0, val username: String = "", val image: String = "", val cover: String = "")

/** What the studio holds on Civitai's side: one installed model's catalogue record. */
@Serializable
data class CivitaiLink(
    val modelId: Long = 0,
    val versionId: Long = 0,
    val latestVersionId: Long = 0,
    val updateAvailable: Boolean = false,
    val modelName: String = "",
    val versionName: String = "",
    val modelType: String = "",
    val baseModel: String = "",
    val creator: String = "",
    val description: String = "",
    val trainedWords: List<String> = emptyList(),
    val previews: List<String> = emptyList(),
    /** The preview chosen as the cover; blank when the first was taken. */
    val coverUrl: String = "",
)

@Serializable
data class CivitaiInstalled(
    val key: String,
    val name: String = "",
    val type: String = "",
    val base: String = "",
    val hasCover: Boolean = false,
    val civitai: CivitaiLink? = null,
)

@Serializable
data class CivitaiInstalledResponse(val models: List<CivitaiInstalled> = emptyList())

@Serializable
data class CivitaiSyncRequest(val key: String, val versionId: Long = 0)

@Serializable
data class CivitaiCoverRequest(val key: String, val url: String)

/** [versionId] 0 means the newest. */
@Serializable
data class CivitaiUpdateRequest(val key: String, val versionId: Long = 0)

@Serializable
data class CivitaiSearchResponse(
    val items: List<CivitaiModel> = emptyList(),
    val nextCursor: String = "",
)

@Serializable
data class CivitaiCategory(val name: String, val count: Long = 0)

@Serializable
data class CivitaiCategoriesResponse(val categories: List<CivitaiCategory> = emptyList())

/** The ids let the server dress the model with the catalogue's cover, description
 *  and trigger words once InvokeAI has the file. */
@Serializable
data class CivitaiInstallRequest(
    val url: String,
    val modelId: Long = 0,
    val versionId: Long = 0,
    /** "comfy" to install into ComfyUI's folders (the Video studio's models). */
    val target: String? = null,
    /** A Wan model's high- and low-noise halves come as a pair; install both. */
    val pair: Boolean? = null,
)

/** One model download InvokeAI is running (or has finished). */
@Serializable
data class InstallJob(
    val id: Long = 0,
    val status: String = "",
    val source: String = "",
    val error: String = "",
    val bytes: Long = 0,
    val totalBytes: Long = 0,
)

@Serializable
data class InstallJobsResponse(val jobs: List<InstallJob> = emptyList())

// ── Libby outfits ────────────────────────────────────────────────────────────

/** A Libby outfit: a name plus which emotions/tiers have art uploaded. */
@Serializable
data class LibbyOutfit(
    val id: String,
    val name: String = "",
    /** Emotions with baseline (tier 0) art. */
    val emotions: List<String> = emptyList(),
    /** For each emotion, which horniness tiers (0..4) have art. */
    val emotionLevels: Map<String, List<Int>> = emptyMap(),
    /** Whether the cover endpoint will return a picture — an explicit cover, or any
        slot art to fall back on. Absent from older servers, which reads as false. */
    val hasThumb: Boolean = false,
    /** How many (emotion, tier) squares have art. What a card can honestly show. */
    val slots: Int = 0,
)

@Serializable
data class LibbyOutfitsResponse(val outfits: List<LibbyOutfit> = emptyList())

/** A place she can be on a call: the user's own picture, named and tagged so she can
    pick it by what it is. */
@Serializable
data class LibbyBackground(
    val id: String,
    val name: String = "",
    val tags: List<String> = emptyList(),
    val hasImage: Boolean = false,
)

@Serializable
data class LibbyBackgroundsResponse(
    val backgrounds: List<LibbyBackground> = emptyList(),
    /** The room a conversation is in when nobody has said. Absent from older servers. */
    val default: String = "",
)

@Serializable
data class LibbyBackgroundSaveRequest(val id: String = "", val name: String, val tags: List<String> = emptyList())

/** One durable fact Libby has kept about you, carried between conversations. */
@Serializable
data class LibbyMemory(
    val id: String,
    val text: String = "",
    /** When she noted it, epoch millis. */
    val at: Long = 0,
)

@Serializable
data class LibbyMemoryResponse(val memories: List<LibbyMemory> = emptyList())

/** One candidate poster frame. [image] is an inline data URL, so the whole strip
    arrives in a single response — every frame read costs a decrypt server-side. */
@Serializable
data class PosterFrame(val at: Double, val image: String = "")

@Serializable
data class PosterFramesResponse(val duration: Double = 0.0, val frames: List<PosterFrame> = emptyList())

/** [at] is an offset in seconds; the server re-renders the poster from that frame. */
@Serializable
data class SetPosterRequest(val at: Double)

@Serializable
data class LibbyOutfitSaveRequest(val id: String? = null, val name: String)

/** [imageData] is a data URL or bare base64 image, same as the web client sends. */
@Serializable
data class LibbyEmotionRequest(val imageData: String)

@Serializable
data class GenLora(
    val name: String,
    val key: String = "",
    val alias: String = "",
    val base: String = "",
    val family: String = "",
    val triggerPhrases: List<String> = emptyList(),
    /** The strength the generator recommends (InvokeAI keeps one per LoRA); zero
        when it has no opinion, in which case picking the LoRA starts it at 1. */
    val weight: Double = 0.0,
    /** Added to the negative prompt while the LoRA is on. */
    val negative: String = "",
    /** The studio's category it is filed under, one of [LoraCategories]; "" for none. */
    val categoryKey: String = "",
)

/**
 * The studio's LoRA categories: a fixed list, the web's lora-categories.ts in the same
 * order. The server keeps which LoRA is under which (api/lora_categories.go).
 */
object LoraCategories {
    val all: List<Pair<String, String>> = listOf(
        "character" to "Character",
        "style" to "Style",
        "concept" to "Concept",
        "tools" to "Tools",
        "poses" to "Poses",
        "background" to "Background",
        "etc" to "ETC",
    )

    /** A key the server sent, if it is one of the list: an unknown one reads as unsorted. */
    fun of(lora: GenLora): String = lora.categoryKey.takeIf { k -> all.any { it.first == k } } ?: ""

    fun label(key: String): String = all.firstOrNull { it.first == key }?.second ?: "Unsorted"
}

/** Files LoRAs under a category, or under none with "". kotlinx leaves a default out
    of the body, so the category is always passed. */
@Serializable
data class LoraCategoryAssign(val category: String, val loras: List<String>)

@Serializable
data class GenVae(val key: String, val name: String, val base: String = "")

/** A prompt template (InvokeAI style preset); `prompt` may contain "{prompt}". */
@Serializable
data class GenTemplate(
    val id: String,
    val name: String,
    val prompt: String = "",
    val negativePrompt: String = "",
    /** True for presets that ship with the generator; false for the user's own.
        Built-ins are hidden by default in the picker. */
    val builtIn: Boolean = false,
)

@Serializable
data class GenCharacter(
    val id: String,
    val name: String,
    val prompt: String = "",
    val negativePrompt: String = "",
    val hasThumb: Boolean = false,
    /** A plain-text description, sent instead of [prompt] on an Anima checkpoint
        (PromptWords.kt). Edited on the web; a save from here leaves it as it is, since
        the server keeps a description the request does not carry. */
    val description: String = "",
)

/** Create (empty/absent id) or update a character. [imageData] is an optional new
    thumbnail as a data URL; leaving it null keeps the existing one. */
@Serializable
data class SaveCharacterRequest(
    val id: String? = null,
    val name: String,
    val prompt: String = "",
    val negativePrompt: String = "",
    val imageData: String? = null,
)

/** A line for Libby to say around the app, with the pose she says it in
    (one of the emotion slots: neutral | happy | mischievous | surprised | thinking). */
data class MascotSay(val message: String, val emotion: String = "surprised")

/** Scan an image for booru tags (image is a data URL; never stored server-side). */
@Serializable
data class ScanImageRequest(val imageData: String)

@Serializable
data class ScanTag(val tag: String, val category: String = "", val score: Double = 0.0)

@Serializable
data class ScanImageResponse(val tags: List<ScanTag> = emptyList())

@Serializable
data class GenCharacterListResponse(val characters: List<GenCharacter> = emptyList())

/** A pose is the same shape as a character — a named prompt fragment with a picture
    — for what the subject is doing rather than who they are. */
typealias GenPose = GenCharacter

@Serializable
data class GenPoseListResponse(val poses: List<GenCharacter> = emptyList())

/** A wildcard list: `__name__` in a prompt draws one entry at random on every
    generate, rolled by the server. Read-only lists are .txt files in its folder. */
@Serializable
data class GenWildcard(
    val id: String,
    val name: String,
    val entries: List<String> = emptyList(),
    val readOnly: Boolean = false,
)

@Serializable
data class GenWildcardListResponse(val wildcards: List<GenWildcard> = emptyList())

/**
 * The studio's form, as kept on the device between visits. Leaving the screen —
 * back, another app, the lock screen, Android killing the process — used to erase
 * every choice; this is written as the form changes and read back on the way in.
 * Everything optional, so a draft from an older build restores what it has.
 */
@Serializable
data class GenDraft(
    val prompt: String = "",
    val negative: String = "",
    val checkpoint: String = "",
    val vae: String = "",
    val templateId: String = "",
    val loraWeights: Map<String, Double> = emptyMap(),
    val selectedTriggers: List<String> = emptyList(),
    val selectedChars: List<String> = emptyList(),
    val selectedPoses: List<String> = emptyList(),
    val width: Int = 512,
    val height: Int = 768,
    val steps: Int = 25,
    val cfg: Double = 7.0,
    val count: Int = 1,
    val seed: String = "-1",
    /** InvokeAI scheduler id; blank leaves the generator's default (Euler a). */
    val sampler: String = "",
    val clipSkip: Int = 0,
    val detailerEnabled: Boolean = false,
    val detailerModel: String = "face_yolov8n.pt",
    val detailerPrompt: String = "",
    val detailerNegative: String = "",
    val detailerConfidence: Double = 0.3,
    val detailerDenoise: Double = 0.4,
    val detailerMaskBlur: Int = 4,
    /** The detailer's passes. A draft from when it was one detector has neither,
        and reads its pass off detailerModel. */
    val detailerFaces: Boolean? = null,
    val detailerHands: Boolean? = null,
    /** A1111's hires fix. */
    val hiresEnabled: Boolean = false,
    val hiresUpscaler: String = "",
    val hiresScale: Double = 1.5,
    val hiresDenoise: Double = 0.45,
    val board: String = "none",
    /** When it was written, so a draft from long ago is not offered as in progress. */
    val at: Long = 0,
)

@Serializable
data class ImageGenStatus(
    val enabled: Boolean = false,
    val reachable: Boolean = false,
    val backend: String = "",
    val error: String = "",
    val models: List<GenModel> = emptyList(),
    val loras: List<GenLora> = emptyList(),
    val vaes: List<GenVae> = emptyList(),
    val templates: List<GenTemplate> = emptyList(),
    val detailerAvailable: Boolean = false,
    /** A1111 only: upscaler models (an upscale or a hires fix) and latent modes
        (a hires fix only). Empty on InvokeAI, which upscales in its own canvas. */
    val upscalers: List<String> = emptyList(),
    val latentUpscalers: List<String> = emptyList(),
    /** The studio's LoRA categories; each LoRA's `category` names one. */
    /** The Civitai browser works against this generator; both backends say yes. */
    val civitai: Boolean = false,
    /** Models can be installed, edited, re-covered and deleted from here: always on
        InvokeAI, on Automatic1111 once its models folder is set in Settings. */
    val manageModels: Boolean = false,
    /** A1111 only: whether a models folder is set at all (or mounted at /a1111-models),
        so "not set" and "set but not usable" can be told apart. */
    val modelsDirSet: Boolean = false,
    /** A1111 only: why the folder that is set can't be used, in the server's words. */
    val modelsDirProblem: String = "",
    /** The clips ComfyUI can make, from a picture and from words; absent when it isn't set up. */
    val clips: ClipsStatus = ClipsStatus(),
)

/** What each direction of clip takes — the knobs, "loop" among them for a built clip
    from a picture — and whether Settings has a model for it yet. */
@Serializable
data class ClipsStatus(val image: ClipWorkflowStatus? = null, val text: ClipWorkflowStatus? = null)

@Serializable
data class ClipWorkflowStatus(
    val takes: List<String> = emptyList(),
    val needsModel: Boolean = false,
    val models: ClipModelsBrief? = null,
)

/** The part of Settings' clip files the phone reads: the VAE says whether it can loop
    (Wan 2.2's 5B model, with its own VAE, cannot be given a last frame). */
@Serializable
data class ClipModelsBrief(val model: String = "", val vae: String = "")

@Serializable
data class GenLoraPick(val name: String, val weight: Double)

@Serializable
data class DetailerRequest(
    val enabled: Boolean = false,
    val model: String = "face_yolov8n.pt",
    /** One pass per detector, in order: the faces, then the hands. */
    val models: List<String> = emptyList(),
    val prompt: String = "",
    val negativePrompt: String = "",
    val confidence: Double = 0.3,
    val denoise: Double = 0.4,
    val maskBlur: Int = 4,
)

@Serializable
data class GenerateRequest(
    /** Names the run so it can be watched and cancelled while in flight. */
    val jobId: String = "",
    val prompt: String,
    val negativePrompt: String = "",
    val checkpoint: String = "",
    val vae: String = "",
    val sampler: String = "",
    val steps: Int = 25,
    val width: Int = 512,
    val height: Int = 768,
    val cfgScale: Double = 7.0,
    val clipSkip: Int = 0,
    val seed: Long = -1,
    val count: Int = 1,
    /** Which InvokeAI gallery board the finished images are filed into. */
    val board: String = "none",
    val loras: List<GenLoraPick> = emptyList(),
    val detailer: DetailerRequest? = null,
    /** A1111's hires fix: drawn, enlarged with `upscaler`, drawn again bigger. */
    val upscale: UpscaleRequest? = null,
)

@Serializable
data class UpscaleRequest(
    val enabled: Boolean = false,
    val upscaler: String = "",
    val scale: Double = 2.0,
    val denoise: Double = 0.45,
    val steps: Int = 0,
)

// ── LoRA training (api/lora_training.go, api/lora_sets.go) ────────────────────

/** What the trainer says about itself. */
@Serializable
data class TrainerHealth(
    val ok: Boolean = false,
    val version: String = "",
    val busy: Boolean = false,
    val queued: Int = 0,
    val gpu: String = "",
    val vramMB: Int = 0,
)

@Serializable
data class TrainListResponse(
    val configured: Boolean = false,
    /** Whether AI tagging is on, for tagging a set's pictures. */
    val tagger: Boolean = false,
    val trainer: TrainerHealth? = null,
    val trainerError: String = "",
    val trainings: List<Training> = emptyList(),
)

/** One run, with its progress while the trainer has it. */
@Serializable
data class Training(
    val id: Long,
    val name: String,
    val trigger: String = "",
    val baseModel: String = "",
    val images: Int = 0,
    /** preparing | queued | training | installing | done | failed | cancelled */
    val status: String,
    val error: String = "",
    val createdAt: Long = 0,
    val finishedAt: Long = 0,
    val phase: String = "",
    val step: Int = 0,
    val total: Int = 0,
    val epoch: Int = 0,
    val epochs: Int = 0,
    val loss: Double = 0.0,
    val eta: String = "",
    val elapsed: String = "",
)

/** A pile of pictures a LoRA learns from, kept apart from the library. */
@Serializable
data class TrainSet(
    val id: Long,
    val name: String,
    val count: Int = 0,
    val coverId: Long = 0,
    val updatedAt: Long = 0,
)

@Serializable
data class TrainSetsResponse(val sets: List<TrainSet> = emptyList())

@Serializable
data class TrainSetName(val name: String)

@Serializable
data class TrainPictureUpload(val id: Long = 0, val existed: Boolean = false)

/** Which pictures a run trains on. The phone trains on training sets only. */
@Serializable
data class TrainSource(val setId: Long)

@Serializable
data class TrainPreviewRequest(val source: TrainSource, val trigger: String)

@Serializable
data class TrainTagCount(val name: String, val count: Int = 0)

@Serializable
data class TrainPreviewItem(val id: Long, val caption: String = "")

@Serializable
data class TrainPreview(
    val count: Int = 0,
    /** Every picture of the set, as it would be captioned. */
    val items: List<TrainPreviewItem> = emptyList(),
    val commonTags: List<TrainTagCount> = emptyList(),
    val exampleCaption: String = "",
    val suggestedRepeats: Int = 0,
    val untagged: Int = 0,
)

@Serializable
data class TrainAutotagRequest(val source: TrainSource, val redo: Boolean = false)

/** An import or tagging run filling a training set, while it runs. */
@Serializable
data class TrainTask(
    val id: String,
    val total: Int = 0,
    val done: Int = 0,
    val failed: Int = 0,
    val finished: Boolean = false,
    val error: String = "",
)

/** What starting a run asks for. Zero numbers take the trainer's defaults, and are
    left out (kotlinx leaves defaults out of the body). */
@Serializable
data class TrainRequest(
    val name: String,
    val trigger: String,
    val base: String,
    val source: TrainSource,
    val captions: String = "tags",
    val leaveOut: List<String> = emptyList(),
    val preset: String = "",
    val epochs: Int = 0,
    val learningRate: Double = 0.0,
    val textEncoderLr: Double = 0.0,
    val optimizer: String = "",
    val noiseOffset: Double = 0.0,
    val lowVram: Boolean = false,
    val flip: Boolean = false,
    // False by default only because a default is never sent: these are always
    // passed, and on, from the Train tab.
    val freeGpu: Boolean = false,
    val samples: Boolean = false,
)

/** One line for the server to read aloud; see LibbySpeech. `heat` is how keyed up
    she is on it, 1–5, so the voice follows the conversation; 0 reads plainly. */
@Serializable
data class SpeakRequest(val text: String, val heat: Int = 0)

@Serializable
data class GenPreview(val id: String, val seed: Long = 0)

/** One progress report on a running generation: the step count and, when the
 * generator published one, a small preview as a data: URL. */
@Serializable
data class GenProgress(
    val index: Int = 0,
    val step: Int = 0,
    val total: Int = 0,
    val percent: Double = 0.0,
    val image: String? = null,
    val seq: Long = 0,
    val done: Boolean = false,
    val cancelled: Boolean = false,
    /** Once done: what a detached run made (a clip's is `result.clip`), or why it failed. */
    val result: GenJobResult? = null,
    val error: String = "",
)

@Serializable
data class GenJobResult(val clip: GenClip? = null)

/** A finished clip: its preview (served at api/imagegen/preview/{id}) and its name in the
    gallery when it was kept there. */
@Serializable
data class GenClip(
    val id: String = "",
    val mime: String = "",
    val seed: Long = 0,
    val recipe: String = "",
    val gallery: String = "",
    val width: Int = 0,
    val height: Int = 0,
)

/** A clip to make. The app's JSON leaves out a field at its default, so the ones the
    server must see — from, prompt, jobId, detach — have none. A picture is sent as a
    data URL, or named by its gallery name so it is not sent back to the server it is on. */
@Serializable
data class ClipRequest(
    val jobId: String,
    val from: String,
    val prompt: String,
    val detach: Boolean,
    val negativePrompt: String = "",
    val initImage: String? = null,
    val initGallery: String? = null,
    val width: Int = 0,
    val height: Int = 0,
    val frames: Int = 0,
    val fps: Int = 0,
    val board: String = "",
    val loop: Boolean = false,
)

@Serializable
data class ClipAccepted(val jobId: String = "", val accepted: Boolean = false)

@Serializable
data class GenerateResponse(
    val images: List<GenPreview> = emptyList(),
    val prompt: String = "",
    /** The prompts as they went to the generator, after wildcards were rolled. */
    val positive: String = "",
    val negative: String = "",
    val rolled: Boolean = false,
)

@Serializable
data class GenSaveRequest(val id: String, val title: String = "", val tags: List<String> = emptyList())

@Serializable
data class GenSaveResponse(val id: Long, val existed: Boolean = false)

/** Puts a library picture into Libby's chat as something she sent, and marks it as
    a picture of her. See the server's /api/libby/send. */
@Serializable
data class LibbySendRequest(val mediaId: Long, val text: String = "", val conversationId: String = "", val snap: Boolean = false)

@Serializable
data class LibbySendResponse(val conversationId: String = "", val messageId: String = "")

@Serializable
data class TagSuggestions(
    val suggestions: List<String> = emptyList(),
    val correction: String = "",
    /** The ranked completion with categories and post counts; empty from an older server. */
    val items: List<TagCompletion> = emptyList(),
)

/** One tag completion: Danbooru's category (0 general, 1 artist, 3 copyright,
    4 character, 5 meta; 100 is this library's own) and how many posts carry it. */
@Serializable
data class TagCompletion(
    val tag: String,
    val category: Int = 0,
    val count: Long = 0,
    val alias: String = "",
)

@Serializable
data class UrlRequest(val url: String)

/** A tag the site's parser filed under a taxonomy (artist, character, parody, …). */
@Serializable
data class ScrapedTag(
    val name: String = "",
    val category: String = "general",
)

@Serializable
data class ScrapeResult(
    val title: String = "",
    val description: String = "",
    val tags: List<String> = emptyList(),
    val performers: List<String> = emptyList(),
    val mediaUrls: List<String> = emptyList(),
    val sourceUrl: String = "",
    val kind: String = "image",
    // Only populated by parsers that categorize. `tags` still holds the flat union
    // of every tag, so display can ignore this — but the import has to send it
    // back, since the server doesn't re-fetch the page when we supply mediaUrls.
    val categorizedTags: List<ScrapedTag> = emptyList(),
)

@Serializable
data class ScrapeImportRequest(
    val url: String? = null,
    val mediaUrls: List<String> = emptyList(),
    val title: String? = null,
    val tags: List<String> = emptyList(),
    val categorizedTags: List<ScrapedTag> = emptyList(),
)

@Serializable
data class ImportResponse(val imported: List<Long> = emptyList(), val count: Int = 0)

// ── remote sources ───────────────────────────────────────────────────────────

/** One ordering a feed offers. The first is the default. */
@Serializable
data class SourceSort(val id: String, val label: String)

/**
 * One browsable listing inside a source: a board, a category, a search.
 *
 * [query] marks a feed that needs a search term — the UI shows a search box for it
 * rather than browsing it blindly, since a term-less search is an error upstream, not
 * an empty page.
 */
@Serializable
data class SourceFeed(
    val id: String,
    val label: String,
    val query: Boolean = false,
    val sorts: List<SourceSort> = emptyList(),
)

@Serializable
data class RemoteSource(
    val id: String,
    val name: String,
    val feeds: List<SourceFeed> = emptyList(),
    /** Access declarations come from the adapter, not from a client-side guess. */
    val authentication: String = "unknown",
    val authNote: String? = null,
    val contentWarning: String? = null,
)

@Serializable
data class SourceListResponse(val sources: List<RemoteSource> = emptyList())

/**
 * An item that lives on the remote source and is *not* in the library. Every URL on
 * it is remote — the app never fetches them directly, it asks the server to proxy
 * them (see [Repository.sourceStreamUrl]).
 */
@Serializable
data class SourceItem(
    val id: String,
    val title: String = "",
    val kind: String = "image",
    val thumbUrl: String = "",
    val mediaUrl: String = "",
    val pageUrl: String = "",
    /**
     * Set when the item is a *container* — a 4chan thread — rather than a file. The
     * tile stands for a set, so opening it browses [feedId] instead of putting the
     * OP's image in the viewer.
     */
    val feedId: String = "",
    /**
     * The discussion this item was posted in, for sources that have one. A file from a
     * 4chan thread carries its thread's id, which is all the viewer needs to pull up
     * the conversation around the image on screen.
     */
    val threadId: String = "",
    /** This item's own post in that thread, so its comment can be marked in the list. */
    val postNo: Long = 0,
    /** How many files a container holds. Zero on anything else. */
    val count: Int = 0,
    val width: Int = 0,
    val height: Int = 0,
    val tags: List<String> = emptyList(),
    /** How a thread opens, how many posts have answered it, and when it was started and last
     *  posted in (unix seconds). Only a 4chan board's threads carry these. */
    val text: String = "",
    val replies: Int = 0,
    val posted: Long = 0,
    val active: Long = 0,
) {
    val isContainer: Boolean get() = feedId.isNotEmpty()

    /** Whether there is a conversation to show for this item. */
    val hasComments: Boolean get() = threadId.isNotEmpty()
}

/** [cursor] is opaque; empty means there is nothing after this page. */
@Serializable
data class SourceListing(
    val items: List<SourceItem> = emptyList(),
    val cursor: String = "",
)

// ── server diagnostics ──────────────────────────────────────────────────────

/** One bounded latency histogram from the server. */
@Serializable
data class DiagnosticTiming(
    val name: String = "",
    val count: Long = 0,
    val avgMs: Double = 0.0,
    val p50Ms: Double = 0.0,
    val p95Ms: Double = 0.0,
    val p99Ms: Double = 0.0,
    val maxMs: Double = 0.0,
)

@Serializable
data class DiagnosticMetrics(
    val windowSeconds: Double = 0.0,
    val counters: Map<String, Long> = emptyMap(),
    val timings: List<DiagnosticTiming> = emptyList(),
)

/** Process, database, and route timing snapshot exposed to administrators. */
@Serializable
data class Diagnostics(
    val version: String = "",
    val uptimeSeconds: Double = 0.0,
    val goroutines: Int = 0,
    val heapMB: Double = 0.0,
    val sysMB: Double = 0.0,
    val gcCount: Long = 0,
    val numCpu: Int = 0,
    val dbWal: Boolean = false,
    val dbOpenConns: Int = 0,
    val dbInUse: Int = 0,
    val dbWaitCount: Long = 0,
    val dbWaitMs: Long = 0,
    val metrics: DiagnosticMetrics = DiagnosticMetrics(),
)

// ── server storage ──────────────────────────────────────────────────────────

@Serializable
data class StorageItem(
    val label: String = "",
    val bytes: Long = 0,
    val count: Long = 0,
    val note: String? = null,
)

@Serializable
data class StorageMapping(
    val key: String = "",
    val label: String = "",
    val path: String = "",
    val env: String = "",
    val purpose: String = "",
    val exists: Boolean = false,
    val writable: Boolean = false,
    val freeBytes: Long = 0,
    val totalBytes: Long = 0,
    val usedBytes: Long = 0,
    val error: String? = null,
    val contents: List<StorageItem> = emptyList(),
)

@Serializable
data class StorageReport(
    val mappings: List<StorageMapping> = emptyList(),
    val pendingBytes: Long = 0,
    val warnings: List<String> = emptyList(),
    val reclaimable: List<StorageItem> = emptyList(),
    val warnPercent: Int = 0,
)

@Serializable
data class StorageCleanupRequest(val categories: List<String> = emptyList())

@Serializable
data class StorageCleanupResponse(
    val freedBytes: Long = 0,
    val freedHuman: String = "",
    val categories: List<String> = emptyList(),
    val storage: StorageReport = StorageReport(),
)

@Serializable
data class SourcePagesResponse(val pages: List<String> = emptyList(), val count: Int = 0)

/**
 * One post in a source's discussion thread.
 *
 * Flat rather than nested: a 4chan post quotes by number and can quote several posts
 * at once, so the conversation is a graph. [quotes] carries those numbers and the list
 * renders in post order — which is how the site itself shows a thread.
 */
@Serializable
data class SourceComment(
    val no: Long = 0,
    val time: Long = 0,
    val name: String = "",
    val subject: String = "",
    val text: String = "",
    val thumbUrl: String = "",
    val mediaUrl: String = "",
    /**
     * The post's upload described as an item — the same [SourceItem.kind] vocabulary,
     * and the id the feed knows that file by. Both empty when the post has no file.
     *
     * 4chan renders a JPEG thumbnail for everything, so [thumbUrl] alone can't tell a
     * webm from a photo: [kind] is how a video gets a play badge, and [itemId] is how
     * tapping it lands on that exact item rather than something that looks like it.
     */
    val kind: String = "",
    val itemId: String = "",
    val quotes: List<Long> = emptyList(),
    val op: Boolean = false,
)

@Serializable
data class SourceCommentsResponse(
    val comments: List<SourceComment> = emptyList(),
    val count: Int = 0,
)

@Serializable
data class SourceSaveRequest(
    val mediaUrl: String? = null,
    val itemId: String? = null,
    val pageUrl: String? = null,
    val title: String? = null,
    val kind: String? = null,
    val tags: List<String> = emptyList(),
)

/** A card character's expression pack: each label's file names, and SillyTavern's own
 *  labels. See the server's chat_expressions.go. Libby has none: her face is her wardrobe. */
@Serializable
data class ExpressionPack(
    val expressions: Map<String, List<String>> = emptyMap(),
    val labels: List<String> = emptyList(),
    val saved: List<String> = emptyList(),
    val skipped: List<String> = emptyList(),
)

/** One chub.ai card in a search. `avatar` is the server's proxy of its picture. See chub.go. */
@Serializable
data class ChubCard(
    val path: String,
    val name: String,
    val tagline: String = "",
    val topics: List<String> = emptyList(),
    val stars: Int = 0,
    val chats: Int = 0,
    val tokens: Int = 0,
    val nsfw: Boolean = false,
    val avatar: String = "",
)

@Serializable
data class ChubPage(
    val items: List<ChubCard> = emptyList(),
    val total: Int = 0,
    val page: Int = 1,
    val more: Boolean = false,
)

/** One chub.ai card to import: a Character Card V2 object, its art as a data URL ("" for
 *  none), and how many expressions its pack has a picture for. */
@Serializable
data class ChubCharacter(
    val path: String,
    val card: JsonObject,
    val avatar: String = "",
    val expressions: Int = 0,
)

@Serializable
data class ChubExpressionsRequest(val path: String, val characterId: String)
