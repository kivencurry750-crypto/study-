import sys,re
s=open('/Users/yulan/测试/三下预习/备份/英语打卡生成脚本/录音/an.py',encoding='utf-8').read()
s=s[:s.index("y=json.load")]
exec(s)
import statistics as st
D=P+'英语视频新录/'
R=[]
for n,p in [(e,P+f'英语新录/{e}.mp3') for e in ('e48','e66')]+[('d34',P+'英语打卡新录/d34.mp3')]+[(f'v{i:02}',D+f'v{i:02}.mp3') for i in range(1,43)]:
    b=open(p,'rb').read()
    if b[:3]==b'ID3': b=b[10+(b[6]<<21|b[7]<<14|b[8]<<7|b[9]):]
    x=(n,b[:4].hex(),*vol.lev(b),f0(dec(p,'w/x.wav'))); print(*x)
