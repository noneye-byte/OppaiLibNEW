package pixelart

import (
	"bytes"
	"image"
	"image/color"
	"image/png"
	"testing"
)

// halves is a w×h picture, left half one colour and right half another.
func halves(w, h int, left, right color.NRGBA) *image.NRGBA {
	img := image.NewNRGBA(image.Rect(0, 0, w, h))
	for y := 0; y < h; y++ {
		for x := 0; x < w; x++ {
			if x < w/2 {
				img.SetNRGBA(x, y, left)
			} else {
				img.SetNRGBA(x, y, right)
			}
		}
	}
	return img
}

var (
	red  = color.NRGBA{R: 220, G: 30, B: 30, A: 255}
	blue = color.NRGBA{R: 20, G: 40, B: 200, A: 255}
)

func TestEveryCellIsOneFlatColourAndThePictureKeepsItsSize(t *testing.T) {
	src := image.NewNRGBA(image.Rect(0, 0, 37, 21))
	for y := 0; y < 21; y++ {
		for x := 0; x < 37; x++ {
			src.SetNRGBA(x, y, color.NRGBA{R: uint8(x * 7), G: uint8(y * 11), B: uint8((x + y) * 3), A: 255})
		}
	}
	out := Pixelate(src, Options{Size: 4})
	if out.Bounds().Dx() != 37 || out.Bounds().Dy() != 21 {
		t.Fatalf("size = %v", out.Bounds())
	}
	cols, rows := Grid(37, 21, 4)
	colOf, rowOf := CellOf(37, cols), CellOf(21, rows)
	first := map[int]color.NRGBA{}
	for y := 0; y < 21; y++ {
		for x := 0; x < 37; x++ {
			cell := rowOf[y]*cols + colOf[x]
			c := out.NRGBAAt(x, y)
			if f, ok := first[cell]; ok && f != c {
				t.Fatalf("cell %d holds %v and %v", cell, f, c)
			}
			first[cell] = c
		}
	}
	if len(first) != cols*rows {
		t.Fatalf("%d cells drawn, grid is %d", len(first), cols*rows)
	}
}

// The grid is the one sd-pixel drew, which the cutout and a clip's cut read back off
// the picture's size: int(width/size) across.
func TestTheGridIsWholeCellsRoundedDownAsSdPixelCutIt(t *testing.T) {
	if c, r := Grid(1000, 1500, 8); c != 125 || r != 187 {
		t.Fatalf("grid = %d×%d", c, r)
	}
	if c, r := Grid(3, 3, 8); c != 1 || r != 1 {
		t.Fatalf("a picture smaller than a cell is one cell, got %d×%d", c, r)
	}
}

func TestCellsKeepsOnePixelACell(t *testing.T) {
	out := Pixelate(halves(64, 32, red, blue), Options{Size: 8, Cells: true})
	if out.Bounds().Dx() != 8 || out.Bounds().Dy() != 4 {
		t.Fatalf("size = %v", out.Bounds())
	}
	if out.NRGBAAt(0, 0) != red || out.NRGBAAt(7, 3) != blue {
		t.Fatalf("corners = %v %v", out.NRGBAAt(0, 0), out.NRGBAAt(7, 3))
	}
}

// A cell across an edge: the average mixes both sides, crisp takes the side with more.
func TestCrispTakesACellsCommonestColourWhereTheAverageMixesThem(t *testing.T) {
	// Two cells of 8: the second is five columns of red and three of blue.
	src := image.NewNRGBA(image.Rect(0, 0, 16, 8))
	for y := 0; y < 8; y++ {
		for x := 0; x < 16; x++ {
			c := red
			if x >= 13 {
				c = blue
			}
			src.SetNRGBA(x, y, c)
		}
	}
	avg := Pixelate(src, Options{Size: 8, Cells: true}).NRGBAAt(1, 0)
	crisp := Pixelate(src, Options{Size: 8, Cells: true, Crisp: true}).NRGBAAt(1, 0)
	if crisp != red {
		t.Fatalf("crisp = %v, want the cell's commonest colour %v", crisp, red)
	}
	if avg == red || avg == blue {
		t.Fatalf("average = %v, want a mix", avg)
	}
}

