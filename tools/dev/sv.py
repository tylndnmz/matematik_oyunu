import time, sys
from playwright.sync_api import sync_playwright
st=int(sys.argv[1]); n=int(sys.argv[2])
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--no-proxy-server'])
    pg=b.new_page(viewport={'width':1280,'height':720}); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
    pg.add_init_script(f"localStorage.clear(); window.__speed=1.4; window.__startAt={st}; window.__noWatch=1; localStorage.setItem(\"hs_settings\", JSON.stringify({{quality:\"high\"}}))")
    pg.goto('http://127.0.0.1:8765/ada1.html'); pg.wait_for_function("document.querySelector('#loading').hidden", timeout=180000)
    k=0; last=''; t0=time.time()
    while k<n and time.time()-t0<200:
        txt=pg.evaluate("(document.querySelector('#dialog').hidden?'':document.querySelector('#dialog p')?.textContent)||''")
        if txt and txt!=last:
            last=txt; time.sleep(3.5); pg.screenshot(path=f'/tmp/s{st}_{k}.png'); k+=1; pg.evaluate("document.querySelector('#dialog .btn') && document.querySelector('#dialog .btn').click()")
        time.sleep(.4)
    print(st, k, errs); b.close()
