---
name: ig-carousel
description: >-
  Write an Instagram or TikTok carousel narrative from a raw idea - cover hook
  options off 26 formulas, slide-by-slide copy, swipe bridges, and visual notes
  per slide - in the user's own voice and checked before designing. Use whenever
  the user wants a carousel script, slide copy, "make a carousel about X",
  "ubah ide jadi narasi carousel", or needs structured slide-by-slide text before
  passing it to ig-design.
---

# ig-carousel

## Project setup

Run commands from the project root. Paths beginning with `.agents/` are relative
to that root; bundled JSON files are relative to their skill folder. Use a
working Python 3 interpreter: examples use `uv run python` or `py -3 -X utf8` on
Windows; `python -X utf8` or `python3 -X utf8` also work. Inspect scripts before
first execution. Do not install packages or download a runtime just to use this
skill. If Python is unavailable, offer a manual review and explicitly mark tool
checks as not run; never invent scores or a PASS result.

Read the active brand folder under `.agents/instagram/` (see
[brand registry](../../instagram/README.md): `tugasin/`, `what-if/`, or
`creactixa/<brand>/`) — specifically its `brand-context.md`, `voice.md`, and
`swipe.md`. If the user has not named a brand, ask first before writing. If they
upload a new brand context, automatically create `.agents/instagram/creactixa/<slug>/`
from `creactixa/_template/`. If `voice.md` is missing or still a blank template,
use examples supplied by the user or ask for the missing voice details. Keep the
user's language. The English lexicon and English hook/CTA rules in `hookscore.py`
and `detect.py` are heuristics: for Indonesian or other languages, review
meaning, swipe flow, and CTAs manually, report limitations, and do not translate
text or add invented numbers just to raise a score.

Keep drafts and tool outputs in `tasks/<brand>/<slug>/`. Preserve the input
draft; write cleaned text to a separate output file. Never publish or send
content. Persistent brand context, voice, swipe, and log files belong only in
`.agents/instagram/<brand>/`; do not write to global assistant configuration.

---

Turns one raw idea into a swipe-worthy carousel that people actually finish and
save.

Two tools power this workflow and both actually run. Use them. Do not eyeball
the cover hook and do not guess whether a slide is a wall of text.

```bash
uv run python .agents/skills/ig-reel/hookscore.py hooks.txt                # rank 3 cover hook options
uv run python .agents/skills/ig-carousel/slides.py slides.txt --target 7   # audit slide density, pacing & swipe flow
```

## Before you write

1. Read `.agents/instagram/voice.md` if it exists. That is the user's voice
   profile: how they write, what they never say, and who they are talking to.
   If it does not exist, ask for **three of their own posts or carousels**,
   read them, infer the voice, and write the file.
2. Read `.agents/skills/ig-reel/hooks.json`. Use the same 26 proven hook
   formulas to generate cover angles, adapted for a static thumbnail that must
   be read in under 1.5 seconds.
3. If the idea is thin, do not pad it with fluff slides. Ask one batched
   question: what specific problem is being solved, who is it for, and what
   concrete proof, steps, or numbers do you have? A carousel needs substance
   worth saving.
4. If `.agents/instagram/swipe.md` (or `~/.claude/instagram/swipe.md`) exists,
   read it. The user's own outlier evidence beats generic defaults.

## The shape

A carousel wins on **two moments**: the cover (earning swipe #1 from the feed or
grid) and slide 2 (proving this is worth swiping to the end).

```
SLIDE 1        COVER HOOK   The claim. Readable at thumbnail size (<=10 words).
                            Optional sub-line (<=8 words) to earn the first swipe.
SLIDE 2        THE STAKE    Why this matters or the cost of the old way.
                            Zero greetings ("Halo guys", "Di post ini...").
SLIDE 3..N-2   THE BODY     One idea per slide (<=35 words). Clear headline +
                            tight body + visual note. Each slide pulls into the next.
SLIDE N-1      THE PAYOFF   The cheat sheet, before/after, or summary worth saving.
SLIDE N        THE ASK      One clear CTA (Save, Share, or Comment a keyword) +
                            echo one keyword from Slide 1 for clean closure.
```

Length: **5 to 10 slides** is the working range (7–8 slides is the sweet spot
for tutorials and breakdowns). Under 4 slides rarely justifies a carousel; over
10 slides triggers swipe fatigue unless every slide is ultra-visual.

## The loop

**1. Pick three cover hooks, not one.** Run the idea through
`.agents/skills/ig-reel/hooks.json`, choose three distinct formulas that
genuinely fit it, and write for each:
- Cover headline (`<=10` words, punchy at thumbnail size)
- Optional cover sub-line (`<=8` words)

