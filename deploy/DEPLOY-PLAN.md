# Deploy: Web Interaktif Makhraj & Sifat v3

## Ringkasan

Situs statis "Web Interaktif Makhraj & Sifat v3" disajikan dari `/opt/makhraj-web` pada `127.0.0.1:8418` lewat unit `makhraj-web.service`, dan diekspos ke publik di https://makhraj.akalimitasi.my.id.
Pola yang dipakai sama persis dengan `bmn-dashboard.service`: satu unit static file server + satu ingress rule baru di tunnel `landing-os` yang sudah melayani banyak hostname.
Tidak ada tunnel baru dan tidak ada service baru selain static file server ini.
Semua langkah di bawah adalah rencana — belum ada yang dieksekusi di VM ini.

## Prasyarat

- [ ] DNS: record `makhraj.akalimitasi.my.id` di Cloudflare, diarahkan ke tunnel `landing-os` yang sama seperti subdomain lain (tunnel id `3879959b-583f-4bee-b8de-c3fe90b3a738`) — ikuti persis tipe/target record yang dipakai `landing.akalimitasi.my.id` (target CNAME tidak terverifikasi dari VM, cek di dashboard Cloudflare). Token API ada di vault Muse — tidak ditulis di dokumen ini.
- [ ] `/opt/makhraj-web` dapat dibuat/ditulisi oleh langkah deploy (sudo tersedia).
- [ ] Port `8418` pada `127.0.0.1` bebas (tidak dipakai unit lain).
- [ ] Hak tulis ke `/etc/systemd/system/` dan hak `systemctl restart` untuk `landing-os-tunnel.service`.
- [ ] go-deploy terpisah dari Iwan sudah diberikan. Selama belum, jangan jalankan satu pun langkah di bawah.

## Langkah deploy

1. Salin set deploy v3 dari workspace ke `/opt/makhraj-web` (hanya `index.html`, `css/`, `js/`, `assets/`, `audio/`; `archive/`, skrip verify `*.py`, dokumen `*.md`, screenshot `*.png`, dan `index-v2.html` dikecualikan):

   ```bash
   sudo mkdir -p /opt/makhraj-web
   # PERHATIAN (8 Des 2026): JANGAN satu rsync multi-source seperti di bawah —
   # `css/` dkk. dengan trailing slash menyalin ISI-nya ke /opt/makhraj-web/
   # (style.css/app.js jatuh di root), bukan ke subfoldernya. Pakai satu rsync
   # per folder:
   sudo rsync -a --delete /home/hatch/workspace/makhraj-web/index.html /opt/makhraj-web/
   sudo rsync -a --delete /home/hatch/workspace/makhraj-web/css/ /opt/makhraj-web/css/
   sudo rsync -a --delete /home/hatch/workspace/makhraj-web/js/ /opt/makhraj-web/js/
   sudo rsync -a --delete /home/hatch/workspace/makhraj-web/assets/ /opt/makhraj-web/assets/
   sudo rsync -a --delete /home/hatch/workspace/makhraj-web/audio/ /opt/makhraj-web/audio/
   sudo chmod -R a+rX /opt/makhraj-web
   ```

2. Pasang unit, reload, enable:

   ```bash
   sudo install -m 0644 deploy/makhraj-web.service /etc/systemd/system/makhraj-web.service
   sudo systemctl daemon-reload
   sudo systemctl enable --now makhraj-web
   sudo systemctl status makhraj-web --no-pager
   ```

3. Tambahkan SATU ingress rule di `/home/hatch/.cloudflared/landing-os-config.yml`, tepat SEBELUM catch-all `- service: http_status:404`:

   ```yaml
     - hostname: makhraj.akalimitasi.my.id
       service: http://127.0.0.1:8418
   ```

   (indentasi 2 spasi, sejajar dengan rule hostname lain di blok `ingress:`)

4. Restart tunnel:

   ```bash
   sudo systemctl restart landing-os-tunnel
   ```

   Catatan: restart ini memutus semua hostname lain di tunnel yang sama (termasuk `dashboard-bmn.akalimitasi.my.id`) selama beberapa detik; semuanya kembali begitu tunnel tersambung lagi.

5. Verifikasi:

   ```bash
   curl -s -o /dev/null -w "%{http_code}\n" https://makhraj.akalimitasi.my.id
   # harapan: 200

   curl -s localhost:20242/metrics | grep 'cloudflared_tunnel_ha_connections'
   # harapan: cloudflared_tunnel_ha_connections 2

   V3_URL=https://makhraj.akalimitasi.my.id /home/hatch/workspace/antislop-pixel-venv/bin/python /home/hatch/workspace/makhraj-web/verify_page_v3.py
   # harapan: semua cek lama hijau, errors kosong, svg_fetch_injected true
   ```

## Rollback

**STATUS 8 Des 2026: v3 SUDAH live (go Iwan 05:25).** Rollback ke v2 (single file, 679.746 B, toggle kaca, verdict OK 7 Des 2026):

```bash
sudo cp /home/hatch/workspace/makhraj-web/archive/v2-rollback-20261208/index-v2-live.html /opt/makhraj-web/index.html
sudo rm -rf /opt/makhraj-web/css /opt/makhraj-web/js /opt/makhraj-web/assets
sudo systemctl restart makhraj-web
curl -s -o /dev/null -w "%{http_code}\n" https://makhraj.akalimitasi.my.id
```

(Salinan `archive/v2/index-v2.html` identik — MD5 sama — tapi snapshot bertanggal di
`archive/v2-rollback-20261208/` adalah sumber rollback resmi; lihat README di sana.)
Rollback manual saja — watchdog TIDAK me-rollback (watchdog restore v3).

Ingress rule di tunnel tidak perlu diubah saat rollback (host dan port tetap sama).
v2 tetap menjadi fallback BuildGood sampai aturan deadline terpenuhi: v3 hanya menggantikan v2 sebagai entri jika refactor + figure + semua gate hijau + demo direkam ulang sebelum 14 Des 2026 11:59 WIB; jika tidak, submit v2.

## Yang TIDAK dilakukan di rencana ini

- Tidak ada perubahan DNS yang diterapkan di sini (CNAME dibuat manual di Cloudflare).
- Tidak ada unit systemd yang dipasang di sini (`makhraj-web.service` baru disalin saat langkah deploy dijalankan).
- Tidak ada edit konfigurasi tunnel di sini (`landing-os-config.yml` tidak disentuh).
- Semua langkah menunggu go-deploy terpisah dari Iwan.
