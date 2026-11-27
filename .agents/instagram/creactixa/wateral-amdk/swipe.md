# Swipe File — CREACTIXA / Wateral AMDK (`@wateral.amdk`)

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
