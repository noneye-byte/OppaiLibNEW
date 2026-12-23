package api

import (
	"encoding/binary"
	"hash/fnv"
	"math"
	"net/http"
	"slices"
	"sort"
	"strconv"
	"strings"
	"time"

	"github.com/youruser/oppailib/internal/models"
)

// Fresh finds: the videos you would probably want to watch next, at the top of Home.
//
// Home used to open on what you had been in the middle of. That is a list of things you
// already know about, and for a library of short videos it was mostly things you had
// finished with. This goes the other way, and only over videos, because the question it
// answers is "what shall I put on".
//
// It is not the Suggested row under another name. That one needs a taste to work from
// and is empty until you have favourited something; this has the top of the screen, so it
// always has an answer. Every video is given a score out of four things:
//
//   - how well its tags fit what you favourite, rate, mark and watch (tasteFit);
//   - how lately it arrived, fading over a couple of weeks;
//   - a little for merely being there, which is what brings up the back of the library;
//   - and very nearly nothing if you have seen it, so those only come round once there
//     is nothing else.
//
// Then a row is drawn from the best of them, weighted by score, each pick making the ones
// too like it less likely, so that one favourite does not buy twelve of the same thing.
//
// The draw is the same all day. Coming back from a video to a different row, with the one
// you were going to watch after it gone, is worse than a row that repeats itself until
// tomorrow, so the dice are a hash of the day and each video, not a random number: what
// you watch leaves the row and the rest of it stays where it was. "Show me others" asks
// for the next turn of the same day, which is the next stretch of the same draw: rolling
// afresh for it put the best of the row straight back. The dice are rolled again only
// once everything worth drawing has been shown.

const (
	freshDefaultLimit = 16
	freshMaxLimit     = 48
	// freshPoolPerSlot is how many of the best each place in the row is drawn from.
	freshPoolPerSlot = 4
	// What each part of a score is worth at its most.
	freshFit  = 1.0
	freshNew  = 0.7
	freshBase = 0.25
	// freshFade is how long a new arrival takes to lose most of its newness.
	freshFade = 12 * 24 * time.Hour
	// freshSeen is what is left of the score of something already seen.
	freshSeen = 0.08
	// freshSeenOver is how many unseen ones there must be for the seen to stay out.
	freshSeenOver = 6
	// freshAlike is how much a pick takes off something with exactly its tags.
	freshAlike = 0.75
)

// freshPick is one video in the row, and why it is there.
type freshPick struct {
	ID int64 `json:"id"`
	// Why is "taste" (Tag says which), "new", "unseen" or "again".
	Why string `json:"why"`
	Tag string `json:"tag,omitempty"`
}

type freshAsk struct {
	suggestAsk
	now  time.Time
	turn int // 0 is the day's row; each one after is another
}

// freshRoll is a video's die for the day: the same number all day, in (0, 1).
func freshRoll(id, day int64, turn int) float64 {
	var buf [24]byte
	binary.LittleEndian.PutUint64(buf[0:], uint64(id))
	binary.LittleEndian.PutUint64(buf[8:], uint64(day))
	binary.LittleEndian.PutUint64(buf[16:], uint64(turn))
	h := fnv.New64a()
	_, _ = h.Write(buf[:])
	// FNV's last byte barely reaches the top bits, and neighbouring ids would roll
	// neighbouring numbers: stir it once more.
	x := h.Sum64()
	x ^= x >> 33
	x *= 0xff51afd7ed558ccd
	x ^= x >> 33
	return (float64(x>>11) + 0.5) / (1 << 53)
}

