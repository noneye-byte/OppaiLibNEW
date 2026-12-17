// Package imagegen drives a local image-generation server. Three API dialects are
// spoken: the Automatic1111 / Forge / SD.Next one (/sdapi/v1, see a1111.go), InvokeAI's
// queue-and-graph one (/api/v1 + /api/v2, see invokeai.go) and ComfyUI's, for which the
// graphs are built here (comfy_images.go). Which dialect a given base URL speaks is
// detected automatically, so the Settings screen stays a single URL field.
//
// The package is deliberately thin: it talks to the generator, decodes the images it
// returns, and knows nothing about the library. Storage, encryption and the "don't
// save unless asked" rule all live in the api layer.
//
// The generator runs on the user's own network (its base URL is a setting). Nothing
// here reaches a cloud service, in keeping with the project's no-telemetry design.
package imagegen

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"image"
	_ "image/gif"
	_ "image/jpeg"
	_ "image/png"
	"io"
	"net/http"
	"strings"
	"sync"
	"time"
)

// Kind is the API dialect a generator speaks.
type Kind string

const (
	KindA1111    Kind = "a1111"
	KindInvokeAI Kind = "invokeai"
	KindComfy    Kind = "comfyui"
)

// How long a positive detection is trusted before the URL is probed again. Short
// enough that swapping the software behind an unchanged URL is picked up without a
// restart, long enough that a busy screen doesn't probe on every request.
const kindTTL = 5 * time.Minute

type kindEntry struct {
	kind Kind
	at   time.Time
}

type boolEntry struct {
	value bool
	// route is what was found, for a probe that finds a path rather than a yes.
	route string
	at    time.Time
}

// Client is a stateless caller of a generator API. The base URL is passed per call
// rather than baked in, so it can change at runtime from the Settings screen without
// rebuilding the client. The only state is the detection cache.
type Client struct {
	hc *http.Client

	mu        sync.Mutex
	kinds     map[string]kindEntry
	detailers map[string]boolEntry
	coverMiss map[string]time.Time

	// ModelsDir reports Automatic1111's models folder as this process sees it, ""
	// when none is mounted. A func because it is a live setting. See a1111_models.go.
	ModelsDir func() string
	// ComfyDirs reports ComfyUI's folders, for when it is the picture generator too.
	// A func for the same reason. See model_home.go.
	ComfyDirs func() ComfyFolders
	// HashCachePath is where the hashes of that folder's files are remembered.
	HashCachePath string
	fileFacts     *factsCache

	fileHashes    *fileHashes
	installs      *a1111Jobs
	comfyInstalls *a1111Jobs
	transfers     modelTransfers
}

// New returns a Client. Generation is slow (tens of seconds on CPU), so the timeout
// is generous; listing models is quick and bounded by the caller's context.
func New() *Client {
	return &Client{
		hc:        &http.Client{Timeout: 10 * time.Minute},
		kinds:     make(map[string]kindEntry),
		detailers: make(map[string]boolEntry),
		coverMiss: make(map[string]time.Time),
	}
}

// Model is one checkpoint the generator can load. Title is the stable selector value
// handed back on generate (A1111's checkpoint title, InvokeAI's model key); the rest
// is for display.
type Model struct {
	Title string `json:"title"`
	// Key is the model's record: InvokeAI's key (the same as Title there), A1111's
	// path under its models folder. The catalogue's links are kept by it.
	Key      string         `json:"key,omitempty"`
	Name     string         `json:"model_name"`
	Hash     string         `json:"hash,omitempty"`
	// Base is the finest name for what it is built on ("Illustrious", "Anima"), which
	// is what the picker sorts by; Family is the architecture ("sdxl", "anima").
	Base     string         `json:"base,omitempty"`
	Family   string         `json:"family,omitempty"`
	// Variant tells files of one family apart where it matters (forge_status.go), and
	// Bundled says the file carries its own text encoder and VAE.
	Variant  string         `json:"variant,omitempty"`
	Bundled  bool           `json:"bundled,omitempty"`
	Defaults *ModelDefaults `json:"defaults,omitempty"`
}

// ModelDefaults are the generation settings the generator recommends for a model
// (InvokeAI stores these per model). Zero fields mean "no opinion"; the UI applies
// them when the model is picked, and the user can still override everything.
type ModelDefaults struct {
	Steps        int     `json:"steps,omitempty"`
	CfgScale     float64 `json:"cfgScale,omitempty"`
	CfgRescale   float64 `json:"cfgRescale,omitempty"`
	Scheduler    string  `json:"scheduler,omitempty"`
	Width        int     `json:"width,omitempty"`
	Height       int     `json:"height,omitempty"`
	Vae          string  `json:"vae,omitempty"`
	VaePrecision string  `json:"vaePrecision,omitempty"`
	// Schedule and Shift are Forge's: the noise schedule Scheduler (which here names
	// the sampler, as InvokeAI's field does) runs on, and a family's shift or distilled
	// CFG. See families.go.
	Schedule string  `json:"schedule,omitempty"`
	Shift    float64 `json:"shift,omitempty"`
	// Weight is a LoRA's recommended strength (InvokeAI stores just this for LoRAs).
	Weight float64 `json:"weight,omitempty"`

	// The rest is kept by OppaiLib rather than the generator (db.ModelDefaults):
	// neither backend has a field for them. Positive is a checkpoint's quality
	// prefix; Negative is added to the negative prompt for either kind; the weight
	// range is the span a LoRA's card says it works in.
	Positive  string  `json:"positive,omitempty"`
	Negative  string  `json:"negative,omitempty"`
	ClipSkip  int     `json:"clipSkip,omitempty"`
	WeightMin float64 `json:"weightMin,omitempty"`
	WeightMax float64 `json:"weightMax,omitempty"`
}

