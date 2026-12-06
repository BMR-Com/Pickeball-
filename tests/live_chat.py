"""Live: phone A (Malli) chats + suggests, phone B (Tharun) sees it and likes it."""
import sys, time
from playwright.sync_api import sync_playwright
URL = "https://bmr-com.github.io/Pickeball-/?nc=" + str(time.time())
tag = str(int(time.time()))[-5:]
ok = True
with sync_playwright() as p:
    b = p.chromium.launch()
    def phone(name):
        ctx = b.new_context(viewport={"width": 390, "height": 844})
        ctx.add_init_script(f"localStorage.setItem('pb_me','{name}');localStorage.setItem('pb_practiced','1')")
        pg = ctx.new_page(); pg.on("pageerror", lambda e: print("pageerror:", e))
        pg.goto(URL); pg.wait_for_timeout(4000); return pg
    A, B = phone("Malli"), phone("Tarun")   # old spelling saved on a phone must migrate to Tharun
    print("B identity:", B.evaluate("me"), "| roster:", A.evaluate("CFG.roster.join(',')"))
    print("rotation chips:", A.locator("#rot").inner_text().replace("\n"," "))
    A.fill("#chatIn", f"Test chat {tag} — ignore"); A.click("#chatSend")
    A.locator("#ideaType button").first.click(); A.fill("#ideaIn", f"Test idea {tag} — ignore"); A.click("#ideaSend")
    def wait(pg, sel, txt, s=60):
        t0=time.time()
        while time.time()-t0<s:
            pg.evaluate("load()"); pg.wait_for_timeout(3000)
            if txt in pg.locator(sel).inner_text(): return time.time()-t0
        return None
    t = wait(B, "#chatLog", f"Test chat {tag}"); print("B sees chat:", t); ok &= t is not None
    t = wait(B, "#ideaList", f"Test idea {tag}"); print("B sees idea:", t); ok &= t is not None
    B.locator("#ideaList .idea", has_text=f"Test idea {tag}").locator("button.like").click()
    t = wait(A, "#ideaList", "👍 Tharun"); print("A sees Tharun's like:", t); ok &= t is not None
    print("votes unaffected (Malli row):", A.locator(".row", has_text="Malli").first.inner_text().replace("\n"," "))
    B.locator("#chat").scroll_into_view_if_needed(); B.screenshot(path="chatB.png")
    A.locator("#ideas").scroll_into_view_if_needed(); A.screenshot(path="ideasA.png")
    b.close()
sys.exit(0 if ok else 1)
