# Swipe file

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

## Niche 2: Microsoft Office / Excel / Word

56 reels across 7 accounts. Ranked by multiple over account median.

## 106.8x  Negative Command  (@KevinStratvert)
- views: 4,700,000  baseline: 44,000
- hook score: 94.8  words: 9
- hook: "Stop Paying for 5 AI Tools (Use This Instead)"

## 90.5x  Numbered With A Favourite  (@MyOnlineTrainingHub)
- views: 3,800,000  baseline: 42,000
- hook score: 50.6  words: 10
- hook: "3 Ways to Sum Data in Excel | Beginner to Advanced"

## 65.2x  unclassified  (@IsnainiPanglima)
- views: 215,000  baseline: 3,300
- hook score: 18.8  words: 15
- hook: "It turns out this is an easy way to save Excel data #excel #exceltips #beginnercomputerlearning"

## 16.3x  unclassified  (@MyOnlineTrainingHub)
- views: 686,000  baseline: 42,000
- hook score: 42.2  words: 10
- hook: "How to Split Text in Excel in Seconds (Flash Fill)"

## 14.9x  unclassified  (@KevinStratvert)
- views: 655,000  baseline: 44,000
- hook score: 8.1  words: 14
- hook: "Microsoft Copilot Got a Major Upgrade 🚀 These features are coming to Frontier soon #MicrosoftPartner"

## 14.7x  unclassified  (@KevinStratvert)
- views: 647,000  baseline: 44,000
- hook score: 42.2  words: 9
- hook: "How to Use Laptop as Second Monitor for PC"

## 11.2x  Numbered With A Favourite  (@ignasiusryan)
- views: 3,700,000  baseline: 329,500
- hook score: 32.6  words: 5
- hook: "1 MINUTE TO UNDERSTAND VLOOKUP 🔥"

## 8.2x  unclassified  (@ignasiusryan)
- views: 2,700,000  baseline: 329,500
- hook score: 22.8  words: 9
- hook: "Cara super cepet nginput data. Jangan bilang siapa-siapa ya 🤫"

## 7.0x  unclassified  (@LeilaGharani)
- views: 462,000  baseline: 66,500
- hook score: 47.6  words: 7
- hook: "Excel's Secret Number Format Options #Excel40 #excel"

## 6.7x  Numbered With A Favourite  (@IsnainiPanglima)
- views: 22,000  baseline: 3,300
- hook score: 34.2  words: 11
- hook: "120 Digital Products That Are Booming Right Now #digitalproducts #lynk #isnainipanglima"

## 5.5x  unclassified  (@KevinStratvert)
- views: 243,000  baseline: 44,000
- hook score: 35.0  words: 6
- hook: "Could Your Business Survive a Cyberattack? 🔒"

## 5.5x  unclassified  (@ignasiusryan)
- views: 1,800,000  baseline: 329,500
- hook score: 29.0  words: 6
- hook: "MASTER PIVOT TABLES IN 1 MINUTE 🔥"

## 5.5x  unclassified  (@IsnainiPanglima)
- views: 18,000  baseline: 3,300
- hook score: 39.2  words: 6
- hook: "Microsoft Word data becomes neat automatically"

## 4.3x  unclassified  (@LeilaGharani)
- views: 287,000  baseline: 66,500
- hook score: 81.4  words: 11
- hook: "I was so wrong about how much Excel I actually knew"

## 3.6x  unclassified  (@ignasiusryan)
- views: 1,200,000  baseline: 329,500
- hook score: 32.0  words: 8
- hook: "Cara jumlahin data di Excel dalam 5 detik ✅"

## 3.6x  unclassified  (@IsnainiPanglima)
- views: 12,000  baseline: 3,300
- hook score: 30.0  words: 5
- hook: "QUICK WAY TO CALCULATE PERCENTAGE"

