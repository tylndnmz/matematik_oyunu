import re, json
exec(open('/tmp/ext2.py').read().split("names=sys.argv")[0].replace("import re, json, sys","import re, json, sys\nsys.argv=['x']"))
def S(n): return strings(span[n],None)
# split run() strings by steps array elements
ra,rb=span['run']; st=src.index('const steps = [',ra)+len('const steps = [')
# find top-level commas of the array
d=0;j=st;cuts=[st]
while True:
    c=src[j]
    if c in '"`':
        q=c;j+=1
        while src[j]!=q: j+=2 if src[j]=='\\' else 1
    elif c in '([{': d+=1
    elif c in ')]}':
        if d==0: end=j;break
        d-=1
    elif c==',' and d==0: cuts.append(j)
    j+=1
cuts.append(end)
runS=S('run'); 
def runpart(i): a,b=cuts[i],cuts[i+1]; return [x for x in runS if a<=x[0]<b]
intro_run=[x for x in S('intro')]
STEPS=[
 ("Bölüm 1 · Üç liman", runpart(0)+S('g1')),
 ("Bölüm 2 · Kasaba gezisi", S('walkScene')+S('WALK1')+S('NPCS_T')),
 ("Bölüm 3 · A’dan B’ye rota", S('g2a')),
 ("Bölüm 4 · Sisteki tekneler", runpart(3)+S('g2b')),
 ("Bölüm 5 · Yıldız gecesi", runpart(4)+S('starNight')),
 ("Bölüm 6 · Kanallar ve şamandıralar", runpart(5)+S('g3')),
 ("Bölüm 7 · Defterin şifresi", runpart(6)+S('symbolTask')+S('symbolPuzzle')+S('symbolPage2')),
 ("Bölüm 8 · Lonca bulmacaları", S('guildPuzzles')+S('pzNine')+S('pzCross')+S('pzMirror')),
 ("Bölüm 9 · Fenerin çanları", runpart(8)+S('g4')+S('bellDisk')),
 ("Bölüm 10 · Bölmesiz cetvel", runpart(9)+S('carryLength')),
 ("Bölüm 11 · Denize düşen tayfalar", runpart(10)+S('g5')+S('onlyOnePerp')+S('perpWrapUp')),
 ("Bölüm 12 · Şamandıra hattı", runpart(11)+S('buoyLine')),
 ("Bölüm 13 · Hırsızın gecesi", runpart(12)+S('thiefNight')),
 ("Bölüm 14 · Kayıp ada", runpart(13)+S('g6')),
 ("Ada sonu", S('finale')),
]
VOICED={'Anlatıcı','Meryem','Yusuf Kaptan','Algo','Hüsnü Dede','Rıfat','Nesrin'}
def label(c):
    if c in VOICED: return c
    return {'Görev yazısı':'Görev yazısı','Bildirim':'Ekran notu','Yanlışta':'Yanlış cevapta','Başarıda':'Başarıda','Doğruda':'Doğru cevapta','İpucu':'İpucu'}.get(c,'Ekran yazısı')
md=["# Harezmi’nin Sandığı · 1. Ada metinleri (Haritacılar Adası)","",
"Bu belge oyundaki 1. adanın bütün metinlerini sırasıyla içeriyor. Satırları doğrudan burada değiştirebilirsin; her satırın başındaki kodu (ör. **1.04**) silme, değişikliği oyuna o kodla geri taşıyacağım.","",
"- **Kalın isimli satırlar** seslendirilen konuşmalardır (Anlatıcı, Meryem, Yusuf Kaptan, Algo, Hüsnü Dede, Rıfat, Nesrin). Bunları değiştirirsen ses yeniden üretilmeli.",
"- *Eğik etiketli satırlar* (görev yazısı, ipucu, yanlış cevapta, ekran yazısı) yalnızca ekranda görünür; ses gerekmez.",
"- Anlatıcı satırları hem kız hem erkek sesle okunur.",""]
def emit(title,items,code):
    md.append("## "+title); md.append("")
    seen=set(); n=0
    for p,c,s in items:
        if s in seen: continue
        seen.add(s); n+=1; L=label(c); t=s.replace('\\"','"').replace("\\n"," ")
        md.append(f"**{code}.{n:02d}** " + (f"**{L}:** {t}" if L in VOICED else f"*{L}:* {t}"))
        md.append("")
# intro
intro=[(0,{'narr':'Anlatıcı','algo':'Algo'}[l['v']],l['t']) for sc in [] for l in sc]
sm=re.findall(r'\{ v:"(\w+)", t:"((?:[^"\\]|\\.)*)"',src[span['STORY'][0]:span['STORY'][1]])
emit("Giriş · Tavan arası ve iskele (oyun açılışı)",[(0,{'narr':'Anlatıcı','algo':'Algo'}[v],t) for v,t in sm],"0")
emit("Giriş · Haritacılar Adası’na varış",intro_run,"0B")
for i,(t,it) in enumerate(STEPS):
    emit(t,it,str(i+1) if i<14 else "S")
emit("Yükleme ekranı ipuçları",[(0,'x',s) for p,c,s in S('TIPS')],"Y")
open('/tmp/ada1_metin.md','w').write("\n".join(md))
import collections
print(len(md), sum(1 for l in md if l.startswith('**')))
