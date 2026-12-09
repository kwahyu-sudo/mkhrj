# Refero — Redesign v2 Web Interaktif Makhraj & Sifat

Riset referensi desain (screenshot-first) untuk v2. Gambar ada di `refero/`.
Kondisi v1 yang dirujuk: palet earth tone, mobile-first, peta mulut sagital klikabel
(17 hotspot), 31 kartu huruf, tabel sifat, Lahn. Temuan cek v1 (6 Des):
squint test — yang paling keras cuma tombol CTA + gambar peta, sisanya rata jadi
bidang beige; panel detail terlalu pelan; 5 kelompok kelihatan sama; tidak ada
rasa progres. RYUX gate 10/10 lolos — struktur bersih, masalahnya hierarki visual.

---

## 1. Diagram artikulasi interaktif

### 1a. Sounds of Speech — Univ. Iowa (aplikasi, huruf /p/)
- **URL:** https://soundsofspeech.uiowa.edu/ (situs + aplikasi iOS/Android)
- **Gambar:** `refero/sounds-of-speech-app-p.png`
- **Yang terlihat:** satu huruf per layar, judul = huruf besar "p" + panah kembali.
  Diagram sagital flat-color memenuhi ~60% layar. Tab All / Consonants / Vowels
  di atas. Tombol PLAY di tengah. Bar bawah 3 mode: ANIMATION (aktif) / VIDEO /
  ANNOTATIONS. Tab bar: Home / List / Search.
- **Curi ini:** diagram-jadi-hero — diagram paling besar di layar, bukan satu
  section di antara banyak. Satu bunyi = satu layar (fokus). Mode 3-lensa di bar
  bawah (animasi / video / anotasi) — satu tampilan, tiga cara melihat.
  Filter klasifikasi di atas diagram.
- **Hindari ini:** warna klinis per artikulator (lidah merah, velum hijau,
  palatum ungu, latar biru-abu) — terlalu dingin buat aplikasi keluarga earth
  tone; jangan jiplak skema warnanya, jiplak logika layout-nya. Jangan juga
  meniru taksonomi navigasinya (manner/place/voicing) — taksonomi kami adalah
  5 kelompok makhraj, itu yang benar buat tajwid.
- **Relevan karena:** v1 sudah punya peta + panel detail; SoS membuktikan panel
  detail harus LEBIH besar/tegas dan peta harus jadi hero, bukan section nomor 3.
  Bar 3-mode-nya jadi ide fase 2: Diagram / Sifat / Latihan — tanpa kuis di v2.

### 1b. Sounds of Speech — logo diagram (pewarnaan per bagian anatomi)
- **URL:** https://soundsofspeech.uiowa.edu/assets/images/logo.png
- **Gambar:** `refero/sounds-of-speech-logo-diagram.png`
- **Yang terlihat:** penampang sagital dalam lingkaran; tiap bagian anatomi
  diwarnai beda (lidah merah-coklat, langit-langit ungu gelap, velum hijau,
  rongga hidung biru muda).
- **Curi ini:** kode-warna per bagian anatomi supaya mata bisa mem-parsing
  diagram sekilas — tanpa harus membaca label.
- **Hindari ini:** terlalu banyak warna jenuh sekaligus. Buat kami: diagram
  tetap flat redup (sesuai brief), warna hanya untuk titik AKTIF + wilayah
  kelompok yang sedang dipilih (sedikit dihangatkan).
- **Relevan karena:** menjawab temuan squint v1 — peta terbaca sebagai satu
  massa beige. Tint per-wilayah yang halus (hanya kelompok aktif) memperbaiki
  parsing tanpa merusak palet.

### 1c. Sounds of Speech — Play Store, diagram /3/ berlabel
- **URL:** listing Google Play "Sounds of Speech" (Univ. of Iowa Research Foundation)
- **Gambar:** `refero/sounds-of-speech-playstore-diagram.png`
- **Yang terlihat:** diagram sagital /3/ dengan label nama bagian anatomi
  langsung di diagram.
- **Curi ini:** label DI diagram (leader line ke nama bagian) — pola yang sama
  dengan titik bernomor + leader line di v1 kami.
- **Hindari ini:** label overload — memberi nama teks ke semua 17 titik akan
  membuat peta penuh. Titik bernomor v1 sudah benar; nama muncul di panel
  detail, bukan di diagram.
- **Relevan karena:** memvalidasi keputusan v1 (nomor, bukan nama, di diagram).

