---
name: ig-whatif-video
description: >-
  Create automated 9:16 vertical motion-graphics Reels/TikTok videos for the
  "What If" account using local Remotion, free Indonesian neural voiceover
  (edge-tts), and the locked Pure Kinetic Type visual style. Use when asked to
  make a What If video, motion Reel, or animated hypothetical explainer.
---

# ig-whatif-video

Produce complete, voiced, 9:16 vertical MP4 videos (`1080 x 1920`, 30fps) for
the **What If** (`@whatif.media21`) account from a raw hypothetical idea (*"Bagaimana
jika..."*) across any niche (kehidupan, asmara, kejadian alam, game, sains).

## Source of Truth

Always read `.agents/instagram/what-if/style-guide.md` and respect its
locked visual system before writing scenes:

- **Primary style:** Direction C — Pure Kinetic Type (matte dark canvas with
  subtle film grain, clean `@whatif.media21` watermark header, zero rounded SaaS boxes,
  `Fraunces` + `Instrument Serif` italic + `DM Sans`, giant focal numbers or
  minimal vector motifs, hairline connectors, raw non-box kinetic subtitles).
- **Optional scene variations:** Direction A (sharp Swiss editorial horizontal
  rules) or Direction B (tilted analog paper slip + tape) only when the beat
  specifically benefits from structured comparison or a direct quote.
- **Anti-patterns (forbidden):** No fake story progress bars, no glowing neon
  pill badges, no robotic `EP.01` / `NICHE:` tags, no rounded SaaS cards, and
  no translucent rounded boxes behind subtitles.
- **Cross-niche accents:** Pick the accent pair matching the episode's niche
  from `style-guide.md` while keeping the matte dark canvas consistent.

## Workflow

1. **Draft a casual Indonesian script & VO (`20–45` seconds):**
   - Conversational, curious, grounded Indonesian (*santai, nggak menggurui*).
   - Break into 4–6 clear visual beats (Hook -> Sisi 1 / Fase 1 -> Twist / Sisi 2
     -> Refleksi Penutup).
   - Run `ig-human` (`humanize.py`) on the VO script when substantial copy is
     written so zero AI slop or invisible characters remain.

2. **Generate free Indonesian VO + exact word timestamps (0 API keys):**
   ```bash
   uv run --with edge-tts python3 video-engine/scripts/generate_vo.py \
     --text-file tasks/what-if/<nama-konten>/vo-script.txt \
     --voice id-ID-ArdiNeural \
     --rate "+6%" \
     --max-gap 0.35 \
     --out-dir tasks/what-if/<nama-konten>
   ```
   - Voices: `id-ID-ArdiNeural` (male, friendly) or `id-ID-GadisNeural` (female,
     friendly). If the user supplies their own audio file (e.g. Google AI Studio
     TTS or manual recording), measure its duration with `ffprobe` and use it
     directly instead.
   - Outputs `vo.mp3` and `vo-timings.json` (word-level start/end seconds and
     exact total audio duration).

3. **Build synced Remotion composition in `video-engine/` (Hybrid Visuals):**
   - Copy `vo.mp3` into `video-engine/public/episodes/<nama-konten>/vo.mp3` and
     `vo-timings.json` into `video-engine/src/episodes/<nama-konten>.timings.json`
     so the Remotion project stays portable across machines even without `tasks/`.
   - **Hybrid Character + Scene Illustrations:** Use `WhatIfShell`
     (`video-engine/src/components/WhatIfShell.tsx`), the official mascot
     `ZineKid` (`video-engine/src/components/ZineKid.tsx`) on Hook & Closing,
     and generate 2–4 custom **raw ink zine** scene illustrations (`scene-02.jpg`,
     `scene-03.jpg`, ...) via `image-generator` (following the locked `#0d0e11`
     matte off-black + `#f4f1ea` ink + single accent color prompt in
     `style-guide.md`), rendered cleanly with `SceneIllustration`
     (`video-engine/src/components/SceneIllustration.tsx`) on story/twist beats.
   - Author the episode composition (`1080 x 1920`, `30fps`, exact frame
     count derived from `durationSec * 30 + 24` buffer frames).
   - Drive scene transitions and word-by-word highlighted subtitles directly
     from the timings JSON so audio and motion stay locked in sync.
   - Keep visual elements inside Reels safe zones (top margin >= 120px, bottom
     margin >= 270px).

4. **Fast Visual QA & Render final MP4 to `hasil/what-if/<nama-konten>/`:**
   ```bash
   # Optional first-time machine check (Node, Chrome/Edge, FFmpeg, offline fonts)
   cd video-engine && npm run doctor

   # Fast 6-frame contact sheet (~10s) before full render -> tasks/what-if/<nama-konten>/qa-sheet.png
   cd video-engine && npm run qa -- <CompositionId> <nama-konten>

   # Auto-detect browser, render final MP4, run ffprobe, and generate verify-sheet.png
   cd video-engine && npm run render:episode -- <CompositionId> <nama-konten>
   ```
   - Save **only** the final upload-ready `.mp4` inside `hasil/what-if/<nama-konten>/`
     (`hasil/` is gitignored and stays local).
   - Keep working files (scripts, `vo.mp3`, `vo-timings.json`, `qa-sheet.png`,
     `verify-sheet.png`, `manifest.txt`) inside `tasks/what-if/<nama-konten>/`.

5. **Visual & audio QA before delivery:**
   - Inspect `tasks/what-if/<nama-konten>/qa-sheet.png` (before full render) and
     `verify-sheet.png` (after render) visually for clipping, safe-zone overlap,
     offline font loading, and visual consistency with Direction C.
   - Verify the `ffprobe` output printed by `render:episode` (resolution
     `1080x1920`, `30fps`, video + audio stream, duration).
   - Fix any visible defects and re-render before returning links. Do not upload
     or publish unless separately requested.
