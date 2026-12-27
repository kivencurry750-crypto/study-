# 去掉不用的旧句，加进立体图的新句（J2xx），量好时间，写回 剪纸_台词.json。录音齐了再跑：python3 -B 取台词_立体.py
import json,re,subprocess,tempfile,os,wave
import 取台词 as q
from 取台词 import measure,root,here
def pcm(f):   # 内存读法有时读出空的，改用系统的 afconvert
    o=tempfile.mktemp('.wav'); subprocess.run(['afconvert','-f','WAVE','-d','LEI16@24000','-c','1',str(f),o],check=True)
    w=wave.open(o); b=w.readframes(w.getnframes()); w.close(); os.remove(o); return b
q.pcm=pcm
old=[r for r in json.load(open(here/'剪纸_台词.json',encoding='utf-8')) if r and r['id'] not in ('J13','J14','J120','J123','J124') and not r['id'].startswith('J2')or r and r['id'] in ('J21','J24','J25','J26','J27','J28')]
board={'J213':'把纸立起来，从上往下看','J214':'慢慢打开','J220':'四层纸，谁和谁连着？','J221':'左边是折痕，都连着','J222':'右边有开口','J223':'从折痕画，还是从开口画？','J224':'剪下来都是半个','J225':'折痕这张：头是完整的','J226':'开口这张：头分成两半','J228':'女孩从右边画起','J229':'先开第 2 次折的，再开第 1 次折的','J230':'中间一个，两头各半个'}
new=[]
for k,s in re.findall(r'^(J2\d\d)：(.*)$',(root/'录音清单_立体.txt').read_text(encoding='utf-8'),re.M):
    f='录音/'+k+'.mp3'; new.append(dict(id=k,who='汤圆',j=False,s=s,board=board[k],scene='',page='7',file=f,**measure(root/f,s)))
rows=[None]+old+new
assert len({r['id'] for r in rows[1:]})==len(rows)-1==53,len(rows)
json.dump(rows,open(here/'剪纸_台词.json','w',encoding='utf-8'),ensure_ascii=False,indent=1); print(len(rows)-1,[ (r['id'],r['d']) for r in new])
