"""Live check that the Realistic 3D playbook loads its models from jsDelivr and renders."""
from playwright.sync_api import sync_playwright
URL="https://bmr-com.github.io/Pickeball-/#playbook-s"
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    ctx=b.new_context(viewport={"width":390,"height":844}); ctx.add_init_script("localStorage.setItem('pb_style','real')")
    pg=ctx.new_page(); errs=[]; pg.on("pageerror",lambda e: errs.append(str(e)))
    pg.goto(URL); pg.wait_for_timeout(25000)
    loading=pg.locator("#playbook .load3d").count()
    canv=pg.locator("#playbook canvas").count()
    print("3D canvases:",canv,"| still loading:",loading,"| text:", pg.locator("#playbook .load3d").all_inner_texts(), "| errors:",errs[:3])
    pg.locator("#playbook .view .cv").screenshot(path="real3d.png")
    b.close()
