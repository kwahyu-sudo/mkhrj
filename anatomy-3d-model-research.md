# Riset: Sumber Model 3D Anatomi Saluran Suara (Figure Makhraj v4 3D)

Tanggal: 8 Des 2026. Metode: baca web (search + buka halaman sumber). Tidak ada file model yang diunduh, tidak ada coding, tidak ada biaya.

Kebutuhan (dari `anatomy-figure-plan.md`): 6 bagian — Hidung, Rongga mulut, Tenggorokan, Bibir, Lidah, Paru-paru/trakea — dipetakan ke 5 kelompok makhraj (Al-Khaisyum, Al-Jauf, Al-Halq, Asy-Syafatan, Al-Lisan). Referensi tampilan: Anatomy Atelier (PrettySites) — render 3D realistis, rotate/zoom, klik marker → panel detail.

## Tabel kandidat

| # | Kandidat | Cakupan 6 bagian | Lisensi | Format | Three.js (glTF) | Catatan kunci |
|---|---|---|---|---|---|---|
| 1 | Innerscene — "Makharij al-huruf vocal tract model" | **Lengkap, satu model**: rongga hidung, langit-langit keras/lunak, uvula, lidah, gigi, bibir, faring, epiglotis, laring + pita suara, trakea. Plus marker node warna per kelompok makhraj (al-jawf, al-halq aqsa/wasat/adna, al-lisan, ash-shafatan, al-khayshum) | CC0 (domain publik) | GLB | Ya, langsung | **AI-generated, gaya "smooth teaching-model look" (disederhanakan)**. Akurasi anatomi TIDAK terverifikasi. Ukuran file & poligon tidak tercantum. File hosted bisa kedaluwarsa (retensi 1–5 thn) — wajib self-host |
| 2 | Innerscene — "Head mid-sagittal section, mouth, nose and throat" | **Lengkap, satu model**: rongga hidung (3 konka), sinus, rongga mulut, faring, laring, trakea, esofagus, lidah, palatum lunak + uvula, epiglotis, kartilago tiroid/krikoid, cincin trakea, pita suara, gigi, bibir. 215×90×312 mm | CC0 | GLB | Ya, langsung | Sama seperti #1: AI-generated, disederhanakan, tanpa label teks. File `head-mid-sagittal-section-mouth-nose-and-throat.glb`, ditambahkan 18 Nov 2026, "available until 2031-11-18" |
| 3 | HRA / NIH 3D — Human Reference Atlas 3D Reference Object Library | **Per organ, terpisah**: laring (11 struktur, M+F), mulut (29–32 struktur, termasuk lidah/palatum/gigi/bibir), trakea (3 struktur), respiratory system (70–71 struktur, paru-paru + bronkus). **Tidak ada**: hidung/rongga hidung utuh sebagai organ sendiri | CC BY 4.0 (atribusi saja, tanpa share-alike) | GLB | Ya, langsung | Paling akurat & paling permisif. Berbasis Visible Human, dibuat ilustrator medis + disetujui pakar organ. Tapi organ terpisah — merakit jadi satu figur sagital butuh kerja Blender (align, potong, warnai). Gaya ilustrasi medis, bukan fotorealistis |
| 4 | BodyParts3D (DBCLS, Jepang) | **Per struktur, terpisah** — terverifikasi dari daftar bagian IS-A: trakea ✓, lidah ✓, bibir ✓, epiglotis ✓, pita suara ✓, otot laring/faring/lidah/palatum ✓, subdivisi faring ✓, tulang/konka/kartilago hidung ✓. **Tidak ada sebagai satu mesh**: paru-paru utuh, langit-langit utuh, faring utuh, rongga hidung utuh, mulut utuh | CC BY 4.0 (r4.0; rilis lama CC BY-SA 2.1 JP) | OBJ / VTK / STL (bukan glTF; perlu konversi) | Bisa, setelah konversi ke GLB | Mesh abu-abu polos tanpa tekstur, hasil segmentasi MRI satu subjek, reduksi poligon 99%. Akurat secara struktur, tampilan "scan medis", bukan realistis |
| 5 | Z-Anatomy | Seluruh tubuh (~3.900 struktur di ekspor web; >7.000 di klaim lama), termasuk semua struktur BodyParts3D + saraf/otot kepala-leher tambahan | CC BY-SA 4.0 (atribusi + share-alike) | .blend (Blender template) → ekspor GLB manual | Bisa, setelah ekspor Blender | **Proyek tidak aktif** (asosiasi bubar; repo GitHub masih ada). Bukan glTF native. File .blend seluruh tubuh besar. Turunan wajib CC BY-SA juga |
| 6 | Sketchfab — Univ. Dundee TILT (laring; faring + dasar mulut; ruang parafaring) + Vikrama (paru-paru & saluran napas) | Laring ✓, faring + dasar mulut ✓, paru-paru & trakea ✓ (model terpisah). Tidak ada kepala sagital utuh | CC BY-SA 4.0 (Dundee, turunan BodyParts3D); CC BY 4.0 (Vikrama) | glTF (unduhan Sketchfab; perlu akun gratis) | Ya | Model berlabel, dibuat untuk pengajaran ENT. Tetap model terpisah, gaya atlas. Tidak ditemukan model kepala potongan sagital di Sketchfab |
| 7 | Human Head Atlas (tikgame.org; GitHub `bubblik525/head`) | Kepala utuh 708 bagian, 7 sistem; ada clipping plane sagital | CC BY-SA (via Z-Anatomy/BodyParts3D) | Three.js viewer; data model dari Z-Anatomy/BP3D | Ya — ini viewer Three.js | **Referensi implementasi terbaik** (rotate/zoom/clip/klik sudah jadi), bukan sumber model. 2.238.431 segitiga. Geometri tetap gaya atlas BP3D |
| 8 | OpenAnatomy (openanatomy.org) / Open3DModel (AnatomyTOOL) | Atlas kepala & leher ada (OpenAnatomy); Open3DModel turunan Z-Anatomy/BP3D | CC BY-SA 4.0 (Open3DModel; tekstur ototnya CC BY-NC-SA — jangan dipakai) | Via 3D Slicer → ekspor glTF (tidak ada GLB siap pakai) | Bisa, lewat jalur Slicer | Jalur berat, tidak ada model saluran suara siap unduh |
| 9 | Innerscene — "Lungs with trachea" | Paru-paru + trakea saja | CC0 | GLB | Ya, langsung | Pelengkap #1/#2 bila paru-paru perlu terpisah. Sama: AI-generated, disederhanakan |

