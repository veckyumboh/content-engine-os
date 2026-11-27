---
name: ig-design
description: >-
  Create Instagram or TikTok image posts and carousel slides from the user's
  existing visual template. Use when asked to make a social-media design,
  adapt a template to new content, or prepare visual assets from a brief.
  Do not use for a spoken Reel script or caption alone.
---

# ig-design

Turn a content brief and an approved visual reference into exportable images.
The user's existing design is the source of truth for layout, typography,
colors, branding, and visual tone. Do not invent a brand system when a template
is available.

## Inputs

Accept a plain-language request or a structured brief. Resolve these fields
from the request and available project files:

- Topic and the one point the viewer should remember.
- Platform and format: Instagram feed image/carousel, TikTok photo carousel,
  or a vertical visual for video. If unspecified, choose the format that fits
  the supplied template and say which you chose.
- Template file or reference image, including any editable source, fonts,
  logos, and illustrations supplied with it.
- Exact text, facts, CTA, and any required handle or credit.

Look for the active brand's templates under `.agents/instagram/<brand>/design-templates/`
(see [brand registry](../../instagram/README.md): `tugasin/`, `what-if/`, or
`creactixa/<brand>/`) or in attachments named in the request. If the user has
not named a brand, ask first. If they upload a new brand context or visual
template for a new CREACTIXA client, automatically create
`.agents/instagram/creactixa/<slug>/` from `creactixa/_template/`. If no usable
template is present, ask for one before claiming the output follows the user's
design. Read `<brand-dir>/brand-context.md` and `<brand-dir>/voice.md` when
useful; unknown fields are not permission to invent facts.

For the Tugasin tutorial carousel series, read
`.agents/instagram/tugasin/design-templates/tutorial-style.md` and inspect its
three referenced images. They are flattened examples, so produce an editable
recreation when adapting them to new text. A newer user-supplied template
overrides this series reference.

## Design workflow

1. Inspect the reference and identify its reusable structure: canvas ratio,
   margins, type hierarchy, colors, image treatment, recurring elements, and
   where text can safely change. Preserve the recognizable template while
   fitting the new content.
2. Draft concise on-image text in the user's language. Keep one main idea per
   image. For a carousel, make the cover understandable at thumbnail size and
   give each following slide a distinct purpose. Use `ig-human` if substantial
   copy needs polishing; use `ig-caption` only when a caption is requested.
3. Create the design with an available editor or code-native method that can
   actually reproduce the template. Prefer adapting supplied editable files.
   If only a flattened reference exists, recreate it closely and label the
   result as a recreation. Use image generation only when the brief needs new
   bitmap artwork, not to redraw the user's layout or text.
4. Export a separate image for each slide, plus an editable source when the
   chosen method supports one. Preserve the reference files. Select dimensions
   appropriate to the requested platform and template; verify current platform
   requirements when exact publishing specifications matter.
5. Inspect every exported image at full size and phone-like preview size.
   Check legibility, clipping, text accuracy, slide order, and consistency with
   the supplied design. Fix visible defects before delivery.

Save only the final exportable slide images (e.g. `slide-01.png`,
`slide-02.png`, ...) in a brand-scoped folder under `hasil/` (e.g.
`hasil/<brand>/<nama-konten>/` or `hasil/creactixa/<klien>/<nama-konten>/`) so
the output folder stays clean, local (gitignored), and ready to upload. Keep
working files — editable sources, textures, copy drafts, contact-sheet previews,
and `manifest.txt` — together in `tasks/<brand>/<nama-konten>/`.

Return the preview and links to the exported files. Never claim that a design
was rendered or checked if only copy or a plan was produced. Do not upload,
send, schedule, or publish content unless the user separately requests that
action and the required connection is available.
