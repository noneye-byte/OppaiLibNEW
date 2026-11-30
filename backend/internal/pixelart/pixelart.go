// Package pixelart makes a picture pixel art: shrunk to a grid of flat cells, held to
// a palette if asked, and put back at its size with nearest-neighbour — or kept at one
// pixel a cell, which is the size a sprite sheet wants it.
//
// It used to be Forge's sd-pixel extension that did this, inside the run. That made
// pixel art a thing only Forge could draw, and the first run of it a setting changed
// in Forge's options and a restart of Forge before anything came back. sd-pixel ran
// last, on the finished picture, so doing it here once the picture is back is the same
// picture, from any generator, and it can be done to a picture already in the gallery.
//
// The grid is sd-pixel's: int(width/size) × int(height/size) cells, a cell placed as a
// nearest-neighbour enlargement places it. Everything after it reads that grid back
// off the picture's size — the cutout's cells (web's pixel-grid.ts) and a clip's cut
// (matte/grid.go) — so it must not drift from it.
package pixelart

import (
	"bytes"
	"errors"
	"image"
	"image/color"
	"image/png"
	"sort"

	_ "image/jpeg" // a gallery picture can be a JPEG
	_ "golang.org/x/image/webp"
)

// MaxSize and MaxPalette are the ends of the controls: sd-pixel's own sliders'.
const (
	MaxSize    = 32
	MaxPalette = 256
)

// Options is how a picture is made pixel art.
type Options struct {
	// Size is the side of a cell, in the picture's pixels; under 2 is off.
	Size int
	// Palette is how many colours the picture is held to; under 2 leaves them be.
	Palette int
	// Crisp takes each cell's most common colour instead of its average: flat areas
	// stay flat and an edge does not come out as a muddy blend of both sides, at the
	// cost of a line thinner than a cell, which the average keeps as a darker cell.
	Crisp bool
	// Cells keeps it at one pixel a cell instead of blowing it back up.
	Cells bool
}

// Active says whether there is anything to do.
func (o Options) Active() bool { return o.Size > 1 }

// clamped is o held to the controls' ends.
func (o Options) clamped() Options {
	o.Size = min(max(o.Size, 0), MaxSize)
	o.Palette = min(max(o.Palette, 0), MaxPalette)
	return o
}

// Grid is the cells a width×height picture is shrunk to with cells of side size.
func Grid(width, height, size int) (cols, rows int) {
	if size < 1 {
		size = 1
	}
	return max(1, width/size), max(1, height/size)
}

// CellOf is the cell of each of n pixels across a side of cells cells: where a
// nearest-neighbour enlargement from cells to n takes each pixel from.
func CellOf(n, cells int) []int {
	out := make([]int, n)
	for x := range out {
		out[x] = min(cells-1, int((float64(x)+0.5)*float64(cells)/float64(n)))
	}
	return out
}

// ErrTooLarge is a picture past what is worth holding in memory to work on.
var ErrTooLarge = errors.New("the picture is larger than 8192 pixels on a side")

// maxSide bounds a picture's side, as the cutout's does (api/matte.go).
const maxSide = 8192

// PNG makes encoded picture data pixel art, as a PNG. A picture with nothing to do is
// still re-encoded, so the caller has one kind of answer.
func PNG(data []byte, o Options) ([]byte, int, int, error) {
	src, _, err := image.Decode(bytes.NewReader(data))
	if err != nil {
		return nil, 0, 0, err
	}
	if b := src.Bounds(); b.Dx() > maxSide || b.Dy() > maxSide {
		return nil, 0, 0, ErrTooLarge
	}
	out := Pixelate(src, o)
	var buf bytes.Buffer
	if err := png.Encode(&buf, out); err != nil {
		return nil, 0, 0, err
	}
	return buf.Bytes(), out.Bounds().Dx(), out.Bounds().Dy(), nil
}

