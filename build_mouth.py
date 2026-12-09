#!/usr/bin/env python3
"""Build mouth.svg (trace VTracer + 17 hotspot) dan mouth-preview.html.

Trace: trace-ba2-earth.svg dipakai UTUH (path + warna tidak diubah),
hanya dibungkus <g id="trace"> dan diberi viewBox="0 0 792 1001".
Koordinat hotspot diukur dari trace-ba2-earth-render.png
(1 unit viewBox = 1 px crop; render 1:1 di kiri atas).
"""
import re
from pathlib import Path

W = Path("/home/hatch/workspace/makhraj-web")

# ---------------------------------------------------------------- trace
trace = (W / "trace-ba2-earth.svg").read_text(encoding="utf-8")
m = re.search(r"<svg[^>]*>(.*)</svg>\s*$", trace, re.DOTALL)
assert m, "tidak ketemu isi <svg> trace"
trace_inner = m.group(1).strip()
assert trace_inner.count("<path") == 1236, trace_inner.count("<path")
# pastikan tidak ada warna di luar palet 9
fills = sorted(set(re.findall(r'fill="(#[0-9A-Fa-f]{6})"', trace_inner)))
PALETTE = ["#FDF9F0", "#EFCB9E", "#E8C39A", "#C96F5A", "#B98A68",
           "#8A5A44", "#D9B48F", "#2E2118", "#5C3D2E"]
assert fills == sorted(PALETTE), fills

# ---------------------------------------------------------------- hotspot
# (n, nama, arab, huruf_ar, anchor(x,y)|None, circle(x,y))
# anchor = titik kecil di anatomi (r=5) + garis penunjuk ke lingkaran bernomor.
# Tanpa anchor = lingkaran bernomor langsung di anatomi.
HOTSPOTS = [
    (1,  "Al-Jauf", "الْجَوْفُ", "ا و ي", (540, 445), (540, 32)),
    (2,  "Tenggorokan Bawah", "أَقْصَى الْحَلْقِ", "ء ه", None, (745, 915)),
    (3,  "Tenggorokan Tengah", "وَسَطُ الْحَلْقِ", "ع ح", None, (778, 662)),
    (4,  "Tenggorokan Atas", "أَدْنَى الْحَلْقِ", "غ خ", None, (765, 495)),
    (5,  "Qaf", "ق", "ق", None, (660, 418)),
    (6,  "Kaf", "ك", "ك", None, (600, 398)),
    (7,  "Tengah Lidah", "وَسَطُ اللِّسَانِ", "ج ش ي", None, (495, 497)),
    (8,  "Tepi Lidah (Dhod)", "حَافَّةُ اللِّسَانِ", "ض", None, (580, 498)),
    (9,  "Lam", "ل", "ل", (352, 485), (70, 410)),
    (10, "Nun", "ن", "ن", (355, 498), (70, 560)),
    (11, "Ra'", "ر", "ر", (368, 495), (70, 460)),
    (12, "Tha / Dal / Ta", "ط د ت", "ط د ت", (340, 465), (70, 360)),
    (13, "Shad / Sin / Zay", "ص س ز", "ص س ز", (338, 542), (150, 700)),
    (14, "Zha / Dza / Tsa", "ظ ذ ث", "ظ ذ ث", (338, 497), (70, 510)),
    (15, "Fa", "ف", "ف", (332, 508), (150, 650)),
    (16, "Ba / Mim / Wau", "ب م و", "ب م و", (270, 528), (150, 600)),
    (17, "Al-Khaisyum", "الْخَيْشُوْمُ", "ن م", None, (385, 375)),
]

def hotspot_svg(n, name, arab, letters, anchor, circle):
    cx, cy = circle
    label = f"{n} — {name} ({letters})"
    parts = [f'    <g class="hotspot" data-id="{n}" role="button" tabindex="0" aria-label="{label}">']
    parts.append(f'      <title>{label}</title>')
    if anchor is not None:
        ax, ay = anchor
        parts.append(f'      <line class="leader" x1="{cx}" y1="{cy}" x2="{ax}" y2="{ay}"/>')
        parts.append(f'      <circle class="hs-point" cx="{ax}" cy="{ay}" r="5"/>')
    parts.append(f'      <circle class="hs-touch" cx="{cx}" cy="{cy}" r="22"/>')
    parts.append(f'      <circle class="hs-dot" cx="{cx}" cy="{cy}" r="13"/>')
    parts.append(f'      <text class="num" x="{cx}" y="{cy}">{n}</text>')
    parts.append('    </g>')
    return "\n".join(parts)

