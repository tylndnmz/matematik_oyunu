import time
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--no-proxy-server','--autoplay-policy=no-user-gesture-required'])
    pg=b.new_page(viewport={'width':960,'height':540}); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
    pg.add_init_script("localStorage.clear(); window.__noWatch=1;")
    pg.goto('http://127.0.0.1:8765/ada1.html'); pg.wait_for_function("document.querySelector('#loading').hidden", timeout=180000); time.sleep(2)
    pg.mouse.click(10,10)
    for n in ['title','town','night']:
        pg.evaluate(f"__MUSIC.play('{n}')"); time.sleep(5)
        print(n, pg.evaluate("[__MUSIC.name, !!__MUSIC.src, __MUSIC.src && __MUSIC.src.loopStart, __MUSIC.src && __MUSIC.src.loopEnd, __MUSIC.src && __MUSIC.src.buffer.duration, Object.keys(__MUSIC.bufs)]"))
    print(errs); b.close()
