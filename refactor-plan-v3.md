# Rencana Refaktor v3 — Web Makhraj & Sifat (hosted, multi-file)

**Status:** rencana saja — tidak ada kode yang diubah. Keputusan Iwan 7 Des 09:52:
v3 refaktor scope A (lepas dari satu-file, struktur multi-file, hosted).
Keputusan satu-file Q7 v1 DICABUT untuk v3. Proyek BuildGood "MKHRJ";
v2 (single-file, verdict OK 7 Des 09:36) tetap pengaman yang sudah jadi.

Batas rencana ini: v3 berisi dua hal — (a) refaktor struktur (rencana ini)
dan (b) figure anatomi aliran udara di intro (item terpisah, rencana sendiri).
Audio (klip per-huruf) TIDAK masuk v3 BuildGood — fase pasca-BuildGood /
Lisaniy, lihat `audio-clips-research.md`.

## 1. Struktur saat ini (v2)

Sumber tetap terpisah, dirakit jadi SATU file oleh build script:

| File sumber | Ukuran | Isi |
|---|---|---|
| `template-v2.html` | 42.825 B | Kerangka HTML + CSS inline (217 baris) + JS aplikasi inline (script ke-3) + 3 placeholder |
| `data.js` | 32.530 B | `const MAKHRAJ_DATA` — meta, intro, groups, makhraj[17], sifatTheory, lahn, letters[31] |
| `i18n.js` | 20.646 B | `const I18N` — strings EN + UI dua bahasa, fallback ID bila EN hilang |
| `mouth.svg` | 582.147 B | Trace VTracer penampang mulut, viewBox 0 0 792 1001, 17 hotspot |

Alur rakitan (`build_index_v2.py`): baca template + data + i18n + svg → ganti
placeholder `<!--__MOUTH_SVG__-->`, `<!--__DATA_JS__-->`, `<!--__I18N_JS__-->`
→ tulis `index-v2.html` (678.068 B; mouth.svg = 85,9% isinya). Script ini juga
penjaga keputusan: assert 17 hotspot, viewBox, D1/D2, disclaimer ID+EN, toggle
bahasa, dan larangan progres (localStorage hanya kunci `makhraj-lang`,
1 get + 1 set).

v1 polanya sama (`build_index.py` + `template.html` → `index.html`, 644.248 B,
tanpa i18n).

Satu-satunya dependensi eksternal: Google Fonts (Amiri Quran, Fraunces,
Plus Jakarta Sans) via fonts.googleapis.com — dengan fallback font sistem
bila offline.

Verifikasi saat ini: `verify_page_v2.py` (Playwright, Chrome for Testing 156,
URL `file://…/index-v2.html`, viewport 390 px + 960 px — cek section,
17 hotspot, 31 chip, filter, toggle EN/ID, console error) + `check_i18n.js`
(node — tiap string ID punya padanan EN).

## 2. Struktur target v3 (hosted)

Folder deploy (sumber tetap di `~/workspace/makhraj-web/`):

- `index.html` — kerangka HTML (dari template-v2, tanpa inline data/svg/css/js)
- `css/style.css` — CSS diekstrak dari `<style>` template-v2 (isi tidak diubah)
- `js/data.js` — data.js apa adanya (`MAKHRAJ_DATA`; `audio: null` → URL relatif nanti)
- `js/i18n.js` — i18n.js apa adanya
- `js/app.js` — JS aplikasi diekstrak dari script ke-3 template-v2
- `assets/mouth.svg` — mouth.svg apa adanya (trace TIDAK diubah)
- `assets/anatomy.svg` — item terpisah (figure anatomi intro, rencana sendiri)
- `audio/` — kosong di v3 BuildGood; diisi pasca-BuildGood (31 klip, nama file = id huruf di data.js)

Cara muat:

- `index.html` memuat `css/style.css` via `<link>`, dan `js/data.js` →
  `js/i18n.js` → `js/app.js` via `<script src>` berurutan (urutan sama seperti
  inline sekarang: data, i18n, app).
