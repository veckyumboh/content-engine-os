#!/usr/bin/env python3
"""
slides.py - audit a carousel narrative before you design it.

Parses a slide-by-slide draft (separated by `---` or `Slide N` headers) and
checks the mechanics that make people swipe to the end and hit Save:
  - Total slide count (sweet spot 5-10, or against --target)
  - Slide 1 cover scannability (headline <= 10 words, concrete marker)
  - Slide 2 anti-fluff check (flags wasted intros/greetings)
  - Per-slide word density (flags walls of text over --max-words, default 35)
  - Concrete pacing (flags 3+ consecutive body slides with no concrete marker)
  - Final slide CTA & callback to Slide 1

Pure Python 3 standard library. Zero external dependencies.

Usage
  python3 slides.py slides.txt
  python3 slides.py slides.txt --target 7
  python3 slides.py slides.txt --max-words 35 --json
"""

import argparse
import json
import re
import sys

WORD_RE = re.compile(r"[A-Za-z0-9$%'’+\-]+")
CONCRETE_RE = re.compile(
    r"(?:Rp\s?\d|\$\s?\d|\b\d[\d.,]*\s?(?:%|x|s|m|k|jt|juta|rb|ribu|detik|menit|jam|hari|tahun|cara|tombol|langkah|slide)?\b"
    r"|\b(?:Ctrl|Alt|Shift|Cmd|Tab|Enter|F[1-9]|F1[0-2])\s*\+\s*[A-Za-z0-9]+"
    r"|=[A-Z]{2,}\b"
    r"|(?<!^)\b[A-Z][a-z]{2,}\b)",
    re.MULTILINE,
)

WASTED_INTRO_RE = re.compile(
    r"\b(?:halo\s+guys|hai\s+semua|di\s+(?:postingan|carousel|konten)\s+(?:ini|kali\s+ini)"
    r"|kali\s+ini\s+kita\s+akan|yuk\s+simak|in\s+this\s+(?:post|carousel)|welcome\s+back)\b",
    re.IGNORECASE,
)

CTA_GROUPS = {
    "save": re.compile(r"\b(?:save|simpan|bookmark)\b", re.IGNORECASE),
    "share": re.compile(r"\b(?:share|bagikan|kirim)\b", re.IGNORECASE),
    "comment": re.compile(r"\b(?:komen|komentar|comment|tulis)\b", re.IGNORECASE),
    "follow": re.compile(r"\b(?:follow|ikuti)\b", re.IGNORECASE),
    "dm": re.compile(r"\bdm\b", re.IGNORECASE),
}

STOPWORDS = {
    # English
    "the", "a", "an", "and", "or", "but", "if", "of", "to", "in", "on", "for",
    "with", "that", "this", "it", "is", "are", "was", "were", "be", "been",
    "you", "your", "i", "my", "me", "we", "our", "they", "them", "so", "just",
    "not", "no", "do", "did", "does", "have", "has", "had", "will", "can", "at",
    "as", "by", "from", "out", "up", "off", "one", "all",
    # Indonesian
    "yang", "dan", "di", "ke", "dari", "ini", "itu", "untuk", "buat", "dengan",
    "pada", "adalah", "jadi", "bisa", "akan", "tidak", "nggak", "gak", "tak",
    "kamu", "lo", "lu", "gue", "gw", "aku", "kita", "kami", "mereka", "nya",
    "atau", "tapi", "tetapi", "kalau", "jika", "bila", "agar", "biar", "supaya",
    "cuma", "hanya", "lebih", "paling", "sudah", "udah", "belum", "masih",
    "cara", "dalam", "ada", "hal", "orang", "waktu", "saat", "aja", "saja",
}

COVER_MAX_WORDS = 10
DEFAULT_MAX_WORDS = 35
MIN_SLIDES = 5
MAX_SLIDES = 10
ABSTRACT_RUN = 3


def count_words(text: str) -> list[str]:
    cleaned = re.sub(r"(?<=\d)[,.](?=\d)", "", text)
    return WORD_RE.findall(cleaned)


