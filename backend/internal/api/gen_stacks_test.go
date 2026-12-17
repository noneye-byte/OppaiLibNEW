package api

import (
	"encoding/json"
	"fmt"
	"net/http"
	"testing"
)

type stackItem struct {
	Name     string `json:"name"`
	Versions int    `json:"versions"`
	Source   string `json:"source"`
	Derived  string `json:"derived"`
}

func stackPage(t *testing.T, s *Server, token, query string) []stackItem {
	t.Helper()
	rec := do(t, s.Handler(), token, http.MethodGet, "/api/imagegen/gallery/images?"+query, "")
	if rec.Code != http.StatusOK {
		t.Fatalf("gallery %s: %d %s", query, rec.Code, rec.Body)
	}
	var page struct{ Items []stackItem }
	_ = json.Unmarshal(rec.Body.Bytes(), &page)
	return page.Items
}

func stackOf(t *testing.T, s *Server, token, name string) []stackItem {
	t.Helper()
	rec := do(t, s.Handler(), token, http.MethodGet, "/api/imagegen/gallery/image/"+name+"/versions", "")
	if rec.Code != http.StatusOK {
		t.Fatalf("versions of %s: %d %s", name, rec.Code, rec.Body)
	}
	var out struct{ Items []stackItem }
	_ = json.Unmarshal(rec.Body.Bytes(), &out)
	return out.Items
}

func keptName(t *testing.T, s *Server, token, method, path, body string) string {
	t.Helper()
	rec := do(t, s.Handler(), token, method, path, body)
	if rec.Code != http.StatusOK {
		t.Fatalf("%s: %d %s", path, rec.Code, rec.Body)
	}
	var out struct{ Name string }
	_ = json.Unmarshal(rec.Body.Bytes(), &out)
	return out.Name
}

// madeStack is a picture with an upscale, a pixel copy and a cut-out of it, and a
// second picture started from it, which is a picture of its own.
func madeStack(t *testing.T, s *Server, token string) (original, upscale, pixel, cutout, started string) {
	t.Helper()
	original = generateOn(t, s, token, `{"prompt":"her on the beach"}`).Images[0].Gallery
	upscale = generateOn(t, s, token, fmt.Sprintf(`{"initGallery":%q,"upscaleOnly":true,"upscale":{"scale":2}}`, original)).Images[0].Gallery
	pixel = keptName(t, s, token, http.MethodPost, "/api/imagegen/pixelate", `{"name":"`+original+`","size":8}`)
	cutout = keptName(t, s, token, http.MethodPost, "/api/imagegen/gallery/image/"+original+"/cutout", string(pngOf(t, 64, 96, 3)))
	started = generateOn(t, s, token, fmt.Sprintf(`{"prompt":"her at night","initGallery":%q,"denoise":0.6}`, original)).Images[0].Gallery
	return
}

func TestAnUpscalePixelCopyAndCutOutStackUnderThePictureTheyWereMadeFrom(t *testing.T) {
	s, token := newTestServer(t)
	enableImageGen(t, s, newGalleryA1111(t, &galleryA1111{}).URL)
	original, upscale, pixel, cutout, started := madeStack(t, s, token)

	listed := stackPage(t, s, token, "board=all&stacks=1")
	if len(listed) != 2 || listed[0].Name != started || listed[1].Name != original {
		t.Fatalf("stacked listing = %+v", listed)
	}
	if listed[0].Versions != 0 || listed[1].Versions != 3 {
		t.Fatalf("version counts = %+v", listed)
	}
	if all := stackPage(t, s, token, "board=all"); len(all) != 5 {
		t.Fatalf("without stacks every item is listed, as the phone reads it: %+v", all)
	}
	// Asking for the upscales is asking to see them, stacked or not.
	if ups := stackPage(t, s, token, "board=all&stacks=1&type=upscaled"); len(ups) != 1 || ups[0].Name != upscale || ups[0].Source != original {
		t.Fatalf("upscales = %+v", ups)
	}

	stack := stackOf(t, s, token, cutout)
	want := []stackItem{{Name: original}, {Name: upscale, Source: original, Derived: "upscale"},
		{Name: pixel, Source: original, Derived: "pixelate"}, {Name: cutout, Source: original, Derived: "cutout"}}
	if len(stack) != len(want) {
		t.Fatalf("stack = %+v", stack)
	}
	for i := range want {
		if stack[i] != want[i] {
			t.Fatalf("stack[%d] = %+v, want %+v", i, stack[i], want[i])
		}
	}
}

func TestAVersionOfAVersionJoinsTheOriginalsStack(t *testing.T) {
	s, token := newTestServer(t)
	enableImageGen(t, s, newGalleryA1111(t, &galleryA1111{}).URL)
	original := generateOn(t, s, token, `{"prompt":"her"}`).Images[0].Gallery
	pixel := keptName(t, s, token, http.MethodPost, "/api/imagegen/pixelate", `{"name":"`+original+`","size":8}`)
	bigger := generateOn(t, s, token, fmt.Sprintf(`{"initGallery":%q,"upscaleOnly":true,"upscale":{"scale":2}}`, pixel)).Images[0].Gallery
	if stack := stackOf(t, s, token, original); len(stack) != 3 || stack[2].Name != bigger || stack[2].Source != original {
		t.Fatalf("stack = %+v", stack)
	}
}

