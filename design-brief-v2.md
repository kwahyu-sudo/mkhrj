# Design Brief v2 — Web Interaktif Makhraj & Sifat

Dasar: `refero.md` (10 referensi, 7 prinsip) + temuan cek v1 (squint test 6 Des:
hanya CTA + peta yang keras; panel detail terlalu pelan; 5 kelompok tak
terbedakan; tanpa progres) + keputusan Iwan: full pipeline (C) + bilingual
EN/ID untuk aplikasi nanti (Lisaniy). RYUX gate v1 10/10 — pertahankan hijau.

## Tujuan & audiens

Satu halaman belajar tajwid untuk keluarga (dewasa + Bima & Ben), mobile-first,
bilingual ID/EN. Satu file HTML tetap (keputusan Q7 v1). Tanpa audio, tanpa
kuis di v2 (mode Diagram/Sifat/Latihan di bar bawah dicatat untuk fase 2).

## Struktur halaman (mobile-first)

1. **Header tipis:** judul kecil + toggle ID/EN (segmented control,
   "Bahasa Indonesia" | "English", tanpa bendera, tanpa reload, pilihan
   tersimpan; posisi + huruf terpilih ikut tersimpan).
2. **Peta jadi hero:** layar pertama HP = judul kecil + peta mulut + panel
   huruf aktif. Intro (definisi + contoh قُلْ/كُلْ + tujuan) jadi kartu
   lipat di bawah peta, bukan dinding teks di atas.
3. **Panel detail huruf:** elemen paling keras KEDUA setelah peta — huruf
   Arab besar, nama makhraj, SATU sifat penentu ditegaskan (pil lebih besar /
   aksen kelompok), sifat lain lebih tenang. Prev/next jadi "berjalan di
   jalur", bukan panah kosong.
4. **Path 17 makhraj = navigasi, BUKAN progres.** Daftar vertikal zigzag di
   HP; node aktif ber-ring + label; prev/next jadi "berjalan di jalur".
   TIDAK ada bar progres, TIDAK ada "dipelajari n dari 17", TIDAK ada
   pencatatan apa pun. Keputusan Iwan 6 Des: "For now, ga perlu mencatat
   progres. Ini hanya alat bantu belajar, bukan alat belajar itu sendiri."
   Progres tajwid dinilai guru, bukan aplikasi.
5. **Filter kelompok = sticky bottom bar di HP:** 5 tab di bawah, terjangkau
   jempol; kelompok tidak aktif meredup di peta (isolasi, sudah ada di v1).
6. **Section kelompok → sifat → Lahn → footer** (isi sama seperti v1;
   koreksi D1/D2 tetap; kredit @qudwah_tc tetap).

## Identitas per kelompok (5 aksen redup, turunan earth tone)

Satu warna per kelompok, dipakai konsisten di 3 tempat yang sama saja: chip
filter aktif, header section kelompok, ring hotspot kelompok aktif. Kartu
huruf tetap parchment netral. Usulan (provisional — dicek kontras +
keterbedaan saat build):

- Al-Jauf — terracotta `#A85B32` (aksen v1)
- Al-Halq — olive `#5F6F42` (sekunder v1)
- Al-Lisan — ochre `#D99A26` (titik aktif v1)
- Asy-Syafatan — dusty rose `#A96A5E`
- Al-Khaisyum — umber `#8A5A44`

Diagram tetap flat redup; warna hanya untuk titik aktif dan kelompok
terpilih. Kalau semua keras, tidak ada yang keras.

## Disclaimer (keputusan Iwan 6 Des — wajib di v2)

Aplikasi ini hanya alat bantu belajar, BUKAN pengganti guru. Tampil
menonjol di area intro dan di footer (dua bahasa, mengikuti toggle):

- ID: "Aplikasi ini hanya alat bantu belajar — bukan pengganti guru.
  Belajar tajwid tetap harus dengan guru/asatidz yang mutqin."
- EN: "This app is only a learning aid — not a replacement for a teacher.
  Learning tajwid must still be done with a teacher / a mutqin ustadh."

## Bilingual EN/ID

- Semua konten di SATU objek JS (sudah begitu di v1); i18n = objek strings
  kedua (`id` / `en`), jalur render sama. Arab tidak diterjemahkan.
- Ganti bahasa tanpa reload, tanpa kehilangan scroll / huruf terpilih / fokus.
- String EN dirancang ~30% lebih panjang: tombol boleh membungkus, jangan
  truncate, jangan mengecilkan font sebagai solusi pertama.
- Istilah EN memakai padanan baku (makhraj = articulation point, sifat =
  characteristic, Jahr = voiced, Hams = whispered, Syiddah = plosive /
  complete closure, Rakhawah = fricative / continuant, dst). Draft EN
  ditulis saat build, HANNIBAL YANG VERIFIKASI dulu terhadap referensi
  tajwid, lalu Iwan final check saat serah — daftar istilah EN dilampirkan
  untuk final check (keputusan Iwan 6 Des).

## Yang tetap dari v1

Palet earth tone; diagram trace VTracer (tidak digambar ulang); data.js isi
terverifikasi (D1/D2); single file; keyboard + reduced-motion; target sentuh
≥48 px; hit-test 48 px di HP; hotspot 3 tidak terpotong; "qul —" diperbaiki
supaya tidak kepotong baris.

## Verifikasi setelah rebuild

Squint test (peta → panel detail harus jadi 2 hal terkeras, berurutan) +
RYUX gate 10/10 + Playwright 390 px & 960 px (17/17 hotspot, 31/31 chip,
filter, prev/next, deep link, toggle EN/ID tanpa kehilangan posisi, Arab
tampil, disclaimer tampil di kedua bahasa). Lalu serah ke Iwan untuk
verdict mata + final check EN.

## Keputusan terbuka (untuk Iwan, bersamaan dengan approve brief)

1. Warna 5 kelompok di atas — setuju, atau tukar? (Kalau tidak dijawab,
   pakai usulan di atas.)
2. ~~Progres lokal~~ — DIJAWAB 6 Des: TIDAK ada pencatatan progres (alat
   bantu, bukan alat belajar).
3. ~~Siapa cek draft EN~~ — DIJAWAB 6 Des: Hannibal verifikasi dulu,
   Iwan final check.