def parse_slides(raw: str) -> list[dict]:
    """Split raw text into slides via `---` dividers or `Slide N` headings."""
    text = raw.strip()
    if not text:
        return []

    if re.search(r"(?m)^\s*---+\s*$", text):
        chunks = [c.strip() for c in re.split(r"(?m)^\s*---+\s*$", text) if c.strip()]
    elif re.search(r"(?im)^\s*(?:#+\s*)?slide\s+\d+", text):
        chunks = [
            c.strip()
            for c in re.split(r"(?im)(?=^\s*(?:#+\s*)?slide\s+\d+)", text)
            if c.strip()
        ]
    else:
        chunks = [c.strip() for c in re.split(r"\n\s*\n", text) if c.strip()]

    slides = []
    for idx, chunk in enumerate(chunks, start=1):
        headline = ""
        sub = ""
        body_lines = []
        visual = ""
        copy_lines = []

        for raw_line in chunk.splitlines():
            line = raw_line.strip()
            if not line:
                continue
            # Skip explicit "Slide 1 [COVER]" header line
            if re.match(r"^(?:#+\s*)?slide\s+\d+\b", line, re.IGNORECASE):
                continue
            m = re.match(r"^(headline|judul|title|sub|subtitle|body|isi|text|copy|visual|desain)\s*:\s*(.*)$", line, re.IGNORECASE)
            if m:
                key = m.group(1).lower()
                val = m.group(2).strip()
                if key in ("headline", "judul", "title"):
                    headline = val
                    if val:
                        copy_lines.append(val)
                elif key in ("sub", "subtitle"):
                    sub = val
                    if val:
                        copy_lines.append(val)
                elif key in ("visual", "desain"):
                    visual = val
                else:
                    if val:
                        body_lines.append(val)
                        copy_lines.append(val)
            else:
                if not headline:
                    headline = line
                else:
                    body_lines.append(line)
                copy_lines.append(line)

        full_copy = "\n".join(copy_lines).strip()
        if not full_copy:
            continue

        slides.append({
            "n": len(slides) + 1,
            "headline": headline,
            "sub": sub,
            "body": " ".join(body_lines).strip(),
            "visual": visual,
            "copy": full_copy,
            "words": len(count_words(full_copy)),
            "headline_words": len(count_words(headline)),
            "lines": len(copy_lines),
            "concrete": len(CONCRETE_RE.findall(full_copy)),
            "role": "",
            "flags": [],
        })
    return slides


def analyse(raw: str, target: int | None = None, max_words: int = DEFAULT_MAX_WORDS) -> dict | None:
    slides = parse_slides(raw)
    if not slides:
        return None

    total = len(slides)
    slides[0]["role"] = "COVER"
    if total >= 2:
        slides[1]["role"] = "STAKE"
    if total >= 3:
        slides[-1]["role"] = "CTA"
    if total >= 5:
        slides[-2]["role"] = "PAYOFF"
    for s in slides:
        if not s["role"]:
            s["role"] = "BODY"

    notes = []
    flag_count = 0

    # 1. Slide count check
    if total < MIN_SLIDES:
        notes.append(f"Only {total} slides. Carousels under {MIN_SLIDES} slides rarely earn saves; aim for {MIN_SLIDES}-{MAX_SLIDES}.")
        flag_count += 1
    elif total > MAX_SLIDES:
        notes.append(f"{total} slides is long (over {MAX_SLIDES}). Cut redundant slides to avoid swipe fatigue.")
        flag_count += 1

    if target is not None and total != target:
        diff = total - target
        direction = f"{diff} over" if diff > 0 else f"{-diff} under"
        notes.append(f"Slide count is {direction} target ({total} vs target {target}).")

    # 2. Cover check
    cover = slides[0]
    if cover["headline_words"] > COVER_MAX_WORDS:
        msg = f"cover headline has {cover['headline_words']} words (keep <= {COVER_MAX_WORDS} for thumbnail readability)"
        cover["flags"].append(msg)
        notes.append(f"Slide 1: {msg}.")
        flag_count += 1
    if cover["concrete"] == 0:
        msg = "no concrete marker (number, tool, shortcut, or named subject) on cover"
        cover["flags"].append(msg)
        notes.append(f"Slide 1: {msg}.")

    # 3. Slide 2 wasted intro check
    if total >= 2 and WASTED_INTRO_RE.search(slides[1]["copy"]):
        msg = "wasted intro/greeting on Slide 2 — jump straight into the stake or value"
        slides[1]["flags"].append(msg)
        notes.append(f"Slide 2: {msg}.")
        flag_count += 1

    # 4. Per-slide density & visual note check
    missing_visual = []
    for s in slides:
        if s["words"] > max_words:
            msg = f"{s['words']} words (wall of text; aim for <= {max_words})"
            s["flags"].append(msg)
            flag_count += 1
        if not s["visual"]:
            missing_visual.append(s["n"])

    overloaded = [s["n"] for s in slides if s["words"] > max_words]
    if overloaded:
        notes.append(f"Slide(s) {', '.join(map(str, overloaded))} exceed {max_words} words. Split or tighten so each slide is scannable in 3 seconds.")
    if missing_visual:
        notes.append(f"Slide(s) {', '.join(map(str, missing_visual))} have no Visual note. Add a short visual cue for ig-design.")

    # 5. Concrete pacing check across body slides
    run, start = 0, None
    for s in slides[1:-1] if total >= 3 else []:
        if s["concrete"] == 0:
            run += 1
            start = start if start is not None else s["n"]
            if run == ABSTRACT_RUN:
                notes.append(f"Slides {start}-{s['n']} have no concrete numbers, shortcuts, or named examples. Add something checkable.")
                flag_count += 1
        else:
            run, start = 0, None

    # 6. Final slide CTA & callback check
    last = slides[-1]
    cta_intents = sorted(k for k, pat in CTA_GROUPS.items() if pat.search(last["copy"]))
    if not cta_intents:
        msg = "no clear CTA on final slide (add one ask: Save, Share, or Comment)"
        last["flags"].append(msg)
        notes.append(f"Slide {last['n']}: {msg}.")
        flag_count += 1
    elif len(cta_intents) >= 3:
        msg = f"multiple competing CTAs ({', '.join(cta_intents)}); pick one ask"
        last["flags"].append(msg)
        notes.append(f"Slide {last['n']}: {msg}.")
        flag_count += 1

    first_tokens = {w.lower() for w in count_words(cover["copy"]) if w.lower() not in STOPWORDS and len(w) > 2}
    last_tokens = {w.lower() for w in count_words(last["copy"]) if w.lower() not in STOPWORDS and len(w) > 2}
    callback = sorted(first_tokens & last_tokens)
    if callback:
        notes.append(f"Callback: final slide echoes \"{', '.join(callback[:3])}\" from Slide 1 for clean closure.")
    else:
        notes.append("No callback: final slide shares no keyword with Slide 1. Echoing one keyword from the cover makes the ending land cleaner.")

    avg_words = round(sum(s["words"] for s in slides) / total, 1)
    max_slide_words = max(s["words"] for s in slides)

    if flag_count == 0:
        verdict = "PASS"
    elif flag_count <= 2:
        verdict = "REVIEW"
    else:
        verdict = "FIX"

    return {
        "verdict": verdict,
        "flag_count": flag_count,
        "slide_count": total,
        "target": target,
        "max_words_limit": max_words,
        "total_words": sum(s["words"] for s in slides),
        "avg_words": avg_words,
        "max_slide_words": max_slide_words,
        "slides": slides,
        "notes": notes,
    }


