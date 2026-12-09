# Diagram trace — recipe (reproducible)

Sumber: poster hal. 12 kartu Ba @300dpi (`~/workspace/tmp-lo/makhraj-poster/pg12-hires-12.png`, 3510x4960).
Alasan pilih Ba (bukan Fa): crop Fa kepotong hidung/bibir; Ba tampil penuh.

## Crop
`crop-ba-tight2.png` = page crop (366, 2719, 1158, 3720) -> 792x1001.
- Top dipotong 40px dari tight v1 (baris 0-35 masih ungu page, dicek per-baris mean RGB).
- Kanan/bawah = batas kartu (tenggorokan kepotong kartu — sama seperti referensi).

## Pre-process kulit (WAJIB — kalau tidak, dahi nyatu sama background)
Kulit poster kuning pucat (#FEE7B1) nyaris sama dengan kartu krem (#FFFAF3) -> cluster VTracer
menggabungkan keduanya, dahi hilang. Perbaikan: untuk tiap piksel light + kuning (R>200 dan G-B>30):
`G *= 0.93, B *= 0.70`. Kartu (G-B~7) tidak kena; lidah/palate/tenggorokan (pink/merah, G-B<=8) tidak kena.
Output: `crop-ba-skin.png` (185.090 piksel diubah).

## Trace (VTracer, venv ~/workspace/vtracer-venv)
```python
import vtracer
PALETTE = ["#FDF9F0", "#EFCB9E", "#E8C39A", "#C96F5A", "#B98A68", "#8A5A44", "#D9B48F", "#2E2118", "#5C3D2E"]
cfg = vtracer.Config(palette=PALETTE, color_precision=6, layer_difference=16)
cfg.convert_file('crop-ba-skin.png', 'trace-ba2-earth.svg')
```
API benar: `vtracer.convert_file` (bukan convert_image_to_svg_py; tidak ada CLI binary).
Hasil: 574KB, 9 fill (semua dari palet), viewBox 792x1001 (1 unit = 1 px crop).
Catatan: tanpa `palette=` trace default menghasilkan 1.462 warna (gradien) — jangan pakai itu.

## Verifikasi
Render via Playwright + Chrome for Testing 156 -> `trace-ba2-earth-render.png`.
Diverifikasi Hannibal 6 Des ~05:00: dahi/hidung/bibir/dagu/lidah/langit-langit/gigi/tenggorokan
semua kebaca, earth tone, strip ungu hilang. Sisa yang diterima: tenggorokan kepotong
tepi kanan-bawah (batas kartu), serat lidah hilang (flat, sesuai brief), atas kepala
rata (crop kartu aslinya begitu).

## Berikutnya
Hotspot 17 makhraj di atas trace ini (koordinat viewBox 792x1001, ukur ulang dari render —
JANGAN pakai koordinat mouth.svg v1/v2, viewBox/geometrinya beda). Lalu preview ke Iwan.
