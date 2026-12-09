#!/usr/bin/env python3
"""RYUX gate v3 — jalankan 10 cek landing-os/app/steps/ryux_gate.py
terhadap halaman v3 staging (rendered DOM + CSS eksternal).

Adaptasi dari gate v2 (yang jalan di index-v2.html satu-file):
- v3 memisah CSS ke css/style.css -> gate butuh CSS itu digabung ke dokumen
  yang diperiksa (aturan "ada :focus-visible di CSS" dan cek kontras
  membaca blok <style>).
- Konten dinamis (detail huruf, kelompok, sifat, lahn) di-render JS ->
  gate jalan di DOM hasil render (page.content()), bukan HTML statis.
- check_placeholders / fake urgency / invented stats tetap dibaca dari
  teks terlihat hasil render; lead = angka fakta dari design-brief-v2
  (17 makhraj, 5 kelompok, 31 huruf).
- Keluar 0 bila 10/10 lolos, 1 bila ada yang gagal.
"""
import importlib.util
import json
import os
import sys

from playwright.sync_api import sync_playwright

BASE = os.path.dirname(os.path.abspath(__file__))
URL = os.environ.get("V3_URL", "http://127.0.0.1:8123/index.html")
CHROME = "/home/hatch/.cache/puppeteer/chrome/linux-156.0.8078.47/chrome-linux64/chrome"

GATE_PATH = "/home/hatch/workspace/landing-os/app/steps/ryux_gate.py"
spec = importlib.util.spec_from_file_location("ryux_gate", GATE_PATH)
gate = importlib.util.module_from_spec(spec)
spec.loader.exec_module(gate)

# Fakta dari design-brief-v2.md (bukan klaim marketing): 17 makhraj,
# 5 kelompok, 31 huruf (28 kartu + mad dihitung 31 chip).
LEAD = {
    "project": "Web Interaktif Makhraj & Sifat v3",
    "makhraj": 17,
    "kelompok": 5,
    "huruf": 31,
    "source": "poster Belajar Makhraj Huruf oleh @qudwah_tc",
}

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 390, "height": 844})
    pg.goto(URL)
    pg.wait_for_timeout(1200)
    pg.wait_for_selector("#mouth-map .hotspot", timeout=10000)
    rendered = pg.content()
    b.close()

css = open(os.path.join(BASE, "css", "style.css"), encoding="utf-8").read()
doc = rendered + "\n<style>\n" + css + "\n</style>"

passes, fails = gate.run_ryux_gate(doc, LEAD)
print(f"RYUX gate v3 — {len(passes)}/10 lolos")
for name in passes:
    print(f"  PASS  {name}")
for name in fails:
    print(f"  FAIL  {name}")
print(json.dumps({"passes": passes, "fails": fails}, ensure_ascii=False))
sys.exit(0 if not fails else 1)