// Vae is one standalone VAE the generator can decode with. Key is the selector value
// handed back on generate; Base says which model family it belongs to.
type Vae struct {
	Key  string `json:"key"`
	Name string `json:"name"`
	Base string `json:"base,omitempty"`
}

// Template is a reusable prompt scaffold (InvokeAI calls them style presets, A1111
// calls them styles). Prompt may contain a "{prompt}" placeholder; clients splice the
// user's text in before generating, so the server never needs to know about them.
type Template struct {
	ID             string `json:"id"`
	Name           string `json:"name"`
	Prompt         string `json:"prompt"`
	NegativePrompt string `json:"negativePrompt"`
	// BuiltIn marks presets that ship with the generator rather than ones the user
	// authored. InvokeAI tags each style preset with a "type": "user" presets are
	// the user's own; anything else ("default", "project") is built-in. Clients
	// hide built-ins by default so the list shows what the user actually made.
	BuiltIn bool `json:"builtIn"`
}

// Lora is one LoRA network. Name is the selector value handed back on generate;
// Alias is a friendlier display label when set.
type Lora struct {
	Name           string   `json:"name"`
	Key            string   `json:"key,omitempty"`
	Alias          string   `json:"alias,omitempty"`
	Path           string   `json:"path,omitempty"`
	Hash           string   `json:"hash,omitempty"`
	Base           string   `json:"base,omitempty"`
	Family         string   `json:"family,omitempty"`
	Weight         float64  `json:"weight,omitempty"`
	TriggerPhrases []string `json:"triggerPhrases,omitempty"`
	// Negative is what the LoRA's recommended settings add to the negative prompt
	// while it is on, and the range the weight it works at.
	Negative  string  `json:"negative,omitempty"`
	WeightMin float64 `json:"weightMin,omitempty"`
	WeightMax float64 `json:"weightMax,omitempty"`
	// CategoryKey is the studio's category the LoRA is filed under (one of
	// db.LoraCategoryKeys), "" for none. OppaiLib keeps it; neither generator has
	// the idea. Not "category": that was a number until 0.67, and a phone on the
	// old app would fail to read the whole status over it.
	CategoryKey string `json:"categoryKey,omitempty"`
}

// ModelDetail is the full editable record for one model or LoRA, as InvokeAI's
// model manager shows it. Key is the stable identifier the update call wants back.
type ModelDetail struct {
	Key            string         `json:"key"`
	Name           string         `json:"name"`
	Base           string         `json:"base,omitempty"`
	Type           string         `json:"type"`
	Description    string         `json:"description,omitempty"`
	TriggerPhrases []string       `json:"triggerPhrases"`
	Defaults       *ModelDefaults `json:"defaults,omitempty"`
}

// ModelChanges is a partial edit to a model record. Nil fields are left unchanged;
// a non-nil Defaults replaces the whole recommended-settings blob (matching how
// InvokeAI's own UI writes it).
type ModelChanges struct {
	Name           *string        `json:"name"`
	Description    *string        `json:"description"`
	TriggerPhrases *[]string      `json:"triggerPhrases"`
	Defaults       *ModelDefaults `json:"defaults"`
	// Base is the catalogue's base model. A1111's card records the family; InvokeAI
	// works it out from the file and does not take it.
	Base *string `json:"base,omitempty"`
}

// Board is one InvokeAI gallery board. The pseudo-id "none" stands for the
// uncategorized pile, mirroring InvokeAI's own API.
type Board struct {
	ID    string `json:"id"`
	Name  string `json:"name"`
	Count int    `json:"count"`
	// Cover is the name of the picture the board's card shows (a gallery image name),
	// "" for an empty board. InvokeAI keeps one per board; the server's own gallery
	// keeps a chosen one or shows the newest.
	Cover string `json:"cover,omitempty"`
}

// GalleryImage is one image in the studio's gallery: InvokeAI's, or the one the
// server keeps for A1111 (api/gen_gallery.go).
type GalleryImage struct {
	Name    string `json:"name"`
	Width   int    `json:"width,omitempty"`
	Height  int    `json:"height,omitempty"`
	Created string `json:"created,omitempty"`
	// Label is how to show a picture whose name is only an id; Size is its file's
	// bytes. InvokeAI's names read as they are and it reports no size.
	Label string `json:"label,omitempty"`
	Size  int64  `json:"size,omitempty"`
	// Kind is "video" for a clip from the Video studio (OppaiLib's own gallery only),
	// and Tile says it has a still to show; a clip without one is drawn as a film.
	Kind string `json:"kind,omitempty"`
	Tile bool   `json:"tile,omitempty"`
	// Upscaled says it was enlarged from another (OppaiLib's own gallery only).
	Upscaled bool `json:"upscaled,omitempty"`
	// Versions is how many versions an original listed for its stack has; Source is
	// the original a version was made from, and Derived how (OppaiLib's own gallery
	// only — see db/gen_stacks.go).
	Versions int    `json:"versions,omitempty"`
	Source   string `json:"source,omitempty"`
	Derived  string `json:"derived,omitempty"`
}

