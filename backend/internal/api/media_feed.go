package api

import (
	"context"
	"math"
	"net/http"
	"sort"
	"strconv"
	"strings"
	"time"

	"github.com/youruser/oppailib/internal/db"
	"github.com/youruser/oppailib/internal/models"
)

// Ways into the library that are not "newest first".
//
// The grid could be ordered four ways, all of them facts about the files — when they
// came, how big they are, how many stars — and Home's one row of suggestions was the
// only place the library was ever put in an order that was about you. With a few
// thousand items that leaves most of the collection where it was filed: the far end of
// a sort nobody scrolls to the end of. These are the orders that reach it:
//
//   - For you: the whole library, best for your taste first. The same reading of you as
//     the Suggested row (readTasteWords) applied to every item instead of a draw of
//     two dozen, with what you have already seen after what you have not.
//   - Shuffle: a random order that holds still for a seed (db.SortShuffle).
//   - More like this: from one item, the items that share what is distinctive about
//     it. The viewer shows a strip of them, and Libby can ask for them.
//   - Rediscover: what you loved, a while ago, and have not been back to.
//
// All of it runs on the library index's tags in memory, like the Suggested row, so
// nothing here decrypts anything new and SQL only fetches the page it settles on.

const (
	// similarDefault is the viewer's strip; similarMax bounds a client's ask.
	similarDefault = 12
	similarMax     = 48
	// similarSameKind is how much an item of the same kind counts for over another: a
	// video like this one is usually what "more like this" means, but a picture with
	// every one of its tags is still worth showing.
	similarSameKind = 1.2
	// rediscoverAge is how long ago something must have come in to be rediscovered:
	// last week's favourite is not lost, it is recent.
	rediscoverAge = 14 * 24 * time.Hour
	rediscoverMax = 48
)

// forYouKey is where an item falls in the For-you order: unseen items that fit first,
// then seen ones that fit, then everything else newest first.
type forYouKey struct {
	tier  int
	score float64
}

// forYouRanks reads the user's taste once and places every item by it.
func forYouRanks(entries map[int64]*libraryEntry, ask suggestAsk) map[int64]forYouKey {
	ask.allKinds = true
	worth, seen := readTasteWords(entries, ask)
	out := make(map[int64]forYouKey, len(entries))
	for id, e := range entries {
		score := tasteFit(e, worth, ask)
		switch {
		case score <= 0:
			out[id] = forYouKey{tier: 2}
		case seen[id]:
			out[id] = forYouKey{tier: 1, score: score}
		default:
			out[id] = forYouKey{tier: 0, score: score}
		}
	}
	return out
}

// lessForYou is the For-you order between two entries. Ties fall to newest and then id,
// as every other sort does, so a page boundary cannot swap two items.
func lessForYou(ranks map[int64]forYouKey, x, y *libraryEntry) bool {
	rx, ry := ranks[x.link.ID], ranks[y.link.ID]
	if rx.tier != ry.tier {
		return rx.tier < ry.tier
	}
	if rx.score != ry.score {
		return rx.score > ry.score
	}
	if x.at != y.at {
		return x.at > y.at
	}
	return x.link.ID > y.link.ID
}

// similarTo is the items most like one: those sharing the tags that are distinctive
// about it, best first, and the tags that did the most to choose them. A tag on half the
// library says nothing about what this item is, so each counts by how rare it is.
// Deterministic: the strip under a picture is the same strip every time it is opened.
func similarTo(entries map[int64]*libraryEntry, id int64, limit int, weights map[string]float64, skip map[int64]bool) ([]int64, []string) {
	seed := entries[id]
	if seed == nil || len(seed.tags) == 0 || limit <= 0 {
		return nil, nil
	}
	// How rare every tag is. Each item is then a vector of its tags, weighted by that
	// rarity and by how much of the item the tag covers, and likeness is the cosine
	// between two of them: sharing two of its three tags beats sharing one, and an item
	// is not made more alike by carrying forty tags as well.
	common := map[string]int{}
	for _, e := range entries {
		for _, tag := range e.tags {
			common[tag]++
		}
	}
	rarity := func(tag string) float64 {
		spread := float64(common[tag]) / float64(len(entries))
		if suggestSkipTag(tag) || spread > suggestCommonShare || spread <= 0 {
			return 0
		}
		return math.Log(1 / spread)
	}
	worth := map[string]float64{}
	for _, tag := range seed.tags {
		if common[tag] >= 2 {
			if w := rarity(tag) * tagShareOf(seed, tag); w > 0 {
				worth[tag] = w
			}
		}
	}
	if len(worth) == 0 {
		return nil, nil
	}
	type candidate struct {
		id    int64
		score float64
	}
	var found []candidate
	for otherID, e := range entries {
		if otherID == id || skip[otherID] {
			continue
		}
		dot, norm := 0.0, 0.0
		for _, tag := range e.tags {
			w := rarity(tag) * tagShareOf(e, tag)
			norm += w * w
			if mine, ok := worth[tag]; ok {
				dot += mine * w
			}
		}
		if dot <= 0 {
			continue
		}
		score := dot / math.Sqrt(norm) * tagWeight(weights, e.tags)
		if e.link.Kind == seed.link.Kind {
			score *= similarSameKind
		}
		if score > 0 {
			found = append(found, candidate{otherID, score})
		}
	}
	sort.Slice(found, func(a, b int) bool {
		if found[a].score != found[b].score {
			return found[a].score > found[b].score
		}
		return found[a].id > found[b].id
	})
	if len(found) > limit {
		found = found[:limit]
	}
	ids := make([]int64, len(found))
	behind := map[string]float64{}
	for i, c := range found {
		ids[i] = c.id
		for _, tag := range entries[c.id].tags {
			if w, ok := worth[tag]; ok {
				behind[tag] += w
			}
		}
	}
	return ids, topTags(behind, suggestBecause)
}