Different formulas, not three rewrites of one.

**2. Score them.** Put the three cover headlines in `tasks/<slug>/hooks.txt`,
one per line, and run `.agents/skills/ig-reel/hookscore.py`. Show the user the
ranking. For Indonesian hooks, note that `hookscore.py` uses English heuristics
and pair the score with a manual clarity/curiosity check.

**3. Write the slide-by-slide narrative** on the winning hook. Format each slide
cleanly in `tasks/<slug>/slides.txt` separated by `---`:

```text
Slide 1 [COVER]
Headline: ...
Sub: ...
Visual: ...
---
Slide 2 [STAKE]
Headline: ...
Body: ...
Visual: ...
```

Keep copy tight, scannable, and written in the user's real voice. One idea per
slide.

**4. Audit the deck.** Run `slides.py tasks/<slug>/slides.txt --target {N}`.
Fix every flag:
- Cover headline over 10 words
- Wasted intro/greeting on Slide 2
- Any slide over 35 words (wall of text)
- 3+ consecutive body slides with nothing concrete (no number, tool, shortcut,
  or named example)
- Missing single CTA or missing callback on the last slide

Re-run after edits. After two revision rounds, report remaining flags rather
than looping indefinitely.

**5. Humanize it.** Read [ig-human](../ig-human/SKILL.md) and run `humanize.py`
and `detect.py` on the slide text before showing it so zero AI slop words, em
dashes, or invisible characters remain.

**6. Print the block.** Show the winning cover + full slide-by-slide narrative
(Headline, Body, Visual note per slide) in a clean fenced or structured block,
followed by:

```
CAROUSEL READY
hook:       #2 Negative Command, scored 82 STRONG
slides:     7 slides (avg 21 words/slide, max 31)
audit:      PASS (0 flags)
humanizer:  0 artefacts stripped, slop 100 PASS
next:       use $ig-design (.agents/skills/ig-design/SKILL.md) to render slides
            use $ig-caption (.agents/skills/ig-caption/SKILL.md) for the caption

Reply "yes" to log it, or tell me what to change.
```

Re-run `slides.py` if humanizing changes the slide copy. Report metrics from the
final draft.

**7. Never publish.** This skill produces the narrative and slide blueprint. On
"yes", append to `.agents/instagram/log.md` with the date, format (`carousel`),
hook formula used, slide count, and cover headline.

## Visual notes are part of the narrative

A carousel is read visually before every word is read. Every slide must include
a short `Visual:` note so `ig-design` (or a designer in Canva/Figma) knows what
carries the slide:
- **Cover:** focal object, big number, or contrast visual + plenty of breathing room.
- **Body slides:** screenshot crop, before/after split, highlighted shortcut key,
  or minimal icon/diagram — never raw paragraphs floating on an empty canvas.
- **Payoff slide:** clean checklist, comparison table, or cheat-sheet card that
  triggers the Save button.

## Rules that make the difference

- **One idea per slide.** If a slide has "selain itu" or "dan juga" introducing
  a second point, split it into two slides.
- **Numbers & specifics over adjectives.** `"Ctrl + E dalam 3 detik"` beats
  `"cara super cepat dan mudah"`.
- **Kill the intro slide.** Never spend Slide 2 saying *"Di postingan ini kita
  akan bahas..."*. Start the value or tension immediately.
- **Build swipe momentum.** End slides cleanly or with a micro-bridge so the
  reader naturally wants to see the next slide.
- **One ask at the end.** Save, Share, or Comment one keyword. Never ask for
  like + comment + share + follow + klik link di bio all at once.
- **Never fabricate.** No invented case studies, metrics, or results under the
  user's name. Use `{{angka kamu}}` when a real figure is needed and flag it.

## Example

```
/ig-carousel 3 cara menjumlahkan data di Excel dari level magang sampai senior
```

```
COVER HOOKS (scored)
  84  STRONG  #11 Numbered With A Favourite  "3 cara SUM di Excel: level magang sampai senior"
                                             sub: "Cara #3 cuma butuh 2 detik."
  76  STRONG  #2  Negative Command           "Stop ketik =SUM satu-satu di Excel"
                                             sub: "Pakai 1 tombol ini biar beres seketika."
  62  OK      #3  Nobody Tells You           "Jarang yang tahu tombol SUM otomatis di Excel"
                                             sub: "Padahal bikin kerjaan 5x lebih cepat."
```

CLI notes: exit code `1` from `slides.py` means `REVIEW` or `FIX` flags were
found, not a script crash. Read the report and revise. `--json` returns exit
code `0` with full structured metrics and a `verdict` field.
