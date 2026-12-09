"use strict";
/* ================= data + i18n ================= */
const D = MAKHRAJ_DATA;
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const makhrajById = id => D.makhraj.find(m => m.id === id);
const letterById = id => D.letters.find(l => l.id === id);
const letterBySlug = s => D.letters.find(l => l.slug === s);
const groupOfMakhraj = mid => D.groups.find(g => g.makhraj.includes(mid));
const lettersOfMakhraj = mid => D.letters.filter(l => l.makhraj === mid);
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const arWrap = s => esc(s).replace(/([\u0600-\u06FF\u064B-\u0652]+)/g, '<span class="ar" dir="rtl">$1</span>');
const scrollTo = el => el.scrollIntoView({behavior: RM ? "auto" : "smooth", block: "start"});
/* Warna kelompok (brief v2) — dipakai inline untuk kartu detail & hotspot. */
const GROUP_COLORS = {"al-jauf":"#A85B32","al-halq":"#5F6F42","al-lisan":"#D99A26","asy-syafatan":"#A96A5E","al-khaisyum":"#8A5A44"};
const GROUP_TINTS = {"al-jauf":"#F6E3D7","al-halq":"#E7EADF","al-lisan":"#F8EBCB","asy-syafatan":"#F3E2DD","al-khaisyum":"#EDE3DC"};
const SHORT = {
  id: {"al-jauf":"Jauf","al-halq":"Halq","al-lisan":"Lisan","asy-syafatan":"Bibir","al-khaisyum":"Hidung"},
  en: {"al-jauf":"Jauf","al-halq":"Halq","al-lisan":"Lisan","asy-syafatan":"Lips","al-khaisyum":"Nose"}
};

/* ---- bahasa: hanya preferensi UI yang disimpan (localStorage).
   TIDAK ada pencatatan progres apa pun (keputusan Iwan). ---- */
let LANG = "id";
try { const s = localStorage.getItem("makhraj-lang"); if (s === "en" || s === "id") LANG = s; } catch (e) {}
const U = k => (I18N.ui[LANG] && I18N.ui[LANG][k]) || I18N.ui.id[k] || "";
const pick = (enVal, idVal) => enVal !== undefined ? enVal : idVal;
const mEn = m => (I18N.makhraj[m.id] || {}).en || {};
const mName = m => LANG === "en" ? (mEn(m).name || m.name) : m.name;
const mSub = m => LANG === "en" ? pick(mEn(m).subName, m.subName) : m.subName;
const mDesc = m => LANG === "en" ? pick(mEn(m).description, m.description) : m.description;
const mNote = m => LANG === "en" ? pick(mEn(m).note, m.note) : m.note;
const lEn = l => (I18N.letters[l.id] || {}).en || {};
const lDesc = l => LANG === "en" ? pick(lEn(l).makhrajDesc, l.makhrajDesc) : l.makhrajDesc;
const lNote = l => LANG === "en" ? pick(lEn(l).note, l.note) : l.note;
const gMeaning = g => LANG === "en" ? ((I18N.groups[g.id] || {}).en || {}).meaning || g.meaning : g.meaning;
const glossOf = s => LANG === "en" ? (I18N.gloss[s.gloss] || s.gloss) : s.gloss;
const stEn = () => I18N.sifatTheory.en;
const lahnEn = k => (I18N.lahn.en[k] || {});
const introEn = () => I18N.intro.en;

/* ================= state ================= */
let currentLetter = null;   /* letter object, atau null bila detail makhraj-17 tampil */
let currentMakhraj = null;  /* id makhraj bila detail makhraj (17) tampil */
let currentFilter = "all";