// topTags is the n heaviest tags, spaced for reading.
func topTags(weights map[string]float64, n int) []string {
	tags := make([]string, 0, len(weights))
	for tag := range weights {
		tags = append(tags, tag)
	}
	sort.Slice(tags, func(a, b int) bool {
		if weights[tags[a]] != weights[tags[b]] {
			return weights[tags[a]] > weights[tags[b]]
		}
		return tags[a] < tags[b]
	})
	if len(tags) > n {
		tags = tags[:n]
	}
	for i := range tags {
		tags[i] = strings.ReplaceAll(tags[i], "_", " ")
	}
	return tags
}

// rediscoverAsk is what a Rediscover row is drawn from.
type rediscoverAsk struct {
	recent  map[int64]bool // opened, watched or marked lately: not lost
	now     time.Time
	limit   int
	weights map[string]float64
	pick    func(total float64) float64
}

// rediscoverFrom draws a row of what you loved — a favourite, or four stars and up —
// that came in a while ago and that you have not been back to lately. Older and
// better-loved weigh more, and it is a draw, so the row is a different handful each
// visit rather than the same oldest favourites for ever.
func rediscoverFrom(entries map[int64]*libraryEntry, ask rediscoverAsk) []int64 {
	cutoff := ask.now.Add(-rediscoverAge).Unix()
	var pool []weightedCandidate[int64]
	for id, e := range entries {
		if ask.recent[id] || e.at > cutoff || (!e.favorite && e.rating < 4) {
			continue
		}
		weight := 1.0
		if e.favorite {
			weight *= 2
		}
		if e.rating >= 5 {
			weight *= 1.5
		}
		days := float64(ask.now.Unix()-e.at) / 86400
		weight *= math.Log(2 + days/30)
		weight *= tagWeight(ask.weights, e.tags)
		if weight > 0 {
			pool = append(pool, weightedCandidate[int64]{item: id, score: 1, weight: weight})
		}
	}
	// Map order is random; the draw must not be, for a given pick.
	sort.Slice(pool, func(a, b int) bool { return pool[a].item < pool[b].item })
	out := make([]int64, 0, ask.limit)
	for len(out) < ask.limit && len(pool) > 0 {
		id, ok := drawWeighted(pool, 0, ask.pick)
		if !ok {
			break
		}
		out = append(out, id)
		for i := range pool {
			if pool[i].item == id {
				pool = append(pool[:i], pool[i+1:]...)
				break
			}
		}
	}
	return out
}

// suggestAskFor is how the server reads a user for a suggestion: what they have
// watched and marked, her taste, and their own weights. `seen` is what the device
// says it opened, which only it knows (recents.ts).
func (s *Server) suggestAskFor(ctx context.Context, userID int64, seen []int64) (suggestAsk, error) {
	ask := suggestAsk{limit: suggestDefaultLimit, opened: seen}
	watched, marked, err := s.db.EngagedMedia(ctx, userID)
	if err != nil {
		return ask, err
	}
	ask.opened = append(ask.opened, watched...)
	ask.marked = marked
	s.chatMu.Lock()
	ws, _ := s.readChatWorkspace(userID)
	wants, _ := s.readLibbyWants(userID)
	s.chatMu.Unlock()
	character := defaultLibbyCard()
	if selected, found := findChatCharacter(ws, "libby"); found {
		character = selected
	}
	ask.taste = buildLibbyTaste(character.Kinks+" "+character.Tastes, wantTexts(wants))
	ask.weights = ws.SendWeights
	return ask, nil
}

