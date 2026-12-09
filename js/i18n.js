// ============================================================================
// I18N — strings Inggris (en) + strings UI dua bahasa untuk web v2
//   "Belajar Makhraj Huruf" (bilingual ID/EN).
// Aturan:
//   - data.js (MAKHRAJ_DATA) TIDAK diubah: semua teks ID tetap sumber kebenaran.
//   - File ini hanya MENAMBAH padanan EN, dikunci ke id yang sama.
//   - Nama huruf & nama sifat dipertahankan transliterasinya (Hams, Jahr, ...)
//     karena itu istilah baku; yang diterjemahkan adalah GLOS & deskripsi.
//   - Arab tidak diterjemahkan.
//   - Kalau sebuah entri EN hilang, render memakai fallback ID (tidak kosong).
//   - Daftar istilah + dasar padanan: lihat en-terms.md (untuk verifikasi
//     Hannibal + final check Iwan).
// ============================================================================

const I18N = {
  ui: {
    id: {
      docTitle: "Belajar Makhraj Huruf — Peta Interaktif",
      docDesc: "Peta interaktif 17 makhraj huruf hijaiyah: ketuk titik di penampang mulut atau chip huruf untuk melihat tempat keluar dan sifat tiap huruf.",
      headerTitle: "Belajar Makhraj Huruf",
      skip: "Lewati ke peta",
      langLabel: "Bahasa",
      tagMakhraj: "17 makhraj",
      tagGroups: "5 kelompok",
      tagLetters: "28 huruf + huruf mad",
      mapHeading: "Peta Mulut",
      mapHint: "Ketuk titik bernomor di penampang mulut, atau chip huruf di bawah. Titik yang menyala menunjukkan tempat keluar huruf yang dipilih.",
      mobileHint: "Di HP: ketuk di dekat titik mana pun — titik terdekat dalam jarak jempol akan terpilih.",
      chipsLabel: "Semua huruf — ketuk untuk memilih:",
      filterAll: "Semua",
      filterLabel: "Filter kelompok makhraj",
      introTitle: "Apa itu makhraj?",
      introExampleTitle: "Satu huruf beda, makna beda.",
      introExampleNote: "Salah tempat keluar huruf bisa mengubah arti kata — itu sebabnya makhraj dipelajari.",
      tujuanHeading: "Tujuan mempelajarinya",
      pathHeading: "Jalur 17 Makhraj",
      pathHint: "Ketuk simpul untuk melihat makhrajnya di peta — atau ketuk titik di peta.",
      groupsHeading: "5 Kelompok Makhraj",
      groupsHint: "Satu kelompok, satu tempat keluar. Ketuk kartu huruf untuk melihatnya di peta.",
      toMap: "Lihat di peta ↑",
      sifatHeading: "Sifat-Sifat Huruf",
      oppHeading: "Yang berlawanan",
      nonOppHeading: "Yang tidak berlawanan",
      lahnHeading: "Lahn: Kesalahan Membaca",
      lahnHint: "Salah ucap bisa mengubah makna. Kenali dua jenis kesalahan ini.",
      keySifatLabel: "Sifat penentu",
      moreSifat: "＋{n} sifat lagi",
      closeMore: "Tutup",
      prevLetter: "Huruf sebelumnya:",
      nextLetter: "Huruf berikutnya:",
      groupLabel: "Kelompok",
      noDescFallback: "Poster tidak memberi paragraf deskripsi untuk makhraj ini — hanya gambar dan daftar sifat.",
      d1Footnote: "† Ditambahkan dari verifikasi (koreksi D1) — pasangan Idhlaq/Ishmat tidak ada di poster.",
      d1Title: "Ditambahkan dari verifikasi (koreksi D1)",
      footerSource: "Sumber konten:",
      footerCorrections: "Dua koreksi diterapkan:",
      footerDiagram: "Diagram penampang mulut digambar ulang (trace) dari poster untuk belajar keluarga; bukan gambar AI. Versi ini tanpa audio dan tanpa kuis — klip audio qari menyusul.",
      lettersUnit: "huruf",
      example: "Contoh: ",
      discLabel: "Catatan penting",
      anatomyHeading: "Aliran Udara",
      anatomyHint: "Ketuk bagian pada gambar untuk melihat kelompok dan hurufnya. Udara naik dari paru-paru, melewati tenggorokan, lalu keluar lewat mulut atau hidung.",
      anatomyDefault: "Belum ada bagian dipilih — ketuk Hidung, Rongga mulut, Tenggorokan, Bibir, Lidah, atau Paru-paru pada gambar.",
      anatomyToGroup: "Lihat kelompok →",
      anatomyLetters: "Huruf:"
    },
    en: {
      docTitle: "Learn the Makhraj of the Letters — Interactive Map",
      docDesc: "Interactive map of the 17 articulation points of the hijaiyyah letters: tap a point on the mouth cross-section or a letter chip to see each letter's point of articulation and characteristics.",
      headerTitle: "Learn the Makhraj of the Letters",
      skip: "Skip to the map",
      langLabel: "Language",
      tagMakhraj: "17 articulation points",
      tagGroups: "5 groups",
      tagLetters: "28 letters + madd letters",
      mapHeading: "Mouth Map",
      mapHint: "Tap a numbered point on the mouth cross-section, or a letter chip below. The lit point shows the articulation point of the chosen letter.",
      mobileHint: "On a phone: tap near any point — the nearest point within thumb's reach will be selected.",
      chipsLabel: "All letters — tap to select:",
      filterAll: "All",
      filterLabel: "Filter by makhraj group",
      introTitle: "What is makhraj?",
      introExampleTitle: "One letter different, meaning different.",
      introExampleNote: "A wrong articulation point can change the meaning of a word — that is why makhraj is studied.",
      tujuanHeading: "Why learn it",
      pathHeading: "Path of 17 Articulation Points",
      pathHint: "Tap a node to see its articulation point on the map — or tap a point on the map.",
      groupsHeading: "5 Makhraj Groups",
      groupsHint: "One group, one place of articulation. Tap a letter card to see it on the map.",
      toMap: "See on the map ↑",
      sifatHeading: "Characteristics of the Letters",
      oppHeading: "With opposites",
      nonOppHeading: "Without opposites",
      lahnHeading: "Lahn: Reading Mistakes",
      lahnHint: "A wrong pronunciation can change the meaning. Learn these two kinds of mistakes.",
      keySifatLabel: "Key characteristic",
      moreSifat: "＋{n} more characteristics",
      closeMore: "Close",
      prevLetter: "Previous letter:",
      nextLetter: "Next letter:",
      groupLabel: "Group",
      noDescFallback: "The poster gives no description paragraph for this makhraj — only the image and the list of characteristics.",
      d1Footnote: "† Added from verification (correction D1) — the Idhlaq/Ishmat pair is not in the poster.",
      d1Title: "Added from verification (correction D1)",
      footerSource: "Content source:",
      footerCorrections: "Two corrections applied:",
      footerDiagram: "The mouth cross-section diagram was redrawn (traced) from the poster for family learning; it is not an AI image. This version has no audio and no quiz — audio clips from a qari will follow.",
      lettersUnit: "letters",
      example: "Example: ",
      discLabel: "Important note",
      anatomyHeading: "Airflow",
      anatomyHint: "Tap a part of the diagram to see its group and letters. Air rises from the lungs, passes through the throat, then leaves through the mouth or the nose.",
      anatomyDefault: "No part selected yet — tap the Nose, Oral cavity, Throat, Lips, Tongue, or Lungs in the diagram.",
      anatomyToGroup: "See the group →",
      anatomyLetters: "Letters:"
    }
  },

  // Disclaimer — kata-kata Iwan, verbatim (keputusan 6 Des 2026).
  disclaimer: {
    id: "Aplikasi ini hanya alat bantu belajar — bukan pengganti guru. Belajar tajwid tetap harus dengan guru/asatidz yang mutqin.",
    en: "This app is only a learning aid — not a replacement for a teacher. Learning tajwid must still be done with a teacher / a mutqin ustadh."
  },

  // Contoh qul/kul — kata Arab + transliterasi tetap; makna diterjemahkan.
  exampleWords: {
    qul: { arabic: "قُلْ", lat: "qul", meaning: { id: "katakanlah", en: "say!" } },
    kul: { arabic: "كُلْ", lat: "kul", meaning: { id: "makanlah", en: "eat!" } }
  },

  groups: {
    "al-jauf": { en: { meaning: "Oral cavity and throat" } },
    "al-halq": { en: { meaning: "Throat" } },
    "al-lisan": { en: { meaning: "Tongue" } },
    "asy-syafatan": { en: { meaning: "Lips" } },
    "al-khaisyum": { en: { meaning: "Nose" } }
  },

  // Label figure anatomi (nama bagian + sublabel Paru-paru) — nama Arab
  // kelompok tidak diterjemahkan (diambil dari data.js saat render).
  anatomy: {
    parts: {
      "paru-paru": { en: { label: "Lungs", sub: "where the air comes from",
        note: "Air rises from the lungs through the trachea and the throat, then leaves as a letter through the mouth or the nose." } },
      "hidung": { en: { label: "Nose" } },
      "rongga-mulut": { en: { label: "Oral cavity" } },
      "tenggorokan": { en: { label: "Throat" } },
      "bibir": { en: { label: "Lips" } },
      "lidah": { en: { label: "Tongue" } }
    }
  },

  makhraj: {
    1: { en: { name: "Al-Jauf", subName: "Oral cavity and throat",
      description: "Al-Jauf is the place from which the madd letters come out, from the oral cavity and the throat cavity.",
      note: "There is no individual letter card in the poster; this is the text of the explanation box at the foot of p. 12." } },
    2: { en: { name: "Lower Throat", subName: null, description: null,
      note: "The poster gives no description paragraph for the Al-Halq letters — only the image and the list of characteristics." } },
    3: { en: { name: "Middle Throat", subName: null, description: null,
      note: "The poster gives no description paragraph for the Al-Halq letters — only the image and the list of characteristics." } },
    4: { en: { name: "Upper Throat", subName: null, description: null,
      note: "The poster gives no description paragraph for the Al-Halq letters — only the image and the list of characteristics." } },
    5: { en: { name: "Back of the Tongue: Qaf", subName: null,
      description: "The back of the tongue touches the soft palate at its rearmost part, after the throat." } },
    6: { en: { name: "Back of the Tongue: Kaf", subName: null,
      description: "The back of the tongue touches the palate between the bony part above and the soft part." } },
    7: { en: { name: "Middle of the Tongue", subName: null, description: null } },
    8: { en: { name: "Edge of the Tongue: Dhod", subName: null,
      description: "One edge of the tongue, or both edges, touches the upper molars." } },
    9: { en: { name: "Edge of the Tongue: Lam", subName: null,
      description: "The ends of both edges of the tongue, up to the tip of the tongue, touch the gum of the upper teeth." } },
    10: { en: { name: "Tip of the Tongue: Nun", subName: null,
      description: "The tip of the tongue touches the gum of the two upper incisors, slightly below the laam (ل)." } },
    11: { en: { name: "Tip of the Tongue: Ra'", subName: null,
      description: "The tip of the tongue touches the gum of the upper incisors, slightly further in towards the back of the tongue than the makhraj of nun." } },
    12: { en: { name: "Tip of the Tongue: Tha / Dal / Ta", subName: null, description: null } },
    13: { en: { name: "Tip of the Tongue: Shad / Sin / Zay", subName: null, description: null } },
    14: { en: { name: "Tip of the Tongue: Zha / Dza / Tsa", subName: null, description: null } },
    15: { en: { name: "Lips: Fa", subName: null,
      description: "The inner part of the lower lip touches the tips of the two upper incisors." } },
    16: { en: { name: "Lips: Ba / Mim / Wau", subName: null, description: null } },
    17: { en: { name: "Al-Khaisyum", subName: "Nose",
      description: "From this makhraj comes every ghunnah sound (nasalization). Ghunnah occurs in the letters nun (ن) and mim (م) in every state: nun sukun and tanwin in idgham bi-ghunnah, iqlab, and ikhfa; mim sukun in ikhfa shafawi and idgham mithlayn; and nun and mim with shaddah.",
      note: "There is no individual letter card in the poster; this is the text of the explanation box at the foot of p. 13. Nun and Mim also have their own cards (makhraj 10 and 16)." } }
  },

  // Deskripsi makhraj per huruf (EN). null = tidak ada di poster (sama seperti ID).
  letters: {
    "alif-mad": { en: { makhrajDesc: "An alif preceded by a letter with fathah.",
      note: "The poster gives no list of characteristics for the madd letters. Poster notation (p. 12, verified at 300 dpi render): (اَـ) — the preceding letter carries fathah, then alif." } },
    "waw-mad": { en: { makhrajDesc: "A waw sukun preceded by a letter with dhammah.",
      note: "The poster gives no list of characteristics for the madd letters. Poster notation (p. 12, verified at 300 dpi render): (وْ ُـ) — the preceding letter carries dhammah, then waw sukun." } },
    "ya-mad": { en: { makhrajDesc: "A ya sukun preceded by a letter with kasrah.",
      note: "The poster gives no list of characteristics for the madd letters. Poster notation (p. 12, verified at 300 dpi render): (يْ ِـ) — the preceding letter carries kasrah, then ya sukun." } },
    "hamzah": { en: { makhrajDesc: null } },
    "ha": { en: { makhrajDesc: null } },
    "ain": { en: { makhrajDesc: null } },
    "hha": { en: { makhrajDesc: null } },
    "ghain": { en: { makhrajDesc: null } },
    "kha": { en: { makhrajDesc: null } },
    "qaf": { en: { makhrajDesc: "The back of the tongue touches the soft palate at its rearmost part, after the throat." } },
    "kaf": { en: { makhrajDesc: "The back of the tongue touches the palate between the bony part above and the soft part." } },
    "jim": { en: { makhrajDesc: "The middle of the tongue touches the palate, so its point of articulation is completely closed." } },
    "syin": { en: { makhrajDesc: "The middle of the tongue does not touch the palate, so its point of articulation is not closed." } },
    "ya": { en: { makhrajDesc: "The middle of the tongue does not touch the palate, together with the lowering of the back of the tongue.",
      note: "Liin applies to a ya sukun after fathah (verified)." } },
    "dhod": { en: { makhrajDesc: "One edge of the tongue, or both edges, touches the upper molars." } },
    "lam": { en: { makhrajDesc: "The ends of both edges of the tongue, up to the tip of the tongue, touch the gum of the upper teeth." } },
    "nun": { en: { makhrajDesc: "The tip of the tongue touches the gum of the two upper incisors, slightly below the laam (ل)." } },
    "ra": { en: { makhrajDesc: "The tip of the tongue touches the gum of the upper incisors, slightly further in towards the back of the tongue than the makhraj of nun.",
      note: "Page 8 of the poster shows two cross-sections, 'Ra Tarqiq (thin)' and 'Ra Tafkhim (thick)' — phase-2 diagrams; noted here as text." } },
    "tha": { en: { makhrajDesc: "The tip of the tongue meets the gum of the two upper incisors, together with the raising of the back of the tongue." } },
    "dal": { en: { makhrajDesc: "The tip of the tongue meets the gum of the two upper incisors." } },
    "ta": { en: { makhrajDesc: "The tip of the tongue meets the gum of the two upper incisors." } },
    "shad": { en: { makhrajDesc: "The tip of the tongue is positioned at the two lower incisors, then the sound exits through the gap between the two upper and lower incisors, together with the raising of the back of the tongue." } },
    "sin": { en: { makhrajDesc: "The tip of the tongue is positioned at the two lower incisors, then the sound exits through the gap between the upper and lower incisors." } },
    "zay": { en: { makhrajDesc: "The tip of the tongue is positioned at the two lower incisors, then the sound exits through the gap between the upper and lower incisors." } },
    "zha": { en: { makhrajDesc: "The back of the tip of the tongue touches the tips of the two upper incisors, with the back of the tongue raised." } },
    "dza": { en: { makhrajDesc: "The back of the tip of the tongue touches the tips of the two upper incisors." } },
    "tsa": { en: { makhrajDesc: "The back of the tip of the tongue touches the tips of the two upper incisors." } },
    "fa": { en: { makhrajDesc: "The inner part of the lower lip touches the tips of the two upper incisors." } },
    "ba": { en: { makhrajDesc: "The two lips meet in a closed position." } },
    "mim": { en: { makhrajDesc: "The two lips meet in a closed position, accompanied by ghunnah." } },
    "waw": { en: { makhrajDesc: "The two lips are rounded forward, opening a slight gap.",
      note: "Liin applies to a waw sukun after fathah (verified)." } }
  },

  // Glos sifat — kunci = teks glos ID persis (unik per pasangan nama+glos).
  gloss: {
    "tertahannya nafas": "the breath is held",
    "tertahannya suara": "the sound is held",
    "pangkal lidah tidak naik": "the back of the tongue does not rise",
    "terbuka ruang antara lidah dan langit-langit": "a space opens between the tongue and the palate",
    "huruf yang berat diucapkan": "a letter that is heavy to pronounce",
    "mengalirnya nafas": "the breath flows",
    "mengalirnya suara": "the sound flows",
    "terbuka ruang antara lidah dan langit-langit mulut": "a space opens between the tongue and the palate",
    "suara tak tertahan penuh dan tak mengalir penuh": "the sound is neither fully held nor fully flowing",
    "pangkal lidah naik ke langit-langit mulut": "the back of the tongue rises to the palate",
    "pangkal lidah naik ke langit-langit": "the back of the tongue rises to the palate",
    "terbuka ruang lidah dan langit-langit": "a space opens between the tongue and the palate",
    "memantul dalam keadaan sukun": "it echoes when in sukun",
    "menyebarkan angin": "spreading the air",
    "pengucapan huruf lembut": "a soft pronunciation",
    "lidah melekat ke langit-langit": "the tongue adheres to the palate",
    "memanjang dari tepi lidah ke ujungnya": "stretching from the edge of the tongue to its tip",
    "suara tak mengalir & tak tertahan": "the sound neither flows nor is held",
    "huruf yang mudah dan lancar diucapkan": "a letter that is easy and fluent to pronounce",
    "menyimpang dari ujung lidah": "deviating from the tip of the tongue",
    "dengung dari hidung": "a nasal sound",
    "suara tak tertahan penuh & tak mengalir penuh": "the sound is neither fully held nor fully flowing",
    "mengulang getaran": "repeating the vibration",
    "mendesis": "hissing"
  },

  sifatTheory: {
    en: {
      kinds: [
        { gloss: "permanent" },
        { gloss: "not permanent — a ruling of the letter that changes" }
      ],
      kindsNote: "The Lazimah characteristics of the letters are divided into 2: those that have opposites and those that do not.",
      opposing: [
        { bNote: "the remaining 18 letters" },
        { bNote: "the remaining 15",
          aGloss: "complete closure (plosive)", midGloss: "intermediate", bGloss: "flowing (continuant)" },
        { bNote: "the remaining 21" },
        { bNote: "the remaining 24" },
        { bNote: "the remaining 22",
          note: "This 5th pair is not in the poster; it was added from verification (Ibn al-Jazari). According to Fath Rabb al-Bariyyah, both are linguistic in nature and do not affect the sound." }
      ],
      nonOpposing: [
        { gloss: "hissing" },
        { gloss: "echoing" },
        { gloss: "soft" },
        { gloss: "deviating from the tip of the tongue" },
        { gloss: "repeating the vibration of the tongue" },
        { gloss: "spreading the air" },
        { gloss: "stretching from the edge of the tongue to its tip" },
        { gloss: "a nasal sound" }
      ],
      nonOpposingNote: "The classical count is 7 non-opposing characteristics (Jazariyyah). Ghunnah is not in this box of the poster, but it appears as a characteristic of Nun and Mim — it is recorded on the cards of both letters, as in the poster."
    }
  },

  lahn: {
    en: {
      jali: {
        title: "Clear Mistake",
        definition: "An error in pronouncing a word or a vowel that has a fatal consequence because it can change and damage the meaning.",
        ruling: "According to the consensus of the scholars of qira'ah, if it is done deliberately, its ruling is Haram.",
        example: "Saying قُلْ (qul), which means \"say!\", pronounced as كُلْ (kul), which means \"eat!\"."
      },
      khafi: {
        title: "Hidden Mistake",
        definition: "Such as leaving out ghunnah, shortening the madd, and an ikhfa that is thin or unclear.",
        ruling: "Its ruling is disputed among the scholars; some hold that it does not reach the level of sin because it does not change the meaning, while others (the stronger view according to some books) hold that it is also haram — in all cases it must be avoided.",
        rulingNote: "This wording is correction D2: the poster stated 'it does not reach the level of sin' as a certain fact, while its ruling is actually disputed."
      }
    }
  },

  intro: {
    en: {
      definition: "Makharij (مَخَارِجُ) is the plural of makhraj (مَخْرَجٌ), which means \"point of articulation\". Al-huruf (الحُرُوْفُ) is the plural of al-harfu (الحَرْفُ), which means letter. So, makharij al-huruf means the points from which the hijaiyyah letters come out, so that one letter can be distinguished from another. The makharij of the letters are grouped into 5 major groups as follows.",
      totalMakhrajNote: "There are 17 kinds of makharij of the letters",
      tujuan: [
        "Mispronouncing a letter, which changes the meaning. For example, pronouncing قُلْ (qul), which means \"say!\", as كُلْ (kul), which means \"eat!\".",
        "The similarity of the shapes of letter sounds, so that one letter cannot be distinguished from another. For example, the letter hamzah (ء) with 'ain (ع), and kaf (ك) with qaf (ق)."
      ]
    }
  },

  meta: {
    en: {
      sourceNote: "Content transcribed verbatim from the poster; 2 corrections applied (D1, D2) based on Shamela verification — see verification-report.md.",
      corrections: [
        "The 5th opposing pair, Idhlaq/Ishmat, was added to every letter card and to the theory box (the poster only has 4 pairs).",
        "The wording of the ruling on Lahn Khafi was changed from 'it does not reach the level of sin' (poster) to a statement that the scholars differ."
      ]
    }
  }
};

if (typeof module !== "undefined" && module.exports) module.exports = I18N;
