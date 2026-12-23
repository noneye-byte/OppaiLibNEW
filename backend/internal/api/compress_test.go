package api

import (
	"compress/gzip"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func compressed(t *testing.T, accept string, h http.HandlerFunc) *httptest.ResponseRecorder {
	t.Helper()
	req := httptest.NewRequest(http.MethodGet, "/", nil)
	req.Header.Set("Accept-Encoding", accept)
	rec := httptest.NewRecorder()
	compressJSON(h).ServeHTTP(rec, req)
	return rec
}

func TestALongJSONAnswerIsCompressedAndReadsTheSame(t *testing.T) {
	long := strings.Repeat("the same words over and over ", 400)
	rec := compressed(t, "gzip, br", func(w http.ResponseWriter, _ *http.Request) {
		writeJSON(w, http.StatusCreated, map[string]string{"text": long})
	})
	if rec.Code != http.StatusCreated || rec.Header().Get("Content-Encoding") != "gzip" {
		t.Fatalf("status %d, encoding %q", rec.Code, rec.Header().Get("Content-Encoding"))
	}
	if rec.Body.Len() > len(long)/10 {
		t.Fatalf("%d bytes sent for %d", rec.Body.Len(), len(long))
	}
	zr, err := gzip.NewReader(rec.Body)
	if err != nil {
		t.Fatal(err)
	}
	if body, err := io.ReadAll(zr); err != nil || !strings.Contains(string(body), long) {
		t.Fatalf("read back %d bytes, err %v", len(body), err)
	}
}

func TestAShortAnswerAndABrowserThatCannotReadGzipAreLeftAlone(t *testing.T) {
	short := compressed(t, "gzip", func(w http.ResponseWriter, _ *http.Request) {
		writeErr(w, http.StatusTeapot, "no")
	})
	if short.Code != http.StatusTeapot || short.Header().Get("Content-Encoding") != "" || !strings.Contains(short.Body.String(), `"no"`) {
		t.Fatalf("short: %d %v %s", short.Code, short.Header(), short.Body)
	}
	plain := compressed(t, "", func(w http.ResponseWriter, _ *http.Request) {
		writeJSON(w, http.StatusOK, strings.Repeat("x", 9000))
	})
	if plain.Header().Get("Content-Encoding") != "" || plain.Body.Len() < 9000 {
		t.Fatalf("plain: %v, %d bytes", plain.Header(), plain.Body.Len())
	}
}

func TestAStreamGoesOutAsItIsWritten(t *testing.T) {
	var rec *httptest.ResponseRecorder
	rec = httptest.NewRecorder()
	req := httptest.NewRequest(http.MethodGet, "/", nil)
	req.Header.Set("Accept-Encoding", "gzip")
	compressJSON(http.HandlerFunc(func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "text/event-stream")
		w.WriteHeader(http.StatusOK)
		_, _ = io.WriteString(w, "data: "+strings.Repeat("word ", 600)+"\n\n")
		w.(http.Flusher).Flush()
		if !rec.Flushed || !strings.HasPrefix(rec.Body.String(), "data: word") {
			t.Error("the first line was still being held after a flush")
		}
	})).ServeHTTP(rec, req)
	if rec.Header().Get("Content-Encoding") != "" {
		t.Fatal("a stream was compressed")
	}
}

func TestAnAnswerWithNoBodyKeepsItsStatus(t *testing.T) {
	rec := compressed(t, "gzip", func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusAccepted)
	})
	if rec.Code != http.StatusAccepted {
		t.Fatalf("status = %d", rec.Code)
	}
}
