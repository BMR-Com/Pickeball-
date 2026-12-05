"""Live end-to-end check: phone A votes, phone B (separate browser) must see it."""
import sys, time
from playwright.sync_api import sync_playwright
URL = "https://bmr-com.github.io/Pickeball-/?test=1&nc=" + str(time.time())
NAME = "Malli"
def status(pg):
    pg.evaluate("load()"); pg.wait_for_timeout(2500)
    return pg.locator(".row", has_text=NAME).first.inner_text().replace("\n", " ")
with sync_playwright() as p:
    b = p.chromium.launch()
    def phone():
        ctx = b.new_context(viewport={"width": 390, "height": 844})
        pg = ctx.new_page(); pg.on("dialog", lambda d: d.accept()); pg.on("console", lambda m: print("console:", m.type, m.text)); pg.on("pageerror", lambda e: print("pageerror:", e))
        pg.goto(URL); pg.wait_for_timeout(4000); print("title:", pg.title(), "| pick buttons:", pg.locator("#pick button").count(), "| gameday:", pg.locator("#gameday").inner_text()); return pg
    A, B = phone(), phone()
    A.locator("#pick button", has_text=NAME).first.click(); A.wait_for_timeout(500)
    A.wait_for_timeout(3000); print("weather:", A.locator("#weather").inner_text().replace("\n"," | ")[:300])
    print("B before:", status(B)); print("A updated:", A.locator("#updated").inner_text())
    target = "Out" if "In" in status(B) else "In"
    A.locator(".me .b-no" if target == "Out" else ".me .b-yes").click()
    t0 = time.time(); seen = None
    while time.time() - t0 < 60:
        s = status(B)
        if (target == "Out" and "Out" in s) or (target == "In" and "In #" in s): seen = time.time() - t0; break
    print(f"B after A voted {target}:", status(B), "| seen in", None if seen is None else f"{seen:.0f}s")
    A.screenshot(path="phoneA.png"); B.screenshot(path="phoneB.png")
    # restore Yes
    if target == "Out": A.locator(".me .b-yes").click(); A.wait_for_timeout(4000)
    print("B final:", status(B))
    b.close()
    sys.exit(0 if seen is not None else 1)