## Temuan kunci

1. **Satu-satunya model yang persis "saluran suara + marker makhraj" adalah #1 (Innerscene) — dan itu AI-generated.** Innerscene adalah pustaka part 3D yang dibuat AI ("describe it and let AI build it"). Deskripsinya berbahasa marketing AI. Tidak ada review medis/anatomi. Cocok sebagai prototipe cepat, TIDAK boleh langsung dipakai di app tajwid tanpa cek guru tajwid/anatomis.
2. **Tidak ada model kepala potongan sagital gratis yang realistis.** Yang ada: Innerscene (#2, AI, disederhanakan), Erler-Zimmer/3D Anatomy Series (komersial, spesimen cadaver — bukan gratis), Makeronline (lisensi Standard Digital File — dilarang share/distribusi ulang), Tripo AI (AI-generated, lisensi tak jelas).
3. **Sumber akurat gratis (HRA, BodyParts3D, Z-Anatomy) semuanya bergaya atlas medis** — mesh polos/berwarna datar, tanpa tekstur kulit, tanpa shading fotorealistis. Akurat, tapi tampilannya beda dunia dengan Anatomy Atelier.
4. **Lisensi paling longgar: CC0 (Innerscene) dan CC BY 4.0 (HRA/NIH 3D).** CC BY-SA 4.0 (Z-Anatomy, Dundee, Human Head Atlas) berarti file model + turunannya wajib ikut CC BY-SA dengan atribusi — kode web sendiri tidak kena, tapi aset modelnya iya. Perlu dicantumkan di app.
5. **Tidak ada angka ukuran file/poligon** yang tercantum di halaman sumber untuk hampir semua kandidat (kecuali: Human Head Atlas 2,24 juta segitiga; Cogni Anatomy 3,95 juta segitiga total atlas). Jangan asumsikan ringan — file GLB atlas seluruh tubuh bisa puluhan MB.

## Verdict (blunt)

**Tidak ada model gratis yang akurat DAN layak pakai DAN mirip referensi Anatomy Atelier.** Tiga hal itu tidak pernah bertemu di satu sumber:

- Akurat + gratis = HRA/BodyParts3D/Z-Anatomy → tampilannya atlas medis (abu-abu/datar), bukan render realistis.
- Persis makhraj + gratis = Innerscene #1 → AI-generated, disederhanakan, akurasi belum terbukti.
- Mirip referensi (fotorealistis) = tidak ada yang gratis; itu hasil kerja ilustrator medis 3D atau model komersial.

**Dan ini yang paling penting: model dari nol pakai primitif Three.js TIDAK akan terlihat seperti referensi Anatomy Atelier.** Bentuk bola/kapsul/tube + material standar tidak menghasilkan jantung/paru fotorealistis dengan urat, kilau, dan shading seperti di referensi. Yang bisa dicapai dari primitif hanyalah diagram 3D yang lebih bagus dari SVG flat — tetap kelihatan "model 3D sederhana", bukan render realistis. Jangan jual harapan itu ke Iwan.

## Rekomendasi langkah berikut (pilih satu)

- **A — Uji cepat (1 hari, Rp0):** muat GLB Innerscene #1 di viewer Three.js, screenshot, tunjukkan ke Iwan. Menjawab "apakah gaya simplified ini lolos mata Iwan?" sebelum kerja besar. Syarat: cek akurasi anatomi ke guru tajwid SEBELUM dipakai di app.
- **B — Jalur akurat (kerja Blender, hitungan minggu):** rakit GLB HRA (mulut + laring + trakea + respiratory) + potong sagital + warnai ulang + tambah kulit/bibir dari BodyParts3D. Hasil: atlas medis yang akurat, interaktif, tapi tampilannya tetap atlas — bukan fotorealistis.
- **C — Kalau barnya tetap "mirip Anatomy Atelier":** satu-satunya jalan realistis adalah model komersial/komisi ilustrator 3D medis (berbayar, di luar riset ini) — atau terima bahwa v4 3D tampilannya atlas, bukan fotoreal.

Catatan: v4 tetap butuh revisi design-brief (brief saat ini melarang Three.js/3D) + verifikasi ulang lawan poster, sesuai plan §9.

## Link sumber

- Innerscene, model makhraj: https://www.innerscene.com/tools/library/3d-parts?tag=real-scale&tag=assembly&tag=other&page=3
- Innerscene, head mid-sagittal: https://www.innerscene.com/tools/library/3d-parts/head-mid-sagittal-section-mouth-nose-and-throat-9a72a098
- HRA 3D Reference Object Library: https://humanatlas.io/3d-reference-library
- NIH 3D, Larynx Female (GLB, CC-BY): https://3d.nih.gov/entries/3DPX-020972
- NIH 3D, Respiratory System (VHM, FBX/STL): https://3d.nih.gov/entries/13408
- BodyParts3D, info & unduh: https://lifesciencedb.jp/bp3d/info_en/index.html
- BodyParts3D, arsip data (daftar bagian): https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/README_e.html
- Z-Anatomy, GitHub: https://github.com/LluisV/Z-Anatomy
- Z-Anatomy, situs: https://www.z-anatomy.com/
- Sketchfab/Dundee, model laring & faring (via MedPulse Atlas): https://medpulseiq.com/anatomy
- Dundee TILT, model ENT: https://www.dundee.ac.uk/tilt/medical-illustration/parapharyngeal-space
- Human Head Atlas: https://tikgame.org/game/human-head-atlas/
- Open Anatomy Project: https://www.openanatomy.org/
- Open Anatomy Atlas (viewer Three.js, Z-Anatomy + Open3DModel): https://rottenwifi.com/services/open-anatomy-atlas/
- Lisensi & atribusi (contoh ekspor Z-Anatomy → glTF): https://anatomy.motionmind.pro/licences
- Anatomy for Drawing (GLB per wilayah, CC BY-SA 4.0): https://www.anatomyfordrawing.com/attribution
