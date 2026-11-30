package api

import (
	"encoding/json"
	"net/http"
	"strings"
	"testing"
	"time"
)

const oneShotID = "0123456789abcdef0123456789abcdef"

const oneShotOpen = `{"conversationId":"` + oneShotID + `","conversation":{"characterId":"libby","title":"One-shot","mode":"sweet","oneShot":true},"task":"oneshot"}`

// longScene is a reply long enough to be the scene, so a test is not also asking again
// for one too short (storyTooShort).
var longScene = strings.Repeat("*The rain comes in sideways off the sea and the lamp turns overhead.* ", 12)

func oneShotSay(text string) string {
	raw, _ := json.Marshal(text)
	return `{"conversationId":"` + oneShotID + `","messages":[{"id":"` + randomID() + `","role":"user","content":` + string(raw) + `,"at":` + jsonNumber(time.Now().UnixMilli()) + `}]}`
}

func toolNames(body map[string]any) []string {
	var out []string
	tools, _ := body["tools"].([]any)
	for _, raw := range tools {
		fn, _ := raw.(map[string]any)["function"].(map[string]any)
		name, _ := fn["name"].(string)
		out = append(out, name)
	}
	return out
}

func TestAOneShotOpensWithHerAskingForTheScene(t *testing.T) {
	s, token, f := turnServer(t, func(n int, body map[string]any) (int, map[string]any) {
		return http.StatusOK, say("ooh. okay — set it for me. who am I, and where are we?")
	})
	events := runTurn(t, s, token, oneShotOpen)
	if len(eventsNamed(events, "message")) != 1 {
		t.Fatalf("no opener: %+v", events)
	}
	body := f.chats()[0]
	msgs := body["messages"].([]any)
	last := msgs[len(msgs)-1].(map[string]any)["content"].(string)
	if !strings.Contains(last, "Ask them to set it") {
		t.Fatalf("she was not asked to ask for the scene: %q", last)
	}
	if !strings.Contains(systemPrompt(body), "They have not set the scene yet") {
		t.Fatal("she was not told what a one-shot is")
	}
	c := storedConversation(t, s)
	if c.OneShot == nil || len(c.Messages) != 1 || c.Messages[0].Role != "assistant" {
		t.Fatalf("stored = %+v / %+v", c.OneShot, c.Messages)
	}
}

// The whole point: the scene is played on its own terms, and none of it is filed away.
func TestTheSceneTheySetIsHerPromptAndNothingOfItIsKept(t *testing.T) {
	s, token, f := turnServer(t, func(n int, body map[string]any) (int, map[string]any) {
		if n == 0 {
			return http.StatusOK, say("set it for me.")
		}
		return http.StatusOK, say("*the lamp swings* I'm the keeper here. I love storms, always have. Who are you?",
			callTool("r1", toolRemember, map[string]any{"kind": "about_them", "text": "they are a sailor called Max"}),
			callTool("s1", toolSetState, map[string]any{"mood": "happy", "heat": 3, "place": "a lighthouse lamp room"}))
	})
	u, _ := s.db.UserByName(t.Context(), "tester")
	if _, err := s.appendLibbyMemories(u.ID, []string{"they have a cat called Biscuit"}); err != nil {
		t.Fatal(err)
	}
	memBefore, _ := s.readLibbyMemory(u.ID)
	bondBefore, _ := s.readLibbyBond(u.ID)

	runTurn(t, s, token, oneShotOpen)
	scene := "You're the keeper of a lighthouse and I'm a sailor washed up on your rocks. My name is Max and I love sailing."
	runTurn(t, s, token, oneShotSay(scene))

	body := f.chats()[1]
	system := systemPrompt(body)
	if !strings.Contains(system, scene) || !strings.Contains(system, "one-shot") {
		t.Fatalf("the scene is not in her prompt: %s", system)
	}
	if strings.Contains(system, "Biscuit") {
		t.Fatal("what she remembers about them was read into a one-shot")
	}
	for _, name := range toolNames(body) {
		if name == toolRemember || name == toolRecall || name == toolSendLibrary || isLibraryTool(name) {
			t.Fatalf("a one-shot offered %s", name)
		}
	}
	memAfter, _ := s.readLibbyMemory(u.ID)
	if len(memAfter.Memories) != len(memBefore.Memories) {
		t.Fatalf("a one-shot was remembered: %+v", memAfter.Memories)
	}
	bondAfter, _ := s.readLibbyBond(u.ID)
	if a, b := jsonOf(bondBefore), jsonOf(bondAfter); a != b {
		t.Fatalf("a one-shot moved the bond: %s → %s", a, b)
	}
	if len(f.gens) != 0 {
		t.Fatal("a room was made for a one-shot, which would outlive it")
	}
	c := storedConversation(t, s)
	if c.OneShot == nil || c.OneShot.Prompt != scene {
		t.Fatalf("the scene was not recorded: %+v", c.OneShot)
	}
	// Her state within the scene still moves; it is the scene's own.
	if c.Emotion != "happy" || c.Intensity != 3 {
		t.Fatalf("state = %s/%d", c.Emotion, c.Intensity)
	}
}