### 1d. Complete Anatomy — desktop (3D4Medical)
- **URL:** https://3d4medical.com/ (screenshot: https://www.sir-apfelot.de/5-app-empfehlungen-im-mai-2023-51013/)
- **Gambar:** `refero/complete-anatomy-desktop.jpg`
- **Yang terlihat:** model mendominasi layar; rail ikon kanan (Hub/Search/Tools/
  Library/Shop/Options); toolbar bawah berisi sistem tubuh (Modelle, Knochen/
  Skelett, Schicht 3 Bindegewebe [aktif], Muskulatur, Arteriell, Venös, Lymphe,
  Nervös, …) — satu ketuk mengganti sistem yang tampil.
- **Curi ini:** toolbar layer-switcher di bawah — satu ketuk mengganti sistem
  tampil, persis paralel dengan 5 tab filter kelompok kami, tapi sebagai bar
  bawah yang persisten dan terjangkau jempol. Sistem yang tidak dipilih
  memudar/isolasi.
- **Hindari ini:** realisme 3D + latar gelap klinis (di luar scope: brief
  melarang 3D; diagram kami flat 2D). Rail ikon kanan yang padat — terlalu
  banyak chrome buat aplikasi keluarga.
- **Relevan karena:** tab filter kelompok v1 bisa naik kelas jadi sticky bottom
  bar di HP (jangkauan jempol), dan perilaku "isolasi kelompok" (redupkan yang
  lain) sudah ada di v1 — referensi ini memvalidasinya, pertahankan.

### 1e. Human Body Atlas — menu sistem di HP
- **URL:** https://foxdata.com/fr/app-marketing-analytics/1062502334/as/US/human-body-atlas-3d-medical/
- **Gambar:** `refero/human-body-atlas-systems.png`
- **Yang terlihat:** menu vertikal sistem (SKELETON / ORGANS / MUSCLES / NERVES /
  VESSELS) dengan ikon, satu kategori per baris, target sentuh besar; toggle
  male/female sebagai segmented control di atas.
- **Curi ini:** satu kategori = satu baris besar berikon (mudah diketuk anak);
  segmented control sebagai pola toggle dua pilihan.
- **Hindari ini:** menu menutupi seluruh layar sebelum model terlihat — peta
  kami harus tetap terlihat saat memilih kelompok.
- **Relevan karena:** pola navigasi kategori untuk 5 kelompok; pola segmented
  control-nya juga berlaku buat toggle ID/EN (§4).

---

## 2. Learning path / progres belajar

### 2a. Duolingo — learning path desktop
- **URL:** https://www.duolingo.com/ (screenshot via https://www.ramotion.com/blog/interactive-website/)
- **Gambar:** `refero/duolingo-path-desktop.jpg`
- **Yang terlihat:** banner unit warna unit (hijau terang) "SECTION 1, UNIT 1 —
  Order food" + tombol GUIDEBOOK. Jalur vertikal berliku: node START bintang
  hijau aktif (dengan ring progres + label "START") → node bintang abu-abu
  terkunci → peti harta → trofi. Maskot di samping jalur. Panel kanan: streak,
  gems, hearts + Daily Quests dengan progress bar kuning.
- **Curi ini:** banner unit sewarna identitas unit + tombol teori (GUIDEBOOK)
  satu ketuk dari jalur. Satu node aktif yang ditekankan (ring + label), node
  lain diredupkan. Ikon milestone (peti/trofi) memecah ritme.
- **Hindari ini:** ekonomi gamifikasi (XP, gems, hearts, streak, liga) — audiens
  kami keluarga belajar tajwid, bukan game; jangan impor ekonominya. Tema gelap
  itu Duolingo; kami tetap terang earth tone.
- **Relevan karena:** ini jawaban "kamu di langkah n dari 17" — stepper/path
  dengan makhraj aktif disorot; prev/next berubah dari panah kosong menjadi
  "berjalan di jalur".

### 2b. Duolingo — learning path mobile (tangkapan klon, pola terverifikasi vs aplikasi asli)
- **URL:** https://blink.new/u/LIhkQm2PFU00mE02 (klon UI; pola jalur sama dengan aplikasi asli, lih. 2a)
- **Gambar:** `refero/duolingo-path-mobile.webp`
- **Yang terlihat:** jalur zigzag vertikal — node lingkaran bintang selang-seling
  kiri/kanan di sepanjang garis sumbu samar. Badge pill unit bermahkota
  ("Unit 1", "Unit 2") sebagai header section. Label + XP di BAWAH tiap node.
- **Curi ini:** ritme zigzag — daftar vertikal panjang tidak terasa seperti
  tabel. Badge pill unit sebagai header section. Label di bawah node, bukan di
  dalamnya (node tetap bersih, mudah diketuk).
