import os,re
import base,p4,p5,p6
D='/Users/yulan/测试/三下预习/英语课本重画图/';os.makedirs(D,exist_ok=True)
def w(n,c,vb,bg=0):
    x,y,a,b=vb;s=base.page(c,f'{x} {y} {a} {b}',f' width="{a}" height="{b}"',0);open(D+n+'.svg','w',encoding='utf-8').write(s)
for n,s in(('第4页',p4.P4),('第5页',p5.P5),('第6页',p6.P6)):open(D+f'整页-{n}.svg','w',encoding='utf-8').write(s)
for n,z,f,l in(('China 中国',p5.cn,(240,160),p5.wall),('UK 英国',p5.uk,(256,128),p5.ben),('Canada 加拿大',p5.ca,(256,128),p5.cnt),('USA 美国',p5.us,(256,136),p5.gate)):
    w('国旗-'+n,z(),(0,0)+f);w('地标-'+n,l(),(0,0,318,288))
w('人物-teacher 老师',p5.teacher,(66,24,550,1460));w('人物-Amy 站着',p5.amy2,(58,100,490,1420));w('人物-张鹏 站着',p5.zp2,(618,44,470,1530))
w('人物-张鹏 挥手',p4.zp1,(560,396,372,364));w('人物-Amy 打招呼',p4.amy1,(922,452,212,308))
w('人物-张鹏 侧身',p4.zp,(632,264,364,411));w('人物-Amy 侧身',p4.am,(988,318,246,357))
w('人物-小调查 记录的男生',p4.b1,(200,286,260,400));w('人物-小调查 回答的男生',p4.b2,(514,296,280,390))
w('动物-Jake 公鸡',p6.rs,(100,26,724,464));w('动物-Dave 狐狸',p6.fx,(926,138,574,698));w('物品-cake 蛋糕',p6.ck,(212,384,248,248));w('物品-cake 一块蛋糕',p6.slice_(0,0),(-26,-4,132,132))
w('单词-cat 女孩抱猫',p6.st(p6.G4['cat']),(76,58,250,362));w('单词-cake 小熊',p6.st(p6.G4['bear']),(502,66,264,306));w('单词-dad 爸爸',p6.st(p6.G4['dad']),(852,18,254,354));w('单词-name 名字卡',p6.st(p6.G4['name']),(1190,54,320,318))
import glob
fs=sorted(glob.glob(D+'*.svg'));print(len(fs),sum(map(os.path.getsize,fs))//1024,'KB',[os.path.getsize(D+f'整页-第{k}页.svg')//1024 for k in(4,5,6)])
h='<!doctype html><meta charset="utf-8"><title>英语课本重画图</title><style>body{font:18px system-ui;background:#faf8f3;margin:20px;display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px}div{background:#e4f0ea;border-radius:12px;padding:10px;text-align:center}img{width:100%;height:190px;object-fit:contain}</style>'+''.join(f'<div><img src="{os.path.basename(f)}"><br>{os.path.basename(f)[:-4]}</div>' for f in fs)
open(D+'全部图一览.html','w',encoding='utf-8').write(h)
