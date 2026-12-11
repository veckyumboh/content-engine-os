# Event Gaming & MLBB — Katalog Karakter Stickman 2D

Semua 4 opsi karakter stickman 2D sudah disimpan permanen di satu komponen Remotion reusable:
`video-engine/src/components/GamerStickman.tsx`

Saat membuat video Mobile Legends atau event game baru, tinggal pilih `variant` yang paling cocok dengan tone kontennya — mulut karakter otomatis **lip-sync mengikuti `timings.json`** dari audio VO, berkedip natural, dan bisa ganti pose/ekspresi per detik lewat `moodTimeline`.

---

## 4 Preset Karakter Tersimpan

| Variant (`prop`) | Nama | Ciri Visual | Cocok Untuk |
| :--- | :--- | :--- | :--- |
| `bangpro` | **Bang Pro** | Stickman putih bersih + headset gaming cyan + boom mic menyala saat bicara | Breakdown event MLBB, patch notes, tips rank, tutorial klaim skin (paling serbaguna) |
| `bocil` | **Bocil Mabar** | Gaya komik ekspresif + topi snapback terbalik kuning + hoodie santai | Hook kocak, komentar santai, event gratisan rame, curhat dark system / gacha |
| `coach` | **Coach Stick** | Stickman rapi + kacamata mengkilap + dasi emerald + tongkat pointer | Hitung-hitungan koin event, jadwal reset quest, cara tercepat klaim, analisa meta |
| `assassin` | **Hype Assassin** | Stickman action + syal/headband oranye melambai + mata bercahaya berubah sesuai emosi | Pengumuman skin kolaborasi besar (Avatar, anime collab), event hype, branding kuat |

---

## Mood / Pose Tersedia (`mood` & `moodTimeline`)

- `talk` — Ngomong santai sambil gestur tangan + gelombang suara halus.
- `point` — Condong dan menunjuk ke bawah arah layar gameplay + panah kuning memantul (untuk `coach`, tongkat pointer ikut mengarah ke gameplay).
- `hype` — Kedua tangan ke atas, mata berbinar/lebar, lompat antusias + efek `GG!` (cocok untuk hook *"Skin Gratis?!"*).
- `salt` — Alis cemberut, kepala miring/bergetar, simbol kesal merah + keringat komik (cocok untuk gacha mahal / dark system).
- `idle` — Diam tersenyum, tetap bernapas & berkedip.

---

## Posisi Siap Pakai di Reels 9:16 (`GamerStickmanOverlay`)

Diselaraskan dengan layout `MlbbAvatarEvent.tsx` (gameplay di `y: 600..1092`, subtitle karaoke di `y: 1188`):

- `top-center` *(default)* — Berdiri di atas tengah tepat di atas frame gameplay (`top: 158px`, aman dari Reels safe zone).
- `top-left` — Berdiri di kiri atas (`top: 162px, left: 44px`), menyisakan ruang kanan untuk teks judul/hook.
- `corner` — Nongol di pojok kanan bawah frame gameplay (`top: 790px, right: 18px`).

---

## Contoh Pemakaian Cepat di Video Remotion

```tsx
import { GamerStickmanOverlay } from '../components/GamerStickman';

// Di dalam JSX composition 1080x1920:
<GamerStickmanOverlay
  variant="bangpro" // ganti ke: 'bangpro' | 'bocil' | 'coach' | 'assassin'
  position="top-center" // 'top-center' | 'top-left' | 'corner'
  words={ALL_WORDS} // otomatis lip-sync dari timings.json
  moodTimeline={[
    { fromSec: 0, mood: 'hype' },
    { fromSec: 5.5, mood: 'point' },
    { fromSec: 12, mood: 'talk' },
    { fromSec: 28, mood: 'salt' },
    { fromSec: 34, mood: 'talk' },
  ]}
/>
```

## Preview Interaktif

File preview HTML interaktif juga tersimpan di:
`.agents/instagram/event-gaming/character-references/stickman-preview.html`
