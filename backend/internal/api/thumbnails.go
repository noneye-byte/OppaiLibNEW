package api

import (
	"bufio"
	"bytes"
	"cmp"
	"context"
	"database/sql"
	"errors"
	"io"
	"mime"
	"net/http"
	"os"
	"path"
	"path/filepath"
	"strconv"
	"strings"
	"time"

	"github.com/youruser/oppailib/internal/thumbnail"
)

// handleThumb serves a media item's thumbnail. Videos with a generated poster
// stream that (image/jpeg); image/gif items fall back to their own bytes so the
// grid still has something to show. Anything else 404s and the UI draws its
// gradient-swatch placeholder.
func (s *Server) handleThumb(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil {
		writeErr(w, http.StatusBadRequest, "bad id")
		return
	}
	row, err := s.db.GetMedia(r.Context(), id)
	if errors.Is(err, sql.ErrNoRows) {
		writeErr(w, http.StatusNotFound, "not found")
		return
	} else if err != nil {
		writeErr(w, http.StatusInternalServerError, "db error")
		return
	}

	// A stored file is named after its contents, so its path is its version: a browser
	// that already has this picture is told so, instead of being sent it again tomorrow. A
	// game's cover can be changed (game_cover.go), so that one is always asked about.
	tag := `"` + path.Base(filepath.ToSlash(cmp.Or(row.ThumbPath.String, row.BlobPath))) + `"`
	w.Header().Set("ETag", tag)
	w.Header().Set("Cache-Control", "private, max-age=86400")
	if row.Kind == "game" {
		w.Header().Set("Cache-Control", "private, no-cache")
	}
	if r.Header.Get("If-None-Match") == tag {
		w.WriteHeader(http.StatusNotModified)
		return
	}

	// Prefer the generated thumbnail blob.
	if row.ThumbPath.Valid && row.ThumbPath.String != "" {
		rc, err := s.store.Open(row.ThumbPath.String)
		if err != nil {
			writeErr(w, http.StatusInternalServerError, "blob error")
			return
		}
		defer rc.Close()
		// Named after what it is. It is a JPEG when it was drawn here, and a game's cover
		// is whatever the site or the launcher had: PNG, WebP, AVIF.
		peek := bufio.NewReaderSize(rc, 512)
		head, _ := peek.Peek(512)
		ct := pictureType(head)
		if !strings.HasPrefix(ct, "image/") {
			ct = "image/jpeg"
		}
		w.Header().Set("Content-Type", ct)
		_, _ = io.Copy(w, peek)
		return
	}

	// Fallback: image/gif can act as their own thumbnail.
	if row.Kind == "image" || row.Kind == "gif" {
		rc, err := s.store.Open(row.BlobPath)
		if err != nil {
			writeErr(w, http.StatusInternalServerError, "blob error")
			return
		}
		defer rc.Close()
		name := s.decrypt(row.TitleEnc, "title")
		ct := mime.TypeByExtension(filepath.Ext(name))
		if ct == "" {
			ct = contentTypeForKind(row.Kind)
		}
		w.Header().Set("Content-Type", ct)
		_, _ = io.Copy(w, rc)
		return
	}

	w.Header().Del("ETag")
	w.Header().Set("Cache-Control", "no-store")
	writeErr(w, http.StatusNotFound, "no thumbnail")
}

// processIngestAsync is the one post-insert path for a freshly stored blob. It
// always offers the item to auto-tagging, then starts any kind-specific work such
// as video posters or comic indexing. Keeping these together prevents a new
// importer from accidentally creating permanently untagged media.
func (s *Server) processIngestAsync(id int64, blobPath, kind string, size int64, knownDur float64) {
	// Not in the background: it reads one header, and the client asks for the list the
	// moment this returns, to hang the picture at the shape recorded here.
	if kind == "image" || kind == "gif" {
		if err := s.measureMedia(context.Background(), id, blobPath, size); err != nil {
			s.log.Debug("media: not measured", "media", id, "err", err)
		}
	}
	s.ai.TagMediaAsync(id, blobPath, kind)
	// Described after tagging when the tagger runs, now when it will not.
	s.ingestDescribe(id)
	switch kind {
	case "video":
		s.generateThumbAsync(id, blobPath, kind, knownDur)
	case "image":
		s.generateImageThumbAsync(id, blobPath, size)
	case "comic":
		s.indexComicAsync(id, blobPath, size)
	}
}

