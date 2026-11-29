#!/usr/bin/env python3
"""
Generate free Indonesian Neural TTS voiceover (edge-tts) + exact word-level
timestamps (JSON) + total audio duration (via ffprobe) for Remotion sync.
Automatically tightens long inter-sentence dead-air pauses (--max-gap) while
shifting word timestamps by the exact trimmed duration so subtitles & motion
stay millisecond-locked.

Run with:
  uv run --with edge-tts python3 video-engine/scripts/generate_vo.py \
    --text-file tasks/what-if/<slug>/vo-script.txt \
    --voice id-ID-ArdiNeural \
    --rate "+6%" \
    --max-gap 0.35 \
    --out-dir tasks/what-if/<slug>
"""

import argparse
import asyncio
import json
import subprocess
import tempfile
from pathlib import Path
import edge_tts


async def synthesize(text: str, voice: str, rate: str, pitch: str, out_mp3: Path) -> list[dict]:
    communicate = edge_tts.Communicate(
        text=text,
        voice=voice,
        rate=rate,
        pitch=pitch,
        boundary="WordBoundary",
    )
    words: list[dict] = []
    with open(out_mp3, "wb") as audio_file:
        async for chunk in communicate.stream():
            ctype = chunk["type"]
            if ctype == "audio":
                audio_file.write(chunk["data"])
            elif ctype == "WordBoundary":
                # offset & duration are in 100-nanosecond ticks (1e-7 s)
                start = chunk["offset"] / 10_000_000
                dur = chunk["duration"] / 10_000_000
                words.append({
                    "word": chunk["text"],
                    "start": round(start, 3),
                    "end": round(start + dur, 3),
                })
    return words


def probe_duration(audio_path: Path) -> float:
    res = subprocess.run(
        [
            "ffprobe",
            "-v", "error",
            "-show_entries", "format=duration",
            "-of", "default=noprint_wrappers=1:nokey=1",
            str(audio_path),
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    return round(float(res.stdout.strip()), 3)


def tighten_gaps(
    raw_mp3: Path,
    out_mp3: Path,
    words: list[dict],
    raw_duration: float,
    max_gap: float,
) -> tuple[list[dict], float]:
    """Trim inter-sentence pauses longer than max_gap and shift word timings identically."""
    if not words or max_gap <= 0:
        out_mp3.write_bytes(raw_mp3.read_bytes())
        return words, 0.0

    tail_pad = min(0.15, max_gap * 0.6)
    head_pad = max_gap - tail_pad

    # Build contiguous kept audio segments [(start, end), ...]
    segments: list[tuple[float, float]] = []
    seg_start = 0.0
    cuts: list[tuple[float, float]] = []

    for i in range(1, len(words)):
        prev_end = words[i - 1]["end"]
        next_start = words[i]["start"]
        gap = next_start - prev_end
        if gap > max_gap + 0.02:
            cut_start = round(prev_end + tail_pad, 4)
            cut_end = round(next_start - head_pad, 4)
            if cut_end > cut_start + 0.01:
                segments.append((seg_start, cut_start))
                cuts.append((cut_start, cut_end))
                seg_start = cut_end

    end_limit = min(raw_duration, round(words[-1]["end"] + 0.28, 4))
    if end_limit > seg_start + 0.02:
        segments.append((seg_start, end_limit))

    if not cuts:
        out_mp3.write_bytes(raw_mp3.read_bytes())
        return words, 0.0

    filter_parts = []
    concat_inputs = []
    for idx, (s, e) in enumerate(segments):
        filter_parts.append(f"[0:a]atrim=start={s:.4f}:end={e:.4f},asetpts=PTS-STARTPTS[a{idx}]")
        concat_inputs.append(f"[a{idx}]")
    filter_parts.append(f"{''.join(concat_inputs)}concat=n={len(segments)}:v=0:a=1[out]")
    filter_complex = ";".join(filter_parts)

    subprocess.run(
        [
            "ffmpeg", "-y", "-loglevel", "error",
            "-i", str(raw_mp3),
            "-filter_complex", filter_complex,
            "-map", "[out]",
            "-c:a", "libmp3lame",
            "-q:a", "2",
            str(out_mp3),
        ],
        check=True,
    )

    # Shift every word by the cumulative trimmed duration occurring before it
    shifted: list[dict] = []
    for w in words:
        offset = sum(ce - cs for cs, ce in cuts if ce <= w["start"] + 0.001)
        shifted.append({
            "word": w["word"],
            "start": round(max(0.0, w["start"] - offset), 3),
            "end": round(max(0.0, w["end"] - offset), 3),
        })

    trimmed_total = round(sum(ce - cs for cs, ce in cuts), 3)
    return shifted, trimmed_total


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate Indonesian VO + word timestamps via edge-tts")
    parser.add_argument("--text-file", required=True, help="UTF-8 text file containing the VO script")
    parser.add_argument("--voice", default="id-ID-ArdiNeural", help="edge-tts voice name")
    parser.add_argument("--rate", default="+6%", help="Speaking rate adjustment, e.g. +6%, +10%, -5%")
    parser.add_argument("--pitch", default="+0Hz", help="Pitch adjustment, e.g. +0Hz, -2Hz")
    parser.add_argument("--max-gap", type=float, default=0.35, help="Max silence gap between sentences in seconds (0 to disable)")
    parser.add_argument("--out-dir", required=True, help="Output directory for vo.mp3 and vo-timings.json")
    args = parser.parse_args()

    out_dir = Path(args.out_dir).resolve()
    out_dir.mkdir(parents=True, exist_ok=True)
    text = Path(args.text_file).read_text(encoding="utf-8").strip()

    out_mp3 = out_dir / "vo.mp3"
    out_json = out_dir / "vo-timings.json"

    with tempfile.TemporaryDirectory() as tmpdir:
        raw_mp3 = Path(tmpdir) / "raw.mp3"
        words = asyncio.run(synthesize(text, args.voice, args.rate, args.pitch, raw_mp3))
        raw_duration = probe_duration(raw_mp3)
        words, trimmed_sec = tighten_gaps(raw_mp3, out_mp3, words, raw_duration, args.max_gap)

    duration = probe_duration(out_mp3)

    payload = {
        "voice": args.voice,
        "rate": args.rate,
        "pitch": args.pitch,
        "maxGapSec": args.max_gap,
        "trimmedSilenceSec": trimmed_sec,
        "durationSec": duration,
        "wordCount": len(words),
        "text": text,
        "words": words,
    }
    out_json.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Generated {out_mp3.name} ({duration:.2f}s, {len(words)} words, trimmed {trimmed_sec:.2f}s dead air) -> {out_json.name}")


if __name__ == "__main__":
    main()
