package api

import (
	"compress/gzip"
	"net/http"
	"strings"
	"sync"
)

// The API's JSON, compressed.
//
// A page of the library is sixty items with every tag on each, around a hundred
// kilobytes of mostly the same words, and it was sent as it was. On a phone over a VPN
// that is the wait between scrolling and there being anything to see. Gzip takes about
// nine tenths off it for a millisecond of work.
//
// Only JSON, and only an answer long enough to gain from it. Media is compressed already,
// and the event streams (Libby's turns, an import's progress) must go out a line at a
// time: a compressor holds text back until it has enough of it, which would turn a reply
// being typed into a reply arriving all at once. Those are text/event-stream, so they are
// passed straight through without a word about them here.

// compressAbove is the shortest answer worth compressing: about one network packet, under
// which there is nothing to save.
const compressAbove = 1400

var gzipWriters = sync.Pool{New: func() any {
	zw, _ := gzip.NewWriterLevel(nil, gzip.BestSpeed)
	return zw
}}

func compressJSON(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Method == http.MethodHead || !strings.Contains(r.Header.Get("Accept-Encoding"), "gzip") {
			next.ServeHTTP(w, r)
			return
		}
		jw := &jsonCompressor{ResponseWriter: w}
		defer jw.finish()
		next.ServeHTTP(jw, r)
	})
}

// jsonCompressor holds back the header until the first of the body is seen, because that
// is when it is known whether the answer is worth compressing: writeJSON hands over the
// whole of it in one write.
type jsonCompressor struct {
	http.ResponseWriter
	status int  // held back, 0 once sent or when there was none
	begun  bool // the header is out
	zw     *gzip.Writer
}

func (c *jsonCompressor) WriteHeader(status int) {
	if c.begun || c.status != 0 {
		return
	}
	// Only a plain JSON answer is held. Everything else is out of the way at once.
	if status == http.StatusSwitchingProtocols || status < 200 || !c.isJSON() {
		if status >= 200 {
			c.begun = true
		}
		c.ResponseWriter.WriteHeader(status)
		return
	}
	c.status = status
}

func (c *jsonCompressor) isJSON() bool {
	h := c.Header()
	return strings.HasPrefix(h.Get("Content-Type"), "application/json") && h.Get("Content-Encoding") == ""
}

// begin sends the held header, compressed or not according to what is about to follow.
func (c *jsonCompressor) begin(length int) {
	if c.begun {
		return
	}
	c.begun = true
	if c.isJSON() {
		c.Header().Add("Vary", "Accept-Encoding")
		if length >= compressAbove {
			c.Header().Set("Content-Encoding", "gzip")
			c.Header().Del("Content-Length")
			c.zw = gzipWriters.Get().(*gzip.Writer)
			c.zw.Reset(c.ResponseWriter)
		}
	}
	if c.status != 0 {
		c.ResponseWriter.WriteHeader(c.status)
	}
}

func (c *jsonCompressor) Write(p []byte) (int, error) {
	c.begin(len(p))
	if c.zw != nil {
		return c.zw.Write(p)
	}
	return c.ResponseWriter.Write(p)
}

// Flush is for the streams, which this never compresses, and for anything that flushes
// JSON by hand, which wants it on the wire now.
func (c *jsonCompressor) Flush() {
	c.begin(0)
	if c.zw != nil {
		_ = c.zw.Flush()
	}
	if f, ok := c.ResponseWriter.(http.Flusher); ok {
		f.Flush()
	}
}

// Unwrap lets http.ResponseController reach the real writer, as in statusRecorder.
func (c *jsonCompressor) Unwrap() http.ResponseWriter { return c.ResponseWriter }

func (c *jsonCompressor) finish() {
	if c.status != 0 {
		c.begin(0)
	}
	if c.zw != nil {
		_ = c.zw.Close()
		c.zw.Reset(nil)
		gzipWriters.Put(c.zw)
		c.zw = nil
	}
}