// thumbnailWorthwhileBytes is the size above which a still image earns a generated
// thumbnail. Below it the original is already tile-sized, and re-encoding it would
// spend a worker and a second blob to save nothing. Deliberately a size test rather
// than a dimension test: it needs no probe, and bytes on the wire are the thing
// actually being optimised.
const thumbnailWorthwhileBytes = 256 << 10

// generateImageThumbAsync downscales a large still image into a grid tile.
//
// Without this, handleThumb falls back to serving an image's own bytes, so a page of
// twenty 5MB photos transferred 100MB to draw twenty tiles. GIFs are deliberately
// left out: their fallback animates in the grid, which is the intended behaviour and
// a static poster would silently remove it.
func (s *Server) generateImageThumbAsync(id int64, blobPath string, size int64) {
	if size > 0 && size < thumbnailWorthwhileBytes {
		return
	}
	if !thumbnail.Available() {
		s.thumbWarn.Do(func() {
			s.log.Warn("thumbnail: ffmpeg/ffprobe not found on PATH — generated thumbnails disabled")
		})
		return
	}
	go func() {
		s.thumbSem <- struct{}{}
		defer func() { <-s.thumbSem }()

		ctx, cancel := context.WithTimeout(context.Background(), thumbnail.DefaultTimeout)
		defer cancel()
		if err := s.generateImageThumb(ctx, id, blobPath); err != nil {
			s.log.Warn("thumbnail: image downscale failed", "media", id, "err", err)
		}
	}()
}

// renderStill draws a smaller JPEG of a stored picture, recording its size on the way.
func (s *Server) renderStill(ctx context.Context, id int64, blobPath string, width int) ([]byte, error) {
	// Same reason as the video path: ffmpeg needs a real file, and the store holds
	// the bytes encrypted.
	tmpPath, cleanup, err := s.decryptToTemp(blobPath)
	defer cleanup()
	if err != nil {
		return nil, err
	}

	// For what Go cannot read the header of, an AVIF above all. A no-op on a picture
	// already measured.
	if meta, err := thumbnail.Probe(ctx, tmpPath); err == nil {
		_ = s.db.UpdateMediaDimensions(ctx, id, meta.Width, meta.Height)
	}

	return thumbnail.Image(ctx, tmpPath, width)
}

func (s *Server) generateImageThumb(ctx context.Context, id int64, blobPath string) error {
	jpeg, err := s.renderStill(ctx, id, blobPath, 640)
	if err != nil {
		return err
	}
	put, err := s.store.Put(bytes.NewReader(jpeg))
	if err != nil {
		return err
	}
	if err := s.db.SetThumbPath(ctx, id, put.RelPath); err != nil {
		return err
	}
	s.log.Info("thumbnail: image downscaled", "media", id, "bytes", len(jpeg))
	return nil
}

// backfillAutoTags repairs taggable items whose original background job was
// missed (or lost to a restart). TagMediaAsync applies the live enable/auto-tag
// switches and bounds concurrency, while its in-flight guard keeps this recovery
// pass from duplicating a live import job.
func (s *Server) backfillAutoTags() {
	if opts := s.ai.Options(); !opts.Enabled || !opts.AutoTag {
		return
	}
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	rows, err := s.db.MediaMissingAITags(ctx, 1000)
	cancel()
	if err != nil {
		s.log.Warn("ai: backfill query failed", "err", err)
		return
	}
	if len(rows) == 0 {
		return
	}
	s.log.Info("ai: backfilling untagged media", "count", len(rows))
	for _, row := range rows {
		s.ai.TagMediaAsync(row.ID, row.BlobPath, row.Kind)
	}
}

