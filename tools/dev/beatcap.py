import time, sys
from playwright.sync_api import sync_playwright
beats=[int(x) for x in sys.argv[1].split(',')]; n=int(sys.argv[2]) if len(sys.argv)>2 else 8
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--no-proxy-server'])
    pg=b.new_page(viewport={'width':960,'height':540}); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
    pg.add_init_script("localStorage.clear(); window.__startAt=8; window.__noWatch=1; localStorage.setItem('hs_settings', JSON.stringify({quality:'low'}))")
    pg.goto('http://127.0.0.1:8765/ada1.html'); pg.wait_for_function("document.querySelector('#loading').hidden", timeout=180000); time.sleep(3)
    pg.add_style_tag(content="body > *:not(canvas){visibility:hidden !important}"); time.sleep(14)
    k=0
    for bi in beats:
        pg.evaluate(f"window.__bd=false; void __beat({bi}, 9000).then(()=>window.__bd=true)")
        t0=time.time()
        for j in range(n):
            time.sleep(0.8); pg.screenshot(path=f'/tmp/bc_{k:03d}.jpg', type='jpeg', quality=75); k+=1
        pg.wait_for_function("window.__bd", timeout=60000)
    print(k, errs); b.close()
from PIL import Image
import glob
fs=sorted(glob.glob('/tmp/bc_*.jpg'))
cols=5; w=Image.new('RGB',(cols*320,((len(fs)+cols-1)//cols)*180))
for i,f in enumerate(fs): w.paste(Image.open(f).resize((320,180)),((i%cols)*320,(i//cols)*180))
w.save('/tmp/bc_grid.jpg', quality=80)
