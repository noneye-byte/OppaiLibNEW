package imagegen

import (
	"bytes"
	"context"
	"encoding/base64"
	"encoding/json"
	"image"
	"image/color"
	"image/png"
	"net/http"
	"net/http/httptest"
	"sync"
	"testing"
)

// pixelForge is a Forge that draws a soft gradient, and keeps what it was sent.
type pixelForge struct {
	mu        sync.Mutex
	txt2img   map[string]any
	optionsIn bool
}

func gradientPNG(t *testing.T, w, h int) string {
	t.Helper()
	img := image.NewNRGBA(image.Rect(0, 0, w, h))
	for y := 0; y < h; y++ {
		for x := 0; x < w; x++ {
			img.SetNRGBA(x, y, color.NRGBA{R: uint8(x), G: uint8(y), B: uint8(x ^ y), A: 255})
		}
	}
	var buf bytes.Buffer
	if err := png.Encode(&buf, img); err != nil {
		t.Fatal(err)
	}
	return base64.StdEncoding.EncodeToString(buf.Bytes())
}

func (f *pixelForge) server(t *testing.T) string {
	t.Helper()
	picture := gradientPNG(t, 96, 64)
	mux := http.NewServeMux()
	mux.HandleFunc("GET /sdapi/v1/scripts", func(w http.ResponseWriter, r *http.Request) {
		_ = json.NewEncoder(w).Encode(map[string]any{"txt2img": []string{"ADetailer"}, "img2img": []string{"ADetailer"}})
	})
	mux.HandleFunc("GET /sdapi/v1/options", func(w http.ResponseWriter, r *http.Request) {
		_ = json.NewEncoder(w).Encode(map[string]any{"sd_model_checkpoint": "pony"})
	})
	mux.HandleFunc("POST /sdapi/v1/options", func(w http.ResponseWriter, r *http.Request) {
		f.mu.Lock()
		f.optionsIn = true
		f.mu.Unlock()
		_, _ = w.Write([]byte("null"))
	})
	mux.HandleFunc("POST /sdapi/v1/txt2img", func(w http.ResponseWriter, r *http.Request) {
		f.mu.Lock()
		_ = json.NewDecoder(r.Body).Decode(&f.txt2img)
		f.mu.Unlock()
		_ = json.NewEncoder(w).Encode(map[string]any{"images": []string{picture}, "info": `{"seed":1}`})
	})
	mux.HandleFunc("/", http.NotFound)
	srv := httptest.NewServer(mux)
	t.Cleanup(srv.Close)
	return srv.URL
}

func pixelRun(p Pixel) GenerateRequest {
	return GenerateRequest{Prompt: "her", Steps: 20, Width: 96, Height: 64, CfgScale: 6, Seed: 1, Count: 1, Pixel: p}
}

func colours(t *testing.T, data []byte) (image.Image, map[color.Color]bool) {
	t.Helper()
	img, err := png.Decode(bytes.NewReader(data))
	if err != nil {
		t.Fatal(err)
	}
	seen := map[color.Color]bool{}
	b := img.Bounds()
	for y := b.Min.Y; y < b.Max.Y; y++ {
		for x := b.Min.X; x < b.Max.X; x++ {
			seen[img.At(x, y)] = true
		}
	}
	return img, seen
}

// The picture is made pixel art once it is back, so Forge is asked for an ordinary
// picture — no sd-pixel script, no setting written, no restart — and the run's picture
// is the grid, at its own size, in the colours it was held to.
func TestAPixelArtRunIsMadeSoAfterTheGeneratorAtItsOwnSize(t *testing.T) {
	f := &pixelForge{}
	base := f.server(t)
	res, err := New().Generate(context.Background(), base, pixelRun(Pixel{Size: 8, Palette: 16}))
	if err != nil {
		t.Fatal(err)
	}
	if scripts, _ := f.txt2img["alwayson_scripts"].(map[string]any); scripts["pixel"] != nil {
		t.Fatalf("sd-pixel was still asked for: %v", scripts)
	}
	if f.optionsIn {
		t.Fatal("Forge's settings were written")
	}
	img, seen := colours(t, res.Images[0])
	if img.Bounds().Dx() != 96 || img.Bounds().Dy() != 64 {
		t.Fatalf("size = %v", img.Bounds())
	}
	if len(seen) > 16 {
		t.Fatalf("%d colours, held to 16", len(seen))
	}
	// 12×8 cells of 8: every pixel of a cell is its colour.
	for y := 0; y < 64; y++ {
		for x := 0; x < 96; x++ {
			if img.At(x, y) != img.At(x/8*8, y/8*8) {
				t.Fatalf("(%d,%d) differs from its cell", x, y)
			}
		}
	}
}

func TestAPictureThatIsNotPixelArtComesBackAsDrawn(t *testing.T) {
	f := &pixelForge{}
	base := f.server(t)
	res, err := New().Generate(context.Background(), base, pixelRun(Pixel{Size: 1}))
	if err != nil {
		t.Fatal(err)
	}
	if _, seen := colours(t, res.Images[0]); len(seen) < 1000 {
		t.Fatalf("the gradient was flattened to %d colours", len(seen))
	}
}
