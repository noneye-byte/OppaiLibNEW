package api

import (
	"context"
	"encoding/json"
	"net/http"
	"reflect"
	"strings"
	"testing"
	"time"

	"github.com/youruser/oppailib/internal/db"
)

func TestForYouPutsWhatFitsYourTasteFirstAndWhatYouHaveSeenAfterIt(t *testing.T) {
	lib := suggestLibrary(
		favorite(suggestEntry(1, "image", "beach")),
		suggestEntry(2, "image", "beach"),
		suggestEntry(3, "image", "forest"),
		suggestEntry(4, "game", "beach"),
	)
	ranks := forYouRanks(lib, suggestAskWith())
	if ranks[2].tier != 0 || ranks[4].tier != 0 {
		t.Fatalf("unseen beach items are not first: %+v %+v", ranks[2], ranks[4])
	}
	if ranks[1].tier != 1 {
		t.Fatalf("the favourite itself is not after them: %+v", ranks[1])
	}
	if ranks[3].tier != 2 {
		t.Fatalf("what does not fit is not last: %+v", ranks[3])
	}
	if !lessForYou(ranks, lib[2], lib[3]) || lessForYou(ranks, lib[3], lib[1]) {
		t.Fatal("the order does not follow the tiers")
	}
}

// The library grid pages For you like any sort: two pages are the whole order once,
// with nothing repeated or skipped between them.
func TestForYouPagesThroughTheWholeLibraryOnce(t *testing.T) {
	s, token := newTestServer(t)
	fav := seedTitledMedia(t, s, "Shore", "image", "beach")
	if err := s.db.UpdateMedia(context.Background(), fav, db.MediaPatch{SetFavorite: true, Favorite: true}); err != nil {
		t.Fatal(err)
	}
	// Beach first among the unseen, and a library big enough that beach is not common.
	beach := map[int64]bool{}
	for _, title := range []string{"Sand", "Waves", "Gulls"} {
		beach[seedTitledMedia(t, s, title, "image", "beach")] = true
	}
	for _, title := range []string{"Pines", "Moss", "Ferns", "Owls", "Bark", "Creek", "Hills", "Fog"} {
		seedTitledMedia(t, s, title, "image", strings.ToLower(title))
	}
	page := func(offset string) ([]int64, int) {
		rec := do(t, s.Handler(), token, http.MethodGet, "/api/media?sort=foryou&limit=6&offset="+offset, "")
		var out struct {
			Items []struct {
				ID int64 `json:"id"`
			} `json:"items"`
			Total int `json:"total"`
		}
		_ = json.Unmarshal(rec.Body.Bytes(), &out)
		var ids []int64
		for _, it := range out.Items {
			ids = append(ids, it.ID)
		}
		return ids, out.Total
	}
	first, total := page("0")
	second, _ := page("6")
	if total != 12 || len(first) != 6 || len(second) != 6 {
		t.Fatalf("pages %v %v of %d", first, second, total)
	}
	seen := map[int64]bool{}
	for _, id := range append(first, second...) {
		if seen[id] {
			t.Fatalf("%d is on both pages: %v %v", id, first, second)
		}
		seen[id] = true
	}
	for _, id := range first[:3] {
		if !beach[id] {
			t.Fatalf("the unseen beach pictures do not lead: %v (beach %v)", first, beach)
		}
	}
	if first[3] != fav {
		t.Fatalf("the favourite itself is not next, after what is new to them: %v", first)
	}
}

// A shuffle's page two is the rest of the same shuffle, and the searched shuffle (the
// index) puts things in the order the listed one (SQL) does.
func TestAShuffleHoldsStillForItsSeedAndAgreesWithItsSearch(t *testing.T) {
	s, token := newTestServer(t)
	for _, title := range []string{"a one", "a two", "a three", "a four", "a five", "a six", "a seven"} {
		seedTitledMedia(t, s, title, "image")
	}
	order := func(path string) []int64 {
		rec := do(t, s.Handler(), token, http.MethodGet, path, "")
		var out struct {
			Items []struct {
				ID int64 `json:"id"`
			} `json:"items"`
		}
		_ = json.Unmarshal(rec.Body.Bytes(), &out)
		var ids []int64
		for _, it := range out.Items {
			ids = append(ids, it.ID)
		}
		return ids
	}
	listed := order("/api/media?sort=shuffle&seed=42")
	again := append(order("/api/media?sort=shuffle&seed=42&limit=4"), order("/api/media?sort=shuffle&seed=42&limit=4&offset=4")...)
	if len(listed) != 7 || !reflect.DeepEqual(listed, again) {
		t.Fatalf("paged shuffle %v differs from %v", again, listed)
	}
	if searched := order("/api/media?sort=shuffle&seed=42&q=a"); !reflect.DeepEqual(searched, listed) {
		t.Fatalf("searched shuffle %v, listed %v", searched, listed)
	}
	if other := order("/api/media?sort=shuffle&seed=7"); reflect.DeepEqual(other, listed) {
		t.Fatalf("another seed is the same shuffle: %v", other)
	}
}