// GalleryPage is one page of a board's images, newest first.
type GalleryPage struct {
	Items []GalleryImage `json:"items"`
	Total int            `json:"total"`
}

// InstallJob is one model download InvokeAI is running (or has finished).
type InstallJob struct {
	ID         int64  `json:"id"`
	Status     string `json:"status"` // waiting | downloading | running | completed | error | cancelled
	Source     string `json:"source"`
	Error      string `json:"error,omitempty"`
	Bytes      int64  `json:"bytes,omitempty"`
	TotalBytes int64  `json:"totalBytes,omitempty"`
	// ModelKey is the record InvokeAI registered, set once the job is completed. It
	// is what lets the catalogue's cover and description be applied to the right
	// model without guessing from the filename.
	ModelKey string `json:"modelKey,omitempty"`
	// Files is what an archive of detectors unpacked to, file names in the detector
	// folder; ModelKey is the first of them.
	Files []string `json:"files,omitempty"`
}

// ModelRecord is one installed model as InvokeAI holds it, of any type. Hash is
// InvokeAI's "blake3:…" file hash, which Civitai also publishes for every file, so
// the two catalogues can be matched without a download URL having been kept.
type ModelRecord struct {
	Key         string `json:"key"`
	Name        string `json:"name"`
	Type        string `json:"type"`
	Base        string `json:"base,omitempty"`
	Hash        string `json:"hash,omitempty"`
	Description string `json:"description,omitempty"`
	HasCover    bool   `json:"hasCover"`
}

// LoraWeight is one LoRA to apply to a generation, by selector name.
type LoraWeight struct {
	Name   string
	Weight float64
}

// ImageMetadata is the portable subset of generation metadata stored alongside an
// InvokeAI gallery image. It deliberately mirrors the controls shared by both of our
// backends so the web app can copy it, load it back into the form, or encode it into a
// PNG for another service without depending on InvokeAI's private JSON shape.
type ImageMetadata struct {
	Prompt         string              `json:"prompt"`
	NegativePrompt string              `json:"negativePrompt"`
	Model          string              `json:"model"`
	ModelHash      string              `json:"modelHash,omitempty"`
	VAE            string              `json:"vae,omitempty"`
	Sampler        string              `json:"sampler"`
	Seed           int64               `json:"seed"`
	Steps          int                 `json:"steps"`
	CfgScale       float64             `json:"cfgScale"`
	CfgRescale     float64             `json:"cfgRescale"`
	ClipSkip       int                 `json:"clipSkip"`
	Width          int                 `json:"width"`
	Height         int                 `json:"height"`
	SeamlessX      bool                `json:"seamlessX"`
	SeamlessY      bool                `json:"seamlessY"`
	CPUNoise       bool                `json:"cpuNoise"`
	Loras          []ImageMetadataLora `json:"loras"`
	Backend        string              `json:"backend"`
}

type ImageMetadataLora struct {
	Name   string  `json:"name"`
	Hash   string  `json:"hash,omitempty"`
	Weight float64 `json:"weight"`
}

// GenerateRequest is one txt2img job. Zero values are filled with sane defaults by
// the API layer before this is called, so the generator never sees a 0×0 image.
type GenerateRequest struct {
	Prompt         string
	NegativePrompt string
	Checkpoint     string // Model.Title; empty leaves the choice to the backend
	VAE            string // Vae.Key (or name); empty means the model's own VAE
	Sampler        string
	Steps          int
	Width          int
	Height         int
	CfgScale       float64
	CfgRescale     float64
	ClipSkip       int
	SeamlessX      bool
	SeamlessY      bool
	VAEPrecision   string // fp32 (safe default) or fp16
	CPUNoise       bool
	Board          string // InvokeAI board id; empty/"none" means uncategorized
	Seed           int64  // -1 for random
	Count          int    // how many images to produce
	Loras          []LoraWeight
	Detailer       Detailer
	// InitImage makes the job an img2img: the picture is started from these bytes
	// rather than from noise, and Denoise says how far it may move away from them
	// (0 keeps it, 1 ignores it). This is how Libby redoes the picture she just sent
	// with one thing changed and still sends the same woman in the same room — a new
	// txt2img on the same seed changes everything the prompt did not pin down.
	InitImage []byte
	Denoise   float64
	// Mask, with InitImage, repaints only the white of it and keeps the rest pixel
	// for pixel: the studio's paint-to-fix. The masked area is drawn at the full
	// output size and pasted back, so a small face gets a whole canvas of detail.
	// Automatic1111 only; InvokeAI fails with ErrInpaintUnsupported.
	Mask     []byte
	MaskBlur int
	// DetailOnly, with InitImage and Detailer, runs the detailer over the picture
	// and nothing else — ADetailer's "skip img2img" — so a finished picture's faces
	// and hands are redone without the rest of it moving. Automatic1111 only.
	DetailOnly bool
	// Upscale, on a txt2img run, is Automatic1111's hires fix: the picture is drawn
	// at the size asked for, enlarged, and drawn over again at the larger size, so
	// the detail is the model's rather than stretched pixels. UpscaleOnly, with
	// InitImage, enlarges that picture through A1111's extras upscaler and nothing
	// else — a finished picture made bigger without being redrawn.
	Upscale     Upscale
	UpscaleOnly bool
	// Regions draws several people in one picture, each from a prompt and LoRAs of
	// their own, in side-by-side (or stacked) parts of it. Automatic1111 with the
	// Regional Prompter extension only; see regions.go.
	Regions Regions
	// Controls are pictures that steer the run without being started from: a pose to
	// copy, a face to keep. Automatic1111 and Forge apply them through the ControlNet
	// extension; a backend that cannot fails with ErrControlUnsupported so the caller
	// can decide whether the picture is still worth taking without them.
	Controls []ControlUnit
	// Forge is what only Forge takes; see forge.go.
	Forge ForgeRun
	// Pixel makes the pictures pixel art once they are back, from any generator; see
	// pixel.go.
	Pixel Pixel
	// Progress, when set, is called as the generator reports on the run: the step
	// count and, every few steps, a preview of the picture so far. Called from a
	// goroutine beside the request, so it must be safe to call concurrently with the
	// caller and cheap. See progress.go.
	Progress func(Progress)
}

