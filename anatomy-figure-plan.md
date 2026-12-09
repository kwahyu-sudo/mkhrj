# Plan: Figure Anatomi Aliran Udara (Intro Makhraj) — B 2D Interaktif

Keputusan: **B dulu (2D interaktif, v3 BuildGood); v4 3D diparkir pasca-BuildGood.**
Diputuskan Iwan 8 Des 2026 14:10 WIB. Plan ini butuh go Iwan sebelum build.

## 1. Yang dibangun

Satu figure SVG interaktif di section Intro: diagram aliran udara
**paru-paru → trakea → tenggorokan → rongga mulut / hidung**,
gaya flat earth tone v2, digambar dari kode (bukan gambar AI, bukan crop poster).

Ini figure KEDUA yang berbeda dari Peta Mulut (`assets/mouth.svg`, sudah ada):
Peta Mulut = 17 hotspot titik artikulasi. Figure ini = jalur udara + 5 wilayah anatomi.

## 2. Isi figure (sumber: poster @qudwah_tc)

- Bagian anatomi (label Indonesia): Hidung, Rongga mulut, Tenggorokan, Bibir, Lidah.
- Plus skema paru-paru + trakea sebagai asal aliran (poster hanya berisi penampang
  kepala/mulut; paru-paru digambar skematis, disederhanakan, posisi dicek akal + Iwan).
- Label kelompok (Arab): الْخَيْشُوْمُ, الْجَوْفُ, الْحَلْقُ, الشَّفَتَانِ, اللِّسَانُ.
- Jalur aliran: panah + titik animasi halus (CSS, hormat `prefers-reduced-motion`).

## 3. Interaksi (pola Anatomy Atelier, diterapkan ke SVG 2D)

- Klik bagian anatomi → wilayahnya menyala (warna kelompok), panel mini menampilkan
  nama kelompok + huruf-hurufnya + tautan ke section kelompok itu.
- Warna per bagian sebagai alat parsing (refero Sounds of Speech): hanya bagian
  AKTIF yang berwarna, sisanya netral redup. Maksimal 5 aksen (satu per kelompok).
- Nama bagian langsung di diagram via leader line (bukan nomor — nomor sudah
  dipakai Peta Mulut; figure ini soal wilayah, bukan titik).
- Target sentuh ≥ 48 px (anak-anak), satu ide per layar di HP.

## 4. Aturan yang mengikat (dari design-brief, tidak ditawar)

- Flat earth tone v2: kulit `#E8C39A`, lidah `#C96F5A`, langit-langit `#B98A68`,
  tenggorokan `#8A5A44`, rongga hidung `#D9B48F`; highlight aktif `#D99A26`.
- JANGAN Three.js / 3D / WebGL. JANGAN gambar AI atau crop poster.
- JANGAN mengarang anatomi: posisi tiap bagian dicek lawan diagram poster.
- JANGAN hardcode konten di markup: isi figure hidup di SATU objek data JS
  (tambah ke `js/data.js`, reuse struktur kelompok yang sudah ada), supaya
  Lisaniy bisa memakai ulang.
- Kontras teks ≥ 7:1. Tanpa audio autoplay, tanpa kuis.

## 5. Penempatan

Blok figure di section Intro, DI LUAR lipatan `<details>` ("Apa itu makhraj?")
supaya langsung terlihat tanpa dibuka dulu. File: `assets/anatomy.svg`
(dimuat inline agar bisa diklik — sama seperti `mouth.svg`, jangan via `<img>`).

## 6. Langkah build

1. Parts-list: daftar final bagian + jalur aliran + label (cek poster).
2. Cek tajwid: tiap wilayah ↔ kelompok ↔ huruf dicek lawan `data.js` + poster.
3. Gambar SVG: sketsa paru-paru/trakea + penampang sagital kepala, flat v2.
4. Pasang di Intro + wiring klik ↔ kelompok + animasi aliran.
5. Verifikasi: cek poster satu per satu; squint test; RYUX gate; mata Iwan final.
6. Deploy ikut DEPLOY-PLAN v3 (bukan jalur v2).

## 7. Gate BuildGood

v3 jadi entri HANYA bila figure + semua gate hijau + demo direkam ulang
sebelum **14 Des 11:59 WIB**. Kalau tidak, submit v2 (`archive/v2/index-v2.html`).
Beban lain di tanggal yang sama: build Edvinci 12–14 Des, Ep3 tayang 12 Des 08:00.

## 8. Risiko

- Paru-paru/trakea skematis bisa terasa "ngarang" — mitigasi: gambar sesederhana
  mungkin (bentuk + panah aliran saja), Iwan nilai sebelum lanjut.
- Waktu mepet (6 hari ke deadline, bentrok Edvinci) — mitigasi: figure ini
  satu-satunya scope tambahan; kalau gate tidak hijau, v2 tetap jadi pengaman.

## 9. v4 3D (PARKIR, pasca-BuildGood)

Model Three.js saluran suara yang bisa diputar + label klik. Butuh revisi
design-brief (brief saat ini MELARANG Three.js/3D) + model anatomi 3D yang
akurat + verifikasi ulang lawan poster. Bukan bagian plan ini.
