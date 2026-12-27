from pathlib import Path
import json,re,collections
s=Path('../数学口算除法第1课_Codex.html').read_text()
text,*_=json.JSONDecoder().raw_decode(s.split('const D=',1)[1])
draft=Path('../../../数学下一课/口算除法_第1课_定稿.md').read_text()
word=Path('../../../数学下一课/录音清单_给Gemini.txt').read_text()
assert len(text)==64
for n in range(1,64):
 i='A%02d'%n
 x=text[n]
 assert x['s'] in next(a for a in draft.splitlines() if a.startswith('| '+i+' ') or ('（'+i+'）') in a)
 assert x['j']==(n in [7,18,28])
 assert (Path('../../../数学下一课/录音')/(i+'.mp3')).stat().st_size>0
 assert ('饺子' if x['j'] else '汤圆') in re.search('^'+i+'.*',word,re.M)[0]
 assert x['d']>0
assert 'https:' not in s and s.count('http:')==1 and 'http://www.w3.org/2000/svg' in s
assert set(re.findall(r'localStorage\.(?:setItem|getItem)\((\w+)',s))=={'keys'}
assert 'preview.codex.sx2.oral.lesson1.v1' in s
assert len(re.findall(r'^\|A\d\d\|',Path('../录音核对.md').read_text(),re.M))==63
print("定稿台词 63/63，角色映射 63/63，录音文件 63/63。仅使用独立存储键，未发现外网资源。")
pairs=[(60,3,20),(6,3,2),(600,3,200),(6000,3,2000),(69,3,23),(9,3,3),(84,2,42),(120,3,40),(12,3,4),(180,3,60),(18,3,6),(280,4,70),(28,4,7)]
ex=json.JSONDecoder().raw_decode(s.split('const D=',1)[1].split(',EX=',1)[1])[0]
assert len(ex)==14
for q,a in ex:
 b,c=map(int,re.findall(r'\d+',q))
 pairs.append((b,c,int(a)))
for b,c,a in pairs:
 assert divmod(b,c)==(a,0) and a*c==b
 print(b,'÷',c,'=',a)
for a,b,c in [(20,3,23),(40,2,42),(20,1,21),(10,1,11),(20,2,22)]:assert a+b==c
print("拆分与加法验算通过。")