// ControlUnit is one ControlNet input: the picture, the preprocessor that reads it, and
// the model that applies what was read. Module and Model are the extension's own names
// ("openpose_full", "ip-adapter_clip_sd15"), which are installation-specific, so they
// come from settings rather than being guessed here.
type ControlUnit struct {
	Image  []byte
	Module string
	Model  string
	Weight float64
	// Start and End are the part of the run the unit acts in, 0–1 of its steps; an End
	// of 0 means to the end. Most of a picture's composition is settled in its first
	// steps and most of its surface in its last, so a unit can be kept out of either.
	Start, End float64
	// PromptFirst has the prompt win where the two disagree, for a unit that is there
	// to inform a picture rather than to decide it.
	PromptFirst bool
}

// ErrControlUnsupported is a generator that cannot apply control units at all —
// InvokeAI's graphs need per-install model records this client does not resolve, and an
// A1111 without the ControlNet extension rejects the field. Distinguished so a picture
// can be retaken without the pose or face lock instead of not being taken.
var ErrControlUnsupported = errors.New("this generator cannot apply pose or face references")

// ErrInpaintUnsupported is a mask or a detailer-only pass sent to InvokeAI, whose
// inpainting graph needs canvas nodes this client does not build.
var ErrInpaintUnsupported = errors.New("painting a picture to fix it, and fixing faces on a finished one, need Automatic1111 — InvokeAI can start from a picture but not repaint part of one here")

// ErrUpscaleUnsupported is a hires fix or an upscale sent to InvokeAI, whose
// upscaling needs a per-install upscale model record this client does not resolve.
var ErrUpscaleUnsupported = errors.New("upscaling needs Automatic1111 — InvokeAI upscales in its own canvas")

// ErrRegionsUnsupported is a picture of several people in parts of their own, or a
// detailer pass with a detector of its own, sent where it cannot be drawn that way.
var ErrRegionsUnsupported = errors.New("people in parts of the picture of their own, and detail passes with a detector of their own, need Automatic1111 with the Regional Prompter and ADetailer extensions")

// Detailer configures either the ADetailer Automatic1111 extension or InvokeAI's
// adetailer node. The shared fields deliberately map to both APIs.
type Detailer struct {
	Enabled bool
	// Model is the detector of a client that names one. Models, when set, is one
	// pass per detector, run in order: the faces, then the hands. A picture whose
	// hands came out wrong wants a hand pass as well as the face pass, not instead.
	Model          string
	Models         []string
	Prompt         string
	NegativePrompt string
	Confidence     float64
	Denoise        float64
	MaskBlur       int
	// Custom passes run after the face and hand passes, each with a detector of its
	// own choosing (one of Detectors, a YOLO model dropped into ADetailer's folder)
	// and a prompt and LoRAs of its own: a part of the body a general face model
	// never finds, redone with the LoRA that draws it well. Automatic1111 only.
	Custom []DetailerPass
	// FacePrompts, when there are several people, is a prompt per face, left to
	// right: each face pass redoes the first face found with the first, the second
	// with the second, so each person keeps their own LoRA's face.
	FacePrompts []string
}

// DetailerPass is one custom ADetailer tab. A blank prompt, or a zero confidence or
// denoise, takes the detailer's own.
type DetailerPass struct {
	Model          string
	Prompt         string
	NegativePrompt string
	Loras          []LoraWeight
	Confidence     float64
	Denoise        float64
}

// DefaultDetector is the pass a detailer runs when none is named.
const DefaultDetector = "face_yolov8n.pt"

// Passes is the detectors the detailer runs, one pass each, in order, without
// blanks or repeats. A detailer with nothing named redoes the faces, unless it has
// custom passes: those are what it was asked to run, faces and hands switched off.
func (d Detailer) Passes() []string {
	names := d.Models
	if len(names) == 0 {
		names = []string{d.Model}
	}
	out := make([]string, 0, len(names))
	seen := map[string]bool{}
	for _, n := range names {
		n = strings.TrimSpace(n)
		if n == "" || seen[n] {
			continue
		}
		seen[n] = true
		out = append(out, n)
	}
	if len(out) == 0 && len(d.Custom) == 0 {
		out = append(out, DefaultDetector)
	}
	return out
}

// Upscale is a hires fix (or, with UpscaleOnly, an extras upscale): Upscaler is
// one of the names Upscalers lists, Scale the factor, and for a hires fix Denoise
// is how far the second pass may redraw and Steps its steps (0 is the first pass's).
type Upscale struct {
	Enabled  bool
	Upscaler string
	Scale    float64
	Denoise  float64
	Steps    int
}

