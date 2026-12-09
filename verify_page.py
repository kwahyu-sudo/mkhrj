import asyncio, json
from playwright.async_api import async_playwright

URL = "file:///home/hatch/workspace/makhraj-web/index.html"
CHROME = "/home/hatch/.cache/puppeteer/chrome/linux-156.0.8078.47/chrome-linux64/chrome"
OUT = "/home/hatch/workspace/makhraj-web"

async def main():
    results = {"errors": [], "checks": {}}
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"])
        # ---------- 390px mobile ----------
        pg = await b.new_page(viewport={"width": 390, "height": 844})
        errs = []
        pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(URL)
        await pg.wait_for_timeout(1200)
        c = results["checks"]
        c["sections_present"] = await pg.evaluate("""() => {
          return ["intro","peta","kelompok","sifat","lahn"].map(id => !!document.getElementById(id));
        }""")
        c["hero_title"] = await pg.inner_text("#hero-title")
        c["chips_count"] = await pg.evaluate("() => document.querySelectorAll('#chips .chip').length")
        c["hotspots_count"] = await pg.evaluate("() => document.querySelectorAll('#mouth-map .hotspot').length")
        c["group_sections"] = await pg.evaluate("() => document.querySelectorAll('#groups .group-sec').length")
        c["group_cards"] = await pg.evaluate("() => document.querySelectorAll('.lcard').length")
        c["duel_cards"] = await pg.evaluate("() => document.querySelectorAll('.duel').length")
        c["nonopp_chips"] = await pg.evaluate("() => document.querySelectorAll('.nop').length")
        c["footer_credit"] = await pg.evaluate("() => document.getElementById('footer-body').innerText.includes('@qudwah_tc')")
        c["intro_ex_boxes"] = await pg.evaluate("() => Array.from(document.querySelectorAll('#intro-example .ex-box .lat')).map(x => x.innerText)")
        c["khaisyum_cards"] = await pg.evaluate("() => document.querySelectorAll('#kelompok-al-khaisyum .lcard').length")
        c["khaisyum_card_text"] = await pg.evaluate("() => document.querySelector('#kelompok-al-khaisyum .lcard')?.innerText.slice(0, 80)")
        lahn = await pg.inner_text("#lahn-body")
        c["lahn_d2"] = "diperselisihkan ulama" in lahn
        c["lahn_old_absent"] = "tidak sampai berdosa" in lahn and "sebagian berpendapat tidak sampai berdosa" in lahn
        # default selection = Qaf
        c["default_letter"] = await pg.evaluate("() => document.querySelector('#detail h3')?.innerText")
        # Arabic rendering: big Arabic glyph box non-empty
        c["arabic_box"] = await pg.evaluate("""() => {
          const el = document.querySelector('#detail .big-ar');
          const r = el.getBoundingClientRect();
          return {w: Math.round(r.width), h: Math.round(r.height), text: el.innerText,
                  font: getComputedStyle(el).fontFamily.slice(0, 40)};
        }""")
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
        # filter: Al-Lisan
        await pg.evaluate("() => document.querySelector('#filters .fbtn[data-group=\"al-lisan\"]').click()")
        await pg.wait_for_timeout(120)
        c["filter_dimmed"] = await pg.evaluate("() => document.querySelectorAll('#mouth-map .hotspot.dim').length")
        c["filter_active_visible"] = await pg.evaluate("() => { const a = document.querySelector('#mouth-map .hotspot.active'); return a ? !a.classList.contains('dim') || getComputedStyle(a).opacity : null; }")
        await pg.evaluate("() => document.querySelector('#filters .fbtn[data-group=\"all\"]').click()")
        # prev/next wrap
        await pg.evaluate("() => document.querySelector('#chips .chip[data-letter=\"qaf\"]').click()")
        await pg.evaluate("() => document.getElementById('next-btn').click()")
        c["after_next"] = await pg.evaluate("() => document.querySelector('#detail h3')?.innerText")
        await pg.evaluate("() => document.getElementById('prev-btn').click()")
        c["after_prev"] = await pg.evaluate("() => document.querySelector('#detail h3')?.innerText")
        # nearest-point hit test: scroll map into view first (mouse coords are viewport-relative),
        # then click 20px LEFT of hotspot 3's dot centre (inside svg, off the dot)
        await pg.evaluate("() => document.querySelector('#map-box').scrollIntoView({block:'center', behavior:'instant'})")
        await pg.wait_for_timeout(300)
        box = await pg.evaluate("() => { const r = document.querySelector('#mouth-map').getBoundingClientRect(); return {x: r.x, y: r.y, w: r.width, h: r.height}; }")
        # hotspot 3 dot centre in screen coords: (778/792*w, 662/1001*h); click 20px left of it
        tx = box["x"] + (778/792)*box["w"] - 20
        ty = box["y"] + (662/1001)*box["h"]
        await pg.mouse.click(tx, ty)
        await pg.wait_for_timeout(120)
        c["near_hit_dot3"] = await pg.evaluate("() => document.querySelector('#detail h3')?.innerText + ' | active=' + document.querySelector('#mouth-map .hotspot.active')?.dataset.id")
        # same test for the front cluster: click 25px ABOVE hotspot 16's numbered dot
        # (dot 16 is at viewBox (150,600); dot 15 sits only ~21 screen px below it,
        # so "below" would land on dot 15 — the nearest-point logic correctly picks 15 there)
        box = await pg.evaluate("() => { const r = document.querySelector('#mouth-map').getBoundingClientRect(); return {x: r.x, y: r.y, w: r.width, h: r.height}; }")
        tx2 = box["x"] + (150/792)*box["w"]
        ty2 = box["y"] + (600/1001)*box["h"] - 25
        await pg.mouse.click(tx2, ty2)
        await pg.wait_for_timeout(120)
        c["near_hit_dot16"] = await pg.evaluate("() => document.querySelector('#detail h3')?.innerText + ' | active=' + document.querySelector('#mouth-map .hotspot.active')?.dataset.id")
        # hotspot 3 not clipped: dot bounding box within svg viewport?
        c["dot3_box"] = await pg.evaluate("""() => {
          const d = document.querySelector('#mouth-map .hotspot[data-id="3"] .hs-dot');
          const r = d.getBoundingClientRect();
          const s = document.querySelector('#mouth-map').getBoundingClientRect();
          return {dotRight: Math.round(r.right), svgRight: Math.round(s.right), overflowVisible: getComputedStyle(document.querySelector('#mouth-map')).overflow};
        }""")
        # Ra: 7 sifat -> 6 visible + expander (visibility-aware count)
        await pg.evaluate("() => document.querySelector('#chips .chip[data-letter=\"ra\"]').click()")
        await pg.wait_for_timeout(80)
        c["ra_pills_visible"] = await pg.evaluate("() => Array.from(document.querySelectorAll('#detail .pill:not(.pill-more)')).filter(el => el.offsetParent !== null).length")
        c["ra_more_btn"] = await pg.evaluate("() => !!document.querySelector('#detail [data-more]')")
        await pg.evaluate("() => document.querySelector('#detail [data-more]')?.click()")
        await pg.wait_for_timeout(80)
        c["ra_pills_after_expand"] = await pg.evaluate("() => Array.from(document.querySelectorAll('#detail .pill:not(.pill-more)')).filter(el => el.offsetParent !== null).length")
        # hotspot 17 (Khaisyum, no own letter cards) -> makhraj detail view
        await pg.evaluate("() => document.querySelector('#mouth-map .hotspot[data-id=\"17\"] .hs-dot').dispatchEvent(new MouseEvent('click', {bubbles:true}))")
        await pg.wait_for_timeout(120)
        c["h17_title"] = await pg.evaluate("() => document.querySelector('#detail h3')?.innerText")
        c["h17_hash"] = await pg.evaluate("() => location.hash")
        c["h17_goto_btns"] = await pg.evaluate("() => Array.from(document.querySelectorAll('#detail [data-goto-letter]')).map(b => b.dataset.gotoLetter)")
        await pg.evaluate("() => document.querySelector('#detail [data-goto-letter=\"mim\"]').click()")
        await pg.wait_for_timeout(80)
        c["h17_goto_mim"] = await pg.evaluate("() => document.querySelector('#detail h3')?.innerText")
        # khaisyum group card -> makhraj 17 detail
        await pg.evaluate("() => document.querySelector('#kelompok-al-khaisyum .lcard[data-makhraj=\"17\"]').click()")
        await pg.wait_for_timeout(120)
        c["khaisyum_card_click"] = await pg.evaluate("() => document.querySelector('#detail h3')?.innerText + ' | hash=' + location.hash")
        await pg.evaluate("() => document.querySelector('#mouth-map .hotspot[data-id=\"5\"]').focus()")
        await pg.keyboard.press("Enter")
        await pg.wait_for_timeout(80)
        c["keyboard_enter_h5"] = await pg.evaluate("() => document.querySelector('#detail h3')?.innerText")
        await pg.screenshot(path=f"{OUT}/page-shot-mobile.png", full_page=True)
        await pg.screenshot(path=f"{OUT}/page-shot-mobile-map.png")
        results["errors"] = errs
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
        await pg3.evaluate("() => document.querySelector('#chips .chip[data-letter=\"dhod\"]').click()")
        await pg3.wait_for_timeout(120)
        results["checks"]["desktop_dhod"] = await pg3.evaluate("() => document.querySelector('#detail h3')?.innerText")
        await pg3.screenshot(path=f"{OUT}/page-shot-desktop.png", full_page=True)
        await pg3.close()
        results["errors"] += errs2 + errs3
        await b.close()
    print(json.dumps(results, ensure_ascii=False, indent=1))

asyncio.run(main())