func TestASaveCannotTurnAOneShotIntoAConversationSheRemembers(t *testing.T) {
	s, token, _ := turnServer(t, func(n int, body map[string]any) (int, map[string]any) { return http.StatusOK, say("set it.") })
	runTurn(t, s, token, oneShotOpen)
	rec := do(t, s.Handler(), token, http.MethodGet, "/api/chat/workspace", "")
	var ws map[string]any
	_ = json.Unmarshal(rec.Body.Bytes(), &ws)
	for _, raw := range ws["conversations"].([]any) {
		delete(raw.(map[string]any), "oneShot")
	}
	raw, _ := json.Marshal(ws)
	if rec := do(t, s.Handler(), token, http.MethodPut, "/api/chat/workspace", string(raw)); rec.Code != http.StatusOK {
		t.Fatalf("save: %d %s", rec.Code, rec.Body)
	}
	if c := storedConversation(t, s); c.OneShot == nil {
		t.Fatal("a save that left the field out made it an ordinary conversation")
	}
}

func TestAOneShotIsNeitherRecappedNorReflectedOn(t *testing.T) {
	now := time.Now()
	var msgs []storedChatMessage
	for i := 0; i < 12; i++ {
		role := "user"
		if i%2 == 1 {
			role = "assistant"
		}
		msgs = append(msgs, storedChatMessage{ID: randomID(), Role: role, Content: "a line of the scene", At: now.Add(-3*time.Hour).UnixMilli() + int64(i)})
	}
	shot := chatConversation{ID: randomID(), CharacterID: "libby", Messages: msgs, UpdatedAt: now.Add(-3 * time.Hour).UnixMilli(), OneShot: &libbyOneShot{Prompt: "a train at night"}}
	ws := chatWorkspace{Conversations: []chatConversation{shot}}
	if got := conversationRecaps(ws, "libby", "other", now); got != "" {
		t.Fatalf("a one-shot was recapped: %s", got)
	}
	if _, due := unreflected(shot, reflectedMark{}, now, true); due {
		t.Fatal("a one-shot was due a journal entry")
	}
}

func TestAOneShotLeftAloneIsForgotten(t *testing.T) {
	s, _ := newTestServer(t)
	u, _ := s.db.UserByName(t.Context(), "tester")
	now := time.Now()
	old := now.Add(-oneShotForgetAfter - time.Hour).UnixMilli()
	ws := chatWorkspace{
		Characters: []chatCharacter{defaultLibbyCard()},
		Conversations: []chatConversation{
			{ID: randomID(), CharacterID: "libby", Title: "stale scene", Messages: []storedChatMessage{}, UpdatedAt: old, OneShot: &libbyOneShot{}},
			{ID: randomID(), CharacterID: "libby", Title: "fresh scene", Messages: []storedChatMessage{}, UpdatedAt: now.UnixMilli(), OneShot: &libbyOneShot{}},
			{ID: randomID(), CharacterID: "libby", Title: "ordinary", Messages: []storedChatMessage{}, UpdatedAt: old},
		},
		Images: []chatImage{},
	}
	if err := s.writeChatWorkspace(u.ID, ws); err != nil {
		t.Fatal(err)
	}
	if gone := s.forgetStaleOneShots(now); gone != 1 {
		t.Fatalf("forgot %d", gone)
	}
	after, _ := s.readChatWorkspace(u.ID)
	var titles []string
	for _, c := range after.Conversations {
		titles = append(titles, c.Title)
	}
	if strings.Join(titles, ",") != "fresh scene,ordinary" {
		t.Fatalf("left = %v", titles)
	}
}