// GenerateResult carries the decoded image bytes (PNG) and the seeds actually used,
// so a good result can be reproduced or nudged. Seeds is index-aligned with Images;
// Seed is the first one, kept for callers that only track a single value.
type GenerateResult struct {
	Images [][]byte
	Seed   int64
	Seeds  []int64
}

// Backend reports which API dialect the generator at base speaks, probing it if the
// cached answer has expired.
func (c *Client) Backend(ctx context.Context, base string) (Kind, error) {
	c.mu.Lock()
	if e, ok := c.kinds[base]; ok && time.Since(e.at) < kindTTL {
		c.mu.Unlock()
		return e.kind, nil
	}
	c.mu.Unlock()

	kind, err := c.detect(ctx, base)
	if err != nil {
		return "", err
	}
	c.mu.Lock()
	c.kinds[base] = kindEntry{kind: kind, at: time.Now()}
	c.mu.Unlock()
	return kind, nil
}

// detect probes InvokeAI's version endpoint and ComfyUI's stats, neither of which an
// A1111-style server serves. A definite "not found" from both means A1111; a network
// failure is reported rather than cached, so a generator that is merely down isn't
// mislabelled.
func (c *Client) detect(ctx context.Context, base string) (Kind, error) {
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, base+"/api/v1/app/version", nil)
	if err != nil {
		return "", err
	}
	resp, err := c.hc.Do(req)
	if err != nil {
		return "", fmt.Errorf("image generator unreachable: %w", err)
	}
	defer resp.Body.Close()
	if resp.StatusCode == http.StatusOK {
		var v struct {
			Version string `json:"version"`
		}
		if json.NewDecoder(io.LimitReader(resp.Body, 4<<10)).Decode(&v) == nil && v.Version != "" {
			return KindInvokeAI, nil
		}
	}
	if c.answersAsComfy(ctx, base) {
		return KindComfy, nil
	}
	return KindA1111, nil
}

func (c *Client) answersAsComfy(ctx context.Context, base string) bool {
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, base+"/system_stats", nil)
	if err != nil {
		return false
	}
	resp, err := c.hc.Do(req)
	if err != nil {
		return false
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return false
	}
	body, err := io.ReadAll(io.LimitReader(resp.Body, 64<<10))
	return err == nil && isComfy(body)
}

// Models lists the checkpoints the generator has available.
func (c *Client) Models(ctx context.Context, base string) ([]Model, error) {
	kind, err := c.Backend(ctx, base)
	if err != nil {
		return nil, err
	}
	if kind == KindInvokeAI {
		return c.invokeModels(ctx, base)
	}
	var models []Model
	if kind == KindComfy {
		models, err = c.comfyPictureModels(ctx, base)
	} else {
		models, err = c.a1111Models(ctx, base)
	}
	if err == nil {
		c.a1111Dress(ctx, base, models, nil)
	}
	return models, err
}

// Loras lists the LoRA networks registered with the generator.
func (c *Client) Loras(ctx context.Context, base string) ([]Lora, error) {
	kind, err := c.Backend(ctx, base)
	if err != nil {
		return nil, err
	}
	if kind == KindInvokeAI {
		return c.invokeLoras(ctx, base)
	}
	var loras []Lora
	if kind == KindComfy {
		loras, err = c.comfyPictureLoras(ctx, base)
	} else {
		loras, err = c.a1111Loras(ctx, base)
	}
	if err == nil {
		c.a1111Dress(ctx, base, nil, loras)
	}
	return loras, err
}

// Vaes lists the standalone VAEs the generator has installed. An A1111 build too old
// to list them answers with none, and the checkpoint's own VAE is used.
func (c *Client) Vaes(ctx context.Context, base string) ([]Vae, error) {
	kind, err := c.Backend(ctx, base)
	if err != nil {
		return nil, err
	}
	if kind == KindInvokeAI {
		return c.invokeVaes(ctx, base)
	}
	if kind == KindComfy {
		return c.comfyPictureVaes(ctx, base)
	}
	return c.a1111Vaes(ctx, base)
}

// Templates lists the generator's prompt templates: InvokeAI's style presets,
// A1111's saved styles.
func (c *Client) Templates(ctx context.Context, base string) ([]Template, error) {
	kind, err := c.Backend(ctx, base)
	if err != nil {
		return nil, err
	}
	if kind == KindInvokeAI {
		return c.invokeTemplates(ctx, base)
	}
	if kind == KindComfy {
		return []Template{}, nil // ComfyUI keeps no saved prompts
	}
	return c.a1111Templates(ctx, base)
}

// Cover fetches the generator's own preview image for a model or LoRA, by selector
// key or display name: InvokeAI's cover art, or the preview file A1111 keeps beside
// the model.
func (c *Client) Cover(ctx context.Context, base, name string) ([]byte, string, error) {
	kind, err := c.Backend(ctx, base)
	if err != nil {
		return nil, "", err
	}
	if kind != KindInvokeAI {
		return c.a1111Cover(ctx, base, name)
	}
	return c.invokeCover(ctx, base, name)
}

// ManagesModels says what the generator at base lets the studio do to its models:
// InvokeAI everything, A1111 everything once its models folder is mounted here, and
// otherwise only list them and link them to the catalogue.
func (c *Client) ManagesModels(ctx context.Context, base string) bool {
	kind, err := c.Backend(ctx, base)
	if err != nil {
		return false
	}
	if kind == KindComfy {
		return ComfyPlacesFor(c.comfyDirs()).pictures()
	}
	return kind == KindInvokeAI || c.A1111ModelsDirReady()
}

