package net.fourbakers.oppailib.ui

import kotlinx.coroutines.CancellationException

/**
 * [runCatching] for work a screen launches: it lets a cancellation go by instead of
 * catching it.
 *
 * Leaving a screen cancels what it launched, and Compose does that by throwing. Caught
 * with everything else, that read as the work having failed: closing a comic while it was
 * being saved put "the coroutine scope left the composition" on screen as the reason, over
 * a comic that saved perfectly well. Anything here whose failure is told to the user, in a
 * toast or a message that outlives the screen, wants this one.
 *
 * It does not keep the work going. What has to finish after its screen has closed belongs
 * to a worker (see ImportWorker).
 */
internal inline fun <T> attempt(block: () -> T): Result<T> = try {
    Result.success(block())
} catch (e: CancellationException) {
    throw e
} catch (e: Throwable) {
    Result.failure(e)
}
