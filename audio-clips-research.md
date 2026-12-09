# Riset klip audio per-huruf makhraj

**Tanggal riset:** 7 Des 2026
**Konteks:** Web Makhraj & Sifat (MKHRJ, v2 di `~/workspace/makhraj-web/`). 31 huruf (28 + 3 mad) di `data.js`, masing-masing punya field `audio: null` yang disiapkan untuk klip qari. Referensi audio yang diputuskan: Ayman Rushdi Suwaid — audio saja, bukan rujukan teks. Web ini pendamping visual; rumah utama audio adalah aplikasi Lisaniy (Tartil) nanti. Kendala: v2 satu file HTML (keputusan Q7 v1).

**Aturan catatan ini:** lisensi hanya diklaim kalau ada bukti (link). Kalau tidak ketemu info lisensi, tertulis "tidak ditemukan" — bukan "boleh".

## Ringkasan perbandingan

| Opsi | Cakupan 31 huruf | Lisensi boleh dipakai? | Biaya | Usaha |
|---|---|---|---|---|
| 1. Ayman Rushdi Suwaid (YouTube/aplikasi) | Ya (video per-huruf ada) | **Tidak** — YouTube standar + ToS larang ekstrak | $0 | Tinggi (minta izin resmi) |
| 2. Sumber lain (situs/aplikasi tajwid, Wikimedia) | Sebagian / belum terverifikasi | Kebanyakan **tidak ditemukan**; Wikimedia per-file CC | $0 | Sedang (audit per-file) |
| 3. CDN/API Quran (Quran.com, EveryAyah, AlQuran Cloud, QUA) | **Tidak** — granularitas kata/ayat, bukan huruf | **Tidak** untuk bundling (qari pegang hak cipta; display-only) | $0 | Rendah, tapi salah granularitas |
| 4. TTS Arab (Supertonic 3, Google, ElevenLabs, Polly, Azure) | Teknis ya, pedagogis **tidak** | Ya (dengan syarat tiap layanan) | ~$0 untuk 31 huruf | Rendah — tapi butuh uji guru |
| 5. Rekam sendiri (Iwan/qari) | **Ya, 31/31** | **Ya — milik sendiri, bersih** | $0 (+mic opsional) | 1 sesi 1–2 jam + edit 2–3 jam |
| 6. Dataset audio huruf (Hugging Face) | Sebagian (28 kelas) | **Tidak ditemukan** | $0 | Rendah, tapi isinya nama huruf, bukan bunyi |

## Opsi 1 — Ayman Rushdi Suwaid

