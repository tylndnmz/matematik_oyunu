import re, json, sys
def parse(p):
    d={};order=[]
    for l in open(p,encoding='utf-8'):
        l=l.strip()
        m=re.match(r'^\*\*([0-9A-Z]+\.\d+[a-z]?)\*\*\s*(?:\*\*([^*]+):\*\*|\*([^*]+):\*)?\s*(.*)$',l)
        if m:
            t=m.group(4).replace('\\[','[').replace('\\]',']').replace('&#32;',' ').strip()
            d[m.group(1)]=(m.group(2) or m.group(3) or '', t); order.append(m.group(1))
    return d,order
A,oa=parse(sys.argv[1]); B,ob=parse(sys.argv[2])
src=open('ada1_main.js',encoding='utf-8').read()
def ws(s): return re.sub(r'\s+',' ',s)
changes=[]; missing=[]
for k in oa:
    if k not in B: continue
    o,n=A[k][1],B[k][1]
    if ws(o)==ws(n) or '[…]' in o: 
        if ws(o)!=ws(n): missing.append((k,'placeholder line changed',o,n))
        continue
    lit='"'+o.replace('"','\\"')+'"'
    cnt=src.count(lit)
    if cnt==0: missing.append((k,'not found',o,n)); continue
    changes.append((k,A[k][0],o,n,cnt))
json.dump({'changes':changes,'missing':missing},open('/tmp/apply_plan.json','w'),ensure_ascii=False,indent=1)
for c in changes: print(c[0],c[4],'|',c[3][:90])
print('MISSING',missing)