// errInvokeOnly wraps the features InvokeAI alone offers with a readable refusal
// for an A1111-style backend.
func (c *Client) requireInvoke(ctx context.Context, base, what string) error {
	kind, err := c.Backend(ctx, base)
	if err != nil {
		return err
	}
	if kind != KindInvokeAI {
		return fmt.Errorf("%s requires an InvokeAI backend", what)
	}
	return nil
}

// ModelDetail fetches the full editable record for a model or LoRA by key or name.
func (c *Client) ModelDetail(ctx context.Context, base, name string) (*ModelDetail, error) {
	kind, err := c.Backend(ctx, base)
	if err != nil {
		return nil, err
	}
	if kind != KindInvokeAI {
		return c.a1111Detail(ctx, base, name)
	}
	return c.invokeModelDetail(ctx, base, name)
}

// UpdateModel applies a partial edit to a model record, so name, description,
// trigger phrases and recommended settings stay in sync with InvokeAI's own UI.
func (c *Client) UpdateModel(ctx context.Context, base, key string, ch ModelChanges) (*ModelDetail, error) {
	kind, err := c.Backend(ctx, base)
	if err != nil {
		return nil, err
	}
	if kind != KindInvokeAI {
		return c.a1111Update(ctx, base, key, ch)
	}
	return c.invokeUpdateModel(ctx, base, key, ch)
}

// UpdateCover writes a model or LoRA preview into InvokeAI's own model manager.
// Keeping InvokeAI as the only source of truth means every client sees the same art.
func (c *Client) UpdateCover(ctx context.Context, base, name string, data []byte, contentType string) error {
	kind, err := c.Backend(ctx, base)
	if err != nil {
		return err
	}
	if kind != KindInvokeAI {
		return c.a1111SetCover(ctx, base, name, data, contentType)
	}
	return c.invokeUpdateCover(ctx, base, name, data, contentType)
}

// errNoGallery is a gallery call to a generator that keeps none: A1111, whose
// studio gallery is the server's own (api/gen_gallery.go) and never reaches here.
var errNoGallery = errors.New("Automatic1111 keeps no gallery of its own")

// Boards lists InvokeAI's gallery boards, with "none" (Uncategorized) first.
func (c *Client) Boards(ctx context.Context, base string) ([]Board, error) {
	if err := c.requireInvoke(ctx, base, "the generator gallery"); err != nil {
		return nil, err
	}
	return c.invokeBoards(ctx, base)
}

// SetBoardCover makes one of an InvokeAI board's images its cover.
func (c *Client) SetBoardCover(ctx context.Context, base, boardID, imageName string) error {
	if err := c.requireInvoke(ctx, base, "board covers"); err != nil {
		return err
	}
	return c.invokeSetBoardCover(ctx, base, boardID, imageName)
}

// CreateBoard creates an InvokeAI gallery board and returns its server-assigned id.
func (c *Client) CreateBoard(ctx context.Context, base, name string) (*Board, error) {
	if err := c.requireInvoke(ctx, base, "creating gallery boards"); err != nil {
		return nil, err
	}
	return c.invokeCreateBoard(ctx, base, name)
}

// DeleteBoard removes a gallery board. Its images survive — InvokeAI returns them
// to the uncategorized pile rather than deleting them.
func (c *Client) DeleteBoard(ctx context.Context, base, boardID string) error {
	if err := c.requireInvoke(ctx, base, "deleting gallery boards"); err != nil {
		return err
	}
	return c.invokeDeleteBoard(ctx, base, boardID)
}

// BoardImages lists one board's images, newest first or "oldest". boardID "none"
// is the uncategorized pile.
func (c *Client) BoardImages(ctx context.Context, base, boardID, order string, offset, limit int) (*GalleryPage, error) {
	if err := c.requireInvoke(ctx, base, "the generator gallery"); err != nil {
		return nil, err
	}
	return c.invokeBoardImages(ctx, base, boardID, order, offset, limit)
}

// GalleryImage streams one gallery image (the thumbnail or the full picture).
func (c *Client) GalleryImage(ctx context.Context, base, name string, thumb bool) ([]byte, string, error) {
	kind, err := c.Backend(ctx, base)
	if err != nil {
		return nil, "", err
	}
	if kind != KindInvokeAI {
		return nil, "", errNoGallery
	}
	return c.invokeGalleryImage(ctx, base, name, thumb)
}

// GalleryImagePrompt fetches the positive prompt recorded in an image's metadata,
// best-effort — an image without metadata just yields "".
func (c *Client) GalleryImagePrompt(ctx context.Context, base, name string) string {
	kind, err := c.Backend(ctx, base)
	if err != nil {
		return ""
	}
	if kind != KindInvokeAI {
		return ""
	}
	return c.invokeImagePrompt(ctx, base, name)
}

// GalleryImageMetadata returns the generation settings stored with an image.
func (c *Client) GalleryImageMetadata(ctx context.Context, base, name string) (*ImageMetadata, error) {
	kind, err := c.Backend(ctx, base)
	if err != nil {
		return nil, err
	}
	if kind != KindInvokeAI {
		return nil, errNoGallery
	}
	return c.invokeImageMetadata(ctx, base, name)
}

// DeleteGalleryImage removes one image from the gallery.
func (c *Client) DeleteGalleryImage(ctx context.Context, base, name string) error {
	kind, err := c.Backend(ctx, base)
	if err != nil {
		return err
	}
	if kind != KindInvokeAI {
		return errNoGallery
	}
	return c.invokeDeleteImage(ctx, base, name)
}

