package db

import (
	"context"
	"database/sql"
	"fmt"
	"strings"
)

// One page of the library, and the size of the thing it is a page of.
//
// The web grid used to fetch the library entire — 200 rows at a time until the
// server ran out — because search and favourites were filters it applied in the
// browser. That made every screen wait for the whole collection and put all of it
// in one tab's memory. What it needed instead is the query pushed down to here:
// filter, order and page in SQL, and a count so the client knows what it is a page
// of without holding the rest.
//
// Search is the one filter that cannot come down this far, because titles are
// ciphertext and SQLite cannot match what it cannot read. That runs against the
// in-memory index in the API layer (chat_library_index.go), which resolves a query
// to ids and then asks MediaByIDs for the page.

// MediaSort is an order the library grid can ask for.
//
// No title sort, deliberately: title_enc is ciphertext, so ORDER BY on it would
// order by nothing meaningful. Only the decrypted index could sort by title, and a
// sort menu that changed depending on whether you had typed a query would be worse
// than not offering it.
type MediaSort string

const (
	SortNewest  MediaSort = "newest"
	SortOldest  MediaSort = "oldest"
	SortRating  MediaSort = "rating"
	SortLargest MediaSort = "largest"
	// SortShuffle is a random order that holds still for one seed, so page two of a
	// shuffle is the rest of the same shuffle rather than a fresh one that repeats
	// half of page one. The client picks the seed; a new seed is a reshuffle.
	SortShuffle MediaSort = "shuffle"
	// SortForYou is best for your taste first. It is worked out from the tags in the
	// library index, not in SQL, so the API layer answers it (media_feed.go); here
	// it only has to be a name, and falls back to newest if it ever reaches a query.
	SortForYou MediaSort = "foryou"
)

// shuffleMul and shuffleMod are the shuffle's hash: a multiply into a prime field,
// then a square, because a multiply alone orders ids by a fixed stride and reads as a
// pattern rather than a shuffle. Everything stays inside int64 for ids into the
// billions, which is what lets SQLite and Go compute the same key.
const (
	shuffleMul = 1103515245
	shuffleMod = 2147483647
)

// ShuffleKey is where an id falls in the shuffle for a seed, exactly as the SQL
// ORDER BY computes it, so a searched shuffle and a listed one agree.
func ShuffleKey(id, seed int64) int64 {
	seed = ShuffleSeed(seed)
	k := (id*shuffleMul + seed) % shuffleMod
	return (k*k + seed) % shuffleMod
}

// ShuffleSeed brings a client's seed into the field.
func ShuffleSeed(seed int64) int64 {
	if seed < 0 {
		seed = -seed
	}
	return seed % shuffleMod
}

// orderBy is the ORDER BY for a sort. Every one ends in a unique column so paging
// is stable: two rows with the same rating must not be able to swap places between
// page one and page two, which is how an OFFSET walk silently repeats or skips a
// row.
func (s MediaSort) orderBy() string {
	switch s {
	case SortOldest:
		return "created_at ASC, id ASC"
	case SortRating:
		return "rating DESC, created_at DESC, id DESC"
	case SortLargest:
		return "size DESC, id DESC"
	default:
		return "created_at DESC, id DESC"
	}
}

// ParseMediaSort maps a client's sort parameter to a known order, falling back to
// newest for anything unrecognised — an unknown sort is a stale client, not a
// reason to fail the request.
func ParseMediaSort(s string) MediaSort {
	switch MediaSort(s) {
	case SortOldest:
		return SortOldest
	case SortRating:
		return SortRating
	case SortLargest:
		return SortLargest
	case SortShuffle:
		return SortShuffle
	case SortForYou:
		return SortForYou
	default:
		return SortNewest
	}
}

// order is the ORDER BY for a filter: its sort, with the seed a shuffle needs. The
// seed is an integer the server parsed, written into the clause as a number.
func (f MediaFilter) order() string {
	if f.Sort == SortShuffle {
		seed := ShuffleSeed(f.Seed)
		k := fmt.Sprintf("((id * %d + %d) %% %d)", shuffleMul, seed, shuffleMod)
		return fmt.Sprintf("((%s * %s + %d) %% %d), id", k, k, seed, shuffleMod)
	}
	return f.Sort.orderBy()
}

