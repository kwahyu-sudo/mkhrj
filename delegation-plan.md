# Rencana Delegasi — Build Web Interaktif Makhraj & Sifat

**Target:** single-file HTML v1, sesuai 11 keputusan grill + perbaikan D1/D2.
**Sumber:** `content-inventory.md`, `verification-report.md`, `design-brief.md`,
render poster `~/workspace/tmp-lo/makhraj-poster/pg-01.png` … `pg-13.png`.
**Aturan file:** sumber tetap terpisah (`data.js`, `mouth.svg`) lalu dirakit jadi
satu file `index.html` — file hasil rakitan boleh besar, itu keputusan Iwan (Q7).

## Subagent 1 — DATA (jalan paralel dengan 2)

- **Input:** `content-inventory.md` + `verification-report.md`.
- **Output:** `~/workspace/makhraj-web/data.js` — satu objek JS: 17 makhraj,
  28 huruf (27 kartu + mad), sifat per huruf, kotak teori, bagian Lahn.
- **Aturan:**
  - Terapkan D1: tambah Idhlaq/Ishmat di tiap kartu + kotak teori.
    Idhlaq: ف ر م ن ل ب ("فَرَّ مِنْ لُبٍّ"); 22 huruf lain Ishmat.
  - Terapkan D2: redaksi Lahn Khafi = "Hukumnya diperselisihkan ulama;
    sebagian berpendapat tidak sampai berdosa karena tidak mengubah makna,
    sebagian (pendapat yang kuat menurut sebagian kitab) berpendapat haram
    juga — dalam semua keadaan wajib dihindari."
  - Seragamkan ejaan: Tafasyi, Itbaq (bukan Tafasysyi / Ithbaq).
  - Glos sifat lain verbatim dari poster (jangan diseragamkan).
  - Huruf mad: tanpa daftar sifat (sesuai poster), beri catatan di data.
  - Tiap entri huruf: field `audio: null` (klip qari nanti, referensi
    Ayman Rushdi Suwaid — audio saja, bukan rujukan teks).
- **Verifikasi (Hannibal):** cek jumlah sifat semua 28 huruf lawan inventaris
  + D1; cek kelompok Idhlaq; cek redaksi Lahn Khafi.

## Subagent 2 — DIAGRAM (jalan paralel dengan 1)

- **Input:** render poster (terutama `pg-01` diagram sampul) + `design-brief.md` §1.
- **Output:** `~/workspace/makhraj-web/mouth.svg` + `mouth-preview.html`
  (preview mandiri: diagram + 17 hotspot bernomor).
- **Aturan:**
  - Satu penampang sagital; 17 posisi hotspot diukur dari diagram poster,
    jangan dikarang.
  - Flat earth tone (kulit `#E8C39A`, lidah `#C96F5A`, langit-langit
    `#B98A68`, tenggorokan `#8A5A44`, hidung `#D9B48F`); tanpa wajah.
  - Label: Hidung, Rongga mulut, Tenggorokan, Bibir, Lidah + 5 label Arab
    kelompok (الْخَيْشُوْمُ، الْجَوْفُ، الْحَلْقُ، الشَّفَتَانِ، اللِّسَانُ).
- **GATE (Iwan):** preview dikirim ke Iwan untuk dinilai pakai mata (Q10)
  SEBELUM rakitan halaman jalan. Kalau ditolak, subagent 2 revisi.

## Subagent 3 — PAGE (jalan SETELAH data + diagram lolos, dan setelah verdict Iwan atas diagram)

- **Input:** `data.js`, `mouth.svg`, `design-brief.md`.
- **Output:** `~/workspace/makhraj-web/index.html` — satu file (data + SVG +
  CSS + JS inline; Google Fonts Amiri Quran / Fraunces / Plus Jakarta Sans
  dengan fallback sistem).
- **Aturan:**
  - **Usage: mobile-first (Iwan, 5 Des 21:47)** — desain dan uji dari HP dulu;
    desktop sekunder (max-width 960 px, peta + panel detail berdampingan).
  - Urutan section: hero → intro (قُلْ vs كُلْ) → peta mulut → 5 kelompok
    → tabel sifat (4 kartu duel + 8 chip tak berlawanan) → Lahn Jali vs
    Khafi → footer (kredit @qudwah_tc).
  - Peta klik two-way binding (chip ↔ hotspot), filter kelompok, prev/next,
    deep link `#huruf-qaf`; target sentuh ≥ 48 px; tanpa audio; tanpa kuis.
  - Diagram utama dipakai ulang per huruf dengan highlight kelompoknya.
- **Cakupan v1:** diagram utama saja. Diagram pelengkap (inset pita suara
  Hamzah/Ha, posisi lidah ض/ل, Ra tarqiq/tafkhim, bibir Wau) = fase 2,
  KECUALI Ra tarqiq/tafkhim sebagai catatan teks di kartu Ra.

## Hannibal — verification gates

1. Setelah DATA: cek jumlah sifat 28 huruf + D1/D2 + ejaan.
2. Setelah DIAGRAM: cek visual lawan render PDF + posisi hotspot; kirim
   preview ke Iwan.
3. Setelah PAGE: buka di browser, klik semua 17 makhraj, cek mobile +
   desktop, render huruf Arab, redaksi Lahn, kredit footer. Baru serahkan
   file + link ke Iwan.

## Timeline (target, bukan janji)

- DATA + DIAGRAM paralel → preview diagram ke Iwan besok.
- PAGE setelah verdict diagram → cek final + serah terima, target 8–9 Des.
- Buffer sebelum submit BuildGood 14 Des 11:59 WIB.
