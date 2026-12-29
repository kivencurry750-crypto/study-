from pathlib import Path
import re
from 快乐读书吧_新讲法 import build

稿={}
for row in (Path(__file__).resolve().parents[1]/'快乐读书吧_讲稿.md').read_text().split('## 附一',1)[0].splitlines():
    if not re.match(r'^\| R\d{2} \|',row):continue
    key,s,v,b,page=map(str.strip,row.strip('|').split('|'))
    稿[int(key[1:])]=(re.sub('^【(首次答错|答案与讲解)】','',s),v,b.replace('<br>','\n'))
assert list(稿)==list(range(1,42))
dragon='叶公_4真龙来2' if (Path(__file__).resolve().parents[1]/'配图'/'叶公_4真龙来2.jpg').is_file() else '叶公_4真龙来'
images=['叶公_1爱龙','叶公_2衣帽','叶公_3墙柱',dragon,'叶公_5吓跑','寓言_1狐狸葡萄','寓言_2狼和小羊','风筝_1扎架子','风筝_2看画册']
order=[*range(1,10),*range(101,119),18,19,20,*range(23,32),*range(201,216)]
script={i:(f'S{i-200:02}','') if i>200 else (f'L{i-100:02}','') if i>=100 else (f'R{i:02}',稿[i][2]) for i in order}
build('快乐读书吧','R',script,'第 31～32 页','小故事大道理 · 叶公好龙 · 相信你可以读更多',
{1:'小故事大道理',6:'叶公好龙',8:'读书提示',101:'叶公喜欢什么样的龙',102:'第一段　到处是龙',108:'第二段　真龙来了',113:'第三段　吓跑了',115:'故事里的道理',118:'看动画，讲故事',18:'小题 1',24:'联系生活',26:'小题 2',30:'分享启示',201:'相信你可以读更多',202:'狐狸和葡萄',206:'小羊和狼',210:'乌鸦和狐狸',214:'三本寓言书'},
{18:[19,1,0],26:[27,0,0]},
{101:2,106:3,111:2,112:3,115:3,118:27,203:1.2,204:3,206:3,207:2.2,208:1.5,210:3,212:1.5,213:3,215:3},
practice={118:'讲',31:'说',215:'说'},images=images)

# 三个小故事的图（同一镜头，逐张换），放进网页
import base64
_h=Path(__file__).resolve().parents[1];_f=_h/'语文_快乐读书吧.html';_s=_f.read_text(encoding='utf-8')
_n=['狐1','狐2','狐3','羊1','羊2','羊3','羊4','羊5','鸦1','鸦2','鸦3','鸦4']
_g=''.join(f'<image id="gs-{k}" width="800" height="450" preserveAspectRatio="xMidYMid slice" href="data:image/jpeg;base64,'+base64.b64encode((_h/'配图/三个故事'/f'网页用_{k}.jpg').read_bytes()).decode()+'"/>' for k in _n)
assert _s.count('<defs id="collection">')==1
_f.write_text(_s.replace('<defs id="collection">','<defs id="collection">'+_g),encoding='utf-8')
