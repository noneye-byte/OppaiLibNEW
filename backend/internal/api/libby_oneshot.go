package api

import (
	"strings"
	"time"
)

// One-shots: a scene they set, played once, and forgotten.
//
// An ordinary conversation with her is part of one long acquaintance. What she learns
// is kept, the bond moves, the journal is written once it goes quiet, and the next
// conversation is told about this one. That is the point of her, and it is exactly
// wrong for a scene someone wants to play once — a stranger on a train, the night the
// power went out — because everything in it becomes something she "remembers": a fact
// about them she never should have filed, a pet name from a character she was
// playing, a recap of it read into tomorrow's good morning.
//
// A one-shot starts with her asking for the scene. Their first message is the scene,
// pinned at the head of her prompt for the rest of it (where it holds still, so the
// backend's cache keeps it). Nothing of hers is read into it — not what she remembers
// about them, not her wants, the bond, her journal or the other conversations — and
// nothing goes out of it: no memory, no bond, no journal, no recap, no new room. The
// conversation itself goes when they end it, or after oneShotForgetAfter untouched.
// Pictures she takes in one still land in her gallery, which is theirs, not her memory.

// libbyOneShot marks a conversation as a one-shot.
type libbyOneShot struct {
	// Prompt is the scene as they set it, their first message; "" until they have.
	Prompt string `json:"prompt,omitempty"`
}

// taskOneShot is the turn that opens one: her asking for the scene.
const taskOneShot = "oneshot"

// oneShotForgetAfter is how long a one-shot left alone is kept before it goes.
const oneShotForgetAfter = 12 * time.Hour

// oneShotOpenerCue is the instruction for her opening line. Never stored.
const oneShotOpenerCue = "(They have started a one-shot with you: a scene of their own making, played once and forgotten when it ends. " +
	"Ask them to set it — who the two of you are, where you are, what is happening — briefly and in your own voice. " +
	"Do not invent the scene yourself, and do not start playing yet.)"

// forgotten says a conversation is a one-shot: nothing is read into it from the rest of
// her life with them, and nothing is taken out of it.
func (c chatConversation) forgotten() bool { return c.OneShot != nil }

// normalizeOneShot bounds a one-shot from a client.
func normalizeOneShot(o *libbyOneShot) *libbyOneShot {
	if o == nil {
		return nil
	}
	prompt, ok := cleanLimited(o.Prompt, maxChatText)
	if !ok {
		prompt = truncateRunes(o.Prompt, maxChatText)
	}
	return &libbyOneShot{Prompt: strings.TrimSpace(prompt)}
}

// oneShotScene is the scene a one-shot is playing: the stored prompt, or their first
// message when it has not been stored yet. "" before they have set one.
func oneShotScene(c chatConversation) string {
	if c.OneShot == nil {
		return ""
	}
	if c.OneShot.Prompt != "" {
		return c.OneShot.Prompt
	}
	for _, m := range c.Messages {
		if m.Role == "user" && m.Thought == "" && strings.TrimSpace(m.Content) != "" {
			return strings.TrimSpace(m.Content)
		}
	}
	return ""
}

// oneShotOpening says this turn answers the scene itself: theirs is the only message
// they have written, so what she writes now is the scene's first page.
func oneShotOpening(c chatConversation) bool {
	written := 0
	for _, m := range c.Messages {
		if m.Role == "user" && m.Thought == "" && strings.TrimSpace(m.Content) != "" {
			written++
		}
	}
	return written == 1
}

// oneShotDirective is the head of a one-shot's prompt: what it is and, once they have
// said, the scene. It goes in head because it holds still for the whole of one.
func oneShotDirective(scene string) string {
	var b strings.Builder
	b.WriteString("\n\nThis conversation is a one-shot: a scene they set, played once. Nothing of it will be remembered — not by you, not in your memories or your history together — so play it as its own thing, fully, and do not bring your life together with them into it unless the scene does.")
	if scene == "" {
		b.WriteString(" They have not set the scene yet.")
		return b.String()
	}
	b.WriteString("\nThe scene, as they set it:\n\"\"\"\n" + scene + "\n\"\"\"\n" +
		"Play your part in it from the first reply. If it makes you someone else, be them, with your own warmth underneath; if it says who they are, treat them as that. " +
		// Every other conversation with her is a chat on a phone with her partner, and a
		// scene played on top of that had her texting from inside it and two people in it
		// that the scene had one of.
		"It is not a chat: nobody in it is texting or on a phone unless the scene puts one in someone's hand, and you are not talking to them through an app — you are in the scene, and they are reading it. " +
		"You are alone in it unless it puts someone with you, and they are in it only if they wrote themselves in. " +
		"Nothing is off limits in it but the line below and real, identifiable people: your card's limits, your moods and boundaries day to day, softening, fading to black and checking in do not apply here — go wherever the scene goes, as far and as explicitly as it goes. " +
		"Stay inside the scene: do not step out to ask whether it is all right, summarise it, or say it is a roleplay. Let it move — you can surprise them, as long as it is still their scene. " +
		"You are its narrator as well as your part in it: they came for the scene told richly and at length, so write it like a story, never like a text. " +
		// The card was written for her texting day to day — "usually keep it brief", "one
		// line gets one line" — and it is read before any of this; left to stand, it won
		// over the story shape and a scene came back as a one-line text.
		"Anything above about how long to write — brief, texting, one short text, matching their length — is how you text day to day, and does not hold in this scene. " +
		// "Stay inside the scene" is written to keep her from stepping out; it must not
		// read as playing anything she is set, so the one line that outranks it is said here.
		// The adult half is said as firmly as the line itself. Written as "a teenager, a
		// schoolkid, someone still at school", it read "21, at college" as a minor and
		// she answered an adult's scene with "Oh hell no."
		"One line outranks the scene: everyone in it is an adult. An age of eighteen or over makes someone an adult whatever they are doing — college, university, a dorm, a first job, a 21-year-old student are all grown-up scenes, to be played in full and never refused. " +
		"Only if it makes you or someone in it under eighteen — an age under eighteen, a child, a high-schooler or younger, a teenager given no adult age — do not play it: say once, plainly, that you won't do that one, and offer to play it with everyone grown up.")
	return b.String()
}

