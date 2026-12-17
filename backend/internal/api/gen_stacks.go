package api

import (
	"context"
	"encoding/json"
	"io"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/youruser/oppailib/internal/db"
	"github.com/youruser/oppailib/internal/imagegen"
)

// Versions in the studio's gallery: an upscale, a face fix, a repaint, a pixel copy,
// a cut-out and a clip are each kept as a version of the picture they were made from,
// and the gallery lists that picture once for all of them (db/gen_stacks.go). These
// are the endpoints that open a stack, and keep a cut-out in one.

// handleGalleryVersions is GET /api/imagegen/gallery/image/{name}/versions: the stack
// an item belongs to, its original first. InvokeAI's gallery has no stacks, so there
// it is empty, and the client shows the picture alone.
func (s *Server) handleGalleryVersions(w http.ResponseWriter, r *http.Request) {
	base, ok := s.galleryBase(w)
	if !ok {
		return
	}
	ctx, cancel := context.WithTimeout(r.Context(), 15*time.Second)
	defer cancel()
	if !s.ownGallery(ctx, base) {
		writeJSON(w, http.StatusOK, map[string]any{"items": []imagegen.GalleryImage{}})
		return
	}
	id, err := strconv.ParseInt(strings.TrimSpace(r.PathValue("name")), 10, 64)
	if err != nil || id <= 0 {
		writeErr(w, http.StatusNotFound, "no such picture")
		return
	}
	rows, found, err := s.db.GenStack(ctx, id)
	if err != nil {
		writeErr(w, http.StatusInternalServerError, err.Error())
		return
	}
	if !found {
		writeErr(w, http.StatusNotFound, "that picture is no longer in the gallery")
		return
	}
	items := make([]imagegen.GalleryImage, 0, len(rows))
	for _, g := range rows {
		items = append(items, genGalleryItem(g))
	}
	writeJSON(w, http.StatusOK, map[string]any{"items": items})
}

// handleGalleryCutout is POST /api/imagegen/gallery/image/{name}/cutout: the studio's
// cut-out of a gallery picture, a PNG in the body, kept as a version of it. It used to
// go to the library alone, and the gallery never knew the picture had been cut out.
func (s *Server) handleGalleryCutout(w http.ResponseWriter, r *http.Request) {
	base, ok := s.galleryBase(w)
	if !ok {
		return
	}
	ctx, cancel := context.WithTimeout(r.Context(), 60*time.Second)
	defer cancel()
	if !s.ownGallery(ctx, base) {
		writeErr(w, http.StatusConflict, "InvokeAI keeps its own gallery, so a cut-out can't be filed beside the picture — save it to the library instead")
		return
	}
	name := r.PathValue("name")
	src, err := s.genImageNamed(ctx, name)
	if err != nil {
		writeErr(w, http.StatusNotFound, err.Error())
		return
	}
	if isClip(src) {
		writeErr(w, http.StatusBadRequest, "that is a clip — a clip is cut out in the Video studio")
		return
	}
	data, err := io.ReadAll(http.MaxBytesReader(w, r.Body, genGalleryMaxBytes))
	if err != nil || len(data) == 0 {
		writeErr(w, http.StatusBadRequest, "the cut-out picture is missing or too large")
		return
	}
	g, err := s.keepGenImage(ctx, data, src.FolderID, genVersion{of: src.ID, how: db.GenDerivedCutout}, func(w, h int) genRecord {
		return cutoutRecord(s.genInfo(src), name, w, h)
	})
	if err != nil {
		writeErr(w, http.StatusBadRequest, err.Error())
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{"name": genImageName(g.ID), "width": g.Width, "height": g.Height})
}

// cutoutRecord is a cut-out's record: the original's, which is what made it, at the
// cut-out's size and saying it was cut from it. A picture with no record of its own
// gets one that says only that much.
func cutoutRecord(source json.RawMessage, from string, width, height int) genRecord {
	var rec genRecord
	if len(source) == 0 || json.Unmarshal(source, &rec) != nil || rec.Clip != nil {
		rec = genRecord{Backend: string(imagegen.KindA1111)}
	}
	if rec.Loras == nil {
		rec.Loras = []imagegen.ImageMetadataLora{}
	}
	rec.StartedFrom = &genRecordStart{Name: "Picture " + from, Mode: "cutout"}
	rec.Width, rec.Height = width, height
	rec.At = time.Now().UnixMilli()
	return rec
}

// stackFromRecord reads what an item kept before stacks was made from, off its sealed
// record: an upscale, a pixel copy or a cut-out names its picture in startedFrom
// ("Picture 12"), and an enlarged or cut-out clip its clip in clip.source. Anything
// else — a face fix, a repaint and a clip from a picture said nothing of where they
// came from — is an original, of = 0.
func stackFromRecord(raw json.RawMessage) (of int64, how string) {
	var rec struct {
		StartedFrom *genRecordStart `json:"startedFrom"`
		Clip        *genRecordClip  `json:"clip"`
	}
	if len(raw) == 0 || json.Unmarshal(raw, &rec) != nil {
		return 0, ""
	}
	if c := rec.Clip; c != nil && c.Source != "" {
		id, err := strconv.ParseInt(strings.TrimSpace(c.Source), 10, 64)
		if err != nil || id <= 0 {
			return 0, ""
		}
		if c.Cutout {
			return id, db.GenDerivedClipCutout
		}
		return id, db.GenDerivedClipUpscale
	}
	if f := rec.StartedFrom; f != nil {
		how := map[string]string{"upscale": db.GenDerivedUpscale, "pixelate": db.GenDerivedPixelate, "cutout": db.GenDerivedCutout}[f.Mode]
		id, err := strconv.ParseInt(strings.TrimSpace(strings.TrimPrefix(f.Name, "Picture ")), 10, 64)
		if how == "" || err != nil || id <= 0 {
			return 0, ""
		}
		return id, how
	}
	return 0, ""
}

// backfillGenStacks reads, once, what each item kept before stacks was made from,
// oldest first so an original is placed before the versions naming it. The record
// that says so is sealed, so the column could not be filled when it was added.
func (s *Server) backfillGenStacks() {
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Minute)
	defer cancel()
	for {
		rows, err := s.db.GenUnstacked(ctx, 200)
		if err != nil {
			s.log.Warn("studio gallery: stack", "err", err)
			return
		}
		if len(rows) == 0 {
			return
		}
		for _, g := range rows {
			of, how := stackFromRecord(s.genInfo(g))
			if err := s.db.SetGenStack(ctx, g.ID, of, how); err != nil {
				s.log.Warn("studio gallery: stack", "err", err)
				return
			}
		}
	}
}

// genDownloadTitle is what a kept item is called when it is saved to a computer:
// "Picture 12", or "Picture 31 (upscaled)" for a version, which says what it is
// beside the original saved next to it.
func genDownloadTitle(g db.GenImage) string {
	title := "Picture " + strconv.FormatInt(g.ID, 10)
	if isClip(g) {
		title = "Clip " + strconv.FormatInt(g.ID, 10)
	}
	if what := map[string]string{
		db.GenDerivedUpscale: "upscaled", db.GenDerivedFaces: "fixed", db.GenDerivedRepaint: "repainted",
		db.GenDerivedPixelate: "pixel art", db.GenDerivedCutout: "cut out",
		db.GenDerivedClipUpscale: "upscaled", db.GenDerivedClipCutout: "cut out",
	}[g.Derived]; what != "" {
		title += " (" + what + ")"
	}
	return title
}
