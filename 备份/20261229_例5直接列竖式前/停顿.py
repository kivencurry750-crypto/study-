"""python3 -B 做页面/停顿.py：修“小棒移动时声音停很久、停完从头重放”。讲明白.py 重做网页后要再跑一次，重复跑没关系。
1. 声音停下来等小棒，每次最多 1.2 秒（小棒跟着加快）。  2. 停完接着放，不再跳位置（本机网页服务不支持跳，会从头重放）。"""
from pathlib import Path
R=Path(__file__).resolve().parent.parent
E=[("phase='sticks';aud.pause();aud.currentTime=p.audio;","phase='sticks';aud.pause();"),
("elapsed=Math.min(p.end,elapsed+Math.max(0,now-tick)*rate/1000);","elapsed=Math.min(p.end,elapsed+Math.max(0,now-tick)*rate/1000*Math.max(1,(p.end-p.start)/1.2));"),
("if(phase==='voice'){aud.pause();aud.currentTime=when;elapsed=when}","if(phase==='voice'){aud.pause();if(Math.abs(aud.currentTime-when)>.3)aud.currentTime=when;elapsed=when}")]
for k in '笔算除法1 笔算除法2 笔算除法3 整理和复习 练习三 练习四 练习五 练习七'.split():
    f=R/f'数学_{k}.html'; s=f.read_text(encoding='utf-8'); n=0
    for a,b in E:
        if s.count(a)==1: s=s.replace(a,b); n+=1
        elif b not in s: print(k,'没找到',a[:40],s.count(a))
    f.write_text(s,encoding='utf-8'); print(k,'改',n,'处')
