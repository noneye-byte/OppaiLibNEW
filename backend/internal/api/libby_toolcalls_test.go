package api

import (
	"errors"
	"strings"
	"testing"
)

var testTools = map[string]bool{"take_photo": true, "set_state": true}

func TestAHermesToolCallInTheTextIsActedOnAndNotSaid(t *testing.T) {
	text, calls := extractEmbeddedToolCalls("one sec 😏\n<tool_call>\n{\"name\": \"take_photo\", \"arguments\": {\"shot\": \"mirror selfie\"}}\n</tool_call>", testTools)
	if text != "one sec 😏" {
		t.Fatalf("text = %q", text)
	}
	if len(calls) != 1 || calls[0].Function.Name != "take_photo" || calls[0].argsMap()["shot"] != "mirror selfie" {
		t.Fatalf("calls = %+v", calls)
	}
}

func TestMistralsTwoCallShapesAreBothRead(t *testing.T) {
	_, calls := extractEmbeddedToolCalls(`hey[TOOL_CALLS][{"name":"set_state","arguments":{"mood":"happy"}},{"name":"take_photo","arguments":{}}]`, testTools)
	if len(calls) != 2 {
		t.Fatalf("list form: %+v", calls)
	}
	text, calls := extractEmbeddedToolCalls(`hey [TOOL_CALLS]set_state[ARGS]{"mood":"shy"}`, testTools)
	if text != "hey" || len(calls) != 1 || calls[0].argsMap()["mood"] != "shy" {
		t.Fatalf("args form: %q %+v", text, calls)
	}
}

func TestABareCallAtTheEndIsReadButOnlyForToolsSheHas(t *testing.T) {
	text, calls := extractEmbeddedToolCalls("ok\n```json\n{\"name\": \"set_state\", \"arguments\": {\"heat\": 3}}\n```", testTools)
	if text != "ok" || len(calls) != 1 {
		t.Fatalf("%q %+v", text, calls)
	}
	prose := `she wrote {"name": "launch_rockets", "arguments": {}}`
	text, calls = extractEmbeddedToolCalls(prose, testTools)
	if text != prose || len(calls) != 0 {
		t.Fatalf("an unknown tool was taken out of her prose: %q %+v", text, calls)
	}
}

func TestDoubleEncodedArgumentsStillDecode(t *testing.T) {
	c := newToolCall("x", "set_state", `"{\"mood\":\"sad\"}"`)
	if c.argsMap()["mood"] != "sad" {
		t.Fatalf("args = %v", c.argsMap())
	}
}

func TestAJSONTurnSplitsIntoTextsAndActions(t *testing.T) {
	reply := parseJSONTurn("```json\n{\"messages\":[\"hi\",\"miss me?\"],\"actions\":[{\"tool\":\"set_state\",\"args\":{\"mood\":\"loving\"}},{\"tool\":\"nope\",\"args\":{}}]}\n```", testTools)
	if reply.Text != "hi\n\nmiss me?" {
		t.Fatalf("text = %q", reply.Text)
	}
	if len(reply.Calls) != 1 || reply.Calls[0].argsMap()["mood"] != "loving" {
		t.Fatalf("calls = %+v", reply.Calls)
	}
}

func TestAJSONModeReplyThatIgnoredTheFormatIsStillHerWords(t *testing.T) {
	reply := parseJSONTurn("lol no", testTools)
	if reply.Text != "lol no" || len(reply.Calls) != 0 {
		t.Fatalf("%+v", reply)
	}
}

func TestOnlyARefusalOfToolsSwitchesToJSONMode(t *testing.T) {
	if !refusedTools(&chatBackendStatusError{Status: 400, msg: "tools are not supported by this template"}) {
		t.Fatal("a tools refusal was not recognised")
	}
	if refusedTools(&chatBackendStatusError{Status: 503, msg: "no model loaded"}) {
		t.Fatal("a backend that is down was taken for one without tools")
	}
	if refusedTools(errors.New("dial tcp: refused")) {
		t.Fatal("a network error was taken for a tools refusal")
	}
}