## 3.2x  unclassified  (@BengkelExcel)
- views: 5,200  baseline: 1,600
- hook score: 25.8  words: 12
- hook: "How to Merge Multiple Columns into One in Excel #shorts #shortvideo #excel"

## 3.1x  Negative Command  (@LeilaGharani)
- views: 206,000  baseline: 66,500
- hook score: 68.2  words: 5
- hook: "Stop Copying & Pasting Like This! 🛑"

## 3.0x  unclassified  (@LeilaGharani)
- views: 201,000  baseline: 66,500
- hook score: 30.0  words: 6
- hook: "Excel finally stopped hiding this button"

## 3.0x  unclassified  (@MyOnlineTrainingHub)
- views: 127,000  baseline: 42,000
- hook score: 42.2  words: 9
- hook: "Freeze Panes to Lock Rows and Columns in Excel"

## 2.6x  unclassified  (@MyOnlineTrainingHub)
- views: 110,000  baseline: 42,000
- hook score: 47.0  words: 7
- hook: "Say GOODBYE to These 3 Excel Functions"

## 2.5x  unclassified  (@BengkelExcel)
- views: 4,000  baseline: 1,600
- hook score: 25.8  words: 12
- hook: "How to make QR code quickly with Microsoft Word #shorts #excel #shortvideo"

## 2.4x  unclassified  (@BengkelExcel)
- views: 3,900  baseline: 1,600
- hook score: 25.8  words: 9
- hook: "Automatic number-to-text formula in Google Sheets #shorts #shortvideo #gsheets"

## 2.4x  unclassified  (@BengkelExcel)
- views: 3,800  baseline: 1,600
- hook score: 13.6  words: 9
- hook: "Excel trick for automatic data updates #shorts #excel #shortvideo"

## 2.2x  Numbered With A Favourite  (@CheatSheets)
- views: 3,700  baseline: 1,700
- hook score: 35.6  words: 7
- hook: "4 columns, one formula, zero copy-pasting #excel"

## 1.9x  Negative Command  (@CheatSheets)
- views: 3,300  baseline: 1,700
- hook score: 36.0  words: 6
- hook: "Stop typing data from paper #excel"

## 1.8x  unclassified  (@CheatSheets)
- views: 3,000  baseline: 1,700
- hook score: 42.2  words: 6
- hook: "How to Generate Barcodes in Excel!"

## 1.7x  unclassified  (@CheatSheets)
- views: 2,900  baseline: 1,700
- hook score: 0.0  words: 6
- hook: "Your co-worker sent you this 😤 #excel"

## 1.2x  unclassified  (@ignasiusryan)
- views: 381,000  baseline: 329,500
- hook score: 30.0  words: 7
- hook: "Cara misahin data berantakan jadi kolom berbeda"

## 1.1x  unclassified  (@KevinStratvert)
- views: 49,000  baseline: 44,000
- hook score: 50.0  words: 6
- hook: "How to Change Your Gmail Password"

## 1.1x  unclassified  (@IsnainiPanglima)
- views: 3,500  baseline: 3,300
- hook score: 15.0  words: 6
- hook: "SUM AUTOMATIC #excel #exceltips #tipsdantrik #exceltricks"

## 1.1x  unclassified  (@CheatSheets)
- views: 1,800  baseline: 1,700
- hook score: 17.8  words: 12
- hook: "Pause the video, try it, then come back and thank me #powerquery"

## 1.1x  unclassified  (@MyOnlineTrainingHub)
- views: 44,000  baseline: 42,000
- hook score: 47.0  words: 8
- hook: "TEXTJOIN Function Explained in 45 Seconds | Excel Tutorial"

## 1.0x  Negative Command  (@LeilaGharani)
- views: 68,000  baseline: 66,500
- hook score: 66.4  words: 8
- hook: "Stop scrolling through your data for 4-digit codes"

## 1.0x  unclassified  (@BengkelExcel)
- views: 1,600  baseline: 1,600
- hook score: 27.2  words: 9
- hook: "How to Print Posters Using Excel #shorts #shortvideo #excel"

