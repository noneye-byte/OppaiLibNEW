package api

import (
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"strconv"
	"time"

	"github.com/youruser/oppailib/internal/db"
	"github.com/youruser/oppailib/internal/imagegen"
	"github.com/youruser/oppailib/internal/pixelart"
)

// Pixelating a gallery picture: POST /api/imagegen/pixelate.
//
// A run can be drawn as pixel art (imagegen's Pixel), but a sprite is usually found
// before it is made one — the picture that came out right, then the grid tried on it
// at a few sizes until her face still reads. So this does it to a picture already in
// the gallery: with preview set it answers the PNG and keeps nothing, which is what the
// studio's dialog redraws as the controls move; without, the copy is kept beside the
// original, with the original's record and how it was pixelated on top.
//
// Cells keeps one pixel a cell — the size a sprite sheet wants — rather than blowing
// it back up to the picture's.

type pixelateReq struct {
	Name    string `json:"name"`
	Size    int    `json:"size"`
	Palette int    `json:"palette"`
	Crisp   bool   `json:"crisp"`
	Cells   bool   `json:"cells"`
	Preview bool   `json:"preview"`
}

func (s *Server) handleGalleryPixelate(w http.ResponseWriter, r *http.Request) {
	base, ok := s.galleryBase(w)
	if !ok {
		return
	}
	var req pixelateReq
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<16)).Decode(&req); err != nil || req.Name == "" {
		writeErr(w, http.StatusBadRequest, "a picture's name is required")
		return
	}
	if req.Size < 2 || req.Size > pixelart.MaxSize {
		writeErr(w, http.StatusBadRequest, "a cell is 2 to "+strconv.Itoa(pixelart.MaxSize)+" pixels across")
		return
	}
	if req.Palette < 0 || req.Palette > pixelart.MaxPalette {
		writeErr(w, http.StatusBadRequest, "a palette is up to "+strconv.Itoa(pixelart.MaxPalette)+" colours")
		return
	}
	ctx, cancel := context.WithTimeout(r.Context(), 60*time.Second)
	defer cancel()
	own := s.ownGallery(ctx, base)
	if !req.Preview && !own {
		// The copy would be kept in a gallery InvokeAI's replaces, where nothing shows it.
		writeErr(w, http.StatusConflict, "InvokeAI keeps its own gallery, so a pixelated copy can't be filed beside it — download the preview instead")
		return
	}
	data, err := s.galleryPicture(ctx, base, req.Name)
	if err != nil {
		writeErr(w, http.StatusNotFound, err.Error())
		return
	}
	opts := pixelart.Options{Size: req.Size, Palette: req.Palette, Crisp: req.Crisp, Cells: req.Cells}
	out, width, height, err := pixelart.PNG(data, opts)
	if err != nil {
		status := http.StatusUnprocessableEntity
		if errors.Is(err, pixelart.ErrTooLarge) {
			status = http.StatusBadRequest
		}
		writeErr(w, status, "can't pixelate that picture: "+err.Error())
		return
	}
	if req.Preview {
		w.Header().Set("Content-Type", "image/png")
		w.Header().Set("Cache-Control", "no-store")
		w.Header().Set("X-Image-Width", strconv.Itoa(width))
		w.Header().Set("X-Image-Height", strconv.Itoa(height))
		_, _ = w.Write(out)
		return
	}
	src, err := s.genImageNamed(ctx, req.Name)
	if err != nil {
		writeErr(w, http.StatusNotFound, err.Error())
		return
	}
	g, err := s.keepGenImage(ctx, out, src.FolderID, genVersion{of: src.ID, how: db.GenDerivedPixelate}, func(w, h int) genRecord {
		return pixelatedRecord(s.genInfo(src), req.Name, opts, w, h)
	})
	if err != nil {
		writeErr(w, http.StatusInternalServerError, err.Error())
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{"name": genImageName(g.ID), "width": width, "height": height})
}

// pixelatedRecord is a pixelated copy's record: the original's — what made it — at
// the copy's size, with how it was pixelated and what it started from on top. A
// picture with no record of its own gets one that says only that much.
func pixelatedRecord(source json.RawMessage, from string, o pixelart.Options, width, height int) genRecord {
	var rec genRecord
	if len(source) == 0 || json.Unmarshal(source, &rec) != nil || rec.Clip != nil {
		rec = genRecord{Backend: string(imagegen.KindA1111)}
	}
	rec.Pixelated = &genRecordPixel{Size: o.Size, Palette: o.Palette, Crisp: o.Crisp, Cells: o.Cells}
	rec.StartedFrom = &genRecordStart{Name: "Picture " + from, Mode: "pixelate"}
	rec.Width, rec.Height = width, height
	rec.At = time.Now().UnixMilli()
	if rec.Loras == nil {
		rec.Loras = []imagegen.ImageMetadataLora{}
	}
	if rec.Triggers == nil {
		rec.Triggers = []string{}
	}
	if rec.Characters == nil {
		rec.Characters = []string{}
	}
	return rec
}