hotspot_block = "\n".join(
    hotspot_svg(n, name, arab, letters, anchor, circle)
    for n, name, arab, letters, anchor, circle in HOTSPOTS
)

SVG_STYLE = """  <style>
    .num { font-family: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif; font-size: 13px; font-weight: 700; fill: #2E2118; text-anchor: middle; dominant-baseline: central; }
    .leader { stroke: #7A6A5B; stroke-width: 1.5; fill: none; }
    .hs-dot { fill: #FDF9F0; stroke: #A85B32; stroke-width: 1.5; }
    .hs-point { fill: #A85B32; stroke: #2E2118; stroke-width: 1; }
    .hs-touch { fill: #D99A26; fill-opacity: 0; pointer-events: all; }
    .hotspot { cursor: pointer; }
    .hotspot.active .hs-dot { fill: #D99A26; stroke-width: 2.5; }
    .hotspot.active .hs-point { fill: #D99A26; }
    .hotspot:focus { outline: none; }
    .hotspot:focus-visible .hs-dot { stroke: #D99A26; stroke-width: 3; }
    .hotspot:focus-visible .hs-point { stroke: #D99A26; stroke-width: 2; }
  </style>"""

mouth_svg = f"""<?xml version="1.0" encoding="UTF-8"?>
<!-- Diagram: trace VTracer dari poster "Belajar Makhraj Huruf" hal. 12 kartu Ba
     (lihat trace-recipe.md). Path + warna trace TIDAK diubah. viewBox 792x1001,
     1 unit = 1 px crop. Hotspot 17 makhraj diukur dari trace-ba2-earth-render.png. -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 792 1001" role="img" aria-labelledby="mkh-title mkh-desc">
  <title id="mkh-title">Penampang sagital mulut — 17 makhraj</title>
  <desc id="mkh-desc">Penampang kepala dan mulut dilihat dari samping (menghadap kiri): hidung, rongga hidung, langit-langit, lidah, gigi, bibir, dan tenggorokan, dengan 17 titik makhraj bernomor.</desc>
{SVG_STYLE}

  <!-- ============ TRACE (VTracer, utuh — jangan ubah) ============ -->
  <g id="trace">
{trace_inner}
  </g>

  <!-- ============ HOTSPOT 17 MAKHRAJ ============ -->
  <g id="hotspots">
{hotspot_block}
  </g>
</svg>
"""
(W / "mouth.svg").write_text(mouth_svg, encoding="utf-8")
print("mouth.svg:", len(mouth_svg), "bytes;",
      "trace paths:", trace_inner.count("<path"),
      "hotspots:", len(HOTSPOTS))