## 1.0x  unclassified  (@BengkelExcel)
- views: 1,600  baseline: 1,600
- hook score: 13.6  words: 11
- hook: "HOW TO MAKE A RECAPITULATION REPORT ON VOTES #shorts #excel #excelshorts"

## 1.0x  The Superlative  (@IsnainiPanglima)
- views: 3,300  baseline: 3,300
- hook score: 25.8  words: 9
- hook: "Fastest Laptop Shut Down #excel #exceltips #beginnercomputerlearning #tipsandtricks #exceltricks"

## 1.0x  unclassified  (@KevinStratvert)
- views: 44,000  baseline: 44,000
- hook score: 18.6  words: 10
- hook: "Don’t tell your boss about this Excel trick 🤫 @Claude #ClaudePartner"

## 1.0x  unclassified  (@MyOnlineTrainingHub)
- views: 42,000  baseline: 42,000
- hook score: 27.2  words: 9
- hook: "Hack to Find Errors in Excel #excel #shorts #exceltips"

## 1.0x  unclassified  (@CheatSheets)
- views: 1,700  baseline: 1,700
- hook score: 42.2  words: 5
- hook: "Fixing Wide Data in Excel"

## 1.0x  Nobody Tells You  (@LeilaGharani)
- views: 65,000  baseline: 66,500
- hook score: 40.8  words: 7
- hook: "The AI productivity trap nobody talks about"

## 0.8x  Numbered With A Favourite  (@ignasiusryan)
- views: 278,000  baseline: 329,500
- hook score: 35.6  words: 6
- hook: "5 detik ngerapihin tabel di Excel ✅"

## 0.5x  Negative Command  (@MyOnlineTrainingHub)
- views: 22,000  baseline: 42,000
- hook score: 77.6  words: 12
- hook: "DON'T Click OK in Excel Dialog Boxes - Do This INSTEAD! #shorts"

## 0.5x  Negative Command  (@CheatSheets)
- views: 841  baseline: 1,700
- hook score: 36.0  words: 7
- hook: "Stop building pivot tables by hand #excel"

## 0.4x  unclassified  (@IsnainiPanglima)
- views: 1,300  baseline: 3,300
- hook score: 13.6  words: 10
- hook: "how to change the folder display #isnainipanglima #computermark #beginnercomputerlearning #tipsan..."

## 0.4x  unclassified  (@LeilaGharani)
- views: 24,000  baseline: 66,500
- hook score: 25.8  words: 9
- hook: "Behind the Scenes: Building the Copilot Course  #excel #copilot"

## 0.3x  unclassified  (@BengkelExcel)
- views: 536  baseline: 1,600
- hook score: 13.6  words: 11
- hook: "create a menu of options with image results #shortvideo #shorts #excel"

## 0.3x  unclassified  (@BengkelExcel)
- views: 527  baseline: 1,600
- hook score: 10.9  words: 14
- hook: "How to download files and subscribe to the BENGKEL EXCEL CHANNEL #shorts #shortvideo #excel"

## 0.3x  unclassified  (@MyOnlineTrainingHub)
- views: 14,000  baseline: 42,000
- hook score: 27.2  words: 9
- hook: "Excel Fun - Emojis in Sheet Tabs!  #excel #exceltips"

## 0.3x  unclassified  (@IsnainiPanglima)
- views: 971  baseline: 3,300
- hook score: 26.6  words: 16
- hook: "Super Fast Charging Power Bank - 160,000 mAh - 120W from Power Rise #powerbank #superfastcharge"

## 0.2x  unclassified  (@LeilaGharani)
- views: 13,000  baseline: 66,500
- hook score: 39.8  words: 9
- hook: "Took me 10 years to notice this in Excel 👀"