// DeleteGalleryImages removes several images in one call (InvokeAI's batch delete).
func (c *Client) DeleteGalleryImages(ctx context.Context, base string, names []string) error {
	kind, err := c.Backend(ctx, base)
	if err != nil {
		return err
	}
	if kind != KindInvokeAI {
		return errNoGallery
	}
	return c.invokeDeleteImages(ctx, base, names)
}

// AddImagesToBoard moves the named images onto a board (boardID "none" clears the
// board). InvokeAI's batch endpoint does the move in one request.
func (c *Client) AddImagesToBoard(ctx context.Context, base, boardID string, names []string) error {
	if err := c.requireInvoke(ctx, base, "the generator gallery"); err != nil {
		return err
	}
	return c.invokeAddImagesToBoard(ctx, base, boardID, names)
}

// InstallModel downloads and registers a model from a URL (a Civitai download
// link). InvokeAI fetches it itself; for A1111 this side downloads it into the
// mounted models folder. Either way the call returns at once; poll InstallJobs.
func (c *Client) InstallModel(ctx context.Context, base string, spec InstallSpec) (*InstallJob, error) {
	kind, err := c.Backend(ctx, base)
	if err != nil {
		return nil, err
	}
	if kind == KindComfy {
		spec.Pictures = true
		return c.ComfyInstall(ComfyPlacesFor(c.comfyDirs()), spec)
	}
	if kind != KindInvokeAI {
		return c.a1111Install(ctx, base, spec)
	}
	return c.invokeInstallModel(ctx, base, spec.Source)
}

// ModelRecords lists every model the generator has, with the hashes that let them
// be looked up on Civitai.
func (c *Client) ModelRecords(ctx context.Context, base string) ([]ModelRecord, error) {
	kind, err := c.Backend(ctx, base)
	if err != nil {
		return nil, err
	}
	if kind != KindInvokeAI {
		return c.a1111Records(ctx, base)
	}
	records, err := c.invokeModelList(ctx, base)
	if err != nil {
		return nil, err
	}
	out := make([]ModelRecord, 0, len(records))
	for _, r := range records {
		out = append(out, ModelRecord{
			Key: r.Key, Name: r.Name, Type: r.Type, Base: r.Base, Hash: r.Hash,
			Description: r.Description, HasCover: r.CoverImage != "",
		})
	}
	return out, nil
}

// DeleteModel removes a model record from InvokeAI, and the file with it when
// InvokeAI manages the file (an install from a URL is; a model registered in place
// from elsewhere on disk is only forgotten).
func (c *Client) DeleteModel(ctx context.Context, base, key string) error {
	kind, err := c.Backend(ctx, base)
	if err != nil {
		return err
	}
	if kind != KindInvokeAI {
		return c.a1111Delete(ctx, base, key)
	}
	return c.invokeDeleteModel(ctx, base, key)
}

// InstallJobs lists the model downloads, newest first: InvokeAI's install queue, or
// the ones this side is running into A1111's folder.
func (c *Client) InstallJobs(ctx context.Context, base string) ([]InstallJob, error) {
	kind, err := c.Backend(ctx, base)
	if err != nil {
		return nil, err
	}
	if kind == KindComfy {
		return c.comfyJobList().list(), nil
	}
	if kind != KindInvokeAI {
		return c.a1111JobList().list(), nil
	}
	return c.invokeInstallJobs(ctx, base)
}

// Ping confirms the generator is reachable and speaking a supported API. Used by the
// status endpoint so the UI can say "connected" rather than failing at generate time.
func (c *Client) Ping(ctx context.Context, base string) error {
	_, err := c.Models(ctx, base)
	return err
}

// FreeMemory asks the generator to let go of the models it is holding on the card, so
// something else can have the room. Used when the chat model and the generator take
// turns on one GPU: a generator that keeps its checkpoint resident after the picture is
// done leaves the chat model nowhere to load back into.
//
// InvokeAI empties its model cache and loads again on demand. Automatic1111 unloads the
// checkpoint and does not reliably bring it back by itself, which is why ReclaimMemory
// exists. Both are best-effort from the caller's side: an older build without the
// endpoint answers 404, which is reported and survivable.
func (c *Client) FreeMemory(ctx context.Context, base string) error {
	kind, err := c.Backend(ctx, base)
	if err != nil {
		return err
	}
	if kind == KindInvokeAI {
		return c.postJSON(ctx, base+"/api/v2/models/empty_model_cache", map[string]any{}, nil)
	}
	if kind == KindComfy {
		return c.FreeComfyMemory(ctx, base)
	}
	return c.postJSON(ctx, base+"/sdapi/v1/unload-checkpoint", map[string]any{}, nil)
}

// ReclaimMemory undoes FreeMemory before a generation, where the backend needs telling.
// A no-op for InvokeAI and ComfyUI, which load what a graph asks for, and for Forge,
// which loads what a run asks for and has no reload route to call.
func (c *Client) ReclaimMemory(ctx context.Context, base string) error {
	kind, err := c.Backend(ctx, base)
	if err != nil || kind != KindA1111 || c.IsForge(ctx, base) {
		return err
	}
	return c.postJSON(ctx, base+"/sdapi/v1/reload-checkpoint", map[string]any{}, nil)
}