- `mouth.svg`: JANGAN dimuat via `<img>` — hotspot butuh akses DOM
  (`#mouth-map .hotspot` diklik/di-bind JS). Dua opsi: (a) `fetch()` SVG lalu
  injeksikan ke DOM (same-origin, tetap satu DOM seperti sekarang);
  (b) biarkan SVG tetap inline di `index.html` (file HTML jadi besar lagi,
  tapi nol risiko). Keputusan di tangan Iwan — rekomendasi awal: (a)
  fetch+inject, karena itu satu-satunya perubahan perilaku yang perlu diuji.
- Google Fonts: tetap CDN (nol perubahan) ATAU self-host woff2 di
  `assets/fonts/` (hapus satu dependensi eksternal; lisensi Google Fonts OFL,
  boleh). Opsi, bukan keharusan — putuskan bareng hosting.
- `build_index_v2.py` TIDAK dipakai untuk v3 (tugasnya inlining, sudah tidak
  relevan). Diganti build/verify baru yang jauh lebih kecil: salin file ke
  folder deploy + jalankan assert yang sama (17 hotspot, viewBox, D1/D2,
  disclaimer, larangan progres) terhadap file hasil deploy — assert pindah
  dari "saat rakit" ke "saat cek deploy".

## 3. Langkah migrasi (berurutan, tiap langkah terverifikasi sendiri)

0. Bekukan v2: salin `index-v2.html` + `build_index_v2.py` sebagai arsip;
   v2 tetap bisa di-deploy apa adanya kapan pun. (Verifikasi: arsip ada,
   v2 tetap lolos verify_page_v2.)
1. Ekstrak CSS: pindah isi `<style>` template-v2 ke `css/style.css`, ganti
   dengan `<link>`. (Verifikasi: screenshot 390 px + 960 px vs v2,
   piksel-identik.)
2. Ekstrak JS aplikasi: pindah script ke-3 ke `js/app.js`, muat via
   `<script src>` setelah data+i18n. (Verifikasi: semua interaksi jalan —
   17 hotspot, 31 chip, filter, prev/next, deep link.)
3. data.js + i18n.js eksternal: ganti placeholder inline dengan
   `<script src="js/data.js">` dan `<script src="js/i18n.js">`.
   (Verifikasi: `check_i18n.js` tetap hijau; toggle EN/ID tanpa kehilangan
   posisi.)
4. mouth.svg eksternal: fetch+inject (atau tetap inline — sesuai keputusan
   §2). (Verifikasi: 17 hotspot ter-bind, highlight kelompok jalan.)
5. Adaptasi verify: `verify_page_v2.py` ganti URL `file://` → server statis
   lokal (`python3 -m http.server`) lalu URL staging. (Verifikasi: semua cek
   lama hijau di URL http.)
6. Gate penuh di staging: RYUX 10/10 + squint (peta → panel detail) + EN
   final check. (Verifikasi: gate hijau; Iwan verdict mata.)
7. Deploy produksi (setelah keputusan hosting §4) + cek ulang di URL produksi.
8. Arsipkan builder lama: `build_index.py` / `build_index_v2.py` +
   `template.html` / `template-v2.html` disimpan sebagai riwayat v1/v2,
   tidak dipakai v3.

Tiap langkah berhenti bila verifikasinya gagal — tidak lanjut ke langkah
berikut.

## 4. Opsi hosting (bandingkan — JANGAN diputuskan di sini)

Aplikasi ini sepenuhnya statis (HTML+CSS+JS+SVG+MP3, tanpa backend) — host
statis apa pun bisa. Yang dibutuhkan hanya: serve file + audio, HTTPS, dan
(untuk demo BuildGood) satu URL publik.

| Opsi | Plus | Minus |
|---|---|---|
| A. lisaniy-app.com | Rumah alami — web ini modul pendamping Lisaniy; branding bersih | Domain sudah dibeli (16 Nov 2026) tapi DNS belum diarahkan; butuh hosting/server di belakangnya; setup baru |
| B. Subdomain akalimitasi.my.id (mis. makhraj.akalimitasi.my.id) | Pola sudah terbukti: tunnel Cloudflare + service VM, HA=2 (landing-os, dashboard BMN, SJD); tanpa biaya domain baru | Di bawah brand akalimitasi, bukan Lisaniy; butuh service + watchdog seperti layanan lain |
| C. Static host (GitHub Pages / Cloudflare Pages / Vercel dkk.) | Paling sederhana untuk situs statis; tanpa service VM yang harus dijaga hidup; deploy via git push | Setup baru di luar pola yang sudah berjalan; perlu akun/repo — belum ada keputusan |

