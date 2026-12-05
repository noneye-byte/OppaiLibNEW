package api

import (
	"encoding/json"
	"net/http"
	"regexp"
	"strings"
	"time"

	"github.com/youruser/oppailib/internal/db"
)

// One colour for OppaiLib, Launchy and Koko.
//
// Each of the three keeps the colour it wears and when it was picked. Whenever two
// of them talk, the more recent pick wins: the web app and Koko read and offer it
// here, and Launchy's report and check-in carry it both ways (launchy_control.go).
// The server never decides a colour of its own; it only remembers the newest pick it
// has heard of, per user. "#e7ceb4" is the house cream, which the web app wears as
// its default (espresso) palette rather than one built from a seed; "#ffaa8c", the old
// house coral, is still stored as picked by many and every client reads it as the cream.

var accentPattern = regexp.MustCompile(`^#[0-9a-f]{6}$`)

// cleanAppearance checks an offer: the accent must be #rrggbb, and a time more than a
// day ahead of this clock is taken as now, so one device with its clock far out
// cannot win every meeting until the calendar catches up with it.
func cleanAppearance(a db.Appearance) (db.Appearance, bool) {
	a.Accent = strings.ToLower(strings.TrimSpace(a.Accent))
	if !accentPattern.MatchString(a.Accent) || a.PickedAt <= 0 {
		return db.Appearance{}, false
	}
	now := time.Now().UnixMilli()
	if a.PickedAt > now+24*time.Hour.Milliseconds() {
		a.PickedAt = now
	}
	return a, true
}

// offerAppearance keeps an offer if it is the newer pick, and returns what is on
// file afterwards. A malformed offer changes nothing and is not an error: the caller
// still learns the colour on file.
func (s *Server) offerAppearance(r *http.Request, offer *db.Appearance) (db.Appearance, error) {
	user := r.Context().Value(userKey).(*db.UserRow)
	if offer != nil {
		if clean, ok := cleanAppearance(*offer); ok {
			return s.db.OfferAppearance(r.Context(), user.ID, clean)
		}
	}
	return s.db.GetAppearance(r.Context(), user.ID)
}

func (s *Server) handleGetAppearance(w http.ResponseWriter, r *http.Request) {
	a, err := s.offerAppearance(r, nil)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "could not read the colour")
		return
	}
	writeJSON(w, http.StatusOK, a)
}

// handlePutAppearance answers with the colour on file afterwards, which is the
// offer when it was the newer pick, and the newer one the caller should wear when
// it was not.
func (s *Server) handlePutAppearance(w http.ResponseWriter, r *http.Request) {
	var offer db.Appearance
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 4<<10)).Decode(&offer); err != nil {
		writeErr(w, http.StatusBadRequest, "invalid body")
		return
	}
	if _, ok := cleanAppearance(offer); !ok {
		writeErr(w, http.StatusBadRequest, "accent must be #rrggbb and at a time in ms")
		return
	}
	a, err := s.offerAppearance(r, &offer)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "could not keep the colour")
		return
	}
	writeJSON(w, http.StatusOK, a)
}
