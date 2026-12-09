# RENCANA Assembly Fase 2 — Figure anatomi makhraj v4 3D (Jalur B)

Status: **rencana — menunggu dilihat Iwan sebelum build.** Fase 1 (sourcing) selesai,
bukti di `SOURCING.md`. Tidak ada assembly yang dimulai di Fase 1.

## 1. Tujuan

Satu figure sagital saluran suara (mulut → tenggorokan → laring → trakea → paru)
dari atlas HRA/NIH, untuk panel anatomi Makhraj web (v4 3D). Gaya: atlas anatomi
(bukan fotorealistis — sesuai verdict riset 8 Des: yang gratis + akurat = tampilan atlas).
Pemetaan 5 kelompok makhraj poster tetap dicek guru tajwid sebelum dipakai di app;
**tidak ada klaim akurasi anatomi dari Hannibal.**

Keputusan yang sudah terkunci dari Fase 1:
- Sumber = HRA 3D Reference Organ v1.0 via CDN (CC BY 4.0), bukan NIH 3D (versi desimasi).
- Set **female sebagai set utama**, male sebagai cadangan (alasan §2).
- Keempat organ female langsung tersusun di satu frame koordinat Visible Human —
  assembly bukan reposisi manual, melainkan cleanup + potong + material + desimasi.

## 2. Organ yang dipakai

| Peran | File | Perlakuan |
|---|---|---|
| Rongga mulut + lidah + gigi + palatum | `hra-mouth-female-v1.0.glb` | Pakai; **sembunyikan/hapus kelenjar saliva** (parotid, submandibular, sublingual — menutupi rongga mulut dari samping, terbukti di screenshot inspeksi); desimasi berat (1,6 jt → ±150–250 rb segitiga). |
| Laring | `hra-larynx-female-v1.0.glb` | Pakai apa adanya (17 rb segitiga, ringan). Kartilago saja — pita suara tidak ada (gap §4). |
| Trakea | **PILIH SATU:** `hra-trachea-female-v1.0.glb` (standalone, lebih vertikal, 27 rb segitiga) **ATAU** trakea di dalam `hra-lung-female-v1.0.glb` | Dua sumber menduplikasi wilayah yang sama; airway di model paru agak miring. Rekomendasi: pakai trakea standalone (lebih lurus, lebih ringan), sembunyikan trakea + kartilago laring di model paru. Keputusan final di tangan Iwan (§5). |
| Paru + bronkus | `hra-lung-female-v1.0.glb` | Pakai; sembunyikan trakea/kartilago laring di dalamnya (lihat atas); paru dibuat **transparan (±35–50% opacity) atau dipotong separuh** supaya bronkus di dalamnya terlihat; desimasi 385 rb → ±150 rb segitiga. |
| Cadangan | Set male (4 file) | Hanya bila ada masalah di set female. Catatan: mouth-male membawa mandible + tooth_row (bersihkan bila dipakai); lung-male membawa `VHM_skeletal_system` (bersihkan bila dipakai). |

**Kenapa female, bukan male?** (1) Set female yang pertama tervalidasi penuh;
(2) mouth-female tidak membawa mandible, lung-female tidak membawa rangka —
lebih sedikit cleanup; (3) larynx/trachea female sudah cocok dengan entri NIH 3D
yang diverifikasi. Kontra: mouth-female lebih berat (103 MB vs 53 MB) — tapi
desimasi menutup selisih itu. Bila Iwan memilih male, pekerjaan yang sama berlaku.

## 3. Langkah assembly (Blender 4.0.2, sudah ter-install di VM)

Urutan kerja, tiap langkah di-verify dengan render sebelum lanjut:

1. **Import** — `File > Import > glTF 2.0`, keempat GLB female ke satu scene.
   Verifikasi: world bbox bertumpuk seperti SOURCING.md §"Temuan kunci"
   (mulut Z 0,646–0,754; laring 0,604–0,664; trakea 0,515–0,624; paru 0,342–0,641).
   Bila tidak bertumpuk → STOP, laporkan (berarti asumsi frame bersama salah).
