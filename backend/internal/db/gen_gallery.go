package db

import (
	"context"
	"database/sql"
	"errors"
	"strings"
)

// GenFolder is one folder of the studio's gallery. See the table comment in schema.sql.
type GenFolder struct {
	ID        int64
	Name      string
	Count     int
	CreatedAt int64
	// CoverID is the picture the folder's card shows: the one chosen, while it is
	// still in the folder, else the newest there. 0 for an empty folder.
	CoverID int64
}

// GenImage is one picture in the studio's gallery.
type GenImage struct {
	ID        int64
	FolderID  int64 // 0 is Unsorted
	SHA256    string
	Size      int64
	BlobPath  string
	ThumbPath string
	Width     int64
	Height    int64
	InfoEnc   []byte
	CreatedAt int64
	// MIME is a clip's type; blank is a picture.
	MIME string
	// Upscaled says it was enlarged from another after it was made — the gallery's
	// one way of telling its kinds apart that is not the file type, kept outside the
	// sealed record so the listing can filter on it.
	Upscaled bool
	// SourceID is the original this is a version of, 0 for an original; Derived is how
	// it was made from it (GenDerived*), "" for an original. See gen_stacks.go.
	SourceID int64
	Derived  string
}

// GenScope picks which pictures a listing covers: every one, the unsorted ones, or
// one folder's.
type GenScope struct {
	All      bool
	FolderID int64 // 0 with All false is Unsorted
	// Type narrows it to one kind: GenTypePictures, GenTypeUpscaled or GenTypeVideos;
	// blank is every kind.
	Type string
	// Stacks lists originals alone, each standing for itself and its versions, while
	// every kind or the pictures are shown. Narrowed to upscales or clips it lists
	// them as they are: those are versions, and asking for them is asking to see them.
	Stacks bool
}

// The kinds a listing can be narrowed to. An enlarged clip is both a video and
// upscaled, and listed under either; "pictures" are the pictures as they were drawn.
const (
	GenTypePictures = "pictures"
	GenTypeUpscaled = "upscaled"
	GenTypeVideos   = "videos"
)

func (s GenScope) where() (string, []any) {
	var where string
	var args []any
	switch {
	case s.All:
		where = "1 = 1"
	case s.FolderID == 0:
		where = "folder_id IS NULL"
	default:
		where, args = "folder_id = ?", []any{s.FolderID}
	}
	switch s.Type {
	case GenTypePictures:
		where += " AND mime = '' AND COALESCE(upscaled, 0) = 0"
	case GenTypeUpscaled:
		where += " AND upscaled = 1"
	case GenTypeVideos:
		where += " AND mime <> ''"
	}
	if s.Stacks && (s.Type == "" || s.Type == GenTypePictures) {
		where += " AND source_id IS NULL"
	}
	return where, args
}

