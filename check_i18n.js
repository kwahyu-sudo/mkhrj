#!/usr/bin/env node
// check_i18n.js — pastikan setiap string ID di data.js punya padanan EN di i18n.js.
// Aturan lookup sama seperti yang dipakai js/app.js (fallback ID bila hilang).
// Keluar non-zero bila ada yang hilang.
const D = require("./js/data.js");
const I = require("./js/i18n.js");
const missing = [];
const hit = (where, ok) => { if (!ok) missing.push(where); };

const E = I.makharj_en || null; // (tidak dipakai — penjaga typo)
const EN = I;

// --- ui: semua kunci id harus ada di en ---
Object.keys(I.ui.id).forEach(k => hit("ui." + k, k in I.ui.en));

// --- groups ---
D.groups.forEach(g => hit("groups." + g.id + ".meaning", !!(I.groups[g.id] && I.groups[g.id].en && I.groups[g.id].en.meaning)));

// --- makhraj ---
D.makhraj.forEach(m => {
  const e = (I.makhraj[m.id] || {}).en || {};
  hit("makhraj." + m.id + ".name", !!e.name);
  if (m.subName) hit("makhraj." + m.id + ".subName", !!e.subName);
  if (m.description) hit("makhraj." + m.id + ".description", !!e.description);
  if (m.note) hit("makhraj." + m.id + ".note", !!e.note);
});

// --- letters ---
D.letters.forEach(l => {
  const e = (I.letters[l.id] || {}).en;
  hit("letters." + l.id, !!e);
  if (e) {
    if (l.makhrajDesc) hit("letters." + l.id + ".makhrajDesc", !!e.makhrajDesc);
    if (l.note) hit("letters." + l.id + ".note", !!e.note);
  }
});

// --- gloss sifat (kunci = teks glos ID persis) ---
const glosses = new Set();
D.letters.forEach(l => (l.sifat || []).forEach(s => { if (s.gloss) glosses.add(s.gloss); }));
glosses.forEach(g => hit("gloss[" + JSON.stringify(g) + "]", g in I.gloss));

// --- sifatTheory ---
hit("sifatTheory.kinds[0].gloss", !!(I.sifatTheory.en.kinds[0] && I.sifatTheory.en.kinds[0].gloss));
hit("sifatTheory.kinds[1].gloss", !!(I.sifatTheory.en.kinds[1] && I.sifatTheory.en.kinds[1].gloss));
hit("sifatTheory.kindsNote", !!I.sifatTheory.en.kindsNote);
D.sifatTheory.opposing.forEach((p, i) => {
  const e = I.sifatTheory.en.opposing[i] || {};
  if (p.b && p.b.note) hit("sifatTheory.opposing[" + i + "].bNote", !!e.bNote);
  if (p.note) hit("sifatTheory.opposing[" + i + "].note", !!e.note);
});
D.sifatTheory.nonOpposing.forEach((n, i) => hit("sifatTheory.nonOpposing[" + i + "].gloss",
  !!(I.sifatTheory.en.nonOpposing[i] && I.sifatTheory.en.nonOpposing[i].gloss)));
hit("sifatTheory.nonOpposingNote", !!I.sifatTheory.en.nonOpposingNote);

// --- lahn ---
["jali", "khafi"].forEach(k => {
  ["title", "definition", "ruling"].forEach(f => hit("lahn." + k + "." + f, !!(I.lahn.en[k] && I.lahn.en[k][f])));
  if (D.lahn[k].example) hit("lahn." + k + ".example", !!(I.lahn.en[k] && I.lahn.en[k].example));
  if (D.lahn[k].rulingNote) hit("lahn." + k + ".rulingNote", !!(I.lahn.en[k] && I.lahn.en[k].rulingNote));
});

// --- intro ---
hit("intro.definition", !!I.intro.en.definition);
hit("intro.totalMakhrajNote", !!I.intro.en.totalMakhrajNote);
D.intro.tujuan.forEach((_, i) => hit("intro.tujuan[" + i + "]", !!(I.intro.en.tujuan[i])));

// --- meta ---
hit("meta.sourceNote", !!I.meta.en.sourceNote);
D.meta.corrections.forEach((_, i) => hit("meta.corrections[" + i + "]", !!(I.meta.en.corrections[i])));

// --- disclaimer + example ---
hit("disclaimer.id", !!I.disclaimer.id);
hit("disclaimer.en", !!I.disclaimer.en);
["qul", "kul"].forEach(w => hit("exampleWords." + w + ".meaning.en", !!(I.exampleWords[w] && I.exampleWords[w].meaning.en)));

console.log("gloss unik dicek:", glosses.size);
console.log("string dicek total (perkiraan):", "lihat daftar missing bila ada");
if (missing.length) {
  console.log("MISSING (" + missing.length + "):");
  missing.forEach(m => console.log("  -", m));
  process.exit(1);
} else {
  console.log("OK — semua string ID punya padanan EN.");
}
