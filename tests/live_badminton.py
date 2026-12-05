"""Live check of the badminton page: form option text, then vote on phone A, see it on phone B."""
import sys, time, urllib.request, json
from playwright.sync_api import sync_playwright
html=urllib.request.urlopen("https://docs.google.com/forms/d/e/1FAIpQLSc1bKNpPpMOj_-BuegPi8roZtYkzeQ1mKqECW67-KBP95np5A/viewform").read().decode()
for s in ["Yes — I am in","Maybe","Out — cannot play","Yes — I can book","Already booked a court"]:
    print("form option", repr(s), "present:", s in html or json.dumps(s)[1:-1] in html)
URL="https://bmr-com.github.io/Pickeball-/bd-f66b8b076d/?test=1&nc="+str(time.time())
with sync_playwright() as p:
    b=p.chromium.launch()
    def phone():
        pg=b.new_context(viewport={"width":390,"height":844}).new_page(); pg.on("dialog",lambda d:d.accept()); pg.goto(URL); pg.wait_for_timeout(4000); return pg
    A,B=phone(),phone()
    A.locator("#pick button",has_text="Raghu").first.click(); A.wait_for_timeout(500)
    def st(pg): pg.evaluate("load()"); pg.wait_for_timeout(2500); return pg.locator(".row",has_text="Raghu").first.inner_text().replace("\n"," ")
    print("B before:",st(B))
    A.locator(".me .opts button",has_text="3:30").click()
    t0=time.time(); ok=None
    while time.time()-t0<60:
        s=st(B)
        if "3:30" in s: ok=time.time()-t0; break
    print("B after A chose 3:30:",st(B),"| seen in", None if ok is None else f"{ok:.0f}s")
    A.locator(".me .opts button",has_text="Out").click(); A.wait_for_timeout(5000); print("B after Out:",st(B))
    b.close(); sys.exit(0 if ok is not None else 1)