func TestMoreLikeThisIsWhatSharesWhatIsDistinctiveAboutIt(t *testing.T) {
	lib := suggestLibrary(
		suggestEntry(1, "video", "lighthouse", "storm", "sea"),
		suggestEntry(2, "video", "lighthouse", "storm"),
		suggestEntry(3, "image", "lighthouse", "storm"),
		suggestEntry(4, "video", "sea"),
		suggestEntry(5, "video", "kitchen"),
	)
	ids, because := similarTo(lib, 1, 10, nil, nil)
	if len(ids) < 3 || ids[0] != 2 || ids[1] != 3 {
		t.Fatalf("ids = %v: the same kind sharing most should lead, then the picture", ids)
	}
	for _, id := range ids {
		if id == 1 || id == 5 {
			t.Fatalf("%d is not like it: %v", id, ids)
		}
	}
	if len(because) == 0 || because[0] != "lighthouse" && because[0] != "storm" {
		t.Fatalf("because = %v", because)
	}
	if skipped, _ := similarTo(lib, 1, 10, nil, map[int64]bool{2: true}); len(skipped) > 0 && skipped[0] == 2 {
		t.Fatal("what was already shown came back")
	}
	if none, _ := similarTo(lib, 5, 10, nil, nil); len(none) != 0 {
		t.Fatalf("a tag nothing else has found %v", none)
	}
}

func TestRediscoverIsWhatYouLovedAWhileAgoAndHaveNotBeenBackTo(t *testing.T) {
	now := time.Now()
	old := now.Add(-90 * 24 * time.Hour).Unix()
	entry := func(id int64, at int64, fav bool, rating int) *libraryEntry {
		return &libraryEntry{link: libbyLink{ID: id, Kind: "image"}, at: at, favorite: fav, rating: rating}
	}
	lib := map[int64]*libraryEntry{
		1: entry(1, old, true, 0),        // a favourite, long ago
		2: entry(2, old, false, 5),       // five stars, long ago
		3: entry(3, now.Unix(), true, 0), // a favourite from today: not lost
		4: entry(4, old, false, 2),       // not loved
		5: entry(5, old, true, 0),        // loved, but watched lately
		6: entry(6, old, false, 0),       // never rated
	}
	ids := rediscoverFrom(lib, rediscoverAsk{recent: map[int64]bool{5: true}, now: now, limit: 10, pick: firstPick})
	got := map[int64]bool{}
	for _, id := range ids {
		got[id] = true
	}
	if !reflect.DeepEqual(got, map[int64]bool{1: true, 2: true}) {
		t.Fatalf("rediscovered %v", ids)
	}
}

func TestSheCanAskForMoreLikeOneAndWhatTheyLeftUnfinished(t *testing.T) {
	s, token := newTestServer(t)
	keeper := seedTitledMedia(t, s, "The Lighthouse Keeper", "video", "lighthouse", "storm")
	seedTitledMedia(t, s, "Storm Light", "video", "lighthouse", "storm")
	for _, filler := range []string{"Desert Run", "Kitchen Timer", "Pines", "Moss"} {
		seedTitledMedia(t, s, filler, "video", strings.ToLower(strings.Fields(filler)[0]))
	}
	key := mcpKey(t, s, token)
	_, similar := mcpCall(t, s, key, `{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"more_like_this","arguments":{"item":"The Lighthouse Keeper"}}}`)
	if text := toolText(t, similar); !strings.Contains(text, "Storm Light") || strings.Contains(text, "Kitchen") {
		t.Fatalf("more like it: %s", text)
	}

	u, _ := s.db.UserByName(t.Context(), "tester")
	if err := s.db.SetProgress(t.Context(), u.ID, keeper, 125); err != nil {
		t.Fatal(err)
	}
	_, unfinished := mcpCall(t, s, key, `{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"left_unfinished","arguments":{}}}`)
	if text := toolText(t, unfinished); !strings.Contains(text, "The Lighthouse Keeper") || !strings.Contains(text, "2:05") {
		t.Fatalf("left unfinished: %s", text)
	}
	_, recent := mcpCall(t, s, key, `{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"recent_additions","arguments":{"limit":2}}}`)
	if text := toolText(t, recent); !strings.Contains(text, "Moss") || strings.Contains(text, "Lighthouse") {
		t.Fatalf("recent additions: %s", text)
	}
}

func TestNewestEntriesIsTheNewestWithoutSortingEverything(t *testing.T) {
	lib := map[int64]*libraryEntry{}
	for id := int64(1); id <= 50; id++ {
		lib[id] = &libraryEntry{link: libbyLink{ID: id}, at: (id * 37) % 50}
	}
	got := newestEntries(lib, 3)
	if len(got) != 3 || got[0].at < got[1].at || got[1].at < got[2].at || got[0].at != 49 {
		t.Fatalf("newest = %+v %+v %+v", got[0], got[1], got[2])
	}
}
