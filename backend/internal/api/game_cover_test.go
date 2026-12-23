package api

import (
	"bytes"
	"context"
	"encoding/json"
	"image"
	"image/color"
	"image/png"
	"mime/multipart"
	"net/http"
	"net/http/httptest"
	"strconv"
	"testing"

	"github.com/youruser/oppailib/internal/db"
	"github.com/youruser/oppailib/internal/models"
)

// coverArt is a picture with something in it, which is what tells it from a placeholder.
func coverArt(t *testing.T, w, h int, shade uint8) []byte {
	t.Helper()
	img := image.NewRGBA(image.Rect(0, 0, w, h))
	for y := range h {
		for x := range w {
			img.SetRGBA(x, y, color.RGBA{R: uint8(x), G: uint8(y), B: shade, A: 255})
		}
	}
	var buf bytes.Buffer
	if err := png.Encode(&buf, img); err != nil {
		t.Fatal(err)
	}
	return buf.Bytes()
}

// coverRequest is an upload with the picture in the field Launchy and the web app use.
func coverRequest(t *testing.T, method, path, token, meta string, cover []byte) *http.Request {
	t.Helper()
	var body bytes.Buffer
	w := multipart.NewWriter(&body)
	if meta != "" {
		_ = w.WriteField("meta", meta)
	}
	if cover != nil {
		part, err := w.CreateFormFile("cover", "cover.png")
		if err != nil {
			t.Fatal(err)
		}
		_, _ = part.Write(cover)
	}
	_ = w.Close()
	req := httptest.NewRequest(method, path, &body)
	req.Header.Set("Content-Type", w.FormDataContentType())
	req.Header.Set("Authorization", "Bearer "+token)
	return req
}

func launchyGameWith(t *testing.T, h http.Handler, token, launchyID string, cover []byte) models.Media {
	t.Helper()
	rec := httptest.NewRecorder()
	h.ServeHTTP(rec, coverRequest(t, http.MethodPost, "/api/launchy/games", token,
		`{"launchyId":"`+launchyID+`","title":"Game `+launchyID+`"}`, cover))
	if rec.Code != http.StatusCreated {
		t.Fatalf("create: %d %s", rec.Code, rec.Body)
	}
	var m models.Media
	if err := json.Unmarshal(rec.Body.Bytes(), &m); err != nil {
		t.Fatal(err)
	}
	return m
}

func TestAGamesCoverIsMeasuredAndServedAsWhatItIs(t *testing.T) {
	s, token := newTestServer(t)
	h := s.Handler()
	m := launchyGameWith(t, h, token, "L-1", coverArt(t, 600, 200, 9))
	if m.Width != 600 || m.Height != 200 || !m.HasThumb {
		t.Fatalf("got %d by %d, thumb %v", m.Width, m.Height, m.HasThumb)
	}
	path := "/api/media/" + strconv.FormatInt(m.ID, 10) + "/thumb"
	rec := do(t, h, token, http.MethodGet, path, "")
	if ct := rec.Header().Get("Content-Type"); ct != "image/png" {
		t.Fatalf("a PNG was served as %q", ct)
	}
	req := httptest.NewRequest(http.MethodGet, path, nil)
	req.Header.Set("Authorization", "Bearer "+token)
	req.Header.Set("If-None-Match", rec.Header().Get("ETag"))
	again := httptest.NewRecorder()
	h.ServeHTTP(again, req)
	if again.Code != http.StatusNotModified {
		t.Fatalf("asked again: %d", again.Code)
	}
}

func TestAnOldPlaceholderIsTakenOffAndRealArtIsKeptAndMeasured(t *testing.T) {
	s, token := newTestServer(t)
	ctx := context.Background()
	h := s.Handler()
	real := launchyGameWith(t, h, token, "L-1", coverArt(t, 320, 480, 3))
	bare := launchyGameWith(t, h, token, "L-2", nil)
	// As both were stored before: the flat tile as a cover, and nothing measured.
	row, err := s.db.GetMedia(ctx, bare.ID)
	if err != nil {
		t.Fatal(err)
	}
	if err := s.db.SetThumbPath(ctx, bare.ID, row.BlobPath); err != nil {
		t.Fatal(err)
	}
	if err := s.db.SetGameCover(ctx, real.ID, mustRow(t, s, real.ID).ThumbPath.String); err != nil {
		t.Fatal(err)
	}
	s.backfillGameCovers()
	if got := mustRow(t, s, bare.ID); got.ThumbPath.String != "" {
		t.Fatalf("the placeholder is still its cover: %q", got.ThumbPath.String)
	}
	if got := mustRow(t, s, real.ID); got.ThumbPath.String == "" || got.Width.Int64 != 320 || got.Height.Int64 != 480 {
		t.Fatalf("real art: %+v", got)
	}
}

func TestAGamesCoverCanBeChangedForAFileButNotForSomethingElse(t *testing.T) {
	s, token := newTestServer(t)
	h := s.Handler()
	m := launchyGameWith(t, h, token, "L-1", nil)
	path := "/api/media/" + strconv.FormatInt(m.ID, 10) + "/cover"

	rec := httptest.NewRecorder()
	h.ServeHTTP(rec, coverRequest(t, http.MethodPut, path, token, "", coverArt(t, 300, 100, 5)))
	var got models.Media
	if err := json.Unmarshal(rec.Body.Bytes(), &got); rec.Code != http.StatusOK || err != nil {
		t.Fatalf("change: %d %s", rec.Code, rec.Body)
	}
	if !got.HasThumb || got.Width != 300 || got.Height != 100 {
		t.Fatalf("got %+v", got)
	}

	rec = httptest.NewRecorder()
	h.ServeHTTP(rec, coverRequest(t, http.MethodPut, path, token, "", []byte("<html>not a picture</html>")))
	if rec.Code != http.StatusBadRequest {
		t.Fatalf("a web page as a cover: %d", rec.Code)
	}
	// The server only fetches a screenshot the game has, never an address it is given.
	if rec := do(t, h, token, http.MethodPut, path, `{"screenshot":"http://127.0.0.1/x.png"}`); rec.Code != http.StatusBadRequest {
		t.Fatalf("a made-up screenshot: %d", rec.Code)
	}
	if after := mustRow(t, s, m.ID); after.Width.Int64 != 300 {
		t.Fatalf("a refused change changed it: %+v", after)
	}
}

func TestWhatAFileIsIsReadFromHowItStarts(t *testing.T) {
	for want, head := range map[string]string{
		"image/avif": "\x00\x00\x00\x20ftypavif\x00\x00\x00\x00",
		"image/gif":  "GIF89a\x01\x00",
		"image/webp": "RIFF\x00\x00\x00\x00WEBPVP8 ",
	} {
		if got := pictureType([]byte(head)); got != want {
			t.Errorf("got %q, want %q", got, want)
		}
	}
	if !movingPicture([]byte("RIFF\x00\x00\x00\x00WEBPVP8X\x0a\x00\x00\x00\x02\x00\x00\x00\x00\x00\x00\x00\x00\x00ANIM")) {
		t.Error("an animated WebP was taken for a still")
	}
}

func mustRow(t *testing.T, s *Server, id int64) *db.MediaRow {
	t.Helper()
	row, err := s.db.GetMedia(context.Background(), id)
	if err != nil {
		t.Fatal(err)
	}
	return row
}