// MediaFilter is everything a library query can narrow on in SQL.
type MediaFilter struct {
	Kind         string // "" = every kind
	FavoriteOnly bool
	Tags         []string // every one of them must be on it; the grid's filter chips
	// MinRating keeps rows rated at least this many stars; 0 means unrated rows too.
	// The header's Filters menu offers it, because "the good ones" is a question a
	// sort by rating answers only for the first screenful.
	MinRating int
	Sort      MediaSort
	// Seed is the shuffle's, read only when Sort is SortShuffle.
	Seed int64
}

// where builds the shared WHERE clause, so the count and the page can never
// disagree about what they are counting.
func (f MediaFilter) where() (string, []any) {
	var clauses []string
	var args []any
	if f.Kind != "" {
		clauses = append(clauses, "kind = ?")
		args = append(args, f.Kind)
	}
	if f.FavoriteOnly {
		clauses = append(clauses, "favorite = 1")
	}
	if f.MinRating > 0 {
		clauses = append(clauses, "rating >= ?")
		args = append(args, f.MinRating)
	}
	for _, tag := range f.Tags {
		// EXISTS rather than a join, so a row carrying the tag twice (a manual tag the
		// AI also found) cannot appear twice in the page.
		clauses = append(clauses, `EXISTS (
			SELECT 1 FROM media_tags mt JOIN tags t ON t.id = mt.tag_id
			WHERE mt.media_id = media.id AND t.name = ?)`)
		args = append(args, tag)
	}
	if len(clauses) == 0 {
		return "", nil
	}
	return " WHERE " + strings.Join(clauses, " AND "), args
}

// placeholderList is the "?,?,?" for an IN clause over n values.
func placeholderList(n int) string {
	return strings.TrimPrefix(strings.Repeat(",?", n), ",")
}

const mediaColumns = `id, kind, sha256, size, blob_path, title_enc, notes_enc, source_enc,
	rating, favorite, duration, width, height, page_count, thumb_path,
	download_enc, gallery_enc, created_at, updated_at`

func scanMediaRows(rows *sql.Rows) ([]*MediaRow, error) {
	defer rows.Close()
	var out []*MediaRow
	for rows.Next() {
		m := &MediaRow{}
		var fav int
		if err := rows.Scan(&m.ID, &m.Kind, &m.SHA256, &m.Size, &m.BlobPath,
			&m.TitleEnc, &m.NotesEnc, &m.SourceEnc, &m.Rating, &fav,
			&m.Duration, &m.Width, &m.Height, &m.PageCount, &m.ThumbPath,
			&m.DownloadEnc, &m.GalleryEnc, &m.CreatedAt, &m.UpdatedAt); err != nil {
			return nil, err
		}
		m.Favorite = fav != 0
		out = append(out, m)
	}
	return out, rows.Err()
}

// MediaPage returns one page of the filtered library.
func (d *DB) MediaPage(ctx context.Context, f MediaFilter, limit, offset int) ([]*MediaRow, error) {
	if limit <= 0 || limit > 200 {
		limit = 50
	}
	if offset < 0 {
		offset = 0
	}
	where, args := f.where()
	args = append(args, limit, offset)
	rows, err := d.sql.QueryContext(ctx,
		`SELECT `+mediaColumns+` FROM media`+where+
			` ORDER BY `+f.order()+` LIMIT ? OFFSET ?`, args...)
	if err != nil {
		return nil, err
	}
	return scanMediaRows(rows)
}

// CountMedia is how many rows the same filter matches, for the grid's "N items"
// and for knowing whether another page exists without asking for one.
func (d *DB) CountMedia(ctx context.Context, f MediaFilter) (int, error) {
	where, args := f.where()
	var n int
	err := d.sql.QueryRowContext(ctx, `SELECT COUNT(*) FROM media`+where, args...).Scan(&n)
	return n, err
}

