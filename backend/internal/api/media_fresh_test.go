package api

import (
	"encoding/json"
	"fmt"
	"net/http"
	"reflect"
	"testing"
	"time"
)

var freshNow = time.Date(2026, 12, 23, 20, 0, 0, 0, time.UTC)

// freshVideo is a video that came in some days before freshNow.
func freshVideo(id int64, daysOld int, tags ...string) *libraryEntry {
	e := suggestEntry(id, "video", tags...)
	e.at = freshNow.Add(-time.Duration(daysOld) * 24 * time.Hour).Unix()
	return e
}

func freshAskWith(opened ...int64) freshAsk {
	return freshAsk{suggestAsk: suggestAskWith(opened...), now: freshNow}
}

func freshIDs(picks []freshPick) []int64 {
	out := make([]int64, len(picks))
	for i, p := range picks {
		out[i] = p.ID
	}
	return out
}

func TestFreshFindsAreOnlyEverVideos(t *testing.T) {
	lib := suggestLibrary(
		favorite(suggestEntry(1, "image", "beach")),
		freshVideo(2, 90, "beach"),
		suggestEntry(3, "gif", "beach"),
		suggestEntry(4, "comic", "beach"),
	)
	if ids := freshIDs(freshFrom(lib, freshAskWith())); !reflect.DeepEqual(ids, []int64{2}) {
		t.Fatalf("ids = %v, want only the video", ids)
	}
}

func TestFreshFindsHaveAnAnswerBeforeYouHaveLikedAnything(t *testing.T) {
	entries := []*libraryEntry{}
	for i := int64(1); i <= 20; i++ {
		entries = append(entries, freshVideo(i, 200))
	}
	picks := freshFrom(suggestLibrary(entries...), freshAskWith())
	if len(picks) != 10 {
		t.Fatalf("got %d picks, want a full row with nothing to go on", len(picks))
	}
	if picks[0].Why != "unseen" {
		t.Fatalf("why = %q, want it not to claim a taste", picks[0].Why)
	}
}

// Over many days, because one day's row is a draw.
func TestFreshFindsLeanTowardsYourTasteAndSaySo(t *testing.T) {
	entries := []*libraryEntry{favorite(suggestEntry(1, "image", "beach"))}
	for i := int64(10); i < 20; i++ {
		entries = append(entries, freshVideo(i, 200, "beach"), freshVideo(i+100, 200, "forest"))
	}
	lib := suggestLibrary(entries...)
	liked, first := 0, 0
	for day := 0; day < 60; day++ {
		ask := freshAskWith()
		ask.now = freshNow.AddDate(0, 0, day)
		ask.limit = 6
		for i, p := range freshFrom(lib, ask) {
			if p.ID < 100 {
				liked++
				if p.Why != "taste" || p.Tag != "beach" {
					t.Fatalf("pick = %+v, want it put down to beach", p)
				}
				if i == 0 {
					first++
				}
			}
		}
	}
	if first < 45 || liked < 220 {
		t.Fatalf("led with taste %d days of 60, %d of 360 picks", first, liked)
	}
}

func TestWhatJustArrivedComesUpFirstWhenThereIsNoTasteToGoOn(t *testing.T) {
	entries := []*libraryEntry{freshVideo(1, 0), freshVideo(2, 1)}
	for i := int64(10); i < 60; i++ {
		entries = append(entries, freshVideo(i, 300))
	}
	lib := suggestLibrary(entries...)
	got := 0
	for day := 0; day < 40; day++ {
		ask := freshAskWith()
		// The two arrive afresh each day, so that only the dice change.
		ask.now, ask.limit = freshNow.AddDate(0, 0, day), 8
		lib[1].at, lib[2].at = ask.now.Unix(), ask.now.Add(-24*time.Hour).Unix()
		for _, p := range freshFrom(lib, ask) {
			if p.ID < 10 {
				got++
				if p.Why != "new" {
					t.Fatalf("why = %q, want new", p.Why)
				}
			}
		}
	}
	if got < 55 {
		t.Fatalf("the two new ones were in %d of 80 places", got)
	}
}

func TestWatchedVideosOnlyFillAShortRow(t *testing.T) {
	short := suggestLibrary(freshVideo(1, 90, "a"), freshVideo(2, 90, "b"), freshVideo(3, 90, "c"))
	picks := freshFrom(short, freshAskWith(1, 2))
	if len(picks) != 3 || picks[0].ID != 3 || picks[1].Why != "again" {
		t.Fatalf("picks = %+v, want the unwatched one and then the others again", picks)
	}
	entries := []*libraryEntry{}
	for i := int64(1); i <= 12; i++ {
		entries = append(entries, freshVideo(i, 90))
	}
	for _, p := range freshFrom(suggestLibrary(entries...), freshAskWith(1, 2, 3, 4)) {
		if p.ID <= 4 {
			t.Fatalf("%d was watched, and there were eight that were not", p.ID)
		}
	}
}

