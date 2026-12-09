#!/usr/bin/env python3
"""Verifikasi lokal figure anatomi makhraj (langkah 5 plan).
Jalankan: ~/workspace/antislop-pixel-venv/bin/python anatomy-verify/verify_anatomy.py
Server lokal 127.0.0.1:8123 atas ~/workspace/makhraj-web/ (bukan /opt/, bukan live).
Hasil: anatomy-verify/*.png + anatomy-verify/results.json
"""
import json, os, subprocess, sys, time, signal, urllib.request
from pathlib import Path

ROOT = Path.home() / "workspace" / "makhraj-web"
OUT = ROOT / "anatomy-verify"
OUT.mkdir(exist_ok=True)
PORT = 8123
URL = f"http://127.0.0.1:{PORT}/index.html"
CHROME = str(Path.home() / ".cache/puppeteer/chrome/linux-156.0.8078.47/chrome-linux64/chrome")
results = {"checks": {}, "errors": [], "parts": {}}

def check(name, ok, detail=""):
    results["checks"][name] = {"ok": bool(ok), "detail": str(detail)}
    print(("PASS " if ok else "FAIL ") + name + (" — " + str(detail) if detail else ""))

def luminance(hexs):
    hexs = hexs.lstrip("#")
    rgb = [int(hexs[i:i+2], 16) / 255 for i in (0, 2, 4)]
    rgb = [c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb]
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]

def contrast(a, b):
    la, lb = sorted((luminance(a), luminance(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)

# --- server lokal ---
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT)],
                       cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
