#!/usr/bin/env python3
"""
Generate free Indonesian Neural TTS voiceover (edge-tts) + exact word-level
timestamps (JSON) + total audio duration (via ffprobe) for Remotion sync.

Run with:
  uv run --with edge-tts python3 video-engine/scripts/generate_vo.py \
    --text-file tasks/<slug>/vo-script.txt \
    --voice id-ID-ArdiNeural \
    --rate "+4%" \
    --out-dir tasks/<slug>
"""

import argparse
import asyncio
import json
import subprocess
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


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate Indonesian VO + word timestamps via edge-tts")
    parser.add_argument("--text-file", required=True, help="UTF-8 text file containing the VO script")
    parser.add_argument("--voice", default="id-ID-ArdiNeural", help="edge-tts voice name")
    parser.add_argument("--rate", default="+4%", help="Speaking rate adjustment, e.g. +4%, -5%")
    parser.add_argument("--pitch", default="+0Hz", help="Pitch adjustment, e.g. +0Hz, -2Hz")
    parser.add_argument("--out-dir", required=True, help="Output directory for vo.mp3 and vo-timings.json")
    args = parser.parse_args()

    out_dir = Path(args.out_dir).resolve()
    out_dir.mkdir(parents=True, exist_ok=True)
    text = Path(args.text_file).read_text(encoding="utf-8").strip()

    out_mp3 = out_dir / "vo.mp3"
    out_json = out_dir / "vo-timings.json"

    words = asyncio.run(synthesize(text, args.voice, args.rate, args.pitch, out_mp3))
    duration = probe_duration(out_mp3)

    payload = {
        "voice": args.voice,
        "rate": args.rate,
        "pitch": args.pitch,
        "durationSec": duration,
        "wordCount": len(words),
        "text": text,
        "words": words,
    }
    out_json.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Generated {out_mp3.name} ({duration:.2f}s, {len(words)} words) -> {out_json.name}")


if __name__ == "__main__":
    main()