// Pixelate makes src pixel art.
func Pixelate(src image.Image, o Options) *image.NRGBA {
	o = o.clamped()
	b := src.Bounds()
	w, h := b.Dx(), b.Dy()
	if !o.Active() || w == 0 || h == 0 {
		out := image.NewNRGBA(image.Rect(0, 0, w, h))
		for y := 0; y < h; y++ {
			for x := 0; x < w; x++ {
				out.Set(x, y, src.At(b.Min.X+x, b.Min.Y+y))
			}
		}
		return out
	}
	cols, rows := Grid(w, h, o.Size)
	cells := readCells(src, cols, rows, o.Crisp)
	if o.Palette > 1 {
		holdToPalette(cells, o.Palette)
	}
	if o.Cells {
		out := image.NewNRGBA(image.Rect(0, 0, cols, rows))
		for i, c := range cells {
			out.SetNRGBA(i%cols, i/cols, c)
		}
		return out
	}
	out := image.NewNRGBA(image.Rect(0, 0, w, h))
	colOf, rowOf := CellOf(w, cols), CellOf(h, rows)
	for y := 0; y < h; y++ {
		row := rowOf[y] * cols
		for x := 0; x < w; x++ {
			c := cells[row+colOf[x]]
			i := out.PixOffset(x, y)
			out.Pix[i], out.Pix[i+1], out.Pix[i+2], out.Pix[i+3] = c.R, c.G, c.B, c.A
		}
	}
	return out
}

// cellSum is what one cell's pixels add up to.
type cellSum struct {
	r, g, b, a float64 // colour weighted by alpha, and alpha
	n          int
	bins       map[uint16]*binSum // crisp only: colour by 4-bit-a-channel bin
}

type binSum struct {
	r, g, b float64
	weight  float64
}

// readCells is each cell's one colour, row by row. A cell is all there or not at all,
// by whether at least half of it was — no pixel-art sprite has a cell that is partly
// there, and a cutout's soft edge would otherwise come out as a ring of faint cells.
func readCells(src image.Image, cols, rows int, crisp bool) []color.NRGBA {
	b := src.Bounds()
	w, h := b.Dx(), b.Dy()
	colOf, rowOf := CellOf(w, cols), CellOf(h, rows)
	sums := make([]cellSum, cols*rows)
	nrgba, _ := src.(*image.NRGBA)
	for y := 0; y < h; y++ {
		row := rowOf[y] * cols
		for x := 0; x < w; x++ {
			var r, g, bl, a float64
			if nrgba != nil {
				i := nrgba.PixOffset(b.Min.X+x, b.Min.Y+y)
				p := nrgba.Pix[i : i+4 : i+4]
				r, g, bl, a = float64(p[0]), float64(p[1]), float64(p[2]), float64(p[3])
			} else {
				c := color.NRGBAModel.Convert(src.At(b.Min.X+x, b.Min.Y+y)).(color.NRGBA)
				r, g, bl, a = float64(c.R), float64(c.G), float64(c.B), float64(c.A)
			}
			s := &sums[row+colOf[x]]
			s.n++
			s.a += a
			if a == 0 {
				continue
			}
			s.r += r * a
			s.g += g * a
			s.b += bl * a
			if crisp {
				if s.bins == nil {
					s.bins = map[uint16]*binSum{}
				}
				key := uint16(int(r)>>4<<8 | int(g)>>4<<4 | int(bl)>>4)
				bin := s.bins[key]
				if bin == nil {
					bin = &binSum{}
					s.bins[key] = bin
				}
				bin.r += r * a
				bin.g += g * a
				bin.b += bl * a
				bin.weight += a
			}
		}
	}
	out := make([]color.NRGBA, len(sums))
	for i := range sums {
		s := &sums[i]
		if s.n == 0 || s.a < 128*float64(s.n) {
			continue // left clear
		}
		r, g, bl, weight := s.r, s.g, s.b, s.a
		if crisp && len(s.bins) > 0 {
			best := mostCommon(s.bins)
			r, g, bl, weight = best.r, best.g, best.b, best.weight
		}
		out[i] = color.NRGBA{R: channel(r / weight), G: channel(g / weight), B: channel(bl / weight), A: 255}
		s.bins = nil
	}
	return out
}

// mostCommon is the bin with the most of a cell in it, ties to the lowest key so the
// same picture always comes out the same.
func mostCommon(bins map[uint16]*binSum) *binSum {
	var best *binSum
	var bestKey uint16
	for k, b := range bins {
		if best == nil || b.weight > best.weight || (b.weight == best.weight && k < bestKey) {
			best, bestKey = b, k
		}
	}
	return best
}

func channel(v float64) uint8 {
	if v <= 0 {
		return 0
	}
	if v >= 255 {
		return 255
	}
	return uint8(v + 0.5)
}

// ── the palette ─────────────────────────────────────────────────────────────

// swatch is one distinct colour among the cells and how many cells have it.
type swatch struct {
	c     [3]float64
	count float64
}

