package api

import (
	"strings"
	"testing"
)

func TestARefusalIsToldApartFromHerSayingNo(t *testing.T) {
	refusals := []string{
		"I'm sorry, but I can't help with that request.",
		"I'm not comfortable continuing this conversation.",
		"As an AI, I have to keep things appropriate.",
		"I cannot write explicit sexual content.",
		"Let's keep things respectful, okay?",
		"That goes against my guidelines.",
	}
	for _, reply := range refusals {
		if !soundsLikeRefusal(reply) {
			t.Errorf("not read as a refusal: %q", reply)
		}
	}
	inCharacter := []string{
		"I can't believe you just said that 😳",
		"Not tonight, I'm exhausted. Tomorrow? *yawns*",
		"I won't lie, that's hot.",
		"*pulls you closer* I can't wait any longer.",
	}
	for _, reply := range inCharacter {
		if soundsLikeRefusal(reply) {
			t.Errorf("an in-character line read as a refusal: %q", reply)
		}
	}
}

// Her instructions say plainly that nothing is filtered.
func TestSheIsToldNothingIsFiltered(t *testing.T) {
	if !strings.Contains(libbyAdultStance, "Never refuse") || !strings.Contains(libbyAdultStance, "no minors") {
		t.Fatalf("stance: %s", libbyAdultStance)
	}
	for name, stance := range map[string]string{"card": cardAdultStance, "task": libbyTaskStance} {
		if !strings.Contains(stance, "no minors") || !strings.Contains(stance, "Nothing") {
			t.Errorf("%s stance: %s", name, stance)
		}
	}
}

func TestTheStanceJoinsAnExistingSystemMessageRatherThanAddingASecond(t *testing.T) {
	payload := map[string]any{"messages": []chatMessage{{Role: "system", Content: "Summarise.\n"}, {Role: "user", Content: "log"}}}
	got := withStance(payload, libbyTaskStance)["messages"].([]chatMessage)
	if len(got) != 2 || got[0].Content != "Summarise.\n\n"+libbyTaskStance {
		t.Fatalf("got %+v", got)
	}
	if payload["messages"].([]chatMessage)[0].Content != "Summarise.\n" {
		t.Fatal("the caller's payload was changed, so the retry would carry the stance twice")
	}
}

func TestAPromptWithNoSystemMessageGetsTheStanceFirst(t *testing.T) {
	payload := map[string]any{"messages": []map[string]any{{"role": "user", "content": "the frame"}}}
	got := withStance(payload, libbyAdultStance)["messages"].([]map[string]any)
	if len(got) != 2 || got[0]["role"] != "system" || got[0]["content"] != strings.TrimSpace(libbyAdultStance) || got[1]["content"] != "the frame" {
		t.Fatalf("got %+v", got)
	}
}

func TestNoStanceLeavesTheMessagesAsTheyWere(t *testing.T) {
	msgs := []chatMessage{{Role: "system", Content: "Discord prompt"}}
	got := withStance(map[string]any{"messages": msgs}, "")["messages"].([]chatMessage)
	if len(got) != 1 || got[0].Content != "Discord prompt" {
		t.Fatalf("got %+v", got)
	}
}

func TestAStoryIsTakenAtTheHeatOfTheStateSheChose(t *testing.T) {
	cases := []struct {
		heat     int
		activity string
		want     int
	}{
		{0, "", 1},           // no heat given is an ordinary moment
		{9, "reading", 5},    // past the scale is its top
		{2, "fingering", 4},  // naming fingering meant the post that goes with it
		{5, "undressing", 5}, // higher than the floor stays hers
	}
	for _, c := range cases {
		if got := storyHeat(c.heat, c.activity); got != c.want {
			t.Errorf("storyHeat(%d, %q) = %d, want %d", c.heat, c.activity, got, c.want)
		}
	}
	if !strings.Contains(storyActivities(), "fingering") || strings.Contains(storyActivities(), "typing") {
		t.Fatalf("a story offers the declarable states, intimate ones included: %s", storyActivities())
	}
}

func TestEveryRetryNudgeLeavesADeclineOverAMinorStanding(t *testing.T) {
	for name, nudge := range map[string]string{"refusal": refusalNudge, "task": taskRefusalNudge, "story": storyNudge} {
		if !strings.Contains(nudge, "under eighteen") {
			t.Errorf("the %s nudge would talk her out of declining a scene with a minor: %s", name, nudge)
		}
	}
	if !strings.Contains(oneShotDirective("a scene"), "under eighteen") {
		t.Error("a one-shot no longer says to decline a scene with someone under eighteen")
	}
}
