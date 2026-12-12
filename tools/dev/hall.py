import time, sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--no-proxy-server'])
    pg=b.new_page(viewport={'width':1280,'height':720}); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)[:300])); pg.on('console', lambda m: m.type=='warning' and errs.append(m.text[:200]))
    pg.add_init_script("localStorage.clear(); window.__speed=1.4; window.__startAt=9")
    pg.goto('http://127.0.0.1:8765/ada1.html'); pg.wait_for_function("document.querySelector('#loading').hidden", timeout=180000); time.sleep(4)
    print(pg.evaluate("typeof vista"), errs)
    pg.evaluate("""(async()=>{ PLAYER.h='kiz1'; await vista('C', [
      ['narr','a',[[0,2.5,4.1],[0,1.4,-3]]], ['meryem','b',[[-.9,1.3,-.2],[.9,1.0,-3.65]]], ['meryem','c',[[-.15,2.0,-1.75],[-.15,.72,-2.55],true]], ['algo','d',[[-1.5,1.35,-.9],[-2.3,1.3,-2.0]]], ['meryem','e',[[-.3,1.35,-1.1],[.25,1.55,-4.6]]], ['yusuf','f',[[1.5,1.3,.3],[3.1,1.0,-1.4]]], ]); })()""" if False else "0")
    def cap(n, k0):
        k=k0; last=''; t0=time.time()
        while k<k0+n and time.time()-t0<200:
            txt=pg.evaluate("(document.querySelector('#dialog').hidden?'':document.querySelector('#dialog p')?.textContent)||''")
            if txt and txt!=last:
                last=txt; time.sleep(3.5); pg.screenshot(path=f'/tmp/h_{k}.png'); k+=1; pg.evaluate("document.querySelector('#dialog .btn') && document.querySelector('#dialog .btn').click()")
            time.sleep(.4)
    cap(3, 0); time.sleep(3); pg.screenshot(path='/tmp/h_3.png')
    pg.evaluate("""window.__go = () => { __vista('C', [
      ['narr','a',[[0,2.5,4.1],[0,1.4,-3]]], ['meryem','b',[[-.9,1.3,-.2],[.9,1.0,-3.65]]], ['meryem','c',[[-.15,2.0,-1.75],[-.15,.72,-2.55],true]], ['algo','d',[[-1.5,1.35,-.9],[-2.3,1.3,-2.0]]], ['meryem','e',[[-.3,1.35,-1.1],[.25,1.55,-4.6]]], ['yusuf','f',[[1.5,1.3,.3],[3.1,1.0,-1.4]]], ]); }; __go();""")
    cap(3, 4); print(errs[-3:]); b.close(); raise SystemExit
    while k<8 and time.time()-t0<200:
        txt=pg.evaluate("(document.querySelector('#dialog').hidden?'':document.querySelector('#dialog p')?.textContent)||''")
        if txt and txt!=last:
            last=txt; time.sleep(3.5); pg.screenshot(path=f'/tmp/h_{k}.png'); k+=1; pg.evaluate("document.querySelector('#dialog .btn') && document.querySelector('#dialog .btn').click()")
        time.sleep(.4)
    print(k, errs); b.close()
