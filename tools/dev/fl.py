import sys,time
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--no-proxy-server','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':1200,'height':500})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: m.type=='error' and errs.append(m.text))
    pg.goto('http://127.0.0.1:8765/facelab.html?m=Casual_Male'); pg.wait_for_function('window.ready>=4',timeout=60000) if 0 else time.sleep(40); print(errs, pg.evaluate('window.ready'))
    print(pg.evaluate(sys.argv[1])); time.sleep(1.5); pg.screenshot(path='/tmp/fl.jpg',quality=85); print(errs); b.close()