func TestAPaletteHoldsThePictureToThatManyColours(t *testing.T) {
	src := image.NewNRGBA(image.Rect(0, 0, 128, 128))
	for y := 0; y < 128; y++ {
		for x := 0; x < 128; x++ {
			src.SetNRGBA(x, y, color.NRGBA{R: uint8(x * 2), G: uint8(y * 2), B: uint8(255 - x), A: 255})
		}
	}
	for _, k := range []int{2, 16, 64} {
		out := Pixelate(src, Options{Size: 2, Palette: k})
		seen := map[color.NRGBA]bool{}
		for i := 0; i < len(out.Pix); i += 4 {
			seen[color.NRGBA{R: out.Pix[i], G: out.Pix[i+1], B: out.Pix[i+2], A: out.Pix[i+3]}] = true
		}
		if len(seen) > k || len(seen) < k/2 {
			t.Fatalf("palette %d: %d colours", k, len(seen))
		}
	}
}

// Her eyes are a few cells of a colour nothing else has; median cut alone folds them
// into the skin around them.
func TestASmallVividPatchKeepsAColourOfItsOwn(t *testing.T) {
	src := image.NewNRGBA(image.Rect(0, 0, 64, 64))
	for y := 0; y < 64; y++ {
		for x := 0; x < 64; x++ {
			c := color.NRGBA{R: uint8(200 + x%16), G: uint8(170 + y%16), B: 150, A: 255}
			if x >= 30 && x < 34 && y >= 30 && y < 34 {
				c = color.NRGBA{R: 230, G: 0, B: 20, A: 255}
			}
			src.SetNRGBA(x, y, c)
		}
	}
	out := Pixelate(src, Options{Size: 2, Palette: 4, Cells: true})
	eye := out.NRGBAAt(16, 16)
	if eye.G > 60 {
		t.Fatalf("the red patch came out %v", eye)
	}
}

// A cutout's soft edge is not pixel art: each cell is her or clear.
func TestACellIsThereOrClearByHalfItsAlpha(t *testing.T) {
	src := image.NewNRGBA(image.Rect(0, 0, 16, 8))
	for y := 0; y < 8; y++ {
		for x := 0; x < 16; x++ {
			a := uint8(255)
			if x >= 8 {
				a = 90 // a feathered edge, under half
			}
			src.SetNRGBA(x, y, color.NRGBA{R: 200, G: 100, B: 50, A: a})
		}
	}
	out := Pixelate(src, Options{Size: 8, Cells: true})
	if out.NRGBAAt(0, 0).A != 255 || out.NRGBAAt(1, 0).A != 0 {
		t.Fatalf("alphas = %d %d", out.NRGBAAt(0, 0).A, out.NRGBAAt(1, 0).A)
	}
	// And a kept cell's colour is not darkened by the clear pixels in it.
	if c := out.NRGBAAt(0, 0); c.R != 200 || c.G != 100 || c.B != 50 {
		t.Fatalf("colour = %v", c)
	}
}

func TestPNGRoundTripsAndSaysTheSize(t *testing.T) {
	var buf bytes.Buffer
	if err := png.Encode(&buf, halves(40, 24, red, blue)); err != nil {
		t.Fatal(err)
	}
	data, w, h, err := PNG(buf.Bytes(), Options{Size: 4, Cells: true})
	if err != nil {
		t.Fatal(err)
	}
	if w != 10 || h != 6 {
		t.Fatalf("size = %d×%d", w, h)
	}
	img, err := png.Decode(bytes.NewReader(data))
	if err != nil || img.Bounds().Dx() != 10 {
		t.Fatalf("decode: %v %v", err, img)
	}
}

func TestTheSamePictureAlwaysComesOutTheSame(t *testing.T) {
	src := image.NewNRGBA(image.Rect(0, 0, 96, 96))
	for y := 0; y < 96; y++ {
		for x := 0; x < 96; x++ {
			src.SetNRGBA(x, y, color.NRGBA{R: uint8(x * 3), G: uint8(x * y), B: uint8(y * 5), A: 255})
		}
	}
	a := Pixelate(src, Options{Size: 3, Palette: 16, Crisp: true})
	b := Pixelate(src, Options{Size: 3, Palette: 16, Crisp: true})
	if !bytes.Equal(a.Pix, b.Pix) {
		t.Fatal("two runs differ")
	}
}
