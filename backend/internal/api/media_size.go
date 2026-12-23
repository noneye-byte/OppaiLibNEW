package api

import (
	"bufio"
	"bytes"
	"context"
	"encoding/binary"
	"image"
	"io"
	"time"
)

// How big a picture is, read as it arrives.
//
// The library's wall hangs every picture at its own shape, and used to learn that shape
// only from the tagger, which had the picture decoded anyway. With tagging off, or still
// to come, an upload had no size at all, and both apps fell back on a guess of four by
// five: every landscape photo was hung with its sides cut off.
//
// Only the header is read, so this costs a few kilobytes of decryption whatever the size
// of the file, and is done before the item is announced rather than after.

// pictureSize reads a picture's dimensions as it is shown, which is not always as it is
// stored: a phone held upright writes a sideways JPEG and a note to turn it.
func pictureSize(r io.Reader) (w, h int, err error) {
	// What the decoder reads is kept, so the orientation can be looked for in it without
	// reading the file twice.
	var head bytes.Buffer
	cfg, format, err := image.DecodeConfig(io.TeeReader(bufio.NewReader(r), &head))
	if err != nil {
		return 0, 0, err
	}
	if format == "jpeg" && exifOrientation(head.Bytes()) >= 5 {
		return cfg.Height, cfg.Width, nil
	}
	return cfg.Width, cfg.Height, nil
}

// exifOrientation finds the orientation tag in a JPEG's opening segments: 1 for upright,
// which is also the answer when there is no tag or it cannot be read. 5 to 8 are the ones
// lying on their side.
func exifOrientation(jpeg []byte) int {
	const upright = 1
	if len(jpeg) < 4 || jpeg[0] != 0xFF || jpeg[1] != 0xD8 {
		return upright
	}
	for at := 2; at+4 <= len(jpeg) && jpeg[at] == 0xFF; {
		marker := jpeg[at+1]
		size := int(binary.BigEndian.Uint16(jpeg[at+2:]))
		if marker == 0xDA || size < 2 {
			return upright
		}
		end := min(at+2+size, len(jpeg))
		body := jpeg[at+4 : max(end, at+4)]
		if marker == 0xE1 && bytes.HasPrefix(body, []byte("Exif\x00\x00")) {
			return tiffOrientation(body[6:])
		}
		at += 2 + size
	}
	return upright
}

func tiffOrientation(tiff []byte) int {
	const upright = 1
	if len(tiff) < 8 {
		return upright
	}
	var order binary.ByteOrder = binary.BigEndian
	if tiff[0] == 'I' {
		order = binary.LittleEndian
	}
	dir := int64(order.Uint32(tiff[4:]))
	if dir+2 > int64(len(tiff)) {
		return upright
	}
	entries := int(order.Uint16(tiff[dir:]))
	for i := range entries {
		at := dir + 2 + int64(i)*12
		if at+12 > int64(len(tiff)) {
			return upright
		}
		if order.Uint16(tiff[at:]) == 0x0112 {
			if v := int(order.Uint16(tiff[at+8:])); v >= 1 && v <= 8 {
				return v
			}
			return upright
		}
	}
	return upright
}

// measureMedia records a stored picture's size if the row does not have one. A format Go
// cannot read (an AVIF) is left without: the apps then take the shape of the thumbnail
// they are given.
func (s *Server) measureMedia(ctx context.Context, id int64, blobPath string, size int64) error {
	rc, err := s.store.OpenSeeker(blobPath, size)
	if err != nil {
		return err
	}
	defer rc.Close()
	w, h, err := pictureSize(rc)
	if err != nil {
		return err
	}
	return s.db.UpdateMediaDimensions(ctx, id, w, h)
}

// measureComic does the same for a comic from its cover, which is the picture a tile shows.
func (s *Server) measureComic(ctx context.Context, id int64, cover []byte) {
	if w, h, err := pictureSize(bytes.NewReader(cover)); err == nil {
		if err := s.db.UpdateMediaDimensions(ctx, id, w, h); err != nil {
			s.log.Warn("media: recording a comic's shape", "media", id, "err", err)
		}
	}
}

// backfillMediaSizes measures what was imported before anything did.
func (s *Server) backfillMediaSizes() {
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Minute)
	defer cancel()
	rows, err := s.db.MediaMissingSize(ctx)
	if err != nil {
		s.log.Warn("media: size backfill query failed", "err", err)
		return
	}
	measured := 0
	for _, row := range rows {
		if ctx.Err() != nil {
			break
		}
		path, size := row.BlobPath, row.Size
		if row.Kind == "comic" {
			// Its cover, already drawn. A thumbnail's length is not recorded, so it is
			// read whole; it is a few tens of kilobytes.
			rc, err := s.store.Open(row.ThumbPath.String)
			if err != nil {
				continue
			}
			cover, err := io.ReadAll(rc)
			rc.Close()
			if err == nil {
				s.measureComic(ctx, row.ID, cover)
				measured++
			}
			continue
		}
		if err := s.measureMedia(ctx, row.ID, path, size); err != nil {
			s.log.Debug("media: not measured", "media", row.ID, "err", err)
			continue
		}
		measured++
	}
	if measured > 0 {
		s.log.Info("media: recorded picture sizes", "count", measured, "of", len(rows))
	}
}