## 0.2x  unclassified  (@KevinStratvert)
- views: 7,100  baseline: 44,000
- hook score: 65.8  words: 8
- hook: "You’ve Tried ChatGPT. But Have You Tried Grok? 🤖"

## 0.1x  unclassified  (@KevinStratvert)
- views: 6,000  baseline: 44,000
- hook score: 27.2  words: 6
- hook: "Zapier Just Got a Major Upgrade 🚀"

## 0.0x  The Verbatim Question  (@ignasiusryan)
- views: 3,600  baseline: 329,500
- hook score: 25.8  words: 7
- hook: "How to avoid being replaced by AI? ✅"

## 0.0x  unclassified  (@CheatSheets)
- views: 11  baseline: 1,700
- hook score: 12.6  words: 4
- hook: "NOOB or PRO? #excel"

## ?  unclassified  (@ignasiusryan)
- views: 1,400  baseline: 329,500
- hook score: 42.2  words: 7
- hook: "Easy Way to Understand the IF Formula"


---

## Niche: Air Mineral / AMDK & Hidrasi (YouTube Shorts Audit — 58 videos, 10 accounts)

Raw dataset: `tasks/ig-viral-air-mineral/captured.tsv` | Organic-only: `tasks/ig-viral-air-mineral/captured_organic.tsv` | Full `swipe.py` output: `tasks/ig-viral-air-mineral/swipe_air_mineral.md`
Baseline: 12-video recent median per channel (observed directly on YouTube Shorts).

> Caveat:
> - 19 of 58 rows are from 4 direct brand channels (`@SehatAQUA`, `@LeMineraleID`, `@cleopurewaterofficial`, `@crystalinwater`) with extreme spikes (49.8x–100,000x vs organic medians of 846–9,650) that are clearly paid YouTube Ads / TVC bumpers. Organic synthesis below is based on the **39 organic rows across 10 accounts**.
> - Because `hooks.json` regex & `hookscore.py` are English-only, 38 of 39 organic Indonesian rows auto-labeled `unclassified` and were classified manually below.

