from pathlib import Path
import json
p=Path('../数学口算除法第1课_Codex.html')
h=p.read_text()
old=json.JSONDecoder().raw_decode(h.split('const D=',1)[1])[0]
data=json.loads(json.dumps(old))
r=json.loads(Path('补录实测.json').read_text())
for n in [1,8,10,19,34,43,47,48]:
 a=r[f'A{n:02d}']
 data[n].update(d=a['d'],lip=a['lip'],retake=True)
def change(s,changes):
 for key,value in changes:
  assert key in s,key
  s=s.replace(key,value)
 return s
def dump(d):return json.dumps(d,ensure_ascii=False)
h=change(h,[('const D='+dump(old),'const D='+dump(data))])
f=Path('分镜.js');g=Path('播放.js');b=Path('构建.py')
s=change(f.read_text(),[
 ('[1.17,3.05,5.95]','[1.16,2.95,5.86]'),
 ('[1.07,4.14,6.31]','[1.06,3.90,6.00]'),
 ('[.80,3.59]','[1.02,3.24]'),
 ('[1.77,3.14,5.69]','[1.83,2.90,4.75]'),
 ('[3.33,6.36]','[3.17,6.85]'),
 ('[1.09,4.19,6.27]','[.99,3.87,6.00]'),
 ('[1.07,5.04]','[.88,4.68]'),
 ('[3.14,5.59]','[3.02,5.57]'),
 ('p(1,4.45),h=p(1,6.05)','p(1,4.37),h=p(1,5.86)'),
 ('p(1,4.1)','p(1,4.05)'),
 ('p(8,1.16,1.9)','p(8,1.06,1.84)'),
 ('p(8,1.1+.16*i,1.3)','p(8,1.06+.15*i,1.25)'),
 ('p(8,2.5+.20*i,.4)','p(8,2.43+.18*i,.38)'),
 ('p(8,5.37)','p(8,5.18)'),('p(8,7.11)','p(8,6.69)'),
 ('p(10,.8+Math.floor(i/2)*.68,1.25)','p(10,1.02+Math.floor(i/2)*.54,1.09)'),
 ('p(10,4.62)','p(10,4.09)'),
 ('p(19,.28,1)','p(19,.25,1.05)'),('p(19,3.14)','p(19,2.90)'),('p(19,3.25)','p(19,3.01)'),('p(19,5.69)','p(19,4.75)'),
 ('p(34,3.33)','p(34,3.17)'),
 ('+8*p(22,.82,.85)',''),('-6*p(22,.85,.85)',''),
 ('label(608,175,60,54','label(633,175,60,54')
])
v=change(g.read_text(),[
 ("path=n=>'../../数学下一课/录音/A'", "path=n=>(D[n].retake?'../../样课_配音/数学补录/A':'../../数学下一课/录音/A')"),
 ("8:[5.32,'6 捆',7.11,'6 个十'],10:[4.62,'2 捆']", "8:[5.18,'6 捆',6.69,'6 个十'],10:[4.09,'2 捆']")
])
h=change(h,[(f.read_text(),s),(g.read_text(),v)])
build=change(b.read_text(),[("write('录音核对.md',", """# 补录只覆盖通过复听的八条。原录音核对表保留首轮记录。
retakes=json.loads(Path('补录实测.json').read_text())
for n in (1,8,10,19,34,43,47,48):
 t=retakes[f'A{n:02d}']
 data[n].update(d=t['d'],lip=t['lip'],retake=True)
write('录音核对.md',""")])
b.write_text(build);f.write_text(s);g.write_text(v);p.write_text(h)
print([(i,x['d'],data[i]['d']) for i,x in enumerate(old) if x!=data[i]])
