package web

import (
	"compress/gzip"
	"io"
	"io/fs"
	"net/http"
	"net/http/httptest"
	"path"
	"testing"
)

func fetch(t *testing.T, h http.Handler, name string, headers map[string]string) *httptest.ResponseRecorder {
	t.Helper()
	req := httptest.NewRequest(http.MethodGet, "/"+name, nil)
	for k, v := range headers {
		req.Header.Set(k, v)
	}
	rec := httptest.NewRecorder()
	h.ServeHTTP(rec, req)
	return rec
}

// aFile finds a built file with an extension, whatever this build named it.
func aFile(t *testing.T, dir, ext string) string {
	t.Helper()
	entries, err := fs.ReadDir(dist, path.Join("dist", dir))
	if err != nil {
		t.Skip("no build to serve")
	}
	for _, e := range entries {
		if info, err := e.Info(); err == nil && path.Ext(e.Name()) == ext && info.Size() > 4000 {
			return path.Join(dir, e.Name())
		}
	}
	t.Skip("no " + ext + " in this build")
	return ""
}

func TestABundleIsSentCompressedAndIsTheSameBundle(t *testing.T) {
	h := Handler(nil)
	name := aFile(t, "assets", ".js")
	plain := fetch(t, h, name, nil)
	small := fetch(t, h, name, map[string]string{"Accept-Encoding": "gzip"})
	if small.Header().Get("Content-Encoding") != "gzip" || small.Body.Len() >= plain.Body.Len() {
		t.Fatalf("encoding %q, %d bytes against %d", small.Header().Get("Content-Encoding"), small.Body.Len(), plain.Body.Len())
	}
	if ct := small.Header().Get("Content-Type"); ct != "text/javascript; charset=utf-8" {
		t.Fatalf("a module served as %q is refused by the browser", ct)
	}
	zr, err := gzip.NewReader(small.Body)
	if err != nil {
		t.Fatal(err)
	}
	if body, _ := io.ReadAll(zr); string(body) != plain.Body.String() {
		t.Fatal("the compressed bundle is not the bundle")
	}
}

func TestAPictureTheBrowserHasIsNotSentAgain(t *testing.T) {
	h := Handler(nil)
	name := aFile(t, "", ".png")
	first := fetch(t, h, name, nil)
	tag := first.Header().Get("ETag")
	if first.Code != http.StatusOK || tag == "" {
		t.Fatalf("status %d, tag %q", first.Code, tag)
	}
	if again := fetch(t, h, name, map[string]string{"If-None-Match": tag}); again.Code != http.StatusNotModified || again.Body.Len() != 0 {
		t.Fatalf("asked again: %d with %d bytes", again.Code, again.Body.Len())
	}
}

func TestAPartOfABundleIsAPartOfTheRealOne(t *testing.T) {
	h := Handler(nil)
	name := aFile(t, "assets", ".js")
	rec := fetch(t, h, name, map[string]string{"Accept-Encoding": "gzip", "Range": "bytes=0-9"})
	if rec.Code != http.StatusPartialContent || rec.Header().Get("Content-Encoding") != "" || rec.Body.Len() != 10 {
		t.Fatalf("%d %v %d bytes", rec.Code, rec.Header(), rec.Body.Len())
	}
}
