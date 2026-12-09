// ============================================================================
// MAKHRAJ_DATA — konten web interaktif "Belajar Makhraj Huruf"
// Sumber: poster "Belajar Makhraj Huruf" (Canva, Say Nabila, @qudwah_tc, 13 hal.)
//   ditranskrip di content-inventory.md, diverifikasi di verification-report.md
//   (40 klaim: 38 terverifikasi, 2 diskrepansi diperbaiki — lihat koreksi D1/D2)
// Aturan penulisan:
//   - Deskripsi makhraj + glos sifat VERBATIM dari poster, kecuali yang ditandai.
//   - Ejaan diseragamkan menjadi "Tafasyi" dan "Itbaq" di semua tempat.
//   - D1: pasangan ke-5 Idhlaq/Ishmat ditambahkan di tiap kartu + kotak teori
//     (tidak ada di poster). Idhlaq: ف ر م ن ل ب; 22 huruf lain Ishmat.
//     Glos Idhlaq/Ishmat BUKAN dari poster (poster menghilangkannya) —
//     lihat catatan di sifatTheory.opposing[4].
//   - D2: redaksi hukum Lahn Khafi diganti (lihat lahn.khafi.ruling).
//   - Huruf mad (Al-Jauf): tanpa daftar sifat, sesuai poster.
//   - audio: null di semua huruf — klip qari menyusul (rujukan audio:
//     Ayman Rushdi Suwaid; beliau HANYA rujukan audio, bukan rujukan teks).
// ============================================================================