- **Sumber + link:** Video pelajaran per-huruf di YouTube, dikumpulkan di dokumen "Tajweed Learning" (https://docs.google.com/document/d/1Me0c1HL8DD4wkWkLEQP9dlbOGq7JbKI3FN6EinxsHSI) dan playlist "Practicing the letters Sheikh Ayman Rushdi Sweed (All together)" (https://www.youtube.com/playlist?list=PLzcOvhTH2jnHWkFkV5XlCV5Ger5vNYbEw). Contoh: hamzah & ha (youtube.com/watch?v=2urYZiULvQA), 'ain & ha (Ww9fht_qFh0), ghain & kha (samNcClZy14), fa (UhIMSywI6RY), ba (qjvtAIyenlM), mim (N8zCzML0vxc), waw (1pFJvN-gogQ), qaf (y8AUqZmUgJY), kaf (mx4BmeTVYF4), jim (V3sJ5q46id4), shin (JyN0F-XCfAU), ya (5J5r_6k_tVo), ta (0jkQHmW8nvc). Ada juga seri "Articulation Point of the Letter X | Practical Tajweed — Dr. Ayman Rushdi Swaid" (mis. Ta, youtube.com/shorts/hN1vjATSc7s). Bukunya: "Illustrated Tajweed" (New Edition, Vol 1+2).
- **Cakupan 31 huruf:** Ya — video per-huruf ada, tapi bentuknya video pelajaran (bukan klip audio bersih per huruf).
- **Lisensi:** **Tidak boleh dipakai.** Lisensi standar YouTube — tidak ada hak pakai ulang; mengunduh/mengekstrak audio dari YouTube melanggar ToS YouTube. Tidak ditemukan klip per-huruf berlisensi yang bisa diunduh. Aplikasi pihak ketiga di Google Play membundel audionya (mis. "Quran Tajweed Rules App, recited by Sheikh Ayman Suwaid" — `ae.appfreeislamic.AyemnRochdiSowayd`; "Taleem ul Quran Tajweed Lessons" — `learn.ahkam.altajweed`) — audio di dalam aplikasi, lisensi tidak ditemukan, tidak bisa diekstrak/dipakai.
- **Format/ukuran + implikasi satu-file:** Video YouTube (streaming/embed) — tidak bisa jadi file audio di HTML kita tanpa melanggar ToS.
- **Biaya:** $0 (tapi tidak bisa dipakai).
- **Usaha:** Jalur legal satu-satunya: minta izin tertulis ke penerbit "Illustrated Tajweed"/pihak Syeikh Ayman. Lambat, belum tentu dijawab, dan tidak ada kontak izin yang terverifikasi dalam riset ini.
- **Catatan:** Tetap berguna sebagai **referensi dengar** (pembanding saat rekam sendiri), bukan sebagai sumber materi.

## Opsi 2 — Sumber lain rekaman makhraj per-huruf

- **masjiddurunnafi.org/iqro/tahsin** — modul tahsin interaktif Bahasa Indonesia: "Klik pada huruf untuk mendengar suara", mencakup 5 kelompok makhraj + ikhfa/qalqalah. Halaman di-fetch 7 Des 2026: teks halaman tidak menunjukkan URL file audio maupun nama qari/sumber audio. **Lisensi: tidak ditemukan.** Sumber audio tidak terverifikasi dari fetch teks (kemungkinan Web Speech API browser atau file mp3 — perlu cek source halaman).
- **dirgahayuone.blogspot.com/2015/12/assalamualaikum.html** — "Belajar Makharijul Huruf Disertai Audio", menawarkan audio makhraj yang bisa diunduh. Blog pribadi, 2015, qari tidak disebut. **Lisensi: tidak ditemukan.**
- **Aplikasi Android "Belajar Tahsin Makhorijul Huruf Alkhanzu"** (APKPure, developer Winarti, v1.0.2, update 11 Sep 2021) — offline, ada audio makhraj + ebook. **Lisensi: tidak ditemukan.** Audio di dalam aplikasi.
- **Asas Qurani** (aplikasi Malaysia, Play Store + App Store) — dasar Quran interaktif dengan makhraj + audio. **Lisensi: tidak ditemukan.** Audio di dalam aplikasi.
- **Wikimedia Commons** (https://commons.wikimedia.org/wiki/Category:Arabic_pronunciation) — file audio pengucapan Arab berlisensi bebas (CC, per-file). **Tapi:** tidak ada set 28 huruf yang terverifikasi lengkap; penutur acak (bukan qari, dialek beragam, bukan tajwid); tiap file harus diaudit satu per satu. Cocok paling banter sebagai pengisi celah, bukan model utama.
- **Cakupan 31 huruf:** Sebagian / belum terverifikasi untuk semua sumber di atas.
- **Format/ukuran:** Beragam (mp3 di situs/aplikasi, ogg di Commons). Kalau ada yang bisa dipakai, ukuran per klip kecil (sama seperti opsi 5).
- **Biaya:** $0.
- **Usaha:** Sedang — verifikasi sumber + lisensi per file, dan uji ketepatan tajwid per klip.

## Opsi 3 — CDN/API audio Quran (granularitas kata/ayat)

- **Quran.com (Quran Foundation) API** — https://api-docs.quran.com/docs/sdk/javascript/audio/ dan Developer Terms https://api-docs.quran.com/legal/developer-terms/ (update 2026-11-20). Granularitas: **per-kata** (`word.audioUrl`, path `wbw/...` di `https://audio.qurancdn.com/`) dan per-ayat dengan timestamp per-kata (`segments: true`). **Bukan per-huruf.** Syarat: API gratis, tanpa biaya per-request; konten boleh DITAMPILKAN di aplikasi; konten **tidak boleh dijual, disublisensikan, atau didistribusikan ulang** kecuali sebagai bagian integral pengalaman pengguna akhir. Yang paling penting: "Quran.com does not own, produce, or hold the copyright to any Qur'an recitations... All audio recitations belong to their respective reciters (Qurrā') or the organizations that manage their recordings" — izin pakai rekaman qari tertentu harus langsung ke qari/penerbitnya. Versi syarat 2025 juga membatasi caching maksimal 1 minggu kecuali diizinkan. API baru butuh kredensial Developer Console.
- **EveryAyah / Maqra mirror** — https://huggingface.co/datasets/Quran-Auido/abdul-basit-mujawwad-128kbps (mirror byte-for-byte dari everyayah.com, terverifikasi MD5/SHA-256). Satu MP3 per ayat (`SSSAAA.mp3`). everyayah.com tidak mempublikasikan lisensi situs; hanya disclaimer "(C) VerseByVerseQuran.com. You must link back to our site" (URL lisensi mati); satu info.txt upstream menulis "Recitation license: UNKNOWN". Maqra meminta: kredit qari + everyayah.com + link balik, non-komersial, jangan diubah. **Ayat saja — bukan huruf.**
- **AlQuran Cloud** — https://api.alquran.cloud/v1 (tanpa key; CDN `https://cdn.islamic.network/quran/audio/{bitrate}/{edition}/{number}.mp3`, bitrate 32–192 kbps, ~10 req/detik per IP, ~190 riwayat). Ayat dan surah saja. **Lisensi: tidak ditemukan.**
- **QUA / QUD-Technologies "quranic-universal-ayahs"** (Hugging Face, gated) — audio ayat + timestamp per-kata + segmen waqf, QUA Dataset License 1.0 ("jangan jual atau terbitkan ulang"); audio tilawah tetap di bawah syaratnya sendiri. **Kata paling halus — bukan huruf.**
- **Cakupan 31 huruf:** **Tidak.** Tidak ada sumber di atas yang sampai level huruf.
- **Format/ukuran + implikasi satu-file:** Streaming dari CDN membuat file HTML tetap kecil, tapi butuh internet + kredensial API (Quran.com) + hanya display (tidak boleh diunduh/dibundel). Dan masalah pedagogis: huruf di dalam kata ter-koartikulasi (bunyi huruf berubah karena huruf tetangga) — **bukan model bunyi huruf terisolasi yang benar.**
- **Biaya:** $0.
- **Usaha:** Rendah untuk streaming; tapi hasilnya bukan klip huruf.

## Opsi 4 — TTS bahasa Arab

**Penilaian kejujuran (berlaku untuk SEMUA TTS di bawah):** TTS membaca huruf terisolasi sebagai **nama huruf** atau bunyi MSA (Modern Standard Arabic), tanpa kontrol atas makhraj — tidak bisa menunjukkan isti'la, qalqalah, tafkhim/tarqiq, ghunnah, atau konstriksi faring. TTS tidak dilatih untuk artikulasi tajwid. **TTS = fallback/pembanding saja, bukan referensi tajwid.** Setiap klaim "TTS X akurat untuk makhraj" harus dibuktikan dengan uji dengar oleh guru — tidak ada bukti seperti itu dalam riset ini.

- **Supertonic 3** — https://huggingface.co/Supertone/supertonic-3. Open-weight, on-device (ONNX, ~99M parameter, jalan di CPU, tanpa cloud). Mendukung bahasa Arab (`ar`) dari 31 bahasa; 10 gaya suara bawaan M1–M5/F1–F5; instalasi `pip install supertonic`. **Lisensi: model OpenRAIL-M, kode contoh MIT** (tertera di README model, dicek 7 Des 2026). **Biaya: $0** (lokal). Catatan: M4/M5 yang dipakai Iwan di Kenapa Ya/Illustread adalah Supertonic 2 (Indonesia); kualitas Arab Supertonic 3 **belum teruji** untuk huruf tajwid — ini kandidat uji paling murah karena stack-nya sudah dipakai.
- **Google Cloud TTS** — https://cloud.google.com/text-to-speech. Arab hanya `ar-XA` (MSA). Standard $4/1 juta karakter (4 juta gratis/bulan); WaveNet $4/1 juta (4 juta gratis); Chirp 3 HD $30/1 juta (1 juta gratis); 38 suara Arab (30 Chirp 3 HD, 4 Standard, 4 WaveNet). Untuk 31 huruf, jumlah karakter nyaris nol → biaya ~$0.
- **ElevenLabs** — Arab `ar`, $40/1 juta karakter (Flash/Turbo) sampai $80 (Multilingual v2/v3); gratis 10.000 kredit/bulan, non-komersial dengan atribusi.
- **Amazon Polly** — suara MSA Zeina; Standard 5 juta karakter/bulan gratis (12 bulan pertama), Neural $16/1 juta.
- **Azure Speech** — Neural $15/1 juta karakter, 0,5 juta gratis/bulan.
- **Cakupan 31 huruf:** Teknis ya (bisa sintesis tiap huruf), pedagogis **tidak** (lihat penilaian kejujuran di atas).
- **Format/ukuran:** Output wav/mp3 per huruf; ukuran sama kecilnya dengan opsi 5; bisa di-embed base64.
- **Usaha:** Rendah — tapi wajib uji dengar guru sebelum dipakai.

## Opsi 5 — Rekam sendiri (Iwan / qari)

- **Sumber:** Sesi rekaman sendiri. Satu suara konsisten untuk 31 huruf — ini satu-satunya opsi dengan lisensi bersih DAN ketepatan tajwid yang bisa diverifikasi.
- **Cakupan 31 huruf:** **Ya, 31/31** — termasuk 3 huruf mad (lihat pertanyaan terbuka #2 soal bentuk klip mad).
- **Lisensi:** **Ya — rekaman milik sendiri**, hak penuh, bisa dipakai di MKHRJ dan Lisaniy.
- **Format/ukuran + implikasi satu-file:** MP3 mono 32–64 kbps, ~1–2 detik per klip. Perkiraan: 32 kbps ≈ 6 KB/klip → 31 klip ≈ 190 KB; embed base64 (+33%) ≈ 250 KB. File `index-v2.html` sekarang 678 KB → jadi ~930 KB (masih wajar untuk satu file). Di 64 kbps ≈ 370 KB → base64 ≈ 490 KB → total ~1,17 MB. Alternatif: simpan sebagai `audio/*.mp3` + URL relatif di field `audio` data.js — HTML tetap kecil, tapi **bukan lagi satu file** (butuh folder audio ikut ter-host; untuk demo BuildGood live-link ini OK, untuk distribusi file tunggal TIDAK).
- **Biaya:** $0. Mic USB (Rp500rb–1,5jt) opsional — mulai dengan HP di ruangan tenang; beli mic hanya kalau hasil tes kurang.
- **Usaha:** Satu sesi rekaman 1–2 jam (31 klip × 2–3 take) + editing/normalisasi 2–3 jam (Audacity gratis: potong, normalisasi loudness, hapus noise). Syarat kualitas: **qari harus mutqin dan hasil diverifikasi guru tajwid** — rekaman Iwan sendiri tetap perlu dicek guru. Naskah rekaman perlu diputuskan dulu (sukun vs harakat — lihat pertanyaan #2).

## Opsi 6 — Dataset audio huruf (Hugging Face / Kaggle / GitHub)

- **mah92/Kawthar-AR_EN-Public-Phone-Audio-Dataset** (HF, 6,06 GB) — "recorrected files containing single arabic letters" (folder wav/wav2), rekaman via telepon. **Lisensi: tidak ditemukan** (perlu cek dataset card).
- **masumtechnonext/test-data-set-Arabic-letter** (HF, 1,43 GB) — audio huruf Arab + notebook training Whisper. **Lisensi: tidak ditemukan.**
- **projectqhaiderhabeeb/arabic-letters-asr** (HF, 311 MB) — 28 kelas, klip 0,44–2,48 detik, transkripsi berupa **nama huruf** (زاي، كاف، غين، ضاد، حاء). README kosong. **Lisensi: tidak ditemukan.**
- **HamzaSidhu786/arabic-alphabet-speech-classification** (HF) — 28 kelas, waveform mentah 16 kHz, label nama huruf (نون، ذال). README kosong. **Lisensi: tidak ditemukan.**
- **Yahya-Mohamed/arabic_audio_dataset** (HF, 989 MB) — audio+teks, isi tidak terverifikasi. **Lisensi: tidak ditemukan.**
- **kadirnar/test-arabic-dataset** (HF, gated) — file wav/ogg, isi tidak jelas. **Lisensi: tidak ditemukan.**
- **IWAN/L2-KSU-Dataset** (HF, gated) — kalimat dengan anotasi level fon, **bukan huruf**. Tidak relevan.
- **Abjad-Kids** (arXiv:2603.20255) — 46.397 sampel suara anak, 141 kelas — "will be publicly available", **belum tersedia**; penutur anak-anak, bukan model qari.
- **Cakupan 31 huruf:** Sebagian (28 kelas, bukan 31; tanpa 3 mad).
- **Masalah mendasar:** dataset ASR berisi orang **menyebut nama huruf** ("zaay", "kaaf") — itu kata, bukan bunyi huruf terisolasi. Multi-speaker, kualitas beragam, dibuat untuk pengenalan suara (bukan pengajaran). **Tidak cocok sebagai model makhraj tanpa audit per-klip oleh guru.**
- **Biaya:** $0. **Usaha:** Rendah untuk unduh; tinggi untuk audit + tetap tidak menyelesaikan soal lisensi.

## Implikasi satu-file HTML (ringkas)

- Embed base64 31 klip (32 kbps): +~250 KB ke file 678 KB → ~930 KB, tetap satu file. Di 64 kbps: +~490 KB → ~1,17 MB.
- Folder `audio/*.mp3` eksternal: HTML tetap kecil, tapi melanggar keputusan satu-file (Q7 v1) — hanya layak kalau distribusi berubah jadi folder/hosting.
- Streaming CDN (Quran.com): file tetap kecil, tapi butuh internet + kredensial + display-only + granularitas kata (bukan huruf) — bukan solusi untuk klip huruf.

## Rekomendasi

**Satu rekomendasi: rekam sendiri (Opsi 5) sebagai jalur utama — dengan uji cepat Supertonic 3 (Opsi 4) sebagai pembanding.**

Alasan:
1. **Satu-satunya opsi yang lisensinya bersih DAN tajwidnya bisa diverifikasi** — rekaman sendiri, satu suara, 31/31 huruf, ukuran kecil, biaya $0.
2. Semua sumber eksternal gagal di salah satu titik: Ayman (ada, tapi tidak boleh dipakai), CDN Quran (granularitas kata/ayat + bundling dilarang), dataset HF (nama huruf, bukan bunyi + lisensi tidak jelas), TTS (MSA, tanpa kontrol makhraj).
3. **Uji Supertonic 3 dulu (10 menit):** sintesis 6 huruf sulit (ق ض ظ ع ح ء) dengan `lang="ar"`, lalu minta guru tajwid menilai. Kalau lolos, itu pintasan tercepat (gratis, lokal, stack sudah dipakai). Kalau tidak lolos — kemungkinan besar — rekam sendiri tetap jalan, tidak ada waktu terbuang.
4. **Jadwal:** audio TIDAK masuk v3 BuildGood (deadline 14 Des 11:59 WIB) — jadi fase pasca-BuildGood / Lisaniy, kecuali Iwan memutuskan mengejarnya. Field `audio: null` di data.js sudah siap; pengisian tinggal mengganti `null` dengan URL atau data-URI base64.

## Pertanyaan terbuka (hanya Iwan bisa jawab)

1. **Siapa qari-nya?** Iwan sendiri (rekaman dicek guru) atau ustadz/guru tajwid Iwan yang merekam langsung?
2. **Bentuk ucapan per huruf?** Sukun (mis. أَبْ، أَتْ…) atau dengan harakat (بَ، تَ…)? Dan 3 huruf mad (alif/wau/ya mad) klipnya bagaimana — mad perlu contoh kata (mis. قَالَ) atau cukup huruf mad setelah harakat?
3. **Satu set untuk dua produk?** Klip yang direkam boleh dipakai juga di Lisaniy nanti (ya/tidak)?
4. **Minta izin resmi ke Ayman/penerbit "Illustrated Tajweed"?** Mau dicoba (lambat, belum tentu dijawab) atau skip — rekam sendiri saja?
5. **Alat:** mulai dengan HP di ruangan tenang, atau beli mic USB dulu?
6. **Jadwal:** audio dikejar sebelum BuildGood 14 Des, atau fase pasca-BuildGood/Lisaniy?
7. **Suara:** satu suara untuk semua 31 huruf (konsistensi) — setuju?

## Update 7 Des 09:52 — v3 refaktor scope A (hosted)

Iwan putuskan v3 refaktor scope A: lepas dari satu-file, struktur multi-file, karena rencananya memang hosted. Keputusan satu-file Q7 v1 dicabut untuk v3.

Dampak ke catatan ini: kendala satu-file untuk audio GUGUR di v3 — klip audio eksternal `audio/*.mp3` + URL relatif di field `audio` data.js jadi layak (HTML tetap kecil, file audio ikut ter-host). Rekomendasi tidak berubah (rekam sendiri tetap jalur utama; lisensi + ketepatan tajwid yang menentukan), tapi opsi penyimpanan audio kini: embed base64 (tetap satu-file, buat v2) ATAU folder `audio/` eksternal (v3 hosted).