// Generate runs one txt2img job and returns the decoded images. It does not persist
// anything in the library — that is the caller's decision.
func (c *Client) Generate(ctx context.Context, base string, req GenerateRequest) (*GenerateResult, error) {
	kind, err := c.Backend(ctx, base)
	if err != nil {
		return nil, err
	}
	if kind == KindInvokeAI {
		if len(req.Mask) > 0 || req.DetailOnly {
			return nil, ErrInpaintUnsupported
		}
		if req.Upscale.Enabled || req.UpscaleOnly {
			return nil, ErrUpscaleUnsupported
		}
		if req.Regions.Active() || len(req.Detailer.Custom) > 0 {
			return nil, ErrRegionsUnsupported
		}
		res, err := c.invokeGenerate(ctx, base, req)
		return req.Pixel.apply(rejectBlackGeneration(res, err))
	}
	if kind == KindComfy {
		return req.Pixel.apply(rejectBlackGeneration(c.comfyGenerate(ctx, base, req)))
	}
	if req.UpscaleOnly {
		return c.a1111Upscale(ctx, base, req)
	}
	res, err := c.a1111Generate(ctx, base, req)
	if err == nil && containsBlackImage(res) && req.VAE != "" {
		// A mismatched or half-precision external VAE is the common A1111 cause.
		// Retry the exact seed once with the checkpoint's built-in VAE.
		req.VAE = ""
		res, err = c.a1111Generate(ctx, base, req)
	}
	return req.Pixel.apply(rejectBlackGeneration(res, err))
}

func rejectBlackGeneration(res *GenerateResult, err error) (*GenerateResult, error) {
	if err != nil {
		return nil, err
	}
	if containsBlackImage(res) {
		return nil, fmt.Errorf("generator produced an all-black image; use an fp32 VAE decode (A1111: start with --no-half-vae) and verify the selected VAE matches the checkpoint")
	}
	return res, nil
}

func containsBlackImage(res *GenerateResult) bool {
	if res == nil {
		return false
	}
	for _, data := range res.Images {
		img, _, err := image.Decode(bytes.NewReader(data))
		if err != nil {
			continue // Some compatible servers return WebP; the browser can still show it.
		}
		b := img.Bounds()
		if b.Empty() {
			continue
		}
		// Sample at most roughly 16k pixels. A true NaN/overflow decode is uniformly
		// black; a dark photograph still has highlights and texture.
		step := 1
		for b.Dx()*b.Dy()/(step*step) > 16_384 {
			step++
		}
		black := true
		for y := b.Min.Y; y < b.Max.Y && black; y += step {
			for x := b.Min.X; x < b.Max.X; x += step {
				r, g, bl, _ := img.At(x, y).RGBA()
				if r > 514 || g > 514 || bl > 514 { // > 2/255 in 16-bit color space
					black = false
					break
				}
			}
		}
		if black {
			return true
		}
	}
	return false
}

// Upscalers lists what the generator can enlarge a picture with: A1111's upscaler
// models (ESRGAN and the like, which the extras upscale and a hires fix both take)
// and its latent modes (a hires fix only). InvokeAI lists none here.
func (c *Client) Upscalers(ctx context.Context, base string) (models, latent []string, err error) {
	kind, err := c.Backend(ctx, base)
	if err != nil || kind == KindInvokeAI {
		return nil, nil, err
	}
	if kind == KindComfy {
		return c.comfyUpscalers(ctx, base)
	}
	return c.a1111Upscalers(ctx, base)
}

// SupportsADetailer reports whether the detected backend can run the shared
// detailer request. Current InvokeAI exposes it as an adetailer graph node.
func (c *Client) SupportsADetailer(ctx context.Context, base string) bool {
	kind, err := c.Backend(ctx, base)
	if err != nil || kind == KindComfy {
		return false
	}
	if kind == KindInvokeAI {
		c.mu.Lock()
		cached, ok := c.detailers[base]
		c.mu.Unlock()
		if ok && time.Since(cached.at) < kindTTL {
			return cached.value
		}
		available := c.invokeSupportsADetailer(ctx, base)
		c.mu.Lock()
		c.detailers[base] = boolEntry{value: available, at: time.Now()}
		c.mu.Unlock()
		return available
	}
	return c.a1111SupportsADetailer(ctx, base)
}

// Detectors lists what ADetailer can look for on Automatic1111: its own models and
// any added to its folder. InvokeAI's node picks its detector itself, so none.
func (c *Client) Detectors(ctx context.Context, base string) ([]string, error) {
	kind, err := c.Backend(ctx, base)
	if err != nil || kind != KindA1111 {
		return nil, err
	}
	return c.a1111Detectors(ctx, base)
}

// SupportsRegions is whether the generator can draw people in parts of the picture
// of their own: Automatic1111 with the Regional Prompter extension.
func (c *Client) SupportsRegions(ctx context.Context, base string) bool {
	kind, err := c.Backend(ctx, base)
	if err != nil || kind != KindA1111 {
		return false
	}
	return c.a1111HasScript(ctx, base, "Regional Prompter")
}

// getJSON GETs url and decodes the JSON body into v.
func (c *Client) getJSON(ctx context.Context, url string, v any) error {
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, url, nil)
	if err != nil {
		return err
	}
	resp, err := c.hc.Do(req)
	if err != nil {
		return fmt.Errorf("image generator unreachable: %w", err)
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return fmt.Errorf("image generator returned %d", resp.StatusCode)
	}
	return json.NewDecoder(io.LimitReader(resp.Body, 8<<20)).Decode(v)
}
