import asyncio, json, os
from playwright.async_api import async_playwright

URL = os.environ.get("V3_URL", "http://127.0.0.1:8123/index.html")
CHROME = "/home/hatch/.cache/puppeteer/chrome/linux-156.0.8078.47/chrome-linux64/chrome"
OUT = "/home/hatch/workspace/makhraj-web"

def split_errors(errs):
    kept = []
    filtered = []
    for e in errs:
        if "ERR_TUNNEL_CONNECTION_FAILED" in e:
            filtered.append(e)
        else:
            kept.append(e)
    return kept, filtered

async def main():
    results = {"errors": [], "errors_filtered_out": [], "checks": {}}
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"])
        # ---------- 390px mobile ----------
        pg = await b.new_page(viewport={"width": 390, "height": 844})
        errs = []
        svg_status = {"status": None}
        pg.on("response", lambda r: svg_status.update(status=r.status) if r.url.endswith("assets/mouth.svg") else None)
        pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(URL)
        await pg.wait_for_timeout(1200)
        await pg.wait_for_selector("#mouth-map .hotspot", timeout=10000)
        c = results["checks"]
        svg_ok = await pg.evaluate("""() => {
          const m = document.getElementById('mouth-map');
          return !!m && m.tagName.toLowerCase() === 'svg' && m.querySelectorAll('.hotspot').length === 17;
        }""")
        c["svg_fetch_injected"] = bool(svg_ok and svg_status["status"] == 200)
        c["svg_request_status"] = svg_status["status"]
        c["sections_present"] = await pg.evaluate("""() => {
          return ["peta","intro","jalur","kelompok","sifat","lahn"].map(id => !!document.getElementById(id));
        }""")
        c["appbar_title"] = await pg.inner_text("#appbar-title")
        c["lang_toggle_buttons"] = await pg.evaluate("() => Array.from(document.querySelectorAll('#lang-toggle button')).map(x => x.innerText + ':' + x.getAttribute('aria-pressed'))")
        c["chips_count"] = await pg.evaluate("() => document.querySelectorAll('#chips .chip').length")
        c["hotspots_count"] = await pg.evaluate("() => document.querySelectorAll('#mouth-map .hotspot').length")
        c["path_nodes"] = await pg.evaluate("() => document.querySelectorAll('#path .path-row').length")
        c["filterbar_tabs"] = await pg.evaluate("() => document.querySelectorAll('#filterbar .fbtn').length")
        c["filterbar_fixed_mobile"] = await pg.evaluate("() => getComputedStyle(document.getElementById('filterbar')).position")
        c["group_sections"] = await pg.evaluate("() => document.querySelectorAll('#groups .group-sec').length")
        c["group_cards"] = await pg.evaluate("() => document.querySelectorAll('.lcard').length")
        c["duel_cards"] = await pg.evaluate("() => document.querySelectorAll('.duel').length")
        c["nonopp_chips"] = await pg.evaluate("() => document.querySelectorAll('.nop').length")
        c["footer_credit"] = await pg.evaluate("() => document.getElementById('footer-body').innerText.includes('@qudwah_tc')")
        c["disclaimer_footer_id"] = await pg.evaluate("() => document.getElementById('footer-disclaimer').innerText.includes('bukan pengganti guru')")
        # intro <details> closed on mobile by default; open it and check disclaimer + example
        c["intro_closed_mobile"] = await pg.evaluate("() => !document.getElementById('intro').open")
        await pg.evaluate("() => document.querySelector('#intro summary').click()")
        await pg.wait_for_timeout(150)
        c["disclaimer_intro_id"] = await pg.evaluate("() => document.getElementById('intro-disclaimer').innerText.includes('bukan pengganti guru')")
        c["intro_ex_labels"] = await pg.evaluate("() => Array.from(document.querySelectorAll('#intro-example .lat-line')).map(x => x.innerText)")
        c["intro_ex_nowrap"] = await pg.evaluate("() => Array.from(document.querySelectorAll('#intro-example .lat-line')).map(x => getComputedStyle(x).whiteSpace)")
        lahn = await pg.inner_text("#lahn-body")
        c["lahn_d2"] = "diperselisihkan ulama" in lahn
        c["default_letter"] = await pg.evaluate("() => document.querySelector('#detail h3')?.innerText")
        c["arabic_box"] = await pg.evaluate("""() => {
          const el = document.querySelector('#detail .big-ar');
          const r = el.getBoundingClientRect();
          return {w: Math.round(r.width), h: Math.round(r.height), text: el.innerText,
                  font: getComputedStyle(el).fontFamily.slice(0, 40)};
        }""")
        # key sifat: Qaf -> Qalqalah emphasized
        c["qaf_key_pill"] = await pg.evaluate("() => document.querySelector('#detail .pill.key')?.innerText")
        # click ALL 17 hotspots via .hs-dot
        hot = []
        for i in range(1, 18):
            await pg.evaluate(f"() => document.querySelector('#mouth-map .hotspot[data-id=\"{i}\"] .hs-dot').dispatchEvent(new MouseEvent('click', {{bubbles:true}}))")
            await pg.wait_for_timeout(80)
            name = await pg.evaluate("() => document.querySelector('#detail h3')?.innerText")
            mid = await pg.evaluate("() => document.querySelector('#mouth-map .hotspot.active')?.dataset.id")
            hot.append({"makhraj": i, "detail": name, "active": mid})
        c["hotspot_clicks"] = hot
        # click ALL 31 chips
        chip = []
        ids = await pg.evaluate("() => Array.from(document.querySelectorAll('#chips .chip')).map(x => x.dataset.letter)")
        for lid in ids:
            await pg.evaluate(f"() => document.querySelector('#chips .chip[data-letter=\"{lid}\"]').click()")
            await pg.wait_for_timeout(40)
            name = await pg.evaluate("() => document.querySelector('#detail h3')?.innerText")
            chip.append({"letter": lid, "detail": name})
        c["chip_clicks"] = chip
        # path nodes: click node 8 -> Dhod; active node sync
        await pg.evaluate("() => document.querySelector('#path .path-row[data-makhraj=\"8\"]').click()")
        await pg.wait_for_timeout(150)
        c["path_node8"] = await pg.evaluate("() => document.querySelector('#detail h3')?.innerText + ' | activeNode=' + document.querySelector('#path .path-row.active')?.dataset.makhraj")
        await pg.evaluate("() => document.querySelector('#chips .chip[data-letter=\"kaf\"]').click()")
        await pg.wait_for_timeout(100)
        c["path_sync_kaf"] = await pg.evaluate("() => document.querySelector('#path .path-row.active')?.dataset.makhraj")
        # filter via bottom bar: Al-Lisan
        await pg.evaluate("() => document.querySelector('#filterbar .fbtn[data-group=\"al-lisan\"]').click()")
        await pg.wait_for_timeout(120)
        c["filter_dimmed"] = await pg.evaluate("() => document.querySelectorAll('#mouth-map .hotspot.dim').length")
        c["filter_active_visible"] = await pg.evaluate("() => { const a = document.querySelector('#mouth-map .hotspot.active'); return a ? !a.classList.contains('dim') : null; }")
        await pg.evaluate("() => document.querySelector('#filterbar .fbtn[data-group=\"all\"]').click()")
        # prev/next wrap
        await pg.evaluate("() => document.querySelector('#chips .chip[data-letter=\"qaf\"]').click()")
        await pg.evaluate("() => document.getElementById('next-btn').click()")
        c["after_next"] = await pg.evaluate("() => document.querySelector('#detail h3')?.innerText")
        await pg.evaluate("() => document.getElementById('prev-btn').click()")
        c["after_prev"] = await pg.evaluate("() => document.querySelector('#detail h3')?.innerText")
        # nearest-point hit test (same coords as v1 — SVG unchanged)
        await pg.evaluate("() => document.querySelector('#map-box').scrollIntoView({block:'center', behavior:'instant'})")
        await pg.wait_for_timeout(300)
        box = await pg.evaluate("() => { const r = document.querySelector('#mouth-map').getBoundingClientRect(); return {x: r.x, y: r.y, w: r.width, h: r.height}; }")
        tx = box["x"] + (778/792)*box["w"] - 20
        ty = box["y"] + (662/1001)*box["h"]
        await pg.mouse.click(tx, ty)
        await pg.wait_for_timeout(120)
        c["near_hit_dot3"] = await pg.evaluate("() => document.querySelector('#detail h3')?.innerText + ' | active=' + document.querySelector('#mouth-map .hotspot.active')?.dataset.id")
        box = await pg.evaluate("() => { const r = document.querySelector('#mouth-map').getBoundingClientRect(); return {x: r.x, y: r.y, w: r.width, h: r.height}; }")
        tx2 = box["x"] + (150/792)*box["w"]
        ty2 = box["y"] + (600/1001)*box["h"] - 25
        await pg.mouse.click(tx2, ty2)
        await pg.wait_for_timeout(120)
        c["near_hit_dot16"] = await pg.evaluate("() => document.querySelector('#detail h3')?.innerText + ' | active=' + document.querySelector('#mouth-map .hotspot.active')?.dataset.id")
        c["dot3_box"] = await pg.evaluate("""() => {
          const d = document.querySelector('#mouth-map .hotspot[data-id="3"] .hs-dot');
          const r = d.getBoundingClientRect();
          const s = document.querySelector('#mouth-map').getBoundingClientRect();
          return {dotRight: Math.round(r.right), svgRight: Math.round(s.right), overflowVisible: getComputedStyle(document.querySelector('#mouth-map')).overflow};
        }""")
        # Ra: key pill = Takrir; total visible pills = 7 (1 key + 6 rest)
        await pg.evaluate("() => document.querySelector('#chips .chip[data-letter=\"ra\"]').click()")
        await pg.wait_for_timeout(80)
        c["ra_key_pill"] = await pg.evaluate("() => document.querySelector('#detail .pill.key')?.innerText")
        c["ra_pills_visible"] = await pg.evaluate("() => Array.from(document.querySelectorAll('#detail .pill')).filter(el => el.offsetParent !== null).length")
        # FIX 1: huruf tanpa sifat tak-berlawanan -> tanpa key pill & tanpa label
        await pg.evaluate("() => document.querySelector('#chips .chip[data-letter=\"hamzah\"]').click()")
        await pg.wait_for_timeout(80)
        c["hamzah_no_key"] = await pg.evaluate("() => ({key: !!document.querySelector('#detail .pill.key'), labels: document.querySelectorAll('#detail .key-label').length, pills: Array.from(document.querySelectorAll('#detail .pill')).map(x => x.innerText.split('\\n')[0])})")
        await pg.evaluate("() => document.querySelector('#chips .chip[data-letter=\"fa\"]').click()")
        await pg.wait_for_timeout(80)
        c["fa_no_key"] = await pg.evaluate("() => ({key: !!document.querySelector('#detail .pill.key'), labels: document.querySelectorAll('#detail .key-label').length})")
        await pg.evaluate("() => document.querySelector('#chips .chip[data-letter=\"qaf\"]').click()")
        await pg.wait_for_timeout(80)
        c["qaf_key_pill2"] = await pg.evaluate("() => document.querySelector('#detail .pill.key')?.innerText")
        # hotspot 17 -> makhraj detail view
        await pg.evaluate("() => document.querySelector('#mouth-map .hotspot[data-id=\"17\"] .hs-dot').dispatchEvent(new MouseEvent('click', {bubbles:true}))")
        await pg.wait_for_timeout(120)
        c["h17_title"] = await pg.evaluate("() => document.querySelector('#detail h3')?.innerText")
        c["h17_hash"] = await pg.evaluate("() => location.hash")
        c["h17_goto_btns"] = await pg.evaluate("() => Array.from(document.querySelectorAll('#detail [data-goto-letter]')).map(b => b.dataset.gotoLetter)")
        await pg.evaluate("() => document.querySelector('#detail [data-goto-letter=\"mim\"]').click()")
        await pg.wait_for_timeout(80)
        c["h17_goto_mim"] = await pg.evaluate("() => document.querySelector('#detail h3')?.innerText")
        await pg.evaluate("() => document.querySelector('#mouth-map .hotspot[data-id=\"5\"]').focus()")
        await pg.keyboard.press("Enter")
        await pg.wait_for_timeout(80)
        c["keyboard_enter_h5"] = await pg.evaluate("() => document.querySelector('#detail h3')?.innerText")
        # ---- EN toggle: selection + scroll preserved, disclaimer switches ----
        await pg.evaluate("() => document.querySelector('#chips .chip[data-letter=\"dhod\"]').click()")
        await pg.evaluate("() => window.scrollTo(0, 1200)")
        await pg.wait_for_timeout(150)
        before = await pg.evaluate("() => ({y: Math.round(window.scrollY), detail: document.querySelector('#detail h3')?.innerText, lang: document.documentElement.lang})")
        await pg.evaluate("() => document.querySelector('#lang-toggle button[data-lang=\"en\"]').click()")
        await pg.wait_for_timeout(200)
        after = await pg.evaluate("() => ({y: Math.round(window.scrollY), detail: document.querySelector('#detail h3')?.innerText, lang: document.documentElement.lang, heading: document.querySelector('#peta-h').innerText, disc: document.getElementById('footer-disclaimer').innerText.slice(0, 200), ls: localStorage.getItem('makhraj-lang'), keys: Object.keys(localStorage)})")
        c["toggle_before"] = before
        c["toggle_after_en"] = after
        c["toggle_scroll_delta"] = abs(after["y"] - before["y"])
        c["toggle_detail_same"] = before["detail"] == after["detail"]
        c["toggle_disc_en"] = "not a replacement for a teacher" in after["disc"]
        # FIX 2: kartu duel Syiddah x Rakhawah menampilkan glos baru dalam mode EN
        c["en_duel_syiddah"] = await pg.evaluate("() => document.querySelectorAll('.duel')[1]?.innerText")
        # toggle back to ID
        await pg.evaluate("() => document.querySelector('#lang-toggle button[data-lang=\"id\"]').click()")
        await pg.wait_for_timeout(200)
        c["toggle_back_id"] = await pg.evaluate("() => ({heading: document.querySelector('#peta-h').innerText, disc: document.getElementById('footer-disclaimer').innerText.slice(0, 60), detail: document.querySelector('#detail h3')?.innerText})")
        # no progress feature anywhere in the live DOM
        c["no_progress_text"] = await pg.evaluate("() => !document.body.innerText.includes('dipelajari n dari') && !document.body.innerText.includes('dipelajari 5 dari')")
        await pg.evaluate("() => window.scrollTo(0, 0)")
        await pg.wait_for_timeout(200)
        await pg.screenshot(path=f"{OUT}/v3-shot-mobile.png", full_page=True)
        await pg.evaluate("() => document.querySelector('#map-box').scrollIntoView({block:'center', behavior:'instant'})")
        await pg.wait_for_timeout(300)
        await pg.screenshot(path=f"{OUT}/v3-shot-mobile-map.png")
        kept, filtered = split_errors(errs)
        results["errors"] = kept
        results["errors_filtered_out"] = filtered
        await pg.close()

        # ---------- deep link ----------
        pg2 = await b.new_page(viewport={"width": 390, "height": 844})
        errs2 = []
        pg2.on("pageerror", lambda e: errs2.append(str(e)))
        await pg2.goto(URL + "#huruf-qaf")
        await pg2.wait_for_timeout(800)
        results["checks"]["deeplink_qaf"] = await pg2.evaluate("() => document.querySelector('#detail h3')?.innerText")
        results["checks"]["deeplink_hash"] = await pg2.evaluate("() => location.hash")
        await pg2.close()

        # ---------- 960px desktop ----------
        pg3 = await b.new_page(viewport={"width": 960, "height": 900})
        errs3 = []
        pg3.on("pageerror", lambda e: errs3.append(str(e)))
        await pg3.goto(URL)
        await pg3.wait_for_timeout(1000)
        results["checks"]["desktop_layout"] = await pg3.evaluate("""() => {
          const ml = document.querySelector('.map-layout');
          const cs = getComputedStyle(ml);
          return {display: cs.display, columns: cs.gridTemplateColumns};
        }""")
        results["checks"]["desktop_sticky"] = await pg3.evaluate("() => getComputedStyle(document.querySelector('.map-box')).position")
        results["checks"]["desktop_filterbar_static"] = await pg3.evaluate("() => getComputedStyle(document.getElementById('filterbar')).position")
        results["checks"]["desktop_intro_open"] = await pg3.evaluate("() => document.getElementById('intro').open")
        await pg3.evaluate("() => document.querySelector('#chips .chip[data-letter=\"dhod\"]').click()")
        await pg3.wait_for_timeout(120)
        results["checks"]["desktop_dhod"] = await pg3.evaluate("() => document.querySelector('#detail h3')?.innerText")
        await pg3.screenshot(path=f"{OUT}/v3-shot-desktop.png", full_page=True)
        await pg3.close()
        kept2, filtered2 = split_errors(errs2 + errs3)
        results["errors"] += kept2
        results["errors_filtered_out"] += filtered2
        await b.close()
    print(json.dumps(results, ensure_ascii=False, indent=1))

asyncio.run(main())
