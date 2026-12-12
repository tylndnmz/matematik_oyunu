import time
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--no-proxy-server'])
    pg=b.new_page(viewport={'width':800,'height':450}); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
    pg.add_init_script("localStorage.clear(); window.__noWatch=1; localStorage.setItem('hs_settings', JSON.stringify({quality:'mid'}))")
    pg.goto('http://127.0.0.1:8765/ada1.html'); pg.wait_for_function("document.querySelector('#loading').hidden", timeout=180000); time.sleep(4)
    pg.mouse.click(480,380); time.sleep(2.5); pg.click('#m-new'); time.sleep(2.5); pg.fill('#cname','Taylan'); pg.click('#cgo')
    t0=time.time(); k=0
    while time.time()-t0<260:
        time.sleep(1.6); pg.screenshot(path=f'/tmp/ic_{k:03d}.png', type='jpeg', quality=70); k+=1
        if pg.evaluate("document.querySelector('#intro').hidden"): break
    print(k, errs); b.close()
