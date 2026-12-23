# ── OppaiLib single-image build ─────────────────────────────────────────
# Multi-stage: build the web UI, build the Go binary (with the web assets
# embedded), then ship a runtime image.
#
# Two runtime targets:
#   --target runtime        lean, cgo-free, heuristic tagging only
#   --target runtime-onnx   default; bakes in ONNX Runtime + the wd14 tagger
#                           model for real NSFW content tagging (~540MB, of
#                           which the model is 379MB and the runtime .so 23MB),
#                           Kokoro, Libby's natural voice (~165MB more), and
#                           the background-removal model (~176MB)

# --- Stage 1: web UI ----------------------------------------------------
FROM node:22-alpine AS web
WORKDIR /web
COPY web/package.json web/package-lock.json* ./
RUN npm install --no-audit --no-fund
COPY web/ ./
ENV OPPAI_WEB_OUTDIR=/web/dist
RUN npm run build          # emits /web/dist

# --- Stage 2: Go backend (lean, cgo-free) -------------------------------
FROM golang:1.25-bookworm AS backend
WORKDIR /src
COPY backend/go.mod backend/go.sum* ./
RUN go mod download
COPY backend/ ./
# Web assets are embedded via go:embed from this path:
COPY --from=web /web/dist ./internal/web/dist
# Build version stamp — pass with `--build-arg OPPAI_VERSION=$(git describe --tags --always)`
# so the running container can be matched to a source revision (GET /api/health).
ARG OPPAI_VERSION=docker
ENV LDFLAGS="-s -w -X github.com/youruser/oppailib/internal/buildinfo.Version=${OPPAI_VERSION}"
# CGO off → pure-Go sqlite; static-ish binary. The compiler's own cache is a mount, not
# part of the layer, and the build after this one picks up from it.
RUN --mount=type=cache,target=/root/.cache/go-build \
    CGO_ENABLED=0 go build -ldflags="${LDFLAGS}" -o /out/oppailib ./cmd/oppailib

# --- Stage 2b: Go backend (onnx) ----------------------------------------
# onnxruntime_go binds the C API, so this build needs cgo. sqlite stays pure-Go
# either way — CGO_ENABLED=1 only permits cgo, it does not switch drivers.
# The ONNX Runtime headers are vendored by onnxruntime_go and the .so is
# dlopen'd at runtime, so nothing extra is needed to *compile*.
FROM backend AS backend-onnx
ARG OPPAI_VERSION=docker
RUN --mount=type=cache,target=/root/.cache/go-build \
    CGO_ENABLED=1 go build -tags onnx -ldflags="${LDFLAGS}" -o /out/oppailib-onnx ./cmd/oppailib

