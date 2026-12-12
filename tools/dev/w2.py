import time, json, sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--no-proxy-server'])
    pg=b.new_page(viewport={'width':1280,'height':720}); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
    pg.add_init_script("localStorage.clear(); localStorage.setItem('hs_player', JSON.stringify({g:'kiz',h:'kiz1',name:'Taylan'})); window.__startAt=1; window.__speed=50; window.__noWatch=1")
    pg.goto('http://127.0.0.1:8765/ada1.html'); pg.wait_for_function("document.querySelector('#loading').hidden", timeout=180000); time.sleep(3)
    pg.wait_for_function("window.__WALK && __WALK.on", timeout=120000)
    pg.evaluate("window.__speed=1")
    r=pg.evaluate(sys.argv[1] if len(sys.argv)>1 else "1")
    print(json.dumps(r)[:6000]); print(errs)
    pg.screenshot(path='/tmp/w2.jpg', type='jpeg', quality=75); b.close()
