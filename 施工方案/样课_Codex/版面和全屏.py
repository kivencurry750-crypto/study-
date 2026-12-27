# 数学、语文样课共用：汤圆回到左边、字幕和正式版一样；点全屏没成功时告诉怎么办。用法：python3 -B 版面和全屏.py 文件.html
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def sub(a,b):
    global s; assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
if 'class="girl"' in s:      # 数学：饺子说话时从右下角出来，面向题目
    sub(".vboard{left:2.5%;right:21%}.vty{left:auto;right:.5%;transform:scaleX(-1);pointer-events:none}",".vboard{left:21%;right:2.5%}.vty{left:.5%;right:auto;pointer-events:none}")
    sub(".vty{width:23%;bottom:21%;right:1%}",".vty{width:23%;bottom:21%;left:1%;right:auto}")
    sub(".girl{position:absolute;left:0;",".girl{position:absolute;right:0;")
    sub("girl.style.transform='translateX('+(-60*(1-show))+'%) rotate(","girl.style.transform='translateX('+(60*(1-show))+'%) scaleX(-1) rotate(")
    sub("padding:0 3cqw;font-size:2.45cqw;line-height:1.3}","padding:0 2cqw;font-size:2.6cqw;line-height:1.3}")
    sub(".vp .vsub.long{font-size:2.18cqw}",".vp .vsub.long{font-size:2.6cqw}")
else:
    sub(".vboard{left:2.5%;right:21%;",".vboard{left:21%;right:2.5%;")
    sub(".vty{left:auto;right:.65%;width:19.9%;transform:scaleX(-1);pointer-events:none}",".vty{left:.5%;right:auto;width:21%;pointer-events:none}")
    sub(".vty{width:19%;bottom:21%;right:1%}",".vty{width:19%;bottom:21%;left:1%;right:auto}")
sub("$('#vfs').onclick=()=>fs();","""$('#vfs').onclick=()=>{const want=!full();fs();if(want)setTimeout(()=>{if(full())return;const tip=$('#vtip'),m='这个小窗口不能全屏，用 Safari 或 Chrome 打开就可以';tip.textContent=m;tip.hidden=false;setTimeout(()=>{if(tip.textContent===m)tip.hidden=true},5000)},900)};""")
open(p,'w',encoding='utf-8').write(s); print('好了',p)