/* ================= teks statis (ikut bahasa) ================= */
function renderChrome(){
  document.documentElement.lang = LANG;
  document.title = U("docTitle");
  const md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute("content", U("docDesc"));
  $("#skip-link").textContent = U("skip");
  $("#appbar-title").textContent = U("headerTitle");
  $("#peta-h").childNodes[0].nodeValue = U("mapHeading") + " ";
  $("#jalur-h").textContent = U("pathHeading");
  $("#kelompok-h").textContent = U("groupsHeading");
  $("#sifat-h").textContent = U("sifatHeading");
  $("#lahn-h").textContent = U("lahnHeading");
  $("#hero-tags").innerHTML =
    '<span class="tag">' + esc(U("tagMakhraj")) + '</span>' +
    '<span class="tag">' + esc(U("tagGroups")) + '</span>' +
    '<span class="tag">' + esc(U("tagLetters")) + '</span>';
  $("#map-hint").textContent = U("mapHint");
  $("#mobile-hint").textContent = U("mobileHint");
  $("#chips-label").textContent = U("chipsLabel");
  $("#path-hint").textContent = U("pathHint");
  $("#groups-hint").textContent = U("groupsHint");
  $("#lahn-hint").textContent = U("lahnHint");
  $("#intro-sum").textContent = U("introTitle");
  $("#tujuan-h").textContent = U("tujuanHeading");
  $("#anatomi-h").textContent = U("anatomyHeading");
  $("#anatomy-hint").textContent = U("anatomyHint");
  $("#filterbar").setAttribute("aria-label", U("filterLabel"));
  $$("#lang-toggle button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === LANG)));
  $("#lang-toggle").classList.toggle("is-en", LANG === "en");
}
function discHTML(){
  return '<span class="disc-label">' + esc(U("discLabel")) + '</span><p>' + esc(I18N.disclaimer[LANG]) + '</p>';
}

/* ================= intro ================= */
function renderIntro(){
  const def = LANG === "en" ? introEn().definition : D.intro.definition;
  const note = LANG === "en" ? introEn().totalMakhrajNote : D.intro.totalMakhrajNote;
  const tujuan = LANG === "en" ? introEn().tujuan : D.intro.tujuan;
  $("#intro-body").innerHTML = "<p>" + arWrap(def) + "</p>" +
    "<p><strong>" + esc(note) + ".</strong></p>";
  const w = I18N.exampleWords;
  const box = x => '<div class="ex-box"><span class="ar" dir="rtl">' + esc(x.arabic) + '</span><br>' +
    '<span class="lat-line">' + esc(x.lat) + ' — “' + esc(x.meaning[LANG]) + '”</span></div>';
  $("#intro-example").innerHTML = box(w.qul) + box(w.kul) +
    '<div class="ex-box" style="flex:2 1 220px;text-align:left"><b>' + esc(U("introExampleTitle")) + '</b><br>' +
    '<span class="muted">' + esc(U("introExampleNote")) + '</span></div>';
  $("#intro-tujuan").innerHTML = tujuan.map(t => "<li>" + arWrap(t) + "</li>").join("");
  $("#intro-disclaimer").innerHTML = discHTML();
}

/* ================= peta: filter + chip ================= */
function renderFilters(){
  const all = [{id:"all", name:U("filterAll")}].concat(D.groups.map(g => ({id:g.id, name:g.name})));
  $("#filterbar").innerHTML = all.map(g =>
    '<button class="fbtn" type="button" data-group="' + g.id + '" aria-pressed="' + (g.id === currentFilter) + '">' +
    '<span class="full">' + esc(g.name) + '</span><span class="short">' +
    esc(g.id === "all" ? U("filterAll") : SHORT[LANG][g.id]) + "</span></button>").join("");
  $$("#filterbar .fbtn").forEach(b => b.addEventListener("click", () => setFilter(b.dataset.group)));
}
function setFilter(gid){
  currentFilter = gid;
  $$("#filterbar .fbtn").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.group === gid)));
  $$("#mouth-map .hotspot").forEach(g => {
    const grp = groupOfMakhraj(+g.dataset.id).id;
    g.classList.toggle("dim", gid !== "all" && grp !== gid);
  });
  $$("#chips .chip").forEach(c => {
    const l = letterById(c.dataset.letter);
    const grp = groupOfMakhraj(l.makhraj).id;
    c.classList.toggle("dim", gid !== "all" && grp !== gid);
  });
}
function renderChips(){
  $("#chips").innerHTML = D.letters.map(l =>
    '<button class="chip" type="button" data-letter="' + l.id + '" aria-pressed="' + (currentLetter && currentLetter.id === l.id) + '">' +
    '<span class="ar" dir="rtl">' + esc(l.arabic) + "</span><small>" + esc(l.name) + "</small></button>").join("");
  $$("#chips .chip").forEach(c => c.addEventListener("click", () => selectLetter(c.dataset.letter)));
}