Catatan: pola B dan C bukan lawan — B adalah "VM + tunnel" (yang dipakai semua
layanan Iwan hari ini), C adalah "host statis terkelola". Keduanya bisa
melayani folder yang sama persis (§2).

## 5. Dampak ke audio

- Kendala satu-file untuk audio GUGUR di v3 (lihat Update 09:52 di
  `audio-clips-research.md`): folder `audio/*.mp3` eksternal kini layak.
- Field `audio: null` di `data.js` (31 huruf) diisi URL relatif
  (`audio/ba.mp3`, dst.) — nama file = id huruf, satu suara konsisten
  (rekomendasi riset: rekam sendiri; uji cepat Supertonic 3 dulu sebagai
  pembanding).
- Ukuran: 31 klip MP3 mono 32 kbps ≈ 190 KB total — tidak lagi membebani
  `index.html`.
- JADWAL: audio TIDAK masuk v3 BuildGood. Klip direkam/disiapkan
  pasca-BuildGood (atau untuk Lisaniy). Di v3, field `audio` tetap `null`
  dan pemutar audio belum dipasang — struktur folder + field-nya saja yang
  sudah siap.
- Catatan lisensi tetap berlaku: Ayman Rushdi Suwaid TIDAK boleh dipakai
  (ToS YouTube); CDN Quran hanya kata/ayat, bukan huruf.

## 6. Yang TIDAK berubah

- Model data: `MAKHRAJ_DATA` sama persis (meta, intro, groups, makhraj[17],
  sifatTheory, lahn, letters[31]); ID huruf/makhraj tidak berubah supaya
  deep link `#huruf-qaf` tetap jalan.
- Diagram: `mouth.svg` (trace VTracer) TIDAK digambar ulang, path/warna
  tidak diubah.
- Bilingual ID/EN + fallback ID bila EN hilang; Arab tidak diterjemahkan.
- Disclaimer verbatim (intro + footer, dua bahasa): alat bantu belajar,
  bukan pengganti guru.
- Tanpa progres: tidak ada pencatatan, tidak ada "dipelajari n dari 17";
  localStorage hanya `makhraj-lang`.
- Palet earth tone, mobile-first, target sentuh ≥48 px, keyboard +
  reduced-motion.
- Gates verifikasi: verify (Playwright, diadaptasi ke URL http) +
  check_i18n + RYUX 10/10 + squint + final check EN oleh Iwan.

## 7. Implikasi BuildGood (jujur)

Deadline submit: **14 Des 11:59 WIB**. Hari ini 7 Des — tersisa 7 hari.
Beban v3 = refaktor (§3, ~1–2 hari kerja + verifikasi) + figure anatomi
(item terpisah: parts-list, cek tajwid, gambar SVG, penempatan intro,
verifikasi) + update skrip demo + rekam ulang demo (butuh Iwan: install
Recordly + rekam) + submit.

Bentrok jadwal yang sama: build Edvinci 12–14 Des, Ep3 Kenapa Ya tayang
12 Des 08:00, demo otomasi Microstock malam ini (7 Des).

Karena itu: **v2 tetap entri pengaman** — sudah jadi, sudah lolos Gate 3 +
RYUX 10/10, skrip demo sudah ditulis untuk v2. v3 menggantikan v2 sebagai
entri HANYA bila refaktor + figure + semua gate hijau + demo terekam ulang
sebelum deadline. Kalau salah satu belum hijau menjelang 12 Des, submit v2
dan v3 lanjut sesudah BuildGood.

## 8. Keputusan terbuka (hanya Iwan)

1. Target hosting: lisaniy-app.com (A) / subdomain akalimitasi.my.id (B) /
   static host (C)?
2. Pipeline deploy: salin manual / git push / service + tunnel seperti
   layanan lain?
3. mouth.svg: fetch+inject (a) atau tetap inline di index.html (b)?
4. Font: tetap Google Fonts CDN atau self-host woff2?
5. BuildGood: v3 ganti v2 bila hijau sebelum deadline, atau v2 tetap entri
   dan v3 sesudahnya?
6. (Untuk audio, pasca-BuildGood — lihat pertanyaan terbuka di
   `audio-clips-research.md`.)
