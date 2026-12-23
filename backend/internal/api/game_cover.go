package api

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"image"
	"image/png"
	"io"
	"net/http"
	"slices"
	"strings"
	"time"

	"github.com/youruser/oppailib/internal/models"
	"github.com/youruser/oppailib/internal/storage"
	"github.com/youruser/oppailib/internal/thumbnail"
)

// A game's picture.
//
// A game has no file to make a poster from, so its cover is whatever art it came with,
// and that used to be stored and then left alone: never measured, so every tile was hung
// at a guess and then jumped to the picture's own shape; never made smaller, so a wall of
// games was a wall of five-megabyte banners; and where there was no art at all, a flat
// coloured rectangle was drawn and called a cover, which neither app could tell from a
// real one that had failed.
//
// Now a cover is measured when it arrives, cut down for the wall if it is heavy, and a
// game without one says so, which is when the apps draw their own tile. And it can be
// changed: any of the game's screenshots, a picture from its gallery, or a file.

// gameCoverWidth is wider than a tile's 640, because the same picture is the large one on
// the game's own page.
const gameCoverWidth = 960

// gameCoverMax bounds a cover someone uploads.
const gameCoverMax = 32 << 20

// movingPicture says a file is one that plays. Those are kept as they are: a poster frame
// of an animated banner is a still of something that was supposed to move.
func movingPicture(head []byte) bool {
	return bytes.HasPrefix(head, []byte("GIF8")) ||
		(len(head) > 16 && bytes.HasPrefix(head, []byte("RIFF")) && bytes.Contains(head[:min(len(head), 64)], []byte("ANIM")))
}

// placeholderSide is the size placeholderCover draws, which is one of the ways a stored
// placeholder is told from art.
var placeholderSide = image.Pt(320, 480)

// pictureType is what kind of file something is, from how it starts. Go's own sniffer
// does not know AVIF, which is what F95zone serves a good many covers as.
func pictureType(head []byte) string {
	if len(head) >= 12 && string(head[4:8]) == "ftyp" {
		switch string(head[8:12]) {
		case "avif", "avis":
			return "image/avif"
		}
	}
	return http.DetectContentType(head)
}

// isPlaceholderCover recognises the flat tile stored for a game that came without art.
func isPlaceholderCover(data []byte) bool {
	if len(data) > 8<<10 || !bytes.HasPrefix(data, []byte("\x89PNG")) {
		return false
	}
	img, err := png.Decode(bytes.NewReader(data))
	if err != nil || img.Bounds().Size() != placeholderSide {
		return false
	}
	first := img.At(0, 0)
	for y := 0; y < placeholderSide.Y-1; y += 7 {
		for x := 0; x < placeholderSide.X; x += 5 {
			if img.At(x, y) != first {
				return false
			}
		}
	}
	return true
}

// readBlob reads the first `most` bytes of a stored file.
func (s *Server) readBlob(rel string, most int64) ([]byte, error) {
	rc, err := s.store.Open(rel)
	if err != nil {
		return nil, err
	}
	defer rc.Close()
	return io.ReadAll(io.LimitReader(rc, most))
}

// settleGameCover records how big a game's picture is, and makes the lighter copy the
// wall uses when it needs one. `rel` is the picture as it came.
func (s *Server) settleGameCover(ctx context.Context, id int64, rel string, size int64) {
	if err := s.measureMedia(ctx, id, rel, size); err != nil {
		s.log.Debug("game cover: not measured", "media", id, "err", err)
	}
	head, err := s.readBlob(rel, 512)
	if err != nil || size < thumbnailWorthwhileBytes || movingPicture(head) || !thumbnail.Available() {
		return
	}
	go func() {
		s.thumbSem <- struct{}{}
		defer func() { <-s.thumbSem }()
		ctx, cancel := context.WithTimeout(context.Background(), thumbnail.DefaultTimeout)
		defer cancel()
		jpeg, err := s.renderStill(ctx, id, rel, gameCoverWidth)
		if err != nil {
			s.log.Warn("game cover: downscale failed", "media", id, "err", err)
			return
		}
		put, err := s.store.Put(bytes.NewReader(jpeg))
		if err == nil {
			// Only over the picture it was made from: the cover may have been changed
			// while this one was being drawn.
			err = s.db.SwapThumb(ctx, id, rel, put.RelPath)
		}
		if err != nil {
			s.log.Warn("game cover: downscale failed", "media", id, "err", err)
			return
		}
		if held, err := s.db.BlobInUse(ctx, rel); err == nil && !held {
			_ = s.store.Delete(rel)
		}
	}()
}

