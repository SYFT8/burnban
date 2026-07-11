# Burnban Product Hunt launch media

Two launch assets are complete: an 86.9-second captioned product film and a
six-step interactive walkthrough. Both use the shipped open-source/local meter,
not the separate Teams concept UI.

This directory lives on the private `internal/product-hunt-launch` branch. Do
not merge it into the public release branch before the launch assets are meant
to be public.

## 1. Video / Loom

Upload this file to YouTube or Loom:

- `video/burnban-product-hunt-launch.mp4` — 1920×1080 H.264, AAC, English placeholder voiceover, burned-in captions
- `video/burnban-product-hunt-poster.jpg` — 1280×720 thumbnail
- `video/burnban-product-hunt-launch.srt` — editable transcript/timing reference; do not add it to the already burned-caption MP4
- `video/burnban-product-hunt-launch-no-voice.mp4` — captioned silent master if the founder records a personal voiceover
- `video/narration.json` — the editable narration, scene by scene

Recommended upload metadata:

- Title: **Burnban — See and cap what your AI agents spend**
- Description: **Burnban is a local-first, MIT-licensed AI spend meter. Price supported agent logs in place, meter API-key traffic, enforce daily/weekly/monthly/per-agent caps, and pull a local kill switch. No signup, cloud ledger, or extra telemetry. Get it at https://burnban.sh**
- Visibility: **Unlisted** or **Public**, never Private
- Embedding: enabled
- Category: Science & Technology

The included voice is a clean placeholder. A short founder-recorded read of
`video/narration.json` will feel more personal on Product Hunt; the no-voice
master is ready for that swap.

The final Product Hunt field needs the full public YouTube/Loom URL after
upload. Leave enough time for video processing before adding the URL.

Rebuild after editing copy with:

```sh
cd marketing/product-hunt/video
node capture-scenes.mjs
node build-video.mjs
```

The scene capture expects the launch-media folder to be served at
`http://127.0.0.1:8766`.

```sh
cd marketing/product-hunt
python3 -m http.server 8766 --bind 127.0.0.1
```

## 2. Interactive demo

The standalone version is:

- `interactive-demo/index.html`

Preview it locally:

```sh
cd marketing/product-hunt/interactive-demo
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8765`. It supports mouse/touch hotspots, keyboard
arrow navigation, responsive layouts, and a six-step progress indicator.

For Product Hunt's interactive-demo field, import these 1270×760 screenshots
into a supported provider:

- `provider-upload/01-hook.png`
- `provider-upload/02-local-usage.png`
- `provider-upload/03-token-breakdown.png`
- `provider-upload/04-budget-fuse.png`
- `provider-upload/05-burn-ban.png`
- `provider-upload/06-whatif-cta.png`

Exact hotspot positions and tooltip copy are in
`provider-upload/storyboard.md`. Paste the provider's public share URL into the
Product Hunt demo field.

## Claims and launch gate

- `$4,173.49 / 20.9×` is one maintainer machine's last 30 days priced at API-equivalent rates. It is not a provider invoice; every appearance is qualified.
- The dashboard shots use Burnban's deterministic **DEMO DATA** fixture.
- `subsidy --share` is not shown because it is not implemented.
- As of July 11, 2026, `burnban.sh/install` is intentionally a launch holding script and the public GitHub repo has no release yet. Do not publish the final Product Hunt links until the release exists and the one-line installer passes a cold-install test.
- The launch media tells the open-source/local-meter story, while `burnban.dev` currently opens with the separate Teams story. Use `burnban.sh` or the GitHub repo as the Product Hunt destination unless the landing-page hero is realigned first.

## Verification

- `node verify-demo.mjs` passed the six-step tour, hidden-tooltip focus behavior, keyboard navigation, CTA, 390×667 mobile reachability, and provider exports.
- The final MP4 decodes cleanly and contains 1920×1080 H.264 video plus 48 kHz stereo AAC audio.
- `video/launch-video-contact-sheet.jpg` contains one final frame from each of the eight video scenes.
- No application source files are modified by this launch-media branch.