// GenFolders lists the folders by name, each with how many pictures it holds.
func (d *DB) GenFolders(ctx context.Context) ([]GenFolder, error) {
	// A chosen cover that has since left the folder (moved, or into the library)
	// stops being its cover rather than showing a picture that is not in it.
	rows, err := d.sql.QueryContext(ctx, `SELECT f.id, f.name, f.created_at,
		(SELECT COUNT(*) FROM gen_images i WHERE i.folder_id = f.id),
		COALESCE((SELECT i.id FROM gen_images i WHERE i.id = f.cover_id AND i.folder_id = f.id),
			(SELECT MAX(i.id) FROM gen_images i WHERE i.folder_id = f.id), 0)
		FROM gen_folders f ORDER BY lower(f.name), f.id`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var out []GenFolder
	for rows.Next() {
		var f GenFolder
		if err := rows.Scan(&f.ID, &f.Name, &f.CreatedAt, &f.Count, &f.CoverID); err != nil {
			return nil, err
		}
		out = append(out, f)
	}
	return out, rows.Err()
}

// GenCounts is how many pictures there are in all and how many are in no folder.
func (d *DB) GenCounts(ctx context.Context) (all, unsorted int, err error) {
	err = d.sql.QueryRowContext(ctx, `SELECT COUNT(*), COALESCE(SUM(folder_id IS NULL), 0) FROM gen_images`).Scan(&all, &unsorted)
	return all, unsorted, err
}

// GenNewest is the newest picture of all and the newest in no folder, 0 for none:
// the covers of the two boards that are not folders.
func (d *DB) GenNewest(ctx context.Context) (all, unsorted int64, err error) {
	err = d.sql.QueryRowContext(ctx, `SELECT COALESCE(MAX(id), 0),
		COALESCE((SELECT MAX(id) FROM gen_images WHERE folder_id IS NULL), 0) FROM gen_images`).Scan(&all, &unsorted)
	return all, unsorted, err
}

// ErrNotInFolder is a cover chosen from a picture the folder does not hold.
var ErrNotInFolder = errors.New("that picture isn't in this folder")

// SetGenFolderCover makes one of a folder's pictures its cover; 0 goes back to the
// newest. sql.ErrNoRows for no such folder.
func (d *DB) SetGenFolderCover(ctx context.Context, folderID, imageID int64) error {
	if imageID != 0 {
		var n int
		if err := d.sql.QueryRowContext(ctx, `SELECT COUNT(*) FROM gen_images WHERE id = ? AND folder_id = ?`, imageID, folderID).Scan(&n); err != nil {
			return err
		}
		if n == 0 {
			return ErrNotInFolder
		}
	}
	res, err := d.sql.ExecContext(ctx, `UPDATE gen_folders SET cover_id = NULLIF(?, 0) WHERE id = ?`, imageID, folderID)
	if err != nil {
		return err
	}
	if n, _ := res.RowsAffected(); n == 0 {
		return sql.ErrNoRows
	}
	return nil
}

// GenFolderExists says whether there is a folder by this id.
func (d *DB) GenFolderExists(ctx context.Context, id int64) (bool, error) {
	var n int
	err := d.sql.QueryRowContext(ctx, `SELECT COUNT(*) FROM gen_folders WHERE id = ?`, id).Scan(&n)
	return n > 0, err
}

// CreateGenFolder makes a folder, or answers with the one already by that name
// whatever its capitals: two "Portraits" folders are a typo, not a wish.
func (d *DB) CreateGenFolder(ctx context.Context, name string) (GenFolder, error) {
	name = strings.TrimSpace(name)
	var f GenFolder
	err := d.sql.QueryRowContext(ctx, `SELECT id, name, created_at FROM gen_folders WHERE lower(name) = lower(?) ORDER BY id LIMIT 1`, name).
		Scan(&f.ID, &f.Name, &f.CreatedAt)
	if err == nil {
		return f, nil
	}
	if !errors.Is(err, sql.ErrNoRows) {
		return f, err
	}
	n := now()
	res, err := d.sql.ExecContext(ctx, `INSERT INTO gen_folders(name, created_at) VALUES(?, ?)`, name, n)
	if err != nil {
		return f, err
	}
	id, err := res.LastInsertId()
	return GenFolder{ID: id, Name: name, CreatedAt: n}, err
}

// RenameGenFolder changes a folder's name.
func (d *DB) RenameGenFolder(ctx context.Context, id int64, name string) error {
	_, err := d.sql.ExecContext(ctx, `UPDATE gen_folders SET name = ? WHERE id = ?`, strings.TrimSpace(name), id)
	return err
}

// DeleteGenFolder removes a folder. Its pictures are not deleted with it: they go
// back to Unsorted, set here rather than left to the foreign key so it holds on a
// database opened without foreign keys on.
func (d *DB) DeleteGenFolder(ctx context.Context, id int64) error {
	tx, err := d.sql.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()
	if _, err := tx.ExecContext(ctx, `UPDATE gen_images SET folder_id = NULL WHERE folder_id = ?`, id); err != nil {
		return err
	}
	if _, err := tx.ExecContext(ctx, `DELETE FROM gen_folders WHERE id = ?`, id); err != nil {
		return err
	}
	return tx.Commit()
}

const genImageColumns = `id, COALESCE(folder_id, 0), sha256, size, blob_path, thumb_path, width, height, info_enc, created_at, mime, COALESCE(upscaled, 0), COALESCE(source_id, 0), COALESCE(derived, '')`

func scanGenImage(row interface{ Scan(...any) error }) (GenImage, error) {
	var g GenImage
	err := row.Scan(&g.ID, &g.FolderID, &g.SHA256, &g.Size, &g.BlobPath, &g.ThumbPath, &g.Width, &g.Height, &g.InfoEnc, &g.CreatedAt, &g.MIME, &g.Upscaled, &g.SourceID, &g.Derived)
	return g, err
}

// AddGenImage keeps one picture. The same picture made twice is two rows: a run
// repeated on a fixed seed is still two runs the user may file apart.
//
// A version (SourceID set) joins its source's stack: it is filed under the stack's
// original, whichever version it was made from, and into the original's folder —
// a stack lives in one place. A source that is gone by now leaves it an original.
func (d *DB) AddGenImage(ctx context.Context, g *GenImage) error {
	if g.CreatedAt == 0 {
		g.CreatedAt = now()
	}
	if g.SourceID > 0 {
		root, folder, ok, err := d.genStackOf(ctx, g.SourceID)
		if err != nil {
			return err
		}
		if ok {
			g.SourceID, g.FolderID = root, folder
		} else {
			g.SourceID, g.Derived = 0, ""
		}
	}
	var folder, source any
	if g.FolderID > 0 {
		folder = g.FolderID
	}
	if g.SourceID > 0 {
		source = g.SourceID
	}
	res, err := d.sql.ExecContext(ctx, `
		INSERT INTO gen_images(folder_id, sha256, size, blob_path, thumb_path, width, height, info_enc, created_at, mime, upscaled, source_id, derived)
		VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
		folder, g.SHA256, g.Size, g.BlobPath, g.ThumbPath, g.Width, g.Height, g.InfoEnc, g.CreatedAt, g.MIME, g.Upscaled, source, g.Derived)
	if err != nil {
		return err
	}
	g.ID, err = res.LastInsertId()
	return err
}

// GetGenImage reads one picture; ok is false when there is none by that id.
func (d *DB) GetGenImage(ctx context.Context, id int64) (GenImage, bool, error) {
	g, err := scanGenImage(d.sql.QueryRowContext(ctx, `SELECT `+genImageColumns+` FROM gen_images WHERE id = ?`, id))
	if errors.Is(err, sql.ErrNoRows) {
		return g, false, nil
	}
	return g, err == nil, err
}

// GenImages pages through a scope's pictures: "newest" (the default), "oldest" or
// "largest". Ties fall back to the id, so a page boundary never repeats or skips one.
func (d *DB) GenImages(ctx context.Context, scope GenScope, order string, offset, limit int) ([]GenImage, int, error) {
	where, args := scope.where()
	var total int
	if err := d.sql.QueryRowContext(ctx, `SELECT COUNT(*) FROM gen_images WHERE `+where, args...).Scan(&total); err != nil {
		return nil, 0, err
	}
	by := "id DESC"
	switch order {
	case "oldest":
		by = "id ASC"
	case "largest":
		by = "size DESC, id DESC"
	}
	rows, err := d.sql.QueryContext(ctx, `SELECT `+genImageColumns+` FROM gen_images WHERE `+where+
		` ORDER BY `+by+` LIMIT ? OFFSET ?`, append(args, limit, offset)...)
	if err != nil {
		return nil, 0, err
	}
	defer rows.Close()
	var out []GenImage
	for rows.Next() {
		g, err := scanGenImage(rows)
		if err != nil {
			return nil, 0, err
		}
		out = append(out, g)
	}
	return out, total, rows.Err()
}

// GenUnclassified is up to limit kept items that predate the upscaled column, with
// their records, for the server to read whether each was enlarged: the record is
// sealed, so only the key-holding process can say.
func (d *DB) GenUnclassified(ctx context.Context, limit int) ([]GenImage, error) {
	rows, err := d.sql.QueryContext(ctx, `SELECT `+genImageColumns+` FROM gen_images WHERE upscaled IS NULL ORDER BY id LIMIT ?`, limit)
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

// SetGenUpscaled records whether a kept item was enlarged.
func (d *DB) SetGenUpscaled(ctx context.Context, id int64, upscaled bool) error {
	_, err := d.sql.ExecContext(ctx, `UPDATE gen_images SET upscaled = ? WHERE id = ?`, upscaled, id)
	return err
}

// MoveGenImages files pictures into a folder, or back to Unsorted with folderID 0.
// A picture moves with its stack — its original and every version of it — since the
// stack is listed as its original wherever that is filed, and a version filed apart
// from it could be seen in neither folder.
func (d *DB) MoveGenImages(ctx context.Context, folderID int64, ids []int64) error {
	var folder any
	if folderID > 0 {
		folder = folderID
	}
	for _, id := range ids {
		if _, err := d.sql.ExecContext(ctx, `
			UPDATE gen_images SET folder_id = ?
			WHERE id = (SELECT COALESCE(source_id, id) FROM gen_images WHERE id = ?)
			   OR source_id = (SELECT COALESCE(source_id, id) FROM gen_images WHERE id = ?)`, folder, id, id); err != nil {
			return err
		}
	}
	return nil
}

// DeleteGenImage drops one picture's row and returns the files it used, for the
// caller to unlink the ones nothing else holds; ok is false when it was not there.
// An original's versions are kept: the oldest of them becomes the stack's original.
func (d *DB) DeleteGenImage(ctx context.Context, id int64) (blob, thumb string, ok bool, err error) {
	g, ok, err := d.GetGenImage(ctx, id)
	if err != nil || !ok {
		return "", "", ok, err
	}
	tx, err := d.sql.BeginTx(ctx, nil)
	if err != nil {
		return "", "", false, err
	}
	defer func() { _ = tx.Rollback() }()
	if _, err := tx.ExecContext(ctx, `DELETE FROM gen_images WHERE id = ?`, id); err != nil {
		return "", "", false, err
	}
	if err := promoteGenStack(ctx, tx, id); err != nil {
		return "", "", false, err
	}
	if err := tx.Commit(); err != nil {
		return "", "", false, err
	}
	return g.BlobPath, g.ThumbPath, true, nil
}
