package imagegen

import (
	"fmt"

	"github.com/youruser/oppailib/internal/pixelart"
)

// Pixel-art pictures.
//
// A run can ask for its pictures as pixel art: shrunk to a grid of flat cells, held to
// a palette, and blown back up to their size, so the rest of the studio — the cutout,
// the reference square, a clip's start frame — takes them as any other picture.
//
// That used to be Forge's sd-pixel extension, inside the run. The Extras API could not
// drive it (every non-builtin postprocessing script is handed None for its controls),
// so it went in by Forge's "Enable Postprocessing operations in txt2img and img2img"
// setting, which Forge reads only when it starts: the first pixel-art run of every
// install changed Forge's settings and stopped to ask for a restart, and none of it
// worked on ComfyUI or InvokeAI. It ran last, on the finished picture, so the same is
// done here once the pictures are back (internal/pixelart), from any generator.

// Pixel makes a picture pixel art.
type Pixel struct {
	// Size is the side of a cell, in the picture's pixels; under 2 is off.
	Size int
	// Palette is how many colours the picture is held to; under 2 leaves them be.
	Palette int
	// Crisp takes each cell's commonest colour rather than its average.
	Crisp bool
}

// Active says whether the picture is to be made pixel art.
func (p Pixel) Active() bool { return p.Size > 1 }

// MaxPixelSize and MaxPixelPalette are the controls' ends.
const (
	MaxPixelSize    = pixelart.MaxSize
	MaxPixelPalette = pixelart.MaxPalette
)

// apply makes every picture of a finished run pixel art, kept at its size. It takes the
// run's own answer, error and all, so a generator's return can be handed straight in.
func (p Pixel) apply(res *GenerateResult, err error) (*GenerateResult, error) {
	if err != nil || res == nil || !p.Active() {
		return res, err
	}
	for i, data := range res.Images {
		out, _, _, err := pixelart.PNG(data, pixelart.Options{Size: p.Size, Palette: p.Palette, Crisp: p.Crisp})
		if err != nil {
			return nil, fmt.Errorf("making the picture pixel art: %w", err)
		}
		res.Images[i] = out
	}
	return res, nil
}
