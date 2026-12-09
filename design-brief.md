# Design Brief — Web Interaktif Belajar Makhraj & Sifat

**Source:** poster 13 halaman A3 "Belajar Makhraj Huruf" (Canva, Say Nabila / Qudwah Ta'lim Center, @qudwah_tc). Isi: definisi makhraj, 17 makhraj dalam 5 kelompok, sifat tiap huruf, tabel sifat berlawanan / tak berlawanan, Lahn Jali vs Khafi.
**Format:** single-file HTML, vanilla JS, no build step. Semua gambar digambar ulang pakai kode (SVG). Tanpa AI image, tanpa Three.js / 3D.
**Audience:** satu keluarga (dewasa + anak) belajar tajwid di rumah, HP dulu. Nanti masuk ke PWA Lisaniy; bisa dipakai demo hackathon.
**Visual direction:** gaya BARU, earth tone. Gaya pink-ungu Canva poster TIDAK dipakai.

## 1. Palette (earth tone)

| Token | Hex | Role |
|---|---|---|
| `--bg` | `#F4EDE1` | Background halaman (pasir hangat) |
| `--surface` | `#FDF9F0` | Kartu / panel (parchment) |
| `--ink` | `#2E2118` | Teks utama (kulit kayu gelap) |
| `--muted` | `#7A6A5B` | Teks sekunder / label (taupe) |
| `--accent` | `#A85B32` | Aksen utama: judul, tombol, chip aktif (terracotta) |
| `--accent-2` | `#5F6F42` | Aksen kedua: kode warna kelompok / sukses (olive) |
| `--highlight` | `#D99A26` | Titik makhraj AKTIF di diagram (ochre emas — harus paling terang di peta) |
| `--line` | `#E0D3BD` | Garis / border halus |

Diagram SVG (flat, desaturasi supaya highlight terbaca): kulit `#E8C39A`, lidah `#C96F5A`, langit-langit `#B98A68`, tenggorokan `#8A5A44`, rongga hidung `#D9B48F`. Kontras teks utama di atas `--bg` dan `--surface` harus ≥ 7:1 (ink gelap di atas pasir terang — lolos WCAG AAA untuk body).

## 2. Typography

- **Arab (huruf + harakat):** **Amiri Quran** (Google Fonts) — dirancang untuk teks Qur'an, harakat/tasydid tampil benar. Fallback: `Scheherazade New`, serif. Huruf ditampilkan besar (48–64 px di kartu, 28–32 px di chip).
- **Latin display (judul):** **Fraunces** (Google Fonts) — serif hangat, rasa editorial earth-tone.
- **Latin UI/body:** **Plus Jakarta Sans** (Google Fonts) — bersih, ramah anak + dewasa, buatan Indonesia.
- Muat via Google Fonts dengan fallback stack sistem, supaya file tetap bisa dibuka offline (huruf Arab jatuh ke font sistem bila font web gagal).

## 3. Layout (mobile-first, urutan section)

1. **Hero** — judul "Belajar Makhraj Huruf", satu kalimat tujuan, chip "17 makhraj · 5 kelompok", tombol "Mulai dari peta" (scroll ke peta).
2. **Intro** — definisi makhraj ("tempat keluar huruf"), kenapa penting: contoh قُلْ vs كُلْ ("katakanlah" vs "makanlah"), dan "Tujuan mempelajari" (2 poin poster).
3. **Peta Mulut (inti)** — SVG penampang sagital + chip huruf per kelompok. Lihat §4.
4. **5 Kelompok Makhraj** — satu section per kelompok (Al-Jauf, Al-Halq, Al-Lisan, Asy-Syafatan, Al-Khaisyum): tiap huruf jadi kartu berisi deskripsi makhraj satu kalimat + pil sifatnya. SVG yang sama dipakai ulang dengan highlight kelompoknya.
5. **Tabel Sifat** — berlawanan sebagai 4 kartu duel (Hams >< Jahr, Syiddah >< Tawassuth >< Rakhawah, Isti'la >< Istifal, Itbaq >< Infitah) lengkap dengan kelompok huruf mnemoniknya (فَحَثَّهُ شَخْصٌ سَكَتَ, أَجِدْ قَطٍ بَكَتْ, لِنْ عُمَرُ, خُصَّ ضَغْطٍ قِظْ, صَ ضَ طَ ظَ); tak berlawanan sebagai 8 chip (Shafir, Takrir, Qalqalah, Tafasysyi, Liin, Istithalah, Inhiraf, Ghunnah) + satu kalimat arti tiap-tiap.
6. **Lahn Jali vs Khafi** — dua kartu kontras: kesalahan jelas (ubah makna → haram) vs tersembunyi (ghunnah hilang, mad kurang panjang, ikhfa tak jelas → tetap dihindari).
7. **Footer** — kredit sumber: poster oleh @qudwah_tc; catatan "diagram digambar ulang untuk belajar keluarga; isi tajwid merujuk poster".

Target sentuh ≥ 48 px untuk semua chip/tombol (anak-anak). Satu ide per layar di HP; desktop max-width 960 px, peta + panel detail berdampingan.

## 4. Interaction — peta mulut yang bisa diklik

- **Satu SVG penampang sagital**, 17 hotspot bernomor di titik artikulasi. Hotspot = elemen `<g role="button" tabindex="0">` dengan area sentuh ≥ 44 px (lingkaran tak kasatmata yang lebih besar dari titiknya).
- **Two-way binding:** ketuk chip huruf ATAU hotspot → seleksi yang sama: titik berdenyut warna `--highlight` + garis penunjuk; panel detail di bawah peta menampilkan huruf besar (Amiri Quran), nama, deskripsi makhraj satu kalimat, dan pil sifat. Tombol prev/next menelusuri 17 makhraj berurutan.
- **Filter kelompok:** 5 tab kelompok; memilih satu tab meredupkan hotspot di luar kelompoknya.
- **Deep link:** seleksi tercermin di URL hash (`#huruf-qaf`) — bisa dibagikan dan dipakai Lisaniy / demo hackathon.
- **v1 tanpa suara.** Tiap entri huruf di objek data JS sudah menyiapkan field `audio: null` untuk klip qari di pengembangan berikutnya.
- **Aksesibilitas:** bisa keyboard (Tab + Enter), `aria-pressed` di chip, hormati `prefers-reduced-motion` (denyut dimatikan).

## 5. What NOT to do

- JANGAN palet pink-ungu poster (termasuk motif bata dan lampu sorot).
- JANGAN Three.js / 3D / WebGL — kontennya penampang 2D.
- JANGAN gambar AI atau hasil crop poster — semua visual SVG dari kode.
- JANGAN ramai: satu ide per layar di HP, maksimal 6 pil sifat per huruf, tanpa audio autoplay, tanpa kuis di v1.
- JANGAN mengarang anatomi: posisi 17 hotspot harus dicek satu per satu lawan diagram poster (kasus khusus: Ra tarqiq/tafkhim tetap jadi catatan di kartu Ra, bukan peta kedua).
- JANGAN hardcode konten di markup: semua konten (huruf, kelompok, sifat) hidup di SATU objek data JS, supaya Lisaniy bisa memakai ulang model datanya.