// MonthCount is how many rows of a filter were added in one month, "2026-12".
type MonthCount struct {
	Month string `json:"month"`
	Count int    `json:"count"`
}

// MediaMonths is a filter's rows counted by the month they were added, newest first.
//
// What the wall's month rail is drawn from. The counts are enough for a client to know
// where a month starts in a list ordered by date (they add up to an OFFSET), so it can
// jump to last March without having paged through everything since. tzMinutes is the
// reader's offset east of UTC: without it, something added late on the 31st files under
// the next month for everyone west of Greenwich.
func (d *DB) MediaMonths(ctx context.Context, f MediaFilter, tzMinutes int) ([]MonthCount, error) {
	where, args := f.where()
	args = append([]any{tzMinutes * 60}, args...)
	rows, err := d.sql.QueryContext(ctx,
		`SELECT strftime('%Y-%m', created_at + ?, 'unixepoch') AS month, COUNT(*)
			FROM media`+where+` GROUP BY month ORDER BY month DESC`, args...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	out := []MonthCount{}
	for rows.Next() {
		var m MonthCount
		if err := rows.Scan(&m.Month, &m.Count); err != nil {
			return nil, err
		}
		out = append(out, m)
	}
	return out, rows.Err()
}

// CountMediaByKind is every kind's row count in one query, for a home screen that
// wants to label its shelves without paging through them.
func (d *DB) CountMediaByKind(ctx context.Context) (map[string]int, error) {
	rows, err := d.sql.QueryContext(ctx, `SELECT kind, COUNT(*) FROM media GROUP BY kind`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	out := map[string]int{}
	for rows.Next() {
		var kind string
		var n int
		if err := rows.Scan(&kind, &n); err != nil {
			return nil, err
		}
		out[kind] = n
	}
	return out, rows.Err()
}

// TotalMediaBytes is how much the library adds up to, for Home's "stored" figure.
// Summed here rather than added up client-side from every row, which is what it cost
// before: the number is one query, and it was the last reason the dashboard needed
// the whole collection in memory.
func (d *DB) TotalMediaBytes(ctx context.Context) (int64, error) {
	var n int64
	err := d.sql.QueryRowContext(ctx, `SELECT COALESCE(SUM(size), 0) FROM media`).Scan(&n)
	return n, err
}

// CountMediaSince is how many rows were added at or after a timestamp. Home shows
// it as "N added this week", which used to be a length taken from the whole
// library sitting in the browser.
func (d *DB) CountMediaSince(ctx context.Context, since int64) (int, error) {
	var n int
	err := d.sql.QueryRowContext(ctx,
		`SELECT COUNT(*) FROM media WHERE created_at >= ?`, since).Scan(&n)
	return n, err
}

// MediaByIDs resolves full rows for specific ids, in the order given.
//
// The order matters: these ids arrive already ranked or sorted by the caller (a
// search result page), and SQLite is free to return an IN set however it likes.
// Ids with no row are skipped rather than erroring — one deleted between the index
// being built and the page being read is a stale index, not a bad request.
func (d *DB) MediaByIDs(ctx context.Context, ids []int64) ([]*MediaRow, error) {
	if len(ids) == 0 {
		return nil, nil
	}
	if len(ids) > 200 {
		return nil, fmt.Errorf("media by ids: %d ids is more than one page", len(ids))
	}
	args := make([]any, len(ids))
	for i, id := range ids {
		args[i] = id
	}
	rows, err := d.sql.QueryContext(ctx,
		`SELECT `+mediaColumns+` FROM media WHERE id IN (`+placeholderList(len(ids))+`)`, args...)
	if err != nil {
		return nil, err
	}
	found, err := scanMediaRows(rows)
	if err != nil {
		return nil, err
	}
	byID := make(map[int64]*MediaRow, len(found))
	for _, m := range found {
		byID[m.ID] = m
	}
	out := make([]*MediaRow, 0, len(ids))
	for _, id := range ids {
		if m := byID[id]; m != nil {
			out = append(out, m)
		}
	}
	return out, nil
}