/* ================= detail huruf ================= */
function pillHTML(s){
  return '<span class="pill">' + esc(s.name) +
    (s.gloss ? " <small>" + esc(glossOf(s)) + "</small>" : "") +
    (s.addedByCorrection ? '<span class="d1" title="' + esc(U("d1Title")) + '">†</span>' : "") + "</span>";
}
function sifatPills(l){
  /* kartu kelompok: semua pil kecil; >6 pil tetap bisa dibuka (seperti v1) */
  if (!l.sifat || !l.sifat.length) return "";
  const MAX = 6;
  const all = l.sifat.map(pillHTML).join("");
  if (l.sifat.length <= MAX) return all;
  const first = l.sifat.slice(0, MAX).map(pillHTML).join("");
  const rest = l.sifat.slice(MAX).map(pillHTML).join("");
  return first +
    '<span class="pill pill-more" role="button" tabindex="0" data-more="1">' + esc(U("moreSifat").replace("{n}", l.sifat.length - MAX)) + '</span>' +
    '<span class="more-pills" hidden>' + rest + "</span>";
}
function setDetailGroup(gid){
  const d = $("#detail");
  d.setAttribute("data-group", gid);
  d.style.setProperty("--grp", GROUP_COLORS[gid]);
  d.style.setProperty("--grp-tint", GROUP_TINTS[gid]);
}
function renderDetail(l){
  const m = makhrajById(l.makhraj);
  const grp = groupOfMakhraj(l.makhraj);
  const desc = lDesc(l) || mDesc(m) || U("noDescFallback");
  const idx = D.letters.indexOf(l);
  const prev = D.letters[(idx - 1 + D.letters.length) % D.letters.length];
  const next = D.letters[(idx + 1) % D.letters.length];
  const hasD1 = (l.sifat || []).some(s => s.addedByCorrection);
  /* sifat penentu = sifat tak-berlawanan TERAKHIR di daftar (Qalqalah /
     Ghunnah / Shafir / Liin / Inhiraf / Takrir / Tafasyi / Istithalah —
     sifat yang tidak punya lawan dan paling khas). Bila huruf tidak punya
     satu pun, TIDAK ada sifat penentu: semua pil tampil seragam, tanpa
     label. Perhatian: sifat terakhir di daftar TIDAK selalu tak-berlawanan —
     Hamzah berakhiran Ishmat dan Fa berakhiran Idhlaq (tambahan D1),
     keduanya bukan sifat penentu. */
  const NON_OPP = ["Qalqalah", "Ghunnah", "Shafir", "Liin", "Inhiraf", "Takrir", "Tafasyi", "Istithalah"];
  let keyHTML = "", restHTML = "";
  if (l.sifat && l.sifat.length) {
    let keyPos = -1;
    l.sifat.forEach((s, i) => { if (NON_OPP.indexOf(s.name) >= 0) keyPos = i; });
    if (keyPos >= 0) {
      const key = l.sifat[keyPos];
      const rest = l.sifat.filter((_, i) => i !== keyPos);
      keyHTML = '<p class="key-label">' + esc(U("keySifatLabel")) + '</p><div class="pills">' +
        '<span class="pill key">' + esc(key.name) +
        (key.gloss ? " <small>" + esc(glossOf(key)) + "</small>" : "") +
        (key.addedByCorrection ? '<span class="d1" title="' + esc(U("d1Title")) + '">†</span>' : "") +
        "</span></div>";
      restHTML = rest.length ? '<div class="pills">' + rest.map(pillHTML).join("") + "</div>" : "";
    } else {
      restHTML = '<div class="pills">' + l.sifat.map(pillHTML).join("") + "</div>";
    }
  }
  setDetailGroup(grp.id);
  $("#detail").innerHTML =
    '<div class="big-ar ar" dir="rtl">' + esc(l.arabic) + "</div>" +
    "<h3>" + esc(l.name) + "</h3>" +
    '<p class="makhraj-name">' + esc(U("makhrajLabel") + " " + m.id + " — " + mName(m)) +
    (m.nameAr ? ' <span class="ar" dir="rtl">' + esc(m.nameAr) + "</span>" : "") + "<br>" +
    '<span class="muted">' + esc(U("groupLabel") + " " + grp.name + " (" + gMeaning(grp) + ")") + "</span></p>" +
    '<p class="desc">' + esc(desc) + "</p>" +
    keyHTML + restHTML +
    (lNote(l) ? '<div class="note">' + esc(lNote(l)) + "</div>" : "") +
    (hasD1 ? '<p class="footnote">' + esc(U("d1Footnote")) + "</p>" : "") +
    '<div class="pager">' +
    '<button class="btn ghost" type="button" id="prev-btn" aria-label="' + esc(U("prevLetter") + " " + prev.name) + '">← ' + esc(prev.name) + "</button>" +
    '<button class="btn ghost" type="button" id="next-btn" aria-label="' + esc(U("nextLetter") + " " + next.name) + '">' + esc(next.name) + " →</button>" +
    "</div>";
  $("#prev-btn").addEventListener("click", () => selectLetter(prev.id));
  $("#next-btn").addEventListener("click", () => selectLetter(next.id));
}

