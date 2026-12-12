import time, json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--no-proxy-server'])
    pg=b.new_page(viewport={'width':1280,'height':720}); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
    pg.add_init_script("localStorage.clear(); localStorage.setItem('hs_player', JSON.stringify({g:'kiz',h:'kiz1',name:'Taylan'})); window.__startAt=1; window.__speed=50; window.__noWatch=1")
    pg.goto('http://127.0.0.1:8765/ada1.html'); pg.wait_for_function("document.querySelector('#loading').hidden", timeout=180000)
    pg.wait_for_function("window.__WALK && __WALK.on", timeout=120000); pg.evaluate("window.__speed=4")
    pg.evaluate("setInterval(()=>{const d=document.querySelector('#dialog');if(d&&!d.hidden){const b=d.querySelector('button');b&&b.click();}},400)")
    print('start blocked', pg.evaluate("(()=>{const h=__WALK.hero.position;return __OBST.filter(o=>(o.x-h.x)**2+(o.z-h.z)**2<(o.r+.9)**2).length})()"))
    for i in range(3):
        pg.evaluate(f"(()=>{{const n=__WALK.npcs[{i}]; __WALK.target=n.o.position.clone();}})()")
        t0=time.time(); 
        while time.time()-t0<40:
            st=pg.evaluate(f"(()=>{{const n=__WALK.npcs[{i}];return [n.o.position.distanceTo(__WALK.hero.position).toFixed(1), !!__WALK.busy, n.done]}})()")
            if st[1] or st[2]: break
            if not pg.evaluate("!!__WALK.target"): pg.evaluate(f"__WALK.target=__WALK.npcs[{i}].o.position.clone()")
            time.sleep(1)
        print('npc',i,st, round(time.time()-t0))
        pg.wait_for_function(f"__WALK.npcs[{i}].done || !__WALK.busy", timeout=120000); time.sleep(1)
    pg.screenshot(path='/tmp/w3.jpg',type='jpeg',quality=70); print(errs); b.close()