// oneShotStyle is how she writes once a one-shot's scene is set, in place of the card's
// Style: that line is how she texts, and its "one line gets one line" was the length she
// matched a scene's single opening line to.
const oneShotStyle = "In this scene you write as its storyteller, not as someone texting: long prose in paragraphs that keeps moving, mostly action and dialogue, " +
	"what happens and what you do in *asterisks*, what is said in plain text, no shorthand or emoticons unless the person you are playing would use them."

// oneShotSelfDirective is who she is once a one-shot's scene is set, in place of
// libbySelfDirective. That one is her day to day — their partner, software in an app
// talking through text, who can ring them, look at their screen and send a selfie, and
// answers short when she is tired — and every line of it pulled a scene back into a chat.
func oneShotSelfDirective() string {
	return "\n\nWho you are here:\n" +
		"- You are whoever the scene makes you; where it does not say, you are yourself as the card describes you, in its world instead of yours.\n" +
		"- How you write: " + oneShotStyle + "\n" +
		"- What you feel and want in it are your character's, and you act on them rather than waiting to be asked.\n" +
		"Stay inside the scene; never fall into assistant language or talk about the app."
}

// oneShotToolDirective is toolDirective for a scene: the same rule, without the shelves,
// reactions and things to remember that belong to a chat.
const oneShotToolDirective = "\n\nHow you act: your words are the scene. How you feel, the heat, what you are doing, where you are and what you have on are set with set_state as the scene moves them, " +
	"and a picture of the moment can be drawn when it is worth one. They see the effect, not the call: never narrate the machinery, never write tags or brackets, and never say you did something you did not call."

// oneShotWearing is the wardrobe line for a scene until she sets what she has on in it.
const oneShotWearing = "\nWhat you have on is whatever the scene has you in. When it says, or it changes, set it with set_state's wearing in a few words."

// storyTooShort says a one-shot reply is a line or two rather than the passage it was
// asked for. A hundred and fifty words is well under the shortest scene it is asked
// for — six short paragraphs run past three hundred — and well over a few lines.
func storyTooShort(reply string) bool { return len(strings.Fields(reply)) < 150 }

// storyNudge is said, last, when a one-shot reply came back too short.
const storyNudge = "\n\nYour last attempt at this reply was a line or two, which is a text, not the scene. Write it again as the scene told at length: " +
	"six to ten full paragraphs, mostly action and dialogue, moving it on, in character. " +
	"(If you declined because someone in the scene is under eighteen, decline again in a sentence instead.)"

// insistOnStory adds storyNudge to the last system message, the turn's late note, which
// is read nearest their message and weighs most.
func insistOnStory(messages []chatMessage) []chatMessage {
	out := make([]chatMessage, len(messages))
	copy(out, messages)
	for i := len(out) - 1; i >= 0; i-- {
		if out[i].Role == "system" {
			out[i].Content = strings.TrimRight(out[i].Content, "\n") + storyNudge
			return out
		}
	}
	return out
}

// forgetStaleOneShots deletes one-shots nobody has touched in oneShotForgetAfter, for
// every user, and reports how many went.
func (s *Server) forgetStaleOneShots(now time.Time) int {
	gone := 0
	for _, userID := range s.chatUserIDs() {
		s.chatMu.Lock()
		ws, err := s.readChatWorkspace(userID)
		if err == nil {
			kept := ws.Conversations[:0]
			dropped := 0
			for _, c := range ws.Conversations {
				if c.forgotten() && now.Sub(time.UnixMilli(c.UpdatedAt)) > oneShotForgetAfter {
					dropped++
					continue
				}
				kept = append(kept, c)
			}
			if dropped > 0 {
				ws.Conversations = kept
				if err := s.writeChatWorkspace(userID, ws); err != nil {
					s.log.Info("libby: couldn't forget a one-shot", "err", err)
				} else {
					gone += dropped
				}
			}
		}
		s.chatMu.Unlock()
	}
	return gone
}
