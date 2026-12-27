import sys; sys.path[:0]=['/Users/yulan/协作/三下预习/施工方案/检查工具','.']
import 画人 as H,base; from chrome import Page
B={'nei':(760,430),'who':(430,430),'lin':(520,430),'cls':(760,430),'book':(440,430),'ms':(400,430),'very':(660,340),'mm':(620,430),'mike':(400,440),'amy':(400,440),'hand':(560,600),'cs1':(1050,440),'cs2':(1050,960)}
h=''.join(f'<div style="display:inline-block;border:1px solid #ccc;margin:4px">'+base.page(H.SC[k](),f'0 0 {w} {hh}',f' height="{250}" width="{250*w/hh:.0f}"',0)+f'<br>{k}</div>' for k,(w,hh) in B.items())
f='/private/tmp/claude-501/s/795398056732/scratchpad/kk.html'; open(f,'w').write('<meta charset=utf-8>'+h); p=Page('file://'+f,1500,1150); p.shot(f[:-4]+'jpg',80); print(p.err); p.close()
