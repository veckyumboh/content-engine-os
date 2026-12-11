# Event Gaming & MLBB — Locked Visual & Editing Style Guide

Panduan baku untuk semua konten video vertikal (`9:16`, `1080×1920`, `30fps`) di bawah payung **`event-gaming`** (Mobile Legends: Bang Bang, event kolaborasi, update game, tips klaim skin gratis).

---

## 1. Visual System (Locked: Opsi A — Clean Creator / Zero AI Slop)

Referensi implementasi aktif: `video-engine/src/event-gaming/MlbbAvatarEvent.tsx`.

- **Canvas:** `1080 × 1920`, `30 fps`, H.264 (`crf=18`) + AAC.
- **Layer 1 — Ambient Blurred Backdrop:**
  - Klip gameplay yang sama di-crop center `1080×1920`, di-blur (`boxblur=28:4`), sedikit digelapkan (`eq=brightness=-0.22:saturation=1.18`) via FFmpeg (`bg-blurred.mp4`) agar render Remotion ringan dan bebas glitch.
  - Dilapisi vignette vertikal natural: `linear-gradient(180deg, rgba(6,8,16,0.72) 0%, rgba(6,8,16,0.28) 28%, rgba(6,8,16,0.22) 55%, rgba(6,8,16,0.82) 100%)`.
- **Layer 2 — Karakter Stickman (`GamerStickmanOverlay`):**
  - Sumber komponen: `video-engine/src/components/GamerStickman.tsx` (katalog lengkap di `.agents/instagram/event-gaming/characters.md`).
  - **Default karakter:** `variant="bocil"` (**Bocil Mabar** — topi snapback kuning terbalik + hoodie santai). Bisa diganti ke `bangpro`, `coach`, atau `assassin` bila user meminta.
  - **Posisi default:** `position="top-center"` (`top: 158px`), berdiri rapi tepat di atas tepi atas frame gameplay (`y = 600`) dan aman dari top safe zone Reels/TikTok.
  - **Animasi wajib:** hubungkan `words={ALL_WORDS}` (lip-sync otomatis dari timings JSON) + koreografi `moodTimeline` (`salt`, `hype`, `point`, `talk`, `idle`) sesuai emosi tiap kalimat VO.
- **Layer 3 — Full-Bleed Gameplay (`y: 600..1092`):**
  - Lebar penuh mentok kiri-kanan (`left: 0`, `width: 1080`, `height: 492`, rasio `2.2:1` landscape HP utuh sehingga seluruh UI game tetap terbaca jelas).
  - Tanpa border neon, tanpa sudut kotak melengkung berlebihan, cukup drop shadow lembut (`0 36px 100px rgba(0,0,0,0.65)`).
  - Gerakan kamera organik tipis (`scale 1.0 → 1.04` / micro punch-in di momen punchline & closing) agar terasa hidup tanpa memotong UI penting.
  - Audio SFX game asli tetap disertakan tipis (`volume: 0.16`) di bawah VO.
- **Layer 4 — Raw Bold Karaoke Subtitles (`y: 1188`):**
  - Posisi: `top: 1188px`, `left: 66px`, `right: 66px` (aman di atas caption & tombol Reels/TikTok).
  - Tipografi: `DM Sans 700`, `68px`, `lineHeight: 1.18`, `3–4` kata per chunk.
  - Gaya CapCut raw: teks putih `#FFFFFF`, kata aktif nyala emas `#FBBF24` (`scale(1.08)`), outline hitam tebal (`WebkitTextStroke: '4.5px rgba(0,0,0,0.92)'`, `paintOrder: 'stroke fill'`) + shadow tajam, **tanpa kotak background**.

---

## 2. Anti-Patterns (Dilarang Keras)

- ❌ **Tanpa Header** (tidak ada pill badge `MLBB × ...`, judul 2 baris di atas, atau subjudul dashboard).
- ❌ **Tanpa Progress Bar** (tidak ada bar bab 6 garis di atas).
- ❌ **Tanpa Kartu Info / Tabel 3 Baris** di bawah gameplay.
- ❌ **Tanpa Footer / Watermark** teks panjang di bagian bawah.
- ❌ **Tanpa Kotak Hitam Transparan** di belakang subtitle.
- ❌ **Tanpa Jeda Kosong / UI HP**: potong jeda diam panjang dan buang layar Control Center / notifikasi HP di awal/akhir rekaman.

---

## 3. Gaya Naskah & Voiceover

- **Tone:** Santai, gaya ngobrol pemain MLBB (`gue/lo`), langsung ke inti/hook mengejutkan, tidak terdengar seperti baca rilis pers atau tutorial kaku.
- **Siap ElevenLabs (prioritas utama):**
  - Eja angka dalam bahasa Indonesia (`seribu`, `enam belas Desember`, `dua puluh`) agar model `Eleven Multilingual v2` tidak salah baca menjadi bahasa Inggris.
  - Gunakan tanda baca natural (`...`, `?!`, koma) untuk intonasi manusiawi.
  - Hindari kata-kata AI slop; bersihkan dengan `ig-human` bila perlu.
- **Audio VO:**
  - Prioritas: file `.mp3`/`.wav` ElevenLabs atau rekaman suara user → ukur jeda kalimat dengan `ffmpeg silencedetect` + bangun word timings JSON.
  - Alternatif lokal cepat: `edge-tts` (`video-engine/scripts/generate_vo.py`) bila user tidak mengirim audio sendiri.

---

## 4. Struktur Folder Wajib

- **Output video final (gitignored):** `hasil/event-gaming/<slug>/v1.mp4`, `v2.mp4`, dst.
- **File kerja, raw footage, script, preview QA (gitignored):** `tasks/event-gaming/<slug>/`
- **Komposisi & aset Remotion (di-push ke Git agar portable antar device):**
  - `video-engine/src/event-gaming/<ComponentName>.tsx`
  - `video-engine/src/event-gaming/<slug>.timings.json`
  - `video-engine/public/event-gaming/<slug>/` (`gameplay.mp4`, `bg-blurred.mp4`, `vo.mp3`)