# ---------------------------------------------------------------- preview
# Legend: (n, nama, huruf_ar, artikulasi) — konsisten dengan data.js.
LEGEND = [
    (1, "Al-Jauf", "ا و ي", "Rongga mulut &amp; tenggorokan (udara bebas) — huruf mad"),
    (2, "Tenggorokan Bawah", "ء ه", "Tenggorokan bagian bawah, dekat pita suara"),
    (3, "Tenggorokan Tengah", "ع ح", "Tenggorokan bagian tengah"),
    (4, "Tenggorokan Atas", "غ خ", "Tenggorokan bagian atas, di bawah langit-langit lunak"),
    (5, "Qaf", "ق", "Pangkal lidah menempel langit-langit lunak"),
    (6, "Kaf", "ك", "Pangkal lidah menempel sambungan langit-langit keras–lunak"),
    (7, "Tengah Lidah", "ج ش ي", "Tengah lidah menempel langit-langit keras"),
    (8, "Tepi Lidah", "ض", "Tepi lidah menempel gigi geraham atas"),
    (9, "Lam", "ل", "Ujung lidah menempel gusi gigi seri atas"),
    (10, "Nun", "ن", "Ujung lidah menempel gusi gigi seri atas (sedikit di bawah Lam)"),
    (11, "Ra'", "ر", "Ujung lidah menempel gusi, sedikit ke belakang dari Nun"),
    (12, "Tha / Dal / Ta", "ط د ت", "Ujung lidah menempel pangkal gigi seri atas"),
    (13, "Shad / Sin / Zay", "ص س ز", "Ujung lidah di gigi seri bawah"),
    (14, "Zha / Dza / Tsa", "ظ ذ ث", "Punggung ujung lidah menempel ujung gigi seri atas"),
    (15, "Fa", "ف", "Bibir bawah bagian dalam menempel ujung gigi seri atas"),
    (16, "Ba / Mim / Wau", "ب م و", "Kedua bibir bertemu"),
    (17, "Al-Khaisyum", "ن م", "Rongga hidung — tempat ghunnah (Nun &amp; Mim)"),
]
rows = "\n".join(
    f'      <tr data-n="{n}"><td class="pv-n">{n}</td><td>{name}</td>'
    f'<td class="pv-ar">{ar}</td><td>{desc}</td></tr>'
    for n, name, ar, desc in LEGEND
)

# mouth.svg tanpa deklarasi XML (di-inline ke HTML).
svg_inline = mouth_svg.split("\n", 1)[1]  # buang baris <?xml ...?>