2. **Cleanup** — hapus/sembunyikan: kelenjar saliva (mouth), trakea + kartilago laring
   di dalam lung (bila trakea standalone dipakai), mesh non-anatomi lain yang muncul.
   Simpan daftar mesh yang dihapus di `ASSEMBLY-LOG.md`.
3. **Potong sagital (keputusan desain, §5)** — dua opsi:
   - **A. Boolean di Blender (direkomendasikan):** potong semua mesh di bidang X=0
     (sisi kiri dibuang, sisi kanan dipertahankan), lalu tutup permukaan potong
     (cap + solidify tipis) supaya tidak terlihat cangkang kosong. Hasil: satu GLB
     "half-head" seperti model Innerscene jalur A — paling mudah dipakai di viewer.
     Risiko: boolean pada mesh 1,6 jt segitiga bisa lambat/artefak → desimasi dulu,
     boolean sesudahnya; bila gagal, fallback ke opsi B.
   - **B. Clipping plane di viewer (tanpa potong file):** figure utuh, viewer memotong
     dengan `clippingPlanes` Three.js. Tidak merusak file, tapi interior mesh terlihat
     berlubang (cangkang kosong) dan butuh material double-side. Cocok sebagai
     jalan pintas bila boolean bermasalah.
4. **Material (palet atlas, warisan v2 jalur A):** assign ulang warna per kelompok —
   mukosa saluran udara salmon `#cf6f62`, lidah merah otot `#c8695b`, palatum/mukosa
   `#dd8577`, kartilago biru-abu `#a9c2cb`, gigi gading `#f4efe2`, paru pink lembut,
   bronkus salmon tua. Nama material HRA asal-asalan (`lung_mat`, `heart_mat`,
   `Eyeball_mat`) diganti nama yang benar. Roughness ~0,8, metalness 0.
5. **Desimasi** — target total figure **≤500 rb segitiga, file GLB ≤15 MB** untuk web:
   mouth ±150–250 rb, lung ±150 rb, larynx + trachea dibiarkan (total ±45 rb).
   Pakai Decimate (Collapse) dengan cek visual per mesh — lidah/gigi/papila jangan
   sampai kehilangan bentuk; bila Decimate merusak, pakai Remesh/voxel secukupnya.
6. **Marker makhraj** — 17 titik makhraj dari poster (5 kelompok) sebagai sphere kecil
   + label, dipasang di mesh yang sesuai (bukan mengada-ada: titik yang wilayahnya
   gap (§4) dipasang sebagai marker melayang berlabel "skematis" atau tidak dipasang —
   diputuskan di §5). Posisi marker dicek guru tajwid sebelum rilis.
7. **Export** — satu GLB `makhraj-figure-v4.glb` (Y-up, meter) + `ASSEMBLY-LOG.md`
   (mesh yang dipakai/dihapus, rasio desimasi, palet, keputusan potong).
   Viewer: Three.js (reuse pola `anatomy-3d-test/`), orbit + toggle kelompok makhraj.
8. **Review Iwan** — screenshot sagital + tiga-perempat + closeup mulut/l faring,
   Iwan menilai dengan mata (seperti jalur A v1/v2). Iterasi maks 2 ronde di Fase 2;
   bila tidak lolos, kembali ke §5 (bukan menambah scope).

## 4. Gap dan cara menanganinya (perlu keputusan Iwan — §5)

| Gap | Dampak | Opsi |
|---|---|---|
| Hidung / rongga hidung (Al-Khaisyum) — tidak ada mesh | Kelompok makhraj hidung tidak punya bentuk | **(a)** rongga hidung skematis sederhana (tabung + konka kasar) berlabel jelas "ilustrasi skematis, bukan atlas"; **(b)** hanya marker + label tanpa mesh; **(c)** cari sumber CC lain (BodyParts3D/Z-Anatomy — riset tambahan ±1 hari, belum tentu ada). |
| Faring — tidak ada mesh | Celah antara palatum lunak dan laring | **(a)** tabung skematis berlabel; **(b)** biarkan celah (figure terputus — jelek); **(c)** sumber lain seperti di atas. |
| Bibir — hanya frenulum | Kelompok Asy-Syafatan tidak punya bentuk | **(a)** bibir skematis sederhana; **(b)** marker saja. |
| Uvula, pita suara | Detail kecil | Marker/label saja; tidak dibuatkan mesh. |
| Paru menutupi bronkus | Bronkus tak terlihat | Paru transparan atau potong separuh (§3 langkah 4). |

