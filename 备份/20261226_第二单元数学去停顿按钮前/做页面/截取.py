from pathlib import Path
import sys,time,tempfile
here=Path(__file__).resolve().parent
tempfile.tempdir=str(here)
sys.path.insert(0,str(here.parents[2]/'检查工具'))
from chrome import Page
from 生成页面 import config
code=sys.argv[1]
p=Page((here.parent/('数学_'+config[code][0]+'.html')).as_uri(),800,450)
try:
 for val in sys.argv[2:]:
    n,f=val.split(',')
    p.js(f"enter('video');board.innerHTML=frame({n},D[{n}].d*{f});sub.innerHTML='<span>'+caption({n},D[{n}].d*{f})+'</span>';animate({n},D[{n}].d*{f},false);0")
    p.shot(here/(code+n+'.jpg'))
finally:p.close()