/* ================= seleksi ================= */
function syncSelection(){
  const mid = currentLetter ? currentLetter.makhraj : currentMakhraj;
  $$("#mouth-map .hotspot").forEach(g => g.classList.toggle("active", mid !== null && +g.dataset.id === mid));
  $$("#chips .chip").forEach(c => c.setAttribute("aria-pressed", String(!!currentLetter && c.dataset.letter === currentLetter.id)));
  $$(".lcard").forEach(c => c.classList.toggle("active", !!currentLetter && c.dataset.letter === currentLetter.id));
  $$("#path .path-row").forEach(r => r.classList.toggle("active", mid !== null && +r.dataset.makhraj === mid));
}
function selectLetter(id, opts){
  opts = opts || {};
  const l = letterById(id);
  if (!l) return;
  currentLetter = l;
  currentMakhraj = null;
  renderDetail(l);
  syncSelection();
  if (opts.pushHash !== false) {
    try { history.replaceState(null, "", "#" + l.slug); } catch (e) {}
  }
}
function renderMakhrajDetail(mid){
  const m = makhrajById(mid);
  const grp = groupOfMakhraj(mid);
  const letterBtns = (m.letters || []).map(id => {
    const l = letterById(id);
    return l ? '<button class="btn ghost" type="button" data-goto-letter="' + l.id + '" style="min-height:48px">' +
      '<span class="ar" dir="rtl">' + esc(l.arabic) + "</span>&nbsp;" + esc(l.name) + "</button>" : "";
  }).join("");
  setDetailGroup(grp.id);
  $("#detail").innerHTML =
    '<div class="big-ar ar" dir="rtl">' + esc(m.nameAr || "") + "</div>" +
    "<h3>" + esc(mName(m)) + "</h3>" +
    '<p class="makhraj-name">' + esc(U("makhrajLabel") + " " + m.id) +
    '<br><span class="muted">' + esc(U("groupLabel") + " " + grp.name + " (" + gMeaning(grp) + ")") + "</span></p>" +
    '<p class="desc">' + esc(mDesc(m) || "") + "</p>" +
    (mNote(m) ? '<div class="note">' + esc(mNote(m)) + "</div>" : "") +
    (letterBtns ? '<div class="pager">' + letterBtns + "</div>" : "");
  $$("#detail [data-goto-letter]").forEach(b => b.addEventListener("click", () => selectLetter(b.dataset.gotoLetter)));
  currentLetter = null;
  currentMakhraj = mid;
  syncSelection();
  try { history.replaceState(null, "", "#makhraj-" + mid); } catch (e) {}
}
function selectMakhraj(mid){
  const letters = lettersOfMakhraj(mid);
  if (!letters.length) { renderMakhrajDetail(mid); return; }
  if (currentLetter && currentLetter.makhraj === mid) {
    const i = letters.indexOf(currentLetter);
    selectLetter(letters[(i + 1) % letters.length].id);
  } else {
    selectLetter(letters[0].id);
  }
}

/* ================= jalur 17 makhraj ================= */
function renderPath(){
  $("#path").innerHTML = D.makhraj.map(m => {
    const grp = groupOfMakhraj(m.id);
    const first = lettersOfMakhraj(m.id)[0];
    return '<button class="path-row" type="button" data-makhraj="' + m.id + '" data-group="' + grp.id + '" aria-label="' +
      esc(U("makhrajLabel") + " " + m.id + " — " + mName(m)) + '">' +
      '<span class="pnode" aria-hidden="true">' + m.id + "</span>" +
      '<span class="plabel"><b>' + esc(mName(m)) + "</b><small>" + esc(grp.name) +
      (first ? " · " + esc(first.name) : "") + "</small></span></button>";
  }).join("");
  $$("#path .path-row").forEach(b => b.addEventListener("click", () => {
    selectMakhraj(+b.dataset.makhraj);
    scrollTo($("#peta"));
  }));
}