preview = f"""<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Preview Diagram Makhraj — 17 Titik (trace)</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Amiri+Quran&family=Fraunces:wght@600;700&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" rel="stylesheet">
<style>
  :root {{ --bg:#F4EDE1; --surface:#FDF9F0; --ink:#2E2118; --muted:#7A6A5B; --accent:#A85B32; --olive:#5F6F42; --gold:#D99A26; --line:#E0D3BD; }}
  * {{ box-sizing: border-box; }}
  body {{ margin:0; background:var(--bg); color:var(--ink); font-family:"Plus Jakarta Sans",system-ui,sans-serif; line-height:1.55; }}
  .pv-wrap {{ max-width:960px; margin:0 auto; padding:20px 16px 48px; }}
  h1 {{ font-family:Fraunces,serif; font-size:26px; line-height:1.2; margin:6px 0 4px; }}
  .pv-sub {{ color:var(--muted); margin:0 0 16px; font-size:14px; }}
  .pv-card {{ background:var(--surface); border:1px solid var(--line); border-radius:16px; padding:12px; }}
  .pv-diagram svg {{ width:100%; height:auto; display:block; }}
  .hotspot {{ cursor:pointer; }}
  .hotspot.active .hs-dot {{ fill:var(--gold); stroke-width:2.5; }}
  .hotspot.active .hs-point {{ fill:var(--gold); }}
  .hotspot:focus {{ outline:none; }}
  .hotspot:focus-visible .hs-dot {{ stroke:var(--gold); stroke-width:3; }}
  .hotspot:focus-visible .hs-point {{ stroke:var(--gold); stroke-width:2; }}
  .pv-caption {{ margin-top:12px; border-top:1px solid var(--line); padding-top:12px; min-height:64px; }}
  .pv-caption .pv-cap-num {{ display:inline-block; background:var(--accent); color:#fff; border-radius:999px; min-width:28px; height:28px; line-height:28px; text-align:center; font-weight:700; margin-right:8px; }}
  .pv-caption .pv-cap-name {{ font-weight:700; font-size:17px; }}
  .pv-caption .pv-cap-ar {{ font-family:"Amiri Quran",serif; font-size:20px; margin-left:8px; }}
  .pv-caption p {{ margin:6px 0 0; color:var(--muted); font-size:14px; }}
  h2 {{ font-family:Fraunces,serif; font-size:20px; margin:28px 0 10px; }}
  .pv-legend {{ width:100%; border-collapse:collapse; background:var(--surface); border:1px solid var(--line); border-radius:12px; overflow:hidden; font-size:14px; }}
  .pv-legend th, .pv-legend td {{ text-align:left; padding:8px 10px; border-bottom:1px solid var(--line); vertical-align:top; }}
  .pv-legend th {{ background:#EFE6D2; font-size:12px; text-transform:uppercase; letter-spacing:.04em; color:var(--muted); }}
  .pv-legend tr:last-child td {{ border-bottom:0; }}
  .pv-legend tbody tr {{ cursor:pointer; }}
  .pv-legend tbody tr:hover, .pv-legend tbody tr.active {{ background:#F7ECD4; }}
  .pv-n {{ font-weight:700; color:var(--accent); white-space:nowrap; }}
  .pv-ar {{ font-family:"Amiri Quran",serif; font-size:19px; white-space:nowrap; }}
  .pv-notes {{ background:var(--surface); border:1px solid var(--line); border-radius:12px; padding:14px 16px; font-size:14px; }}
  .pv-notes li {{ margin-bottom:8px; }}
  .pv-notes code {{ background:#EFE6D2; padding:1px 5px; border-radius:5px; font-size:12px; }}
  .pv-badge {{ display:inline-block; background:var(--olive); color:#fff; font-size:12px; font-weight:700; border-radius:999px; padding:2px 10px; }}
</style>
</head>
<body>
<div class="pv-wrap">
  <span class="pv-badge">PREVIEW — cek mata dulu</span>
  <h1>Peta Makhraj — Penampang Mulut</h1>
  <p class="pv-sub">17 titik makhraj pada penampang sagital kepala (menghadap kiri). Ketuk / klik titik bernomor, atau baris di daftar, untuk melihat namanya. Titik aktif berwarna <b style="color:var(--gold)">emas</b>. Diagram ini hasil trace poster (bukan gambar tangan).</p>

  <div class="pv-card">
    <div class="pv-diagram">{svg_inline}</div>
    <div class="pv-caption" id="caption">
      <span class="pv-cap-num">?</span><span class="pv-cap-name">Pilih salah satu titik (1–17)</span>
      <p>Diagram ini dicek terhadap poster “Belajar Makhraj Huruf” (13 halaman). Lihat catatan di bawah untuk cara penentuan posisi dan hal yang masih ragu.</p>
    </div>
  </div>

  <h2>Daftar 17 Makhraj</h2>
  <table class="pv-legend" id="legend">
    <thead><tr><th>No</th><th>Makhraj</th><th>Huruf</th><th>Titik artikulasi</th></tr></thead>
    <tbody>
{rows}
    </tbody>
  </table>

  <h2>Catatan — cara posisi ditentukan &amp; yang masih ragu</h2>
  <div class="pv-notes">
    <ul>
      <li><b>Diagram = trace VTracer dari poster</b> (“Belajar Makhraj Huruf”, hal. 12 kartu Ba @300 dpi), di-recolor ke palet earth tone 9 warna (lihat <code>trace-recipe.md</code>). Bentuknya jiplakan referensi — hidung, bibir, dagu, lidah, langit-langit, gigi, tenggorokan semua kebaca. Bukan gambar tangan.</li>
      <li><b>Sumber posisi:</b> diukur dari render trace (<code>trace-ba2-earth-render.png</code>, 1 unit viewBox = 1 px crop) lewat grid + sampel warna per piksel — bukan memakai koordinat v1/v2 (viewBox/geometrinya beda). Contoh yang dicek piksel: gigi seri atas (putih, x 315–350, y 460–500), gigi seri bawah (x 323–359, y 550–570), rongga hidung (#D9B48F, x 300–540, y 330–420), rongga mulut (#C96F5A, x 380–700, y 420–470), saluran tenggorokan gelap (#2E2118).</li>
      <li><b>Lidah digambar istirahat</b> (ujung dekat gigi bawah). Titik 9–14 menandai tempat ujung lidah <i>pergi</i> (gusi/gigi), bukan posisi istirahatnya — konvensi yang sama dengan poster.</li>
      <li><b>Ragu 1 — Dhod (8):</b> kontak tepi lidah dengan geraham atas adalah kontak samping; dalam tampak sagital 2D ini diproyeksikan ke badan lidah. Lingkarannya duduk di punggung lidah tepat di bawah baris geraham, bukan tampak samping yang sebenarnya.</li>
      <li><b>Ragu 2 — gugus depan (9–16):</b> delapan titik berkumpul di sekitar gigi seri &amp; bibir, jadi dipakai titik kecil (r=5) di anatomi + garis penunjuk ke lingkaran bernomor di strip kiri (dua kolom, x=70 dan x=150). Garis penunjuk 10 nyaris menyentuh titik jangkar 16 (jarak ~6 px di x≈270) — dicek tidak bersilangan, tapi rapat.</li>
      <li><b>Ragu 3 — Al-Jauf (1):</b> rongganya tipis, jadi titiknya di dalam rongga dan nomornya di strip atas dengan garis penunjuk panjang yang melintasi dahi + rongga hidung.</li>
      <li><b>Ragu 4 — Tenggorokan Tengah (3):</b> saluran tenggorokan di tengah menyempit (lidah menutupi sebagian), jadi titiknya duduk di strip gelap tipis di tepi kanan (x=778, tepi viewBox 792). Lingkaran sentuh r=22 sedikit terpotong tepi kanan.</li>
      <li><b>Sentuhan di HP:</b> lingkaran sentuh tak terlihat berjejari 22 unit (= 44 px bila SVG tampil selebar 792 px). Di layar HP yang lebih sempit, target tampil mengecil — tahap halaman nanti harus memastikan ukuran tampil yang cukup (mis. lebar tampil minimum + geser, atau hit-test titik terdekat dengan radius 44 px layar).</li>
    </ul>
  </div>
</div>
<script>
  const rows = {{}};
  document.querySelectorAll('#legend tbody tr').forEach(tr => {{ rows[tr.dataset.n] = tr; }});
  const caption = document.getElementById('caption');
  function activate(n) {{
    document.querySelectorAll('.hotspot').forEach(g => g.classList.toggle('active', g.dataset.id === n));
    document.querySelectorAll('#legend tbody tr').forEach(tr => tr.classList.toggle('active', tr.dataset.n === n));
    const tr = rows[n];
    if (tr) {{
      const cells = tr.querySelectorAll('td');
      caption.innerHTML = '<span class="pv-cap-num">' + n + '</span><span class="pv-cap-name">' + cells[1].textContent + '</span><span class="pv-cap-ar">' + cells[2].textContent + '</span><p>' + cells[3].textContent + '</p>';
    }}
  }}
  document.querySelectorAll('.hotspot').forEach(g => {{
    g.addEventListener('click', () => activate(g.dataset.id));
    g.addEventListener('keydown', e => {{ if (e.key === 'Enter' || e.key === ' ') {{ e.preventDefault(); activate(g.dataset.id); }} }});
  }});
  document.querySelectorAll('#legend tbody tr').forEach(tr => tr.addEventListener('click', () => activate(tr.dataset.n)));
</script>
</body>
</html>
"""
(W / "mouth-preview.html").write_text(preview, encoding="utf-8")
print("mouth-preview.html:", len(preview), "bytes")

# ---------------------------------------------------------------- validasi
import xml.etree.ElementTree as ET
root = ET.parse(str(W / "mouth.svg")).getroot()
ns = {"s": "http://www.w3.org/2000/svg"}
hs = root.findall(".//s:g[@class='hotspot']", ns)
print("hotspot <g> di mouth.svg:", len(hs))
ids = [g.get("data-id") for g in hs]
assert ids == [str(i) for i in range(1, 18)], ids
assert root.get("viewBox") == "0 0 792 1001"
trace_g = root.find(".//s:g[@id='trace']", ns)
print("trace paths:", len(trace_g.findall("s:path", ns)))
# preview berisi SVG yang sama?
pv = (W / "mouth-preview.html").read_text(encoding="utf-8")
assert pv.count('class="hotspot"') == 17
assert 'viewBox="0 0 792 1001"' in pv
print("OK — mouth.svg valid XML, 17 hotspot, preview sinkron")