func TestToolExchangesBecomeTextForATemplateWithoutTools(t *testing.T) {
	msgs := withJSONMode([]llmMessage{
		{Role: "system", Content: "you are her"},
		{Role: "assistant", Content: "", ToolCalls: []llmToolCall{newToolCall("a", "take_photo", map[string]any{})}},
		{Role: "tool", Name: "take_photo", ToolCallID: "a", Content: "sent"},
	}, []llmTool{{Type: "function", Function: llmToolFunction{Name: "take_photo", Description: "d", Parameters: map[string]any{}}}}, shapeTexts)
	for _, m := range msgs {
		if m.Role == "tool" || len(m.ToolCalls) > 0 {
			t.Fatalf("a tool-shaped message survived: %+v", m)
		}
	}
	if s, _ := msgs[0].Content.(string); len(s) < len("you are her")+20 {
		t.Fatal("the JSON instruction was not added to the system prompt")
	}
}

func TestAPinnedModeWinsAndAToollessBackendIsRemembered(t *testing.T) {
	if m, _ := resolveToolMode("json", "u", "m"); m != toolsJSON {
		t.Fatal("a pinned JSON mode was not honoured")
	}
	if m, _ := resolveToolMode("native", "u", "m"); m != toolsNative {
		t.Fatal("a pinned native mode was not honoured")
	}
	if _, ok := resolveToolMode("", "u-unasked", "m"); ok {
		t.Fatal("a backend never asked was taken as settled")
	}
	rememberToolless("u-remember", "m")
	if m, ok := resolveToolMode("auto", "u-remember", "m"); !ok || m != toolsJSON {
		t.Fatal("a backend that refused tools was asked again")
	}
}

// Her first turn on 0.54.1, verbatim in shape: the scene in prose, then the envelope in
// bold, its action's brackets unbalanced.
func TestAnEnvelopeWrittenAfterProseIsReadForItsTexts(t *testing.T) {
	raw := "# Libby\n\n*brightens immediately*\n\nohhh tbh\n\n---\n**{\"messages\": [\"ohhh i've been meaning to wear something like that\", \"how's this?\"], \"actions\": [{\"tool\": \"take_photo\", \"args\": {\"framing\": \"upper body\"}]}]**"
	reply := parseJSONTurn(raw, testTools)
	if reply.Text != "ohhh i've been meaning to wear something like that\n\nhow's this?" {
		t.Fatalf("text = %q", reply.Text)
	}
}

func TestWhatTrailsACompleteEnvelopeDoesNotCostItsActions(t *testing.T) {
	reply := parseJSONTurn(`{"messages": ["one sec"], "actions": [{"tool": "take_photo", "args": {"shot": "x"}}]}**`, testTools)
	if reply.Text != "one sec" || len(reply.Calls) != 1 {
		t.Fatalf("%+v", reply)
	}
}

func TestAnEnvelopeCutOffByTheTokenLimitKeepsWhatSheSaid(t *testing.T) {
	reply := parseJSONTurn(`{"messages": ["hold on", "almost`, testTools)
	if reply.Text != "hold on" {
		t.Fatalf("text = %q", reply.Text)
	}
}

func TestTheGrammarAllowsOnlyHerTools(t *testing.T) {
	g := jsonModeGrammar([]llmTool{
		{Type: "function", Function: llmToolFunction{Name: "take_photo"}},
		{Type: "function", Function: llmToolFunction{Name: "set_state"}},
	})
	if !strings.Contains(g, `tool ::= "\"take_photo\"" | "\"set_state\""`) {
		t.Fatalf("tool rule = %s", g)
	}
	if !strings.HasPrefix(g, `root ::= "{" ws "\"messages\""`) {
		t.Fatal("the envelope does not open on its texts")
	}
}