- **Hindari ini:** ini screenshot klon, bukan aplikasi asli — polanya yang
  dipakai, bukan spasi/warna persisnya.
- **Relevan karena:** mobile-first — 17 makhraj sebagai path vertikal di HP,
  zigzag supaya tidak monoton; tiap node = satu makhraj, ketuk → peta
  menyorotnya (two-way binding sudah ada di v1).

### 2c. Khan Academy — laporan mastery (progress tanpa gamifikasi)
- **URL:** https://support.khanacademy.org/hc/hu/articles/7263187791373-How-do-I-use-the-Individual-Student-Report
- **Gambar:** `refero/khan-academy-mastery-report.png`
- **Yang terlihat:** progress bar tersegmentasi (Attempted / Familiar /
  Proficient / Mastered / Not Started, gradasi oranye→ungu) + legenda berangka
  + satu baris "Total skills practiced 20 of 126 (16%)". Daftar unit, tiap
  baris membawa 2–3 titik mastery kecil (●●●) — progres tiap unit terbaca
  tanpa membuka apa pun.
- **Curi ini:** bar tersegmentasi + legenda berangka + "dipelajari n dari N"
  dalam satu baris; titik-titik kecil per baris unit sebagai ringkasan progres.
- **Hindari ini:** kepadatan dashboard guru (sidebar, filter, tabel) — itu
  tampilan pengajar, bukan pembelajar; jangan jiplak chrome-nya, jiplak bar +
  titiknya.
- **Relevan karena:** bentuk progres PALING ringan buat kami — bar tipis di
  bawah peta ("dipelajari 5 dari 17") + titik di header tiap section kelompok
  (berapa makhraj kelompok itu sudah dibuka). Tanpa akun, tanpa XP: progres
  disimpan lokal per perangkat (localStorage), dipakai bersama keluarga.

---

## 3. Identitas visual per kelompok

Catatan: tidak ada satu referensi tunggal yang "mewarnai kategori" secara
khusus — polanya tersebar di referensi di atas, dirangkum di sini:

- **Duolingo (2a/2b):** tiap unit punya SATU warna identitas (Unit 1 hijau,
  Unit 2 ungu) yang dipakai konsisten di banner, node aktif, dan badge.
  Curi: satu warna per kelompok, dipakai di 3 tempat yang sama (chip filter,
  header section, ring hotspot). Hindari: warna jenuh penuh — versi kami
  harus turunan earth tone yang diredupkan (terracotta, olive, ochre, umber,
  clay) supaya tetap satu keluarga palet.
- **Sounds of Speech (1a/1b):** warna per bagian anatomi. Curi: warna sebagai
  ALAT PARSING, bukan dekorasi. Hindari: memberi warna ke semua 17 titik
  sekaligus — hanya kelompok aktif yang berwarna, sisanya netral.
- **Khan Academy (2c):** gradasi satu hue untuk level (oranye→ungu = belum→
  kuasai). Curi: kalau suatu saat ada level penguasaan, pakai gradasi, bukan
  warna acak.
- **Prinsip hasil sintesis:** maksimal 5 aksen (satu per kelompok), semuanya
  versi redup dari palet earth tone; warna hanya muncul di: chip filter aktif,
  header section kelompok, ring hotspot kelompok aktif, dan titik progres.
  Kartu huruf sendiri tetap parchment netral — kalau kartu ikut berwarna,
  halaman jadi ramai (itulah yang dihindari).

---

## 4. Toggle bahasa EN/ID

### 4a. Language picker — grid vs list (mockup dua HP)
- **URL:** https://www.artofit.org/ideas/language-uiux
- **Gambar:** `refero/language-picker-grid-vs-list.jpg`
- **Yang terlihat:** HP kiri — grid tile bendera (yang dipilih ber-border
  warna). HP kanan — list baris: bendera + nama Inggris + nama dalam aksara
  bahasanya sendiri (العربية, हिन्दी, اردو).
- **Curi ini:** HP kanan — nama bahasa dalam BAHASANYA SENDIRI (native name)
  di samping nama Inggris; status terpilih jelas sekilas (border/check).
- **Hindari ini:** bendera untuk bahasa (W3C menganjurkan jangan — bendera =
  negara, bukan bahasa; mockup ini sendiri ada bug-nya: "Arabic" muncul dua
  kali dengan bendera berbeda, Saudi vs Italia). Grid 12 tile berlebihan buat
  2 bahasa.
- **Relevan karena:** buat ID/EN saja, kontrol yang tepat adalah segmented
  control 2 opsi (ID | EN) di header, label nama asli ("Bahasa Indonesia" /
  "English"), tanpa bendera. Persist di localStorage; ganti tanpa reload
  (render ulang dari objek data yang sama — brief sudah menaruh semua konten
  di SATU objek JS, jadi i18n = objek strings kedua, jalur render sama).