func jsonOf(v any) string { b, _ := json.Marshal(v); return string(b) }

// A one-shot is a story told, not a chat: however short their line, she is told to write
// the scene out at length and given the room to, and the first page lays out the world.
func TestAOneShotIsToldAtLengthHoweverShortTheirLine(t *testing.T) {
	s, token, f := turnServer(t, func(n int, body map[string]any) (int, map[string]any) {
		if n == 0 {
			return http.StatusOK, say("set it for me.")
		}
		return http.StatusOK, say(longScene)
	})
	runTurn(t, s, token, oneShotOpen)
	runTurn(t, s, token, oneShotSay("a lighthouse in a storm"))
	runTurn(t, s, token, oneShotSay("ok"))

	opening, later := f.chats()[1], f.chats()[2]
	for _, body := range []map[string]any{opening, later} {
		if !strings.Contains(systemPrompt(body), storyDirective) {
			t.Fatalf("not told to tell it at length: %s", systemPrompt(body))
		}
		casual := samplingPresets[taskCasual].MaxTokens
		if got := intFromAny(body["max_tokens"]); got <= samplingPresets[taskCreative].MaxTokens || got <= casual {
			t.Fatalf("max_tokens = %d, no more room than a chat", got)
		}
	}
	if !strings.Contains(systemPrompt(opening), storyOpeningDirective) {
		t.Fatal("the scene's first reply was not told to open it")
	}
	if strings.Contains(systemPrompt(later), storyOpeningDirective) {
		t.Fatal("a later reply was told to open the scene again")
	}
	if strings.Contains(systemPrompt(f.chats()[0]), storyDirective) {
		t.Fatal("asking for the scene is not the scene")
	}
}

// Her card is written for texting, and a model matches the length of its examples and
// its style line before any instruction about length: once the scene is set, both give
// way to the storyteller's, and nobody in a scene may be a minor whatever it says.
func TestOnceTheSceneIsSetHerTextingStyleAndExamplesGiveWay(t *testing.T) {
	s, token, f := turnServer(t, func(n int, body map[string]any) (int, map[string]any) {
		if n == 0 {
			return http.StatusOK, say("set it for me.")
		}
		return http.StatusOK, say(longScene)
	})
	runTurn(t, s, token, oneShotOpen)
	runTurn(t, s, token, oneShotSay("a lighthouse in a storm"))

	card := defaultLibbyCard()
	asking, scene := systemPrompt(f.chats()[0]), systemPrompt(f.chats()[1])
	if !strings.Contains(asking, "Example dialogue") || !strings.Contains(asking, card.Style) {
		t.Fatal("asking for the scene should still sound like her texting")
	}
	if strings.Contains(scene, "Example dialogue") || strings.Contains(scene, card.Style) {
		t.Fatalf("the scene kept her texting examples or style: %s", scene)
	}
	if !strings.Contains(scene, oneShotStyle) {
		t.Fatal("the scene was not told how a storyteller writes")
	}
	if !strings.Contains(scene, "everyone in it is an adult") {
		t.Fatal("the scene's one hard line is missing")
	}
	// Said as "someone still at school", the line read "21, at college" as a minor.
	if !strings.Contains(scene, "a 21-year-old student are all grown-up scenes") || strings.Contains(scene, "still at school") {
		t.Fatal("the line does not say an adult at college is an adult")
	}
}

