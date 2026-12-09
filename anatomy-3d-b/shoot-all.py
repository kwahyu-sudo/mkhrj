#!/usr/bin/env python3
"""Screenshot inspeksi tiap organ HRA jalur B (Three.js r160 + Playwright + Chrome 156).

Usage: ~/workspace/antislop-pixel-venv/bin/python shoot-all.py [organ-substring ...]
- Serve ~/workspace/makhraj-web/ di 127.0.0.1:8125 (dibuat sendiri, dimatikan di akhir).
- Untuk tiap GLB di anatomy-3d-b/models/: muat di viewer, screenshot 'side' (sagital)
  + 'persp' (tiga-perempat) ke anatomy-3d-b/inspect/<organ>-side.png / -persp.png.
- Output: anatomy-3d-b/inspect/stats.json (per organ: segitiga, mesh, bbox, node).
"""
import glob
import json
import os
import subprocess
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
WEBROOT = os.path.dirname(HERE)  # ~/workspace/makhraj-web
PORT = 8125
CHROME = os.path.expanduser(
    "~/.cache/puppeteer/chrome/linux-156.0.8078.47/chrome-linux64/chrome"
)
VIEWS = ["side", "persp"]


def main():
    only = sys.argv[1:]
    glbs = sorted(glob.glob(os.path.join(HERE, "models", "*.glb")))
    if only:
        glbs = [g for g in glbs if any(s in os.path.basename(g) for s in only)]
    if not glbs:
        print("ERROR: tidak ada GLB yang cocok.")
        return 2
    os.makedirs(os.path.join(HERE, "inspect"), exist_ok=True)

    server = subprocess.Popen(
        [sys.executable, "-m", "http.server", str(PORT), "--bind", "127.0.0.1"],
        cwd=WEBROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    results = {}
    try:
        from playwright.sync_api import sync_playwright

        with sync_playwright() as p:
            browser = p.chromium.launch(
                executable_path=CHROME,
                args=[
                    "--no-sandbox",
                    "--enable-unsafe-swiftshader",
                    "--use-angle=swiftshader",
                    "--disable-dev-shm-usage",
                ],
            )
            page = browser.new_page(viewport={"width": 1280, "height": 900})
            errors = []
            page.on("console", lambda m: errors.append(f"console.{m.type}: {m.text}") if m.type in ("error", "warning") else None)
            page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
            for glb in glbs:
                model = os.path.basename(glb)
                slug = model.replace("hra-", "").replace("-v1.0.glb", "")
                timeout = 240000 if "mouth" in slug else 120000
                print(f"== {model} ({os.path.getsize(glb):,} bytes)")
                page.goto(f"http://127.0.0.1:{PORT}/anatomy-3d-b/viewer/index.html?model={model}", wait_until="load")
                try:
                    page.wait_for_function("window.__ready === true", timeout=timeout)
                except Exception:
                    err = page.evaluate("window.__error")
                    print(f"  GAGAL dimuat. __error={err!r}")
                    results[slug] = {"file": model, "error": str(err)}
                    continue
                stats = page.evaluate("window.__stats")
                print(f"  Stats: {stats['meshes']} mesh, {stats['triangles']:,} tris, bbox={stats['bboxSize']}")
                for view in VIEWS:
                    ok = page.evaluate(f"window.__setView({view!r})")
                    if not ok:
                        print(f"  WARN: setView({view}) gagal")
                    time.sleep(0.8)
                    out = os.path.join(HERE, "inspect", f"{slug}-{view}.png")
                    page.screenshot(path=out)
                    print(f"  Screenshot: {out} ({os.path.getsize(out):,} bytes)")
                results[slug] = {"file": model, "fileBytes": os.path.getsize(glb), **stats}
            with open(os.path.join(HERE, "inspect", "stats.json"), "w") as f:
                json.dump(results, f, indent=2, ensure_ascii=False)
            print("stats.json ditulis.")
            if errors:
                print("Log browser (error/warning):", *errors[:20], sep="\n  ")
            browser.close()
        return 0
    finally:
        server.terminate()
        try:
            server.wait(timeout=5)
        except Exception:
            server.kill()


if __name__ == "__main__":
    sys.exit(main())