### 4b. Language dropdown — bahasa aktif sebagai label tombol
- **URL:** https://www.jotform.com/ar/ai/chatbot/app/
- **Gambar:** `refero/language-dropdown-selected.png`
- **Yang terlihat:** daftar dropdown 5 bahasa; bahasa aktif ("English")
  ditampilkan sebagai label tombol, digarisbawahi outline lebih tebal + ukuran
  lebih besar; tiap opsi bendera + nama.
- **Curi ini:** bahasa aktif tertulis sebagai label tombol ("English ▾"),
  bukan ikon globe sendirian — pengguna langsung tahu bahasa yang sedang aktif.
- **Hindari ini:** dropdown buat hanya 2 bahasa (satu ketukan ekstra yang
  tidak perlu); buka-hanya-saat-hover (gagal di layar sentuh).
- **Relevan karena:** kalau suatu saat bahasa bertambah (>2), naik kelas dari
  segmented control ke dropdown pola ini; untuk sekarang segmented lebih baik.

### 4c. Riset pola switcher (teks, bukan gambar)
- **Sumber:** https://moldstud.com/articles/p-designing-apps-for-multilingual-support,
  https://apps.thynkblox.com/blog/design-mobile-app-for-multiple-languages,
  https://www.conveythis.com/blog/layout-ideas-for-your-multilingual-website,
  https://www.linguise.com/blog/guide/the-multilingual-mobile-first-mandate-why-62-of-international-traffic-comes-from-phones-optimization-guide/
- **Pola yang disepakati keempat sumber:**
  1. Switcher di tempat yang SAMA dan terlihat di semua tampilan — header
     kanan-atas (desktop), atas menu slide-out (HP); ulangi di footer.
  2. Tulis nama bahasa dalam bahasanya sendiri ("Deutsch", "Español") —
     jangan pakai bendera (W3C).
  3. Jangan paksa redirect berdasarkan tebakan bahasa browser (Google
     melarang auto-redirect).
  4. Ganti bahasa TANPA reload dan TANPA kehilangan posisi — pertahankan
     scroll, pilihan huruf yang sedang dibuka, dan fokus; kalau bundle gagal,
     tetap di bahasa lama + tawarkan retry.
  5. Desain buat ekspansi teks: string EN rata-rata lebih panjang dari ID
     untuk istilah kami (mis. "Tempat keluar huruf" → "Point of
     articulation"); tombol harus bisa membungkus, jangan potong kata atau
     mengecilkan font sebagai solusi pertama.

---

## Prinsip desain yang disarankan untuk v2

1. **Peta jadi hero.** Peta naik ke paling atas (intro jadi lipatan/kartu
   ringkas). Satu layar pertama HP = judul kecil + peta + panel huruf aktif.
   (SoS 1a; temuan squint v1.)
2. **Satu huruf, satu layar.** Panel detail huruf terpilih jadi elemen paling
   keras KEDUA setelah peta: huruf Arab besar, nama makhraj, SATU sifat
   penentu ditegaskan, sifat lain lebih tenang. (SoS 1a.)
3. **17 langkah sebagai path, bukan daftar.** Makhraj disusun path vertikal
   zigzag di HP; node aktif ber-ring + label; bar progres tersegmentasi tipis
   "dipelajari n dari 17" + titik per kelompok. Tanpa akun, tanpa XP.
   (Duolingo 2a/2b; Khan 2c.)
4. **Satu warna redup per kelompok, dipakai di 3 tempat yang sama.**
   Chip filter aktif, header section kelompok, ring hotspot kelompok aktif.
   Kartu tetap parchment netral. Maksimal 5 aksen, semua turunan earth tone.
   (Duolingo 2a; SoS 1b.)
5. **Filter kelompok jadi sticky bottom bar di HP.** Lima tab kelompok di
   bawah, terjangkau jempol; kelompok tidak aktif meredup di peta (isolasi).
   (Complete Anatomy 1d.)
6. **Toggle ID/EN = segmented control di header.** Label nama asli
   ("Bahasa Indonesia" | "English"), tanpa bendera, tanpa reload, posisi +
   pilihan tersimpan. Rancang string EN ~30% lebih panjang: tombol boleh
   membungkus, jangan truncate. (4a/4b/4c.)
7. **Warna dipakai hemat.** Diagram tetap flat redup; warna hanya untuk
   titik aktif, kelompok terpilih, dan progres. Kalau semua keras, tidak ada
   yang keras — itu pelajaran squint test v1.
