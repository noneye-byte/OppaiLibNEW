package api

import (
	"mime"
	"net/http"
	"path/filepath"
	"strings"
	"unicode"
)

// Saving a file to the computer: ?download=1 on a library item's stream or a gallery
// item's file.
//
// The web app's right-click menus replace the browser's, so "Save image as" was out of
// reach everywhere a picture or a clip is shown. Its own "Save to PC" asks for the
// file with download=1, which answers it as an attachment named after the item. The
// browser saves it as it arrives — a link, not a fetch into the page, because a
// library video can be gigabytes — and the name is the server's to give: an item's
// title often has no extension (a scraped page's title, a prompt), and a picture
// named after its id would arrive as "12" with no way to open it.

// downloadExts is the extension a file of each type is saved with. Spelled out rather
// than asked of mime.ExtensionsByType, which on Windows reads the registry and can
// answer ".jfif" for a JPEG.
var downloadExts = map[string]string{
	"image/png": ".png", "image/jpeg": ".jpg", "image/webp": ".webp", "image/gif": ".gif",
	"image/avif": ".avif", "image/bmp": ".bmp",
	"video/mp4": ".mp4", "video/webm": ".webm", "video/quicktime": ".mov",
	"video/x-matroska": ".mkv", "video/x-msvideo": ".avi",
}

// downloadName is the file name an item is saved under: its title, made safe for
// Windows, Android and macOS file systems, with an extension for its type unless the
// title already ends in one.
func downloadName(title, contentType string) string {
	clean := strings.Map(func(r rune) rune {
		switch {
		case strings.ContainsRune(`<>:"/\|?*`, r):
			return ' '
		case unicode.IsControl(r):
			return -1
		}
		return r
	}, title)
	clean = strings.Join(strings.Fields(clean), " ")
	ct, _, _ := mime.ParseMediaType(contentType)
	ext := downloadExts[ct]
	if have := strings.ToLower(filepath.Ext(clean)); have != "" && (have == ext || isKnownExt(have)) {
		ext = ""
	}
	// Long enough to say what it is; short of the 255 bytes a name may take.
	if r := []rune(clean); len(r) > 120 {
		clean = strings.TrimSpace(string(r[:120]))
	}
	// Windows drops a trailing dot or space, and refuses a name that is only those.
	clean = strings.TrimRight(clean, ". ")
	if clean == "" {
		clean = "download"
	}
	return clean + ext
}

// isKnownExt says an extension is one of a media file's, so a title that ends in it
// ("beach.mp4") keeps it rather than becoming "beach.mp4.mp4"; any other dot in a
// title ("Vol. 2") is part of the name.
func isKnownExt(ext string) bool {
	for _, e := range downloadExts {
		if e == ext {
			return true
		}
	}
	return ext == ".jpeg" || ext == ".m4v"
}

// asAttachment marks a response as a file to save under name, when the request asked
// for that with download=1.
func asAttachment(w http.ResponseWriter, r *http.Request, title, contentType string) {
	if r.URL.Query().Get("download") != "1" {
		return
	}
	// FormatMediaType writes a name outside ASCII in RFC 2231's filename*= form.
	if v := mime.FormatMediaType("attachment", map[string]string{"filename": downloadName(title, contentType)}); v != "" {
		w.Header().Set("Content-Disposition", v)
	}
}