// A model that answers a scene with one line has fallen back into texting; it is asked
// once more, with that said last, and the longer of the two is what she says.
func TestASceneToldInOneLineIsAskedForAgainAtLength(t *testing.T) {
	s, token, f := turnServer(t, func(n int, body map[string]any) (int, map[string]any) {
		switch n {
		case 0:
			return http.StatusOK, say("set it for me.")
		case 1:
			return http.StatusOK, say("Oh hell no.")
		}
		return http.StatusOK, say(longScene)
	})
	runTurn(t, s, token, oneShotOpen)
	runTurn(t, s, token, oneShotSay("You are 21 at college, and someone walks in."))

	chats := f.chats()
	if len(chats) != 3 {
		t.Fatalf("%d requests, want the opener, the scene and one retry", len(chats))
	}
	msgs := chats[2]["messages"].([]any)
	var lastSystem string
	for _, raw := range msgs {
		if m := raw.(map[string]any); m["role"] == "system" {
			lastSystem, _ = m["content"].(string)
		}
	}
	if !strings.HasSuffix(lastSystem, storyNudge) {
		t.Fatalf("the retry was not told, last, that it was a line: %q", lastSystem)
	}
	c := storedConversation(t, s)
	if got := c.Messages[len(c.Messages)-1].Content; !strings.Contains(got, "lamp turns overhead") {
		t.Fatalf("kept %q, not the scene", got)
	}
}

// JSON mode's envelope is the last thing she reads, so what it calls messages is the
// length she writes: texts for texting, paragraphs for a scene.
func TestJSONModeAsksForParagraphsWhenTheReplyIsOneMessage(t *testing.T) {
	tools := []llmTool{{Type: "function", Function: llmToolFunction{Name: "set_state", Description: "d", Parameters: map[string]any{}}}}
	if d := jsonModeDirective(tools, shapeTexts); !strings.Contains(d, "each text you send") {
		t.Fatalf("texting lost its texts: %s", d)
	}
	story := jsonModeDirective(tools, shapeStory)
	if strings.Contains(story, "each text you send") || !strings.Contains(story, "one paragraph an entry, four to eight") {
		t.Fatalf("a scene was asked for texts: %s", story)
	}
	if d := jsonModeDirective(tools, shapeScene); strings.Contains(d, "each text you send") || !strings.Contains(d, "not a separate text") {
		t.Fatalf("a one-message reply was asked for texts: %s", d)
	}
}

// Her day to day is a chat on a phone with her partner, in her own room, on their clock,
// with limits of her own; a scene is none of that. Once it is set she is told none of it,
// is offered nothing that belongs to a chat, and is told she is alone unless it says not.
func TestASetSceneIsNotAChatOnHerPhone(t *testing.T) {
	s, token, f := turnServer(t, func(n int, body map[string]any) (int, map[string]any) {
		if n == 0 {
			return http.StatusOK, say("set it for me.")
		}
		return http.StatusOK, say(longScene)
	})
	runTurn(t, s, token, oneShotOpen)
	runTurn(t, s, token, oneShotSay("You are 21, alone in your dorm, late at night."))

	card := defaultLibbyCard()
	asking, scene := systemPrompt(f.chats()[0]), systemPrompt(f.chats()[1])
	chatOnly := []string{"talking through text", "video call", "Stable identity", card.Limits, card.Scenario, card.SystemPrompt, card.Routine, "where they are —"}
	for _, line := range chatOnly {
		if !strings.Contains(asking, line) {
			t.Fatalf("asking for the scene lost %q, which is still her chat", line)
		}
		if strings.Contains(scene, line) {
			t.Fatalf("the scene was told %q", line)
		}
	}
	for _, line := range []string{"nobody in it is texting or on a phone", "You are alone unless the scene puts someone with you", "Nothing is off limits in it", "everyone in it is an adult"} {
		if !strings.Contains(scene, line) {
			t.Fatalf("the scene was not told %q", line)
		}
	}
	for _, name := range toolNames(f.chats()[1]) {
		switch name {
		case toolReact, toolReplyTo, toolCall, toolVoiceNote, toolPlanScene, toolSendSticker, toolSendSaved:
			t.Fatalf("a scene offered %s, which belongs to a chat", name)
		}
	}
}