/* ================= kelompok ================= */
function renderGroups(){
  $("#groups").innerHTML = D.groups.map(g => {
    const letters = D.letters.filter(l => groupOfMakhraj(l.makhraj).id === g.id);
    const cards = letters.map(l => {
      const m = makhrajById(l.makhraj);
      const desc = lDesc(l) || mDesc(m) || "";
      return '<button class="lcard" type="button" data-letter="' + l.id + '">' +
        '<span class="top"><span class="ar" dir="rtl">' + esc(l.arabic) + "</span>" +
        '<span><span class="nm">' + esc(l.name) + "</span><br>" +
        '<span class="mk">' + esc(U("makhrajLabel") + " " + m.id + " — " + mName(m)) + "</span></span></span>" +
        (desc ? '<span class="desc">' + esc(desc) + "</span>" : "") +
        (l.sifat && l.sifat.length ? '<span class="pills">' + sifatPills(l) + "</span>" : "") +
        "</button>";
    }).join("");
    const mCards = letters.length ? "" : D.makhraj.filter(m => m.group === g.id).map(m => {
      const letterPills = (m.letters || []).map(id => {
        const l = letterById(id);
        return l ? '<span class="pill">' + '<span class="ar" dir="rtl">' + esc(l.arabic) + "</span>&nbsp;" + esc(l.name) + "</span>" : "";
      }).join("");
      return '<button class="lcard" type="button" data-makhraj="' + m.id + '">' +
        '<span class="top"><span class="ar" dir="rtl">' + esc(m.nameAr || "") + "</span>" +
        '<span><span class="nm">' + esc(mName(m)) + "</span><br>" +
        '<span class="mk">' + esc(U("makhrajLabel") + " " + m.id) + "</span></span></span>" +
        (mDesc(m) ? '<span class="desc">' + esc(mDesc(m)) + "</span>" : "") +
        (letterPills ? '<span class="pills">' + letterPills + "</span>" : "") +
        "</button>";
    }).join("");
    return '<div class="group-sec" id="kelompok-' + g.id + '" data-group="' + g.id + '">' +
      "<h3>" + esc(g.name) + ' <span class="ar" dir="rtl">' + esc(g.nameAr) + "</span></h3>" +
      '<p class="group-head"><span class="meaning">' + esc(gMeaning(g)) + "</span>" +
      '<button class="btn ghost to-map" type="button" data-group-jump="' + g.id + '" style="min-height:44px;padding:8px 16px">' + esc(U("toMap")) + "</button></p>" +
      '<div class="cards">' + (cards || mCards) + "</div></div>";
  }).join("");
  $$(".lcard").forEach(c => c.addEventListener("click", () => {
    if (c.dataset.letter) { selectLetter(c.dataset.letter); scrollTo($("#peta")); }
  }));
  $$(".lcard[data-makhraj]").forEach(c => c.addEventListener("click", () => {
    renderMakhrajDetail(+c.dataset.makhraj);
    scrollTo($("#peta"));
  }));
  $$("[data-group-jump]").forEach(b => b.addEventListener("click", () => {
    setFilter(b.dataset.groupJump);
    const first = D.letters.find(l => groupOfMakhraj(l.makhraj).id === b.dataset.groupJump);
    if (first) selectLetter(first.id);
    else { const m = D.makhraj.find(m => m.group === b.dataset.groupJump); if (m) renderMakhrajDetail(m.id); }
    scrollTo($("#peta"));
  }));
  $$("#groups [data-more]").forEach(b => {
    const toggle = () => {
      const card = b.closest(".lcard");
      const more = card.querySelector(".more-pills");
      const open = more.hidden;
      more.hidden = !open;
      const l = letterById(card.dataset.letter);
      b.textContent = open ? U("closeMore") : U("moreSifat").replace("{n}", l.sifat.length - 6);
    };
    b.addEventListener("click", e => { e.stopPropagation(); toggle(); });
    b.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); toggle(); } });
  });
}

