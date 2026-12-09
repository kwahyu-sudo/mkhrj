# Sourcing — Organ HRA/NIH untuk figure anatomi makhraj v4 3D (Jalur B, Fase 1)

Tanggal: 8 Des 2026. Status: **sourcing selesai — 8 GLB terunduh, terverifikasi, terinspeksi.**
Lokasi: `~/workspace/makhraj-web/anatomy-3d-b/models/` (GLB + `*-metadata.json` per organ),
`inspect/` (screenshot + `stats.json` + `blender-check.json`), `viewer/` + `shoot-all.py`
(viewer inspeksi Three.js r160, reuse pola `anatomy-3d-test/`).

## Sumber

- **Kanal utama: HRA CDN** — `https://cdn.humanatlas.io/digital-objects/ref-organ/<organ>-<sex>/v1.0/assets/<file>.glb`
  + `metadata.json` di folder yang sama (lisensi, kreator, DOI, deskripsi). Publik, tanpa auth.
- **Kanal verifikasi: NIH 3D API** — `GET https://3d.nih.gov/api/entries/<3DPX-ID>` → JSON
  (submission Published → `workflowRuns[].outputFiles[]` → `fileId` GLB/BLEND).
  Unduh via proxy API (S3 langsung **AccessDenied**):
  `GET https://3d.nih.gov/api/submissions/<submissionId>/runs/<prefectRunId>/output-files/<fileId>`.
  NIH 3D hanya dipakai untuk cross-check; file yang dipakai adalah HRA CDN (resolusi penuh).
  NIH 3D GLB adalah versi web yang **didesimasi** (mis. larynx-female 4.560 poli vs 17.491 di HRA).
- **Pola penemuan:** NIH 3D tidak punya endpoint list/search yang bisa dipakai dari curl
  (semua `/api/search*`, `/api/entries?*`, `/api/collections*` 404; halaman koleksi/pencarian
  adalah shell JS tanpa data). Entry ID ditemukan lewat pencarian web per judul
  (`"Larynx, Female" 3d.nih.gov` dst.), lalu HRA CDN dipakai sebagai sumber kanonis —
  pola URL CDN-nya dapat diprediksi dari nama organ.

## Organ yang terunduh (semua HRA 3D Reference Organ v1.0, CC BY 4.0)

Set **female = set utama** (alasan di PLAN.md); set male = cadangan/alternat.

| Organ | File | Ukuran | Segitiga | Mesh | Node | Tinggi Z* (m) | Kreator | DOI |
|---|---|---|---|---|---|---|---|---|
| Larynx, Female | `hra-larynx-female-v1.0.glb` | 463.184 B | 17.491 | 7 | 11 | 0,604–0,664 | Browne; Schlehlein | 10.48539/HBM295.ZXSK.374 |
| Mouth, Female | `hra-mouth-female-v1.0.glb` | 103.690.760 B | 1.604.802 | 21 | 32 | 0,646–0,754 | Schlehlein | 10.48539/HBM856.VZWZ.422 |
| Trachea, Female | `hra-trachea-female-v1.0.glb` | 729.608 B | 27.720 | 3 | 4 | 0,515–0,624 | Browne; Schlehlein | 10.48539/HBM483.WXRQ.275 |
| Lung, Female | `hra-lung-female-v1.0.glb` | 11.233.168 B | 385.431 | 65 | 84 | 0,342–0,641 | Browne | 10.48539/hbm467.nhkr.974 |
| Larynx, Male | `hra-larynx-male-v1.0.glb` | 335.444 B | 13.238 | 7 | 11 | 0,628–0,700 | Browne; Schlehlein | 10.48539/HBM563.KGWS.679 |
| Mouth, Male | `hra-mouth-male-v1.0.glb` | 53.487.620 B | 2.010.895 | 22 | 33 | 0,680–0,779 | Schlehlein | 10.48539/HBM568.RFGM.978 |
| Trachea, Male | `hra-trachea-male-v1.0.glb` | 1.184.804 B | 44.042 | 3 | 4 | 0,534–0,660 | Browne; Schlehlein | 10.48539/HBM969.WCCJ.636 |
| Lung, Male | `hra-lung-male-v1.0.glb` | 7.131.552 B | 309.010 | 79 | 104 | 0,380–0,694 | Browne | 10.48539/hbm373.vpsc.692 |

