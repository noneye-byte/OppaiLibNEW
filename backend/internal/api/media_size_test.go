package api

import (
	"bytes"
	"context"
	"encoding/binary"
	"image"
	"image/gif"
	"image/jpeg"
	"image/png"
	"testing"

	"github.com/youruser/oppailib/internal/db"
)

// turnedJPEG is a w by h picture carrying the note a phone writes when it was held
// another way up.
func turnedJPEG(t *testing.T, w, h, orientation int, order binary.ByteOrder) []byte {
	t.Helper()
	var plain bytes.Buffer
	if err := jpeg.Encode(&plain, image.NewRGBA(image.Rect(0, 0, w, h)), nil); err != nil {
		t.Fatal(err)
	}
	if orientation == 0 {
		return plain.Bytes()
	}
	mark := "II"
	if order == binary.BigEndian {
		mark = "MM"
	}
	tiff := []byte(mark)
	u16 := func(v uint16) { b := make([]byte, 2); order.PutUint16(b, v); tiff = append(tiff, b...) }
	u32 := func(v uint32) { b := make([]byte, 4); order.PutUint32(b, v); tiff = append(tiff, b...) }
	u16(42)
	u32(8)
	u16(1) // one entry
	u16(0x0112)
	u16(3)
	u32(1)
	u16(uint16(orientation))
	u16(0)
	u32(0)
	body := append([]byte("Exif\x00\x00"), tiff...)
	seg := []byte{0xFF, 0xE1, 0, 0}
	binary.BigEndian.PutUint16(seg[2:], uint16(len(body)+2))
	out := append([]byte{0xFF, 0xD8}, seg...)
	out = append(out, body...)
	return append(out, plain.Bytes()[2:]...)
}

func TestAPictureIsMeasuredTheWayItIsShown(t *testing.T) {
	for _, c := range []struct {
		name        string
		orientation int
		order       binary.ByteOrder
		w, h        int
	}{
		{"no note at all", 0, nil, 40, 30},
		{"upright", 1, binary.LittleEndian, 40, 30},
		{"upside down is still as wide", 3, binary.BigEndian, 40, 30},
		{"a quarter turn", 6, binary.LittleEndian, 30, 40},
		{"a quarter turn, written the other way round", 8, binary.BigEndian, 30, 40},
		{"a note that means nothing", 77, binary.BigEndian, 40, 30},
	} {
		w, h, err := pictureSize(bytes.NewReader(turnedJPEG(t, 40, 30, c.orientation, c.order)))
		if err != nil || w != c.w || h != c.h {
			t.Errorf("%s: got %dx%d (%v), want %dx%d", c.name, w, h, err, c.w, c.h)
		}
	}
}

func TestATruncatedOrientationNoteIsReadAsUpright(t *testing.T) {
	whole := turnedJPEG(t, 40, 30, 6, binary.LittleEndian)
	for n := range min(len(whole), 60) {
		if got := exifOrientation(whole[:n]); got != 1 && got != 6 {
			t.Fatalf("cut to %d bytes: orientation %d", n, got)
		}
	}
}

func sizeOf(t *testing.T, s *Server, id int64) (int64, int64, int64) {
	t.Helper()
	row, err := s.db.GetMedia(context.Background(), id)
	if err != nil {
		t.Fatal(err)
	}
	return row.Width.Int64, row.Height.Int64, row.UpdatedAt
}

func TestAnUploadedPictureHasItsShapeBeforeAnythingElseRuns(t *testing.T) {
	s, _ := newTestServer(t)
	var pic, anim bytes.Buffer
	if err := png.Encode(&pic, image.NewRGBA(image.Rect(0, 0, 64, 36))); err != nil {
		t.Fatal(err)
	}
	if err := gif.Encode(&anim, image.NewRGBA(image.Rect(0, 0, 20, 50)), nil); err != nil {
		t.Fatal(err)
	}
	for _, c := range []struct {
		name string
		data []byte
		w, h int64
	}{{"wide.png", pic.Bytes(), 64, 36}, {"tall.gif", anim.Bytes(), 20, 50}} {
		res, err := s.ingestBlob(context.Background(), bytes.NewReader(c.data), ingestMeta{Filename: c.name})
		if err != nil {
			t.Fatal(err)
		}
		if w, h, _ := sizeOf(t, s, res.ID); w != c.w || h != c.h {
			t.Errorf("%s: recorded %dx%d, want %dx%d", c.name, w, h, c.w, c.h)
		}
	}
}

func TestPicturesImportedBeforeMeasuringAreMeasuredWithoutLookingEdited(t *testing.T) {
	s, _ := newTestServer(t)
	ctx := context.Background()
	put, err := s.store.Put(bytes.NewReader(turnedJPEG(t, 40, 30, 6, binary.LittleEndian)))
	if err != nil {
		t.Fatal(err)
	}
	id, _, err := s.db.InsertMedia(ctx, &db.MediaRow{Kind: "image", SHA256: put.SHA256, Size: put.Size, BlobPath: put.RelPath})
	if err != nil {
		t.Fatal(err)
	}
	_, _, before := sizeOf(t, s, id)

	s.backfillMediaSizes()
	w, h, after := sizeOf(t, s, id)
	if w != 30 || h != 40 {
		t.Fatalf("recorded %dx%d, want 30x40", w, h)
	}
	if after != before {
		t.Errorf("measuring moved updated_at from %d to %d", before, after)
	}

	// The tagger comes later with the pixels as stored, and must not undo it.
	if err := s.db.UpdateMediaDimensions(ctx, id, 40, 30); err != nil {
		t.Fatal(err)
	}
	if w, h, _ := sizeOf(t, s, id); w != 30 || h != 40 {
		t.Errorf("a later measurement overwrote the size with %dx%d", w, h)
	}
}
