from 快乐读书吧_新讲法 import build
from 池子与河流_台词 import 稿
# 2026-12-27 kevin 定：草莓一个人读，年糕不出场，不分角色。谁在说话用板上的名字和颜色分。
order=[1,102,103,104,105,106,2,3,5,*range(6,29),*range(31,51)]
replacements={1:'H01',3:'H07',5:'H11'}
poems=(6,9,12,18,21,24,28,32,36,38,42)
script={}
for n in order:
    key=replacements.get(n,f'H{n-100:02}' if n>100 else f'C{n:02}')
    # 板上按课本保留引号和换行，字幕则逐字照录音清单。
    board=稿[n][0] if n in poems else 稿[n][2] if n in 稿 else ''
    script[n]=(key,board)
build('池子与河流','C',script,'第 23～26 页','听懂对话 · 找出观点 · 说说启示',
{1:'开场',102:'认识四个词',106:'阅读提示',3:'带着三个问题读',5:'标小节',6:'第1节　谁在问',9:'第2节　货船和木筏',11:'第3节　换了我',14:'小题 1',17:'第4节　地图上的河流',20:'第5节　池子和树叶',23:'第6节　清闲的生活',27:'第7节　河流的反问',32:'第8节　遵循规律',35:'河流的猜想',37:'第9节　两种结果',41:'第10节　才能和懒惰',44:'小题 2',47:'说说你获得的启示',49:'回顾'},
{14:[15,1,0],44:[45,0,0]},
{3:1.8,7:2,8:1,11:1.5,19:2,22:1,23:1.5,27:1.5,35:2,36:2,38:2.5,41:1},
{6:{'姐姐，':.3},13:{'夸自己了？':3},18:{'歌唱。——':.5},22:{'比作什么？':1,'哪里像？':1,'写出了什么？':1},28:{'流动':.3},36:{'不息，':.5},40:{'为什么？':1.2},42:{'磨灭；':.6}},
images='池_1池与河 池_2货船木筏 池_3池子托船 池_4地图 池_5贵妇人 池_6落叶 池_7流水清清 池_8河边村庄 池_9淤塞 池_10枯干 池_11小提琴'.split(),practice={i:'说' for i in (39,48)})

# 第 9 节的池子变化图：五张同一镜头，直接放进网页
import base64
from pathlib import Path
_h=Path(__file__).resolve().parent.parent;_f=_h/'语文_池子与河流.html';_s=_f.read_text(encoding='utf-8')
_g=''.join(f'<image id="pz{i}" width="748" height="421" preserveAspectRatio="none" href="data:image/jpeg;base64,'+base64.b64encode((_h/'配图/池子变化'/f'网页用_{i}{w}.jpg').read_bytes()).decode()+'"/>' for i,w in enumerate(['清水','淤塞','青苔','芦苇','枯干'],1))
assert _s.count('<defs id="collection">')==1
_f.write_text(_s.replace('<defs id="collection">','<defs id="collection">'+_g),encoding='utf-8')
