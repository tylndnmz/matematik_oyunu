import time
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--no-proxy-server'])
    for i,(w,h) in enumerate([(1366,768),(1920,1080)]):
        pg=b.new_page(viewport={'width':w,'height':h}); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
        pg.add_init_script("localStorage.clear(); window.__noWatch=1; localStorage.setItem('hs_player', JSON.stringify({name:'Bulut',h:'kiz2',g:'kiz'}))")
        pg.goto('http://127.0.0.1:8765/ada1.html'); pg.wait_for_function("document.querySelector('#loading').hidden", timeout=180000); time.sleep(2)
        pg.evaluate("__FE.create()"); time.sleep(6); pg.screenshot(path=f'/tmp/cr{i}.jpg',quality=80)
        pg.click('#cnext'); time.sleep(4); pg.screenshot(path=f'/tmp/cr{i}b.jpg',quality=80); print(errs); pg.close()
    b.close()
