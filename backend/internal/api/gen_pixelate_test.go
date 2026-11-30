package api

import (
	"encoding/json"
	"image"
	"net/http"
	"testing"
)

// A preview is the picture and nothing kept; saved, the copy sits beside the original
// with what made it and how it was pixelated, and one pixel a cell is the grid's size.
func TestAGalleryPictureIsPreviewedThenKeptAsPixelArtBesideIt(t *testing.T) {
	s, token := newTestServer(t)
	enableImageGen(t, s, newGalleryA1111(t, &galleryA1111{}).URL)
	out := generateOn(t, s, token, `{"prompt":"her, pixel art","steps":12,"seed":-1}`)
	name := out.Images[0].Gallery

	rec := do(t, s.Handler(), token, http.MethodPost, "/api/imagegen/pixelate",
		`{"name":"`+name+`","size":8,"palette":16,"cells":true,"preview":true}`)
	if rec.Code != http.StatusOK || rec.Header().Get("Content-Type") != "image/png" {
		t.Fatalf("preview: %d %s", rec.Code, rec.Body)
	}
	cfg, _, err := image.DecodeConfig(rec.Body)
	if err != nil || cfg.Width != 8 || cfg.Height != 12 {
		t.Fatalf("preview of a 64×96 picture at 8 = %+v %v", cfg, err)
	}
	if page := galleryPage(t, s, token, "all"); page.Total != 1 {
		t.Fatalf("a preview kept something: %+v", page)
	}

	rec = do(t, s.Handler(), token, http.MethodPost, "/api/imagegen/pixelate", `{"name":"`+name+`","size":8,"crisp":true}`)
	if rec.Code != http.StatusOK {
		t.Fatalf("keep: %d %s", rec.Code, rec.Body)
	}
	var kept struct {
		Name          string
		Width, Height int
	}
	_ = json.Unmarshal(rec.Body.Bytes(), &kept)
	if kept.Name == "" || kept.Name == name || kept.Width != 64 || kept.Height != 96 {
		t.Fatalf("kept = %+v", kept)
	}
	if page := galleryPage(t, s, token, "all"); page.Total != 2 {
		t.Fatalf("gallery = %+v", page)
	}
	rec = do(t, s.Handler(), token, http.MethodGet, "/api/imagegen/gallery/image/"+kept.Name+"/metadata", "")
	var meta genRecord
	_ = json.Unmarshal(rec.Body.Bytes(), &meta)
	if meta.Prompt != "her, pixel art" || meta.Pixelated == nil || meta.Pixelated.Size != 8 || !meta.Pixelated.Crisp ||
		meta.StartedFrom == nil || meta.StartedFrom.Mode != "pixelate" {
		t.Fatalf("record = %+v %+v %+v", meta, meta.Pixelated, meta.StartedFrom)
	}
}

func TestPixelatingRefusesACellOutsideTheControls(t *testing.T) {
	s, token := newTestServer(t)
	enableImageGen(t, s, newGalleryA1111(t, &galleryA1111{}).URL)
	name := generateOn(t, s, token, `{"prompt":"her","steps":12,"seed":-1}`).Images[0].Gallery
	for _, body := range []string{`{"name":"` + name + `","size":1}`, `{"name":"` + name + `","size":64}`, `{"size":8}`} {
		if rec := do(t, s.Handler(), token, http.MethodPost, "/api/imagegen/pixelate", body); rec.Code != http.StatusBadRequest {
			t.Fatalf("%s: %d", body, rec.Code)
		}
	}
}

// A run asked for as pixel art keeps the recipe, so the gallery says how it was made.
func TestAPixelArtRunSaysSoInItsRecord(t *testing.T) {
	s, token := newTestServer(t)
	enableImageGen(t, s, newGalleryA1111(t, &galleryA1111{}).URL)
	name := generateOn(t, s, token, `{"prompt":"her","steps":12,"seed":-1,"pixel":{"size":4,"palette":32}}`).Images[0].Gallery
	rec := do(t, s.Handler(), token, http.MethodGet, "/api/imagegen/gallery/image/"+name+"/metadata", "")
	var meta genRecord
	_ = json.Unmarshal(rec.Body.Bytes(), &meta)
	if meta.Pixelated == nil || meta.Pixelated.Size != 4 || meta.Pixelated.Palette != 32 || meta.StartedFrom != nil {
		t.Fatalf("record = %+v", meta.Pixelated)
	}
}