// generateThumbAsync produces a poster frame + probes metadata for a video in the
// background. No-op for non-video kinds or when ffmpeg isn't installed. Safe to
// call fire-and-forget after an upload/import.
func (s *Server) generateThumbAsync(id int64, blobPath, kind string, knownDur float64) {
	if kind != "video" {
		return
	}
	if !thumbnail.Available() {
		s.thumbWarn.Do(func() {
			s.log.Warn("thumbnail: ffmpeg/ffprobe not found on PATH — video posters disabled")
		})
		return
	}
	go func() {
		// Bound concurrency so a burst of imports (or the startup backfill) doesn't
		// spawn one ffmpeg per video at once.
		s.thumbSem <- struct{}{}
		defer func() { <-s.thumbSem }()

		ctx, cancel := context.WithTimeout(context.Background(), thumbnail.DefaultTimeout)
		defer cancel()
		if err := s.generateThumb(ctx, id, blobPath, knownDur); err != nil {
			s.log.Warn("thumbnail: generate failed", "media", id, "err", err)
		}
	}()
}

func (s *Server) generateThumb(ctx context.Context, id int64, blobPath string, knownDur float64) error {
	// Decrypt the blob to a temp file so ffmpeg has a seekable input (needed to
	// locate the moov atom / seek to the poster offset). Removed promptly after.
	tmp, err := os.CreateTemp("", "oppai-thumb-*")
	if err != nil {
		return err
	}
	tmpPath := tmp.Name()
	defer os.Remove(tmpPath)

	rc, err := s.store.Open(blobPath)
	if err != nil {
		tmp.Close()
		return err
	}
	_, copyErr := io.Copy(tmp, rc)
	rc.Close()
	if cerr := tmp.Close(); cerr != nil && copyErr == nil {
		copyErr = cerr
	}
	if copyErr != nil {
		return copyErr
	}

	dur := knownDur
	if meta, err := thumbnail.Probe(ctx, tmpPath); err == nil {
		if meta.Duration > 0 {
			dur = meta.Duration
		}
		if err := s.db.UpdateVideoMeta(ctx, id, meta.Duration, meta.Width, meta.Height); err != nil {
			s.log.Warn("thumbnail: persist video meta", "media", id, "err", err)
		}
	} else {
		s.log.Debug("thumbnail: probe failed", "media", id, "err", err)
	}

	jpeg, err := thumbnail.Frame(ctx, tmpPath, dur, 640)
	if err != nil {
		return err
	}
	put, err := s.store.Put(bytes.NewReader(jpeg))
	if err != nil {
		return err
	}
	if err := s.db.SetThumbPath(ctx, id, put.RelPath); err != nil {
		return err
	}
	s.log.Info("thumbnail: generated", "media", id, "bytes", len(jpeg))
	return nil
}

// backfillThumbnails generates posters for videos imported before thumbnailing
// existed. Runs once at startup, sequentially (the semaphore serializes it with
// any live imports), so it never stampedes the box.
func (s *Server) backfillThumbnails() {
	if !thumbnail.Available() {
		return
	}
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Minute)
	rows, err := s.db.VideosMissingThumbs(ctx, 500)
	cancel()
	if err != nil {
		s.log.Warn("thumbnail: backfill query failed", "err", err)
		return
	}
	if len(rows) == 0 {
		return
	}
	s.log.Info("thumbnail: backfilling video posters", "count", len(rows))
	for _, row := range rows {
		s.generateThumbAsync(row.ID, row.BlobPath, row.Kind, row.Duration.Float64)
	}
}

// backfillImageThumbs downscales large stills that were imported before images had
// generated thumbnails, so an existing library gets the faster grid without the user
// re-adding anything. Shares thumbSem with the video backfill, so the two together
// still can't spawn more than the worker cap.
func (s *Server) backfillImageThumbs() {
	if !thumbnail.Available() {
		return
	}
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Minute)
	rows, err := s.db.ImagesMissingThumbs(ctx, 500, thumbnailWorthwhileBytes)
	cancel()
	if err != nil {
		s.log.Warn("thumbnail: image backfill query failed", "err", err)
		return
	}
	if len(rows) == 0 {
		return
	}
	s.log.Info("thumbnail: backfilling image thumbnails", "count", len(rows))
	for _, row := range rows {
		s.generateImageThumbAsync(row.ID, row.BlobPath, row.Size)
	}
}
