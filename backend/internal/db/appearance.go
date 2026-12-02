package db

import (
	"context"
	"database/sql"
	"errors"
)

// Appearance is the colour a user wears across OppaiLib, Launchy and Koko, and when
// it was picked (ms since 1970). The zero value — no accent, picked at 0 — is "never
// picked", which loses to any colour that was.
type Appearance struct {
	Accent   string `json:"accent"`
	PickedAt int64  `json:"at"`
}

// GetAppearance reads a user's colour. A user who never picked one has the zero
// Appearance, not an error.
func (d *DB) GetAppearance(ctx context.Context, userID int64) (Appearance, error) {
	var a Appearance
	err := d.sql.QueryRowContext(ctx,
		`SELECT accent, picked_at FROM appearance WHERE user_id = ?`, userID).Scan(&a.Accent, &a.PickedAt)
	if errors.Is(err, sql.ErrNoRows) {
		return Appearance{}, nil
	}
	return a, err
}

// OfferAppearance keeps a colour if it was picked more recently than the one on
// file, and returns whichever is on file afterwards. One statement, so two of the
// apps offering at once cannot leave the older pick in place.
func (d *DB) OfferAppearance(ctx context.Context, userID int64, offer Appearance) (Appearance, error) {
	if _, err := d.sql.ExecContext(ctx, `
		INSERT INTO appearance(user_id, accent, picked_at) VALUES(?, ?, ?)
		ON CONFLICT(user_id) DO UPDATE SET accent = excluded.accent, picked_at = excluded.picked_at
		WHERE excluded.picked_at > appearance.picked_at`,
		userID, offer.Accent, offer.PickedAt); err != nil {
		return Appearance{}, err
	}
	return d.GetAppearance(ctx, userID)
}
