# Refaktor v3 — status 7 Des 2026 ~03:12 WIB

GO Iwan 7 Des 09:57 WIB (catatan: jam tugas; pengerjaan 03:00–03:12 WIB).
Langkah 0–6 + 8 SELESAI HIJAU. Langkah 7 hanya disiapkan, TIDAK diterapkan.

## Struktur v3 (deploy set)
- `index.html` (4.145 B) — kerangka + `<link css>` + 3 `<script src>` + `#map-box` kosong (SVG di-inject via fetch)
- `css/style.css` (13.222 B) — isi = isi `<style>` template-v2, tidak diubah
- `js/data.js` (32.530 B), `js/i18n.js` (20.646 B) — byte-identik dengan sumber root (`cmp` OK)
- `js/app.js` (26.288 B) — script ke-3 template-v2 + boot async fetch+inject `assets/mouth.svg` (DeepSeek, direview)
- `assets/mouth.svg` (582.147 B) — byte-identik dengan `mouth.svg` root, trace tidak diubah
- `audio/` — kosong (sesuai rencana; audio pasca-BuildGood)

## Verifikasi (semua hijau)
- L0: arsip v2 `archive/v2/` (index-v2.html + build_index_v2.py, sha256 cocok); baseline v2 lolos semua cek.
- L1: screenshot 390 px + 960 px vs v2: 10 px dan 1 px berbeda (noise animasi pulse hotspot aktif) — CSS identik.
- L2: smoke interaksi file:// — 17 hotspot, 31 chip, filter, prev/next, EN toggle, deep link OK.
- L3: `check_i18n.js` OK (0 missing, 24 glos); smoke ulang OK.
- L4: smoke via http — 17 hotspot ter-bind dari fetch (status 200), semua interaksi OK. 404 yang muncul hanya favicon (sudah ditambah favicon data-URI).
- L5: `verify_page_v3.py` di http — SEMUA cek lama identik baseline v2 (0 mismatch skalar, 17/17 hotspot, 31/31 chip), errors [], svg_fetch_injected=true, status 200. Satu-satunya noise: Google Fonts ERR_TUNNEL_CONNECTION_FAILED (proxy VM, difilter dan dicatat terpisah).
- L6: RYUX 10/10 (`verify_ryux_v3.py`); squint PASS 390 px + 960 px (keras #1 peta, #2 panel detail); EN otomatis OK (0 sisa ID di mode EN, `check_i18n` hijau).
- L8: builder/template lama di `archive/v1/` + `archive/v2/` (sha256 cocok), file asli di root sudah dihapus; v3 tidak mereferensikan builder/template.
- L7 (siap saja): `deploy/makhraj-web.service` (port 8418, pola bmn-dashboard) + `deploy/DEPLOY-PLAN.md`. TIDAK diterapkan: tanpa perubahan DNS, tanpa unit systemd di /etc, tanpa edit tunnel (0 kemunculan "makhraj" di landing-os-config.yml).

## Staging
Server statis lokal masih jalan: http://127.0.0.1:8123/index.html (python3 -m http.server, sejak 03:05 WIB).
Screenshot bukti: `v3-shot-mobile.png`, `v3-shot-mobile-map.png`, `v3-shot-desktop.png`, `v3-shot-en-mobile.png`, `v3-squint-mobile-blur.png`, `v3-squint-desktop-blur.png`, `v3-squint-mobile-map-blur.png`.

## Deploy v3 LIVE (8 Des 2026 ~05:28 WIB, go Iwan 05:25)
- Toggle kaca + bendera di-port dari v2 live ke v3 SEBELUM deploy (CSS `css/style.css`,
  markup `index.html`, sinkronisasi `is-en` di `js/app.js` renderChrome) — tanpa ini
  v3 akan regresi ke segmen lama. Terverifikasi di staging 8124 lalu di live 8418:
  slider ada, 2 bendera SVG, klik EN → judul "Learn the Makhraj of the Letters" +
  slider geser, klik ID → kembali.
- Backup v2 live (679.746 B, MD5 `5aef1d18b5615f1d7c196dee4d368892`) di
  `archive/v2-rollback-20261208/index-v2-live.html` + README rollback.
- Deploy: rsync v3 set ke `/opt/makhraj-web/` (index.html, css/, js/, assets/, audio/),
  restart `makhraj-web` (port 8418). Catatan: perintah rsync multi-source di
  DEPLOY-PLAN langkah 1 JANGAN dipakai mentah — `css/` dkk. dengan trailing slash
  menyalin ISI ke root, bukan foldernya; pakai satu rsync per folder (sudah diperbaiki
  di rencana).
- Watchdog diperbarui ke v3: restore set v3 bila ada bagian hilang; diuji dengan
  simulasi `/opt/makhraj-web` terhapus total → restore v3 utuh (MD5 cocok), service aktif.
- Verifikasi live: lokal 8418 HTTP 200, publik https://makhraj.akalimitasi.my.id HTTP 200,
  css/js/svg publik 200, `verify_page_v3.py` exit 0 errors [] (17 hotspot, 31 chip,
  svg_fetch_injected, toggle EN/ID OK), chip `.ar` line-height 48px (= 2.0, fix ketumpuk
  utuh). Satu-satunya noise: Google Fonts ERR_TUNNEL_CONNECTION_FAILED (proxy VM, sudah
  dikenal).

## Masih terbuka
- Verdict mata Iwan untuk step 6 + final check EN oleh Iwan (di luar jangkauan subagent).
- Go deploy terpisah untuk langkah 7 (DNS + install service + ingress rule + restart tunnel).
- Figure anatomi intro (item terpisah, rencana sendiri) — di luar scope refaktor ini.
- BuildGood: v3 ganti v2 sebagai entri HANYA bila figure + semua gate hijau + demo direkam ulang sebelum 14 Des 11:59 WIB; jika tidak, submit v2 (`archive/v2/index-v2.html`).

## Perbaikan chip huruf (7 Des 13:16–13:20, go Iwan)
- Cacat (mata Iwan 13:08): huruf Arab di chip numpuk nama Latin — bawaan v2, bukan regresi.
- Fix: `css/style.css` `.chip .ar` line-height 1.3 → 2.0 (satu baris). Iterasi 1.8: desktop beres, mobile masih nempel di 'Ain/Ha/Ghain/Kha/Qaf/Jim/Dhod; 2.0: dua lebar bersih (dicek mata Hannibal dari crop screenshot).
- Verifikasi ulang: verify_page_v3.py exit 0, errors [], 17 hotspot + 31 chip; RYUX 10/10.
- v2 (index-v2.html, entri BuildGood) MASIH punya cacat ini — fix hanya di v3.