/* ================= sifat ================= */
function renderSifat(){
  const st = D.sifatTheory;
  const en = stEn();
  const unit = U("lettersUnit");
  const duel = (p, i) => {
    const e = en.opposing[i] || {};
    const side = (x, note, gloss) => '<div class="side"><b>' + esc(x.name) + "</b>" +
      (gloss ? '<span class="cnt">' + esc(gloss) + "</span>" : "") +
      (x.letters ? '<span class="mn ar" dir="rtl">' + esc(x.letters) + "</span>" : "") +
      (x.count ? '<span class="cnt">' + x.count + " " + esc(unit) + "</span>" : "") +
      (note ? '<span class="cnt">' + esc(note) + "</span>" : "") + "</div>";
    const bNote = LANG === "en" ? (e.bNote || p.b.note) : p.b.note;
    const g = k => LANG === "en" ? (e[k] || "") : "";
    const mid = p.middle ? '<div class="side mid"><b>' + esc(p.middle.name) + "</b>" +
      (g("midGloss") ? '<span class="cnt">' + esc(g("midGloss")) + "</span>" : "") +
      (p.middle.letters ? '<span class="mn ar" dir="rtl">' + esc(p.middle.letters) + "</span>" : "") +
      (p.middle.count ? '<span class="cnt">' + p.middle.count + " " + esc(unit) + "</span>" : "") + "</div><span class=\"vs\">×</span>" : "";
    return '<div class="card duel"><h3>' + esc(p.a.name) + " × " + esc(p.b.name) + "</h3>" +
      '<div class="vs-row">' + side(p.a, null, g("aGloss")) + '<span class="vs">×</span>' + mid + side(p.b, bNote, g("bGloss")) + "</div>" +
      (p.addedByCorrection ? '<p class="footnote">† ' + esc(LANG === "en" ? (e.note || p.note || "") : (p.note || "")) + "</p>" : "") +
      "</div>";
  };
  const nonOpp = st.nonOpposing.map((n, i) =>
    '<div class="nop"><b>' + esc(n.name) + "</b><span>" + esc(LANG === "en" ? (en.nonOpposing[i].gloss || n.gloss) : n.gloss) + " — " +
    '<span class="ar" dir="rtl">' + esc(n.letters) + "</span></span></div>").join("");
  const ghunnah = '<div class="nop"><b>Ghunnah</b><span>' + esc(glossOf({gloss: "dengung dari hidung"})) + " — " +
    '<span class="ar" dir="rtl">ن م</span></span></div>';
  const kinds = st.kinds.map((k, i) => "<b>" + esc(k.name) + "</b> (" + esc(LANG === "en" ? (en.kinds[i].gloss || k.gloss) : k.gloss) + ")").join(" " + (LANG === "en" ? "and" : "dan") + " ");
  $("#sifat-body").innerHTML =
    '<p class="kinds">' + esc(LANG === "en" ? "The characteristics of the letters are divided into two:" : "Sifat huruf terbagi dua:") + " " + kinds + ". " +
    esc(LANG === "en" ? en.kindsNote : st.kindsNote) + "</p>" +
    '<h3 style="font-family:inherit;font-size:1.05rem">' + esc(U("oppHeading")) + "</h3>" +
    '<div class="duels">' + st.opposing.map(duel).join("") + "</div>" +
    '<h3 style="font-family:inherit;font-size:1.05rem;margin-top:20px">' + esc(U("nonOppHeading")) + "</h3>" +
    '<div class="nonopp">' + nonOpp + ghunnah + "</div>" +
    '<p class="footnote">' + esc(LANG === "en" ? en.nonOpposingNote : st.nonOpposingNote) + "</p>";
}

/* ================= lahn + footer ================= */
function renderLahn(){
  const L = D.lahn;
  const E = lahnEn;
  const part = (key, cls) => {
    const x = L[key];
    const e = E(key);
    const get = f => LANG === "en" ? (e[f] || x[f]) : x[f];
    return '<div class="card ' + cls + '"><h3>' + esc(get("title")) +
      '<span class="ar" dir="rtl">' + esc(x.arabic) + "</span></h3>" +
      "<p>" + arWrap(get("definition")) + "</p>" +
      "<p><b>" + arWrap(get("ruling")) + "</b></p>" +
      (x.example ? "<p class=\"muted\">" + esc(U("example")) + arWrap(get("example")) + "</p>" : "") +
      (x.rulingNote ? '<p class="footnote">' + esc(get("rulingNote")) + "</p>" : "") + "</div>";
  };
  $("#lahn-body").innerHTML = part("jali", "lahn-jali") + part("khafi", "lahn-khafi");
}
function renderFooter(){
  const s = D.meta.source;
  const c = D.meta.corrections;
  const note = LANG === "en" ? I18N.meta.en.sourceNote : s.note;
  const whats = c.map((x, i) => "<b>" + x.id + ":</b> " + esc(LANG === "en" ? (I18N.meta.en.corrections[i] || x.what) : x.what));
  $("#footer-body").innerHTML =
    "<p><b>" + esc(U("footerSource")) + "</b> " + (LANG === "en" ? "poster" : "poster") + " “" + esc(s.poster) + "” " +
    (LANG === "en" ? "by" : "oleh") + " " + esc(s.author) + " — " + esc(s.account) +
    " (" + s.pages + " " + (LANG === "en" ? "pages" : "halaman") + "). " + esc(note) + "</p>" +
    "<p><b>" + esc(U("footerCorrections")) + "</b> " + whats.join(" ") + "</p>" +
    "<p>" + esc(U("footerDiagram")) + "</p>";
  $("#footer-disclaimer").innerHTML = discHTML();
}