func TestAStackMovesTogetherAndOutlivesItsOriginal(t *testing.T) {
	s, token := newTestServer(t)
	enableImageGen(t, s, newGalleryA1111(t, &galleryA1111{}).URL)
	original, upscale, pixel, cutout, _ := madeStack(t, s, token)

	folder := keptID(t, s, token)
	// Moving a version takes the whole stack, so it is never filed where it can't be seen.
	if rec := do(t, s.Handler(), token, http.MethodPost, "/api/imagegen/gallery/board", `{"board":"`+folder+`","names":["`+pixel+`"]}`); rec.Code != http.StatusOK {
		t.Fatalf("move: %d %s", rec.Code, rec.Body)
	}
	if in := stackPage(t, s, token, "board="+folder); len(in) != 4 {
		t.Fatalf("folder holds %+v", in)
	}
	// A run asked to be filed in Unsorted still joins its stack's folder.
	again := generateOn(t, s, token, fmt.Sprintf(`{"initGallery":%q,"upscaleOnly":true,"upscale":{"scale":2},"board":"none"}`, original)).Images[0].Gallery
	if in := stackPage(t, s, token, "board="+folder+"&stacks=1"); len(in) != 1 || in[0].Name != original || in[0].Versions != 4 {
		t.Fatalf("folder stacks = %+v (new upscale %s)", in, again)
	}

	if rec := do(t, s.Handler(), token, http.MethodDelete, "/api/imagegen/gallery/image/"+original, ""); rec.Code != http.StatusOK {
		t.Fatalf("delete: %d %s", rec.Code, rec.Body)
	}
	in := stackPage(t, s, token, "board="+folder+"&stacks=1")
	if len(in) != 1 || in[0].Name != upscale || in[0].Versions != 3 || in[0].Source != "" {
		t.Fatalf("after the original went = %+v", in)
	}
	if stack := stackOf(t, s, token, cutout); len(stack) != 4 || stack[0].Name != upscale || stack[3].Source != upscale {
		t.Fatalf("stack = %+v", stack)
	}
}

func keptID(t *testing.T, s *Server, token string) string {
	t.Helper()
	rec := do(t, s.Handler(), token, http.MethodPost, "/api/imagegen/gallery/boards", `{"name":"Beach"}`)
	var b struct{ ID string }
	_ = json.Unmarshal(rec.Body.Bytes(), &b)
	if b.ID == "" {
		t.Fatalf("folder: %d %s", rec.Code, rec.Body)
	}
	return b.ID
}

func TestItemsKeptBeforeStacksAreStackedAtStartFromTheirRecords(t *testing.T) {
	s, token := newTestServer(t)
	enableImageGen(t, s, newGalleryA1111(t, &galleryA1111{}).URL)
	original, _, _, _, _ := madeStack(t, s, token)
	// As a database from before the columns has them.
	if _, err := s.db.SQL().Exec(`UPDATE gen_images SET source_id = NULL, derived = NULL`); err != nil {
		t.Fatal(err)
	}
	s.backfillGenStacks()
	listed := stackPage(t, s, token, "board=all&stacks=1")
	if len(listed) != 2 || listed[1].Name != original || listed[1].Versions != 3 {
		t.Fatalf("after reading the records = %+v", listed)
	}
}

func TestSaveToPCNamesTheFileForWhatItIs(t *testing.T) {
	s, token := newTestServer(t)
	enableImageGen(t, s, newGalleryA1111(t, &galleryA1111{}).URL)
	original, upscale, _, _, _ := madeStack(t, s, token)

	rec := do(t, s.Handler(), token, http.MethodGet, "/api/imagegen/gallery/image/"+upscale+"?download=1", "")
	if got, want := rec.Header().Get("Content-Disposition"), fmt.Sprintf(`attachment; filename="Picture %s (upscaled).png"`, upscale); got != want {
		t.Fatalf("disposition = %q, want %q", got, want)
	}
	// Shown on the page, it is shown, not saved.
	if rec := do(t, s.Handler(), token, http.MethodGet, "/api/imagegen/gallery/image/"+original, ""); rec.Header().Get("Content-Disposition") != "" {
		t.Fatalf("an inline picture asked to be saved: %q", rec.Header().Get("Content-Disposition"))
	}
}

func TestADownloadNameIsSafeOnEveryFileSystemAndHasAnExtension(t *testing.T) {
	for _, c := range []struct{ title, ct, want string }{
		{"Clip: her on the beach", "video/mp4", "Clip her on the beach.mp4"},
		{"beach.mp4", "video/mp4", "beach.mp4"},
		{"photo.JPEG", "image/jpeg", "photo.JPEG"},
		{"Vol. 2", "image/png", "Vol. 2.png"},
		{"what?", "image/webp", "what.webp"},
		{"  ", "image/png", "download.png"},
		{"a/b\\c", "application/octet-stream", "a b c"},
	} {
		if got := downloadName(c.title, c.ct); got != c.want {
			t.Errorf("downloadName(%q, %q) = %q, want %q", c.title, c.ct, got, c.want)
		}
	}
}

// The grid's tile stands for its stack, so deleting the tile can take every version.
func TestDeletingAStackTakesItsVersionsWhenAskedTo(t *testing.T) {
	s, token := newTestServer(t)
	enableImageGen(t, s, newGalleryA1111(t, &galleryA1111{}).URL)
	original, _, _, _, started := madeStack(t, s, token)
	if rec := do(t, s.Handler(), token, http.MethodDelete, "/api/imagegen/gallery/image/"+original+"?stack=1", ""); rec.Code != http.StatusOK {
		t.Fatalf("delete: %d %s", rec.Code, rec.Body)
	}
	if left := stackPage(t, s, token, "board=all"); len(left) != 1 || left[0].Name != started {
		t.Fatalf("left = %+v", left)
	}
}