\* Z = sumbu vertikal di Blender (Y-up di glTF). Rentang diukur dari world bbox setelah import Blender 4.0.2.
Total: ±174 MB di disk. Semua `metadata.json` tersimpan berdampingan dengan GLB-nya.

**Lisensi (per `metadata.json` tiap organ): CC BY 4.0** (`https://creativecommons.org/licenses/by/4.0/`).
Atribusi wajib (tampilkan di app, mis. di bawah figure / halaman Tentang):
> 3D Reference Organ for {Larynx|Mouth|Trachea|Lung}, {Female|Male} v1.0 — {Kreator}, Human Reference Atlas (https://humanatlas.io/3d-reference-library), CC BY 4.0, DOI {di atas}. Data dasar Visible Human: U.S. National Library of Medicine.
>
> Contoh lengkap (larynx female, sesuai entri NIH 3D):
> Kristen Browne; Heidi Schlehlein. 2023. 3D Reference Organ for Larynx, Female v1.0. https://doi.org/10.48539/HBM295.ZXSK.374

## Isi tiap organ (dari nama node GLB)

- **Mouth (F/M):** tongue (posterior/dorsal/ventral + papillae fungiform & circumvallate),
  hard palate, soft palate + mucosa, upper/lower teeth rows, gingiva (upper/lower jaw),
  buccal mucosa, mouth floor, frenulum of lip (upper/lower), kelenjar saliva
  (parotid, submandibular, sublingual, kiri/kanan). **Tidak ada:** bibir sebagai mesh,
  uvula, struktur hidung, faring.
- **Larynx (F/M):** thyroid, cricoid, arytenoid L/R, epiglottic, corniculate L/R
  (+ laryngeal cartilage). **Kartilago saja — tidak ada pita suara / mukosa laring.**
- **Trachea (F/M):** trachea, tracheal cartilage (cincin-C), carina.
- **Lung (F/M):** **sistem respirasi lengkap** — trachea + kartilago laring (cricoid,
  thyroid, arytenoid, epiglottic, corniculate) + tracheal/bronchial cartilage + carina
  + pohon bronkus L/R sampai bronkus tersier + kedua paru (lobus + segmen
  bronkopulmonal + hilum). **Artinya: model paru MENDUPLIKASI larynx + trachea
  standalone** — Fase 2 harus pilih satu sumber per wilayah (lihat PLAN.md).
  Catatan: lung-male mengandung root tambahan `VHM_skeletal_system` (fragmen rangka —
  sembunyikan/hapus di Fase 2); mouth-male mengandung root `VH_M_mandible` +
  `VH_M_tooth_row` (rahang bawah — tidak ada di female).

## Verifikasi yang sudah dilakukan

1. **Struktur file:** semua 8 file = glTF binary v2 valid (magic `glTF`, JSON chunk terbaca).
   Segitiga dihitung dari accessor index/position; mesh/node/material dihitung dari JSON.
2. **Blender 4.0.2** (di-install via `sudo apt-get install -y blender`, ±8 menit):
   semua 8 GLB ter-import tanpa error; jumlah mesh & segitiga cocok dengan hitungan
   JSON (selisih <30 segitiga pada lung/trachea akibat triangulasi ngon saat import).
   Bukti: `inspect/blender-check.json`.
3. **Render Three.js r160** (viewer `viewer/index.html`, Playwright + Chrome for Testing 156):
   tiap organ 2 sudut — `side` (tampak samping, bidang sagital) + `persp` (tiga-perempat).
   16 PNG di `inspect/<organ>-side.png` / `-persp.png`; `inspect/stats.json`.
   Warna di screenshot adalah **warna inspeksi generik per kata kunci node**
   (kartilago biru-abu, paru pink, lidah merah, gigi gading, kelenjar tan) — BUKAN
   warna final figure. Yang dibuktikan: file termuat, bentuk kebaca.
   - Larynx: perisai tiroid + epiglotis + kartilago kecil kebaca jelas.
   - Trachea: tabung + cincin-C + carina kebaca jelas.
   - Mouth: rongga mulut + deret gigi + lidah kebaca; **kelenjar saliva (massa besar
     warna tan) menutupi rongga mulut dari samping** — harus disembunyikan di Fase 2.
   - Lung: paru opak mendominasi frame, bronkus di dalamnya tertutup; laring + trakea
     terlihat di atas. Paru perlu transparan/dipotong di Fase 2.
4. **Satu-satunya error log browser:** 404 favicon — tidak relevan.

## Temuan kunci: semua organ sudah satu frame koordinat

Di Blender, keempat organ female bertumpuk dengan benar **tanpa reposisi manual**:

| Organ (F) | Z bawah–atas (m) | Y depan–belakang (m) |
|---|---|---|
| Mouth | 0,646–0,754 | −0,054–0,075 |
| Larynx | 0,604–0,664 | 0,003–0,043 |
| Trachea | 0,515–0,624 | 0,015–0,091 |
| Lung | 0,342–0,641 | −0,067–0,113 |

Overlap alami: mulut–laring, laring–trakea, trakea–paru. Sumbu Y semua ≈ 0.
**Assembly Fase 2 = import keempat GLB ke satu scene Blender → langsung tersusun.**
Satu pengecualian: airway di model paru agak miring dibanding trakea standalone
(yang lebih vertikal) — pilih satu sumber trakea, sembunyikan yang lain.

## Gap (dicatat, bukan diisi diam-diam)

| Kebutuhan figure | Status |
|---|---|
| Hidung / rongga hidung (Al-Khaisyum) | **TIDAK ADA.** Tidak ada ref-organ `nose` di HRA v1.0 (CDN 404 untuk `nose-female`/`nose-male`); tidak ada node nasal di mouth/lung. |
| Faring (pharynx) | **TIDAK ADA** sebagai organ sendiri (CDN 404); tidak ada node pharynx di mouth/lung. Tabung tenggorok antara palatum lunak dan laring tidak punya mesh. |
| Bibir (Asy-Syafatan) | **Hanya frenulum.** Bibir sebagai mesh tidak ada. |
| Uvula | Tidak ada node-nya (soft palate ada). |
| Pita suara (vocal folds) | Tidak ada mesh-nya di larynx maupun lung (kartilago saja). |
| Respiratory system sebagai satu organ | Tidak ada — yang ada adalah `lung` (sudah mencakup trakea + laring + bronkus + paru). |

Opsi penanganan gap ada di PLAN.md §4 — **tidak ada anatomi yang diada-adakan**:
tiap kekosongan harus diputuskan Iwan (skematis berlabel / marker saja / sumber lain)
dan pemetaan makhraj tetap dicek guru tajwid sebelum dipakai di app.

## Catatan lain

- Material HRA bernama asal-asalan peninggalan export (`lung_mat`, `heart_mat`,
  `Eyeball_mat` di model mouth) — warna final harus di-assign ulang di Blender.
- Mouth-female 103 MB / 1,6 jt segitiga (vertex tidak ter-index, 3,45 jt vertex) —
  jauh lebih berat dari mouth-male (53 MB / 2,0 jt segitiga, 1,01 jt vertex).
  Keduanya wajib desimasi untuk web (target di PLAN.md).
- NIH 3D juga menyediakan `.blend` per organ (mis. larynx-female 1,8 MB) — belum diunduh;
  opsi cadangan bila import GLB bermasalah di Fase 2.
- HRA v1.10 organ sets (DOI male 10.48539/HBM833.WZWN.425, female 10.48539/HBM637.DWBM.744)
  adalah set yang sama dengan versi lebih baru — v1.0 yang dipakai di sini adalah versi
  yang terikat ke entri NIH 3D; upgrade ke v1.10 opsional, bukan kebutuhan Fase 2.
