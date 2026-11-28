# Brand Registry & Multi-Brand Context (`.agents/instagram/`)

Semua konteks brand dipisahkan ke 3 payung utama agar riset (`swipe.md`), gaya bahasa (`voice.md`), informasi produk (`brand-context.md`), dan template desain tidak pernah saling bercampur.

## Struktur Brand Aktif

1. **`tugasin/`** — Brand edukasi pribadi (`@tugasingeh` & `@learnwithvecky`): Microsoft Office, skripsi, produktivitas tugas.
   - `brand-context.md`, `voice.md`, `swipe.md`, `design-templates/` (`tutorial-style.md` + 3 referensi PNG), `log.md`
2. **`what-if/`** — Akun konten hipotetis (`@whatif`): video 9:16 *Pure Kinetic Type* + maskot `ZineKid` (Remotion).
   - `brand-context.md`, `style-guide.md`, `character-references/`, `style-references/`, `log.md`
3. **`creactixa/`** — Payung agensi/kantor berisi 1 rak utama semua brand context klien + sub-folder riset/aset per klien:
   - **`creactixa/brand-context/`** — **Taruh semua file brand context klien di sini:**
     - `AINET_IMAS.md` *(riset di `creactixa/imas-isp/swipe.md`)*
     - `WATERAL.md` *(riset di `creactixa/wateral-amdk/swipe.md`)*
     - `APOTEK_SUMBER_AGUNG.md`
     - `GLOBAL_KOMPUTER.md`
     - `LPK_KANPEKI.md`
     - `SEIKA.md`
     - `_template.md` *(template untuk klien baru)*
   - `creactixa/wateral-amdk/` — `@wateral.amdk` (`swipe.md`)
   - `creactixa/imas-isp/` — `@imas.indonesia` (`swipe.md`)
   - `creactixa/_template/` — Template standar folder riset/suara untuk klien baru

## Aturan Wajib untuk Semua Skill (`ig-*`)

1. **Resolusi Brand:** Sebelum menulis, meriset, atau mendesain, tentukan brand aktif:
   - Pribadi: `.agents/instagram/tugasin/` atau `.agents/instagram/what-if/`
   - CREACTIXA: baca konteks klien dari `.agents/instagram/creactixa/brand-context/<slug>.*` (atau cari nama brand di folder `brand-context/`), lalu baca/tulis riset (`swipe.md`), `voice.md`, `design-templates/`, dan `log.md` di `.agents/instagram/creactixa/<slug>/`.
   - Jika pengguna belum menyebut brand pada percakapan, **tanyakan dulu** brand mana yang sedang dikerjakan agar tidak salah mengambil konteks.
2. **Auto-Onboarding Brand Baru:** Jika pengguna menaruh file baru di `.agents/instagram/creactixa/brand-context/` atau mengunggah *brand context* baru di chat, **otomatis buatkan folder kerja klien** di `.agents/instagram/creactixa/<slug-brand>/` dari `creactixa/_template/` saat pertama kali digarap, dan daftarkan di tabel di atas.
3. **Output Lokal (Tidak Di-push ke Git):**
   - File kerja/draft: `tasks/<brand>/<slug-konten>/` (atau `tasks/creactixa/<klien>/<slug-konten>/`)
   - File final siap upload (PNG/MP4 + `caption.txt`): `hasil/<brand>/<slug-konten>/` (atau `hasil/creactixa/<klien>/<slug-konten>/`)
   - Baik `tasks/` maupun `hasil/` masuk `.gitignore` agar repositori Git tetap ringan.
