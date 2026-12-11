# Builds site/ada1.html and site/ada2.html from the shared engine source.
import re, subprocess, sys
main = open('src/ada1_main.js').read(); shared = open('src/shared_ui.js').read()
def assemble(island, level):
    m = main.replace('/*@@SHARED@@*/', shared).replace('const ISLAND = /*@@ISLAND@@*/1;', f'const ISLAND = {island};').replace('/*@@LEVEL2@@*/', level)
    return m
def inject(html, js):
    i = html.index('<script>\n') + len('<script>\n'); j = html.rindex('\n</script>'); return html[:i] + js + html[j:]
h1 = open('docs/ada1.html').read()
js1 = assemble(1, ''); open('docs/ada1.html', 'w').write(inject(h1, js1)); open('/tmp/a1.js', 'w').write(js1)
lvl = open('src/ada2_tools.js').read() + '\n' + open('src/lvl_common.js').read() + '\n' + open('src/ada2_tasks.js').read()
js2 = assemble(2, lvl)
h2 = h1.replace('<title>Harezmi’nin Sandığı: Bir Matematik Hikayesi</title>', '<title>Pusula Kayalıkları · Harezmi’nin Sandığı</title>')
h2 = h2.replace('<button class="tool" data-t="square" type="button"><span class="ic">📐</span>Gönye</button>', '<button class="tool" data-t="square" type="button"><span class="ic">📐</span>Gönye</button>\n  <button class="tool" data-t="protractor" type="button"><span class="ic">◓</span>Açıölçer</button>', 1)
h2 = h2.replace('<div class="pill" id="chap">1. Ada · Haritacılar Adası</div><div class="pill" id="obj">Rıhtıma yanaşıyoruz</div>', '<div class="pill" id="chap">2. Ada · Pusula Kayalıkları</div><div class="pill" id="obj">Kayalıklara yaklaşıyoruz</div>', 1)
h2 = h2.replace('<div id="saved">', '<div id="choice" hidden></div><div id="hintslot"></div>\n<div id="saved">', 1)
css2 = '''#pagecard{position:fixed;right:18px;top:70px;z-index:65;width:min(320px,80vw);background:linear-gradient(#fbf2da,#efdcb0);border:3px solid #7a4e2a;border-radius:14px;padding:12px 16px;box-shadow:0 18px 40px rgba(0,0,0,.35);transform:translateX(120%) rotate(3deg);transition:transform .5s cubic-bezier(.2,1.3,.4,1);pointer-events:none}
#pagecard.on{transform:none}.pc1{font-size:13px;font-weight:800;color:#b3261e;letter-spacing:.04em}.pc2{font-family:Caveat,cursive;font-size:32px;font-weight:700;color:#3a2412;line-height:1.05;margin:2px 0 4px}.pc3{font-size:15px;font-weight:600;color:#4a2c14;line-height:1.35}.pc4{text-align:right;font-size:12px;opacity:.6;font-weight:700}
#choice{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:40;background:linear-gradient(#f6e6c2,#e9d3a3);border:3px solid #7a4e2a;border-radius:18px;padding:12px 16px;box-shadow:0 18px 40px rgba(0,0,0,.4);max-width:min(560px,92vw);text-align:center;animation:pop .25s both}
#choice[hidden]{display:none}#choice p{margin:0 0 10px;font-weight:800;font-size:18px;color:#3a2412}.crow2{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.numask{display:flex;align-items:center;gap:8px;font-weight:800;color:#fff3dc}.numask input{width:96px;font:inherit;font-size:22px;font-weight:800;padding:6px 10px;border-radius:10px;border:2px solid #c9a364;background:#fff7e6;color:#2b1e14}
#choice .numask{color:#3a2412}#hintslot{position:fixed;right:16px;bottom:96px;z-index:12}#hintslot .btn[hidden]{display:none}
'''
h2 = h2.replace('/* ===== front end ===== */', css2 + '/* ===== front end ===== */', 1)
open('docs/ada2.html', 'w').write(inject(h2, js2)); open('/tmp/a2.js', 'w').write(js2)
def build_isl(n, name, obj):
    lvl = open('src/ada2_tools.js').read() + '\n' + open('src/lvl_common.js').read() + '\n' + open(f'src/ada{n}_tasks.js').read()
    js = assemble(n, lvl)
    h = h1.replace('<title>Harezmi’nin Sandığı: Bir Matematik Hikayesi</title>', f'<title>{name} · Harezmi’nin Sandığı</title>')
    h = h.replace('<div class="pill" id="chap">1. Ada · Haritacılar Adası</div><div class="pill" id="obj">Rıhtıma yanaşıyoruz</div>', f'<div class="pill" id="chap">{n}. Ada · {name}</div><div class="pill" id="obj">{obj}</div>', 1)
    h = h.replace('<div id="saved">', '<div id="choice" hidden></div><div id="hintslot"></div>\n<div id="saved">', 1)
    h = h.replace('/* ===== front end ===== */', css2 + '/* ===== front end ===== */', 1)
    open(f'docs/ada{n}.html', 'w').write(inject(h, js)); open(f'/tmp/a{n}.js', 'w').write(js)
import os
build_isl(3, 'Kule Adası', 'Kule Adası’na yaklaşıyoruz')
if os.path.exists('src/ada4_tasks.js'): build_isl(4, 'Fener Limanı', 'Fener Limanı’na yaklaşıyoruz')
if os.path.exists('src/ada5_tasks.js'): build_isl(5, 'Pazar Adası', 'Pazar Adası’na yaklaşıyoruz')
if os.path.exists('src/ada6_tasks.js'): build_isl(6, 'Tuzla Adası', 'Tuzla Adası’na yaklaşıyoruz')
for f in ['/tmp/a1.js', '/tmp/a2.js', '/tmp/a3.js'] + [f'/tmp/a{n}.js' for n in (4, 5, 6) if os.path.exists(f'src/ada{n}_tasks.js')]:
    r = subprocess.run(['node', '--check', f], capture_output=True, text=True); print(f, 'OK' if r.returncode == 0 else r.stderr[:1500])
