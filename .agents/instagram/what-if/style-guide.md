# Brand & Visual Style Guide — What If (`@whatif.media21`)

Panduan gaya visual dan suara untuk akun video pendek (Instagram Reels / TikTok 9:16 `1080 x 1920`) bertema **"What If / Bagaimana Jika..."** lintas niche (kehidupan, asmara, kejadian alam, game, dll).

---

## 1. Gaya Utama (Locked Primary Style)
**Direction C — Pure Kinetic Type** (`style-references/v2-c-kinetic.png`)

- **Canvas:** Matte off-black (`#0d0e11` dengan radial lembut `#1c1d22`) + overlay *analog film grain* tipis (`opacity ~0.08`).
- **Header (Style 4 — Clean Minimal):** Hanya watermark halus `@whatif.media21` di tengah atas (`DM Sans` 500, `rgba(255,255,255,0.36)`, tanpa kotak/pill/progress bar). Bisa juga dihilangkan total di scene tertentu.
- **Struktur Visual:** **Nol kotak / nol kartu rounded.** Fokus penuh pada tipografi besar yang ekspresif, angka atau ilustrasi vektor sederhana sebagai *focal point*, garis penghubung tipis (`1–2px`), dan ruang napas luas.
- **Tipografi:**
  - Display / Judul: `Fraunces` (600–700) dengan penekanan *italic* berwarna aksen.
  - Angka / Fase Besar: `Instrument Serif` *italic* (ukuran besar sebagai jangkar visual).
  - Isi & Penjelasan: `DM Sans` (400–700).
- **Subtitle (VO-Synced):** Teks bold mentah langsung di atas kanvas (`DM Sans` 700, drop-shadow tipis, **tanpa kotak/pill background**) dengan highlight warna aksen pada kata kunci yang sedang diucapkan.
- **Area Aman Reels:** Sisakan ruang aman atas (~120px) dan bawah (~270px) agar tidak tertutup UI Reels/TikTok.

---

## 2. Variasi Scene Sekunder (Opsional, Tetap Satu Keluarga)
Disimpan di `style-references/` sebagai variasi komposisi saat dibutuhkan oleh skenario:
- **Direction A — Swiss Editorial (`v2-a-editorial.png`):** Garis horizontal tajam ala tabel editorial (`1–2px`, tanpa sudut membulat) untuk perbandingan data/timeline rapat.
- **Direction B — Analog Cutout / Zine (`v2-b-analog.png`):** Potongan kertas miring tipis (`border-radius: 2–3px`) + *masking tape* + panah tinta gambar tangan untuk kutipan/catatan spesifik.

---

## 3. Palet Aksen Lintas Niche (Kanvas Tetap Sama)
Kanvas tetap gelap matte & konsisten, hanya warna aksen yang menyesuaikan topik:
- **Kehidupan / Umum:** Soft Lime `#d9f99d` + Soft Coral `#fca5a5`
- **Kejadian Alam / Sains:** Ice Blue `#7dd3fc` + Warm Sand `#fde68a`
- **Hubungan Asmara:** Soft Rose `#fda4af` + Warm Cream `#fef08a`
- **Game / Pop Culture:** Electric Mint `#5eead4` + Soft Violet `#c4b5fd`

---

## 4. Aturan Anti-Generic AI (Wajib Dihindari)
- Jangan pakai *fake story progress bar* di atas layar.
- Jangan pakai pill badge bercahaya (`• WHAT IF?`), label kaku `EP.01` / `NICHE: ...`, atau navbar ala aplikasi SaaS.
- Jangan bungkus setiap kalimat atau subtitle ke dalam kartu rounded (`border-radius` besar) atau kotak transparan.

---

## 5. Karakter & Ilustrasi Hybrid (Locked Mascot + Editorial Zine Scenes)
**Deadpan Zine Kid** (`character-references/char-01-zinekid.png`) + **Scene Illustrations** (`SceneIllustration.tsx`)

- **Identitas Karakter (`ZineKid.tsx`):** Sketsa tinta mentah (*raw ink zine*), mata sayu *deadpan* berkantung tipis, rambut *fringe* indie agak berantakan, *boxy hoodie* oversized, tali *totebag* selempang, *earphone* kabel berwarna aksen, dan tanda tanya `?` miring melayang. Dipakai di **Hook** & **Penutup** sebagai identitas akun `@whatif.media21`.
- **Ilustrasi Adegan Scene Tengah (`SceneIllustration.tsx`):** Untuk beat cerita/twist/fakta agar video tidak penuh tulisan saja, generate 2–4 ilustrasi adegan khusus (4:3) dengan gaya terkunci:
  - Kanvas solid flat matte off-black `#0d0e11`, garis tinta off-white `#f4f1ea` bergaya *raw ink indie zine*, **1 warna aksen saja** sesuai palet niche/beat (misal Soft Lime `#d9f99d` atau Soft Coral `#fca5a5`), margin gelap luas, **nol teks/angka/bingkai**, flat 2D (bukan 3D/fotorealistik/neon).
  - Dirender lewat `SceneIllustration` (radial vignette mask + `mixBlendMode: 'lighten'` + *zoom/float* halus) supaya menyatu tanpa kotak di atas kanvas `#0d0e11`.

---

## 6. Suara & Naskah
- **Bahasa:** Bahasa Indonesia santai, mengalir, penasaran, langsung ke inti (gaya ngobrol `lo` wajar, tidak menggurui, tidak lebay).
- **Format Output:** File final (`.mp4`) masuk ke `hasil/<nama-konten>/`; file kerja (script, VO audio mentah, preview QA, manifest) masuk ke `tasks/<nama-konten>/`.
