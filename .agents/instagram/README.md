# Brand Registry & Multi-Brand Context (`.agents/instagram/`)

Semua konteks brand dipisahkan ke 3 payung utama agar riset (`swipe.md`), gaya bahasa (`voice.md`), informasi produk (`brand-context.md`), dan template desain tidak pernah saling bercampur.

## Struktur Brand Aktif

1. **`tugasin/`** — Brand edukasi pribadi (`@tugasingeh` & `@learnwithvecky`): Microsoft Office, skripsi, produktivitas tugas.
   - `brand-context.md`, `voice.md`, `swipe.md`, `design-templates/` (`tutorial-style.md` + 3 referensi PNG), `log.md`
2. **`what-if/`** — Akun konten hipotetis (`@whatif`): video 9:16 *Pure Kinetic Type* + maskot `ZineKid` (Remotion).
   - `brand-context.md`, `style-guide.md`, `character-references/`, `style-references/`, `log.md`
3. **`creactixa/`** — Payung agensi/kantor berisi sub-folder per klien/brand:
   - `creactixa/wateral-amdk/` — `@wateral.amdk` (AMDK lokal Lampung)
   - `creactixa/imas-isp/` — `@imas.indonesia` (ISP WiFi rumahan)
   - `creactixa/_template/` — Template standar untuk onboarding brand klien baru

## Aturan Wajib untuk Semua Skill (`ig-*`)

1. **Resolusi Brand:** Sebelum menulis, meriset, atau mendesain, tentukan folder brand aktif (`<brand-dir>`):
   - `.agents/instagram/tugasin`
   - `.agents/instagram/what-if`
   - `.agents/instagram/creactixa/<nama-brand>`
   - Jika pengguna belum menyebut brand pada percakapan, **tanyakan dulu** brand mana yang sedang dikerjakan agar tidak salah mengambil konteks.
2. **Auto-Onboarding Brand Baru:** Jika pengguna mengunggah atau membagikan *brand context* baru (terutama di bawah **CREACTIXA**), **otomatis buatkan folder baru** di `.agents/instagram/creactixa/<slug-brand>/` dengan menyalin struktur dari `creactixa/_template/` (`brand-context.md`, `voice.md`, `swipe.md`, `log.md`), isi sesuai fakta yang diberikan pengguna (tanpa mengarang), dan daftarkan di tabel di atas.
3. **Output Lokal (Tidak Di-push ke Git):**
   - File kerja/draft: `tasks/<brand>/<slug-konten>/` (atau `tasks/creactixa/<klien>/<slug-konten>/`)
   - File final siap upload (PNG/MP4 + `caption.txt`): `hasil/<brand>/<slug-konten>/` (atau `hasil/creactixa/<klien>/<slug-konten>/`)
   - Baik `tasks/` maupun `hasil/` masuk `.gitignore` agar repositori Git tetap ringan.
