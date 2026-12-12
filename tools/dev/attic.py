import time, json, sys
from playwright.sync_api import sync_playwright
SET=sys.argv[2] if len(sys.argv)>2 else 'A'
cams=json.loads(sys.argv[1]) if len(sys.argv)>1 else [[[-1.6,1.3,4.6],[0.6,1.0,-3]],[[2.6,1.4,3.8],[-1.2,1.0,-2.5]],[[0.4,1.2,-0.2],[0.5,.6,-2.8]],[[-3,1.0,0.2],[3,1.2,-1]]]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--no-proxy-server'])
    pg=b.new_page(viewport={'width':1280,'height':720}); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
    pg.add_init_script("localStorage.clear(); window.__speed=1; window.__startAt=8; window.__noWatch=1; localStorage.setItem('hs_settings', JSON.stringify({quality:'high'}))")
    pg.goto('http://127.0.0.1:8765/ada1.html'); pg.wait_for_function("document.querySelector('#loading').hidden", timeout=180000); time.sleep(4)
    pg.add_style_tag(content="body > *:not(canvas){visibility:hidden !important}")
    for i,c in enumerate(cams):
        pg.evaluate(f"__show('{SET}', {json.dumps(c[0])}, {json.dumps(c[1])})"); time.sleep(2.5); pg.screenshot(path=f'/tmp/at_{i}.png')
    print(len(cams), errs); b.close()
from PIL import Image
w=Image.new('RGB',(1280,720))
for i in range(min(4,len(cams))): w.paste(Image.open(f'/tmp/at_{i}.png').resize((640,360)),((i%2)*640,(i//2)*360))
w.save('/tmp/at_grid.png')
