package db

import (
	"context"
	"database/sql"
	"errors"
	"strings"
)

// Stacks in the studio's gallery.
//
// An upscale, a face fix, a pixel copy, a cut-out and a clip are each the picture
// they were made from again, and each used to land in the gallery as a tile of its
// own beside it — five tiles of one picture, which pushed everything else made that
// day off the screen. So a version is kept as one of its original's stack: source_id
// names the original and the listing shows the original alone, with how many versions
// it has; opening it shows them all.
//
// A stack is one level deep. A version of a version (the clip cut out of a clip that
// animated a picture) names the picture, not the clip, so finding a stack is one
// query and never a walk; derived still says what the item is.

// How a version was made from its original, as derived keeps it.
const (
	GenDerivedUpscale     = "upscale"
	GenDerivedFaces       = "faces"
	GenDerivedRepaint     = "inpaint"
	GenDerivedPixelate    = "pixelate"
	GenDerivedCutout      = "cutout"
	GenDerivedAnimate     = "animate"
	GenDerivedClipUpscale = "clip-upscale"
	GenDerivedClipCutout  = "clip-cutout"
)

// genStackOf is the original of the stack an item belongs to — itself, for an
// original — and the folder the stack is filed in; ok is false when it is not there.
func (d *DB) genStackOf(ctx context.Context, id int64) (root, folder int64, ok bool, err error) {
	err = d.sql.QueryRowContext(ctx, `SELECT COALESCE(source_id, id), COALESCE(folder_id, 0) FROM gen_images WHERE id = ?`, id).Scan(&root, &folder)
	if errors.Is(err, sql.ErrNoRows) {
		return 0, 0, false, nil
	}
	if err != nil {
		return 0, 0, false, err
	}
	if root != id {
		// The original's own folder, which its versions share but a row kept before
		// stacks were may not.
		if e := d.sql.QueryRowContext(ctx, `SELECT COALESCE(folder_id, 0) FROM gen_images WHERE id = ?`, root).Scan(&folder); e != nil && !errors.Is(e, sql.ErrNoRows) {
			return 0, 0, false, e
		}
	}
	return root, folder, true, nil
}

// promoteGenStack hands a stack whose original has just gone to its oldest version,
// which becomes an original and the one the rest are versions of. Inside the
// transaction that removed the original, so the stack is never seen headless.
func promoteGenStack(ctx context.Context, tx *sql.Tx, gone int64) error {
	var first sql.NullInt64
	if err := tx.QueryRowContext(ctx, `SELECT MIN(id) FROM gen_images WHERE source_id = ?`, gone).Scan(&first); err != nil {
		return err
	}
	if !first.Valid {
		return nil // it had no versions
	}
	head := first.Int64
	if _, err := tx.ExecContext(ctx, `UPDATE gen_images SET source_id = NULL WHERE id = ?`, head); err != nil {
		return err
	}
	_, err := tx.ExecContext(ctx, `UPDATE gen_images SET source_id = ? WHERE source_id = ?`, head, gone)
	return err
}

// GenStack is an item's whole stack: the original first, then its versions, oldest
// first. ok is false when there is no item by that id.
func (d *DB) GenStack(ctx context.Context, id int64) (items []GenImage, ok bool, err error) {
	root, _, ok, err := d.genStackOf(ctx, id)
	if err != nil || !ok {
		return nil, ok, err
	}
	rows, err := d.sql.QueryContext(ctx, `SELECT `+genImageColumns+` FROM gen_images WHERE id = ? OR source_id = ?
		ORDER BY CASE WHEN id = ? THEN 0 ELSE 1 END, id`, root, root, root)
	if err != nil {
		return nil, false, err
	}
	defer rows.Close()
	for rows.Next() {
		g, err := scanGenImage(rows)
		if err != nil {
			return nil, false, err
		}
		items = append(items, g)
	}
	return items, true, rows.Err()
}

// GenVersionCounts is how many versions each of these originals has; one with none
// is left out.
func (d *DB) GenVersionCounts(ctx context.Context, ids []int64) (map[int64]int, error) {
	out := map[int64]int{}
	if len(ids) == 0 {
		return out, nil
	}
	args := make([]any, len(ids))
	for i, id := range ids {
		args[i] = id
	}
	rows, err := d.sql.QueryContext(ctx, `SELECT source_id, COUNT(*) FROM gen_images WHERE source_id IN (?`+
		strings.Repeat(", ?", len(ids)-1)+`) GROUP BY source_id`, args...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	for rows.Next() {
		var id int64
		var n int
		if err := rows.Scan(&id, &n); err != nil {
			return nil, err
		}
		out[id] = n
	}
	return out, rows.Err()
}

// GenUnstacked is up to limit items kept before stacks, oldest first, with their
// records: whether each is a version, and of what, is in the sealed record, so only
// the key-holding process can say. Oldest first so an original is placed before the
// versions that name it.
func (d *DB) GenUnstacked(ctx context.Context, limit int) ([]GenImage, error) {
	rows, err := d.sql.QueryContext(ctx, `SELECT `+genImageColumns+` FROM gen_images WHERE derived IS NULL ORDER BY id LIMIT ?`, limit)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var out []GenImage
	for rows.Next() {
		g, err := scanGenImage(rows)
		if err != nil {
			return nil, err
		}
		out = append(out, g)
	}
	return out, rows.Err()
}

// SetGenStack records what an item kept before stacks is: a version of source made
// as derived, or with source 0 an original. A source that is gone, or is the item
// itself, leaves it an original. A version is filed into its original's folder: the
// stack is listed where the original is, and one left in a folder of its own would
// be listed nowhere.
func (d *DB) SetGenStack(ctx context.Context, id, source int64, derived string) error {
	if source > 0 && source != id {
		root, folder, ok, err := d.genStackOf(ctx, source)
		if err != nil {
			return err
		}
		if ok && root != id {
			var f any
			if folder > 0 {
				f = folder
			}
			_, err = d.sql.ExecContext(ctx, `UPDATE gen_images SET source_id = ?, derived = ?, folder_id = ? WHERE id = ?`, root, derived, f, id)
			return err
		}
	}
	_, err := d.sql.ExecContext(ctx, `UPDATE gen_images SET source_id = NULL, derived = '' WHERE id = ?`, id)
	return err
}