/* ================= interaksi peta ================= */
function wireMap(){
  const svg = $("#mouth-map");
  if (!svg) return;
  $$("#mouth-map .hotspot").forEach(g => {
    const grp = groupOfMakhraj(+g.dataset.id).id;
    g.dataset.group = grp;
    g.style.setProperty("--grp", GROUP_COLORS[grp]);
    g.style.setProperty("--grp-tint", GROUP_TINTS[grp]);
    g.addEventListener("click", () => selectMakhraj(+g.dataset.id));
    g.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectMakhraj(+g.dataset.id); }
    });
  });
  svg.addEventListener("click", e => {
    if (e.target.closest(".hotspot")) return;
    const dots = $$("#mouth-map .hs-dot");
    let best = null, bestD = 48;
    dots.forEach(d => {
      const r = d.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      if (dist < bestD) { bestD = dist; best = d; }
    });
    if (best) {
      const g = best.closest(".hotspot");
      if (g) selectMakhraj(+g.dataset.id);
    }
  });
  $("#peta").addEventListener("keydown", e => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    if (!currentLetter) return;
    const idx = D.letters.indexOf(currentLetter);
    const d = e.key === "ArrowLeft" ? -1 : 1;
    selectLetter(D.letters[(idx + d + D.letters.length) % D.letters.length].id);
    e.preventDefault();
  });
}

/* ================= figure anatomi aliran udara =================
   Mirror Peta Mulut: klik bagian → wilayah menyala warna kelompoknya,
   panel mini tampil. Paru-paru bukan kelompok: panelnya hanya penjelasan
   aliran, tanpa tautan kelompok. */
let currentAnatomy = null;
const aEn = p => (I18N.anatomy.parts[p.id] || {}).en || {};
const partLabel = p => LANG === "en" ? (aEn(p).label || p.label) : p.label;
const partNote = p => LANG === "en" ? (aEn(p).note || p.note) : p.note;
function partSub(p){
  if (p.group) { const g = D.groups.find(x => x.id === p.group); return g ? g.nameAr : ""; }
  return LANG === "en" ? (aEn(p).sub || p.sub) : p.sub;
}
function renderAnatomyDetail(pid){
  const d = $("#anatomy-detail"); if (!d) return;
  const part = pid ? D.anatomy.parts.find(p => p.id === pid) : null;
  if (!part){
    d.removeAttribute("data-group");
    d.innerHTML = "<p>" + esc(U("anatomyDefault")) + "</p>";
    return;
  }
  const g = part.group ? D.groups.find(x => x.id === part.group) : null;
  if (!g){
    d.removeAttribute("data-group");
    d.style.setProperty("--grp", "#D99A26"); d.style.setProperty("--grp-tint", "#F8EBCB");
    d.innerHTML = "<h3>" + esc(partLabel(part)) + "</h3>" +
      '<p class="desc">' + esc(partNote(part)) + "</p>";
    return;
  }
  const letters = D.letters.filter(l => groupOfMakhraj(l.makhraj).id === g.id);
  const pills = letters.map(l =>
    '<span class="pill"><span class="ar" dir="rtl">' + esc(l.arabic) + "</span>&nbsp;" + esc(l.name) + "</span>").join("");
  const ms = D.makhraj.filter(m => m.group === g.id);
  const desc = ms.length === 1 ? (ms[0].description || "") : "";
  d.setAttribute("data-group", g.id);
  d.style.setProperty("--grp", GROUP_COLORS[g.id]); d.style.setProperty("--grp-tint", GROUP_TINTS[g.id]);
  d.innerHTML = "<h3>" + esc(g.name) + ' <span class="ar" dir="rtl">' + esc(g.nameAr) + "</span></h3>" +
    '<p class="makhraj-name">' + esc(gMeaning(g)) + "</p>" +
    (desc ? '<p class="desc">' + esc(desc) + "</p>" : "") +
    '<p class="key-label">' + esc(U("anatomyLetters")) + "</p>" +
    '<div class="pills">' + pills + "</div>" +
    '<div class="pager"><a class="btn ghost" href="#kelompok-' + g.id + '">' + esc(U("anatomyToGroup")) + "</a></div>";
}
function syncAnatomySelection(){
  const svg = $("#anatomy-map"); if (!svg) return;
  $$("#anatomy-map .anat-part").forEach(el => {
    const on = el.dataset.part === currentAnatomy;
    el.classList.toggle("active", on);
    el.classList.toggle("dim", !!currentAnatomy && !on);
    el.setAttribute("aria-pressed", String(on));
  });
}
function selectAnatomyPart(pid){
  currentAnatomy = currentAnatomy === pid ? null : pid;
  syncAnatomySelection();
  renderAnatomyDetail(currentAnatomy);
}
function syncAnatomyLabels(){
  const svg = $("#anatomy-map"); if (!svg) return;
  D.anatomy.parts.forEach(p => {
    const name = svg.querySelector('.anat-label-name[data-part="' + p.id + '"]');
    if (name) name.textContent = partLabel(p);
    const sub = svg.querySelector('.anat-label-sub[data-part="' + p.id + '"]');
    if (sub) sub.textContent = partSub(p);
    const grp = svg.querySelector('.anat-part[data-part="' + p.id + '"]');
    if (grp) grp.setAttribute("aria-label", partLabel(p) + (p.group ? " — " + (D.groups.find(x => x.id === p.group) || {}).nameAr : ""));
  });
}
function wireAnatomy(){
  const svg = $("#anatomy-map"); if (!svg) return;
  $$("#anatomy-map .anat-part").forEach(el => {
    const p = D.anatomy.parts.find(x => x.id === el.dataset.part); if (!p) return;
    el.style.setProperty("--grp", p.group ? GROUP_COLORS[p.group] : "#D99A26");
    el.style.setProperty("--grp-tint", p.group ? GROUP_TINTS[p.group] : "#F8EBCB");
    el.addEventListener("click", () => selectAnatomyPart(el.dataset.part));
    el.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectAnatomyPart(el.dataset.part); }
    });
  });
  syncAnatomyLabels();
  syncAnatomySelection();
}

