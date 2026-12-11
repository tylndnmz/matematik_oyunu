import re, json, base64
src=open('ada1_main.js',encoding='utf-8').read()
WHO={'narr','meryem','algo','yusuf','husnu','rifat','nesrin','ben'}
S=r'"((?:[^"\\]|\\.)*)"'
found=[]
for p in [r'talk\("(\w+)",\s*'+S, r'\[\s*"(\w+)",\s*'+S, r'\{\s*v:"(\w+)",\s*t:'+S, r'speakP?\("(\w+)",\s*'+S]:
    for m in re.finditer(p,src):
        w,t=m.group(1),m.group(2).replace('\\"','"')
        if w in WHO and len(t)>1: found.append((m.start(),w,t))
found.sort()
tmpl=[(m.group(1)) for m in re.finditer(r'(?:talk\(|\[)\s*"(?:narr|meryem|algo|yusuf|husnu|rifat|nesrin)",\s*`([^`]*)`',src)]
def normK(t): return re.sub(r'\s+',' ',re.sub(r'[.,!?:;…“”"‘’\'()]',' ',t)).strip()
KEY={'algo':'basamak','ben':'narr'}
VP=json.load(open('site/voices/ada1.json'))
seen=set(); out=[]
for pos,w,t in found:
    ws=['narr','narrE'] if w in('narr','ben') else [KEY.get(w,w)]
    for v in ws:
        k=v+'|'+normK(t)
        if k in seen: continue
        seen.add(k); out.append({'key':k,'v':v,'text':t,'has':k in VP,'who':w})
used={o['key'] for o in out}
print('lines',len(out),'missing',sum(not o['has'] for o in out),'templates',len(tmpl))
from collections import Counter
print(Counter(o['v'] for o in out if not o['has']))
print('unused old clips',len([k for k in VP if k not in used]))
json.dump(out,open('/tmp/voice_all.json','w'),ensure_ascii=False,indent=1)
for t in tmpl: print('TMPL',t[:100])
