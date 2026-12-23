package web

import (
	"compress/gzip"
	"io"
	"io/fs"
	"net/http"
	"net/http/httptest"
	"path"
	"regexp"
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

// A font under a name that does not change is one a browser or a proxy goes on serving
// after the icons in it have: the player's new buttons were the words "skip_previous" and
// "view_carousel" for anyone who had been here before.
func TestEveryFontThePageAsksForHasItsHashInItsName(t *testing.T) {
	page, err := fs.ReadFile(dist, "dist/index.html")
	if err != nil {
		t.Skip("no build to serve")
	}
	asked := regexp.MustCompile(`[\w./?=-]*\.woff2[\w?=.-]*`).FindAllString(string(page), -1)
	if len(asked) < 4 {
		t.Fatalf("the page asks for %v, want the two text faces and the two icon ones", asked)
	}
	hashed := regexp.MustCompile(`^(\./|/)?(assets/[\w-]+-[\w-]{8}\.woff2)$`)
	for _, url := range asked {
		m := hashed.FindStringSubmatch(url)
		if m == nil {
			t.Errorf("%s keeps its name when its contents change", url)
			continue
		}
		rec := fetch(t, Handler(nil), m[2], nil)
		if rec.Code != http.StatusOK || rec.Body.Len() < 4000 {
			t.Errorf("%s answered %d with %d bytes", url, rec.Code, rec.Body.Len())
		}
	}
}