# --- Stage 2c: ONNX Runtime + tagger model ------------------------------
# Pinned so a rebuild is reproducible. onnxruntime_go 1.31 requests ORT C API
# version 26, so this must be >= 1.26.0 — an older runtime aborts at startup with
# "Error setting ORT API base". Verified against 1.26.0.
FROM debian:bookworm-slim AS onnxdeps
ARG ORT_VERSION=1.26.0
# JoyTag: a ViT over the Danbooru tag schema, but trained past the Danbooru domain onto
# photographs as well as drawn art. That is the whole reason it's the default. A wd14
# tagger only ever saw anime, so on a photograph it either says nothing or says something
# it made up — and this library holds both. JoyTag tags the drawn and the real with one
# model and one vocabulary, which also means one set of tags to search across.
#
# Files: model.onnx + top_tags.txt (~5k tags, one per line). See MODEL_JSON below for the
# contract, and docs/AI.md for swapping in something else.
ARG MODEL_REPO=fancyfeast/joytag
ARG MODEL_LABELS=top_tags.txt
# The runtime comes from Microsoft's NuGet package, not the GitHub release. On
# 2026-11-27 github.com/microsoft/onnxruntime stopped answering (404, the whole
# repository) and every image build failed here; NuGet carries the same CPU build, and
# its linux-x64 native folder holds the one file the server loads
# (ONNXRUNTIME_LIB_PATH below). The package is every platform at once, ~130 MB, of
# which this keeps 23 MB. ORT_SHA256 is the .nupkg's, matched against NuGet's own
# published SHA-512 when it was pinned — change it with ORT_VERSION.
ARG ORT_SHA256=50cc3772668f04b8373ad65a36793f94699bc4e818f6e691fc68f1578c38ce42
RUN apt-get update && apt-get install -y --no-install-recommends curl ca-certificates unzip \
    && rm -rf /var/lib/apt/lists/*
RUN mkdir -p /out/lib /out/models \
    && curl -fsSL --retry 5 --retry-all-errors -o /tmp/ort.nupkg \
        "https://api.nuget.org/v3-flatcontainer/microsoft.ml.onnxruntime/${ORT_VERSION}/microsoft.ml.onnxruntime.${ORT_VERSION}.nupkg" \
    && echo "${ORT_SHA256}  /tmp/ort.nupkg" | sha256sum -c - \
    && unzip -j /tmp/ort.nupkg 'runtimes/linux-x64/native/libonnxruntime.so' -d /out/lib/ \
    && rm -f /tmp/ort.nupkg
# Hugging Face drops long transfers. A truncated model.onnx would bake a corrupt
# model into the image that only fails at the first inference, so resume on
# failure and sanity-check the sizes before the layer is committed. (These are
# floors, not checksums — MODEL_REPO is a build arg, so exact digests would go
# stale the moment anyone points it at a different model.)
RUN curl -fL --retry 8 --retry-all-errors --retry-delay 3 -C - \
        -o /out/models/model.onnx "https://huggingface.co/${MODEL_REPO}/resolve/main/model.onnx" \
    && curl -fL --retry 8 --retry-all-errors --retry-delay 3 \
        -o "/out/models/${MODEL_LABELS}" "https://huggingface.co/${MODEL_REPO}/resolve/main/${MODEL_LABELS}" \
    && [ "$(wc -c < /out/models/model.onnx)" -gt 100000000 ] \
    && [ "$(wc -l < "/out/models/${MODEL_LABELS}")" -gt 1000 ]
# JoyTag wants CLIP-normalized RGB in NCHW: 0–255 scaled to 0–1, then the CLIP mean and
# std. Getting these wrong doesn't fail — it just quietly produces worse tags — so they
# are spelled out rather than left to the defaults. input_name/output_name/input_size are
# read from the graph, so they stay unset.
#
# "activation" is the one that isn't merely a quality knob: JoyTag's graph ends at the
# tag *logits*, so without the sigmoid the 0.4 threshold would be compared against
# unbounded numbers and the scores stored on every tag would leave [0,1]. A wd14 export
# bakes its activation in and needs "none" — which is the default.
ARG MODEL_THRESHOLD=0.4
ARG MODEL_ACTIVATION=sigmoid
RUN printf '%s\n' \
    '{' \
    '  "model": "model.onnx",' \
    "  \"labels\": \"${MODEL_LABELS}\"," \
    '  "layout": "nchw",' \
    '  "scale": 0.00392156862745098,' \
    '  "mean": [0.48145466, 0.4578275, 0.40821073],' \
    '  "std":  [0.26862954, 0.26130258, 0.27577711],' \
    "  \"activation\": \"${MODEL_ACTIVATION}\"," \
    "  \"threshold\": ${MODEL_THRESHOLD}," \
    '  "category": "general"' \
    '}' > /out/models/model.json

# --- Stage 2d: Libby's voice -------------------------------------------
# piper is a single C++ binary that synthesises a VITS voice on the CPU faster than
# the words would be spoken; the tarball carries its own espeak-ng data and a
# private ONNX Runtime, so it needs nothing from the system but libstdc++. One
# voice is baked in so she speaks out of the box; more can be downloaded from
# Settings into /config/tts. See backend/internal/tts.
FROM debian:bookworm-slim AS piperdeps
ARG PIPER_VERSION=2023.11.14-2
ARG PIPER_VOICE=en_US-hfc_female-medium
RUN apt-get update && apt-get install -y --no-install-recommends curl ca-certificates \
    && rm -rf /var/lib/apt/lists/*
RUN mkdir -p /out/voices \
    && curl -fL --retry 8 --retry-all-errors --retry-delay 3 -o /tmp/piper.tgz \
        "https://github.com/rhasspy/piper/releases/download/${PIPER_VERSION}/piper_linux_x86_64.tar.gz" \
    && tar -xzf /tmp/piper.tgz -C /out \
    && rm /tmp/piper.tgz \
    && test -x /out/piper/piper
# The voice lives at <family>/<locale>/<name>/<quality>/<id>.onnx in rhasspy/piper-voices;
# the path below is derived from PIPER_VOICE the way backend/internal/tts derives it.
RUN locale="${PIPER_VOICE%%-*}"; rest="${PIPER_VOICE#*-}"; name="${rest%-*}"; quality="${rest##*-}"; family="${locale%%_*}" \
    && base="https://huggingface.co/rhasspy/piper-voices/resolve/v1.0.0/${family}/${locale}/${name}/${quality}/${PIPER_VOICE}" \
    && curl -fL --retry 8 --retry-all-errors --retry-delay 3 -C - -o "/out/voices/${PIPER_VOICE}.onnx" "${base}.onnx" \
    && curl -fL --retry 8 --retry-all-errors --retry-delay 3 -o "/out/voices/${PIPER_VOICE}.onnx.json" "${base}.onnx.json" \
    && [ "$(wc -c < "/out/voices/${PIPER_VOICE}.onnx")" -gt 10000000 ] \
    && grep -q sample_rate "/out/voices/${PIPER_VOICE}.onnx.json"

# --- Stage 2e: Libby's natural voice -------------------------------------
# Kokoro-82M, fp16, run by the same ONNX Runtime as the tagger — so only the onnx
# image has it, and the lean one keeps piper. The model and a handful of English
# voice packs (half a megabyte each) are pinned to one revision of the onnx-community
# export. fp16 rather than the smaller int8: measured on the CPU, int8 ran at about
# real time whatever the thread count and fp16 four times faster, which is the
# difference between a pause and a wait; espeak-ng, which phonemises for it, comes from Debian in the runtime stage.
# See backend/internal/tts/kokoro.go.
FROM debian:bookworm-slim AS kokorodeps
ARG KOKORO_REV=1939ad2a8e416c0acfeecc08a694d14ef25f2231
ARG KOKORO_VOICES="af_heart af_bella af_nicole af_aoede af_kore af_sarah af_nova af_sky bf_emma bf_isabella"
RUN apt-get update && apt-get install -y --no-install-recommends curl ca-certificates \
    && rm -rf /var/lib/apt/lists/*
RUN base="https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/${KOKORO_REV}" \
    && mkdir -p /out/kokoro/voices \
    && curl -fL --retry 8 --retry-all-errors --retry-delay 3 -C - -o /out/kokoro/model.onnx "${base}/onnx/model_fp16.onnx" \
    && [ "$(wc -c < /out/kokoro/model.onnx)" -gt 150000000 ] \
    && for v in ${KOKORO_VOICES}; do \
        curl -fL --retry 8 --retry-all-errors --retry-delay 3 -o "/out/kokoro/voices/${v}.bin" "${base}/voices/${v}.bin" \
        && [ "$(wc -c < "/out/kokoro/voices/${v}.bin")" -eq 522240 ]; \
    done

# --- Stage 2f: background removal ---------------------------------------
# skytnt's anime-seg (ISNet trained on drawn characters), one ONNX file run on the CPU
# by the same runtime, for cutting her out of sprites and clips. Pinned to a revision
# of the repo, and sized like the others so a truncated download fails the build
# rather than the first cut. See backend/internal/matte.
FROM debian:bookworm-slim AS mattedeps
ARG MATTE_REV=493cb60893f47441b26ec4fb9a306bce9e342982
RUN apt-get update && apt-get install -y --no-install-recommends curl ca-certificates \
    && rm -rf /var/lib/apt/lists/*
RUN mkdir -p /out/matte \
    && curl -fL --retry 8 --retry-all-errors --retry-delay 3 -C - -o /out/matte/isnetis.onnx \
        "https://huggingface.co/skytnt/anime-seg/resolve/${MATTE_REV}/isnetis.onnx" \
    && [ "$(wc -c < /out/matte/isnetis.onnx)" -gt 170000000 ]

# --- Stage 3: what the two runtimes stand on -----------------------------
# The order of everything from here down is the size of an update. A layer is stored,
# sent and pulled again whenever one above it changes, and the server's binary used to
# be copied in first: so every release rebuilt the models under a new name, and a box
# updating pulled 900 MB for 150 MB of news. What a release does not change goes first,
# and the binary and the APK, which every release changes, are the last two layers.
#
# --link makes a copied layer independent of the ones below it, so putting those two on
# top does not mean unpacking a gigabyte of models first.
FROM debian:bookworm-slim AS runtime-base
RUN apt-get update && apt-get install -y --no-install-recommends \
        ca-certificates ffmpeg \
    && rm -rf /var/lib/apt/lists/*
# Libby's voice: the piper binary and one bundled voice. Downloaded voices go to
# /config/tts, which is on the config volume.
COPY --link --from=piperdeps /out/piper/ /opt/piper/
COPY --link --from=piperdeps /out/voices/ /opt/oppailib/voices/

# --- Stage 3b: lean runtime (no AI model) -------------------------------
FROM runtime-base AS runtime
ENV OPPAI_HTTP_ADDR=:8080 \
    OPPAI_MEDIA_DIR=/media \
    OPPAI_CONFIG_DIR=/config \
    OPPAI_DB_PATH=/db/oppailib.sqlite \
    OPPAI_AI_MODEL_DIR=/config/models \
    OPPAI_APK_PATH=/app/apk/oppailib.apk \
    OPPAI_TTS_PIPER=/opt/piper/piper \
    OPPAI_TTS_BUNDLED_VOICE_DIR=/opt/oppailib/voices

# The Android client, offered for download from the server that holds the library.
# CI drops the freshly-built APK into docker/apk/ before the image build; the
# directory is committed (with only a .gitkeep in it) so this COPY works either way
# and a local `docker build` doesn't need an Android toolchain.
COPY --link docker/apk/ /app/apk/
COPY --link --from=backend /out/oppailib /usr/local/bin/oppailib

VOLUME ["/media", "/config", "/db"]
EXPOSE 8080
ENTRYPOINT ["/usr/local/bin/oppailib"]

# --- Stage 4: the onnx runtime without the app ---------------------------
# Everything in the full image that a release leaves alone. It is a stage of its own so
# that CI can keep this, and only this, in its build cache.
FROM runtime-base AS runtime-onnx-base
# libgomp1 is required by the ONNX Runtime CPU build; espeak-ng turns text into the
# phonemes Kokoro reads.
RUN apt-get update && apt-get install -y --no-install-recommends \
        libgomp1 espeak-ng \
    && rm -rf /var/lib/apt/lists/*
COPY --from=onnxdeps /out/lib/ /usr/local/lib/
RUN ldconfig
# Her natural voice, preferred over piper wherever it is (Settings → Libby's voice).
COPY --link --from=kokorodeps /out/kokoro/ /opt/oppailib/kokoro/
# Background removal for sprites and clips.
COPY --link --from=mattedeps /out/matte/ /opt/oppailib/matte/
# The model lives outside /config on purpose. /config is a VOLUME, and a bind
# mount over it (what the Unraid template does) would hide anything baked
# underneath — the model would silently vanish and tagging would fall back to
# the heuristic tagger. Point OPPAI_AI_MODEL_DIR at /config/models yourself if
# you would rather manage the model from the host.
COPY --link --from=onnxdeps /out/models/ /opt/oppailib/models/

# --- Stage 5: onnx runtime (default) ------------------------------------
FROM runtime-onnx-base AS runtime-onnx
ENV OPPAI_HTTP_ADDR=:8080 \
    OPPAI_MEDIA_DIR=/media \
    OPPAI_CONFIG_DIR=/config \
    OPPAI_DB_PATH=/db/oppailib.sqlite \
    OPPAI_AI_MODEL_DIR=/opt/oppailib/models \
    OPPAI_APK_PATH=/app/apk/oppailib.apk \
    OPPAI_TTS_PIPER=/opt/piper/piper \
    OPPAI_TTS_BUNDLED_VOICE_DIR=/opt/oppailib/voices \
    OPPAI_TTS_KOKORO_DIR=/opt/oppailib/kokoro \
    OPPAI_MATTE_MODEL=/opt/oppailib/matte/isnetis.onnx \
    ONNXRUNTIME_LIB_PATH=/usr/local/lib/libonnxruntime.so

# See the lean stage: the APK ships with the server that serves the library.
COPY --link docker/apk/ /app/apk/
COPY --link --from=backend-onnx /out/oppailib-onnx /usr/local/bin/oppailib

VOLUME ["/media", "/config", "/db"]
EXPOSE 8080
ENTRYPOINT ["/usr/local/bin/oppailib"]