// freshFrom picks the row.
func freshFrom(entries map[int64]*libraryEntry, ask freshAsk) []freshPick {
	worth, seen := readTasteWords(entries, ask.suggestAsk)
	type candidate struct {
		entry      *libraryEntry
		id         int64
		fit, fresh float64
		score, key float64
		again      bool
	}
	var pool []*candidate
	best := 0.0
	for id, e := range entries {
		if e.link.Kind != "video" || tagWeight(ask.weights, e.tags) <= 0 {
			continue
		}
		age := max(ask.now.Unix()-e.at, 0)
		c := &candidate{
			entry: e, id: id, fit: tasteFit(e, worth, ask.suggestAsk),
			fresh: math.Exp(-float64(age) / freshFade.Seconds()), again: seen[id],
		}
		best = max(best, c.fit)
		pool = append(pool, c)
	}
	unseen := 0
	for _, c := range pool {
		if !c.again {
			unseen++
		}
	}
	// What has been seen fills a short row and never pads a long one.
	limit := min(ask.limit, freshSeenOver)
	if unseen >= freshSeenOver {
		limit = min(ask.limit, unseen)
		pool = slices.DeleteFunc(pool, func(c *candidate) bool { return c.again })
	}
	if limit <= 0 || len(pool) == 0 {
		return []freshPick{}
	}
	// How many rows there are before one has to repeat, and which of them this is.
	drawn := min(len(pool), limit*freshPoolPerSlot)
	rows := (drawn + limit - 1) / limit
	row, round := ask.turn%rows, ask.turn/rows
	day := ask.now.Unix() / 86400
	if _, offset := ask.now.Zone(); offset != 0 {
		day = (ask.now.Unix() + int64(offset)) / 86400
	}
	for _, c := range pool {
		if best > 0 {
			c.fit /= best
		}
		c.score = (freshBase + freshFit*c.fit + freshNew*c.fresh) * tagWeight(ask.weights, c.entry.tags)
		if c.again {
			c.score *= freshSeen
		}
		c.key = freshRoll(c.id, day, round)
	}
	sort.Slice(pool, func(a, b int) bool {
		if pool[a].score != pool[b].score {
			return pool[a].score > pool[b].score
		}
		return pool[a].key > pool[b].key
	})
	pool = pool[:drawn]

	picks := make([]freshPick, 0, drawn)
	alike := map[*candidate]float64{}
	for len(picks) < (row+1)*limit && len(pool) > 0 {
		at, top := 0, math.Inf(-1)
		for i, c := range pool {
			// The largest u^(1/w) is a draw in proportion to w, and one that does not
			// change for anything else in the pool coming or going.
			weight := c.score * c.score * (1 - freshAlike*alike[c])
			if k := math.Log(c.key) / weight; k > top {
				at, top = i, k
			}
		}
		chosen := pool[at]
		pool = append(pool[:at], pool[at+1:]...)
		for _, c := range pool {
			alike[c] = max(alike[c], tagOverlap(chosen.entry.tags, c.entry.tags))
		}
		pick := freshPick{ID: chosen.id, Why: "unseen"}
		switch tag := bestWord(chosen.entry, worth); {
		case chosen.again:
			pick.Why = "again"
		case chosen.fresh*freshNew > chosen.fit*freshFit && chosen.fresh > 0.3:
			pick.Why = "new"
		case chosen.fit > 0 && tag != "":
			pick.Why, pick.Tag = "taste", strings.ReplaceAll(tag, "_", " ")
		}
		picks = append(picks, pick)
	}
	// The last row is made up to length from the top of the draw.
	from := row * limit
	out := append([]freshPick{}, picks[from:min(from+limit, len(picks))]...)
	return append(out, picks[:min(limit-len(out), from)]...)
}

// tagOverlap is how much of two tag lists is shared, 0 to 1.
func tagOverlap(a, b []string) float64 {
	if len(a) == 0 || len(b) == 0 {
		return 0
	}
	in := make(map[string]bool, len(a))
	for _, tag := range a {
		in[tag] = true
	}
	shared := 0
	for _, tag := range b {
		if in[tag] {
			shared++
		}
	}
	return float64(shared) / float64(len(a)+len(b)-shared)
}

// bestWord is the tag on an item that says most about the user, "" for none.
func bestWord(e *libraryEntry, worth map[string]float64) string {
	word, most := "", 0.0
	for _, tag := range e.tags {
		if w := worth[tag] * tagShareOf(e, tag); w > most || (w == most && w > 0 && tag < word) {
			word, most = tag, w
		}
	}
	return word
}

// handleFreshMedia answers GET /api/media/fresh: Home's Fresh finds. `seen` is what this
// device has opened, `turn` asks for another row than the day's first.
func (s *Server) handleFreshMedia(w http.ResponseWriter, r *http.Request) {
	u, ok := s.chatUser(r)
	if !ok {
		writeErr(w, http.StatusUnauthorized, "invalid user")
		return
	}
	ctx := r.Context()
	ask := freshAsk{now: time.Now()}
	var err error
	if ask.suggestAsk, err = s.suggestAskFor(ctx, u.ID, seenParam(r)); err != nil {
		writeErr(w, http.StatusInternalServerError, "db error")
		return
	}
	ask.limit = freshDefaultLimit
	if n, err := strconv.Atoi(r.URL.Query().Get("limit")); err == nil && n > 0 {
		ask.limit = min(n, freshMaxLimit)
	}
	if n, err := strconv.Atoi(r.URL.Query().Get("turn")); err == nil && n > 0 {
		ask.turn = n
	}

	body := struct {
		Items []models.Media `json:"items"`
		Picks []freshPick    `json:"picks"`
	}{Items: []models.Media{}, Picks: []freshPick{}}
	idx := s.ensureLibraryIndex(ctx)
	if idx == nil {
		writeJSON(w, http.StatusOK, body)
		return
	}
	idx.mu.RLock()
	picks := freshFrom(idx.entries, ask)
	idx.mu.RUnlock()
	ids := make([]int64, len(picks))
	for i, p := range picks {
		ids[i] = p.ID
	}
	if body.Items, err = s.mediaRowsInOrder(ctx, ids); err != nil {
		writeErr(w, http.StatusInternalServerError, "db error")
		return
	}
	body.Picks = picks
	writeJSON(w, http.StatusOK, body)
}
