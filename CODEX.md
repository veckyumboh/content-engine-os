# Skill Instagram untuk Codex

Skill proyek tersedia di `.agents/skills/`: `ig-reel`, `ig-caption`,
`ig-human`, `ig-viral`, `ig-design`, dan `ig-whatif-video`. Folder `skills/`,
`templates/`, `.claude-plugin/`, dan README asli dipertahankan. Helper Python
dan JSON disalin tanpa perubahan; adaptasi ada pada instruksi skill. Sembilan
skill asli lainnya belum dipindahkan.

Buka proyek ini di Codex. Jika skill belum muncul, mulai sesi baru pada proyek
yang sama. Panggil dengan nama skill dalam prompt:

```text
$ig-reel Buat naskah Reel 30 detik tentang proses proposal saya yang turun
dari 5 jam menjadi 20 menit. Bahasa Indonesia, audiens freelancer.

$ig-caption Buat caption untuk Reel tadi, satu CTA komentar TEMPLATE.
Kata pencarian: template proposal, proposal freelancer.

$ig-human Rapikan draft berikut tanpa mengubah maknanya: [tempel draft]

$ig-design Buat carousel Instagram dari template desain saya. Topik: [topik].
Gunakan file template di .agents/instagram/design-templates/ dan ekspor gambar
tiap slide ke tasks/.
```

`ig-design` memakai tiga contoh carousel tutorial yang sudah disimpan di
`.agents/instagram/design-templates/`. Contoh tersebut berupa PNG datar;
desain baru perlu dibuat ulang sebagai sumber yang dapat diedit. Template baru
atau file sumber yang dapat diedit dapat diletakkan di folder yang sama atau
dilampirkan pada permintaan.
Hasil desain dan manifest disimpan dalam folder tugas di `tasks/`.
Skill ini belum menghubungkan Telegram; bot dapat ditambahkan kemudian untuk
mengirim brief dan menerima file hasil.

Isi `.agents/instagram/voice.md` dengan gaya bicara, audiens, contoh konten,
dan fakta yang boleh dipakai. Salinan template sudah tersedia, tetapi belum
berisi profil Anda. Data proyek memakai `.agents/instagram/`; `swipe.md`
opsional, dan `log.md` baru ditambahkan setelah Anda menyetujui pencatatan.
Skill hanya membuat draft; Anda yang memublikasikannya.

Helper memerlukan Python 3, tanpa paket tambahan atau koneksi jaringan.
Jalankan dari root proyek. Contoh PowerShell, bila launcher Python bekerja:

```powershell
py -3 -X utf8 .agents/skills/ig-reel/hookscore.py hooks.txt
py -3 -X utf8 .agents/skills/ig-reel/beats.py script.txt --target 30
py -3 -X utf8 .agents/skills/ig-caption/caption.py caption.txt --keywords "template proposal,proposal freelancer"
py -3 -X utf8 .agents/skills/ig-human/humanize.py draft.txt -o clean.txt --report
py -3 -X utf8 .agents/skills/ig-human/detect.py draft.txt clean.txt
py -3 -X utf8 .agents/skills/ig-viral/swipe.py captured.tsv --out .agents/instagram/swipe.md
```

Jika `py` mengatakan tidak ada Python, gunakan interpreter terpasang langsung.
Pada mesin ini pengujian memakai:

```powershell
& "$env:LOCALAPPDATA/Programs/Python/Python313/python.exe" -X utf8 tests/test_codex_skills.py
```

Gunakan awalan interpreter yang sama untuk mengganti `py -3 -X utf8` pada
contoh helper. Pada Linux/macOS gunakan `python3 -X utf8`.
Simpan file input dalam UTF-8. `-X utf8` menghindari masalah encoding terminal.

Pengujian mencakup kelima CLI, pembacaan resource, hook kuat/lemah, estimasi
durasi, batas caption/hashtag, kata pencarian, pembersihan Unicode, perlindungan
URL, output terpisah, dan perbandingan skor. Jalankan ulang dengan perintah di
atas. Pengujian tidak memverifikasi performa konten atau tampilan Instagram.

Hasil adaptasi: 7 pengujian lulus pada Python 3.13.17. Hash SHA-256 file sumber
asli tetap sama. Validator `quick_validate.py` bawaan skill-creator belum dapat
berjalan karena PyYAML tidak terpasang; tidak ada paket yang diinstal.
Frontmatter sederhana, tautan, path helper, JSON, dan sintaks Python diperiksa
oleh suite lokal. Penemuan skill dalam sesi Codex baru belum diuji melalui UI.

Kode keluar 1 dapat berarti skor rendah atau REVIEW/FIX; baca laporannya.
Mode JSON `hookscore.py` dan `detect.py` bisa keluar 0 walau skor rendah,
sehingga nilai `verdict` tetap harus dibaca. Teks pendek bisa gagal mencapai
PASS karena data tidak cukup. Kamus, CTA, dan aturan suara terutama bahasa
Inggris; konten Indonesia perlu penilaian manual. Skor bukan bukti penulis AI,
dan durasi hanya perkiraan berdasarkan jumlah kata. Preview 125 karakter dan
batas platform merupakan default bawaan, bukan verifikasi aturan terkini.
