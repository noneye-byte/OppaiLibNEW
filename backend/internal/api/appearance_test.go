package api

import (
	"encoding/json"
	"fmt"
	"net/http"
	"testing"
	"time"
)

type appearanceAnswer struct {
	Accent string `json:"accent"`
	At     int64  `json:"at"`
}

func readAppearance(t *testing.T, body []byte) appearanceAnswer {
	t.Helper()
	var a appearanceAnswer
	if err := json.Unmarshal(body, &a); err != nil {
		t.Fatalf("decode %s: %v", body, err)
	}
	return a
}

// The newest pick wins, wherever it was made and in whatever order the server hears
// of the picks: an older offer that arrives late does not undo a newer one.
func TestTheNewestColourPickWins(t *testing.T) {
	s, token := newTestServer(t)
	h := s.Handler()

	rec := do(t, h, token, http.MethodGet, "/api/appearance", "")
	if rec.Code != http.StatusOK {
		t.Fatalf("get: %d %s", rec.Code, rec.Body)
	}
	if a := readAppearance(t, rec.Body.Bytes()); a.At != 0 {
		t.Fatalf("a user who never picked has %+v", a)
	}

	rec = do(t, h, token, http.MethodPut, "/api/appearance", `{"accent":"#5B8CFF","at":2000}`)
	if a := readAppearance(t, rec.Body.Bytes()); rec.Code != http.StatusOK || a.Accent != "#5b8cff" || a.At != 2000 {
		t.Fatalf("first pick: %d %+v", rec.Code, a)
	}
	rec = do(t, h, token, http.MethodPut, "/api/appearance", `{"accent":"#ff5f8f","at":1000}`)
	if a := readAppearance(t, rec.Body.Bytes()); a.Accent != "#5b8cff" || a.At != 2000 {
		t.Fatalf("an older pick replaced a newer one: %+v", a)
	}
	rec = do(t, h, token, http.MethodPut, "/api/appearance", `{"accent":"#ff5f8f","at":3000}`)
	if a := readAppearance(t, rec.Body.Bytes()); a.Accent != "#ff5f8f" || a.At != 3000 {
		t.Fatalf("a newer pick was refused: %+v", a)
	}

	for _, bad := range []string{`{"accent":"red","at":4000}`, `{"accent":"#ff5f8f"}`, `{"accent":"#12345","at":4000}`} {
		if rec := do(t, h, token, http.MethodPut, "/api/appearance", bad); rec.Code != http.StatusBadRequest {
			t.Fatalf("%s: %d", bad, rec.Code)
		}
	}
}

// A clock far ahead would win every meeting until the calendar caught up with it.
func TestAColourFromTheFarFutureCountsAsNow(t *testing.T) {
	s, token := newTestServer(t)
	far := time.Now().Add(30 * 24 * time.Hour).UnixMilli()
	rec := do(t, s.Handler(), token, http.MethodPut, "/api/appearance", fmt.Sprintf(`{"accent":"#3ddc97","at":%d}`, far))
	a := readAppearance(t, rec.Body.Bytes())
	if a.At >= far || a.At < time.Now().Add(-time.Minute).UnixMilli() {
		t.Fatalf("stored at %d for a pick claiming %d", a.At, far)
	}
}

// Koko reaches the colour with its share key, and Launchy with its own key; both
// read and offer it, and neither key opens anything more for it.
func TestKokoAndLaunchyKeysReachTheColour(t *testing.T) {
	s, token := newTestServer(t)
	h := s.Handler()
	share := shareKey(t, s, token, "Koko")
	launchy := pairLaunchy(t, h, token, "Desk")

	if rec := do(t, h, share, http.MethodPut, "/api/appearance", `{"accent":"#8b7bff","at":5000}`); rec.Code != http.StatusOK {
		t.Fatalf("share key put: %d %s", rec.Code, rec.Body)
	}
	rec := do(t, h, launchy, http.MethodGet, "/api/appearance", "")
	if a := readAppearance(t, rec.Body.Bytes()); rec.Code != http.StatusOK || a.Accent != "#8b7bff" {
		t.Fatalf("launchy key get: %d %+v", rec.Code, a)
	}
	if rec := do(t, h, share, http.MethodGet, "/api/media", ""); rec.Code != http.StatusForbidden {
		t.Fatalf("a share key read the library: %d", rec.Code)
	}
}

// The launcher's report offers its colour and is answered with the newer pick, and
// its long poll carries the colour as it stands, without the colour turning up in
// the report every other client sees.
func TestLaunchyCarriesTheColourBothWays(t *testing.T) {
	s, token := newTestServer(t)
	h := s.Handler()
	key := pairLaunchy(t, h, token, "Desk")

	rec := do(t, h, key, http.MethodPut, "/api/launchy/state",
		`{"capabilities":[],"accounts":[],"sessions":[],"downloads":[],"sync":{"running":false},"appearance":{"accent":"#30c6e8","at":7000}}`)
	if rec.Code != http.StatusOK {
		t.Fatalf("report: %d %s", rec.Code, rec.Body)
	}
	var reported struct {
		Connected  bool              `json:"connected"`
		Appearance *appearanceAnswer `json:"appearance"`
	}
	_ = json.Unmarshal(rec.Body.Bytes(), &reported)
	if reported.Appearance == nil || reported.Appearance.Accent != "#30c6e8" {
		t.Fatalf("report answer: %s", rec.Body)
	}

	// Picked on the phone afterwards: the next poll brings it.
	do(t, h, token, http.MethodPut, "/api/appearance", `{"accent":"#ffaa8c","at":9000}`)
	rec = do(t, h, key, http.MethodGet, "/api/launchy/commands?wait=0&name=Desk", "")
	var polled struct {
		Commands   []any             `json:"commands"`
		Appearance *appearanceAnswer `json:"appearance"`
	}
	_ = json.Unmarshal(rec.Body.Bytes(), &polled)
	if polled.Commands == nil || polled.Appearance == nil || polled.Appearance.Accent != "#ffaa8c" || polled.Appearance.At != 9000 {
		t.Fatalf("poll answer: %s", rec.Body)
	}

	// An older colour in a later report does not win, and is answered with the newer.
	rec = do(t, h, key, http.MethodPut, "/api/launchy/state",
		`{"capabilities":[],"accounts":[],"sessions":[],"downloads":[],"sync":{"running":false},"appearance":{"accent":"#30c6e8","at":7000}}`)
	_ = json.Unmarshal(rec.Body.Bytes(), &reported)
	if reported.Appearance == nil || reported.Appearance.Accent != "#ffaa8c" {
		t.Fatalf("stale report answer: %s", rec.Body)
	}

	rec = do(t, h, token, http.MethodGet, "/api/launchy", "")
	var status map[string]any
	_ = json.Unmarshal(rec.Body.Bytes(), &status)
	if _, leaked := status["appearance"]; leaked {
		t.Fatalf("the colour leaked into the status: %s", rec.Body)
	}
}