// backfillGameCovers does the same for the games already here, and takes the flat tiles
// off the ones that never had art.
func (s *Server) backfillGameCovers() {
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Minute)
	defer cancel()
	rows, err := s.db.GameCovers(ctx)
	if err != nil {
		s.log.Warn("game cover: backfill query failed", "err", err)
		return
	}
	for _, row := range rows {
		if ctx.Err() != nil {
			return
		}
		cover := row.ThumbPath.String
		data, err := s.readBlob(cover, 8<<10+1)
		if err != nil {
			continue
		}
		if isPlaceholderCover(data) {
			if err := s.db.SwapThumb(ctx, row.ID, cover, ""); err != nil {
				s.log.Warn("game cover: clearing a placeholder", "media", row.ID, "err", err)
			}
			continue
		}
		if cover == row.BlobPath {
			s.settleGameCover(ctx, row.ID, cover, row.Size)
			continue
		}
		// Already cut down, or chosen by hand. It is only ever measured from here:
		// cutting it down again at every start would wear it away a little each time.
		if row.Width.Int64 > 0 && row.Height.Int64 > 0 {
			continue
		}
		if data, err := s.readBlob(cover, gameCoverMax); err == nil {
			if w, h, err := pictureSize(bytes.NewReader(data)); err == nil {
				_ = s.db.UpdateMediaDimensions(ctx, row.ID, w, h)
			}
		}
	}
}

// handleSetGameCover answers PUT /api/media/{id}/cover: gives a game a different picture.
// A multipart `cover` file, or JSON naming one it already has: {"screenshot": url} out of
// its own screenshots, or {"mediaId": id} out of its gallery.
func (s *Server) handleSetGameCover(w http.ResponseWriter, r *http.Request) {
	id, ok := s.gameID(w, r)
	if !ok {
		return
	}
	ctx := r.Context()
	row, err := s.db.GetMedia(ctx, id)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "db error")
		return
	}

	var put *storage.PutResult
	if strings.HasPrefix(r.Header.Get("Content-Type"), "multipart/") {
		r.Body = http.MaxBytesReader(w, r.Body, gameCoverMax)
		file, _, ferr := r.FormFile("cover")
		if ferr != nil {
			writeErr(w, http.StatusBadRequest, "send the picture as `cover`, up to 32 MB")
			return
		}
		defer file.Close()
		put, err = s.store.Put(file)
	} else {
		var req struct {
			Screenshot string `json:"screenshot"`
			MediaID    int64  `json:"mediaId"`
		}
		if json.NewDecoder(io.LimitReader(r.Body, 16<<10)).Decode(&req) != nil || (req.Screenshot == "") == (req.MediaID == 0) {
			writeErr(w, http.StatusBadRequest, "name one screenshot or one picture")
			return
		}
		if req.MediaID != 0 {
			put, err = s.coverFromGallery(ctx, id, req.MediaID)
			if errors.Is(err, errNotInGallery) {
				writeErr(w, http.StatusBadRequest, err.Error())
				return
			}
		} else {
			// One of its own screenshots, and nothing else: this is not a way to have the
			// server fetch an address someone thought of.
			if !slices.Contains(s.toModel(row).Gallery, req.Screenshot) {
				writeErr(w, http.StatusBadRequest, "that is not one of this game's screenshots")
				return
			}
			dl, derr := s.scraper.FetchImage(ctx, req.Screenshot)
			if derr != nil {
				writeErr(w, http.StatusBadGateway, "the site did not hand over that screenshot: "+derr.Error())
				return
			}
			put, err = s.store.Put(io.LimitReader(dl.Body, gameCoverMax))
			dl.Body.Close()
		}
	}
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "couldn't store the picture")
		return
	}
	head, err := s.readBlob(put.RelPath, 512)
	if err != nil || !strings.HasPrefix(pictureType(head), "image/") {
		if held, herr := s.db.BlobInUse(ctx, put.RelPath); herr == nil && !held {
			_ = s.store.Delete(put.RelPath)
		}
		writeErr(w, http.StatusBadRequest, "that file is not a picture")
		return
	}
	if err := s.db.SetGameCover(ctx, id, put.RelPath); err != nil {
		writeErr(w, http.StatusInternalServerError, "db error")
		return
	}
	if old := row.ThumbPath.String; old != "" && old != put.RelPath && old != row.BlobPath {
		if held, err := s.db.BlobInUse(ctx, old); err == nil && !held {
			_ = s.store.Delete(old)
		}
	}
	s.settleGameCover(ctx, id, put.RelPath, put.Size)
	s.touchLibraryIndex()
	full, err := s.db.GetMedia(ctx, id)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, "db error")
		return
	}
	writeJSON(w, http.StatusOK, s.toModel(full))
}

var errNotInGallery = errors.New("that is not a picture in this game's gallery")

func (s *Server) coverFromGallery(ctx context.Context, game, media int64) (*storage.PutResult, error) {
	items, err := s.db.ListGameGallery(ctx, game)
	if err != nil {
		return nil, err
	}
	for _, m := range items {
		if m.ID == media && (m.Kind == string(models.KindImage) || m.Kind == string(models.KindGIF)) {
			return &storage.PutResult{RelPath: m.BlobPath, Size: m.Size, SHA256: m.SHA256}, nil
		}
	}
	return nil, errNotInGallery
}
