---
name: ig-human
description: >-
  Strip the machine fingerprint out of any draft - em dashes, AI slop words,
  invisible format characters - and score it against a five-check detection
  panel before it goes out. Use whenever text needs to sound human, when the
  user says humanize, "does this sound like AI", "remove the em dashes",
  "de-slop this", "this sounds like ChatGPT", or before any caption, script,
  comment, reply or DM is shown to the user.
---

# ig-human

## Codex project setup

Run commands from the project root. Paths beginning with `.agents/` are relative
 to that root; bundled JSON files are relative to this skill folder. Use a working
 Python 3 interpreter: examples use `py -3 -X utf8` on Windows; `python -X utf8`
 or `python3 -X utf8` also work. If the launcher reports no installation, locate
 an installed interpreter and invoke its full path. Inspect scripts before first
 execution. Do not install packages or download a runtime just to use this skill.
 If Python is unavailable, offer a manual review and explicitly mark tool checks
 as not run; never invent scores, timings, or a PASS result.

Read the active brand's `voice.md` under `.agents/instagram/<brand>/` (see
[brand registry](../../instagram/README.md)) when it contains a completed
profile. If it is missing or still a blank template, use examples supplied by
the user or ask for the missing voice details. Keep the user's language. The
English lexicon and English hook/CTA/pronoun rules are heuristics: for
Indonesian or other languages, review meaning and CTAs manually, report
limitations, and do not translate text or add invented numbers just to raise a
score. Timing is a word-count estimate. Use a measured speaking rate when
available.

Keep drafts and tool outputs in a task folder under the project root. Preserve
 the input draft; write cleaned text to a separate output file. Never publish
 or send content. Persistent voice, swipe, and log files belong only in
 `.agents/instagram/`; do not write to global assistant configuration.

Two tools live in this folder and they both actually run. Use them. Do not
eyeball this.

```bash
py -3 -X utf8 .agents/skills/ig-human/humanize.py draft.txt --report        # clean it, show what changed
py -3 -X utf8 .agents/skills/ig-human/detect.py draft.txt                    # score it, five checks
py -3 -X utf8 .agents/skills/ig-human/detect.py before.txt after.txt         # prove the delta
```

Both read `slop.json`: 154 stock words and phrases with plain-English
replacements, 18 invisible character classes, 11 typographic substitutions and
16 structural tells. The last block of each list is Instagram-specific, the
vocabulary that only shows up in captions and voiceovers. It is meant to be
edited. If the user has a word they always use that the lexicon strips, take it
out of the file.

## Why this matters more on Instagram than it looks

Captions are short and scripts get said out loud. A written-sounding line in a
600-character caption is a larger share of the text than the same line in an
essay, and a voiceover that nobody could say naturally is obvious in the first
take. The tell here is not a detector flagging the post. The tell is a person
scrolling past something that reads like a brand, or a creator stumbling over
their own script.

## What gets fixed automatically

**1. Invisible characters.** Zero-width spaces and joiners, word joiners, soft
hyphens, byte-order marks, Unicode tag characters, invisible separators,
non-breaking and narrow spaces. A keyboard does not produce these. They survive
copy-paste, they are invisible in every editor, and they are the most
mechanical thing in generated text. `humanize.py` deletes every one, including
any remaining Unicode format character it does not have a name for.

**2. Typography.** Em dash to comma, en dash to hyphen, curly quotes to
straight, ellipsis to three dots, bullet character to hyphen. The em dash pass
is the one that matters: it collapses the dash to a comma and then cleans up
the double punctuation and orphaned periods that leaves behind.

**3. The slop lexicon.** delve, leverage, robust, seamless, crucial, testament
to, "in today's fast-paced world", plus the Instagram block: "stop scrolling",
"in today's video", "follow for more", "tag someone who needs this", "the
algorithm loves", "run don't walk". Each swapped for a plain word or deleted,
with capitalisation preserved and URLs left untouched.

## What does NOT get fixed automatically

Structural tells get **flagged, not rewritten**, because changing the shape of
a sentence needs judgement:

- "It's not just X, it's Y" and "not only X but also Y"
- Rule-of-three triads
- Rhetorical one-word question lines: "The result?"
- The video preamble: "in this video I'm going to show you"
- Emoji bullet lists
- Three or more shouted words in a row
- Hashtag walls
- Reflex bait: "follow for more", "tag someone who", "double tap if"

That list is your job. Rewrite each flagged line by hand, keeping the meaning,
then re-run `detect.py`. This is the part that moves the score from REVIEW to
PASS, and it is the part a script cannot do.

## The five checks

`detect.py` scores five signals 0-100, higher is more human:

| check | what it measures | machine looks like |
| --- | --- | --- |
| BURSTINESS | sentence-length variation | every sentence the same length |
| SPECIFICITY | numbers, names, concrete markers per 100 words | abstract nouns, no figures |
| SLOP DENSITY | lexicon hits per 100 words | stock vocabulary |
| FINGERPRINT | invisible chars, em dashes, curly quotes per 1k chars | typographically perfect |
| VOICE | contractions, person, structural tells | no contractions, staged reveals |

The verdict weights the mean at 60% and the **weakest single check** at 40%,
because one signal is enough. PASS needs an overall of 70+ with no check
below 55.

## Say this honestly

These are five local heuristics modelled on the signals public detectors key
on. They run entirely on the user's machine and nothing is uploaded. They are
**not** GPTZero, Originality, Copyleaks, Winston or Turnitin, they do not call
those APIs, and they cannot promise those verdicts. Fixing what they measure
does tend to move those numbers, because they are measuring the same underlying
things. That is the claim. Do not make a bigger one on the user's behalf, and
do not tell a user their text is undetectable.

## Order of operations

1. `py -3 -X utf8 .agents/skills/ig-human/humanize.py draft.txt -o clean.txt --report`
2. Read the structural flags. Rewrite those lines yourself.
3. `py -3 -X utf8 .agents/skills/ig-human/detect.py draft.txt clean.txt` to show the before and after.
4. Review the weakest check and revise when it improves the text. Stop after two revision rounds and explain remaining flags. Short texts may never reach PASS because checks return 50 for insufficient text; non-English scores also need manual interpretation.
5. Show the user the cleaned text and the score. Never the score alone.

The invisible-character pass can alter emoji joined with zero-width joiners and scripts that use format characters. Compare the cleaned text with the original; keep intentional characters when needed. A score cannot establish authorship or prove a watermark exists.

CLI notes: exit code 1 from the text report can mean a low score or REVIEW/FIX, rather than an execution failure. Read the report. JSON modes in hookscore.py and detect.py return 0 even for low scores, so inspect their verdict fields. Errors or missing tools must be reported explicitly.
