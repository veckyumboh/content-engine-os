# Swipe File — CREACTIXA / IMAS ISP (`@imas.indonesia`)

## Niche 1: ISP WiFi Rumahan

50 reels/shorts across 10 accounts (4 IG Reels + 6 YouTube Shorts). Ranked by multiple over account median.
Raw dataset: `tasks/ig-viral-isp-upsell/captured.tsv`
Niche goal: ISP WiFi rumahan — upselling Rp135.000 -> Rp165.000/bulan (selisih Rp30.000/bln atau Rp1.000/hari) ke segmen menengah ke bawah.

> Note on classifier & paid-ad caveat:
> - `hooks.json` regex & `hookscore.py` are English-only, so 49/50 Indonesian rows were auto-labeled `unclassified` and classified manually below.
> - Top 3 `@PakeBiznet` rows (7554.7x, 793.2x, 628.2x vs median 503) are almost certainly paid YouTube Ads / boosted TVC cutdowns and are excluded from organic formula conclusions.

## Manual Synthesis (Organic Winners)

1. **#16 Verbatim Question + #7 Wrong Way, Right Way (Gejala WiFi Lemot -> Penyebab Asli)** — over-indexes across 4 accounts (`@PakeBiznet` 174.9x, `@Azminet1492` 23.9x, `@NanangMrk` 4.3x, `@megadatagnksmg` 1.9x & 1.6x).
2. **#17 Head To Head (A vs B / Perbandingan Hemat vs Nyesel)** — over-indexes on `@NanangMrk` (3.0x / 2.4M views: *"Mending beli router / Acces Point ?"*).
3. **POV / Reaction Skit Teknisi & Pelanggan (Indonesian pattern — not yet in `hooks.json`, closest to #14 The Callout + #21 Mid-Sentence Start)** — over-indexes across 4 accounts (`@MyRepublicIndonesia` 7.9x YT & 2.3x IG #1 organic Reel *"Reaksiku pas tau temen langganan 50 Mbps dan di rumahnya ada: 4 perangkat terhubung"*, `@iconnet.official` 7.8x, `@citranet_isp` 4.8x & 4.1x).
4. **Search Utility / "Cara..." Micro-Tutorial (#18 Cold Open Demo)** — strong on YT Shorts (`@iconnet.official` 25.4x, `@MyRepublicIndonesia` 16.4x), best used for existing-customer upgrade flow ("Cara naik paket 135rb ke 165rb lewat WA tanpa ganti kabel").

## What Flops (Bottom Third, 0.0x - 0.8x)
- Greeting openers ("HALLO Warga...", "Halo sobat internet", "Hi, aku seru...") -> 0.1x–1.0x.
- Hard-sell promo / brosur / jingle / recap event generik -> 0.5x–0.8x.
- Istilah jaringan terlalu teknis (PPPoE, konfigurasi server) untuk target rumahan -> 0.0x–0.2x.

---

## Batch 2: Non-Promo & Adjacent Viral Formats (52 videos, 8 accounts)
Raw dataset: `tasks/ig-viral-imas-nonpromo/captured.tsv` | Full ranked list: `tasks/ig-viral-imas-nonpromo/swipe_nonpromo.md`

1. **Sketsa Teknisi WiFi & Warga (Zero Promo, Pure Comedy)** — `@faisol_risol` (`47,393x` / 10M views *"Ganti Posisi WiFi"*, `18,483x` / 3.9M *"LUPA KATA SANDI WIFI"*, *"Oknum Teknisi Wifi"*, *"TEKNISI MINTA KATASANDI WIFI"*, `14,218x` / 3M *"WiFi GANGGUAN"*).
2. **Verbatim Customer Quote -> Plot Twist Teknisi (#12 The Objection / #24 The Reveal)** — `@grcservis` (`196.2x` / 873K *"Bayar servis hp agak lumayan gara2 ulah sendiri"*, `161.3x` / 718K *"Mas ini ngga ada suaranya"*, `118.4x` / 527K *"Fakta Setelah bongkar HP"*).
3. **"Jangan Panggil Teknisi Dulu, Cek Ini Sendiri" (#2 Negative Command + #7 Wrong Way, Right Way)** — `@thewindtricks` (`2,036x` *"Gagal Konek Hotspot? Pasti Belum Setting ini!"*, `1,531x` *"Atasi laptop tidak bisa deteksi wifi!"*, `1,237x` *"Jangan ke teknisi dulu, lakukan hal ini.."*), `@TEKNIKLISTRIK29` (`26.5x` *"Cara Melihat Daya Listrik Rumah"*).
4. **Komunitas / Warung Tetangga & Kehangatan Lokal (#25 Someone Else's Result / Local Pride)** — `@haitokoid` (`4,222x` / 7.6M *"BELANJA GRATIS DI TOKO SEMBAKO TETANGGA"*, `3,944x` *"JAJAN ROBEK | SKETSA WARUNG"*), `@kinantisisters` (`82.3x` *"Buka warung kog jutek"*, `27.6x` *"Belanjalah diwarung tetangga"*).
5. **Audit Akun `@imas.indonesia` Sendiri (128 followers, median 538):**
   - Menang (`12x–57x`): cerita warga nyata & side-hustle lokal (*"Oh..ini toh adeknya Ainet"* `56.9x`, *"untung ada imas!"* `51.5x`, *"Sebuah testimoni sebulan menggunakan imas"* `42.9x`, *"Main FB Pro Makin Gacor Semenjak Pake imas"* `12.0x`).
   - Kalah (`0.6x–0.8x`): inside joke kantor (*"Akibat punya tim konten Gen Z !"* `0.8x`) & meme politik random (*"Di Telfon Pak Prabowo !"* `0.6x`).

---

## Ranked Raw Entries (Batch 1, from `swipe.py`)

## 7554.7x  unclassified  (@PakeBiznet)
- views: 3,800,000  baseline: 503
- hook score: 24.8  words: 4
- hook: "#PakeBiznet Tenang, Senang, Menang."

## 793.2x  unclassified  (@PakeBiznet)
- views: 399,000  baseline: 503
- hook score: 47.0  words: 8
- hook: "Customer Service Biznet Siap 24/7 di WhatsApp"

## 628.2x  unclassified  (@PakeBiznet)
- views: 316,000  baseline: 503
- hook score: 44.0  words: 5
- hook: "PROMO BIZNET HOME IMLEK 2026"

## 174.9x  unclassified  (@PakeBiznet)
- views: 88,000  baseline: 503
- hook score: 42.0  words: 12
- hook: "Biznet Talks: NgabuburIT "WiFI Full Bar Tapi Internet Tetap Lemot?" (Eps. 1)"

## 25.4x  unclassified  (@iconnet.official)
- views: 28,000  baseline: 1,100
- hook score: 24.2  words: 6
- hook: "Cara Pembayaran ICONNET via BRIVA #shorts"

## 23.9x  unclassified  (@Azminet1492)
- views: 31,000  baseline: 1,300
- hook score: 38.1  words: 14
- hook: "Wifi Tidak Internet Setelah Mati Listrik? Ini Cara Restart Router Yang Benar | teknisi Azminet"

## 16.4x  unclassified  (@MyRepublicIndonesia)
- views: 23,000  baseline: 1,400
- hook score: 30.0  words: 5
- hook: "CARA AKTIVASI VIDIO PLATINUM LITE"

## 10.1x  unclassified  (@lifemedia.id)
- views: 12,300  baseline: 1,220
- hook score: 49.2  words: 11
- hook: "Setelah Hampir 5 Tahun, Kompetisi Softball Nasional Kembali Digelar di Jogja"

## 7.9x  unclassified  (@MyRepublicIndonesia)
- views: 11,000  baseline: 1,400
- hook score: 39.2  words: 6
- hook: "POV: Sales MyRepublic ada di mana-mana"

## 7.8x  unclassified  (@iconnet.official)
- views: 8,600  baseline: 1,100
- hook score: 30.0  words: 5
- hook: "Agak lain sih yang disembunyiin"

## 5.9x  unclassified  (@lifemedia.id)
- views: 7,156  baseline: 1,220
- hook score: 49.2  words: 12
- hook: "Dari 6 Jadi 10 Tim, SIMS Ingin Perbesar Turnamen Softball di Jogja"

## 4.8x  unclassified  (@citranet_isp)
- views: 7,128  baseline: 1,476
- hook score: 22.2  words: 20
- hook: "Pagi @Teknisi CITRANET Ada permintaan BOD Internet untuk event konser besok pagi, sore ini langsung instalasi ya! / REAKSI PARA TEKNISI :"

## 4.3x  unclassified  (@NanangMrk)
- views: 3,400,000  baseline: 791,000
- hook score: 13.6  words: 11
- hook: "STARLINK internet sekali beli, ngga bayar lagi selamanya ??? #starlink #starlinkindonesia #spacex"

## 4.1x  unclassified  (@MyRepublicIndonesia)
- views: 5,800  baseline: 1,400
- hook score: 13.6  words: 10
- hook: "Kok bisa ada uler di kantor ya? #promo #myrepublic #wifiterbaik"

## 4.1x  unclassified  (@citranet_isp)
- views: 6,029  baseline: 1,476
- hook score: 30.0  words: 5
- hook: "PERSYARATAN LOWONGAN KERJA TEKNISI CITRANET"

## 3.0x  unclassified  (@NanangMrk)
- views: 2,400,000  baseline: 791,000
- hook score: 25.8  words: 8
- hook: "Mending beli router / Acces Point ? #tipswifi #rtrwnet #nanangmrk"

## 2.9x  unclassified  (@iconnet.official)
- views: 3,200  baseline: 1,100
- hook score: 42.2  words: 5
- hook: "Bayar Tagihan Internet Tanpa Ribet"

## 2.7x  unclassified  (@Azminet1492)
- views: 3,500  baseline: 1,300
- hook score: 40.8  words: 12
- hook: "Beginilah Proses Tarik Kabel Fiber Optik Sampai Internet Nyala!| Azmi Net Engineering"

## 2.3x  unclassified  (@myrepublicindonesia)
- views: 22,500  baseline: 9,748
- hook score: 42.9  words: 14
- hook: "Reaksiku pas tau temen langganan 50 Mbps dan di rumahnya ada: 4 perangkat terhubung"

## 2.3x  unclassified  (@Azminet1492)
- views: 3,000  baseline: 1,300
- hook score: 40.8  words: 11
- hook: "Konfigurasi MikroTik RB450Gx4 dari Nol Sampai Internet | Lengkap & Mudah |Azmi Net"

## 2.2x  unclassified  (@myrepublicindonesia)
- views: 21,200  baseline: 9,748
- hook score: 27.6  words: 4
- hook: "usahanya: "haii, apa kabar?""

## 2.1x  unclassified  (@citranet_isp)
- views: 3,038  baseline: 1,476
- hook score: 42.8  words: 3
- hook: "NETWORK FESTIVAL 2026"

## 1.9x  unclassified  (@megadatagnksmg)
- views: 1,700  baseline: 874
- hook score: 25.8  words: 10
- hook: "Pelanggan Yakin WiFi Rusak... Tapi Penyebab Aslinya Tak Disangka! #shorts"

## 1.6x  unclassified  (@megadatagnksmg)
- views: 1,400  baseline: 874
- hook score: 25.8  words: 10
- hook: "Setiap Hujan WiFi Selalu Mati! Ternyata Penyebabnya Bukan Modem! #shorts"

## 1.6x  unclassified  (@myrepublicindonesia)
- views: 15,100  baseline: 9,748
- hook score: 45.2  words: 4
- hook: "MoraRepublic ROCKET WEEK 2026"

## 1.4x  unclassified  (@lifemedia.id)
- views: 1,703  baseline: 1,220
- hook score: 42.2  words: 7
- hook: "Di Booth Life Media Bisa Ngapain Aja?"

## 1.3x  unclassified  (@megavision.id)
- views: 2,586  baseline: 2,025
- hook score: 39.8  words: 4
- hook: "Resmi Menjalin Kerja Sama"

## 1.2x  unclassified  (@lifemedia.id)
- views: 1,447  baseline: 1,220
- hook score: 42.2  words: 7
- hook: "Internet Optimal Biaya Minimal Life Media Aja!"

## 1.1x  unclassified  (@megavision.id)
- views: 2,297  baseline: 2,025
- hook score: 49.2  words: 9
- hook: "PASARAYA KITA 2026 One City One Marketplace Real Opportunities"

## 1.1x  unclassified  (@iconnet.official)
- views: 1,200  baseline: 1,100
- hook score: 42.2  words: 7
- hook: "Reels Password Wi Fi Atau Kisah Cinta ??"

## 1.0x  unclassified  (@megavision.id)
- views: 2,096  baseline: 2,025
- hook score: 39.2  words: 10
- hook: "POV: Capek duduk di kursi jadi pindah ke jok motor"

## 1.0x  unclassified  (@myrepublicindonesia)
- views: 9,967  baseline: 9,748
- hook score: 42.2  words: 6
- hook: "Dipertahanin Ga Berkembang, Ditinggalin Ga Diusahain"

## 1.0x  unclassified  (@citranet_isp)
- views: 1,507  baseline: 1,476
- hook score: 25.2  words: 3
- hook: "Halo sobat internet"

## 1.0x  unclassified  (@MyRepublicIndonesia)
- views: 1,400  baseline: 1,400
- hook score: 42.2  words: 7
- hook: "Cara aktivasi Vidio Lite di MyRep App!"

## 0.9x  Numbered With A Favourite  (@NanangMrk)
- views: 738,000  baseline: 791,000
- hook score: 32.8  words: 13
- hook: "1 Bulan = 100 Ribu , Internet Murah itu bernama Internet Rakyat #internetrakyat #rtrwnet #nanangmrk"

## 0.8x  unclassified  (@myrepublicindonesia)
- views: 7,662  baseline: 9,748
- hook score: 40.8  words: 12
- hook: "MyRepublic Air Internet Rumah Tanpa Batas Kuota ("ini kurang lebih tiga bulan")"

## 0.7x  unclassified  (@myrepublicindonesia)
- views: 6,753  baseline: 9,748
- hook score: 47.0  words: 6
- hook: "MyRepublic Fiber LIVE NOW Ch. 200"

## 0.6x  unclassified  (@megavision.id)
- views: 1,276  baseline: 2,025
- hook score: 18.0  words: 4
- hook: "UMKM LOKAL POTENSI BESAR!"

## 0.6x  unclassified  (@lifemedia.id)
- views: 753  baseline: 1,220
- hook score: 43.4  words: 8
- hook: "RECAP LIFE MEDIA Manunggal Fair Kulon Progo 2026"

## 0.6x  unclassified  (@citranet_isp)
- views: 889  baseline: 1,476
- hook score: 39.8  words: 4
- hook: "MMG Mantap MYCITRANET Gue"

## 0.5x  unclassified  (@megadatagnksmg)
- views: 411  baseline: 874
- hook score: 25.8  words: 12
- hook: "Teknisi Baru Datang, Pelanggan Langsung Marah! Endingnya Bikin Malu... #shorts #viral #wifi"

## 0.5x  unclassified  (@MyRepublicIndonesia)
- views: 625  baseline: 1,400
- hook score: 39.3  words: 14
- hook: "Jangan ketinggalan serunya aksi para bintang sepak bola dunia! WA Maira: 0889 8150 0818"

## 0.3x  unclassified  (@PakeBiznet)
- views: 142  baseline: 503
- hook score: 42.2  words: 6
- hook: "Heroes on Court AEON x Biznet"

## 0.2x  unclassified  (@Azminet1492)
- views: 295  baseline: 1,300
- hook score: 40.8  words: 9
- hook: "Messy Server Room to Clean Setup! | Satisfying Cable Management"

## 0.2x  unclassified  (@megavision.id)
- views: 428  baseline: 2,025
- hook score: 42.2  words: 6
- hook: "HALLO Warga Bandung, Bogor dan Sekitarnya!"

## 0.2x  unclassified  (@NanangMrk)
- views: 129,000  baseline: 791,000
- hook score: 25.8  words: 9
- hook: "STB OpenWrt (Alat Pembuat Wifi Murah) #stbopenwrt #openwrt #wifimurah"

## 0.1x  unclassified  (@iconnet.official)
- views: 92  baseline: 1,100
- hook score: 15.6  words: 3
- hook: "Hi, aku seru....."

## 0.0x  unclassified  (@NanangMrk)
- views: 22,000  baseline: 791,000
- hook score: 22.8  words: 12
- hook: "icloud, drive, hosting gratis ? pakai aja Terramaster F4425+ , homelab mewah hargamurah #terramaster"

## 0.0x  unclassified  (@Azminet1492)
- views: 41  baseline: 1,300
- hook score: 25.8  words: 8
- hook: "Maintenance PPPoE MikroTik Maintenance jaringan Azmi.Net. #AzmiNet"

## 0.0x  unclassified  (@megadatagnksmg)
- views: 8  baseline: 874
- hook score: 22.8  words: 2
- hook: "kucing lucu"

---