def render(a: dict, out=sys.stdout) -> None:
    head = (
        f"CAROUSEL AUDIT  ·  {a['slide_count']} slides  ·  "
        f"avg {a['avg_words']}w (max {a['max_slide_words']}w)  ·  {a['verdict']}"
    )
    if a["target"]:
        head += f"  ·  target {a['target']}"
    print("\n" + head, file=out)
    print("=" * max(len(head), 76), file=out)
    for s in a["slides"]:
        vis = "vis:ok" if s["visual"] else "vis:--"
        preview = s["headline"] or s["copy"].splitlines()[0]
        if len(preview) > 54:
            preview = preview[:51] + "..."
        print(f"  S{s['n']:02d}  {s['role']:<7} {s['words']:>3}w  {vis}  {preview}", file=out)
        for f in s["flags"]:
            print(f"       {'':<7} {'':>3}   {'':<6}  ^ {f}", file=out)
    print("-" * max(len(head), 76), file=out)
    for n in a["notes"]:
        print(f"  - {n}", file=out)
    print("", file=out)


def main() -> None:
    ap = argparse.ArgumentParser(description="Audit an Instagram/TikTok carousel script before design.")
    ap.add_argument("input", nargs="?", default="-", help="carousel script file, or - for stdin")
    ap.add_argument("--target", type=int, help="target slide count (e.g. 7)")
    ap.add_argument("--max-words", type=int, default=DEFAULT_MAX_WORDS, help=f"max words per slide (default {DEFAULT_MAX_WORDS})")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    raw = sys.stdin.read() if args.input == "-" else open(args.input, encoding="utf-8").read()
    a = analyse(raw, target=args.target, max_words=args.max_words)
    if not a:
        print("empty carousel script", file=sys.stderr)
        sys.exit(2)

    if args.json:
        print(json.dumps(a, indent=2, ensure_ascii=False))
        sys.exit(0)

    render(a)
    sys.exit(0 if a["verdict"] == "PASS" else 1)


if __name__ == "__main__":
    main()
