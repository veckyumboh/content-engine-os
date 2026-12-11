---
name: ig-gaming-video
description: >-
  Edit landscape Mobile Legends (MLBB) or gaming event recordings into 9:16
  vertical Reels/TikTok explainer videos under the `event-gaming` brand using
  local Remotion, FFmpeg beat-synced cuts, raw CapCut-style karaoke subtitles,
  and the reusable animated 2D stickman presenter (`GamerStickmanOverlay`,
  default `bocil` / Bocil Mabar). Use whenever asked to edit a gaming/MLBB
  event video vertically, write an ElevenLabs gaming VO script, or add
  bocil-mabar / bangpro / coach / assassin stickman characters.
---

# ig-gaming-video

Produce clean, zero-AI-slop 9:16 vertical gaming explainer videos (`1080 × 1920`,
`30fps`) from landscape gameplay recordings for the **`event-gaming`** folder.

## Source of Truth (Read First)

Always read both files before planning cuts or building a composition:
1. `.agents/instagram/event-gaming/style-guide.md` — locked **Opsi A** layout
   (zero header, zero footer, zero info card, zero subtitle box, full-bleed
   gameplay at `y: 600..1092`, raw bold karaoke subtitles at `y: 1188`).
2. `.agents/instagram/event-gaming/characters.md` — 4 reusable 2D stickman
   presets in `video-engine/src/components/GamerStickman.tsx`:
   - `bocil` (**Bocil Mabar**, default — yellow backwards cap + hoodie)
   - `bangpro` (**Bang Pro** — cyan headset + glowing mic)
   - `coach` (**Coach Stick** — glasses + emerald tie + pointer)
   - `assassin` (**Hype Assassin** — flowing orange scarf + glowing eyes)

Reference implementation: `video-engine/src/event-gaming/MlbbAvatarEvent.tsx`.

## Workflow

### 1. Inspect Gameplay Footage & Event Facts
- Inspect the user's uploaded video via `read_file` and `ffprobe` (resolution,
  duration, FPS, audio).
- Map exact scene timestamps and note dead-air gaps or phone UI artifacts
  (e.g., iOS Control Center at the end) to trim out.
- Save a copy of the raw footage to `tasks/event-gaming/<slug>/raw.mp4`.
- Verify key event details (dates, coin costs, reward names) from the footage
  and web search if needed.

### 2. Draft Casual Gamer VO Script (ElevenLabs-Ready)
- Write a conversational Indonesian gamer script (`~110–140` words, `45–60s`,
  casual *gue/lo* tone, surprising hook -> step-by-step walkthrough -> punchy CTA).
- Spell out Indonesian numbers in words (`seribu`, `enam belas Desember`,
  `dua puluh`) when preparing a script for **ElevenLabs** (`Eleven Multilingual v2`)
  so numbers are never misread in English.
- Save to `tasks/event-gaming/<slug>/vo-script.txt` and pass through
  `.agents/skills/ig-human/humanize.py` if needed.
- **If the user wants to voice it in ElevenLabs:** give them the clean copy-paste
  script block first and wait for their `.mp3`/`.wav`.
- **If the user wants full auto without external VO:** generate local VO via
  `uv run --with edge-tts python video-engine/scripts/generate_vo.py`.

### 3. Align Word Timings & Beat-Cut Gameplay via FFmpeg
- **For custom ElevenLabs / recorded audio:**
  1. Copy audio to `tasks/event-gaming/<slug>/vo.mp3` and
     `video-engine/public/event-gaming/<slug>/vo.mp3`.
  2. Measure exact phrase boundaries via
     `ffmpeg -i vo.mp3 -af "silencedetect=noise=-30dB:d=0.10" -f null -`.
  3. Build syllable-weighted word timings JSON aligned to those exact clause
     boundaries and save to `video-engine/src/event-gaming/<slug>.timings.json`.
- **Cut gameplay to match VO beats:**
  - Trim dead pauses and phone UI; order clips so every visual action matches
    the exact sentence being spoken (e.g., punchline hard-cut right on the hook
    twist).
  - Render `video-engine/public/event-gaming/<slug>/gameplay.mp4` (`1080×490`,
    `30fps`, `crf=18`, lanczos) with synced game SFX.
  - Pre-render `video-engine/public/event-gaming/<slug>/bg-blurred.mp4`
    (`1080×1920`, `30fps`, `scale=-2:1920,crop=1080:1920,boxblur=28:4,eq=brightness=-0.22:saturation=1.18`, muted)
    so Remotion renders cleanly without heavy CSS blur overhead.

### 4. Build Remotion Composition (`Opsi A` + `GamerStickmanOverlay`)
- Create `video-engine/src/event-gaming/<ComponentName>.tsx` and register it in
  `video-engine/src/Root.tsx` (`1080×1920`, `30fps`, `durationInFrames` matching
  VO duration + `~0.6s` clean outro).
- Stack layers strictly per `style-guide.md`:
  1. `bg-blurred.mp4` + dark vertical vignette
  2. `<GamerStickmanOverlay variant="bocil" position="top-center" words={ALL_WORDS} moodTimeline={...} />`
     with timed emotional beats (`salt` / `hype` / `point` / `talk` / `idle`)
  3. Full-bleed `gameplay.mp4` at `top: 600`, `width: 1080`, `height: 492`,
     `volume={0.16}`, subtle organic zoom on hook/closing
  4. Raw bold karaoke subtitles at `top: 1188` (no box, black stroke, gold
     active word `#FBBF24`)
  5. `<Audio src={staticFile('event-gaming/<slug>/vo.mp3')} volume={1.0} />`
- Keep **zero** headers, progress bars, info tables, or footers unless the user
  explicitly requests them.

### 5. Fast Visual QA & Final Render
- First render 3–6 still frames (via Remotion `still` or headless Edge
  storyboard sheet) to check character placement, mood switches, safe zones, and
  subtitle readability before full render.
- Render final MP4 to `hasil/event-gaming/<slug>/v1.mp4` (increment `v2.mp4`,
  `v3.mp4`, ... on revisions — never overwrite prior versions):
  ```powershell
  Push-Location video-engine
  node .\node_modules\@remotion\cli\remotion-cli.js render <CompositionId> "..\hasil\event-gaming\<slug>\v1.mp4" --browser-executable="C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --concurrency=4 --crf=18
  Pop-Location
  ```
- Verify with `ffprobe` (`1080×1920`, `30fps`, video + audio) and extract a 3×2
  `tasks/event-gaming/<slug>/verify-sheet.png` contact sheet to inspect visually
  before delivering links.