const MAKHRAJ_DATA = {
  meta: {
    title: "Belajar Makhraj Huruf",
    subtitle: "Tempat keluarnya huruf-huruf hijaiyah",
    totalMakhraj: 17,
    totalGroups: 5,
    source: {
      poster: "Belajar Makhraj Huruf",
      author: "Say Nabila",
      account: "@qudwah_tc (Qudwah Ta'lim Center)",
      pages: 13,
      note: "Konten ditranskrip verbatim dari poster; 2 koreksi diterapkan (D1, D2) berdasarkan verifikasi Shamela — lihat verification-report.md."
    },
    corrections: [
      {
        id: "D1",
        what: "Pasangan berlawanan ke-5 Idhlaq/Ishmat ditambahkan di tiap kartu huruf dan kotak teori (poster hanya memuat 4 pasangan).",
        basis: "Sistem klasikal Ibn al-Jazari (Tayyibah, Hidayat al-Qari, al-Rawdah al-Nadiyyah). Catatan: menurut Fath Rabb al-Bariyyah pasangan ini bersifat kebahasaan dan tidak berpengaruh pada bunyi."
      },
      {
        id: "D2",
        what: "Redaksi hukum Lahn Khafi diubah dari 'tidak sampai berdosa' (poster) menjadi pernyataan khilaf ulama.",
        basis: "al-Wajiz fi 'Ilm at-Tajwid: pendapat yang disebut 'yang benar' justru mengharamkan Lahn Khafi juga."
      }
    ]
  },

  intro: {
    definition:
      "Makharij (مَخَارِجُ) adalah jamak dari makhraj (مَخْرَجٌ) yang artinya \"tempat keluar\". " +
      "Al-huruf (الحُرُوْفُ) adalah jamak dari al-harfu (الحَرْفُ) yang berarti huruf. " +
      "Jadi, makharijul huruf berarti tempat keluarnya huruf-huruf hijaiyah, sehingga dapat " +
      "dibedakan antara satu huruf dengan lainnya. Makharijul huruf dikelompokkan menjadi " +
      "5 kelompok besar seperti berikut.",
    totalMakhrajNote: "Jumlah makharijul huruf ada 17 macam",
    tujuan: [
      "Kesalahan mengucapkan huruf yang mengakibatkan berubah makna. Misalnya, mengucapkan قُلْ (qul) yang berarti \"katakanlah\", diucapkan dengan كُلْ (kul) yang berarti \"makanlah\".",
      "Kekaburan bentuk-bentuk bunyi huruf, sehingga tidak dapat dibedakan huruf satu dengan huruf yang lain. Misalnya huruf hamzah (ء) dengan 'ain (ع) dan kaf (ك) dengan qaf (ق)."
    ]
  },

  // ---- Figure anatomi aliran udara (Intro) ----
  //   Bagian ↔ kelompok ↔ huruf dicek lawan poster hal. 1 + data.js ini (8 Des 2026).
  //   Paru-paru BUKAN kelompok makhraj: hanya asal aliran (skema, bukan dari poster).
  //   Nama Arab sublabel panel diambil dari groups[].nameAr saat render; jangan duplikasi di sini.
  anatomy: {
    parts: [
      { id: "paru-paru", label: "Paru-paru", sub: "asal udara", group: null,
        note: "Udara naik dari paru-paru melalui trakea dan tenggorokan, lalu keluar sebagai huruf lewat mulut atau hidung." },
      { id: "hidung", label: "Hidung", group: "al-khaisyum" },
      { id: "rongga-mulut", label: "Rongga mulut", group: "al-jauf" },
      { id: "tenggorokan", label: "Tenggorokan", group: "al-halq" },
      { id: "bibir", label: "Bibir", group: "asy-syafatan" },
      { id: "lidah", label: "Lidah", group: "al-lisan" }
    ]
  },

  groups: [
    { id: "al-jauf", name: "Al-Jauf", nameAr: "الْجَوْفُ", meaning: "Rongga Mulut dan Tenggorokan", makhraj: [1] },
    { id: "al-halq", name: "Al-Halq", nameAr: "الْحَلْقُ", meaning: "Tenggorokan", makhraj: [2, 3, 4] },
    { id: "al-lisan", name: "Al-Lisan", nameAr: "اللِّسَانُ", meaning: "Lidah", makhraj: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14] },
    { id: "asy-syafatan", name: "Asy-Syafatan", nameAr: "الشَّفَتَانِ", meaning: "Bibir", makhraj: [15, 16] },
    { id: "al-khaisyum", name: "Al-Khaisyum", nameAr: "الْخَيْشُوْمُ", meaning: "Hidung", makhraj: [17] }
  ],

  // 17 makhraj, urutan standar. `description`: verbatim poster bila makhraj hanya
  // berisi 1 huruf atau semua hurufnya berbagi deskripsi yang sama; null bila
  // deskripsi berbeda per huruf (lihat letter.makhrajDesc) atau tidak ada di poster.
  makhraj: [
    {
      id: 1, group: "al-jauf", name: "Al-Jauf", nameAr: "الْجَوْفُ",
      subName: "Rongga Mulut dan Tenggorokan",
      description:
        "Al-Jauf merupakan tempat keluarnya huruf-huruf mad dari rongga mulut dan rongga tenggorokan.",
      letters: ["alif-mad", "waw-mad", "ya-mad"],
      note: "Tidak ada kartu huruf individual di poster; isi kotak penjelasan di kaki hal. 12."
    },
    {
      id: 2, group: "al-halq", name: "Tenggorokan Bawah", nameAr: "أَقْصَى الْحَلْقِ",
      description: null,
      letters: ["hamzah", "ha"],
      note: "Poster tidak memberi paragraf deskripsi makhraj untuk huruf Al-Halq — hanya gambar + daftar sifat."
    },
    {
      id: 3, group: "al-halq", name: "Tenggorokan Tengah", nameAr: "وَسَطُ الْحَلْقِ",
      description: null,
      letters: ["ain", "hha"],
      note: "Poster tidak memberi paragraf deskripsi makhraj untuk huruf Al-Halq — hanya gambar + daftar sifat."
    },
    {
      id: 4, group: "al-halq", name: "Tenggorokan Atas", nameAr: "أَدْنَى الْحَلْقِ",
      description: null,
      letters: ["ghain", "kha"],
      note: "Poster tidak memberi paragraf deskripsi makhraj untuk huruf Al-Halq — hanya gambar + daftar sifat."
    },
    {
      id: 5, group: "al-lisan", name: "Pangkal Lidah: Qaf", nameAr: "أَقْصَى اللِّسَانِ",
      description: "Pangkal lidah menempel pada langit-langit bagian lunak paling belakang setelah tenggorokan.",
      letters: ["qaf"]
    },
    {
      id: 6, group: "al-lisan", name: "Pangkal Lidah: Kaf", nameAr: "أَقْصَى اللِّسَانِ",
      description: "Pangkal lidah menempel pada langit-langit antara bagian tulang atas dan bagian yang lunak.",
      letters: ["kaf"]
    },
    {
      id: 7, group: "al-lisan", name: "Tengah Lidah", nameAr: "وَسَطُ اللِّسَانِ",
      description: null,
      letters: ["jim", "syin", "ya"]
    },
    {
      id: 8, group: "al-lisan", name: "Tepi Lidah: Dhod", nameAr: "حَافَّةُ اللِّسَانِ",
      description: "Salah satu tepi lidah atau kedua-duanya menempel pada gigi geraham atas.",
      letters: ["dhod"]
    },
    {
      id: 9, group: "al-lisan", name: "Tepi Lidah: Lam", nameAr: "حَافَّةُ اللِّسَانِ",
      description: "Ujung dua tepi lidah sampai pada akhir ujung lidah menempel pada gusi dari gigi bagian atas.",
      letters: ["lam"]
    },
    {
      id: 10, group: "al-lisan", name: "Ujung Lidah: Nun", nameAr: null,
      description: "Ujung lidah menempel pada gusi dua gigi seri atas di bawah sedikit setelah laam (ل).",
      letters: ["nun"]
    },
    {
      id: 11, group: "al-lisan", name: "Ujung Lidah: Ra'", nameAr: null,
      description: "Ujung lidah menempel pada gusi bagian gigi seri atas, sedikit lebih masuk ke punggung lidah dari makhraj nun.",
      letters: ["ra"]
    },
    {
      id: 12, group: "al-lisan", name: "Ujung Lidah: Tha / Dal / Ta", nameAr: null,
      description: null,
      letters: ["tha", "dal", "ta"]
    },
    {
      id: 13, group: "al-lisan", name: "Ujung Lidah: Shad / Sin / Zay", nameAr: null,
      description: null,
      letters: ["shad", "sin", "zay"]
    },
    {
      id: 14, group: "al-lisan", name: "Ujung Lidah: Zha / Dza / Tsa", nameAr: null,
      description: null,
      letters: ["zha", "dza", "tsa"]
    },
    {
      id: 15, group: "asy-syafatan", name: "Bibir: Fa", nameAr: null,
      description: "Bibir bawah bagian dalam menempel dengan ujung dua gigi seri atas.",
      letters: ["fa"]
    },
    {
      id: 16, group: "asy-syafatan", name: "Bibir: Ba / Mim / Wau", nameAr: null,
      description: null,
      letters: ["ba", "mim", "waw"]
    },
    {
      id: 17, group: "al-khaisyum", name: "Al-Khaisyum", nameAr: "الْخَيْشُوْمُ",
      subName: "Hidung",
      description:
        "Dari makhraj ini keluar segala bunyi ghunnah (dengung/sengau). Ghunnah ada pada huruf nun (ن) dan mim (م) dalam setiap keadaannya, yaitu: huruf nun sukun dan tanwin pada idgham bigunnah, iqlab, dan ikhfa; huruf mim sukun ada pada ikhfa syafawi & idgham mitslain; Huruf nun dan mim yang bertasydid.",
      letters: ["nun", "mim"],
      note: "Tidak ada kartu huruf individual di poster; isi kotak penjelasan di kaki hal. 13. Nun dan Mim juga punya kartu sendiri (makhraj 10 dan 16)."
    }
  ],

  sifatTheory: {
    kinds: [
      { name: "Lazimah / Dzatiyyah", gloss: "yang tetap" },
      { name: "'Aridhah", gloss: "yang tak tetap, hukum huruf yang berubah-ubah" }
    ],
    kindsNote: "Sifat-sifat huruf Lazimah terbagi menjadi 2, yaitu: yang berlawanan kata dan yang tidak berlawanan kata.",
    opposing: [
      {
        id: "hams-jahr",
        a: { name: "Hams", letters: "فَحَثَّهُ شَخْصٌ سَكَتَ", count: 10 },
        b: { name: "Jahr", note: "sisa 18 dari huruf-huruf hams" }
      },
      {
        id: "syiddah-tawassuth-rakhawah",
        a: { name: "Syiddah", letters: "أَجِدْ قَطٍ بَكَتْ", count: 8 },
        middle: { name: "Tawassuth", letters: "لِنْ عُمَرُ", count: 5 },
        b: { name: "Rakhawah", note: "15 sisanya" }
      },
      {
        id: "istila-istifal",
        a: { name: "Isti'la", letters: "خُصَّ ضَغْطٍ قِظْ", count: 7 },
        b: { name: "Istifal", note: "21 sisanya" }
      },
      {
        id: "itbaq-infitah",
        a: { name: "Itbaq", letters: "ص ض ط ظ", count: 4 },
        b: { name: "Infitah", note: "24 sisanya" }
      },
      {
        id: "idhlaq-ishmat",
        a: { name: "Idhlaq", letters: "فَرَّ مِنْ لُبٍّ", count: 6, letterNames: ["Fa", "Ra", "Mim", "Nun", "Lam", "Ba"] },
        b: { name: "Ishmat", note: "22 sisanya" },
        addedByCorrection: "D1",
        note: "Pasangan ke-5 ini tidak ada di poster; ditambahkan dari verifikasi (Ibn al-Jazari). Menurut Fath Rabb al-Bariyyah, keduanya bersifat kebahasaan dan tidak berpengaruh pada bunyi."
      }
    ],
    nonOpposing: [
      { name: "Shafir", gloss: "mendesis", letters: "ص س ز" },
      { name: "Qalqalah", gloss: "memantul", letters: "قُطْبُ جَدٍ" },
      { name: "Liin", gloss: "lembut", letters: "و ي" },
      { name: "Inhiraf", gloss: "menyimpang dari ujung lidah", letters: "ل ر" },
      { name: "Takrir", gloss: "mengulang getaran lidah", letters: "ر" },
      { name: "Tafasyi", gloss: "menyebarkan angin", letters: "ش" },
      { name: "Istithalah", gloss: "memanjang dari tepi lidah ke ujungnya", letters: "ض" }
    ],
    nonOpposingNote:
      "Hitungan klasikal 7 sifat tak berlawanan (Jazariyyah). Ghunnah tidak ada di kotak poster ini, " +
      "tetapi muncul sebagai sifat Nun & Mim — dicatat pada kartu kedua huruf itu, sesuai poster."
  },

  lahn: {
    jali: {
      title: "Kesalahan Jelas",
      arabic: "اللَّحْنُ الْجَلِيُّ",
      definition: "Salah dalam pengucapan lafal atau harokat yang berakibat fatal karena bisa merubah dan merusak makna.",
      ruling: "Menurut kesepakatan para ulama ahli qiroah apabila dilakukan dengan sengaja maka hukumnya Haram.",
      example: "Mengucapkan قُلْ (qul) yang berarti \"katakanlah\", diucapkan dengan كُلْ (kul) yang berarti \"makanlah\"."
    },
    khafi: {
      title: "Kesalahan Tersembunyi",
      arabic: "اللَّحْنُ الْخَفِيُّ",
      definition: "Seperti meninggalkan ghunnah, kurang panjang dalam membaca Mad, dan ikhfa tipis/tidak jelas.",
      ruling:
        "Hukumnya diperselisihkan ulama; sebagian berpendapat tidak sampai berdosa karena tidak mengubah makna, " +
        "sebagian (pendapat yang kuat menurut sebagian kitab) berpendapat haram juga — dalam semua keadaan wajib dihindari.",
      rulingNote: "Redaksi ini koreksi D2: poster menyatakan 'tidak sampai berdosa' sebagai fakta pasti, padahal hukumnya diperselisihkan."
    }
  },

  // 28 huruf hijaiyah (kartu individual) + 3 huruf mad (Al-Jauf).
  // `makhrajDesc`: verbatim poster; null bila poster tidak memberi deskripsi.
  // `sifat`: urutan poster (Hams/Jahr, Syiddah/Tawassuth/Rakhawah, Isti'la/Istifal,
  //   Itbaq/Infitah, lalu Idhlaq/Ishmat [D1], lalu sifat tak berlawanan).
  //   Glos Idhlaq/Ishmat BUKAN dari poster — lihat catatan D1 di atas.
  letters: [
    // --- Makhraj 1: Al-Jauf (huruf mad; tanpa daftar sifat, sesuai poster) ---
    {
      id: "alif-mad", arabic: "ا", name: "Alif mad", slug: "huruf-alif-mad",
      makhraj: 1, type: "mad",
      makhrajDesc: "Alif yang sebelumnya huruf berharakat fathah.",
      sifat: [],
      audio: null,
      note: "Poster tidak memberi daftar sifat untuk huruf mad. Notasi poster (hal. 12, terverifikasi render 300 dpi): (اَـ) — huruf sebelumnya berfathah, lalu alif."
    },
    {
      id: "waw-mad", arabic: "و", name: "Wau sukun (mad)", slug: "huruf-waw-mad",
      makhraj: 1, type: "mad",
      makhrajDesc: "Wau sukun yang sebelumnya huruf berharakat dhammah.",
      sifat: [],
      audio: null,
      note: "Poster tidak memberi daftar sifat untuk huruf mad. Notasi poster (hal. 12, terverifikasi render 300 dpi): (وْ ُـ) — huruf sebelumnya berdhammah, lalu wau sukun."
    },
    {
      id: "ya-mad", arabic: "ي", name: "Ya sukun (mad)", slug: "huruf-ya-mad",
      makhraj: 1, type: "mad",
      makhrajDesc: "Ya sukun yang sebelumnya huruf berharakat kasrah.",
      sifat: [],
      audio: null,
      note: "Poster tidak memberi daftar sifat untuk huruf mad. Notasi poster (hal. 12, terverifikasi render 300 dpi): (يْ ِـ) — huruf sebelumnya berkasrah, lalu ya sukun."
    },

    // --- Makhraj 2: Tenggorokan Bawah ---
    {
      id: "hamzah", arabic: "ء", name: "Hamzah", slug: "huruf-hamzah",
      makhraj: 2, makhrajDesc: null, noDescriptionInPoster: true,
      sifat: [
        { name: "Jahr", gloss: "tertahannya nafas" },
        { name: "Syiddah", gloss: "tertahannya suara" },
        { name: "Istifal", gloss: "pangkal lidah tidak naik" },
        { name: "Infitah", gloss: "terbuka ruang antara lidah dan langit-langit" },
        { name: "Ishmat", gloss: "huruf yang berat diucapkan", addedByCorrection: "D1" }
      ],
      audio: null
    },
    {
      id: "ha", arabic: "ه", name: "Ha", slug: "huruf-ha",
      makhraj: 2, makhrajDesc: null, noDescriptionInPoster: true,
      sifat: [
        { name: "Hams", gloss: "mengalirnya nafas" },
        { name: "Rakhawah", gloss: "mengalirnya suara" },
        { name: "Istifal", gloss: "pangkal lidah tidak naik" },
        { name: "Infitah", gloss: "terbuka ruang antara lidah dan langit-langit mulut" },
        { name: "Ishmat", gloss: "huruf yang berat diucapkan", addedByCorrection: "D1" }
      ],
      audio: null
    },

    // --- Makhraj 3: Tenggorokan Tengah ---
    {
      id: "ain", arabic: "ع", name: "'Ain", slug: "huruf-ain",
      makhraj: 3, makhrajDesc: null, noDescriptionInPoster: true,
      sifat: [
        { name: "Jahr", gloss: "tertahannya nafas" },
        { name: "Tawassuth", gloss: "suara tak tertahan penuh dan tak mengalir penuh" },
        { name: "Istifal", gloss: "pangkal lidah tidak naik" },
        { name: "Infitah", gloss: "terbuka ruang antara lidah dan langit-langit mulut" },
        { name: "Ishmat", gloss: "huruf yang berat diucapkan", addedByCorrection: "D1" }
      ],
      audio: null
    },
    {
      id: "hha", arabic: "ح", name: "Ha", slug: "huruf-hha",
      makhraj: 3, makhrajDesc: null, noDescriptionInPoster: true,
      sifat: [
        { name: "Hams", gloss: "mengalirnya nafas" },
        { name: "Rakhawah", gloss: "mengalirnya suara" },
        { name: "Istifal", gloss: "pangkal lidah tidak naik" },
        { name: "Infitah", gloss: "terbuka ruang antara lidah dan langit-langit mulut" },
        { name: "Ishmat", gloss: "huruf yang berat diucapkan", addedByCorrection: "D1" }
      ],
      audio: null
    },

    // --- Makhraj 4: Tenggorokan Atas ---
    {
      id: "ghain", arabic: "غ", name: "Ghain", slug: "huruf-ghain",
      makhraj: 4, makhrajDesc: null, noDescriptionInPoster: true,
      sifat: [
        { name: "Jahr", gloss: "tertahannya nafas" },
        { name: "Rakhawah", gloss: "mengalirnya suara" },
        { name: "Isti'la", gloss: "pangkal lidah naik ke langit-langit mulut" },
        { name: "Infitah", gloss: "terbuka ruang antara lidah dan langit-langit mulut" },
        { name: "Ishmat", gloss: "huruf yang berat diucapkan", addedByCorrection: "D1" }
      ],
      audio: null
    },
    {
      id: "kha", arabic: "خ", name: "Kha", slug: "huruf-kha",
      makhraj: 4, makhrajDesc: null, noDescriptionInPoster: true,
      sifat: [
        { name: "Hams", gloss: "mengalirnya nafas" },
        { name: "Rakhawah", gloss: "mengalirnya suara" },
        { name: "Isti'la", gloss: "pangkal lidah naik ke langit-langit mulut" },
        { name: "Infitah", gloss: "terbuka ruang antara lidah dan langit-langit mulut" },
        { name: "Ishmat", gloss: "huruf yang berat diucapkan", addedByCorrection: "D1" }
      ],
      audio: null
    },

    // --- Makhraj 5: Pangkal Lidah (Qaf) ---
    {
      id: "qaf", arabic: "ق", name: "Qaf", slug: "huruf-qaf",
      makhraj: 5,
      makhrajDesc: "Pangkal lidah menempel pada langit-langit bagian lunak paling belakang setelah tenggorokan.",
      sifat: [
        { name: "Jahr", gloss: "tertahannya nafas" },
        { name: "Syiddah", gloss: "tertahannya suara" },
        { name: "Isti'la", gloss: "pangkal lidah naik ke langit-langit" },
        { name: "Infitah", gloss: "terbuka ruang lidah dan langit-langit" },
        { name: "Ishmat", gloss: "huruf yang berat diucapkan", addedByCorrection: "D1" },
        { name: "Qalqalah", gloss: "memantul dalam keadaan sukun" }
      ],
      audio: null
    },

    // --- Makhraj 6: Pangkal Lidah (Kaf) ---
    {
      id: "kaf", arabic: "ك", name: "Kaf", slug: "huruf-kaf",
      makhraj: 6,
      makhrajDesc: "Pangkal lidah menempel pada langit-langit antara bagian tulang atas dan bagian yang lunak.",
      sifat: [
        { name: "Hams", gloss: "mengalirnya nafas" },
        { name: "Syiddah", gloss: "tertahannya suara" },
        { name: "Istifal", gloss: "pangkal lidah tidak naik" },
        { name: "Infitah", gloss: "terbuka ruang antara lidah dan langit-langit mulut" },
        { name: "Ishmat", gloss: "huruf yang berat diucapkan", addedByCorrection: "D1" }
      ],
      audio: null
    },

    // --- Makhraj 7: Tengah Lidah ---
    {
      id: "jim", arabic: "ج", name: "Jim", slug: "huruf-jim",
      makhraj: 7,
      makhrajDesc: "Tengah lidah menempel pada langit-langit, sehingga makhrajnya tertutup dengan sempurna.",
      sifat: [
        { name: "Jahr", gloss: "tertahannya nafas" },
        { name: "Syiddah", gloss: "tertahannya suara" },
        { name: "Istifal", gloss: "pangkal lidah tidak naik" },
        { name: "Infitah", gloss: "terbuka ruang antara lidah dan langit-langit" },
        { name: "Ishmat", gloss: "huruf yang berat diucapkan", addedByCorrection: "D1" },
        { name: "Qalqalah", gloss: "memantul dalam keadaan sukun" }
      ],
      audio: null
    },
    {
      id: "syin", arabic: "ش", name: "Syin", slug: "huruf-syin",
      makhraj: 7,
      makhrajDesc: "Tengah lidah tidak menempel pada langit-langit, sehingga makhrajnya tidak tertutup.",
      sifat: [
        { name: "Hams", gloss: "mengalirnya nafas" },
        { name: "Rakhawah", gloss: "mengalirnya suara" },
        { name: "Istifal", gloss: "pangkal lidah tidak naik" },
        { name: "Infitah", gloss: "terbuka ruang antara lidah dan langit-langit" },
        { name: "Ishmat", gloss: "huruf yang berat diucapkan", addedByCorrection: "D1" },
        { name: "Tafasyi", gloss: "menyebarkan angin" }
      ],
      audio: null
    },
    {
      id: "ya", arabic: "ي", name: "Yaa", slug: "huruf-ya",
      makhraj: 7,
      makhrajDesc: "Tengah lidah tidak menempel pada langit-langit, bersamaan dengan menurunnya pangkal lidah.",
      sifat: [
        { name: "Jahr", gloss: "tertahannya nafas" },
        { name: "Rakhawah", gloss: "mengalirnya suara" },
        { name: "Istifal", gloss: "pangkal lidah tidak naik" },
        { name: "Infitah", gloss: "terbuka ruang antara lidah dan langit-langit" },
        { name: "Ishmat", gloss: "huruf yang berat diucapkan", addedByCorrection: "D1" },
        { name: "Liin", gloss: "pengucapan huruf lembut" }
      ],
      audio: null,
      note: "Liin berlaku untuk Ya sukun setelah fathah (verifikasi)."
    },

    // --- Makhraj 8: Tepi Lidah (Dhod) ---
    {
      id: "dhod", arabic: "ض", name: "Dhod", slug: "huruf-dhod",
      makhraj: 8,
      makhrajDesc: "Salah satu tepi lidah atau kedua-duanya menempel pada gigi geraham atas.",
      sifat: [
        { name: "Jahr", gloss: "tertahannya nafas" },
        { name: "Rakhawah", gloss: "mengalirnya suara" },
        { name: "Isti'la", gloss: "pangkal lidah naik ke langit-langit" },
        { name: "Itbaq", gloss: "lidah melekat ke langit-langit" },
        { name: "Ishmat", gloss: "huruf yang berat diucapkan", addedByCorrection: "D1" },
        { name: "Istithalah", gloss: "memanjang dari tepi lidah ke ujungnya" }
      ],
      audio: null
    },

    // --- Makhraj 9: Tepi Lidah (Lam) ---
    {
      id: "lam", arabic: "ل", name: "Lam", slug: "huruf-lam",
      makhraj: 9,
      makhrajDesc: "Ujung dua tepi lidah sampai pada akhir ujung lidah menempel pada gusi dari gigi bagian atas.",
      sifat: [
        { name: "Jahr", gloss: "tertahannya nafas" },
        { name: "Tawassuth", gloss: "suara tak mengalir & tak tertahan" },
        { name: "Istifal", gloss: "pangkal lidah tidak naik" },
        { name: "Infitah", gloss: "terbuka ruang antara lidah dan langit-langit" },
        { name: "Idhlaq", gloss: "huruf yang mudah dan lancar diucapkan", addedByCorrection: "D1" },
        { name: "Inhiraf", gloss: "menyimpang dari ujung lidah" }
      ],
      audio: null
    },

    // --- Makhraj 10: Ujung Lidah (Nun) ---
    {
      id: "nun", arabic: "ن", name: "Nun", slug: "huruf-nun",
      makhraj: 10,
      makhrajDesc: "Ujung lidah menempel pada gusi dua gigi seri atas di bawah sedikit setelah laam (ل).",
      sifat: [
        { name: "Jahr", gloss: "tertahannya nafas" },
        { name: "Tawassuth", gloss: "suara tak mengalir & tak tertahan" },
        { name: "Istifal", gloss: "pangkal lidah tidak naik" },
        { name: "Infitah", gloss: "terbuka ruang antara lidah dan langit-langit" },
        { name: "Idhlaq", gloss: "huruf yang mudah dan lancar diucapkan", addedByCorrection: "D1" },
        { name: "Ghunnah", gloss: "dengung dari hidung" }
      ],
      audio: null
    },

    // --- Makhraj 11: Ujung Lidah (Ra') ---
    {
      id: "ra", arabic: "ر", name: "Ra'", slug: "huruf-ra",
      makhraj: 11,
      makhrajDesc: "Ujung lidah menempel pada gusi bagian gigi seri atas, sedikit lebih masuk ke punggung lidah dari makhraj nun.",
      sifat: [
        { name: "Jahr", gloss: "tertahannya nafas" },
        { name: "Tawassuth", gloss: "suara tak tertahan penuh & tak mengalir penuh" },
        { name: "Istifal", gloss: "pangkal lidah tidak naik" },
        { name: "Infitah", gloss: "terbuka ruang antara lidah dan langit-langit mulut" },
        { name: "Idhlaq", gloss: "huruf yang mudah dan lancar diucapkan", addedByCorrection: "D1" },
        { name: "Inhiraf", gloss: "menyimpang dari ujung lidah" },
        { name: "Takrir", gloss: "mengulang getaran" }
      ],
      audio: null,
      note: "Poster hal. 8 menampilkan dua penampang 'Ra Tarqiq (tipis)' dan 'Ra Tafkhim (tebal)' — diagram fase 2; dicatat di sini sebagai teks."
    },

    // --- Makhraj 12: Ujung Lidah (Tha / Dal / Ta) ---
    {
      id: "tha", arabic: "ط", name: "Tha", slug: "huruf-tha",
      makhraj: 12,
      makhrajDesc: "Ujung lidah bertemu dengan gusi dua gigi seri atas, bersamaan dengan pangkal lidah yang diangkat.",
      sifat: [
        { name: "Jahr", gloss: "tertahannya nafas" },
        { name: "Syiddah", gloss: "tertahannya suara" },
        { name: "Isti'la", gloss: "pangkal lidah naik ke langit-langit" },
        { name: "Itbaq", gloss: "lidah melekat ke langit-langit" },
        { name: "Ishmat", gloss: "huruf yang berat diucapkan", addedByCorrection: "D1" },
        { name: "Qalqalah", gloss: "memantul dalam keadaan sukun" }
      ],
      audio: null
    },
    {
      id: "dal", arabic: "د", name: "Dal", slug: "huruf-dal",
      makhraj: 12,
      makhrajDesc: "Ujung lidah bertemu dengan gusi dua gigi seri atas.",
      sifat: [
        { name: "Jahr", gloss: "tertahannya nafas" },
        { name: "Syiddah", gloss: "tertahannya suara" },
        { name: "Istifal", gloss: "pangkal lidah tidak naik" },
        { name: "Infitah", gloss: "terbuka ruang antara lidah dan langit-langit" },
        { name: "Ishmat", gloss: "huruf yang berat diucapkan", addedByCorrection: "D1" },
        { name: "Qalqalah", gloss: "memantul dalam keadaan sukun" }
      ],
      audio: null
    },
    {
      id: "ta", arabic: "ت", name: "Ta", slug: "huruf-ta",
      makhraj: 12,
      makhrajDesc: "Ujung lidah bertemu dengan gusi dua gigi seri atas.",
      sifat: [
        { name: "Hams", gloss: "mengalirnya nafas" },
        { name: "Syiddah", gloss: "tertahannya suara" },
        { name: "Istifal", gloss: "pangkal lidah tidak naik" },
        { name: "Infitah", gloss: "terbuka ruang antara lidah dan langit-langit" },
        { name: "Ishmat", gloss: "huruf yang berat diucapkan", addedByCorrection: "D1" }
      ],
      audio: null
    },

    // --- Makhraj 13: Ujung Lidah (Shad / Sin / Zay) ---
    {
      id: "shad", arabic: "ص", name: "Shad", slug: "huruf-shad",
      makhraj: 13,
      makhrajDesc: "Ujung lidah pada posisi dua gigi seri bawah lalu suara keluar melalui celah di antara dua gigi seri atas dan bawah, bersamaan dengan pangkal lidah yang diangkat.",
      sifat: [
        { name: "Hams", gloss: "mengalirnya nafas" },
        { name: "Rakhawah", gloss: "mengalirnya suara" },
        { name: "Isti'la", gloss: "pangkal lidah naik ke langit-langit" },
        { name: "Itbaq", gloss: "lidah melekat ke langit-langit" },
        { name: "Ishmat", gloss: "huruf yang berat diucapkan", addedByCorrection: "D1" },
        { name: "Shafir", gloss: "mendesis" }
      ],
      audio: null
    },
    {
      id: "sin", arabic: "س", name: "Sin", slug: "huruf-sin",
      makhraj: 13,
      makhrajDesc: "Ujung lidah pada posisi dua gigi seri bawah lalu suara keluar melalui celah di antara gigi seri atas dan bawah.",
      sifat: [
        { name: "Hams", gloss: "mengalirnya nafas" },
        { name: "Rakhawah", gloss: "mengalirnya suara" },
        { name: "Istifal", gloss: "pangkal lidah tidak naik" },
        { name: "Infitah", gloss: "terbuka ruang antara lidah dan langit-langit" },
        { name: "Ishmat", gloss: "huruf yang berat diucapkan", addedByCorrection: "D1" },
        { name: "Shafir", gloss: "mendesis" }
      ],
      audio: null
    },
    {
      id: "zay", arabic: "ز", name: "Zay", slug: "huruf-zay",
      makhraj: 13,
      makhrajDesc: "Ujung lidah pada posisi dua gigi seri bawah lalu suara keluar melalui celah di antara gigi seri atas dan bawah.",
      sifat: [
        { name: "Jahr", gloss: "tertahannya nafas" },
        { name: "Rakhawah", gloss: "mengalirnya suara" },
        { name: "Istifal", gloss: "pangkal lidah tidak naik" },
        { name: "Infitah", gloss: "terbuka ruang antara lidah dan langit-langit" },
        { name: "Ishmat", gloss: "huruf yang berat diucapkan", addedByCorrection: "D1" },
        { name: "Shafir", gloss: "mendesis" }
      ],
      audio: null
    },

    // --- Makhraj 14: Ujung Lidah (Zha / Dza / Tsa) ---
    {
      id: "zha", arabic: "ظ", name: "Zha", slug: "huruf-zha",
      makhraj: 14,
      makhrajDesc: "Punggung ujung lidah menempel pada ujung dua gigi seri atas dan pangkal lidah yang diangkat.",
      sifat: [
        { name: "Jahr", gloss: "tertahannya nafas" },
        { name: "Rakhawah", gloss: "mengalirnya suara" },
        { name: "Isti'la", gloss: "pangkal lidah naik ke langit-langit" },
        { name: "Itbaq", gloss: "lidah melekat ke langit-langit" },
        { name: "Ishmat", gloss: "huruf yang berat diucapkan", addedByCorrection: "D1" }
      ],
      audio: null
    },
    {
      id: "dza", arabic: "ذ", name: "Dza", slug: "huruf-dza",
      makhraj: 14,
      makhrajDesc: "Punggung ujung lidah menempel pada ujung dua gigi seri atas.",
      sifat: [
        { name: "Jahr", gloss: "tertahannya nafas" },
        { name: "Rakhawah", gloss: "mengalirnya suara" },
        { name: "Istifal", gloss: "pangkal lidah tidak naik" },
        { name: "Infitah", gloss: "terbuka ruang antara lidah dan langit-langit" },
        { name: "Ishmat", gloss: "huruf yang berat diucapkan", addedByCorrection: "D1" }
      ],
      audio: null
    },
    {
      id: "tsa", arabic: "ث", name: "Tsa", slug: "huruf-tsa",
      makhraj: 14,
      makhrajDesc: "Punggung ujung lidah menempel pada ujung dua gigi seri atas.",
      sifat: [
        { name: "Hams", gloss: "mengalirnya nafas" },
        { name: "Rakhawah", gloss: "mengalirnya suara" },
        { name: "Istifal", gloss: "pangkal lidah tidak naik" },
        { name: "Infitah", gloss: "terbuka ruang antara lidah dan langit-langit" },
        { name: "Ishmat", gloss: "huruf yang berat diucapkan", addedByCorrection: "D1" }
      ],
      audio: null
    },

    // --- Makhraj 15: Bibir (Fa) ---
    {
      id: "fa", arabic: "ف", name: "Fa", slug: "huruf-fa",
      makhraj: 15,
      makhrajDesc: "Bibir bawah bagian dalam menempel dengan ujung dua gigi seri atas.",
      sifat: [
        { name: "Hams", gloss: "mengalirnya nafas" },
        { name: "Rakhawah", gloss: "mengalirnya suara" },
        { name: "Istifal", gloss: "pangkal lidah tidak naik" },
        { name: "Infitah", gloss: "terbuka ruang antara lidah dan langit-langit" },
        { name: "Idhlaq", gloss: "huruf yang mudah dan lancar diucapkan", addedByCorrection: "D1" }
      ],
      audio: null
    },

    // --- Makhraj 16: Bibir (Ba / Mim / Wau) ---
    {
      id: "ba", arabic: "ب", name: "Ba", slug: "huruf-ba",
      makhraj: 16,
      makhrajDesc: "Bertemunya kedua bibir dalam keadaan tertutup.",
      sifat: [
        { name: "Jahr", gloss: "tertahannya nafas" },
        { name: "Syiddah", gloss: "tertahannya suara" },
        { name: "Istifal", gloss: "pangkal lidah tidak naik" },
        { name: "Infitah", gloss: "terbuka ruang antara lidah dan langit-langit" },
        { name: "Idhlaq", gloss: "huruf yang mudah dan lancar diucapkan", addedByCorrection: "D1" },
        { name: "Qalqalah", gloss: "memantul dalam keadaan sukun" }
      ],
      audio: null
    },
    {
      id: "mim", arabic: "م", name: "Mim", slug: "huruf-mim",
      makhraj: 16,
      makhrajDesc: "Bertemunya kedua bibir dalam keadaan tertutup disertai dengan ghunnah.",
      sifat: [
        { name: "Jahr", gloss: "tertahannya nafas" },
        { name: "Tawassuth", gloss: "suara tak mengalir & tak tertahan" },
        { name: "Istifal", gloss: "pangkal lidah tidak naik" },
        { name: "Infitah", gloss: "terbuka ruang antara lidah dan langit-langit" },
        { name: "Idhlaq", gloss: "huruf yang mudah dan lancar diucapkan", addedByCorrection: "D1" },
        { name: "Ghunnah", gloss: "dengung dari hidung" }
      ],
      audio: null
    },
    {
      id: "waw", arabic: "و", name: "Wau", slug: "huruf-waw",
      makhraj: 16,
      makhrajDesc: "Kedua bibir dimonyongkan ke depan dengan membuka sedikit celah.",
      sifat: [
        { name: "Jahr", gloss: "tertahannya nafas" },
        { name: "Rakhawah", gloss: "mengalirnya suara" },
        { name: "Istifal", gloss: "pangkal lidah tidak naik" },
        { name: "Infitah", gloss: "terbuka ruang antara lidah dan langit-langit" },
        { name: "Ishmat", gloss: "huruf yang berat diucapkan", addedByCorrection: "D1" },
        { name: "Liin", gloss: "pengucapan huruf lembut" }
      ],
      audio: null,
      note: "Liin berlaku untuk Wau sukun setelah fathah (verifikasi)."
    }
  ]
};

// Untuk pemakaian di Node (pengujian / build) maupun browser (global).
if (typeof module !== "undefined" && module.exports) module.exports = MAKHRAJ_DATA;
