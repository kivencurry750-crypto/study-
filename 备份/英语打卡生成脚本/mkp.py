import os as _o;HERE=_o.path.dirname(_o.path.abspath(__file__))+'/';W=_o.environ.get('CK_W','/tmp/yingyu-daka')+'/'  # HERE 是脚本所在文件夹，W 是临时产物
# 用法：R 列表写在 rN.py 里
import sys
S=HERE+''
t=open(S+'e9.py').read(); HEAD=t[:t.index('R=[\n')]; TAIL=t[t.index("B='备份/"):].replace('打卡句子页一屏前',sys.argv[2])
g={}; exec(open(S+sys.argv[1],encoding='utf8').read(),g)
src=open('新界面预览/index.html',encoding='utf8').read()
for o,_ in g['R']:
    if src.count(o)!=1: print('COUNT',src.count(o),o[:120])
open(S+'e_'+sys.argv[1],'w').write(HEAD+'R='+ascii(g['R'])+'\nCSS='+ascii(g['CSS'])+'\n'+TAIL)