### Organic Outliers Over-Indexing by Format
1. **B-Roll / Visual Test (#18 Cold Open Demo + #17 Head To Head)**
   - `@Bule_Barat` (4.28K subs, median 2,450): `68.6x` (168K) *"Les Mineral lebih mahal dari pada aqua, jadi saya mau tahu, yang mana lebih jernih!"*, `19.2x` (47K) *"Cek kualitas pH di Indonesia dari soda sprite, air mineral, dan air alkaline!"*, `14.7x` (36K) *"Cek kualitas air Cleo!"* vs normal vlogs `0.6x–0.8x`.
   - `@CCCookieCia` (848K subs, median 53,500): `3.8x` (203K) *"BLIND TEST REVIEW DAN RATING 5 MINUMIAN AIR MINERAL"*.
2. **Talking Head / Symptom & Habit Utility (#16 Verbatim Question + #10 If This, Then Watch + #7 Wrong Way, Right Way)**
   - `@Alodokter_id` (2.64M subs, median 1,900): `60.5x` (115K) *"Kenapa Sih, Kalau Habis Minum Banyak, Mau Kencing Terus?"*, alongside symptom-question hits `736.8x` & `526.3x`.
   - `@dokterindratarigan` (407K subs, median 9,800): `38.8x` (380K) *"KEBIASAAN PAGI UNTUK JANTUNG LEBIH SEHAT"*, `5.6x` (55K) *"Manfaat minum air putih yang cukup"*.
3. **Komedi / Sketsa Relatable (Unclassified Indonesian patterns: 2-Person Misunderstanding Twist, Literal-Buyer Warung Skit, Tag-a-Friend Callout)**
   - `@Abdimaulaana` (784K subs, median 443,500): `60.9x` (27M) *"Salah Paham"*, `51.9x` (23M) *"Pantesan Enak"* — contrast with *"Edukasi Air Galon"* at `0.4x` (186K), proving that explicit "edukasi" framing underperforms pure twist comedy.
   - `@Riski.17WR` (18.5K subs, median 18,500): `46.9x` (868K) literal-buyer warung skit, `1.7x` (31K) *"Disuruh beli air galon malah ketiduran meluk galon!"*.
   - `@crystalinwater` (11.7K subs, median 9,650): `35.4x` (342K) *"kalian punya temen yang hobinya tidur juga?? coba tag orangnya"*.

### What Flops Organically (0.1x–1.1x)
- Pure brand tagline B-roll without visual tension (`@LeMineraleID` `0.1x` *"Segernya dapet, sehatnya juga dapet!"*, `0.4x` *"kayak ada manis-manisnya"*; `@cleopurewaterofficial` `0.6x` *"CLEO PURE WATER"*).
- Event recaps (`@SehatAQUA` `0.6x` *"AQUA Ademin Indomaret Run 2026"*).
- Preachy/PSA framing (`@Alodokter_id` `1.1x` *"Jangan cuma fokus sama air mineralnya, kemasan galonnya juga penting, lho!"*; `@Abdimaulaana` `0.4x` *"Edukasi Air Galon"*).

### Batch 2: Instagram Reels & TikTok Audit (54 videos, 11 accounts: 6 IG + 5 TikTok)
Raw dataset: `tasks/ig-viral-air-mineral/captured_ig_tiktok.tsv` | Full `swipe.py` output: `tasks/ig-viral-air-mineral/swipe_ig_tiktok.md`

- **Instagram Reels Outliers:**
  - `@le_mineraleid` (median 44.8K): `46.8x` (2.1M) *"Katanya sayang keluarga, tapi udah aware belum sama wadah air minum di rumah?"* (Talking Head / Confrontational Family Safety Callout); `4.8x` (215K) komedi keluarga; vs `0.1x` (4.7K) promo tagline.
  - `@cleopurewater` (median 24.8K): `48.3x` (1.2M) demo galon praktis dapur (collab); `7.5x` (187K) B-Roll gerak/aktivitas; `2.5x` (61.8K) *"Curhatan anak kost: Antara mager keluar beli minum vs kehausan pas lagi nugas"* vs `0.03x` (796 views!) hard-sell *"Hidup di kos itu udah harus serba praktis"* — **77x gap on the exact same topic & account**.
  - `@sehataqua` (median 10.7K): `16.4x` (175K) B-Roll perjuangan komunitas/event; `5.7x` (60.7K) komedi lifestyle olahraga; vs `0.26x` (2.7K) street quiz nama brand.
  - `@alodokter_id` (median 42K) & `@dr.tirta` (median 769K): `6.0x` (250K) pertanyaan penasaran harian (`"Pernah kepikiran nggak, sih..."`) & `11.7x` (9M) keluhan tubuh pakai bahasa santai (`"Abis makan malah kroso ngising?"`), vs `0.06x` tips umum & `0.22x` label `"Edukasi ... bareng [brand]"`.
- **TikTok Outliers:**
  - `@cleopurewater` (median 10.3K): `43.6x` (449.3K) *"Kenapa banyak barista dan coffee enthusiast memilih Air Murni Cleo untuk menyeduh kopi?"* (Talking Head **Niche Crossover: Air × Kopi/Barista**!); `39.8x` (409.8K) trigger cuaca panas & pusing; vs `0.15x` (1.5K) *"Siapa yang relate nih?"*.
  - `@naktekpang` (median 216.7K): `7.4x` (1.6M) serial eksperimen interaktif (`percobaan kedua -> ketiga diapain?`), `4.6x` (1M) B-Roll demo alat lab, `3.9x` (836K) Komedi POV profesi (`"ketika lu makan bareng anak tekpang"`), vs `0.16x` (35.2K) ceramah buku.
  - `@bruno.resi.ritan` (2K followers, median 4.1K): `4.1x` (17.1K) format reaksi chat WA pasutri (low-budget comedy).

### Batch 3: Regional/Local AMDK Benchmark for `@wateral.amdk` (Lampung — 1.8K IG / 1.3K TikTok, median 446 views)
Raw dataset: `tasks/ig-viral-air-mineral/captured_regional_amdk.tsv` | Ranked output: `tasks/ig-viral-air-mineral/swipe_regional_amdk.md`

- **Brand fit (`@wateral.amdk`):** AMDK lokal Lampung (Sribhawono, Lampung Timur), 330ml / 600ml / galon 19L, BPOM/Halal/SNI/Teknologi Ultra Filler, produksi tim in-house 1–2 talent + HP + mic lapel.
- **Wateral's own top vs flop:** Skit galon 19L 2 orang (`4.5x`, 1.987) & mini drama plot twist (`3.1x`, 1.387) menang jauh atas Talking Head edukasi statis (`0.27x`, 121) & BTS kreator (`0.31x`, 136).
- **Closest peer winners (1K–12K followers, zero celeb, pure in-house):**
  - `@alfaone_id` (Palembang, 1.155 followers, median 425): `130.6x` (55.5K) B-Roll pabrik/distribusi + VO pertanyaan ekspansi kota; `73.4x` (31.2K) B-Roll gudang dus; `54.4x` (23.1K) Komedi `#DramaPabrik` parodi sinetron manggul dus.
  - `@minumoasis` (IG Reels, 12.5K followers, median 4.858): `17.8x` (86.6K) B-Roll outdoor; `1.8x` (8.7K, 190 likes) Komedi `"Curhatan Galon"` (2 orang + galon 19L kosong + mic lapel).
  - `@oasiswaters` (TikTok, 9.1K followers, median 2.060): `3.4x` (7.0K, 357 likes) Talking Head staff kantor menjawab jujur keluhan pengiriman galon.
  - `@cheerswater` (TikTok, 3.4K followers, median 448): `78.1x` (35K) B-Roll match-cut galon 19L dispenser.
  - `@labini_official` (Madura, 1.784 followers, median 1.767): `41.6x` (73.5K) Komedi staff halaman pabrik; `4.7x` (8.3K) B-Roll muat & antar ekspedisi ke warung.

### Batch 4: Global Beverage/Hydration IG Reels (Oct–Nov 2026, Swappable to `@wateral.amdk` at Home / Cafe / Sport)
Raw dataset: `tasks/ig-viral-air-mineral/captured_global_ig.tsv` | Ranked output: `tasks/ig-viral-air-mineral/swipe_global_ig.md`

- `@drinkspindrift` (203K, median 12.05K): `31.9x` (384K) Talking Head berdua di teras rumah (`DfD44sOO4M1`); `24.7x` (298K) Komedi 2 orang di dapur *"private chef vs picky husband"* (`Df3Zq2Gpvyg`); `12.4x` (150K) Talking Head masak di dapur (`Df7ccB0hvor`); `10.3x` (124K) B-Roll top-down spread meja rumah (`DgED3mFKZ5h`).
- `@drinkolipop` (480K, median 56.7K): `11.5x` (650K) B-Roll tuang minuman estetik/infused (`DfU8EcwPdvX`).
- `@takearecess` (164K, median 4.9K): `8.4x` (41.3K) B-Roll tote-bag POV outdoor break (`Df-IFhKNo_T`); `2.4x` (11.7K) B-Roll sunlit cafe table (`Df3Dtq4TZkv`).
- `@waterdrop` (888K, median 24.05K): `4.2x` (102K) B-Roll rutinitas minum di dapur rumah (`DfnNAKSssio`); `3.0x` (73.1K) B-Roll top-down jalan pagi (`DfzECCgsU3R`).
- `@drinkpoppi` (711K, median 92.35K): `2.0x` (188K) B-Roll POV restock kulkas (`DfYBXkUhhH-`).
