// What a player has to do besides play.
//
// A <video> that is taken off the page is not finished with. It keeps its connection to
// the server and its decoder until the browser gets round to collecting it, and a browser
// opens six connections to one server and no more: leave a few long films in a row and
// the next one, and every list and picture after it, waits for a slot that nobody is
// using. And a <video> whose stream fails says so once, in an event, and then sits on its
// last frame with a Play button that does nothing. Neither was looked after.

/** How often one spot in a video is tried again before it is called broken. */
export const VIDEO_TRIES = 3;
/** This far past the trouble, it is behind us and the count starts again. */
const CLEAR_OF_IT = 8;
/** Waiting this long without a byte arriving is a stream that has died. */
export const VIDEO_QUIET_MS = 12_000;

export interface VideoTrouble {
  /** Tries made at this spot. */
  tries: number;
  /** Where it was when it last went wrong, in seconds. */
  at: number;
}

export const noTrouble: VideoTrouble = { tries: 0, at: 0 };

/** Counts another failure at `at`. One much further on is a new trouble, not the same. */
export function troubleAt(last: VideoTrouble, at: number): VideoTrouble {
  return last.tries > 0 && at - last.at > CLEAR_OF_IT ? { tries: 1, at } : { tries: last.tries + 1, at };
}

/** How long to leave it before trying again: at once, then with a little patience. */
export function retryDelay(tries: number): number {
  return tries <= 1 ? 250 : 1500 * (tries - 1);
}

/** Whether a video that ought to be moving has been left with nothing to show. */
export function videoStuck(v: { paused: boolean; ended: boolean; readyState: number }, quietFor: number): boolean {
  // 3 is HAVE_FUTURE_DATA: enough for the next frame.
  return !v.paused && !v.ended && v.readyState < 3 && quietFor >= VIDEO_QUIET_MS;
}

/**
 * Why a video would not play, in words. `status` is what the server answers when asked
 * for its first byte, 0 when it does not.
 */
export function troubleWords(status: number): string {
  if (status === 0) return "The server isn't answering.";
  if (status === 401 || status === 403) return "You've been signed out. Reload the page to sign in again.";
  if (status === 404) return "The file for this video is missing from the server.";
  if (status >= 400) return "The server couldn't read this video's file.";
  return "This browser can't play this video. It may be in a format it doesn't know, or damaged.";
}

/** Gives back a video's connection and decoder, rather than waiting to be collected. */
export function letGo(video: Pick<HTMLVideoElement, "pause" | "removeAttribute" | "load">): void {
  video.pause();
  video.removeAttribute("src");
  // Taking the address away does nothing until it is told to look again.
  video.load();
}