try:
    for _ in range(30):
        try:
            if urllib.request.urlopen(URL, timeout=2).status == 200:
                break
        except Exception:
            time.sleep(0.5)
    else:
        raise RuntimeError("server lokal tidak jalan")

    from playwright.sync_api import sync_playwright

    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"])

        # ---------- DESKTOP ----------
        page = browser.new_page(viewport={"width": 1280, "height": 900})
        errors, failed_req = [], []
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("requestfailed", lambda r: failed_req.append(r.url))
        page.goto(URL, wait_until="networkidle")
        page.wait_for_timeout(800)

        check("desktop: no console/page errors", not errors, "; ".join(errors[:3]))
        check("desktop: no failed requests", not failed_req, "; ".join(failed_req[:3]))
        check("desktop: satu h1", page.evaluate("document.querySelectorAll('h1').length") == 1,
              page.evaluate("document.querySelectorAll('h1').length"))
        check("desktop: anatomy svg ter-inject",
              page.evaluate("!!document.querySelector('#anatomy-map')"))
        check("desktop: 6 bagian klik",
              page.evaluate("document.querySelectorAll('#anatomy-map .anat-part').length") == 6,
              page.evaluate("Array.from(document.querySelectorAll('#anatomy-map .anat-part')).map(e=>e.dataset.part).join(',')"))
        check("desktop: section anatomi sebelum <details> intro",
              page.evaluate("document.querySelector('#anatomi').compareDocumentPosition(document.querySelector('#intro')) & 4") != 0)
        check("desktop: panel default berisi petunjuk",
              "Belum ada bagian dipilih" in page.evaluate("document.querySelector('#anatomy-detail').textContent"))
        check("desktop: label 6 nama di diagram",
              page.evaluate("document.querySelectorAll('#anatomy-map .anat-label-name').length") == 6)
        page.screenshot(path=str(OUT / "desktop-full.png"), full_page=True)
        el = page.query_selector("#anatomi")
        el.screenshot(path=str(OUT / "desktop-anatomy.png"))

        # ---------- klik tiap bagian ----------
        for pid in ["paru-paru", "hidung", "rongga-mulut", "tenggorokan", "bibir", "lidah"]:
            page.evaluate(f"document.querySelector('#anatomy-map .anat-part[data-part=\"{pid}\"]').dispatchEvent(new MouseEvent('click', {{bubbles:true}}))")
            page.wait_for_timeout(250)
            panel = page.evaluate("document.querySelector('#anatomy-detail').textContent")
            active = page.evaluate(f"document.querySelector('#anatomy-map .anat-part[data-part=\"{pid}\"]').classList.contains('active')")
            dimmed = page.evaluate("document.querySelectorAll('#anatomy-map .anat-part.dim').length")
            results["parts"][pid] = {"panel_head": panel.strip()[:160], "active": active, "dimmed_others": dimmed}
            check(f"klik {pid}: aktif + panel berisi kelompok/huruf",
                  active and dimmed == 5,
                  panel.strip()[:110])
            if pid in ("lidah", "paru-paru"):
                el.screenshot(path=str(OUT / f"desktop-anatomy-{pid}.png"))
        # toggle off: klik lagi bagian aktif -> kembali default
        page.evaluate("document.querySelector('#anatomy-map .anat-part[data-part=\"lidah\"]').dispatchEvent(new MouseEvent('click', {bubbles:true}))")
        page.wait_for_timeout(200)
        check("klik ulang: toggle off kembali ke default",
              "Belum ada bagian dipilih" in page.evaluate("document.querySelector('#anatomy-detail').textContent")
              and page.evaluate("document.querySelectorAll('#anatomy-map .anat-part.active').length") == 0)

        # ---------- keyboard ----------
        page.evaluate("document.querySelector('#anatomy-map .anat-part[data-part=\"hidung\"]').focus()")
        page.keyboard.press("Enter")
        page.wait_for_timeout(250)
        check("keyboard Enter memilih hidung",
              "Al-Khaisyum" in page.evaluate("document.querySelector('#anatomy-detail').textContent"))

        # ---------- toggle EN ----------
        page.click("#lang-toggle button[data-lang='en']")
        page.wait_for_timeout(400)
        label_lidah = page.evaluate("document.querySelector('#anatomy-map .anat-label-name[data-part=\"lidah\"]').textContent")
        check("toggle EN: label Lidah -> Tongue", label_lidah == "Tongue", label_lidah)
        check("toggle EN: panel ikut bahasa",
              "Letters" in page.evaluate("document.querySelector('#anatomy-detail').textContent"))
        el.screenshot(path=str(OUT / "desktop-anatomy-en.png"))
        page.click("#lang-toggle button[data-lang='id']")
        page.wait_for_timeout(400)
        check("toggle ID kembali",
              page.evaluate("document.querySelector('#anatomy-map .anat-label-name[data-part=\"lidah\"]').textContent") == "Lidah")

        # ---------- kontras (pasangan yang dipakai label SVG) ----------
        c_ink = contrast("#2E2118", "#FDF9F0")
        c_mut = contrast("#7A6A5B", "#FDF9F0")
        check("kontras label nama ink/surface >= 7:1", c_ink >= 7, f"{c_ink:.2f}:1")
        check("kontras sublabel muted/surface >= 4.5:1", c_mut >= 4.5, f"{c_mut:.2f}:1")
        page.close()

        # ---------- MOBILE ----------
        mob = browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        mob.on("pageerror", lambda e: errors.append("mobile: " + str(e)))
        mob.goto(URL, wait_until="networkidle")
        mob.wait_for_timeout(800)
        check("mobile: anatomy svg ter-inject", mob.evaluate("!!document.querySelector('#anatomy-map')"))
        mob.screenshot(path=str(OUT / "mobile-full.png"), full_page=True)
        mel = mob.query_selector("#anatomi")
        mel.screenshot(path=str(OUT / "mobile-anatomy.png"))
        mob.evaluate("document.querySelector('#anatomy-map .anat-part[data-part=\"tenggorokan\"]').dispatchEvent(new MouseEvent('click', {bubbles:true}))")
        mob.wait_for_timeout(250)
        check("mobile: klik tenggorokan -> panel Al-Halq",
              "Al-Halq" in mob.evaluate("document.querySelector('#anatomy-detail').textContent"))
        mob.close()
        browser.close()

    # ---------- squint: blur screenshot ----------
    from PIL import Image, ImageFilter
    for src in ["desktop-anatomy.png", "mobile-anatomy.png"]:
        im = Image.open(OUT / src).convert("RGB")
        im.filter(ImageFilter.GaussianBlur(10)).save(OUT / ("squint-" + src))
    check("squint blur dibuat", (OUT / "squint-desktop-anatomy.png").exists())
finally:
    srv.send_signal(signal.SIGTERM)

results["errors"] = errors
(OUT / "results.json").write_text(json.dumps(results, indent=2, ensure_ascii=False))
fails = [k for k, v in results["checks"].items() if not v["ok"]]
print(f"\n== {len(results['checks']) - len(fails)}/{len(results['checks'])} checks lolos; gagal: {fails} ==")
