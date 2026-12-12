import time
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--no-proxy-server'])
    pg=b.new_page(viewport={'width':1366,'height':768}); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
    pg.add_init_script("localStorage.clear(); window.__noWatch=1; localStorage.setItem('hs_settings', JSON.stringify({quality:'high'})); localStorage.setItem('hs_player', JSON.stringify({name:'Bulut',h:'kiz2',g:'kiz'})); localStorage.setItem('hs_save_1', JSON.stringify({step:0,done:[]}))")
    pg.goto('http://127.0.0.1:8765/ada1.html'); pg.wait_for_function("document.querySelector('#loading').hidden", timeout=180000); time.sleep(3)
    pg.screenshot(path='/tmp/title0.png'); pg.mouse.click(683,600); time.sleep(4); pg.screenshot(path='/tmp/title1.png')
    print(errs); b.close()
