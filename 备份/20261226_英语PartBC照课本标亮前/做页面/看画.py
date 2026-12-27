# python3 -B 看画.py 输出.jpg 函数 x y w h ：单看一幅重画的图
import sys; sys.path[:0]=['/Users/yulan/协作/三下预习/施工方案/检查工具','.']
import 画人C as H,base,time
from chrome import Page
o,f,x,y,w,h=sys.argv[1:]; c=getattr(H,f)(); k=1400/float(w)
open('/private/tmp/claude-501/s/795398056732/scratchpad/kh_'+f+'.html','w').write('<meta charset=utf-8><body style="margin:0">'+base.page(c,f'{x} {y} {w} {h}',f' width="1400" height="{float(h)*k:.0f}"',0))
p=Page('file:///private/tmp/claude-501/s/795398056732/scratchpad/kh_'+f+'.html',1400,int(float(h)*k)); p.shot(o,80); p.close()