// holdToPalette puts every cell that is there on the nearest of at most k colours,
// chosen by median cut over the cells' colours and settled by a few rounds of k-means.
// Median cut alone gives a small but vivid patch — her eyes — no colour of its own;
// the rounds after it move each colour to the middle of the cells it took.
func holdToPalette(cells []color.NRGBA, k int) {
	counts := map[[3]uint8]float64{}
	for _, c := range cells {
		if c.A != 0 {
			counts[[3]uint8{c.R, c.G, c.B}]++
		}
	}
	if len(counts) <= k {
		return // already within it
	}
	swatches := make([]swatch, 0, len(counts))
	for c, n := range counts {
		swatches = append(swatches, swatch{c: [3]float64{float64(c[0]), float64(c[1]), float64(c[2])}, count: n})
	}
	// Map order is random; sorted, the same picture always gets the same palette.
	sort.Slice(swatches, func(i, j int) bool {
		a, b := swatches[i].c, swatches[j].c
		if a[0] != b[0] {
			return a[0] < b[0]
		}
		if a[1] != b[1] {
			return a[1] < b[1]
		}
		return a[2] < b[2]
	})
	palette := medianCut(swatches, k)
	for range 4 {
		var sum [][4]float64 = make([][4]float64, len(palette))
		for _, s := range swatches {
			p := nearest(palette, s.c)
			sum[p][0] += s.c[0] * s.count
			sum[p][1] += s.c[1] * s.count
			sum[p][2] += s.c[2] * s.count
			sum[p][3] += s.count
		}
		for i := range palette {
			if sum[i][3] > 0 {
				palette[i] = [3]float64{sum[i][0] / sum[i][3], sum[i][1] / sum[i][3], sum[i][2] / sum[i][3]}
			}
		}
	}
	mapped := map[[3]uint8]color.NRGBA{}
	for i, c := range cells {
		if c.A == 0 {
			continue
		}
		key := [3]uint8{c.R, c.G, c.B}
		m, ok := mapped[key]
		if !ok {
			p := palette[nearest(palette, [3]float64{float64(c.R), float64(c.G), float64(c.B)})]
			m = color.NRGBA{R: channel(p[0]), G: channel(p[1]), B: channel(p[2]), A: 255}
			mapped[key] = m
		}
		cells[i] = m
	}
}

// nearest is the palette colour closest to c, by a weighting of the channels that
// follows how much each one shows (green most, blue least).
func nearest(palette [][3]float64, c [3]float64) int {
	best, bestD := 0, -1.0
	for i, p := range palette {
		dr, dg, db := c[0]-p[0], c[1]-p[1], c[2]-p[2]
		d := 3*dr*dr + 4*dg*dg + 2*db*db
		if bestD < 0 || d < bestD {
			best, bestD = i, d
		}
	}
	return best
}

// medianCut splits the swatches into at most k boxes, each time halving the box that
// spans the widest range of one channel, at the cell-weighted median of that channel,
// and gives each box's weighted mean.
func medianCut(swatches []swatch, k int) [][3]float64 {
	boxes := [][]swatch{swatches}
	for len(boxes) < k {
		pick, axis, widest := -1, 0, 0.0
		for i, box := range boxes {
			if len(box) < 2 {
				continue
			}
			for ax := 0; ax < 3; ax++ {
				lo, hi := box[0].c[ax], box[0].c[ax]
				for _, s := range box[1:] {
					lo, hi = min(lo, s.c[ax]), max(hi, s.c[ax])
				}
				if hi-lo > widest {
					pick, axis, widest = i, ax, hi-lo
				}
			}
		}
		if pick < 0 {
			break
		}
		box := boxes[pick]
		sort.SliceStable(box, func(i, j int) bool { return box[i].c[axis] < box[j].c[axis] })
		var total float64
		for _, s := range box {
			total += s.count
		}
		cut, run := 1, 0.0
		for i, s := range box {
			run += s.count
			if run >= total/2 {
				cut = i + 1
				break
			}
		}
		cut = min(max(cut, 1), len(box)-1)
		boxes[pick] = box[:cut]
		boxes = append(boxes, box[cut:])
	}
	out := make([][3]float64, 0, len(boxes))
	for _, box := range boxes {
		var r, g, b, n float64
		for _, s := range box {
			r += s.c[0] * s.count
			g += s.c[1] * s.count
			b += s.c[2] * s.count
			n += s.count
		}
		if n > 0 {
			out = append(out, [3]float64{r / n, g / n, b / n})
		}
	}
	return out
}