Prinsip: **yang skematis harus kelihatan skematis** (bentuk sederhana + label),
tidak boleh menyamar sebagai atlas. Bila Iwan memilih "marker saja" untuk semua gap,
figure tetap valid — hanya wilayahnya yang kosong.

## 5. Keputusan yang diminta dari Iwan (sebelum Fase 2 jalan)

1. **Set kelamin:** female (rekomendasi) atau male?
2. **Sumber trakea:** standalone (rekomendasi) atau dari model paru?
3. **Potong sagital:** boolean di Blender (rekomendasi) atau clipping di viewer?
4. **Gap hidung/faring/bibir:** skematis berlabel, marker saja, atau riset sumber lain dulu?
5. **Perlakuan paru:** transparan atau potong separuh?
6. **Deadline:** BuildGood tutup 14 Des 11:59 WIB — Fase 2 **tidak akan selesai
   sebelum itu** (estimasi §7). Submit tetap v3 tanpa figure (sudah diputuskan
   konteksnya). Konfirmasi: Fase 2 jalan santai pasca-BuildGood, atau dipercepat?

## 6. Risiko

- **Mouth 103 MB / 1,6 jt segitiga:** boolean + desimasi paling berisiko (lambat,
  artefak). Mitigasi: desimasi dulu, boolean sesudah; fallback clipping (§3.3B).
- **Boolean pada mesh berlubang:** HRA mesh watertight (larynx terverifikasi
  `is_watertight: true` di NIH 3D), tapi mouth/lung belum tentu — cek sebelum boolean.
- **Paru miring vs trakea lurus:** sudah diantisipasi (§2 — pilih satu sumber).
- **Tampilan akhir tetap "atlas", bukan fotorealistis:** sesuai verdict riset —
  bila mata Iwan mengharapkan mirip referensi Anatomy Atelier, jalur B **tidak akan
  sampai ke sana**; itu batas yang sudah diketahui sejak riset 8 Des 14:33.
- **Blender di VM hilang tiap VM replacement:** reinstall `sudo apt-get install -y
  blender` (±8 menit, sudah terbukti jalan). File kerja tetap di `~/workspace` (persisten).
- **Makhraj mapping:** risiko konten, bukan teknis — mitigasi: cek guru tajwid (§3.6).

## 7. Estimasi waktu (kasar, kerja fokus)

| Pekerjaan | Estimasi |
|---|---|
| Import + verifikasi tumpukan + cleanup | 0,5–1 hari |
| Potong sagital (boolean; bila gagal → clipping) | 1–2 hari |
| Material + desimasi + export GLB | 1–2 hari |
| Marker makhraj + viewer | 1–2 hari |
| Review Iwan + iterasi (maks 2 ronde) | 2–3 hari |
| **Total** | **±1–2 minggu** (bukan hitungan jam; mulut 1,6 jt segitiga + boolean adalah pekerjaan berat) |

Tidak termasuk: riset sumber hidung/faring bila Iwan memilih opsi (c) di §4 (±1 hari),
dan cek guru tajwid (tergantung jadwal guru).

## 8. Yang TIDAK dilakukan di Fase 2

- Tidak menyentuh `~/workspace/makhraj-web/index.html`, `js/`, `assets/`, `archive/`,
  `/opt/makhraj-web` — figure dirakit terpisah, integrasi hanya setelah Iwan
  menyetujui hasil Fase 2.
- Tidak deploy, tidak mengubah v3 yang live.
- Tidak mengklaim akurasi anatomi; tidak mengada-ada mesh untuk gap tanpa label.
- Tidak kembali ke Innerscene (jalur A ditutup oleh keputusan Iwan 8 Des 16:02).
