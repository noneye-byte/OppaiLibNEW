package api

import (
	"encoding/json"
	"net/http"
	"testing"
)

// Koko's share key reads what its overview page shows and nothing else, and adds
// to the library as any share key does; a phone's share key still reads nothing.
func TestKokosKeyReadsTheOverviewAndNoMore(t *testing.T) {
	s, token := newTestServer(t)
	h := s.Handler()

	rec := do(t, h, token, http.MethodPost, "/api/share/key", `{"name":"Koko","overview":true}`)
	if rec.Code != http.StatusCreated {
		t.Fatalf("make koko key: %d %s", rec.Code, rec.Body)
	}
	var made struct {
		Key      string `json:"key"`
		Overview bool   `json:"overview"`
	}
	_ = json.Unmarshal(rec.Body.Bytes(), &made)
	if !made.Overview {
		t.Fatalf("not an overview key: %s", rec.Body)
	}
	koko := made.Key
	phone := shareKey(t, s, token, "Pixel 9")

	for _, path := range []string{"/api/stats", "/api/media/stats", "/api/resume", "/api/media?sort=newest&limit=12", "/api/media/rediscover", "/api/collections", "/api/appearance"} {
		if rec := do(t, h, koko, http.MethodGet, path, ""); rec.Code != http.StatusOK {
			t.Errorf("koko GET %s: %d %s", path, rec.Code, rec.Body)
		}
		if path != "/api/appearance" {
			if rec := do(t, h, phone, http.MethodGet, path, ""); rec.Code != http.StatusForbidden {
				t.Errorf("phone GET %s: %d, want 403", path, rec.Code)
			}
		}
	}
	// The files behind the tiles, so the overview can play and show them. A missing
	// item is the handler's 404, which is the scope letting the request through.
	for _, path := range []string{"/api/media/999/stream", "/api/media/999/comic", "/api/media/999/page/1"} {
		if rec := do(t, h, koko, http.MethodGet, path, ""); rec.Code == http.StatusForbidden || rec.Code == http.StatusUnauthorized {
			t.Errorf("koko GET %s: %d, want it let through", path, rec.Code)
		}
		if rec := do(t, h, phone, http.MethodGet, path, ""); rec.Code != http.StatusForbidden {
			t.Errorf("phone GET %s: %d, want 403", path, rec.Code)
		}
	}
	for _, c := range []struct{ method, path string }{
		{http.MethodGet, "/api/media/1"},
		{http.MethodGet, "/api/media/1/similar"},
		{http.MethodGet, "/api/media/1/frames"},
		{http.MethodGet, "/api/media/1/page/x"},
		{http.MethodPut, "/api/media/1/thumb"},
		{http.MethodGet, "/api/settings"},
		{http.MethodGet, "/api/tags/top"},
		{http.MethodPost, "/api/collections"},
		{http.MethodDelete, "/api/media/1"},
		{http.MethodPost, "/api/launchy/pairing"},
	} {
		if rec := do(t, h, koko, c.method, c.path, `{}`); rec.Code != http.StatusForbidden {
			t.Errorf("koko %s %s: %d, want 403", c.method, c.path, rec.Code)
		}
	}
	// It is a share key in every other way: listed with them, and revocable there.
	rec = do(t, h, token, http.MethodGet, "/api/share/keys", "")
	var list struct {
		Items []struct {
			ID       int64  `json:"id"`
			Name     string `json:"name"`
			Overview bool   `json:"overview"`
		} `json:"items"`
	}
	_ = json.Unmarshal(rec.Body.Bytes(), &list)
	var kokoID int64
	for _, k := range list.Items {
		if k.Name == "Koko" && k.Overview {
			kokoID = k.ID
		}
	}
	if len(list.Items) != 2 || kokoID == 0 {
		t.Fatalf("share keys: %s", rec.Body)
	}
	if rec := do(t, h, token, http.MethodDelete, "/api/share/keys/"+itoa(kokoID), ""); rec.Code != http.StatusNoContent {
		t.Fatalf("revoke: %d %s", rec.Code, rec.Body)
	}
	if rec := do(t, h, koko, http.MethodGet, "/api/stats", ""); rec.Code != http.StatusUnauthorized {
		t.Fatalf("a revoked key still reads: %d", rec.Code)
	}
}