// seenParam reads the `seen` list a client sends: ids, comma-separated, bounded.
func seenParam(r *http.Request) []int64 {
	var out []int64
	for _, field := range strings.Split(r.URL.Query().Get("seen"), ",") {
		if id, err := strconv.ParseInt(strings.TrimSpace(field), 10, 64); err == nil && id > 0 && len(out) < suggestMaxSeen {
			out = append(out, id)
		}
	}
	return out
}

// mediaRowsInOrder fetches the rows for ids as models, in the ids' order, tags and all.
func (s *Server) mediaRowsInOrder(ctx context.Context, ids []int64) ([]models.Media, error) {
	rows, err := s.db.MediaByIDs(ctx, ids)
	if err != nil {
		return nil, err
	}
	out := make([]models.Media, 0, len(rows))
	found := make([]int64, 0, len(rows))
	for _, row := range rows {
		out = append(out, s.toModel(row))
		found = append(found, row.ID)
	}
	if tags, err := s.db.TagsForMediaBatch(ctx, found); err == nil {
		for i := range out {
			out[i].Tags = tags[out[i].ID]
		}
	}
	return out, nil
}

// handleSimilarMedia answers GET /api/media/{id}/similar: more like this one.
func (s *Server) handleSimilarMedia(w http.ResponseWriter, r *http.Request) {
	u, ok := s.chatUser(r)
	if !ok {
		writeErr(w, http.StatusUnauthorized, "invalid user")
		return
	}
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil || id <= 0 {
		writeErr(w, http.StatusBadRequest, "bad id")
		return
	}
	limit := similarDefault
	if n, err := strconv.Atoi(r.URL.Query().Get("limit")); err == nil && n > 0 {
		limit = min(n, similarMax)
	}
	ctx := r.Context()
	s.chatMu.Lock()
	ws, _ := s.readChatWorkspace(u.ID)
	s.chatMu.Unlock()
	body := struct {
		Items   []models.Media `json:"items"`
		Because []string       `json:"because"`
	}{Items: []models.Media{}, Because: []string{}}
	idx := s.ensureLibraryIndex(ctx)
	if idx == nil {
		writeJSON(w, http.StatusOK, body)
		return
	}
	idx.mu.RLock()
	ids, because := similarTo(idx.entries, id, limit, ws.SendWeights, nil)
	idx.mu.RUnlock()
	items, err := s.mediaRowsInOrder(ctx, ids)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "db error")
		return
	}
	body.Items = items
	if because != nil {
		body.Because = because
	}
	writeJSON(w, http.StatusOK, body)
}

// handleRediscoverMedia answers GET /api/media/rediscover: Home's row of what you loved
// a while ago and have not been back to.
func (s *Server) handleRediscoverMedia(w http.ResponseWriter, r *http.Request) {
	u, ok := s.chatUser(r)
	if !ok {
		writeErr(w, http.StatusUnauthorized, "invalid user")
		return
	}
	ctx := r.Context()
	ask := rediscoverAsk{recent: map[int64]bool{}, now: time.Now(), limit: suggestDefaultLimit}
	if n, err := strconv.Atoi(r.URL.Query().Get("limit")); err == nil && n > 0 {
		ask.limit = min(n, rediscoverMax)
	}
	for _, id := range seenParam(r) {
		ask.recent[id] = true
	}
	watched, marked, err := s.db.EngagedMedia(ctx, u.ID)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "db error")
		return
	}
	// The most recent of what was watched and marked: what is further back than that
	// is exactly what this row is for.
	for _, list := range [][]int64{firstNIDs(watched, rediscoverRecentWatched), firstNIDs(marked, rediscoverRecentWatched)} {
		for _, id := range list {
			ask.recent[id] = true
		}
	}
	s.chatMu.Lock()
	ws, _ := s.readChatWorkspace(u.ID)
	s.chatMu.Unlock()
	ask.weights = ws.SendWeights

	body := struct {
		Items []models.Media `json:"items"`
	}{Items: []models.Media{}}
	idx := s.ensureLibraryIndex(ctx)
	if idx == nil {
		writeJSON(w, http.StatusOK, body)
		return
	}
	idx.mu.RLock()
	ids := rediscoverFrom(idx.entries, ask)
	idx.mu.RUnlock()
	items, err := s.mediaRowsInOrder(ctx, ids)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "db error")
		return
	}
	body.Items = items
	writeJSON(w, http.StatusOK, body)
}

// rediscoverRecentWatched is how many of the latest watched and marked count as "lately".
const rediscoverRecentWatched = 60

func firstNIDs(ids []int64, n int) []int64 {
	if len(ids) > n {
		return ids[:n]
	}
	return ids
}

// librarySortNeedsIndex says a sort is answered from the index even with no words.
func librarySortNeedsIndex(by db.MediaSort) bool { return by == db.SortForYou }