/* ================= bahasa ================= */
function setLang(lang){
  if (lang !== "id" && lang !== "en") return;
  if (lang === LANG) return;
  const y = window.scrollY;
  LANG = lang;
  try { localStorage.setItem("makhraj-lang", lang); } catch (e) {}
  renderAll();
  window.scrollTo(0, y);
}
function renderAll(){
  renderChrome();
  renderIntro();
  renderFilters();
  renderChips();
  renderPath();
  renderGroups();
  renderSifat();
  renderLahn();
  renderFooter();
  /* detail di-render ulang dari state agar ikut bahasa */
  if (currentLetter) renderDetail(currentLetter);
  else if (currentMakhraj) renderMakhrajDetail(currentMakhraj);
  renderAnatomyDetail(currentAnatomy);
  syncAnatomyLabels();
  syncSelection();
}

/* ================= boot ================= */
$$("#lang-toggle button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
renderAll();

async function boot() {
  const mapBox = $("#map-box");
  try {
    const res = await fetch("assets/mouth.svg");
    if (!res.ok) throw new Error("HTTP " + res.status);
    let svg = await res.text();
    svg = svg.replace(/^\uFEFF?\s*<\?xml[\s\S]*?\?>\s*/i, "");
    mapBox.innerHTML = svg;
    const root = mapBox.querySelector("svg");
    if (root) root.id = "mouth-map";
    wireMap();
  } catch (e) {
    mapBox.textContent = "Peta makhraj tidak dapat dimuatkan. / The makhraj map could not be loaded.";
  }

  const anatomyBox = $("#anatomy-box");
  try {
    const res = await fetch("assets/anatomy.svg");
    if (!res.ok) throw new Error("HTTP " + res.status);
    let svg = await res.text();
    svg = svg.replace(/^\uFEFF?\s*<\?xml[\s\S]*?\?>\s*/i, "");
    anatomyBox.innerHTML = svg;
    const root = anatomyBox.querySelector("svg");
    if (root) root.id = "anatomy-map";
    wireAnatomy();
  } catch (e) {
    anatomyBox.textContent = "Figure anatomi tidak dapat dimuatkan. / The anatomy figure could not be loaded.";
  }

  if (window.matchMedia("(min-width:720px)").matches) { try { $("#intro").open = true; } catch (e) {} }
  (function initFromHash(){
    const h = (location.hash || "").replace(/^#/, "");
    const mm = h.match(/^makhraj-(\d+)$/);
    if (mm) { renderMakhrajDetail(+mm[1]); return; }
    const l = h ? letterBySlug(h) : null;
    selectLetter(l ? l.id : "qaf", {pushHash: false});
    if (!l && h) { try { history.replaceState(null, "", "#huruf-qaf"); } catch (e) {} }
  })();
  window.addEventListener("hashchange", () => {
    const h = (location.hash || "").replace(/^#/, "");
    const mm = h.match(/^makhraj-(\d+)$/);
    if (mm) { renderMakhrajDetail(+mm[1]); return; }
    const l = h ? letterBySlug(h) : null;
    if (l && (!currentLetter || currentLetter.id !== l.id)) selectLetter(l.id, {pushHash: false});
  });
}

boot();
