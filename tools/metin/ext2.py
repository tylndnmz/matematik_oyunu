import re, json, sys
exec(open('/tmp/ext.py').read().split("json.dump")[0])
tops=[]
for m in re.finditer(r'^(?:async\s+)?function\s+(\w+)|^(?:const|let|var)\s+(\w+)\s*=',src,re.M): tops.append((m.start(),m.group(1) or m.group(2)))
tops.append((len(src),'END'))
span={tops[i][1]:(tops[i][0],tops[i+1][0]) for i in range(len(tops)-1)}
names=sys.argv[1:]
res={n:strings(span[n],None) for n in names}
json.dump(res,open('/tmp/ext.json','w'),ensure_ascii=False)
for k,v in res.items():
  print('==',k)
  for p,c,s in v: print(' ',c,'|',s[:160])