func TestWatchingOneLeavesTheRestOfTheRowWhereItWas(t *testing.T) {
	entries := []*libraryEntry{}
	for i := int64(1); i <= 40; i++ {
		entries = append(entries, freshVideo(i, 200))
	}
	lib := suggestLibrary(entries...)
	before := freshIDs(freshFrom(lib, freshAskWith()))
	if again := freshIDs(freshFrom(lib, freshAskWith())); !reflect.DeepEqual(before, again) {
		t.Fatalf("the row changed by itself: %v then %v", before, again)
	}
	after := freshIDs(freshFrom(lib, freshAskWith(before[0])))
	if !reflect.DeepEqual(after[:len(before)-1], before[1:]) {
		t.Fatalf("after watching %d: %v, want %v with one more", before[0], after, before[1:])
	}
}

func TestShowingOthersRepeatsNothingUntilTheDrawRunsOut(t *testing.T) {
	entries := []*libraryEntry{}
	for i := int64(1); i <= 25; i++ {
		entries = append(entries, freshVideo(i, 200))
	}
	lib := suggestLibrary(entries...)
	shown := map[int64]bool{}
	for turn := 0; turn < 3; turn++ {
		ask := freshAskWith()
		ask.turn = turn
		ids := freshIDs(freshFrom(lib, ask))
		if len(ids) != 10 {
			t.Fatalf("turn %d is %v, want a full row", turn, ids)
		}
		// Twenty-five in rows of ten: the third is the five left and then the first again.
		for i, id := range ids {
			if again := turn == 2 && i >= 5; shown[id] != again {
				t.Fatalf("turn %d is %v: place %d shown before is %v", turn, ids, i, shown[id])
			}
		}
		for _, id := range ids {
			shown[id] = true
		}
	}
	first, fourth := freshAskWith(), freshAskWith()
	fourth.turn = 3
	if a, b := freshIDs(freshFrom(lib, first)), freshIDs(freshFrom(lib, fourth)); reflect.DeepEqual(a, b) {
		t.Fatalf("the dice were not rolled again: %v", a)
	}
}

func TestOneFavouriteDoesNotBuyARowOfTheSameThing(t *testing.T) {
	entries := []*libraryEntry{favorite(suggestEntry(1, "image", "beach", "sunset"))}
	for i := int64(10); i < 30; i++ {
		entries = append(entries, freshVideo(i, 200, "beach", "waves"))
	}
	entries = append(entries, freshVideo(50, 200, "sunset", "city"), freshVideo(51, 200, "sunset", "hills"))
	lib := suggestLibrary(entries...)
	varied := 0
	for day := 0; day < 40; day++ {
		ask := freshAskWith()
		ask.now, ask.limit = freshNow.AddDate(0, 0, day), 6
		for _, p := range freshFrom(lib, ask) {
			if p.ID >= 50 {
				varied++
				break
			}
		}
	}
	if varied < 28 {
		t.Fatalf("only %d of 40 rows had anything but beach in them", varied)
	}
}

func TestATagAtNeverKeepsAVideoOutOfFreshFinds(t *testing.T) {
	ask := freshAskWith()
	ask.weights = map[string]float64{"feet": sendWeightNever}
	lib := suggestLibrary(freshVideo(1, 5, "feet"), freshVideo(2, 5, "beach"))
	if ids := freshIDs(freshFrom(lib, ask)); !reflect.DeepEqual(ids, []int64{2}) {
		t.Fatalf("ids = %v", ids)
	}
}

func TestFreshFindsAreServedInOrderWithTheirReasons(t *testing.T) {
	s, token := newTestServer(t)
	for i := range 3 {
		seedFull(t, s, seedRow{title: fmt.Sprintf("Clip %d", i), kind: "video", at: int64(100 + i), tags: map[string]string{"filmic": "general"}})
	}
	rec := do(t, s.Handler(), token, http.MethodGet, "/api/media/fresh?limit=2", "")
	if rec.Code != http.StatusOK {
		t.Fatalf("fresh: %d %s", rec.Code, rec.Body)
	}
	var got struct {
		Items []struct {
			ID   int64  `json:"id"`
			Kind string `json:"kind"`
		} `json:"items"`
		Picks []freshPick `json:"picks"`
	}
	if err := json.Unmarshal(rec.Body.Bytes(), &got); err != nil {
		t.Fatal(err)
	}
	if len(got.Items) != 2 || len(got.Picks) != 2 || got.Items[0].ID != got.Picks[0].ID || got.Items[0].Kind != "video" {
		t.Fatalf("got %+v", got)
	}
}
