import re, json
src=open('/home/claude/v3/ada1_main.js',encoding='utf-8').read()
def body(name):
    m=re.search(r'(?:async\s+)?function\s+'+name+r'\s*\(',src) or re.search(r'(?:const|let)\s+'+name+r'\s*=\s*(?:async\s*)?\(',src)
    if not m: return None
    i=src.index('{',m.end()-1 if 'function' in m.group(0) else m.end())
    # for function: skip params
    if 'function' in m.group(0):
        j=m.end(); depth=1
        while depth: 
            c=src[j]; depth+= c=='(' ; depth-= c==')'; j+=1
        i=src.index('{',j)
    d=0;j=i
    while True:
        c=src[j]
        if c in '"`':
            q=c; j+=1
            while src[j]!=q: j+= 2 if src[j]=='\\' else 1
        elif c=='{': d+=1
        elif c=='}':
            d-=1
            if d==0: return (i,j)
        j+=1
TR=re.compile(r'[a-zçğıöşüA-ZÇĞİÖŞÜ’]{3,}.*\s')
STR=re.compile(r'"((?:[^"\\]|\\.)*)"')
SPK={'narr':'Anlatıcı','meryem':'Meryem','yusuf':'Yusuf Kaptan','algo':'Algo','husnu':'Hüsnü Dede','rifat':'Rıfat','nesrin':'Nesrin','ben':'Anlatıcı'}
def classify(a,b,s):
    pre=src[max(0,a-60):a]
    m=re.search(r'"(\w+)",\s*$',pre)
    if m and m.group(1) in SPK: return SPK[m.group(1)]
    for k,v in [('setObj(','Görev yazısı'),('toast(','Bildirim'),('bad(','Yanlışta'),('win(','Başarıda'),('ok(','Doğruda'),('hint(','İpucu'),('{ t:','İpucu'),('t:','İpucu'),('title:','Başlık'),('q:','Soru'),('label:','Etiket')]:
        if pre.rstrip().endswith(k.rstrip()) : return v
    m2=re.search(r'(\w+)\s*\(\s*$',pre)
    return 'Metin'+(' ('+m2.group(1)+')' if m2 else '')
def strings(rng,seen):
    a,b=rng; out=[]
    for m in STR.finditer(src,a,b):
        s=m.group(1)
        if len(s)<12 or not re.search(r'\s',s) or re.search(r'[<>{}=#]|^\w+/|\dpx|rgba|;\s*\w+\s*=',s): continue
        if not re.search(r'[a-zçğıöşü]{3}',s): continue
        out.append((m.start(),classify(m.start(),m.end(),s),s))
    for m in re.finditer(r'`([^`]*)`',src[a:b]):
        s=m.group(1)
        if not re.search(r'[a-zçğıöşü]{3}\s',s) or re.search(r'gl_|vec\d|void |uniform|<|px',s): continue
        t=re.sub(r'\$\{(?:[^{}]|\{[^{}]*\})*\}','[…]',s)
        out.append((a+m.start(),classify(a+m.start(),a+m.end(),t),t))
    out.sort()
    return out
json.dump({n:(body(n) and strings(body(n),None)) for n in __import__('sys').argv[1:]},open('/tmp/ext.json','w'),ensure_ascii=False,indent=0)

