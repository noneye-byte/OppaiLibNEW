package web

import (
	"bytes"
	"compress/gzip"
	"crypto/sha256"
	"encoding/hex"
	"io/fs"
	"net/http"
	"path"
	"strings"
	"sync"
	"time"
)

// Serving the built files without sending them twice.
//
// Two things were missing. The bundles went out as they were built, so the first visit
// after an update fetched a couple of megabytes of JavaScript where a quarter of that
// would do. And an embedded file has no date, so the server had nothing to say a copy was
// still good by: everything not named by its hash (Libby's pictures, the icons) was
// marked "ask before using", was asked about, and was sent again in full every time.
//
// The files are part of the binary and cannot change while it runs, so each is worked out
// once, the first time someone wants it.

type packed struct {
	tag  string
	zip  []byte // nil when compressing gains nothing
	kind string
}

type packer struct {
	files fs.FS
	mu    sync.Mutex
	done  map[string]*packed
}

// compressible is the text a build is made of. Fonts and pictures are compressed already.
var compressible = map[string]string{
	".js":          "text/javascript; charset=utf-8",
	".css":         "text/css; charset=utf-8",
	".svg":         "image/svg+xml",
	".json":        "application/json",
	".webmanifest": "application/manifest+json",
}

func (p *packer) get(name string) *packed {
	p.mu.Lock()
	defer p.mu.Unlock()
	if f, ok := p.done[name]; ok {
		return f
	}
	raw, err := fs.ReadFile(p.files, name)
	if err != nil {
		return nil
	}
	sum := sha256.Sum256(raw)
	f := &packed{tag: `"` + hex.EncodeToString(sum[:12]) + `"`}
	if kind, ok := compressible[path.Ext(name)]; ok && len(raw) > 1400 {
		var buf bytes.Buffer
		zw, _ := gzip.NewWriterLevel(&buf, gzip.BestCompression)
		_, _ = zw.Write(raw)
		_ = zw.Close()
		if buf.Len() < len(raw)*9/10 {
			f.zip, f.kind = buf.Bytes(), kind
		}
	}
	p.done[name] = f
	return f
}

// serve answers for a file that exists, compressed when that helps and the browser can
// read it, and with "you have it already" when it has.
func (p *packer) serve(w http.ResponseWriter, r *http.Request, plain http.Handler) {
	name := trimLeadingSlash(r.URL.Path)
	f := p.get(name)
	if f == nil {
		plain.ServeHTTP(w, r)
		return
	}
	if f.zip == nil {
		w.Header().Set("ETag", f.tag)
		plain.ServeHTTP(w, r)
		return
	}
	w.Header().Add("Vary", "Accept-Encoding")
	// Part of a file is part of the file, not of the compressed one.
	if r.Header.Get("Range") != "" || !strings.Contains(r.Header.Get("Accept-Encoding"), "gzip") {
		w.Header().Set("ETag", f.tag)
		plain.ServeHTTP(w, r)
		return
	}
	// A different tag, because it is different bytes under the same name.
	w.Header().Set("ETag", strings.TrimSuffix(f.tag, `"`)+`-gz"`)
	w.Header().Set("Content-Encoding", "gzip")
	w.Header().Set("Content-Type", f.kind)
	http.ServeContent(w, r, name, time.Time{}, bytes.NewReader(f.zip))
}
